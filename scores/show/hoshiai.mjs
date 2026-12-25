// Hoshiai 星合, the meeting of the stars. Two kotos, one tune: they share it across the river of heaven and never strike together, until they meet in the middle.
export const hook = ['across', 0, 6];
export const about = { title: 'Hoshiai 星合, the meeting of the stars', by: 'Our own piece for two kotos and shakuhachi, written on 25 December 2026',
  about: 'The night of the star festival. Two stars stand on the two banks of the river of heaven, and once a year they may cross it. The two kotos share one tune, a poem of 5, 7, 5, 7 and 7 notes like those on the paper strips: one asks and the other answers, and they never strike together until they meet in the middle.',
  parts: {
    dusk: ['Dusk', 'Four low steps in a bar, and two calls from one bank to the other. The paper strips rustle.'],
    across: ['Across the river', 'Koto 1 asks in five notes, koto 2 answers in seven. Whoever has no tune plays softly in the holes of the other.'],
    river: ['The river is wide', 'A second tune in long notes over waves. Its F sharp is on no string and has to be pressed for. Koto 1 sings the first half, koto 2 the second, and the waves cross over with it.'],
    magpies: ['Magpies', 'The question climbs and the answer comes closer: half a bar, an eighth. Then the two throw it to each other, and two slides cross.'],
    meeting: ['The meeting', 'For the first time all five lines, both kotos together. The last line closes the hole of the first and goes home.'],
    sky: ['Fireworks', 'The river tune a fourth higher, first in koto 2, then in koto 1; whoever waits claps the rhythm of the question with the crowd. Then both have it, and the last line.'],
    parting: ['Before morning', "Each now has the other's song. The last line is torn in two, and somebody waves."],
    'next year': ['Until next year', 'The last line, together and alone, without anybody else. Then two stars, one on each bank.'],
  } };
export default function ({ piece: build, phrased, bend, strings, flute, bars, rests }) {
  // two fingers that a phone can hold, and how the lines are shaped (phrased in ../../docs/shows.js); the values are Codex's
  const piece = score => phrased(build(score), {
    grips: [{ '6/5': 10, '13/11': 6 }, { '5/3': 9, '2/4': 10, '10/8': 13, '8/6': 2, '8/9': 3, '3/1': 7, '9/7': 12 }],
    sway: [4.15, 19], breath: [220, 34],
    arcs: { across: [.1, .9, .4, -.7, .1, 1.2, .6, -1], river: [0, .8, .2, 1.1, 0, 1.35, .2, .9], meeting: [-1, -.2, .6, 1.4, .6, -.9], sky: [.7, .4, 1, .1, .4, .7, 1.4, -.5], parting: [1, .3, .7, -.2, -1, -1.3], 'next year': [0, .65, -.65, -2] },
    under: { 'river 4': -.9, 'river 6': -2.4, 'sky 1': -1.3, 'parting 6': -1.8 }, solo: { 'river 8': 2 }, trim: { shakuhachi: 1.55 }, balance: { shakuhachi: { 'river 6': -1.9, 'parting 5': -3.8, 'parting 6': -4.1, 'sky 1': -1.8 } }, shape: (part, k, beat, along) => part === 'parting' ? (k ? -.8 : .8) * Math.cos(Math.PI * along) : 0, quicker: part => part === 'parting' ? -.38 : 0,
    tone(n, at) { if (at === 'river 4' || at === 'river 6') { n.v *= .88; n.swell = .6; } if (at === 'parting 5') n.swell = .48; if (at === 'parting 6') { n.len *= .74; n.swell = .45; } },      // the shakuhachi leaves the last word of every exchange to a koto
  });
  const ONE = strings('G3 A3 B3 D4 E4 G4 A4 B4 D5 E5 G5 A5 B5'), TWO = strings('D3 E3 G3 A3 B3 C4 D4 E4 G4 A4 B4 D5 E5');
  // The tune has the form of a poem on a strip of paper: lines of 5, 7, 5, 7 and 7 notes, one bar each. Koto 1 has the fives and koto 2 the sevens. The last line is the first one with its hole closed, and it goes home to G. It is not heard before the meeting.
  // The rhythm of the fives, 2 2 3 2 3 eighths, is the tuning G A B D E read as time (2 2 3 2 3 half steps). It can follow itself half a bar or one eighth later and no two strokes fall together: the magpies.
  const wind = (part, beat, mark) => [[part, beat - .3, mark], [part, beat, 'pp'], [part, beat + .5, mark]];      // the paper strips rustle: a quick slide of koto 2, so soft that one hardly notices it
  // In "across", "river" and "parting" every eighth is struck, always by one koto only: whoever has no tune plays in the holes of the other. Koto 2 murmurs low under the questions, koto 1 twinkles in harmonics over the answers.
  const CLAP = (a, b, c) => [1, 1, 1.5, 1, 1.5].map(d => `${a}p-+n:${b}p_ ${d}`).join(',');      // the crowd claps the rhythm of the hook, with bare fingers
  return bend(piece({
    id: 'hoshiai', title: 'Hoshiai', scene: 'stars', both: true, even: true, expressed: true, strings: ONE, second: TWO, bar: 6, taste: [4, 0, 17.9], players: [flute(.58, { lowest: 64 })],
    sections: [
      { name: 'dusk', bpm: 156, mark: 'mp', lead: '1 1', place: [null, '1'],      // four low steps in a bar, and only the end of the hook, the call
        one: 'r .5,D5 1,B4!+n:G3 1.5,r 3|r .5,G5 1,E5+n:A3 1.5,r 3',
        two: ['D3!+n:A3 1.5,r .5,n:>13-9 .5,r .5,f:D3_ .5,D4 1,B3 1.5|E3!+n:B3 1.5,r 1.5,f:E3_ .5,G4 1,E4 1.5', 'r 4.5,n:G3_ 1.5|r 4.5,n:A3_ 1.5'],
        band: ['r 6|r 3,E4^_ 3'] },
      { name: 'across', bpm: 156, mark: 'mf', lead: '1 2 1 2 1 2 1 2', place: [null, '1'],
        one: [bars(
          'B4!+n:B3 1,A4 1,E4t2 1.5,D5 1,B4!+n:B3 1.5', 'r 1.5,B3- 4.5',
          'B4!+n:B3 1,A4 1,E4t2 1.5,G5 1,E5 1.5', 'r 1.5,G3- 4.5',
          'B4!+n:B3 1,A4 1,E4t2 1.5,D5t2 1,B4!+n:B3 1.5', 'r 1.5,D4- 4.5',
          'E5+n:A4 1,D5 1,A4t2 1.5,G5 1,E5 1.5', 'r 1.5,A3- 4.5'),
          bars('r 6', 'r .5,f:G5° 2,n:E5° 2.5,n:G4° .5,f:A4° .5', 'r 6', 'r .5,f:E5° 2,n:G5° 2.5,n:G4° 1', 'r 6', 'r .5,f:G5° 2,n:E5° 2.5,n:B4° .5,f:D5° .5', 'r 6', 'r .5,f:E5° 2,n:G4_ 3.5')],
        two: [bars(
          'r 3,G3 3', 'G4!+n:B3 1,A4+n:D4 1,D5+n:G4 1,B4! .5,f:A4 .5,f:G4 .5,E4+n:B3 1.5',
          'r 3,E3 3', 'G4!+n:C4 1,A4+n:E4 1,D5+n:G4 1,E5! .5,f:D5 .5,f:B4 .5,A4t2+n:D4 1.5',
          'r 3,E3 3', 'G4!+n:C4 1,A4+n:E4 1,D5+n:G4 1,B4! .5,f:A4 .5,f:G4 .5,E4t2+n:C4 1.5',
          'r 3,E3 3', 'G4!+n:C4 1,A4+n:E4 1,D5+n:G4 1,E5! .5,f:D5 .5,f:B4 .5,D5 .5,f:A3_ .5,f:E4_ .5'),
          bars('r .5,f:C4_ 1,n:E3_ 1,f:A3_ .5,n:C4_ 1,n:G3_ 1,f:B4_ .5,f:D4_ .5', 'r 6', 'r .5,f:C4_ 1,n:G3_ 1,f:C4_ .5,n:A3_ 1,n:C4_ 1,f:E4_ .5,f:D4_ .5', 'r 6',
            'r .5,f:B3_ 1,n:G3_ 1,f:B3_ .5,n:B3_ 1,n:G3_ 1,f:B4_ .5,f:D4_ .5', 'r 6', 'r .5,f:C4_ 1,n:G3_ 1,f:C4_ .5,n:A3_ 1,n:C4_ 1,f:E4_ .5,f:D4_ .5', 'r 6')],
        band: [bars('=E4_ 4.5,r 1.5', 'r 3,G4_ 3', '=G4_ 2,r 1,E5^_ 3', '=E5_w 4.5,r 1.5', 'r 6', 'r 2,D5^_ 4', '=D5_ 1.5,r 1.5,A4_ 3', '-G4_ 3,-A4_ 2,r 1')] },
      { name: 'river', bpm: 156, mark: 'mp', lead: '1 1 1 1 2 2 2 2', place: ['0 0 0 0 .8', '.8 .8 .8 .8 0'],      // the second tune: long notes over waves. Its F sharp is on no string: it has to be pressed for. Koto 1 has the first half, koto 2 the second, an octave lower, and the waves change places with it
        one: [bars(
          'E5^2@3!+n:E4 4.5,D5!+n:D4 1.5', 'B4w!+n:B3 3,n:G3_ .5,f:B3_ .5,f:E4_ .5,n:G4_ 1.5', 'D5^2@3!+n:D4 4.5,B4!+n:B3 1.5', 'A4w! 3,n:A3_ .5,f:D4_ .5,f:E4_ .5,n:D4_ 1.5',
          'r 1.5,D4- 3,A4- 1.5', 'r 1.5,B4- 3,G4- 1.5', 'r 2,B4- 1.5,G4- 1.5,D4- 1', 'r 1.5,D4- 4.5'),
          bars(rests(4, 6), 'r .5,f:A5_ .5,f:E5_ .5,r .5,f:A4_ .5,n:D5_ .5,r .5,f:D5_ .5,f:A5_ .5,r .5,f:B4_ .5,f:D5_ .5', 'r .5,f:G5_ .5,f:D5_ .5,r .5,f:D5_ .5,n:G5_ .5,r .5,f:D5_ .5,f:G5_ .5,r .5,f:B4_ .5,f:G5_ .5',
            'r .5,f:G5_ .5,f:E5_ .5,r 1,f:E5_ .5,r 1,f:B4_ .5,r 1,f:A4_ .5', 'r .5,f:E5_ .5,f:D5_ .5,r .5,f:A4_ .5,n:D5_ .5,r 2,n:A3_ 1')],
        two: [bars(
          'r 1.5,A3- 3.5,E3- 1', 'r 1.5,E3- 3.5,C4- 1', 'r 1.5,C4- 3.5,D3- 1', 'r 1.5,D3- 3.5,A3- 1',
          'E4^2@1.5+n:E3 3,A4t2!+n:A3 3', 'G4+n:G3 3,D4w+n:D3 3', 'E4+n:E3 1.5,D4 1.5,B3t2! 1.5,D4 1.5', 'A3w 5.5,f:>13-9 .5'),
          bars('r .5,f:A4_ .5,f:E4_ .5,r .5,f:E4_ .5,f:A4_ .5,n:D3_ .5,f:A3_ .5,n:D4_ .5,r 1,f:B3_ .5', 'r .5,f:G4_ .5,f:E4_ .5,r .5,f:B3_ .5,n:E4_ .5,r 2.5,f:E4_ .5',
            'r .5,f:G4_ .5,f:E4_ .5,r .5,f:E4_ .5,f:G4_ .5,n:G3_ .5,f:C4_ .5,n:E4_ .5,r 1,f:A3_ .5', 'r .5,f:E4_ .5,f:D4_ .5,r .5,f:A3_ .5,n:D4_ .5,r 2.5,f:E4_ .5', rests(4, 6))],
        band: [bars('r 3,A4_ 3', '-E5_w 4.5,r 1.5', 'r 3,G4_ 3', '-D5_w 4.5,r 1.5', 'r 6', 'r 3,G5_ 3', '=G5_ 2,-E5_ 1,r 3', 'r 3,E4_ 3')] },
      { name: 'magpies', bpm: 156, mark: 'p', lead: '12 12 12 12 12 12 12 12', place: ['0', '1 .85 .7 .55 .4 .3 .2 .1'],      // the hook climbs, each time from the last two notes of the time before. Koto 2 is half a bar behind, then one eighth; then they throw each other half a bar, then three eighths; then two slides cross
        one: bars(
          'A4 1,G4 1,D4! 1.5,B4! 1,A4 1.5', 'B4! 1,A4 1,E4t2 1.5,D5 1,B4! 1.5', 'D5 1,B4! 1,G4t2 1.5,E5 1,D5 1.5', 'E5 1,D5 1,A4t2 1.5,G5 1,E5 1.5',
          'G5 1,E5 1,B4! 1,r 1.5,n:G3_ 1.5', 'A5! 1,G5 1,D5 1,r 1.5,n:A3_ 1.5', 'G5 .5,f:E5 .5,f:D5 .5,r 1.5,A5! .5,f:G5 .5,f:E5 .5,r 1.5', 'A5!+n:A4 3,>1-13 3'),
        two: bars(
          'r 3,A3! 1,G3 1,D3! 1', 'r .5,B3! 1,A3 1.5,B3! 1,A3 1,E3! 1', 'r .5,D4! 1,B3t2 1.5,D4! 1,B3 1,G3! 1', 'r .5,E4! 1,D4t2 1.5,E4! 1,D4 1,A3! 1',
          'r .5,G4! 1,E4+n:D3 1.5,G4!+n:G3 1,E4+n:E3 1,B3! 1', 'r 1.5,D3! 1.5,A4!+n:A3 1,G4+n:G3 1,D4+n:D3 1', 'r 1.5,G4!+n:G3 .5,f:E4 .5,f:D4 .5,r 1.5,A4!+n:A3 .5,f:G4 .5,f:E4 .5', 'r .5,>13-1 5.5'),
        band: [bars('=E4_ 6', '-G4_ 4.5,r 1.5', 'A4_ 6', '-B4_ 6', '-D5_ 4.5,r 1.5', 'E5_ 6', '-G5_ 6', '-A5_ 3,-B5_< 3')] },
      { name: 'meeting', place: ['.45 .35 .25 .15 .1 0', '.45 .35 .25 .15 .1 0'], bpm: 156, mark: 'f', lead: '12 12 12 12 12 12',      // all five lines, both kotos in octaves. At the end the pressed F sharp goes to G for the first time: home
        one: bars(
          'B4!+n:B3 1,A4+n:A3 1,E4t2 1.5,D5+n:D4 1,B4!+n:B3 1.5', 'G4+n:G3 1,A4+n:A3 1,D5t2+n:D4 1,B4!+n:B3 .5,f:A4 .5,f:G4 .5,E4 1.5',
          'B4!+n:B3 1,A4+n:A3 1,E4t2 1.5,G5+n:G4 1,E5+n:E4 1.5', 'G4+n:G3 1,A4+n:A3 1,D5t2+n:D4 1,E5+n:E4 .5,f:D5 .5,f:B4 .5,A4+n:A3 1.5',
          'B4!+n:B3 1,A4+n:A3 1,E4 1,D5+n:D4 1,B4!+n:B3 1,A4+n:A3 1', 'G4+n:G3 3,E5^2@1.5+n:E4 3'),
        two: [bars(
          'D3/G3/B3!+n:B4 1,A3 1,E3 1.5,D4 1,B3! 1.5', 'G3+n:G4 1,A3 1,D4+n:D5 1,B3! .5,f:A3 .5,f:G3 .5,E3 1.5',
          'B3!+n:B4 1,A3 1,E3 1.5,G4 1,E4t2 1.5', 'G3+n:G4 1,A3 1,D4+n:D5 1,E4! .5,f:D4 .5,f:B3 .5,A3 1.5',
          'B3!+n:B4 1,A3 1,E3 1,D4 1,B3!+n:B4 1,A3 1', 'G3+n:D3 1.5,D4 1.5,C4 1.5,>1-13 1.5'),
          bars('r 1.5,f:G4_ .5,r 1,f:G4_ .5,r 1,f:G4_ .5,r 1', 'r 1.5,f:D3_ .5,r 1,f:G4_ .5,r 1,f:B3_ .5,r 1', 'r 1.5,f:G4_ .5,r 1,f:C4_ .5,r 1,f:C4_ .5,r 1', 'r 1.5,f:C4_ .5,r 1,f:G4_ .5,r 1,f:E4_ .5,r 1', 'r 1.5,f:D3_ .5,r 1.5,f:D3_ .5,r 1.5,f:D3_ .5', 'r .5,f:G4_ .5,r 1,f:B4_ .5,r 1,f:G4_ .5,r 2')],
        band: [bars('-D6_> 4.5,r 1.5', 'r 6', 'r 3,G5^_ 3', '=G5_w 4.5,r 1.5', 'r 6', 'r 3,A5^_< 3')] },
      { name: 'sky', place: ['.85 .85 .2 .1 .4 .25 .1 0', '.2 .1 .85 .85 .4 .25 .1 0'], bpm: 156, mark: 'mp', lead: '2 2 1 1 12 12 12 12',      // the river tune a fourth higher, and there the pressed note has a string of its own. Whoever does not have it claps the rhythm of the hook with bare fingers, like the crowd; then both have it, and then the last line
        one: [bars(
          'r .5,D4- 1.5,G4- 1.5,D4- 1.5,G4- 1', CLAP('G4', 'E4', 'G3'),
          'G5 3,A5 1.5,E5+n:E4 1.5', 'D5w+n:D4 4.5,A4 1.5',
          'A5+n:A4 1.5,B5+n:B4 1.5,D5w!+n:D4 3', 'B4!+n:B3 3,G4w+n:G3 3',
          'B4!+n:B3 1,A4+n:A3 1,E4t2 1,D5+n:D4 1,G5+n:G4 1,A5+n:A4 1', 'G4/D5/B5!+n:G5 3,>13-1 3'),
          bars('r 1,f:B4_ .5,r 1,f:B4_ .5,r 1,f:B4_ .5,r 1.5', 'r 6', 'r 1,f:B4_ .5,n:D5_ 1,f:B4_ .5,r 1,f:B4_ .5,r 1.5', 'r 1,f:D4_ .5,n:A4_ 1,f:G4_ .5,n:A4_ 1,f:D4_ .5,r 1.5', 'r 4,f:G4_ .5,f:A4_ 1.5', 'r 1,f:D5_ .5,f:G4_ 1.5,r 1,f:D5_ .5,f:B4_ 1.5', rests(2, 6))],
        two: [bars(
          'A4t2+n:D4 3,B4+n:D4 1.5,G4+n:G3 1.5', 'E4w+n:E3 4.5,r 1.5',
          'E3- 1.5,B3- 1.5,E4- 1.5,B3- 1.5', CLAP('A4', 'D4', 'A3'),
          'A4+n:A3 1.5,B4+n:B3 1.5,D5!+n:D4 3', 'B4!+n:B3 3,G4w+n:G3 3',
          'B4!+n:B3 1,A4+n:A3 1,E4t2+n:E3 1,D5+n:D4 1,B4!+n:B3 1,A4+n:A3 1', 'D3/G3/G4!+n:D4 1.5,B4 1.5,E5 1.5,B4 1.5'),
          bars('r 1,f:D4_ .5,n:G3_ 1,f:D4_ .5,r 1,f:G3_ .5,r 1.5', 'r 1,f:C4_ .5,n:G4_ 1,f:C4_ .5,n:G4_ 1,f:D4_ .5,r 1.5', 'r .5,f:E4_ .5,f:G4_ 1.5,r 1,f:B4_ .5,f:G4_ 2', 'r 6', 'r 1,f:D4_ .5,r 1,f:D4_ .5,r 1,f:G4_ .5,f:A4_ 1.5', 'r 1,f:D4_ .5,f:G4_ 1.5,r 1,f:D4_ .5,f:B3_ 1.5', 'r 1.5,f:D3_ .5,r 2.5,f:D3_ .5,r 1', 'r .5,f:D4_ .5,f:G4_ .5,r .5,f:D5_ .5,f:E5_ .5,r .5,f:D5_ .5,f:B4_ .5,r .5,f:G4_ .5,f:D4_ .5')],
        band: [bars('=A5_ 2,r 4', 'r 3,G4^_ 3', '-B4_ 4.5,r 1.5', 'r 3,A4^_ 3', '-D5_ 6', 'r 3,E5^_ 3', '=E5_ 1.5,-D5_ 3,r 1.5', 'G5_w> 5,r 1')] },
      { name: 'parting', bpm: 156, mark: 'mf', lead: '2 1 2 1 2 1', place: ['.2 .3 .5 .6 .8', '.2 .3 .5 .6 .8'],      // each has the other's song now: koto 2 asks and koto 1 answers. Then the last line torn in two: one has its beginning, the other its end, and each time the other waves, low and high
        one: [bars('r 3,G3- 3', 'G4 1,A4 1,D5t2 1,B4! .5,f:A4 .5,f:G4 .5,E4 1.5', 'r 3,A3- 3', 'G4 1,A4 1,D5t2 1,E5 .5,f:D5 .5,f:B4 .5,A4 1.5', 'r 3,D4- 1.5,A4- 1.5', 'D5 1,B4! 1,A4w 4'),
          bars('r .5,f:E5° 1,n:D4_ 1,f:G5° 1.5,f:E5° 1,n:G4° .5,f:A4° .5', 'r 6', 'r .5,f:G5° 1,n:E4_ 1,f:E5° 1.5,f:G5° 1,n:G4° .5,f:A4° .5', 'r 6', 'r .5,f:G5° 1,n:E5° 1,f:G5° 1,f:G4_ .5,f:E4_ 1,f:G4° .5,f:A4° .5', 'r 6')],
        two: [bars(
          'B4!+n:B3 1,A4+n:A3 1,E4t2+n:E3 1.5,D5+n:D4 1,B4!+n:B3 1.5', 'r 1.5,G3- 4.5', 'B4!+n:B3 1,A4+n:A3 1,E4t2+n:E3 1.5,G4+n:G3 1,E4+n:E3 1.5', 'r 1.5,C4- 4.5',
          'B4!+n:B3 1,A4+n:A3 1,E4w+n:E3 4', 'r 1.5,D3- 1,r .5,D4- 1.5,A3- 1.5'),
          bars('r 6', 'r .5,f:D5° 1,r 1,n:B4° 2.5,f:A3_ .5,f:D4_ .5', 'r 6', 'r .5,f:G4° 1,r 1,n:E4° 2.5,f:D3_ .5,f:A3_ .5', 'r 6', 'r .5,f:D5° 2,f:B4° .5,r .5,f:A3_ .5,r 1,f:D4_ .5,f:>13-9 .5')],
        band: [bars('r 3,B4_ 3', '=B4_w 4.5,r 1.5', 'r 3,E5_ 3', '-D5_w 4.5,r 1.5', 'r 3,D5_ 3', '=D5_ 2,-A4_w 4')] },
      { name: 'next year', bpm: 156, mark: 'mf', lead: '12 12 12 12', place: ['0 0 0 1', '0 0 0 1'],      // and whole, together, without anybody else. F sharp leads home. Then two stars, far apart again: one on each bank
        one: bars('B4!+n:B3 1,A4+n:A3 1,E4t2 1,D5+n:D4 1,B4!+n:B3 1,A4+n:A3 1', 'G4+n:G3 3,E5^2@1.5 3', 'G4/B4/D5/G5! 6', 'n:G4° 6'),
        two: [bars('B3!+n:B4 1,A3 1,E3 1,D4 1,B3!+n:B4 1,A3 1', 'G3+n:D3 1.5,G4- 1.5,C4- 1.5,D4- 1.5', 'G3!+n:D3 1.5,D4 1.5,G4 1.5,B4 1.5', 'r 3,n:D5° 3'), 'r 1.5,f:D3_ .5,r 1.5,f:D3_ .5,r 1.5,f:D3_ .5|r 1,f:D4_ .5,r 1,f:D4_ .5,r 1,f:E4_ .5,r 1,f:B3_ .5|r 6|r 6'],
        band: [bars('r 6', 'r 3,A4_< 3', '-G4_w> 5,r 1', 'r 6')] },
    ],
  }), { dusk: [[0, 132]], across: [[0, 138], [48, 144]], river: [[0, 144]], magpies: [[0, 140], [48, 156]], meeting: [[0, 156]], sky: [[0, 156], [42, 156]], parting: [[0, 150], [24, 132], [36, 117]], 'next year': [[0, 114], [6, 102], [12, 90], [24, 78]] },
    [...wind('dusk', 2, 'mp'), ...wind('river', 47.5, 'mp').slice(0, 2), ['magpies', 0, 'f'], ['meeting', 30], ['sky', 6], ['sky', 18, 'mf'], ['sky', 30, 'f'], ['sky', 36, 'ff'], ['sky', 45.5, 'ff'],
      ['parting', 0], ['parting', 30, 'mp'], ...wind('parting', 35.5, 'mp').slice(0, 2), ['next year', 13]]);
}
