// Hyakki yagyō, the night parade of a hundred spirits. Task: a march for somebody with one leg. Everything is said twice, and the second time it is one beat too short: three and two.
// The hook is the title itself, a half beat for each of its sounds: hya-k-ki-ya-gyo-o, (a hole), ya-gyo-o. Ten sounds, five beats: hyak ki-YA-gyō · ya-gyō!
// Three of the five beats belong to one koto and two to the other: one calls, the other steps on one and on four, into the hole, and answers. After two bars they change.
// The night has two dark half steps, A flat to G and E flat to D. At first light the left hand pushes both strings up: A flat becomes A, E flat becomes E.
// The two kotos are tuned alike but for the highest string: koto 2 has an A flat there, the top of the night, and koto 1 an A, which nobody touches before the sun is up.
export const hook = ['far', 5, 8];
export const about = {
  title: 'Hyakki yagyō 百鬼夜行, the night parade of a hundred spirits', by: 'Our own piece for two kotos, shamisen and bass koto, written on 25 December 2026',
  about: 'On a summer night the spirits walk through the red gates, and because the umbrella has only one leg, the whole parade limps. Everything is said twice, and the second time it is one beat too short: three beats and two. The tune is the title, a half beat for each of its sounds: hyakki yagyō – yagyō! One koto calls, the other answers.',
  parts: {
    far: ['Far away', 'A heavy step and a light one. Somebody answers before anybody has called. Then the whole call, plucked with bare fingers.'],
    march: ['The parade', 'The shamisen falls into step. One koto calls for three beats, the other puts its foot down and answers for two, and after two bars they change places. In the second line first a giant answers, then somebody tiny.'],
    'one by one': ['The umbrella and the lantern', 'Kara-kasa-pyon, kasa-pyon: koto 1 is the umbrella, says its name and hops. Then koto 2 is the lantern and opens its mouth, and the second time a half step wider.'],
    ladies: ['The ladies without feet', 'They do not step, they glide, one koto after the other, and what one lady does the other does again, two beats later and lower.'],
    'drips and drums': ['The kappa and the tanuki', 'The drops fall from koto to koto, note by note. Then both drum on the belly of the tanuki: pon poko pon, poko pon.'],
    gate: ['The red gate', 'Koto 2 has the whole march, call and echo, and koto 1 a second voice.'],
    dance: ['The dance under the gate', "The ladies' tune on top of the march. Halfway the kotos change places, and the tanuki drums into the hole."],
    all: ['A hundred spirits', 'The march in both kotos, up to the highest string of the night, and from there down over all the others.'],
    'first light': ['First light', 'The echo has always fallen. Now the left hand lifts it, first in one koto, then in the other.'],
    whole: ['Two legs', 'Six beats: the step that was always missing is there, the echo is as long as the call, and nobody limps any more.'],
    steps: ['Going home', 'The last call and the last echo, and all are home. Then a step, a bell and the other step.'],
  },
};
export default function ({ piece: build, phrased, bend, strings, sangen, bass, bars, rests }) {
  // two fingers that a phone can hold, and how the lines are shaped (phrased in ../../docs/shows.js); the values are Codex's
  const piece = score => phrased(build(score), {
    grips: [{ '1/2': 7, '2/1': 5, '4/2': 7 }, { '10/10': 5, '11/11': 6, '7/5': 1, '9/7': 2, '4/2': 7 }],
    sway: [5, 17],
    arcs: { march: [.4, 0, .8, -.3, .5, 0, 1, .2], 'drips and drums': [.4, -.5, .9, 1.25], dance: [.25, .7, 1, -.4, .35, .85, 1.35, -.3], whole: [.2, .6, 1.1, 1.5, .6], steps: [-.5, -1.5] },
    under: { 'march 4': -1.3, 'march 5': -1.3 },
  });
  const NIGHT = 'D3 G3 G#3 C4 D4 D#4 G4 G#4 C5 D5 D#5 G5', DEEP = strings('C2 D2 D#2 G2 G#2 A2 C3 D3 D#3 E3 G3 G#3 A3 C4 D4 D#4 E4');
  // ---- the march is shared ---- call: hya-k-ki-ya-gyo-o, three beats, and two of rest. foot: the other koto. It steps on one, hops, steps on four, into the hole of the call, and answers ya-gyo-o. On Easy one has the beats 1 2 3 and the other 1 4 5
  const call = (a, b, c) => `${a} 1,${a} .5,n:${b} .5,${c} 1,r 2`, foot = (one, hop, four, b, c) => `${one} 2.5,n:${hop}- .5,${four} .5,n:${b} .5,${c} 1`;
  // what lies under it on Hard: after the call and before the next bar, and on two under the call of the other
  const UNDER = 'r 2.5,f:G3_ .5,r 1.5,f:G3_ .5', LAST = 'r 4.5,f:G3_ .5', TWO = 'r 1,f:G3_ 1,r 3';
  // ---- the ladies' tune. It was made to fit on top of the march. The first half stays open on E flat, the second comes home; on the last eighth the drop of the kappa ----
  const SONG = ['D5w+n:D4 3,C5 .5,n:D#5 .5,D5 .5,n:C5° .5', 'C5w+n:C4 3,C5 .5,n:G#4 .5,G4t1 .5,n:C5° .5', 'D#5+n:G4 3,D5t1 1,C5 .5,n:C5° .5', 'G#4+n:G#3 1,C5t2+n:C4 2,D#5+n:G4 2'], HOME = ['D5w+n:D4 3,C5 .5,n:D#5 .5,D5t1 .5,n:C5° .5', 'C5w+n:C4 3,C5 .5,n:G#4 .5,G4t1 .5,n:C5° .5', 'G5!+n:G4 3,D#5 .5,n:D5 .5,C5t2 .5,n:C5° .5', 'G#4+n:G#3 1,C5t2+n:C4 2,D5w+n:D4 2'];
  const BELOW = ['r 2,f:G4_ .5,f:G3_ .5,r 2', 'r 2,f:G4_ .5,f:G3_ .5,r 2', 'r 2,f:C4_ .5,f:G3_ .5,r .5,n:D4_ .5,r 1', 'r .5,f:D#4_ .5,r 1.5,f:D#4_ .5,r 2'];
  // the march under it. HOLE: the umbrella hops after one, the lantern scrapes before the hole. DRUM: the tanuki drums into the hole, pon poko pon, poko pon
  const HOLE = ['D4+n:D3 .5,f:G3_ .5,D4 .5,n:G#4 .5,G4t1 .5,~G3 .5 1,r .5,n:G#4 .5,G4 1', 'C4+n:G3 .5,f:G3_ .5,C4 .5,n:D#4 .5,D4t1 .5,~G3 .5 1,r .5,n:D#4 .5,D4 1', 'C4+n:G3 .5,f:G3_ .5,G3 .5,n:D4 .5,C4t2 .5,~G3 .5 1,r .5,n:D4 .5,C4 1', 'G#4+n:G#3 1,G4 .5,n:D#4 .5,C4 1,G4- 2'];
  const DRUM = ['D4+n:D3 .5,f:G3_ .5,D4 .5,n:G#4 .5,G4+n:G3 1,G#4 .5,n:G#4 .5,G4t1+n:G3 1', 'C4+n:G3 .5,f:G3_ .5,C4 .5,n:D#4 .5,D4+n:G3 1,D#4 .5,n:D#4 .5,D4t1+n:G3 1', 'C4+n:G3 .5,f:G3_ .5,G3 .5,n:D4 .5,C4+n:G3 1,G3 .5,n:D4 .5,C4t2+n:G3 1', 'G#4+n:G#3 1,G4 .5,n:D#4 .5,C4 1,G4- 2'];
  // ---- the others keep the beat: three and two ----
  // shamisen. S: it walks, and it hops along with the umbrella, twice on one string (u), the second time higher. WALK: a stroke on every beat
  const S = ['D3+G3! .5,G3u .5,r 1,D3 .5,C4u .5,G#3+D#4! 1,G3 1', 'D#3+G3! .5,G3u .5,r 1,D3 .5,C4u .5,D#3+G#3! 1,D3 1', 'C4+G4! .5,G3u .5,r 1,G3 .5,C4u .5,G3+D4! 1,C4 1', 'G#3+D#4! .5,G#3u .5,r 1,G#3 .5,C4u .5,C4+G4 1,G3 1'], WALK = ['D3+G3! 1,G3u 1,D3 1,G#3! 1,G3u 1', 'D#3+G3! 1,G3u 1,D3 1,G#3! 1,D3u 1', 'C4+G4! 1,G3u 1,G3 1,G3! 1,C4u 1', 'G#3+D#4! 1,C4u 1,G#3 1,D3+G3! 2'];
  // bass koto. B: the heavy step on one, the tanuki's belly in the hole (stopped strokes, x), and on the last eighth the monk with one eye, always on the lowest string. STEPS: when koto 2 drums, only the steps
  const B = ['D2! 2,D2x .5,r .5,G#2x .25,r .25,G#2x .25,r .25,G2x .5,C2 .5', 'G2! 2,G2x .5,r .5,D#2x .25,r .25,D#2x .25,r .25,D2x .5,C2 .5', 'C2! 2,C2x .5,r .5,G2x .25,r .25,G2x .25,r .25,C2x .5,C2 .5', 'G#2! 2,G#2x .5,r .5,G2x .25,r .25,G2x .25,r .25,G2x .5,C2 .5'], STEPS = ['D2! 3,G#2! 1,G2! 1', 'G2! 3,D#2! 1,D2! 1', 'C2! 3,G2! 1,C2! 1', 'G#2! 3,D2! 2'];
  const p = piece({
    id: 'hyakki-yagyo', title: 'Hyakki yagyō', scene: 'spirits', both: true, even: true, expressed: true, strings: strings(`${NIGHT} A5`), second: strings(`${NIGHT} G#5`), bar: 5, taste: [1, 0, 14.9], players: [sangen(1.25, strings('D3 G3 D4')), bass(.092, DEEP)],
    sections: [
      { name: 'far', bpm: 124, mark: 'p', lead: '2 1/2 1/2 2/1', place: ['1 .8/1.2 .8/1.2 1/1.3', '1 1/1.3 1/1.3 .8/1.2'],
        one: [bars('D3- 3,G3- 2', call('D4p', 'G#4p', 'G4p'), call('C4p', 'D#4p', 'D4p'), foot('G3-', 'C4', 'G3-', 'D5p', 'C5p')), bars('r 5', UNDER, LAST, 'r 1,f:C4_ 1,r 3')],
        two: [bars('r 3.5,n:G#4p .5,G4p 1', foot('D3-', 'D4', 'G3-', 'G#4p', 'G4p'), foot('G3-', 'G3', 'D3-', 'D#4p', 'D4p'), call('G3p', 'D4p', 'C4p')), bars('r 5', TWO, TWO, LAST)],
        band: [rests(4, 5), 'D2_ 5|D2_ 5|G2_ 5|C2_ 5'] },
      // now koto 2 has the first call, and after two bars it goes to the other. In the second line koto 1 answers first as a giant, then as somebody tiny
      { name: 'march', bpm: 124, mark: 'mp', lead: '2/1 2/1 1/2 1/2 2/1 2/1 1/2 12', place: ['.6/1 .6/1 0/.6 0/.6 .6/1 .6/1 0/.6 0', '0/.6 0/.6 .6/1 .6/1 0/.6 0/.6 .6/1 0'],
        one: [bars(foot('D3', 'D4', 'G3', 'G#4', 'G4t1'), foot('G3', 'G3', 'D3', 'D#4', 'D4t1'), call('G4', 'D5', 'C5t2'), 'G#4 1,G4 .5,n:D#4 .5,C4t2 1,r .5,n:D#4- .5,C4- 1', foot('D3!+n:G3', 'D3', 'D3!+n:G3', 'G#3!+f:D#4', 'G3!+n:D4'), foot('G3', 'G3', 'D3', 'D#5+f:G#4°', 'D5+n:G4°'), 'C5t2+n:C4 1,C5 .5,n:D#5 .5,D5 1,r 2', 'G#4+n:G#3 1,D#4 .5,n:C4 .5,G3 1,D3 .5,n:G3- .5,D4w- 1'), bars(TWO, TWO, UNDER, 'r 3,f:G3_ 1.5,f:G3_ .5', TWO, TWO, UNDER, 'r 5')],
        two: [bars(call('D4', 'G#4', 'G4t1'), call('C4!', 'D#4', 'D4t1'), foot('C4', 'C4', 'G3', 'D5', 'C5t2'), 'G#3 2.5,n:G3- .5,G4w 2', call('D4', 'G#4', 'G4t1'), call('C4!', 'D#4', 'D4t1'), foot('G3', 'D4', 'G3', 'D#5', 'D5t1'), 'C5+n:C4 1,G#4 .5,n:G4 .5,D#4 1,D4w+n:D3 2'), bars(UNDER, LAST, TWO, 'r 1,f:D#4_ 1,r 3', LAST, LAST, 'r 1,f:G4_ 1,r 3', 'r 5')],
        band: [bars('D3 1,r 1,G3u_ 1,D3 1,G3u_ 1', 'G3 1,r 1,G3u_ 1,D3 1,G3u_ 1', 'C4 1,r 1,G3u_ 1,G3 1,C4u_ 1', 'G#3 1,r 1,C4u_ 1,G3_ 1,C4u_ .5,D3u_ .5', 'D3 1,G3u 1,D3 1,G3 1,D3u 1', 'G3 1,C4u 1,G3 1,D3 1,G3u 1', 'C4 1,G3u 1,D3 1,G3 1,D3u 1', 'G#3 1,C4u 1,G3 1,D3! 1,D3u 1'),
          'D2x 2,r 1,G2x .5,r 1.5|G2x 2,r 1,D2x .5,r 1.5|C2x 2,r 1,G2x .5,r 1.5|G#2x 2,r 1,G2x .5,r 1.5|D2x! 2,r 1,D2x .5,r 1.5|G2x 2,r 1,D2x .5,r 1.5|C2x! 2,r 1,G2x .5,r 1.5|G#2x! 2,r 1,D2x! 2'] },
      // koto 1 is the umbrella and says its name, kara-kasa-pyon, kasa-pyon, on one leg (the G); koto 2 is the lantern and opens its mouth over a fifth, and the second time a half step wider. Whoever is no spirit marches on, low
      { name: 'one by one', bpm: 124, mark: 'mf', lead: '1 1 2 2', place: ['-1 -1 .6', '.6 .6 0'],
        one: [bars('C5 .5,n:G4 .5,D5 .5,n:G4 .5,C5t2 1,D5 .5,n:G4 .5,C5t2 1', 'C5 .5,n:G4 .5,D#5 .5,n:G4 .5,D5t1 1,D#5 .5,n:G4 .5,D5t1 1', 'D3 1,D3 .5,n:G#3 .5,G3 1,r .5,n:G#3 .5,G3 1', 'G#3 1,G3 .5,n:D#4 .5,C4t2 1,r .5,n:D#4 .5,D4t1 1'), bars('r 2.5,f:C4_ .5,r 1.5,f:C4_ .5', 'r 2.5,f:C4_ .5,r 1.5,f:C4_ .5', 'r 2.5,f:D3_ .5,r 1.5,f:D3_ .5', LAST)],
        two: [bars('G3 1,G3 .5,n:D4 .5,C4t2 1,r .5,n:D4 .5,C4 1', 'C4 1,C4 .5,n:D#4 .5,D4t1 1,r .5,n:D#4 .5,D4 1', '>7-10 1,D5- 2,C5^2~@.5 2', '>8-11 1,D#5- 2,D5w 2'), bars(UNDER, UNDER, 'r 1,n:*D5 2,r 1.5,f:G4_ .5', 'r 1,n:*D#5 2,r 1.5,f:C5_ .5')],
        band: ['G3 .5,G3u .5,r 1.5,C4u! .5,D3 1,G3 1|G3 .5,G3u .5,r 1.5,C4u! .5,G#3 1,G3 1|D3 1,G3u 1,D3 1,C4 1,G3u 1|G#3 1,G3u 1,C4 1,D3 1,G3u 1', 'C2! 3,G2x .5,r 1.5|G2! 3,G#2x .5,r 1.5|D2! 3,G#2x .5,r 1.5|G#2! 3,D2! 2'] },
      // the ladies glide. The first is koto 2, then koto 1. The turn at the end of each bar the lower koto does again while the upper one holds her tone
      { name: 'ladies', bpm: 124, mark: 'mf', lead: '2 2 1 1',
        one: [bars('D3- 1,n:G3- 1,G3/D4- 3', 'C4- .5,n:D#4- .5,D4t1- 1,C4- 3', 'G4/C5/D#5 3,D5t1 1,C5 1', 'C4/D#4/G#4 1,C5^2~@.5 2,D#5 2'), bars('r 2.5,f:G4_ .5,r 2', 'r 2.5,f:G3_ .5,r 2', 'r 1.5,f:C4_ .5,r 3', 'r 3.5,f:C5_ .5,r 1')],
        two: [bars('D4/G4/D5^1~@.5 3 1.8,C5 .5,n:D#5 .5,D5t1 1', 'D#4/G4/C5w 3,C5 .5,n:G#4 .5,G4t1 1', 'C4- .5,n:G#3- .5,G3- 1,G4w- 3', 'C4- 2,G4- 1,G#4- 2'), bars('r 1,f:G4_ 1,r 3', 'r 1.5,f:G4_ .5,r 3', 'r 3.5,f:D4_ .5,r 1', TWO)],
        band: ['r 1,G3 1,G3 1,r 1,G3u 1|r 1,G3 1,G3 1,r 1,G3u 1|r 1,G3 1,G3 1,r 1,C4u 1|r 1,C4 1,C4 1,r 1,C4u 1', 'D2 3,G#2x .5,r 1.5|G2 3,D#2x .5,r 1.5|C2 3,G2x .5,r 1.5|G#2 3,C2x .5,r 1.5'] },
      // the kappa: three drops and two, falling from koto to koto, and each has its splash (a harmonic) in the other. The tanuki: the hook with the hole drummed in
      { name: 'drips and drums', place: ['.15/.8 .15/.8 .7 .45', '.8/.15 .8/.15 .7 .45'], bpm: 124, lead: '12 12 12 12',
        one: bars('D#5 1.5,n:D#4° .5,G#4 1.5,n:G#4° .5,C5 1', 'r .5,n:C5° .5,D#5 1.5,f:D#4° .5,G5 1.5,f:G4° .5', 'D3+f:G3 1,D3 .5,n:G#3 .5,G3+f:D3 1,G#3 .5,n:G#3 .5,G3+f:D3 1', 'C4+f:G3 1,C4 .5,n:D#4 .5,D4t1 1,>1-12 2'),
        two: [bars('r .5,n:G#4° .5,C5 1.5,f:C4° .5,D#5 1.5,f:C5° .5', 'G5 1.5,n:G4° .5,C5 1.5,n:C5° .5,D5 1', 'D4+f:G3 1,D4 .5,n:G#4 .5,G4+f:D4 1,G#4 .5,n:G#4 .5,G4t1+f:D4 1', 'C5t2+f:G4 1,C5 .5,n:D#5 .5,D5 1,D5- 2'), 'r 5|r 5|r 5|r 3,n:*G4 2'],
        band: ['G#3 1,r 1,G#3u_ 1,C4 1,G#3u_ 1|G3 1,r 1,C4u_ 1,C4 1,G3u_ 1|D3! 1,D3u 1,G3 1,G#3! 1,G3u 1|C4! 1,C4u 1,D3 1,D3! 1,D3u 1', 'G#2 3,D#2x .5,r 1.5|C2 3,G2x .5,r 1.5|D2! 3,G#2x .5,r 1.5|C2! 3,D2! 2'] },
      // koto 2 has the whole march for the first time, call and echo; koto 1 the second voice, which jumps up in the echo
      { name: 'gate', bpm: 124, mark: 'f', lead: '2 2 2 2', place: [null, '0/1'],
        one: bars('G3 .5,f:G3_ .5,G3 .5,n:D#4 .5,D4 .5,f:C4_ .5,r .5,n:D#5- .5,D5- .5,n:C5° .5', 'G3 .5,f:G3_ .5,G3 .5,n:G#3 .5,D3 .5,f:G3_ .5,r .5,n:G#4 .5,G4t1 .5,n:C5° .5', 'C4 .5,f:G3_ .5,C4 .5,n:G4 .5,G4t1 .5,f:C4_ .5,r .5,n:G5 .5,G5 .5,n:C5° .5', 'C4 .5,f:G#3_ .5,C4 .5,n:G#3 .5,G#3 1,>11-2 2'),
        two: [bars('D4+n:D3 1,D4 .5,n:G#4 .5,G4t1+n:G3 .5,~G3 .5 1,r .5,n:G#4 .5,G4+n:G3 1', 'C4+n:G3 1,C4 .5,n:D#4 .5,D4t1+n:G3 .5,~G3 .5 1,r .5,n:D#4 .5,D4+n:G3 1', 'G4+n:C4 1,G4 .5,n:D5 .5,C5t2+n:C4 .5,~G3 .5 1,r .5,n:D5 .5,C5+n:C4 1', 'G#4+n:G#3 1,G4 .5,n:D#4 .5,C4t2 1,G4w+n:C4 2'), bars(LAST, LAST, LAST, 'r 5')],
        band: [bars(S), bars(B)] },
      // two tunes at once. Halfway the kotos change places, the tune comes home, and the hole is drummed in
      { name: 'dance', place: ['.45 .4 .35 .2 -.15 0 -.15 0', '-.15 0 -.15 0 .45 .4 .35 .2'], bpm: 124, lead: '12 12 12 12 12 12 12 12',
        one: [bars(HOLE, HOME), bars(rests(3, 5), 'r 3,n:*C4 2', BELOW)], two: [bars(SONG, DRUM), bars(BELOW, rests(3, 5), 'r 3,n:*D4 2')],
        band: [bars(S, WALK), bars(B, STEPS)] },
      // everybody has the march, in calls that climb in fourths: D, G, C, and home. The hole is empty. At the end koto 2 runs down from the last note, and the night is over
      { name: 'all', bpm: 124, mark: 'ff', lead: '12 12 12 12',
        one: bars('D4+f:D3 1,D4 .5,n:G#4 .5,G4t1+n:G3 1,r .5,n:G#4 .5,G4+f:G3 1', 'G4+f:G3 1,G4 .5,n:D5 .5,C5t2+n:C4 1,r .5,n:D5 .5,C5+f:C4 1', 'C5+f:C4 1,C5 .5,n:D#5 .5,D5t1+n:D4 1,r .5,n:D#5 .5,D5+f:D4 1', 'C5+f:C4 1,G#4 .5,n:G4 .5,D#4 1,D4w+f:D3 2'),
        two: bars('D5+f:D4 1,D5 .5,n:G#5 .5,G5!+f:G4 1,r .5,n:G#5 .5,G5!+n:G4 1', 'G5!+f:G4 1,G5! .5,n:G5! .5,D#5+f:G4 1,r .5,n:G5! .5,D#5+f:G4 1', 'C5+f:C4 1,C5 .5,n:G#5 .5,G5!+f:G4 1,r .5,n:G#5 .5,G5!+n:G4 1', 'C5+f:C4 1,G#5 .5,n:G5! .5,D#5 1,>10-1 2'),
        band: ['D3+G3! 1,D3+G3 1,G3+D4! 1,r 1,G3+D4! 1|G3! 1,G3 1,C4+G4! 1,r 1,C4+G4! 1|C4+G4! 1,C4+G4 1,G3+D4! 1,r 1,G3+D4! 1|C4+G4! 1,G#3+D#4 1,D#3 1,D3+G3! 2', 'D2! 1,D2 1,G2! 2,G2! 1|G2! 1,G2 1,C2! 2,C2! 1|C2! 1,C2 1,D2! 2,D2! 1|C2 1,G#2_ 1,D#2_ 1,D2x 2'] },
      // one string moves, and nothing else. Then a low D is struck, and A flat, the false fifth, has become the true one; then a low G and C, and minor has become major
      { name: 'first light', bpm: 124, mark: 'mp', bar: 6, lead: '1/2 2/1',
        one: bars('D4 1,D4 .5,n:G#4 .5,G4t1 1,r 1,D3 1,D4 1', 'G3- 3,D#4^1@.75! 3'), two: bars('D3 3,G#4^1@.75! 3', 'C4! 1,C4! .5,n:D#4 .5,D4t1 1,r 1,G3 1,G4 .5,n:C5 .5'), band: ['D3 5,D3u_ 1|G3 5,G3u_ 1', 'D2x 2,r 3,A2x_ 1|C2x_ 2,r 3,G2x_ 1'] },
      // six beats: the echo is as long as the call, and the step that was always missing, on four, is put down. Then the ladies' tune on top of the march, in six, and once more the hook
      { name: 'whole', place: ['0/.7 .7/0 .35 .15 0', '.7/0 0/.7 .35 .15 0'], bpm: 124, mark: 'mf', bar: 6, lead: '1/2 2/1 12 12 12',
        one: [bars('D5+n:D4 1,D5 .5,n:A5 .5,G5!+n:G4 1,r 3', 'G3- 2,D3- 1,C5 1,D5^2@.1 1,D5 1', 'G5!+n:G4 3,D5+n:D4 1,C5t2 2', 'G#4^1@1! 3,C5t2+n:C4 3', 'D5+n:D4 1,D5 .5,n:A5 .5,G5!+f:G4 1,D5+n:D4 1,A5!+f:D5 1,G5!+f:G4 1'), bars('r 4.5,f:A5_ .5,r 1', 'r 6', 'r 1.5,f:G4_ .5,f:C5_ 1,r 3', 'r 1,n:A5- 2,r 3', 'r 6')],
        two: [bars('D3- 2,G3- 1,D4 1,G#4^1@.1 1,G4t2 1', 'C4! 1,C4! .5,n:D#4^1@.1 .5,D4t2 1,r 3', 'C4 1,C4 .5,n:D4 .5,G4t2 1,D4 1,C4 .5,n:C4 .5,D4 1', 'D#4^1@1- 3,C4 1,G4 1,C5 1', 'D4+n:D3 1,D4 .5,n:D5 .5,G4t2+f:G3 1,D4+n:D3 1,D5+f:D4 1,G4+f:G3 1'), bars('r 1,f:D4_ 1,r 4', 'r 3,f:C4_ 1,f:G4_ 2', 'r .5,f:G4_ .5,r 1.5,f:C5_ .5,r .5,f:G4_ .5,r 2', 'r 6', 'r 6')],
        band: ['D3! 1,r 1,D3u 1,D3! 1,r 1,G3u 1|G3 1,r 1,G3u 1,C4 1,r 1,G3u 1|C4 1,r 1,G3u 1,G3 1,C4 1,G3u 1|C4 1,A3 1,E4u 1,C4 1,r 1,G3u 1|D3+A3! 1,r 1,D3u 1,D3+A3! 1,r 1,G3u 1', 'D2x! 2,r 1,A2x 2,r 1|C2x 2,r 1,G2x 2,r 1|C2x 2,r 1,G2 1,C2x 2|C2x_ 1,A2x_ 2,C2x_ 2,r 1|D2x! 2,r 1,A2x! 2,r 1'] },
      // the last call goes down from C to G, and koto 1 lifts the A; the last echo goes on down to C, and koto 2 lifts the E; and all are home. Then two steps, one of each koto, and between them the bell of the shrine
      { name: 'steps', bpm: 124, mark: 'f', bar: 6, lead: '1/2 12',
        one: bars('C5+n:C4 1,G#4^1@.1! 1,G4t2 1,C4- 2,G3- 1', 'D3/D4/D5!+n:A5 3,D3 1,n:D5° 2'), two: bars('C4- 2,G3- 1,D#4^1@.1! 1,D4t2 1,C4 1', 'D3/D4!+n:D5 3,r 2,D3p- 1'),
        band: ['C4 1,r 1,G3u 1,G3 1,G3 1,G3 1|D3+A3! 6', 'C2x 2,r 1,C2x_ 1,G2x_ 1,C2x_ 1|D2+A2_ 3,r 3'] },
    ],
  });
  // the rolls on two strings lie under the last long note of a tune: the notation has no sign for that
  for (const n of [...p.notes, ...p.second.notes]) if (n.strings) n.v = .3;
  // the speed: one curve, up to the hundred spirits, down with the first light, and slower over the last five bars
  return bend(p, { far: [[0, 104], [20, 108]], march: [[0, 108], [40, 114]], 'one by one': [[0, 114], [20, 116]], ladies: [[0, 116]], 'drips and drums': [[0, 116], [20, 120]], gate: [[0, 120], [20, 122]], dance: [[0, 122], [40, 124]], all: [[0, 124], [10, 123], [20, 112]], 'first light': [[0, 110], [6, 97], [12, 90]], whole: [[0, 89], [12, 90], [18, 86], [24, 81], [30, 74]], steps: [[0, 73], [6, 63], [12, 58]] },
  [['far', 0], ['march', 0], ['one by one', 10, 'mp'], ['one by one', 12.5, 'f'], ['one by one', 15, 'mp'], ['one by one', 17.5, 'f'], ['drips and drums', 0, 'mf'], ['all', 15], ['first light', 0], ['first light', 3, 'f'], ['first light', 6, 'mp'], ['first light', 9, 'f'], ['whole', 0], ['steps', 8.5, 'mp']]);
}
