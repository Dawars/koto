// Hitori buranko, alone on the swing. Task: two swings that never quite keep together, until the end, when they do.
// Koto 1 is her swing: six eighths to, six eighths fro. Koto 2 is the empty one beside it: its creak (short, long) comes every seven eighths.
// Her call goes out and comes back by the same two steps, and leaves a hole where somebody should answer. She has five notes; A and E are missing. Whoever answers at last has just these two.
// The cats come one after the other, at the ends of phrases, never in her hole: two or three soft bare-finger steps upwards in koto 2, or a short voice of the shakuhachi. Wherever a voice has been, she calls from its tone.
export const hook = ['call', 0, 6];
export const about = {
  title: 'Hitori buranko ひとりぶらんこ, alone on the swing', by: 'Our own piece for two kotos and shakuhachi, written on 25 December 2026',
  about: 'Five in the evening in a small park between blocks of flats. A girl has pushed the empty swing beside her own, so that there are two. They never quite keep together: hers takes six eighths, the empty one seven. She calls and leaves a place for the answer. Stray cats come, one after the other, and look.',
  parts: {
    push: ['The empty swing', 'Koto 2 is pushed once and creaks, every seven eighths. Koto 1 sits down on the other swing.'],
    call: ['She calls', 'Out and back by the same two steps, with a hole on the strongest beat. Under it her own swing, low and high. At the very end the first cat sits down.'],
    again: ['She calls again', 'Something moves on the other side, and she calls there. In the sixth bar the creak falls right into the hole. It was an accident.'],
    five: ['Five o’clock', 'The loudspeakers of the town play her call, slowly: shakuhachi and harmonics. It comes back from the houses, late. Then she plays with the echo.'],
    windows: ['Everybody has a window', 'What the houses sing, two long lines without a hole. The second goes up to the highest string and comes home. Three times the left hand lets a light flicker, D, D sharp, D: somebody’s window.'],
    train: ['A lit train', 'Koto 2 makes the wheels. She calls over them, in long notes. The only answer is the horn, far away.'],
    dark: ['Dark', 'She hums it low, under one held tone. Then only her swing, slower and slower, and soft steps, first here, then there. She calls once more, and there is an answer.'],
    'in step': ['In step', 'The other swing keeps time with hers. Its two notes, A and E, which she does not have, fall into every hole. She hardly believes it.'],
    together: ['Together', 'The same tune in octaves, with everybody. The bass goes down one step in each bar.'],
    home: ['Home', 'Now both kotos call, and the shakuhachi answers. She presses her G up to A, the other one’s note, and by it she finds the way.'],
    light: ['A window goes on', 'The last chord, on B. Then it is struck once more, softly, and over it the left hand presses D up to D sharp.'],
  },
};
export default function ({ piece, bend, strings, flute }) {
  // One word for each eighth, six to a bar (bar: 18 for the one long bar of "light"): a note lasts until the next word that is not "."; "-" is a rest; "a&b" two sixteenths. "|" and ":" are only for the eye, ":" after each turn of the empty swing.
  const six = (text, bar = 6) => { const w = text.split(/\s+/).filter(x => x && x !== '|' && x !== ':'); if (w.length % bar) throw new Error(`${w.length} eighths do not fill bars of ${bar}: ${text.trim().slice(0, 50)}`);
    return Array.from({ length: w.length / bar }, (_, b) => { const out = []; for (const x of w.slice(bar * b, bar * b + bar)) if (x === '.' && out.length) out.at(-1)[1] += .5; else if (x.includes('&')) out.push(...x.split('&').map(y => [y, .25])); else out.push([x === '.' || x === '-' ? 'r' : x, .5]); return out.map(([x, d]) => `${x} ${d}`).join(','); }).join('|'); };
  const HER = strings('F#3 G3 B3 C#4 D4 F#4 G4 B4 C#5 D5 F#5 G5 B5'), OTHER = strings('D3 E3 F#3 G3 A3 B3 C#4 D4 F#4 E5 F#5 A5 B5');
  // ---- the empty swing: every seven eighths, from the push until the train. Once, in the sixth bar of the second verse, it falls into the hole, by accident ----
  const creak = six(`- . . . B5 F#5 . : - . . . B5 F#5 . : - . . . B5 F#5 . : - . . . B5 F#5 . : - . . . B5 F#5 . : - . . . F#5 B5 . : - . . . B5 F#5 .
    : - . . . F#5 B5 . : - . . . F#5 B5 . : - . . . F#5 B5 . : - . . . F#5 B5 . : - . . . B5 F#5 . : - . . . B5 F#5 . : - . . . B5! F#5! . : - . . . B5 F#5 . : - . . . B5 F#5 . : - .`).split('|'), turns = (a, z) => creak.slice(a, z).join('|');
  return bend(piece({
    id: 'buranko', title: 'Hitori buranko', scene: 'playground', even: true, expressed: true, bar: 3, strings: HER, second: OTHER,
    taste: [1, 0, 11.9], players: [flute(.42)],
    sections: [
      // she pushes the empty swing, then sits down on her own
      { name: 'push', bpm: 99, mark: 'mp', one: six('- . . . . . | - . . . . . | F#3 . . C#4 . .'), two: [turns(0, 3), six('F#3 . . . . . | - G3 . . . . | - . . . . .')] },
      // the first line of the second voice is always her own swing: low on the first beat, higher on the second
      { name: 'call', bpm: 99,
        one: [six('F#4 . n:G4 D5w . . | - . n:C#5 F#4 . . | F#4 . n:G4 D5w . . | - . n:B4 C#5^1~ . . | D5 . n:F#5 G5 . . | - . n:F#5 D5 . . | G4t1 . B4 . D5 . | C#5 . . F#4w . .'), six('n:F#3_ . . f:D4_ . . | n:F#3_ . . f:C#4_ . . | n:F#3_ . . f:D4_ . . | n:F#3_ . . f:C#4_ . . | n:G3_ . . f:D4_ . . | n:F#3_ . . f:D4_ . . | n:G3_ . . f:D4_ . . | n:F#3_ . . f:C#4_ . .')],
        two: [turns(3, 11), six('- . . . . . | - . . . . . | - . . . . . | - . . . . . | - . . . . . | - . . . . . | - . . . . . | - . . . F#3p!&G3p! D4p!')] },
      { name: 'again', bpm: 99,
        one: [six('F#4 . n:G4 D5w . . | - . n:C#5 F#4t1 . . | B4t2 . n:C#5 F#5 . . | - . n:D5 G4w . . | D5 . n:F#5 G5 . . | - . n:F#5 D5 . . | G4 . B4t2 . D5 . | F#5 . . . . .'), six('f:F#3_ . . n:D4_ . . | f:F#3_ . . n:D4_ . . | f:G3_ . . n:D4_ . . | f:G3_ . . n:D4_ . . | f:G3_ . . n:D4_ . . | f:F#3_ . . n:D4_ . . | f:G3_ . . n:D4_ . . | f:F#3_ . . n:D4_ . .')],
        two: [turns(11, 19), six('D3 . . . . . | F#3 . . . B3p!&C#4p! F#4p! | G3 . . . . . | G3 . . D3_ . . | D3 . . G3_ . . | F#3 . . . . . | G3 . . . . . | D3 . . . D3p!&F#3p! G3p!')] },
      // the loudspeakers play her call, slowly; it comes back from the houses, late, like everything around her: after seven. Then she plays with the echo
      { name: 'five', bpm: 99,
        one: [six('F#3 . . D4 . . | G3 . . D4 . . | F#3 . . C#4 . . | F#3 . . C#4 . . | F#4 . n:G4 D5 . . | - . . . . . | B4t2 . n:C#5 F#5 . . | - . . . . .'), six('n:F#4° . . . n:G4° . | n:D5° . . . . . | - . . . n:C#5° . | n:F#4° . . . . . | n:F#3_ . . f:D4_ . . | n:F#3_ . . f:D4_ . . | n:G3_ . . f:D4_ . . | n:F#3_ . . f:C#4_ . .')],
        two: [six('- . . . . . | - F#3° . . . G3° | - D4° . . . . | - . . . . C#4° | - F#3° . . . . | - F#3° . G3° D4° . | - . . . . . | - B3° . C#4° F#4° .'), six('- . B5_ F#5_ . . | - . . B5_ F#5_ . | - . . . F#5_ B5_ | - . . . . F#5_ | B5_ . . . . . | - . . . . . | - B5_ F#5_ . . . | - . . . . .')],
        band: [six('F#4 . . . -G4 . | -D5w . . . . . | - . . . C#5 . | -F#4w . . . . . | - . . . . . | - . . . B4^ . | - . . . . . | - . . . . .')] },
      // what the houses sing: two long lines without a hole; the second one goes up to the highest string and comes home, to B
      { name: 'windows', bpm: 99,
        one: [six('D5t1 . n:F#5 D5 . n:C#5 | D5 . n:F#5 G5 . . | F#5 . n:D5 C#5 . n:B4 | C#5^1~ . . . . . | D5t1 . n:F#5 D5 . n:C#5 | D5 . n:F#5 B5 . . | G5 . n:F#5 D5 . . | D5t1 f:D5- n:C#5 B4w . .'), six('f:B3_ . . n:D4_ . . | f:G3_ . . n:D4_ . . | f:F#3_ . . n:C#4_ . . | f:F#3_ . . n:C#4_ . . | f:B3_ . . n:D4_ . . | f:G3_ . . n:D4_ . . | f:F#3_ . . n:D4_ . . | f:F#3_ . . n:B3_ . .')],
        two: [six('- . . . F#5_ . | - . . . . F#5_ | - . . . . . | F#5_ . . . . . | - F#5_ . . . . | - . F#5_ . . . | - . . F#5_ . . | - . . . F#5_ .'), six('B3+F#4 D4 . . F#4 . | G3+D4 D4 . . B3 . | D3+F#3 F#3 . . F#3 . | F#3+C#4 C#4 F#4 . C#4p!&D4p! F#4p! | B3+F#4 D4 . . F#4 . | G3+D4 D4 . . B3 D4 | D3+D4 F#3 . . B3 D4 | F#3+F#4 . . B3+F#4 . .')],
        band: [six('- . . . . . | - . . B4 . . | - . . . . . | - . F#4 . . . | - . . . . . | - . . D5 . . | -B4 . . -D5 . . | -F#5w> . . . . .')] },
      // the wheels come and go; she calls over them, and the horn falls into her hole, from G to F sharp as it passes. Then the empty swing creaks once more and stands still
      { name: 'train', bpm: 99, mark: 'p',
        one: [six('F#4 . . . n:G4 . | D5 . . . . . | - . . . n:C#5 . | F#4w . . . . . | - . . . . .'), six('n:F#3_ . . f:D4_ . . | n:*D5 . . . . - | n:G3_ . . f:C#4_ . . | n:F#3_ . . f:C#4_ . . | n:F#3_ . . f:D4_ . .')],
        two: six('D3_&D3 . . G3_&G3 . . | G3&G3! . G3_ D3&D3! . D3_ | G3&G3! . G3_ F#3&F#3 . F#3_ | F#3_&F#3 . . C#4_&C#4_ . . | F#3_ . . B5 F#5 .'),
        band: [six('- . . . . . | - . . . . . | G5_ . . /F#5_> . . | - . . . . . | - . . . . .')] },
      // her call, low, under one held tone. Her swing goes on, very soft, one low tone at each turn, slower and slower. A lower tone, soft steps, first here, then there; at its end the tone slides up: it was a cat.
      // She calls from there, and there is an answer. Only now her swing stands still
      { name: 'dark', bpm: 99, mark: 'p',
        one: [six('F#3 . n:G3 D4 . . | - . n:C#4 F#3 . . | G3_ . . F#3_ . . | G3_ . . F#3_ . . | F#4 . n:G4 D5w . . | - . . . . .'), six('- . . . . . | n:F#3_ . . . . . | - . . . . . | - . . . . . | n:F#3_ . . n:D4_ . . | - . . . . .')],
        two: six('- . . . . . | - . . . . . | - . . . D4p!&F#4p! . | - . B3p!&C#4p! D4p! . . | - . . . . A5 | E5+E3 . . A3! D4 E5!'),
        band: [six('F#4_ . . . . . | =F#4 . . . . - | D4> . . . . . | =D4 . . . /F#4_ . | - . . . . . | - . . . . .')] },
      // both swings have six now, and what was the creak falls into every hole
      { name: 'in step', bpm: 99, mark: 'p',
        one: [six('F#4 . n:G4 D5w . . | - . n:C#5 F#4 . . | F#4 . n:G4 D5 . . | - . n:B4 C#5^1~ . . | D5 . n:F#5 G5 . . | - . n:F#5 D5w . . | G4t2 . B4 . D5 . | C#5 . . >1-13 . .'), six('n:F#3_ . . f:D4_ . . | - . . f:C#4_ . . | n:F#3_ . . f:D4_ . . | - . . f:C#4_ . . | n:F#3_ . . f:B3_ . . | - . . f:D4_ . . | n:G3_ . . f:B3_ . . | n:C#4_ . . - . .')],
        two: [six('A5 . . - . A5 | E5 . . - . E5 | A5 . . - . A5 | E5 . . - . A5 | F#5 . . - . B5 | A5 . . - . F#5 | B5 . . - . A5 | E5 . . - . E5'), six('D3 . . G3 . . | A3 . . F#3 . . | B3 . . G3 . . | A3 . . F#3 . . | B3 . . E3 . . | A3 . . D3 . . | E3 B3_ G3 . B3 . | A3! C#4 F#4 A3 C#4 F#4')],
        band: [six('- . . . . . | - . . . . . | - . . . . . | - . . . A4^ . | - . . . . . | - . . . . . | B4 . . . . . | -C#5< . . -E5< . .')] },
      // the same in octaves, with the shakuhachi above; the bass goes down one step in each bar
      { name: 'together', bpm: 99, mark: 'f',
        one: [six('F#4 f:F#4- n:G4 D5w+n:D4 . . | - . n:C#5 F#4+n:C#4 . . | F#4 f:F#4- n:G4 D5+n:D4 . . | - . n:B4 C#5t1+n:C#4 . . | D5+n:D4 f:D5- n:F#5 G5+n:G4 . . | - . n:F#5 D5+n:D4 . . | G4t2+n:G3 . B4+n:B3 . D5+n:D4 . | C#5w+n:C#4 . . . . .'), six('n:D4_ . . . . . | f:C#4_ . . . . . | n:D4_ . . . . . | f:C#4_ . . . . . | f:G3_ . . . . . | f:F#3_ . . . . . | - . . . . . | - . . . f:C#4_ .')],
        two: [six('A5 . . - . A5! | E5! . . - . E5 | A5 . . - . A5! | E5! . . - . A5 | B5 . . - . B5! | A5! . . - . F#5 | B5 . . - . A5! | E5! . . - . E5'), six('D3_+D4! . . F#4_ D4_ . | C#4! . . F#4_ C#4_ . | B3! D4_ . F#4_ D4_ . | A3! C#4_ . F#4_ C#4_ . | G3! B3_ . D4_ B3_ . | F#3! A3_ . D4_ A3_ . | E3! . G3 . B3 . | A3! C#4_ . F#4_ C#4_ .')],
        band: [six('F#5 . -G5 -D6w . . | - . C#6 -F#5 . . | F#5 . -G5 -D6w . . | - . B5 -C#6 . . | D6 . . -B5 . . | -A5 . . -D6 . . | G5 . -B5 . -D6 . | -C#6w . . . . -')] },
      // both kotos call, the shakuhachi answers. Then G is pressed up to A, and the bass climbs E F# G A to B
      { name: 'home', bpm: 99, mark: 'mf',
        one: [six('F#4 . n:G4 D5w . . | - . n:C#5 F#4 . . | G4^2 . . B4 . n:D5 | C#5w . . . . .'), six('n:F#3_ . . f:D4_ . . | - . . f:C#4_ . . | - . . f:D4_ . . | - . . . . .')],
        two: six('F#3! . G3 D4 . . | A3 . C#4 F#3 . . | E3! . . F#3 . G3 | A3! . . E5_ . A5_'),
        band: [six('- . . . . A5_ | -E5w . . . . - | B5w_ . . . . . | -A5w_ . . . . -')] },
      // the last chord; then B and F# once more, and over them D turns into D sharp. One harmonic of the other swing remains
      { name: 'light', bpm: 99, mark: 'mf', bar: 9,
        one: six('B3/F#4/B4 . . . . . D5^1@.5 . . . . . . . . . . .', 18),
        two: six('B3+F#4! . F#5_ . B5_ . B3+F#4 . . . . . F#4° . . . . .', 18),
        band: [six('F#5w_ . . . . . /B4> . . . . . . . . . - .', 18)] },
    ],
  }), { push: [[0, 90], [9, 94]], call: [[0, 94], [24, 95]], again: [[0, 95], [15, 96], [24, 95]], five: [[0, 95], [12, 93], [24, 94]], windows: [[0, 94], [15, 98], [24, 96]], train: [[0, 97], [6, 98], [10, 96], [15, 88]], dark: [[0, 86], [6, 81], [12, 76], [18, 76]], 'in step': [[0, 79], [12, 91], [24, 96]], together: [[0, 97], [12, 98], [24, 96]], home: [[0, 95], [6, 89], [9, 83], [12, 76]], light: [[0, 74], [3, 67], [9, 60]] },
    [['again', 3], ['again', 12, 'mf'], ['again', 18, 'mf'], ['five', 21], ['windows', 0, 'p'], ['windows', 15, 'mf'], ['windows', 20, 'mf'], ['train', 0], ['train', 4, 'mp'], ['train', 8, 'mp'], ['train', 13, 'p'], ['dark', 6, 'mp'], ['dark', 11.9, 'mp'], ['dark', 12, 'p'], ['in step', 0], ['in step', 12, 'mp'], ['in step', 18, 'mf'], ['in step', 22.5, 'f'], ['together', 20], ['home', 3], ['home', 9, 'mp'], ['light', 0], ['light', 9, 'p']]);
}
