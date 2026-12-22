import path from 'path';
import url from 'url';
import crypto from 'crypto';
import sanitizeFilename from 'sanitize-filename';
import {getHostFromUrl, getFilepathFromUrl, getFilenameExtension, shortenFilename, MAX_FILENAME_LENGTH} from '../utils/index.js';
import resourceTypes from '../config/resource-types.js';
import resourceTypeExtensions from '../config/resource-ext-by-type.js';

const QUERY_HASH_LENGTH = 8;
const HTML_SUFFIX = '.html';
// shortenFilename cuts filenames of MAX_FILENAME_LENGTH and longer down to 20 chars, so stay below it
const MAX_QUERY_FILENAME_LENGTH = MAX_FILENAME_LENGTH - 1;

export default function generateFilename (resource, {defaultFilename}) {
	const resourceUrl = resource.getUrl();
	const host = getHostFromUrl(resourceUrl);
	const urlParsed = url.parse(resourceUrl);
	// Pathname is decoded, so it may contain backslashes (%5C). They are path separators on Windows
	// and must not create directories or escape the site directory (e.g. /a/..%5C..%5Cevil).
	let filePath = getFilepathFromUrl(resourceUrl).replace(/\\/g, '_');
	const extension = getFilenameExtension(filePath);

	// add index.html only if filepath has ext != html '/path/test.com' => '/path/test.com/index.html'
	const htmlExtensions = resourceTypeExtensions[resourceTypes.html];
	const needsHtmlSuffix = resource.isHtml() && !htmlExtensions.includes(extension);

	filePath = path.join(host, filePath);

	// If have query string
	if (urlParsed.query) {
		const parsed = path.parse(filePath);
		const basename = path.join(parsed.dir, parsed.name);
		const htmlSuffixLength = needsHtmlSuffix ? HTML_SUFFIX.length : 0;
		// Use the query string as file name in the site structure directory
		if (!extension) {
			// Without extension: http://example.com/path?q=test => path/q=test
			const query = getQueryFilenamePart(urlParsed.query, MAX_QUERY_FILENAME_LENGTH - htmlSuffixLength);
			filePath = `${basename}${path.sep}${query}`;
		} else {
			// With extension: http://example.com/path/picture.png?q=test => path/picture_q=test.png
			const maxLength = MAX_QUERY_FILENAME_LENGTH - parsed.name.length - 1 - extension.length - htmlSuffixLength;
			const query = getQueryFilenamePart(urlParsed.query, maxLength);
			filePath = `${basename}_${query}${extension}`;
		}
	}

	// If we have HTML from 'http://example.com/path' => set 'path/index.html' as filepath
	if (needsHtmlSuffix) {
		if (!urlParsed.query) {
			// Without query string: http://example.com/path => path/index.html
			filePath = path.join(filePath, defaultFilename);
		} else {
			// With query string: http://example.com/path?q=test => path/q=test.html
			filePath = `${filePath}${HTML_SUFFIX}`;
		}
	}

	return sanitizeFilepath(filePath);
}

/**
 * Returns the part of a filename that represents the query string.
 * The query string becomes part of a single filename, so it must not create directories or
 * escape the site directory: path separators (?q=../../evil) and dot-only queries (?..) are replaced.
 * When the query string can't be used as is (it was changed or is too long), a hash of the original
 * query string is appended, so different urls don't end up with the same filename.
 * @param {string} query - query string
 * @param {number} maxLength - max length of the returned string
 * @returns {string}
 */
function getQueryFilenamePart (query, maxLength) {
	let sanitized = query.replace(/[/\\]/g, '_');
	if (/^\.+$/.test(sanitized)) {
		sanitized = sanitized.replace(/\./g, '_');
	}

	if (sanitized === query && sanitized.length <= maxLength) {
		return sanitized;
	}

	const hash = crypto.createHash('sha256').update(query).digest('hex').substring(0, QUERY_HASH_LENGTH);
	const maxSanitizedLength = Math.max(0, maxLength - hash.length - 1);
	return `${sanitized.substring(0, maxSanitizedLength)}_${hash}`;
}

function sanitizeFilepath (filePath) {
	filePath = path.normalize(filePath);
	const pathParts = filePath.split(path.sep).map(pathPart => sanitizeFilename(pathPart, {replacement: '_'}));
	pathParts[pathParts.length - 1] = shortenFilename(pathParts[pathParts.length - 1]);
	return pathParts.join(path.sep);
}
