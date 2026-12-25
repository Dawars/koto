// "Together", when the sound comes from the phones: can their players be heard? A page cannot read how loud the keys of a phone have set it. So when a player presses "I'm ready", the phone plays a short tune and listens to itself (together-mic.js).
// Heard: that is proof, and nobody is bothered. Not heard: the player is crossed out on the big screen (speaker 0) and told to turn the phone up; one tap says that they do hear it, as a phone may filter its own sound out. No microphone, or no permission: the phone only asks.
// Once it is settled, it stays so until the tab is closed.
// check(): plays and listens; resolves to 'heard', 'silent', 'denied' or 'no'. play(): only plays. changed(): the page draws itself anew. store: { get(), set(text) }.
export function createHearing({ check, play, changed, store }) {
  let state = store.get() === 'yes' ? 'yes' : '', turn = 0, listens = true, said = false;      // '': nothing known, 'listen', 'ask', 'no': not heard, 'yes'. listens: whether the microphone may be used. said: the player has said so, not the microphone
  const to = s => { state = s; if (s === 'yes') store.set('yes'); changed(); };
  async function go() { const mine = ++turn; said = false; to('listen'); const r = await check(() => mine === turn); if (mine !== turn) return; if (r === 'denied') listens = false; to(r === 'heard' ? 'yes' : r === 'silent' ? 'no' : 'ask'); if (r === 'denied' || r === 'no') play(); }
  return {
    get state() { return state; }, get deaf() { return state === 'no'; }, get shows() { return ['listen', 'ask', 'no'].includes(state); },
    // The player has pressed "I'm ready". needed: this phone has to sound.
    ready(needed) { if (needed && !state) return go(); },
    // The sound is back on the big screen, or a song begins: nobody listens or asks any more.
    off() { if (state === 'listen' || state === 'ask') { turn++; state = ''; } },
    more() { if (listens) return go(); play(); }, get said() { return said; }, answer(yes) { turn++; said = true; to(yes ? 'yes' : 'no'); },
  };
}
