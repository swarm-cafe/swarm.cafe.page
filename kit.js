// Small helpers every object uses.
import * as THREE from 'three';
export const C = await (await fetch('./palette.json')).json();
export function box(w, h, d, color, x = 0, y = 0, z = 0) {      // y is the bottom of the box
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial({ color, flatShading: true }));
  m.position.set(x, y + h / 2, z); m.castShadow = m.receiveShadow = true; return m;
}
export function tube(r, h, color, x = 0, y = 0, z = 0, r2 = r, sides = 12) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r2, h, sides), new THREE.MeshLambertMaterial({ color, flatShading: true }));
  m.position.set(x, y + h / 2, z); m.castShadow = m.receiveShadow = true; return m;
}
export const glow = (mesh, color) => { mesh.material = new THREE.MeshBasicMaterial({ color }); mesh.castShadow = false; return mesh; };
export function group(...kids) { const g = new THREE.Group(); if (kids.length) g.add(...kids); return g; }
export function panel(w, h, px, draw) {                          // a flat picture drawn on a canvas, px pixels per unit
  const c = document.createElement('canvas'); c.width = Math.round(w * px); c.height = Math.round(h * px);
  draw(c.getContext('2d'), c.width, c.height);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter;
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true }));
}
export function label(g, text, x, y, size, color) {
  g.font = `900 ${size}px "DejaVu Sans Mono", Menlo, Consolas, monospace`;
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = color; g.fillText(text, x, y);
}
