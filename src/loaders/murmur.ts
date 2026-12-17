import type { CanvasLoaderDef } from '../types';

const TAU = Math.PI * 2;

export const murmur: CanvasLoaderDef = {
  type: 'murmur',
  name: 'Murmur',
  tech: 'canvas',
  description: 'A small cluster of drifting dots, linked to their nearest neighbors, like sources being connected.',
  reducedMotion: 'Cluster freezes in place and fades.',
  /** w: size in CSS pixels · t: seconds · c: color */
  paint: (ctx, w, t, c) => {
    const N = 9,
      D = w * 0.27,
      pts: [number, number, number][] = [];
    for (let i = 0; i < N; i++) {
      const ang = t * 1.6 + (i / N) * TAU + Math.sin(t * 0.9 + i) * 0.45;
      const rad = w * (0.2 + 0.12 * Math.sin(t * 1.3 + i * 1.7));
      // A minimum radius keeps the dots readable at 16–20px instead of turning to dust.
      pts.push([w / 2 + Math.cos(ang) * rad, w / 2 + Math.sin(ang) * rad * 0.85, Math.max(w * (0.032 + 0.01 * (i % 3)), 0.9)]);
    }
    ctx.fillStyle = ctx.strokeStyle = c;
    ctx.lineWidth = Math.max(w * 0.02, 0.75);
    // Each pair close enough is linked, fainter the further apart, so links fade in and out as the dots drift
    // instead of jumping from one neighbor to the next.
    for (let i = 0; i < N; i++) {
      for (let j = i + 1; j < N; j++) {
        const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]);
        if (d > D) continue;
        ctx.globalAlpha = 0.45 * (1 - d / D);
        ctx.beginPath();
        ctx.moveTo(pts[i][0], pts[i][1]);
        ctx.lineTo(pts[j][0], pts[j][1]);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
    for (const [x, y, s] of pts) {
      ctx.beginPath();
      ctx.arc(x, y, s, 0, TAU);
      ctx.fill();
    }
  },
};
