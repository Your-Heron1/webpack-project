import { Configuration, WebpackOptionsNormalized } from 'webpack';
import CssMinimizerPlugin from 'css-minimizer-webpack-plugin';

interface IOptions {
	mode: WebpackOptionsNormalized['mode'];
}

export const getOptimizationOptions = (options: IOptions): Configuration['optimization'] => {
	const isProd = options.mode === 'production';

	return {
		minimize: isProd,
		minimizer: [
			'...',
			new CssMinimizerPlugin(),
		],
		splitChunks: {
			chunks: 'all',

			cacheGroups: {
				reactVendor: {
					test: /[\\/]node_modules[\\/](react|react-dom)[\\/]/,
					name: 'react-vendor',
					priority: 20,
				},

				vendors: {
					test: /[\\/]node_modules[\\/]/,
					name: 'vendors',
					priority: 10,
				},
			},
		},
	};
};