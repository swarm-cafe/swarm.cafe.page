import * as THREE from 'three';
import { C, box, glow, group, panel, label } from '../kit.js';
export function room() {
  const g = group();
  // floor and walls run far past the screen edges, so the cafe fills any window
  const LONG = 40, mid = LONG / 2 - 5;
  const tiles = panel(2, 2, 1, c => { c.fillStyle = C.floorA; c.fillRect(0, 0, 2, 2); c.fillStyle = C.floorB; c.fillRect(0, 0, 1, 1); c.fillRect(1, 1, 1, 1); }).material.map;
  tiles.wrapS = tiles.wrapT = THREE.RepeatWrapping; tiles.repeat.set(LONG / 2, LONG / 2); tiles.generateMipmaps = false; tiles.minFilter = THREE.NearestFilter;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(LONG, LONG), new THREE.MeshLambertMaterial({ map: tiles }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(mid, 0, mid); floor.receiveShadow = true; g.add(floor);
  g.add(box(.3, 30, LONG, C.wall, -5.15, 0, mid), box(LONG, 30, .3, C.wall, mid, 0, -5.15));
  g.add(box(.12, 1.3, LONG, C.wallDark, -4.94, 0, mid), box(LONG, 1.3, .12, C.wallDark, mid, 0, -4.94));
  g.add(box(.2, .12, LONG, C.woodLight, -4.9, 1.3, mid), box(LONG, .12, .2, C.woodLight, mid, 1.3, -4.9));
  // night window
  g.add(box(3.2, 2.3, .16, C.woodDark, -2.4, 1.9, -4.95));
  const view = panel(2.9, 2, 24, (c, w, h) => {
    c.fillStyle = C.night; c.fillRect(0, 0, w, h); c.fillStyle = C.plum; c.fillRect(0, h * .45, w, h);
    c.fillStyle = C.cream; c.fillRect(w * .76, 6, 7, 7);
    [[2, 24], [14, 16], [27, 28], [39, 20], [54, 30]].forEach(([x, y], i) => {
      c.fillStyle = i % 2 ? C.ink : C.night; c.fillRect(x, y, 12, h);
      c.fillStyle = C.gold; for (let r = y + 3; r < h; r += 5) for (let k = 2; k < 10; k += 4) if ((r * 7 + k + i) % 3) c.fillRect(x + k, r, 2, 2);
    });
  });
  view.position.set(-2.4, 3.05, -4.86); g.add(view, box(.1, 2, .1, C.woodDark, -2.4, 2.05, -4.83));
  // neon name on the left wall
  const neon = panel(5.6, 1.1, 24, (c, w, h) => { label(c, 'swarm.cafe', w / 2 + 1, h / 2 + 1, 21, C.wine); label(c, 'swarm.cafe', w / 2, h / 2, 21, C.pink); });
  neon.rotation.y = Math.PI / 2; neon.position.set(-4.97, 4.25, .3); g.add(neon);
  const light = new THREE.PointLight(C.pink, 14, 7); light.position.set(-3.8, 4, .3); g.add(light);
  return { object: g, update: t => { const on = Math.sin(t * 23) * Math.sin(t * 3.1) > .93 ? .45 : 1; neon.material.color.setScalar(on); light.intensity = 14 * on; } };
}
