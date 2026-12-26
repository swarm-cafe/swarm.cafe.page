// Everything that furnishes the space around the main table.
import * as THREE from 'three';
import { C, box, tube, glow, group, panel, label } from '../kit.js';
function smallTable(x, z, cup) {
  const g = group(tube(.8, .12, C.woodLight, 0, 1, 0, .8, 16), tube(.12, 1, C.woodDark), tube(.45, .08, C.woodDark), tube(.2, .04, C.white, .1, 1.12, .1), tube(.13, .2, cup, .1, 1.16, .1));
  [[-1.25, 0], [0, -1.25]].forEach(([a, b]) => g.add(tube(.36, .12, C.red, a, .62, b), tube(.08, .62, C.steel, a, 0, b), tube(.3, .06, C.steel, a, 0, b)));
  g.position.set(x, 0, z); return g;
}
function sofa(x, z) {
  const g = group(box(1.3, .55, 3.4, C.teal, 0, .15, 0), box(.4, 1.3, 3.4, C.teal, -.6, .15, 0), box(1.3, .9, .35, C.teal, 0, .15, -1.7), box(1.3, .9, .35, C.teal, 0, .15, 1.7), box(.25, .6, .7, C.gold, -.25, .7, -.9), box(.25, .6, .7, C.pink, -.25, .7, .9));
  g.position.set(x, 0, z); return g;
}
function poster(w, h, bg, draw) { return group(box(w + .2, h + .2, .1, C.woodDark, 0, -h / 2 - .1, 0), Object.assign(panel(w, h, 24, (c, W, H) => { c.fillStyle = bg; c.fillRect(0, 0, W, H); draw(c, W, H); }), {}).translateZ(.06)); }
const cupArt = colour => (c, W, H) => { c.fillStyle = colour; c.fillRect(W * .25, H * .42, W * .42, H * .34); c.fillRect(W * .67, H * .48, W * .12, 3); c.fillRect(W * .76, H * .48, 3, H * .18); c.fillRect(W * .67, H * .64, W * .12, 3); c.fillRect(W * .18, H * .8, W * .6, 3); c.fillStyle = C.white; [.34, .46, .58].forEach((x, i) => c.fillRect(W * x, H * (.18 + (i % 2) * .05), 2, H * .15)); };
export function extras() {
  const g = group(smallTable(7.2, .4, C.pink), smallTable(-.6, 6.6, C.mint), sofa(-4, 7.2), box(3.6, .03, 4.4, C.wine, -1.6, 0, 7), box(3.2, .035, 4, C.plum, -1.6, 0, 7));
  const left = (o, z, y) => { o.rotation.y = Math.PI / 2; o.position.set(-4.92, y, z); g.add(o); }, right = (o, x, y) => { o.position.set(x, y, -4.92); g.add(o); };
  left(poster(1.5, 2, C.cream, cupArt(C.red)), 5.2, 3.4); left(poster(1.5, 2, C.night, cupArt(C.mint)), 7.3, 3.9); left(poster(2.2, 1.5, C.gold, cupArt(C.wine)), 9.8, 3.6); left(poster(1.5, 2, C.teal, cupArt(C.cream)), 12.4, 3.8);
  // menu board and pictures along the right wall
  right(poster(2.6, 2.3, C.ink, (c, W, H) => { label(c, 'MENU', W / 2, 9, 13, C.gold); [C.white, C.mint, C.pink, C.sky].forEach((k, i) => { c.fillStyle = k; c.fillRect(6, 20 + i * 9, 20 + (i * 7) % 13, 3); c.fillRect(W - 14, 20 + i * 9, 8, 3); }); }), 6.9, 3.7);
  right(poster(1.5, 2, C.orange, cupArt(C.cream)), 9.6, 3.5); right(poster(1.5, 2, C.violet, cupArt(C.gold)), 11.7, 3.9); right(poster(2.2, 1.5, C.mint, cupArt(C.plum)), 14.2, 3.6);
  // bookshelf under the pictures
  g.add(box(3, 1.9, .7, C.woodDark, 9.8, 0, -4.5)); for (let r = 0; r < 2; r++) for (let i = 0; i < 11; i++) g.add(box(.17, .5 + (i * 3 % 4) * .06, .1, [C.red, C.gold, C.teal, C.cream, C.violet][(i + r * 2) % 5], 8.6 + i * .24, .2 + r * .85, -4.12));
  // string lights, two rows
  const bulbs = [];
  [6.3, 9.3].forEach((y, row) => { for (let i = 0; i < 44; i++) { const d = -4.6 + i * .55, sag = Math.abs(Math.sin(i * Math.PI / 8)) * .6, col = [C.gold, C.pink, C.mint, C.sky][(i + row) % 4];
    for (const side of [0, 1]) { const b = glow(box(.16, .2, .16, 0), col); b.position.set(side ? d : -4.8, y - sag, side ? -4.8 : d); b.userData = { col: new THREE.Color(col), i }; bulbs.push(b); g.add(b); } } });
  // warm lamps over the side tables
  [[7.2, .4], [-.6, 6.6]].forEach(([x, z]) => { const l = new THREE.PointLight('#ffc27a', 16, 7); l.position.set(x, 3.2, z); g.add(l); });
  return { object: g, update: t => bulbs.forEach(b => b.material.color.copy(b.userData.col).multiplyScalar(.75 + .25 * Math.sin(t * 2 + b.userData.i * 1.7))) };
}
