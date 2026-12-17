import type { CanvasLoaderDef } from '../types';

const K = 2.4,
  LINE = (4 * Math.PI) / K; // one line of writing: two loops

export const scribble: CanvasLoaderDef = {
  type: 'scribble',
  name: 'Scribble',
  tech: 'canvas',
  description: 'A pen writing loops along a line, like handwriting, with a tail that thins away behind it.',
  reducedMotion: 'Shows one still stroke that fades.',
  /** w: size in CSS pixels · t: seconds · c: color */
  paint: (ctx, w, t, c) => {
    // The pen moves right along a line while circling, which draws loops like joined-up writing. At the end of
    // the line it starts again at the left, and the old tail finishes thinning out where it was.
    const pt = (u: number): [number, number, number] => [
      w * (0.14 + ((u % LINE) / LINE) * 0.72 - Math.sin(u * K) * 0.09),
      w * (0.5 - Math.cos(u * K) * 0.14),
      Math.floor(u / LINE),
    ];
    ctx.strokeStyle = c;
    ctx.lineCap = 'round';
    const u0 = t * 2,
      L = 40;
    // The tail is solid and fades by thinning to a hairline. See-through segments would overlap at their round
    // caps, which doubles the opacity there and beads the line; solid ones overlap without a mark.
    let prev = pt(u0);
    for (let k = 1; k < L; k++) {
      const cur = pt(u0 - k * 0.1);
      // No segment joins the end of one line to the start of the next.
      if (cur[2] === prev[2]) {
        ctx.lineWidth = Math.max(w * 0.075 * (1 - k / L) ** 1.1, 0.5);
        ctx.beginPath();
        ctx.moveTo(prev[0], prev[1]);
        ctx.lineTo(cur[0], cur[1]);
        ctx.stroke();
      }
      prev = cur;
    }
  },
};
