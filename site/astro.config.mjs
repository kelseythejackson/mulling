// Docs site for mulling, in three styles readers switch between in the header: Graphite (graphite and
// periwinkle, a quiet instrument, the default), Moonwalk (a navy and coral screenprint) and Orbit (a technical
// drawing on midnight blue). All in light and dark.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import starlightTypeDoc, { typeDocSidebarGroup } from 'starlight-typedoc';
import { sidebarGroups } from './src/data/nav.mjs';

const lib = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
// The repository and published site come from package.json, so a fork only changes them there
// (and SITE_URL / SITE_BASE for where its own docs are deployed).
const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const repo = pkg.repository.url.replace(/^git\+/, '').replace(/\.git$/, '');
const home = new URL(pkg.homepage);

export default defineConfig({
  // GitHub Pages serves a project site from /<repo>/; set SITE_BASE='/' for a custom domain.
  site: process.env.SITE_URL ?? home.origin,
  base: process.env.SITE_BASE ?? home.pathname.replace(/\/$/, ''),
  integrations: [
    starlight({
      title: 'Mulling',
      description:
        'Thinking, searching, writing, done. Twelve small loaders with reduced-motion versions and screen-reader announcements built in.',
      favicon: '/favicon.svg',
      social: [{ icon: 'github', label: 'GitHub', href: repo }],
      editLink: { baseUrl: `${repo}/edit/main/site/` },
      customCss: ['./src/styles/fonts.css', './src/styles/theme.css'],
      head: [
        {
          // Runs before Starlight's theme script. Where storage is blocked (sandboxed frames, strict privacy
          // settings, some in-app browsers) even reading `localStorage` throws, which stopped the light/dark
          // switcher working at all. Swap in an in-memory store, so switching works and just isn't remembered.
          tag: 'script',
          content: `(()=>{try{const s=window.localStorage,k='__mulling_probe__';s.setItem(k,k);s.removeItem(k)}catch{const m=new Map();const mem={getItem:(k)=>(m.has(k)?m.get(k):null),setItem:(k,v)=>{m.set(k,String(v))},removeItem:(k)=>{m.delete(k)},clear:()=>m.clear(),key:(i)=>[...m.keys()][i]??null,get length(){return m.size}};try{Object.defineProperty(window,'localStorage',{value:mem,configurable:true})}catch{}}})();`,
        },
        {
          // The reader's style (Moonwalk, Orbit or Graphite; Graphite until they choose), applied before first paint so the page never flashes the other one.
          // Runs after the storage fix above, so it works where storage is blocked too.
          tag: 'script',
          content: `(()=>{let s=null;try{s=localStorage.getItem('mulling-site-style')}catch{}document.documentElement.dataset.style=s==='moonwalk'||s==='orbit'?s:'graphite'})();`,
        },
      ],
      expressiveCode: {
        themes: ['github-dark', 'github-light'],
        // Shell commands render like every other code block: no terminal window frame, dots or empty title bar.
        defaultProps: { overridesByLang: { 'sh,bash,shell,zsh': { frame: 'none' } } },
        styleOverrides: {
          borderRadius: 'var(--site-radius)',
          codeBackground: 'var(--site-code-bg)',
          borderColor: 'var(--sl-color-hairline-light)',
          codeFontFamily: 'var(--sl-font-mono)',
          uiFontFamily: 'var(--sl-font)',
          codeFontSize: '0.84rem',
          frames: {
            shadowColor: 'transparent',
            editorTabBarBackground: 'var(--sl-color-black)',
            terminalTitlebarBackground: 'var(--sl-color-black)',
            // The active file tab's top stripe would be a second accent color; the tab is marked by its fill.
            editorActiveTabIndicatorTopColor: 'transparent',
          },
        },
      },
      routeMiddleware: './src/routeData.ts',
      components: {
        // The pause control for every loader on the page (WCAG 2.2.2), the style switcher and the light/dark switcher.
        ThemeSelect: './src/components/HeaderControls.astro',
        // Each style has its own mark: Moonwalk's is Blink's face, Orbit's is the three orbiting dots, Graphite's a periwinkle dot.
        SiteTitle: './src/components/SiteTitle.astro',
        // On phones, puts Pause motion and the theme switch at the top of the menu, not below every link.
        Sidebar: './src/components/Sidebar.astro',
        // The landing page's hero: a live loader stepping through the AI states.
        Hero: './src/components/LandingHero.astro',
      },
      plugins: [
        starlightTypeDoc({
          entryPoints: [
            lib('src/index.ts'),
            lib('src/core.ts'),
            lib('src/loaders/index.ts'),
            lib('src/react/index.ts'),
            lib('src/vue/index.ts'),
          ],
          // The library's source only: the reference documents src/, and test files must never stop the site
          // from starting (a test type error once did, on machines with @types/node installed).
          tsconfig: lib('tsconfig.build.json'),
          output: 'api',
          sidebar: { label: 'API reference', collapsed: true },
          typeDoc: {
            excludePrivate: true,
            excludeInternal: true,
            // An intro saying which module to open, merged above the module list, which shows each module's summary.
            readme: lib('site/api-intro.md'),
            mergeReadme: true,
            indexFormat: 'table',
            parametersFormat: 'table',
            interfacePropertiesFormat: 'list',
          },
        }),
      ],
      sidebar: [...sidebarGroups, typeDocSidebarGroup],
    }),
  ],
  vite: {
    // The site uses the library's source, so every demo shows exactly what's in the repo.
    resolve: { alias: { mulling: lib('src/index.ts') } },
    server: { fs: { allow: [lib('')] } },
  },
});
