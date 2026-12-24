// Hitori buranko, alone on the swing. Task: two swings that never quite keep together, until the end, when they do.
// Koto 1 is her swing: six eighths to, six eighths fro. Koto 2 is the empty one beside it: its creak (short, long) comes every seven eighths.
// Her call goes out and comes back by the same two steps, and leaves a hole where somebody should answer. She has five notes; A and E are missing. Whoever answers at last has just these two.
export const hook = ['call', 0, 6];
export default function ({ piece, bend, strings }) {
  // Six words to a bar, one for each eighth: a note lasts until the next word that is not "."; "-" is a rest. "|" and ":" are only for the eye, ":" after each turn of the empty swing.
  const six = text => { const w = text.split(/\s+/).filter(x => x && x !== '|' && x !== ':'); if (w.length % 6) throw new Error(`${w.length} eighths do not fill bars of six: ${text.trim().slice(0, 50)}`);
    return Array.from({ length: w.length / 6 }, (_, b) => { const out = []; for (const x of w.slice(6 * b, 6 * b + 6)) if (x === '.' && out.length) out.at(-1)[1] += .5; else out.push([x === '.' || x === '-' ? 'r' : x, .5]); return out.map(([x, d]) => `${x} ${d}`).join(','); }).join('|'); };
  const HER = strings('F#3 G3 B3 C#4 D4 F#4 G4 B4 C#5 D5 F#5 G5 B5'), OTHER = strings('D3 E3 F#3 G3 A3 B3 C#4 D4 F#4 E5 F#5 A5 B5');
  // ---- her tune. It never rests on B: that is home, and she does not go there until the last line ----
  const CALL = 'F#4 . n:G4 D5 . . | - . n:C#5 F#4 . .', OPEN = 'F#4 . n:G4 D5 . . | - . n:B4 C#5 . .', HIGHER = 'D5 . n:F#5 G5 . . | - . n:F#5 D5 . .', CLIMB = 'G4 . B4 . D5 .';
  // ---- the empty swing: every seven eighths, from the push until the train. Once, in the sixth bar of the second verse, it falls into the hole, by accident ----
  const creak = six(`- . . . B5 F#5 . : - . . . B5 F#5 . : - . . . B5_ F#5_ . : - . . . B5_ F#5_ . : - . . . B5_ F#5_ . : - . . . F#5_ B5_ . : - . . . B5_ F#5_ .
    : - . . . F#5_ B5_ . : - . . . F#5_ B5_ . : - . . . F#5_ B5_ . : - . . . F#5_ B5_ . : - . . . B5_ F#5_ . : - . . . B5_ F#5_ . : - . . . B5 F#5 . : - . . . B5_ F#5_ . : - . . . B5_ F#5_ . : - .`).split('|'), turns = (a, z) => creak.slice(a, z).join('|');
  return bend(piece({
    id: 'buranko', title: 'Hitori buranko', scene: 'playground', even: true, expressed: true, bar: 3, strings: HER, second: OTHER,
    taste: [1, 0, 11.9],
    sections: [
      // she pushes the empty swing, then sits down on her own
      { name: 'push', bpm: 99, mark: 'mp', one: six('- . . . . . | - . . . . . | F#3 . . C#4 . .'), two: [turns(0, 3), six('F#3 . . . . . | - G3 . . . . | - . F#3_ . . .')] },
      { name: 'call', bpm: 99, one: [six(`${CALL} | ${OPEN} | ${HIGHER} | ${CLIMB} | C#5 . . F#4 . .`), six('n:F#3_ . . f:G3_ . . | n:F#3_ . . f:C#4_ . . | n:F#3_ . . f:D4_ . . | n:F#3_ . . f:C#4_ . . | n:G3_ . . f:D4_ . . | n:F#3_ . . f:D4_ . . | n:G3_ . f:D4_ . f:G3_ . | n:F#3_ . . f:C#4_ . .')], two: turns(3, 11) },
      { name: 'again', bpm: 99, one: [six(`${CALL} | B4 . n:C#5 F#5 . . | - . n:D5 G4 . . | ${HIGHER} | ${CLIMB} | F#5 . . . . .`), six('n:D4_ . . f:G3_ . . | - . . f:F#3_ . . | n:D4_ . . f:F#4_ . . | - . . f:B3_ . . | n:G3_ . . f:D4_ . . | - . . f:B3_ . . | n:D4_ . f:G4_ . f:G3_ . | - . . n:D4_ . f:F#4_')],
        two: [turns(11, 19), six('D3 . . . . . | F#3 . . . . . | G3 . . . . . | G3 . . D3 . . | D3 . . G3 . . | F#3 . . . . . | G3 . . . . . | D3 . . . . .')] },
      // the loudspeakers play her call, slowly; it comes back from the houses, late, like everything around her: after seven. Then she plays with the echo
      { name: 'five', bpm: 99,
        one: [six('B3 . . F#3 . . | G3 . . D4 . . | F#3 . . C#4 . . | B3 . . F#3 . . | F#4 . n:G4 D5 . . | - . . . . . | B4 . n:C#5 F#5 . . | - . . . . .'), six('n:F#4° . . . n:G4° . | n:D5° . . . . . | - . . . n:C#5° . | n:F#4° . . . . . | n:F#3_ . . f:G3_ . . | n:F#3_ . . f:D4_ . . | n:G3_ . . f:D4_ . . | n:F#3_ . . f:C#4_ . .')],
        two: [six('- . . . . . | - F#3° . . . G3° | - D4° . . . . | - . . . . C#4° | - F#3° . . . . | - F#3° . G3° D4° . | - . . . . . | - B3° . C#4° F#4° .'), six('- . B5_ F#5_ . . | - . . B5_ F#5_ . | - . . . F#5_ B5_ | - . . . . F#5_ | B5_ . . . . . | - . . . . . | - B5_ F#5_ . . . | - . . . . .')] },
      // somebody is called from a window and runs home, to B; then the next one, then the third. Nobody calls her. Far away a train
      { name: 'windows', bpm: 99,
        one: [six('F#5 . . D5 . . | D5 f:D5- n:C#5 B4 . . | G5 . n:G5 D5 . . | D5 f:D5- n:C#5 B4 . . | B5 . . . . n:G5 | D5 f:D5- n:C#5 B4 . . | - . . . . . | - . n:C#5 F#4 . .'), six('- . f:D4_ . f:F#4_ . | n:F#3_ . . n:B3_ . . | - . . f:B3_ . f:D4_ | n:F#3_ . . n:B3_ . . | - . f:D4_ f:G4_ . . | n:F#3_ . . n:B3_ . . | n:F#3_ . . f:C#4_ . . | n:F#3_ . . f:C#4_ . .')],
        two: [six('- . . B5_ F#5_ . | - . . . B5_ F#5_ | - . . . . B5_ | F#5_ . . . . . | F#5_ B5_ . . . . | - B5_ F#5_ . . . | - . B5 F#5 . . | - . . F#5_ B5_ .'), six('D3 . . . . . | F#3 . . B3 . . | G3 . . . . . | F#3 . . B3 . . | G3 . . D3 . . | F#3 . . B3 . . | - . . . . . | F#3_ . . F#3_ F#3_ .')] },
      // the two fifths of her call, as a machine. When it has passed, the empty swing creaks once more and stands still
      { name: 'train', bpm: 99, mark: 'p',
        one: six('D5 n:G4 D5 n:G4 D5 n:G4 | C#5 n:F#4 C#5 n:F#4 C#5 n:F#4 | D5 n:G4 D5 n:G4 F#5 n:B4 | G5 n:B4 G5 n:B4 F#5 n:B4 | >13-1 . . D5 . . | C#5 . . . . .'),
        two: six('G3 G3_ . D3 D3_ . | F#3 F#3_ . C#4 C#4_ . | G3 G3 . D4 D4 . | G3 G3 . D4 D4 . | F#3 F#3_ . D3 D3_ . | F#3_ . . B5_ F#5_ .') },
      { name: 'dark', bpm: 99, mark: 'p',
        one: six('F#3 . n:G3 D4 . . | - . n:C#4 F#3 . . | F#4 . n:G4 D5 . . | - . . . . .'),
        two: six('- . . . . . | - . . . . . | - . . . . A5 | E5 . . A3_ . E5') },
      // both swings have six now, and what was the creak falls into every hole
      { name: 'in step', bpm: 99, mark: 'p',
        one: [six(`${CALL} | ${OPEN} | ${HIGHER} | ${CLIMB} | C#5 . . . . .`), six('n:D4_ . . f:B3_ . . | - . . f:D4_ . . | n:D4_ . . f:B3_ . . | - . . f:C#4_ . . | n:D4_ . . f:B3_ . . | - . . f:F#3_ . . | - . f:D4_ . f:F#4_ . | - . . f:C#4_ . .')],
        two: [six('A5 . . - . A5 | E5 . . - . E5 | A5 . . - . A5 | E5 . . - . A5 | F#5 . . - . B5 | A5 . . - . F#5 | B5 . . - . A5 | E5 . . - . E5'), six('D3 . . G3 . . | A3 . . F#3 . . | B3 . . G3 . . | A3 . . F#3 . . | B3 . . E3 . . | A3 . . D3 . . | E3 . G3 . B3 . | A3 . . A3_ . .')] },
      // the call once more. Then she presses her G up to A, the note that the other one brought, and by it she comes home. The last push turns D into D sharp: a window goes on
      { name: 'home', bpm: 99, mark: 'mf',
        one: [six(`F#4+n:F#3 . n:G4 D5 . . | - . n:C#5 F#4 . . | G4^2 . . B4 . n:D5 | C#5 . . . . . | B3/F#4/B4 . . . . . | D5^1@.5 . . . . .`), six('- . . f:B3_ . . | - . . f:D4_ . . | - . . f:D4_ . . | - . . . . . | - . . . . . | - . . . . .')],
        two: [six('A5 . . - . A5 | E5 . . - . . | - . . . . . | - . . E5 . A5 | F#4 . F#5 . B5 . | - . . . . .'), six('D3 . . G3 . . | A3 . . F#3 . . | E3 . . F#3 . G3 | A3 . . . . . | B3 . . . . . | - . . . . .')] },
    ],
  }), { push: [[0, 88], [9, 92]], call: [[0, 92], [24, 94]], again: [[0, 94], [24, 94]], five: [[0, 93], [12, 91], [24, 93]], windows: [[0, 93], [12, 95], [24, 94]], train: [[0, 95], [6, 98], [12, 97], [18, 86]], dark: [[0, 84], [6, 80], [12, 82]], 'in step': [[0, 86], [12, 94], [24, 96]], home: [[0, 95], [3, 92], [6, 87], [9, 80], [12, 73], [15, 67], [18, 62]] },
    [['train', 0], ['train', 10, 'f'], ['train', 17, 'p'], ['in step', 0]]);
}
