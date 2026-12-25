// Hitori buranko, alone on the swing. Task: two swings that never quite keep together, until the end, when they do.
// Two tunes, and both kotos have both. Her CALL goes out and comes back by the same two steps, F# G D, C# F#, in sixes, and leaves a hole on the strongest beat, where somebody should answer.
// The CREAK of the empty swing is two falling steps, short and long, B F#, D C#, and takes seven eighths. The answer at last is the same creak one step lower, A E, C# B: in major, in six, and it falls into the hole. She has only five notes; A and E are missing, and only koto 2 has them. Nobody plays them before.
// The shakuhachi is the evening around her: long tones, never a tune, and in the two verses nothing in her hole. It holds B, which is home and the one note her call does not have; after the answer A and E; in "together" it goes down in slow notes with the bass.
// The cats come one after the other, at the ends of phrases, never in her hole: a short voice of the shakuhachi that slides up, or soft steps in koto 2.
export const hook = ['call', 0, 6];
export const about = {
  title: 'Hitori buranko ひとりぶらんこ, alone on the swing', by: 'Our own piece for two kotos and shakuhachi, written on 25 December 2026',
  about: 'Five in the evening in a small park between blocks of flats. A girl has pushed the empty swing beside her own, so that there are two. They never quite keep together: hers takes six eighths, the empty one seven. She calls and leaves a place for the answer. Stray cats come, one after the other, and look.',
  parts: {
    push: ['The empty swing', 'Koto 2 is pushed once and creaks: two falling steps, short and long, a small tune of its own, every seven eighths. Koto 1 sits down on the other swing.'],
    call: ['She calls', 'Koto 1 calls, out and back by the same two steps, with a hole on the strongest beat. Under it the empty swing goes on in its own time and misses the hole again and again. At the end the first cat.'],
    again: ['The other swing', 'Nobody has answered, so she changes the swing. Now koto 2 calls, an octave lower, and koto 1 is the empty one and creaks high up. In the sixth bar the creak falls right into the hole, and for one bar both keep together. It was an accident.'],
    five: ['Five o’clock', 'The loudspeakers of the town hum on one tone and play her call, slowly: koto 1. It comes back from the houses one bar later: koto 2. Now something falls into the hole, but it is only her own last note. Then she plays with the echo, twice as fast, and they change places.'],
    windows: ['Everybody has a window', 'What the houses sing, a tune without a hole. The first window is koto 1, the next koto 2, and the last line belongs to both. The shakuhachi holds B under them, the note on which the tune comes home. Three times the left hand lets a light flicker, D, D sharp, D: somebody’s window.'],
    train: ['A lit train', 'Koto 2 makes the wheels and koto 1 calls over them. Then koto 2 calls after the train, and its wheels go away in koto 1, lighter with every bar. The only answer is the horn, which takes her last note and lets it fall. The empty swing creaks once more and stands still.'],
    dark: ['Dark', 'Koto 1 hums the call low, all alone. Soft steps in koto 2: the first notes of her lines, very small. She calls once more, and there is an answer, A and E.'],
    'in step': ['In step', 'The answer is the creak, one step lower, and now it takes six, like her own swing. Koto 1 calls and koto 2 answers, then koto 2 calls and koto 1 answers. A cat sings A, and the tone stays. Then call and creak go on at the same time, and it fits.'],
    together: ['Together', 'Both sing the call, an octave apart, and the answer is part of it. The bass goes down one step in each bar, and the shakuhachi goes with it.'],
    home: ['Home', 'The call for the last time, slower. Koto 1 presses its G up to A, the other one’s note. The bass of koto 2 climbs to the same A, and from there its answer leads home to B.'],
    light: ['A window goes on', 'The last chord. Koto 1 presses D up to D sharp: a light. The other swing creaks once more, and once again, softer.'],
  },
};
export default function ({ piece: build, phrased, bend, strings, flute }) {
  // two fingers that a phone can hold, and how the lines are shaped (phrased in ../../docs/shows.js); the values are Codex's
  const piece = score => phrased(build(score), {
    grips: [{ '8/6': 1, '10/10': 5, '6/5': 10, '6/4': 9, '10/8': 3, '8/7': 2 }, { '6/4': 11, '3/1': 8, '9/7': 2, '12/10': 5, '4/2': 9, '7/5': 12 }],
    sway: [4.1, 16], breath: [215, 22],
    arcs: { push: [0, .8, .2, -.7], call: [0, .9, .3, -.5, .1, 1, .25, -.8], 'in step': [0, .7, .15, -.55, .1, .9, .35, -.6], together: [.25, .9, .1, -.3, .5, 1.1, .5, -.8], home: [.1, -.2, -.7, -1], light: [-.9] },
    under: { 'light 1': -1.8 }, balance: { shakuhachi: { 'windows 6': -1.2, 'windows 7': -1.3 } }, shape: (part, k, beat, along) => part === 'in step' ? .85 * Math.sin(2 * Math.PI * (beat-.2)) : 0,
  });
  // One word for each eighth, six to a bar (bar: 16 for the one long bar of "light"): a note lasts until the next word that is not "."; "-" is a rest; "a&b" two sixteenths; "=2" after a push: it is held for two beats, past the bar line. "|" and ":" are only for the eye, ":" after each turn of the empty swing.
  const six = (text, bar = 6) => { const w = text.split(/\s+/).filter(x => x && x !== '|' && x !== ':'); if (w.length % bar) throw new Error(`${w.length} eighths do not fill bars of ${bar}: ${text.trim().slice(0, 50)}`);
    return Array.from({ length: w.length / bar }, (_, b) => { const out = []; for (const x of w.slice(bar * b, bar * b + bar)) if (x === '.' && out.length) out.at(-1)[1] += .5; else if (x.includes('&')) out.push(...x.split('&').map(y => [y, .25])); else out.push([x === '.' || x === '-' ? 'r' : x, .5]); return out.map(([x, d]) => { const [, note, hold] = /^(.+)=([\d.]+)$/.exec(x) ?? [0, x === '-' ? 'r' : x]; return `${note} ${d}${hold ? ` ${hold}` : ''}`; }).join(','); }).join('|'); };
  const HER = strings('F#3 G3 B3 C#4 D4 F#4 G4 B4 C#5 D5 F#5 G5 B5'), OTHER = strings('D3 E3 F#3 G3 A3 B3 C#4 D4 E4 F#4 G4 A4 B4');
  // ---- the creak, every seven eighths, from the push to the end of the second verse: one eighth later in each bar. In the third turn of each verse the second step would fall into her hole too early, so it is left out ----
  // koto 2: at first high and alone; when she calls it goes below her tune
  const low = six(`F#3! . . : n:B4 F#4^1~@.5=2 . . . . . : n:B4 F#4 . n:D4 C#4^1~ . . : n:B4 F#4 . n:D4 C#4w . .
    : n:B3 F#3! . n:D4 C#4! . . : n:B3 F#3! . n:D4 C#4^1~@.75=1.5 . . : n:B3 F#3! . . . . . : n:C#4 F#3! . n:D4 B3t2! . . : n:B3 F#3 . n:D4 C#4^1~ . . : n:B3 G3 . n:D4 B3t2 . . : n:C#4 F#3 . n:D4 B3w .`).split('|');
  // koto 1: high above her, because she calls from the other swing now. The fifth turn is the accident: into the hole, and on together with her
  const high = six('- : n:B5- G5- . n:D5- C#5- . . : n:F#5- C#5- . n:D5- B4- . . : n:B5- F#5- . . . . . : n:B5- F#5- . n:D5- C#5^1~ . . : n:B5! F#5! . n:F#5 D5 . . : n:B5- G5- . n:D5- B4- . . : n:B5- F#5- . n:D5- n:C#5-');
  return bend(piece({
    id: 'buranko', title: 'Hitori buranko', scene: 'playground', both: true, even: true, expressed: true, bar: 3, strings: HER, second: OTHER,
    taste: [1, 0, 11.9], players: [flute(.72)],
    sections: [
      // she pushes the empty swing, then sits down on her own; for one bar they start together
      { name: 'push', bpm: 99, mark: 'mp', lead: '2 2 2 2', place: [null, '-1'], one: six('- . . . . . | - . . . . . | - . . . . . | F#3! . . C#4! . .'), two: low.slice(0, 4).join('|') },
      // the second line is her own swing, low, once in a bar: in the hole one hears only that
      { name: 'call', bpm: 99, lead: '1 1 1 1 12 12 12 12', place: [null, '-1 -1 -1 -1 -1 -1 0'],
        one: [six('F#4 . n:G4 D5w . . | - . n:C#5 F#4 . . | F#4 . n:G4 D5w . . | - . n:B4 C#5^1~ . . | D5 . n:F#5 G5 . . | - . n:F#5 D5 . . | G4t1 . B4 . D5 . | C#5 . . F#4w . .'), six('- . . . . . | f:F#3_ . . . . . | f:F#3_ . . . . . | f:F#3_ . . . . . | f:G3_ . . f:D4_ . . | f:B3_ . . . . . | - . . . f:D4_ . | - . . . . .')],
        two: low.slice(4).join('|'), band: [six('- . . . . . | - . . . . . | - . . B4_> . . | - . . . . . | - . . B4_> . - | - . . . . . | - . . . . . | - . . . D5^_> .')] },
      // they change places. The second line of the call begins on the tone of the cat, B
      { name: 'again', bpm: 99, lead: '2 2 2 2 12 12 2 2', place: ['-1 -1 -1 -1 0 0 -1', null],
        one: high,
        two: six('F#3! . n:G3! D4w!+f:D3 . . | - . n:C#4! F#3! . . | B3t2! . n:C#4 F#4!+f:F#3 . . | - . n:D4! G3w!+f:D3 . . | D4+f:G3 . n:F#4 G4+f:G3 . . | - . n:F#4 D4t1+f:D3 . . | G3! . B3t2! . D4! . | F#4w+f:B3 . . . . .'), band: [six('- . . . . . | - . . . B4^_> . | - . . D5_ . . | - . . . . . | B4_ . . . . - | - . . . . . | B4_ . . . . . | =B4 . . . - .')] },
      // a canon over the hum of the loudspeaker: the slow call with its echo one bar later, then the quick one with its echo half a bar later; from the seventh bar koto 2 goes first
      { name: 'five', bpm: 99, lead: '1 12 12 12 12 12 12 12', place: ['1 1 1 1 0 0 1', '1.5 1.5 1.5 1.5 1 1 0'],
        one: [six('F#4+n:F#3 . . . G4+n:G3 . | D5w+n:D4 . . . . . | - . . . C#5+n:C#4 . | F#4w+n:F#3 . . . . . | F#4 . n:G4 D5 . . | - . n:C#5 F#4 . . | - . . B4t2 . n:C#5 | F#5 . . . . .'), six('- . . f:B3_ . . | - . . f:B3_ . . | - . . f:B3_ . . | - . . f:B3_ . . | - . . . . . | - . . . . . | - . . . . . | - . . . . .')],
        two: six('- . . . . . | F#3 . . . G3 . | D4w . . . . . | - . . . C#4 . | F#3! . . F#3! . n:G3! | D4! . . . . n:C#4! | B3t2+f:G3 . n:C#4 F#4+f:B3 . . | - . n:D4 G3w+f:D3 . .'), band: [six('B4_ . . . . . | =B4w . . . . . | =B4> . . . - . | - . . . . . | - . . . . . | - . . . B4^_ . | - . . . . . | - . . . . .')] },
      // whoever does not sing swings slowly between two notes, and answers in the long notes. In the last bar the train is heard coming
      { name: 'windows', bpm: 99, lead: '1 1 2 2 2 1 12 12',
        one: six('D5t1 . n:F#5 D5 . n:C#5 | D5 . n:F#5 G5 . . | D5- . n:B4_ F#5- f:C#5_ . | - . n:C#5_ F#5- . n:D5_ | B4- . n:D5_ F#5- f:D5_ . | D5 . n:F#5 B5 . . | G5+f:B4 . n:F#5 D5+f:F#4 . . | D5t1+f:F#4 f:D5- n:C#5 B4w+f:F#4 . .'),
        two: six('B3- f:F#3_ n:D4_ F#4- f:D4_ . | G3- f:D3_ n:B3_ D4- . n:G4 | F#4 . n:D4 C#4 . n:B3 | C#4^1~ . . . . . | D4t1 . n:F#4 D4 . n:C#4 | G3- f:D3_ n:B3_ D4- f:B3_ . | G4+f:G3 . n:F#4 D4+f:D3 . . | D4t1 f:D4- n:C#4 B3w+f:F#3 . f:B3_&f:F#3_'),
        band: [six('B4_ . . . . . | =B4w> . . . . - | - . . . . . | - . . . . . | - . . B4_ . . | =B4w . . . . - | B4 . . . . . | -F#4> . . - . .')] },
      // the wheels: low and heavy in koto 2, then high in koto 1 with six strokes in a bar, four, two and one. The horn takes her last note, G, and the creak the last beat of the wheels. Koto 1 rolls its D from Normal on
      { name: 'train', bpm: 99, lead: '1 1 2 2 - 2', place: ['0 0 -1', '-1 -1 0'],
        one: [six('F#4 . n:G4 D5 . . | - . n:C#5 F#4 . . | D5- . n:F#5-&f:B4_ B4- . n:F#5-&f:D5_ | F#5- . n:D5_ B4- . n:D5_ | D5 . . B4 . . | D5- . . . . .'), six('- . . n:*D5 . . | - . . . . . | - . . . . . | - . . . . . | - . . . . . | - . . . . .')],
        two: six('D3!+n:D4 . n:B3&f:G3_ G3!+n:D4 . n:B3&f:F#3_ | F#3!+n:C#4 . n:C#4&f:F#3_ F#3!+n:C#4 . n:C#4&f:B3_ | B3t2! . n:C#4! F#4!+f:F#3 . . | - . n:D4! G4!+f:G3 . . | - . . . . . | - . . n:B4 F#4^1~@.5=2 .'),
        band: [six('- . . . . . | - . . . . . | - . . . . . | - . . . . . | G4_ . . /F#4_> . - | - . . . . .')] },
      // slow enough for Easy to have every note. Nothing is held under her, she is alone. In the last bar, on the strongest beat, where the hole has always been, is the answer
      { name: 'dark', bpm: 99, mark: 'p', lead: '1 1 2 2 1 2', place: ['1', '1 1 0 0 1 0'],
        one: six('F#3 . G3 D4v1 . . | - . C#4 F#3 . . | F#3- . . . . . | G3- . . . . . | F#4 . G4 D5w . . | - . . . . .'),
        two: six('- . . . . . | - . . . . . | - . . F#3p G3p D4p | - . . B3p C#4p F#4p | - . . . . . | A4 . E4w+n:E3 . . .') },
      // koto 1 calls, koto 2 answers with the creak on A; koto 2 calls, koto 1 answers with the creak on B, the only one she has; then call and creak at once, on D, A, E and A. The cat's A is held on, then E
      { name: 'in step', place: ['.2 .4 .85 .4 .35 .25 .15 0', '1.2 .6 .1 .45 .35 .25 .15 0'], bpm: 99, mark: 'p', lead: '1 12 2 12 12 12 12 12',
        one: six('F#4 . G4 D5w . . | - . C#5 F#4t1 . . | - . . . . n:B5 | F#5 . n:D5 C#5w . . | D5+f:D4 . n:F#5 G5+f:B4 . . | - . n:F#5 D5w+f:D4 . . | G4t2+f:G3 . B4+f:B3 . D5+f:D4 . | C#5+f:C#4 . . >1-13 . .'),
        two: six('- . . . . A4 | E4+f:E3 . C#4 B3 . . | F#3! . n:G3! D4w! . . | - . n:B3! C#4^1~! . n:D4 | A3+f:D3 . n:F#4 E4+f:E3 . n:A4 | E4w+f:E3 . n:C#4 B3+f:G3 . n:E4 | B3t2+f:E3 . n:G3 F#3 . n:A4 | E4w+f:A3 . n:C#4 B3 . .'),
        band: [six('- . . . . . | - . . . . . | - . . . . . | - . . . A4^_ . | =A4 . . . . . | =A4w . . . . - | E5_< . . . . . | =E5 . . . . -')] },
      // the call an octave apart, in koto 2 with the answer in it: F# G D A, E C# F#. The second time koto 1 answers too, a sixth higher. Under it a line goes down, D C# B A G F# E A, and the shakuhachi with it in thirds
      { name: 'together', place: ['0 .2 .35 .6 .4 .25 .1 0', '.6 .35 .2 0 .4 .25 .1 0'], bpm: 99, mark: 'f', lead: '12 12 12 12 12 12 12 12',
        one: six('F#4+f:D4 f:F#4- n:G4 D5w+f:F#4 . . | - . n:C#5 F#4t1+f:C#4 f:F#4- . | F#4+f:D4 f:F#4- n:G4 D5+f:B4 . n:F#5 | C#5 . n:B4 C#5t1+f:C#4 f:C#5- . | D5+f:B4 f:D5- n:F#5 G5 . n:G5 | F#5 . n:F#5 D5w+f:F#4 . . | G4t2 . B4+f:G4 . D5+f:B4 . | C#5w+f:C#4 . . . . .'),
        two: six('F#3!+n:D3 . n:G3! D4! f:D4- n:A4 | E4!+f:C#4 f:E4- n:C#4 F#3! . . | F#3!+n:B3 . n:G3! D4! f:D4- n:A4 | E4!+n:A3 f:E4- n:B3 C#4! . . | D4+n:G3 . n:F#4 G4 f:G4- n:B4 | A4+n:F#4 f:A4- n:F#4 D4t1 . . | G3!+n:E3 . B3t2! . D4! . | C#4+n:A3 . . >13-1 . .'),
        band: [six('F#5 . . . . . | -E5 . . . . . | -D5 . . . . . | -C#5 . . . . - | B4 . . . . . | -A4 . . . . . | -G4 . . . . . | -A4> . . . . -')] },
      // G is pressed up to A. Koto 2 climbs E F# G A, and its answer, A E C# B, now ends at home
      { name: 'home', bpm: 99, mark: 'mf', lead: '12 12 12 12',
        one: six('F#4+f:D4 . n:G4 D5w+f:F#4 . . | - . n:C#5 F#4t1+f:C#4 . . | G4^2 . . B4 . D5 | C#5w . . . . .'),
        two: six('F#3+n:D3 . n:G3 D4 . n:A4 | E4w+f:E3 . n:C#4 F#3 . . | E3+f:B3 . . F#3 . G3 | A4+n:A3 . . E4 . C#4'), band: [six('B4_ . . . . . | =B4w . . . . - | - . . . . . | - . . . . .')] },
      // the last chord, all together; the window; and the other swing has the last word
      { name: 'light', place: ['0>1.3', '0>1.3'], bpm: 99, mark: 'mf', bar: 8, lead: '12',
        one: six('B3/F#4/B4! . . D5^1@.5 . . . . . . . . . . . .', 16),
        two: six('F#3/B3! . . . . B4 F#4t1 . . . . B4 F#4 . . .', 16),
        band: [six('F#4> . . - . . . . . . . . . . . .', 16)] },
    ],
  }), { push: [[0, 90], [12, 94]], call: [[0, 94], [24, 95]], again: [[0, 95], [15, 96], [24, 95]], five: [[0, 95], [12, 93], [24, 94]], windows: [[0, 94], [15, 98], [24, 96]], train: [[0, 97], [6, 98], [12, 94], [18, 86]], dark: [[0, 84], [6, 80], [12, 76], [18, 76]], 'in step': [[0, 79], [12, 91], [24, 96]], together: [[0, 97], [12, 98], [24, 96]], home: [[0, 95], [6, 89], [9, 83], [12, 76]], light: [[0, 74], [3, 67], [8, 61]] },
    [['again', 3], ['again', 12, 'mf'], ['again', 18, 'mf'], ['five', 21], ['windows', 0, 'mp'], ['windows', 15, 'mf'], ['windows', 20, 'mf'], ['train', 0, 'mf'], ['train', 3, 'f'], ['train', 7, 'f'], ['train', 15, 'p'], ['dark', 14.9, 'mp'], ['in step', 0], ['in step', 12, 'mp'], ['in step', 18, 'mf'], ['in step', 22.5, 'f'], ['together', 20], ['home', 3], ['home', 9, 'mp'], ['light', 1, 'mf'], ['light', 6, 'pp']]);
}
