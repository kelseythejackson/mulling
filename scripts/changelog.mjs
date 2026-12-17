// Writes CHANGELOG.md entries in this project's format: "## 1.2.0 — 2027-01-15", then Added, Changed,
// Removed and Fixed sections. Used twice, from `npm run version-packages`:
//
// 1. As Changesets' changelog module (.changeset/config.json "changelog"). Changesets can only group
//    lines as "Major/Minor/Patch Changes", so each line gets a marker naming its section.
// 2. Run as a script right after `changeset version`. It rewrites the newest entry: dated heading,
//    lines grouped under the sections their markers name, markers removed.
//
// A changeset picks its section by starting its summary with "Added:", "Changed:", "Deprecated:",
// "Removed:", "Fixed:" or "Security:". Without one, a minor change is Added, a patch Fixed and a major Changed.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const SECTIONS = ['Added', 'Changed', 'Deprecated', 'Removed', 'Fixed', 'Security'];
const DEFAULT_SECTION = { major: 'Changed', minor: 'Added', patch: 'Fixed' };
const PREFIX = new RegExp(`^(${SECTIONS.join('|')}):\\s*`, 'i');
const MARKER = /^<!-- changelog: (\w+) (major|minor|patch) -->$/;

/** @type {import('@changesets/types').GetReleaseLine} */
export async function getReleaseLine(changeset, type) {
  let summary = changeset.summary.trim();
  let section = DEFAULT_SECTION[type];
  const prefix = summary.match(PREFIX);
  if (prefix) {
    section = SECTIONS.find((s) => s.toLowerCase() === prefix[1].toLowerCase());
    summary = summary.slice(prefix[0].length);
  }
  const [first, ...rest] = summary.split('\n');
  const body = [`- ${first}`, ...rest.map((line) => (line.trim() ? `  ${line}` : ''))].join('\n');
  return `\n\n<!-- changelog: ${section} ${type} -->\n${body}`;
}

/** @type {import('@changesets/types').GetDependencyReleaseLine} */
export async function getDependencyReleaseLine() {
  return ''; // Mulling has no runtime dependencies.
}

/** Rewrites the newest entry of a changelog, if Changesets has just added it. Returns the new text. */
export function formatNewestEntry(text, date) {
  const start = text.search(/^## \d/m);
  if (start < 0) return text;
  const next = text.slice(start + 3).search(/^## \d/m);
  const end = next < 0 ? text.length : start + 3 + next;
  const entry = text.slice(start, end);
  const heading = entry.match(/^## (\S+)\s*$/m);
  if (!heading || !entry.includes('<!-- changelog:')) return text; // already formatted, or not ours

  const items = new Map(SECTIONS.map((s) => [s, []]));
  let current = null;
  for (const line of entry.split('\n').slice(1)) {
    const marker = line.match(MARKER);
    if (marker) {
      current = { major: marker[2] === 'major', lines: [] };
      items.get(marker[1]).push(current);
    } else if (/^### /.test(line)) {
      current = null; // Changesets' "### Minor Changes" headings
    } else if (current) {
      current.lines.push(line);
    }
  }

  const sections = SECTIONS.filter((s) => items.get(s).length).map((s) => {
    // Breaking changes lead their section; otherwise changesets keep their order.
    const sorted = items.get(s).sort((a, b) => Number(b.major) - Number(a.major));
    return `### ${s}\n\n${sorted.map((i) => i.lines.join('\n').trim()).join('\n')}`;
  });
  const body = sections.length ? sections.join('\n\n') : 'No changes in this release.';
  const formatted = `## ${heading[1]} — ${date}\n\n${body}\n\n`;
  return text.slice(0, start) + formatted + text.slice(end);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const date = process.env.RELEASE_DATE ?? new Date().toISOString().slice(0, 10);
  const before = readFileSync('CHANGELOG.md', 'utf8');
  const after = formatNewestEntry(before, date);
  if (after !== before) {
    writeFileSync('CHANGELOG.md', after);
    console.log(`✓ CHANGELOG.md: formatted the newest entry, dated ${date}`);
  }
}
