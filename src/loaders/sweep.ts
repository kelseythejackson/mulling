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
  description: 'A radar line turning with a fading trail, lighting up points as it passes. For looking things up.',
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

    // The trail behind the line, with its outer edge drawn as an arc: there's no ring, so the trail draws its own.
    // Both go first, on the empty canvas, solid, then a conic gradient erases them from nothing at the line to
    // everything at the trail's far end, so they fade smoothly in any color.
    const SPAN = 1.1;
    ctx.globalAlpha = 0.24;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, R, a - SPAN, a);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 0.55;
    ctx.beginPath();
    ctx.arc(cx, cy, R, a - SPAN, a);
    ctx.stroke();
    const fade = ctx.createConicGradient(a - SPAN, cx, cy);
    fade.addColorStop(0, '#000');
    fade.addColorStop(SPAN / TAU, '#0000');
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, w, w);
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = c;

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
