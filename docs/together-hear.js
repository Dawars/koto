// "Together", when the sound comes from the phones: can they be heard, and how loud? A page cannot read how loud the keys of a phone have set it. So whenever a player presses "I'm ready", the phone plays a short tune and listens to itself (together-mic.js).
// What it has heard is shown beside the name in the open room, and only there: level 'mute', 'quiet', 'normal', 'loud', or '' while nothing is known. It says what the phone can do, not what it plays just now.
// Not heard: 'mute', and the phone says how to turn it up; one tap says that the player does hear it, as a phone may filter its own sound out. No microphone, or no permission: the phone only asks, and 'heard' says that it can be heard, but not how loud.
// check(): plays and listens; resolves to { self, dB }, self as in listen(). play(): only plays. changed(): the page draws itself anew. store: { get(), set(text) }, kept until the tab is closed.
export const LEVELS = ['mute', 'quiet', 'normal', 'loud', 'heard'], AUDIBLE = LEVELS.slice(1);
export function createHearing({ check, play, changed, store }) {
  let level = AUDIBLE.includes(store.get()) ? store.get() : '', state = level ? 'yes' : '', turn = 0, listens = true, said = level === 'heard', dB = null;      // state: '' nothing known, 'listen', 'ask', 'no': not heard, 'yes'. listens: whether the microphone may be used. said: the player has said so, not the microphone
  const to = (s, l = level) => { state = s; level = l; if (s === 'yes') store.set(l); changed(); };
  async function go() {
    const mine = ++turn, was = state === 'yes'; to('listen'); const r = await check(() => mine === turn); if (mine !== turn) return; if (r.self === 'denied') listens = false; dB = r.dB ?? null;
    if (AUDIBLE.includes(r.self)) { said = false; to('yes', r.self); } else if (r.self === 'silent') { said = false; to('no', 'mute'); } else if (was) to('yes'); else { to('ask', ''); play(); }
  }
  return {
    get state() { return state; }, get level() { return level; }, get dB() { return dB; }, get said() { return said; }, get shows() { return ['listen', 'ask', 'no'].includes(state); },
    // The player has pressed "I'm ready". needed: this phone has to sound. Whoever has answered by hand is not asked again.
    ready(needed) { if (needed && !(state === 'yes' && (said || !listens))) return go(); },
    // The sound is back on the big screen, or a song begins: nobody listens or asks any more.
    off() { if (state === 'listen' || state === 'ask') { turn++; state = AUDIBLE.includes(level) ? 'yes' : level === 'mute' ? 'no' : ''; } },
    more() { if (listens) return go(); play(); }, answer(yes) { turn++; said = true; dB = null; to(yes ? 'yes' : 'no', yes ? 'heard' : 'mute'); },
  };
}
