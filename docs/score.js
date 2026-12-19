// Reads scores: MIDI, MusicXML, and typed koto tablature. Each returns { title, notes, tuning, seconds }.
import { arrange, SCALES } from './transcribe.js';
export const NAMES = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '斗', '為', '巾'];
const finish = (title, notes, extra = {}) => { const t0 = Math.min(...notes.map(n => n.t)); for (const n of notes) n.t += 0.3 - t0; notes.sort((a, b) => a.t - b.t); return { title, notes, seconds: notes.at(-1).t + 3, ...extra }; };
const pitched = (title, raw) => { if (!raw.length) throw Error('there are no notes in it'); const a = arrange(raw); if (!a.notes.length) throw Error('none of its notes fit on a koto'); return finish(title, a.notes, { tuning: a.tuning, lost: a.lost }); };

export function readMidi(buf, title) {
  const d = new DataView(buf), str = (o, n) => String.fromCharCode(...new Uint8Array(buf, o, n)); if (str(0, 4) !== 'MThd') throw Error('this is not a MIDI file'); const div = d.getUint16(12); if (div & 0x8000) throw Error('this kind of MIDI timing is not supported'); let o = 8 + d.getUint32(4); const tempo = [[0, 500000]], raw = [];
  while (o + 8 <= buf.byteLength) {
    const id = str(o, 4), end = o + 8 + d.getUint32(o + 4); let p = o + 8, t = 0, run = 0; o = end; if (id !== 'MTrk') continue; const vlq = () => { let v = 0, b; do { b = d.getUint8(p++); v = v * 128 + (b & 127); } while (b & 128); return v; };
    while (p < end) { t += vlq(); let st = d.getUint8(p); if (st & 128) p++; else st = run; if (st === 0xff) { const k = d.getUint8(p++), n = vlq(); if (k === 0x51) tempo.push([t, d.getUint8(p) * 65536 + d.getUint16(p + 1)]); p += n; } else if (st === 0xf0 || st === 0xf7) p += vlq(); else { run = st; const a = d.getUint8(p++), two = (st & 0xe0) !== 0xc0, b = two ? d.getUint8(p++) : 0; if ((st & 0xf0) === 0x90 && b && (st & 15) !== 9) raw.push({ tick: t, m: a, g: b / 127 }); } }
  }
  tempo.sort((a, b) => a[0] - b[0]); const sec = k => { let s = 0; for (let i = 0; i < tempo.length; i++) { const to = Math.min(k, tempo[i + 1]?.[0] ?? Infinity); if (to > tempo[i][0]) s += (to - tempo[i][0]) * tempo[i][1] / 1e6 / div; } return s; };
  return pitched(title, raw.map(n => ({ t: sec(n.tick), m: n.m, g: n.g })));
}

export function readMusicXml(text, title) {
  const x = new DOMParser().parseFromString(text, 'text/xml'); if (x.querySelector('parsererror') || !x.querySelector('score-partwise')) throw Error('this MusicXML could not be read'); const raw = [], num = (e, q, v = 0) => +(e.querySelector(q)?.textContent ?? v);
  let marks = [[0, 100]]; x.querySelectorAll('part').forEach((part, pi) => {
    let beat = 0, div = 1; for (const bar of part.querySelectorAll('measure')) { let at = beat, far = beat, last = at; for (const e of bar.children) {
      if (e.tagName === 'attributes' && e.querySelector('divisions')) div = num(e, 'divisions', 1); else if (e.tagName === 'backup') at -= num(e, 'duration') / div; else if (e.tagName === 'forward') at += num(e, 'duration') / div;
      else if ((e.tagName === 'direction' || e.tagName === 'sound') && pi === 0) { const v = e.getAttribute('tempo') ?? e.querySelector('sound[tempo]')?.getAttribute('tempo'); if (v) marks.push([at, +v]); }
      else if (e.tagName === 'note') { const len = num(e, 'duration') / div, t = e.querySelector('chord') ? last : at; if (e.querySelector('pitch') && !e.querySelector('tie[type=stop]') && !e.querySelector('grace')) raw.push({ beat: t, m: 12 * (num(e, 'octave') + 1) + { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[e.querySelector('step').textContent] + num(e, 'alter'), g: 0.6 }); if (!e.querySelector('chord') && !e.querySelector('grace')) { last = at; at += len; } }
      far = Math.max(far, at); } beat = far; } });
  marks.sort((a, b) => a[0] - b[0]); const sec = k => marks.reduce((s, [b, v], i) => s + Math.max(0, Math.min(k, marks[i + 1]?.[0] ?? Infinity) - b) * 60 / v, 0);
  return pitched(x.querySelector('work-title, movement-title')?.textContent || title, raw.map(n => ({ t: sec(n.beat), m: n.m, g: n.g })));
}

// One word per beat. 七 pluck, 二七 both together, 七/八 two in one beat, - hold, 〻 repeat. After a string: オ push a whole tone, ヲ push a semitone,
// ヒ pull, ○ harmonic. Before a string: オ or ヲ, already pushed when plucked. Digits work too, joined by +: 2+7.
export function readTab(text, { bpm = 80, scale = 'Hirajōshi', title = 'My tablature', low = false } = {}) {
  const strings = SCALES[scale].map((s, i) => 62 + s - (low && i === 0 ? 12 : 0)), notes = [], beat = 60 / bpm; let t = 0, prev = null, line = 1;
  for (const word of text.replace(/\n/g, ' \n ').split(/[ \t\u3000|｜]+/)) {
    if (word === '\n') { line++; continue; } if (!word) continue; const parts = word.split('/');
    parts.forEach((p, i) => {
      const at = t + beat * i / parts.length; if (/^[-ー−]+$/.test(p)) return; let hits = [];
      if (/^[〻々>]$/.test(p)) hits = prev ?? []; else { let k = 0, pre = 0; while (k < p.length) { const c = p[k]; let s = NAMES.indexOf(c); if (s < 0 && /\d/.test(c)) { const q = /^\d+/.exec(p.slice(k))[0]; s = +q - 1; k += q.length - 1; } k++;
        if (c === '+') continue; if (c === 'オ' || c === 'ヲ') { const d = c === 'オ' ? 2 : 1, n = hits.at(-1); if (n && (k >= p.length || p[k] === '+' ) && !pre) Object.assign(n, { tech: 'push', depth: d }); else pre = d; continue; }
        if (c === 'ヒ' || c === 'ひ') { if (hits.length) Object.assign(hits.at(-1), { tech: 'pull', depth: -1 }); continue; } if (c === '○' || c === '◯' || c === 'o') { if (hits.length) hits.at(-1).tech = 'harmonic'; continue; }
        if (s < 0 || s > 12) throw Error(`line ${line}: “${p}” is not understood`); hits.push({ s, start: pre, tech: pre ? 'pushed' : 'plain' }); pre = 0; } prev = hits; }
      for (const h of hits) notes.push({ ...h, t: at, m: strings[h.s] + h.start + (h.tech === 'harmonic' ? 12 : 0), g: 0.5, curve: h.depth ? bendShape(h.depth, beat / parts.length) : [] });
    }); t += beat;
  }
  if (!notes.length) throw Error('there are no notes yet'); return finish(title, notes, { tuning: { name: scale, strings } });
}
export const bendShape = (d, room) => { const a = Math.min(0.25, room * 0.35), b = Math.max(a + 0.16, Math.min(0.75, room * 0.85)); return [[0, 0], [a, 0], [a + 0.07, d * 0.7], [a + 0.12, d], [b, d], [b + 0.08, d * 0.3], [b + 0.14, 0]]; };
