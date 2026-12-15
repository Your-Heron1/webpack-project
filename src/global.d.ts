declare module "*.css" {
	const styles: { [key: string]: string };
	export default styles;
}

declare module '*.module.css' {
	const styles: Record<string, string>;
	export default styles;
}

declare module "*.svg" {
	const content: React.FunctionComponent<React.SVGAttributes<SVGElement>>;
	export default content;
}

declare module "*.png" {
	const content: string;
	export default content;
	}