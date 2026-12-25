// Made by ../scores/bundle.mjs from the files in ../scores/show/. Change those and run it again, not this file.
export const PIECES = {
'amadare': function ({ piece, bend, strings, flute, bars, rests }) {
  const ONE = strings('G3 A3 C4 D4 E4 F4 G4 A4 C5 D5 E5 G5 A5'), TWO = strings('D3 F3 G3 A3 C4 D4 E4 F4 G4 A4 C5 D5 E5');
  const on = (text, how = '', unit = .5) => text.split('|').map(b => b.trim().split(/\s+/).map(x => x === '.' ? `r ${unit}` : `${x}${how} ${unit}`).join(',')).join('|');
  const COUNT = on('D5 n:A4 . C5 n:G4 . A4 n:F4 | . D5 n:G4 . C5 n:A4 G4 n:F4'), AGAIN = on('D5t3 n:A4 . C5t2 n:G4 . A4t3 n:F4 | . D5t3 n:G4 . C5t2 n:A4 G4 n:F4'), FROM_C = on('C5t2 n:G4 . A4t3 n:F4 . G4t2 n:D4 | . C5t2 n:F4 . A4t3 n:G4 F4 n:D4');
  const RINGS = 'r 1,D5°_ 1.5,C5°_ 1.5|A4°_ 1.5,D5°_ 2.5', RINGS_C = 'r 1,C5°_ 1.5,A4°_ 1.5|G4°_ 1.5,C5°_ 2.5', LOW_COUNT = how => on('A4 E4 . G4 D4 . E4 C4 | . A4 D4 . G4 E4 D4 C4', how);
  const TUNE = 'D5 1.5,G4t2 1.5,n:A4 .5,C5 .5|r 1.5,A4 1,G4w 1.5', ANSWER = 'C5 1.5,F4t2 1.5,n:G4 .5,A4 .5|r 1.5,G4t2 1,D4 1.5';
  const SUN = 'E5+n:E4 1.5,A4t3 1.5,n:C5 .5,D5 .5|r 1.5,C5t2 1,A4w 1.5|D5t2 1.5,G4t2 1.5,n:A4 .5,C5 .5|r 1.5,A4t3 1,G4w 1.5|E5 1.5,A4t3 1.5,n:C5 .5,D5 .5|r 1.5,G5!+n:G4 2.5|D5t2 1,n:C5v1 1,A4 1,G4t2 1|C5w 3,>13-7 1';
  const SONG = 'F4^< 2,-C5 2|-G5w 3.5,r .5|D5 2,-F5 2|-C5w< 3.5,r .5|G4^< 2,-D5< 2|-A5w 3.5,r .5|F5< 3,-G5 1|-D5w 3,r 1', SONG_LOW = 'G3! 2,D4! 2|A4w! 4|F4t2! 3,G4t2! 1|D4! 3,>6-10 1';
  return bend(piece({
    id: 'amadare', title: 'Amadare', scene: 'rain', even: true, expressed: true, strings: ONE, second: TWO, taste: [1, 0, 8], players: [flute(.5)],
    sections: [
      { name: 'eaves', bpm: 96, mark: 'mp', one: bars('D5 3.5,C5 .5', 'r 2,A4w 2', COUNT),
        two: [bars('r 1,D5°_ 3', 'r .5,C5°_ 2.5,A4°_ 1', RINGS), 'r 4|r 4|D3_ 4|G3_ 4'], band: ['r 4|r 4|A4_^ 4|-C5_ 4'] },
      { name: 'drops', bpm: 96, mark: 'mf',
        one: [bars(AGAIN, TUNE, FROM_C, ANSWER),
          bars(on('f:D4 . . f:C4 . . f:A3 . | . f:D4 . . f:C4 . . .', '_'), on('. . n:A3 . . f:C4 . . | . n:D4 . . . . . f:G3', '_'), on('f:C4 . . f:A3 . . f:G3 . | . f:C4 . . f:A3 . . .', '_'), on('. . n:A3 . . f:G3 . . | . n:C4 . . . . . f:A3', '_'))],
        two: [bars(RINGS, on('. C4 . . D4 . . . | F4 . C4 . D4 . A3 .', 'p_'), RINGS_C, on('. C4 . . C4 . . . | F4 . A3 . C4 . G3 .', 'p_')), 'D3 2,D4_ 1,A3_ 1|G3 2,C4_ 1,G3_ 1|F3_ 4|A3_ 4|G3 2,C4_ 1,G3_ 1|A3 2,D4_ 1,A3_ 1|F3_ 4|D3_ 4'],
        band: ['-D5_> 3,r 1|r 4|r 4|r 1,C5_ 1,-D5_ 1.5,r .5|r 4|r 4|C6_ 1.5,-F5_ 1.5,-G5_ .5,-A5_ .5|=A5_ 1.5,-G5_ 1,-D5_ 1,r .5'] },
      { name: 'between', bpm: 96, mark: 'mp',
        one: [bars(on('A4 . n:C4 G4 . f:A3 F4 . | f:D4 A4 . n:C4 G4 . D4 . | A4 . n:D4 G4 . f:A3 F4 . | f:C4 A4 . n:C4 G4 . D4 .', 'p_').replace(/(^|[|,])([A-G]#?\d)p_/g, '$1$2p') /* the first drop of each three is for Easy, too */, SONG_LOW), bars(rests(4, 4), 'r 1,n:C4_ 1.5,f:A3_ 1.5|r 1.5,n:D4_ 1.5,f:C4_ 1|r 1,n:C4_ 1.5,f:A3_ 1.5|r 1.5,n:A3_ 2.5')],
        two: [on('. C4 . . C4 . . C4 | . . D4 . . F4 . C4 | . F4 . . D4 . . C4 | . . D4 . . F4 . C4 | D5 A4 . C5 G4 . A4 F4 | . D5 G4 . C5 A4 G4 F4 | C5 G4 . A4 F4 . G4 D4 | . C5 F4 . A4 G4 F4 D4', 'p_'), 'F3 2,F3_ 2|G3 2,G3_ 2|D3 2,A3_ 2|A3 2,C4_ 2|G3 2,G3_ 2|F3 2,C4_ 2|A3 2,A3_ 2|D3 4'],
        band: [SONG] },
      { name: 'downpour', bpm: 96, mark: 'mp',
        one: [bars(on('D4 . . C4 . . A3 . | . D4 . . C4 . G3 .', 'p'), on('D5 f:A4 . G4 f:D5 . A4 f:D5 . C5 f:D5 . D5 f:C5 n:A4 f:G4 | C5 f:A4 . F4 f:C5 . G4 f:C5 . A4 f:C5 . C5 f:A4 n:G4 f:F4 | D5 f:A4 . G4 f:D5 . A4 f:D5 . C5 f:D5 . D5 f:C5 n:A4 f:C5', '', .25), on('D5 f:A4 . D5 f:A4 . D5 f:G4 . D5 f:G4 .', '', .25) + ',D5^1~ 1', on('D5 f:A4 . C5 f:G4 . A4 f:F4 . D5 f:G4 . C5 f:A4 n:G4 f:F4', '', .25), 'D5^2~ 1.5,C5 1.5,A4 1'),
          bars('r 1,n:D5_ .25,f:A4_ .25,r 1,n:C5_ .25,f:G4_ .25,r 1|n:D5_ .25,f:G4_ .25,r 1,n:D5_ .25,f:A4_ .25,r 2', rests(3, 4), 'r 3.25,f:C5_ .25,n:A4_ .25,f:C5_ .25', rests(1, 4), 'r .5,n:A4 1.5,n:G4 1.5,n:F4 .5')],
        two: [bars(on('. A3 . . G3 . . F3 | . . G3 . . A3 . F3', 'p'), '*F3+C4 2,*F3+C4 2|*A3+D4 2,*A3+D4 2|*G3+D4 2,*G3+D4 2|*A3+D4 1,*C4+F4 1,*D4+G4 1,*F4+A4 1|*D3+A3 2,*D3+A3 2|*G3+D4 1.5,r .5,C5°_ 2'), 'D3 4|G3 4|r 4|r 4|r 4|r 4|r 4|r 4'],
        band: ['r 4|r 4|F5_< 4|-A5_< 3.5,r .5|r 2,C6_< 2|-D6_w 3.5,r .5|D6_< 2,-C6_ 1,-A5 1|-G5> 3,r 1'] },
      { name: 'one drop', bpm: 96, mark: 'p', one: 'C5 1,A4t3 1,G4 1,F4 1|r 1,F4w 3', two: ['r .5,C5°_ 1,A4°_ 1,G4°_ 1,F4°_ .5|r 2,F4°_ 2', 'F3_ 4|G3_ 4'], band: ['C5_< 4|=C5_ 4'] },
      { name: 'sun', bpm: 96, mark: 'mf', one: [SUN, 'r 4|n:C4_ 4|r 4|n:G3_ 4|r 4|n:D4_ 4|n:D4_ 1,f:C4_ 1,n:A3_ 1,f:G3_ 1|n:C4_ 4'],
        two: ['G3/C4/G4 2,G4°_ 2|r 3,C5°_ .5,A4°_ .5|r 4|r 3,A4°_ .5,G4°_ .5|r 4|r 2,G4°_ 2|r 4|r 1.5,C5°_ 2.5', 'r 4|F3 2,C4_ 2|G3 2,D4_ 2|C4 2,G4_ 2|A3 2,C4_ 2|G3 2,D4_ 2|F3 2,A3_ 1,G3 1|C4 2,G4_ 2'],
        band: ['=C5_ 2,r 2|r 4|D6_ 1.5,-G5_ 1.5,-A5_ .5,-C6_ .5|=C6_ 1.5,-A5_ 1,-G5_ 1,r .5|E6_ 1.5,-A5_ 1.5,-C6_ .5,-D6_ .5|=D6_ 3.5,r .5|D6_ 1,-C6_ 1,-A5_ 1,-G5_ 1|-C6_w 3,r 1'] },
      { name: 'last drops', bpm: 96, mark: 'mp',
        one: [bars(on('A5 n:E5 . G5! n:D5 . E5 n:C5 | . A5 n:D5 . G5! n:E5 D5 n:C5'), 'A4w 3,C5t2 1|G4w 4', 'G4t2 1,E4 1,D4 2', 'G3/C4/E4/G4/C5 4', 'r 2,E5p 2')],
        two: [bars(LOW_COUNT('p_'), LOW_COUNT(''), 'r .5,G4°_ 1,E5p_ 1.5,D5p_ 1', 'G3+C4! 1,G4_ 1,C5_ 1,E5_ 1', 'G4°_ 2.5,E5°_ 1.5'), 'F3 4|G3 2,G3_ 2|A3 4|C4 2,C4_ 1,A3_ 1|D3 2,G3 2|r 4|r 4'],
        band: ['C5_ 2,-G5_ 2|-D6_> 2,r 2|A5_ 3,-C6_ 1|-G5_w 3.5,r .5|r 1,E5_ 1,-D5_ 1.5,r .5|G5w> 4|-C5_w 3.5,r .5'] },
    ],
  }), { eaves: [[0, 80], [16, 86]], drops: [[0, 86], [32, 88]], between: [[0, 88], [24, 90], [32, 90]], downpour: [[0, 90], [16, 96], [26, 96], [32, 86]], 'one drop': [[0, 85], [8, 76]], sun: [[0, 76], [12, 84], [24, 88], [32, 85]], 'last drops': [[0, 85], [8, 78], [16, 66], [20, 58], [28, 54]] },
    [['eaves', 8], ['drops', 4], ['drops', 12, 'f'], ['drops', 16], ['drops', 25, 'mp'], ['between', 0, 'p'], ['between', 18, 'mf'], ['between', 25], ['between', 30, 'p'], ['downpour', 6], ['downpour', 20, 'mf'], ['downpour', 22], ['one drop', 4], ['sun', 0, 'mp'], ['sun', 4, 'f'], ['sun', 8, 'mf'], ['sun', 18, 'f'], ['sun', 27], ['last drops', 18], ['last drops', 20, 'mf'], ['last drops', 22], ['last drops', 26, 'mp']]);
},
'buranko': function ({ piece, bend, strings, flute }) {
  const six = (text, bar = 6) => { const w = text.split(/\s+/).filter(x => x && x !== '|' && x !== ':'); if (w.length % bar) throw new Error(`${w.length} eighths do not fill bars of ${bar}: ${text.trim().slice(0, 50)}`);
    return Array.from({ length: w.length / bar }, (_, b) => { const out = []; for (const x of w.slice(bar * b, bar * b + bar)) if (x === '.' && out.length) out.at(-1)[1] += .5; else if (x.includes('&')) out.push(...x.split('&').map(y => [y, .25])); else out.push([x === '.' || x === '-' ? 'r' : x, .5]); return out.map(([x, d]) => `${x} ${d}`).join(','); }).join('|'); };
  const HER = strings('F#3 G3 B3 C#4 D4 F#4 G4 B4 C#5 D5 F#5 G5 B5'), OTHER = strings('D3 E3 F#3 G3 A3 B3 C#4 D4 F#4 E5 F#5 A5 B5');
  const creak = six(`- . . . B5 F#5 . : - . . . B5 F#5 . : - . . . B5 F#5 . : - . . . B5 F#5 . : - . . . B5 F#5 . : - . . . F#5 B5 . : - . . . B5 F#5 .
    : - . . . F#5 B5 . : - . . . F#5 B5 . : - . . . F#5 B5 . : - . . . F#5 B5 . : - . . . B5 F#5 . : - . . . B5 F#5 . : - . . . B5! F#5! . : - . . . B5 F#5 . : - . . . B5 F#5 . : - .`).split('|'), turns = (a, z) => creak.slice(a, z).join('|');
  return bend(piece({
    id: 'buranko', title: 'Hitori buranko', scene: 'playground', even: true, expressed: true, bar: 3, strings: HER, second: OTHER,
    taste: [1, 0, 11.9], players: [flute(.42)],
    sections: [
      { name: 'push', bpm: 99, mark: 'mp', one: six('- . . . . . | - . . . . . | F#3 . . C#4 . .'), two: [turns(0, 3), six('F#3 . . . . . | - G3 . . . . | - . . . . .')] },
      { name: 'call', bpm: 99,
        one: [six('F#4 . n:G4 D5w . . | - . n:C#5 F#4 . . | F#4 . n:G4 D5w . . | - . n:B4 C#5^1~ . . | D5 . n:F#5 G5 . . | - . n:F#5 D5 . . | G4t1 . B4 . D5 . | C#5 . . F#4w . .'), six('n:F#3_ . . f:D4_ . . | n:F#3_ . . f:C#4_ . . | n:F#3_ . . f:D4_ . . | n:F#3_ . . f:C#4_ . . | n:G3_ . . f:D4_ . . | n:F#3_ . . f:D4_ . . | n:G3_ . . f:D4_ . . | n:F#3_ . . f:C#4_ . .')],
        two: [turns(3, 11), six('- . . . . . | - . . . . . | - . . . . . | - . . . . . | - . . . . . | - . . . . . | - . . . . . | - . . . F#3p!&G3p! D4p!')] },
      { name: 'again', bpm: 99,
        one: [six('F#4 . n:G4 D5w . . | - . n:C#5 F#4t1 . . | B4t2 . n:C#5 F#5 . . | - . n:D5 G4w . . | D5 . n:F#5 G5 . . | - . n:F#5 D5 . . | G4 . B4t2 . D5 . | F#5 . . . . .'), six('f:F#3_ . . n:D4_ . . | f:F#3_ . . n:D4_ . . | f:G3_ . . n:D4_ . . | f:G3_ . . n:D4_ . . | f:G3_ . . n:D4_ . . | f:F#3_ . . n:D4_ . . | f:G3_ . . n:D4_ . . | f:F#3_ . . n:D4_ . .')],
        two: [turns(11, 19), six('D3 . . . . . | F#3 . . . B3p!&C#4p! F#4p! | G3 . . . . . | G3 . . D3_ . . | D3 . . G3_ . . | F#3 . . . . . | G3 . . . . . | D3 . . . D3p!&F#3p! G3p!')] },
      { name: 'five', bpm: 99,
        one: [six('F#3 . . D4 . . | G3 . . D4 . . | F#3 . . C#4 . . | F#3 . . C#4 . . | F#4 . n:G4 D5 . . | - . . . . . | B4t2 . n:C#5 F#5 . . | - . . . . .'), six('n:F#4° . . . n:G4° . | n:D5° . . . . . | - . . . n:C#5° . | n:F#4° . . . . . | n:F#3_ . . f:D4_ . . | n:F#3_ . . f:D4_ . . | n:G3_ . . f:D4_ . . | n:F#3_ . . f:C#4_ . .')],
        two: [six('- . . . . . | - F#3° . . . G3° | - D4° . . . . | - . . . . C#4° | - F#3° . . . . | - F#3° . G3° D4° . | - . . . . . | - B3° . C#4° F#4° .'), six('- . B5_ F#5_ . . | - . . B5_ F#5_ . | - . . . F#5_ B5_ | - . . . . F#5_ | B5_ . . . . . | - . . . . . | - B5_ F#5_ . . . | - . . . . .')],
        band: [six('F#4 . . . -G4 . | -D5w . . . . . | - . . . C#5 . | -F#4w . . . . . | - . . . . . | - . . . B4^ . | - . . . . . | - . . . . .')] },
      { name: 'windows', bpm: 99,
        one: [six('D5t1 . n:F#5 D5 . n:C#5 | D5 . n:F#5 G5 . . | F#5 . n:D5 C#5 . n:B4 | C#5^1~ . . . . . | D5t1 . n:F#5 D5 . n:C#5 | D5 . n:F#5 B5 . . | G5 . n:F#5 D5 . . | D5t1 f:D5- n:C#5 B4w . .'), six('f:B3_ . . n:D4_ . . | f:G3_ . . n:D4_ . . | f:F#3_ . . n:C#4_ . . | f:F#3_ . . n:C#4_ . . | f:B3_ . . n:D4_ . . | f:G3_ . . n:D4_ . . | f:F#3_ . . n:D4_ . . | f:F#3_ . . n:B3_ . .')],
        two: [six('- . . . F#5_ . | - . . . . F#5_ | - . . . . . | F#5_ . . . . . | - F#5_ . . . . | - . F#5_ . . . | - . . F#5_ . . | - . . . F#5_ .'), six('B3+F#4 D4 . . F#4 . | G3+D4 D4 . . B3 . | D3+F#3 F#3 . . F#3 . | F#3+C#4 C#4 F#4 . C#4p!&D4p! F#4p! | B3+F#4 D4 . . F#4 . | G3+D4 D4 . . B3 D4 | D3+D4 F#3 . . B3 D4 | F#3+F#4 . . B3+F#4 . .')],
        band: [six('- . . . . . | - . . B4 . . | - . . . . . | - . F#4 . . . | - . . . . . | - . . D5 . . | -B4 . . -D5 . . | -F#5w> . . . . .')] },
      { name: 'train', bpm: 99, mark: 'p',
        one: [six('F#4 . . . n:G4 . | D5 . . . . . | - . . . n:C#5 . | F#4w . . . . . | - . . . . .'), six('n:F#3_ . . f:D4_ . . | n:*D5 . . . . - | n:G3_ . . f:C#4_ . . | n:F#3_ . . f:C#4_ . . | n:F#3_ . . f:D4_ . .')],
        two: six('D3_&D3 . . G3_&G3 . . | G3&G3! . G3_ D3&D3! . D3_ | G3&G3! . G3_ F#3&F#3 . F#3_ | F#3_&F#3 . . C#4_&C#4_ . . | F#3_ . . B5 F#5 .'),
        band: [six('- . . . . . | - . . . . . | G5_ . . /F#5_> . . | - . . . . . | - . . . . .')] },
      { name: 'dark', bpm: 99, mark: 'p',
        one: [six('F#3 . n:G3 D4 . . | - . n:C#4 F#3 . . | G3_ . . F#3_ . . | G3_ . . F#3_ . . | F#4 . n:G4 D5w . . | - . . . . .'), six('- . . . . . | n:F#3_ . . . . . | - . . . . . | - . . . . . | n:F#3_ . . n:D4_ . . | - . . . . .')],
        two: six('- . . . . . | - . . . . . | - . . . D4p!&F#4p! . | - . B3p!&C#4p! D4p! . . | - . . . . A5 | E5+E3 . . A3! D4 E5!'),
        band: [six('F#4_ . . . . . | =F#4 . . . . - | D4> . . . . . | =D4 . . . /F#4_ . | - . . . . . | - . . . . .')] },
      { name: 'in step', bpm: 99, mark: 'p',
        one: [six('F#4 . n:G4 D5w . . | - . n:C#5 F#4 . . | F#4 . n:G4 D5 . . | - . n:B4 C#5^1~ . . | D5 . n:F#5 G5 . . | - . n:F#5 D5w . . | G4t2 . B4 . D5 . | C#5 . . >1-13 . .'), six('n:F#3_ . . f:D4_ . . | - . . f:C#4_ . . | n:F#3_ . . f:D4_ . . | - . . f:C#4_ . . | n:F#3_ . . f:B3_ . . | - . . f:D4_ . . | n:G3_ . . f:B3_ . . | n:C#4_ . . - . .')],
        two: [six('A5 . . - . A5 | E5 . . - . E5 | A5 . . - . A5 | E5 . . - . A5 | F#5 . . - . B5 | A5 . . - . F#5 | B5 . . - . A5 | E5 . . - . E5'), six('D3 . . G3 . . | A3 . . F#3 . . | B3 . . G3 . . | A3 . . F#3 . . | B3 . . E3 . . | A3 . . D3 . . | E3 B3_ G3 . B3 . | A3! C#4 F#4 A3 C#4 F#4')],
        band: [six('- . . . . . | - . . . . . | - . . . . . | - . . . A4^ . | - . . . . . | - . . . . . | B4 . . . . . | -C#5< . . -E5< . .')] },
      { name: 'together', bpm: 99, mark: 'f',
        one: [six('F#4 f:F#4- n:G4 D5w+n:D4 . . | - . n:C#5 F#4+n:C#4 . . | F#4 f:F#4- n:G4 D5+n:D4 . . | - . n:B4 C#5t1+n:C#4 . . | D5+n:D4 f:D5- n:F#5 G5+n:G4 . . | - . n:F#5 D5+n:D4 . . | G4t2+n:G3 . B4+n:B3 . D5+n:D4 . | C#5w+n:C#4 . . . . .'), six('n:D4_ . . . . . | f:C#4_ . . . . . | n:D4_ . . . . . | f:C#4_ . . . . . | f:G3_ . . . . . | f:F#3_ . . . . . | - . . . . . | - . . . f:C#4_ .')],
        two: [six('A5 . . - . A5! | E5! . . - . E5 | A5 . . - . A5! | E5! . . - . A5 | B5 . . - . B5! | A5! . . - . F#5 | B5 . . - . A5! | E5! . . - . E5'), six('D3_+D4! . . F#4_ D4_ . | C#4! . . F#4_ C#4_ . | B3! D4_ . F#4_ D4_ . | A3! C#4_ . F#4_ C#4_ . | G3! B3_ . D4_ B3_ . | F#3! A3_ . D4_ A3_ . | E3! . G3 . B3 . | A3! C#4_ . F#4_ C#4_ .')],
        band: [six('F#5 . -G5 -D6w . . | - . C#6 -F#5 . . | F#5 . -G5 -D6w . . | - . B5 -C#6 . . | D6 . . -B5 . . | -A5 . . -D6 . . | G5 . -B5 . -D6 . | -C#6w . . . . -')] },
      { name: 'home', bpm: 99, mark: 'mf',
        one: [six('F#4 . n:G4 D5w . . | - . n:C#5 F#4 . . | G4^2 . . B4 . n:D5 | C#5w . . . . .'), six('n:F#3_ . . f:D4_ . . | - . . f:C#4_ . . | - . . f:D4_ . . | - . . . . .')],
        two: six('F#3! . G3 D4 . . | A3 . C#4 F#3 . . | E3! . . F#3 . G3 | A3! . . E5_ . A5_'),
        band: [six('- . . . . A5_ | -E5w . . . . - | B5w_ . . . . . | -A5w_ . . . . -')] },
      { name: 'light', bpm: 99, mark: 'mf', bar: 9,
        one: six('B3/F#4/B4 . . . . . D5^1@.5 . . . . . . . . . . .', 18),
        two: six('B3+F#4! . F#5_ . B5_ . B3+F#4 . . . . . F#4° . . . . .', 18),
        band: [six('F#5w_ . . . . . /B4> . . . . . . . . . - .', 18)] },
    ],
  }), { push: [[0, 90], [9, 94]], call: [[0, 94], [24, 95]], again: [[0, 95], [15, 96], [24, 95]], five: [[0, 95], [12, 93], [24, 94]], windows: [[0, 94], [15, 98], [24, 96]], train: [[0, 97], [6, 98], [10, 96], [15, 88]], dark: [[0, 86], [6, 81], [12, 76], [18, 76]], 'in step': [[0, 79], [12, 91], [24, 96]], together: [[0, 97], [12, 98], [24, 96]], home: [[0, 95], [6, 89], [9, 83], [12, 76]], light: [[0, 74], [3, 67], [9, 60]] },
    [['again', 3], ['again', 12, 'mf'], ['again', 18, 'mf'], ['five', 21], ['windows', 0, 'p'], ['windows', 15, 'mf'], ['windows', 20, 'mf'], ['train', 0], ['train', 4, 'mp'], ['train', 8, 'mp'], ['train', 13, 'p'], ['dark', 6, 'mp'], ['dark', 11.9, 'mp'], ['dark', 12, 'p'], ['in step', 0], ['in step', 12, 'mp'], ['in step', 18, 'mf'], ['in step', 22.5, 'f'], ['together', 20], ['home', 3], ['home', 9, 'mp'], ['light', 0], ['light', 9, 'p']]);
},
'chiru-momiji': function ({ piece, bend, strings, bars, flute }) {
  const ONE = strings('D3 G3 G#3 C4 D4 D#4 G4 A4 C5 D5 D#5 G5 A5'), TWO = strings('D3 D#3 F3 G3 G#3 A3 C4 D4 D#4 G4 A4 D5 G5');
  const LEAF = 'r .5,D5 .5,G5 1,D#5 .5,C5 .5|A4w 3', TURNS = 'r .5,C5 .5,D#5 1,D5 .5,C5 .5|A4 .5,C5 1,D5w 1.5', FALLS = 'r .5,A4 .5,D5 1,C5 .5,A4 .5|G4w 3', PAST = 'r .5,D5 .5,G5 1,D#5 .5,D5 .5|C5 .5,A4 .5,G4 .5,D#4w 1.5', UP = 'r .5,D4 .5,G4w 1,C5 .5,D5 .5|D#5 1.5,D5 .5,C5w 1', FREE = 'r 3';
  const wide = s => s.replace(/G5 1/g, 'G5+n:G4 1').replace(/A4w 3/, 'A4w+n:C4 3').replace(/G4w 3/, 'G4w+n:D4 3');      // on Normal the top of the lift and the landings are two strings
  const T1 = 'G3 1,D4_ 1,G4_ 1', T2 = 'F3 .5,D4 .5,G4 1,D#4 .5,C4 .5', TURNED = 'G#3^1~!+D#3 1,D#4_ 1,C4_ 1', T3 = 'D#3 1,C4_ 1,G4_ 1', T4 = 'D3 .5,C4 .5,D#4 1,D4 .5,C4 .5', T5 = 'F3+A3 .5,C4 1,D4w 1.5', T6 = 'G3 .5,A3 .5,D4 1,C4 .5,G#3 .5', KNOCK = 'G3+G4 1,G4 1,r 1';
  return bend(piece({
    id: 'chiru-momiji', title: 'Chiru momiji', scene: 'autumn', even: true, expressed: true, bar: 3, strings: ONE, second: TWO, taste: [2, 0, 8.9], players: [flute(.33)], sections: [
      { name: 'fans', bpm: 82, mark: 'p', one: ['r 3|G4 1,G4 1,r 1', 'r 3|r 2,n:D4° 1'], two: bars(KNOCK, KNOCK), band: ['r 3|r 3'] },
      { name: 'leaf', bpm: 82, mark: 'mp', one: [bars(LEAF, FREE, TURNS, FALLS), bars('n:D4_ .5,r 2.5', 'n:C4_ 1,r 2', 'r 2,n:G#3° 1', 'n:C4_ .5,r 1.25,r .25,r 1', 'n:D4_ .5,r 2.5', 'n:D4_ .5,r .75,f:C5_ .25,n:A4_ .25,f:G4_ .25,r 1', 'n:D4_ 1,r .25,f:D5_ .25,n:C5_ .25,f:A4_ .25,r 1')], two: bars(T1, T2, TURNED, T3, T4, T5, T6), band: ['r 3|r 3|r 3|r 3|r 3|r 3|r 3'] },
      { name: 'after leaf', bpm: 82, mark: 'mf', one: [wide(bars(LEAF, FREE, PAST, UP, FALLS)), bars('n:D4_ .5,r .75,f:D#5_ .25,n:C5_ .25,f:A4_ .25,r 1', 'r 1.25,f:G5_ .25,n:D#5_ .25,f:C5_ .25,r 1', 'r 2,n:G#3° 1', 'n:D4_ .5,r .75,f:D#5_ .25,n:C5_ .25,f:A4_ .25,r 1', 'r 2.25,f:C5_ .25,n:A4_ .25,f:G4_ .25', 'r 1.25,f:D#5_ .25,n:C5_ .25,f:A4_ .25,r 1', 'r .25,f:C5_ .25,n:A4_ .25,f:G4_ .25,r 2', 'n:D4_ .5,r .75,f:C5_ .25,n:A4_ .25,f:G4_ .25,r 1', 'r 1.25,f:D5_ .25,n:C5_ .25,f:A4_ .25,r 1')],
        two: bars(T1, T2, TURNED, 'G3 1,D#4_ 1,C4_ 1', 'F3 .5,D4 .5,G4 1,D#4 .5,D4 .5', 'C4 .5,A3 .5,G3 .5,D#3 1.5', 'G#3 1,D#4_ 1,C4_ 1', 'D3 .5,C4 1,D4_ 1.5', 'G3 .5,A3 .5,D4 1,C4 .5,A3 .5'), band: ['r 3|r .5,D6^ 1.5,-C6 1|=C6w> 2,r 1|r 3|A5 1.5,/G5 1.5|=G5w 2,r 1|r 3|F5 3|/D5w 2,r 1'] },
      { name: 'light', bpm: 82, mark: 'mp', one: ['D#5/D5/C5/A4w 2,C5 1|D5+n:G4 1,D5+n:G4 1,r 1|D#5 2,C5 1|G5+n:C5 1,G5+n:C5 1,r 1|C5w 2,D5 1|D#5+n:C5 1,D#5+n:C5 1,r 1|D5 1,n:D5 .5,n:D5 .5,n:*D5 1|>13-1 2,r 1', 'r 1.25,f:G5_ .25,n:D#5_ .25,f:C5_ .25,r 1|r 2,n:C5_ .25,f:A4_ .25,n:G4_ .25,f:D4_ .25|r 1.25,f:D5_ .25,n:C5_ .25,f:A4_ .25,r 1|r 2,n:D#5_ .25,f:C5_ .25,n:G4_ .25,f:D#4_ .25|r 1.25,f:A4_ .25,n:G4_ .25,f:D4_ .25,r 1|r 2,n:C5_ .25,f:G4_ .25,n:D#4_ .25,f:C4_ .25|r 3|r 3'],
        two: 'F3 .5,G4_ .5,D4_ .5,C4_ .5,A3_ .5,G3_ .5|G3 .5,G4_ .5,D4_ .5,C4_ .5,A3_ .5,G3_ .5|C4+G4 1,G4 1,C4_ 1|D#3 .5,G4_ .5,D#4_ .5,D4_ .5,C4_ .5,G3_ .5|F3+G4 1,G4 1,D4_ 1|G#3 .5,G4_ .5,D#4_ .5,C4_ .5,G#3_ .5,D#3_ .5|G3+G4 1,G4 1,D4_ 1|G3+G4 1,G4 1,r 1', band: ['A5 2,-C6 1|-D6w 2.5,r .5|C6 2,-A5 1|-G5w 2.5,r .5|r .5,A5 1.5,-D6 1|-C6w 2.5,r .5|D6w 3|=D6> 2,r 1'] },
      { name: 'cloth', bpm: 82, mark: 'p', one: ['r .5,D4 .5,G4 1,D#4 .5,C4 .5|r .5,G#3 2.5|r .5,C4 .5,D#4 1,D4 .5,C4 .5|r .5,G#3 1,C4 .5,D4w 1|r .5,D4 .5,G4w 2|r .5,G4 .5,C5w 2', 'r 3|r 2,n:G4° 1|r 3|r 3|r 2,f:C4_ .5,f:D#4_ .5|r 2,n:D#4_ .5,f:G4_ .5'],
        two: 'G3+G4 1,G4_ 1,r 1|F3+G4 1,G4_ 1,r 1|D#3+G4 1,G4_ 1,r 1|D3+G4 1,G4_ 1,r 1|G3+G4 1,G4_ 1,r 1|G#3 1,G4_ 1,r 1', band: ['r 3|r 1,C5_ 2|r 3|r 2,D5_ 1|-C5_ 1.5,-G#4_ 1.5|=G#4_ .5,-G4_ 2,r .5'] },
      { name: 'gust', bpm: 82, mark: 'mf', one: ['D4 .5,G4 .5,D#4 .5,A4 .5,G4 .5,C5 .5|A4 .5,D5 .5,C5 .5,D#5 .5,D5 .5,G5 .5|>1-13 1.5,r 1.5', 'r .25,f:G4_ .25,r .25,f:D4_ .25,r .25,f:A4_ .25,r .25,f:D#4_ .25,r .25,f:C5_ .25,r .25,f:G4_ .25|r .25,f:D5_ .25,r .25,f:A4_ .25,r .25,f:D#5_ .25,r .25,f:C5_ .25,r .25,f:G5_ .25,r .25,f:D5_ .25|r 3'], two: 'G3 1.5,D3 .5,G3 .5,D#3 .5|A3 .5,G3 .5,C4 .5,G3 .5,D4 .5,C4 .5|D#4 .5,D4 .5,G4 .5,>1-13 1.5', band: ['r 3|r 3|r .5,A5^< 2.5'] },
      { name: 'float', bpm: 82, mark: 'ff', one: ['C5/D5/A5!+n:A4 3|r 3|D#5 1,r 1,C5w 1|r 1,G4w 1,r 1|D4w 1,r 1,G#3 1|r 3|G4 1,G4 1,r 1', 'r 3|r 3|r .25,f:C5_ .25,n:A4_ .25,f:G4_ .25,r 1.25,f:A4_ .25,n:G4_ .25,f:D#4_ .25|r 1.25,f:D#4_ .25,n:D4_ .25,f:C4_ .25,r 1|r .25,f:C4_ .25,n:G3_ .25,f:D3_ .25,r 2|r 3|r 2,n:D4° 1'],
        two: 'F3/C4/D4/A4! 3|r 2,G5 1|r 1,D5 .25,A4_ .25,G4_ .25,D#4_ .25,r 1|A4 .25,G4_ .25,D#4_ .25,D4_ .25,r 1,D#4 .25,D4_ .25,C4_ .25,A3_ .25|r 1,C4 .25,G#3_ .25,G3_ .25,F3_ .25,r 1|G3 1,D3_ 1,D4_ 1|G3+G4 1,G4 1,r 1', band: ['=A5w 3|=A5 2,r 1|r 1,G5 2|/F5 3|/D5_ 1,/C5_ 2|=C5> 1,r .5,A4_ 1.5|-G4_ 2,r 1'] },
      { name: 'all the leaves', bpm: 82, mark: 'mf', one: ['r 1,D5 .5,G5 1,D#5 .5|C5 .5,A4w 2.5|r .5,C5 .5,D#5 1,D5 .5,C5 .5|A4 .5,C5 1,D5w 1.5|r .5,D5 .5,G5+n:G4 1,D#5 .5,C5 .5|A4w+n:D4 3|r .5,A4 .5,D5+n:D4 1,C5 .5,A4 .5|G4w+n:D4 3', 'n:D4_ .5,r 1.25,f:D#5_ .25,n:C5_ .25,f:A4_ .25,r .5|r 1.25,f:D#5_ .25,n:C5_ .25,f:G4_ .25,r 1|n:C4_ .5,r .75,f:D5_ .25,n:C5_ .25,f:A4_ .25,r 1|n:D4_ .5,r 1.75,f:C5_ .25,n:A4_ .25,f:G4_ .25|n:G4_ .5,r .75,f:D#5_ .25,n:C5_ .25,f:A4_ .25,r 1|r 1.25,f:G5_ .25,n:D5_ .25,f:C5_ .25,r 1|n:D4_ .5,r .75,f:C5_ .25,n:A4_ .25,f:G4_ .25,r 1|r 3'],
        two: 'G3 .5,D4 .5,G4 1,D#4 .5,C4 .5|F3+A3 1,G4 1,G4 1|D#3 1,C4 .5,D#4 1,G4 .5|D3 .5,A3 .5,C4 1,D4 1|G3 .5,D4 .5,G4 1,D#4 .5,C4 .5|F3+A3 1,G4 1,G4 1|D3 .5,A3 .5,D4 1,C4 .5,A3 .5|G3 1,G4 1,G4 1', band: ['D6 3|-C6 1.5,-A5 1.5|-G5w 2.5,r .5|A5 2,-D6 1|-C6 3|-D6w 2.5,r .5|A5 3|-G5w 2.5,r .5'] },
      { name: 'water', bpm: 82, mark: 'mp', one: ['r .5,D5 .5,G5 1,D#5 .5,C5 .5|A4w 3|D4 .5,C4 2.5|G3/D4/G4 3|r 3|r 3', 'n:D4_ .5,r 2.5|r 3|r 3|r 2.5,n:G4° .5|r 3|r 1,n:A4° 2'], two: 'G3 1,D4_ 1,G4_ 1|F3 1,D4_ .5,G4 .5,D#4 1|D3 1,F3_ .5,G#3 .5,G3 1|G3+D4 1,D4° 2|r 1.5,G4° 1.5|r 3', band: ['r 3|r 3|r 2,D5_< 1|=D5w 3|-C5_ 1,-A4_ 1,-G4_ 1|=G4w> 2,r 1'] },
    ],
  }), { fans: [[0, 68], [6, 71]], leaf: [[0, 71], [9, 74], [21, 75]], 'after leaf': [[0, 75], [27, 77]], light: [[0, 77], [24, 75]], cloth: [[0, 73], [12, 72], [18, 76]], gust: [[0, 77], [9, 82]], float: [[0, 80], [6, 78], [15, 73], [21, 74]], 'all the leaves': [[0, 75], [15, 77], [24, 69]], water: [[0, 67], [9, 56], [12, 52], [18, 48]] }, [['leaf', 0], ['cloth', 12], ['gust', 0], ['float', 0], ['float', 6, 'mf'], ['float', 15, 'mp'], ['float', 18, 'p'], ['all the leaves', 0], ['all the leaves', 12, 'f'], ['all the leaves', 18, 'f']]);
},
'hanabi': function ({ piece, bend, strings, flute, sangen, bass, bars, rests }) {
  const ONE = strings('G3 C4 D4 F4 G4 A#4 B4 C5 D5 F5 G5 A#5 B5'), TWO = strings('F3 G3 A#3 B3 C4 D4 F4 G4 A#4 B4 C5 D5 G5');      // koto 1: B flat and B side by side, twice; its last string, the high B, is plucked once, for the last and largest shell. Koto 2 has both octaves of the first shell
  const drum = (a, b) => `${a}x! 1,r 2,${b}x_ 1,${b}x_ .5,${a}x 1.5`, far = (a, b) => `${a}x_ 1.5,${b}x_ 1.5,${b}x_ 1,${b}x_ .5,${a}x_ 1.5`, boom = (a, b, next = a) => `r 1.5,${a}+${b}! 3,${next}x 1.5`;
  const walk = (a, b) => `${a}! 1.5,${b}h_ 1,${a}u_ .5,${b} 1,${b}u_ .5,${a} 1.5`, trip = (a, b) => `${a} 1,${a}u_ .5,${b}_ 1,${b}u_ .5,${a}_ 1,${a}u_ .5,${b}_ 1,${b}u_ .5`, run = (a, b) => `${a}! 1,${a}u_ .5,${b} 1,${b}u_ .5,${a}! 1,${a}u_ .5,${b} 1,${b}u_ .5`, kagi = (a, b, low, high) => `${a} 1.5,${b}_ 1.5,${low}! 1,${high}! .5,${low}! 1.5`;
  const tama = (high, low) => `r 1.5,${high}! 1,-${high} .5,/${low}w 3`, WHISTLE = ['r 1,G4 .5,/A#4< 3.5,r 1', 'r 1,D5 .5,-C5 1.5,/C#5< 2,r 1', 'r 1,G5_ .5,-F5_ 1.5,/F#5_< 2,r 1'], CRY = ['r 1,G4 .5,/A#4< 4,-B4! .5', 'r 1,D5 .5,-C5 1.5,/C#5< 2.5,-D5! .5', 'r 1,G5_ .5,-F5_ 1.5,/F#5_< 2.5,-G5! .5'];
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
        band: ['G4^w 5.5,r .5|A4w 5.5,r .5|A#4w 6|-D5w 4.5,r 1.5|r 6|r 4,A#5_< 2|=A#5 1.5,-G5_ 1,-F5_ .5,-D5_w 3|/B4w 4.5,r 1.5',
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
        band: ['G5 1.5,-D5 1,-F5w 3,r .5|F5 1.5,-C5 1,-D5w 3,r .5|r 6|r 1.5,D5 1,-D5 .5,/B4w 2.5,r .5|G5 1.5,-D5 1,-F5w 3,r .5|r 4,A#5< 2|=A#5 3,-C6 3|-D6w 4.5,r 1.5',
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
        band: ['r 3,G5_ .5,/A#5_< 2.5|=A#5 6', 'D3+G3! 1.5,D4h_ 1.5,G3_ 1,G3u_ .5,D4_ 1.5|G3_ 1.5,D4h_ 1.5,G3_ 1,G3u_ .5,D4_ 1.5', bars('G2+D3! 3,G2x_ 1,G2x_ .5,D3x_ 1.5', far('G2', 'D3'))] },
      { name: 'willow', bpm: 168, mark: 'ff',
        one: ['G3/D4/G4/B4/D5/G5/B5! 6|G5+n:G4 1.5,D5 1.5,F5w+n:A#4 3|F5+n:F4 1.5,C5 1.5,D5w+n:F4 3|D5t3+n:D4 1.5,A#4 1.5,C5^2~ 1.5,G4 1.5|A#4t2 1.5,F4 1.5,G4w+n:G3 1.5,G5 1,f:D5 .5|r 6|D4/G4/A#4^1@1.5 6|r 6', 'r 1.5,n:*D5+G5 4.5|r 4.5,n:G4_ 1,f:D4_ .5|r 4.5,n:F4_ 1,f:C4_ .5|r 6|r 6|r 6|r 6|n:D5° 6'],
        two: 'G3/D4/G4/B4/D5/G5! 1.5,G5 .5,D5 .5,B4 .5,G5 .5,D5 .5,B4 .5,G5 .5,D5 .5,B4 .5|G3 1.5,A#3_ 1,G4_ .5,D4_ 1.5,A#3_ 1,G3_ .5|F3 1.5,C4_ 1,F4_ .5,D4_ 1.5,F4_ 1,C4_ .5|G3 1.5,D4_ 1,G4_ .5,C4 1.5,G4_ 1.5|G3 1.5,F3 1.5,G3 1.5,D4_ 1.5|r 3,C5!+C4! 1,G4!+G3! .5,r 1.5|G3+D4 3,G4 1.5,B4 1.5|D5 1.5,G5 4.5',
        band: ['-B5! 4.5,r 1.5|A#5w 6|/A5w 4.5,r 1.5|G5w 6|=G5 1.5,/F5 1.5,/D5w 2.5,r .5|F5! 1,-C5w 3.5,r 1.5|D5w 6|/G4w> 5,r 1',
          'D3+G3! 3,G3_ 1,G3u_ .5,D4_ 1.5|D#3_ 1.5,G3h_ 1.5,A#3_ 1,A#3u_ .5,G3_ 1.5|F3_ 1.5,C4h_ 1.5,F3_ 1,F3u_ .5,A#3_ 1.5|G3_ 1.5,D4h_ 1.5,C4_ 1.5,G3_ 1.5|D#3_ 1.5,F3_ 1.5,G3_ 1.5,D4_ 1.5|r 1.5,D4! 1,A#3! .5,r 3|D3+G3_ 6|r 6',
          'G2+D3! 6|D#2 3,A#2_ 3|F2 3,D3_ 3|G2 3,C3_ 3|D#2 1.5,F2 1.5,G2 3|r 4.5,A#2 1,F2 .5|G2+D3_ 6|r 6'] },
    ],
  }), { dusk: [[0, 148]], shells: [[0, 156]], river: [[0, 153]], makers: [[0, 157]], lanterns: [[0, 161]], series: [[0, 162], [30, 168], [48, 168]], look: [[0, 160], [12, 146]], willow: [[0, 142], [42, 110]] },
  [['dusk', 12], ['river', 36], ['makers', 12], ['series', 6], ['series', 18, 'ff'], ['series', 47, 'ff'], ['willow', 6], ['willow', 36, 'mp']]);
},
'hatsuhi': function ({ piece, bend, strings, flute, sangen, bass, bars, rests }) {
  const ONE = strings('D3 A3 B3 D4 E4 A4 B4 D5 E5 F#5 A5 B5 D6'), TWO = strings('D3 A3 D4 E4 F#4 A4 B4 D5 E5 F#5 A5 B5 D6'), GREAT = strings('D2 E2 F#2 G2 A2 B2 D3 E3 F#3 G3 A3 B3 D4 E4 F#4 A4 B4');
  const _ = 'r 4', q = (...n) => n.map((x, i) => `${x}${i % 4 ? '_' : ''} .25`).join(',');      // q: quarters of a beat, the first of each four a little stronger
  const A = 'A4!+n:E4+f:A3 1,A4!+n:E4+f:A3 1', D = 'D5!+n:D4+f:A4 1,D5!+n:D4+f:A4 1', E = 'E5!+n:E4+f:A4 1,E5!+n:E4+f:A4 1', ROLL_A = 'A3/E4/A4! 1,A3/E4/A4! 1', ROLL_D = 'D3/A3/F#4! 1,D3/A3/F#4! 1', DRY_A = 'A3x! 1,A3x! 1', DRY_D = 'D3+A3x! 1,D3+A3x! 1', STOP_A = 'A2x! .5,r .5,A2x! .5,r .5', STOP_D = 'D2x! .5,r .5,D2x! .5,r .5';
  const THROW = 'D4 .5,n:A4w 1.5,E4 .5,n:B4w 1.5', SUN = `F#5 .5,n:E5 .5,D5 .5,n:B4 .5,${A}`, HOME = `F#5 .5,n:B4 .5,E5 .5,n:A4 .5,${D}`, LIFT = 'A4 .5,n:E5w 1.5,B4 .5,n:F#5w 1.5', HALF = `A5 .5,n:F#5 .5,E5 .5,n:D5 .5,${E}`;
  const BACK = 'r 1,A4 .5,D4_ .5,r 1,B4 .5,E4_ .5', BACK2 = 'r 1,D5 .5,A4_ .5,r 1,E5 .5,B4_ .5', UNDER = `r 1,F#4_ .5,D4_ .5,${ROLL_A}`, HOMEWARD = `r 1,A3_ .5,E4_ .5,${ROLL_D}`, WITH = 'F#4 .5,A4 1.5,D4 .5,D5 1.5', WITH2 = `D5 .5,B4 .5,A4 .5,F#4 .5,${ROLL_A}`;
  const walk = (x, y, a = 'D4') => { const up = z => z.replace('!', ''); return `${x} .5,${a}h_ .5,${up(x)}u_ .5,${a}h_ .5,${y} .5,D4h_ .5,${up(y)}u_ .5,D4h_ .5`; };
  return bend(piece({
    id: 'hatsuhi', title: 'Hatsuhi', scene: 'newyear', even: true, expressed: true, strings: ONE, second: TWO, bar: 4, taste: [8, 0, 15.9], rough: 1,      // the G under the second F# of the sunrise
    players: [flute(.33, { lowest: 64 }), { ...sangen(.9), pan: .55 }, { ...bass(.1, GREAT), pan: -.55 }],
    sections: [
      { name: 'night', bpm: 124, mark: 'mp',      // the tune at half its speed; where its F# belongs nobody plucks: the hole. Two claps of cold hands
        one: ['D3! 2,D3! .5,n:A3 1.5|D3! .5,n:A3 1.5,E4 .5,n:B4w 1.5|r 1,D5 .5,n:B4 .5,A4 1,A4 1'],
        two: 'r 4|r 4|r 2,A3+E4_ 1,A3+E4_ 1',
        band: ['r 2,A4_< 2|=A4 4|=A4 2,r 2', rests(3, 4), 'D2! 4|D2 4|r 2,A2x .5,r .5,A2x .5,r .5'] },
      { name: 'edge', bpm: 124, mark: 'mp',      // from B up: a third, a fourth, a step more (pressed), and with the next bar line the fifth
        one: ['D4 .5,n:A4w 1.5,E4 .5,n:B4w 1.5|r 1,D5t2 .5,n:B4 .5,A4+n:E4 1,A4+n:E4 1|n:E4 .5,B4w 1.5,n:B4 .5,D5w 1.5|n:B4 .5,E5w 1.5,n:B4 .5,E5^1@.5 1.5'],
        two: ['D3_ 1,A3_ 1,A3_ 1,E4_ 1|r 2,A3/E4 1,A3/E4 1|*D4+A4 4|*A4+D5 4', 'r 4|r 4|E4_ 1,D3_ 1,D3_ 1,A3_ 1|E4 .5,A3_ .5,D3 .5,A3_ .5,D3 .5,A3 .5,A3 .5,r .5'],
        band: ['r 4|r 2,A4_ 2|-B4_< 2,-D5_< 2|-E5_< 3,/F5_< 1', rests(4, 4), 'D2 2,A2_ 2|D2_ 2,A2x .5,r .5,A2x .5,r .5|*D2 4|*A2 4'] },
      { name: 'sun', bpm: 124, mark: 'ff',      // the F# at last, then once more with the G under it: now the ground can be seen. Tumble, claps and close in long notes; the light runs up over the strings
        one: [`D3/A3/E4/B4/F#5w! 2,n:*F#5 2|D4/A4/F#5w! 2,E5t2 1,D5 1|B4w 2,${A}|F#5+n:B4+f:D4 1,B4+n:B3+f:D4 1,E5t2+n:E4+f:A3 1,A4+n:A3+f:E4 1|${D},>1-10 2`],
        two: `D3/A3/D4/D5! 1,${q('A3', 'D4', 'E4', 'A4', 'D4', 'A4', 'E4', 'A4', 'A3', 'D4', 'E4', 'A4')}|A3/D4/B4! .5,${q('D4', 'A4', 'D4', 'A4', 'B4', 'A4', 'E4', 'D4', 'A3', 'D4', 'F#4', 'D4', 'A3', 'D4')}|${q('D4', 'F#4', 'D4', 'A3', 'D4', 'F#4', 'A3', 'D4')},${ROLL_A}|${q('D4', 'F#4', 'D4', 'A3', 'D4', 'F#4', 'D4', 'A3', 'A3', 'D4', 'E4', 'D4', 'A3', 'D4', 'E4', 'D4')}|${ROLL_D},r 2`,
        band: ['F#5! 2,-A5! 2|-B5! 1,-D6w! 3|=D6 2,r 2|B5 2,-A5 2|r 4', 'r 4|r 4|r 4|r 4|r 3,A3_ .5,A3u_ .5', `D2! .5,A2! .5,E3! .5,B3! .5,F#4! 2|G2! .5,D3! .5,A3! .5,E4! .5,B4! 2|B2! 2,${STOP_A}|B2 2,E3 1,A2 1|${STOP_D},D2_ 2`] },
      { name: 'town', bpm: 124, mark: 'mf', one: [bars(THROW, SUN, THROW, HOME, LIFT, HALF, THROW, HOME)], two: bars(BACK, UNDER, BACK, HOMEWARD, WITH, WITH2, BACK2, HOMEWARD),
        band: [`r 4|r 4|D6_ 2,-A5_ 2|-B5_ 2,r 2|A5 2,-B5 2|-D6 2,r 2|r 4|r 2,D6'. 1,D6'. 1`, bars('G3_ 1,D4h 1,A3_ 1,D4h 1', `B3_ 1,D4h 1,${DRY_A}`, 'G3 1,D4h_ .5,G3u_ .5,A3 1,D4h_ .5,A3u_ .5', `B3 1,A3 1,${DRY_D}`, walk('D3', 'G3', 'A3'), `A3 .5,D4h_ .5,A3u_ .5,D4h_ .5,${DRY_A}`, walk('G3', 'A3'), `B3 .5,D4h_ .5,A3 .5,A3u_ .5,${DRY_D}`),
          `G2 2,A2 2|B2 2,${STOP_A}|G2 2,A2 2|B2 1,A2 1,${STOP_D}|D2 2,G2 2|F#2 2,${STOP_A}|G2 2,A2 2|B2 1,E2 .5,A2 .5,${STOP_D}`] },
      { name: 'game', bpm: 124,      // left and right. Each side throws a stack of fifths: the kotos the tune, bass koto and shamisen a fifth under it. Throws of two beats, of one, of half a beat; and one flies up out of sight
        one: [`D4!+n:D3 .5,n:A4+f:A3 1.5,r 2|F#5!+n:B4 .5,n:E5 .5,D5!+n:D4 .5,n:B4+f:B3 .5,${A}|r 2,E4!+n:A3 .5,n:B4+f:B3 1.5|r 2,${D}|F#5!+n:B4 .5,n:E5 .5,r 1,A4!+n:A3 1,r 1|D5!+n:D4 .5,n:B4 .5,r 1,E4!+n:A3 1,r 1|D4!+n:D3 1,E4!+n:A3 1,A4!+n:A3 1,B4!+n:B3 1|n:D5!+f:D4 .5,A5+n:A4 3.5`],
        two: `r 2,E4!+A3 .5,B4!+E4 1.5|r 2,${ROLL_A}|D4!+D3 .5,A4!+A3 1.5,r 2|F#5!+F#4 .5,B4! .5,E5!+E4 .5,A4!+A3 .5,${ROLL_D}|r 1,D5!+D4 .5,B4! .5,r 1,A4!+A3 1|r 1,A4!+A3 .5,F#4! .5,r 1,E4!+A3 1|r .5,A4!+A3 .5,r .5,B4!+E4 .5,r .5,E5!+E4 .5,r .5,F#5!+F#4 .5|r 2,D3_ .5,A3_ 1.5`,
        band: [`r 4|r 2,A5'. 1,A5'. 1|r 4|r 2,D6'. 1,D6'. 1|r 4|r 4|D5_< 4|/A5< 2,/D6 2`, `r 2,A3! .5,E4! 1.5|r 2,${DRY_A}|G3! .5,D4! 1.5,r 2|B3! .5,B3u .5,A3! .5,A3u .5,${DRY_D}|r 1,D4! .5,B3! .5,r 1,A3x! 1|r 1,A3! .5,F#3! .5,r 1,A3x! 1|r .5,D4! .5,r .5,E4! .5,r .5,A4! .5,r .5,B4! .5|D3_ 1,A3h .5,A3h_ .5,D3_ 1,A3h .5,A3h_ .5`,
          `G2! .5,D3! 1.5,r 2|B2! 1,F#3 1,${STOP_A}|r 2,A2! .5,E3! 1.5|r 2,${STOP_D}|B2! 1,r 1,A2x! .5,r 1.5|G2! 1,r 1,A2x! .5,r 1.5|G2! 1,A2! 1,D3! 1,E3! 1|D2! 4`] },
      { name: 'kites', bpm: 124, mark: 'mf',      // everybody looks up, and there are the kites. The first tune leaps up and steps down; this one leaps down and steps up. Koto 2 throws on, softly
        one: ['A5 1.5,E5t2 1.5,F#5 1|B4w 3,D5 1|A4 1.5,B4t2 1.5,D5 1|E5^2~ 3,F#5 1|A5 1.5,E5t2 1.5,F#5 1|B4w 3,D5 1|A4 1.5,B4t2 1.5,E5 1|D5w 4',
          'r 4|r 1,f:A4_ .5,f:D4_ .5,n:B3_ 1,r 1|r 4|r 1,f:A4_ .5,f:E4_ .5,n:A3_ 1,r 1|r 4|r 1,f:D4_ .5,f:B3_ .5,n:D4_ 1,r 1|r 4|r 1,f:A4_ .5,f:E4_ .5,n:D4_ .5,f:A3_ .5,r 1'],
        two: 'D3 .5,A3_ 1.5,A3 .5,E4_ 1.5|D4 .5,F#4_ 1.5,D4 .5,F#4_ 1.5|A3 .5,E4_ 1.5,A3 .5,E4_ 1.5|A3 .5,E4_ 1.5,A3 .5,E4_ 1.5|D3 .5,A3_ 1.5,A3 .5,E4_ 1.5|D3 .5,A3_ 1.5,D4 .5,A3_ 1.5|A3 .5,E4_ 1.5,A3 .5,E4_ 1.5|D3 .5,A3_ 1.5,D4 .5,A3_ 1.5',
        band: ['r 4|r 1,D6_ 2,-B5_ 1|-A5_ 2,r 2|r 1,A5_ 3|A5 1.5,-E5 1.5,-F#5 1|-B4 3,r 1|A4 1.5,-B4 1.5,-E5 1|-D5w 4', ['A3 A3', 'D4 D4', 'E4 D4', 'A3 A3', 'A3 A3', 'D4 D4', 'E4 A3', 'A3 A3'].map(x => x.split(' ').map(n => `r 1,${n} .5,${n}h .5`).join(',')).join('|'), 'D2 4|B2 4|E2 4|A2 4|F#2 4|G2 4|E2 2,A2 2|D2 4'] },
      { name: 'missed', bpm: 124, mark: 'mf',      // the shuttlecock comes down behind everybody's back
        one: [`>13-1 2,D3! 1,r 1|F#5t2 .5,n:F#5 .5,r 1,${A}`], two: `A3_ 1,A3_ 1,D3! 1,r 1|r 1,D5 .5,D5 .5,${ROLL_A}`,
        band: ["r 3,D6'. .25,B5. .25,A5. .25,F#5. .25|D6'. .25,B5. .25,A5. .25,F#5. .25,D6'. .25,B5. .25,A5. .25,F#5. .25,r 2", `D3_ 1,A3h_ 1,D3x! 1,r 1|D3 .5,D3u .5,D4h .5,D4h .5,${DRY_A}`, `r 2,D2x! .5,r 1.5|D2 1,A2 1,${STOP_A}`] },
      { name: 'once more', bpm: 124, mark: 'mp',      // now everything is thrown back as it came; and this time one throw more
        one: [`D4!+n:D3 .5,n:A4+f:A3 1.5,r 2|E4!+n:A3 .5,n:B4+f:B3 1.5,r 2|F#5!+n:B4 .5,n:E5 .5,D5!+n:D4 .5,n:B4+f:B3 .5,r 2|${A},r 2|r .5,A4!+n:A3 .5,r .5,B4!+n:B3 .5,r .5,E5!+n:E4 .5,r .5,F#5!+n:B4 .5|r .5,A5!+n:A4 .5,r .5,B5!+n:B4 2.5`],
        two: [`r 2,D4!+D3 .5,A4!+A3 1.5|r 2,E4!+A3 .5,B4!+E4 1.5|r 2,F#5!+F#4 .5,E5!+E4 .5,D5!+D4 .5,B4! .5|r 2,${ROLL_A}|D4!+D3 1,E4!+A3 1,A4!+A3 1,B4!+E4 1|D5!+D4 1,E5!+E4 1,A3 .5,D4 .5,E4 .5,A4 .5`],
        band: [`r 4|r 4|r 4|r 2,A5'. 1,A5'. 1|D5< 2,/F#5< 2|/B5< 2,/D6 2`, `r 2,G3! .5,D4! 1.5|r 2,A3! .5,E4! 1.5|r 2,B3! .5,B3u .5,D4! .5,D4u .5|${DRY_A},${DRY_A}|G3! 1,A3! 1,D4! 1,E4! 1|G4! 1,A4! 1,A3 .5,A3u .5,A3! .5,A3u! .5`,
          `G2! .5,D3! 1.5,r 2|A2! .5,E3! 1.5,r 2|B2! 1,F#3 1,r 2|${STOP_A},${STOP_A}|r .5,D3! .5,r .5,E3! .5,r .5,A3! .5,r .5,B3! .5|r .5,D4! .5,r .5,E4! .5,*A2 2`] },
      { name: 'all', bpm: 124, mark: 'ff',      // everybody has the tune; koto 1 an octave higher at first
        one: [`D5!+n:D4 .5,n:A5+f:A4 1.5,E5!+n:E4 .5,n:B5+f:B4 1.5|F#5!+n:B4 .5,n:E5 .5,D5+n:D4 .5,n:B4 .5,${A}|D3/A3/D4! .5,n:A4w 1.5,A3/E4! .5,n:B4w 1.5|${HOME}`],
        two: `D4!+D3 .5,A4! 1.5,E4!+A3 .5,B4! 1.5|F#5!+F#4 .5,E5 .5,D5!+D4 .5,B4 .5,${ROLL_A}|D4!+D3 .5,A4! 1.5,E4!+A3 .5,B4! 1.5|F#5!+F#4 .5,B4 .5,E5!+E4 .5,A4 .5,${ROLL_D}`,
        band: [`D5 .5,-A5 1.5,-E5 .5,-B5 1.5|-F#5 .5,-E5 .5,-D5 .5,-B4 .5,A5'. 1,A5'. 1|D5 .5,-A5 1.5,-E5 .5,-B5 1.5|-D6 2,D6'. 1,D6'. 1`, bars(walk('G3!', 'A3!'), `B3! .5,B3u .5,D4h .5,D4h .5,${DRY_A}`, walk('G3!', 'A3!'), `B3! .5,D4h .5,A3! .5,A3u .5,${DRY_D}`), `G2! 2,A2! 2|B2! 2,${STOP_A}|G2! 2,A2! 2|B2! 1,A2! 1,${STOP_D}`] },
      { name: 'bow', bpm: 124, mark: 'f',      // broader and broader: the chain once more down in long notes, two claps, a bow, and the chord of the sunrise
        one: [bars('A3/E4/A4! .5,n:E5w 1.5,B3/E4/B4! .5,n:F#5w 1.5', HALF, 'D3/A3/D4! .5,n:A4w 1.5,A3/E4! .5,n:B4w 1.5', 'F#5w+n:B4+f:D4 1,B4+n:B3+f:D4 1,E5t2+n:E4+f:A3 1,A4+n:A3+f:E4 1', `${D},>13-1 2`, 'D3/A3/E4/B4/F#5w! 4', 'r 4'), bars(rests(6, 4), 'r 2,n:D5° 2')],
        two: bars(WITH, WITH2, 'D3! 1,A4 .5,D4 .5,A3! 1,B4 .5,E4 .5', 'D4! .5,F#4 .5,D4 .5,F#4 .5,A3! .5,E4 .5,A3 .5,E4 .5', `${ROLL_D},A3 2`, 'D3/A3/D4/D5! 1,D3 1,A3 1,E4 1', 'B4 1,F#5 1,A4° 2'),
        band: ['A5 2,-B5 2|-D6 2,r 2|D5 2,-E5 2|-F#5 1,-B5 1,-A5 2|r 2,A5_ 2|A5! 4|-D5w> 3.5,r .5', bars(walk('D3!', 'G3!', 'A3'), `A3! .5,D4h .5,A3u .5,D4h .5,${DRY_A}`, 'G3! .5,D4h .5,D4h .5,G3u .5,A3! .5,E4h .5,E4h .5,A3u .5', 'B3! 1,B3u 1,A3! 1,A3u 1', `${DRY_D},D3 1,A3 1`, 'D3+A3! 4', _), `D2! 2,G2! 2|F#2! 2,${STOP_A}|G2! 2,A2! 2|B2! 2,E2! 1,A2! 1|${STOP_D},*A2 2|D2!+A2! 4|r 4`] },
    ],
  }), { night: [[0, 60], [12, 64]], edge: [[0, 64], [16, 84]], sun: [[0, 85], [20, 96]], town: [[0, 96], [32, 108]], game: [[0, 108], [32, 117]], kites: [[0, 117], [12, 114], [32, 117]], missed: [[0, 117], [8, 118]], 'once more': [[0, 118], [24, 124]], all: [[0, 124], [16, 122]], bow: [[0, 121], [4, 117], [8, 109], [12, 99], [16, 88], [20, 77], [24, 69], [28, 66]] },
  [['edge', 0], ['edge', 15.2, 'mp'], ['sun', 12], ['game', 28], ['once more', 8]]);
},
'hina-no-yoru': function ({ piece, bend, strings, flute, sangen, bass, bars, times, rests }) {
  const ONE = strings('E3 B3 C4 E4 F#4 G4 B4 C5 E5 F#5 G5 B5 D6'), TWO = strings('D3 E3 G3 A3 B3 C4 D4 E4 F#4 G4 B4 D5 E5');
  const hop = (s, on = '') => `s${s} 1,s${s + 3} .5,n:s${s + 2} .5,r .5,s${s + 4}${on} .5,r 1`, bow = (s, on = '') => `s${s + 3} 1,s${s + 3}${on} 1,r .5,n:s${s + 2} .5,s${s + 1} 1`;      // on: what the left hand does on the landing, and on the second step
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
},
'hoshiai': function ({ piece, bend, strings, flute, bars, rests }) {
  const ONE = strings('G3 A3 B3 D4 E4 G4 A4 B4 D5 E5 G5 A5 B5'), TWO = strings('D3 E3 G3 A3 B3 C4 D4 E4 G4 A4 B4 D5 E5');
  const wind = (part, beat, mark) => [[part, beat - .3, mark], [part, beat, 'pp'], [part, beat + .5, mark]];      // the paper strips rustle: a quick slide of koto 2, so soft that one hardly notices it
  const swell = beat => [['across', beat, 'mf'], ['across', beat + 3, 'f'], ['across', beat + 5.2, 'mf']];      // each answer of koto 2 swells, so that it is heard as well as the question
  return bend(piece({
    id: 'hoshiai', title: 'Hoshiai', scene: 'stars', even: true, expressed: true, strings: ONE, second: TWO, bar: 6, taste: [4, 0, 17.9], players: [flute(.55, { lowest: 64 })],
    sections: [
      { name: 'dusk', bpm: 156, mark: 'mp',      // four low steps in a bar, and only the end of the hook, the call
        one: 'r .5,D5 1,B4!+n:G3 1.5,r 3|r .5,G5 1,E5+n:A3 1.5,r 3',
        two: 'D3!+A3 1.5,r .5,>13-9 .5,r .5,D3!+A3 .5,D4! 1,B3!+G3 1.5|E3!+B3 1.5,r 1.5,E3!+B3 .5,G4! 1,E4!+A3 1.5',
        band: ['r 6|r 3,E4^_ 3'] },
      { name: 'across', bpm: 156, mark: 'mf',
        one: [bars(
          'B4!+n:B3 1,A4 1,E4t2 1.5,D5 1,B4!+n:B3 1.5', 'r 1.5,B3 4.5',
          'B4!+n:B3 1,A4 1,E4t2 1.5,G5 1,E5 1.5', 'r 1.5,G3 4.5',
          'B4!+n:B3 1,A4 1,E4t2 1.5,D5t2 1,B4!+n:B3 1.5', 'r 1.5,D4 4.5',
          'E5+n:A4 1,D5 1,A4t2 1.5,G5 1,E5 1.5', 'r 1.5,A3 4.5'),
          bars('r 6', 'r .5,f:G5° 2,n:E5° 2.5,n:G4° .5,f:A4° .5', 'r 6', 'r .5,f:E5° 2,n:G5° 2.5,n:G4° 1', 'r 6', 'r .5,f:G5° 2,n:E5° 2.5,n:B4° .5,f:D5° .5', 'r 6', 'r .5,f:E5° 2,n:G4_ 3.5')],
        two: bars(
          'r .5,C4_ 1,E3_ 1,A3_ .5,G3!+C4! 1,G3_ 1,B4_ .5,D4_ .5', 'G4!+B3 1,A4!+D4 1,D5!+G4 1,B4!+E3 .5,A4! .5,G4! .5,E4!+B3 1.5',
          'r .5,C4_ 1,G3_ 1,C4_ .5,E3!+A3! 1,C4_ 1,E4_ .5,D4_ .5', 'G4!+C4 1,A4!+E4 1,D5!+G4 1,E5!+A3 .5,D5! .5,B4! .5,A4!+D3 1,>13-9 .5',
          'r .5,B3_ 1,G3_ 1,B3_ .5,E3!+B3! 1,G3_ 1,B4_ .5,D4_ .5', 'G4!+C4 1,A4!+E4 1,D5!+G4 1,B4!+G3 .5,A4! .5,G4! .5,E4!+C4 1.5',
          'r .5,C4_ 1,G3_ 1,C4_ .5,E3!+A3! 1,C4_ 1,E4_ .5,D4_ .5', 'G4!+C4 1,A4!+E4 1,D5!+G4 1,E5!+D3 .5,D5! .5,B4! .5,D5! .5,A3 .5,E4_ .5'),
        band: [bars('=E4_ 4.5,r 1.5', 'r 3,G4_ 3', '=G4_ 2,r 1,E5^_ 3', '=E5_w 4.5,r 1.5', 'r 6', 'r 2,D5^_ 4', '=D5_ 1.5,r 1.5,A4_ 3', '-G4_ 3,-A4_ 2,r 1')] },
      { name: 'river', bpm: 156, mark: 'mp',      // the second tune: long notes over waves. Its F sharp is on no string: it has to be pressed for
        one: bars(
          'E5^2@3+n:E4 4.5,D5+n:D4 1.5', 'B4w!+n:B3 3,n:G3_ .5,f:B3_ .5,f:E4_ .5,n:G4_ 1.5', 'D5^2@3+n:D4 4.5,B4!+n:B3 1.5', 'A4w 3,n:A3_ .5,f:D4_ .5,f:E4_ .5,n:D4_ 1.5',
          'E5^2@1.5+n:E4 3,A5! 3', 'G5+n:G4 3,D5w+n:D4 3', 'E5+n:E4 1.5,D5 1.5,B4t2! 1.5,D5 1.5', 'A4w 3,n:A3_ .5,f:D4_ .5,f:E4_ .5,n:D4_ 1.5'),
        two: bars(
          'r .5,A4_ .5,E4_ .5,A3 .5,E4_ .5,A4_ .5,D3 .5,A3_ .5,D4_ .5,r .5,E3 .5,B3_ .5', 'r .5,G4_ .5,E4_ .5,E3 .5,B3_ .5,E4_ .5,r 2,C4 .5,E4_ .5',
          'r .5,G4_ .5,E4_ .5,C4 .5,E4_ .5,G4_ .5,G3 .5,C4_ .5,E4_ .5,r .5,D3 .5,A3_ .5', 'r .5,E4_ .5,D4_ .5,D3 .5,A3_ .5,D4_ .5,r 2,A3 .5,E4_ .5',
          'r .5,A4_ .5,E4_ .5,D3 .5,A3_ .5,D4_ .5,r .5,D4_ .5,A4_ .5,A3 .5,B3 .5,D4_ .5', 'r .5,G4_ .5,D4_ .5,B3 .5,D4_ .5,G4_ .5,r .5,D4_ .5,G4_ .5,G3 .5,C4 .5,G4_ .5',
          'r .5,G4_ .5,E4_ .5,r .5,C4 .5,E4_ .5,r .5,G3 .5,C4_ .5,r .5,D3 .5,A3_ .5', 'r .5,E4_ .5,D4_ .5,D3 .5,A3_ .5,D4_ .5,r 2,D3 .5,>13-9 .5'),
        band: [bars('r 3,A4_ 3', '-E5_w 4.5,r 1.5', 'r 3,G4_ 3', '-D5_w 4.5,r 1.5', 'r 3,A5^_ 2.5,r .5', 'r 3,G5_ 3', '=G5_ 2,-E5_ 1,r 3', 'r 3,E4_ 3')] },
      { name: 'magpies', bpm: 156, mark: 'p',      // the hook climbs, each time from the last two notes of the time before. Koto 2 is half a bar behind; then they throw each other half a bar, then three eighths; then two slides cross
        one: bars(
          'A4 1,G4 1,D4! 1.5,B4! 1,A4 1.5', 'B4! 1,A4 1,E4t2 1.5,D5 1,B4! 1.5', 'D5 1,B4! 1,G4t2 1.5,E5 1,D5 1.5', 'E5 1,D5 1,A4t2 1.5,G5 1,E5 1.5',
          'G5 1,E5 1,B4! 1,r 1.5,n:G3_ 1.5', 'A5! 1,G5 1,D5 1,r 1.5,n:A3_ 1.5', 'G5 .5,f:E5 .5,f:D5 .5,r 1.5,A5! .5,f:G5 .5,f:E5 .5,r 1.5', 'A5!+n:A4 3,>1-13 3'),
        two: bars(
          'r 3,A3! 1,G3! 1,D3! 1', 'r .5,B3! 1,A3! 1.5,B3! 1,A3! 1,E3! 1', 'r .5,D4! 1,B3! 1.5,D4! 1,B3! 1,G3! 1', 'r .5,E4! 1,D4! 1.5,E4! 1,D4! 1,A3! 1',
          'r .5,G4! 1,E4!+D3 1.5,G4!+G3 1,E4!+E3 1,B3!+E3 1', 'r 1.5,D3! 1.5,A4!+A3 1,G4!+G3 1,D4!+D3 1', 'r 1.5,G4!+G3 .5,E4! .5,D4! .5,r 1.5,A4!+A3 .5,G4! .5,E4! .5', 'r .5,>13-1 5.5'),
        band: [bars('=E4_ 6', '-G4_ 4.5,r 1.5', 'A4_ 6', '-B4_ 6', '-D5_ 4.5,r 1.5', 'E5 6', '-G5 6', '-A5 3,-B5< 3')] },
      { name: 'meeting', bpm: 156, mark: 'f',      // all five lines, both kotos in octaves. At the end the pressed F sharp goes to G for the first time: home
        one: bars(
          'B4!+n:B3 1,A4+n:A3 1,E4t2 1.5,D5+n:D4 1,B4!+n:B3 1.5', 'G4+n:G3 1,A4+n:A3 1,D5t2+n:D4 1,B4!+n:B3 .5,f:A4 .5,f:G4 .5,E4 1.5',
          'B4!+n:B3 1,A4+n:A3 1,E4t2 1.5,G5+n:G4 1,E5+n:E4 1.5', 'G4+n:G3 1,A4+n:A3 1,D5t2+n:D4 1,E5+n:E4 .5,f:D5 .5,f:B4 .5,A4+n:A3 1.5',
          'B4!+n:B3 1,A4+n:A3 1,E4 1,D5+n:D4 1,B4!+n:B3 1,A4+n:A3 1', 'G4+n:G3 3,E5^2@1.5+n:E4 3'),
        two: bars(
          'D3/G3/B4!+B3 1,A4!+A3 .5,G3 .5,E4!+E3 1,D3+G3 .5,D5!+D4 1,B4!+B3 1.5', 'G4!+G3 1,A4!+A3 .5,D3 .5,D5!+D4 1,B4!+B3 .5,A4 .5,G4 .5,E4!+E3 1.5',
          'B4!+B3 1,A4!+A3 .5,G3 .5,E4!+E3 1,G3+C4 .5,G4! 1,E5!+E4 1.5', 'G4!+G3 1,A4!+A3 .5,C4 .5,D5!+D4 1,E5!+E4 .5,D5 .5,B4 .5,A4!+A3 1.5',
          'B4!+B3 1,A4!+A3 .5,D3 .5,E4!+E3 1,D5!+D4 1,B4!+B3 .5,D3 .5,A4!+A3 1', 'D3+G3 1.5,D4 1.5,C4 1.5,>1-13 1.5'),
        band: [bars('-D6> 4.5,r 1.5', 'r 6', 'r 3,G5^_ 3', '=G5_w 4.5,r 1.5', 'r 6', 'r 3,A5^< 3')] },
      { name: 'sky', bpm: 156, mark: 'mp',      // the shakuhachi has the river tune a fourth higher, and there the pressed note is an open one. The crowd claps the rhythm of the hook with bare fingers; then the last line, all three
        one: bars(
          'G5+n:G4 1,f:B4_ .5,n:D5_ 1,f:A4_ .5,B4 1,f:A4_ .5,n:D5_ 1,f:B4_ .5', 'G4p+n:E4p+f:G3p 1,G4p+n:E4p+f:G3p 1,G4p+n:E4p+f:G3p 1.5,G4p+n:E4p+f:G3p 1,G4p+n:E4p+f:G3p 1.5',
          'E5+n:B4 1,f:A4_ .5,n:B4_ 1,f:D5_ .5,A4 1,f:G4_ .5,n:B4_ 1,f:G4_ .5', 'A4p+n:D4p+f:A3p 1,A4p+n:D4p+f:A3p 1,A4p+n:D4p+f:A3p 1.5,A4p+n:D4p+f:A3p 1,A4p+n:D4p+f:A3p 1.5',
          'D5+n:A4 1,f:E4_ .5,n:D5_ 1,f:B4_ .5,D5 1,f:B4_ .5,n:A4_ 1,f:E4_ .5', 'B4p+n:G4p+f:D4p 1,B4p+n:G4p+f:D4p 1,B4p+n:G4p+f:D4p 1.5,B4p+n:G4p+f:D4p 1,B4p+n:G4p+f:D4p 1.5',
          'B4!+n:B3 1,A4+n:A3 1,E4t2 1,D5+n:D4 1,G5+n:G4 1,A5+n:A4 1', 'G4/D5/B5!+n:G5 3,>13-1 3'),
        two: bars(
          'D3+G3 .5,D4 1.5,G4 1,G3 .5,D4 1.5,G4 1', 'E4p!+C4p 1,E4p!+C4p 1,E4p!+C4p 1,G3!+C4! .5,E4p!+C4p 1,E4p!+C4p 1.5',
          'E3+B3 .5,E4 1.5,B3 1,E3 .5,E4 1.5,B3 1', 'D4p!+A3p 1,D4p!+A3p 1,D4p!+A3p 1,D3!+A3! .5,D4p!+A3p 1,D4p!+A3p 1.5',
          'D3+A3 .5,D4 1.5,A3 1,D3 .5,D4 1.5,A3 1', 'D4p!+G3p 1,D4p!+G3p 1,D4p!+G3p 1,D3!+G3! .5,D4p!+G3p 1,D4p!+G3p 1.5',
          'B4!+B3 1,A4!+A3 .5,D3 .5,E4!+E3 1,D5!+D4 1,B4!+B3 .5,D3 .5,A4!+A3 1', 'D3/G3/G4!+D4 .5,D4 .5,G4 .5,B4 .5,D5 .5,E5 .5,D5 .5,B4 .5,A4 .5,G4 .5,E4 .5,D4 .5'),
        band: [bars('=A5 3,-B5 1.5,-G5 1.5', '-E5w 4.5,r 1.5', 'G5 3,-A5 1.5,-E5 1.5', '-D5w 4.5,r 1.5', 'A5 1.5,-B5 1.5,-D6w 3', '-B5 3,-G5w 2,r 1', 'B5! 1,-A5! 1,-E5! 1,-D6! 1,-B5! 1,-A5! 1', '-G5w> 5,r 1')] },
      { name: 'parting', bpm: 156, mark: 'mf',      // each has the other's song now: koto 2 asks and koto 1 answers. Then the last line torn in two: one has its beginning, the other its end, and each time the other waves, low and high
        one: [bars('r 3,G3 3', 'G4 1,A4 1,D5t2 1,B4! .5,f:A4 .5,f:G4 .5,E4 1.5', 'r 3,A3 3', 'G4 1,A4 1,D5t2 1,E5 .5,f:D5 .5,f:B4 .5,A4 1.5', 'r 3,D4 1.5,A4 1.5', 'D5 1,B4! 1,A4w 4'),
          bars('r .5,f:E5° 1,n:D4_ 1,f:G5° 1.5,f:E5° 1,n:G4° .5,f:A4° .5', 'r 6', 'r .5,f:G5° 1,n:E4_ 1,f:E5° 1.5,f:G5° 1,n:G4° .5,f:A4° .5', 'r 6', 'r .5,f:G5° 1,n:E5° 1,f:G5° 1,f:G4_ .5,f:E4_ 1,f:G4° .5,f:A4° .5', 'r 6')],
        two: bars(
          'B4!+B3 1,A4!+A3 1,E4!+E3 1.5,D5!+D4 1,B4!+B3 1.5', 'r .5,D5° 1,G3 1,B4° 2.5,A3_ .5,D4_ .5', 'B4!+B3 1,A4!+A3 1,E4!+E3 1.5,G4!+G3 1,E4!+E3 1.5', 'r .5,G4° 1,C4 1,E4° 2.5,D3 .5,A3_ .5',
          'B4!+B3 1,A4!+A3 1,E4!+E3 4', 'r .5,D5° 1,D3 1,B4° .5,D4!+D3 .5,A3_ .5,D4_ .5,A4!+A3 .5,D4_ .5,>13-9 .5'),
        band: [bars('r 3,B4_ 3', '=B4_w 4.5,r 1.5', 'r 3,E5_ 3', '-D5_w 4.5,r 1.5', 'r 3,D5_ 3', '=D5_ 2,-A4_w 4')] },
      { name: 'next year', bpm: 156, mark: 'mf',      // and whole, together. F sharp leads home. Then two stars, far apart again
        one: bars('B4!+n:B3 1,A4+n:A3 1,E4t2 1,D5+n:D4 1,B4!+n:B3 1,A4+n:A3 1', 'G4+n:G3 3,E5^2@1.5 3', 'G4/B4/D5/G5 6', 'n:G4° 6'),
        two: bars('B4!+B3 1,A4!+A3 .5,D3 .5,E4!+E3 1,D5!+D4 1,B4!+B3 .5,D3 .5,A4!+A3 1', 'D3+G3 1,D4_ .5,G4 1,D4_ .5,C4 1,E4_ .5,D4 1,B3_ .5', 'D3/G3!+D4! 1.5,G4 1.5,B4 1.5,D5 1.5', 'r 1.5,>13-9 .5,r 1,D5° 3'),
        band: [bars('B4 1,-A4 1,-E4 1,-D5 1,-B4 1,-A4 1', '-G4w 4,r 2', 'D5w 6', '/G4> 5,r 1')] },
    ],
  }), { dusk: [[0, 132]], across: [[0, 138], [48, 144]], river: [[0, 144]], magpies: [[0, 140], [48, 156]], meeting: [[0, 156]], sky: [[0, 156], [42, 156]], parting: [[0, 150], [24, 132], [36, 117]], 'next year': [[0, 114], [6, 102], [12, 90], [24, 78]] },
    [...wind('dusk', 2, 'mp'), ...[6, 18, 30, 42].flatMap(swell), ...wind('across', 23.5, 'mf'), ...wind('river', 47.5, 'mp').slice(0, 2), ['magpies', 0, 'f'], ['meeting', 30], ['sky', 6], ['sky', 18, 'mf'], ['sky', 30, 'f'], ['sky', 36, 'ff'], ['sky', 45.5, 'ff'],
      ['parting', 0], ['parting', 30, 'mp'], ...wind('parting', 35.5, 'mp').slice(0, 2), ['next year', 13], ...wind('next year', 19.5, 'mp')]);
},
'hyakki-yagyo': function ({ piece, bend, strings, sangen, bass, bars, rests }) {
  const NIGHT = 'D3 G3 G#3 C4 D4 D#4 G4 G#4 C5 D5 D#5 G5', DEEP = strings('C2 D2 D#2 G2 G#2 A2 C3 D3 D#3 E3 G3 G#3 A3 C4 D4 D#4 E4');
  const A1 = ['D4 1,D4 .5,n:G#4 .5,G4t1 1,r .5,n:G#4 .5,G4 1', 'C4 1,C4 .5,n:D#4 .5,D4t1 1,r .5,n:D#4 .5,D4 1', 'G4 1,G4 .5,n:D5 .5,C5t2 1,r .5,n:D5 .5,C5 1', 'G#4 1,G4 .5,n:D#4 .5,C4 1,G4w 2'];
  const A2 = ['D4+n:D3+f:G3 1,D4 .5,n:G#4 .5,G4t1 1,r .5,n:G#3 .5,G3 1', 'C4+n:G3 1,C4 .5,n:D#4 .5,D4t1 1,r .5,n:D#5 .5,D5 1', 'C5t2+n:C4+f:G4 1,C5 .5,n:D#5 .5,D5 1,r .5,n:D#5 .5,D5t1 1', 'C5+n:C4+f:G#4 1,G#4 .5,n:G4 .5,D#4 1,D4w+n:D3 2'];      // a giant answers, then somebody tiny
  const fill = (a, b) => `r 2.5,f:${a}_ .5,r 1.5,f:${b}_ .5`;
  const LADIES = ['D5^1~@1 3,C5 .5,n:D#5 .5,D5t1 1', 'C5w 3,C5 .5,n:G#4 .5,G4t1 1', 'D#5 3,D5 1,C5 1', 'G#4 1,C5^2~@.5 2,D#5 2'];
  const DANCE = ['D5w+n:D4 3,C5 .5,n:D#5 .5,D5 .5,n:C5° .5', 'C5w+n:C4 3,C5 .5,n:G#4 .5,G4t1 .5,n:C5° .5', 'D#5+n:G4 3,D5 1,C5 .5,n:C5° .5', 'G#4+n:G#3 1,C5t2+n:C4 2,D#5+n:G4 2'];
  const DANCE2 = ['D5w+n:D4+f:G4 3,C5 .5,n:D#5 .5,D5t1 .5,n:C5° .5', 'C5w+n:C4+f:G4 3,C5 .5,n:G#4 .5,G4t1 .5,n:C5° .5', 'G5+n:G4+f:D#5 3,D#5 .5,n:D5 .5,C5t2 .5,n:C5° .5', 'G#4+n:G#3 1,C5t2+n:C4 2,D5w+n:D4 2'], D_LOW = ['r 2,f:G4_ .5,f:G3_ .5,r 2', 'r 2,f:G4_ .5,f:G3_ .5,r 2', 'r 2,f:C4_ .5,f:G3_ .5,r .5,n:D4_ .5,r 1', 'r .5,f:D#4_ .5,r 1.5,f:D#4_ .5,r 1,f:C4_ .5,f:D#4_ .5'], D_END = 'r .5,f:D#4_ .5,r 1.5,f:D#4_ .5,r 1,f:G3_ .5,f:G4_ .5';
  const FLOW = ['D3_ .5,G3_ .5,D4_ .5,G4_ .5,D4_ .5,G3_ .5,G#3_ .5,C4_ .5,D4_ .5,G3_ .5', 'G3_ .5,D4_ .5,G4_ .5,D4_ .5,G3_ .5,D4_ .5,C4_ .5,G#3_ .5,G3_ .5,D4_ .5', 'C4_ .5,D#4_ .5,G4_ .5,D#4_ .5,C4_ .5,D#4_ .5,G3_ .5,D4_ .5,G3_ .5,D#4_ .5', 'G#3_ .5,D#4_ .5,C4_ .5,D#4_ .5,G#4_ .5,D#4_ .5,C4_ .5,D#4_ .5,G4_ .5,D#4_ .5'];
  const M = ['D3+D4! 1,D4 .5,G#4 .5,G4 .5,~G3 .5 1,r .5,G#4 .5,G4 1', 'G3+C4! 1,C4 .5,D#4 .5,D4 .5,~G3 .5 1,r .5,D#4 .5,D4 1', 'G3+C4! 1,G3 .5,D4 .5,C4 .5,~G3 .5 1,r .5,D4 .5,C4 1', 'G#3+G#4! 1,G4 .5,D#4 .5,C4 1,*C4+G4 2'], M8 = 'G#3+G#4! 1,G4 .5,D#4 .5,C4 1,*D4+G4 2';
  const S = ['D3+G3! .5,G3u .5,r 1,D3 .5,C4u .5,G#3+D#4! 1,G3 1', 'D#3+G3! .5,G3u .5,r 1,D3 .5,C4u .5,D#3+G#3! 1,D3 1', 'C4+G4! .5,G3u .5,r 1,G3 .5,C4u .5,G3+D4! 1,C4 1', 'G#3+D#4! .5,G#3u .5,r 1,G#3 .5,C4u .5,C4+G4! 1,G3 1'], S7 = 'C4+G4! .5,G3u .5,r 1,G3 .5,C4u .5,D#3+G3! 1,C4 1', S8 = 'G#3+D#4! .5,G#3u .5,r 1,G#3 .5,C4u .5,D3+G3! 1,G3 1';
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
      { name: 'one by one', bpm: 124, mark: 'mf',
        one: [bars('C5 .5,n:G4 .5,D5 .5,n:G4 .5,C5t2 1,D5 .5,n:G4 .5,C5t2 1', 'C5 .5,n:G4 .5,D#5 .5,n:G4 .5,D5t1 1,D#5 .5,n:G4 .5,D5t1 1', '>7-10 1,D5w 2,C5^2~@.5 2', '>8-11 1,D#5 2,D5w 2'), bars('r 2.5,f:C4_ .5,r 1.5,f:C4_ .5', 'r 2.5,f:C4_ .5,r 2', 'r 1,n:G4_ 1,f:D4_ .5,f:G4_ .5,r .5,f:G#4_ .5,r 1', 'r 1,n:G#4_ 1,f:G4_ .5,f:D#4_ .5,r .5,f:G4_ .5,r 1')],
        two: bars('G3 1,G3 .5,D4 .5,C4 1,r .5,D4 .5,C4 1', 'C4 1,C4 .5,D#4 .5,D4 1,r .5,D#4 .5,D4 1', '*D4+G4 2.5,~G3 .5 1,*G#3+C4 2', '*C4+G#4 2.5,~G#3 .5 1,*D4+G4 2'),
        band: ['G3 .5,G3u .5,r 1.5,C4u! .5,D3 1,G3 1|G3 .5,G3u .5,r 1.5,C4u! .5,G#3 1,G3 1|D3 .5,G3u .5,D3 .5,G#3 .5,G3 .5,C4u .5,r .5,G#3 .5,G3 1|C4 .5,C4u .5,G#3 .5,G3 .5,D#3 .5,C4u .5,D3 1,G3 1',
          'C2! 3,G2x .5,r 1.5|G2! 3,G#2x .5,r 1.5|D2! 3,G#2x .5,r 1.5|G#2! 3,D2! 2'] },
      { name: 'ladies', bpm: 124, mark: 'mf', one: [bars(LADIES), bars('n:G4_ 2,f:D4_ .5,f:G4_ .5,r 2', 'n:G4_ 2,f:D4_ .5,f:G4_ .5,r 2', 'n:G4_ 2,f:C4_ .5,f:G4_ .5,r .5,n:G4_ .5,r 1', 'r .5,f:D#4_ .5,r .5,n:G#3_ .5,f:C4_ .5,f:D#4_ .5,r .5,f:G3_ .5,n:G4_ 1')], two: bars(FLOW),
        band: ['D3 1,G3_ 1,D3_ 1,G#3 1,G3_ 1|G3 1,C4_ 1,G3_ 1,D#3 1,D3_ 1|C4 1,G3_ 1,G3_ 1,G3 1,C4_ 1|G#3 1,C4_ 1,G#3_ 1,C4 1,G3_ 1', 'D2 3,G#2x .5,r 1.5|G2 3,D#2x .5,r 1.5|C2 3,G2x .5,r 1.5|G#2 3,C2x .5,r 1.5'] },
      { name: 'drips and drums', bpm: 124,
        one: [bars('C5 .5,n:G#4° 1,n:D#4° 1,n:C4° .5,C5 .5,n:G#4° 1,n:C5° .5', 'C5 .5,n:G4° 1,n:D#4° 1,n:C4° .5,D5 .5,n:G4° 1,n:C5° .5', 'D3 1,D3 .5,n:G#3 .5,G3 1,G#3 .5,n:G#3 .5,G3 .5,n:C5° .5', 'C4 1,C4 .5,n:D#4 .5,D4 1,>1-12 2'), bars('r 5', 'r 5', 'r .5,f:D4_ .5,r 1.5,f:C4_ .5,r 2', 'r .5,f:G3_ .5,r 1.5,f:G3_ .5,r 2')],
        two: bars('G#3 1,G3 .5,D#4 .5,C4 .5,~G3 .5 1,r .5,D#4 .5,D4 1', 'C4 1,C4 .5,D#4 .5,D4 .5,~G3 .5 1,r .5,D#4 .5,D4 1', 'D4 1,D4 .5,G#4 .5,G4 .5,~G3 .5 1,r .5,G#4 .5,G4 1', 'G4 1,G4 .5,G#4 .5,G4 .5,~G3 .5 1,*D4+G4 2'),
        band: ['G#3! .5,G#3u .5,r 1,D#4 .5,/G#4 .5,C4! 1,G3 1|G3! .5,G3u .5,r 1,D3 .5,C4u .5,G3! 1,G3 1|D3! .5,G3u .5,r 1,D3 .5,C4u .5,G#3! 1,G3 1|G3! .5,G3u .5,r 1,D3 .5,C4u .5,D3! .5,D3u .5,D3! .5,D3u .5',
          'G#2 3,D#2x .5,r 1.5|C2 3,G2x .5,r 1,C2! .5|D2x! .5,r .5,D2x .25,r .25,G#2x .25,r .25,G2x .5,r .5,G#2x .25,r .25,G#2x .25,r .25,G2x .5,C2! .5|C2x! .5,r .5,C2x .25,r .25,D#2x .25,r .25,D2x .5,r .5,*D2 2'] },
      { name: 'gate', bpm: 124, mark: 'f',
        one: [bars('D4+n:D3 1,D4 .5,n:G#4 .5,G4t1+n:G3 1,r .5,n:G#4 .5,G4+n:G3 .5,n:C5° .5', 'C4+n:G3 1,C4 .5,n:D#4 .5,D4t1+n:G3 1,r .5,n:D#4 .5,D4+n:G3 .5,n:C5° .5', 'G4+n:C4 1,G4 .5,n:D5 .5,C5t2+n:C4 1,r .5,n:D5 .5,C5+n:C4 .5,n:C5° .5', 'G#4+n:G#3 1,G4 .5,n:D#4 .5,C4 1,G4w+n:C4 2'), bars('r 2.5,f:G3_ .5,r 2', 'r 2.5,f:G3_ .5,r 2', 'r 2.5,f:G3_ .5,r 2', 'r 2.5,f:G#3_ .5,r .5,f:G3_ .5,r .5,f:G3_ .5')],
        two: bars('G3! 1,G3! .5,D#4! .5,D4! .5,~G3 .5 1,r .5,D#5! .5,D5! 1', 'G3! 1,G3! .5,G#3! .5,G3! .5,~G3 .5 1,r .5,G#4! .5,G4! 1', 'C4! 1,C4! .5,G4! .5,G4! .5,~G3 .5 1,r .5,G5! .5,G5! 1', 'C4! 1,C4! .5,G#3! .5,G#3! 1,*C4+G4 2'), band: [bars(S), bars(G)] },
      { name: 'dance', bpm: 124, one: [bars(DANCE, DANCE2), bars(D_LOW, D_LOW.slice(0, 3), D_END)], two: bars(M, M.slice(0, 3), M8), band: [bars(S, S.slice(0, 2), S7, S8), bars(G, G.slice(0, 3), G8)] },
      { name: 'all', bpm: 124, mark: 'ff',
        one: bars('D4+n:D3 1,D4 .5,n:G#4 .5,G4t1+n:G3 1,r .5,n:G#4 .5,G4+n:G3 1', 'G4+n:G3 1,G4 .5,n:D5 .5,C5t2+n:C4 1,r .5,n:D5 .5,C5+n:C4 1', 'C5+n:C4 1,C5 .5,n:D#5 .5,D5t1+n:D4 1,r .5,n:D#5 .5,D5+n:D4 1', 'C5+n:C4 1,G#4 .5,n:G4 .5,D#4 1,D4w+n:D3 2'),
        two: bars('D5!+D4! 1,D5! .5,G#5! .5,G5!+G4! 1,r .5,G#5! .5,G5!+G4! 1', 'G5!+G4! 1,G5! .5,D5! .5,C5!+C4! 1,r .5,D5! .5,C5!+C4! 1', 'C5!+C4! 1,C5! .5,G#5!+D#5 .5,G5!+D5 1,r .5,G#5!+D#5 .5,G5!+D5 1', 'C5!+C4! 1,G#5! .5,G5! .5,D#5! 1,D5!+D4! 2'),
        band: ['D3! 1,D3 .5,G#3 .5,G3! 1,r .5,G#3 .5,G3! 1|G3! 1,G3 .5,D4 .5,C4! 1,r .5,D4 .5,C4! 1|C4! 1,C4 .5,D#4 .5,D4! 1,r .5,D#4 .5,D4! 1|C4! 1,G#3 .5,G3 .5,D#3 1,D3! 2',
          'D2! 1,D2 .5,G#2 .5,G2! 1,r .5,G#2 .5,G2! .5,C2! .5|G2! 1,G2 .5,D3 .5,C3! 1,r .5,D3 .5,C3! .5,C2! .5|C3! 1,C3 .5,D#3 .5,D3! 1,r .5,D#3 .5,D3! .5,C2! .5|C3! 1,G#2 .5,G2 .5,D#2 1,D2! 1,D2 1'] },
      { name: 'first light', bpm: 124, mark: 'mf', bar: 6, one: bars('D4 1,D4 .5,n:G#4 .5,G4 1,G#4^1@.75! 3', 'C4 1,C4 .5,n:D#4 .5,D4 1,D#4^1@.75! 3'), two: bars('r 6', 'r 5,G4 .5,C5 .5'), band: ['r 6|r 5,D3 .5,A3 .5', 'D2 5,A2 1|C2 5,G2 1'] },
      { name: 'whole', bpm: 124, mark: 'mf', bar: 6, one: [bars('D5+n:D4 1,D5 .5,n:A5 .5,G5 1,D5 1,A5 1,G5 1', 'C4 1,C4 .5,n:D#4^1@.2 .5,D4 1,C5 1,C5 1,D5t2 1', 'G5+n:G4 3,D5+n:D4 1,C5t2 2', 'G#4^1@1! 3,C5+n:C4 3', 'D5+n:A5+f:D4 6'), bars('r 2.5,f:G4_ .5,r 3', 'r 2.5,f:G4_ .5,r 3', 'r 1.5,f:C5_ .5,f:G4_ 1,r 3', 'r 6', 'r 6')],
        two: bars('D4 1,G4_ 1,D4 1,D4! 1,D4 .5,G#4^1@.15 .5,G4 1', 'G4_ 1,G4_ 1,G4_ 1,C4! 1,C4 .5,D#4^1@.15 .5,D4 1', 'C4 .5,G4_ .5,C5_ .5,G4_ .5,C4_ .5,G4_ .5,G3 .5,D4_ .5,C4 .5,G4_ .5,C5_ .5,G4_ .5', 'D#4^1@1! 3,C4 1,G4 1,C5 1', 'D5!+D4! 1,D4 1,D5 1,r 3'),
        band: ['D3! 1,D3 .5,A3 .5,G3 1,D3! 1,A3 1,G3 1|G3 1,C4 1,G3 1,E4 1,C4 1,A3 1|C4 1,E4 1,C4 1,G3 1,C4 1,E4 1|r 1,A3 1,E4 1,C4 1,E4 1,G4 1|D3+A3! 6', 'D2! 3,A2! 3|C2! 3,G2! 3|C2! 3,G2 1,C2 2|r 1,A2! 2,C2! 3|D2!+A2! 2,D2 2.5,A2_ 1.5'] },
      { name: 'steps', bpm: 124, mark: 'mp', one: ['r 5', 'r 3,n:D5° 2'], two: 'r 5', band: ['r 5', 'r 1.5,D2_ 3.5'] },
    ],
  }), { far: [[0, 104], [20, 108]], march: [[0, 108], [40, 114]], 'one by one': [[0, 114], [20, 116]], ladies: [[0, 116]], 'drips and drums': [[0, 116], [20, 120]], gate: [[0, 120], [20, 122]], dance: [[0, 122], [40, 124]], all: [[0, 124], [15, 124], [20, 112]], 'first light': [[0, 108], [6, 94], [12, 88]], whole: [[0, 88], [12, 90], [18, 84], [24, 76], [30, 68]], steps: [[0, 66], [5, 60]] },
  [['far', 0], ['march', 0], ['one by one', 10, 'mp'], ['one by one', 12.5, 'f'], ['one by one', 15, 'mp'], ['one by one', 17.5, 'f'], ['drips and drums', 0, 'mf'], ['all', 15], ['whole', 0], ['whole', 24, 'f']]);
},
'hyu-dorodoro': function ({ piece, bend, strings, flute, sangen, bass, bars, times, rests, up }) {
  const ONE = strings('D3 A3 A#3 D4 D#4 F#4 A4 A#4 D5 D#5 F#5 A5 A#5'), TWO = strings('D3 G3 A3 A#3 D4 D#4 F#4 A4 A#4 D5 D#5 F#5 A5');
  const DEEP = strings('D2 D2 D#2 F#2 G2 A2 A#2 D3 D#3 F#3 G3 A3 A#3 D4 D#4 F#4 A4');      // two strings on D2: the first is the temple bell and may ring, the second is the drum
  const FALL = 'D5 1.5,f:A#4 .5,A4 1', LAUGH = 'D5t1 1.5,f:A#4 .5,A4 1', BROAD = 'D5+n:D4 1.5,f:A#4 .5,A4+n:A3 1', OPEN = 'D4/F#4/D5 1.5,f:A#4 .5,A4 1', GLIDE = 'r 1,D5^1 2', HIGH = 'r 1,F#5+n:F#4 2', HIGHER = 'r 1,A5+n:A4 2', HOP_HOME = 'F#4 1.5,f:A4 .5,A#4 1';
  const ASK = [OPEN, GLIDE, FALL, HIGH, 'D#5 1,D5 1,A#4 1', 'D5 1,A4^1~ 2', 'A#4 1.5,f:A4 .5,F#4 1', 'A4w 3'], CLOSE = ['F#5 1,D#5 1,A#4 1', 'F#4 1,A4^1~ 2', HOP_HOME, 'D5w 3'];
  const WINDOW = ['A4 1.5,f:F#4 .5,D#4 1', 'r 1,A4^1 2', 'A#4 1.5,f:A4 .5,F#4 1', HIGHER, ...CLOSE];      // the same figure looks out of another window: from A, then from B flat
  const WAVE = 'r 1,A5+n:A4 1,F#5+n:F#4 1';      // the ghost children wave: yoo-hoo, on the two beats of the knocks
  const SIGH = 'D#5 1,D5w 2', RISE = 'A4 1.5,f:A#4 .5,D5 1';
  const pah = (a, b = a) => `r 1,${a} 1,${b} 1`, run = (a, b, c, d) => `r 1,${a}_ .5,${b}_ .5,${c}_ .5,${d}_ .5`, flow = (a, b, c) => `${a}_ 1,${b}_ .5,${c}_ .5,${b}_ .5,${c}_ .5`, low = (list, mark = '') => list.split(' ').map(x => `${x}${mark}x 2,r 1`);
  const bones = (a, b = a, mark = '') => `r 1,${a}x${mark} 1,${b}x${mark} 1`, full = (one, a, b = a) => `${one}! 1,${a}x .5,${a}ux .5,${b}x 1`, float = (from, to) => `r .5,${from}_ .5,/${to}w 2`, hyu = (from, to, top) => `r .5,${from}_ .5,/${to} 1,/${top}w 1`;
  const swoop = (from, n, mark = '_', each = .25, last = each) => Array.from({ length: Math.abs(n) - 1 }, (_, i) => `/${up(from, Math.sign(n) * (i + 1))}${mark} ${i === Math.abs(n) - 2 ? last : each}`).join(',');
  const ROLL = [null, ['p_', 'p_'], ['p', 'p_'], ['p!', 'p'], ['_', 'p!'], ['', '_'], ['!', '']], beat = (k, one) => k ? [0, 1, 1, 1].map(i => `s${k < 0 ? 3 : 2}${ROLL[Math.min(6, Math.abs(k) + (one && !i ? 1 : 0))][i]} .25`).join(',') : 'r 1', roll = (...n) => n.map((k, i) => beat(k, !i)).join(','), bell = (...n) => `D2+D3_ 1,${n.map(k => beat(k)).join(',')}`;
  const heart = (x = 'D2') => `${x}p! .5,${x}p .5,r 2`;
  return bend(piece({
    id: 'hyu-dorodoro', title: 'Hyū-dorodoro', scene: 'graves', even: true, expressed: true, strings: ONE, second: TWO, bar: 3, taste: [1, 0, 17.9], players: [flute(.46), sangen(.92), bass(.12, DEEP)],
    sections: [
      { name: 'mist', bpm: 148, mark: 'p',
        one: bars('r 3', 'r 3', 'D5w 3', 'r 1.5,A#4 1.5', 'A4w 3', 'r 3', 'D5^1~@1 3', 'r 3', 'r 3', 'r 3', 'r 1,D4! 1,D4! 1', 'r .5,>1-13 2,r .5'),
        two: bars('r 3', 'r 1.5,A#3° 1.5', 'r 3', 'r .5,A4° 2.5', 'r 2,D4° 1', 'r 3', 'r 3', 'r 1.5,A4° 1.5', 'r 1,A#3° 2', 'r 1.5,A4° 1.5', 'r 3', '*D3 3'),
        band: [bars('r 1.5,A4^_ 1.5', '/A#4w_ 3', '/A4w_> 2.5,r .5', 'r 3', 'r 3', `r 1,A4^_ .875,${swoop('A4', 5, '_', .25, .375)}`, '/D5_ 1,/D#5w_ 2', `/D5_ .875,${swoop('D5', -5)},/A4_> 1.125`, 'r 1.5,D#5^_ 1.5', `/D5_ .875,${swoop('D5', 7)},/A5w_ .625`, '=A5 3', '-A5< 2.5,r .5'),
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
        band: [bars('=F#5 2,r 1', 'r 3', 'r 3', 'r 1,A#4^_ 1,/D#5_ 1', '/F#5_ 2,r 1', 'r 3', 'r 3', 'r 1,A4^_ 2'),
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
        band: [bars('r 3', 'r 1,G5^_ 2', '/F#5_ 2,r 1', 'r 1,A5^_ 2', '/G5_ 2,r 1', 'r 1,F#5^w_ 2', '=F#5 3', '=F#5 2,r 1', 'r 3', 'r 1,G5^ 2', '/F#5 2,r 1', 'r 1,D#5^ 2', '/F#5 1,/D5 1.5,r .5', 'r 1,G5^_ 2', '/F#5_ 2,r 1', 'r 1,D5^w_> 2'),
          bars(...['D4', 'A#3', 'A3', 'A3', 'D4', 'A3', 'A#3', 'A3', 'D4', 'A#3', 'A3'].map(x => bones(x, x, '_')), 'r 1,A#3x_ 1,r 1', 'r 2,A3x_ 1', 'r 1,D4x_ 1,r 1', 'r 2,A3x_ 1', 'r 3'),
          bars(...'G2 D#2 F#2 D2 G2 F#2 D#2 D2 G2 D#2 F#2 D#2 D2 A#2_ D2'.split(' ').map(x => `${x}x 3`), 'D2x 1,G2 2')] },
      { name: 'lantern', bpm: 148, mark: 'p',
        one: bars('D4 3', 'A#3 1,A3 2', 'r 2,D5^1~@1 1 4', 'r 3', 'D4 1.5,f:A#3 .5,A3 1', 'r 1,F#4 2', 'n:*A4 2.5,r .5', 'r .5,>1-13 2,r .5'),
        two: bars('r 3', 'r 1.5,A4° 1.5', 'r 3', 'r 1.5,D#4° 1.5', 'r 3', 'r 1.5,F#5_ .5,A5_ .5,F#5_ .5', 'A5_ .5,F#5_ .5,A5_ .5,F#5_ .5,A5 .5,F#5 .5', 'A5 .5,F#5 .5,D5 .5,F#5 .5,A5! .5,F#5! .5'),
        band: [bars('=D5 3', '=D5 2,r 1', `r .5,A4^_ .5,${swoop('A4', 5)},/D5_ 1`, '/D#5w_ 2,/D5_> 1', 'r 3', 'r 3', 'r 1,D5^_ 2', '/A5< 2.5,r .5'),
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
},
'lanchid': function ({ piece, bend, strings, flute, sangen, bass, bars, rests }) {
  const ONE = strings('D3 G3 A3 C4 D4 F4 G4 A4 C5 D5 E5 F5 A5'), TWO = strings('D3 F3 G3 A3 C4 D4 F4 G4 A4 C5 D5 F5 A5'), DEEP = strings('C2 D2 E2 F2 G2 A2 A#2 C3 D3 E3 F3 G3 A3 A#3 C4 D4 F4');      // the bass koto has the B flat that the kotos do not have
  const wide = (k, text) => text.replace(/ ([\d.]+)/g, (_, d) => ` ${+(d * k).toFixed(4)}`);
  const pressed = text => text.replace(/\bE4 \.5/g, 'D4^2@.25 .5 .35').replace(/\bB4 \.5/g, 'A4^2@.25 .5 .35');

  const VIDROCKI = pressed('A4 .5,A4 .5,A4 .5,G4 .5,C5 .5,B4 .5|A4/G4 1,A4t2 1,r 1|D5 .5,D5 .5,D5 .5,C5 .5,B4 .5,D5 .5|A4/G4w 2,G4t2 .5,r .5|A4w 1.5,F4 .5,E4 .5,D4 .5|G4 .5,A4 .5,G4t2 1,G4/F4w 1|F4 .5,E4 .5,D4 .5,C4 .5,F4 .75,n:G4 .25|F4/D4w 2,D4 .5,r .5');
  const CSILLAGOK = ['D5 .5,D5 .5,E5 .5,D5 .5,A4 .5,F4w 1.5|D5 1,C5 1,A4 .5,G4w 1.5|D4w 2,D4 2', 'F5 .5,E5 .5,D5 .5,E5 .5,C5 1,C5t2 1|D5 .5,E5 1.5,F5 .5,D5w 1.5|A4w 2,A4 2',
    'F5 .5,E5 .5,D5 .5,E5 .5,C5 .5,C5w 1.5|D5w 1.5,E5 .5,F5 1,D5t2 1|A4w 2,G4/F4w 2', 'D5 .5,D5 .5,E5 .5,D5 .5,A4t2 1,F4 1|D5w 1.5,C5 .5,A4 .5,G4w 1.5|D4w 2,D4 2'].join('|');
  const X = 'F4 .5,n:D4 .5,F4 .5,n:G4 .5,A4 .5,n:C5 .5,A4 .5,n:G4 .5|F4 .5,n:D4w 1.5,D4 1,r 1', Y = 'D5t2 .5,n:C5 .5,A4 .5,n:G4 .5,C5 .5,n:C5 .5,D5 .5,n:D5 .5|C5 .5,n:A4w 1.5,A4 1,r 1', Z = Y.replace('A4 1,r 1', 'G4t2 1,r 1');
  const same = '|-G5 .5,-F5 1.5,-E5 .5,-D5 1.5|-C5 1.5,-F5 .5,-E5 .5,-D5 1.5|-D5 .5,-A4 1.5,A4 1,r 1', CSITARI = [`A4 .5,-D5 1.5,-F5 1,-A5 1${same}`, `A4 1,-D5 1,-F5 1,-A5 1${same}`, 'A5 .5,A5 1.5,-A#5 .5,-A5 1.5|-D5 .5,D5 1.5,-G5 2|C6 .5,-A#5 1.5,-A5 .5,-F5 1.5|-E5 1,-D5 1,-A4 1,r 1', `A4 1,-D5 1,-F5 1,-A5 1${same}`].join('|');

  const after = (...chords) => chords.map(c => `r .5,${c} .5`).join(','), up = ',r 1,D4_ .25,F4_ .25,A4_ .25,C5_ .25', down = ',r 1,D5_ .25,C5_ .25,A4_ .25,G4_ .25', claps = 'D4x! .5,D4x! .5';
  const DM = 'A3+D4_', GD = 'G3+D4_', GC = 'G3+C4_', AC = 'A3+C4_', AF = 'A3+F4_', quick = (...chords) => chords.map(c => `r .5,${c.replace(/_$/, '')} .25,${c} .25`).join(',');      // quick: the chord after the beat struck twice, down and up

  const CALLS = 'r 4|r 3,F4 .5,n:D4 .5|r 4|r 2,F4 .5,n:D4 .5,F4 .5,n:G4 .5|A4t2 1,r 3|r 3,F4 .5,n:D4 .5|r 4|r 2,D4 .5,n:F4 .5,A4 .5,n:C5 .5';
  const RUNS = ['D5t2 .5,n:C5 .5,A4 .5,n:G4 .5,C5 .5,n:C5 .5,D5 .5,n:D5 .5|C5 .5,n:A4 .5,f:C5 .5,f:A4 .5,G4 .5,n:D5 .5,C5 .5,n:A4 .5', 'F4 .5,n:D4 .5,F4 .5,n:G4 .5,A4 .5,n:C5 .5,A4 .5,n:G4 .5|F4 .5,n:D4 .5,f:F4 .5,f:D4 .5,D4 .5,n:F4 .5,A4 .5,n:C5 .5'];
  const OCTAVES = 'n:D4_ .5,f:C4_ .5,n:A3_ .5,f:G3_ .5,n:C4_ .5,f:C4_ .5,n:D4_ .5,f:D4_ .5|f:C4_ .5,n:A3_ 1.5,n:G3_ 2', LOWER = 'n:A3_ 2,n:A3_ 1,n:A3_ .5,f:G3_ .5|r .5,f:D3_ 1.5,n:D3_ 2';
  const FEW = 'n:D4_ 1,f:A3_ 1,n:C4_ 1,n:D4_ 1|r .5,f:A3_ 1.5,r 2', ROOT = 'n:D3_ 1,f:A3_ 1,f:A3_ 2|r .5,f:D3_ 1.5,r 2';

  const GARDON = (a, b, c, d) => `${a} 1.5,${b}x_ .25,r 1.25,${c} 1.5,${d}x_ .25,r 1.25`;

  const p = piece({
    id: 'lanchid', title: 'Lánchíd', scene: 'budapest', even: true, expressed: true, strings: ONE, second: TWO, bar: 4, taste: [4, 0, 15.9], players: [flute(.85), sangen(1.3), bass(.12, DEEP)],      // the flute so loud because it has a whole song; everything else it plays is written soft
    rough: 5,      // where the two songs cross: five passing notes, a second, a seventh, once a half step
    sections: [
      { name: 'far', bpm: 124, bar: 14, mark: 'p', one: [wide(2, 'r 1,F4 .5,D4 .5,F4 .5,G4 .5,A4 .5,C5 .5,A4 .5,G4 .5,F4 .5,D4 1.5'), wide(2, 'r 2,n:A3_ 1,r 1.5,f:C4_ 1,n:A3_ 1.5')],
        two: [wide(2, 'A5 .25,A5 .25,r 6.5'), wide(2, 'D3_ 1,A3_ 1,D4_ 1,F3_ 1,C4_ 1,A3_ .5,D3_ .5,A3_ 1')], band: [wide(2, 'r .5,D5^_w> 5,r .5,F5_ .5,-D5_ .5'), rests(1, 14), wide(2, 'D2_ 3.5,F2_ 2,D2_ 1.5')] },
      { name: 'herd', bpm: 124, bar: 6, mark: 'mp', one: [wide(2, VIDROCKI), wide(2, bars('n:A3_ 1,f:D4_ 1,r 1', 'n:G3_ 1,r 1.125,n:D3°_ .5,n:A3°_ .375', 'n:D4_ 1,f:A3_ 1,r 1', 'n:D4_ 1,f:G3_ 1,r .625,n:D3°_ .375', 'n:C4_ 1,f:A3_ 1,r 1', 'n:G3_ 1,f:D4_ 1,f:A3_ 1', 'r 2,n:C4_ 1', 'n:A3_ 1,r .125,n:G3°_ .5,r 1,n:A3°_ .375'))],
        two: wide(2, bars('*A3+D4 3', '*G3+C4 2,G3°_ .375,C4°_ .625', '*G3+D4 3', '*G3+D4 2.5,A3°_ .5', '*F3+C4 3', '*G3+C4 2,*F3+C4 1', '*A3+D4 3', '*A3+D4 1,D3°_ .5,G3°_ 1,A3°_ .5')),
        band: [wide(2, bars(rests(3, 3), 'r .5,D5^_ .5,-C5_ .5,-A4_ .5,-G4_ .5,r .5', rests(3, 3), 'r 2,F5_ .5,-D5_ .5')), rests(8, 6),
          wide(2, bars('D3_ 1.5,D3x_ .125,r 1.375', 'C3_ 2,G2x_ .125,r .25,A2x_ .125,r .125,D2x_ .125,r .25', 'G2_ 1.5,G2x_ .125,r 1.375', 'G2_ 1.5,D3x_ .125,r .875,D2x_ .125,r .125,A2x_ .125,r .125', 'F2_ 1.5,F2x_ .125,r 1.375', 'C3_ 1.5,C3x_ .125,r .375,F2_ 1', 'A2_ 1.5,A2x_ .125,r 1.375', 'D2 2,D2x_ .125,r .25,A2x_ .125,r .5'))] },
      { name: 'stars', bpm: 124, bar: 6, mark: 'mp', one: [wide(1.5, CSILLAGOK), wide(1.5, 'n:D4_ 2,n:C4_ 1,f:A3_ 1|n:D4_ 1,f:C4_ 1.5,f:G3_ 1.5|n:A3_ 1,f:D3_ 3|n:A3_ 2,n:G3_ 2|n:D4_ 2,n:D4_ 2|n:C4_ 3,f:C4_ 1|n:A3_ 1,f:D4_ 1,n:G3_ 2|n:D4_ 2,n:D4_ 1,f:F4_ 1|n:C4_ 1,f:F4_ 1,n:D4_ 2|n:D4_ 2,n:C4_ 1,f:A3_ 1|n:D4_ 1.5,f:C4_ 1,f:C4_ 1.5|n:A3_ 2,f:F4_ 2')],
        two: bars('*A3+D4 3,*A3+C4 3', '*G3+D4 3,*G3+C4 3', 'D3_ .5,A3_ .5,F4_ .5,A4° 1.5,A3_ .5,F4_ .5,A4_ .5,C5° .75,A4_ .25,C5_ .25,D5_ .25',
          '*A3+C4 3,C4_ .5,G4_ .5,A4_ .5,G4_ .5,C4_ .5,G3_ .5', 'G3_ 1,D4_ .5,G4_ .5,A4_ .5,G4_ .5,D4_ .5,F4_ .5,G4_ .5,F4_ .5,D4_ .5,F4_ .5', 'F3_ .5,C4_ .5,F4_ .5,G4° .75,A4° .75,C5° .75,D5° .75,A4_ .5,C5_ .5,D5_ .5',
          '*A3+C4 3,C4_ .5,G4_ .25,A4_ .25,D5_ .25,A4_ .25,G4_ .25,C4_ .25,G4_ .25,A4_ .25,G4_ .25,C4_ .25', 'A3_ .5,D4_ .25,F4_ .25,A4_ .25,F4_ .25,D4_ .25,F4_ .25,A4_ .25,A3_ .75,D4_ .5,F4_ .25,G4_ .25,F4_ .25,D4_ .25,F4_ .25,G4_ .25,F4_ .25,D4_ .25,F4_ .25,G4_ .25', 'F3_ .5,F4° .5,G4° .5,A4° .75,C5° .75,D5° .75,F5° .75,C5_ .5,A4_ .5,F4_ .5',
          '*A3+D4 3,*A3+C4 3', '*D4+F4 3,*C4+G4 3', 'D3_ .5,D4_ .25,F4_ .25,G4_ .25,A4_ .25,C5_ .25,D5_ .25,F5_ .25,A5_ .75,*D4+A4 3'),
        band: [bars('r 6', 'r 4,D5^_ 2', '=D5w 4.5,r 1.5', rests(2, 6), 'r 3,A5^_> 3', '=A5 2,r 4', 'r 6', 'r 3,D5^_ 1.5,-F5_ 1.5', '-A5_> 3,r 3', 'r 6', 'r 3,A4^_< 3'), rests(12, 6),
          bars(GARDON('D2_', 'A2', 'F2_', 'C3'), GARDON('G2_', 'G2', 'C3_', 'G2'), GARDON('D3_', 'A2', 'A2_', 'A2'), GARDON('F2_', 'F2', 'C3_', 'C3'), GARDON('G2_', 'G2', 'A#2_', 'F2'), GARDON('F2_', 'C3', 'A2_', 'A2'), GARDON('F2', 'F2', 'C3', 'C3'), GARDON('D3', 'D3', 'A#2', 'A#2'), GARDON('F2', 'F2', 'A#2', 'F2'), GARDON('D2_', 'A2', 'F2_', 'F2'), GARDON('A#2_', 'A#2', 'C3_', 'C3'), 'D2_ 3,D2_ 1,D2_ 1,D2_ 1')] },
      { name: 'point', bpm: 124, mark: 'p', one: ['A4w 4|F4 .5,n:D4w 1.5,D4 2|C5 .5,n:A4w 1.5,A4 2|F4 .5,n:D4 1.5,D5 .5,n:C5 .5,A4 .5,n:G4 .5', 'r 4|r 1,f:D3_ 1,f:A3_ 1,f:D3_ 1|r 1,f:F4_ 1,n:C4_ 1,f:F4_ 1|n:D3_ 1,f:A3_ 1,f:G3_ 1,f:A3_ 1'],
        two: bars('*D4+A4 4', `r 1,${DM} 1,r 1,${DM} 1`, after('C4+F4_', 'C4+F4_', 'C4+F4_', 'C4+F4_'), after(DM, DM, 'C4+F4', 'G3+D4')),
        band: ['=A4w 4|r 4|r 4|r 4', `r 4|r 4|r 3,A3x .5,A3x .5|r 2,D3 .5,A3u .5,A3! .5,D4u .5`, 'D2_ 1,D2_ 1,D2_ 1,D2_ 1|D2 1,D2_ 1,D2 1,D2x! .25,r .25,D2x! .25,r .25|F2 1,F2_ 1,F2 1,F2x! .25,r .25,F2x! .25,r .25|D2 1,D2 1,G2 1,A2 1'] },
      { name: 'dance', bpm: 124, mark: 'mf', one: [bars(X, Y, Z, X), bars(ROOT, FEW, FEW, ROOT)],
        two: bars(after(DM, GD, AF, GD), after(DM, DM) + up, after(GC, GD, GC, GD), after(AC, AC) + up, after('F3+C4_', GD, GC, GD), after(AC, AC) + down, after(DM, GD, AF, GD), `${after(DM, DM)},D3+A3_ 1,r 1`),
        band: ['r 4|r 2,F5_ .5,-D5_ .5,r 1|r 4|r 2,A5^_ 2|=A5w 4|r 4|r 4|r 2,F5_ .5,-D5_ .5,r 1', bars(after('A3+D4u', 'D4u', 'A3u', 'D4u'), after('A3+D4', 'A3+D4u', 'A3+D4', 'A3u'), after('G3u', 'D4u', 'G3u', 'D4u'), after('A3', 'C4u', 'A3', 'A3u'), after('A3u', 'D4u', 'G3u', 'D4u'), after('A3', 'C4u', 'G3', 'A3u'), after('A3+D4u', 'D4u', 'A3u', 'D4u'), `${after('A3+D4u', 'A3+D4u')},D3+A3! 1,${claps}`),
          'D2 1,A2 1,D2 1,A2 1|D2 1,A2 1,D2 1,A2 1|G2 1,D3 1,C3 1,G2 1|F2 1,C3 1,F2 1,A2 1|A#2 1,F2 1,C3 1,G2 1|F2 1,C3 1,C3 1,G2 1|D2 1,A2 1,F2 1,A2 1|A#2 1,A2 1,D2 2'] },
      { name: 'banks', bpm: 124, mark: 'mp', one: [bars(CALLS, RUNS, RUNS[0], X), bars(rests(8, 4), OCTAVES.replace('n:C4_ .5,f:C4_', 'r .5,f:C4_').replace('|f:C4_', '|r'), LOWER, OCTAVES, 'n:A3_ 2,n:A3_ 1,n:A3_ .5,f:G3_ .5|r .5,n:D3_ 1.5,n:D3_ .56,n:D5°! 1.44')],
        two: bars('r 1,D4_ .25,F4_ .25,A4_ .5,r 2', 'r 1,F3_ .25,D4_ .25,F4_ .5,r 2', 'r .5,F3_ .25,A3_ .25,C4_ .5,r 2.5', 'r 1,A3_ .25,D4_ .25,A4_ .5,r 2', 'A3+D4_ 2,C4+F4_ 2', 'r 1,F3_ .25,D4_ .25,F4_ .5,r 2', 'r .5,F3_ .25,A3_ .25,C4_ .5,r 2.5', 'r 1,A3_ .25,D4_ .25,A4_ .5,r 2',
          after(AC, GD, AC, DM), after(DM, DM, GD, AC), after('D4+F4_', GD, 'C4+F4_', GC), after(DM, DM, AF, AC), quick(AC, GD, 'C4+F4_', DM), quick(AC, AC, GD, DM), quick(DM, 'C4_', AF, GD), `${quick(DM, DM)},D3+A3 .5,A5°! 1.5`),
        band: [CSITARI, bars(after('D4_u', 'D4_u', 'A3_u', 'D4_u'), after('D4_u', 'D4_u', 'D4_u', 'D4_u'), after('A3_u', 'A3_u', 'G3_u', 'G3_u'), after('D4_u', 'D4_u', 'A3_u', 'D4_u'), after('D4_u', 'D4_u', 'A3_u', 'D4_u'), after('D4_u', 'D4_u', 'G3_u', 'G3_u'), after('A3_u', 'A3_u', 'A3_u', 'D4_u'), after('D4_u', 'D4_u', 'A3u', 'A3'),
            after('A3', 'D4', 'A3', 'D4'), after('D4', 'D4', 'D4', 'A3'), after('D4', 'D4', 'A3', 'G3'), `${after('D4', 'D4', 'A3')},A3x! .5,A3x! .5`, after('A3', 'D4', 'A3', 'D4'), after('A3', 'C4', 'D4', 'A3'), after('D4', 'C4', 'A3', 'D4'), `${after('A3+D4', 'A3+D4')},D3+A3! 1,${claps}`),
          bars('D2_ 2,A2_ 2|A#2_ 2,G2_ 2|F2_ 2,C3_ 2|D2_ 2,A2_ 2|D2_ 2,F2_ 2|A#2_ 2,C3_ 2|F2_ 2,A2_ 2|D2_ 2,D2 1,A2 1', 'D2 1,A2 1,G2 1,D3 1|G2 1,G2 1,C3 1,G2 1|F2 1,A#2 1,F2 1,C3 1|A2 1,D3 1,A2 1,A2 1', 'D3 1,A2 1,F2 1,D2 1|C3 1,F2 1,C3 1,G2 1|F2 1,A2 1,A2 1,D2 1|A#2 1,A2 1,D2 1,D2x! .25,r .25,D2x! .25,r .25')] },
      { name: 'all', bpm: 124, mark: 'f', one: [bars(Y, Z, 'F4+n:A3+f:D4 1,D4+n:D3 1,F4+n:C4+f:A3 1,G4+n:C4 1|A4+n:C4+f:F4 1,C5+n:C4+f:G4 1,A4+n:D4+f:A3 1,G4+n:C4+f:G3 1|F4+n:D4 1,D4+n:A3+f:D3 3|D4+n:D3 1,n:A4 .5,C5 1,n:A4 .5,>1-13 1|D5+n:D4+f:A4 4|r 4'), bars('r 4|r 4', OCTAVES, rests(5, 4), 'n:D5° 4')],
        two: bars('r 4', 'F4 .5,D4^1~@.6 1.5,D4 1,r 1', 'G4 .5,F4 .5,D4 .5,C4 .5,F4 .5,F4 .5,G4 .5,G4 .5', 'F4 .5,D4 1.5,C4 1,D5 .25,C5 .25,A4 .25,G4 .25', 'F3! .5,D3 .5,F3 .5,G3 .5,A3! .5,C4 1,G3 .5', 'F3! .5,D3 1.5,D3 1,C4 .5,G3 .5', 'F3! .5,D3 .5,F3 .5,G3 .5,A3! .5,C4 .5,A3 .5,G3 .5', 'D3+A3! 1,F4+A4 .5,A4+C5! 1,F4+A4 .5,A4+C5! 1', 'D3+A3! 1,D4° .5,F4° .5,G4° .5,A4° .5,C5° .5,D5° .5', 'F5° .5,A5° 3.5'),
        band: ['r 2,F5_ 1.2,/A5_ .8|r 4|r 4|C6 .5,-A5 1.5,-G5 1,r 1|F5 1,-D5 1,-F5 1,-G5 1|-A5 1,-C6 1,-A5 1,-G5 1|F5 1,-D5 3|D5 1,A5 .5,-C6 1,-A5 .5,-C6 1|A5w 4|-D5w> 3.5,r .5',
          bars('r .55,A3x! .45,r .57,D4x! .43,r .58,A3x! .42,r .58,D4x! .42', 'r .58,A3x! .42,r .57,A3x! .43,r .55,A3x! .45,r .5,A3u .5', after('A3', 'G3', 'A3', 'D4'), after('A3', 'A3', 'G3', 'A3'), 'F3! .5,D3 .5,F3 .5,G3u .5,A3! .5,C4u 1,G3u .5', 'F3! .5,D3 1,A3u .5,D3 .5,D4u .5,C4 .5,G3u .5', 'F3! .5,D3 .5,F3 .5,G3u .5,A3! .5,C4u .5,A3 .5,G3u .5', 'D3+A3! 1,A3! .5,C4! 1,A3! .5,C4! 1', 'D3+A3! 4', 'r 4'),
          'D2x! .25,r .75,D2x .25,r .75,A2x! .25,r .75,D2x .25,r .75|A2x! .25,r .75,D2x .25,r .75,D2x! .25,r .75,D2x .25,r .75|D3 1,A2 1,C3 1,D3 1|C3 .5,A2 1.5,G2 2|D2! 1,A#2! 1,F2! 1,C3! 1|F2! 1,C3! 1,D3! 1,C3! 1|A#2! 1,A2! 1,D2! 2|D2! 1,A2! .5,C3! 1,A2! .5,C3! 1|D2! 4|r 4'] },
    ],
  });
  const [, herd, , point] = p.starts; for (const n of p.second.notes) if (n.tech === 'tremolo') n.v = .2; else if (n.t > herd.t - .01 && n.t < point.t - .01 && n.tech !== 'harmonic') n.v = .36;
  return bend(p, { far: [[0, 113], [14, 116]], herd: [[0, 112], [2, 119], [5, 124], [9, 113], [12, 113], [15, 122], [18, 124], [22, 112], [24, 114], [27, 122], [30, 123], [35, 112], [37, 116], [40, 122], [48, 102]], stars: [[0, 111], [18, 122], [36, 124], [54, 124], [64, 112], [72, 98]], point: [[0, 101], [16, 111]], dance: [[0, 111], [32, 122]], banks: [[0, 122], [24, 124], [64, 124]], all: [[0, 124], [16, 123], [20, 120], [24, 112], [28, 103], [32, 94], [36, 85], [40, 80]] },
    [['stars', 0], ['stars', 48, 'mf'], ['point', 0], ['point', 12, 'mf'], ['banks', 24], ['banks', 32, 'mf'], ['banks', 56, 'mf']]);
},
'ryugu': function ({ piece, bend, strings, bars, times, flute, bass }) {
  const ONE = strings('F3 G#3 A#3 C4 D#4 E4 F4 A4 A#4 C5 E5 F5 A5'), TWO = strings('F3 A3 A#3 C4 E4 F4 A4 A#4 C5 E5 F5 A5 C6'), TURTLE = strings('C2 C#2 D2 E2 F2 G#2 A2 A#2 C3 C#3 D3 D#3 E3 F3 G#3 A3 C4');
  const NAME = 'A4 1,E5 .5,C5 .5,A#4^2~@.35 1 1.35', LOWER = 'F4 1,C5 .5,A#4 .5,A4^1~@.4 1 1.45', HIGHER = 'A#4 1,F5+n:F4 .5,E5 .5,C5^2~@.35 1 1.35', DOWN = 'E5 1,C5 .5,A#4 .5,A4^1~@.4 1 1.45';
  const ASKS = 'r .5,C5 .5,A4 .5,C5^2~@.35 1.5 1.35', SAYS = 'r .5,C5 .5,A4 .5,F4w 1.5', CRIES = 'r .5,C5 .5,A4 .5,F5+n:F4 1.5', HOPES = 'r .5,C5 .5,A4 .5,E5+n:E4 1.5', MISSES = 'r .5,C5 .5,A4 .5,E4^1~@.4 1.5', HOME = 'r .5,C4 .5,E4 .5,F4w 1.5';
  const s1 = 'r 2,A#4_ .35,/C5_ .65', s2 = '/A#4_ .5,r 1,C5_ .35,/D5_ .65,/C5_ .5', s3 = 'r 2,A4_ .4,/A#4_ .6';
  const wave = (...n) => n.map(x => `${x}_ .5`).join(','), surge = (...n) => n.map(x => `${x} .5`).join(','), step = (a, b) => `${a}p! 1.5,${b}p! 1.5`, BUBBLES = 'F4° .25,A4° .25,C5° .5', REST = 'r 3';
  const down = { one: bars('>13-6 2,r 1', REST, NAME, REST), low: bars(REST, 'r 1.5,f:F4° .25,f:A4° .25,n:C5° 1', REST, REST),
    two: [bars('r 1.5,F3_ .5,C4_ .5,E4_ .5', wave('F3', 'C4', 'E4', 'A4', 'E4', 'C4'), wave('F3', 'C4', 'E4', 'C4', 'A#3', 'F4'), 'F3_ .5,C5 .5,A4 .5,C5^2~@.35 1.5 1.35'), bars(REST, REST, REST, 'r 2.5,E4_ .5')],
    flute: bars(REST, REST, s1, s2), bass: times(4, step('F2', 'C3')) };
  const gate = { one: bars(NAME.replace('A4 1', 'C4/F4/A4 1'), ASKS, LOWER, SAYS, NAME.replace('A4 1', 'A4t1 1'), CRIES, DOWN, HOME),
    low: bars('r 2.5,f:F4_ .5', 'r 2,f:C4_ .5,n:E4_ .5', 'n:F3_ .5,f:A#3_ .5,r 1.5,f:C4_ .5', 'r 2,n:C4_ .5,f:F3_ .5', 'n:F4_ .5,r .5,n:E4_ .5,r 1,f:F4_ .5', 'n:A#3_ .5,r 1.5,f:C4_ .5,n:A4_ .5', 'n:C4_ .5,r 2,f:C4_ .5', 'n:F3_ .5,r 1.5,f:C4_ .5,n:A4_ .5'),
    two: bars(wave('F3', 'C4', 'E4', 'C4', 'A#3', 'F4'), 'A3/C4/F4_ 1.5,E4_ .5,C4_ .5,A3_ .5', wave('A#3', 'F3', 'C4', 'F4', 'C4', 'F3'), `A3_ 2,${BUBBLES}`, surge('F3', 'C4', 'E4', 'C4', 'A#3', 'F4'), 'F3/A#3/C4/F4 1.5,A4 .5,C5 .5,A4 .5', 'C4 .5,E4 .5,C4 .5,A#3_ .5,C4_ .5,E4_ .5', wave('F3', 'A4', 'C5', 'A4', 'C5', 'F5')),
    flute: bars(s1, s2, s3, '/A4_ .5,r 1,F4^w 1.5', 'r 2,A#4 .35,/C5 .65', '/A#4 .5,r 1,F5w 1.5', s3, '/A4_ .5,-C5_ 1,-F5_< 1.5'),
    bass: bars(step('F2', 'C3'), step('F2', 'C3'), step('A#2', 'F2'), step('D2', 'A2'), step('F2', 'C3'), step('A#2', 'F2'), step('C3', 'A#2'), step('F2', 'C3')) };
  const GLIDE = 'C5 .5,F5 .5,E5+n:E4 2';
  const lamps = { one: bars(GLIDE, 'C5 1.5,A4w 1.5', 'A4 .5,E5 .5,C5^2~@.35 2 1.6', 'A#4 1.5,F4w 1.5', GLIDE, 'C5 1.5,F5+n:F4 1.5', 'E5 1,C5 1,A#4 1', 'C5^2~@.35 3 1.6'),
    low: bars('r 2,n:C4_ .5,f:E4_ .5', 'n:F3_ .5,r .5,f:C4_ .5,r .5,f:C4_ .5,n:E4_ .5', 'r 1.5,f:F4_ .5,n:C4_ .5,f:E4_ .5', 'n:A#3_ .5,r .5,f:C4_ .5,r 1.5', 'r 1.5,f:A4_ .5,n:C4_ .5,f:E4_ .5', 'n:F3_ .5,r 1.5,f:C4_ .5,n:C4_ .5', 'n:C4_ .5,f:E4_ .5,r .5,f:E4_ .5,r .5,f:C4_ .5', 'r .75,f:E4_ .75,n:C4_ .75,n:E4_ .75'),
    two: bars('A3/C4/A4_ 1.5,C5_ .5,A4_ .5,E4_ .5', wave('F3', 'C4', 'F4', 'C5', 'F4', 'C4'), wave('A3', 'C4', 'F4', 'A4', 'F4', 'C4'), `A#3_ .5,F4_ .5,C5_ .5,r .5,${BUBBLES}`, 'A3/C4/E4/A4 1.5,C5_ .5,A4_ .5,E4_ .5', 'F4 .5,A#4 .5,A4 .5,A#3_ .5,F4_ .5,A4_ .5', wave('C4', 'E4', 'C4', 'E4', 'A#3', 'E4'), 'r .75,C4+E4_ .75,r .75,C4+E4 .75'),
    flute: bars('=F5 1,/E5w 2', '-C5 2,r 1', 'r 1,C5_ .35,/D5_ .9,/C5_ .75', '-D5 1.5,-C5 1,r .5', 'r 1,E5w 2', '-C5 1.5,-F5 1.5', REST, 'C5_ .35,/D5_ .9,/C5< 1.75'),
    bass: bars(step('A2', 'E3'), step('F2', 'C3'), step('D2', 'A2'), step('A#2', 'F2'), step('A2', 'C3'), step('F2', 'A#2'), 'C3p! 1,A2p! 1,A#2p! 1', 'C3 1.125,C2x .375,C3 1.125,C2x .375') };
  const UP2 = 'F3 .375,A3 .375,C4 .375,E4 .375,r 1.5', DOWN2 = 'r 1.5,F4 .375,C4 .375,A3 .375,F3 .375', DOWN1 = 'F5 .375,n:E5_ .375,C5 .375,n:A4_ .375,r 1.5', CLAPS = 'F4+C5! .75,F4+C5! .75', WHISTLE = "r 1.5,F5'. .75,F5'. .75", HOP = 'F2 .75,C3x .75,F2x! .75,F2x! .75';
  const arms = { one: bars('A4t1 1.125,n:E5 .375,C5 1.125,n:A#4 .375', 'C5 .375,n:A4 .375,C5t2 .75,r 1.5', 'r 1.5,F4 .375,n:A#4_ .375,C5 .375,n:F5_ .375', DOWN1, 'F4t2 1.125,n:C5 .375,A#4 1.125,n:A4 .375', 'C5 .375,n:A4 .375,F4 .75,r 1.5', 'r 1.5,A#4 .375,n:C5_ .375,E5 .375,n:F5_ .375', DOWN1),
    low: bars('n:F4_ 1.5,n:C4_ 1.5', 'f:C4_ .75,n:C4_ 2.25', REST, REST, 'n:F3_ 1.5,n:A#3_ 1.5', 'f:C4_ .75,n:F3_ 2.25', REST, REST),
    two: bars('r .75,C4+F4 .75,r .75,C4+F4 .75', `r .75,C4+F4 .75,${CLAPS}`, UP2, DOWN2, 'r .75,A3+C4 .75,r .75,A#3+F4 .75', `r .75,A3+C4 .75,${CLAPS}`, 'A3 .375,C4 .375,E4 .375,F4 .375,r 1.5', DOWN2),
    flute: bars(REST, WHISTLE, "A4! 1.125,-E5! .375,-C5! 1.125,-A#4! .375", '-C5! .375,-A4! .375,-F5w! 1.5,r .75', REST, WHISTLE, "E5! 1.125,-C5! .375,-A#4! 1.125,-A4! .375", '-C5 .375,-E5 .375,-F5w> 2.25'),
    bass: bars('F2 1.125,C3x .375,F2 1.125,F3x .375', HOP, 'F2 1.125,C3x .375,A2 1.125,F3x .375', HOP, 'D2 1.125,A2x .375,A#2 1.125,F3x .375', HOP, 'C3 1.125,C2x .375,A#2 1.125,C3x .375', 'F2 .75,C3x .75,F2x .75,F2x_ .75') };
  const years = { one: bars(REST, ASKS, REST, MISSES), low: bars(REST, 'r 2.5,n:E4_ .5', REST, REST),
    two: [bars('C4/F4/A4! 1,E5! .5,C5! .5,A#4^2~@.35! 1 1.35', 'r 1.5,E4_ .5,C4_ .5,A3_ .5', 'F4! 1,C5! .5,A#4! .5,A4^1~@.4! 1 1.45', wave('A3', 'C4', 'A3', 'C4', 'A3', 'C4')), bars('F3_ .5,C4_ 1.5,F3_ .5,C4_ .5', REST, 'A#3_ .5,C4_ 1.5,F3_ .5,C4_ .5', REST)], flute: bars('-C5> 1.5,r .5,A#4_ .35,/C5_ .65', s2, REST, 'r 1.5,E5_ 1.5'), bass: bars('F2_ 1.5,C3p! 1.5', step('F2', 'C3'), step('A#2', 'F2'), step('C3', 'A2')) };
  const box = { one: 'F3/G#3/C4/D#4 3|>13-1 3', two: bars('r .5,C4_ .5,F4_ .5,C4_ .5,F4_ .5,C4_ .5', wave('F3', 'C4', 'F4', 'C4', 'F4', 'C4')), flute: bars('/D#5> 2.5,r .5', REST), bass: bars('C#2 3', REST) };
  const old = { one: bars('G#3 1,D#4 .5,C4 .5,A#3 1', 'r .5,C4 .5,G#3 .5,C4 1.5', 'F3 1,C4 .5,A#3 .5,G#3 1', 'r .5,C4 .5,G#3 .5,F3 1.5', 'D#4^2~@.35 1,C4 .5,A#3 .5,G#3 1', 'r .5,C4 .5,D#4^1@.75 2 3.5', 'F4 .75,>6-13 2.25'),
    low: bars(REST, REST, 'r 2,f:F4_ .5,n:C5_ .5', 'n:F4_ .5,r 1.5,f:F4_ .5,n:C5_ .5', 'r 2,f:C5_ .5,f:F4_ .5', 'n:F4_ .5,r 2.5', REST),
    two: bars(REST, 'r 2,F4_ .5,C5_ .5', 'r 1.5,F4_ .5,C5_ .5,F4_ .5', 'r 1.5,F4_ .5,C5_ .5,F5_ .5', 'r 1,F4_ .5,A#4_ .5,C5_ .5,A#4_ .5', 'C4_ 2,E4_ .5,C5_ .5', surge('F3', 'C4', 'F4', 'A4', 'C5', 'F5')),
    flute: bars('G#4_ 1,/D#5_ .5,-C5_ .5,/A#4_ 1', 'r .5,C5_ .5,-G#4_ .5,/C5w_ 1.5', 'F4 1,/G#4w 2', '-C5_ 1.5,/A#4_ 1,r .5', 'D#5_ .35,/F5_ .4,/D#5_ .25,r 2', 'r 1,D#5_ .75,/E5 1.25', '/F5w< 3'),
    bass: bars('C#2_ 1.5,G#2p! 1.5', 'G#2_ 1.5,D#3p! 1.5', 'C#2_ 1.5,F2p! 1.5', 'G#2_ 1.5,F2p! 1.5', 'G#2_ 1.5,C#2_ 1.5', 'C2_ 1.5,C3p! 1.5', 'F2 1.5,C3 1.5') };
  const sea = { one: bars('C4/F4/A4t1 1,E5+n:E4 .5,C5 .5,A#4^2~@.35 1 1.35', ASKS, HIGHER, HOPES, 'C5 .5,F5+n:F4 .5,E5+n:E4 .5,A4/C5/A5 1.5', 'F5+n:F4 .5,C5 .5,E5+n:E4 .5,F5+n:F4 1.5', DOWN, HOME),
    low: bars('r 2.5,f:F4_ .5', 'n:F3_ .5,r 1.5,f:E4_ .5,n:C4_ .5', 'n:A#3_ .5,f:F4_ .5,r 1.5,f:F4_ .5', 'n:C4_ .5,r 1.5,f:C4_ .5,n:A4_ .5', 'n:C4_ .5,r 1.5,n:C4_ .5,f:F4_ .5', 'r 2,f:C4_ .5,n:A4_ .5', 'n:C4_ .5,f:E4_ .5,r 1.5,f:C4_ .5', 'n:F3_ .5,r 1.5,f:C4_ .5,f:F3_ .5'),
    two: bars(surge('F3', 'C4', 'E4', 'C4', 'A#3', 'F4'), 'F3/A3/C4/F4 1.5,A4 .5,E4 .5,C4 .5', surge('A#3', 'F4', 'C5', 'A4', 'F4', 'C4'), 'C4/E4/A4/C5 1.5,A4 .5,E4 .5,C4 .5', surge('C4', 'F4', 'A4', 'C5', 'F5', 'A5'), surge('C6', 'A5', 'C5', 'F4', 'C5', 'A4'), surge('C4', 'E4', 'C4', 'A#3', 'C4', 'E4'), wave('C5', 'A4', 'C5', 'A4', 'F4', 'A4')),
    flute: bars('r 2,A#4 .35,/C5 .65', '/A#4 .5,r 1,C5 .35,/D5 .65,/C5 .5', 'r 2,C5 .35,/D5 .65', '/C5 .5,r 1,E5w< 1.5', '-C5 .5,-F5 .5,-E5 .5,-A5w< 1.5', '-F5 .5,-C5 .5,-E5 .5,-F5w 1.5', 'r 2,A4 .4,/A#4 .6', '/A4 .5,-C5 1,-D5w 1.5'),
    bass: bars('F2 1.5,C3 1.5', 'F2 1.5,A2 1.5', 'A#2 1.5,C3 1.5', 'C2 1.5,C3 1.5', 'E2 1.5,F2+C3! 1.5', 'A2 1.5,A#2 1.5', 'C3 1.5,A#2 1.5', 'C3 1.5,D2 1.5') };
  const sand = { one: bars(NAME, ASKS, SAYS, 'r .5,C4 .5,E4w 2', 'F3/C4/F4 3', '>13-7 2,r 1', REST), low: bars('n:F3_ .5,f:C4_ .5,r 1.5,f:F4_ .5', 'r 2,f:E4_ .5,n:C4_ .5', 'n:A#3_ .5,r 1.5,f:C4_ .5,n:F3_ .5', REST, REST, REST, REST),
    two: bars(surge('F3', 'C4', 'E4', 'C4', 'A#3', 'F4'), 'A3/C4/F4_ 1.5,E4_ .5,C4_ .5,A3_ .5', 'A#3_ .5,F4_ .5,C5_ .5,A4_ .5,C5_ .5,A4_ .5', wave('C4', 'A4', 'C5', 'A4', 'C5', 'E5'), 'A3+F4 1,A4 .5,C5 .5,F5 .5,A5_ .5', 'C6_ 3', 'F4°! 3'),
    flute: bars('r 2,A#4 .35,/C5 .65', s2, 'r 1.5,F4^w 1.5', 'r 1.5,C5_< 1.5', 'C5w 3', '=C5 1,/F4w 2', REST),
    bass: bars('F2 1.5,C3 1.5', 'F2p 1.5,A2p 1.5', step('A#2', 'F2'), step('C3', 'C2'), 'F2+C3 3', REST, 'F2p! 3') };
  const part = (name, mark, p) => ({ name, bpm: 84, ...(mark ? { mark } : {}), one: p.low ? [p.one, p.low] : p.one, two: p.two, band: [p.flute, p.bass] });
  return bend(piece({
    id: 'ryugu', title: 'Ryūgū', scene: 'ryugu', even: true, expressed: true, strings: ONE, second: TWO, bar: 3, taste: [1, 0, 11.9], rough: 2, players: [flute(.52), bass(.145, TURTLE)],
    sections: [part('down', 'mp', down), part('gate', '', gate), part('lamps', 'mf', lamps), part('eight arms', '', arms), part('three years', 'mp', years), part('box', 'mp', box), part('old', 'p', old), part('sea', 'mf', sea), part('sand', 'mf', sand)],
  }), { down: [[0, 78], [12, 82]], lamps: [[0, 82], [12, 84]], 'eight arms': [[0, 84], [18, 84], [24, 81]], 'three years': [[0, 79], [12, 68]], box: [[0, 66], [6, 63]], old: [[0, 64], [12, 66], [21, 74]], sea: [[0, 77], [9, 83], [18, 83], [24, 81]], sand: [[0, 79], [3, 76], [6, 72], [9, 66], [12, 59], [18, 52]] },
  [['eight arms', 18], ['three years', 3], ['three years', 11.5, 'p'], ['old', 15], ['sea', 6], ['sea', 12, 'f'], ['sea', 18], ['sand', 6], ['sand', 12, 'mp'], ['sand', 15, 'p']]);
},
'taketori': function ({ piece, bend, strings, flute, bars, rests }) {
  const ONE = strings('D3 D#3 A3 D4 D#4 G4 A4 A#4 D5 E5 F5 A5 D6'), TWO = strings('D3 D#3 F3 G3 A3 A#3 C4 D4 E4 F4 G4 A4 D5');
  const CALL = 'D#3! .5,D3! .5,A3w! 1.5,A#3! .5,A3! .5,E4! .5|r 1,F4! .5,E4! .5,A3w! 2', HIS = `${CALL}|D#3! .5,D3! .5,A3w! 1.5,A#3! .5,A3! .5,F4! .5|r 1,E4! 1,D4! 1,E4! 1|F4! 2,A4! 2|r 1,F4! 1,E4w! 2|${CALL}`, AXE = 'D3! .5,A3_ .5,r 1,D3! .5,A3_ .5,r 1';
  return bend(piece({
    id: 'taketori', title: 'Taketori', scene: 'kaguya', even: true, expressed: true, strings: ONE, second: TWO, bar: 4, taste: [1, 0, 7.9], players: [flute(.29)],
    sections: [
      { name: 'stalk', bpm: 76, mark: 'mp', one: ['r 4|D#4 .5,D4 .5,A4w 3|D#4t1 .5,D4 .5,A4 1.5,A#4 1.5|D#4t1 .5,D4 .5,A4w 1.5,A#4 .5,A4 1', 'r 4|r 3,n:D4° 1|r 4|r 4'],
        two: bars(AXE, 'r 2,D3 .5,A3_ .5,r 1|r 2,D#3 .5,A#3_ .5,r 1|r 2,F3 1,C4_ 1'), band: [rests(4, 4)] },
      { name: 'child', bpm: 76, mark: 'mp', one: ['D#4t1 .5,D4 .5,A4w 1.5,A#4 .5,A4 .5,E5 .5|r 1,F5 .5,E5 .5,A4^1~@.5 2 1.5|D#4t1 .5,D4 .5,A4 1.25,f:A4- .25,A#4t2 .5,A4 .5,F5 .5|r 1,E5 1,D5 1,E5t1 1|F5+n:A#4 1.5,n:F5- .5,A5+n:D5 1.5,n:A5- .5|r 1,F5 1,E5^1~@.3+n:A4 2 1.3|D5^1~@.3 2 1.3,A#4 1,A4v1 1|D#4+n:D#3 1.5,D4+n:D3 2.5',
        'r 4|r 3,f:D4_ 1|r 1.5,n:A3_ .5,r 2|r 1.5,n:A4_ .5,r .5,f:A4_ .5,r .5,f:A4_ .5|r 1,f:A4_ .5,r 1.5,f:D5_ .5,r .5|r 3,f:A4_ .5,f:E5- .5|r 2.5,f:G4_ .5,r .5,f:G4_ .5|r 4'],
        two: 'G3 2,D4 2|A3 2,E4 1,A3_ 1|A#3 1,F4_ 1,A#3_ 1,F4_ 1|A3 .5,E4_ .5,A3_ .5,E4_ .5,A3 1,E4_ .5,A3_ .5|F3 .5,C4_ .5,F4_ .5,C4_ .5,F3 .5,C4_ .5,F4_ .5,C4_ .5|G3 .5,D4_ .5,D4_ .5,G3_ .5,A3 1,E4_ .5,A3_ .5|G3 1,D4_ .5,G3_ .5,D#3 .5,A#3_ .5,F4_ .5,A#3_ .5|D#3 1.5,D3 .5,A3_ .5,D4_ .5,D3p .5,D3p_ .5',
        band: ['r 4|E5^_ 3.5,r .5|r 4|r 4|r .5,F5_ 1.5,-A5_ 2|r 2,E5_ 1.5,r .5|r 4|r 4'] },
      { name: 'moon', bpm: 76, mark: 'mp', one: ['r 1,A4+n:D4 1,A#4 2|D5^1~@.25 4 .95|r 1,A4+n:D4 1,A#4 1,D5^2@.35 1 3|r 2,E5w 2|A4+n:D4 1,A#4 1,D5+n:G4 1,E5+n:A4 1|F5+n:D5 2,A5+n:A4 1.5,n:A5- .5', 'r 4|r 2.5,f:D4_ .5,f:A4_ 1|r 4|r 4|r 4|r 1,f:D5_ 1,r 2'],
        two: 'D3p .5,D3p_ .5,r 1,D3p_ .5,D3p .5,r 1|r 1,D#3! .5,D3! .5,A3w! 1,D3p_ .5,D3p .5|D3p_ .5,D3p .5,r 1,D3p .5,D3p_ .5,r 1|r 1,D#3! .5,D3! .5,A3w! 1,D3p_ .5,D3p .5|F3p .5,F3p_ .5,r 1,G3p_ .5,G3p .5,r 1|r 1,A#3! .5,A3! .5,E4w! 2',
        band: ['A5_> 4|r 4|r 4|E5 3,r 1|r 2,D5 1,-E5 1|-F5 1.5,r .5,A5> 2'] },
      { name: 'cloud', bpm: 76, mark: 'p', one: ['>12-5 2,r 1,E5 1|F5 1,A#4 2,A4 1|A#4 1,D#4 2,D4 1|D#4 1,A4w 3', 'r 2,n:A4° 1,r 1|r 2,n:D4° 1,r 1|r 2,n:A3° 1,r 1|r 4'],
        two: '*A4 4|*A4 4|*A4 4|r 2,D3_ 1,D3 1', band: ['=A5 4|=A5 2,r 2|r 4|r 1,A5_> 2.5,r .5'] },
      { name: 'farewell', bpm: 76, mark: 'mf', one: ['r 1,A4- 1,A#4- 2|D5-+n:A4 4|r 1,A4- 1,A#4- 1,D5- 1|E5-+n:A4 4|A4- 1,A#4- 1,D5- 1,E5-+n:A4 1|F5- 2,A5-+n:A4 2|D#4t1 .5,D4 .5,A4 1.5,A#4 .5,A4 .5,E5 .5|r 1,F5 .5,E5 .5,D6!+n:D5! 2', 'r 4|r 3,f:D4_ 1|r 4|r 4|r 4|r 1,f:D5_ 1,r 2|r 2,f:A3_ 2|f:A3_ 1,r 3'],
        two: HIS.replace(/A3w! 2$/, 'A3^1~@.5! 2 1.5'), band: ['r 4|r 1,D5_ 3|r 4|E5_ 3,r 1|r 2,D5 1,-E5 1|-F5 2,-A5< 1.5,r .5|r 4|r 2.5,D6_> 1.5'] },
      { name: 'lights', bpm: 76, mark: 'p', one: ['r 4|D#3! .5,D3! .5,A3! 3|D#4t1+n:D#3 .5,D4+n:D3 .5,A4w+n:A3+f:D4 1.5,A#4 .5,A4 .5,F5+n:D5 .5|r 1,E5+n:A4 .75,f:E5- .25,D5+n:D4 .75,f:D5- .25,E5t1+n:A4 .75,f:E5- .25|F5+n:D5 1.5,n:F5- .5,A5+n:D5+f:A4 1.5,n:A5- .5|r 1,F5+n:D5 .75,f:F5- .25,E5^1~@.3+n:A4 2 1.3|D5^1~@.3+n:D4 2 1.3,A#4+n:D#4 1,A4v1+n:A3 1|D#4+n:D#3 1.5,D4+n:D3 1,f:D3 .25,f:A3 .25,f:D4 .25,f:A4 .25,f:E5 .25,f:A5 .25|D6 4|r 4',
        'r 4|r 4|r 4|r 4|r 1,f:D5_ .5,r 2.5|r 3,f:A4_ .5,f:E5- .5|r 2.5,f:G4_ .5,r .5,f:G4_ .5|r 4|r 2,n:D4°! 1,r 1|n:D5°! 4'],
        two: bars(AXE, 'r 2,D3_ .5,A3_ .5,r 1', 'A#3! .5,F3 .5,F4 .5,F3 .5,A#3! .5,F3 .5,F4 .5,A#3 .5|A3! .5,E4 .5,A4 .5,E4 .5,A3! .5,E4 .5,A4 .5,E4 .5|F3! .5,C4 .5,F4 .5,C4 .5,F3! .5,C4 .5,F4 .5,C4 .5|G3! .5,D4 .5,D4 .5,G3 .5,A3! .5,E4 .5,A4 .5,A3 .5|G3! .5,D4 .5,G4 .5,D4 .5,D#3! .5,A#3 .5,F4 .5,A#3 .5|D#3! 1.5,D3+A3! 2.5|D3+D4! 1,A3°! 1,r 1,A4°! 1|r 1,D3p_ .5,D3p_ .5,r 2'),
        band: ['=D6 4|r 4|r 1,A5 1,-A#5 2|-D6w 4|A5 1,-A#5 1,-D6 2|-D6 1.5,r .5,E6_w 2|-D6 2,-A#5 1,-A5 1|r 4|A5w> 3,/D5_> 1|=D5 3,r 1'] },
    ],
  }), { stalk: [[0, 68], [16, 71]], child: [[0, 71], [16, 74], [24, 74], [32, 70]], moon: [[0, 70], [16, 73], [24, 72]], cloud: [[0, 72], [16, 71]], farewell: [[0, 72], [16, 76], [22, 75], [28, 68], [32, 63]], lights: [[0, 62], [8, 64], [16, 68], [22, 67], [28, 61], [32, 53], [36, 48]] },
  [['child', 12], ['child', 16, 'mf'], ['child', 24], ['moon', 8], ['moon', 20, 'mf'], ['cloud', 10], ['farewell', 0, 'mf'], ['farewell', 16, 'f'], ['farewell', 24], ['farewell', 28, 'f'], ['lights', 4, 'mf'], ['lights', 8, 'mp'], ['lights', 16, 'f'], ['lights', 24], ['lights', 32, 'mf'], ['lights', 36, 'mf'], ['lights', 36.5, 'p']]);
},
'taki-nobori': function ({ piece, bend, strings, sangen, bass, bars, times, rests, up }) {
  const ONE = strings('A3 D4 E4 G4 A4 B4 C5 D5 E5 G5 A5 B5 D6'), TWO = strings('D3 E3 F3 G3 A3 B3 C4 D4 E4 F#4 G4 A4 B4'), THREE = strings('E3 A3 E4'), DEEP = strings('C2 D2 E2 F2 G2 A2 B2 C3 D3 E3 F#3 G3 A3 B3 C4 D4 E4');
  const CALL = (peak, higher) => `${peak} .5,n:G4 .5,r .5,n:E4 .5,${higher} .5,n:A4 .5,r .5,n:E4 .5`;
  const beat = (hit, back) => `${hit} .5,${back} .5`, clap = (low, n = 3) => Array(n).fill(`${low} 1`).join(',') + (n < 4 ? ',r 1' : '');
  const water = 'E4_ .25,D4_ .25,C4_ .25,A3_ .25,G3_ .25,F3_ .25,E3_ .25,D3_ .25', lower = 'E4_ .25,D4_ .25,C4_ .25,A3_ .25,G3_ .25,E3_ .25,D3_ .25,E3_ .25', higher = 'A4_ .25,G4_ .25,E4_ .25,D4_ .25,C4_ .25,A3_ .25,G3_ .25,E3_ .25';
  return bend(piece({
    id: 'taki-nobori', title: 'Taki-nobori', scene: 'carp', even: true, expressed: true, strings: ONE, second: TWO, taste: [1, 0, 15.9], players: [sangen(.95, THREE), bass(.12, DEEP)],
    sections: [
      { name: 'flags', bpm: 124, mark: 'mp', one: bars('~D4 3 3,r .5,n:E4 .5', 'A4 .5,n:G4 .5,r 2.5,n:E4 .5', 'C5t2 .5,n:A4 .5,r 2.5,n:E4 .5', 'D5t2 .5,n:C5 .5,r 2.5,n:E4 .5'),
        two: bars('>1-13 2,A3 .5,E4_ .5,A4_ .5,E4_ .5', 'A3 .5,E4_ .5,A4_ .5,E3 .5,A3! .5,G3 .5,A4_ .5,E4_ .5', 'A3 .5,C4_ .5,A4_ .5,C4_ .5,A3 .5,C4_ .5,A4_ .5,C4_ .5', 'D4 .5,G4_ .5,D4_ .5,E3 .5,D4! .5,C4 .5,E4_ .5,E3_ .5'),
        band: [bars('r 4', 'r 4', 'r 4', 'r 3,E4 .5,E4u .5'), bars('A2 4', 'A2 4', 'F2 1.5,E2 .5,C3! .5,A2 1.5', 'G2 1.5,E2 .5,D3! .5,C3 .5,E2 1')] },
      { name: 'nobore', bpm: 124, mark: 'mf', one: [bars(CALL('A4', 'C5t2'), 'D5 .5,n:C5 .5,n:A4 .5,D5 .5,n:C5 .5,E5t3+f:E4 1,n:E4 .5', CALL('A4', 'C5t2'), 'D5 .5,n:C5 .5,n:E4 .5,A4 .5,n:G4 .5,A4t3+f:A3 1,n:G4 .5', 'C5 .5,n:A4 .5,r .5,n:G4 .5,D5t2 .5,n:C5 .5,r .5,n:G4 .5', 'E5 .5,n:D5 .5,n:C5 .5,E5 .5,n:D5 .5,G5t2+f:G4 1,n:E4 .5', CALL('A4t3', 'C5t2'), 'D5t2 .5,n:C5 .5,n:E4 .5,A4 .5,n:G4 .5,A4t3+f:A3 1,r .5'),
        bars('r 1,f:A3_ .5,r 2.5', 'r 4', 'r 1,f:A3_ .5,r 1.5,f:A3_ .5,r .5', 'r 4', 'r 1,f:E4_ .5,r 2.5', 'r 4', 'r 1,f:A3_ .5,r 1.5,f:A3_ .5,r .5', 'r 4')],
        two: bars('A3 2,C4 2', 'D4 1,C4 1,E4t3 2', 'C4 2,A3 2', 'G3 1,E3 1,G3 .5,A3 1,G3_ .5', 'C4+G4! 1,C4+G4! 1,D4+G4! 1,r .5,G3_ .5', 'C4+G4! 1,C4+A4! 1,D4+G4! .5,E4 1.5', 'C4+A4! 1,C4+A4! 1,C4+A4! 1,C4+A4! 1', 'D4+G4! 1,E4+A4! 1,E4+G4! .5,A3+E4 1.5'),
        band: [bars('A3+E4x .5,E4u_ .5,A3+E4x .5,A3u_ .5,A3+E4x .5,E4u_ .5,r .5,E4h_ .5', 'D4+G4x .5,E4u_ .5,A3+E4x .5,A3u_ .5,C4+E4x .5,E4u_ .5,r .5,E4h_ .5', Array(4).fill(beat('C4+F4x', 'C4u_')).join(','), 'D4+G4x .5,E4u_ .5,A3+E4x .5,E4u_ .5,G3+E4x .5,A3u_ .5,r .5,E4h_ .5',
          'C4+E4x .5,C4u_ .5,C4+E4x .5,C4u_ .5,D4+G4x .5,C4u_ .5,r .5,G4h .5', 'C4+E4x .5,A3u_ .5,A3+E4x .5,E4u_ .5,D4+G4x .5,E4u_ .5,r .5,E4h .5', Array(4).fill(beat('C4+F4x', 'C4u_')).join(','), 'D4+G4x .5,E4u_ .5,A3+E4x .5,E4u_ .5,G3+E4x .5,A3u_ .5,r .5,E4h .5'),
          bars(clap('A2x'), 'G2x 1,A2x 1,C3x 1,r 1', clap('F2x', 4), 'G2x 1,E2x 1,E2x 1,r 1', 'C3x! 1,C3x! 1,G2x! 1,r 1', 'C3x! 1,A2x! 1,G2x! 1,r 1', clap('F2x!', 4), 'G2x! 1,E2x! 1,E2x! .5,A2! 1.5')] },
      { name: 'first', bpm: 124, one: bars('A4 .5,n:G4 .5,n:E4 .5,C5 .5,n:A4 .5,n:E4 .5,D5t2 .5,n:G4 .5', 'C5 .5,n:A4 .5,n:G4 .5,D5 .5,n:C5 .5,n:G4 .5,E5t3+f:E4 .5,n:A4 .5', 'D5 .5,n:C5 .5,n:A4 .5,E5 .5,n:D5 .5,n:A4 .5,G5t2+f:G4 1', '>10-1 1.5,r 2.5'),
        two: bars(`${water},${water}`, `${lower},${water}`, `${higher},${higher}`, 'r 1,>13-1 1.5,r 1.5'),
        band: [bars('A3_ 1,E4u_ 1,A3_ 1,D4u_ 1', 'C4_ 1,E4u_ 1,C4_ 1,E4u_ 1', 'D4_ 1,E4u_ 1,A3_ 1,E4u_ 1', 'E3_ .5,E4u_ .5,E3_ .5,E4u_ .5,A3_ .5,E4u_ .5,E3_ .5,E4u_ .5'), bars('r 4', 'r 4', 'r 4', 'r 2.5,>12-4 .5,E2! 1')] },
      { name: 'again', bpm: 124, mark: 'mp', one: bars('r 1.5,n:E4 .5,A4t3 .5,n:G4 .5,r 1', 'r 1.5,n:E4 .5,C5t2 .5,n:A4 .5,r .5,n:E4 .5', 'D5 .5,n:C5 .5,n:A4 .5,D5 .5,n:C5 .5,E5t3 1,r .5', 'C5 1,E5w 2,r 1'),
        two: bars('E4_ 1,D4_ 1,E4_ 1,G3_ 1', 'G4_ 1,E4_ 1,A3_ 1,G3_ 1', 'A3_ 1,E4_ 1,E4_ 1,A3_ 1', 'E4_ 1,G3_ 2,D4+G4! .5,D4+G4! .5'),
        band: [bars(times(1, Array(4).fill('r .5,E4u_ .5').join(',')), Array(4).fill('r .5,E4u_ .5').join(','), 'r .5,E4u_ .5,r .5,A3u_ .5,r .5,E4u_ .5,r .5,A3u_ .5', 'r .5,E4u_ .5,r .5,E4u_ .5,r .5,E4u_ .5,D4+G4! .5,D4+G4u! .5'), bars('A2! 1,G2! 2,E2! 1', 'C3! 1,A2! 2,E2! 1', 'D3! 1,C3! 1,A2! 1,D3! 1', 'C3! 1,E3! 2,G2 .5,G2 .5')] },
      { name: 'second', bpm: 124, mark: 'mf', one: bars('n:G4 .5,C5! .5,n:A4 .5,n:G4 .5,E5t3! .5,n:C5 .5,n:G4 .5,D5! .5', 'n:A4 .5,D5! .5,n:C5 .5,n:A4 .5,G5t2! .5,n:D5 .5,n:A4 .5,E5! .5', 'n:C5 .5,E5! .5,n:D5 .5,n:C5 .5,A5! .5,n:E5 .5,n:C5 .5,G5t2! .5', 'r 1,B5! 1,n:*B5 2', '>13-1 2,r 2', 'r 1,E4 1,D4 1,A3 1'),
        two: bars('G3 .5,C4! .5,A3 .5,G3 .5,E4! .5,C4 .5,G3 .5,D4! .5', 'A3 .5,D4! .5,C4 .5,A3 .5,G4! .5,D4 .5,A3 .5,E4! .5', 'C4 .5,E4! .5,D4 .5,C4 .5,A4! .5,E4 .5,C4 .5,G4! .5', 'r 1,F#4° .5,A4° .5,D4° .5,F#4° .5,A4° .5,B4° .5', 'r 1,>13-1 2,r 1', 'r 1,A3_ 1,A3_ 1,E3_ 1'),
        band: [bars('G3_ .5,G3+E4! .5,E4u_ .5,G3u_ .5,G3+E4! .5,E4u_ .5,G3_ .5,G3+D4! .5', 'A3_ .5,D4+A4! .5,E4u_ .5,A3u_ .5,C4+G4! .5,A3u_ .5,A3_ .5,A3+E4! .5', 'C4_ .5,C4+G4! .5,A3u_ .5,E4u_ .5,C4+E4! .5,E4u_ .5,C4_ .5,C4+G4! .5', Array(4).fill('D4_ .5,D4u_ .5').join(','), Array(4).fill('E3_ .5,E4u_ .5').join(','), 'A3_ .5,E4u_ .5,A3_ .5,E4u_ .5,A3_ .5,E4u_ .5,E3_ .5,E4u_ .5'),
          bars('r .5,G2 1.5,G2 1.5,G2 .5', 'r .5,A2 1.5,C3 1.5,A2 .5', 'r .5,C3 1.5,C3 1.5,C3 .5', 'D3 4', 'r 2.5,>15-3 1,r .5', 'E2+A2! 4')] },
      { name: 'pool', bpm: 124, mark: 'mp', one: [bars('E5 1,C5^2@1 3', 'r 4', 'E5 1,A4t3 1,C5w 2', 'r 4', 'E5 1,G4 1,A4t3 1,C5t2 1', 'G4 1,A4 1,E4 2', 'r 1,E4 1,D5w 2', 'r 3.5,n:A3 .5'), bars('r 4', 'r 2,n:G4° 2', 'r 4', 'r 2,n:A4° 2', 'r 4', 'r 4', 'r 4', 'r 4')],
        two: bars('A3_ .5,C4_ .5,E4_ .5,C4_ .5,F3_ .5,A3_ .5,C4_ .5,A3_ .5', 'r .5,E3° .5,A3° .5,G3° 2.5', 'A3_ .5,E4_ .5,C4_ .5,E4_ .5,F3_ .5,A3_ .5,C4_ .5,A3_ .5', 'r .5,E3° .5,C4° .5,A3° 2.5', 'C4_ .5,G3_ .5,E4_ .5,G3_ .5,F3_ .5,A3_ .5,C4_ .5,A3_ .5', 'D4_ 1,C4_ 1,E4 2', 'E3_ .5,G3_ .5,A3_ .5,D4_ .5,G3_ .5,D4_ .5,A3_ .5,D4_ .5', 'E3_ .5,A3_ .5,E4_ .5,A3_ .5,E3_ .5,A3_ .5,E4_ .5,A3_ .5'),
        band: [bars(times(6, 'r 1,E4h 1,r 1,E4h 1'), 'r 1,E4h 1,r 1,A3h 1', 'r 1,E4h 1,r 1,E4h 1'), bars('A2_ 2,F2_ 2', 'C3_ 2,G2_ 2', 'A2_ 2,F2_ 2', 'C3_ 2,A2_ 2', 'C3_ 2,F2_ 2', 'G2_ 2,A2_ 2', 'E2_ 4', 'E2_ 4')] },
      { name: 'third', bpm: 124, mark: 'pp', one: bars('E4 .5,n:D4 .5,n:A3 .5,G4 .5,n:E4 .5,n:A3 .5,A4 .5,n:D4 .5', 'G4 .5,n:E4 .5,n:D4 .5,A4 .5,n:G4 .5,n:D4 .5,C5t2 .5,n:E4 .5', 'A4+f:A3 .5,n:G4 .5,n:E4 .5,C5 .5,n:A4 .5,n:E4 .5,D5t2+f:D4 .5,n:G4 .5', 'C5 .5,n:G4 .5,D5+f:D4 .5,n:G4 .5,E5t3+f:E4 .5,n:G4 .5,D5+f:D4 .5,n:G4 .5', 'D5+f:D4 .5,n:A4 .5,E5+f:E4 .5,n:A4 .5,G5t2+f:G4 .5,n:A4 .5,E5+f:E4 .5,n:A4 .5',
        'E5t3!+n:E4 .5,f:C5_ .5,G5!+n:G4 .5,f:C5_ .5,A5!+n:A4 .5,f:E5_ .5,r 1', 'G5t2!+n:G4 .5,f:D5_ .5,A5!+n:A4 .5,f:D5_ .5,B5!+n:B4 .5,f:G5_ .5,r 1', 'G5t2!+n:G4 .5,f:D5_ .5,A5!+n:A4 .5,f:D5_ .5,B5!+n:B4 .5,f:G5_ .5,A5!+n:A4 .5,f:D5_ .5', 'B5!+n:B4 .5,f:G5_ .5,A5!+n:A4 .5,f:G5_ .5,B5!+n:B4 .5,f:G5_ .5,r 1', 'r 1,>1-13 1.5,r .5,B4 1'),
        two: bars('r 4', 'r 4', 'A3_ .5,G3_ .5,E3_ .5,C4_ .5,A3_ .5,E3_ .5,D4_ .5,G3_ .5', 'C4 .5,G3_ .5,D4 .5,G3_ .5,E4 .5,G3_ .5,D4 .5,G3_ .5', 'D4 .5,A3_ .5,E4 .5,A3_ .5,G4 .5,A3_ .5,E4 .5,A3_ .5',
          'C4+G4! .5,E3 .25,G3 .25,C4+G4! .5,E3 .25,G3 .25,C4+E4! .5,E3 .25,G3 .25,G3 .25,A3 .25,C4 .25,D4 .25', 'D4+B4! .5,D3 .25,G3 .25,D4+F#4! .5,D3 .25,A3 .25,D4+B4! .5,D3 .25,G3 .25,D3 .25,A3 .25,D4 .25,F#4 .25', 'D4+B4! .5,D3 .25,G3 .25,D4+F#4! .5,D3 .25,A3 .25,D4+B4! .5,D3 .25,G3 .25,D4+F#4! .5,D3 .25,A3 .25', 'D4+B4! .5,D3 .25,G3 .25,D4+F#4! .5,D3 .25,A3 .25,D4+B4! .5,D3 .25,G3 .25,A3 .25,D4 .25,F#4 .25,A4 .25', '>1-13 1.5,r .5,F#4! .5,A4 .5,D4 1'),
        band: [bars('r 1,E4h_ 1,r 1,A3h_ 1', 'r .5,E4u_ .5,r .5,E4u_ .5,r .5,A3u_ .5,r .5,E4u_ .5', 'A3_ .5,E4u_ .5,A3_ .5,E4u_ .5,A3_ .5,E4u_ .5,D4_ .5,E4u_ .5', 'G3+E4x .5,E4u_ .5,D4+G4x .5,E4u_ .5,A3+E4x .5,E4u_ .5,D4+G4x .5,E4u_ .5', 'D4+A4x .5,A3u_ .5,A3+E4x .5,A3u_ .5,D4+G4x .5,A3u_ .5,A3+E4x .5,A3u_ .5',
          'C4+E4x! .5,E4u .5,C4+E4x! .5,E4u .5,C4+E4x! .5,E4u .5,r 1', 'D4+G4x! .5,D4u .5,D4+A4x! .5,D4u .5,D4+G4x! .5,D4u .5,r .5,D4h .5', 'D4+G4x! .5,D4u .5,D4+A4x! .5,D4u .5,D4+G4x! .5,D4u .5,D4+A4x! .5,D4u .5', 'D4+G4x! .5,D4u .5,D4+A4x! .5,D4u .5,D4+G4x! .5,D4u .5,r 1', `${Array(6).fill('D4 .25,D4u .25').join(',')},D4! .5,A3! .5`),
          bars('E2_ 4', 'E2_ 4', 'F2_ 4', 'G2 4', '*A2 2,*B2 2', clap('C3x!'), clap('D3x!'), clap('D3x!', 4), clap('D3x!'), '*D2 3,F#3! 1')] },
      { name: 'over', bpm: 124, mark: 'ff', one: [bars('D4/G4/E5+n:E4 1.5,D5t2+n:D4 1.5,B4 1', 'G5t2+n:G4 1.5,E5+n:E4 1.5,B4t3 1', 'A5+n:A4 1.5,G5t2+n:G4 1.5,E5+n:E4 1', 'A5+n:A4 1,n:G5 .5,B5+n:B4 1.5,B4t3 1', 'E5t3+n:E4 1.5,D5+n:D4 1.5,B4 1', 'G5t2+n:G4 1.5,E5t3+n:E4 1.5,G5+n:G4 1', 'B5+n:B4 1.5,A5+n:A4 1.5,G5t2+n:G4 1', 'E5+n:E4 .5,n:D5 .5,G5w+n:G4 2.5,n:B5 .5'),
        bars('r .5,f:G4_ .5,f:B4_ .5,r .5,f:G4_ .5,f:A4_ .5,r 1', 'r .5,f:E4_ .5,f:B4_ .5,r .5,f:B4_ .5,f:G4_ .5,r 1', 'r .5,f:D4_ .5,f:A4_ .5,r .5,f:A4_ .5,f:D4_ .5,r 1', 'r .5,f:D4_ .5,r 1,f:D4_ .5,f:G4_ .5,r 1', 'r .5,f:G4_ .5,f:B4_ .5,r .5,f:G4_ .5,f:A4_ .5,r 1', 'r .5,f:D4_ .5,f:B4_ .5,r .5,f:G4_ .5,f:A4_ .5,r 1', 'r .5,f:E4_ .5,f:G4_ .5,r .5,f:D4_ .5,f:A4_ .5,r 1', 'r 1.5,f:D4_ .5,f:G4_ .5,f:B4_ .5,r 1')],
        two: bars('G3+G4! .5,D4 .5,G4 .5,B4 .5,G4 .5,D4 .5,G3 .5,D4 .5', 'E3 .5,B3 .5,E4 .5,G4 .5,E4 .5,B3 .5,E3 .5,B3 .5', 'D3 .5,A3 .5,F#4 .5,D4 .5,A3 .5,F#4 .5,C4 .5,E4 .5', 'D3 .5,F#4 .5,D4 .5,G3 .5,D4 .5,G4 .5,G3 .5,D4 .5', 'C4 .5,G4 .5,B4 .5,G4 .5,C4 .5,E4 .5,G4 .5,E4 .5', 'B3 .5,D4 .5,G4 .5,B4 .5,B3 .5,D4 .5,G4 .5,D4 .5', 'E3 .5,B3 .5,E4 .5,D3 .5,A3 .5,F#4 .5,C4 .5,E4 .5', 'A3 .5,D3+F#4 .5,G3 .5,D4 .5,G4 .5,B4 .5,G4 .5,B3! .5'),
        band: [bars('G3+E4! .5,D4u .5,G3 .5,D4+G4! .5,D4 .5,D4u .5,D4! .5,G3u .5', 'E3! .5,E4u .5,E3 .5,G3+E4! .5,E4 .5,E4u .5,E4! .5,E4u .5', 'A3! .5,A3u .5,D4 .5,D4! .5,A3 .5,A3u .5,E4! .5,E4u .5', 'A3! .5,D4u .5,D4 .5,D4+G4! .5,D4 .5,D4u .5,G3! .5,D4u .5', 'C4+E4! .5,E4u .5,G3 .5,D4+G4! .5,C4 .5,E4u .5,G3! .5,E4u .5', 'G3! .5,D4u .5,G3 .5,G3+E4! .5,G3 .5,D4u .5,D4+G4! .5,D4u .5', 'G3+E4! .5,E4u .5,E4 .5,D4+A4! .5,A3 .5,A3u .5,C4+G4! .5,E4u .5', 'A3+E4! .5,D4! .5,D4+G4! .5,D4u .5,G3 .5,D4u .5,G3 .5,G3u .5'),
          bars('G2! 1.5,G2 1.5,D3 1', 'E2! 1.5,E2 1.5,B2 1', 'D3! 1.5,D3 1.5,C3 1', 'D3! 1.5,G2! 2.5', 'C3! 1.5,G2 1.5,E2 1', 'B2! 1.5,B2 1.5,G2 1', 'E2! 1.5,D2! 1.5,C2! 1', 'A2! .5,D2! .5,G2! 3')] },
      { name: 'wind', bpm: 124, mark: 'f', one: bars('G5t2 .5,n:A5 .5,r .5,n:B5 .5,E5t3 .5,n:G5 .5,r .5,n:B5 .5', 'D5 .5,n:E5 .5,n:G5 .5,D5t2 .5,n:E5 .5,B4t3 1,n:B4 .5', up('A4 .5,n:G4 .5,r .5,n:E4 .5,C5 .5,n:A4 .5,r .5,n:E4 .5', 7), 'A5 .5,n:G5 .5,n:D5 .5,E5t3 .5,n:D5 .5,G5t2 1.5'),
        two: bars('E4! .5,D4 .5,r .5,B3 .5,G4! .5,E4 .5,r .5,B3 .5', 'A4! .5,G4 .5,E4 .5,A4! .5,G4 .5,B4! 1,B4 .5', 'G4 .5,A4 .5,r .5,B4 .5,E4 .5,G4 .5,r .5,B4 .5', 'D4 .5,E4 .5,A4 .5,G4 .5,A4 .5,E4 .5,B3! 1'),
        band: [bars('E4! .5,D4 .5,G3u_ .5,B3 .5,G4! .5,E4 .5,G3u_ .5,B3 .5', 'A4! .5,G4 .5,E4 .5,A4! .5,G4 .5,B4! 1,B3u_ .5', 'G3 .5,D4u_ .5,D4+G4! .5,G3u_ .5,E4 .5,E4u_ .5,D4+G4! .5,G3u_ .5', 'D4! .5,E4u_ .5,D4 .5,E4! .5,D4u_ .5,G3! .5,G3 .5,D4u .5'), bars('G2! 2,E2! 2', 'D3! 1.5,D3 1,G2! 1.5', 'G2! 2,E2! 2', 'D3! 1.5,C3 1,G2! .5,B2! 1')] },
      { name: 'fly', bpm: 124, one: bars('B5_ .5,n:A5_ .5,G5_ .5,n:E5_ .5,D5_ .5,n:E5_ .5,G5_ .5,n:A5_ .5', 'B5_ .5,n:A5_ .5,G5_ .5,n:E5_ .5,D5_ .5,n:E5_ .5,G5_ .5,n:A5_ .5', 'A5+n:A4 1,G5t2+n:G4 1,D5t2+n:D4 1,E5 .5,n:D5 .5', 'G5w+n:G4 1,G4 .5,n:A4 .5,B4 .5,n:D5 .5,G5 .5,n:B5 .5', 'A4/D5/D6! 1,n:*D6 3', 'B4 .5,n:E5 .5,D5! .5,r .5,B4 .5,n:G5 .5,E5! .5,r .5', 'B4 .5,n:A5 .5,G5! .5,r .5,D4/G4/B4/G5! 2', 'r 1,n:D5° 3'),
        two: bars('E4! 1,D4! 2,B3! 1', 'G4! 1,E4! 2,B3! 1', 'C4! .5,E4 .5,C4 .5,E4 .5,D3! .5,A3 .5,A3 .5,F#4 .5', 'G3! .5,D4 .5,E3 .5,E4 .5,G3 .5,D4 .5,C4 .5,E4 .5', 'D3! .5,A3 .5,F#4 .5,A4 .5,F#4_ .5,A3_ .5,D4_ 1', 'G3+B3! .5,G3+E4! .5,G3+D4! .5,r .5,G3+B3! .5,B3+G4! .5,G3+E4! .5,r .5', 'G3+B3! .5,D4+A4! .5,D4+G4! .5,r .5,D3+G3! 1,D4 .5,G4 .5', 'B4 1,r 1,G4° 2'),
        band: [bars('E4 .5,E4u .5,D4 .5,G3u .5,D4 .5,G3u .5,G3 .5,D4u .5', 'G3 .5,D4u .5,E4 .5,E4u .5,D4 .5,G3u .5,G3 .5,D4u .5', 'C4! .5,E4u .5,E4 .5,E4u .5,D4! .5,D4u .5,A3 .5,A3u .5', 'D4+G4! .5,D4u .5,E4 .5,E4u .5,G3 .5,G3u .5,C4+E4 .5,E4u .5', 'D4+A4! 1,D4_ 1,D4_ 1,D4_ 1', 'D4+G4x! .5,G3+E4x! .5,D4+G4x! .5,r .5,D4+G4x! .5,D4+G4x! .5,G3+E4x! .5,r .5', 'D4+G4x! .5,D4+A4x! .5,D4+G4x! .5,r .5,G3+D4+G4! 2', 'r 4'),
          bars('E3! 1,D3! 2,B2! 1', 'G3! 1,E3! 2,B2! 1', 'C3! 2,D3! 1,A2 .5,D3 .5', 'G2! 1,E2 2,C3 1', 'D2! 4', 'G2x! .5,G2x! .5,G2x! .5,r .5,G2x! .5,G2x! .5,G2x! .5,r .5', 'G2x! .5,D3x! .5,G2x! .5,r .5,G2+D3! 2', 'G2° 4')] },
    ],
  }), { flags: [[0, 112], [16, 119]], nobore: [[0, 120]], first: [[0, 120], [12, 122], [16, 119]], again: [[0, 118]], second: [[0, 119], [12, 124], [16, 121], [24, 108]], pool: [[0, 105], [16, 103], [32, 104]], third: [[0, 105], [24, 122], [32, 124], [40, 121]], over: [[0, 120]], wind: [[0, 121]], fly: [[0, 120], [8, 114], [12, 108], [16, 100], [20, 92], [28, 82], [32, 74]] },
    [['flags', 0], ['second', 16], ['third', 0], ['third', 19.5, 'mp'], ['third', 20, 'mf'], ['fly', 16, 'mf'], ['fly', 20, 'f']]);
},
'yukimi': function ({ piece, bend, strings, bars, bass, sangen }) {
  const ONE = strings('E3 A3 B3 E4 F4 F#4 A4 B4 C5 E5 F5 A5 B5'), TWO = strings('D3 E3 F3 A3 B3 C4 E4 F4 F#4 A4 B4 C5 E5'), O = 'r 4';
  const how = (q, x) => q.split('+').map(n => n.replace(/^(\w+)/, `$1p${x}`)).join('+'), dm = (a, b = a, c = b, d = b) => `${how(a, '')} 1,${[b, c, d].map(q => `${how(q, 'x')} .5,r .5`).join(',')}`;
  const E = 'E2', EE = 'E2+E3_', E8 = 'E2+E3', D = 'D2!+D3_', DD = 'D2!+D3', C = 'C2!', CC = 'C2!+C3_', A = 'A2_', F = 'F2', G = 'G2', far = 'E2px_ .5,r .5', shiver = Array(6).fill('E4x_ .125').join(',');
  const fall = (a, b, c, low) => `${a}p${low ? `+f:${low}p` : ''} .5,${b}p .5,${c}p .5`, more = (on, ...n) => `r 1,${n.map(q => `${on}:${q}p_ .5`).join(',')},r ${3 - n.length / 2}`;
  return bend(piece({
    id: 'yukimi', title: 'Yukimi', scene: 'winter', even: true, expressed: true, strings: ONE, second: TWO, taste: [5, 0, 8], rough: 3, players: [sangen(.8, strings('E3 B3 E4')), bass(.42)],
    sections: [
      { name: 'first', bpm: 66, mark: 'p', one: O, two: 'E3_ 1.5,B3_ 1.5,B4° 1', band: [O, dm(E)] },
      { name: 'snow', bpm: 66, mark: 'p',
        one: bars('r 1,B4 1,E5w 1.5,C5t2 .5', 'r 1.5,B4 .5,F4w 2', 'r 1,C5 .5,B4 .5,C5 1,E5w 1', 'r 1,F5 .5,E5 .5,C5v1 1,B4+n:B3 1', 'r 1,C5 .5,B4 .5,A4 .5,B4 .5,A4+n:A3 1', 'r 1,F4 .5,A4 .5,B4t1+n:B3 2', 'r 1,B4 1,E5^1~@.5+n:E4 1.5,C5 .5', 'r 1.5,B4 .5,E4+n:E3 2'),
        two: bars(O, 'r 3,B3 .5,E4 .5', 'r 2.5,A3_ 1,E4_ .5', 'r 2.5,F3_ 1,A4° .5', 'r 1.5,E4_ 2,A4° .5', 'r 2.5,F3 .5,A3 .5,B3 .5', 'r 1.5,B3_ 1,E3_ 1,E4_ .5', 'r 2.5,B4° 1.5'),
        band: [bars(O, O, O, `r 3.125,${shiver},r .125`, 'r .5,E4h .5,r 2.5,C4h_ .5', 'r .5,A3h .5,r 3', 'r .5,E4h .5,r 2,B3h_ .5,r .5', `r .5,B3h .5,r 2,${shiver},r .25`), bars(dm(EE, E), dm(D), dm(A), dm(F, F, F, D), dm(C), dm(D), dm(EE, E), dm(E))] },
      { name: 'thicker', bpm: 66, mark: 'p',
        one: [bars(`r 2.5,${fall('F5', 'E5', 'C5')}`, `r 2.5,${fall('C5', 'B4', 'A4')}`, `r 2.5,${fall('E5', 'C5', 'B4')}`, `r 2.5,${fall('C5', 'B4', 'A4')}`, `r 1,${fall('F5', 'E5', 'C5', 'F4')},${fall('B5', 'A5', 'F5', 'B4')}`, `r 1,A5p+f:A4p .5,F5p .5,r .5,${fall('B5', 'A5', 'F5', 'B4')}`, 'r 1,B5p+f:B4p .5,A5p+f:A4p .5,B5p+f:B4p .5,A5p+f:A4p .5,>13-1 1', 'E3! 1,r 3'),
          bars(more('f', 'E5', 'C5', 'B4'), more('f', 'F5', 'E5'), more('n', 'F5', 'E5', 'C5'), more('n', 'F5', 'E5', 'C5'), O, O, O, O)],
        two: bars('r 1,B3! 1,E4w! 1.5,C4! .5', 'r 1.5,B3! .5,F3! 2', 'r 1,C4! .5,B3! .5,C4! 1,E4w! 1', 'r 1,F4! .5,E4! .5,C4v1! 1,B3! 1', 'r 1,C4! .5,B3! .5,A3! .5,B3! .5,A3! 1', 'r 1,F3! .5,A3! .5,B3t1! 2', 'r 1,B3! 1,E4! 1.5,C4! .5', 'E3! 1,r 3'),
        band: [bars('r .5,E3h_ .5,B3 .5,E3u_ .5,E4 1,E4u_ .5,C4 .5', 'r .5,A3h_ .5,r .5,B3 .5,F3 .5,F3u_ .5,B3h_ .5,A3h_ .5', 'r .5,E3h_ .5,C4 .5,B3 .5,C4 .5,C4u_ .5,E4 .5,E4h_ .5', 'r .5,F3h_ .5,F4 .5,E4 .5,C4 .5,C4u_ .5,B3 .5,A3h_ .5', 'r .5,C4h_ .5,C4! .5,B3! .5,A3! .5,B3! .5,A3! .5,A3u_ .5', 'r .5,A3h_ .5,F3! .5,A3! .5,B3! .5,B3u_ .5,A3h_ .5,A3u_ .5', 'r .5,E3h_ .5,B3! .5,E3u_ .5,E4! .5,E4u .5,E4 .25,E4u .25,C4! .5', 'E3x! 1,r 3'),
          bars(dm(EE, E), dm(D), dm(A), dm(F, F, F, D), dm(C), dm(D), dm(E8), `E2+F2 1,${far},${far},${far}`)] },
      { name: 'hush', bpm: 66, mark: 'pp', one: 'r 1,B4 1,E5w 2', two: O, band: ['r 2.5,F3_ .5,/E3 1', `E2p_ 1,${far},${far},${far}`] },
      { name: 'camellia', bpm: 66, mark: 'mp',
        one: bars('r 1,B4+n:B3 1,E5w+n:E4 1.5,C5t2 .5', 'r 1.5,B4 .5,F4^1@.5 2 3', 'r 1,F#4 .5,A4+f:A3 .5,C5v1+n:E4 1.5,B4+f:B3 .5', 'r 1.5,A4+f:A3 .5,B4w+n:B3 2', 'r 3,B4p .5,E5p .5', 'r 3,B4p .5,F#4p .5', 'r 1,C5+n:E4 .5,B4+f:B3 .5,A4+n:A3 .5,B4+f:B3 .5,A4+f:A3 1', 'r 1,F#4 .5,A4+f:A3 .5,B4w+n:B3 2'),
        two: bars('r 1.5,E3_ 1,B3_ 1.5', 'r 3,D3/A3/F#4 1', 'r 2.5,D3_ .5,A3_ .5,F#4_ .5', 'r 2.5,B3 .5,E4^2@.25 1', 'r 1,C4! .5,B3! .5,C4! 1,E4w! 1', 'r 1,F#4! .5,E4! .5,C4v1! 1,B3! 1', 'r 1,E4 .5,r .5,C4 .5,E4 .5,C4 1', 'r 1,D3/A3 .5,r .5,F#4 1,>1-13 1'),
        band: [bars(O, 'r 3.5,E4 .25,/F#4 .25', 'r .5,A3h_ .5,r 3', 'r 3.5,A3 .25,/B3 .25', 'r .5,G3h_ .5,C4 .5,B3 .5,C4 .5,C4u_ .5,E4 .5,G3h_ .5', 'r .5,A3h_ .5,F#4 .5,E4 .5,C4 .5,C4u_ .5,B3 .5,F#3h_ .5', 'r .5,E3h .5,r .5,E4h_ .5,r 1.5,A3h_ .5', 'r .5,A3h_ .5,r .5,A3 .5,B3 .5,B3u .5,F#4 .5,F#4u .5'),
          bars(dm(E), dm(D), dm(D, D, A, D), dm(G), dm(C, C, C, G), dm(D, D, A, D), dm(A), dm(D))] },
      { name: 'lamp', bpm: 66, mark: 'mf',
        one: bars('r 1,B4+n:B3 1,E5w+n:E4 1.5,C5t2 .5', 'r 1.5,B4+f:B3 .5,F4w+n:A3 2', 'r 1,E5+f:E4 .5,C5+f:A3 .5,E5+n:E4+f:A4 1,F5+n:F4+f:A4 1', 'r 1,A5+n:A4+f:F4 .5,F5+f:F4 .5,E5+n:E4+f:A4 1,C5v1+f:F4 1', 'r 1,B4+n:B3 1,E5^1~@.5+n:E4+f:B4 1.5,C5 .5', 'r 1,B4+n:B3 1,F4v1+n:A3 2', 'E3/B3/E4 4', 'r 1.5,n:F#4° 2.5'),
        two: bars('r .5,E3 .5,B3 .5,E4 .5,B3 .5,E3 .5,B3 .5,E4 .5', 'r .5,D3 .5,A3 .5,B3 .5,F4 .5,A3 .5,D3 .5,A3 .5', 'r .5,E3 .5,C4 .5,A3 .5,E4 .5,C4 .5,A3 .5,C4 .5', 'r .5,F3 .5,C4 .5,F4 .5,E4 .5,A3 .5,C4 .5,E4 .5', 'r .5,E3 .5,B3 1,E4 .5,B3 .5,E4 1', 'r .5,D3 .5,B3 1,F4 1,>1-13 1', 'E3+B3 1,E4 1,B4 1,E5 1', 'r 1,E3/B3 3'),
        band: [bars('r .5,E3h_ .5,B3 .5,B3u_ .5,E4 .5,E4u_ .5,E4h_ .5,C4 .5', 'r .5,A3h_ .5,r .5,B3 .5,F4 .5,F4u_ .5,A3h_ .5,A3u_ .5', 'r .5,C4h_ .5,E4 .5,C4 .5,E4 .5,E4u_ .5,F4 .5,F4u_ .5', 'r .5,F3h_ .5,A4 .5,F4 .5,E4 .5,E4u_ .5,C4 .5,C4u_ .5', 'r .5,E3h_ .5,B3 1,E4 1,E4u_ .5,C4 .5', 'r .5,A3h_ .5,B3 1,F4 1,F4u_ .5,F4u_ .5', 'E3+B3x! 1,r 3', O),
          bars(dm(E8), dm(DD), dm(CC), dm('F2!', 'F2!', 'A2', 'F2!'), dm(E8), dm(DD), `${how(E8, '')} 1,E2px .5,r .5,E2px .5,r .5,${far}`, `${far},${far},${far},${far}`)] },
    ],
  }), { first: [[0, 61], [4, 63]], snow: [[0, 63], [32, 64]], thicker: [[0, 64], [28, 66], [32, 60]], hush: [[0, 60]], camellia: [[0, 60], [32, 63]], lamp: [[0, 63], [12, 62], [16, 59], [20, 54], [24, 45]] },
    [['thicker', 16], ['thicker', 27, 'mp'], ['thicker', 28, 'f'], ['thicker', 29, 'pp'], ['lamp', 25], ['lamp', 28, 'pp']]);
},
'zwiefacher': function ({ piece, bend, strings, flute, sangen, bass, bars }) {
  const ONE = strings('D4 E4 F#4 G4 A4 B4 C5 D5 E5 F#5 G5 A5 B5'), TWO = strings('D3 E3 F#3 G3 A3 B3 C4 D4 E4 F#4 G4 A4 B4'), DEEP = strings('C2 D2 E2 F#2 G2 A2 B2 C3 D3 E3 F#3 G3 A3 B3 C4 D4 E4');      // seven notes, G major: neighbours have to be neighbours, or the same leap would not land a step higher
  const D1 = 'B4 1,C5 1,B4 1,F#5t1+n:D5+f:A4 2.5,f:D5 .5,B4 1,C5 1,G5+n:D5+f:B4 1.5,f:E5 .5', D2 = 'C5t2+n:A4 1,D5+n:B4 1,C5+n:A4 1,G5+n:D5+f:B4 2.5,f:E5 .5,C5+n:A4 1,D5+n:B4 1,A5+n:F#5+f:D5 1.5,f:F#5 .5', D3 = 'D5t2+n:B4 1,E5+n:C5 1,D5+n:B4 1,A5+n:F#5+f:D5 2.5,f:F#5 .5,D5+n:B4 1,E5+n:C5 1,r 2';
  const STAIRS = 'D5t2+n:B4 1,E5+n:C5 1,D5+n:B4 1,E5t2+n:C5 1,F#5+n:D5 1,E5+n:C5 1,F#5t1+n:D5 1,A5+n:C5 1,G5+n:D5+f:B4 2';      // so la so, la ti la, ti re, do: on the first beats D E F sharp G, as the blows of the hammer
  const twice = s => s.replace(/([A-G]#?\d)(t\d)?\+n:([A-G]#?\d) 1(?=,|$)/g, '$1$2+n:$3 .5,f:$1- .5'), L1 = 'B4t1+n:G4 1,C5+n:A4 1,B4+n:G4 1,F#5t1+n:D5+f:A4 2.5,f:D5 .5,B4+n:G4 1,C5+n:A4 1,G5+n:E5+f:C5 1.5,f:E5 .5', L3 = 'D5t2+n:B4 1,E5+n:C5 1,D5+n:B4 1,A5+n:E5+f:C5 2.5,f:E5 .5,D5+n:A4 1,E5+n:C5 1,B5+n:G5+f:E5 2';
  const SONG = bars('G5+n:B4 4,D5+n:F#4 1,F#5t1+n:A4 1,G5+n:B4 3,E5+n:G4 1', 'E5w+n:C5 4,B4+n:G4 1,D5+n:B4 1,E5w+n:C5 3,D5+n:A4 1', 'D5w+n:B4 4,A4+n:E4 1,E5+n:C5 1,A5+n:F#5 4', 'G5+n:B4 4,D5+n:G4 1,E5t2+n:C5 1,D5w+n:F#4 2,G4+n:D4 2');
  const UNDER = 'r 1,f:C5_ 1,f:B4_ 1,r 4,f:C5_ 1,r 2|r 1,f:D5_ 1,f:C5_ 1,r 4,f:D5_ 1,r 2|r 1,f:C5_ 1,f:B4_ 1,r 4,f:E5_ 1,f:B4_ 1,f:G4_ 1|r 1,f:C5_ 1,f:B4_ 1,r 7';
  const run = q => q.split(' ').map((x, i) => `${x}${i ? '_' : ''} .5`).join(','), beats = (...list) => list.join(',');      // run: half beats, the first one plain
  const DANCE_TWO = bars('G3! 1,C4_+E4_ 1,B3_+D4_ 1,A3! 1,D4+F#4 1,D4+F#4 1,D3! 1,A3_+C4_ 1,G3! 1,B3+D4 1', 'C4! 1,D4_+G4_ 1,C4_+E4_ 1,G3! 1,B3+D4 1,B3+D4 1,A3! 1,D4_+G4_ 1,D4! 1,F#4+A4 1', 'B3! 1,C4_+E4_ 1,D4_+G4_ 1,A3! 1,D4+F#4 1,D4+F#4 1,D3! 1,A3_+C4_ 1,G3! 1,r 1', 'B3! 1,C4_+E4_ 1,D4_+G4_ 1,C4! 1,A3_+D4_ 1,C4_+E4_ 1,D3! 1,A3_+C4_ 1,G3! 1,B3+D4 1');
  const SONG_TWO = bars(beats(run('G3 B3 E4 C4 D4 B3'), run('A3 D4 F#4 A4 D4 F#4'), run('B3 D4 G4 D4'), run('C4 E4 G4 E4')), beats(run('A3 C4 G4 E4 C4 E4'), run('B3 D4 G4 D4 B3 D4'), run('C4 E4 G4 E4'), run('D4 F#4 A4 F#4')), beats(run('B3 D4 E4 D4 F#4 D4'), run('C4 E4 A4 C4 E4 A4'), run('D4 F#4 A4 F#4'), run('E4 G4 B3 G4')), beats(run('G3 B3 E4 C4 D4 B3'), run('C4 E4 G4 C4 E4 G4'), run('D4 A3 C4 A3'), 'G3 1,r 1'));
  const LAST_TWO = bars('B3+G4! 1,C4_+E4_ 1,B3_+D4_ 1,A3 1,D4! 1,F#4! 1,B3+G4! 1,C4_+E4_ 1,C4 1,E4! 1', 'C4+E4! 1,D4_+G4_ 1,C4_+E4_ 1,B3 1,B3! 1,D4! 1,C4+E4! 1,D4_+G4_ 1,A3 1,D4! 1', 'B3+D4! 1,C4_+E4_ 1,D4_+F#4_ 1,C4 1,A3! 1,E4! 1,D4+A4! 1,E4_+A4_ 1,E4+B4! 1,G3+B3 1', 'D4+G4! 1,C4_+E4_ 1,B3_+D4_ 1,C4 1,D4! 1,E4! 1,A3+D4! 1,A3_+C4_ 1,G3! 1,B3+D4 1');      // the song an octave lower, and the chords between
  const WHEEL_TWO = bars(run('G3 C4 E4 G4 D4 B3'), run('A3 D4 F#4 A4 F#4 D4'), run('B3 D4 G4 B4 E4 D4'), run('C4 E4 G4 B4 G4 E4'), run('A3 E4 G4 A4 E4 C4'), run('B3 D4 G4 B4 G4 D4'), run('C4 E4 A4 B4 G4 E4'), run('D4 F#4 A4 B4 A4 F#4'), run('D4 F#4 A4 B4 A4 F#4'), 'G3 1,D4_ 2', 'r 3', run('G3 D4 G4 B4 G4 D4'), run('A3 D4 F#4 A4 F#4 D4'), run('B3 D4 G4 B4 G4 D4'), run('C4 E4 G4 B4 G4 E4'), run('A3 E4 G4 A4 E4 C4'));
  return bend(piece({
    id: 'zwiefacher', title: 'Zwiefacher', scene: 'wiesn', even: true, expressed: true, strings: ONE, second: TWO, bar: 10, taste: [1, 0, 19.4],
    players: [flute(.52, { lowest: 64 }), sangen(.95, strings('D3 G3 D4')), bass(.18, DEEP)],
    sections: [
      { name: 'barrel', bpm: 166, mark: 'f', one: 'D4 3,E4 3,F#4 2,G4 2|>1-13 3,r 6.5,f:D5 .5', two: 'D3/A3/D4! 3,E3/B3/E4! 3,F#3/D4/F#4! 2,G3/D4/G4! 2|r 3,A3! 1,C4+E4 1,C4+E4 1,D3! 1,A3+F#4 1,F#3! 1,A3+D4 1',
        band: ["r 1,D5'. 1,r 2,E5'. 1,r 2,F#5'. 1,r 1,G5'. 1|D5< 3,r 7", 'D3x! 1,r 2,E3x! 1,r 2,F#3x! 1,r 1,G3x! 1,r 1|r 4,G3h 1,G3h 1,r 1,D4h 1,r 1,D4h 1', 'D2x! .5,r 2.5,E2x! .5,r 2.5,F#2x! .5,r 1.5,G2x! .5,r 1.5|r 3,A2x! 1,r 2,D3x! 1,r 1,F#2x! 1,r 1'] },
      { name: 'dance', bpm: 166, mark: 'mf', one: bars(D1, D2, D3, STAIRS), two: DANCE_TWO,
        band: ['r 10|r 8,A5 .5,-D5 .5,-A5 .5,-D5 .5|r 10|D5 3,-E5 3,-F#5 2,-G5 1,-D5 .5,-G5 .5',
          'r 1,G3h_ 1,G3h_ 1,r 1,D3+D4x! 1,D3+D4x! 1,r 1,A3h_ 1,r 1,G3+D4x! 1|r 1,G3h_ 1,A3h_ 1,r 1,G3+D4x! 1,G3+D4x! 1,r 1,G3h_ 1,r 1,D3+D4x! 1|r 1,G3h_ 1,G3h_ 1,r 1,D3+D4x! 1,D3+D4x! 1,r 1,A3h_ 1,r 1,D4x 1|r 1,G3h_ 1,G3h_ 1,r 1,D4h_ 1,G3h_ 1,r 1,A3h_ 1,r 1,G3+D4x! 1',
          'G2x 1,r 2,A2x 1,r 2,D2x 1,r 1,G2x 1,r 1|C3x 1,r 2,G2x 1,r 2,A2x 1,r 1,D3x 1,r 1|B2x_ 1,r 2,A2x 1,r 2,D2x 1,r 1,G2x 1,r 1|B2x_ 1,r 2,C3x 1,r 2,D3x 1,r 1,G2x 1,r 1'] },
      { name: 'song', bpm: 166, mark: 'mf', one: [SONG, UNDER], two: SONG_TWO,      // the shakuhachi sings along; in the last beat the tuba player has a run
        band: ['r 10|E5 4,-B4 1,-D5 1,-E5w 3,-D5 .7,r .3|D5w 4,-A4 1,-E5 1,-A5w< 3.6,r .4|G5w 4,-D5 1,-E5 1,-D5 2,-G4 1.5,r .5',
          'G3 1,G3h 1,G3h 1,D3 1,D4h 1,D4h 1,G3 1,G3h 1,G3 1,G3h 1|A3 1,G3h 1,G3h 1,G3 1,G3h 1,G3h 1,G3 1,G3h 1,D3 1,D4h 1|D3 1,G3h 1,D4h 1,G3 1,A3h 1,A3h 1,D3 1,A3h 1,G3 1,G3h 1|G3 1,G3h 1,G3h 1,G3 1,G3h 1,G3h 1,D3 1,A3h 1,G3 1,r 1',
          'G2_ 3,A2_ 3,B2p 2,C3_ 2|A2_ 3,B2p 3,C3_ 2,D3_ 2|B2p 3,C3_ 3,D3_ 2,E3_ 2|G2_ 3,C3_ 3,D3_ 2,G2x .5,D3x .5,C3x .5,A2x .5'] },
      { name: 'again', bpm: 166, mark: 'mf',      // bass koto and koto 2 have the tune, koto 1 the off-beats and the claps
        one: bars('r 1,E5+n:C5 1,D5+n:B4 1,r 1,F#5+n:D5 1,F#5+n:D5 1,r 1,E5+n:C5 1,r 1,D5+n:B4 1', 'r 1,G5+n:B4 1,E5+n:C5 1,r 1,G5+n:D5 1,G5+n:D5 1,r 1,F#5+n:D5 1,r 1,F#5+n:D5 1', 'r 1,E5+n:C5 1,D5+n:B4 1,r 1,F#5+n:D5 1,E5+n:C5 1,r 1,D5+n:A4 1,r 1,D5+n:B4 1'),
        two: bars('B3! 1,C4! 1,B3! 1,F#4! 2.5,D4 .5,B3! 1,C4! 1,G4! 1.5,E4 .5', 'C4! 1,D4! 1,C4! 1,G4! 2.5,E4 .5,C4! 1,D4! 1,A4! 1.5,F#4 .5', 'D4! 1,E4 1,D4 1,E4 1,F#4 1,E4 1,F#4 1,A4 1,G4 1,D4 .5,B3 .5'),
        band: ['r 8,G5 .5,-B4 .5,-G5 .5,-E5 .5|r 8,A5 .5,-D5 .5,-A5 .5,-D5 .5|D5_ 3,-E5_ 3,-F#5_ 2,-G5_ 2',
          'G3! 1,G3h 1,G3h 1,D3! 1,D3+D4x! 1,D3+D4x! 1,G3! 1,G3h 1,G3! 1,G3+D4x! 1|G3! 1,G3h 1,G3h 1,G3! 1,G3+D4x! 1,G3+D4x! 1,G3! 1,D4h 1,D3! 1,D3+D4x! 1|G3 1,G3h_ 1,G3h_ 1,G3_ 1,D4h_ 1,G3h_ 1,D3_ 1,D4h_ 1,G3_ 1,D4h_ 1',
          'B2p 1,C3 1,B2p 1,F#3 3,B2p 1,C3 1,G3 2|C3 1,D3 1,C3 1,G3 3,C3 1,D3 1,A3 2|D3_ 1,E3_ 1,D3_ 1,E3_ 1,F#3_ 1,E3_ 1,F#3_ 1,A3_ 1,G3_ 2'] },
      { name: 'wheel', bpm: 166, bar: 3, mark: 'p',      // up; it stands still; down
        one: [bars('B4+n:G4 1,C5+n:A4 1,B4+n:G4 1', 'F#5^1~+n:D5 2,D5+n:A4 1', 'B4w+n:G4 2,C5+n:A4 1', 'G5+n:E5 2,E5+n:C5 1', 'C5t2+n:A4 1,D5+n:B4 1,C5+n:A4 1', 'G5+n:D5 2,E5t2+n:G4 1', 'C5w+n:A4 2,D5+n:B4 1', 'A5+n:F#5 2,F#5t1+n:D5 1', 'D5w+n:B4 2,E5+n:C5 1', 'n:B4° 3', 'r 3', 'G5+n:B4 3', 'r 1,D5+n:F#4 1,F#5t1+n:A4 1', 'G5+n:B4 3', 'r 2,E5t2+n:G4 1', 'E5+n:C5 1,D5v1+n:B4 1,C5+n:A4 1'),
          bars('r 3', 'r 1,f:A4_ 1,r 1', 'r 1,f:D5_ 1,r 1', 'r 1,f:C5_ 1,r 1', 'r 3', 'r 1,f:B4_ 1,r 1', 'r 1,f:E5_ 1,r 1', 'r 1,f:D5_ 1,r 1', 'r 1,f:A4_ 1,r 1', 'r 3', 'r 3', 'r 1,f:D5_ 1,f:B4_ 1', 'r 3', 'r 1,f:D5_ 1,f:B4_ 1', 'r 3', 'r 3')],
        two: WHEEL_TWO,
        band: ['=G5_ 2.5,r .5|r 3|r 3|r 3|r 3|D5_ 3|-E5_ 3|-F#5_ 3|-D5_ 2.5,r .5|G5 .5,-B4 .5,-G5 .5,-D5 1.5|r .5,G5_ .5,-B4_ .5,-G5_ .5,-D5_ 1|=D5_ 3|=D5_ 1.5,r 1.5|D5 3|-E5 3|=E5 2.5,r .5',
          'r 1,A3h 1,G3h 1|r 1,D4h 1,D4h_ 1|r 1,G3h 1,A3h_ 1|r 1,G3h_ 1,G3h_ 1|r 1,G3h_ 1,A3h_ 1|r 1,G3h_ 1,G3h_ 1|r 3|r 3|r 3|r 3|r 3|r 1,G3h_ 1,G3h_ 1|r 1,D4h_ 1,D4h_ 1|r 1,G3h 1,G3h 1|r 1,G3h 1,G3h 1|r 1,G3h 1,A3h 1',
          'G2p 3|A2p 3|B2p_ 3|C3p 3|A2p 3|B2p_ 3|C3p_ 3|D3p_ 3|D3p_ 3|G2p 3|r 3|G2p 3|A2p 3|B2p 3|C3_ 3|A2_ 3'] },
      { name: 'mugs', bpm: 166, mark: 'mf',      // two steps, all together, and up: one chord. Three times, each a little higher and longer; then all drink, and the mugs come down on the table
        one: 'B4+n:G4 1,C5+n:A4 1,G5+n:D5+f:B4 3,C5+n:A4 1,D5+n:B4 1,A5+n:F#5+f:D5 3|D5+n:B4 1,E5+n:C5 1,B5+n:G5+f:D5 2,n:*B5 2,>13-1 2,r 1.5,f:D5 .5',
        two: 'B3! 1,C4! 1,G3+D4+G4! 3,C4! 1,D4! 1,D4+F#4+A4! 3|D4! 1,E4! 1,G3+D4+B4! 4,r 4',
        band: ['r 2,G5 3,r 2,A5< 3|r 2,B5! 2,-D6 .5,-B5 .5,-D6 1,r 4', 'B3 1,C4 1,D3+G3+D4 1,G3+D4x 1,G3+D4x 1,C4! 1,D4! 1,D3+A3+D4 1,D3+D4x 1,D3+D4x 1|D4! 1,E4! 1,D3+G3+D4! 1,G3+D4x 1,G3+D4x 1,G3+D4x 1,r 1,D3x! 1,E3x! 1,F#3x! 1',
          'B2p 1,C3_ 1,G2_+D3_ 3,C3 1,D3 1,D2+A2_ 3|D3! 1,E3! 1,G2!+D3! 4,r 1,D2x! 1,E2x! 1,F#2x! 1'] },
      { name: 'everybody', bpm: 166, mark: 'f', one: bars(twice(L1), twice(D2), twice(L3), STAIRS), two: LAST_TWO,
        band: ['G5< 4,-D5 1,-F#5 1,-G5< 3,-E5 .7,r .3|E5< 4,-B4 1,-D5 1,-E5< 3,-D5 .7,r .3|D5< 4,-A4 1,-E5 1,-A5< 2,-B5< 2|-G5< 4,-D5 1,-E5 1,-D5 2,G5< 2',
          'G3! 1,A3h 1,G3h 1,D3! 1,D3+D4x! 1,D3+D4x! 1,G3! 1,A3h 1,G3! 1,G3x! 1|A3! 1,G3h 1,A3h 1,G3! 1,G3+D4x! 1,G3+D4x! 1,A3! 1,G3h 1,D3! 1,D3+D4x! 1|D3! 1,G3h 1,D4h 1,A3! 1,A3x! 1,A3x! 1,D3! 1,A3h 1,G3! 1,G3x! 1|G3! 1,G3h 1,G3h 1,G3! 1,D4h 1,G3h 1,D3! 1,A3h 1,G3! 1,G3+D4x! 1',
          'G2x 1,r 2,A2x 1,r 2,B2x_ 1,r 1,C3x 1,r 1|A2x 1,r 2,B2x_ 1,r 2,C3x 1,r 1,D3x 1,r 1|B2x_ 1,r 2,C3x 1,r 2,D3x 1,r 1,E3x 1,r 1|G2x 1,r 2,C3x 1,r 2,D3x 1,r 1,G2x 1,r 1'] },
      { name: 'home', bpm: 166,      // the figure and the stairs, broader and broader; the blows as chords, the last two short
        one: bars('B4t1+n:G4 1,C5+n:A4 1,B4+n:G4 1,F#5t1+n:D5+f:A4 2.5,f:D5 .5,B4+n:G4 1,C5+n:A4 1,G5+n:D5+f:B4 2', STAIRS, 'G4/B4/D5 3,A4/C5/E5 3,F#5+n:D5+f:A4 2,G5+n:D5+f:B4 2'),
        two: bars('G3! 1,C4+E4 1,B3+D4 1,A3! 1,D4+F#4 1,D4+F#4 1,D3! 1,A3+C4 1,G3! 1,B3+D4 1', 'B3! 1,C4+E4 1,D4+G4 1,C4! 1,A3+D4 1,C4+E4 1,D3! 1,A3+C4 1,G3! 1,B3+D4 1', 'G3+D4! 1,B3+D4 1,B3+D4 1,C4+E4! 1,C4+E4 1,C4+E4 1,D4+A4! 2,D4+G4! 2'),
        band: ['r 3,D5 3,-D5 2,-G5 1.5,r .5|D5 3,-E5 3,-F#5 2,-G5 1.5,r .5|D5 3,-E5 2.5,r .5,F#5!. 2,G5!. 2',
          'G3! 1,A3h 1,G3h 1,D3! 1,D3+D4x! 1,D3+D4x! 1,D3! 1,A3h 1,G3! 1,G3+D4x! 1|G3! 1,G3h 1,G3h 1,G3! 1,D4h 1,G3h 1,D3! 1,A3h 1,G3! 1,G3+D4x! 1|G3+D4! 1,G3+D4x 1,G3+D4x 1,G3! 1,G3x 1,G3x 1,D3+A3+D4x! 2,D3+G3+D4x! 2',
          'G2 3,A2 3,D2 2,G2 2|B2_ 3,C3 3,D3 2,G2 2|G2! 3,C3! 3,D2x! .5,r 1.5,G2x! .5,r 1.5'] },
      { name: 'ring', bpm: 166, bar: 5, one: 'r 1,n:G4° 1,n:A4° 1,n:B4° 2', two: 'r 5', band: ['r 5', 'r 5', 'r 5'] },
    ],
  }), { barrel: [[0, 150], [20, 162]], dance: [[0, 163]], again: [[0, 163], [10, 160], [30, 124]], wheel: [[0, 116], [12, 108], [24, 100], [30, 94], [33, 96], [48, 134]], mugs: [[0, 140], [10, 134], [15, 136], [20, 150]], everybody: [[0, 153], [8, 164], [34, 164], [40, 159]], home: [[0, 158], [10, 142], [20, 124], [30, 106]], ring: [[0, 88]] },
  [['again', 14], ['wheel', 33, 'p'], ['mugs', 0], ['mugs', 10, 'ff']]);
},
};
