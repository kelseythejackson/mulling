import type { CanvasLoaderDef } from '../types';

const TAU = Math.PI * 2;

/** A repeatable 0–1 value for any number, so each turn finds its points in new places, the same every time. */
const rand = (n: number) => {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

export const sweep: CanvasLoaderDef = {
  type: 'sweep',
  name: 'Sweep',
  tech: 'canvas',
  description: 'A radar line turning around a ring, lighting up points as it passes. For looking things up.',
  reducedMotion: 'Sweep freezes in place and fades.',
  /** w: size in CSS pixels · t: seconds · c: color */
  paint: (ctx, w, t, c) => {
    const cx = w / 2,
      cy = w / 2,
      R = w * 0.42,
      lw = Math.max(w * 0.05, 1.25);
    const turn = t * 0.5; // revolutions
    const a = (turn % 1) * TAU - Math.PI / 2; // starts pointing up
    ctx.strokeStyle = c;
    ctx.fillStyle = c;
    ctx.lineCap = 'round';
    ctx.lineWidth = lw;

    // The ring.
    ctx.globalAlpha = 0.28;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, TAU);
    ctx.stroke();

    // The trail: thin wedges behind the line, fading out.
    const SLICES = 14,
      SPAN = 1.1;
    for (let i = 0; i < SLICES; i++) {
      ctx.globalAlpha = 0.2 * (1 - i / SLICES);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, R, a - (SPAN * (i + 1)) / SLICES, a - (SPAN * i) / SLICES + 0.01);
      ctx.closePath();
      ctx.fill();
    }

    // Points: three per turn, each lit as the line passes it, then fading. The last turn's still fade out.
    const rev = Math.floor(turn);
    for (const r of [rev - 1, rev]) {
      for (let k = 0; k < 3; k++) {
        const f = rand(r * 3 + k + 1);
        const since = turn - (r + f);
        if (since < 0 || since > 0.8) continue;
        const ba = f * TAU - Math.PI / 2,
          br = R * (0.35 + 0.5 * rand(r * 7 + k + 101));
        ctx.globalAlpha = 1 - since / 0.8;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(ba) * br, cy + Math.sin(ba) * br, Math.max(w * 0.05, 1.3), 0, TAU);
        ctx.fill();
      }
    }

    // The line, and its center.
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, lw * 0.9, 0, TAU);
    ctx.fill();
  },
};
