<svelte:head>
	<title>Home - Clayton Ferris</title>
	<meta name="description" content="Clayton Ferris - Software engineer and tinkerer" />
</svelte:head>

<article class="intro">
	<section class="hero">
		<h2>Hi, I'm Clayton</h2>
		<p class="lead">
			I'm a software engineer who enjoys building things on the web. This site is my personal
			space for sharing thoughts, projects, and experiments.
		</p>
	</section>

	<quiet-accordion>
		<quiet-accordion-item summary="What I'm working on">
			<p>
				Currently experimenting with <a href="https://quietui.org" target="_blank" rel="noopener noreferrer">QuietUI</a>
				for building accessible web components, and exploring modern web platform features.
			</p>
			<p>
				This site is built with <a href="https://kit.svelte.dev" target="_blank" rel="noopener noreferrer">SvelteKit</a>
				and uses markdown for blog posts.
			</p>
		</quiet-accordion-item>

		<quiet-accordion-item summary="Where to find me">
			<p>I'm active on several platforms:</p>
			<ul>
				<li><a href="https://github.com/theshortcut" target="_blank" rel="noopener noreferrer">GitHub</a> - where I build and share code</li>
				<li><a href="https://fosstodon.org/@clayferris" target="_blank" rel="noopener noreferrer">Mastodon</a> - for tech discussions and updates</li>
				<li><a href="https://linkedin.com/in/clayferris" target="_blank" rel="noopener noreferrer">LinkedIn</a> - professional network</li>
			</ul>
		</quiet-accordion-item>
	</quiet-accordion>

	<section class="recent-posts">
		<h3>Recent Posts</h3>
		<p class="muted">Check out my <a href="/blog">blog</a> for more articles and thoughts.</p>
	</section>
</article>

<style>
	.intro {
		max-width: 65ch;
	}

	.hero {
		margin-bottom: 3rem;
	}

	.hero h2 {
		font-size: 2.5rem;
		margin: 0 0 1rem 0;
		line-height: 1.2;
	}

	.lead {
		font-size: 1.25rem;
		line-height: 1.6;
		opacity: 0.9;
		margin: 0;
	}

	quiet-accordion {
		display: block;
		margin: 2rem 0;
	}

	quiet-accordion-item {
		margin-bottom: 0.5rem;
	}

	.recent-posts {
		margin-top: 3rem;
		padding-top: 2rem;
		border-top: 1px solid color-mix(in srgb, currentColor 15%, transparent);
	}

	.recent-posts h3 {
		margin-top: 0;
	}

	.muted {
		opacity: 0.7;
	}

	ul {
		margin: 0.5rem 0;
		padding-left: 1.5rem;
	}

	li {
		margin: 0.5rem 0;
	}

	@media (max-width: 640px) {
		.hero h2 {
			font-size: 2rem;
		}

		.lead {
			font-size: 1.1rem;
		}
	}
</style>
