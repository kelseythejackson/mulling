import type { CssLoaderDef } from '../types';

export const breath: CssLoaderDef = {
  type: 'breath',
  name: 'Breath',
  tech: 'css',
  description: 'Two soft, see-through blobs that drift through each other as they swell. Calm, for long waits.',
  reducedMotion: 'The blobs settle into one and fade in and out in place.',
  base: 3.2,
  // The second blob runs half a cycle behind, so the two pass through each other twice a cycle. Where they
  // overlap the color is stronger, which keeps the middle solid enough to read at 16px.
  html: '<div class="mulling-breath"><i class="mulling-animate"></i><i class="mulling-animate"></i></div>',
  css: `
.mulling-breath{position:relative;width:68%;height:68%}
.mulling-breath i{position:absolute;inset:0;background:var(--mulling-color);opacity:.6;border-radius:42% 58% 55% 45%/48% 42% 58% 52%;animation:mulling-breath var(--mulling-duration) ease-in-out infinite}
.mulling-breath i+i{animation-delay:calc(var(--mulling-duration) * -.5)}
@keyframes mulling-breath{
  0%,100%{transform:translate(-11%,5%) scale(.84) rotate(0deg);border-radius:42% 58% 55% 45%/48% 42% 58% 52%}
  50%{transform:translate(11%,-5%) scale(1) rotate(60deg);border-radius:58% 42% 45% 55%/55% 58% 42% 45%}
}
`,
};
