// The band: instruments that accompany the kotos in the background, heard through the same microphone, room and clock (sound.js). They are not seen. In "Play together" the big screen plays them (together.js), and the phone of somebody who is elsewhere.
// A song names them in `band`: [{ kind: 'shakuhachi' | 'shamisen' | 'bass' | 'koto', notes, tuning, pan, gain, lowest }], notes as band-score.js reads them. Made only when such a song is first played.
import { events } from './band-score.js'; import { binary } from './binary.js'; import * as S from './sound.js';
export const SEATS = { shakuhachi: { pan: .15, gain: .62 }, shamisen: { pan: -.2, gain: 1.35 }, bass: { pan: .3, gain: .16 }, koto: { pan: .4, gain: 1 } };      // where each sits (-1 left, 1 right) and how loud, so that all are about as loud as koto 2 while they play (scores/band.mjs says so). The calculated bass koto is far louder than a real one beside a koto: its strings are plucked ten times as far in
export const seated = p => ({ ...SEATS[p.kind], ...p });
// Everything the players do in a song, with its time in seconds from the start of the song at this speed: for "Play together", which hands it over bit by bit (add). keep(note): which notes; all if left out.
export const moves = (parts, speed = 1, keep = () => true) => parts.flatMap((p, i) => events(p.kind, p.notes.filter(keep), t => t / speed, i, -9)).sort((a, b) => a.t - b.t);
// few: how many resonances of the bass koto a phone calculates (all 240 elsewhere).
export function createBand(sound, { volume = () => 1, few } = {}) {
  let node = null, ready = null, who = ''; const has = new Set(), post = m => node?.port.postMessage(m), b = { get on() { return !!node; }, get node() { return node; }, post };
  // the bodies these players need and the audio thread does not have yet
  const files = async list => {
    const f = {}, want = k => list.some(p => p.kind === k) && !has.has(k); if (want('bass')) f.bass = await binary('body-bass');
    if (want('koto')) { f.mesh = S.meshFile ?? await S.loadMesh(); f.order = await fetch(`order.json${globalThis.VERSION ?? ''}`).then(r => r.json()).catch(() => null); }
    for (const p of list) has.add(p.kind); return { files: f };
  };
  b.begin = async parts => {      // the players take their seats: a new song may need others
    const list = parts.map(seated).map(({ kind, pan, gain, tuning, lowest }) => ({ kind, pan, gain, tuning, lowest })), key = JSON.stringify(list); if (!sound.ctx?.audioWorklet || !sound.bus) return false;
    ready = (ready ?? Promise.resolve()).catch(() => {}).then(async () => {
      if (!node) {
        await sound.ctx.audioWorklet.addModule('band-processor.js'); const made = new AudioWorkletNode(sound.ctx, 'band', { numberOfInputs: 0, outputChannelCount: [2], processorOptions: { players: list, few, ...await files(list) } });
        await new Promise((ok, no) => { made.port.onmessage = () => { made.port.onmessage = null; ok(); }; made.onprocessorerror = () => no(new Error('the band could not start')); }); made.connect(sound.bus); node = made; post({ type: 'volume', value: volume() });
      } else if (key !== who) post({ type: 'players', players: list, ...await files(list) });
      who = key;
    }); await ready; return true;
  };
  b.play = (parts, at, at0, skip = () => false) => post({ type: 'song', at0, notes: parts.flatMap((p, i) => events(p.kind, p.notes.filter(n => !skip(n)), at, i)) });
  b.add = (notes, at0) => { if (notes.length) post({ type: 'add', at0, notes }); };
  b.quit = () => { post({ type: 'quit' }); node?.disconnect(); node = ready = null; who = ''; has.clear(); };
  return b;
}
