# Skribly documentation

> How to install and use Skribly Agent, agent-skills and Skribly Tracker, and how the shared Core and UI packages tie them together.

export const tools = [
	{
		title: 'Skribly Agent',
		product: 'agent',
		href: '/agent/',
		text: 'A desktop app for macOS, Windows and Linux that runs Claude Code, Codex, Cursor Agent, Gemini CLI and eleven more side by side, with tracker tasks, git, pipelines, skills, audits and a preview browser in one window.',
	},
	{
		title: 'agent-skills',
		product: 'skills',
		href: '/skills/',
		text: 'Portable skills that take a coding agent from a tracker ticket to a reviewed, tested commit, with one installer for 15 agents and no runtime dependencies.',
	},
	{
		title: 'Skribly Tracker',
		product: 'tracker',
		href: '/tracker/',
		text: 'An issue tracker in the browser: projects, issues with keys such as AGENT-12, Kanban boards, comments, time logs, signed webhooks and a REST API designed for agents.',
	},
	{
		title: 'Core',
		iconName: 'app.core',
		href: '/core/',
		text: '@skribly/core holds the shared contracts, the Tracker client and webhook signing.',
	},
	{
		title: 'UI',
		product: 'ui',
		href: '/ui/',
		text: '@skribly/ui holds the design tokens, the components and the site kit that give every app and every Skribly site the same look. Every component is live at ui.skribly.pl.',
	},
];

<div class="sk-docs-intro">

Skribly is a private, non-commercial project of five co-authors from Rzeszów, Poland, now open source. It connects an issue tracker, a desktop environment for AI coding agents and a shared library of agent skills into one workflow. Each tool also works on its own.

:::note[Status]
Skribly Agent and agent-skills are public at [github.com/skribly/agent](https://github.com/skribly/agent) and [github.com/skribly/agent-skills](https://github.com/skribly/agent-skills); the other product repositories are private for now and will open step by step. Pages that describe something not built yet say **planned**.
:::

</div>

## The tools

<div class="not-content sk-docs-tools">
	<FeatureGrid columns={2} label="The tools" items={tools} />
</div>

<Band pattern="dots" product="docs" labelledby="see-it-in-action">

<h2 id="see-it-in-action">See it in action</h2>

Short recordings of this site, with captions. They play while on screen and stop when animations are turned off.

<div class="not-content sk-docs-clips">
	<Clip id="docs-search" />
	<Clip id="docs-navigation" />
</div>

</Band>

## Where to go next

<CardGrid>
	<LinkCard title="Getting started" description="Install the tools and go from a task to your first commit made with an agent." href="/getting-started/" />
	<LinkCard title="Tracker REST API" description="Personal access tokens, endpoints and the generated OpenAPI reference." href="/tracker/rest-api/" />
	<LinkCard title="Skills catalog" description="Every skill, what it does and when to use it." href="/skills/catalog/" />
	<LinkCard title="Keyboard shortcuts" description="The Ctrl+B prefix, the command palette and every view shortcut of Skribly Agent." href="/agent/shortcuts/" />
</CardGrid>
