import { rgba } from '../engine/core.js';
import { ell, faceCanvas, line, TIM_EYE } from '../engine/faces.js';

const blush = (g, x, y, hex, a) => {
  const gr = g.createRadialGradient(x, y, 0, x, y, 0.06);
  gr.addColorStop(0, rgba(hex, a)); gr.addColorStop(1, rgba(hex, 0));
  g.save(); g.translate(x, y); g.scale(1, 0.62); g.translate(-x, -y); g.fillStyle = gr; g.fillRect(x - 0.07, y - 0.07, 0.14, 0.14); g.restore();
};

const { x: EYE_X, y: EYE_Y } = TIM_EYE;

export function referenceFaces(pal, prm) {
  const INK = pal.ink, BROW = pal.brow, MOUTH = pal.mouth, BLUSH = prm.blush;
  const smile = (g) => {
    g.beginPath(); g.moveTo(-0.036, -0.142); g.quadraticCurveTo(0, -0.185, 0.036, -0.142);
    g.lineWidth = 0.014; g.strokeStyle = MOUTH; g.stroke();
  };
  const flat = (g) => {
    g.beginPath(); g.moveTo(-0.034, -0.15); g.quadraticCurveTo(-0.01, -0.158, 0.008, -0.151); g.quadraticCurveTo(0.024, -0.145, 0.036, -0.152);
    g.lineWidth = 0.013; g.strokeStyle = MOUTH; g.stroke();
  };
  const lid = (g, s, x0, x1, y0, y1, w) => {  // a near-flat upper lid, drooping a little outward
    g.beginPath(); g.moveTo(s * EYE_X + s * x0, EYE_Y + y0); g.quadraticCurveTo(s * EYE_X, EYE_Y + (y0 + y1) / 2 + 0.004, s * EYE_X + s * x1, EYE_Y + y1);
    g.lineWidth = w; g.strokeStyle = INK; g.stroke();
  };
  const under = (g, cut, draw) => { g.save(); g.beginPath(); g.rect(-0.42, -0.42, 0.84, 0.42 + EYE_Y + cut); g.clip(); draw(); g.restore(); };
  const commuter = (g) => {
      for (const s of [-1, 1]) {
        under(g, 0.004, () => ell(g, s * EYE_X, EYE_Y - 0.002, 0.026, 0.032, INK));
        lid(g, s, -0.046, 0.05, 0.007, 0.0, 0.016);
        g.beginPath(); g.moveTo(s * EYE_X - 0.034, EYE_Y - 0.036); g.quadraticCurveTo(s * EYE_X, EYE_Y - 0.05, s * EYE_X + 0.036, EYE_Y - 0.034);
        g.lineWidth = 0.007; g.strokeStyle = rgba(INK, 0.55); g.stroke();
        line(g, [[s * 0.106, 0.104], [s * 0.168, 0.1]], 0.019, BROW);
        blush(g, s * 0.215, -0.115, pal.blush, BLUSH * 0.6);
      }
  };
  const brows = (g, s, inner, outer) => line(g, [[s * 0.104, inner], [s * 0.17, outer]], 0.019, BROW);
  const focus = faceCanvas(0.42, (g) => {
    for (const s of [-1, 1]) {
      ell(g, s * EYE_X, EYE_Y, 0.027, 0.038, INK);
      ell(g, s * EYE_X + 0.008, EYE_Y + 0.014, 0.0075, 0.0075, pal.glint);
      brows(g, s, 0.088, 0.112);                     // knit: inner ends lower
      blush(g, s * 0.215, -0.115, pal.blush, BLUSH * 0.6);
    }
    flat(g);
  });
  const pleasedEyes = (g) => {
    for (const s of [-1, 1]) {
      g.beginPath(); g.moveTo(s * EYE_X - 0.034, EYE_Y - 0.008); g.quadraticCurveTo(s * EYE_X, EYE_Y + 0.03, s * EYE_X + 0.034, EYE_Y - 0.008);
      g.lineWidth = 0.016; g.strokeStyle = INK; g.stroke();
      line(g, [[s * 0.106, 0.118], [s * 0.168, 0.114]], 0.019, BROW);
      blush(g, s * 0.215, -0.115, pal.blush, BLUSH * 1.1);
    }
  };
  return {
    tim_deadA_flat: faceCanvas(0.42, (g) => { commuter(g); flat(g); }),
    tim_focus: focus,
    tim_pleased: faceCanvas(0.42, (g) => { pleasedEyes(g); smile(g); }),
  };
}
