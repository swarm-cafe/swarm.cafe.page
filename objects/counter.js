import { C, box, tube, glow, group } from '../kit.js';
export function counter() {
  const g = group(box(1.3, 1.25, 6, C.wood, 0, 0, 0), box(1.5, .15, 6.2, C.cream, 0, 1.25, 0));
  for (let i = 0; i < 6; i++) g.add(box(.06, .85, .7, C.woodLight, .67, .2, i - 2.5));
  // espresso machine
  g.add(box(.9, .9, 1.5, C.red, -.1, 1.4, -1.5), box(1, .14, 1.6, C.steel, -.1, 2.3, -1.5), box(.3, .1, 1.3, C.steel, .5, 1.4, -1.5));
  g.add(tube(.07, .25, C.ink, .45, 1.85, -1.85), tube(.07, .25, C.ink, .45, 1.85, -1.15), glow(box(.03, .12, .12, 0), C.mint).translateX(.37).translateY(2.1).translateZ(-1.5));
  for (let i = 0; i < 4; i++) g.add(tube(.13, .2, [C.white, C.teal, C.gold, C.white][i], -.2, 2.44, -2 + i * .33));
  // cake dome and jars
  g.add(tube(.42, .08, C.steel, .1, 1.4, .3), tube(.33, .3, C.pink, .1, 1.48, .3), tube(.33, .08, C.white, .1, 1.78, .3), tube(.07, .1, C.red, .1, 1.86, .3));
  [C.orange, C.teal, C.violet].forEach((c, i) => g.add(tube(.18, .45, c, 0, 1.4, 1.2 + i * .5), tube(.2, .08, C.woodDark, 0, 1.85, 1.2 + i * .5)));
  // shelf with cups
  g.add(box(.5, .1, 4.6, C.woodDark, -.75, 3.1, 0));
  for (let i = 0; i < 9; i++) g.add(tube(.15, .26, [C.white, C.sky, C.gold, C.mint, C.pink][i % 5], -.72, 3.2, -2 + i * .5));
  g.position.set(-3.7, 0, .3);
  return { object: g };
}
