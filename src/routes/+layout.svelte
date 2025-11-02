<script lang="ts">
	import '../styles/index.css';
	export const year = new Date().getFullYear();
</script>

<svelte:head>
	<title>Clayton Ferris</title>
</svelte:head>

<div class="container">
	<header>
		<h1><a href="/">Clayton Ferris</a></h1>
		<nav>
			<a href="/">Home</a>
			<a href="/blog">Blog</a>
			<a href="/about">About</a>
		</nav>
	</header>

	<main>
		<slot />
	</main>

	<footer>
		<p>© {year} Clayton Ferris</p>
		<div class="footer-links">
			<a href="https://github.com/theshortcut" target="_blank" rel="noopener noreferrer">GitHub</a>
			<a href="https://fosstodon.org/@clayferris" target="_blank" rel="noopener noreferrer">Mastodon</a>
			<a href="https://linkedin.com/in/clayferris" target="_blank" rel="noopener noreferrer">LinkedIn</a>
		</div>
	</footer>
</div>

<style>
	:global(body) {
		margin: 0;
		padding: 0;
		min-height: 100vh;
		display: flex;
		flex-direction: column;
	}

	.container {
		max-width: 900px;
		margin: 0 auto;
		padding: 2rem 1.5rem;
		width: 100%;
		min-height: 100vh;
		display: flex;
		flex-direction: column;
	}

	header {
		margin-bottom: 3rem;
		padding-bottom: 1.5rem;
		border-bottom: 1px solid color-mix(in srgb, currentColor 20%, transparent);
	}

	header h1 {
		margin: 0 0 1rem 0;
		font-size: 2rem;
	}

	header h1 a {
		color: inherit;
		text-decoration: none;
	}

	nav {
		display: flex;
		gap: 1.5rem;
		font-size: 1rem;
	}

	nav a {
		text-decoration: none;
		opacity: 0.8;
		transition: opacity 0.2s;
	}

	nav a:hover {
		opacity: 1;
		text-decoration: underline;
	}

	main {
		flex: 1;
		margin-bottom: 3rem;
	}

	footer {
		margin-top: auto;
		padding-top: 2rem;
		border-top: 1px solid color-mix(in srgb, currentColor 20%, transparent);
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: wrap;
		gap: 1rem;
		opacity: 0.7;
		font-size: 0.9rem;
	}

	footer p {
		margin: 0;
	}

	.footer-links {
		display: flex;
		gap: 1rem;
	}

	.footer-links a {
		text-decoration: none;
		opacity: 0.8;
	}

	.footer-links a:hover {
		opacity: 1;
		text-decoration: underline;
	}

	@media (max-width: 640px) {
		.container {
			padding: 1.5rem 1rem;
		}

		header h1 {
			font-size: 1.5rem;
		}

		nav {
			gap: 1rem;
			font-size: 0.9rem;
		}

		footer {
			flex-direction: column;
			align-items: flex-start;
			gap: 0.5rem;
		}
	}
</style>
