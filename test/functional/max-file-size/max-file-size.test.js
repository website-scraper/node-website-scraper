import * as chai from 'chai';
chai.should();

import '../../utils/assertions.js';
import nock from 'nock';
import fs from 'fs';
import scrape from 'website-scraper';

const testDirname = './test/functional/max-file-size/.tmp';
const mockDirname = './test/functional/max-file-size/mocks';

describe('Functional: maxFileSize', () => {

	beforeEach(() => {
		nock.cleanAll();
		nock.disableNetConnect();
	});

	afterEach(() => {
		nock.cleanAll();
		nock.enableNetConnect();
		fs.rmSync(testDirname, {recursive: true, force: true});
	});

	it('should skip resources bigger than maxFileSize', async () => {
		const options = {
			urls: [ 'http://example.com/' ],
			directory: testDirname,
			subdirectories: null,
			maxFileSize: 1000
		};

		nock('http://example.com/').get('/').replyWithFile(200, mockDirname + '/index.html', {'content-type': 'text/html'});
		nock('http://example.com/').get('/small.css').reply(200, 'body { color: red; }', {'content-type': 'text/css'});
		nock('http://example.com/').get('/small.png').reply(200, Buffer.alloc(1000), {'content-type': 'image/png', 'content-length': '1000'});
		nock('http://example.com/').get('/big.png').reply(200, Buffer.alloc(1001), {'content-type': 'image/png', 'content-length': '1001'});

		await scrape(options);

		fs.existsSync(`${testDirname}/index.html`).should.be.eql(true);
		fs.existsSync(`${testDirname}/small.css`).should.be.eql(true);
		fs.existsSync(`${testDirname}/small.png`).should.be.eql(true);
		fs.existsSync(`${testDirname}/big.png`).should.be.eql(false);

		const indexHtml = fs.readFileSync(`${testDirname}/index.html`).toString();
		indexHtml.should.contain('src="small.png"');
		indexHtml.should.contain('src="big.png"');
	});

	it('should skip the root page if it is bigger than maxFileSize', async () => {
		const options = {
			urls: [ 'http://example.com/' ],
			directory: testDirname,
			subdirectories: null,
			maxFileSize: 10
		};

		nock('http://example.com/').get('/').replyWithFile(200, mockDirname + '/index.html', {'content-type': 'text/html'});

		await scrape(options);

		fs.existsSync(`${testDirname}/index.html`).should.be.eql(false);
	});
});
