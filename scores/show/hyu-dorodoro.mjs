// Hyū-dorodoro ひゅーどろどろ, what ghosts sound like in the theatre. Task: frightening for fifteen seconds, and then the ghosts turn out to be dancers.
// The hook: three steps down over neighbouring strings (kōrorin), a hole where the foot should land, for ghosts have no feet, and then somebody floats up, each time somewhere else. It is a game for two: one koto takes the steps, the other floats up out of the hole, and then they change places.
// The tuning is its own mirror image around F sharp, the one friendly note. The opening does without it until the slide into the waltz. From then on the shakuhachi mostly holds it, the note that stays while the floor slides. The shamisen is the bones.
export const hook = ['waltz', 0, 3];      // the three steps. Who floats up after them is the other koto, and hooks.mjs counts each koto by itself
export const about = {
  title: 'Hyū-dorodoro ひゅーどろどろ, what ghosts sound like', by: 'Our own piece for two kotos, shakuhachi, shamisen and bass koto, written on 25 December 2026',
  about: 'Two in the morning in the old graveyard behind the temple. A bell, a drum, something that wails, something that knocks. For fifteen seconds it is frightening, and then the ghosts turn out to be dancers. Every part is another game for the two kotos.',
  parts: {
    mist: ['Two in the morning', 'The temple bell. Koto 1 takes three slow steps down, koto 2 wails, and behind a stone it knocks. Then the other way round. At last the two are the big drum together: one koto plays every "do", the other every "ro".'],
    waltz: ['The first dance', 'The knocks fall into time, and it is a waltz. One koto takes the steps. Where the foot should land the tune has a hole, for ghosts have no feet, and out of it the other koto floats up, each time somewhere else. After eight bars they change places.'],
    bones: ['Bones', 'The skeletons do have feet, and they stamp: the same steps upside down, first in koto 2, then in koto 1, and the shamisen rattles. The ladies giggle in the other koto. Nobody here can count to three for long.'],
    partners: ['Partners', 'Both tunes at once. Each skeleton takes a lady and throws her up when its foot comes down, and then the kotos change partners. The ghost children wave, first from one side, then from the other.'],
    moon: ['The clouds open', 'The ladies sigh and remember the ground. The kotos sing it to each other: four bars each, then two, then one. The tune stands on G, and no koto has a string for it. The shakuhachi sighs from G down to F sharp, and at the end both kotos press F sharp up to G. One after the other the bones fall silent.'],
    lantern: ['A lantern on the path', 'Somebody alive is coming: steps on the gravel, and a heart. All hide and play ghosts, very softly and at half speed, a step from each koto. Two knees knock. Then a child has to laugh, and the laugh needs both kotos, too.'],
    everybody: ['Everybody', 'Koto 2 has the tune and koto 1 dances round it. Then they change, and koto 2 follows one bar behind. Up she goes, higher, and the third time she takes a run-up.'],
    bow: ['One last turn', 'Lower and slower, as if they sank into the ground, and the last three steps together. The bell, and all lie down. A child waves once more, and between the two notes of its wave one bone knocks.'],
  },
};
export default function ({ piece: build, phrased, bend, strings, flute, sangen, bass, bars, times, rests, up }) {
  // two fingers that a phone can hold, and how the lines are shaped (phrased in ../../docs/shows.js); the values are Codex's
  const piece = score => phrased(build(score), {
    grips: [{ '1/2': 7, '5/3': 8, '4/2': 7, '9/7': 2, '6/4': 1, '10/8': 3, '11/9': 4, '12/11': 6, '3/1': 9, '2/1': 9, '8/6': 11 }, { '1/2': 7, '2/1': 9, '4/2': 7, '6/4': 1, '5/3': 8, '11/9': 4, '12/11': 6, '7/6': 11 }],
    sway: [4.9, 19], breath: [175, 35],
    arcs: { mist: [0, .4, -.5, .3, 0, -.4, .7, 0, 1.5, .6, 1.1, 1.6], partners: [0, .7, -.3, 1, .1, .7, -.3, 1.1, -.2, 1.35], moon: [0, .6, 1, -.5, 0, .6, 1, -.5, .3, 1, .3, 1.1, .6, 1.2, .7, -.7], bow: [.1, .8, .1, -.6, .3, -.6, -1.1, -.3, -1.5, -2] },
    under: { 'mist 9': -2.8, 'partners 10': -1 }, solo: { 'partners 10': 1 }, trim: { shamisen: 1.15 }, balance: { shakuhachi: { 'moon 4': -1.3 }, shamisen: { 'partners 3': -1, 'partners 10': -1.2, 'everybody 1': -1, 'everybody 10': -1 } },
  });
  const BOTH = strings('D3 A3 A#3 D4 D#4 F#4 A4 A#4 D5 D#5 F#5 A5 A#5');      // the same for both kotos, so that they can change places at any moment. G is missing: the bass stands on it, and at the end of "moon" both press a string up to it
  const DEEP = strings('D2 D2 D#2 F#2 G2 A2 A#2 D3 D#3 F#3 G3 A3 A#3 D4 D#4 F#4 A4');      // two strings on D2: the first is the temple bell and may ring, the second is the drum
  // ---- the tune ---- the steps: plain, opened by a rolled chord, with a laugh in it, light, broad, an octave lower; then the same figure looks out of another window, from A and from B flat; and the way home
  const FALL = 'D5! 1.5,f:A#4 .5,A4 1', OPEN = 'D4/F#4/D5 1.5,f:A#4 .5,A4t1 1', LAUGH = 'D5t1!+n:D4 1.5,f:A#4 .5,A4 1', LIGHT = 'D5t1 1.5,f:A#4 .5,A4 1', BROAD = 'D5+n:D4 1.5,f:A#4 .5,A4+n:A3 1', LOW = 'D4 1.5,f:A#3 .5,A3 1';
  const FROM_A = 'A4t1+n:A3 1.5,f:F#4 .5,D#4 1', FROM_B = 'A#4+n:A#3 1.5,f:A4 .5,F#4t1 1', HOME = 'F#4 1.5,f:A4 .5,A#4+n:A#3 1';
  // who floats up, each time somewhere else; and the ghost children wave: yoo-hoo, on the two beats of the knocks
  const GLIDE = 'r 1,D5^1! 2', GLIDE_A = 'r 1,A4^1! 2', HIGH = 'r 1,F#5+n:F#4 2', HIGHER = 'r 1,A5!+n:A4 2', WAVE = 'r 1,A5+n:A4 1,F#5+n:F#4 1';
  const BONES = 'r 1,A#3 1,D4 1';      // the steps upside down: two knocks, and a stamp on the next ONE
  const knock = (a, b, low, on = low) => `r 1,${a}p-+n:${low}p_ 1,${b}p-+n:${on}p_ 1`;      // whoever has no tune is a bone: a bare finger on two and three
  // ---- the others ---- the shamisen: a stopped stroke is a bone. On two and three; with a rattle between them; with a foot on ONE
  const low = list => list.split(' ').map(x => `${x}x 1.5,r 1.5`), bones = (a, b = a, mark = '') => `r 1,${a}x${mark} 1,${b}x${mark} 1`, rattle = (a, b = a, mark = '') => `r 1,${a}x${mark} .5,${a}ux_ .5,${b}x${mark} 1`, full = (one, a, b = a) => `${one} 1,${a}x .5,${a}ux_ .5,${b}x 1`;
  const swoop = (from, n, last) => Array.from({ length: Math.abs(n) - 1 }, (_, i) => `/${up(from, Math.sign(n) * (i + 1))}_ ${i === Math.abs(n) - 2 ? last : .25}`).join(',');      // a slow glide of the shakuhachi: every half tone on the way slides into the next, n of them, up or down
  // the drum of the theatre, a bare finger on the bass koto: four strokes to a beat, the first a little stronger, and the first of a bar stronger still. 0 is silence, 6 the loudest; below 0 it lies a half step higher, because the ghost has pressed its note up and the floor goes with it
  const ROLL = [null, ['p_', 'p_'], ['p', 'p_'], ['p!', 'p'], ['_', 'p!'], ['', '_'], ['!', '']], beat = (k, one) => k ? [0, 1, 1, 1].map(i => `s${k < 0 ? 3 : 2}${ROLL[Math.min(6, Math.abs(k) + (one && !i ? 1 : 0))][i]} .25`).join(',') : 'r 1', roll = (...n) => n.map((k, i) => beat(k, !i)).join(','), bell = (...n) => `D2_ 1,${n.map(k => beat(k)).join(',')}`;
  const heart = (x = 'D2') => `${x}p! .5,${x}p .5,r 2`;
  const p = piece({
    id: 'hyu-dorodoro', title: 'Hyū-dorodoro', scene: 'graves', both: true, even: true, expressed: true, strings: BOTH, second: BOTH, bar: 3, taste: [1, 0, 17.9], players: [flute(.85), sangen(1.43), bass(.135, DEEP)],
    sections: [
      // The hook three times as slow: three steps, a hole, a wail. First koto 1 steps and koto 2 wails, then the other way round. Whoever does not step rolls the drum and knocks, on two, on three, on both: that will be the waltz. Then "do" on the beat (koto 1) and "ro" after it (koto 2), and behind them the hyū of the shakuhachi
      { name: 'mist', bpm: 148, mark: 'mp', lead: '1 1 1 2 2 2 2 1 12 12 12 2', place: ['1 1 1 1 1 1 1 1 1 1 1 .3', '1 1 1 1 1 1 1 1 1 1 1 .3'],
        one: [bars('D5w!+n:D4 3', 'r 2,A#4!+n:A#3 1', 'A4w!+n:A3 3', 'r 2,A#3p! 1', 'D3- 3', 'n:A4° 1,D4p! 1,r 1', 'r 1,D4p! 1,D4p! 1', 'r 1,D5^1!+n:D4 2', 'D3! 1,D3 1,D3 1', 'D3! 1,D3! 1,D3! 1', 'r 1,D4p! 1,D4p! 1', 'r 1,D4p! 1,D4p! 1'),
          bars(rests(4, 3), 'n:*A3 3', rests(3, 3), times(2, 'r .5,f:D3_ .5,r .5,f:D3_ .5,r .5,f:D3_ .5'), rests(2, 3))],
        two: [bars('D3- 3', 'n:A3° 1,D4p! 1,r 1', 'r 2,D4p! 1', 'r 1,A4^1~!+n:D4 2', 'D4w!+n:D3 3', 'r 2,A#3!+n:A#4 1', 'A3!+n:D3 3', 'r 2,A#3p! 1', 'r .5,A3 1,A3 1,A3 .5', 'r .5,A#3! 1,A#3! 1,A#3! .5', 'r .5,A3! 1,A3! 1.5', '>1-13 2.5,r .5'),
          bars('n:*A3 3', rests(7, 3), times(2, 'f:D3_ .5,r .5,f:D3_ .5,r .5,f:D3_ .5,r .5'), 'f:D3_ 1,f:D3_ 2', 'r 3')],
        band: [bars('r 3', 'r 1,D4^_ 2', '=D4_> 2.5,r .5', 'r 3', 'r 1,D5^_ 2', '=D5w_ 3', `=D5_ .875,${swoop('D5', -5, .25)},/A4_> .625,r .5`, 'r 3', 'r 3', `D5^_ .875,${swoop('D5', 7, .25)},/A5w_ .625`, '=A5_ 3', '-A5_< 2.5,r .5'),
          bars(rests(4, 3), 'r 2,D4x_ 1', rests(5, 3), bones('D4', 'D4', '_'), bones('D4')),
          bars(bell(0, 1), roll(2, 3, 3), roll(3, 3, 3), roll(3, 2, 1), bell(1, 2), roll(2, 3, 3), roll(3, 3, 3), roll(3, 2, -2), bell(0, 1), roll(2, 3, 3), roll(4, 4, 4), roll(4, 4, 5))] },
      // Steps in one koto, floating up in the other, and whoever has no tune knocks on two and three. After eight bars they change places. In the holes only the bass koto sounds, where the foot of the living would be; at the end of every eight bars the foot does land
      { name: 'waltz', bpm: 148, mark: 'mf', lead: '1 2 1 2 1 1 2 2 2 1 2 1 2 2 1 1', place: ['-1 0 -1 0 -1 -1 0 0 0 .5 0 .5 0 0 .5 .5', '0 .5 0 .5 0 0 .5 .5 -1 0 -1 0 -1 -1 0 0'],
        one: [bars(OPEN, knock('F#4', 'D#4', 'A#3'), FALL, knock('F#4', 'D4', 'A3'), 'D#5 1,D5 1,A#4 1', 'D5 1,A4^1~@.5! 2', knock('D5', 'D5', 'D4', 'A4'), 'r 1,F#5-+n:A4_ 1,D5-+n:F#4_ 1',
          knock('D5', 'F#5', 'D4', 'A#4'), GLIDE_A, knock('D5', 'F#5', 'D4', 'A4'), HIGHER, 'A#3- 1,D#4- 1,F#4- 1', knock('F#4', 'D4', 'D4', 'D3'), HOME, 'D5w!+n:D4 3'),
          bars('r 1,n:A3_ 1,r 1', 'r 2.5,f:A#3p_ .5', 'r 1,n:A3_ 1,r 1', 'r 2.5,f:A#3p_ .5', 'r 2.5,f:F#4_ .5', 'r 2,n:D4_ .5,f:F#4_ .5', 'r 2.5,f:A4p_ .5', 'r 2.5,f:F#4_ .5',
            'r 2.5,f:A#4p_ .5', 'r 2,n:A#3_ .5,f:D#4_ .5', 'r 2.5,f:A4p_ .5', 'r 2,n:D4_ .5,f:F#4_ .5', 'r .5,f:F#4_ .5,r .5,f:A#4_ .5,r .5,f:D#4_ .5', 'r 2.5,f:A#3p_ .5', 'r 1,n:A#3_ 1,r 1', 'r 3')],
        two: [bars(knock('F#4', 'D4', 'A3'), GLIDE, knock('F#4', 'D4', 'A3'), HIGH, 'A#3- 1,D4- 1,F#4- 1', 'A4- 1,F#4- 2', FROM_B, 'A4w!+n:A3 3',
          FROM_A, knock('F#4', 'D#4', 'D4', 'A#3'), FROM_B, knock('F#4', 'D4', 'A3'), 'F#5+n:F#4 1,D#5+n:D#4 1,A#4+n:A#3 1', 'F#4 1,A4^1~@.5! 2', 'r 1,A#3- 1,D#4- 1', 'D4- 1,F#5-+n:A4_ 1,D5-+n:F#4_ 1'),
          bars('r 2.5,f:A3p_ .5', 'r 2,n:A#3_ .5,f:F#4_ .5', 'r 2.5,f:A3p_ .5', 'r 2,n:D4_ .5,f:F#4_ .5', 'r .5,f:F#4_ .5,r .5,f:A#4_ .5,r .5,f:D4_ .5', 'r .5,f:D4_ .5,r 1.5,f:D4_ .5', 'r 1,n:D4_ 1,r 1', 'r 3',
            'r 1,n:A3_ 1,r 1', 'r 2.5,f:A#3p_ .5', 'r 1,n:D4_ 1,r 1', 'r 2.5,f:A#3p_ .5', 'r 2.5,f:D#4_ .5', 'r 2,n:D4_ .5,f:F#4_ .5', 'r 2.5,f:A#3_ .5', 'r 2.5,f:A4_ .5')],
        band: [bars(rests(4, 3), 'r 1,F#5^_ 2', '=F#5w_> 2,r 1', 'r 1,A5^_ 2', '=A5_> 2,r 1', 'r 3', 'r 1,F#5^_ 2', '=F#5w_> 2.5,r .5', 'r 3', 'r 1,F#4^_ 2', '=F#4_ 2,r 1', 'r 1,F#5^_ 2', '=F#5w_ 3'),
          bars(bones('D4'), bones('A#3'), bones('D4'), bones('A3'), bones('A#3'), bones('A3', 'D4'), bones('D4'), rattle('D4'), bones('D4', 'A#3'), bones('D4', 'A#3'), bones('D4'), bones('A3'), bones('A#3'), bones('D4'), bones('A#3'), rattle('D4')),
          bars(low('D2 D#2 F#2 A2 A#2_ A2 F#2 D2 F#2 D#2 D2 A2_ A#2_ A2 D#2 D2'))] },
      // Two knocks and a stamp, one skeleton in each koto, and a giggle from the other. Then twos against the three of the bass: stamps go down in one koto, giggles climb in the other, on every beat one of them, and in the middle they change. The shamisen stamps along and rattles where nobody stamps
      { name: 'bones', bpm: 148, lead: '2 2 1 1 2 2 1 1', place: ['-1', '-1'],
        one: [bars('r 3', 'r 1,F#5- .5,f:D#5_ .5,F#5- .5,f:D#5_ .5', 'r 1,A#3!+n:A#4! 1,D4!+n:D5! 1', 'F#4t1!+n:F#5 3', 'r 1,D#5-+n:A#4_ 1,r 1', 'F#5-+n:D5_ 1,r 1,A5-+n:F#5_ 1', 'A#3!+n:D3 2,A3!+n:D3 1', 'r 1,D4t1!+n:D3 2'),
          bars(rests(3, 3), 'r 1,n:A#3p_ .5,f:A#3p_ .5,n:A#3p_ .5,f:A#3p_ .5', rests(4, 3))],
        two: [bars('r 1,A#3!+n:A#4! 1,D4!+n:D5! 1', 'D#4w!+n:D#5 3', 'r 3', 'r 1,A#4- .5,f:D#5_ .5,F#5- 1', 'F#4!+n:A#3 2,D#4!+n:A#3 1', 'r 1,D4t1!+n:D3 2', 'r 1,D5-+n:D4_ 1,r 1', 'F#5-+n:D5_ 1,r 1,A5-+n:F#5_ 1'),
          bars('r 3', 'r 1,n:A#3p_ .5,f:A#3p_ .5,n:A#3p_ .5,f:A#3p_ .5', rests(6, 3))],
        band: [bars('=F#5_> 1,r 2', rests(3, 3), 'r 1,F#5^_ 2', '=F#5w_> 2,r 1', 'r 3', 'r 1,A4^_ 2'),
          bars('r 1,A#3x_ 1,D4x_ 1', 'D#4x 1,D#4x .5,D#4ux_ .5,D#4x 1', 'r 1,A#3x_ 1,D4x_ 1', 'F#4x 1,F#4x .5,F#4ux_ .5,F#4x 1', 'F#4x 1,F#4x .5,F#4ux_ .5,D#4x 1', 'A3x_ .5,A3ux_ .5,D4x 1,D4x_ .5,D4ux_ .5', 'A#3x 1,A#3x .5,A#3ux_ .5,A3x 1', 'A3x_ .5,A3ux_ .5,D4x 1,D4x_ .5,D4ux_ .5'),
          bars(low('A#2_ D#2 A#2_ D#2 D#2 D2 F#2 D2'))] },
      // Both tunes at once: danced one beat after the ghosts, the third step of the skeleton falls into their hole, and from there the lady flies up in the other koto. Then they change partners. At the end the children wave from both sides, and a veil is drawn from the moon
      { name: 'partners', bpm: 148, lead: '12 12 12 12 1 1 2 12 2 1', place: ['.8 .8 -1 -1 0', '-1 -1 .8 .8 0'],
        one: [bars(LAUGH, HIGH, BONES, 'A4! .5,f:D5_ .5,r 1,D4- 1', 'F#5+n:F#4 1,D#5+n:D#4 1,A#4+n:A#3 1', 'F#4 1,A4^1~@.5! 2', 'A#3 1.5,f:D4 .5,D#4 1', 'D4 1,A5+n:A4 1,F#5+n:F#4 1', 'D4-+n:A3_ 3', 'r 1,A4- 1,F#4w- 1'),
          bars('r 2.5,f:D4_ .5', 'r 2,n:A3_ .5,f:F#4_ .5', rests(3, 3), 'r 2,n:D4_ .5,f:F#4_ .5', rests(4, 3))],
        two: [bars(BONES, 'F#4! .5,f:A4_ .5,r 1,D4- 1', LAUGH, HIGHER, 'F#4- 2,D4- 1', 'r 1,F#4- 2', HOME, 'D5w+n:F#4 3', WAVE, '>13-1 2.5,r .5'),
          bars('r 3', 'r 3', 'r 2.5,f:D4_ .5', 'r 2,n:A3_ .5,f:F#4_ .5', rests(6, 3))],
        band: [bars('=A4_> 1,r 2', 'r 2,F#5_ 1', '=F#5w_> 3', 'r 3', 'r 2,D5^_ 1', '=D5w_> 2,r 1', 'r 1,F#5^_ 2', '=F#5_> 1,r 2', 'r 1,D4^_ 2', '=D4_> 2,r 1'),
          bars(bones('D4'), rattle('A3'), bones('D4'), rattle('A3'), bones('A#3'), rattle('D4'), bones('A#3'), bones('A3'), bones('A3'), bones('D4', 'D4', '_')), bars(low('D2 F#2 A2 D2 A#2_ A2 D#2 D2 D2'), 'D2x_ 2,r 1')] },
      // The second tune, short and long, sighs by half steps: four bars koto 1, four bars koto 2, two, two, one, one, and the end together. Whoever does not sing sighs back in the long notes. The shakuhachi, a second voice in slow notes, sighs from G down to F sharp; in the last bar both kotos press F sharp up to the G of the bass. One after the other the bones fall silent
      { name: 'moon', place: ['.15 .25 .4 .55 .95 .95 .95 .95 .2 .3 .8 .8 .3 .8 .4 .35', '.95 .95 .95 .95 .15 .25 .4 .55 .8 .8 .2 .3 .8 .3 .4 .35'], bpm: 148, mark: 'mp', lead: '1 1 1 1 2 2 2 2 1 1 2 2 1 2 12 12',
        one: [bars('D#5 1,D5w+n:D4 2', 'A#4w!+n:F#4 3', 'A4t1 1.5,f:A#4 .5,D5 1', 'F#5!+n:F#4 3', 'r 1,A#3-+n:D3_ 1,D4- 1', 'r 1,D4- 1,F#4t1- 1', 'r 1,D#5- 1,D5t1- 1', 'r 1,F#5- 1,D5- 1',
          'D#5+n:D#4 1,D5w+n:D4 2', 'A#4w!+n:F#4 3', 'D4- 1,F#4- 2', 'r 1,D#5- 1,A#4- 1', 'A5+n:A4 1,F#5+n:F#4 2', 'r 1,A#3- 1,D4- 1', 'A#4!+n:A#3 1,A4w!+n:A3 2', 'F#4^1@1! 3'),
          bars(rests(4, 3), 'r .5,f:D4_ .5,r 1.5,f:A#3_ .5', 'n:D3_ .5,f:F#4_ .5,r .5,f:A3_ .5,r .5,f:D4_ .5', 'n:A#3_ .5,f:F#4_ .5,r .5,f:A#4_ .5,r .5,f:F#4_ .5', 'n:D4_ .5,f:F#4_ .5,r .5,f:F#4_ .5,r .5,f:F#4_ .5',
            rests(2, 3), 'r .5,f:A3_ .5,r .5,f:D4_ .5,n:D4_ .5,f:A3_ .5', 'n:A#3_ .5,f:F#4_ .5,r .5,f:F#4_ .5,r .5,f:F#4_ .5', 'r 3', 'n:F#4_ .5,f:D4_ .5,r 1.5,f:A#3_ .5', rests(2, 3))],
        two: [bars('A#3- 3', 'r 1,D#4- 1,D4t1- 1', 'D4- 1,F#4- 2', 'r 1,A4- 1,F#4- 1', 'D#5+n:D#4 1,D5w+n:D4 2', 'A#4!+n:A#3 1,A4w!+n:A3 2', 'F#4w! 3', 'A4^1~!+n:D4 3',
          'A#3- 3', 'r 1,D#5- 1,D5t1- 1', 'A4+n:A3 1.5,f:A#4 .5,D5+n:D4 1', 'F#5+n:F#4 1,n:*F#5 2', 'r 1,A3- 1,D4- 1', 'D#5+n:D#4 1,D5w+n:D4 2', 'F#4!+n:D4 1,D4w!+n:D3 2', 'F#4^1@1! 3'),
          bars('r 1,n:D4_ .5,f:A#3_ .5,n:D3_ .5,f:A#3_ .5', 'n:A#3_ .5,f:F#4_ .5,r .5,f:A#3_ .5,r .5,f:F#4_ .5', 'r .5,f:A3_ .5,r .5,f:D4_ .5,n:A3_ .5,f:D4_ .5', 'n:A3_ .5,f:D4_ .5,r .5,f:D4_ .5,r .5,f:D4_ .5', rests(2, 3), 'r 1,n:A#3_ .5,f:D#4_ .5,n:A#3_ .5,f:D#4_ .5', 'r 3',
            'r 1,n:D4_ .5,f:A#3_ .5,n:D3_ .5,f:A#3_ .5', 'n:A#3_ .5,f:F#4_ .5,r .5,f:A#4_ .5,r .5,f:A#4_ .5', rests(2, 3), 'r .5,f:D4_ .5,r .5,f:F#4_ .5,r .5,f:F#4_ .5', rests(3, 3))],
        band: [bars('r 1,G5^_ 2', '/F#5_> 2,r 1', 'r 3', 'r 1,A5^_> 2', '/G5_> 2,r 1', 'r 1,F#5^_ 2', '=F#5w_ 3', '=F#5_> 2,r 1', 'r 1,G5^_ 2', '/F#5_> 2,r 1', 'r 3', 'r 1,D#5^_ 2', '/D5_> 2,r 1', 'r 1,G5^_ 2', '/F#5_> 2,r 1', 'r 1,D5^w_ 2'),
          bars(...['D4', 'A#3', 'A3', 'A3', 'D4', 'A3', 'A#3', 'A3', 'D4', 'A#3', 'A3'].map(x => bones(x, x, '_')), 'r 1,A#3x_ 1,r 1', 'r 2,A3x_ 1', 'r 1,D4x_ 1,r 1', 'r 2,A3x_ 1', 'r 3'), bars(...'G2 D#2 F#2 D2 G2 F#2 D#2 D2 G2 D#2 F#2 D#2 D2 A#2 D2'.split(' ').map(x => `${x}_x 3`), 'D2_x 1,G2_ 2')] },
      // The hook at half speed, a step from each koto, and again somebody wails, a whole tone this time, for here they only play ghosts. On every ONE a foot on the gravel (a scrape, by turns) and a heart (the bass koto). Two knees knock, one of them koto 1, the other the shamisen. A whisper, and F sharp comes back; then the laugh, A on the beat and F sharp after it, made like the "do" and "ro" of the beginning
      { name: 'lantern', bpm: 148, mark: 'p', lead: '1 12 2 1 2 1 12 12', place: ['1', '1'],
        one: 'D4w!+n:D3 3|r 1,A3! 2|~D3 1 1,r 2|r 1,A#3p 1,A#3p 1|~D3 1 1,r 2|r 1,F#4w! 2|A5 1,A5 1,A5 1|>1-13 2.5,r .5',
        two: 'r 3|A#3! 1,r 2|r 2,D5^2~@1! 1 4|~D3 1 1,r 2|D4! 1.5,f:A#3 .5,A3! 1|~D3 1 1,r 1.5,f:F#5_ .5|r .5,F#5 1,F#5 1,f:F#5 .5|A5 .5,f:F#5 .5,A5 .5,f:F#5 .5,A5! 1',
        band: [bars('=D5_> 1,r 2', rests(6, 3), 'r 1,F#5^_< 1.5,r .5'), bars(rests(3, 3), 'r 1.5,A#3x_ 1,A#3x_ .5', 'r 3', 'r 2,D4x_ 1', bones('D4', 'D4', '_'), bones('D4')), bars(times(3, heart()), heart('D#2'), heart(), heart(), roll(1, 2, 2), roll(3, 4, 5))] },
      // Eight bars koto 2 with the tune, koto 1 as the skeleton that throws the lady up. Then koto 1, and koto 2 follows a bar behind and an octave lower, so that its steps fall into the holes. Three calls, the middle one light; the third takes a run-up to the highest note, over E flat major for once. The way home in two voices, and both wave. When a string lets go of a floating note, the shakuhachi holds it on
      { name: 'everybody', place: ['-.15 0 -.15 0 .75 .75 .75 .75 .1 .1 .2 .2 .1 0 0 .75 .75 .25 .25 .1', '.35 .4 .35 .4 .15 .15 .15 .15 .75 .2 .2 .2 .1 .4>0 .15 0 .2 .25 .25 .8'], bpm: 148, mark: 'mf', lead: '12 12 12 12 2 2 2 2 1 12 12 12 12 12 1 2 2 12 12 1',
        one: [bars('r 1,A#3! 1,D4! 1', 'D#4! .5,f:F#4 .5,A#4 .5,f:D5 .5,F#5 1', 'r 1,A#3! 1,D4! 1', 'F#4! .5,f:A4 .5,D5 .5,f:F#5 .5,A5 1', 'F#4 2,D#4w 1', 'r 1,D4 2', 'A#3 2,A3 1', 'r 1,D4 .5,f:F#4 .5,A4t1 1',
          BROAD, HIGH, LIGHT, HIGHER, BROAD, '>1-13 2.5,r .5', 'A#5+n:A#4 1,n:*A#5 2', 'A#3 2,D#4 1', 'r 1,D4 2', HOME, 'D5w+n:D4 3', WAVE),
          bars(rests(4, 3), 'r 1,n:A#3p_ .5,f:A#3p_ .5,r 1', 'n:A3p_ .5,f:A3p_ .5,r 1,n:A3p_ .5,f:A3p_ .5', 'r 1,n:D4p_ .5,f:D4p_ .5,r 1', 'n:D3_ 1,r 2',
            'r 1,n:D4_ .5,f:F#4_ .5,r .5,f:D4_ .5', 'r 2,n:A4_ .5,f:D4_ .5', 'r 1,n:D4_ .5,f:F#4_ .5,r 1', 'r 2,n:F#4_ .5,f:D4_ .5', 'r 1,n:A3_ .5,f:F#4_ .5,r 1', 'r 3', 'r 3', 'r 1,n:A#3p_ .5,f:A#3p_ .5,r 1', 'n:A3p_ .5,f:A3p_ .5,r 1,n:D4p_ .5,f:D4p_ .5', rests(3, 3))],
        two: [bars('D4/F#4/D5!+n:D4 1.5,f:A#4 .5,A4t1+n:A3 1', GLIDE, 'D5!+n:D4 1.5,f:A#4 .5,A4+n:A3 1', HIGH, 'D#5+n:D#4 1,D5+n:D4 1,A#4+n:A#3 1', 'D5+n:D4 1,A4^1~@.5! 2', FROM_B, 'A4w!+n:A3 3',
          BONES, LOW, 'r 1,F#4w 2', LOW, HIGH, 'A#3 .5,f:D4 .5,F#4 .5,f:A#4 .5,D5 1', 'A#4! 1,D#5 1,D#5 1', 'F#5+n:F#4 1,D#5+n:D#4 1,A#4+n:A#3 1', 'F#4 1,A4^1~@.5! 2', 'A#3 1.5,f:D4 .5,D#4 1', 'F#4 1,A5+n:A4 1,F#5+n:F#4 1', 'D4-+n:A3_ 3'),
          bars('r 3', 'r 2,n:A#3_ .5,f:F#4_ .5', 'r 3', 'r 2,n:D4_ .5,f:A4_ .5', 'r 3', 'r 2,n:D4_ .5,f:F#4_ .5', 'r 1,n:D4_ 1,r 1', 'r 1,n:D4_ .5,f:F#4_ .5,r 1', 'r 3', 'r 1,n:D3_ 1,r 1', 'r 2,n:D4_ .5,f:A4_ .5', 'r 1,n:D3_ 1,r 1', 'r 2,n:D4_ .5,f:A4_ .5', rests(7, 3))],
        band: [bars('F#5_ 3', '=F#5w_ 3', '=F#5_> 2,r 1', 'r 2,F#5_ 1', '=F#5_> 2,r 1', 'r 1,F#5^_ 2', '=F#5w_ 3', '=F#5_> 2,r 1', 'r 3', 'r 2,F#5_ 1', '=F#5_> 2,r 1', 'r 2,A5_ 1', '=A5_> 2,r 1', 'F#5_< 2.5,r .5', 'r 1,G5^_ 2', '/F#5_> 2,r 1', 'r 1,F#5^_ 2', '=F#5_ 3', '-D5w_> 2,r 1', 'r 3'),
          bars(full('D3', 'D4'), full('D#3', 'A#3'), full('F#3', 'D4'), full('A3', 'A3'), full('A#3', 'A#3'), full('A3', 'D4'), full('F#3', 'D4'), full('D3', 'D4'), full('D3', 'D4'), full('F#3', 'D4'), full('A3', 'D4'), full('D3', 'D4'), full('A3', 'D4'), 'A#3 .5,A#3u .5,A#3 .5,A#3u .5,A#3 .5,A#3u .5', 'G3+D#4_ 1,D#4x .5,D#4ux_ .5,D#4x 1', full('F#3', 'A#3'), full('A3', 'D4'), 'D#3 1,A#3x 1,A#3x 1', full('D3', 'D4'), 'D3 1,D4x 1,D4x 1'),
          bars(low('D2 D#2 F#2 A2 A#2_ A2 F#2 D2 D2 F#2 A2 D2 A2 A#2'), 'D#2 3', low('F#2 A2 D#2 D2 D2'))] },
      // The hook once more with everybody, then from B flat and from A, and the last steps in all octaves. A chord with the bell. Then a wave: high, a low knock with the bare finger on the beat, and the friendly note on the ONE that was empty all night
      { name: 'bow', bpm: 148, mark: 'f', lead: '12 12 2 1 1 2 12 12 12 1', place: ['0 0 .2 .2 .4 .4 .6 .8 0', '0 0 .2 .2 .4 .4 .6 .8 0'],
        one: bars('D5+n:D4 1.5,f:A#4 .5,A4t1+n:A3 1', HIGH, 'A#3 1.5,f:A3 .5,D4 1', 'r 1,D5^1!+n:F#4 2', FROM_A, 'r 1,F#4- 1,D#4- 1', 'D5+n:D4 1,A#4+n:A#3 1,A4+n:A3 1', 'D3/A3/D4/F#4! 3', 'r 1,A5+n:A4 2', 'F#5+n:F#4 3'),
        two: bars(LOW, 'r 1,D4 1,F#4 1', FROM_B, 'r 1,A#3- 1,F#4- 1', 'D4 2,A#3 1', 'r 1,A4^1!+n:F#4 2', 'D4+n:D3 1,A#3 1,A3+n:D3 1', 'D3/A3/D4! 3', 'r 2,D3p! 1', 'r 3'),
        band: [bars('r 3', 'r 2,F#5_ 1', '=F#5_> 3', 'r 1,F#5^_ 2', '=F#5_> 2,r 1', 'r 1,F#5^_ 2', '=F#5_> 1,r 2', 'D5w_> 3', 'r 3', 'r 3'),
          bars(bones('D4'), rattle('A3'), bones('D4'), bones('A#3'), bones('D4', 'A#3', '_'), 'r 1,D4x_ 1,A#3x_ 1', 'D3 1,A#3x 1,A3x 1', 'D3+A3 3', 'r 3', 'r 3'), bars(low('D2 F#2 D2 D#2 D2 D#2 A2'), 'D2_ 3', 'r 3', 'r 3')] },
    ],
  });
  // Three things the notation has no sign for. The roll on two strings lies under the ghost. Where the kotos play softly, shakuhachi and shamisen do, too (the marks only make them louder). And hyū: where they play ghosts, a pressed string climbs slowly and not at once (in beats: when it starts, how long it climbs, stays and sinks; a point every .02 s, as long as one step of the hand in the sound model)
  for (const n of [...p.notes, ...p.second.notes]) if (n.tech === 'tremolo' && n.strings) n.v = .22;
  for (const [k, part, soft] of [[0, 'mist', .5], [0, 'moon', .5], [0, 'lantern', .65], [1, 'mist', .7], [1, 'lantern', .65]]) { const i = p.starts.findIndex(s => s.name === part), a = p.starts[i].t - .01, z = p.starts[i + 1].t - .01; for (const n of p.band[k].notes) if (n.t > a && n.t < z) n.v *= soft; }
  const wail = (N, part, from, climb, stay, sink) => {
    const s = p.starts.find(x => x.name === part), n = N.find(x => x.tech === 'push' && x.t > s.t), top = Math.max(...n.curve.map(q => q[1])), ease = u => (1 - Math.cos(Math.PI * Math.min(1, Math.max(0, u)))) / 2, curve = [[0, 0], [from * s.beat, 0]];
    for (let b = from + .05; b < from + climb + stay + sink + .01; b += .05) curve.push([b * s.beat, top * ease((b - from) / climb) * (sink ? 1 - ease((b - from - climb - stay) / sink) : 1)]); n.curve = curve;
  };
  wail(p.second.notes, 'mist', .3, .8, .2, .55); wail(p.notes, 'mist', .3, 1, .5, 0); wail(p.second.notes, 'lantern', .4, 1.4, .5, 1.4);
  return bend(p, { mist: [[0, 134], [36, 141]], waltz: [[0, 142], [24, 144], [48, 145]], partners: [[0, 145], [24, 145], [30, 141]], moon: [[0, 140], [6, 137], [36, 139], [48, 130]], lantern: [[0, 129], [15, 129], [24, 143]], everybody: [[0, 144], [24, 146], [42, 148], [48, 147], [60, 145]], bow: [[0, 144], [6, 137], [12, 125], [18, 110], [21, 100], [24, 90], [30, 84]] },
    [['mist', 24, 'p'], ['mist', 35, 'f'], ['partners', 24], ['moon', 24], ['moon', 36, 'mf'], ['lantern', 18], ['everybody', 27], ['everybody', 42, 'f'], ['bow', 6], ['bow', 15, 'mf'], ['bow', 21, 'f'], ['bow', 24, 'mf']]);
}
