import { strict as assert } from 'node:assert';
import { T, tasks } from './src/atelier.js';
import { engine, pitch } from './src/engine.js';
const root = new T.Group();
engine(root);
let obj = (n) => root.getObjectByName(n);
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-8, a + ' != ' + b);
const l = obj('pinion'),
  d = obj('driver'),
  r = obj('follower');
near(d.position.x - l.position.x, pitch(18) + pitch(30));
near(r.position.x - d.position.x, pitch(34) + pitch(30));
let layers = [0, 1, 2, 3].map((i) => obj('layer' + i));
let state = layers.map((l) => l.position.clone());
for (let i = 0; i <= 1440; i++) {
  const eng = (i * Math.PI) / 720;
  const explode = (i % 120 < 60 ? i % 120 : 120 - (i % 120)) / 60;
  tasks.forEach((f) => f({ eng, explode }));
  near(l.rotation.z * 18 + d.rotation.z * 30, Math.PI);
  near(r.rotation.z * 34 + d.rotation.z * 30, Math.PI);
  let rod = obj('rod'),
    piston = obj('piston');
  near(rod.position.x + Math.sin(rod.rotation.z) * 1.546, 0);
  near(rod.position.y - Math.cos(rod.rotation.z) * 1.546, piston.position.y);
  near(rod.position.x, Math.sin(eng) * 0.526);
  near(rod.position.y, -Math.cos(eng) * 0.526 - 0.105);
  if (!explode) layers.forEach((l, k) => near(l.position.distanceTo(state[k]), 0));
}
console.log('PASS — pitch distances, signed gear ratios, rod endpoints, 1441 angles and 12 exploded-view cycles.');
