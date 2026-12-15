import {
	DefinePlugin,
	SourceMapDevToolPlugin,
	type WebpackOptionsNormalized,
	type WebpackPluginInstance,
} from 'webpack';
import MiniCssExtractPlugin from 'mini-css-extract-plugin';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import ReactRefreshWebpackPlugin from '@pmmmwh/react-refresh-webpack-plugin';
import { BundleAnalyzerPlugin } from 'webpack-bundle-analyzer';
import ForkTsCheckerWebpackPlugin from 'fork-ts-checker-webpack-plugin';

interface IOptions {
	mode: WebpackOptionsNormalized['mode'];
	htmlTemplate: string;
	analyzerEnabled?: boolean;
	analyzerOptions?: {
		statsFilename: string;
		reportFilename: string;
	}
}

export const getPlugins = (options: IOptions): WebpackPluginInstance[] => {
	const isDev = options.mode === 'development';
	const isProd = options.mode === 'production';
	const { analyzerEnabled, analyzerOptions } = options;
	const applyAnalyzer = analyzerEnabled && analyzerOptions;

	const plugins =  [
		new HtmlWebpackPlugin({
			template: options.htmlTemplate,
			favicon: './public/favicon.png',
			title: 'Заголовок вкладки',
		}),
		new DefinePlugin({
			'process.env.NODE_ENV': JSON.stringify(isProd ? 'production' : 'development'),
		}),
		!isDev && new MiniCssExtractPlugin({
			filename: 'css/[name].[contenthash].css',
			// chunkFilename: 'css/[name].[contenthash].css',
		}),
		isDev && new ReactRefreshWebpackPlugin(),
		isDev && new SourceMapDevToolPlugin({
			filename: "[file].map[query]",
			exclude: ["vendor.js"],
		}),
		applyAnalyzer && new BundleAnalyzerPlugin({
			analyzerMode: "static",
			reportFilename: analyzerOptions.reportFilename,
			generateStatsFile: true,
			statsFilename: analyzerOptions.statsFilename,
		}),
		// isDev && new ForkTsCheckerWebpackPlugin(),
	];

	return plugins.filter(plugin => plugin !== false && plugin !== undefined);
};