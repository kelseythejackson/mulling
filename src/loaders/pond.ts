import type { CanvasLoaderDef } from '../types';

const TAU = Math.PI * 2;

export const pond: CanvasLoaderDef = {
  type: 'pond',
  name: 'Pond',
  tech: 'canvas',
  description: 'Rings spreading out from a pulsing center, like still water.',
  reducedMotion: 'Rings freeze in place and fade.',
  /** w: size in CSS pixels · t: seconds · c: color */
  paint: (ctx, w, t, c) => {
    const cx = w / 2,
      cy = w / 2;
    ctx.strokeStyle = c;
    ctx.fillStyle = c;
    for (let k = 0; k < 3; k++) {
      const a = (t * 0.55 + k / 3) % 1;
      ctx.globalAlpha = (1 - a) ** 1.1;
      ctx.lineWidth = Math.max(w * (0.05 - 0.028 * a), 1);
      ctx.beginPath();
      ctx.arc(cx, cy, w * (0.08 + a * 0.36), 0, TAU);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(w * (0.075 + 0.015 * Math.sin(t * 3)), 1.6), 0, TAU);
    ctx.fill();
  },
};
