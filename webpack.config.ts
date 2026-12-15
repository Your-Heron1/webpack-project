import path from "node:path";
import webpack from "webpack";

import { getLoaders } from './config/build/getLoaders';
import { getPlugins } from './config/build/getPlugins';
import { getOptimizationOptions } from './config/build/getOptimizationOptions';
import { getDevServerOptions } from './config/build/getDevServerOptions';
import 'webpack-dev-server';

interface EnvVariables {
	mode?: 'development' | 'production';
	port?: number;
	analyzer?: boolean
}

const paths = {
	entry: path.resolve(__dirname, 'src', 'index.tsx'),
	entry2: path.resolve(__dirname, 'src/entry2', 'index.ts'),
	outputPath: path.resolve(__dirname, 'dist'),
	htmlTemplate: path.resolve(__dirname, 'public', 'index.html'),
	resolveAlias: path.resolve(__dirname, "src/*"),
	analyzerOptions: {
		reportFilename: path.resolve(__dirname, 'dist/reports/report.html'),
		statsFilename: path.resolve(__dirname, 'dist/reports/stats.json'),
	},
};

const getConfig = (env: EnvVariables, options: webpack.WebpackOptionsNormalized ): webpack.Configuration => ({
	mode: options.mode ?? 'production',
	entry: {
		main: paths.entry,
		helloWorldEntry2: paths.entry2,
	},
	resolve: {
		extensions: [".tsx", ".ts", ".js"],
		alias: {
			"@/*": paths.resolveAlias,
		},
	},
	output: {
		filename: '[name].[contenthash:8].js',
		chunkFilename: '[name].[contenthash:8].chunk.js',
		path: paths.outputPath,
		clean: true,
	},
	devServer: getDevServerOptions({
		mode: options.mode,
		host: 'localhost',
		port: env.port,
	}),
	optimization: getOptimizationOptions({ mode: options.mode }),
	module: getLoaders({ mode: options.mode }),
	plugins: getPlugins({
		mode: options.mode,
		htmlTemplate: paths.htmlTemplate,
		analyzerEnabled: env.analyzer,
		analyzerOptions: paths.analyzerOptions,
	}),
});

export default getConfig;