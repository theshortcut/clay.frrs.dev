<svelte:head>
	<title>About - Clayton Ferris</title>
	<meta name="description" content="Learn more about Clayton Ferris - Engineering Manager at Fastly, web developer, and tinkerer." />
</svelte:head>

<article class="about">
	<header>
		<h1>About Me</h1>
	</header>

	<section class="intro">
		<p class="lead">
			I'm a software engineer who loves building things for the web.
		</p>
	</section>

	<quiet-tabs>
		<quiet-tab slot="nav" panel="work">Work</quiet-tab>
		<quiet-tab slot="nav" panel="personal">Personal</quiet-tab>
		<quiet-tab slot="nav" panel="interests">Interests</quiet-tab>

		<quiet-tab-panel name="work">
			<h3>Professional Journey</h3>

			<div class="timeline">
				<div class="job">
					<h4>Fastly</h4>
					<p class="role">Engineering Manager, UX Platform Team</p>
					<p>
						Currently leading the UX Platform team at <a href="https://fastly.com" target="_blank" rel="noopener noreferrer">Fastly</a>.
						Previously served as a Staff Software Engineer on the Web Engineering team.
					</p>
				</div>

				<div class="job">
					<h4>WeedMaps</h4>
					<p class="role">Software Engineer</p>
					<p>
						Worked on various parts of <a href="https://weedmaps.com" target="_blank" rel="noopener noreferrer">WeedMaps</a>,
						largely focused on their migration from AngularJS to React and Next.js.
					</p>
				</div>

				<div class="job">
					<h4>SpinGo / Events.com</h4>
					<p class="role">Early Engineer</p>
					<p>
						Early hire at SpinGo, which eventually became part of <a href="https://events.com" target="_blank" rel="noopener noreferrer">Events.com</a>.
					</p>
				</div>
			</div>

			<p class="motto">Mostly, I just love building things for the web.</p>
		</quiet-tab-panel>

		<quiet-tab-panel name="personal">
			<h3>Background</h3>
			<p>
				I grew up in the Seattle area, attended high school in Oklahoma City, and went to college in Utah.
				After college, I moved to Tucson, Arizona, where I've been ever since.
			</p>

			<p>
				Rachelle and I have 3 amazing kids and a Shiba Inu.
			</p>

			<h3>Where to Find Me</h3>
			<ul class="links-list">
				<li><a href="https://github.com/theshortcut" target="_blank" rel="noopener noreferrer">GitHub</a> - Open source projects and code</li>
				<li><a href="https://fosstodon.org/@clayferris" target="_blank" rel="noopener noreferrer">Mastodon</a> - Tech discussions and updates</li>
				<li><a href="https://linkedin.com/in/clayferris" target="_blank" rel="noopener noreferrer">LinkedIn</a> - Professional network</li>
				<li><a href="https://bookwyrm.social/user/clayferris" target="_blank" rel="noopener noreferrer">BookWyrm</a> - What I'm reading</li>
			</ul>
		</quiet-tab-panel>

		<quiet-tab-panel name="interests">
			<h3>When I'm Not Coding</h3>

			<quiet-accordion>
				<quiet-accordion-item summary="Sports & Activities">
					<p>I'm active in various sports and outdoor activities:</p>
					<ul>
						<li>Soccer</li>
						<li>Racquetball</li>
						<li>Tennis</li>
						<li>Hiking</li>
						<li>Running</li>
					</ul>
				</quiet-accordion-item>

				<quiet-accordion-item summary="Music">
					<p>I enjoy making music, playing:</p>
					<ul>
						<li>Guitar</li>
						<li>Drums</li>
					</ul>
				</quiet-accordion-item>

				<quiet-accordion-item summary="Technology & Tinkering">
					<p>
						Always experimenting with new web technologies, frameworks, and tools.
						This site is a playground for trying out new ideas and approaches to web development.
					</p>
				</quiet-accordion-item>
			</quiet-accordion>
		</quiet-tab-panel>
	</quiet-tabs>
</article>

<style>
	.about {
		max-width: 65ch;
	}

	header {
		margin-bottom: 2rem;
	}

	header h1 {
		margin: 0;
	}

	.intro {
		margin-bottom: 2rem;
	}

	.lead {
		font-size: 1.25rem;
		opacity: 0.9;
		margin: 0;
	}

	quiet-tabs {
		display: block;
		margin: 2rem 0;
	}

	.timeline {
		display: flex;
		flex-direction: column;
		gap: 2rem;
		margin: 1.5rem 0;
	}

	.job {
		padding-left: 1rem;
		border-left: 2px solid color-mix(in srgb, currentColor 30%, transparent);
	}

	.job h4 {
		margin: 0 0 0.25rem 0;
		font-size: 1.25rem;
	}

	.role {
		margin: 0 0 0.5rem 0;
		opacity: 0.7;
		font-style: italic;
	}

	.job p:last-child {
		margin-bottom: 0;
	}

	.motto {
		margin-top: 2rem;
		padding: 1rem;
		background: color-mix(in srgb, currentColor 5%, transparent);
		border-radius: 0.5rem;
		font-style: italic;
		opacity: 0.9;
	}

	.links-list {
		list-style: none;
		padding: 0;
		margin: 1.5rem 0;
	}

	.links-list li {
		margin: 0.75rem 0;
		padding-left: 1.5rem;
		position: relative;
	}

	.links-list li::before {
		content: '→';
		position: absolute;
		left: 0;
		opacity: 0.5;
	}

	quiet-accordion {
		display: block;
		margin: 1.5rem 0;
	}

	quiet-accordion-item {
		margin-bottom: 0.5rem;
	}

	@media (max-width: 640px) {
		header h1 {
			font-size: 2rem;
		}

		.lead {
			font-size: 1.1rem;
		}

		.timeline {
			gap: 1.5rem;
		}
	}
</style>
