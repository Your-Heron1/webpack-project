const Posts = () => {
	const func1 = () => {
		return null;
	};
	const func2WithError = () => { throw new Error('Custom Strong Error'); };;
	return (
		<div>
			<br /><br /><br />
			<span>
				Posts Route 123243242
			</span>
			{func1()}
			{/* {func2WithError()} */}
		</div>
	);
}

export default Posts;

export const unusedPostsFunc = () => console.log('unusedPostsFunc');