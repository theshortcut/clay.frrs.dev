<script lang="ts">
	export let data;
</script>

<svelte:head>
	<title>Blog - Clayton Ferris</title>
	<meta name="description" content="Articles and thoughts on software development" />
</svelte:head>

<div class="blog-page">
	<header>
		<h1>Blog</h1>
		<p class="subtitle">Thoughts on software, web development, and technology</p>
	</header>

	{#if data.posts.length === 0}
		<p class="empty-state">No posts yet. Check back soon!</p>
	{:else}
		<div class="posts-list">
			{#each data.posts as post}
				<article class="post-card">
					<a href="/blog/{post.slug}" class="post-link">
						<h2>{post.title}</h2>
						<time datetime={post.date}>
							{new Date(post.date).toLocaleDateString('en-US', {
								year: 'numeric',
								month: 'long',
								day: 'numeric'
							})}
						</time>
						{#if post.description}
							<p class="description">{post.description}</p>
						{/if}
					</a>
				</article>
			{/each}
		</div>
	{/if}
</div>

<style>
	.blog-page {
		max-width: 65ch;
	}

	header {
		margin-bottom: 3rem;
	}

	header h1 {
		margin: 0 0 0.5rem 0;
		font-size: 2.5rem;
	}

	.subtitle {
		opacity: 0.7;
		font-size: 1.1rem;
		margin: 0;
	}

	.empty-state {
		opacity: 0.6;
		font-style: italic;
	}

	.posts-list {
		display: flex;
		flex-direction: column;
		gap: 2rem;
	}

	.post-card {
		padding: 1.5rem;
		border: 1px solid color-mix(in srgb, currentColor 15%, transparent);
		border-radius: 0.5rem;
		transition: all 0.2s ease;
	}

	.post-card:hover {
		border-color: color-mix(in srgb, currentColor 30%, transparent);
		transform: translateY(-2px);
		box-shadow: 0 4px 12px color-mix(in srgb, currentColor 10%, transparent);
	}

	.post-link {
		text-decoration: none;
		color: inherit;
		display: block;
	}

	.post-card h2 {
		margin: 0 0 0.5rem 0;
		font-size: 1.5rem;
		color: inherit;
	}

	time {
		display: block;
		font-size: 0.9rem;
		opacity: 0.6;
		margin-bottom: 0.75rem;
	}

	.description {
		margin: 0;
		opacity: 0.8;
		line-height: 1.6;
	}

	@media (max-width: 640px) {
		header h1 {
			font-size: 2rem;
		}

		.post-card {
			padding: 1.25rem;
		}

		.post-card h2 {
			font-size: 1.25rem;
		}
	}
</style>
