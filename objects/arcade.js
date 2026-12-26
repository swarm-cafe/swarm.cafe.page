import * as THREE from 'three';
import { C, box, tube, glow, group, panel, label } from '../kit.js';
export function arcade() {
  const g = group(box(1.3, 1.2, 1.1, C.violet, 0, 0, 0), box(1.3, 1.5, .8, C.violet, 0, 1.2, -.15), box(1.4, .45, 1, C.ink, 0, 2.7, -.05), box(1.3, .14, .5, C.ink, 0, 1.2, .4));
  g.add(tube(.04, .22, C.steel, -.3, 1.34, .42), tube(.09, .12, C.red, -.3, 1.5, .42), tube(.07, .06, C.gold, .1, 1.34, .42), tube(.07, .06, C.mint, .35, 1.34, .42));
  const top = panel(1.3, .36, 34, (c, w, h) => label(c, 'PLAY', w / 2, h / 2 + 1, 12, C.gold)); top.position.set(0, 2.93, .46);
  const screens = [0, 1].map(f => panel(1.05, .95, 20, (c, w, h) => {
    c.fillStyle = C.night; c.fillRect(0, 0, w, h); c.fillStyle = C.mint;
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) c.fillRect(2 + i * 4 + f, 3 + j * 4, 3, 2);
    c.fillStyle = C.pink; c.fillRect(8 - f * 3, h - 4, 5, 2); c.fillStyle = C.gold; c.fillRect(10 - f * 3, h - 8 - f * 2, 1, 2); }));
  screens.forEach(s => { s.position.set(0, 2.02, .27); g.add(s); }); g.add(top);
  const l = new THREE.PointLight(C.mint, 4, 4); l.position.set(0, 2, 1.2); g.add(l);
  g.position.set(4.1, 0, -4.2);
  return { object: g, update: t => { const f = Math.floor(t * 2) % 2; screens[0].visible = !f; screens[1].visible = !!f; } };
}
export function plant() {
  const g = group(tube(.4, .6, C.orange, 0, 0, 0, .3, 8), tube(.34, .04, C.woodDark, 0, .59, 0));
  for (let i = 0; i < 7; i++) { const l = box(.22, 1.1 + (i % 3) * .3, .1, i % 2 ? C.teal : C.mint, 0, 0, 0); l.geometry.translate(0, .55, 0); l.position.set(0, .3, 0); l.rotation.set(.35, i * .9, 0, 'YXZ'); g.add(l); }
  g.position.set(-4.2, 0, -4.2); return { object: g };
}
export function lamp() {
  const g = group(box(.05, 1.5, .05, C.ink, 0, -.1, 0), tube(.2, .45, C.gold, 0, -.5, 0, .62, 10), glow(tube(.2, .1, 0, 0, -.58, 0), C.white));
  const l = new THREE.PointLight('#ffc27a', 38, 9); l.position.y = -.8; g.add(l); g.position.set(1, 5.3, 1);
  return { object: g, update: t => { g.rotation.z = Math.sin(t * .9) * .03; } };
}
