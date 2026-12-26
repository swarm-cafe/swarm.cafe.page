// ?t=2 freezes the clock, so a screenshot is always the same.
import * as THREE from 'three';
import { C } from './kit.js';
import { room } from './objects/room.js';
import { counter } from './objects/counter.js';
import { table } from './objects/table.js';
import { characters } from './objects/characters.js';
import { githubSign } from './objects/github-sign.js';
import { extras } from './objects/extras.js';
import { arcade, plant, lamp } from './objects/arcade.js';
const PIXEL_ROWS = 320;            // fewer = chunkier
const VIEW = { w: 11.8, h: 10.4 }; // the part of the room that must always be visible; the rest fills the window
const q = new URLSearchParams(location.search), frozen = q.has('t') ? Number(q.get('t')) : null;
const scene = new THREE.Scene(); scene.background = new THREE.Color(C.night);
const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, .1, 120);
const renderer = new THREE.WebGLRenderer({ antialias: false }); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.BasicShadowMap;
document.body.append(renderer.domElement);
scene.add(new THREE.HemisphereLight('#ffe2c4', '#6a4a80', 1.7));
const sun = new THREE.DirectionalLight('#ffd9a8', 1.9); sun.position.set(5, 11, 3); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16 }); sun.shadow.bias = -.002; scene.add(sun);
const things = [room(), counter(), table(), await characters(), githubSign(), arcade(), plant(), lamp(), extras()];
things.forEach(o => scene.add(o.object));
const hot = things.flatMap(o => o.hot ?? []);
function fit() {
  const a = innerWidth / innerHeight, rows = Math.min(PIXEL_ROWS, innerHeight);
  renderer.setSize(Math.round(rows * a), rows, false);
  const h = Math.max(VIEW.h, VIEW.w / a) / 2; camera.top = h; camera.bottom = -h; camera.left = -h * a; camera.right = h * a; camera.updateProjectionMatrix();
}
addEventListener('resize', fit); fit();
const mouse = new THREE.Vector2(9, 9), ray = new THREE.Raycaster(); let over = null;
const pick = e => { mouse.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); ray.setFromCamera(mouse, camera); const m = ray.intersectObjects(hot.map(h => h.mesh))[0]?.object; const n = hot.find(h => h.mesh === m) ?? null; if (n !== over) { over?.hover(false); n?.hover(true); over = n; document.body.style.cursor = n?.click ? 'pointer' : ''; } };
addEventListener('pointermove', pick); addEventListener('click', e => { pick(e); over?.click?.(); });
renderer.setAnimationLoop(ms => {
  const t = frozen ?? ms / 1000, sway = frozen === null && Math.abs(mouse.x) <= 1 ? mouse.x * .5 : 0;
  camera.position.set(24 + sway, 20.7, 24 - sway); camera.lookAt(0, 2.1, 0);
  things.forEach(o => o.update?.(t)); renderer.render(scene, camera);
});
