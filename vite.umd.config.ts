import { readFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';

const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
const banner = `/*! mulling v${version} | MIT | https://github.com/kelseythejackson/mulling */`;

// Puts the banner on the file's first line, so a CDN file says which version it is. Rollup's own `banner`
// option doesn't work here: the minifier drops it, or with legal comments kept, moves it inside the UMD
// wrapper. This runs after minifying and shifts the source map down the one added line.
const bannerFirst = (): Plugin => ({
  name: 'mulling:banner-first',
  apply: 'build',
  generateBundle(_, bundle) {
    for (const file of Object.values(bundle)) {
      if (file.type === 'chunk') file.code = `${banner}\n${file.code}`;
      if (file.type === 'asset' && file.fileName.endsWith('.js.map')) {
        const map = JSON.parse(String(file.source));
        map.mappings = `;${map.mappings}`; // ';' starts a new generated line with no mappings
        file.source = JSON.stringify(map);
      }
    }
  },
});

// The complete library as one UMD file for <script> tags and CDNs. Exposes window.Mulling.
// It must end in .js: CDNs serve files by extension, and browsers refuse to run a .cjs file as a script.
// The file name and the global are in every pasted script tag: renaming either is a breaking change.
export default defineConfig({
  plugins: [bannerFirst()],
  build: {
    target: 'es2020', // the browsers the docs promise; raising it is a breaking change
    minify: 'esbuild',
    lib: {
      entry: 'src/index.ts',
      name: 'Mulling',
      formats: ['umd'],
      fileName: () => 'mulling.umd.js', // no content hash: the version lives in the CDN URL
    },
    sourcemap: true,
    emptyOutDir: false,
  },
});
