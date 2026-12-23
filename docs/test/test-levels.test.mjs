// Checks of the test levels that only this computer has (test-levels.js), with a made-up piece: the real ones are other people's work and stay in pieces/private/. node test/test-levels.test.mjs
import { readFileSync } from 'node:fs'; import { SONGS, TUNE, chart, Game } from '../game-core.js'; import { PATH, ORDER, isOpen } from '../progress.js'; import { SCALES, scaleOf } from '../scales.js'; import { EN } from '../texts.js'; import { SONG_SCENE } from '../looks.js';
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; }, read = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
// ---- online nothing asks for them ----
{ const first = read('play.html').match(/first: '([^']*)'/)[1].split(' '), duets = read('duets.js'), later = read('play.js').match(/const LATER = \[([^\]]*)\]/)[1];
  ok(!first.includes('test-levels') && !/test-levels/.test(later) && !/from '\.\/test-levels\.js'/.test(duets + read('play.js')), 'the page never loads test-levels.js at the start, nor keeps it for offline');
  ok(/if \(\['localhost', '127\.0\.0\.1'\]\.includes\(globalThis\.location\?\.hostname\)\) await import\('\.\/test-levels\.js'\)/.test(duets), 'duets.js asks for it only on localhost'); }
{ const { execSync } = await import('node:child_process'), tracked = execSync('git ls-files pieces', { cwd: new URL('..', import.meta.url) }).toString(); ok(!/private\//.test(tracked), 'no file of pieces/private/ is in git'); }
// ---- a made-up level joins the game ----
const S = [62, 55, 57, 59, 62, 64, 67, 69, 71, 74, 76, 79, 81], notes = [];
for (let i = 0; i < 120; i++) notes.push({ t: .3 + i * .5, s: 1 + i % 11, g: .5, tech: i % 17 === 5 ? 'pull' : 'plain', start: 0, beats: 1, ...(i % 17 === 5 ? { curve: [[0, 0], [.2, 0], [.25, -1], [.4, -1], [.45, 0]] } : {}) }), i % 3 === 0 && notes.push({ t: .3 + i * .5, s: 0, g: .4, tech: 'plain', start: 0, beats: 1 });
notes.push({ t: 61, s: 9, g: .45, tech: 'tremolo', len: 1.5 }, { t: 63, s: 1, to: 10, len: .7, g: .3, tech: 'slide' });
const files = { 'levels.json': [{ id: 'test-solo', file: 't.json', title: 'Test', by: 'Nobody', about: 'Made up', scale: 'hira', scene: 'castle', tune: [.3, 4] }, { id: 'test-duo', file: 'd.json', title: 'Two', by: 'Nobody', about: 'Made up', scale: 'hira', tune: [.3, 4] }, { id: 'no-suffix', file: 't.json', title: 'X', by: 'X', about: 'X', scale: 'hira', tune: [0, 1] }, { id: 'gone-solo', file: 'missing.json', title: 'X', by: 'X', about: 'X', scale: 'hira', tune: [0, 1] }], 't.json': { title: 'Made up', quarter: .5, tuning: { strings: S }, seconds: 66, notes }, 'd.json': { title: 'Made up, two', quarter: .5, tuning: { strings: S }, seconds: 66, notes, second: { tuning: { strings: S.map(m => m - .6) }, notes: [{ t: 1, s: 3, v: .4, tech: 'plain' }, { t: 2, s: 3, v: .4, tech: 'tremolo', len: 1 }, { t: 4, s: 11, to: 2, len: .6, v: .3, tech: 'slide' }] } } };
const asked = []; globalThis.fetch = async u => { const f = String(u).split('pieces/private/')[1]; asked.push(f); return f in files ? { ok: true, json: async () => structuredClone(files[f]) } : { ok: false, status: 404 }; };
const warn = console.warn; console.warn = () => {}; const { addTests } = await import('../test-levels.js'), before = SONGS.length, added = await addTests(), again = await addTests(); console.warn = warn;
const p = SONGS.find(q => q.id === 'test-solo');
ok(added.length === 2 && p && SONGS.length === before + 2 && !again.length, 'a level from the list joins the songs once; one whose id does not end in -solo or -duo, or whose file is missing, is left out');
{ const d = SONGS.find(q => q.id === 'test-duo'), { express } = await import('../expression.js'); ok(!p.second && d?.second.notes.every(n => n.vel > 0 && n.next > n.t), 'a duet brings its second koto, ready to play'); express(d); ok(d.expressed && d.second.notes.every(n => n.vel > 0 && Number.isFinite(n.t)) && chart(d, 'easy').second === d.second, 'both kotos get their expression, and the game keeps the second one'); }
ok(asked.every(f => !f.includes('/')) && asked[0] === 'levels.json', 'it asks only for files inside pieces/private/');
ok(TUNE['test-solo'][1] === 4 && scaleOf('test-solo') === 'hira' && SONG_SCENE['test-solo'] === 'castle' && EN['song.test-solo.title'] === 'Test' && EN['song.test-solo.by'] === 'Nobody', 'it has its line for the menu, its scale, its scene and its words');
ok(!PATH.includes('test-solo') && ORDER.every(l => isOpen([], 'test-solo', l)), 'it stands on no path, so every level is open from the start');
ok(PATH.every(id => !isOpen([], id, 'full')) && !isOpen([], 'hotaru', 'easy') && isOpen([], 'sakura', 'easy'), 'the songs on the paths stay locked as before');
{ const C = Object.fromEntries(ORDER.map(l => [l, chart(p, l)])), heard = l => C[l].auto.length + C[l].blossoms.reduce((a, b) => a + b.notes.length, 0);
  ok(C.full.blossoms.length >= C.normal.blossoms.length && C.normal.blossoms.length > C.easy.blossoms.length && C.full.blossoms.some(b => b.roll) && C.easy.blossoms.some(b => b.slide), `levels: ${ORDER.map(l => C[l].blossoms.length).join(', ')} blossoms; a tremolo to roll on Every note, the slide on every level`);
  ok(ORDER.every(l => heard(l) === heard('full')), 'on every level each note is heard: the player\'s or the koto\'s');
  const g = new Game(C.full); ok(typeof g.tap === 'function', 'a game can start on it'); }
// ---- no folder, no levels ----
{ globalThis.fetch = async () => { throw new TypeError('no folder'); }; const n = SONGS.length; ok((await addTests()).length === 0 && SONGS.length === n, 'without pieces/private/levels.json nothing changes'); }
console.log(fails ? `${fails} FAILED` : 'all checks passed'); process.exit(fails ? 1 : 0);
