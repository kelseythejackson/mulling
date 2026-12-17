import type { CssLoaderDef } from '../types';

export const orbit: CssLoaderDef = {
  type: 'orbit',
  name: 'Orbit',
  tech: 'css',
  description: 'Three dots of different sizes circling a faint track and pulsing. Busier, for active work.',
  // All three dots sit on the track, 40% out from the middle, so they read as orbiting rather than scattered.
  // Border widths can't be percentages, so the track's width is in container units (cqw), with a minimum for 16px.
  // Dots have minimum sizes so they stay visible at 16–20px, where percentages alone shrink them below 2px.
  reducedMotion: 'Dots stay still on the track and fade together.',
  base: 1.7,
  html: '<div class="mulling-orbit mulling-animate"><i class="mulling-animate"></i><i class="mulling-animate"></i><i class="mulling-animate"></i></div>',
  css: `
.mulling-orbit{position:relative;width:74%;height:74%;container-type:size;animation:mulling-spin var(--mulling-duration) cubic-bezier(.45,.05,.55,.95) infinite}
.mulling-orbit::before{content:'';position:absolute;inset:10%;border-radius:50%;border:max(3.5cqw,1px) solid var(--mulling-color);opacity:.22;box-sizing:border-box}
.mulling-orbit i{position:absolute;border-radius:50%;background:var(--mulling-color);width:var(--mulling-s);height:var(--mulling-s);left:calc(var(--mulling-x) - var(--mulling-s) / 2);top:calc(var(--mulling-y) - var(--mulling-s) / 2);animation:mulling-pulse var(--mulling-duration) ease-in-out infinite}
.mulling-orbit i:nth-child(1){--mulling-s:max(24%,4.4px);--mulling-x:50%;--mulling-y:10%}
.mulling-orbit i:nth-child(2){--mulling-s:max(18%,3.6px);--mulling-x:19%;--mulling-y:76%;opacity:.8;animation-delay:calc(var(--mulling-duration) * -.33)}
.mulling-orbit i:nth-child(3){--mulling-s:max(13%,3px);--mulling-x:88%;--mulling-y:64%;opacity:.6;animation-delay:calc(var(--mulling-duration) * -.66)}
@keyframes mulling-spin{to{transform:rotate(360deg)}}
@keyframes mulling-pulse{0%,100%{transform:scale(.84)}50%{transform:scale(1.12)}}
`,
};
