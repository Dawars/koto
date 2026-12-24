// The ways of playing a player collects, like scales: each has a round blue seal, a card with one sentence, and an exercise of about ten seconds (warm-up.js) before the first song that asks for it.
// In the order in which the songs bring them. The words are in texts.js (tech.push.name, tech.push.about). kanji: the Japanese name where the plan has a source for it.
// Planned and not built yet: 低 low notes against the tune, 揺 vibrato.
export const TECHS = {
  long: { seal: '長', kanji: '' },
  slide: { seal: '流', kanji: '流し爪' },
  two: { seal: '合', kanji: '合せ爪' },
  push: { seal: '押', kanji: '後押し' },
  early: { seal: '先', kanji: '押し手', trial: true },      // press first, then pluck. trial: so far only the koto school has it (school.js), so its seal shows only to those who have it
  pull: { seal: '引', kanji: '引き色' },
  bell: { seal: '鈴', kanji: '' },
  rub: { seal: '擦', kanji: '散らし爪' },
  roll: { seal: '震', kanji: 'トレモロ' },
  twin: { seal: '双', kanji: '' },      // a tremolo on two strings, one finger on each
};
// The technique a song brings that the player has not tried yet, in the order above, or null. have: a Set of the tried ones. A push counts only where the left hand is the player's (c.left).
// again: "Play again" and "Start over" repeat the try before as it was, so they never bring one. A technique comes with a song started from the menu or with "Next".
export const asks = (c, k) => k === 'two' ? c.blossoms.some((b, i) => i && b.t === c.blossoms[i - 1].t) : k === 'twin' ? c.blossoms.some(b => b.roll?.strings.length > 1) : k === 'push' ? c.blossoms.some(b => b.push && !b.early) : c.blossoms.some(b => b[k]);      // does this song ask for it? two: two blossoms at the same moment, on every song from Normal on. twin: a tremolo on two strings at once
export const newTech = (c, have, again = false) => again ? null : Object.keys(TECHS).find(k => asks(c, k) && !have.has(k) && (c.left || k !== 'push' && k !== 'early')) ?? null;
