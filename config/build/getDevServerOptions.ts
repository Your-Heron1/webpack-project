import { WebpackOptionsNormalized } from 'webpack';

interface IOptions {
	mode: WebpackOptionsNormalized['mode'];
	port?: number | string;
	host:  string;
}

export const getDevServerOptions = (options: IOptions) => {
	return {
		port: options.port || 3000,
		host: options.host,
		hot: true,
		historyApiFallback: true,
	};
}