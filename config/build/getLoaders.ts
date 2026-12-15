import MiniCssExtractPlugin from 'mini-css-extract-plugin';
import type { RuleSetRule, WebpackOptionsNormalized } from 'webpack';

interface IOptions {
	mode: WebpackOptionsNormalized['mode'];
}

export const getLoaders = (options: IOptions): RuleSetRule => {
	const isDev = options.mode === 'development';

	return {
		rules: [
			{
				test: /\.tsx?$/,
				use: [
					{
						loader: "swc-loader",
						options: {
							jsc: {
								parser: {
										syntax: "typescript",
										tsx: true,
								},
								transform: {
									react: {
										runtime: isDev ? 'automatic' : 'classic',
										development: isDev,
										refresh: isDev,  
									},
								},
							}
						}
				}
				],
				exclude: /node_modules/,
			},
			// {
			// 	test: /\.css$/,
			// 	exclude: /\.module\.css$/, // Исключаем модули
			// 	use: [
			// 		isDev ? 'style-loader' : MiniCssExtractPlugin.loader,
			// 		'css-loader',
			// 	],
			// },
			{
				test: /\.module\.css$/,
				use: [
					isDev ? 'style-loader' : MiniCssExtractPlugin.loader,
					{
						loader: 'css-loader',
						options: {
							modules: {
								localIdentName: isDev ? '[path][name]__[local]' : '[hash:base64:8]',
								namedExport: false,
							},
						},
					},
				],
			},
			{
				test: /\.svg$/i,
				issuer: /\.[jt]sx?$/,
				use: [{
					loader: '@svgr/webpack',
					options: {
						icon: true,
						svgoConfig: {
							plugins: [{ name: 'convertColors', params: { currentClor: true } }],
						}
					},
				}],
			},
			{
				test: /\.(png|jpe?g|gif|webp)$/i,
				type: 'asset/resource',
			}
		],
	};
};