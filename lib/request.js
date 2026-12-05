import got from 'got';
import logger from './logger.js';
import { extend } from './utils/index.js';

function getMimeType (contentType) {
	return contentType ? contentType.split(';')[0] : null;
}

function defaultResponseHandler ({response}) {
	return Promise.resolve(response);
}

function extractEncodingFromHeader (headers) {
	const contentTypeHeader = headers['content-type'];

	return contentTypeHeader && contentTypeHeader.includes('utf-8') ? 'utf8' : 'binary';
}

function getEncoding (response) {
	if (response && typeof response === 'object') {
		if (response.headers && typeof response.headers === 'object') {
			return extractEncodingFromHeader(response.headers);
		} else if (response.encoding) {
			return response.encoding;
		}
	}

	return 'binary';
}

function throwTypeError (result) {
	let type = typeof result;

	if (result instanceof Error) {
		throw result;
	} else if (type === 'object' && Array.isArray(result)) {
		type = 'array';
	}

	throw new Error(`Wrong response handler result. Expected string or object, but received ${type}`);
}

function toBuffer (data) {
	return Buffer.isBuffer(data) ? data : Buffer.from(data.buffer, data.byteOffset, data.byteLength);
}

function getData (result) {
	let data = result;
	if (result && typeof result === 'object' && 'body' in result) {
		data = result.body;
	}

	return data;
}

function transformResult (result) {
	const encoding = getEncoding(result);
	const data = getData(result);

	// Check for no data
	if (data === null || data === undefined) {
		return null;
	}

	// Then stringify it.
	let body = null;
	if (data instanceof Uint8Array) {
		body = toBuffer(data).toString(encoding);
	} else if (typeof data === 'string') {
		body = data;
	} else {
		throwTypeError(result);
	}

	return {
		body,
		encoding,
		metadata: result.metadata || data.metadata || null
	};
}

function isFileSizeExceeded ({transferred, total}, maxFileSize) {
	return transferred > maxFileSize || (typeof total === 'number' && total > maxFileSize);
}

function logFileSizeExceeded (url, maxFileSize) {
	logger.info(`[request] skipping url ${url}: response size exceeds maxFileSize ${maxFileSize} bytes`);
}

async function getRequest ({url, referer, options = {}, afterResponse = defaultResponseHandler, maxFileSize = null}) {
	const requestOptions = extend(options, {});

	if (referer) {
		requestOptions.headers = requestOptions.headers || {};
		requestOptions.headers.referer = referer;
	}

	logger.debug(`[request] sending request for url ${url}, referer ${referer}`);

	let fileSizeExceeded = false;
	let abortController = null;

	if (maxFileSize) {
		abortController = new AbortController();
		requestOptions.signal = requestOptions.signal
			? AbortSignal.any([requestOptions.signal, abortController.signal])
			: abortController.signal;
	}

	const requestPromise = got(url, requestOptions);

	if (maxFileSize) {
		// downloadProgress is emitted once headers are received (total from content-length, if any)
		// and then for every received chunk - abort as soon as the limit is known to be exceeded
		requestPromise.on('downloadProgress', (progress) => {
			if (!fileSizeExceeded && isFileSizeExceeded(progress, maxFileSize)) {
				fileSizeExceeded = true;
				abortController.abort();
			}
		});
	}

	let response;
	try {
		response = await requestPromise;
	} catch (err) {
		if (fileSizeExceeded) {
			logFileSizeExceeded(url, maxFileSize);
			return null;
		}
		throw err;
	}

	// got returns Uint8Array for responseType 'buffer', keep Buffer for afterResponse handlers
	if (response.body instanceof Uint8Array) {
		response.body = toBuffer(response.body);
	}

	// abort may come too late if the whole body was received at once
	if (maxFileSize && (fileSizeExceeded || (response.body && response.body.length > maxFileSize))) {
		logFileSizeExceeded(url, maxFileSize);
		return null;
	}

	logger.debug(`[request] received response for ${response.url}, statusCode ${response.statusCode}`);
	const responseHandlerResult = transformResult(await afterResponse({response}));

	if (!responseHandlerResult) {
		return null;
	}
	return {
		url: response.url,
		mimeType: getMimeType(response.headers['content-type']),
		body: responseHandlerResult.body,
		metadata: responseHandlerResult.metadata,
		encoding: responseHandlerResult.encoding
	};
}

export default {
	get: getRequest,
	getEncoding,
	transformResult
};
