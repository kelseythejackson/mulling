// Builds llms.txt and llms-full.txt (https://llmstxt.org): the docs as plain Markdown, so coding agents and
// language models can read Mulling's docs without rendering the site. Both are generated on every site build
// from the same pages, sidebar order and data as the site, so they can't fall out of date.
//
// The pages are MDX. Their Markdown is kept as written; the parts that only work in a browser are turned into
// text: imports are dropped, {sizes.…} and {pkg.version} are filled in, tabs become labeled blocks, and the
// live demos are replaced by the facts they show, or dropped. Anything else that can't become text stops the
// build, so a new component gets a text version instead of leaking into the files.
import { getCollection } from 'astro:content';
import { allLoaders, defaultStateLoaders } from 'mulling';
import pkg from '../../package.json';
import { exactScriptTag } from './exact-script-tag';
import { goodFor } from './data/loader-uses';
import { sidebarGroups } from './data/nav.mjs';
import sizes from './data/sizes.json';

const base = new URL(`${import.meta.env.BASE_URL.replace(/\/?$/, '/')}`, import.meta.env.SITE);
const pageUrl = (id: string) => new URL(id === 'index' ? '' : `${id}/`, base).href;

const summary =
  'Calm, accessible loaders for AI interfaces. Tell Mulling what the AI is doing (thinking, searching, writing, done or error) and it cross-fades to match, while screen readers hear each change once.';

const facts = `Mulling ${pkg.version}. ${sizes.everything} compressed, no dependencies. MIT license.

- Install: \`npm install mulling\`, or with no build step: \`<script src="https://cdn.jsdelivr.net/npm/mulling@1/dist/mulling.umd.js"></script>\` then \`Mulling.defineElement();\`
- Use: \`<mulling-status state="thinking"></mulling-status>\` (web component), \`<Mulling state={status} />\` from \`mulling/react\`, or \`<Mulling :state="status" />\` from \`mulling/vue\`
- States: \`thinking\`, \`searching\`, \`writing\` while the AI works; \`done\` and \`error\` when it ends. Set \`state\` as the AI moves on; each change cross-fades and is announced once (\`error\` assertively, the rest politely)
- Accessible by default: one shared announcer per page, a calm version of every loader for reduced motion, forced-colors support, WCAG 2.1 AA
- Use it for AI waits longer than about a second that move through stages. For known progress, use a progress bar; for content still loading into a page layout, use a skeleton
- Options are the same everywhere (mount() options, React and Vue props, element attributes). Invalid values fall back to the default and log a warning saying what to write instead`;

/** The pages in menu order, with their titles and descriptions. */
async function pages() {
  const docs = await getCollection('docs');
  const byId = new Map(docs.map((d) => [d.id, d]));
  return sidebarGroups.map((group) => ({
    label: group.label,
    pages: group.items.map((id) => {
      const doc = byId.get(id);
      if (!doc) throw new Error(`llms.txt: the sidebar lists "${id}", but there's no docs page with that id`);
      return doc;
    }),
  }));
}

export async function llmsTxt() {
  const groups = await pages();
  const sections = groups.map(
    (g) =>
      `## ${g.label}\n\n${g.pages
        .map((p) => `- [${p.data.title}](${pageUrl(p.id)})${p.data.description ? `: ${p.data.description}` : ''}`)
        .join('\n')}`,
  );
  return `# Mulling

> ${summary}

${facts}

Every page below, as Markdown in one file: [llms-full.txt](${new URL('llms-full.txt', base).href})

${sections.join('\n\n')}

## Optional

- [API reference](${pageUrl('api/readme')}): every export, generated from the TypeScript source
- [Source on GitHub](${pkg.repository.url.replace(/^git\+/, '').replace(/\.git$/, '')}): issues, changelog and contributing guide
`;
}

export async function llmsFullTxt() {
  const groups = await pages();
  const body = groups
    .flatMap((g) => g.pages)
    .map((p) => {
      const url = pageUrl(p.id);
      const intro = p.data.description ? `\n> ${p.data.description}\n` : '';
      return `# ${p.data.title}\n\nSource: ${url}\n${intro}\n${toMarkdown(p.body ?? '', p.id, url).trim()}\n`;
    });
  return `# Mulling: the full docs

> ${summary}

${facts}

${body.join('\n---\n\n')}`;
}

// ---- Turning MDX into Markdown ----

const nameOf = (type: string) => allLoaders.find((l) => l.type === type)?.name ?? type;

/** Text versions of the components that show facts. Demos with nothing to read are dropped. */
const components: Record<string, () => string> = {
  // The five states and what each shows by default (the StateRow demo).
  StateRow: () =>
    [
      '| State | Shows by default |',
      '| --- | --- |',
      ...(['thinking', 'searching', 'writing'] as const).map(
        (s) => `| \`${s}\` | ${nameOf(defaultStateLoaders[s])} (\`${defaultStateLoaders[s]}\`) |`,
      ),
      '| `done` | A check mark that draws on, then holds still |',
      '| `error` | An exclamation mark |',
    ].join('\n'),
  // Every built-in loader (the LoaderList on the Loaders page).
  LoaderList: () =>
    allLoaders
      .map((l) => {
        const defaults = Object.entries(defaultStateLoaders)
          .filter(([, t]) => t === l.type)
          .map(([s]) => s);
        return [
          `### ${l.name} (\`${l.type}\`)`,
          '',
          l.description,
          '',
          `- Built with: ${l.tech === 'css' ? 'CSS' : 'canvas'}`,
          `- Good for: ${goodFor[l.type] ?? 'any wait'}`,
          `- Reduced motion: ${l.reducedMotion}`,
          ...(defaults.length ? [`- Default for: ${defaults.join(', ')}`] : []),
        ].join('\n');
      })
      .join('\n\n'),
  // The exact-version script tag with its SRI hash, on the Installation page.
  ExactScriptTag: () => ['```html', exactScriptTag, '```'].join('\n'),
  // Live demos: the code next to them says the same thing in text.
  StreamDemo: () => '',
  Playground: () => '',
  IntroStepper: () => '',
  Gallery: () => '',
  Handoff: () => '',
  Loader: () => '',
};

const values: Record<string, Record<string, string>> = { sizes, pkg: { version: pkg.version } };

/** Links, code and plain wrappers (p, span, div, strong, em) to Markdown. Other tags are left for the caller to catch. */
const htmlToMarkdown = (html: string, url: string) =>
  html
    .replace(/<a\s+href="([^"]+)"[^>]*>(.*?)<\/a>/g, (_m, href, label) => `[${label}](${new URL(href, url).href})`)
    .replace(/<code>(.*?)<\/code>/g, '`$1`')
    .replace(/<\/?(strong|b)>/g, '**')
    .replace(/<\/?(em|i)>/g, '*')
    .replace(/<br\s*\/?>/g, '  \n')
    .replace(/<\/?(p|span|div)\b[^>]*>/g, '');

function toMarkdown(mdx: string, id: string, url: string) {
  const out: string[] = [];
  let fence: string | null = null;
  for (const raw of mdx.split('\n')) {
    const line = raw;
    const trimmed = line.trim();
    const fenceMark = trimmed.match(/^(`{3,}|~{3,})/)?.[1];
    if (fence) {
      if (fenceMark && trimmed.startsWith(fence)) fence = null;
      out.push(line);
      continue;
    }
    if (fenceMark) {
      fence = fenceMark;
      out.push(line);
      continue;
    }
    // MDX-only syntax.
    if (/^(import|export)\s/.test(trimmed)) continue;
    if (/^<\/?(Tabs|Steps)\b[^>]*>$/.test(trimmed) || trimmed === '</TabItem>') continue;
    const tab = trimmed.match(/^<TabItem\s+label="([^"]+)"[^>]*>$/);
    if (tab) {
      out.push(`${line.slice(0, line.indexOf('<'))}**${tab[1]}:**`, '');
      continue;
    }
    const component = trimmed.match(/^<([A-Z]\w*)\b[^>]*\/>$/);
    if (component) {
      const render = components[component[1]];
      if (!render) throw new Error(`llms-full.txt: ${id} uses <${component[1]} />. Add a text version of it in site/src/llms.ts`);
      const text = render();
      if (text) out.push(text);
      continue;
    }
    let text = line
      .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
      .replace(/\{(\w+)\.(\w+)\}/g, (match, obj, key) => {
        const value = values[obj]?.[key];
        if (value === undefined) throw new Error(`llms-full.txt: ${id} uses ${match}. Add its value in site/src/llms.ts`);
        return value;
      })
      // Inline HTML links and code, and relative links, become Markdown with full URLs, so they work outside the site.
      .replace(/<a\s+href="([^"]+)"[^>]*>(.*?)<\/a>/g, (_m, href, label) => `[${label}](${new URL(href, url).href})`)
      .replace(/<code>(.*?)<\/code>/g, '`$1`')
      .replace(/\]\((?!https?:|mailto:)([^)\s]+)\)/g, (_m, href) => `](${new URL(href, url).href})`);
    // A line of HTML: a live demo (it holds a component) is dropped; simple text markup becomes Markdown.
    if (/^<[a-z]/.test(text.trim()) && !/^<mulling-status\b/.test(text.trim())) {
      if (/<[A-Z]\w*/.test(text)) {
        out.push('*(A live example shows here on the docs page.)*');
        continue;
      }
      text = htmlToMarkdown(text, url);
      if (/<[a-z][^>]*>/.test(text)) {
        throw new Error(`llms-full.txt: ${id} has markup that can't become text: ${text.trim().slice(0, 60)}`);
      }
    }
    text = text.replace(/\s+$/, '');
    out.push(text);
  }
  // At most one blank line in a row.
  return out.join('\n').replace(/\n{3,}/g, '\n\n');
}
