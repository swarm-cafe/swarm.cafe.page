// Each guest is a flat picture: a simple stand-in, or art/<id>.png once the guest has `art: true`.
import * as THREE from 'three';
import { C, box, tube, group, panel, label } from '../kit.js';
import { TABLE } from './table.js';
const GUESTS = [
  { id: 'claude',  name: 'Claude',  angle: 258, body: C.orange, trim: C.cream, head: 'sun' },
  { id: 'chatgpt', name: 'ChatGPT', angle: 192, body: C.teal,   trim: C.white, head: 'round' },
  { id: 'gemini',  name: 'Gemini',  angle: 318, body: C.blue,   trim: C.sky,   head: 'star' },
  { id: 'mistral', name: 'Mistral', angle: 132, body: C.violet, trim: C.gold,  head: 'square' },
];
function standIn(g, w, h, { body, trim, head }) {               // 32 x 48 pixels
  const r = (c, x, y, a, b) => { g.fillStyle = c; g.fillRect(x, y, a, b); };
  r(C.ink, 7, 25, 18, 23); r(body, 8, 26, 16, 22); r(trim, 13, 26, 6, 9); r(C.ink, 4, 28, 4, 13); r(body, 5, 29, 3, 11); r(C.ink, 24, 28, 4, 13); r(body, 24, 29, 3, 11);
  if (head === 'sun') { for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; r(i % 2 ? body : C.gold, Math.round(14 + Math.cos(a) * 13), Math.round(12 + Math.sin(a) * 12), 4, 4); } }
  if (head === 'star') { r(trim, 14, 0, 4, 4); r(trim, 15, 3, 2, 4); }
  if (head === 'square') { r(C.ink, 5, 4, 22, 21); r(trim, 6, 5, 20, 5); r(body, 6, 10, 20, 14); }
  else if (head === 'sun') { r(C.ink, 7, 5, 18, 18); r(body, 8, 6, 16, 16); }
  else { r(C.ink, 8, 4, 16, 21); r(C.ink, 6, 6, 20, 17); r(body, 9, 5, 14, 19); r(body, 7, 7, 18, 15); }
  r(C.cream, 9, 11, 14, 9); r(C.ink, 11, 13, 3, 4); r(C.ink, 18, 13, 3, 4); r(C.white, 11, 13, 1, 1); r(C.white, 18, 13, 1, 1); r(C.red, 14, 18, 4, 1);
}
export async function characters() {
  const g = group(), all = [];
  for (const who of GUESTS) {
    const a = who.angle * Math.PI / 180, x = TABLE.x + Math.cos(a) * 1.95, z = TABLE.z + Math.sin(a) * 1.95;
    g.add(tube(.42, .12, C.red, x, .62, z), tube(.09, .62, C.steel, x, 0, z), tube(.34, .06, C.steel, x, 0, z));
    let pic = panel(1.5, 2.25, 32 / 1.5, (c, w, h) => standIn(c, w, h, who));
    if (who.art) {
      const t = await new THREE.TextureLoader().loadAsync(`./art/${who.id}.png`);
      t.colorSpace = THREE.SRGBColorSpace; t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false;
      pic = new THREE.Mesh(new THREE.PlaneGeometry(2.25 * t.image.width / t.image.height, 2.25), new THREE.MeshBasicMaterial({ map: t }));
    }
    pic.material.transparent = false; pic.material.alphaTest = .5; pic.material.side = THREE.DoubleSide; pic.castShadow = true;
    pic.geometry.translate(0, 1.125, 0);
    const tag = panel(1.5, .34, 40, (c, w, h) => { c.fillStyle = C.ink; c.fillRect(0, 0, w, h); label(c, who.name, w / 2, h / 2 + 1, 12, C.white); });
    tag.position.y = 2.5; tag.visible = false;
    const seat = group(pic, tag); seat.position.set(x, .72, z); seat.rotation.y = Math.PI / 4; g.add(seat);
    all.push({ ...who, pic, tag, seat, phase: who.angle });
  }
  return { object: g, hot: all.map(c => ({ mesh: c.pic, hover: on => { c.tag.visible = on; c.on = on; } })),
    update: t => all.forEach(c => { c.pic.scale.y = 1 + Math.sin(t * 2.2 + c.phase) * .018; c.pic.rotation.z = Math.sin(t * 1.1 + c.phase) * .025; c.seat.position.y = .72 + (c.on ? Math.abs(Math.sin(t * 7)) * .18 : 0); }) };
}
