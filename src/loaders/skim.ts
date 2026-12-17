import type { CssLoaderDef } from '../types';

export const skim: CssLoaderDef = {
  type: 'skim',
  name: 'Skim',
  tech: 'css',
  description: 'Three lines like a list of results, with a highlight passing along each in turn. Suits searching sources.',
  reducedMotion: 'Three plain lines that fade gently.',
  base: 2.4,
  // Each line is a faint track (its ::before) with a solid highlight inside. The highlights take turns: each
  // crosses its line in the first third of its cycle, and the lines' cycles are offset by a third.
  // Offsets come from the stylesheet, not a style attribute, which strict CSPs block.
  // Calm: the highlights leave and the tracks go solid, so it reads as three lines of text, not three part-filled
  // progress bars. The lines carry mulling-animate only so the calm fade reaches them; normally they don't move.
  html: '<div class="mulling-skim"><i class="mulling-animate"><b class="mulling-animate"></b></i><i class="mulling-animate"><b class="mulling-animate"></b></i><i class="mulling-animate"><b class="mulling-animate"></b></i></div>',
  css: `
.mulling-skim{display:flex;flex-direction:column;justify-content:center;gap:max(12%,2px);width:76%;height:76%}
.mulling-skim i{position:relative;display:block;height:max(13%,2px);border-radius:99px;overflow:hidden}
.mulling-skim i::before{content:'';position:absolute;inset:0;background:var(--mulling-color);opacity:.28}
.mulling-skim i:nth-child(2){width:72%}.mulling-skim i:nth-child(3){width:88%}
.mulling-skim b{position:absolute;top:0;bottom:0;left:0;width:42%;border-radius:99px;background:var(--mulling-color);transform:translateX(-105%);animation:mulling-skim var(--mulling-duration) ease-in-out infinite;animation-delay:calc(var(--mulling-duration) * var(--mulling-d,0))}
.mulling-skim i:nth-child(2) b{--mulling-d:-.6667}.mulling-skim i:nth-child(3) b{--mulling-d:-.3333}
.mulling-reduced .mulling-skim b{transform:translateX(-105%) !important;animation:none !important}
.mulling-reduced .mulling-skim i::before{opacity:1}
@keyframes mulling-skim{0%{transform:translateX(-105%)}33.3%,100%{transform:translateX(245%)}}
`,
};
