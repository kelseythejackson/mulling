// The SRI hash of the script-tag file, for the docs' exact-version script tag. A browser checks the file it
// downloads against this hash and refuses to run it if they differ, so a changed CDN file can't run.
//   node scripts/sri.mjs          writes site/src/data/sri.json from dist/mulling.umd.js (run after `npm run build`).
//                                 `npm run version-packages` runs it, so the Version Packages pull request carries
//                                 the new version's hash.
//   node scripts/sri.mjs --check  fails unless that file names this version and this build's hash. prepublishOnly
//                                 runs it on the build it's about to publish: the build is reproducible, so a
//                                 mismatch means the docs would print a hash that blocks the real file.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const file = 'site/src/data/sri.json';
const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
const integrity = `sha384-${createHash('sha384').update(readFileSync('dist/mulling.umd.js')).digest('base64')}`;
const json = `${JSON.stringify({ version, integrity }, null, 2)}\n`;

if (!process.argv.includes('--check')) {
  writeFileSync(file, json);
  console.log(`wrote ${file}: mulling@${version} ${integrity}`);
} else if (readFileSync(file, 'utf8') !== json) {
  console.error(`✗ ${file} doesn't match this build of mulling@${version} (${integrity}).`);
  console.error('  Run `npm run build && node scripts/sri.mjs` and commit the file.');
  process.exit(1);
} else {
  console.log(`✓ ${file} matches mulling@${version}`);
}
