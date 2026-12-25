// Hyū-dorodoro ひゅーどろどろ, what ghosts sound like in the theatre. Task: frightening for fifteen seconds, and then the ghosts turn out to be dancers.
// The hook: three steps down over neighbouring strings (kōrorin), a hole where the foot should land, for ghosts have no feet, and then somebody floats up, each time somewhere else.
// The tuning is its own mirror image around F sharp, the one friendly note. The opening does without it until the slide into the waltz.
export const hook = ['waltz', 0, 6];
export const about = {
  title: 'Hyū-dorodoro ひゅーどろどろ, what ghosts sound like', by: 'Our own piece for two kotos, shakuhachi, shamisen and bass koto, written on 25 December 2026',
  about: 'Two in the morning in the old graveyard behind the temple. A bell, a drum, something that glides, something that knocks. For fifteen seconds it is frightening, and then the ghosts turn out to be dancers.',
  parts: {
    mist: ['Two in the morning', 'The temple bell, a soft drum and a long hyū. Somebody takes three slow steps down, and behind a stone it knocks, first too late, then too early.'],
    waltz: ['The first dance', 'The knocks fall into time, and it is a waltz. Where the foot should land the tune has a hole, for ghosts have no feet, and then somebody floats up, each time somewhere else.'],
    bones: ['Bones', 'The skeletons do have feet, and they stamp: the same steps upside down. The shamisen leads, and the ladies giggle.'],
    partners: ['Partners', 'Each skeleton takes a lady and throws her up when its foot comes down. The ghost children wave.'],
    moon: ['The clouds open', 'The ladies sigh and remember the ground. The tune stands on G and never touches it, until its last note glides there. One after the other the bones fall silent.'],
    lantern: ['A lantern on the path', 'Somebody alive is coming. All hide and play ghosts, very softly and at half speed, until a child has to laugh.'],
    everybody: ['Everybody', 'The second koto has the tune and the first dances round it; then they change. Up she goes, higher, and the third time she takes a run-up.'],
    bow: ['One last turn', 'Lower and slower, as if they sank into the ground. The last step comes down together with the bell and all lie down. One bone knocks too late, as at the beginning, and a child waves once more.'],
  },
};
export default function ({ piece, bend, strings, flute, sangen, bass, bars, times, rests, up }) {
  const ONE = strings('D3 A3 A#3 D4 D#4 F#4 A4 A#4 D5 D#5 F#5 A5 A#5'), TWO = strings('D3 G3 A3 A#3 D4 D#4 F#4 A4 A#4 D5 D#5 F#5 A5');
  const DEEP = strings('D2 D2 D#2 F#2 G2 A2 A#2 D3 D#3 F#3 G3 A3 A#3 D4 D#4 F#4 A4');      // two strings on D2: the first is the temple bell and may ring, the second is the drum
  // ---- the tune ----
  const FALL = 'D5 1.5,f:A#4 .5,A4 1', LAUGH = 'D5t1 1.5,f:A#4 .5,A4 1', BROAD = 'D5+n:D4 1.5,f:A#4 .5,A4+n:A3 1', OPEN = 'D4/F#4/D5 1.5,f:A#4 .5,A4 1', GLIDE = 'r 1,D5^1 2', HIGH = 'r 1,F#5+n:F#4 2', HIGHER = 'r 1,A5+n:A4 2', HOP_HOME = 'F#4 1.5,f:A4 .5,A#4 1';
  const ASK = [OPEN, GLIDE, FALL, HIGH, 'D#5 1,D5 1,A#4 1', 'D5 1,A4^1~ 2', 'A#4 1.5,f:A4 .5,F#4 1', 'A4w 3'], CLOSE = ['F#5 1,D#5 1,A#4 1', 'F#4 1,A4^1~ 2', HOP_HOME, 'D5w 3'];
  const WINDOW = ['A4 1.5,f:F#4 .5,D#4 1', 'r 1,A4^1 2', 'A#4 1.5,f:A4 .5,F#4 1', HIGHER, ...CLOSE];      // the same figure looks out of another window: from A, then from B flat
  const WAVE = 'r 1,A5+n:A4 1,F#5+n:F#4 1';      // the ghost children wave: yoo-hoo, on the two beats of the knocks
  const SIGH = 'D#5 1,D5w 2', RISE = 'A4 1.5,f:A#4 .5,D5 1';
  // ---- what the others do ----
  const pah = (a, b = a) => `r 1,${a} 1,${b} 1`, run = (a, b, c, d) => `r 1,${a}_ .5,${b}_ .5,${c}_ .5,${d}_ .5`, flow = (a, b, c) => `${a}_ 1,${b}_ .5,${c}_ .5,${b}_ .5,${c}_ .5`, low = (list, mark = '') => list.split(' ').map(x => `${x}${mark}x 2,r 1`);
  const bones = (a, b = a, mark = '') => `r 1,${a}x${mark} 1,${b}x${mark} 1`, full = (one, a, b = a) => `${one}! 1,${a}x .5,${a}ux .5,${b}x 1`, float = (from, to) => `r .5,${from}_ .5,/${to}w 2`, hyu = (from, to, top) => `r .5,${from}_ .5,/${to} 1,/${top}w 1`;
  // a slow glide of the shakuhachi: every half tone on the way slides into the next, n of them, up or down; the note where it arrives is written after it
  const swoop = (from, n, mark = '_', each = .25, last = each) => Array.from({ length: Math.abs(n) - 1 }, (_, i) => `/${up(from, Math.sign(n) * (i + 1))}${mark} ${i === Math.abs(n) - 2 ? last : each}`).join(',');
  // the drum: four strokes to a beat, the first a little stronger. and the first of a bar stronger still. That is the pulse of the waltz, if one listens for it. 0 is silence, 6 the loudest; below 0 the drum lies a half step higher, for where the flute leans up to E flat the whole floor slides with it
  const ROLL = [null, ['p_', 'p_'], ['p', 'p_'], ['p!', 'p'], ['_', 'p!'], ['', '_'], ['!', '']], beat = (k, one) => k ? [0, 1, 1, 1].map(i => `s${k < 0 ? 3 : 2}${ROLL[Math.min(6, Math.abs(k) + (one && !i ? 1 : 0))][i]} .25`).join(',') : 'r 1', roll = (...n) => n.map((k, i) => beat(k, !i)).join(','), bell = (...n) => `D2+D3_ 1,${n.map(k => beat(k)).join(',')}`;
  const heart = (x = 'D2') => `${x}p! .5,${x}p .5,r 2`;
  return bend(piece({
    id: 'hyu-dorodoro', title: 'Hyū-dorodoro', scene: 'graves', even: true, expressed: true, strings: ONE, second: TWO, bar: 3, taste: [1, 0, 17.9], players: [flute(.46), sangen(.92), bass(.12, DEEP)],
    sections: [
      { name: 'mist', bpm: 148, mark: 'p',
        one: bars('r 3', 'r 3', 'D5w 3', 'r 1.5,A#4 1.5', 'A4w 3', 'r 3', 'D5^1~@1 3', 'r 3', 'r 3', 'r 3', 'r 1,D4! 1,D4! 1', 'r .5,>1-13 2,r .5'),
        two: bars('r 3', 'r 1.5,A#3° 1.5', 'r 3', 'r .5,A4° 2.5', 'r 2,D4° 1', 'r 3', 'r 3', 'r 1.5,A4° 1.5', 'r 1,A#3° 2', 'r 1.5,A4° 1.5', 'r 3', '*D3 3'),
        band: [bars('r 1.5,A4^_ 1.5', '/A#4w_ 3', '/A4w_> 2.5,r .5', 'r 3', 'r 3', `r 1,A4^_ .875,${swoop('A4', 5, '_', .25, .375)}`, '/D5_ 1,/D#5w_ 2', `/D5_ .875,${swoop('D5', -5)},/A4_> 1.125`, 'r 1.5,D#5^_ 1.5', `/D5_ .875,${swoop('D5', 7)},/A5_ .625`, '-A5w_ 3', '-A5< 2.5,r .5'),
          bars(rests(5, 3), 'r 1.25,D4x 1.75', 'r 3', 'r .75,D4x 1.5,D4x .75', 'r 3', 'r 1,D4x 1.25,D4x .75', 'r 1,D4x! 1,D4x! 1', 'r 1,D4x! 1,D4x! 1'),
          bars(bell(0, 1), roll(2, 3, 3), roll(4, 4, 3), roll(3, 2, 1), bell(1, 2), roll(2, 3, 3), roll(4, -4, -4), roll(3, 2, 1), bell(-1, -2), roll(2, 3, 3), roll(4, 4, 4), roll(5, 5, 6))] },
      { name: 'waltz', bpm: 148, mark: 'mf',
        one: [bars(ASK, WINDOW), bars('r 1,n:A3_ 1,r .5,f:D4_ .5', 'r 2,n:A#3_ .5,f:D#4_ .5', 'r 1,n:A3_ 1,r .5,f:D4_ .5', 'r 2,n:D4_ .5,f:A3_ .5', 'r 2.5,f:F#4_ .5', 'r 2,n:D4_ .5,f:F#4_ .5', 'r 1,n:A#3_ 1,r .5,f:D4_ .5', 'r 1,n:D4_ 1,n:D4_ .5,f:D4_ .5',
          'r 1,n:A3_ 1,r 1', 'r 2,n:A#3_ .5,f:D#4_ .5', 'r 1,n:D4_ 1,r 1', 'r 2,n:D4_ .5,f:A3_ .5', 'r 2.5,f:D#4_ .5', 'r 2,n:D4_ .5,f:A3_ .5', 'r 1,n:A#3_ 1,r .5,f:D#4_ .5', 'r 1,n:D4_ 1,n:D4_ .5,f:D4_ .5')],
        two: bars(pah('D4_+F#4_'), pah('A#3_+F#4_'), pah('D4_+F#4_'), run('A3', 'D4', 'F#4', 'A4'), pah('F#4_+A#4_', 'D#4_+F#4_'), pah('D4_+F#4_'), pah('D4_+F#4_', 'A#3_+D4_'), run('F#4', 'D4', 'A3', 'D4'),
          pah('D5_+F#5_', 'A#4_+F#5_'), 'r 1.5,F#4_ .5,A#4_ .5,F#4_ .5', pah('D5_+F#5_'), run('A3', 'D4', 'F#4', 'A4'), pah('A#3_+F#4_', 'D#4_+F#4_'), pah('A3_+D4_', 'D4_+F#4_'), pah('A#3_+D#4_'), run('A4', 'F#4', 'D4', 'A3')),
        band: [bars('r 3', hyu('A4', 'D5', 'D#5'), 'r 3', float('D5', 'F#5'), rests(5, 3), hyu('F#4', 'A4', 'A#4'), 'r 3', float('F#5', 'A5'), rests(3, 3), 'r 1,F#5^_ 2'),
          bars(bones('D4'), bones('A#3'), bones('D4'), bones('A3'), bones('A#3'), bones('A3', 'D4'), bones('D4'), 'r 1,D4x .5,D4ux .5,D4x 1', bones('D4', 'A#3'), bones('D4', 'A#3'), bones('D4'), bones('A3'), bones('A#3'), bones('D4'), bones('A#3'), 'r 1,D4x .5,D4ux .5,D4x 1'),
          bars(low('D2 D#2 F#2 A2 A#2_ A2 F#2 D2 F#2 D#2 D2 A2 A#2_ A2 D#2 D2'))] },
      { name: 'bones', bpm: 148,
        one: [bars('r 1,A#3 1,D4 1', 'D#4+n:A#3 3', 'r 1,A#3 1,D4 1', 'F#4+n:A#3 3', 'F#4+n:A#3 2,D#4+n:A#3 1', 'r 1,D4+n:A3 2', 'A#3 2,A3 1', 'r 1,D4+n:A3 2'),
          bars('r 3', 'r 1,n:A#3_ .5,f:A#3_ .5,n:A#3_ .5,f:A#3_ .5', 'r 3', 'r 1,n:A#3_ .5,f:A#3_ .5,n:A#3_ .5,f:A#3_ .5', 'r 1,n:A#3_ .5,f:A#3_ .5,r 1', 'n:A3_ .5,f:A3_ .5,r 1,n:A3_ .5,f:A3_ .5', 'r 1,n:D4_ .5,f:D4_ .5,r 1', 'n:A3_ .5,f:A3_ .5,r 1,n:A3_ .5,f:A3_ .5')],
        two: bars(pah('A#4_+F#5_'), run('A#4', 'D#5', 'F#5', 'D#5'), pah('A#4_+F#5_'), run('F#5', 'D#5', 'A#4', 'D#5'), pah('A#4_+D#5_'), pah('A4_+D5_'), pah('D5_+F#5_'), run('A4', 'D5', 'F#5', 'A5')),
        band: [bars('-F#5_> 2,r 1', 'r 3', 'r 3', 'r 1,A#4^_ 1,/D#5_ 1', '/F#5_ 2,r 1', 'r 3', 'r 3', 'r 1,A4^_ 2'),
          bars('r 1,A#3! 1,D4! 1', 'D#4! 1,D#4x .5,D#4ux .5,D#4x 1', 'r 1,A#3! 1,D4! 1', 'F#4! 1,F#4x .5,F#4ux .5,F#4x 1', 'F#4! 1,F#4x .5,F#4ux .5,D#4! 1', 'A3x .5,A3ux .5,D4! 1,D4x .5,D4ux .5', 'A#3! 1,A#3x .5,A#3ux .5,A3! 1', 'A3x .5,A3ux .5,D4! 1,D4x .5,D4ux .5'),
          bars(low('A#2_ D#2 A#2_ D#2 D#2 D2 F#2 D2'))] },
      { name: 'partners', bpm: 148,
        one: [bars(LAUGH, HIGH, LAUGH, HIGHER, CLOSE, WAVE, 'r 3'), bars('r 1,n:D4_ 1,r .5,f:D4_ .5', 'r 2,n:A4_ .5,f:D4_ .5', 'r 1,n:D4_ 1,r .5,f:D4_ .5', 'r 2,n:D4_ .5,f:F#4_ .5', 'r 2.5,f:D#4_ .5', 'r 2,n:D4_ .5,f:F#4_ .5', 'r 1,n:A#3_ 1,r .5,f:D#4_ .5', 'r 3', 'r 3', 'r 3')],
        two: bars('r 1,A#3 1,D4 1', 'F#4 .5,A4_ .5,D5_ 1,r 1', 'r 1,A#3 1,D4 1', 'A4 .5,D5_ .5,F#5_ 1,r 1', 'F#4 2,D4 1', 'r 1,A3 2', 'A#3 2,D#4 1', 'D4 1,A5 1,F#5 1', 'D4_+F#4_ 3', 'A3_+D4_ 3'),
        band: [bars('r 3', float('D5', 'F#5'), 'r 3', float('F#5', 'A5'), rests(5, 3), 'r 1,A5_. 1,F#5_. 1'),
          bars(bones('D4'), bones('A3'), bones('D4'), bones('A3'), bones('A#3'), bones('D4'), bones('A#3'), bones('A3'), bones('A3', 'A3', '_'), bones('D4', 'D4', '_')), bars(low('D2 F#2 A2 D2 A#2_ A2 D#2 D2 D2'), 'D2x_ 2,r 1')] },
      { name: 'moon', bpm: 148, mark: 'mp',
        one: [bars(SIGH, 'A#4w 3', RISE, 'F#5 3', SIGH, 'A#4 1,A4w 2', 'F#4w 3', 'A4^1~ 3', 'D#5+n:D#4 1,D5w+n:D4 2', 'A#4w+n:A#3 3', 'A4+n:A3 1.5,f:A#4 .5,D5+n:D4 1', 'F#5+n:F#4 1,n:*F#5 2', 'A5+n:A4 1,F#5+n:F#4 2', 'D#5+n:D#4 1,D5w+n:D4 2', 'A#4+n:A#3 1,A4+n:A3 2', 'F#4^1@1 3'),
          bars('r 3', 'r 2,n:D#4° 1', 'r 1,n:D4_ 1,r 1', 'r 2,n:D4° 1', 'r 3', 'r 2,n:D4_ 1', 'r 2,n:A#3_ 1', 'r 1,n:D4_ 1,n:F#4_ .5,f:D4_ .5', rests(8, 3))],
        two: bars(flow('G3', 'A#3', 'D4'), flow('G3', 'A#3', 'D#4'), flow('A3', 'D4', 'F#4'), flow('A3', 'D4', 'F#4'), flow('G3', 'A#3', 'D4'), 'D4_ .5,A3_ .5,F#4_ .5,D4_ .5,F#4_ .5,D4_ .5', flow('A#3', 'D#4', 'A#3'), flow('A3', 'D4', 'F#4'),
          flow('G3', 'A#3', 'D4'), flow('G3', 'A#3', 'D#4'), flow('A3', 'D4', 'F#4'), flow('A#3', 'D#4', 'F#4'), flow('A3', 'D4', 'F#4'), flow('G3', 'A#3', 'D4'), 'D4_ .5,A3_ .5,F#4_ .5,D4_ .5,F#4_ .5,D4_ .5', 'D4_ 1,G3_ .5,A#3_ .5,D4_ 1'),
        band: [bars('r 3', 'r 1,G5^_ 2', '/F#5_ 2,r 1', 'r 1,A5^_ 2', '/G5_ 2,r 1', 'r 1,F#5^_ 2', '-F#5_ 3', '-F#5_> 2,r 1', 'r 3', 'r 1,G5^ 2', '/F#5 2,r 1', 'r 1,D#5^ 2', '/F#5 1,/D5 1.5,r .5', 'r 1,G5^_ 2', '/F#5_ 2,r 1', 'r 1,D5^_ 2'),
          bars(...['D4', 'A#3', 'A3', 'A3', 'D4', 'A3', 'A#3', 'A3', 'D4', 'A#3', 'A3'].map(x => bones(x, x, '_')), 'r 1,A#3x_ 1,r 1', 'r 2,A3x_ 1', 'r 1,D4x_ 1,r 1', 'r 2,A3x_ 1', 'r 3'),
          bars(...'G2 D#2 F#2 D2 G2 F#2 D#2 D2 G2 D#2 F#2 D#2 D2 A#2_ D2'.split(' ').map(x => `${x}x 3`), 'D2x 1,G2 2')] },
      { name: 'lantern', bpm: 148, mark: 'p',
        one: bars('D4 3', 'A#3 1,A3 2', 'r 2,D5^1~@1 1 4', 'r 3', 'D4 1.5,f:A#3 .5,A3 1', 'r 1,F#4 2', 'n:*A4 2.5,r .5', 'r .5,>1-13 2,r .5'),
        two: bars('r 3', 'r 1.5,A4° 1.5', 'r 3', 'r 1.5,D#4° 1.5', 'r 3', 'r 1.5,F#5_ .5,A5_ .5,F#5_ .5', 'A5_ .5,F#5_ .5,A5_ .5,F#5_ .5,A5 .5,F#5 .5', 'A5 .5,F#5 .5,D5 .5,F#5 .5,A5! .5,F#5! .5'),
        band: [bars('-D5_ 3', '-D5_> 2,r 1', `r .5,A4^_ .5,${swoop('A4', 5)},/D5_ 1`, '/D#5w_ 2,/D5_> 1', 'r 3', 'r 3', 'r 1,D5^_ 2', '/A5< 2.5,r .5'),
          bars(rests(3, 3), 'r 1,A#3x_ .5,A#3ux_ .5,A#3x_ 1', 'r 1,D4x_ .5,D4ux_ .5,D4x_ 1', 'r 3', bones('D4'), bones('D4', 'D4', '!')), bars(times(3, heart()), heart('D#2'), heart(), heart(), roll(2, 3, 3), roll(4, 5, 6))] },
      { name: 'everybody', bpm: 148, mark: 'mf',
        one: [bars('r 1,A#3 1,D4 1', 'D#4 .5,f:F#4 .5,A#4 .5,f:D#5 .5,F#5 1', 'r 1,A#3 1,D4 1', 'F#4 .5,f:A4 .5,D5 .5,f:F#5 .5,A5 1', 'F#4 2,D#4 1', 'r 1,D4 2', 'A#3 2,A3 1', 'r 1,D4 .5,f:F#4 .5,A4 1',
          BROAD, HIGH, BROAD, HIGHER, BROAD, '>1-13 2.5,r .5', 'A#5+n:A#4 1,n:*A#5 2', 'F#5+n:F#4 1,D#5+n:D#4 1,A#4+n:A#3 1', 'F#4 1,A4^1~ 2', HOP_HOME, 'D5w+n:D4 3', WAVE),
          bars('r 3', 'r 3', 'r 3', 'r 3', 'r 1,n:A#3_ .5,f:A#3_ .5,r 1', 'n:A3_ .5,f:A3_ .5,r 1,n:A3_ .5,f:A3_ .5', 'r 1,n:D4_ .5,f:D4_ .5,r 1', 'n:D3_ 1,r 2', 'r 2.5,f:D4_ .5', 'r 2,n:A4_ .5,f:F#4_ .5', 'r 2.5,f:D4_ .5', 'r 2,n:D4_ .5,f:F#4_ .5', 'r 2.5,f:D4_ .5', 'r 3', 'r 3', 'r 3', 'r 2,n:D4_ .5,f:F#4_ .5', 'r 1,n:A#3_ 1,r .5,f:D#4_ .5', 'r 2,n:D4_ .5,f:A3_ .5', 'r 3')],
        two: bars('D4/F#4/D5! 1.5,A#4!+A#3 .5,A4!+A3 1', 'r 1,D5^1! 2', 'D5!+D4 1.5,A#4!+A#3 .5,A4!+A3 1', 'r 1,F#5!+F#4 2', 'D#5!+D#4 1,D5!+D4 1,A#4!+A#3 1', 'D5!+D4 1,A4^1~! 2', 'A#4!+A#3 1.5,A4!+A3 .5,F#4! 1', 'A4w!+A3 3',
          pah('D4_+F#4_'), 'D4 1.5,A#3 .5,A3 1', 'r 1,F#4 2', 'D4 1.5,A#3 .5,A3 1', 'r 1,F#4 2', 'A#3 .5,D4 .5,F#4 .5,A#4 .5,D5 .5,F#5 .5', 'G3/A#3/D#4/A#4! 1,D#5 .5,A#4 .5,D#5 1', pah('A#3_+F#4_', 'D#4_+F#4_'), pah('A3_+D4_', 'D4_+F#4_'), 'A#3 2,D#4 1', 'D4 1,A5 1,F#5 1', 'D4_+F#4_ 3'),
        band: [bars('D5w 2.5,r .5', 'r 1,D5^ 1,/D#5w 1', '/D5w 2.5,r .5', 'r 1,F#5^w 2', '-D#5 1,-D5 1.5,r .5', 'D5w 2.5,r .5', 'r 1,F#5^ 2', '/A5w 2.5,r .5', 'r 3', float('D5', 'F#5').replace('_', ''), 'r 3', float('F#5', 'A5').replace('_', ''), 'r 3', `D5 .875,${swoop('D5', 8, '', .25, .625)}`, '/A#5w! 2.5,r .5', 'r 3', 'r 1,A5^ 2', '/F#5 3', '/D5w 2,r 1', 'r 3'),
          bars(full('D3', 'D4'), full('D#3', 'A#3'), full('F#3', 'D4'), full('A3', 'A3'), full('A#3', 'A#3'), full('A3', 'D4'), full('F#3', 'D4'), full('D3', 'D4'), full('D3', 'D4'), full('F#3', 'D4'), full('A3', 'D4'), full('D3', 'D4'), full('A3', 'D4'), 'A#3! .5,A#3u .5,A#3 .5,A#3u .5,A#3! .5,A#3u .5', 'A#3+D#4! 1,D#4x .5,D#4ux .5,D#4x 1', full('F#3', 'A#3'), full('A3', 'D4'), 'D#3! 1,A#3x 1,A#3x 1', full('D3', 'D4'), 'D3 1,D4x 1,D4x 1'),
          bars(low('D2! D#2! F#2! A2 A#2_ A2 F#2 D2 D2! F#2 A2 D2 A2 A#2'), 'D#2!+A#2 3', low('F#2 A2 D#2 D2! D2'))] },
      { name: 'bow', bpm: 148, mark: 'mf',
        one: bars(BROAD, HIGH, 'A#4+n:A#3 1.5,f:A4 .5,F#4 1', GLIDE, 'A4 1.5,f:F#4 .5,D#4 1', 'r 1,A4^1 2', 'D4 1,A#3 1,A3 1', 'D3/A3/D4/F#4 3', 'r 3', 'r 1,n:A4° 1,n:F#4° 1'),
        two: bars('D4 1.5,A#3 .5,A3 1', run('A3', 'D4', 'F#4', 'A4'), 'A#3 1.5,A3 .5,D4 1', run('A#3', 'F#4', 'A#4', 'F#4'), 'A3 2,A#3 1', 'r 1,F#4_ 2', 'r 1,D4_+F#4_ 1,D4_ 1', 'D3+A3! 1,D4 1,F#4 1', 'A4 1,D5 1,F#5 1', 'r 2,D3_+A3_ 1'),
        band: [bars('D5 1.5,-A#4 .5,-A4 1', float('D5', 'F#5'), 'r 3', hyu('A4', 'D5', 'D#5'), 'r 3', 'r .5,F#4_ .5,/A4_ 1,/A#4_ 1', 'r 3', `A5w 2.125,${swoop('A5', -7, '', .125, .25)}`, '/D5w_ 2,/D#5_ 1', '/D5_> 1.75,r 1.25'),
          bars(bones('D4'), bones('A3'), bones('D4'), bones('A#3', 'A#3', '_'), 'r 1,D4x_ 1,r 1', 'r 2,A#3x_ 1', 'r 3', 'D3+A3! 3', 'r 1.25,D4x 1.75', 'r 3'), bars(low('D2 F#2 D2 D#2 D2 D#2 A2'), 'D2!+D3! 3', 'r 3', 'r 3')] },
    ],
  }), { mist: [[0, 134], [36, 141]], waltz: [[0, 142], [24, 144], [48, 145]], partners: [[0, 145], [24, 145], [30, 141]], moon: [[0, 140], [6, 137], [36, 139], [48, 130]], lantern: [[0, 129], [15, 129], [24, 143]], everybody: [[0, 144], [24, 146], [42, 148], [48, 147], [60, 145]], bow: [[0, 144], [6, 137], [12, 125], [18, 110], [21, 100], [24, 90], [30, 84]] },
    [['mist', 30, 'p'], ['partners', 24], ['moon', 38], ['lantern', 18, 'pp'], ['everybody', 27, 'mf'], ['everybody', 42, 'f'], ['bow', 9, 'mf'], ['bow', 24, 'mp'], ['bow', 29, 'p']]);
}
