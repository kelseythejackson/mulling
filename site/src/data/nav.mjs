// The sidebar's page groups, in reading order. Shared by astro.config.mjs (the menu) and src/llms.ts
// (llms.txt and llms-full.txt), so the files for language models list pages in the same order as the menu.
// Grouped by what readers are doing (content audit): get it working, make it theirs, check before shipping, look things up.
export const sidebarGroups = [
  { label: 'Get started', items: ['start/introduction', 'start/installation', 'start/quick-start', 'guides/streaming'] },
  { label: 'Recipes', items: ['guides/ai-sdk-chat', 'guides/agent-tool-calls'] },
  {
    label: 'Customize',
    items: ['guides/choosing', 'guides/ai-states', 'guides/loaders', 'guides/theming', 'guides/custom-loaders'],
  },
  { label: 'Frameworks', items: ['frameworks/web-component', 'frameworks/react', 'frameworks/vue', 'frameworks/typescript'] },
  { label: 'Before you ship', items: ['accessibility', 'guides/bundle-size', 'guides/csp'] },
  { label: 'Reference', items: ['reference/options', 'reference/stability', 'reference/migrating'] },
];
