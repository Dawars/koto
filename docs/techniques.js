// The ways of playing a player collects, like scales: each has a round blue seal, a card with one sentence, and an exercise of about ten seconds (warm-up.js) before the first song that asks for it.
// In the order in which the songs bring them. The words are in texts.js (tech.push.name, tech.push.about). kanji: the Japanese name where the plan has a source for it.
// Planned and not built yet: 流 slide, 合 two together, 先 push before the pluck, 低 low notes against the tune, 揺 vibrato.
export const TECHS = {
  long: { seal: '長', kanji: '' },
  push: { seal: '押', kanji: '後押し' },
  pull: { seal: '引', kanji: '引き色' },
  bell: { seal: '鈴', kanji: '' },
  rub: { seal: '擦', kanji: '散らし爪' },
  roll: { seal: '震', kanji: 'トレモロ' },
};
// The technique a song brings that the player has not tried yet, in the order above, or null. have: a Set of the tried ones. A push counts only where the left hand is the player's (c.left).
// again: "Play again" and "Start over" repeat the try before as it was, so they never bring one. A technique comes with a song started from the menu or with "Next".
export const newTech = (c, have, again = false) => again ? null : Object.keys(TECHS).find(k => c.blossoms.some(b => b[k]) && !have.has(k) && (c.left || k !== 'push')) ?? null;
