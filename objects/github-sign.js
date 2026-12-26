import { C, box, group, panel, label } from '../kit.js';
const LINK = 'https://github.com/swarm-cafe/swarm.cafe';
export function githubSign() {
  const swing = group(box(.05, .8, .05, C.steel, -.95, -.8, 0), box(.05, .8, .05, C.steel, .95, -.8, 0));
  const board = box(2.6, 1.05, .16, C.woodDark, 0, -1.8, 0);
  const face = panel(2.44, .89, 34, (c, w, h) => { c.fillStyle = C.ink; c.fillRect(0, 0, w, h); c.strokeStyle = C.gold; c.lineWidth = 2; c.strokeRect(2, 2, w - 4, h - 4); label(c, 'GITHUB', w / 2, h / 2 + 1, 20, C.gold); });
  face.position.set(0, -1.275, .09); swing.add(board, face);
  const g = group(box(.14, .14, 1.9, C.ink, -.95, 0, -.8), box(.14, .14, 1.9, C.ink, .95, 0, -.8), swing);
  g.position.set(1.7, 4.35, -3.2);
  let push = 0, last = 0, hovered = false;
  return { object: g, hot: [{ mesh: board, hover: on => { hovered = on; }, click: () => window.open(LINK, '_blank', 'noopener') }],
    update: t => { const dt = Math.min(.1, Math.max(0, t - last)); last = t; push += ((hovered ? .2 : 0) - push) * Math.min(1, dt * 3); swing.rotation.z = Math.sin(t * 2) * (.1 + push); swing.rotation.x = Math.sin(t * 1.3) * .04; } };
}
