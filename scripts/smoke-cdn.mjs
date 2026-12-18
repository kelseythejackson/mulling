// After a release: loads the published script-tag file from jsDelivr, by exact version and with its SRI
// hash, in headless Chromium, the way the docs tell people to. post-release.yml runs it.
//   node scripts/smoke-cdn.mjs <version> [<sha384 integrity from the release notes>]
import { createHash } from 'node:crypto';
import { chromium } from '@playwright/test';

const [version, expected] = process.argv.slice(2);
if (!version) throw new Error('usage: node scripts/smoke-cdn.mjs <version> [integrity]');
const url = `https://cdn.jsdelivr.net/npm/mulling@${version}/dist/mulling.umd.js`;

// jsDelivr can take a few minutes to see a new npm version: retry for up to 10 minutes.
let res;
for (let attempt = 0; attempt < 20; attempt++) {
  res = await fetch(url);
  if (res.ok) break;
  console.log(`${url} answered ${res.status}; trying again in 30 seconds`);
  await new Promise((resolve) => setTimeout(resolve, 30_000));
}
if (!res.ok) throw new Error(`${url} answered ${res.status}`);

const type = res.headers.get('content-type') ?? '';
if (!type.includes('javascript')) throw new Error(`${url} is served as "${type}", so browsers won't run it`);
const body = Buffer.from(await res.arrayBuffer());

// Every file from 1.1.1 on starts with "/*! mulling v<version> | MIT | …", so a CDN file says what it is.
const banner = body.toString('utf8', 0, 200).match(/^\/\*! mulling v(\S+) /);
const [major, minor, patch] = version.split(/[.-]/).map(Number);
const needsBanner = major > 1 || (major === 1 && (minor > 1 || (minor === 1 && patch >= 1)));
if (banner && banner[1] !== version) throw new Error(`the file's banner says v${banner[1]}, not v${version}`);
if (!banner && needsBanner) throw new Error('the file has no "/*! mulling v…" banner on its first line');

const integrity = `sha384-${createHash('sha384').update(body).digest('base64')}`;
if (expected && expected !== integrity) {
  throw new Error(`SRI mismatch: the release notes say ${expected}, the CDN file is ${integrity}`);
}

// Set CHROME_PATH to use an installed Chrome instead of Playwright's own Chromium, as in playwright.config.ts.
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
  await page.setContent(`<!doctype html>
    <script src="${url}" integrity="${integrity}" crossorigin="anonymous"></script>
    <script>Mulling.defineElement()</script>
    <mulling-status state="thinking"></mulling-status>`);
  await page.waitForFunction(() => !!document.querySelector('mulling-status')?.shadowRoot?.childElementCount, null, {
    timeout: 10_000,
  });
  if (errors.length) throw new Error(errors.join('\n'));
  console.log(`✓ mulling@${version} runs from jsDelivr with ${integrity}`);
} finally {
  await browser.close();
}
