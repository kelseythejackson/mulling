# README comparison GIF

A generic spinner next to Mulling, through the same 10-second answer. It loops every 12.5 seconds: 10 seconds of answer, then a pause on the finished one.

## Record it

With `npm run demo:gif` running and ffmpeg installed:

```sh
CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" node demo/readme-gif/record.mjs
```

It screenshots one loop at 2× in headless Chrome, in both themes, and writes `.github/readme-comparison.gif` and `.github/readme-comparison-light.gif` (1920 × 720, 12.5 seconds, 20 frames a second). Leave out `CHROME_PATH` if Playwright's Chromium is installed.

To record by hand instead, open http://localhost:5181/?clean (add `&theme=light` for light) and record only the 960 × 360 frame, from 0.0 s until the clock starts again.

To show the right one in each GitHub theme:

```html
<picture>
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/kelseythejackson/mulling/main/.github/readme-comparison-light.gif">
  <img src="https://raw.githubusercontent.com/kelseythejackson/mulling/main/.github/readme-comparison.gif" width="960" alt="A generic spinner and Mulling answer the same question in 10 seconds. The spinner gives no sign of progress; Mulling shows thinking, then searching, then writing, then a check mark.">
</picture>
```

The page imports the library from `src`, so it always shows the current loaders.
