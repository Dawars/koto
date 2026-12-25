// Hanabi, fireworks over the river. Task: every phrase shoots up, waits, and bursts; the crowd answers with two short calls and a long falling one.
// The shell overshoots a little, sinks back and hangs there in the dark (G C B flat). A moment of nothing. Then it bursts half a tone brighter, on B, just before the beat; the boom comes a beat after the light: that is the hook. The second shell does the same a third higher (C sharp, D), the third higher still (F sharp, G): each time minor in the dark and major when it bursts. The last one of all bursts an octave above the first.
// Its way up is two strings on and one back. The sparks come down the other way round, two back and one on, and the second tune is made of the same chain, only slower.
// Two makers, two kotos: one shoots and the other calls, and then they change. Two calls: Tama-ya (high high low), which the shakuhachi shadows, and Kagi-ya (low high low), which the shamisen shadows, mostly where the drum has doko DON.
// Swung 4/4: a bar is 6, a beat 1.5, a pair of quavers 1 and .5. The drum of the summer dance goes through under everything: DON, doko DON.
export const hook = ['shells', 0, 6];
export const about = {
  title: 'Hanabi 花火, fireworks', by: 'Our own piece for two kotos, shakuhachi, shamisen and bass koto, written on 25 December 2026',
  about: 'A summer night at the river. Every phrase shoots up, waits, and bursts half a tone brighter than the dark note where it hung; the crowd calls the names of the two old firework makers, Tama-ya and Kagi-ya. Under everything the drum of the summer dance goes on.',
  parts: {
    dusk: ['It gets dark', 'The drum of the dance, far away. Koto 1 lights the first one: a slide up, a wait, a small light. Koto 2 calls to it, lights its own, and koto 1 calls back.'],
    shells: ['Three shells', 'The tune, and two makers: koto 1 shoots, koto 2 calls Tama-ya; koto 2 shoots, koto 1 calls Kagi-ya. Each shell bursts higher, on B, D and G; while it hangs, the left hand pushes the string half a tone up. The sparks fall through both kotos.'],
    river: ['On the river', 'The second tune: sparks that sink two strings and come back one. Koto 2 has it first, low, and koto 1 is its reflection. Then koto 1 turns it round, climbs to the high B flat and comes home through B.'],
    makers: ['The other maker', 'The makers change places: koto 2 shoots, koto 1, koto 2. Whoever waits is the crowd and dances with the bare finger. The sparks go to and fro between them, and both clap.'],
    lanterns: ['Lanterns', 'The tune of the river for everybody. Koto 2 answers each link; from the middle on both sing it, an octave apart, up to the high B flat.'],
    series: ['The quick series', 'A shell in every bar, koto 1, koto 2, koto 1, and sparks in threes. Then only the calls, one koto across the other, until everybody shouts together.'],
    look: ['Look up', 'Koto 1 shoots once more, and it hangs. A long roll of koto 2 grows under it.'],
    willow: ['The golden willow', 'The largest chord falls in; the highest string sounds here for the only time. The second tune sinks, first in koto 1, then in koto 2. The last sparks go from koto to koto, the last chord lights up once more under the left hand, and four sparks are left.'],
  },
};
export default function ({ piece: build, phrased, bend, strings, flute, sangen, bass, bars, rests }) {
  // two fingers that a phone can hold, and how the lines are shaped (phrased in ../../docs/shows.js); the values are Codex's
  const piece = score => phrased(build(score), {
    grips: [{ '3/5': 11, '7/5': 1, '6/4': 10, '10/8': 2, '9/11': 5, '10/12': 6, '12/10': 4 }, { '6/8': 2, '10/8': 13, '9/7': 1, '5/7': 1, '7/5': 11, '8/10': 4, '8/6': 12, '2/3': 9 }],
    sway: [4.95, 16], breath: [165, 25],
    arcs: { shells: [.35, -.35, .6, -.5, .85, -.3, 1.1, -.6], makers: [.7, -.4, .8, -.4, 1, -.3, 1.35, -.6], look: [.3, .85], willow: [1.3, .75, .3, .8, .2, .45, -.35, -1.2] },
    under: { 'shells 6': -1.7, 'river 4': -1.8, 'lanterns 4': -1.6, 'look 1': -1.7 }, trim: { shakuhachi: 1.35 }, balance: { shakuhachi: { 'shells 6': -2.3, 'river 7': -1.9 }, bass: { 'lanterns 4': -1.5, 'look 1': -3.4 }, shamisen: { 'river 4': -2 } }, most: (n, part, k) => !k && part === 'willow' && n.tech === 'tremolo' ? .45 : 1,
  });
  const ONE = strings('G3 C4 D4 F4 G4 A#4 B4 C5 D5 F5 G5 A#5 B5'), TWO = strings('F3 G3 A#3 B3 C4 D4 F4 G4 A#4 B4 C5 D5 G5');      // both have B flat and B side by side, twice, so both can shoot. Koto 1 is the higher maker; its last string, the high B, is plucked once, for the last and largest shell
  // ---- the dance: bass koto (stopped, as a drum), shamisen ----
  const drum = (a, b) => `${a}x! 1,r 2,${b}x_ 1,${b}x_ .5,${a}x 1.5`, far = (a, b) => `${a}x_ 1.5,${b}x_ 1.5,${b}x_ 1,${b}x_ .5,${a}x_ 1.5`, boom = (a, b, next = a) => `r 1.5,${a}+${b}! 3,${next}x 1.5`;
  const walk = (a, b) => `${a}! 1.5,${b}h_ 1,${a}u_ .5,${b} 1,${b}u_ .5,${a} 1.5`, trip = (a, b) => `${a} 1,${a}u_ .5,${b}_ 1,${b}u_ .5,${a}_ 1,${a}u_ .5,${b}_ 1,${b}u_ .5`, run = (a, b) => `${a}! 1,${a}u_ .5,${b} 1,${b}u_ .5,${a}! 1,${a}u_ .5,${b} 1,${b}u_ .5`, kagi = (a, b, low, high) => `${a} 1.5,${b}_ 1.5,${low} 1,${high} .5,${low} 1.5`;
  const tama = (high, low) => `r 1.5,${high} 1,-${high} .5,/${low}w 3`, WHISTLE = ['r 1,G4 .5,/A#4< 3.5,r 1', 'r 1,D5 .5,-C5 1.5,/C#5< 2,r 1', 'r 1,G5_ .5,-F5_ 1.5,/F#5_< 2,r 1'], CRY = ['r 1,G4 .5,/A#4< 4,-B4 .5', 'r 1,D5 .5,-C5 1.5,/C#5< 2.5,-D5 .5', 'r 1,G5_ .5,-F5_ 1.5,/F#5_< 2.5,-G5 .5'];
  // ---- the tunes ---- UP: the three shells as koto 1 shoots them; OVER: the same three in koto 2, an octave lower where its strings end, the first and the last sound doubled
  const UP = ['G4 1,f:C5 .5,A#4w 4,G3/D4/B4!+n:G4 .5', 'F4 1,f:D5 .5,C5^1@1.5 4,D4/F4/D5!+n:A#4 .5', 'C4 1,f:G5 .5,F5^1@1.5 4,G4/D5/G5!+n:A#4 .5'], OVER = ['G4+n:G3 1,f:C5 .5,A#4w+n:A#3 4,G3/D4/B4!+n:G4 .5', 'F4+n:F3 1,f:D5 .5,C4^1@1.5 4,F3/A#3/D5!+n:A#4 .5', 'C4 1,f:G5 .5,F4^1@1.5 4,G3/A#3/G5!+n:G4 .5'];
  // the calls: Tama-ya is high high low, Kagi-ya low high low
  const TAMA = ['r 1.5,D5+n:G4 1,f:D5 .5,B4w+n:G4 3', 'r 1.5,A#5+n:A#4 1,f:A#5 .5,G5+n:G4 3'], KAGI = 'r 1.5,D5t3+n:F4 1,f:F5 .5,D5w+n:A#4 3', TAMA2 = ['r 1.5,D5+n:D4 1,f:D5 .5,B4w+n:B3 3', 'r 1.5,A#4t2+n:A#3 1,f:A#4 .5,G4w+n:G3 3'], KAGI2 = 'r 1.5,A#4t2+n:A#3 1,f:D5 .5,A#4w+n:F4 3';
  const SPARKS = 'G5+n:G4 1,f:D5 .5,F5+n:F4 1,f:C5 .5,D5+n:D4 1,f:A#4 .5,C5+n:C4 1,f:G4 .5', SPARKS2 = 'G4t2 1,f:D4 .5,F4 1,f:C4 .5,D4 1,f:A#3 .5,C4 1,f:G3 .5';
  return bend(piece({
    id: 'hanabi', title: 'Hanabi', scene: 'fireworks', both: true, even: true, expressed: true, strings: ONE, second: TWO, bar: 6, taste: [1, 24, 47.9],
    players: [flute(.46), sangen(1.35, strings('D3 G3 D4')), bass(.075, strings('C2 D2 D#2 F2 G2 A#2 B2 C3 D3 D#3 F3 G3 A#3 B3 C4 D4 F4'))],
    sections: [
      { name: 'dusk', bpm: 168, mark: 'p', lead: '1 2 2 1',
        one: ['>1-6 3,r 2.5,B4 .5|r 1.5,G3- 1.5,D4- 3|G3- 3,D4- 1.5,D4- 1.5|r 1.5,B4+n:G4 1,f:D5 .5,B4w+n:G4 3', 'r 6|r 3,n:G4_ 3|r 3,n:G4_ 1.5,n:G4_ 1.5|r 6'],
        two: ['G3- 3,D4- 3|r 1.5,D5 1,f:D5 .5,B4w 3|>1-9 3,r 2.5,B4!+n:B3 .5|r 1.5,G3- 3,D4- 1.5', 'r 3,n:G4_ 3|n:G3_ 6|r 6|r 1.5,n:*G4 2.7,r 1.8'],
        band: ['r 3,A#4_< 2.5,r .5|r 6|r 3,A#4_< 2.5,r .5|r 6',
          `r 6|r 6|G3_ 1.5,D4h_ 1.5,G3_ 1,G3u_ .5,D4_ 1.5|G3_ 1.5,B3 1,D4 .5,B3 3`,
          bars(far('G2', 'D3'), 'G2x_ 1.5,D3x_ 1.5,G2x_ 3', far('G2', 'D3'), 'r 1.5,G2+D3_ 3,G2x_ 1.5')] },
      { name: 'shells', bpm: 168, mark: 'mf', lead: '1 2 2 1 1 2 12 12',
        one: [bars(UP[0], 'r 3,G4- 3', 'D4- 1.5,F4- 1.5,A#4- 2.5,r .5', KAGI, UP[2], 'r 3,G4- 3', SPARKS, 'A#4t2 1,f:F4 .5,G4w+n:G3 4.5'),
          bars('r 6', 'r 3,n:*G5 2.8,r .2', 'r 3,n:F4_ 1.5,r 1.5', 'r 6', 'r 6', 'r 3,n:*A#5 2.8,r .2', 'r 6', 'r 6')],
        two: [bars('G3- 1.5,D4- 3,D4- 1.5', TAMA2[0], OVER[1], 'r 3,A#3- 3', 'G3- 1.5,A#3- 1.5,D4- 3', TAMA2[1], SPARKS2, 'A#3 1,f:F3 .5,G3 3,D4 1,f:F4 .5'),
          bars('r 1.5,n:G4_ 1.5,r 1.5,n:G3_ 1.5', 'n:G3_ 6', 'r 6', 'r 3,n:*D4 2.8,r .2', 'r 6', 'r 6', 'r 6', 'r 6')],
        band: [bars(WHISTLE[0], tama('D5', 'B4'), WHISTLE[1], 'r 3,F5 1,-F5 .5,/D5 1.5', WHISTLE[2], tama('A#5', 'G5'), 'r 6', 'r 1.5,D5_w 3,r 1.5'),
          bars(walk('G3', 'D4'), kagi('G3', 'D4', 'B3', 'D4'), walk('A#3', 'F4'), 'A#3 1.5,D4! 1,F4! .5,D4! 3', walk('D#3', 'A#3'), kagi('D#3', 'A#3', 'G4', 'A#4'), 'D#3! 1,G3_ .5,A#3 1,G3_ .5,F3! 1,F3u_ .5,C4 1,C4u_ .5', walk('G3', 'D4')),
          bars(drum('G2', 'D3'), boom('G2', 'D3'), drum('A#2', 'F3'), boom('A#2', 'F3', 'D3'), drum('D#2', 'A#2'), boom('D#2', 'A#2'), 'D#2x! 1.5,A#2x_ 1.5,F2x! 1.5,F3x_ 1.5', 'G2! 3,D3x_ 1,D3x_ .5,G2x 1.5')] },
      { name: 'river', bpm: 168, mark: 'mp', lead: '2 2 2 2/1 1 1 1 1', place: ['1 1 1 1 0', '0 0 0 0 .6'],
        one: ['r 3,G5- 1,f:D5_ .5,F5- 1.5|r 3,F5- 1,f:D5_ .5,C5- 1.5|D5- 3,A#4- 1.5,F4- 1.5|G4- 4.5,D5 1,f:F5 .5|G5+n:G4 1.5,D5t3 1,F5w+n:A#4 3.5|C5t2 1,f:F5 .5,D5 1,f:G5 .5,F5 1,A#5+n:A#4 2|r 1.5,G5+n:G4 1,f:F5 .5,D5w 1.5,C5t2 1,f:D5 .5|B4t1 1.5,G4w+n:G3 4.5',
          'n:A#4_ 1.5,n:D5_ 1.5,r 3|n:C5_ 1.5,n:F4_ 1.5,r 3|r 1.5,n:G4_ 1.5,n:D4_ 1.5,r 1.5|r 1.5,n:B4_ 1.5,n:D4_ 1.5,r 1.5|r 4.5,n:A#4_ 1.5|r 6|r 6|r 3,n:D4_ 1,f:G4_ .5,n:B4_ 1.5'],
        two: ['G4 1.5,D4 1,F4w 3.5|F4t2 1.5,C4 1,D4w 2,C4 1,f:D4 .5|D4t3 1,f:A#3 .5,C4t2 1,f:G3 .5,A#3 1.5,F3 1.5|G3 4.5,D4- 1.5|G3- 3,G4- 1,f:D4_ .5,F4- 1.5|F3- 1.5,D4- 1.5,F4- 1.5,D4- 1.5|G4- 1,f:D4_ .5,A#3- 1.5,D4- 1.5,G4- 1.5|G3- 1.5,D4- 1.5,>10-2 3',
          'n:G3_ 3,f:A#3_ 3|n:F3_ 3,f:F3_ 3|r 6|r 1.5,n:D4_ 1.5,n:B3_ 1.5,r 1.5|r 1.5,n:A#3_ 1.5,r 3|r 1,f:C4_ .5,r 1,f:A#3_ .5,r 3|r 6|r 6'],
        band: ['r 6|r 6|r 6|r 6|r 6|r 4,A#5_< 2|=A#5 1.5,-G5_ 4,r .5|/B4_w 4.5,r 1.5',
          'D#3 1.5,A#3h_ 1.5,G3 1,G3u_ .5,A#3_ 1.5|F3 1.5,C4h_ 1.5,F3 1,F3u_ .5,C4_ 1.5|G3 1.5,C4_ 1.5,A#3 1.5,F3_ 1.5|G3 1.5,D4h_ 1.5,G3 1,G3u_ .5,D4_ 1.5|D#3 1.5,A#3h_ 1.5,G3 1,G3u_ .5,A#3_ 1.5|F3 1.5,A#3 1.5,C4 1.5,D4 1.5|D#3 1.5,A#3_ 1.5,D3 1,D3u_ .5,G3_ 1.5|G3 1.5,D4h_ 1.5,B3 1,B3u_ .5,G3_ 1.5',
          'D#2_ 3,A#2p! 3|F2_ 3,C3p! 3|G2_ 3,A#2p! 1.5,F2p! 1.5|G2_ 3,D3p! 3|D#2_ 3,A#2p! 3|F2_ 1.5,A#2_ 1.5,C3_ 1.5,D3_ 1.5|D#2_ 3,D2_ 3|G2_ 3,D3p! 3'] },
      { name: 'makers', place: ['.9 -.15 .1 .85 .85 -.15 .25 0', '-.15 .85 .85 .1 -.15 .85 .25 0'], bpm: 168, mark: 'mf', lead: '2 1 1 2 2 1 12 12',
        one: [bars('r 1.5,G5p- 1.5,D5p- 1,f:D5p_ .5,D5p- 1.5', TAMA[0], UP[1], 'f:F5_ .5,f:D5_ .5,f:A#4_ .5,F4- 1.5,D4- 3', 'r 1.5,D5p- 1.5,A#5p- 1,f:A#5p_ .5,A#5p- 1.5', TAMA[1], 'G5!+n:G4 1,f:D5 .5,r 1.5,D5!+n:D4 1,f:A#4 .5,r 1.5', 'A#4t2 1,f:F4 .5,G4+n:G3 1.5,D5!+n:G4 1,f:D5! .5,D5!+n:G4 1.5')],
        two: [bars(OVER[0], 'f:G5_ .5,f:D5_ .5,f:B4_ .5,G4- 1.5,G3- 3', 'r 1.5,F4p- 1.5,A#4p- 1,f:A#4p_ .5,F4p- 1.5', KAGI2, OVER[2], 'f:G5_ .5,f:D5_ .5,f:A#4_ .5,G4- 1.5,A#3- 3', 'r 1.5,F4! 1,f:C4 .5,r 1.5,C4! 1,f:G3 .5', 'A#3 1,f:F3 .5,G3 1.5,D5!+n:G4 1,f:D5! .5,D5!+n:G4 1.5')],
        band: [bars(CRY[0], tama('D5', 'B4'), CRY[1], tama('F5', 'D5'), CRY[2], tama('A#5', 'G5'), 'r 6', 'r 1.5,D5_ 1.5,r 3'),
          bars(trip('G3', 'D4'), kagi('G3', 'D4', 'B3', 'D4'), trip('A#3', 'F4'), kagi('A#3', 'F4', 'D4', 'F4'), trip('D#3', 'A#3'), kagi('D#3', 'A#3', 'G4', 'A#4'), 'D#3! 1,G3_ .5,A#3 1,G3_ .5,F3! 1,F3u_ .5,C4 1,C4u_ .5', 'G3! 1.5,D4 1.5,D4x! 1,D4x! .5,D4x! 1.5'),
          bars(drum('G2', 'D3'), boom('G2', 'D3'), drum('A#2', 'F3'), boom('A#2', 'F3', 'D3'), drum('D#2', 'A#2'), boom('D#2', 'A#2'), 'D#2x! 1.5,A#2x_ 1.5,F2x! 1.5,F3x_ 1.5', 'G2! 3,G2x! 1,G2x! .5,G2x! 1.5')] },
      { name: 'lanterns', place: ['.4 .35 .3 .25/.8 .5 .35 .15 0', '.95 .9 .3 .8/.25 .5 .35 .15 0'], bpm: 168, mark: 'f', lead: '1 1 12 1/2 12 12 12 12',
        one: ['A#4/D5/G5!+n:A#4 1.5,D5+n:F4 1,F5w+n:A#4 3.5|F5+n:C5 1.5,C5+n:F4 1,D5w+n:A#4 3.5|D5+n:D4 1,f:A#4 .5,C5+n:C4 1,f:G4 .5,A#4t2+n:D4 1.5,F4 1.5|G4w+n:G3 4.5,D5 1,f:F5 .5|G5!+n:A#4 1.5,D5+n:F4 1,F5w+n:A#4 3.5|C5+n:F4 1,f:F5 .5,D5+n:A#4 1,f:G5 .5,F5+n:C5 1,A#5!+n:D5 2|r 1.5,G5+n:A#4 1,f:D5 .5,F5w+n:C5 3|D5/G5!+n:G4 3,>12-1 3',
          'r 3.5,f:*D5+G5 2.5|r 3.5,f:*F5+A#5 2.5|r 6|r 1.5,n:D4_ 1.5,r 3|r 3.5,f:*D5+G5 2.5|r 6|r 6|r 6'],
        two: ['G3 1.5,A#3 1.5,G4! 1,f:D4 .5,F4t2! 1.5|F3 1.5,C4 1.5,F4! 1,f:C4 .5,D4t3! 1.5|D4! 1,f:A#3 .5,C4t2! 1,f:G3 .5,A#3! 1.5,F3 1.5|G3! 1.5,D4 1.5,B4!+n:B3 1,f:D5! .5,B4!+n:B3 1.5|G4! 1.5,D4 1,F4w! 3.5|C4! 1,f:F4 .5,D4! 1,f:G4 .5,F4! 1,A#4w! 2|r 1.5,G4! 1,f:D4 .5,F4w! 3|G3/D4/B4! 1.5,G4 1.5,D4 1.5,G3 1.5',
          'r 1.5,f:D4_ 1.5,r 1.5,n:A#3_ 1.5|r 1.5,f:F4_ 1.5,r 1.5,n:F3_ 1.5|r 6|r 1.5,n:G4_ 1.5,r 3|n:A#3_ 1.5,r 3,n:G3_ 1.5|n:F3_ 1.5,n:A#3_ 1.5,n:C4_ 3|n:G3_ 1.5,n:A#3_ 1.5,n:F3_ 1.5,f:C4_ 1.5|r 6'],
        band: ['r 6|r 6|r 6|r 1.5,D5_ 1,-D5_ .5,/B4_w 2.5,r .5|r 6|r 4,A#5_< 2|=A#5_ 3,-C6_ 3|-D6_w 4.5,r 1.5',
          bars('D#3! 1,D#3u_ .5,A#3 1,A#3u_ .5,G3! 1,G3u_ .5,A#3 1,A#3u_ .5', 'F3! 1,F3u_ .5,C4 1,F3u_ .5,F3! 1,F3u_ .5,A#3 1,A#3u_ .5', 'G3! 1,G3u_ .5,C4 1,C4u_ .5,A#3! 1,A#3u_ .5,F3 1,F3u_ .5', kagi('G3!', 'D4', 'B3', 'D4'), 'D#3! 1,D#3u_ .5,A#3 1,A#3u_ .5,G3! 1,G3u_ .5,A#3 1,A#3u_ .5', 'F3! 1,F3u_ .5,A#3 1,A#3u_ .5,C4! 1,D4_ .5,D4 1,D4u_ .5', 'D#3! 1,D#3u_ .5,A#3 1,A#3u_ .5,F3! 1,F3u_ .5,C4 1,C4u_ .5', 'G3+D4! 1.5,G3u_ 1.5,D4 1,D4u_ .5,G3 1.5'),
          'D#2! 3,A#2x_ 1,A#2x_ .5,A#2x 1.5|F2! 3,C3x_ 1,C3x_ .5,F2x 1.5|G2! 1.5,C3 1.5,A#2 1.5,F2 1.5|G2! 3,D3x_ 1,D3x_ .5,G2x 1.5|D#2! 3,A#2x_ 1,A#2x_ .5,A#2x 1.5|F2! 1.5,A#2 1.5,C3 1.5,D3 1.5|D#2! 3,F2! 3|G2+D3! 3,D3x_ 1,D3x_ .5,G2x 1.5'] },
      { name: 'series', bpm: 168, mark: 'f', lead: '1 2 1 12 1/2 1/2 12 12',
        one: ['G4! .5,f:A#4 .5,f:C5 .5,A#4 2.5,G3/D4/B4!+n:G4 2|D4- 1.5,F4- 2.5,D4/F4/A#4!+n:D5 2|C4! .5,f:A#4 .5,f:G5 .5,F5^1@1 2.5,G4/D5/G5!+n:A#4 2|G5!+n:G4 .5,f:D5 .5,f:F5 .5,F5+n:F4 .5,f:C5 .5,f:D5 .5,D5+n:D4 .5,f:A#4 .5,f:C5 .5,C5+n:C4 .5,f:G4 .5,f:A#4 .5|G3/D4/D5!+n:G4 1,f:D5! .5,G3/D4/B4!+n:G4 1.5,~G3 1 1,~G3 1 1,~G3 1 1|D4/F4/F5!+n:A#4 1,f:F5! .5,D4/F4/D5!+n:A#4 1.5,~G3 1 1,~G3 1 1,~G3 1 1|D4/G4/A#5!+n:A#4 1,f:A#5! .5,D4/A#4/G5!+n:G4 1.5,D4/G4/A#5!+n:A#4 1,f:A#5! .5,D4/A#4/G5!+n:G4 1.5|D4/F4/A#4/A#5!+n:F5 1.5,D4/F4/A#4/A#5!+n:F5 1.5,>1-12 3', rests(8, 6)],
        two: ['G3- 1.5,D4- 2.5,G3/D4/G4!+n:B4 2|F4! .5,f:A#4 .5,f:D5 .5,C4^1@1 2.5,F3/A#3/D5!+n:D4 2|G3- 1.5,A#3- 2.5,A#3/D4/G4!+n:G5 2|G4! .5,f:D4 .5,f:F4 .5,F4! .5,f:C4 .5,f:D4 .5,D4! .5,f:A#3 .5,f:C4 .5,C4! .5,f:G3 .5,f:A#3 .5|G3- 1.5,G4- 1.5,B4!+n:B3 1,f:D5!+f:D4 .5,B4!+n:B3 1.5|A#3- 1.5,F4- 1.5,D5!+n:D4 1,f:F4! .5,D5!+n:D4 1.5|G3 1.5,D4 1.5,G4!+n:G3 1,f:A#4! .5,G5!+n:G4 1.5|F4/A#4/D5! 1.5,F4/A#4/D5! 1.5,>13-1 3', bars('r 1.5,n:G4_ 2.5,r 2', 'r 6', 'r 6', 'r 6', 'n:D4_ 1.5,n:D4_ 1.5,r 3', 'n:D4_ 1.5,n:A#3_ 1.5,r 3', 'n:A#3_ 1.5,n:G4_ 1.5,r 3', 'r 6')],
        band: ['r 1,G4 .5,/A#4< 2.5,-B4 1.5,r .5|r 1,D5 .5,-C5 1,/C#5< 1.5,-D5 1.5,r .5|r 1,G5 .5,-F5 1,/F#5< 1.5,-G5 1.5,r .5|r 6|D5 1,-D5 .5,/B4w 1.5,r 3|F5 1,-F5 .5,/D5w 1.5,r 3|A#5 1,-A#5 .5,/G5 1.5,A#5 1,-A#5 .5,/G5 1.5|A#5 1.5,A#5 1.5,r 3',
          bars(run('G3', 'D4'), run('A#3', 'F4'), run('D#3', 'A#3'), 'D#3! 1,A#3_ .5,A#3 1,G3_ .5,F3! 1,F3u_ .5,C4 1,F3_ .5', kagi('G3!', 'D4', 'B3', 'D4'), kagi('A#3!', 'F4', 'D4', 'F4'), kagi('D#3!', 'A#3', 'G4', 'A#4'), 'D4+F4! 1.5,D4+F4! 1.5,D3! 1,D3u! .5,D3! 1,D3u! .5'),
          'G2! 3,D3x_ 1,D3x_ .5,G2x 1.5|A#2+F3! 3,F3x_ 1,F3x_ .5,A#2x 1.5|D#2+D#3! 3,A#2x_ 1,A#2x_ .5,D#2x 1.5|D#2+A#2! 3,F2! 1.5,C3x 1.5|G2+D3! 3,D3x_ 1,D3x_ .5,G2x 1.5|A#2+F3! 3,F3x_ 1,F3x_ .5,A#2x 1.5|D#2+A#2! 3,A#2x! 1,A#2x! .5,D#2x! 1.5|D2+D3! 1.5,D2+D3! 1.5,D2! 1,D3! .5,D2! 1,D3! .5'] },
      { name: 'look', place: ['0>1.1 1.1', '1.1 .2>-.2'], bpm: 168, mark: 'mp', lead: '1 2',
        one: ['G3/D4/G5!+n:G4 3,G4 1,f:C5 .5,A#4w 1.5|r 6', rests(2, 6)],
        two: ['G3/D4/G4!+n:D5 6|A#3 5.8,r .2', 'r 6|n:*A#4 5.8,r .2'],
        band: ['r 3,G5_ .5,/A#5_> 2.5|r 6', 'D3+G3! 1.5,D4h_ 1.5,G3_ 1,G3u_ .5,D4_ 1.5|G3_ 1.5,D4h_ 1.5,G3_ 1,G3u_ .5,D4_ 1.5', bars('G2+D3 3,G2x_ 1,G2x_ .5,D3x_ 1.5', far('G2', 'D3'))] },
      { name: 'willow', bpm: 168, mark: 'ff', lead: '12 1 1 2 2/1 12 12 12', place: ['0 .3 .5 .6 .8 1 0 .8', '0 .5 .6 .6 .8 1 .4 .8'],
        one: ['G3/D4/G4/B4/D5/G5/B5! 6|G5+n:G4 1.5,D5 1.5,F5w+n:A#4 3|F5+n:F4 1.5,C5 1.5,D5w+n:F4 3|D5- 3,G4- 3|A#4- 1.5,D5- 1.5,G4- 1.5,G5 1,f:D5 .5|r 1.5,D5! 1,f:A#4 .5,r 3|D4/G4/A#4^1@1.5 6|G5 1,B4t1 5', 'r 1.5,n:*D5+G5 4.3,r .2|r 4.5,n:G4_ 1,f:D4_ .5|r 4.5,n:F4_ 1,f:C4_ .5|r 1.5,n:F4_ 1.5,r 3|r 6|r 6|r 6|r 6'],
        two: ['G3/D4/G4/B4/D5/G5! 1.5,G5 .5,f:D5 .5,f:B4 .5,G5 .5,f:D5 .5,f:B4 .5,G5 .5,f:D5 .5,f:B4 .5|G3- 1.5,A#3- 1.5,D4- 1.5,G3- 1.5|F3- 1.5,C4- 1.5,D4- 1.5,F3- 1.5|D4t3 1.5,A#3 1.5,C4^2~ 1.5,G3 1.5|A#3 1.5,F3 1.5,G3 3|F4! 1,f:C4 .5,r 1.5,C4! 1,f:G3 .5,r 1.5|G3+n:D4 3,B4 1.5,D5 1.5|r .5,D5 1.5,G4 4', 'r 6|r 1,f:G4_ .5,r 1,f:G4_ .5,r 1,f:A#3_ .5,r 1.5|r 1,f:F4_ .5,r 1,f:F4_ .5,r 1,f:C4_ .5,r 1.5|f:G3_ 3,r 3|r 3,n:D4_ 1.5,r 1.5|r 6|r 6|r 6'],
        band: ['B5_ 4.5,r 1.5|A#5_w 6|/A5_w 4.5,r 1.5|G5_w 6|=G5_ 1.5,/F5_ 1.5,/D5_w 2.5,r .5|r 6|D5_w> 4.5,r 1.5|r 6',
          'D3+G3! 3,G3_ 1,G3u_ .5,D4_ 1.5|D#3_ 1.5,G3h_ 1.5,A#3_ 1,A#3u_ .5,G3_ 1.5|F3_ 1.5,C4h_ 1.5,F3_ 1,F3u_ .5,A#3_ 1.5|G3_ 1.5,D4h_ 1.5,C4_ 1.5,G3_ 1.5|D#3_ 1.5,F3_ 1.5,G3_ 1.5,D4_ 1.5|r 4.5,A#3 1,F3 .5|D3+G3_ 6|r 6',
          'G2+D3! 6|D#2 3,A#2_ 3|F2 3,D3_ 3|G2 3,C3_ 3|D#2 1.5,F2 1.5,G2 3|r 4.5,A#2_ 1,F2_ .5|G2+D3_ 6|r 6'] },
    ],
  }), { dusk: [[0, 148]], shells: [[0, 156]], river: [[0, 153]], makers: [[0, 157]], lanterns: [[0, 161]], series: [[0, 162], [30, 168], [48, 168]], look: [[0, 160], [12, 146]], willow: [[0, 142], [42, 110]] },
  [['dusk', 12], ['river', 36], ['makers', 12], ['series', 6], ['series', 18, 'ff'], ['series', 47, 'ff'], ['look', 6], ['willow', 6], ['willow', 36, 'mp']]);
}
