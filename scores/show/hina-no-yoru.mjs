// Hina no yoru 雛の夜, the night of the dolls. Task: a small tune climbs the seven steps of the doll stand, each time it begins one string higher, and at the top sit emperor and empress.
// The tune is one move of the hand: a hop onto the step (with a hole while both feet are in the air), then two steps and a bow. hop(3) begins on string 3, hop(4) one string higher; the bow ends on the string where the next hop begins.
// The second tune does the opposite: each phrase begins one string lower. It drops at its end, except the last time; and at the top it leaps up every time.
export const hook = ['first steps', 0, 8];
export const about = {
  title: 'Hina no yoru 雛の夜, the night of the dolls', by: 'Our own piece for two kotos, shakuhachi 1.6, shamisen and bass koto, written on 25 December 2026',
  about: 'At night the five musicians on the doll stand wake up and climb its seven steps to play for emperor and empress. The tune is one move of the hand that begins one string higher on every step. In the morning everybody sits in place again, with a perfectly straight face.',
  parts: {
    lamps: ['The lamps are out', 'The clock ticks and strikes two. One of the dolls blinks.'],
    'first steps': ['The first step', 'The singer hops onto it: a landing half a beat late, two steps, a bow. The shoulder drum falls into the gap.'],
    company: ['Company', 'Step two. The singer runs up three times, and each time somebody else lands: small drum, big drum, shakuhachi. They bow together and take steps three and four.'],
    fans: ['The fans', 'The tune of the two at the top, long, sinking and a little vain: each phrase begins one string lower and drops at its end, only the last one tosses its head. The listeners open their fans, right and left.'],
    corridor: ['Somebody in the corridor', 'Step five stops in the air. Footsteps come nearer and go away. The small drum was late; only the clock goes on.'],
    tiptoe: ['On tiptoe', 'Step five once more, with bare fingers.'],
    up: ['Up', 'Step six, bolder than before.'],
    top: ['The top step', 'Step seven, with all five. Then the tune of the two at the top over the hopping one, and where it always dropped it leaps up.'],
    'first light': ['First light', 'A rooster (the shakuhachi), the clock strikes, and they run down, two steps to a bar.'],
    places: ['In their places', 'The first step again, all in perfect order: the late landing is exactly on the beat, as if nothing had happened. A long bow, and the clock goes on.'],
  },
};
export default function ({ piece, bend, strings, flute, sangen, bass, bars, times, rests }) {
  const ONE = strings('E3 B3 C4 E4 F#4 G4 B4 C5 E5 F#5 G5 B5 D6'), TWO = strings('D3 E3 G3 A3 B3 C4 D4 E4 F#4 G4 B4 D5 E5');
  const hop = (s, on = '') => `s${s} 1,s${s + 3} .5,n:s${s + 2} .5,r .5,s${s + 4}${on} .5,r 1`, bow = (s, on = '') => `s${s + 3} 1,s${s + 3}${on} 1,r .5,n:s${s + 2} .5,s${s + 1} 1`;      // on: what the left hand does on the landing, and on the second step
  // the same with small quick steps before the hop, and one step struck again, upwards
  const HOP = (s, on = '') => `s${s} .5,f:s${s + 1}_ .25,f:s${s + 2}_ .25,s${s + 3} .5,n:s${s + 2} .5,r .5,s${s + 4}${on} .5,r 1`, BOW = (s, on = '') => `s${s + 3} 1,s${s + 3}${on} .5,f:s${s + 3}- .5,r .5,n:s${s + 2} .5,s${s + 1} 1`, RUN = 'E4 .5,f:F#4_ .25,f:G4_ .25,B4 .5,n:G4 .5,r 2';
  const DOWN = (...steps) => steps.map(s => `s${s} .25,f:s${s + 1}_ .25,f:s${s + 2}_ .5,s${s + 3} .5,n:s${s + 2} .5`).join(',');      // the hop without its landing: no time for that, and the feet trip
  const CLOCK = 'E5 1,B4p 1,E5 1,B4p 1', PON = 'B3^2~@.2';      // koto 2 is the clock, and the shoulder drum, whose tone slides up after the stroke
  return bend(piece({
    id: 'hina-no-yoru', title: 'Hina no yoru', scene: 'dolls', even: true, expressed: true, strings: ONE, second: TWO, taste: [1, 0, 7.9],
    players: [flute(.42, { lowest: 64 }), sangen(.9, strings('E3 B3 E4')), bass(.13, strings('C2 D2 E2 F#2 G2 A2 B2 C3 D3 E3 F#3 G3 A3 B3 C4 D4 E4'))],
    sections: [
      { name: 'lamps', bpm: 104, mark: 'mf', one: 'r 4|E3 2,E3 2|r .5,C5pt2 .5,r 1.5,C5p .5,n:C5p .5,r .5', two: bars(times(2, CLOCK), 'E5 1,B4p 1,E5 1,E4p 1'), band: [rests(3, 4), rests(3, 4), rests(3, 4)] },
      { name: 'first steps', bpm: 104, mark: 'mp', one: [bars(hop(3, 't1'), bow(3, 't2')), 'r 4|r 4'], two: bars(CLOCK, `E5 1,B4p 1,${PON} 1,B3_ .5,B3_ .5`), band: [rests(2, 4), rests(2, 4), rests(2, 4)] },
      { name: 'company', bpm: 104, mark: 'mp',
        one: [bars(RUN, RUN, RUN, BOW(4, 't1'), HOP(5, 't2'), BOW(5, 't2'), HOP(6, 't1'), BOW(6, 't2')), 'n:E3_ 1,r 3|n:E3_ 1,r 3|n:E3_ 1,r 3|n:E3_ 1,r 3|n:B3_ 1,r 3|r 4|n:C4_ 1,r 3|r 4'],
        two: [bars('E3! 1,B3_ 1,r 1,B3 .5,B3 .5', 'E3! 1,B3_ 1,r 1,B3 .5,B3 .5', 'E3! 1,B3_ 1,r 1,B3 .5,B3 .5', 'B4! 1,B4 1,r .5,G4 .5,F#4 1', 'D3! 1,C4_ 1,D4^2~@.2 1,D4_ .5,A3_ .5', 'G3! 1,C4_ 1,r 1,B3_ .5,D4_ .5', 'C4! 1,G4_ 1,r 1,E4_ .5,C4_ .5', 'C4! 1,C4 1,r .5,A3 .5,B3 1'),
          bars('r 4', 'r 4', 'r 4', `r 2,${PON} 1,r 1`, 'r 4', 'r 4', 'r 4', `r 2,${PON} 1,r 1`)],
        band: [bars('r 4', 'r 4', "r 1.5,E4! .5,/B4 .5,C6' .5,r 1", 'B5_ 1,-B5_ 1,r .5,G5_ .5,-F#5_ 1', 'F#5_ 1,-C6_ .5,-B5_ .5,r .5,E6_ .5,r 1', 'C6_ 1,-C6_ 1,r .5,B5_ .5,-G5_ 1', 'r 2.5,A5_ .5,r 1', 'C6_ 1,-C6_ 1,r .5,A5_ .5,-G5_ 1'),
          bars('r 2.5,C5x! .5,r 1', 'r 3,E4x .5,E4xu .5', 'r 3,E4x .5,E4xu .5', 'B4x 1,B4x 1,B4x! 1,r 1', 'r 1,A4x_ 1,r 1,A4x .5,A4xu .5', 'r 1,G4x_ 1,B4x! 1,r 1', 'r 1,G4x_ 1,r 1,E4x .5,E4xu .5', 'r 1,A4x_ 1,B4x! 1,r 1'),
          bars('r 4', 'r 2.5,C2x! .5,r 1', 'r 3,E2x 1', 'E2x 1,r 1,E2x! 1,r 1', 'D2x 1,r 3', 'G2x 1,r 3', 'C2x 1,r 1,C2x! 1,r 1', 'A2x 1,r 1,B2x_ 1,r 1')] },
      { name: 'fans', bpm: 104, mark: 'mp',
        one: [bars('C4/E4/G4/G5 2,F#5 .5,n:G5 .5,C5t2 1', 'B4w 4', 'F#5w 2,E5 .5,n:F#5 .5,B4t1 1', 'G4w 2,>1-12 1.5,r .5', 'C4/G4/E5w 2,C5 .5,n:E5 .5,G4t2 1', 'F#4w 4', 'C4/E4/C5w 2,B4 .5,n:C5 .5,F#5t1 1', 'E5w 4'),
          'r 1,n:E4_ .5,f:G4_ .5,r 2|r 1,n:G4_ .5,f:E4_ .5,r .5,f:G4_ .5,r 1|r 1,n:B4_ .5,f:F#4_ .5,r 2|r 4|r 1,n:G4_ .5,f:C4_ .5,r 2|r 2.5,n:B3_ .5,f:E4_ .5,f:B3_ .5|r 1,n:E4_ .5,f:C4_ .5,r 2|r 1,n:B4_ .5,f:G4_ .5,r 2'],
        two: bars('C4! 1,E4_ .5,G4_ .5,r 1,E4_ 1', 'B3! 1,D4_ 1,>1-13 1.5,r .5', 'A3! 1,D4_ .5,F#4_ .5,r 1,D4_ 1', 'G3! 1,D4 .5,B3 .5,r .5,G4 .5,r 1', 'E3! 1,C4_ .5,E4_ .5,r 1,E4_ 1', 'D3! 1,D4_ 1,>1-13 1.5,r .5', 'A3! 1,E4_ .5,C4_ .5,B3! 1,D4_ 1', 'E3! 1,B3_ 1,E4_ 1,B3_ 1'),
        band: [bars('r 4', 'r 2,D5^_ 2', '/A5_> 3,r 1', 'r 1,B5^w_ 3', '/C6_> 3,r 1', 'r 1,A5^_ 3', '=A5 1.5,r .5,B5^_ 2', '=B5w> 4'),
          bars('r 1,E4x_ 1,r 1,E4x_ 1', 'r 2,D4x_ .5,D4xu_ .5,G4x_ 1', 'r 1,D4x_ 1,r 1,D4x_ 1', 'r 2,D4x_ .5,D4xu_ .5,G4x_ 1', 'r 1,E4x_ 1,r 1,E4x_ 1', 'r 2,D4x_ .5,D4xu_ .5,A4x_ 1', 'r 1,E4x_ 1,r 1,D4x_ 1', 'r 1,B3x_ 1,r 1,B3x_ 1'),
          bars('C3_ 4', 'B2_ 4', 'A2_ 4', 'G2_ 4', 'E2_ 4', 'D2_ 4', 'A2_ 2,B2p 2', 'E2_ 2,E2p_ 2')] },
      { name: 'corridor', bpm: 104, one: bars('B4 1,F#5 .5,n:E5 .5,r 2', 'E3_ 2,B3! 2', 'E3 2,B3_ 2', 'r 4'), two: bars('E3_ 1,B3_ 1,E5 1,B4p 1', times(3, CLOCK)),
        band: [bars('=B5 2,r 2', 'r 4', 'r 4', 'r 2,B4_ .5,/E4_> 1,r .5'), bars('r 1,B3x_ 1,r .5,E4x_ .5,r 1', 'r 4', 'r 4', 'r 4'), bars('E2p 2,E2x_ 2', 'E2x 2,E2x!+B2x_ 2', 'E2x 2,E2x_ 2', 'E2p_ 4')] },
      { name: 'tiptoe', bpm: 104, mark: 'p', one: bars('B4p 1,F#5p .5,n:E5p .5,r .5,G5p .5,r 1', 'F#5p 1,F#5p 1,r .5,n:E5p .5,C5p 1'), two: bars('E3p 1,B3p 1,E4p 1,B3p 1', 'B3p 1,D4p 1,B3p 1,A3p 1'),
        band: [bars('r 2.5,G5_. .5,r 1', 'r 4'), bars('r 2,E4x_ 1,r 1', 'r 2,B3x_ 1,r 1'), bars('r 4', 'r 4')] },
      { name: 'up', bpm: 104, mark: 'mp', one: [bars(HOP(8), BOW(8)), 'n:C4_ 1,r 3|r 4'], two: bars('A3! 1,E4_ 1,C4 1,E4_ .5,E4_ .5', 'B3! 1,E4 1,>1-13 2'),
        band: [bars('r 2.5,B5_< 1.5', '=B5 2,r 1,E4 .5,/B4 .5'), bars('r 1,E4x_ 1,E4x_ 1,E4x_ .5,E4xu_ .5', 'B3x .5,B3xu .5,B3x .5,B3xu .5,B3x! .5,B3xu .5,B3x! .5,B3xu .5'), bars('A2x_ 1,r 1,A2x 1,r 1', 'B2x_ 1,r 1,*E2 2')] },
      { name: 'top', bpm: 104, mark: 'ff',
        one: [bars('E4/B4/E5 .5,f:F#5_ .25,f:G5_ .25,B5+n:B4 .5,n:G5 .5,r .5,D6+n:G5 .5,r 1', 'B5+n:B4 1,B5+n:B4 .5,f:B5- .5,r .5,n:G5 .5,F#5+n:F#4 1', 'G5+n:G4 2,F#5 .5,n:G5 .5,D6 1', 'B5+n:B4 4', 'F#5w 2,E5 .5,n:F#5 .5,B5+n:B4 1', 'G5+n:G4 2,>1-12 1.5,r .5', 'E5w 2,C5 .5,n:E5 .5,G5+n:G4 1', 'F#5w+n:F#4 4', 'C5w 2,B4 .5,n:C5 .5,F#5t1 1', 'E5+n:E4 2,E3! 2'),
          'r 4|r 4|r 1,f:E5_ .5,f:C5_ .5,r 2|r 1,n:G4_ .5,f:E4_ .5,r .5,f:B4_ .5,r 1|r 1,f:B4_ .5,f:F#4_ .5,r 2|r 4|r 1,f:G4_ .5,f:E4_ .5,r 2|r 1,n:B4_ .5,f:F#4_ .5,r .5,f:B4_ .5,r 1|r 1,f:E4_ .5,f:C4_ .5,r 2|r 4'],
        two: bars('E4! 1,B4 .5,G4 .5,r .5,D5 .5,r 1', 'B4! 1,B4 1,r .5,G4 .5,F#4 1', 'C4! 1,G4 .5,E4 .5,r 1,G4 1', 'D4! 1,B4! .5,G4 .5,r .5,D5! .5,r 1', 'A3! 1,F#4 .5,D4 .5,r 1,D4 1', 'B4! 1,B4! 1,r .5,G4! .5,D4 1', 'E3! 1,G4 .5,E4 .5,r 1,E4 1', 'D4! 1,F#4! .5,A3 .5,r .5,D5! .5,r 1', 'A3! 1,E4 .5,C4 .5,B3! 1,D4 1', 'G4! 1,G4! 1,r .5,F#4! .5,E4 1'),
        band: [bars('E5! 1,-B5 .5,-G5 .5,r .5,D6 .5,r 1', 'B5 1,-B5 1,r .5,G5 .5,-F#5 1', 'G5 2,-F#5 .5,-G5 .5,/D6 1', '-B5w 3,r 1', 'F#5 2,-E5 .5,-F#5 .5,-B5 1', '-G5w 3,r 1', 'E5 2,-C5 .5,-E5 .5,-G5 1', '-F#5w 3,r 1', 'A5 2,-B5 2', '=B5w 2.5,r 1.5'),
          bars('E4x! 1,r 1,E4x! 1,E4x! .5,E4xu! .5', 'r 1,D4x! 1,D4x! 1,D4x! .5,D4xu! .5', 'E4x! 1,E4x! .5,E4xu! .5,r 1,G4x! 1', 'D4x! 1,r 1,D4x! 1,D4x! .5,D4xu! .5', 'D4x! 1,D4x! .5,D4xu! .5,r 1,D4x! 1', 'D4x! 1,r 1,D4x! 1,D4x! .5,D4xu! .5', 'E4x! 1,E4x! .5,E4xu! .5,r 1,E4x! 1', 'D4x! 1,r 1,D4x! 1,D4x! .5,D4xu! .5', 'E4x! 1,E4x! .5,E4xu! .5,r 1,D4x! 1', 'E4x! 1,r 1,E4x! 1,E4x! .5,E4xu! .5'),
          bars('E2!+E3 2,E2x! 2', 'D2x! 2,D2x! 2', 'C2! 4', 'B2x_ 2,B2x_ 2', 'A2! 4', 'G2x! 2,G2x 2', 'E2! 4', 'D2! 2,D2x! 2', 'A2! 2,B2_ 2', 'E2x! 2,E2! 2')] },
      { name: 'first light', bpm: 104, mark: 'mf', one: bars(DOWN(9, 8), DOWN(7, 6), DOWN(5, 4)),
        two: 'E3! .5,B3_ .5,E4_ .5,B3_ .5,C4! .5,B3_ .5,E4_ .5,B3_ .5|B3! .5,G4_ .5,D4_ .5,B3_ .5,G3! .5,G4_ .5,E4_ .5,G4_ .5|D3! .5,D4_ .5,C4_ .5,D4_ .5,E3! .5,G3_ .5,B3_ .5,E4_ .5',
        band: [bars('B5_. .25,B5_. .25,E6_ .5,/B5_ 1,r 2', 'r 4', "r 2,B5_. .25,B5_. .25,E6_ .5,/B5_> 1"), bars('E4x .5,E4xu_ .5,E4x_ .5,E4xu_ .5,E4x .5,B3x_ .5,E4x_ .5,B3x_ .5', 'B3x .5,B3xu_ .5,B3x_ .5,B3xu_ .5,E4x .5,E4xu_ .5,E4x_ .5,E4xu_ .5', 'D4x .5,D4xu_ .5,E4x_ .5,D4x_ .5,E4x .5,E4xu_ .5,E4x_ .5,E4xu_ .5'), bars('E2x 2,C3x 2', 'B2x_ 2,G2x 2', 'F#2x 2,E2x 2')] },
      { name: 'places', bpm: 104, mark: 'mf', one: ['C4 1,G4 .5,n:F#4 .5,B4 2|G4 1,G4 1,F#4 1,E4 1|G4v1 2,F#4w 2|E3/B3/E4 4|r 4', 'r 4|r 4|r 4|r 4|n:E4° 4'],
        two: bars('C4 1,G4 .5,F#4 .5,B4 2', 'G4 1,G4 1,F#4 1,E4 1', 'E3+B3 1,E4_ 1,B3! 1,D4_ 1', 'E3+B3! 1,E5 1,B4p 1,E5 1', 'r 4'),
        band: [bars('C5_ 1,G5_ .5,-F#5_ .5,B5_ 2', 'G5_ 1,G5_ 1,F#5_ 1,E5_ 1', 'G5 2,-F#5 2', 'B5w 2,-E5> 2', 'r 4'), bars('C4 1,G4 .5,F#4 .5,B4 2', 'G4 1,G4 1,F#4 1,E4 1', 'E4 2,B3 2', 'E3+B3 4', 'r 4'), bars('C2+C3 1,G3 .5,F#3 .5,B3 2', 'G3 1,G3 1,F#3 1,E3 1', 'E2 2,B2_ 2', 'E2+B2_ 4', 'r 4')] },
    ],
  }), { lamps: [[0, 96]], 'first steps': [[0, 96], [8, 97]], company: [[0, 97], [32, 101]], fans: [[0, 101], [8, 98], [32, 97]], corridor: [[0, 97], [4, 96], [16, 96]], tiptoe: [[0, 96]], up: [[0, 97], [8, 103]], top: [[0, 103], [8, 104], [36, 104], [40, 103]], 'first light': [[0, 104], [8, 104], [12, 100]], places: [[0, 98], [4, 93], [8, 84], [12, 70], [16, 64], [20, 64]] },
  [['company', 0], ['company', 16, 'mf'], ['company', 31, 'mf'], ['fans', 28], ['corridor', 0, 'p'], ['corridor', 15, 'p'], ['up', 0], ['up', 7.5, 'mf'], ['top', 0], ['top', 16, 'f'], ['top', 38, 'f'], ['first light', 4]]);
}
