import type { SidebarsConfig } from '@docusaurus/plugin-content-docs'

// Top-level categories render as uppercase section labels (`jt-sidebar-section`,
// from shared-docs' theme.css).
const section = { className: 'jt-sidebar-section', collapsible: false, collapsed: false } as const

const sidebars: SidebarsConfig = {
	docs: [
		{
			type: 'category',
			label: 'Start here',
			...section,
			items: ['intro', 'minimum-path', 'getting-started'],
		},
		{ type: 'category', label: 'Guides', ...section, items: ['ai-loop', 'docker', 'commands'] },
		{ type: 'category', label: 'Project', ...section, items: ['risks', 'changelog'] },
	],
}

export default sidebars
