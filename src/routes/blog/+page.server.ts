export async function load() {
	const posts = import.meta.glob('/src/lib/posts/*.md');
	const allPosts = await Promise.all(
		Object.entries(posts).map(async ([path, resolver]) => {
			const { metadata } = await resolver() as any;
			const slug = path.split('/').pop()?.replace('.md', '');

			return {
				slug,
				...metadata
			};
		})
	);

	// Sort by date, newest first
	const sortedPosts = allPosts.sort((a, b) => {
		return new Date(b.date).getTime() - new Date(a.date).getTime();
	});

	return {
		posts: sortedPosts
	};
}
