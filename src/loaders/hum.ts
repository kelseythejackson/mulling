import type { CanvasLoaderDef } from '../types';

const TAU = Math.PI * 2;

export const hum: CanvasLoaderDef = {
  type: 'hum',
  name: 'Hum',
  tech: 'canvas',
  description: 'A row of dots riding a wave that rises and falls like a voice. For an AI speaking aloud.',
  reducedMotion: 'Wave freezes in place and fades.',
  /** w: size in CSS pixels · t: seconds · c: color */
  paint: (ctx, w, t, c) => {
    const N = 13;
    // Loudness drifts like speech, between about 0.25 and 1, so the wave never goes flat.
    const loud = 0.62 + 0.24 * Math.sin(t * 2.1) + 0.14 * Math.sin(t * 5.3 + 1);
    ctx.fillStyle = c;
    for (let i = 0; i <= N; i++) {
      const u = i / N;
      // Tapered at both ends, so the wave starts and ends at rest, as a voice level does. Dots are larger where
      // it's louder, which also keeps it distinct from Tide's bars.
      const env = Math.sin(Math.PI * u) ** 1.5;
      const wave = 0.62 * Math.sin(u * TAU * 1.6 - t * 5) + 0.38 * Math.sin(u * TAU * 3.1 + t * 3.3);
      ctx.beginPath();
      ctx.arc(w * (0.12 + 0.76 * u), w / 2 + w * 0.26 * loud * env * wave, Math.max(w * (0.022 + 0.03 * env), 0.8), 0, TAU);
      ctx.fill();
    }
  },
};
