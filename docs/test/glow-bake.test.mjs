// Checks of the glow worked out beforehand (glow-bake.js, tools/bake_glow.mjs), for kotos drawn without WebGPU. node test/glow-bake.test.mjs
import { readFileSync, statSync } from 'node:fs'; import { NS } from '../koto-model.js';
import { strength } from '../glow-bake.js'; import { glowOf, lift, WOOD, GLOW, W, H, KEY, STEP } from '../tools/bake_glow.mjs';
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

// where it is used
const stage = readFileSync(here('game-stage.js'), 'utf8'), bake = readFileSync(here('glow-bake.js'), 'utf8');
ok(/baked = \(\) => \{ A\.lit \?\?= import\('\.\/glow-bake\.js'\)/.test(stage) && (stage.match(/baked\(\)/g) ?? []).length === 2 /* no live koto to wait for, or it did not come; light.test.mjs runs the rest */ && !/createRadialGradient\(32/.test(stage), 'the stage loads the baked glow only without the live 3D koto, in place of the round spots');
ok(/A\.glow\?\.draw\(ms\)/.test(stage) && /const all = !A\.view && !calm\.matches && A\.look \?/.test(bake) && /live = calm\.matches \? null : A\.lights/.test(bake), 'it is drawn with the strings, and not over the live koto or with less motion');
ok(/plus-lighter/.test(bake) && /SOFT = \.5/.test(bake), 'it adds its light to the wood, on a canvas of half the dots');

// after a song: the picture goes on until the strings and their glow are at rest, and then stops, to save the battery
{ const { steady } = await import('../glow-light.js'), play = readFileSync(new URL('../play.js', import.meta.url), 'utf8'), loop = play.split('\n').find(l => l.startsWith('  if (onScreen && !document.hidden')) ?? '';
  ok(/stage\.springing \|\| stage\.ringing \|\|/.test(loop) && /A\.ringing = !A\.view && \(A\.glow\?\.on \|\| !calm\.matches && ms - Math\.max\(\.\.\.A\.shake\) < 3e3\)/.test(stage) && /t < 3 && !calm/.test(stage), 'the finish screen and a pause are drawn until no string swings and none glows');
  const L = steady(1), dark = new Float32Array(3); L.have.fill(.78); let t = 0; while (L.step(dark, 1 / 60) && t < 60) t += 1 / 60; ok(t > .5 && t < 6, `the brightest glow is gone ${t.toFixed(1)} s after the music has ended, so the pictures do stop`); }

if (fails) { console.log(`${fails} failed`); process.exit(1); } else console.log('all glow checks passed');
