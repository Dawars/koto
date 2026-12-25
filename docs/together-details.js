// The big screen's own "graphics and sound details": what is in use, how fast it is, and why anything is not at its best. With ?debug=1 in the address, or when the details are switched on in
// the settings of the game (quality.js, whose words it uses). Loaded only then.
import { t as tr, num } from './texts.js'; import { describe, changes } from './quality.js'; import { readCommit } from './settings.js';
// s(): what together.js knows: way, sound, two: the second koto (second-koto.js), soft: it plays stored notes, lates: player -> [when, how late in ms] for every message about their strings, S, world, sharp (share of the full sharpness), glow: why it is the stored one ('' when live), took: ms for one live picture, hands: '' or why there are none, lag: seconds, playing: is the stage on now.
// How late a player's taps get here over the network in the last SPAN ms: { ms: usually, most: in bad moments, one of twenty }, or null when they played nothing. A crowded Wi-Fi shows in `most` first.
export const SPAN = 30000, lateOf = (list, now) => { const q = (list ?? []).filter(([t]) => now - t < SPAN).map(([, ms]) => Math.max(0, ms)).sort((a, b) => a - b); return q.length ? { ms: Math.round(q[q.length >> 1]), most: Math.round(q[Math.floor(.95 * (q.length - 1))]) } : null; };
export function detailsView({ s: now, root }) {
  const box = Object.assign(document.createElement('div'), { className: 'details' }), list = document.createElement('dl'); box.append(list); root.append(box); let seen = 0, from = performance.now(), version = '';
  fetch(`version.json${globalThis.VERSION ?? ''}`).then(r => r.ok ? r.text() : '').then(readCommit).then(c => { version = c?.short ?? ''; }).catch(() => {});
  const rows = () => {
    const t = performance.now(), rate = Math.round(1000 * seen / (t - from)), q = now(), { sound, way, S } = q; seen = 0; from = t; box.classList.toggle('low', !q.playing);
    const about = (k, soft) => describe({ ready: true, still: true, whySound: way.sound, few: null, count: k.count, simple: sound.simple, lack: sound.levels?.at(-1)?.why === 'no body', soft, silent: sound.silent, secure: isSecureContext, gpu: true, why: way.graphics }), d = about(sound, sound.light), say = ([a, b]) => a ? `${a}: ${b}` : b, D = Math.min(2, devicePixelRatio || 1), pct = Math.round(100 * q.sharp);
    const out = [[tr('set.graphics'), tr(q.world ? 'together.d.stage' : 'together.d.flat')], [tr('details.picture'), tr('details.size', { w: Math.round(innerWidth * D), h: Math.round(innerHeight * D), sharp: pct < 99 ? tr('together.d.sharp', { pct }) : tr('details.sharp'), rate })],
      [tr('together.d.glow'), q.glow ? `${tr('together.d.stored')}. ${tr(`together.d.why.${q.glow}`)}` : tr('together.d.live', { ms: num(+q.took.toFixed(1)) })], [tr('together.d.hands'), tr(q.hands ? `together.d.no.${q.hands}` : 'together.d.shown')],
      [tr('set.sound'), say(d.sound) + (sound.ctx || sound.silent ? '' : tr('details.firstTap'))]], K2 = q.two; if (K2 || q.soft) out.push([`${tr('set.sound')}, ${tr('together.koto', { n: 2 })}`, say(about(K2 ?? {}, q.soft).sound) + (K2?.own ? `, ${tr('together.d.core')}${K2.work === undefined ? '' : ` (${tr('details.workText', { pct: Math.round(100 * K2.work) })})`}` : '')]);
    if (sound.work !== undefined && !sound.light) out.push([tr('details.work'), tr('details.workText', { pct: Math.round(100 * sound.work) })]); if (d.off !== null) out.push([tr('details.near'), d.off ? tr(d.off < 1 ? 'details.nearText' : 'details.farText', { db: num(+d.off.toFixed(1)) }) : tr('details.nearFull')]); if (sound.levels?.length > 1) out.push([tr('details.changes'), changes(sound.levels).join(' · ')]);
    const ears = S?.players.filter(p => p.dB !== null && p.dB !== undefined) ?? []; if (ears.length) out.push(['dB', ears.map(p => `${p.name} ${p.dB}`).join(', ')]); /* how loud the phones have heard themselves, to set the limits in together-mic.js by */
    // Before anybody plays: half the way there and back, as each phone measures it.
    const net = (S?.players ?? []).filter(p => p.on).flatMap(p => { const l = lateOf(q.lates?.get(p.id), t); return l ? [tr('together.d.late', { name: p.name, ...l })] : p.trip === undefined ? [] : [tr('together.d.trip', { name: p.name, ms: Math.round(p.trip / 2) })]; }); if (net.length) out.push([tr('together.d.net'), net.join(' · ')]);
    if (S) out.push([tr('together.lag'), `${Math.round(1000 * q.lag)} ms`]); if (version) out.push([tr('set.version'), version]); return out;
  };
  const show = () => list.replaceChildren(...rows().flatMap(([a, b]) => [Object.assign(document.createElement('dt'), { textContent: a }), Object.assign(document.createElement('dd'), { textContent: b })])); show(); setInterval(show, 1000); now().sound.report?.(true);
  return { seen() { seen++; } };
}
