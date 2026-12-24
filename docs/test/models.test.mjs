// Versions of the koto models: nothing on the website was computed with an older model than the one in use (tools/models.mjs, models.json), and the check really notices when something is.
import { check, register, NOW, MADE } from '../tools/models.mjs';
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const list = check(); for (const q of list) if (q.bad) ok(false, `${q.name}: ${q.text}`); else console.log(`known  ${q.name}: ${q.text}`);
ok(!list.some(q => q.bad), 'everything computed is from the models in use'); ok(list.filter(q => q.known).every(q => q.text.length > 60), 'whatever is left out of date says why');
const bad = (reg, now) => check(reg, now).filter(q => q.bad).map(q => q.name), copy = () => structuredClone(register());
{ const r = copy(); r.versions['sound-99'] = r.versions[r.inUse.sound]; r.inUse.sound = 'sound-99'; const n = bad(r), want = Object.keys(MADE).filter(k => MADE[k].from.includes('sound')); ok(want.length > 5 && want.every(k => n.includes(k)) && n.length === want.length, `a new sound makes ${want.length} computed files out of date, and no others`); }
{ const r = copy(); r.versions['body-99'] = r.versions[r.inUse.body]; r.inUse.body = 'body-99'; ok(['body-motion.bin', 'mesh-view.bin', 'body-glow.bin.gz'].every(k => bad(r).includes(k)), 'a new body makes its motion, its picture and its glow out of date'); }
{ const louder = { heard: NOW.sound().heard.map(s => s.map(v => v + .5)) }; ok(bad(copy(), { ...NOW, sound: () => louder }).join() === 'sound', 'a koto half a decibel louder is not the same version'); }
{ const r = copy(); r.made['notes.mp3'].is = '0'; r.made['order.json'].files['body-glow.bin.gz'] = '0'; ok(bad(r).sort().join() === 'notes.mp3,order.json', 'a changed file is noticed, and one made from a changed file'); }
{ const r = copy(); for (const v of Object.values(r.made)) for (const id of Object.values(v.with)) if (!r.versions[id]) ok(false, `${id} is not described`); ok(Object.values(r.versions).every(v => v.date && v.about), 'every version has a date and says what it is'); }
console.log(fails ? `${fails} failed` : 'all checks passed'); process.exit(fails ? 1 : 0);
