import type { CssLoaderDef } from '../types';

/** The eyes use --mulling-eye if the page sets it, else the loader color. */
export const blink: CssLoaderDef = {
  type: 'blink',
  name: 'Blink',
  tech: 'css',
  description: 'A small line-drawn face that glances left and right and blinks.',
  reducedMotion: 'Eyes stay forward and fade gently.',
  base: 4.2,
  // An outline rather than a filled head, so it sits lightly next to text and icons. The outline's width is in
  // container units (cqw), because border widths can't be percentages, with a minimum so it holds up at 16px.
  html: '<div class="mulling-blink"><div class="mulling-eyes mulling-animate"><i class="mulling-animate"></i><i class="mulling-animate"></i></div></div>',
  css: `
.mulling-blink{position:relative;width:74%;height:70%;container-type:size;display:grid;place-items:center}
.mulling-blink::before{content:'';position:absolute;inset:0;border:max(8cqw,1.5px) solid var(--mulling-color);border-radius:46% 54% 50% 50%/55% 50% 50% 45%}
.mulling-blink .mulling-eyes{display:flex;gap:18%;width:62%;margin-top:-8%;justify-content:center;animation:mulling-look var(--mulling-duration) ease-in-out infinite}
.mulling-blink i{width:max(22%,2px);aspect-ratio:1/1.45;background:var(--mulling-eye,var(--tl-eye,var(--mulling-color)));border-radius:50%;animation:mulling-blinking var(--mulling-duration) infinite}
@keyframes mulling-look{0%,18%,82%,100%{transform:translateX(0)}28%,44%{transform:translateX(-16%)}56%,72%{transform:translateX(16%)}}
@keyframes mulling-blinking{0%,46%,52%,88%,92%,100%{transform:scaleY(1)}49%,90%{transform:scaleY(.1)}}
@media (forced-colors: active){.mulling-host .mulling-blink i{background:CanvasText}}
`,
};
