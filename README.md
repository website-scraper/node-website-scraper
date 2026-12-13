[![Version](https://img.shields.io/npm/v/website-scraper.svg?style=flat)](https://www.npmjs.org/package/website-scraper)
[![Downloads](https://img.shields.io/npm/dm/website-scraper.svg?style=flat)](https://www.npmjs.org/package/website-scraper)
[![Node.js CI](https://github.com/website-scraper/node-website-scraper/actions/workflows/node.js.yml/badge.svg)](https://github.com/website-scraper/node-website-scraper)
[![Code Coverage](https://qlty.sh/gh/website-scraper/projects/node-website-scraper/coverage.svg)](https://qlty.sh/gh/website-scraper/projects/node-website-scraper)
[![Coverage Status](https://coveralls.io/repos/github/website-scraper/node-website-scraper/badge.svg?branch=master)](https://coveralls.io/github/website-scraper/node-website-scraper?branch=master)

# website-scraper

Download the website to the local directory (including all css, images, js, etc.)

[Options](#usage) | [Plugins](#plugins) | [Security](#security) | [Log and debug](#log-and-debug) | [Frequently Asked Questions](https://github.com/website-scraper/node-website-scraper/blob/master/docs/FAQ.md) | [Contributing](https://github.com/website-scraper/node-website-scraper/blob/master/CONTRIBUTING.md) | [Code of Conduct](https://github.com/website-scraper/node-website-scraper/blob/master/CODE_OF_CONDUCT.md)

## Sponsorship

Maintenance of this project is made possible by all the [contributors](https://github.com/website-scraper/node-website-scraper/graphs/contributors) and [sponsors](https://github.com/sponsors/s0ph1e). If you'd like to sponsor this project and have your logo appear below click [here](https://github.com/sponsors/s0ph1e) 💖

### Platinum sponsors

<table>
  <tr>
    <td width="268">
      <a href="https://byteful.com/?utm_source=github&utm_medium=github-sponsor&utm_campaign=scraper_github_sponsorship" target="_blank" title="Ethically sourced residential proxy infrastructure powering web scraping and AI agents">
        <img src="https://raw.githubusercontent.com/website-scraper/node-website-scraper/master/images/sponsors/byteful.svg">
      </a>
    </td>
    <td>
      <a href="https://byteful.com/?utm_source=github&utm_medium=github-sponsor&utm_campaign=scraper_github_sponsorship" target="_blank">Byteful</a> supplies ethical residential, mobile, ISP, and datacenter proxies, plus scraping and AI automation tools. Use code NODESCRAPER10: 10% off residential proxies.
    </td>
  </tr>
  <tr>
    <td width="268">
      <a href="https://www.rapidproxy.io/?ref=scrap" target="_blank" title="RapidProxy — Reliable Proxies for Web Scraping">
        <img src="https://raw.githubusercontent.com/website-scraper/node-website-scraper/master/images/sponsors/rapidproxy.png" height="100px">
      </a>
    </td>
    <td>
      Power your website scraping projects with <a href="https://www.rapidproxy.io/?ref=scrap" target="_blank">RapidProxy's</a> 90M+ residential IPs across 195+ countries. Traffic never expires.
      Get 10% OFF with code RAPID10.
    </td>
  </tr>
</table>

### Sponsors

<!-- sponsors --><a href="https://github.com/aivus"><img src="https:&#x2F;&#x2F;github.com&#x2F;aivus.png" width="60px" alt="User avatar: Illia Antypenko" /></a><a href="https://github.com/swissspidy"><img src="https:&#x2F;&#x2F;github.com&#x2F;swissspidy.png" width="60px" alt="User avatar: Pascal Birchler" /></a><a href="https://github.com/itscarlosrufo"><img src="https:&#x2F;&#x2F;github.com&#x2F;itscarlosrufo.png" width="60px" alt="User avatar: Carlos Rufo" /></a><a href="https://github.com/francescamarano"><img src="https:&#x2F;&#x2F;github.com&#x2F;francescamarano.png" width="60px" alt="User avatar: Francesca Marano" /></a><a href="https://github.com/github"><img src="https:&#x2F;&#x2F;github.com&#x2F;github.png" width="60px" alt="User avatar: GitHub" /></a><a href="https://github.com/Belrestro"><img src="https:&#x2F;&#x2F;github.com&#x2F;Belrestro.png" width="60px" alt="User avatar: Andrew Vorobiov" /></a><a href="https://github.com/Effiezhu"><img src="https:&#x2F;&#x2F;github.com&#x2F;Effiezhu.png" width="60px" alt="User avatar: " /></a><a href="https://github.com/madebyyusuf"><img src="https:&#x2F;&#x2F;github.com&#x2F;madebyyusuf.png" width="60px" alt="User avatar: Yusuf" /></a><a href="https://github.com/Alex-Byteful"><img src="https:&#x2F;&#x2F;github.com&#x2F;Alex-Byteful.png" width="60px" alt="User avatar: Alex-Byteful" /></a><a href="https://github.com/Proxy-Network-RS"><img src="https:&#x2F;&#x2F;github.com&#x2F;Proxy-Network-RS.png" width="60px" alt="User avatar: Mescent Network Inc" /></a><!-- sponsors -->

## Requirements
* nodejs version >= 22.12.0
* website-scraper since v5 is pure ESM (it doesn't work with CommonJS), [read more in release v5.0.0 docs](https://github.com/website-scraper/node-website-scraper/releases/tag/v5.0.0)

## Installation
```
npm install website-scraper
```

## Usage
```javascript
import scrape from 'website-scraper'; // only as ESM, no CommonJS
const options = {
  urls: ['http://nodejs.org/'],
  directory: '/path/to/save/'
};

// with async/await
const result = await scrape(options);

// with promise
scrape(options).then((result) => {});
```

**Note:** by default dynamic websites (where content is loaded by js) may not be saved correctly because `website-scraper` doesn't execute js, it only parses http responses for html and css files. If you need to download a dynamic website take a look at [website-scraper-puppeteer](https://github.com/website-scraper/website-scraper-puppeteer).


## options
* [urls](#urls) - urls to download, *required*
* [directory](#directory) - path to save files, *required*
* [sources](#sources) - selects which resources should be downloaded
* [recursive](#recursive) - follow hyperlinks in html files
* [maxRecursiveDepth](#maxrecursivedepth) - maximum depth for hyperlinks
* [maxDepth](#maxdepth) - maximum depth for all dependencies
* [maxFileSize](#maxfilesize) - maximum size of a resource in bytes
* [request](#request) - custom options for http module [got](https://github.com/sindresorhus/got#options)
* [subdirectories](#subdirectories) - subdirectories for file extensions
* [defaultFilename](#defaultfilename) - filename for index page
* [prettifyUrls](#prettifyurls) - prettify urls
* [ignoreErrors](#ignoreerrors) - whether to ignore errors on resource downloading
* [urlFilter](#urlfilter) - skip some urls
* [filenameGenerator](#filenamegenerator) - generate filename for downloaded resource
* [requestConcurrency](#requestconcurrency) - set maximum concurrent requests
* [plugins](#plugins) - plugins, allow to customize filenames, request options, response handling, saving to storage, etc.

Default options you can find in [lib/config/defaults.js](https://github.com/website-scraper/node-website-scraper/blob/master/lib/config/defaults.js) or get them using 
```javascript
import defaultOptions from 'website-scraper/defaultOptions';
```

#### urls
Array of objects which contain urls to download and filenames for them. **_Required_**.
```javascript
scrape({
  urls: [
    'http://nodejs.org/',	// Will be saved with default filename 'index.html'
    {url: 'http://nodejs.org/about', filename: 'about.html'},
    {url: 'http://blog.nodejs.org/', filename: 'blog.html'}
  ],
  directory: '/path/to/save'
});
```

#### directory
String, absolute path to directory where downloaded files will be saved. Directory should not exist. It will be created by scraper. **_Required_**.
How to download website to existing directory and why it's not supported by default - check [here](https://github.com/website-scraper/node-website-scraper/blob/master/docs/FAQ.md#q-im-getting-directory-exists-error-can-i-save-website-to-existing-directory).

#### sources
Array of objects to download, specifies selectors and attribute values to select files for downloading. By default scraper tries to download all possible resources. Scraper uses cheerio to select html elements so `selector` can be any [selector that cheerio supports](https://github.com/cheeriojs/cheerio#selectors).
```javascript
// Downloading images, css files and scripts
scrape({
  urls: ['http://nodejs.org/'],
  directory: '/path/to/save',
  sources: [
    {selector: 'img', attr: 'src'},
    {selector: 'link[rel="stylesheet"]', attr: 'href'},
    {selector: 'script', attr: 'src'}
  ]
});
```

#### recursive
Boolean, if `true` scraper will follow hyperlinks in html files. Don't forget to set `maxRecursiveDepth` to avoid infinite downloading. Defaults to `false`.

#### maxRecursiveDepth
Positive number, maximum allowed depth for hyperlinks. Other dependencies will be saved regardless of their depth. Defaults to `null` - no maximum recursive depth set.

#### maxDepth
Positive number, maximum allowed depth for all dependencies. Defaults to `null` - no maximum depth set.
In most of cases you need [maxRecursiveDepth](#maxRecursiveDepth) instead of this option.

The difference between [maxRecursiveDepth](#maxRecursiveDepth) and [maxDepth](#maxDepth) is that
* maxDepth is for all type of resources, so if you have
  > maxDepth=1 AND html (depth 0) ⟶ html (depth 1) ⟶ img (depth 2)

  last image will be filtered out by depth

* maxRecursiveDepth is only for html resources, so if you have
  > maxRecursiveDepth=1 AND html (depth 0) ⟶ html (depth 1) ⟶ img (depth 2)

  only html resources with depth 2 will be filtered out, last image will be downloaded

#### maxFileSize
Positive number, maximum allowed size of a resource in bytes. Resources bigger than that are skipped: the download is aborted as soon as the limit is exceeded (or immediately, if the `content-length` header already reports a bigger size), the resource is not saved, and references to it are left unchanged. Defaults to `null` - no maximum file size set.
```javascript
// skip files bigger than 500 KB
scrape({
  urls: ['http://example.com/'],
  directory: '/path/to/save',
  maxFileSize: 500 * 1024
});
```

#### request
Object, custom options for http module [got](https://github.com/sindresorhus/got#options) which is used inside website-scraper. Allows to set retries, cookies, userAgent, encoding, etc.
```javascript
// use same request options for all resources
scrape({
  urls: ['http://example.com/'],
  directory: '/path/to/save',
  request: {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Linux; Android 4.2.1; en-us; Nexus 4 Build/JOP40D) AppleWebKit/535.19 (KHTML, like Gecko) Chrome/18.0.1025.166 Mobile Safari/535.19'
    }
  }
});
```

#### subdirectories
Array of objects, specifies subdirectories for file extensions. If `null` all files will be saved to `directory`.
```javascript
/* Separate files into directories:
  - `img` for .jpg, .png, .svg (full path `/path/to/save/img`)
  - `js` for .js (full path `/path/to/save/js`)
  - `css` for .css (full path `/path/to/save/css`)
*/
scrape({
  urls: ['http://example.com'],
  directory: '/path/to/save',
  subdirectories: [
    {directory: 'img', extensions: ['.jpg', '.png', '.svg']},
    {directory: 'js', extensions: ['.js']},
    {directory: 'css', extensions: ['.css']}
  ]
});
```

#### defaultFilename
String, filename for index page. Defaults to `index.html`.

#### prettifyUrls
Boolean, whether urls should be 'prettified', by having the `defaultFilename` removed. Defaults to `false`.

#### ignoreErrors
Boolean, if `true` scraper will continue downloading resources after error occurred, if `false` - scraper will finish process and return error. Defaults to `false`.
Errors thrown by plugin actions while handling a resource (including [onResourceSaved](#onresourcesaved)) are treated the same way.

#### urlFilter
Function which is called for each url to check whether it should be scraped. Defaults to `null` - no url filter will be applied.
```javascript
// Links to other websites are filtered out by the urlFilter
scrape({
  urls: ['http://example.com/'],
  urlFilter: function(url) {
    return url.indexOf('http://example.com') === 0;
  },
  directory: '/path/to/save'
});
```
`urlFilter` is called for every url found in downloaded content and, when such a resource is redirected, for the url it was redirected to. It is not called for the urls passed in [urls](#urls), validate those before calling `scrape`. See [Security](#security) for how to restrict destinations for all requests.

#### filenameGenerator
String (name of the bundled filenameGenerator). Filename generator determines path in file system where the resource will be saved.

###### byType (default)
When the `byType` filenameGenerator is used the downloaded files are saved by extension (as defined by the `subdirectories` setting) or directly in the `directory` folder, if no subdirectory is specified for the specific extension.

###### bySiteStructure
When the `bySiteStructure` filenameGenerator is used the downloaded files are saved in `directory` using same structure as on the website:
- `/` => `DIRECTORY/example.com/index.html`
- `/about` => `DIRECTORY/example.com/about/index.html`
- `//cdn.example.com/resources/jquery.min.js` => `DIRECTORY/cdn.example.com/resources/jquery.min.js`

```javascript
scrape({
  urls: ['http://example.com/'],
  urlFilter: (url) => url.startsWith('http://example.com'), // Filter links to other websites
  recursive: true,
  maxRecursiveDepth: 10,
  filenameGenerator: 'bySiteStructure',
  directory: '/path/to/save'
});
```

#### requestConcurrency
Number, maximum amount of concurrent requests. Defaults to `Infinity`.


#### plugins

Plugins allow to extend scraper behaviour

* [Built-in plugins](#built-in-plugins)
* [Existing plugins](#existing-plugins)
* [Create plugin](#create-plugin)
* Create action
    * [beforeStart](#beforestart)
    * [afterFinish](#afterfinish)
    * [error](#error)
    * [beforeRequest](#beforerequest)
    * [afterResponse](#afterresponse)
    * [onResourceSaved](#onresourcesaved)
    * [onResourceError](#onresourceerror)
    * [saveResource](#saveresource)
    * [generateFilename](#generatefilename)
    * [getReference](#getreference)

##### Built-in plugins
Scraper has built-in plugins which are used by default if not overwritten with custom plugins. You can find them in [lib/plugins](lib/plugins) directory. These plugins are intended for internal use but can be copied if the behaviour of the plugins needs to be extended / changed.

One built-in plugin is opt-in and exported for use in your application:
* [BlockPrivateAddressesPlugin](#blockprivateaddressesplugin) - rejects requests to loopback, link-local, private and other non-public addresses

##### BlockPrivateAddressesPlugin
website-scraper requests the urls passed in [urls](#urls) and, by default, every resource referenced by the downloaded content, following redirects. It does not check whether a destination is a public address, because mirroring intranet, staging or localhost sites is a legitimate use. If your application scrapes urls supplied by untrusted users, a page you are asked to download can make the scraper request internal services and save their responses to the output directory (server-side request forgery).

Add this plugin to reject such requests. It checks the url of every requested resource (including the initial `urls`), every redirect target and every address a hostname resolves to, against loopback, link-local, private, CGNAT, multicast, reserved and documentation ranges for IPv4 and IPv6, including IPv4-mapped IPv6 addresses. A blocked request fails like any other request error, so combine it with [ignoreErrors](#ignoreerrors) to skip blocked resources and continue. Use [urlFilter](#urlfilter) in addition to restrict hosts further, for example to an allowlist.
```javascript
import scrape, { BlockPrivateAddressesPlugin } from 'website-scraper';

await scrape({
  urls: [untrustedUrl],
  directory: '/path/to/save',
  ignoreErrors: true,
  plugins: [ new BlockPrivateAddressesPlugin() ]
});
```
If the plugin's policy does not fit your deployment, copy [lib/plugins/block-private-addresses-plugin.js](lib/plugins/block-private-addresses-plugin.js) and adjust the ranges.

##### Existing plugins
* [website-scraper-puppeteer](https://github.com/website-scraper/website-scraper-puppeteer) - download dynamic (rendered with js) websites using puppeteer
* [website-scraper-existing-directory](https://github.com/website-scraper/website-scraper-existing-directory) - save files to existing directory

##### Create plugin

Plugin is object with `.apply` method, can be used to change scraper behavior.

`.apply` method takes one argument - `registerAction` function which allows to add handlers for different actions. Action handlers are functions that are called by scraper on different stages of downloading website. For example `generateFilename` is called to generate filename for resource based on its url, `onResourceError` is called when error occurred during requesting/handling/saving resource.

You can add multiple plugins which register multiple actions. Plugins will be applied in order they were added to options.
All actions should be regular or async functions. Scraper will call actions of specific type in order they were added and use result (if supported by action type) from last action call.

List of supported actions with detailed descriptions and examples you can find below.
```javascript
class MyPlugin {
	apply(registerAction) {
		registerAction('beforeStart', async ({options}) => {});
		registerAction('afterFinish', async () => {});
		registerAction('error', async ({error}) => {console.error(error)});
		registerAction('beforeRequest', async ({resource, requestOptions}) => ({requestOptions}));
		registerAction('afterResponse', async ({response}) => response.body);
		registerAction('onResourceSaved', ({resource}) => {});
		registerAction('onResourceError', ({resource, error}) => {});
		registerAction('saveResource', async ({resource}) => {});
		registerAction('generateFilename', async ({resource}) => {})
		registerAction('getReference', async ({resource, parentResource, originalReference}) => {})
	}
}

scrape({
  urls: ['http://example.com/'],
  directory: '/path/to/save',
  plugins: [ new MyPlugin() ]
});
```

##### beforeStart
Action `beforeStart` is called before downloading is started. It can be used to initialize something needed for other actions.

Parameters - object which includes:
* options - scraper normalized options object passed to scrape function
* utils - scraper [utils](https://github.com/website-scraper/node-website-scraper/blob/master/lib/utils/index.js)

```javascript
registerAction('beforeStart', async ({options, utils}) => {});
```

##### afterFinish
Action afterFinish is called after all resources downloaded or error occurred. Good place to shut down/close something initialized and used in other actions.

No parameters.
```javascript
registerAction('afterFinish', async () => {});
```

##### error
Action error is called when error occurred.

Parameters - object which includes:
* error - Error object
```javascript
registerAction('error', async ({error}) => {console.log(error)});
```

##### beforeRequest
Action beforeRequest is called before requesting resource. You can use it to customize request options per resource, for example if you want to use different encodings for different resource types or add something to querystring.

Parameters - object which includes:
* resource - [Resource](https://github.com/website-scraper/node-website-scraper/blob/master/lib/resource.js) object
* requestOptions - default options for http module [got](https://github.com/sindresorhus/got#options) or options returned by previous beforeRequest action call

Should return object which includes custom options for [got](https://github.com/sindresorhus/got#options) module.
If multiple actions `beforeRequest` added - scraper will use `requestOptions` from last one.
```javascript
// Add ?myParam=123 to querystring for resource with url 'http://example.com'
registerAction('beforeRequest', async ({resource, requestOptions}) => {
	if (resource.getUrl() === 'http://example.com') {
		return {requestOptions: extend(requestOptions, {searchParams: {myParam: 123}})};
	}
	return {requestOptions};
});

// Add random delays between requests
registerAction('beforeRequest', async ({resource, requestOptions}) => {
	const time = Math.round(Math.random() * 10000);
	await new Promise((resolve) => setTimeout(resolve, time));
	return {requestOptions};
});
```

##### afterResponse
Action afterResponse is called after each response, it allows to customize resource or reject its saving.

Parameters - object which includes:
* response - response object from http module [got](https://github.com/sindresorhus/got#response)

Return resolved `Promise` with:
  * object if the resource should be saved, object should contain next properties:
    * `body` (string, required)
    * `encoding` (`binary` or `utf8`) is used to save the file, binary is used by default.
    * `metadata` (object) - everything you want to save for this resource (like headers, original text, timestamps, etc.), scraper will not use this field at all, it is only for the result
  * or null if the resource should be skipped

If multiple actions `afterResponse` are added - the scraper will use the result from the last one.
```javascript
// Do not save resources that responded with 404 not found status code
registerAction('afterResponse', ({response}) => {
	if (response.statusCode === 404) {
		return null;
	} else {
		return {
			body: response.body,
			encoding: 'utf8',
			metadata: {
				headers: response.headers,
				someOtherData: [ 1, 2, 3 ]
			}
		}
	}
});
```

##### onResourceSaved
Action onResourceSaved is called each time after a resource is saved (to file system or other storage with 'saveResource' action).

Parameters - object which includes:
* resource - [Resource](https://github.com/website-scraper/node-website-scraper/blob/master/lib/resource.js) object

Scraper ignores the result returned from this action. It doesn't wait for the action before saving other resources, but it waits for all pending onResourceSaved and onResourceError actions before running afterFinish and resolving `scrape()`. If the action throws or rejects, it is handled like any other resource error: [onResourceError](#onresourceerror) is called for the resource, and if [ignoreErrors](#ignoreerrors) is `false` `scrape()` is rejected with this error. Since scraper doesn't wait for this action, the rejection happens after all resources are downloaded and pending actions are finished, not immediately.
```javascript
registerAction('onResourceSaved', ({resource}) => console.log(`Resource ${resource.url} saved!`));
```

##### onResourceError
Action onResourceError is called each time a resource's downloading/handling/saving fails

Parameters - object which includes:
* resource - [Resource](https://github.com/website-scraper/node-website-scraper/blob/master/lib/resource.js) object
* error - Error object

Scraper ignores the result returned from this action. Like onResourceSaved, `scrape()` waits for pending onResourceError actions before running afterFinish. If the action throws or rejects, the error is only logged to the `website-scraper:warn` logger (see [Log and debug](#log-and-debug)).
```javascript
registerAction('onResourceError', ({resource, error}) => console.log(`Resource ${resource.url} has error ${error}`));
```

##### generateFilename
Action generateFilename is called to determine path in file system where the resource will be saved.

Parameters - object which includes:
* resource - [Resource](https://github.com/website-scraper/node-website-scraper/blob/master/lib/resource.js) object
* responseData - object returned from afterResponse action, contains `url`, `mimeType`, `body`, `metadata` properties

Should return object which includes:
* filename - String, relative to `directory` path for specified resource

If multiple actions `generateFilename` added - scraper will use result from last one.

Default plugins which generate filenames: [byType](https://github.com/website-scraper/node-website-scraper/blob/master/lib/plugins/generate-filenamy-by-type-plugin.js), [bySiteStructure](https://github.com/website-scraper/node-website-scraper/blob/master/lib/plugins/generate-filenamy-by-site-structure-plugin.js)
```javascript
// Generate random filename
import crypto from 'crypto';
registerAction('generateFilename', ({resource}) => {
  return {filename: crypto.randomBytes(20).toString('hex')};
});
```

##### getReference
Action getReference is called to retrieve reference to resource for parent resource. Can be used to customize reference to resource, for example, update missing resource (which was not loaded) with absolute url. By default reference is relative path from `parentResource` to `resource` (see [GetRelativePathReferencePlugin](https://github.com/website-scraper/node-website-scraper/blob/master/lib/plugins/get-relative-path-reference-plugin.js)).

Parameters - object which includes:
* resource - [Resource](https://github.com/website-scraper/node-website-scraper/blob/master/lib/resource.js) object
* parentResource - [Resource](https://github.com/website-scraper/node-website-scraper/blob/master/lib/resource.js) object
* originalReference - string, original reference to `resource` in `parentResource`

Should return object which includes:
* reference - string or null, reference to `resource` for `parentResource`. If you don't want to update reference - return null

If multiple actions `getReference` added - scraper will use result from last one.
```javascript
// Use relative filenames for saved resources and absolute urls for missing
registerAction('getReference', ({resource, parentResource, originalReference}) => {
  if (!resource) {
    return {reference: parentResource.url + originalReference}
  }
  return {reference: utils.getRelativePath(parentResource.filename, resource.filename)};
});
```


##### saveResource
Action saveResource is called to save file to some storage. Use it to save files where you need: to dropbox, amazon S3, existing directory, etc. By default all files are saved in local file system to new directory passed in `directory` option (see [SaveResourceToFileSystemPlugin](https://github.com/website-scraper/node-website-scraper/blob/master/lib/plugins/save-resource-to-fs-plugin.js)).

Parameters - object which includes:
* resource - [Resource](https://github.com/website-scraper/node-website-scraper/blob/master/lib/resource.js) object

If multiple actions `saveResource` added - resource will be saved to multiple storages.
```javascript
registerAction('saveResource', async ({resource}) => {
  const filename = resource.getFilename();
  const text = resource.getText();
  await saveItSomewhere(filename, text);
});
```

## Security
website-scraper requests the urls passed in [urls](#urls) and, by default, every resource referenced by the downloaded content (images, scripts, stylesheets, iframes, media, ...), following redirects. It does not check whether a destination is a public, private, loopback or link-local address, because mirroring intranet, staging or localhost sites is a legitimate use.

If your application scrapes urls supplied by untrusted users, treat the supplied urls and every url found in the downloaded content as untrusted. Without restrictions, a page you are asked to download can make the scraper request internal services and save their responses to the output directory (server-side request forgery). Use [urlFilter](#urlfilter) to restrict discovered urls and a [beforeRequest](#beforerequest) action to validate every request, including redirects and resolved addresses. A complete example is in [SECURITY.md](https://github.com/website-scraper/node-website-scraper/blob/master/SECURITY.md).

Please report security issues privately through [GitHub security advisories](https://github.com/website-scraper/node-website-scraper/security/advisories/new).

## result
Array of [Resource](https://github.com/website-scraper/node-website-scraper/blob/master/lib/resource.js) objects containing:
- `url`: url of loaded page
- `filename`: filename where page was saved (relative to `directory`)
- `children`: array of children Resources

## Log and debug
This module uses [debug](https://github.com/visionmedia/debug) to log events. To enable logs you should use environment variable `DEBUG`.
The next command will log everything from website-scraper
```bash
export DEBUG=website-scraper*; node app.js
```

Module has different loggers for levels: `website-scraper:error`, `website-scraper:warn`, `website-scraper:info`, `website-scraper:debug`, `website-scraper:log`. Please read [debug](https://github.com/visionmedia/debug) documentation to find how to include/exclude specific loggers.
