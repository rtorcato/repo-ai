import { readFileSync } from 'node:fs'
import type * as Preset from '@docusaurus/preset-classic'
import type { Config } from '@docusaurus/types'
import {
	footerAbout,
	footerCopyright,
	GITHUB_PROFILE,
	projectFamilyItems,
	versionChip,
} from '@rtorcato/shared-docs'
import { fetchMonthlyDownloads } from '@rtorcato/shared-docs/npm'
import { themes as prismThemes } from 'prism-react-renderer'

// The @rtorcato family, from the shared single source of truth — a navbar
// "Projects" dropdown and a footer column, as on every sibling site.
const PROJECT_FAMILY = projectFamilyItems()

// The published package's version, for the navbar chip and the intro's meta pills.
const { version: PACKAGE_VERSION } = JSON.parse(
	readFileSync(new URL('../../package.json', import.meta.url), 'utf8')
) as { version: string }

// The html-valued helpers (version chip, footer about) bypass Docusaurus's link
// rewriting, so they need the base URL spelled out.
const BASE_URL = '/repo-ai/'

const config = async (): Promise<Config> => ({
	title: 'repo-ai',
	tagline:
		'Turns ai-ready GitHub issues into reviewed PRs — one worktree per issue, two agent reviewers.',
	favicon: 'img/favicon.svg',

	url: 'https://docs.torcato.dev',
	baseUrl: BASE_URL,

	// Build-time npm figure for the intro's downloads pill; null (pill hidden) on any failure.
	customFields: {
		version: PACKAGE_VERSION,
		downloads: await fetchMonthlyDownloads('@rtorcato/repo-ai'),
	},

	organizationName: 'rtorcato',
	projectName: 'repo-ai',

	onBrokenLinks: 'warn',

	// Serves schemas/repo-ai.json at /repo-ai/repo-ai.json — the `$schema` URL
	// `fix config` writes into .repo-ai.json (#67).
	staticDirectories: ['static', '../../schemas'],

	markdown: {
		// mdx, not detect: ai-loop.md renders <LabelChips /> and can't be renamed
		// .mdx — loop-tick's SHARED_DOCS and setup.test.ts match it by name (#272).
		format: 'mdx',
		// ```mermaid fences render as diagrams — the ai-loop state machine (#272).
		mermaid: true,
		hooks: {
			onBrokenMarkdownLinks: 'warn',
		},
	},

	i18n: {
		defaultLocale: 'en',
		locales: ['en'],
	},

	presets: [
		[
			'classic',
			{
				docs: {
					sidebarPath: './sidebars.ts',
					routeBasePath: '/docs',
					editUrl: 'https://github.com/rtorcato/repo-ai/edit/main/apps/docs/',
					showLastUpdateTime: true,
				},
				blog: false,
				theme: {
					customCss: './src/css/custom.css',
				},
			} satisfies Preset.Options,
		],
	],

	themes: ['@docusaurus/theme-mermaid'],

	plugins: [
		// `torcato.dev /` navbar breadcrumb + `← torcato.dev` drawer row. The footer
		// row comes from footerCopyright() below.
		'@rtorcato/shared-docs/docusaurus',
		[
			'@easyops-cn/docusaurus-search-local',
			{
				hashed: true,
				indexDocs: true,
				indexBlog: false,
				docsRouteBasePath: '/docs',
				highlightSearchTermsOnTargetPage: true,
				searchBarShortcutHint: false,
			},
		],
	],

	themeConfig: {
		image: 'img/social-card.png',
		colorMode: {
			defaultMode: 'dark',
			respectPrefersColorScheme: true,
		},
		navbar: {
			title: 'repo-ai',
			logo: {
				alt: 'repo-ai',
				src: 'img/logo.svg',
				srcDark: 'img/logo-dark.svg',
				width: 26,
				height: 26,
			},
			items: [
				{ to: '/docs', position: 'left', label: 'Docs' },
				{ to: '/docs/commands', position: 'left', label: 'Commands' },
				{
					type: 'dropdown',
					label: 'Projects',
					position: 'left',
					items: [{ label: 'All on GitHub →', href: GITHUB_PROFILE }, ...PROJECT_FAMILY],
				},
				{
					type: 'html',
					position: 'right',
					value: versionChip(PACKAGE_VERSION, `${BASE_URL}docs/changelog`),
				},
				{ href: 'https://github.com/rtorcato/repo-ai', label: 'GitHub', position: 'right' },
				{
					href: 'https://www.npmjs.com/package/@rtorcato/repo-ai',
					label: 'npm',
					position: 'right',
				},
			],
		},
		footer: {
			style: 'dark',
			links: [
				{
					className: 'jt-footer-about',
					items: [
						{
							html: footerAbout({
								name: 'repo-ai',
								description:
									'Turns ai-ready GitHub issues into reviewed PRs — one worktree per issue, two agent reviewers.',
								logo: `${BASE_URL}img/logo-dark.svg`,
							}),
						},
					],
				},
				{
					title: 'Documentation',
					items: [
						{ label: 'Introduction', to: '/docs' },
						{ label: 'The AI Loop', to: '/docs/ai-loop' },
						{ label: 'Commands', to: '/docs/commands' },
						{ label: 'Changelog', to: '/docs/changelog' },
					],
				},
				{
					title: 'Resources',
					items: [
						{ label: 'GitHub', href: 'https://github.com/rtorcato/repo-ai' },
						{ label: 'npm', href: 'https://www.npmjs.com/package/@rtorcato/repo-ai' },
						{ label: 'Issues', href: 'https://github.com/rtorcato/repo-ai/issues' },
						{ label: 'repo-tooling', href: 'https://docs.torcato.dev/repo-tooling/' },
						{
							label: 'License (MIT)',
							href: 'https://github.com/rtorcato/repo-ai/blob/main/LICENSE',
						},
						{ label: '@rtorcato', href: GITHUB_PROFILE },
					],
				},
				{ title: 'Projects', className: 'jt-footer-projects', items: PROJECT_FAMILY },
			],
			copyright: footerCopyright(),
		},
		// `theme` is the LIGHT-mode Prism theme and `darkTheme` the dark one. Both
		// were vsDark here, which is why the shared stylesheet had to pin fenced
		// blocks dark in light mode too (#324). Keep this pairing and the CSS in
		// step — vsDark tokens on a light surface are unreadable.
		mermaid: { theme: { light: 'neutral', dark: 'dark' } },
		prism: {
			theme: prismThemes.vsLight,
			darkTheme: prismThemes.vsDark,
			additionalLanguages: ['bash', 'json', 'typescript'],
		},
	} satisfies Preset.ThemeConfig,
})

export default config
