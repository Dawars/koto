// "Together", when the sound comes from the phones: can their players hear them? A page cannot read how loud the keys of a phone have set it, and the game does not ask for the microphone (the user had that check taken out), so each phone plays three notes and asks.
// The phones take turns, GAP ms apart in the order of joining, or nobody could tell which one it was. "No" crosses the player out on the big screen (speaker 0) until they hear it. "Yes" is kept until the tab is closed.
export const GAP = 1500, NOTES = [[4, 0], [7, .28], [9, .56]];      // NOTES: string, seconds
// play(): sounds the notes. changed(): the page draws itself anew. store: { get(), set(text) }.
export function createHearing({ play, changed, store, wait = setTimeout, drop = clearTimeout }) {
  let state = store.get() === 'yes' ? 'yes' : '', timer = 0;      // '': nothing asked yet, 'soon': its turn comes, 'ask', 'no', 'yes'
  return {
    get state() { return state; }, get asks() { return state === 'ask' || state === 'no'; }, get deaf() { return state === 'no'; },
    // needed: this phone has to sound, and its player looks at the open room. turn: how many phones play before it.
    news(needed, turn = 0) {
      if (needed && !state) { state = 'soon'; timer = wait(() => { timer = 0; if (state !== 'soon') return; state = 'ask'; play(); changed(); }, 600 + GAP * Math.max(0, turn)); }
      else if (!needed && state === 'soon') { drop(timer); timer = 0; state = ''; } else if (!needed && state === 'ask') state = '';
    },
    more() { play(); }, answer(yes) { state = yes ? 'yes' : 'no'; if (yes) store.set('yes'); changed(); },
  };
}
