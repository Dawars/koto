// The words of the Hungarian songs on the big screen of "Play together" (together.js): the line that is being sung, syllable by syllable with the tune, and the next one below it, so that everybody can sing along.
// The songs are traditional. The words and which syllable falls on which note are those of the written versions (Bartók 1906, Kodály 1914 and 1923, Seemayer 1935), read in Hungarian Wikipedia on 26 December 2026; ../scores/hungarian.md has the sources.
import { TUNES } from './hungarian.js';
// A space ends a word, "-" divides one, "=" is a hyphen that is written. Each syllable has one note of its line in TUNES.
const JAJ = 'jaj de ré-gen le-hul-lott a le-ve-le,', MOROG = 'csö-rög, mo-rog a Mát-rá-ba’,';
const WORDS = {
  csillagok: [['Csil-la-gok, csil-la-gok szé-pen ra-gyog-ja-tok!', 'A sze-gény-le-gény-nek u-tat mu-tas-sa-tok!', 'Mu-tas-sa-tok u-tat a sze-gény-le-gény-nek:', 'nem ta-lál-ja há-zát a sze-re-tő-jé-nek.']],
  vidrocki: [['A Vid-róc-ki hí-res nyá-ja', MOROG, MOROG, 'mert Vid-róc-kit nem ta-lál-ja.'], ['Me-gyen az nyáj, me-gyen az nyáj,', 'kör-nyes=kö-rül a gaz al-ján.', '– U-gyan hol ál-lok e-lej-be,', 'ke-rek er-dő kö-ze-pé-be?']],
  csitari: [['A csi-tá-ri he-gyek a-latt ré-gen le-e-sett a hó.', 'Azt hal-lot-tam, kis-an-gya-lom, vé-led e-sett el a ló.', 'Ki-tör-ted a ke-ze-det, mi-vel ö-lelsz en-ge-met?', 'Így hát, ked-ves kis-an-gya-lom, nem le-he-tek a ti-ed.']],
  erdo: [['Er-dő, er-dő, de ma-gas a te-te-je,', JAJ, JAJ, 'ár-va ma-dár pár-ját ke-re-si ben-ne.'], ['Ki lát-ta már be-bo-rul-va az e-get?', 'Most tud-tam meg, hogy a ba-bám nem sze-ret.', 'Ha nem sze-ret, vi-gyék el ka-to-ná-nak,', 'pár-ja len-nék én az ár-va ma-dár-nak.']],
};
// Where a piece sings: [its part, the song, the verse, the lines of it, how much longer every note is written there]. The second time round Csillagok and Csitári have their last two lines once more, and the others their second verse.
const ALL = [0, 1, 2, 3], WHERE = {
  csillagok: [['song', 'csillagok', 0, ALL], ['return', 'csillagok', 0, [2, 3]]], vidrocki: [['song', 'vidrocki', 0, ALL], ['return', 'vidrocki', 1, ALL]], csitari: [['song', 'csitari', 0, ALL], ['return', 'csitari', 0, [2, 3]]], erdo: [['song', 'erdo', 0, ALL], ['return', 'erdo', 1, ALL]],
  lanchid: [['herd', 'vidrocki', 0, ALL, 2], ['stars', 'csillagok', 0, ALL, 1.5], ['dance', 'erdo', 0, ALL], ['banks', 'csitari', 0, ALL], ['all', 'erdo', 0, [1, 2]]],
};
export const sings = id => Object.hasOwn(WHERE, id);
const syllables = text => text.split(' ').reduce((all, w) => w === '–' ? { ...all, dash: '– ' } : { list: [...all.list, ...w.split(/(?<=[-=])/).map((s, i, a) => ({ text: (i ? '' : all.dash) + s.replace(/-$/, '').replace(/=$/, '-'), ends: i === a.length - 1 }))], dash: '' }, { list: [], dash: '' }).list;
const lengths = tune => tune.split(/[|,]/).map(w => { const [q, d] = w.trim().split(/\s+/); return { rest: q === 'r', beats: +d }; });
// The lines of a piece in the order of the song: { from, to, who, all: [{ text, ends, t }] }, in seconds of the song. t is when the note itself sounds: the speed changes within a piece, and nobody strikes exactly on the beat. who: the koto that has the tune ('1', '2' or '12').
export function linesOf(p) {
  const parts = [p.notes, p.second?.notes ?? []].map(N => N.filter(n => !n.low)), when = (w, who) => { for (const N of who === '2' ? [parts[1], parts[0]] : parts) { const n = N.find(n => Math.abs((n.was ?? n.t) - w) < .02); if (n) return n.t; } throw new Error(`${p.id}: no note at ${w.toFixed(2)}`); };      // by the koto that has the tune
  return WHERE[p.id].flatMap(([part, song, verse, which, wide = 1]) => {
    const S = p.starts.find(s => s.name === part); let at = 0; return which.map(i => {
      const first = at, list = syllables(WORDS[song][verse][i]), all = [], who = (S.lead?.trim().split(/\s+/)[Math.floor(first / S.bar + .01)] ?? '12').split('/')[0]; let long = 0;
      for (const { rest, beats } of lengths(TUNES[song][i])) { if (!rest) { all.push({ ...list[all.length], t: when((S.written ?? S.t) + at * S.beat, who) }); long = beats * wide * S.beat; } at += beats * wide; }
      if (all.length !== list.length) throw new Error(`${p.id}, ${part}, line ${i + 1}: ${list.length} syllables for ${all.length} notes`);
      return { from: all[0].t, to: all.at(-1).t + long, who, all };
    });
  });
}
// ---- on the screen ---- EARLY: seconds by which a line is there before its first syllable. LATE: how long the last one of a verse stays. Both as they pass in the room.
const EARLY = 3, LATE = 1.6;
// Which line shows at the time t, and how many of its syllables have been sung; null between the verses. A line stays until its last syllable is over or the next one begins.
export function showing(lines, t, speed = 1) { for (let i = lines.length - 1; i >= 0; i--) { const L = lines[i], before = lines[i - 1], from = Math.max(L.from - EARLY * speed, before ? Math.min(L.from - .35 * speed, before.all.at(-1).t + .6 * speed) : -Infinity); if (t < from) continue; const after = lines[i + 1]; return t > L.to + LATE * speed ? null : { line: i, sung: L.all.filter(s => s.t <= t).length, next: after && after.from - L.to < EARLY * speed ? i + 1 : -1 }; } return null; }
export function createLyrics(home) {
  const el = (tag, text = '') => Object.assign(document.createElement(tag), { textContent: text }), box = el('div'), now = el('p'), next = el('p'); box.className = 'verse'; box.lang = 'hu'; box.append(now, next); home.append(box); let lines = [], at = '', line = -1;
  const words = (L, into) => into.replaceChildren(...L ? L.all.map(s => { const e = el('span', s.text + (s.ends ? ' ' : '')); return e; }) : []);
  return { box, set(p) { lines = p && sings(p.id) ? linesOf(p) : []; line = -1; at = ''; box.classList.remove('on'); },
    // tint(who): the colour of the koto that has the tune
    show(t, speed, tint) { const s = lines.length ? showing(lines, t, speed) : null, key = s ? `${s.line} ${s.sung}` : ''; if (key === at) return; at = key; box.classList.toggle('on', !!s); if (!s) return; if (s.line !== line) { line = s.line; words(lines[line], now); words(lines[s.next], next); box.style.setProperty('--mine', tint?.(lines[line].who) ?? 'var(--ink)'); } [...now.children].forEach((e, i) => e.classList.toggle('sung', i < s.sung)); } };
}
