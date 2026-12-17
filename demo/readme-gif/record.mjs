// Records the comparison as GIFs: one loop of the page, screenshotted at 2× in headless Chrome, turned into a GIF with ffmpeg.
// Needs `npm run demo:gif` running, ffmpeg on the PATH, and Chrome (set CHROME_PATH, or install Playwright's Chromium).
//   node demo/readme-gif/record.mjs            → .github/readme-comparison.gif and readme-comparison-light.gif
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from '@playwright/test';

const URL = process.env.DEMO_URL ?? 'http://localhost:5181/';
const SECONDS = 12.5; // one loop: the 10-second answer and the pause after it
const FPS = 20;
const out = join(process.cwd(), '.github');
mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });

for (const theme of ['dark', 'light']) {
  const dir = mkdtempSync(join(tmpdir(), `mulling-gif-${theme}-`));
  const page = await browser.newPage({ viewport: { width: 960, height: 360 }, deviceScaleFactor: 2 });
  await page.goto(`${URL}?clean&theme=${theme}`);
  await page.waitForTimeout(500);

  // Restart the loop at 0.0 s, so the GIF starts with the question, then screenshot as fast as Chrome allows.
  // Each frame is stamped with when it was taken and shown until the next, so the GIF keeps real time.
  await page.evaluate(() => document.querySelector('[data-replay]').click());
  const startedAt = performance.now() / 1000;
  const frames = [];
  for (let now = startedAt; now < startedAt + SECONDS; now = performance.now() / 1000) {
    frames.push({ data: await page.screenshot({ type: 'png' }), t: now });
  }
  await page.close();

  // Keep the frames from the restart onward, each shown until the next one arrived.
  const kept = frames;
  const end = startedAt + SECONDS;
  const lines = ['ffconcat version 1.0'];
  kept.forEach((f, i) => {
    if (f.t >= end) return;
    const file = join(dir, `${String(i).padStart(4, '0')}.png`);
    writeFileSync(file, f.data);
    const next = Math.min(kept[i + 1]?.t ?? end, end);
    lines.push(`file '${file}'`, `duration ${Math.max(next - f.t, 0.001).toFixed(4)}`);
  });
  writeFileSync(join(dir, 'list.txt'), `${lines.join('\n')}\n`);
  console.log(`${theme}: ${kept.length} frames`);

  const gif = join(out, theme === 'dark' ? 'readme-comparison.gif' : 'readme-comparison-light.gif');
  execFileSync('ffmpeg', [
    '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', join(dir, 'list.txt'),
    '-filter_complex',
    `fps=${FPS},split[a][b];[a]palettegen=stats_mode=diff:max_colors=128[p];[b][p]paletteuse=dither=none:diff_mode=rectangle`,
    '-loop', '0', gif,
  ]);
  console.log(`wrote ${gif}`);
  rmSync(dir, { recursive: true, force: true });
}

await browser.close();
