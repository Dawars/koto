// The last performance of a room, kept so that the players can watch it again on the big screen. No sound and no picture is kept, only what happened and when: who was there, every string, every blossom. together.js plays that on the same stage once more.
// It stays in the memory of the page on the big screen, is never sent anywhere, and the next performance takes its place.
export const MOST = 120000, LATE = 2000, RUNUP = 2500, AFTER = 3000;      // MOST: messages kept, about an hour and a half for two players. LATE: ms by which a message may say it is older than its arrival. RUNUP: ms before the first note. AFTER: ms from the last note of free style to the end
// sheet: the blossoms of somebody who plays alone, as their phone has sent them; their own game may give them others than the room would.
export function createTape(start, sheet = null) {      // copies, as the page goes on counting points in what it was given
  const first = structuredClone(start), all = [], run = first.run; let t0 = first.t0, last = structuredClone(first), end = null, notes = 0;
  return {
    run, get good() { return end !== null && notes > 0; }, get size() { return all.length; },
    // m: what the room told the screen. A phone writes down when something happened (a, on the room's clock), so the Wi-Fi leaves no trace in the recording.
    add(m, now) {
      if (end !== null || all.length >= MOST) return; if (m.k === 'room') { last = structuredClone(m); all.push({ at: now - t0, m: last }); return; } if (m.k !== 'str' && m.k !== 'hits' && m.k !== 'same') return; notes++; all.push({ at: (m.a > 0 ? Math.max(now - LATE, Math.min(now, m.a)) : now) - t0, m });
    },
    // Somebody who plays alone may pause. The pause is left out: the song has begun that much later.
    shift(at) { if (end === null) t0 = at; },
    close(m, now) { if (end !== null) return; end = now - t0; const gone = new Map(m.players.map(p => [p.id, p.gone])); for (const p of last.players) if (gone.get(p.id)?.length) p.gone = gone.get(p.id); },
    // The film: the room at the start, what happened in order (at: ms from its beginning), and how long it is. The silence before the first note of free style is left out.
    // away: when each player was gone, known in full now, so the koto takes over at once.
    film() {
      const free = first.mode === 'free', items = all.map((e, i) => ({ ...e, i })).sort((a, b) => a.at - b.at || a.i - b.i), sounds = items.filter(e => e.m.k === 'str'), from = free ? Math.max(0, sounds[0]?.at ?? 0) : 0, away = new Map(last.players.map(p => [p.id, p.gone]));
      const room = m => { const S = structuredClone(m); if (!free) for (const p of S.players) p.gone = away.get(p.id) ?? p.gone; return { ...S, phase: 'play', voice: 'screen' }; };
      return { free, sheet, first: room(first), room, items: items.map(({ at, m }) => ({ at: at - from, m })), length: free ? (sounds.at(-1)?.at ?? 0) - from + AFTER : end };
    },
  };
}
