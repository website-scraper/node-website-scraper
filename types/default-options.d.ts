import type { Options, SourceRule, SubdirectoryRule } from './index.js';
import type { OptionsInit as GotOptions } from 'got';

type DefaultOptions = Required<Pick<Options,
	'defaultFilename' | 'prettifyUrls' | 'recursive' | 'ignoreErrors' | 'requestConcurrency'
>> & {
	sources: SourceRule[];
	subdirectories: SubdirectoryRule[];
	request: GotOptions;
	urlFilter: null;
	maxRecursiveDepth: null;
	maxDepth: null;
	maxFileSize: null;
};

declare const defaultOptions: DefaultOptions;

export default defaultOptions;
