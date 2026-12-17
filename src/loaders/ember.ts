import type { CssLoaderDef } from '../types';

export const ember: CssLoaderDef = {
  type: 'ember',
  name: 'Ember',
  tech: 'css',
  description: 'A small dot with a soft glow that swells and settles. The quietest way to say “working”.',
  reducedMotion: 'The glow hides and the dot fades gently.',
  base: 2.6,
  // The glow is a radial falloff, so it reads as light rather than a ring. It isn't marked mulling-animate: the
  // calm version would show it at full strength, so it hides instead. The dot has a minimum size for 16px.
  html: '<div class="mulling-ember"><b></b><i class="mulling-animate"></i></div>',
  css: `
.mulling-ember{width:84%;height:84%;display:grid;place-items:center}
.mulling-ember i,.mulling-ember b{grid-area:1/1;border-radius:50%}
.mulling-ember i{background:var(--mulling-color);width:max(38%,5px);height:max(38%,5px);animation:mulling-ember-dot var(--mulling-duration) ease-in-out infinite}
.mulling-ember b{width:100%;height:100%;opacity:0;background:radial-gradient(circle closest-side,var(--mulling-color) 30%,transparent);animation:mulling-ember-glow var(--mulling-duration) ease-in-out infinite}
.mulling-reduced .mulling-ember b{animation:none;opacity:0}
@keyframes mulling-ember-dot{0%,100%{transform:scale(.86)}45%{transform:scale(1.06)}}
@keyframes mulling-ember-glow{0%{transform:scale(.4);opacity:0}45%{transform:scale(.86);opacity:.42}100%{transform:scale(1);opacity:0}}
`,
};
