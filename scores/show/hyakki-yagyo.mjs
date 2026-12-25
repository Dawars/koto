// Hyakki yagyō, the night parade of a hundred spirits. Task: a march for somebody with one leg. Everything is said twice, and the second time it is one beat too short: three and two.
// The hook is the title itself, a half beat for each of its sounds: hya-k-ki-ya-gyo-o, (a hole), ya-gyo-o. Ten sounds, five beats: hyak ki-YA-gyō · ya-gyō!
// The night has two dark half steps, A flat to G and E flat to D. At first light the left hand pushes both strings up: A flat becomes A, E flat becomes E.
// The two kotos are tuned alike but for the highest string: koto 2 has an A flat there, the top of the night, and koto 1 an A, which nobody touches before the sun is up.
export const hook = ['march', 0, 5];
export const about = {
  title: 'Hyakki yagyō 百鬼夜行, the night parade of a hundred spirits', by: 'Our own piece for two kotos, shamisen and bass koto, written on 25 December 2026',
  about: 'On a summer night the spirits walk through the red gates, and because the umbrella has only one leg, the whole parade limps. Everything is said twice, and the second time it is one beat too short: three beats and two. The tune is the title, a half beat for each of its sounds: hyakki yagyō – yagyō!',
  parts: {
    far: ['Far away', 'One heavy step in each bar. Somebody answers before anybody has called. Then the whole call, plucked with bare fingers.'],
    march: ['The parade', 'Four calls and their echoes. In the second line the shamisen falls into step, and first a giant answers, then somebody tiny.'],
    'one by one': ['The umbrella and the lantern', 'Kara-kasa-pyon, kasa-pyon: the umbrella says its name and hops. Then the lantern opens its mouth, and the second time a half step wider.'],
    ladies: ['The ladies without feet', 'They do not step, they glide, and nobody makes a noise.'],
    'drips and drums': ['The kappa, the monk and the tanuki', 'Drops between the steps. The monk with one eye puts his foot down after everybody else. The tanuki drums on its belly: pon poko pon, poko pon.'],
    gate: ['The red gate', 'The march with a second voice. Every noise has found its place in the bar.'],
    dance: ['The dance under the gate', "The ladies' tune on top of the march: ten eighths in a bar, and each belongs to somebody."],
    all: ['A hundred spirits', 'The march in four octaves, from the lowest string to the highest. Only the monk is late.'],
    'first light': ['First light', 'The echo has always fallen. Now the left hand lifts it, and nobody else moves.'],
    whole: ['Two legs', 'Six beats: the echo is whole, and nobody limps any more.'],
    steps: ['Going home', 'Three steps in daylight, further and further away.'],
  },
};
export default function ({ piece, bend, strings, sangen, bass, bars, rests }) {
  const NIGHT = 'D3 G3 G#3 C4 D4 D#4 G4 G#4 C5 D5 D#5 G5', DEEP = strings('C2 D2 D#2 G2 G#2 A2 C3 D3 D#3 E3 G3 G#3 A3 C4 D4 D#4 E4');
  // ---- koto 1, the march: a call of three beats, its echo in two. The first half tumbles and bounces up again (open, on G), the second comes home ----
  const A1 = ['D4 1,D4 .5,n:G#4 .5,G4t1 1,r .5,n:G#4 .5,G4 1', 'C4 1,C4 .5,n:D#4 .5,D4t1 1,r .5,n:D#4 .5,D4 1', 'G4 1,G4 .5,n:D5 .5,C5t2 1,r .5,n:D5 .5,C5 1', 'G#4 1,G4 .5,n:D#4 .5,C4 1,G4w 2'];
  const A2 = ['D4+n:D3+f:G3 1,D4 .5,n:G#4 .5,G4t1 1,r .5,n:G#3 .5,G3 1', 'C4+n:G3 1,C4 .5,n:D#4 .5,D4t1 1,r .5,n:D#5 .5,D5 1', 'C5t2+n:C4+f:G4 1,C5 .5,n:D#5 .5,D5 1,r .5,n:D#5 .5,D5t1 1', 'C5+n:C4+f:G#4 1,G#4 .5,n:G4 .5,D#4 1,D4w+n:D3 2'];      // a giant answers, then somebody tiny
  const fill = (a, b) => `r 2.5,f:${a}_ .5,r 1.5,f:${b}_ .5`;
  // ---- koto 1, the ladies' tune. It was made to fit on top of the march. The first half stays open on E flat, the second comes home ----
  const LADIES = ['D5^1~@1 3,C5 .5,n:D#5 .5,D5t1 1', 'C5w 3,C5 .5,n:G#4 .5,G4t1 1', 'D#5 3,D5 1,C5 1', 'G#4 1,C5^2~@.5 2,D#5 2'];
  // under the gate it has octaves below it, and on the last eighth the kappa's drop, C6, the highest note of the dance
  const DANCE = ['D5w+n:D4 3,C5 .5,n:D#5 .5,D5 .5,n:C5° .5', 'C5w+n:C4 3,C5 .5,n:G#4 .5,G4t1 .5,n:C5° .5', 'D#5+n:G4 3,D5 1,C5 .5,n:C5° .5', 'G#4+n:G#3 1,C5t2+n:C4 2,D#5+n:G4 2'];
  const DANCE2 = ['D5w+n:D4+f:G4 3,C5 .5,n:D#5 .5,D5t1 .5,n:C5° .5', 'C5w+n:C4+f:G4 3,C5 .5,n:G#4 .5,G4t1 .5,n:C5° .5', 'G5+n:G4+f:D#5 3,D#5 .5,n:D5 .5,C5t2 .5,n:C5° .5', 'G#4+n:G#3 1,C5t2+n:C4 2,D5w+n:D4 2'], D_LOW = ['r 2,f:G4_ .5,f:G3_ .5,r 2', 'r 2,f:G4_ .5,f:G3_ .5,r 2', 'r 2,f:C4_ .5,f:G3_ .5,r .5,n:D4_ .5,r 1', 'r .5,f:D#4_ .5,r 1.5,f:D#4_ .5,r 1,f:C4_ .5,f:D#4_ .5'], D_END = 'r .5,f:D#4_ .5,r 1.5,f:D#4_ .5,r 1,f:G3_ .5,f:G4_ .5';
  // ---- koto 2 ----
  const FLOW = ['D3_ .5,G3_ .5,D4_ .5,G4_ .5,D4_ .5,G3_ .5,G#3_ .5,C4_ .5,D4_ .5,G3_ .5', 'G3_ .5,D4_ .5,G4_ .5,D4_ .5,G3_ .5,D4_ .5,C4_ .5,G#3_ .5,G3_ .5,D4_ .5', 'C4_ .5,D#4_ .5,G4_ .5,D#4_ .5,C4_ .5,D#4_ .5,G3_ .5,D4_ .5,G3_ .5,D#4_ .5', 'G#3_ .5,D#4_ .5,C4_ .5,D#4_ .5,G#4_ .5,D#4_ .5,C4_ .5,D#4_ .5,G4_ .5,D#4_ .5'];
  // the march under the ladies' tune, always below it; the scrape after the third beat is the lantern, and at the end of a line it opens its mouth (tremolo)
  const M = ['D3+D4! 1,D4 .5,G#4 .5,G4 .5,~G3 .5 1,r .5,G#4 .5,G4 1', 'G3+C4! 1,C4 .5,D#4 .5,D4 .5,~G3 .5 1,r .5,D#4 .5,D4 1', 'G3+C4! 1,G3 .5,D4 .5,C4 .5,~G3 .5 1,r .5,D4 .5,C4 1', 'G#3+G#4! 1,G4 .5,D#4 .5,C4 1,*C4+G4 2'], M8 = 'G#3+G#4! 1,G4 .5,D#4 .5,C4 1,*D4+G4 2';
  // ---- the groove under the gate ----
  // shamisen: it walks, and it is the umbrella: two hops on one string (u), the second one higher
  const S = ['D3+G3! .5,G3u .5,r 1,D3 .5,C4u .5,G#3+D#4! 1,G3 1', 'D#3+G3! .5,G3u .5,r 1,D3 .5,C4u .5,D#3+G#3! 1,D3 1', 'C4+G4! .5,G3u .5,r 1,G3 .5,C4u .5,G3+D4! 1,C4 1', 'G#3+D#4! .5,G#3u .5,r 1,G#3 .5,C4u .5,C4+G4! 1,G3 1'], S7 = 'C4+G4! .5,G3u .5,r 1,G3 .5,C4u .5,D#3+G3! 1,C4 1', S8 = 'G#3+D#4! .5,G#3u .5,r 1,G#3 .5,C4u .5,D3+G3! 1,G3 1';
  // bass koto: the heavy step on 1; the tanuki's belly, pon poko pon, whose poko is the short leg (x); and on the last eighth the monk with one eye, always on the lowest string, always after everybody else
  const G = ['D2! 2,D2x .5,r .5,G#2x .25,r .25,G#2x .25,r .25,G2x .5,C2! .5', 'G2! 2,G2x .5,r .5,D#2x .25,r .25,D#2x .25,r .25,D2x .5,C2! .5', 'C2! 2,C3x .5,r .5,G2x .25,r .25,G2x .25,r .25,C3x .5,C2! .5', 'G#2! 2,G#2x .5,r .5,C3x .25,r .25,C3x .25,r .25,G2x .5,C2! .5'], G8 = 'G#2! 2,G#2x .5,r .5,D2! .5,D3x .25,r .25,D3x .5,C2! .5';
  return bend(piece({
    id: 'hyakki-yagyo', title: 'Hyakki yagyō', scene: 'spirits', even: true, expressed: true, strings: strings(`${NIGHT} A5`), second: strings(`${NIGHT} G#5`), bar: 5, taste: [1, 0, 14.9], players: [sangen(.9, strings('D3 G3 D4')), bass(.13, DEEP)],
    sections: [
      { name: 'far', bpm: 124, mark: 'p',
        one: bars('r 5', 'D4p 1,D4p .5,n:G#4p .5,G4p 1,r .5,n:G#4p .5,G4p 1', 'C4p 1,C4p .5,n:D#4p .5,D4p 1,r .5,n:D#4p .5,D4p 1', 'G3 1,G3 .5,n:D4 .5,C4 1,r .5,n:D4 .5,C4 1'),
        two: bars('r 3.5,G#4 .5,G4 1', 'r 3.5,D#4_ .5,D4_ 1', 'r 3.5,G#3_ .5,G3_ 1', 'r 2.5,D#4_ .5,G3_ .5,G4_ .5,G#4_ .5,C4_ .5'),
        band: [rests(4, 5), 'D2 5|D2 5|G2 5|C2 5'] },
      { name: 'march', bpm: 124, mark: 'mp', one: [bars(A1, A2), bars(fill('G3', 'G3'), fill('G3', 'D4'), fill('G3', 'C4'), 'r 2.5,f:G#3_ .5,r .5,f:G3_ .5,r .5,f:G3_ .5', rests(4, 5))],
        two: bars('r 2,G3_ .5,D4_ .5,G#3! .5,D#4 .5,D4 .5,G3_ .5', 'r 2,G3_ .5,D4_ .5,C4! .5,G#3 .5,G3 .5,D4_ .5', 'r 2,G4_ .5,D#4_ .5,G3! .5,G4 .5,G#4 .5,C4_ .5', 'r 2,G#3_ .5,D#4_ .5,C4! .5,G3_ .5,D#4_ .5,G3_ .5',
          'r 2,G3_ .5,D4_ .5,r .5,D#4 .5,D4 1', 'r 2,G3_ .5,D4_ .5,r .5,G#5 .5,G5 1', 'r 2,G3_ .5,G4_ .5,r .5,G#4 .5,G4 1', 'r 2,G3_ .5,C4_ .5,r .5,G3_ .5,D4_ .5,G4_ .5'),
        band: [bars(rests(3, 5), 'r 4.5,D3u_ .5', 'D3 1,G3 1,D3 1,G#3 1,G3 .5,G3u .5', 'G3 1,C4 1,D3 1,D#3 1,D3 .5,D3u .5', 'C4 1,G3 1,G3 1,G#3 1,G3 .5,G3u .5', 'G#3 1,C4 1,G3 1,D3! .5,D3u .5,D4h .5,D3u .5'),
          'D2 5|G2 5|C2 5|G#2 5|D2! 3,G#2x .5,r 1.5|G2! 3,D#2x .5,r 1.5|C2! 3,G#2x .5,r 1.5|G#2! 3,D2! 2'] },
      // the umbrella says its name, kara-kasa-pyon, kasa-pyon, on one leg (the G); the lantern opens its mouth over a fifth, and the second time a half step wider. The march goes on low in the others
      { name: 'one by one', bpm: 124, mark: 'mf',
        one: [bars('C5 .5,n:G4 .5,D5 .5,n:G4 .5,C5t2 1,D5 .5,n:G4 .5,C5t2 1', 'C5 .5,n:G4 .5,D#5 .5,n:G4 .5,D5t1 1,D#5 .5,n:G4 .5,D5t1 1', '>7-10 1,D5w 2,C5^2~@.5 2', '>8-11 1,D#5 2,D5w 2'), bars('r 2.5,f:C4_ .5,r 1.5,f:C4_ .5', 'r 2.5,f:C4_ .5,r 2', 'r 1,n:G4_ 1,f:D4_ .5,f:G4_ .5,r .5,f:G#4_ .5,r 1', 'r 1,n:G#4_ 1,f:G4_ .5,f:D#4_ .5,r .5,f:G4_ .5,r 1')],
        two: bars('G3 1,G3 .5,D4 .5,C4 1,r .5,D4 .5,C4 1', 'C4 1,C4 .5,D#4 .5,D4 1,r .5,D#4 .5,D4 1', '*D4+G4 2.5,~G3 .5 1,*G#3+C4 2', '*C4+G#4 2.5,~G#3 .5 1,*D4+G4 2'),
        band: ['G3 .5,G3u .5,r 1.5,C4u! .5,D3 1,G3 1|G3 .5,G3u .5,r 1.5,C4u! .5,G#3 1,G3 1|D3 .5,G3u .5,D3 .5,G#3 .5,G3 .5,C4u .5,r .5,G#3 .5,G3 1|C4 .5,C4u .5,G#3 .5,G3 .5,D#3 .5,C4u .5,D3 1,G3 1',
          'C2! 3,G2x .5,r 1.5|G2! 3,G#2x .5,r 1.5|D2! 3,G#2x .5,r 1.5|G#2! 3,D2! 2'] },
      { name: 'ladies', bpm: 124, mark: 'mf', one: [bars(LADIES), bars('n:G4_ 2,f:D4_ .5,f:G4_ .5,r 2', 'n:G4_ 2,f:D4_ .5,f:G4_ .5,r 2', 'n:G4_ 2,f:C4_ .5,f:G4_ .5,r .5,n:G4_ .5,r 1', 'r .5,f:D#4_ .5,r .5,n:G#3_ .5,f:C4_ .5,f:D#4_ .5,r .5,f:G3_ .5,n:G4_ 1')], two: bars(FLOW),
        band: ['D3 1,G3_ 1,D3_ 1,G#3 1,G3_ 1|G3 1,C4_ 1,G3_ 1,D#3 1,D3_ 1|C4 1,G3_ 1,G3_ 1,G3 1,C4_ 1|G#3 1,C4_ 1,G#3_ 1,C4 1,G3_ 1', 'D2 3,G#2x .5,r 1.5|G2 3,D#2x .5,r 1.5|C2 3,G2x .5,r 1.5|G#2 3,C2x .5,r 1.5'] },
      // the kappa: three drops between the steps and two; the tanuki: the hook on the lowest strings, with the hole drummed in
      { name: 'drips and drums', bpm: 124,
        one: [bars('C5 .5,n:G#4° 1,n:D#4° 1,n:C4° .5,C5 .5,n:G#4° 1,n:C5° .5', 'C5 .5,n:G4° 1,n:D#4° 1,n:C4° .5,D5 .5,n:G4° 1,n:C5° .5', 'D3 1,D3 .5,n:G#3 .5,G3 1,G#3 .5,n:G#3 .5,G3 .5,n:C5° .5', 'C4 1,C4 .5,n:D#4 .5,D4 1,>1-12 2'), bars('r 5', 'r 5', 'r .5,f:D4_ .5,r 1.5,f:C4_ .5,r 2', 'r .5,f:G3_ .5,r 1.5,f:G3_ .5,r 2')],
        two: bars('G#3 1,G3 .5,D#4 .5,C4 .5,~G3 .5 1,r .5,D#4 .5,D4 1', 'C4 1,C4 .5,D#4 .5,D4 .5,~G3 .5 1,r .5,D#4 .5,D4 1', 'D4 1,D4 .5,G#4 .5,G4 .5,~G3 .5 1,r .5,G#4 .5,G4 1', 'G4 1,G4 .5,G#4 .5,G4 .5,~G3 .5 1,*D4+G4 2'),
        band: ['G#3! .5,G#3u .5,r 1,D#4 .5,/G#4 .5,C4! 1,G3 1|G3! .5,G3u .5,r 1,D3 .5,C4u .5,G3! 1,G3 1|D3! .5,G3u .5,r 1,D3 .5,C4u .5,G#3! 1,G3 1|G3! .5,G3u .5,r 1,D3 .5,C4u .5,D3! .5,D3u .5,D3! .5,D3u .5',
          'G#2 3,D#2x .5,r 1.5|C2 3,G2x .5,r 1,C2! .5|D2x! .5,r .5,D2x .25,r .25,G#2x .25,r .25,G2x .5,r .5,G#2x .25,r .25,G#2x .25,r .25,G2x .5,C2! .5|C2x! .5,r .5,C2x .25,r .25,D#2x .25,r .25,D2x .5,r .5,*D2 2'] },
      // koto 2 sings a second voice
      { name: 'gate', bpm: 124, mark: 'f',
        one: [bars('D4+n:D3 1,D4 .5,n:G#4 .5,G4t1+n:G3 1,r .5,n:G#4 .5,G4+n:G3 .5,n:C5° .5', 'C4+n:G3 1,C4 .5,n:D#4 .5,D4t1+n:G3 1,r .5,n:D#4 .5,D4+n:G3 .5,n:C5° .5', 'G4+n:C4 1,G4 .5,n:D5 .5,C5t2+n:C4 1,r .5,n:D5 .5,C5+n:C4 .5,n:C5° .5', 'G#4+n:G#3 1,G4 .5,n:D#4 .5,C4 1,G4w+n:C4 2'), bars('r 2.5,f:G3_ .5,r 2', 'r 2.5,f:G3_ .5,r 2', 'r 2.5,f:G3_ .5,r 2', 'r 2.5,f:G#3_ .5,r .5,f:G3_ .5,r .5,f:G3_ .5')],
        two: bars('G3! 1,G3! .5,D#4! .5,D4! .5,~G3 .5 1,r .5,D#5! .5,D5! 1', 'G3! 1,G3! .5,G#3! .5,G3! .5,~G3 .5 1,r .5,G#4! .5,G4! 1', 'C4! 1,C4! .5,G4! .5,G4! .5,~G3 .5 1,r .5,G5! .5,G5! 1', 'C4! 1,C4! .5,G#3! .5,G#3! 1,*C4+G4 2'), band: [bars(S), bars(G)] },
      { name: 'dance', bpm: 124, one: [bars(DANCE, DANCE2), bars(D_LOW, D_LOW.slice(0, 3), D_END)], two: bars(M, M.slice(0, 3), M8), band: [bars(S, S.slice(0, 2), S7, S8), bars(G, G.slice(0, 3), G8)] },
      // everybody has the march, in calls that climb in fourths: D, G, C, and home. The hole is empty, and the monk is late
      { name: 'all', bpm: 124, mark: 'ff',
        one: bars('D4+n:D3 1,D4 .5,n:G#4 .5,G4t1+n:G3 1,r .5,n:G#4 .5,G4+n:G3 1', 'G4+n:G3 1,G4 .5,n:D5 .5,C5t2+n:C4 1,r .5,n:D5 .5,C5+n:C4 1', 'C5+n:C4 1,C5 .5,n:D#5 .5,D5t1+n:D4 1,r .5,n:D#5 .5,D5+n:D4 1', 'C5+n:C4 1,G#4 .5,n:G4 .5,D#4 1,D4w+n:D3 2'),
        two: bars('D5!+D4! 1,D5! .5,G#5! .5,G5!+G4! 1,r .5,G#5! .5,G5!+G4! 1', 'G5!+G4! 1,G5! .5,D5! .5,C5!+C4! 1,r .5,D5! .5,C5!+C4! 1', 'C5!+C4! 1,C5! .5,G#5!+D#5 .5,G5!+D5 1,r .5,G#5!+D#5 .5,G5!+D5 1', 'C5!+C4! 1,G#5! .5,G5! .5,D#5! 1,D5!+D4! 2'),
        band: ['D3! 1,D3 .5,G#3 .5,G3! 1,r .5,G#3 .5,G3! 1|G3! 1,G3 .5,D4 .5,C4! 1,r .5,D4 .5,C4! 1|C4! 1,C4 .5,D#4 .5,D4! 1,r .5,D#4 .5,D4! 1|C4! 1,G#3 .5,G3 .5,D#3 1,D3! 2',
          'D2! 1,D2 .5,G#2 .5,G2! 1,r .5,G#2 .5,G2! .5,C2! .5|G2! 1,G2 .5,D3 .5,C3! 1,r .5,D3 .5,C3! .5,C2! .5|C3! 1,C3 .5,D#3 .5,D3! 1,r .5,D#3 .5,D3! .5,C2! .5|C3! 1,G#2 .5,G2 .5,D#2 1,D2! 1,D2 1'] },
      // one string moves, and nothing else. Under it a low D rings, and A flat, the false fifth, becomes the true one; then a low C, and minor becomes major
      { name: 'first light', bpm: 124, mark: 'mf', bar: 6, one: bars('D4 1,D4 .5,n:G#4 .5,G4 1,G#4^1@.75! 3', 'C4 1,C4 .5,n:D#4 .5,D4 1,D#4^1@.75! 3'), two: bars('r 6', 'r 5,G4 .5,C5 .5'), band: ['r 6|r 5,D3 .5,A3 .5', 'D2 5,A2 1|C2 5,G2 1'] },
      // six beats: the echo is whole at last. Then the end of the ladies' tune; for A flat and E flat both players lift a string together; and all arrive at once
      { name: 'whole', bpm: 124, mark: 'mf', bar: 6, one: [bars('D5+n:D4 1,D5 .5,n:A5 .5,G5 1,D5 1,A5 1,G5 1', 'C4 1,C4 .5,n:D#4^1@.2 .5,D4 1,C5 1,C5 1,D5t2 1', 'G5+n:G4 3,D5+n:D4 1,C5t2 2', 'G#4^1@1! 3,C5+n:C4 3', 'D5+n:A5+f:D4 6'), bars('r 2.5,f:G4_ .5,r 3', 'r 2.5,f:G4_ .5,r 3', 'r 1.5,f:C5_ .5,f:G4_ 1,r 3', 'r 6', 'r 6')],
        two: bars('D4 1,G4_ 1,D4 1,D4! 1,D4 .5,G#4^1@.15 .5,G4 1', 'G4_ 1,G4_ 1,G4_ 1,C4! 1,C4 .5,D#4^1@.15 .5,D4 1', 'C4 .5,G4_ .5,C5_ .5,G4_ .5,C4_ .5,G4_ .5,G3 .5,D4_ .5,C4 .5,G4_ .5,C5_ .5,G4_ .5', 'D#4^1@1! 3,C4 1,G4 1,C5 1', 'D5!+D4! 1,D4 1,D5 1,r 3'),
        band: ['D3! 1,D3 .5,A3 .5,G3 1,D3! 1,A3 1,G3 1|G3 1,C4 1,G3 1,E4 1,C4 1,A3 1|C4 1,E4 1,C4 1,G3 1,C4 1,E4 1|r 1,A3 1,E4 1,C4 1,E4 1,G4 1|D3+A3! 6', 'D2! 3,A2! 3|C2! 3,G2! 3|C2! 3,G2 1,C2 2|r 1,A2! 2,C2! 3|D2!+A2! 2,D2 2.5,A2_ 1.5'] },
      { name: 'steps', bpm: 124, mark: 'mp', one: ['r 5', 'r 3,n:D5° 2'], two: 'r 5', band: ['r 5', 'r 1.5,D2_ 3.5'] },
    ],
  }), { far: [[0, 104], [20, 108]], march: [[0, 108], [40, 114]], 'one by one': [[0, 114], [20, 116]], ladies: [[0, 116]], 'drips and drums': [[0, 116], [20, 120]], gate: [[0, 120], [20, 122]], dance: [[0, 122], [40, 124]], all: [[0, 124], [15, 124], [20, 112]], 'first light': [[0, 108], [6, 94], [12, 88]], whole: [[0, 88], [12, 90], [18, 84], [24, 76], [30, 68]], steps: [[0, 66], [5, 60]] },
  [['far', 0], ['march', 0], ['one by one', 10, 'mp'], ['one by one', 12.5, 'f'], ['one by one', 15, 'mp'], ['one by one', 17.5, 'f'], ['drips and drums', 0, 'mf'], ['all', 15], ['whole', 0], ['whole', 24, 'f']]);
}
