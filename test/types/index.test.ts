import scrape, { type Resource, type Options, type Plugin, type RegisterAction, type Utils } from 'website-scraper';
import defaultOptions from 'website-scraper/defaultOptions';

let utilsRef: Utils | undefined;

class MyPlugin implements Plugin {
	apply (registerAction: RegisterAction) {
		registerAction('beforeStart', async ({ options, utils }) => {
			const dir: string = options.directory;
			const rel: string = utils.getRelativePath('a/b.html', 'c.css');
			utilsRef = utils;
			const merged: { timeout: string } = utils.extend({ timeout: 1 }, { timeout: 'x' });
			void merged;
			void dir; void rel;
		});
		registerAction('afterFinish', async () => {});
		registerAction('error', async ({ error }) => { console.error(error.message); });
		registerAction('beforeRequest', async ({ resource, requestOptions }) => {
			if (resource.getUrl() === 'http://example.com') {
				return { requestOptions: { ...requestOptions, searchParams: { myParam: 123 } } };
			}
			return { requestOptions };
		});
		registerAction('afterResponse', ({ response }) => {
			if (response.statusCode === 404) {
				return null;
			}
			return { body: response.body, encoding: 'utf8', metadata: { headers: response.headers } };
		});
		const savedUrls: string[] = [];
		registerAction('onResourceSaved', ({ resource }) => savedUrls.push(resource.url));
		registerAction('onResourceSaved', async ({ resource }) => savedUrls.push(resource.url));
		registerAction('onResourceError', ({ resource, error }) => console.log(resource.filename, error));
		registerAction('saveResource', async ({ resource }) => { resource.getText(); });
		registerAction('generateFilename', ({ resource, responseData }) => ({ filename: `${resource.getDepth()}.${utilsRef?.getTypeByMime(responseData.mimeType) ?? 'bin'}` }));
		registerAction('beforeRequest', ({ resource, requestOptions }) => {
			// @ts-expect-error filename is undefined until generateFilename
			resource.getFilename().toLowerCase();
			return { requestOptions };
		});
		registerAction('getReference', ({ resource, parentResource, originalReference }) => {
			if (!resource) {
				return { reference: parentResource.url + originalReference };
			}
			return { reference: null };
		});

		// @ts-expect-error unknown action
		registerAction('unknownAction', () => {});
		// @ts-expect-error generateFilename must return filename
		registerAction('generateFilename', () => ({ name: 'x' }));
	}
}

const options: Options = {
	urls: ['http://example.com/', { url: 'http://example.com/about', filename: 'about.html' }],
	directory: '/path/to/save',
	sources: [{ selector: 'img', attr: 'src' }, { selector: 'style' }],
	recursive: true,
	maxRecursiveDepth: 1,
	maxFileSize: 500 * 1024,
	request: { headers: { 'User-Agent': 'test' } },
	subdirectories: [{ directory: 'img', extensions: ['.jpg'] }],
	urlFilter: (url) => new URL(url).hostname === 'example.com',
	filenameGenerator: 'bySiteStructure',
	requestConcurrency: 2,
	plugins: [new MyPlugin()],
};

const result: Promise<Resource[]> = scrape(options);
result.then((resources) => resources.map((r) => [r.url, r.filename, r.children.length]));

scrape({ urls: 'http://example.com', directory: '/tmp/x' });
scrape({ ...defaultOptions, urls: 'http://example.com', directory: '/tmp/x' });

// @ts-expect-error urls is required
scrape({ directory: '/tmp/x' });
// @ts-expect-error directory is required
scrape({ urls: 'http://example.com' });
// @ts-expect-error unknown filename generator
scrape({ urls: 'http://example.com', directory: '/tmp/x', filenameGenerator: 'unknown' });

// Resource is exported as type only, it doesn't exist at runtime
// @ts-expect-error Resource cannot be used as a value
void (scrape as unknown instanceof Resource);
