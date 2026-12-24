// Hyū-dorodoro ひゅーどろどろ, what ghosts sound like in the theatre. Task: frightening for fifteen seconds, and then the ghosts turn out to be dancers.
// The hook: three steps down over neighbouring strings (kōrorin), a hole where the foot should land, for ghosts have no feet, and then somebody floats up, each time somewhere else.
// The tuning is its own mirror image around F sharp, the one friendly note. The opening does without it until the slide into the waltz.
export const hook = ['waltz', 0, 6];
export default function ({ piece, bend, strings, bars, times }) {
  const ONE = strings('D3 A3 A#3 D4 D#4 F#4 A4 A#4 D5 D#5 F#5 A5 A#5'), TWO = strings('D3 D#3 F#3 G3 A3 A#3 D4 D#4 F#4 G4 A4 A#4 D5');
  const FALL = 'D5 1.5,f:A#4 .5,A4 1', OPEN = 'D4/F#4/D5 1.5,f:A#4 .5,A4 1', GLIDE = 'r 1,D5^1 2', HOP_HOME = 'F#4 1.5,f:A4 .5,A#4 1', HIGH = 'r 1,F#5+n:F#4 2', HIGHER = 'r 1,A5+n:A4 2';
  // the ghosts: eight bars that ask, eight that answer
  const ASK = first => bars(first, GLIDE, FALL, HIGH, 'D#5 1,D5 1,A#4 1', 'D5 1,A4^1~ 2', 'A#4 1.5,f:A4 .5,F#4 1', 'A4w 3');
  const CLOSE = ['F#5 1,D#5 1,A#4 1', 'D5 1,A4^1~ 2', HOP_HOME, 'D5w 3'];
  const TELL = (glide, pop) => bars(FALL, glide, FALL, pop, ...CLOSE);
  // what lies under them in koto 1: a low string in the hole, and what koto 2 leaves open (beside the bones another string)
  const step = x => `r 1,n:${x}_ 1,r .5,f:D4_ .5`, dark = 'n:A#3_ 1,r .5,f:A#3_ .5,n:D#4_ .5,f:A#3_ .5', light = x => `n:A3_ 1,r .5,f:D4_ .5,n:${x}_ .5,f:D4_ .5`, hop = step('A#3');
  const ASK_LOW = x => bars(step(x), dark, step(x), light('A4'), 'r 2.5,f:F#4_ .5', 'r 1.5,f:D4_ .5,n:F#4_ .5,f:D4_ .5', hop, 'r 1,n:D4_ 1,n:D4_ .5,f:A3_ .5');
  const TELL_LOW = (x, second) => bars(step(x), second, step(x), light('F#4'), 'r 2.5,f:D#4_ .5', 'r 1.5,f:D4_ .5,n:F#4_ .5,f:D4_ .5', hop, 'r 1,n:D4_ 1,n:D4_ .5,f:A3_ .5');
  // the bones: knock, knock, and down, on the steps of the ghosts turned upside down; the foot comes down in the ghosts' hole and throws them up. Then they stumble in twos against the three
  const BONES = bars('r 1,A#3 1,D4 1', 'D#4+n:A#3 3', 'r 1,A#3 1,D4 1', 'F#4+n:A#3 3', 'F#4+n:A#3 2,D#4+n:A#3 1', 'r 1,D4+n:A3 2', 'A#3 2,A3 1', 'r 1,D4+n:A3 2');
  const rattle = 'r 1,n:A#3_ .5,f:A#3_ .5,n:A#3_ .5,f:A#3_ .5', BONES_LOW = bars('r 3', rattle, 'r 3', rattle, 'r 1,n:A#3_ .5,f:A#3_ .5,r 1', 'n:A#3_ .5,f:A#3_ .5,r 1,n:A3_ .5,f:A3_ .5', 'r 1,n:D4_ .5,f:D4_ .5,r 1', 'n:A3_ .5,f:A3_ .5,r 1,n:A3_ .5,f:A3_ .5');
  const oom = (low, pah, pah2 = pah) => `${low} 1,${pah} 1,${pah2} 1`;
  const TURN = [oom('D3', 'D4_+F#4_'), oom('D#3', 'F#4_+A#4_'), oom('F#3', 'D4_+F#4_'), oom('A3', 'D4_+F#4_'), oom('A#3', 'F#4_+A#4_', 'D#4_+F#4_'), oom('A3', 'D4_+F#4_'), oom('F#3', 'D4_+F#4_', 'D4_+A#4_'), oom('D3', 'D4_+F#4_')];
  const HOME = [...TURN.slice(0, 4), oom('A#3', 'F#4_+A#4_'), oom('F#3', 'D4_+F#4_'), oom('D#3', 'F#4_', 'D#4_+F#4_'), oom('D3', 'D4_+F#4_')];
  // both at once: koto 2 has the bass and the bones
  const together = [oom('D3', 'A#3+F#4_', 'D4+F#4_'), oom('D#3+D#4', 'F#4_+A#4_'), oom('F#3', 'A#3+F#4_', 'D4+F#4_')], HOPS = [oom('D#3+A#3', 'F#4_', 'D#4+F#4_'), oom('D3+D4', 'F#4_+A4_', 'D4_+F#4_')];
  const BOTH_ASK = bars(together, oom('A3+F#4', 'D4_+F#4_'), oom('A#3+F#4', 'A#4_', 'D#4+F#4_'), oom('A3', 'D4+F#4_', 'F#4_'), oom('F#3+A#3', 'D4_+F#4_', 'A3+D4_'), oom('D3', 'D4+F#4_', 'F#4_'));
  const BOTH_TELL = bars(together[0], oom('F#3+F#4', 'D4_+F#4_'), oom('A3', 'A#3+F#4_', 'D4+F#4_'), oom('D3+A4', 'D4_+F#4_'), oom('A#3+F#4', 'F#4_+A#4_', 'D4+A#4_'), oom('F#3', 'A3+D4_', 'D4_+F#4_'), HOPS);
  // the ladies: short and long, sighs by half steps; the tune stands on G and never touches it, until its last note glides there
  const SIGH = 'D#5 1,D5 2', RISE = 'A4 1.5,f:A#4 .5,D5 1';
  const float = (a, b, c) => `${a} 1,${b}_ 1,${c}_ 1`;
  return bend(piece({
    id: 'hyu-dorodoro', title: 'Hyū-dorodoro', scene: 'graves', even: true, expressed: true, strings: ONE, second: TWO, bar: 3, taste: [1, 0, 17.9],
    sections: [
      { name: 'mist', bpm: 152, mark: 'p', one: bars('r 3', 'r 3', 'D5w 3', 'r 1.5,A#4 1.5', 'A4w 3', 'r 3', 'D5^1~ 3', 'r 3', 'r 1,D4! 2', 'r 3', 'r 1,D4! 1,D4! 1', 'r .5,>1-13 2,r .5'),
        two: bars('D3+A3 3', 'r 1,D#3_ 2', 'D3_ 3', 'r 3', 'D3_ 3', 'D3+A3 3', 'r 1,D#3_ 2', '*D3 3', 'r 3', 'D3+A3 3', 'r 3', '*D3 3') },
      { name: 'waltz', bpm: 152, mark: 'mf', one: [bars(ASK(OPEN), TELL(GLIDE, HIGHER)), bars(ASK_LOW('A3'), TELL_LOW('A3', dark))], two: bars(TURN, HOME) },
      { name: 'bones', bpm: 152, one: [BONES, BONES_LOW], two: bars(oom('A#3', 'F#4_'), oom('D#3', 'F#4_+A#4_'), oom('A#3', 'F#4_'), oom('D#3', 'A#4_'), oom('D#3', 'A#4_', 'F#4_+A#4_'), oom('D3', 'F#4_', 'F#4_+A4_'), oom('F#3', 'D4_+A4_', 'F#4_'), oom('D3', 'F#4_', 'F#4_+A4_')) },
      { name: 'partners', bpm: 152, one: [TELL(HIGH, HIGHER), TELL_LOW('D4', light('A4'))], two: BOTH_TELL },
      { name: 'moon', bpm: 152, mark: 'mp', one: [bars(SIGH, 'A#4w 3', RISE, 'F#5+n:F#4 3', SIGH, 'A#4 1,A4 2', 'F#4w 3', 'A4^1~ 3', SIGH, 'A#4w 3', RISE, 'F#5+n:F#4 3', 'A5 1,F#5 2', SIGH, 'A#4 1,A4 2', 'F#4^1@1 3'),
        bars('r 2,n:D4_ .5,f:A#3_ .5', 'r 1,n:D#4_ 1,n:A#3_ .5,f:D#4_ .5', 'r 1,n:D4_ 1,r .5,f:F#4_ .5', 'r 1,n:A3_ 1,n:D4_ .5,f:A3_ .5', 'r 2,n:D4_ .5,f:A#3_ .5', 'r 2,n:D4_ .5,f:F#4_ .5', 'r 1,n:D#4_ 1,n:A#3_ .5,f:D#4_ .5', 'r 1,n:D4_ 1,n:F#4_ .5,f:D4_ .5',
          'r 2,n:D4_ .5,f:A#3_ .5', 'r 1,n:D#4_ 1,n:A#3_ .5,f:D#4_ .5', 'r 1,n:D4_ 1,r .5,f:F#4_ .5', 'r 1,n:A#3_ 1,n:D#4_ .5,f:A#3_ .5', 'r 2,n:D4_ .5,f:A3_ .5', 'r 2,n:D4_ .5,f:A#3_ .5', 'r 2,n:D4_ .5,f:F#4_ .5', 'r 2,n:A#3_ 1')],
        two: bars(float('G3', 'D4', 'G4'), float('D#3', 'A#3', 'G4'), float('F#3', 'A3', 'F#4'), float('D3', 'A3', 'F#4'), float('G3', 'D4', 'G4'), float('F#3', 'D4', 'F#4'), float('D#3', 'A#3', 'F#4'), float('D3', 'A3', 'F#4'), float('G3', 'D4', 'G4'), float('D#3', 'A#3', 'G4'), float('F#3', 'A3', 'F#4'), float('D#3', 'A#3', 'F#4'), float('D3', 'A3', 'F#4'), float('A#3', 'D4', 'G4'), float('D3', 'A3', 'F#4'), 'D3 1,G3 1,D4_ 1') },
      { name: 'lantern', bpm: 152, mark: 'p', one: bars('D4 3', 'A#3 1,A3 2', 'r 2,D5^1~@1 1 4', 'r 3', 'D4 1.5,f:A#3 .5,A3 1', 'r 1,F#4 2', 'r 3', 'r .5,>1-13 2,r .5'), two: bars(times(6, 'r 1,D3_ 1,D3_ 1'), '*D3 3', '*D3 3') },
      { name: 'everybody', bpm: 152, mark: 'f', one: [bars(ASK(OPEN), FALL, HIGH, FALL, HIGHER, FALL, '>1-13 2.5,r .5', 'A#5+n:A#4 3', ...CLOSE, 'r 3'), bars(ASK_LOW('D4'), step('D4'), light('A4'), step('D4'), light('F#4'), step('D4'), 'r 3', 'r 1.5,f:D#4_ .5,n:A#3_ .5,f:D#4_ .5', TELL_LOW('D4', dark).split('|').slice(4), 'r 1,n:D4_ 1,n:D4_ 1')],
        two: bars(BOTH_ASK, BOTH_TELL.split('|').slice(0, 4), oom('A#3', 'A#3+F#4_', 'D4+F#4_'), oom('D#3+D#4', 'F#4_+A#4_'), oom('D#3+A#3', 'G4_+A#4_'), oom('A#3', 'F#4_+A#4_', 'D#4_+F#4_'), oom('A3', 'D4_+F#4_'), HOPS, oom('D3+A3', 'D4_')) },
      { name: 'bow', bpm: 152, mark: 'mf', one: bars(FALL, HIGH, 'A#4 1.5,f:A4 .5,F#4 1', 'r 1,D5^1 2', 'A4 1.5,f:F#4 .5,D#4 1', 'r 1,A4^1 2', 'D4 1,A#3 1,A3 1', 'D3/A3/D4/F#4 3', 'n:D5° 3'), two: bars(oom('D3', 'F#4_+A4_', 'D4_+F#4_'), oom('A3', 'D4_+F#4_'), oom('F#3', 'D4_+A#4_', 'D4_+F#4_'), oom('D#3', 'F#4_+A#4_'), oom('D3', 'D4_+F#4_', 'F#4_+A#4_'), oom('D#3', 'F#4_'), oom('F#3', 'D4_+F#4_'), 'D3+A3! 1,D4 .5,F#4 .5,A4 .5,D5 .5', 'A4° 3') },
    ],
  }), { mist: [[0, 138], [36, 142]], waltz: [[0, 143], [48, 145]], moon: [[0, 142], [6, 138], [36, 140], [48, 130]], lantern: [[0, 130], [15, 130], [24, 146]], everybody: [[0, 147], [24, 150], [36, 152], [48, 151], [60, 147]], bow: [[0, 146], [6, 136], [12, 120], [18, 99], [24, 76], [27, 68]] },
    [['lantern', 15, 'p']]);
}
