// The Installation page's exact-version script tag, with its SRI hash. Shared by the page
// (components/ExactScriptTag.astro) and its text version in llms-full.txt (llms.ts), so both print the same tag.
// The version and hash come from data/sri.json, which `npm run version-packages` writes for each release.
import sri from './data/sri.json';

export const exactScriptTag = `<script src="https://cdn.jsdelivr.net/npm/mulling@${sri.version}/dist/mulling.umd.js"
  integrity="${sri.integrity}"
  crossorigin="anonymous"></script>`;
