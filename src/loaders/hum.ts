import type { CanvasLoaderDef } from '../types';

const TAU = Math.PI * 2;

export const hum: CanvasLoaderDef = {
  type: 'hum',
  name: 'Hum',
  tech: 'canvas',
  description: 'One wave line rising and falling like a voice. For an AI speaking aloud.',
  reducedMotion: 'Wave freezes in place and fades.',
  /** w: size in CSS pixels · t: seconds · c: color */
  paint: (ctx, w, t, c) => {
    const x0 = w * 0.12,
      x1 = w * 0.88,
      cy = w / 2,
      N = 40;
    // Loudness drifts like speech, between about 0.25 and 1, so the wave never goes flat.
    const loud = 0.62 + 0.24 * Math.sin(t * 2.1) + 0.14 * Math.sin(t * 5.3 + 1);
    ctx.strokeStyle = c;
    ctx.lineWidth = Math.max(w * 0.065, 1.5);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    for (let i = 0; i <= N; i++) {
      const u = i / N;
      // Tapered at both ends, so the line starts and ends at rest, as a voice level does.
      const env = Math.sin(Math.PI * u) ** 1.5;
      const wave = 0.62 * Math.sin(u * TAU * 1.6 - t * 5) + 0.38 * Math.sin(u * TAU * 3.1 + t * 3.3);
      const x = x0 + (x1 - x0) * u,
        y = cy + w * 0.26 * loud * env * wave;
      if (i) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
    }
    ctx.stroke();
  },
};
