// Checks of the glow worked out beforehand (glow-bake.js, tools/bake_glow.mjs), for kotos drawn without WebGPU. node test/glow-bake.test.mjs
import { readFileSync, statSync } from 'node:fs'; import { NS, GEOM } from '../koto-model.js'; import { onTop, outline } from '../tail.js';
import { strength, glowLayer } from '../glow-bake.js'; import { glowOf, lift, WOOD, GLOW, W, H, KEY, STEP } from '../tools/bake_glow.mjs';
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; }, here = f => new URL('../' + f, import.meta.url);
const J = JSON.parse(readFileSync(here('glow.json'))), png = readFileSync(here('glow.png')), pw = png.readUInt32BE(16), ph = png.readUInt32BE(20);

// the files fit together and stay small
ok(J.w === W && J.h === H && pw === W && ph === H * NS, `glow.png holds one strip of ${W} × ${H} for each of the ${NS} strings (${pw} × ${ph})`);
ok(J.loud.length === NS && J.loud.every(l => l.length > 50 && l.every(v => v >= 0 && v <= 1.01)) && J.key === KEY && Math.abs(J.step - STEP) < 1e-4, 'glow.json: how strong each string glows, every 43 ms for 3 s');
ok(statSync(here('glow.png')).size < 80000, `the picture is small: ${Math.round(statSync(here('glow.png')).size / 1000)} kB`);
ok(png[25] === 6, 'the picture keeps how strongly it shows (RGBA)');

// strength over time
const s = 3, at = t => strength(J, s, t);
ok(at(-.1) === 0 && at(0) === 0 && at(.015) > 0 && at(.015) < at(.04), 'nothing before the pluck, then a short rise');
ok(Math.abs(at(Math.round(KEY / STEP) * J.step) - 1) < 1e-9, 'at the moment baked it shows as baked');
ok(at(.5) < at(.2) && at(2) < at(.5) && at(2) >= 0, 'then it fades with the note');
ok(at(J.step * J.loud[s].length + .1) === 0, 'and is gone when the note is');
ok(Array.from({ length: 200 }, (_, i) => at(i * .015)).every(v => v >= 0 && v <= 1), 'never more than baked');

// the glow of one spot, as in body-view.js
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), one = b => glowOf(Array.from({ length: 5 }, (_, i) => i === b ? .8 : .05));
ok([0, 2, 4].every(b => one(b).c.every((v, i) => Math.abs(v - Math.min(1, 1.25 * rgb(GLOW[b])[i])) < .02)), 'the range that moves a spot most sets its colour');
ok(glowOf([0, 0, 0, 0, 0]).a === 0 && glowOf([.3, 0, 0, 0, 0]).a < glowOf([.9, 0, 0, 0, 0]).a && glowOf([1, 1, 1, 1, 1]).a <= .95, 'it shows more strongly the more the spot moves');
ok(lift([1, .5, .2], 0).every(v => v === 0) && lift([1, .5, .2], .3).every(v => v > 0) && lift([1, .5, .2], .3)[0] > lift([1, .5, .2], .3)[2], 'what it adds to the wood: nothing without glow, mostly warm light with it');
ok(lift([1, .5, .2], .3).every((v, i) => WOOD[i] + v <= 1), 'never brighter than white');

// It reaches to the rounded ends of the koto, and over the arch. Until 25 December 2026 it was cut off in straight lines from corner to corner: the arch at the right end, the curve at the left one and, from low down, the crest stayed dark.
let tri = [], cut = null; const pen = () => ({ save() {}, restore() {}, setTransform() {}, clearRect() {}, drawImage() {}, putImageData() {}, getImageData: () => ({ data: new Uint8ClampedArray(4 * W * H * NS).fill(200) }), beginPath() { tri.push([]); }, moveTo(...p) { tri.at(-1).push(p); }, lineTo(...p) { tri.at(-1).push(p); }, closePath() {}, clip(p) { if (p) cut = p; } }), sheet = () => { const g = pen(); return { style: {}, getContext: () => g, remove() {} }; };
Object.assign(globalThis, { document: { createElement: sheet }, CSS: { supports: () => true }, ImageData: class { constructor(data) { this.data = data; } }, Image: class { set src(_) { setTimeout(() => this.onload()); } }, fetch: async () => ({ json: async () => J }) });
const LEN = GEOM.length, side = (a, b, p) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]), inside = (P, [x, y]) => P.reduce((o, a, i) => { const b = P[(i + 1) % P.length]; return a[1] > y !== b[1] > y && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0] ? !o : o; }, false), off = (P, p) => Math.min(...P.map((a, i) => { const b = P[(i + 1) % P.length], d = [b[0] - a[0], b[1] - a[1]], u = Math.max(0, Math.min(1, ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2 || 1))); return Math.hypot(a[0] + u * d[0] - p[0], a[1] + u * d[1] - p[1]); }));
// A dot or so is allowed: the light is drawn on a canvas of half the dots, and soft. tilt: how steeply one looks down; dist: metres from the koto; x0: the place in front of the eyes; back: seen by the audience
for (const [name, tilt, dist, x0, back] of [['the whole koto', 1.3, .95, .91], ['the whole koto, tipped', .62, .95, .91], ['the playing end', 1.3, .95, .16], ['a phone', 1.6, .95, 0], ['"Your koto", tipped', .62, .95, .16], ['the big screen', .28, 5.9, 1, 1], ['the big screen, close', .28, 2, .3, 1]]) {
  const c = Math.cos(tilt), n = Math.sin(tilt), k = back ? -1 : 1, F = 600 * dist, project = ([x, y, z]) => { const deep = dist - k * y * c - z * n; return [-k * (x - x0) * F / deep, (k * y * n - z * c) * F / deep]; }, G = await glowLayer({ look: { p: tilt }, W: 760, H: 351, view: null, shake: new Array(NS).fill(0), project }, { before() {} }, () => 'rim', { matches: false }); cut = null;
  for (let f = 0; f < 20; f++) { tri = []; G.draw(40 + 16 * f); } const rim = outline(project), lit = p => tri.filter(([a, b, d]) => { const q = [side(a, b, p), side(b, d, p), side(d, a, p)]; return q.every(v => v > 1e-3) || q.every(v => v < -1e-3); }).length;
  // every spot of the wood that can be seen, a little inside its edges, and up to a metre to the left: no picture shows more
  let seen = 0, dark = 0, beside = 0, twice = 0; for (let i = 0; i <= 90; i++) for (let j = 0; j <= 40; j++) { const x = .002 + (LEN - .004) * i / 90, v = (2 * j / 40 - 1) * .985, p = project(onTop(x, v)), a = project(onTop(x + .001, v)), b = project(onTop(x, v + .01)); if (side(p, a, b) >= 0 || x - x0 > 1) continue; seen++; const many = lit(p); if (!many && !tri.some(t => off(t, p) < 1)) dark++; if (many > 1) twice++; if (!inside(rim, p) && off(rim, p) > 1.5) beside++; }
  ok(cut === 'rim' && seen > 1400 && !dark && !beside, `${name}: the light lies on all of the wood that is seen, and is cut at its true edge (${seen} spots, ${dark} dark, ${beside} cut off)`); ok(twice < .005 * seen, `${name}: hardly a spot is lit twice, by light meant for the side that faces away (${twice})`);
  const wood = []; for (let i = 0; i <= 200; i++) for (let j = 0; j <= 60; j++) wood.push(project(onTop(LEN * i / 200, j / 30 - 1))); const box = P => [0, 1].flatMap(d => [Math.min(...P.map(p => p[d])), Math.max(...P.map(p => p[d]))]), [A, B] = [box(rim), box(wood)]; ok(A.every((v, d) => Math.abs(v - B[d]) < 1), `${name}: the outline is as large as the wood, not larger`);
}

// where it is used
const stage = readFileSync(here('game-stage.js'), 'utf8'), bake = readFileSync(here('glow-bake.js'), 'utf8');
ok(/baked = \(\) => \{ A\.lit \?\?= import\('\.\/glow-bake\.js'\)/.test(stage) && (stage.match(/baked\(\)/g) ?? []).length === 2 /* no live koto to wait for, or it did not come; light.test.mjs runs the rest */ && !/createRadialGradient\(32/.test(stage), 'the stage loads the baked glow only without the live 3D koto, in place of the round spots');
ok(/A\.glow\?\.draw\(ms\)/.test(stage) && /const all = !A\.view && !calm\.matches && A\.look \?/.test(bake) && /live = calm\.matches \? null : A\.lights/.test(bake), 'it is drawn with the strings, and not over the live koto or with less motion');
ok(/rim = \(\) => \{[^\n]*outline\(A\.project\)/.test(stage) && /shape\(outline\(A\.project\)/.test(stage), 'the light and the flat koto are cut to the same outline');
ok(/plus-lighter/.test(bake) && /SOFT = \.5/.test(bake), 'it adds its light to the wood, on a canvas of half the dots');

// after a song: the picture goes on until the strings and their glow are at rest, and then stops, to save the battery
{ const { steady } = await import('../glow-light.js'), play = readFileSync(new URL('../play.js', import.meta.url), 'utf8'), loop = play.split('\n').find(l => l.startsWith('  if (onScreen && !document.hidden')) ?? '';
  ok(/stage\.springing \|\| stage\.ringing \|\|/.test(loop) && /A\.ringing = !A\.view && \(A\.glow\?\.on \|\| !calm\.matches && ms - Math\.max\(\.\.\.A\.shake\) < 3e3\)/.test(stage) && /t < 3 && !calm/.test(stage), 'the finish screen and a pause are drawn until no string swings and none glows');
  const L = steady(1), dark = new Float32Array(3); L.have.fill(.78); let t = 0; while (L.step(dark, 1 / 60) && t < 60) t += 1 / 60; ok(t > .5 && t < 6, `the brightest glow is gone ${t.toFixed(1)} s after the music has ended, so the pictures do stop`); }

if (fails) { console.log(`${fails} failed`); process.exit(1); } else console.log('all glow checks passed');
