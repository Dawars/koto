// Hanabi, fireworks over the river. Task: every phrase shoots up, waits, and bursts; the crowd answers with two short calls and a long falling one.
// The shell overshoots a little, sinks back and hangs there in the dark (G C B flat). A moment of nothing. Then it bursts half a tone brighter, on B, just before the beat; the boom comes a beat after the light: that is the hook. The second shell does the same a third higher (C sharp, D), the third higher still (F sharp, G): each time minor in the dark and major when it bursts. The last one of all bursts an octave above the first.
// Its way up is two strings on and one back. The sparks come down the other way round, two back and one on, and the second tune is made of the same chain, only slower.
// Two calls: Tama-ya (high high low) is always the shakuhachi, Kagi-ya (low high low) always the shamisen, mostly where the drum has doko DON.
// Swung 4/4: a bar is 6, a beat 1.5, a pair of quavers 1 and .5. The drum of the summer dance goes through under everything: DON, doko DON.
export const hook = ['shells', 0, 6];
export const about = {
  title: 'Hanabi 花火, fireworks', by: 'Our own piece for two kotos, shakuhachi, shamisen and bass koto, written on 25 December 2026',
  about: 'A summer night at the river. Every phrase shoots up, waits, and bursts half a tone brighter than the dark note where it hung; the crowd calls the names of the two old firework makers, Tama-ya and Kagi-ya. Under everything the drum of the summer dance goes on.',
  parts: {
    dusk: ['It gets dark', 'The drum of the dance, far away. A slide up, a wait, a small light, and long after it the boom; then the other koto answers with its own.'],
    shells: ['Three shells', 'The tune. Each shell starts lower and bursts higher, on B, D and G; while it hangs, the left hand pushes the string half a tone up. High, high, low is Tama-ya, low, high, low is Kagi-ya.'],
    river: ['On the river', 'The second tune: sparks that sink two strings and come back one. In the second half it turns round, climbs to the high B flat and comes home through B. Koto 2 makes the waves.'],
    makers: ['The other maker', 'Koto 2 shoots, in octaves. Koto 1 is the crowd: it dances with the bare finger, calls after every burst, and claps with everybody in the last bar.'],
    lanterns: ['Lanterns', 'The tune of the river, sung by everybody, with a second voice under it. Koto 2 echoes each link; at the end it stays up.'],
    series: ['The quick series', 'A shell in every bar, sparks in threes, scrapes; then only the calls, one koto across the other, until everybody shouts together.'],
    look: ['Look up', 'One held tone of the shakuhachi. Nobody breathes, only the drum goes on.'],
    willow: ['The golden willow', 'The held tone goes up half a tone, and the largest chord falls in; the highest string sounds here for the only time. The second tune sinks, the last sparks pass from player to player down to G, and the last chord lights up once more under the left hand.'],
  },
};
export default function ({ piece, bend, strings, flute, sangen, bass, bars, rests }) {
  const ONE = strings('G3 C4 D4 F4 G4 A#4 B4 C5 D5 F5 G5 A#5 B5'), TWO = strings('F3 G3 A#3 B3 C4 D4 F4 G4 A#4 B4 C5 D5 G5');      // koto 1: B flat and B side by side, twice; its last string, the high B, is plucked once, for the last and largest shell. Koto 2 has both octaves of the first shell
  // ---- the dance: bass koto (stopped, as a drum), shamisen ----
  const drum = (a, b) => `${a}x! 1,r 2,${b}x_ 1,${b}x_ .5,${a}x 1.5`, far = (a, b) => `${a}x_ 1.5,${b}x_ 1.5,${b}x_ 1,${b}x_ .5,${a}x_ 1.5`, boom = (a, b, next = a) => `r 1.5,${a}+${b}! 3,${next}x 1.5`;
  const walk = (a, b) => `${a}! 1.5,${b}h_ 1,${a}u_ .5,${b} 1,${b}u_ .5,${a} 1.5`, trip = (a, b) => `${a} 1,${a}u_ .5,${b}_ 1,${b}u_ .5,${a}_ 1,${a}u_ .5,${b}_ 1,${b}u_ .5`, run = (a, b) => `${a}! 1,${a}u_ .5,${b} 1,${b}u_ .5,${a}! 1,${a}u_ .5,${b} 1,${b}u_ .5`, kagi = (a, b, low, high) => `${a} 1.5,${b}_ 1.5,${low}! 1,${high}! .5,${low}! 1.5`;
  const tama = (high, low) => `r 1.5,${high}! 1,-${high} .5,/${low}w 3`, WHISTLE = ['r 1,G4 .5,/A#4< 3.5,r 1', 'r 1,D5 .5,-C5 1.5,/C#5< 2,r 1', 'r 1,G5_ .5,-F5_ 1.5,/F#5_< 2,r 1'], CRY = ['r 1,G4 .5,/A#4< 4,-B4! .5', 'r 1,D5 .5,-C5 1.5,/C#5< 2.5,-D5! .5', 'r 1,G5_ .5,-F5_ 1.5,/F#5_< 2.5,-G5! .5'];
  // ---- the tune ----
  const BURST = ['G3/D4/B4!+n:G4 .5', 'D4/F4/D5!+n:A#4 .5', 'G4/D5/G5!+n:A#4 .5'], SHOT = ['G4 1,f:C5 .5,A#4w 4', 'F4 1,f:D5 .5,C5^1@1.5 4', 'C4 1,f:G5 .5,F5^1@1.5 4'], shell = i => `${SHOT[i]},${BURST[i]}`;
  const SPARKS = 'G5+n:G4 1,f:D5 .5,F5+n:F4 1,f:C5 .5,D5+n:D4 1,f:A#4 .5,C5+n:C4 1,f:G4 .5';
  return bend(piece({
    id: 'hanabi', title: 'Hanabi', scene: 'fireworks', even: true, expressed: true, strings: ONE, second: TWO, bar: 6, taste: [1, 24, 47.9],
    players: [flute(.39), sangen(.8, strings('D3 G3 D4')), bass(.12, strings('C2 D2 D#2 F2 G2 A#2 B2 C3 D3 D#3 F3 G3 A#3 B3 C4 D4 F4'))],
    sections: [
      { name: 'dusk', bpm: 168, mark: 'p',
        one: ['>1-6 3,r 2.5,B4 .5|r 1.5,D5_ 1,f:D5_ .5,B4_ 3|r 6|r 1.5,B4+n:G4 1,f:D5 .5,B4w+n:G4 3', 'r 6|r 6|r 4.5,n:D4_ 1.5|r 6'],
        two: 'G3_ 3,D4_ 3|G3_ 3,D4_ 1.5,D4_ 1.5|>1-9 3,r 2.5,B3!+B4! .5|*D5+G5 4.5,r 1.5',
        band: ['r 3,A#4_< 2.5,r .5|r 1.5,D5_ 1,-D5_ .5,/B4_w 3|r 3,A#4_< 2.5,r .5|r 6',
          `r 6|r 6|G3_ 1.5,D4h_ 1.5,G3_ 1,G3u_ .5,D4_ 1.5|G3_ 1.5,B3 1,D4 .5,B3 3`,
          bars(far('G2', 'D3'), 'G2x_ 1.5,D3x_ 1.5,G2+D3_ 3', far('G2', 'D3'), 'r 1.5,G2+D3 3,G2x_ 1.5')] },
      { name: 'shells', bpm: 168, mark: 'mf',
        one: [bars(shell(0), 'r 1.5,D5+n:D4 1,f:D5 .5,B4w+n:G4 3', shell(1), 'r 1.5,D5+n:F4 1,f:F5 .5,D5w+n:A#4 3', shell(2), 'r 1.5,A#5+n:A#4 1,f:A#5 .5,G5+n:G4 3', SPARKS, 'A#4t2 1,f:F4 .5,G4w+n:G3 3,D5 1,f:F5 .5'),
          bars('r 6', 'r 3.5,f:*D5+G5 2.5', 'r 6', 'r 3.5,f:*F5+A#5 2.5', 'r 6', 'r 3.5,f:*D5+A#5 2.5', 'r 6', 'r 6')],
        two: bars('G3 1.5,D4_ 4,G3+D4 .5', '*D5+G5 6', 'A#3 1.5,F4_ 4,F3/A#3/F4+A#4 .5', '*A#4+G5 6', 'G3 1.5,A#3_ 4,G3/A#3/D4/G4+D5 .5', '*A#4+D5 6', 'A#3 1.5,D4_ 1.5,F3 1.5,F4_ 1.5', 'G3 1.5,D4_ 1.5,B3 1,D4_ .5,G3 1.5'),
        band: [bars(WHISTLE[0], tama('D5', 'B4'), WHISTLE[1], 'r 3,F5! 1,-F5 .5,/D5 1.5', WHISTLE[2], tama('A#5', 'G5'), 'r 1.5,D5 1.5,-F5 3', '-G5w 4.5,r 1.5'),
          bars(walk('G3', 'D4'), kagi('G3', 'D4', 'B3', 'D4'), walk('A#3', 'F4'), 'A#3 1.5,D4! 1,F4! .5,D4! 3', walk('D#3', 'A#3'), kagi('D#3', 'A#3', 'G4', 'A#4'), 'D#3! 1,G3_ .5,A#3 1,G3_ .5,F3! 1,F3u_ .5,C4 1,C4u_ .5', walk('G3', 'D4')),
          bars(drum('G2', 'D3'), boom('G2', 'D3'), drum('A#2', 'F3'), boom('A#2', 'F3', 'D3'), drum('D#2', 'A#2'), boom('D#2', 'A#2'), 'D#2x! 1.5,A#2x_ 1.5,F2x! 1.5,F3x_ 1.5', 'G2! 3,D3x_ 1,D3x_ .5,G2x 1.5')] },
      { name: 'river', bpm: 168, mark: 'mp',
        one: ['G5+n:G4 1.5,D5 1,F5w+n:A#4 3.5|F5+n:F4 1.5,C5 1,D5w+n:F4 2,C5 1,f:D5 .5|D5t3 1,f:A#4 .5,C5 1,f:G4 .5,A#4t2 1.5,F4 1.5|G4w+n:G3 4.5,D5 1,f:F5 .5|G5+n:G4 1.5,D5 1,F5w+n:A#4 3.5|C5 1,f:F5 .5,D5 1,f:G5 .5,F5 1,A#5+n:A#4 2|r 1.5,G5+n:G4 1,f:F5 .5,D5w 1.5,C5t2 1,f:D5 .5|B4 1.5,G4w+n:G3 4.5',
          'r 4.5,n:G4_ 1,f:D4_ .5|r 6|r 6|r 1.5,n:D4_ 1.5,r 3|r 4.5,n:G4_ 1,f:D4_ .5|r 6|r 6|r 3,n:D4_ 1,f:G4_ .5,n:B4_ 1.5'],
        two: 'G3 1.5,A#3 1,D4_ .5,G4 1.5,D4_ 1,A#3_ .5|F3 1.5,C4 1,F4_ .5,C4 1.5,F4_ 1,D4_ .5|G3 1.5,G4 1,D4_ .5,G3 1.5,D4_ 1,C4_ .5|G3 1.5,D4 1.5,>2-9 3|G3 1.5,A#3 1,D4_ .5,G4 1.5,D4_ 1,A#3_ .5|F3 1.5,F4 1,D4_ .5,C4 1.5,A#3_ 1.5|G3 1.5,A#3 1,D4_ .5,D4 1.5,G4_ 1,D4_ .5|G3 1.5,D4 1.5,>10-2 3',
        band: ['G4^w 5.5,r .5|A4w 5.5,r .5|A#4w 6|-D5w 4.5,r 1.5|r 6|r 4,A#5_< 2|-A#5_ 1.5,-G5_ 1,-F5_ .5,-D5_w 3|/B4w 4.5,r 1.5',
          'D#3 1.5,A#3h_ 1.5,G3 1,G3u_ .5,A#3_ 1.5|F3 1.5,C4h_ 1.5,F3 1,F3u_ .5,C4_ 1.5|G3 1.5,C4_ 1.5,A#3 1.5,F3_ 1.5|G3 1.5,D4h_ 1.5,G3 1,G3u_ .5,D4_ 1.5|D#3 1.5,A#3h_ 1.5,G3 1,G3u_ .5,A#3_ 1.5|F3 1.5,A#3 1.5,C4 1.5,D4 1.5|D#3 1.5,A#3_ 1.5,D3 1,D3u_ .5,G3_ 1.5|G3 1.5,D4h_ 1.5,B3 1,B3u_ .5,G3_ 1.5',
          'D#2_ 3,A#2p! 3|F2_ 3,C3p! 3|G2_ 3,A#2p! 1.5,F2p! 1.5|G2_ 3,D3p! 3|D#2_ 3,A#2p! 3|F2_ 1.5,A#2_ 1.5,C3_ 1.5,D3_ 1.5|D#2_ 3,D2_ 3|G2_ 3,D3p! 3'] },
      { name: 'makers', bpm: 168, mark: 'mf',
        one: ['r 1.5,G5p_ 1.5,D5p_ 1,f:D5p_ .5,D5p_ 1.5|r 1.5,D5+n:G4 1,f:D5 .5,B4w+n:G4 3|r 3,F5p_ 1,f:F5p_ .5,F5p_ 1.5|r 1.5,F5+n:A#4 1,f:F5 .5,D5w+n:A#4 3|r 1.5,D5p_ 1.5,A#5p_ 1,f:A#5p_ .5,A#5p_ 1.5|r 1.5,A#5+n:A#4 1,f:A#5 .5,G5+n:G4 3|' + SPARKS + '|A#4t2 1,f:F4 .5,G4+n:G3 1.5,D5!+n:G4 1,f:D5! .5,D5!+n:G4 1.5',
          'r 6|r 3.5,f:*D5+G5 2.5|r 6|r 3.5,f:*F5+A#5 2.5|r 6|r 3.5,f:*D5+A#5 2.5|r 6|r 6'],
        two: 'G3!+G4! 1,C4!+C5! .5,A#3!+A#4! 4,G3/B3/D4/G4!+B4! .5|G5 .5,D5 .5,B4 .5,G4_ 1.5,G3_ 1.5,r 1.5|F3!+F4! 1,D4!+D5! .5,C4^1@1.5! 4,F3/A#3/D4/A#4!+D5! .5|G5 .5,D5 .5,A#4 .5,F4_ 1.5,A#3_ 1.5,r 1.5|C4! 1,G4!+G5! .5,F4^1@1.5! 4,G3/A#3/D4/G4!+G5! .5|G5 .5,D5 .5,A#4 .5,G4_ 1.5,A#3_ 1.5,r 1.5|G4! 1,D4 .5,F4! 1,C4 .5,D4! 1,A#3 .5,C4! 1,G3 .5|A#3! 1,F3 .5,G3! 1.5,G4!+D5! 1,G4!+D5! .5,G4!+D5! 1.5',
        band: [bars(CRY[0], tama('D5', 'B4'), CRY[1], tama('F5', 'D5'), CRY[2], tama('A#5', 'G5'), 'r 1.5,D5 1.5,-F5 3', '-G5 3,r 3'),
          bars(trip('G3', 'D4'), kagi('G3', 'D4', 'B3', 'D4'), trip('A#3', 'F4'), kagi('A#3', 'F4', 'D4', 'F4'), trip('D#3', 'A#3'), kagi('D#3', 'A#3', 'G4', 'A#4'), 'D#3! 1,G3_ .5,A#3 1,G3_ .5,F3! 1,F3u_ .5,C4 1,C4u_ .5', 'G3! 1.5,D4 1.5,D4x! 1,D4x! .5,D4x! 1.5'),
          bars(drum('G2', 'D3'), boom('G2', 'D3'), drum('A#2', 'F3'), boom('A#2', 'F3', 'D3'), drum('D#2', 'A#2'), boom('D#2', 'A#2'), 'D#2x! 1.5,A#2x_ 1.5,F2x! 1.5,F3x_ 1.5', 'G2! 3,G2x! 1,G2x! .5,G2x! 1.5')] },
      { name: 'lanterns', bpm: 168, mark: 'f',
        one: ['A#4/D5/G5!+n:A#4 1.5,D5+n:F4 1,F5w+n:A#4 3.5|F5+n:C5 1.5,C5+n:F4 1,D5w+n:A#4 3.5|D5+n:D4 1,f:A#4 .5,C5+n:C4 1,f:G4 .5,A#4t2+n:D4 1.5,F4 1.5|G4w+n:G3 4.5,D5 1,f:F5 .5|G5!+n:A#4 1.5,D5+n:F4 1,F5w+n:A#4 3.5|C5+n:F4 1,f:F5 .5,D5+n:A#4 1,f:G5 .5,F5+n:C5 1,A#5!+n:D5 2|r 1.5,G5+n:A#4 1,f:D5 .5,F5w+n:C5 3|D5/G5!+n:G4 3,>12-1 3',
          'r 3.5,f:*D5+G5 2.5|r 3.5,f:*F5+A#5 2.5|r 6|r 1.5,n:D4_ 1.5,r 3|r 3.5,f:*D5+G5 2.5|r 6|r 6|r 6'],
        two: 'G3! 1.5,A#3 1.5,G4! 1,D4! .5,F4! 1.5|F3! 1.5,C4 1.5,F4! 1,C4! .5,D4! 1.5|D4! 1,A#3 .5,C4! 1,G3 .5,A#3! 1.5,F3 1.5|G3! 1.5,D4 1.5,B3! 1,D4! .5,B3! 1.5|G3! 1.5,A#3 1.5,G4! 1,D4! .5,F4! 1.5|F3! 1,C4 .5,A#3 1,D4 .5,C4 1,F4 .5,D4 1.5|G3! 1.5,G4 1.5,F3 1,C4 .5,F4 1.5|G3/D4/G4/B4! 1.5,G4 1.5,D4 1.5,G3 1.5',
        band: ['G5 1.5,-D5 1,-F5w 3,r .5|F5 1.5,-C5 1,-D5w 3,r .5|r 6|r 1.5,D5 1,-D5 .5,/B4w 2.5,r .5|G5 1.5,-D5 1,-F5w 3,r .5|r 4,A#5< 2|-A#5 3,-C6 3|-D6w 4.5,r 1.5',
          bars('D#3! 1,D#3u_ .5,A#3 1,A#3u_ .5,G3! 1,G3u_ .5,A#3 1,A#3u_ .5', 'F3! 1,F3u_ .5,C4 1,F3u_ .5,F3! 1,F3u_ .5,A#3 1,A#3u_ .5', 'G3! 1,G3u_ .5,C4 1,C4u_ .5,A#3! 1,A#3u_ .5,F3 1,F3u_ .5', kagi('G3!', 'D4', 'B3', 'D4'), 'D#3! 1,D#3u_ .5,A#3 1,A#3u_ .5,G3! 1,G3u_ .5,A#3 1,A#3u_ .5', 'F3! 1,F3u_ .5,A#3 1,A#3u_ .5,C4! 1,D4_ .5,D4 1,D4u_ .5', 'D#3! 1,D#3u_ .5,A#3 1,A#3u_ .5,F3! 1,F3u_ .5,C4 1,C4u_ .5', 'G3+D4! 1.5,G3u_ 1.5,D4 1,D4u_ .5,G3 1.5'),
          'D#2! 3,A#2x_ 1,A#2x_ .5,A#2x 1.5|F2! 3,C3x_ 1,C3x_ .5,F2x 1.5|G2! 1.5,C3 1.5,A#2 1.5,F2 1.5|G2! 3,D3x_ 1,D3x_ .5,G2x 1.5|D#2! 3,A#2x_ 1,A#2x_ .5,A#2x 1.5|F2! 1.5,A#2 1.5,C3 1.5,D3 1.5|D#2! 3,F2! 3|G2+D3! 3,D3x_ 1,D3x_ .5,G2x 1.5'] },
      { name: 'series', bpm: 168, mark: 'f',
        one: ['G4! .5,f:A#4 .5,f:C5 .5,A#4 2.5,G3/D4/B4!+n:G4 2|F4! .5,f:A#4 .5,f:D5 .5,C5^1@1 2.5,D4/F4/D5!+n:A#4 2|C4! .5,f:A#4 .5,f:G5 .5,F5^1@1 2.5,G4/D5/G5!+n:A#4 2|G5!+n:G4 .5,f:D5 .5,f:F5 .5,F5+n:F4 .5,f:C5 .5,f:D5 .5,D5+n:D4 .5,f:A#4 .5,f:C5 .5,C5+n:C4 .5,f:G4 .5,f:A#4 .5|G3/D4/D5!+n:G4 1,f:D5! .5,G3/D4/B4!+n:G4 1.5,~G3 1 1,~G3 .5 1,~G3 1.5 1|D4/F4/F5!+n:A#4 1,f:F5! .5,D4/F4/D5!+n:A#4 1.5,~G3 1 1,~G3 .5 1,~G3 1.5 1|D4/G4/A#5!+n:A#4 1,f:A#5! .5,D4/A#4/G5!+n:G4 1.5,D4/G4/A#5!+n:A#4 1,f:A#5! .5,D4/A#4/G5!+n:G4 1.5|D4/F4/A#4/A#5!+n:F5 1.5,D4/F4/A#4/A#5!+n:F5 1.5,>1-12 3', rests(8, 6)],
        two: 'G3!+G4! 1.5,D4 2.5,G3/D4/G4!+B4! 2|A#3!+F4! 1.5,F4 2.5,F3/A#3/D4!+D5! 2|G3!+G4! 1.5,A#3 2.5,A#3/D4/G4!+G5! 2|G4! .5,D4 .5,F4 .5,F4! .5,C4 .5,D4 .5,D4! .5,A#3 .5,C4 .5,C4! .5,G3 .5,A#3 .5|G3!+D4! 1.5,G4 1.5,B3!+B4! 1,D4!+D5! .5,B3!+B4! 1.5|A#3!+F4! 1.5,F4 1.5,D4!+D5! 1,F4! .5,D4!+D5! 1.5|G3!+A#3! 1.5,D4 1.5,G4! 1,A#4! .5,G4!+G5! 1.5|F4/A#4/D5! 1.5,F4/A#4/D5! 1.5,>13-1 3',
        band: ['r 1,G4 .5,/A#4< 2.5,-B4! 1.5,r .5|r 1,D5 .5,-C5 1,/C#5< 1.5,-D5! 1.5,r .5|r 1,G5 .5,-F5 1,/F#5< 1.5,-G5! 1.5,r .5|r 1.5,D5 1.5,-F5 2.5,r .5|D5! 1,-D5! .5,/B4w 1.5,r 3|F5! 1,-F5! .5,/D5w 1.5,r 3|A#5! 1,-A#5! .5,/G5 1.5,A#5! 1,-A#5! .5,/G5 1.5|A#5! 1.5,A#5! 1.5,r 3',
          bars(run('G3', 'D4'), run('A#3', 'F4'), run('D#3', 'A#3'), 'D#3! 1,A#3_ .5,A#3 1,G3_ .5,F3! 1,F3u_ .5,C4 1,F3_ .5', kagi('G3!', 'D4', 'B3', 'D4'), kagi('A#3!', 'F4', 'D4', 'F4'), kagi('D#3!', 'A#3', 'G4', 'A#4'), 'D4+F4! 1.5,D4+F4! 1.5,D3! 1,D3u! .5,D3! 1,D3u! .5'),
          'G2! 3,D3x_ 1,D3x_ .5,G2x 1.5|A#2+F3! 3,F3x_ 1,F3x_ .5,A#2x 1.5|D#2+D#3! 3,A#2x_ 1,A#2x_ .5,D#2x 1.5|D#2+A#2! 3,F2! 1.5,C3x 1.5|G2+D3! 3,D3x_ 1,D3x_ .5,G2x 1.5|A#2+F3! 3,F3x_ 1,F3x_ .5,A#2x 1.5|D#2+A#2! 3,A#2x! 1,A#2x! .5,D#2x! 1.5|D2+D3! 1.5,D2+D3! 1.5,D2! 1,D3! .5,D2! 1,D3! .5'] },
      { name: 'look', bpm: 168, mark: 'mp',
        one: ['G3/D4/G5!+n:G4 3,G4 1,f:C5 .5,A#4w 1.5|r 6', rests(2, 6)],
        two: 'G3/D4/G4!+D5! 6|r 6',
        band: ['r 3,G5_ .5,/A#5_< 2.5|-A#5 6', 'D3+G3! 1.5,D4h_ 1.5,G3_ 1,G3u_ .5,D4_ 1.5|G3_ 1.5,D4h_ 1.5,G3_ 1,G3u_ .5,D4_ 1.5', bars('G2+D3! 3,G2x_ 1,G2x_ .5,D3x_ 1.5', far('G2', 'D3'))] },
      { name: 'willow', bpm: 168, mark: 'ff',
        one: ['G3/D4/G4/B4/D5/G5/B5! 6|G5+n:G4 1.5,D5 1.5,F5w+n:A#4 3|F5+n:F4 1.5,C5 1.5,D5w+n:F4 3|D5t3+n:D4 1.5,A#4 1.5,C5^2~ 1.5,G4 1.5|A#4t2 1.5,F4 1.5,G4w+n:G3 1.5,G5 1,f:D5 .5|r 6|D4/G4/A#4^1@1.5 6|r 6', 'r 1.5,n:*D5+G5 4.5|r 4.5,n:G4_ 1,f:D4_ .5|r 4.5,n:F4_ 1,f:C4_ .5|r 6|r 6|r 6|r 6|n:D5° 6'],
        two: 'G3/D4/G4/B4/D5/G5! 1.5,G5 .5,D5 .5,B4 .5,G5 .5,D5 .5,B4 .5,G5 .5,D5 .5,B4 .5|G3 1.5,A#3_ 1,G4_ .5,D4_ 1.5,A#3_ 1,G3_ .5|F3 1.5,C4_ 1,F4_ .5,D4_ 1.5,F4_ 1,C4_ .5|G3 1.5,D4_ 1,G4_ .5,C4 1.5,G4_ 1.5|G3 1.5,F3 1.5,G3 1.5,D4_ 1.5|r 3,C5!+C4! 1,G4!+G3! .5,r 1.5|G3+D4 3,G4 1.5,B4 1.5|D5 1.5,G5 4.5',
        band: ['-B5! 4.5,r 1.5|A#5w 6|/A5w 4.5,r 1.5|G5w 6|-G5 1.5,/F5 1.5,/D5w 2.5,r .5|F5! 1,-C5w 3.5,r 1.5|D5w 6|/G4w> 5,r 1',
          'D3+G3! 3,G3_ 1,G3u_ .5,D4_ 1.5|D#3_ 1.5,G3h_ 1.5,A#3_ 1,A#3u_ .5,G3_ 1.5|F3_ 1.5,C4h_ 1.5,F3_ 1,F3u_ .5,A#3_ 1.5|G3_ 1.5,D4h_ 1.5,C4_ 1.5,G3_ 1.5|D#3_ 1.5,F3_ 1.5,G3_ 1.5,D4_ 1.5|r 1.5,D4! 1,A#3! .5,r 3|D3+G3_ 6|r 6',
          'G2+D3! 6|D#2 3,A#2_ 3|F2 3,D3_ 3|G2 3,C3_ 3|D#2 1.5,F2 1.5,G2 3|r 4.5,A#2! 1,F2! .5|G2+D3_ 6|r 6'] },
    ],
  }), { dusk: [[0, 148]], shells: [[0, 156]], river: [[0, 153]], makers: [[0, 157]], lanterns: [[0, 161]], series: [[0, 162], [30, 168], [48, 168]], look: [[0, 160], [12, 146]], willow: [[0, 142], [42, 110]] },
  [['dusk', 12], ['river', 36], ['makers', 12], ['series', 6], ['series', 18, 'ff'], ['series', 47, 'ff'], ['willow', 6], ['willow', 36, 'mp']]);
}
