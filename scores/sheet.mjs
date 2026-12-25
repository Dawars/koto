// Writes a piece for two kotos (docs/duets.js) as a page a koto player can read: both parts bar by bar in string numbers, the three levels of koto 1 in three colours. node scores/sheet.mjs kojo-duo   (writes scores/kojo-duo.html; a piece of show/ goes to show/<id>.html)
import './written.mjs'; import { writeFileSync } from 'node:fs'; import ABOUT from './about.mjs';
const id = process.argv[2], { DUETS, ROUND1, ENSEMBLES, piece } = await import('../docs/duets.js'), { songs } = await import('../docs/shows.js'), { show } = await import('./show.mjs'), p = [...DUETS, ...ROUND1, ...ENSEMBLES, ...songs(true), ...await show([id], { steady: true })].find(q => q.id === id), A = { title: p.title, by: 'Our own piece', about: '', parts: {}, ...ABOUT[id], ...p.about }, KANJI = [...'一二三四五六七八九十斗為巾'], NAMES = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'], name = m => NAMES[m % 12] + (Math.floor(m / 12) - 1), esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
const level = n => n.koto === 'easynormalfull' ? 'k' : n.koto === 'easynormal' ? 'f' : n.koto === 'easy' ? 'n' : 'e', beats = (n, S) => Math.round((n.len + (n.tech === 'slide' ? .1 : .12)) / S.beat * 4) / 4;
// one note as it stands in its cell: the string, what the hands do, and its pitch in small letters
function cell(n, strings, S) {
  const k = KANJI[n.s], pitch = name(strings[n.s]);
  if (n.tech === 'tremolo') return `<b class="${level(n)}" title="tremolo">〜${(n.strings ?? [n.s]).map(s => KANJI[s]).join('')}<small>tremolo, ${beats(n, S)} beats</small></b>`;
  if (n.tech === 'slide') return `<b class="${level(n)}" title="slide">${KANJI[n.s]}→${KANJI[n.to]}<small>slide, ${beats(n, S)} beats</small></b>`;
  if (n.tech === 'rub') return `<b class="${level(n)}" title="scrape">散${k}<small>scrape</small></b>`;
  const up = n.tech === 'push' ? Math.max(...n.curve.map(q => q[1])) : 0, back = n.tech === 'push' && n.curve.at(-1)[1] === 0, mark = n.tech === 'harmonic' ? '○' : n.tech === 'push' ? (back ? '押放' : '押') : n.tech === 'pull' ? 'ヒ' : n.orn === 'touch' ? 'ツ' : n.orn === 'sway' ? 'ユ' : '', said = n.tech === 'harmonic' ? `${name(strings[n.s] + 12)} harmonic` : n.tech === 'push' ? `${pitch}→${name(strings[n.s] + up)}` : n.tech === 'pull' ? `${pitch} pull` : pitch;
  return `<b class="${level(n)}${n.low ? ' low' : ''}">${k}${mark}<small>${said}</small></b>`;
}
// the accompanists of an ensemble. Flute: the tone; a line before it: the breath goes on. Shamisen: the string (一 low, 三 high) and the pitch, ハ plucked by the left hand, ス up-stroke, 打 hammered, 消 stopped at once
const WAYS = { up: 'ス', left: 'ハ', tap: '打', slide: 'ス リ' }, DEEP = s => s < 10 ? KANJI[s] : `${s - 9}`, bass = (n, tuning) => n.tech === 'slide' ? `<b>${DEEP(n.s)}→${DEEP(n.to)}<small>slide</small></b>` : `<b>${n.tech === 'tremolo' ? '〜' : ''}${DEEP(n.s)}${n.tech === 'harmonic' ? '○' : n.tech === 'push' ? '押' : n.tech === 'pizz' ? '指' : ''}${n.stop ? '消' : ''}<small>${name(tuning[n.s] + (n.tech === 'harmonic' ? 12 : 0))}</small></b>`;      // the bass koto: strings 11 to 17 are written 1 to 7, as its players do
const bandCell = (kind, n, tuning) => kind === 'bass' ? bass(n, tuning) : kind === 'shakuhachi' ? `<b>${['tap', 'slur', 'slide'].includes(n.start) ? '‿' : ''}${name(n.p)}${n.sway ? '〜' : ''}<small>${n.start === 'burst' ? 'blast' : n.start === 'slide' ? 'slide' : n.from ? 'from below' : n.v < .4 ? 'soft' : ''}</small></b>` : `<b>${'一二三'[n.s]}${WAYS[n.how] ?? ''}${n.stop ? '消' : ''}<small>${name(tuning[n.s] + n.f)}</small></b>`;
const order = { e: 0, n: 1, f: 2, k: 3 }, slotAt = t => Math.round(t * 4 + .45); let html = '';      // slotAt: a note that runs up to a rolled chord stands in the cell of its chord
for (const [i, S] of p.starts.entries()) {
  const sec = { bpm: S.pace ?? Math.round(60 / S.beat), title: A.parts[S.name]?.[0], about: A.parts[S.name]?.[1] }, { bar } = S, end = p.starts[i + 1]?.t ?? Infinity, bars = Math.round(((p.starts[i + 1]?.t ?? p.seconds - 1.2) - S.t) / S.beat / bar), slotOf = n => slotAt((n.t - S.t) / S.beat), own = n => { const t = level(n) === 'k' || n.g === .3 && n.beats === .25 ? n.t + .13 : n.t; return t >= S.t - 1e-6 && t < end - 1e-6; } /* the run-up to a rolled chord belongs to its chord, also over the end of a part */, mine = p.notes.filter(own), theirs = p.second.notes.filter(own);
  const band = (p.band ?? []).map(b => ({ ...b, now: b.notes.filter(n => n.t >= S.t - 1e-6 && n.t < end - 1e-6) })), bandSlot = n => Math.round((n.t - S.t) / S.beat * 4) /* the second string of a double stroke comes a moment later */, used = new Set([...mine, ...theirs, ].map(n => slotOf(n) % 4).concat(band.flatMap(b => b.now).map(n => bandSlot(n) % 4))), step = used.has(1) || used.has(3) ? 1 : used.has(2) ? 2 : 4, cols = bar * 4 / step, perRow = cols > 8 ? 2 : 4;
  html += `<h2>${i + 1}. ${esc(sec.title ?? S.name)} <span>♩ = ${sec.bpm} · ${bars} bars · from ${Math.floor((S.from ?? S.t) / 60)}:${String(Math.floor((S.from ?? S.t) % 60)).padStart(2, '0')}</span></h2>${sec.about ? `<p>${esc(sec.about)}</p>` : ''}`;
  for (let b0 = 0; b0 < bars; b0 += perRow) {
    html += '<div class="system">';
    for (let b = b0; b < Math.min(bars, b0 + perRow); b++) {
      const row = (N, strings, cls) => `<tr class="${cls}">` + Array.from({ length: cols }, (_, c) => { const slot = b * bar * 4 + c * step, here = N.filter(n => slotOf(n) === slot).sort((x, y) => (order[level(x)] - order[level(y)]) || strings[y.s] - strings[x.s]); return `<td${c * step % 4 === 0 ? ' class="beat"' : ''}>${here.map(n => cell(n, strings, S)).join('')}</td>`; }).join('') + '</tr>';
      html += `<table style="--cols:${cols}"><caption>${b + 1}${S.lead ? ` · tune: ${{ 1: 'koto 1', 2: 'koto 2', 12: 'both', '1/2': 'koto 1, then 2', '2/1': 'koto 2, then 1', '-': 'the others' }[S.lead.trim().split(/\s+/)[b]]}` : ''}</caption>${row(mine, p.tuning.strings, 'one')}${row(theirs, p.second.tuning.strings, 'two')}${band.map(q => `<tr class="${q.kind}">` + Array.from({ length: cols }, (_, c) => `<td${c * step % 4 === 0 ? ' class="beat"' : ''}>${q.now.filter(n => bandSlot(n) === b * bar * 4 + c * step).sort((x, y) => y.s - x.s).map(n => bandCell(q.kind, n, q.tuning)).join('')}</td>`).join('') + '</tr>').join('')}</table>`;
    }
    html += '</div>';
  }
}
const tuning = (strings, cls) => `<table class="tuning ${cls}"><tr>${strings.map((m, s) => `<td><b>${KANJI[s]}<small>${name(m)}</small></b></td>`).join('')}</tr></table>`, count = (l, N = p.notes) => N.filter(n => !n.koto?.includes(l)).length, two = l => p.both ? ` and ${count(l, p.second.notes)}` : '';
const page = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(A.title)}: score</title>
<style>
body { font: 15px/1.45 system-ui, sans-serif; margin: 1.5rem auto; max-width: 1100px; padding: 0 1rem; color: #1d1b19; background: #fbf8f2; }
h1 { font-size: 1.6rem; margin: 0 0 .2rem; } h2 { font-size: 1.1rem; margin: 2rem 0 .4rem; border-bottom: 1px solid #cdbfa8; padding-bottom: .2rem; } h2 span { font-weight: 400; font-size: .85rem; color: #6b6156; margin-left: .6rem; }
p { margin: .3rem 0 .6rem; max-width: 70ch; } .system { display: flex; gap: 0; margin: .5rem 0 1rem; }
table { border-collapse: collapse; table-layout: fixed; flex: 1 1 0; min-width: 0; } caption { text-align: left; font-size: .7rem; color: #8a7f72; padding-left: .2rem; }
td { border-left: 1px dotted #e3d9c8; vertical-align: top; padding: .15rem 0; height: 2.3rem; text-align: center; width: calc(100% / var(--cols)); overflow: visible; white-space: nowrap; } td.beat { border-left: 1px solid #cdbfa8; } td:first-child { border-left: 2px solid #5b5148; }
tr.one td { border-bottom: 1px solid #cdbfa8; background: #fff; } tr.two td { background: #f1ebe0; }
tr.shakuhachi td { background: #e6efe4; } tr.shamisen td { background: #f3e4dc; } tr.bass td { background: #e4dfd6; } tr.shakuhachi td, tr.shamisen td, tr.bass td { border-top: 1px solid #fff; } tr.shakuhachi b, tr.shamisen b, tr.bass b { font-weight: 500; font-size: .85rem; }
b { display: block; font-weight: 600; font-size: 1.05rem; line-height: 1.05; } b small { display: block; font-weight: 400; font-size: .58rem; color: #7a7065; letter-spacing: -.02em; }
b.e { color: #1d1b19; } b.n { color: #1c62b0; } b.f { color: #c2570c; } b.k { color: #8a7f72; font-weight: 400; font-size: .85rem; } b.low { font-weight: 400; } ${p.both ? '' : 'tr.two b { color: #4d463e; font-weight: 500; }'}
.key b { display: inline; } .tuning { margin: .2rem 0 .8rem; max-width: 640px; } .tuning td { height: auto; border: 1px solid #cdbfa8; background: #fff; } .tuning.two td { background: #f1ebe0; }
@media print { body { background: #fff; } .system { break-inside: avoid; } }
</style></head><body>
<h1>${esc(A.title)}</h1>
<p>${esc(A.by)}</p>
<p>${esc(A.about)}</p>
<p class="key">Each bar has ${['two', 'three', 'four', 'five'][p.band?.length ?? 0]} rows: <b class="e">koto 1</b> on white (the player), koto 2 on grey (${p.both ? 'the second player' : p.band ? 'a second player, or the accompaniment' : 'the accompaniment'})${(p.band ?? []).map((b, i, all) => (i && i === all.length - 1 ? ' and ' : ', ') + { shakuhachi: 'the shakuhachi on green (tones; ‿ the breath goes on, 〜 the head sways)', shamisen: 'the shamisen on red (its string and the pitch; ス up-stroke, 消 stopped at once)', bass: 'the bass koto on brown (its string, 指 with the bare finger, 消 stopped at once)' }[b.kind]).join('')}. Numbers are strings, 一 farthest from the player and 巾 nearest; the small letters give the pitch. Time runs left to right, a solid line starts each beat.<br>
${p.both ? 'Both kotos' : 'Koto 1'} in three colours: <b class="e">black</b> is played on every level (Easy: ${count('easy')}${two('easy')} notes), <b class="n">blue</b> is added on Normal (${count('normal')}${two('normal')} together), <b class="f">orange</b> on Every note (${count('full')}${two('full')}). What a level leaves out, the koto plays by itself, so the piece always sounds whole. Thin numbers are accompaniment inside a koto.${p.both ? ' The bar number says which koto has the tune.' : ''}<br>
○ harmonic (sounds an octave higher) · 押 push after the pluck · 押放 push, then let go · ヒ pull · ツ a quick touch of the left hand after the pluck · ユ the left hand sways the note · 〜 tremolo · → slide across the strings · 散 scrape along two strings.<br>Small grey numbers run up to a rolled chord just before its beat; the koto always plays them.</p>
<p>Koto 1 is tuned</p>${tuning(p.tuning.strings, 'one')}<p>Koto 2 is tuned</p>${tuning(p.second.tuning.strings, 'two')}${p.band ? `<p>${p.band.map(b => b.kind !== 'shakuhachi' ? `${{ shamisen: 'Shamisen', bass: 'Bass koto' }[b.kind]}: ${b.tuning.map(name).join(' ')}` : `Shakuhachi: the flute in ${b.lowest === 64 ? 'E (1.6 shaku)' : 'D (1.8 shaku)'}`).join('. ')}.</p>` : ''}
${html}
</body></html>
`;
const to = `${p.show ? 'show/' : ''}${id}.html`; writeFileSync(new URL(`./${to}`, import.meta.url), page); console.log(`scores/${to}: ${p.starts.length} parts, ${Math.round(page.length / 1000)} kB`);
