import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import ReactDOM from "react-dom/client";
import { Outlet } from "react-router";

import AboutPageRoute from '@/pages/About';
import PostsPageRoute from '@/pages/Posts';
import { unusedPostsFunc } from '@/pages/Posts/Posts';
import { calc } from '@/exportedExampoleCode';
import { usedFunction } from '@/treeShakeCheck';
import styles from './styles.module.css';

const unusedFuncCall = () => { console.log('main unusedFuncCall'); };
usedFunction();

function App() {
	return (
		<div>
			<div><span>Hello World</span></div>
			<div><span>{calc('dsa')}</span></div>
			<div className={styles.square}></div>
			<Outlet />
		</div>
	);
}

const router = createBrowserRouter([
	{
		path: '/',
		element: <App />,
		children: [
			{
				path: 'about',
				element: <AboutPageRoute />,
			},
			{
				path: 'posts',
				element: <PostsPageRoute />,
			},
		],
	},
]);

const root = document.getElementById("root");
ReactDOM.createRoot(root!).render(
	<RouterProvider router={router} />,
);