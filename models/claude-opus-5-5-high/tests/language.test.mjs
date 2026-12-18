import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { ZH, TEXT } from '../src/ui/zh.js';
import { STAGES } from '../src/environment/Daylight.js';

const src = (f) => fs.readFileSync(new URL(`../src/${f}`, import.meta.url), 'utf8');
const all = (text, re) => [...text.matchAll(re)].map((m) => m[1]);
const WORLD = ['world/ClockTower.js', 'world/Landmarks.js', 'world/Life.js', 'world/Transport.js'];

test('every title, kicker, tour caption and stage of the day has a Chinese entry', () => {
  const found = [...WORLD, 'engine/EngineModel.js', 'camera/Tour.js'].flatMap((f) => all(src(f), /(?:title|kicker): '([^']+)'/g));
  found.push(...all(src('camera/Tour.js'), /text: '([^']+)'/g), ...STAGES.map(([, s]) => s), ...all(src('core/App.js'), /\['([A-Z][^']+)', (?:async )?\(\)/g));
  assert.ok(found.length > 70, `only ${found.length} strings found`);
  assert.deepEqual(found.filter((s) => !Object.hasOwn(ZH, s)), []);
});

test('every landmark and engine assembly has a Chinese description', () => {
  const ids = WORLD.flatMap((f) => all(src(f), /id: '([a-z]+)', (?:secret: true, )?title:/g));
  const parts = all(src('engine/EngineModel.js'), /^ {2}(\w+): \{ title:/gm).map((s) => `engine-${s}`);
  assert.equal(parts.length, 13);
  assert.ok(ids.length >= 14, ids.join());
  assert.deepEqual([...ids, ...parts].filter((id) => !TEXT[id]), []);
});

test('no Chinese entry is left empty or in English', () => {
  for (const [k, v] of [...Object.entries(ZH), ...Object.entries(TEXT)]) assert.ok(/[\u4e00-\u9fff]/.test(v) || ['Shift', 'Esc'].includes(k), `${k} → ${v}`);
});
