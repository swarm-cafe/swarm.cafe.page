import { C, box, tube, group } from '../kit.js';
export const TABLE = { x: 1, z: 1 };
export function table() {
  const g = group(tube(1.35, .14, C.woodLight, 0, 1.0, 0, 1.35, 20), tube(1.2, .1, C.wood, 0, .9, 0, 1.2, 20), tube(.16, .9, C.woodDark), tube(.65, .1, C.woodDark));
  const steam = [];
  [[-.75, -.1, C.orange], [-.1, -.75, C.teal], [.72, -.4, C.blue], [-.4, .72, C.violet]].forEach(([x, z, c], i) => {
    g.add(tube(.24, .04, C.white, x, 1.14, z), tube(.15, .22, c, x, 1.18, z), tube(.12, .02, C.woodDark, x, 1.4, z));
    for (let k = 0; k < 3; k++) { const s = box(.07, .07, .07, C.white); s.castShadow = false; s.material.transparent = true; g.add(s); steam.push({ s, x, z, o: k / 3 + i * .21 }); }
  });
  g.add(box(.62, .03, .42, C.steel, .3, 1.14, .35), box(.34, .06, .26, C.gold, .32, 1.17, .35));
  g.position.set(TABLE.x, 0, TABLE.z);
  return { object: g, update: t => steam.forEach(({ s, x, z, o }) => { const p = (t * .35 + o) % 1; s.position.set(x + Math.sin((p + o) * 7) * .06, 1.45 + p * .7, z); s.material.opacity = .7 * (1 - p); }) };
}
