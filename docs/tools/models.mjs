// Versions of the koto models, and which version every computed file was made with. The register is docs/models.json.
//   node tools/models.mjs                     what is out of date (exit code 1), also run by test/models.test.mjs
//   node tools/models.mjs new sound "why"     the present body, simple, settings, sound or knock becomes the next version and the one in use; what was made with the older one is then out of date
//   node tools/models.mjs made notes.mp3      this file has just been made with the versions in use (the tools do this themselves)
// Kinds of models: body = the 3D koto (body_fem/), simple = the rough stand-in, settings = the fitted numbers in koto-model.js, sound = what a plucked string sounds like with all of
// these together, knock = the same for a falling bridge and a knock on the wood. Sound and knock are recognised by listening to a few notes, so a new comment in the engine changes nothing.
import { readFileSync, writeFileSync } from 'node:fs'; import { createHash } from 'node:crypto'; import { gunzipSync } from 'node:zlib';
import { KotoEngine } from '../koto-engine.js'; import { DEFAULTS, meshBody, sketchBody } from '../koto-model.js'; import { LOUD } from '../dynamics.js';
const at = f => new URL(`../${f}`, import.meta.url), read = f => readFileSync(at(f)), hash = b => createHash('sha256').update(b).digest('hex').slice(0, 12), REG = at('models.json');
const code = f => hash(read(f).toString().replace(/"""[\s\S]*?"""/g, '').replace(/#.*$/gm, '').replace(/\s+/g, ''));      // a Python file without its comments
const SOLVER = ['koto_fem', 'radiate', 'radiate_mps', 'ports', 'places', 'gap', 'ji', 'export'].map(f => `../body_fem/${f}.py`), BODY = ['mesh', 'stand', 'stage', 'desk'].map(n => `body-${n}.bin`), FITTED = ['tanDelta', 'stringLoss', 'pluckPos', 'pluckAngle', 'release', 'mobility', 'jointLoss', 'scrape', 'hiss', 'footStiff', 'bridgeQ'];
const kotos = () => JSON.parse(read('kotos.json'));

// What is computed. from: kinds of models; files: other inputs; is: the part of a shared file that counts; how: the way to make it again.
export const MADE = {
  settings: { from: ['body'], is: () => JSON.stringify(FITTED.map(k => DEFAULTS[k])), how: 'calibration/fit_multi.py, then copy the numbers into koto-model.js' },
  'kotos.json, settings': { from: ['body'], is: () => JSON.stringify(kotos().map(k => [k.id, k.params])), how: 'calibration/fit_each.py, then export_kotos.py' },
  'kotos.json, loudness': { from: ['sound'], is: () => JSON.stringify(kotos().map(k => [k.id, k.trim])), how: 'tools/even_loudness.mjs' },
  'body-motion.bin': { from: ['body'], how: 'body_fem/export_motion.py' },
  'mesh-view.bin': { from: ['body'], files: ['body-motion.bin'], how: 'body_fem/export_view.py' },
  'body-glow.bin.gz': { from: ['body'], files: ['body-motion.bin'], how: 'tools/pack.mjs' },
  'order.json': { from: ['sound'], files: ['body-glow.bin.gz'], how: 'tools/order_modes.mjs' },
  'notes.mp3': { from: ['sound'], files: ['notes-map.json'], how: 'tools/make_notes.mjs' },
  'fall.mp3': { from: ['sound', 'knock'], how: 'tools/make_fall.mjs' },
  'glow.png': { from: ['sound'], files: ['body-glow.bin.gz', 'glow.json'], how: 'tools/bake_glow.mjs' },
  'dynamics.js, LOUD': { from: ['sound'], is: () => JSON.stringify(LOUD), how: 'tools/string_loudness.mjs' },
  'koto-partials.js': { from: ['sound'], how: 'tools/build_partials.mjs' },
  'koto-wasm.js': { from: [], files: ['engine/koto.c', 'engine/koto.h', 'engine/ji-data.h'], how: 'engine/build.mjs' },
  'bass-wasm.js': { from: [], files: ['engine/koto.c', 'engine/koto.h', 'engine/ji-data.h', 'engine/bass-data.h'], how: 'engine/build.mjs bass' },
};
const present = n => hash(MADE[n].is ? MADE[n].is() : read(n)), inputs = n => Object.fromEntries((MADE[n].files ?? []).map(f => [f, hash(read(f))]));

// ---- the models as they are now ----
const BANDS = [200, 500, 1200, 3000, 7000], WHEN = [[0, .08], [.08, .25], [.35, .6]];
function listen(start) {      // loudness in five ranges of pitch at three moments, in dB
  const fs = 48000, b = read('body-mesh.bin'), e = new KotoEngine(fs, { body: meshBody(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)) }), L = new Float32Array(128), R = new Float32Array(128), low = BANDS.map(f => 1 - Math.exp(-2 * Math.PI * f / fs)), y = [0, 0, 0, 0, 0], sum = WHEN.map(() => [0, 0, 0, 0, 0]);
  start(e); for (let o = 0; o < .6 * fs; o += 128) { e.process(L, R, 128); for (let i = 0; i < 128; i++) { const t = (o + i) / fs, w = WHEN.findIndex(([a, z]) => t >= a && t < z); let was = 0; for (let k = 0; k < 5; k++) { y[k] += low[k] * (L[i] + .6 * R[i] - y[k]); if (w >= 0) sum[w][k] += (y[k] - was) ** 2; was = y[k]; } } }
  return sum.flat().map(v => +(10 * Math.log10(v + 1e-12)).toFixed(2));
}
const heard = {}; const once = (k, f) => heard[k] ??= f();
export const NOW = {
  body: () => ({ solver: hash(SOLVER.map(code).join()), files: Object.fromEntries(BODY.map(f => [f, hash(read(f))])) }),
  simple: () => ({ tones: hash(JSON.stringify(sketchBody().modes)) }),
  settings: () => ({ values: Object.fromEntries(FITTED.map(k => [k, DEFAULTS[k]])) }),
  sound: () => once('sound', () => ({ heard: [1, 6, 12].map(s => listen(e => e.pluck(s, .7))) })),
  knock: () => once('knock', () => ({ heard: [listen(e => e.fall(3)), listen(e => e.hit(1))] })),
};
const same = (a, b) => typeof a === 'number' && typeof b === 'number' ? Math.abs(a - b) <= .05 + 1e-9 || (a < -90 && b < -90) : a && b && typeof a === 'object' && typeof b === 'object' ? Object.keys(a).length === Object.keys(b).length && Object.keys(a).every(k => same(a[k], b[k])) : a === b;

// ---- the check ----
export const register = () => JSON.parse(readFileSync(REG));
/** Every line: { name, bad: true if something must be done, text }. known: out of date, but there is a written reason to leave it for now. */
export function check(reg = register(), now = NOW) {
  const out = [], say = (name, bad, text, known = false) => out.push({ name, bad, text, known });
  for (const kind of Object.keys(NOW)) {
    const id = reg.inUse[kind], v = reg.versions[id]; if (!v) { say(kind, true, `${id} is not in the register`); continue; }
    const n = now[kind](), off = Object.keys(n).filter(k => !(kind === 'settings' ? JSON.stringify(n[k]) === JSON.stringify(v.is[k]) : same(n[k], v.is[k])));
    if (off.length) say(kind, true, `is no longer ${id} (${off.join(', ')} changed). If that is meant: node tools/models.mjs new ${kind} "why"`);
  }
  for (const [n, { from, how }] of Object.entries(MADE)) {
    const m = reg.made[n], redo = `Make it again: ${how}`; if (!m) { say(n, true, `is not in the register. ${redo}`); continue; }
    const old = from.filter(k => m.with[k] !== reg.inUse[k]).map(k => `made with ${m.with[k]}, in use is ${reg.inUse[k]}`), files = Object.entries(inputs(n)).filter(([f, h]) => m.files?.[f] !== h).map(([f]) => `${f} has changed since`);
    if (present(n) !== m.is) say(n, true, `is not the one in the register. If it was just made: node tools/models.mjs made "${n}"`);
    if (old.length || files.length) say(n, !m.known, `${[...old, ...files].join('; ')}. ${m.known ? `Left for now: ${m.known}` : redo}`, !!m.known);
  }
  for (const n of ['mesh', 'motion', 'stand', 'stage', 'desk'].map(n => `body-${n}.bin`).concat('mesh-view.bin')) if (!gunzipSync(read(`${n}.gz`)).equals(read(n))) say(`${n}.gz`, true, `does not hold ${n}. Make it again: tools/pack.mjs`);
  return out;
}

// ---- writing the register ----
const save = reg => writeFileSync(REG, JSON.stringify(reg, null, 1).replace(/\[\s+([^[\]{}]*?)\s+\]/g, (_, s) => `[${s.replace(/\s+/g, ' ')}]`) + '\n');
/** For the tools: this has just been made with the models in use. */
export function made(...names) { const reg = register(); for (const n of names) { if (!MADE[n]) throw Error(`unknown: ${n}`); reg.made[n] = { with: Object.fromEntries(MADE[n].from.map(k => [k, reg.inUse[k]])), ...(MADE[n].files ? { files: inputs(n) } : {}), is: present(n) }; } save(reg); }
export function next(kind, about) {
  if (!NOW[kind] || !about) throw Error('node tools/models.mjs new body|simple|settings|sound|knock "why"'); const reg = register(), id = `${kind}-${1 + Math.max(0, ...Object.keys(reg.versions).filter(k => k.startsWith(`${kind}-`)).map(k => +k.split('-')[1]))}`;
  const { body, settings } = reg.inUse; reg.versions[id] = { date: new Date().toISOString().slice(0, 10), about, ...(kind === 'sound' || kind === 'knock' ? { with: { body, settings } } : {}), is: NOW[kind]() }; reg.inUse[kind] = id; save(reg); return id;
}
if (process.argv[1] && import.meta.filename === process.argv[1]) {
  const [what, a, b] = process.argv.slice(2);
  if (what === 'new') console.log(`${next(a, b)} is in use now`); if (what === 'made') made(...process.argv.slice(3));
  const reg = register(), list = check(reg); console.log(`In use: ${Object.values(reg.inUse).join(', ')}`); for (const q of list) console.log(`${q.bad ? 'OUT OF DATE' : 'known'}  ${q.name}: ${q.text}`); const n = list.filter(q => q.bad).length; console.log(n ? `${n} to do` : `${Object.keys(MADE).length} computed things are up to date${list.length ? `, except the ${list.length} known` : ''}`); process.exit(n && !what ? 1 : 0);      // a tool that notes one file must not fail because others are still old
}
