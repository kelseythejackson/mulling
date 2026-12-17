import type { CanvasLoaderDef } from '../types';

const TAU = Math.PI * 2;

export const coil: CanvasLoaderDef = {
  type: 'coil',
  name: 'Coil',
  tech: 'canvas',
  description: 'A line of shrinking beads that winds itself into a spiral, then unwinds.',
  reducedMotion: 'Shows the full spiral and fades.',
  /** w: size in CSS pixels · t: seconds · c: color */
  paint: (ctx, w, t, c) => {
    const p = (t % 3) / 3;
    const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);
    const grow = p < 0.62 ? ease(p / 0.62) : 1 - ease((p - 0.62) / 0.38);
    // Never shorter than a short arc, so there is always something on screen.
    const maxTheta = 3 * Math.PI * Math.max(0.14, grow);
    const R = w * 0.38,
      STEP = Math.PI / 8,
      // The whole spiral turns slowly, so it never sits still while it's at its shortest or longest.
      spin = t * 0.9;
    ctx.fillStyle = c;
    // Beads sit at fixed points along the spiral, so they appear one by one as it winds. The newest one grows
    // in rather than popping. Beads, unlike a tapering line, have no thin end to vanish at 16px.
    for (let th = 0; th <= maxTheta; th += STEP) {
      const r = R * (1 - th / (3.4 * Math.PI));
      const s = Math.max(w * (0.05 - (0.028 * th) / (3 * Math.PI)), 0.9) * Math.min(1, (maxTheta - th) / STEP + 0.25);
      ctx.beginPath();
      ctx.arc(w / 2 + Math.sin(th + spin) * r, w / 2 - Math.cos(th + spin) * r, s, 0, TAU);
      ctx.fill();
    }
  },
};
