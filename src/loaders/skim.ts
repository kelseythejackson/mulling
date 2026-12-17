import type { CssLoaderDef } from '../types';

export const skim: CssLoaderDef = {
  type: 'skim',
  name: 'Skim',
  tech: 'css',
  description: 'Three lines like a list of results, read one at a time by a soft band moving down them. Suits searching sources.',
  reducedMotion: 'Three plain lines that fade gently.',
  base: 2.4,
  // The band is exactly one line-plus-gap tall, so moving it by its own height steps it from one line to the
  // next whatever the size. It rests on each line in turn while that line goes solid, then slides to the next.
  // Line offsets come from the stylesheet, not a style attribute, which strict CSPs block.
  // Calm: the band hides and the lines go solid, so it reads as three lines of text.
  html: '<div class="mulling-skim"><b></b><i class="mulling-animate"></i><i class="mulling-animate"></i><i class="mulling-animate"></i></div>',
  css: `
.mulling-skim{position:relative;display:flex;flex-direction:column;justify-content:center;gap:max(12%,2px);width:74%;height:74%}
.mulling-skim i{display:block;height:max(13%,2px);border-radius:99px;background:var(--mulling-color);opacity:.32;animation:mulling-skim-line var(--mulling-duration) ease-in-out infinite;animation-delay:calc(var(--mulling-duration) * var(--mulling-d,0))}
.mulling-skim i:nth-child(3){width:72%;--mulling-d:-.72}.mulling-skim i:nth-child(4){width:88%;--mulling-d:-.44}
.mulling-skim b{position:absolute;top:50%;left:-6%;right:-6%;height:calc(max(13%,2px) + max(12%,2px));border-radius:99px;background:var(--mulling-color);opacity:0;animation:mulling-skim-band var(--mulling-duration) ease-in-out infinite}
.mulling-reduced .mulling-skim b{display:none}
@keyframes mulling-skim-line{0%,36%,100%{opacity:.32}8%,24%{opacity:1}}
@keyframes mulling-skim-band{0%{transform:translateY(-150%);opacity:0}8%,24%{transform:translateY(-150%);opacity:.16}36%,52%{transform:translateY(-50%);opacity:.16}64%,80%{transform:translateY(50%);opacity:.16}92%,100%{transform:translateY(50%);opacity:0}}
`,
};
