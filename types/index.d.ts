/// <reference types="node" />
import type { Buffer } from 'node:buffer';
import type { OptionsInit as GotOptions, Response as GotResponse } from 'got';

/** Type of a resource, detected by mime type or by file extension. */
export type ResourceType = 'html' | 'css' | 'js';

/** Encoding used to store the text of a resource and to save it. */
export type ResourceEncoding = 'binary' | 'utf8' | BufferEncoding;

/**
 * Downloaded resource. Returned by `scrape()` and passed to plugin actions.
 * Type only: the class is not exported at runtime.
 */
declare class Resource {
	constructor (url: string, filename?: string);

	/** Url of the resource. Updated to the final url after redirects. */
	url: string;
	/** Path where the resource is saved, relative to `directory`. `undefined` until `generateFilename` action set it. */
	filename: string | undefined;
	/** Resource type, `null` or `undefined` if it couldn't be detected. */
	type: ResourceType | null | undefined;
	/** Depth of the resource, `0` for urls passed in `urls` option. */
	depth: number;
	parent: Resource | null;
	children: Resource[];
	saved: boolean;
	encoding: ResourceEncoding;
	/** Resource content, set after the resource was downloaded. */
	text?: string;
	/** Metadata returned by `afterResponse` action. */
	metadata?: unknown;

	createChild (url: string, filename?: string): Resource;
	updateChild (oldChild: Resource, newChild: Resource): void;

	getUrl (): string;
	setUrl (url: string): void;
	getFilename (): string | undefined;
	setFilename (filename: string): void;
	getText (): string | undefined;
	setText (text: string): void;
	getDepth (): number;
	getType (): ResourceType | null | undefined;
	setType (type: ResourceType | null | undefined): void;
	getEncoding (): ResourceEncoding;
	setEncoding (encoding: ResourceEncoding): void;
	isHtml (): boolean;
	isCss (): boolean;
	isSaved (): boolean;
	setSaved (): void;
	setMetadata (metadata: unknown): void;
	toString (): string;
}

/** Url to download, as string or as object with custom filename. */
export type UrlItem = string | {
	url: string;
	/** Filename for the resource, defaults to `defaultFilename` option. */
	filename?: string;
};

/** Selects html elements (with cheerio selector) and attribute containing url of resource to download. */
export interface SourceRule {
	selector: string;
	/** Attribute with url. If not set, the content of the element is handled as css (for example for `<style>`). */
	attr?: string;
}

export interface SubdirectoryRule {
	directory: string;
	/** File extensions with leading dot, for example `.png`. */
	extensions: string[];
}

/** Name of a bundled filename generator. */
export type FilenameGenerator = 'byType' | 'bySiteStructure';

export interface Options {
	/** Urls to download. Required. */
	urls: UrlItem | UrlItem[];
	/** Path to save files to. Should not exist, it will be created by scraper. Required unless a custom `saveResource` action is used. */
	directory?: string;
	/** Resources to download. Defaults to all known resources. */
	sources?: SourceRule[];
	/** Follow hyperlinks in html files. Defaults to `false`. */
	recursive?: boolean;
	/** Maximum depth for hyperlinks. Defaults to `null` - no maximum. */
	maxRecursiveDepth?: number | null;
	/** Maximum depth for all dependencies. Defaults to `null` - no maximum. */
	maxDepth?: number | null;
	/** Maximum size of a resource in bytes, bigger resources are skipped. Defaults to `null` - no maximum. */
	maxFileSize?: number | null;
	/** Custom options for http module got. */
	request?: GotOptions;
	/** Subdirectories for file extensions. If `null` all files are saved to `directory`. */
	subdirectories?: SubdirectoryRule[] | null;
	/** Filename for index page. Defaults to `index.html`. */
	defaultFilename?: string;
	/** Remove `defaultFilename` from urls. Defaults to `false`. */
	prettifyUrls?: boolean;
	/** Continue downloading after error occurred. Defaults to `false`. */
	ignoreErrors?: boolean;
	/** Called for each found url to check whether it should be scraped. Defaults to `null` - no filter. */
	urlFilter?: ((url: string) => boolean) | null;
	/** Bundled filename generator. Defaults to `byType`. */
	filenameGenerator?: FilenameGenerator;
	/** Maximum amount of concurrent requests. Defaults to `Infinity`. */
	requestConcurrency?: number;
	/** Update references to resources which were not downloaded with absolute urls. `true` uses `sources`. */
	updateMissingSources?: boolean | SourceRule[];
	/** Plugins, applied in order they were added. */
	plugins?: Plugin[];
}

/** Options after normalization, as passed to `beforeStart` action. */
export interface NormalizedOptions extends Omit<Options, 'urls' | 'request' | 'plugins'> {
	urls: Array<{ url: string; filename: string }>;
	request: GotOptions;
	plugins: Plugin[];
	sources: SourceRule[];
	recursiveSources: SourceRule[];
	subdirectories: SubdirectoryRule[] | null;
	defaultFilename: string;
	prettifyUrls: boolean;
	ignoreErrors: boolean;
	recursive: boolean;
	requestConcurrency: number;
	urlFilter: ((url: string) => boolean) | null;
	maxRecursiveDepth: number | null;
	maxDepth: number | null;
	maxFileSize: number | null;
}

/** Scraper utils, passed to `beforeStart` action. */
export interface Utils {
	isUrl (path: string): boolean;
	getUrl (currentUrl: string, path: string): string;
	getUnixPath (filepath: string): string;
	getRelativePath (path1: string, path2: string): string;
	getFilenameFromUrl (url: string): string;
	getFilepathFromUrl (url: string): string;
	getFilenameExtension (filepath: string): string;
	getHashFromUrl (url: string): string;
	getHostFromUrl (url: string): string | null;
	shortenFilename (filename: string): string;
	prettifyFilename (filename: string, options: { defaultFilename: string }): string;
	normalizeUrl (url: string, options?: Record<string, unknown>): string;
	urlsEqual (url1: string, url2: string): boolean;
	isUriSchemaSupported (path: string): boolean;
	getTypeByMime (mimeType: string | null | undefined): ResourceType | undefined;
	getTypeByFilename (filename: string | null | undefined): ResourceType | undefined;
	extend<A extends object, B extends object = {}> (first: A, second?: B): Omit<A, keyof B> & B;
	union<T extends object> (first?: T[], second?: T[]): T[];
	isPlainObject (value: unknown): value is Record<string, unknown>;
	series<T> (promises: Array<() => T | Promise<T>>): Promise<T[]>;
	getCharsetFromCss (cssText: string): string | null;
	updateResourceEncoding (resource: Resource, encoding: ResourceEncoding): void;
}

/** Data of a downloaded resource, as passed to `generateFilename` action. */
export interface ResponseData {
	/** Final url after redirects. */
	url: string;
	mimeType: string | null;
	body: string;
	encoding: ResourceEncoding;
	metadata: unknown;
}

/** Result of `afterResponse` action when the resource should be saved. */
export interface AfterResponseResult {
	body: string | Buffer;
	/** Encoding used to save the file. Defaults to `binary`. */
	encoding?: ResourceEncoding;
	/** Any data to keep with the resource, available as `resource.metadata`. */
	metadata?: unknown;
}

type MaybePromise<T> = T | Promise<T>;

/** Action handlers by action name: parameters each action receives and the result it should return. Results of actions typed `unknown` are ignored. */
export interface Actions {
	beforeStart: (params: { options: NormalizedOptions; utils: Utils }) => unknown;
	afterFinish: () => unknown;
	error: (params: { error: Error }) => unknown;
	beforeRequest: (params: { resource: Resource; requestOptions: GotOptions }) => MaybePromise<{ requestOptions: GotOptions }>;
	/** Return `null` to skip the resource. */
	afterResponse: (params: { response: GotResponse<Buffer> }) => MaybePromise<string | Buffer | AfterResponseResult | GotResponse | null>;
	onResourceSaved: (params: { resource: Resource }) => unknown;
	onResourceError: (params: { resource: Resource; error: Error }) => unknown;
	saveResource: (params: { resource: Resource }) => unknown;
	generateFilename: (params: { resource: Resource; responseData: ResponseData }) => MaybePromise<{ filename: string }>;
	/** `resource` is `null` for resources which were not downloaded. Return `{reference: null}` to keep the original reference. */
	getReference: (params: { resource: Resource | null; parentResource: Resource; originalReference: string }) => MaybePromise<{ reference: string | null }>;
}

export type ActionName = keyof Actions;

export type RegisterAction = <Name extends ActionName>(name: Name, handler: Actions[Name]) => void;

export interface Plugin {
	apply (registerAction: RegisterAction): void;
}

export type { Resource };

/** Downloads urls and their resources. Resolves with resources created for `urls` option. */
declare function scrape (options: Options): Promise<Resource[]>;

export default scrape;
