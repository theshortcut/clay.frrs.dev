<script lang="ts">
	export let data;
</script>

<svelte:head>
	<title>{data.metadata.title} - Clayton Ferris</title>
	{#if data.metadata.description}
		<meta name="description" content={data.metadata.description} />
	{/if}
</svelte:head>

<article class="blog-post">
	<header>
		<h1>{data.metadata.title}</h1>
		{#if data.metadata.date}
			<time datetime={data.metadata.date}>
				{new Date(data.metadata.date).toLocaleDateString('en-US', {
					year: 'numeric',
					month: 'long',
					day: 'numeric'
				})}
			</time>
		{/if}
		{#if data.metadata.description}
			<p class="description">{data.metadata.description}</p>
		{/if}
	</header>

	<div class="content">
		<svelte:component this={data.content} />
	</div>

	<footer>
		<a href="/blog">← Back to all posts</a>
	</footer>
</article>

<style>
	.blog-post {
		max-width: 65ch;
	}

	header {
		margin-bottom: 3rem;
		padding-bottom: 2rem;
		border-bottom: 1px solid color-mix(in srgb, currentColor 15%, transparent);
	}

	h1 {
		margin: 0 0 0.5rem 0;
		line-height: 1.2;
	}

	time {
		display: block;
		opacity: 0.6;
		font-size: 0.9rem;
		margin-bottom: 1rem;
	}

	.description {
		font-size: 1.1rem;
		opacity: 0.8;
		margin: 1rem 0 0 0;
	}

	.content {
		line-height: 1.7;
	}

	.content :global(h2) {
		margin-top: 2.5rem;
		margin-bottom: 1rem;
	}

	.content :global(h3) {
		margin-top: 2rem;
		margin-bottom: 0.75rem;
	}

	.content :global(p) {
		margin: 1rem 0;
	}

	.content :global(ul),
	.content :global(ol) {
		margin: 1rem 0;
		padding-left: 2rem;
	}

	.content :global(li) {
		margin: 0.5rem 0;
	}

	.content :global(pre) {
		margin: 1.5rem 0;
		padding: 1rem;
		background: color-mix(in srgb, currentColor 5%, transparent);
		border-radius: 0.5rem;
		overflow-x: auto;
	}

	.content :global(code) {
		font-family: 'Courier New', monospace;
		font-size: 0.9em;
	}

	.content :global(p code) {
		background: color-mix(in srgb, currentColor 10%, transparent);
		padding: 0.2em 0.4em;
		border-radius: 0.25rem;
	}

	.content :global(blockquote) {
		margin: 1.5rem 0;
		padding-left: 1.5rem;
		border-left: 3px solid color-mix(in srgb, currentColor 30%, transparent);
		opacity: 0.8;
	}

	.content :global(img) {
		max-width: 100%;
		height: auto;
		margin: 1.5rem 0;
		border-radius: 0.5rem;
	}

	footer {
		margin-top: 3rem;
		padding-top: 2rem;
		border-top: 1px solid color-mix(in srgb, currentColor 15%, transparent);
	}

	footer a {
		text-decoration: none;
		opacity: 0.7;
	}

	footer a:hover {
		opacity: 1;
		text-decoration: underline;
	}
</style>
