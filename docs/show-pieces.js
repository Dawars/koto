// Made by ../scores/bundle.mjs from the files in ../scores/show/. Change those and run it again, not this file.
export const PIECES = {
'amadare': function ({ piece: build, phrased, bend, strings, flute, bars, rests }) {
  const piece = score => phrased(build(score), {
    grips: [{ '3/1': 7, '4/2': 8, '10/8': 13, '11/9': 3, '9/7': 12 }, { '5/3': 9, '6/4': 10, '10/8': 2 }],
    sway: [4.4, 13], breath: [210, 18],
    arcs: { eaves: [-1, .3, .8, -1.3], drops: [.4, -.4, 1, -.8, .7, -.2, 1.25, -.6], between: [.4, .7, -.2, -.8, .4, 1.8, .6, -1.2], downpour: [0, .2, .6, .85, 1.2, 1.6, 1.9, -.5], 'one drop': [1.1, -.5], sun: [-.2, .3, 1, 1.4, .6, .1, 1.25, -.8], 'last drops': [.35, -.3, .15, -.6, -1, -1.7, -2.4] },
    under: { 'between 1': -.9, 'between 2': -.9, 'between 6': -2.3, 'one drop 1': -2.6, 'one drop 2': -.8, 'last drops 4': -1 }, solo: { 'between 6': 2 }, balance: { shakuhachi: { 'one drop 1': -1, 'last drops 3': -1.8, 'last drops 4': -2.2 } },
    tone(n, at) { if (at === 'one drop 1') n.v *= .85; if (at === 'last drops 3') n.swell = .75; },      // the last single drops hang in the air
  });
  const ONE = strings('G3 A3 C4 D4 E4 F4 G4 A4 C5 D5 E5 G5 A5'), TWO = strings('D3 F3 G3 A3 C4 D4 E4 F4 G4 A4 C5 D5 E5');
  const on = (text, how = '', unit = .5) => text.split('|').map(b => b.trim().split(/\s+/).map(x => x === '.' ? `r ${unit}` : `${x}${how} ${unit}`).join(',')).join('|');

  const HI = 'D5 . . C5 . . A4 . | . D5 . . C5 . G4 .', TO = '. A4 . . G4 . . F4 | . . G4 . . A4 . F4';
  const under = text => on(text.split(' ').map(x => /[A-G]/.test(x) ? x + (x.startsWith('n:') ? 'p_' : 'p-') : x).join(' '));
  const FROM_D = under('D5 n:A4 . C5 n:G4 . A4 n:F4 | . D5 n:G4 . C5 n:A4 G4 n:F4'), FROM_C = under('C5 n:G4 . A4 n:F4 . G4 n:D4 | . C5 n:F4 . A4 n:G4 F4 n:D4'), FROM_A = under('A4 n:F4 . G4 n:D4 . F4 n:C4 | . A4 n:D4 . G4 n:F4 D4 n:C4'), LOW = on('C4p n:G3p . A3p n:F3p . G3p n:D3p | . C4p n:F3p . A3p n:G3p F3p .');

  const p = piece({
    id: 'amadare', title: 'Amadare', scene: 'rain', both: true, even: true, expressed: true, strings: ONE, second: TWO, taste: [1, 0, 8], players: [flute(.68)],
    sections: [
      { name: 'eaves', bpm: 96, mark: 'mp', lead: '1/2 1 12 12', place: ['0', '1'], one: bars('D5 3.5,r .5', 'r .5,n:C5°_ 1.5,A4w 2', on(HI)),
        two: [bars('r 1,n:D5°_ 2.5,C5 .5', 'r 3,n:A4°_ 1', on(TO)), 'r 4|r 4|n:D3_ 4|n:G3_ 4'], band: ['r 4|r 4|A4_^< 4|=A4_> 3,r 1'] },
      { name: 'drops', bpm: 96, mark: 'mf', lead: '1 1 2 2 2 2 1 1',
        one: bars(on('D5t3 n:A4 . C5t2 n:G4 . A4t3 n:F4 | . D5t3 n:G4 . C5t2 n:A4 G4 n:F4'), on('. C4- n:A3- . D4- f:C4- . . | F4- n:D4- C4- . D4- . A3- f:G3-'), on('G3 . C4+f:G3 . . A3 . . | G3 . . C4+f:G3 . . . .'), 'C5+f:C4 1.5,F4t2 1.5,n:G4 .5,A4+f:A3 .5|r 1.5,G4t2!+f:G3 1,D4w! 1.5'),
        two: [bars(on('n:D3 . D4 . . C4 . . | A3 . . G3 . . . .'), 'D5+f:D4 1.5,G4t2+f:G3 1.5,n:A4 .5,C5 .5|r 1.5,A4t3+f:A3 1,G4w+f:G3 1.5', on('C5 n:G4 . A4t3 n:F4 . G4t2 n:D4 | . C5 n:F4 . A4t3 n:G4 F4 n:D4'), on('. C4- n:A3- . C4- f:G3- . . | F4- n:C4- A3- . C4- . G3- .')), bars(rests(2, 4), 'r 4|n:A3_ 4', rests(2, 4), 'n:F3_ 4|f:D3_ 4')],
        band: ['r 4|r 2,A4_^ 2|=A4_ 2,-G4_ 2|r 4|r 2,C5_^ 2|=C5_ 2,-A4_ 1.5,r .5|r 1,D5_^< 3|=D5_> 2,-A4_ 1.5,r .5'] },
      { name: 'between', place: ['.85 .8 .25 .15 .85 .8 .25 0', '.25 .15 .85 .8 .25 .15 .85 .8'], bpm: 96, mark: 'mp', lead: '2 2 1 1 2 2 1 1',
        one: bars(FROM_D, 'D4!+f:A3 2,F4^2~@.5! 2|C5w!+n:F4 2,C4! 2', FROM_C, 'F4t2!+f:A3 3,G4t2!+f:D4 1|D5w!+n:A4 3,>6-10 1'),
        two: [bars('F3! 2,C4t2!+f:G3 2|G4^2~@.5!+n:D4 2,G3! 2', FROM_A, 'G3! 2,D4t3!+f:A3 2|A4! 4', LOW), bars(rests(2, 4), 'n:D4_ 4|n:A3_ 4', 'r 4|n:*A3 3.5,r .5', rests(2, 4))],
        band: ['r 2,C5_^ 2|=C5_ 2.5,-D5_ 1,r .5|r 2,A4_^< 2|=A4_ 2,-G4_ 1.5,r .5|r 2,D5_^ 2|=D5_ 1,-C5_< 3|=C5_> 2,r 2|r 1,A4_^ 3'] },
      { name: 'downpour', bpm: 96, mark: 'mp', lead: '12 12 1 2 12 12 12 12', place: ['0 0 0 .6 -1 0', null],
        one: [bars(on('D4 . . C4 . . A3 . | . D4 . . C4 . G3 .', 'p'), on('D5 f:A4 . G4 f:D5 . A4 f:D5 . C5 f:D5 . D5 f:C5 n:A4 f:G4', '', .25), on('. . D4 . . C4 . . A3 . . G3 . . n:C4 .', '-', .25), on('D5 . n:D4 . D5 . n:A4 . A3 . n:D5 . D5 . n:A4 .', '', .25), on('D5 f:A4 . D5 f:A4 . D5 f:G4 .', '', .25) + ',D5^1~@.5 1.75', on('. A4 . . G4 . . F4 . . G4 . . A4 . f:F4', '', .25), 'D5^2~@.5 1.5,C5 1.5,A4 1'),
          bars('r 1,n:D5_ .25,f:A4_ .25,r 2.5', 'n:D5_ .25,f:G4_ .25,r 3.5', rests(3, 4), 'r 2.5,f:G4_ .25,r .5,f:C5_ .25,f:A4_ .25,f:C5_ .25', rests(2, 4))],
        two: [bars(on('. A3 . . G3 . . F3 | . . G3 . . A3 . F3', 'p'), on('. . F4 . . C4 . . A3 . . G3 . . n:F3 .', '-', .25), on('C5 f:A4 . F4 f:C5 . G4 f:C5 . A4 f:C5 . C5 f:A4 n:G4 f:F4', '', .25), on('. n:A4 . G4 . n:C4 . D5 . n:C5 . G3 . n:C5 . f:C5', '', .25), 'D4 2,F4 1,A4 1', on('D5+f:D4 . . C5+f:C4 . . A4+f:A3 . . D5+f:D4 . . C5+f:C4 . n:G4 .', '', .25), 'r .5,A4t3 1.5,G4t2 1.5,F4 .5'),
          bars('n:D3_ 2.5,n:C5_ .25,f:G4_ .25,r 1', 'f:G3_ 1.5,n:D5_ .25,f:A4_ .25,r 2', rests(3, 4), 'n:*A3 1.5,r .5,n:*C4 .75,r .25,n:*F4 1', 'r 2,f:G3_ 2', 'n:G3_ 4')],
        band: ['r 4|r 4|A4_< 4|-C5_< 4|-D5_ 1,-A5_< 3|=A5_> 1.5,r 2.5|r 4|r 4'] },
      { name: 'one drop', bpm: 96, mark: 'p', lead: '12 2', place: ['1', '1'], one: ['C5 1,r .5,n:A4°_ .5,G4 1,r .5,n:F4°_ .5|r 3,n:F4°_ 1'], two: ['r .5,n:C5°_ .5,A4t3 1,r .5,n:G4°_ .5,F4 1|r 1,F4v1 3', 'n:F3_ 4|r 4'], band: ['C5_ 4|=C5_> 3,r 1'] },
      { name: 'sun', place: ['.6>.3 .25 .8 .8 .25 .2 .1 0', '.6>.3 .25 .25 0 .25 .2 .1 0'], bpm: 96, mark: 'mf', lead: '12 12 2 2 12 12 12 12',
        one: [bars('E5!+n:E4 1.5,A4t3+f:A3 1.5,n:C5 .5,D5 .5|r 1.5,C5t2+f:C4 1,A4w 1.5', on('. D4- n:C4- . E4- f:D4- . . | E5- n:D5- C5- . E4- . D4- f:C4-'), 'E5!+n:C5 1.5,A4t3 1.5,n:C5 .5,D5 .5|r 1.5,G5! 2.5', 'D5t2+f:D4 1,C5v1 1,A4+f:A3 1,G4t2 1|C5w+n:G4 4'), bars(rests(5, 4), 'r 1.5,n:*G4 2.5', rests(2, 4))],
        two: [bars('G3/C4/G4! 1.5,E4t3+f:A3 1.5,n:G4 .5,A4 .5|r 1.5,G4t2+f:C4 1,E4w 1.5', 'D5 1.5,G4t2 1.5,n:A4 .5,C5 .5|r 1.5,A4t3+f:A3 1,G4^2~@.5+f:G3 1.5', 'E4! 1.5,A3 .5,f:G3_ 1,C4 .5,n:D4 .5|>9-13 1,r 1,C4- 1,A3- 1', 'D3+n:A3 1,F3+f:C4 1,A3+f:E4 1,G3+n:D4 1|C4t2+f:G3 1,G4- 1,E4- 1,>13-9 1'), bars('r 2,f:C4_ 2|n:A3_ 2,f:A3_ 2', 'n:G4_ 4|n:C4_ 4', rests(4, 4))],
        band: ['r 2,C5_^< 2|=C5_> 1.5,r 2.5|r 1.5,D5_^ 2.5|-E5_ 3,r 1|r 1,C5_^< 3|=C5_ 1.5,-E5_ 2.5|r 4|E5_> 3,r 1'] },
      { name: 'last drops', bpm: 96, mark: 'mf', lead: '12 12 12 12 12 12 12', place: ['0 0 0 0 .5 .8 1', '0 0 0 0 .5 .8 1'],
        one: bars(on('A5-+f:A4 n:E5- . G5 n:D5- . E5- n:C5- | . A5-+f:A4 n:D5- . G5 n:E5- D5- n:C5-'), 'A4w!+n:A3 3,C5t2!+f:G4 1|G4^2~@.5!+n:D4 2,G3! 2', 'G4t2 2,D4w+f:A3 2', 'G3/C4/E4/G4/C5! 3,n:C5°_ 1', 'r 2,E5p 2'),
        two: bars('C4! 2,G4t2!+f:D4 2|D5!+f:G4 2,D4w!+f:G3 2', under('. n:E4 . G4 n:D4 . E4 n:C4 | . A4 n:D4 . G4 n:E4 D4 n:C4'), 'r 1,E4t3 2,G3 1', 'C4!+n:G3 4', 'r .5,n:G4°_ 3.5'),
        band: ['r 1.5,C5_^ 2.5|=C5_ 1,-D5_ 3|r 1,E5_^ 3|=E5_ 2,-D5_ 1.5,r .5|r 4|G4_> 3,r 1|r 4'] },
    ],
  });
  const last = p.starts.at(-1).t - .02, song = p.starts.find(s => s.name === 'between').t - .02, pour = p.starts.find(s => s.name === 'downpour').t - .02;
  for (const n of [...p.notes, ...p.second.notes]) { if (n.tech === 'tremolo') n.v = n.t < pour ? .42 : .36; if (n.tech === 'slide') n.v = .34; if (n.bare && n.g < .4 && (n.t > last || n.t > song && n.t < pour)) n.v = (n.low ? .26 : .3) * (n.t > last ? 1.4 : 1); }
  return bend(p, { eaves: [[0, 80], [16, 86]], drops: [[0, 86], [32, 88]], between: [[0, 88], [24, 90], [32, 90]], downpour: [[0, 90], [16, 96], [26, 96], [32, 86]], 'one drop': [[0, 85], [8, 76]], sun: [[0, 76], [12, 84], [24, 88], [32, 85]], 'last drops': [[0, 85], [8, 78], [16, 66], [20, 58], [28, 54]] },
    [['eaves', 8], ['drops', 4], ['drops', 12, 'f'], ['drops', 16], ['drops', 25, 'mp'], ['between', 0, 'p'], ['between', 18, 'mf'], ['between', 25], ['between', 30, 'p'], ['downpour', 6], ['downpour', 16, 'mf'], ['downpour', 22, 'f'], ['downpour', 27], ['one drop', 4], ['sun', 0, 'mp'], ['sun', 4, 'f'], ['sun', 8, 'mf'], ['sun', 18, 'f'], ['sun', 27], ['last drops', 8], ['last drops', 16, 'mp'], ['last drops', 18], ['last drops', 20, 'mf'], ['last drops', 22], ['last drops', 26, 'mp']]);
},
'buranko': function ({ piece: build, phrased, bend, strings, flute }) {
  const piece = score => phrased(build(score), {
    grips: [{ '8/6': 1, '10/10': 5, '6/5': 10, '6/4': 9, '10/8': 3, '8/7': 2 }, { '6/4': 11, '3/1': 8, '9/7': 2, '12/10': 5, '4/2': 9, '7/5': 12 }],
    sway: [4.1, 16], breath: [215, 22],
    arcs: { push: [0, .8, .2, -.7], call: [0, .9, .3, -.5, .1, 1, .25, -.8], 'in step': [0, .7, .15, -.55, .1, .9, .35, -.6], together: [.25, .9, .1, -.3, .5, 1.1, .5, -.8], home: [.1, -.2, -.7, -1], light: [-.9] },
    under: { 'light 1': -1.8 }, balance: { shakuhachi: { 'windows 6': -1.2, 'windows 7': -1.3 } }, shape: (part, k, beat, along) => part === 'in step' ? .85 * Math.sin(2 * Math.PI * (beat-.2)) : 0,
  });
  const six = (text, bar = 6) => { const w = text.split(/\s+/).filter(x => x && x !== '|' && x !== ':'); if (w.length % bar) throw new Error(`${w.length} eighths do not fill bars of ${bar}: ${text.trim().slice(0, 50)}`);
    return Array.from({ length: w.length / bar }, (_, b) => { const out = []; for (const x of w.slice(bar * b, bar * b + bar)) if (x === '.' && out.length) out.at(-1)[1] += .5; else if (x.includes('&')) out.push(...x.split('&').map(y => [y, .25])); else out.push([x === '.' || x === '-' ? 'r' : x, .5]); return out.map(([x, d]) => { const [, note, hold] = /^(.+)=([\d.]+)$/.exec(x) ?? [0, x === '-' ? 'r' : x]; return `${note} ${d}${hold ? ` ${hold}` : ''}`; }).join(','); }).join('|'); };
  const HER = strings('F#3 G3 B3 C#4 D4 F#4 G4 B4 C#5 D5 F#5 G5 B5'), OTHER = strings('D3 E3 F#3 G3 A3 B3 C#4 D4 E4 F#4 G4 A4 B4');
  const low = six(`F#3! . . : n:B4 F#4^1~@.5=2 . . . . . : n:B4 F#4 . n:D4 C#4^1~ . . : n:B4 F#4 . n:D4 C#4w . .
    : n:B3 F#3! . n:D4 C#4! . . : n:B3 F#3! . n:D4 C#4^1~@.75=1.5 . . : n:B3 F#3! . . . . . : n:C#4 F#3! . n:D4 B3t2! . . : n:B3 F#3 . n:D4 C#4^1~ . . : n:B3 G3 . n:D4 B3t2 . . : n:C#4 F#3 . n:D4 B3w .`).split('|');
  const high = six('- : n:B5- G5- . n:D5- C#5- . . : n:F#5- C#5- . n:D5- B4- . . : n:B5- F#5- . . . . . : n:B5- F#5- . n:D5- C#5^1~ . . : n:B5! F#5! . n:F#5 D5 . . : n:B5- G5- . n:D5- B4- . . : n:B5- F#5- . n:D5- n:C#5-');
  return bend(piece({
    id: 'buranko', title: 'Hitori buranko', scene: 'playground', both: true, even: true, expressed: true, bar: 3, strings: HER, second: OTHER,
    taste: [1, 0, 11.9], players: [flute(.72)],
    sections: [
      { name: 'push', bpm: 99, mark: 'mp', lead: '2 2 2 2', place: [null, '-1'], one: six('- . . . . . | - . . . . . | - . . . . . | F#3! . . C#4! . .'), two: low.slice(0, 4).join('|') },
      { name: 'call', bpm: 99, lead: '1 1 1 1 12 12 12 12', place: [null, '-1 -1 -1 -1 -1 -1 0'],
        one: [six('F#4 . n:G4 D5w . . | - . n:C#5 F#4 . . | F#4 . n:G4 D5w . . | - . n:B4 C#5^1~ . . | D5 . n:F#5 G5 . . | - . n:F#5 D5 . . | G4t1 . B4 . D5 . | C#5 . . F#4w . .'), six('- . . . . . | f:F#3_ . . . . . | f:F#3_ . . . . . | f:F#3_ . . . . . | f:G3_ . . f:D4_ . . | f:B3_ . . . . . | - . . . f:D4_ . | - . . . . .')],
        two: low.slice(4).join('|'), band: [six('- . . . . . | - . . . . . | - . . B4_> . . | - . . . . . | - . . B4_> . - | - . . . . . | - . . . . . | - . . . D5^_> .')] },
      { name: 'again', bpm: 99, lead: '2 2 2 2 12 12 2 2', place: ['-1 -1 -1 -1 0 0 -1', null],
        one: high,
        two: six('F#3! . n:G3! D4w!+f:D3 . . | - . n:C#4! F#3! . . | B3t2! . n:C#4 F#4!+f:F#3 . . | - . n:D4! G3w!+f:D3 . . | D4+f:G3 . n:F#4 G4+f:G3 . . | - . n:F#4 D4t1+f:D3 . . | G3! . B3t2! . D4! . | F#4w+f:B3 . . . . .'), band: [six('- . . . . . | - . . . B4^_> . | - . . D5_ . . | - . . . . . | B4_ . . . . - | - . . . . . | B4_ . . . . . | =B4 . . . - .')] },
      { name: 'five', bpm: 99, lead: '1 12 12 12 12 12 12 12', place: ['1 1 1 1 0 0 1', '1.5 1.5 1.5 1.5 1 1 0'],
        one: [six('F#4+n:F#3 . . . G4+n:G3 . | D5w+n:D4 . . . . . | - . . . C#5+n:C#4 . | F#4w+n:F#3 . . . . . | F#4 . n:G4 D5 . . | - . n:C#5 F#4 . . | - . . B4t2 . n:C#5 | F#5 . . . . .'), six('- . . f:B3_ . . | - . . f:B3_ . . | - . . f:B3_ . . | - . . f:B3_ . . | - . . . . . | - . . . . . | - . . . . . | - . . . . .')],
        two: six('- . . . . . | F#3 . . . G3 . | D4w . . . . . | - . . . C#4 . | F#3! . . F#3! . n:G3! | D4! . . . . n:C#4! | B3t2+f:G3 . n:C#4 F#4+f:B3 . . | - . n:D4 G3w+f:D3 . .'), band: [six('B4_ . . . . . | =B4w . . . . . | =B4> . . . - . | - . . . . . | - . . . . . | - . . . B4^_ . | - . . . . . | - . . . . .')] },
      { name: 'windows', bpm: 99, lead: '1 1 2 2 2 1 12 12',
        one: six('D5t1 . n:F#5 D5 . n:C#5 | D5 . n:F#5 G5 . . | D5- . n:B4_ F#5- f:C#5_ . | - . n:C#5_ F#5- . n:D5_ | B4- . n:D5_ F#5- f:D5_ . | D5 . n:F#5 B5 . . | G5+f:B4 . n:F#5 D5+f:F#4 . . | D5t1+f:F#4 f:D5- n:C#5 B4w+f:F#4 . .'),
        two: six('B3- f:F#3_ n:D4_ F#4- f:D4_ . | G3- f:D3_ n:B3_ D4- . n:G4 | F#4 . n:D4 C#4 . n:B3 | C#4^1~ . . . . . | D4t1 . n:F#4 D4 . n:C#4 | G3- f:D3_ n:B3_ D4- f:B3_ . | G4+f:G3 . n:F#4 D4+f:D3 . . | D4t1 f:D4- n:C#4 B3w+f:F#3 . f:B3_&f:F#3_'),
        band: [six('B4_ . . . . . | =B4w> . . . . - | - . . . . . | - . . . . . | - . . B4_ . . | =B4w . . . . - | B4 . . . . . | -F#4> . . - . .')] },
      { name: 'train', bpm: 99, lead: '1 1 2 2 - 2', place: ['0 0 -1', '-1 -1 0'],
        one: [six('F#4 . n:G4 D5 . . | - . n:C#5 F#4 . . | D5- . n:F#5-&f:B4_ B4- . n:F#5-&f:D5_ | F#5- . n:D5_ B4- . n:D5_ | D5 . . B4 . . | D5- . . . . .'), six('- . . n:*D5 . . | - . . . . . | - . . . . . | - . . . . . | - . . . . . | - . . . . .')],
        two: six('D3!+n:D4 . n:B3&f:G3_ G3!+n:D4 . n:B3&f:F#3_ | F#3!+n:C#4 . n:C#4&f:F#3_ F#3!+n:C#4 . n:C#4&f:B3_ | B3t2! . n:C#4! F#4!+f:F#3 . . | - . n:D4! G4!+f:G3 . . | - . . . . . | - . . n:B4 F#4^1~@.5=2 .'),
        band: [six('- . . . . . | - . . . . . | - . . . . . | - . . . . . | G4_ . . /F#4_> . - | - . . . . .')] },
      { name: 'dark', bpm: 99, mark: 'p', lead: '1 1 2 2 1 2', place: ['1', '1 1 0 0 1 0'],
        one: six('F#3 . G3 D4v1 . . | - . C#4 F#3 . . | F#3- . . . . . | G3- . . . . . | F#4 . G4 D5w . . | - . . . . .'),
        two: six('- . . . . . | - . . . . . | - . . F#3p G3p D4p | - . . B3p C#4p F#4p | - . . . . . | A4 . E4w+n:E3 . . .') },
      { name: 'in step', place: ['.2 .4 .85 .4 .35 .25 .15 0', '1.2 .6 .1 .45 .35 .25 .15 0'], bpm: 99, mark: 'p', lead: '1 12 2 12 12 12 12 12',
        one: six('F#4 . G4 D5w . . | - . C#5 F#4t1 . . | - . . . . n:B5 | F#5 . n:D5 C#5w . . | D5+f:D4 . n:F#5 G5+f:B4 . . | - . n:F#5 D5w+f:D4 . . | G4t2+f:G3 . B4+f:B3 . D5+f:D4 . | C#5+f:C#4 . . >1-13 . .'),
        two: six('- . . . . A4 | E4+f:E3 . C#4 B3 . . | F#3! . n:G3! D4w! . . | - . n:B3! C#4^1~! . n:D4 | A3+f:D3 . n:F#4 E4+f:E3 . n:A4 | E4w+f:E3 . n:C#4 B3+f:G3 . n:E4 | B3t2+f:E3 . n:G3 F#3 . n:A4 | E4w+f:A3 . n:C#4 B3 . .'),
        band: [six('- . . . . . | - . . . . . | - . . . . . | - . . . A4^_ . | =A4 . . . . . | =A4w . . . . - | E5_< . . . . . | =E5 . . . . -')] },
      { name: 'together', place: ['0 .2 .35 .6 .4 .25 .1 0', '.6 .35 .2 0 .4 .25 .1 0'], bpm: 99, mark: 'f', lead: '12 12 12 12 12 12 12 12',
        one: six('F#4+f:D4 f:F#4- n:G4 D5w+f:F#4 . . | - . n:C#5 F#4t1+f:C#4 f:F#4- . | F#4+f:D4 f:F#4- n:G4 D5+f:B4 . n:F#5 | C#5 . n:B4 C#5t1+f:C#4 f:C#5- . | D5+f:B4 f:D5- n:F#5 G5 . n:G5 | F#5 . n:F#5 D5w+f:F#4 . . | G4t2 . B4+f:G4 . D5+f:B4 . | C#5w+f:C#4 . . . . .'),
        two: six('F#3!+n:D3 . n:G3! D4! f:D4- n:A4 | E4!+f:C#4 f:E4- n:C#4 F#3! . . | F#3!+n:B3 . n:G3! D4! f:D4- n:A4 | E4!+n:A3 f:E4- n:B3 C#4! . . | D4+n:G3 . n:F#4 G4 f:G4- n:B4 | A4+n:F#4 f:A4- n:F#4 D4t1 . . | G3!+n:E3 . B3t2! . D4! . | C#4+n:A3 . . >13-1 . .'),
        band: [six('F#5 . . . . . | -E5 . . . . . | -D5 . . . . . | -C#5 . . . . - | B4 . . . . . | -A4 . . . . . | -G4 . . . . . | -A4> . . . . -')] },
      { name: 'home', bpm: 99, mark: 'mf', lead: '12 12 12 12',
        one: six('F#4+f:D4 . n:G4 D5w+f:F#4 . . | - . n:C#5 F#4t1+f:C#4 . . | G4^2 . . B4 . D5 | C#5w . . . . .'),
        two: six('F#3+n:D3 . n:G3 D4 . n:A4 | E4w+f:E3 . n:C#4 F#3 . . | E3+f:B3 . . F#3 . G3 | A4+n:A3 . . E4 . C#4'), band: [six('B4_ . . . . . | =B4w . . . . - | - . . . . . | - . . . . .')] },
      { name: 'light', place: ['0>1.3', '0>1.3'], bpm: 99, mark: 'mf', bar: 8, lead: '12',
        one: six('B3/F#4/B4! . . D5^1@.5 . . . . . . . . . . . .', 16),
        two: six('F#3/B3! . . . . B4 F#4t1 . . . . B4 F#4 . . .', 16),
        band: [six('F#4> . . - . . . . . . . . . . . .', 16)] },
    ],
  }), { push: [[0, 90], [12, 94]], call: [[0, 94], [24, 95]], again: [[0, 95], [15, 96], [24, 95]], five: [[0, 95], [12, 93], [24, 94]], windows: [[0, 94], [15, 98], [24, 96]], train: [[0, 97], [6, 98], [12, 94], [18, 86]], dark: [[0, 84], [6, 80], [12, 76], [18, 76]], 'in step': [[0, 79], [12, 91], [24, 96]], together: [[0, 97], [12, 98], [24, 96]], home: [[0, 95], [6, 89], [9, 83], [12, 76]], light: [[0, 74], [3, 67], [8, 61]] },
    [['again', 3], ['again', 12, 'mf'], ['again', 18, 'mf'], ['five', 21], ['windows', 0, 'mp'], ['windows', 15, 'mf'], ['windows', 20, 'mf'], ['train', 0, 'mf'], ['train', 3, 'f'], ['train', 7, 'f'], ['train', 15, 'p'], ['dark', 14.9, 'mp'], ['in step', 0], ['in step', 12, 'mp'], ['in step', 18, 'mf'], ['in step', 22.5, 'f'], ['together', 20], ['home', 3], ['home', 9, 'mp'], ['light', 1, 'mf'], ['light', 6, 'pp']]);
},
'chiru-momiji': function ({ piece: build, phrased, bend, strings, bars, rests, up, flute }) {
  const piece = score => phrased(build(score), {
    grips: [{ '7/5': 10, '11/9': 4, '7/6': 1, '12/10': 5, '13/13': 8 }, { '4/2': 8, '3/1': 7 }],
    sway: [3.95, 15], breath: [195, 21],
    arcs: { leaf: [.3, .8, .2, -.6, .4, 1.1, -1.2], 'after leaf': [-.6, .6, 1, .15, -.6, .9, .1, 1.25, -.9], cloth: [.5, -.2, .9, -.4, 1.2, -1.1], gust: [-.2, 1.8, .1], float: [.5, -.4, .6, -.7, .35, -.8, -1.4], 'all the leaves': [0, .5, 1, .35, 1.2, .8, 1.5, .2], water: [.2, -.6, -1, -1.4, -2.3] },
    trim: { shakuhachi: 1.4 }, shape: (part, k, beat, along) => part === 'float' || part === 'leaf' ? (k ? -.65 : .25) : 0, quicker: part => part === 'gust' ? .85 : 0,
  });
  const ONE = strings('D#3 G3 G#3 C4 D4 D#4 G4 A4 C5 D5 D#5 G5 A5'), TWO = strings('D3 F3 G3 G#3 A3 C4 D4 D#4 G4 A4 C5 D5 G5');

  const LEAF = 'r .5,D5 .5,G5+n:G4 1,D#5 .5,C5 .5', TURNS = 'r .5,C5 .5,D#5+n:G4 1,D5 .5,C5 .5', FALLS = 'r .5,A4 .5,D5t1+n:G4 1,C5 .5,A4 .5';
  const low = (line, bass) => up(line, -12).replace(/^r \.5/, bass ? `n:${bass}_ .5` : 'r .5'), LOW = bass => low(LEAF, bass).replace('G4+n:G3', 'G4+n:C4').replace('C4 .5', 'C4t2 .5');
  const drop = (a, b, c, at = 1.25) => `r ${at},f:${a}_ .25,n:${b}_ .25,f:${c}_ .25${at < 2.25 ? `,r ${2.25 - at}` : ''}`, small = (...x) => drop(...x).replace(/n:(\S+)_/, '$1-'), four = (a, b, c, d) => `r 1,n:${a}_ .25,f:${b}_ .25,n:${c}_ .25,f:${d}_ .25,r 1`;
  const stir = line => line.replace(/(([A-G]#?\d)\S*) 1,/, '$1 .75,f:$2_ .25,');

  const p = piece({
    id: 'chiru-momiji', title: 'Chiru momiji', scene: 'autumn', both: true, even: true, expressed: true, bar: 3, strings: ONE, second: TWO, taste: [7, 12, 23.9], players: [flute(.7)], sections: [
      { name: 'fans', bpm: 82, mark: 'p', lead: '2 1', one: ['r 3|D5+n:G4 1,D5 1,r 1', 'r 2,n:D4° 1|r 3'], two: ['G4+n:G3 1,G4 1,r 1|r 3', 'r 3|r 2,n:G4° 1'], band: ['r 3|r 3'] },
      { name: 'leaf', bpm: 82, mark: 'mp', lead: '1 2 2 2 12 12 1', place: [null, '1'],
        one: [bars(LEAF, 'A4w+n:C4 3', 'r 1,C5- 1,n:D#5_ .5,f:C5_ .5', 'G4-+n:D#3 3', TURNS, 'A4+n:D4 .5,C5 1,D5w 1.5', FALLS), bars(rests(3, 3), small('D#5', 'C5', 'G4'), rests(3, 3))],
        two: [bars('G3- 1,D4_ 1,G4_ .5,f:C4_ .5', LOW('F3'), 'G#3^1~@1!+n:F3 3 2.3', low(TURNS), 'A3+n:D3 .5,C4 1,D4w 1.5', low(FALLS, 'F3'), 'G3 3'), bars(rests(6, 3), small('G4', 'D4', 'C4'))],
        band: ['r 3|r 3|r 3|r 3|F4_ 3|=F4_ 2.5,r .5|G4_ 2.5,r .5'] },
      { name: 'after leaf', bpm: 82, mark: 'mf', lead: '2 1 2 2 1 1 12 12 1', place: [null, '1'],
        one: [bars('G4w+n:D4 3', LEAF, 'A4w+n:C4 3', 'r 3', 'r .5,D4 .5,G4 1,C5^2@.5 1', 'D#5+n:C5 1.5,D5t1 .5,C5w 1', 'r 2,A4 .5,D5 .5', 'r .5,C5 .5,A4 .5,G4w 1.5', 'D5+n:G4 1,D5 1,r 1'), bars(small('D5', 'C5', 'A4'), 'r 3', small('G5', 'D#5', 'C5'), 'r 3', 'r 1.5,f:A4_ .5,r 1', rests(4, 3))],
        two: [bars(LOW('G3'), 'G#3w!+n:F3 3', LOW('F3').replace(/C4t2 .5$/, 'D4 .5'), 'C4 .5,A3 .5,G3 .5,D3! 1.5', 'G3- 1,D4- 1,G4- .5,f:D4_ .5', 'G#3- .5,f:C4_ .5,D#4- 1,C4- 1', low(FALLS, 'F3'), 'G3 1,f:D4_ 1,D3- 1', 'G3- 2,n:D4_ .5,f:C4_ .5'), bars('r 3', small('D#4', 'C4', 'G#3'), rests(7, 3))],
        band: ['r .5,D5_ 2.5|-C5_ 3|=C5_ 3|-A4_ 1.5,r .5,D5^_ 1|=D5 3|r 3|r 3|r 3|r 3'] },
      { name: 'light', place: ['.85 .85 .1 .2 .85 .85 .2 .4', '.1 .2 .85 .85 .1 .2 .2 .4'], bpm: 82, mark: 'mf', lead: '2 2 1 1 2 2 12 12',
        one: [bars('r 1,D5- .5,C5- .5,A4- 1', 'G4+n:G5 1,G4 1,n:G5_ .25,f:D#5_ .25,n:D5_ .5', 'C5w!+n:C4 2,A4! 1', 'G4^1~@1!+n:D#4 3 2.3', 'r 1,G5- .5,D5- .5,A4- 1', 'G4+n:D#5 1,G4 1,n:A4_ .5,f:C5_ .5', 'D5t1+n:G4 2,D5 1', 'D5 .5,D5 .5,>13-7 1.5,r .5'), bars(rests(3, 3), 'r 2,f:G3_ 1', rests(4, 3))],
        two: [bars('A3w!+n:F3 2,C4 1', 'D4^1~@1!+n:G3 3 2.3', 'F3- 1,D#4- .5,D4- .5,C4- 1', 'C5+n:C4 1,C5 1,n:D#4_ .25,f:D4_ .25,n:C4_ .5', 'A3w!+n:F3 2,D4 1', 'C4^2~@1! 3 2.3', 'G3- 1,D5 1.5,D5 .5', 'r .25,n:D5 .5,f:D5 .25,G4+n:G3 1,G4 1'), bars('r 3', 'r 2,f:D3_ 1', rests(3, 3), 'r 2,f:F3_ 1', rests(2, 3))],
        band: ['F5_ 3|=F5_ 2,r 1|F4_ 3|r 3|F5_ 3|=F5_ 2,r 1|G4_< 3|=G4_ 1,r 2'] },
      { name: 'cloth', place: ['1 .95 .3 .45 1 .3', '.3 .45 1 .95 .3 1'], bpm: 82, mark: 'p', lead: '2 2 1 1 2 1',
        one: ['C5p- 1.25,f:C5p- .25,C5p- 1.5|C5p- .75,f:D#5p- .25,D#5p- .75,f:C5p- .25,C5p- 1|n:D#3_ .5,C4 .5,D#4+n:G3 1,D4t1 .5,C4 .5|r .5,G#3 1,C4 .5,D4w 1|C5p- 1.25,f:D5p- .25,D5p- 1,n:C5p_ .5|r .5,G4 .5,C5w 2', bars(rests(5, 3), 'r 2,n:D#4_ .5,f:G4_ .5')],
        two: [bars(LOW('G3'), 'n:F3_ .5,G#3w 2.5', 'G4p- 1.25,f:G4p- .25,G4p- 1.5', 'G4p-+n:D3 .75,f:C5p- .25,C5p- 2', 'n:G3_ .5,D4 .5,G4w 2', 'G#3- 3'), bars(rests(5, 3), 'n:*D#4 3')], band: [rests(6, 3)] },
      { name: 'gust', bpm: 82, mark: 'mf', lead: '2/1 12 2/1',
        one: ['G3- .5,~G#3 1 2,A4 .5,G4 .5,C5 .5|D4- .5,~G#3 .5 1,C5 .5,D#5+n:G4 .5,r .5,G5+n:D5 .5|r 1.5,>4-12 1.5', 'r 1.75,f:D#4_ .25,r .25,f:C5_ .25,r .25,f:G4_ .25|r 1.25,f:D#5_ .25,r .25,f:C5_ .25,r 1|r 3'],
        two: ['D4 .5,G4 .5,D#4+n:G3 .5,D3- .5,~G3 1 2|A4 .5,D5 .5,F3- .5,~G3 .5 1,D5+n:G4 1|>1-13 1.5,r 1.5', 'r .25,f:G4_ .25,r .25,f:D4_ .25,r .25,f:A4_ .25,r 1.5|r .25,f:D5_ .25,r .25,f:A4_ .25,r 2|r 3'], band: ['G4^_< 3|=G4_ 3|r 3'] },
      { name: 'float', bpm: 82, mark: 'f', lead: '12 12 12 12 12 2 12',
        one: ['A5! 3|A5- 3|D#5 1,r 1,C5t2 1|r 1,G4t1 1,r 1|D4t1 1,r 1,G#3 1|r 1,n:D4° 1,n:G4° 1|D5+n:G4 1,D5 1,n:D5_ .5,n:C5_ .5', 'n:*A5 3|n:*A5 2,r 1|r .25,f:C5_ .25,n:A4_ .25,f:G4_ .25,r 1.25,f:A4_ .25,n:G4_ .25,f:D#4_ .25|r 1.25,f:D#4_ .25,n:D4_ .25,f:C4_ .25,r 1|r .5,n:C4_ .5,r 2|r 3|r 3'],
        two: ['F3/C4/D4/A4! 1,C4- .5,f:A3_ .5,D4- .5,f:C4_ .5|A4- .5,f:D4_ .5,D5- .5,f:A4_ .5,G5 1|r 1,D5 1,r 1|A4t1 1,r 1,D#4t2 1|r 1,C4t2 1,r 1|G3 1,D3- 1,D4- 1|G4+n:G3 1,G4 1,r 1', 'r 3|r 3|r 1.25,f:A4_ .25,n:G4_ .25,f:D#4_ .25,r 1|r .25,f:G4_ .25,n:D#4_ .25,f:D4_ .25,r 1.25,f:D4_ .25,n:C4_ .25,f:A3_ .25|r 1.5,n:A3_ .5,r 1|r 3|r 3'],
        band: ['r 3|r 3|r 1,G5_ 2|/F5_ 3|/D5_> 1.5,r 1.5|r 3|r 3'] },
      { name: 'all the leaves', bpm: 82, mark: 'mf', lead: '12 12 12 12 12 12 12 12', place: [null, '1 1 1 1 0'],
        one: [bars('A4w!+n:D4 1.5,A4- .5,C5 1', 'D5^1~@1! 3 2.3', 'C5w!+n:D#3 1.5,C5- .5,A4 1', 'D4- .5,G4! 1,A4- .5,C5- 1', stir(LEAF), 'A4w! 3', stir(FALLS), 'G4w!+n:D4 3'), bars('r 3', drop('G5', 'D#5', 'D5', 2.25), rests(3, 3), four('G5', 'D#5', 'C5', 'G4'), rests(2, 3))],
        two: [bars(stir(LOW('D3')), 'A3w+n:F3 3', stir(low(TURNS)), 'A3+n:D3 .5,C4 1,D4w 1.5', 'A3w!+n:D3 1.5,A3- .5,C4 1', 'D4^1~@1!+n:F3 3 2.3', 'C4w!+n:D3 1.5,C4- .5,A3 1', 'G3! 1,G4- 1,G4- 1'), bars('r 3', four('G4', 'D#4', 'C4', 'G3'), rests(3, 3), drop('A4', 'G4', 'D4', 2.25), rests(2, 3))],
        band: ['F5_ 3|=F5_ 2.5,r .5|G5_ 3|=G5_ 2.5,r .5|A5_ 3|=A5_ 3|=A5_ 2.5,r .5|r 3'] },
      { name: 'water', bpm: 82, mark: 'mf', lead: '12 12 2 12 12', place: [null, '1 1 1 1 0'],
        one: [bars(LEAF, 'A4v1+n:D4 2,D4 .5,C4 .5', 'r 2,C5- 1', 'A5 2,C5 .5,A4 .5', 'G3/D4/G4! 3')], two: [bars(low(LEAF, 'G3'), 'n:F3_ 1,G4 .5,D#4 1.5', 'A3 1,G#3^1@1!+n:F3 2 2.9', 'r 1,G5 .5,D5 .5,r 1', 'G3!+n:D3 3')], band: ['G4_ 2.5,r .5|F4_ 2.5,r .5|r 3|r 3|G4w_> 3'] },
    ],
  });
  for (const n of [...p.notes, ...p.second.notes]) if (n.tech === 'tremolo') n.v = n.s > 10 ? .3 : .22; else if (n.tech === 'rub') n.v = .5;
  for (const n of p.second.notes) if (n.s === 3 && n.g > .7) n.v = 1;
  const THIN = { light: .7, float: .67, water: .85 }; for (const n of p.band[0].notes) n.v = Math.max(.28, .58 - .055 * (n.p - 65)) * (n.swell < 1 ? .8 : 1) * (THIN[p.starts.findLast(s => s.t <= n.t + .01).name] ?? 1);
  return bend(p, { fans: [[0, 68], [6, 71]], leaf: [[0, 71], [9, 74], [21, 75]], 'after leaf': [[0, 75], [27, 77]], light: [[0, 77], [24, 75]], cloth: [[0, 73], [12, 72], [18, 76]], gust: [[0, 77], [9, 82]], float: [[0, 80], [6, 78], [15, 73], [21, 74]], 'all the leaves': [[0, 75], [15, 77], [24, 69]], water: [[0, 67], [6, 60], [12, 52], [15, 50]] },
    [['leaf', 0], ['cloth', 12], ['gust', 0], ['float', 0], ['float', 6, 'mf'], ['float', 15, 'mp'], ['float', 18, 'p'], ['all the leaves', 0], ['all the leaves', 12, 'f'], ['all the leaves', 18, 'f'], ['water', 3], ['water', 7, 'mp'], ['water', 12, 'mf']]);
},
'hanabi': function ({ piece: build, phrased, bend, strings, flute, sangen, bass, bars, rests }) {
  const piece = score => phrased(build(score), {
    grips: [{ '3/5': 11, '7/5': 1, '6/4': 10, '10/8': 2, '9/11': 5, '10/12': 6, '12/10': 4 }, { '6/8': 2, '10/8': 13, '9/7': 1, '5/7': 1, '7/5': 11, '8/10': 4, '8/6': 12, '2/3': 9 }],
    sway: [4.95, 16], breath: [165, 25],
    arcs: { shells: [.35, -.35, .6, -.5, .85, -.3, 1.1, -.6], makers: [.7, -.4, .8, -.4, 1, -.3, 1.35, -.6], look: [.3, .85], willow: [1.3, .75, .3, .8, .2, .45, -.35, -1.2] },
    under: { 'shells 6': -1.7, 'river 4': -1.8, 'lanterns 4': -1.6, 'look 1': -1.7 }, trim: { shakuhachi: 1.35 }, balance: { shakuhachi: { 'shells 6': -2.3, 'river 7': -1.9 }, bass: { 'lanterns 4': -1.5, 'look 1': -3.4 }, shamisen: { 'river 4': -2 } }, most: (n, part, k) => !k && part === 'willow' && n.tech === 'tremolo' ? .45 : 1,
  });
  const ONE = strings('G3 C4 D4 F4 G4 A#4 B4 C5 D5 F5 G5 A#5 B5'), TWO = strings('F3 G3 A#3 B3 C4 D4 F4 G4 A#4 B4 C5 D5 G5');      // both have B flat and B side by side, twice, so both can shoot. Koto 1 is the higher maker; its last string, the high B, is plucked once, for the last and largest shell
  const drum = (a, b) => `${a}x! 1,r 2,${b}x_ 1,${b}x_ .5,${a}x 1.5`, far = (a, b) => `${a}x_ 1.5,${b}x_ 1.5,${b}x_ 1,${b}x_ .5,${a}x_ 1.5`, boom = (a, b, next = a) => `r 1.5,${a}+${b}! 3,${next}x 1.5`;
  const walk = (a, b) => `${a}! 1.5,${b}h_ 1,${a}u_ .5,${b} 1,${b}u_ .5,${a} 1.5`, trip = (a, b) => `${a} 1,${a}u_ .5,${b}_ 1,${b}u_ .5,${a}_ 1,${a}u_ .5,${b}_ 1,${b}u_ .5`, run = (a, b) => `${a}! 1,${a}u_ .5,${b} 1,${b}u_ .5,${a}! 1,${a}u_ .5,${b} 1,${b}u_ .5`, kagi = (a, b, low, high) => `${a} 1.5,${b}_ 1.5,${low} 1,${high} .5,${low} 1.5`;
  const tama = (high, low) => `r 1.5,${high} 1,-${high} .5,/${low}w 3`, WHISTLE = ['r 1,G4 .5,/A#4< 3.5,r 1', 'r 1,D5 .5,-C5 1.5,/C#5< 2,r 1', 'r 1,G5_ .5,-F5_ 1.5,/F#5_< 2,r 1'], CRY = ['r 1,G4 .5,/A#4< 4,-B4 .5', 'r 1,D5 .5,-C5 1.5,/C#5< 2.5,-D5 .5', 'r 1,G5_ .5,-F5_ 1.5,/F#5_< 2.5,-G5 .5'];
  const UP = ['G4 1,f:C5 .5,A#4w 4,G3/D4/B4!+n:G4 .5', 'F4 1,f:D5 .5,C5^1@1.5 4,D4/F4/D5!+n:A#4 .5', 'C4 1,f:G5 .5,F5^1@1.5 4,G4/D5/G5!+n:A#4 .5'], OVER = ['G4+n:G3 1,f:C5 .5,A#4w+n:A#3 4,G3/D4/B4!+n:G4 .5', 'F4+n:F3 1,f:D5 .5,C4^1@1.5 4,F3/A#3/D5!+n:A#4 .5', 'C4 1,f:G5 .5,F4^1@1.5 4,G3/A#3/G5!+n:G4 .5'];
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
},
'hatsuhi': function ({ piece: build, phrased, bend, strings, flute, sangen, bass, bars, rests }) {
  const piece = score => phrased(build(score), {
    grips: [{ '6/5': 9, '3/4': 8 }, { '6/4': 9, '4/2': 11, '3/1': 8, '3/5': 10, '2/4': 9 }],
    sway: [4.8, 17], breath: [150, 22],
    arcs: { night: [0, .6, 1.1], edge: [-.9, .2, 1.1, 1.5], sun: [-1, -.3, .7, 1.5, 1.9], game: [.6, -.3, .7, 1.75, .4, -.3, 1.35, -1], kites: [0, .7, 1.2, 1.6, 0, .7, 1.3, 1.8], missed: [-1.4, -2], 'once more': [1.4, 1, .6, 0, .8, 1.7], bow: [.8, .4, -.3, .4, -.8, -1.3, -2] },
    under: { 'night 1': -1.3, 'night 2': -1.5, 'edge 1': -1, 'sun 2': -1.2, 'game 4': -2.2, 'kites 2': -1.5, 'once more 1': -1.5 }, solo: { 'game 4': 1 }, balance: { shakuhachi: { 'night 1': -1.4, 'night 2': -.7, 'game 4': -1 }, bass: { 'night 3': -.7, 'edge 1': -2, 'sun 2': -2.8, 'kites 2': -1.7, 'bow 4': -1.9, 'bow 6': -2.7 }, shamisen: { 'kites 6': -1 } },
  });
  const ONE = strings('D3 A3 B3 D4 E4 A4 B4 D5 E5 F#5 A5 B5 D6'), TWO = strings('D3 A3 D4 E4 F#4 A4 B4 D5 E5 F#5 A5 B5 D6'), GREAT = strings('D2 E2 F#2 G2 A2 B2 D3 E3 F#3 G3 A3 B3 D4 E4 F#4 A4 B4');
  const _ = 'r 4', q = (...n) => n.map((x, i) => `${i % 4 ? i % 2 ? 'f:' : 'n:' : ''}${x}${i % 4 ? '_' : '-'} .25`).join(',');      // q: quarters of a beat, the first of each four a little stronger; on Easy only those
  const A = 'A4!+f:E4 1,A4!+f:E4 1', D = 'D5!+f:D4 1,D5!+f:D4 1', E = 'E5!+f:E4 1,E5!+f:E4 1', ROLL_A = 'A3/E4/A4! 1,A3/E4/A4! 1', ROLL_D = 'D3/A3/F#4! 1,D3/A3/F#4! 1', DRY_A = 'A3x! 1,A3x! 1', DRY_D = 'D3+A3x! 1,D3+A3x! 1', STOP_A = 'A2x! .5,r .5,A2x! .5,r .5', STOP_D = 'D2x! .5,r .5,D2x! .5,r .5';
  const THROW = 'D4 .5,n:A4w 1.5,E4 .5,n:B4w 1.5', TUMBLE = 'F#5 .5,n:E5 .5,D5 .5,n:B4 .5', DOWN = 'F#5 .5,n:B4 .5,E5 .5,n:A4 .5', SUN = `${TUMBLE},${A}`, HOME = `${DOWN},${D}`, LIFT = 'A4 .5,n:E5w 1.5,B4 .5,n:F#5w 1.5', HALF = `A5 .5,n:F#5 .5,E5t2 .5,n:D5 .5,${E}`, OVER_SUN = `${TUMBLE},${ROLL_A}`, OVER_HOME = `${DOWN},${ROLL_D}`;
  const BACK = 'r 1,A4- .5,n:D4_ .5,r 1,B4- .5,n:E4_ .5', UNDER = 'r 1,A4- .5,n:D4_ .5', HOMEWARD = 'r 1,A3- .5,n:E4_ .5', WITH = 'F#4 .5,n:A4 1.5,D4 .5,n:D5 1.5', BELOW = `D5 .5,n:B4 .5,A4 .5,n:D4 .5,${A}`;
  const walk = (x, y, a = 'D4') => { const up = z => z.replace('!', ''); return `${x} .5,${a}h_ .5,${up(x)}u_ .5,${a}h_ .5,${y} .5,D4h_ .5,${up(y)}u_ .5,D4h_ .5`; };
  return bend(piece({
    id: 'hatsuhi', title: 'Hatsuhi', scene: 'newyear', both: true, even: true, expressed: true, strings: ONE, second: TWO, bar: 4, taste: [8, 0, 15.9], rough: 1,      // the G under the second F# of the sunrise
    players: [flute(.55, { lowest: 64 }), { ...sangen(1.6), pan: .55 }, { ...bass(.09, GREAT), pan: -.55 }],
    sections: [
      { name: 'night', bpm: 124, mark: 'mp', lead: '1 1/2 12', place: ['1', '1'],      // the tune at half its speed, thrown over once; where its F# belongs nobody plucks: the hole. Two claps of cold hands
        one: ['D3! 2,D3! .5,n:A3 1.5|D3! .5,A3 1.5,r 2|r 1,D5 .5,B4 .5,A4 1,A4 1'],
        two: ['r 2,A3- 2|r 2,E4! .5,B4w 1.5|r 2,A4!+n:E4 1,A4!+n:E4 1'],
        band: ['r 2,A4_< 2|=A4 4|=A4_> 2,r 2', rests(3, 4), 'D2_ 4|D2_ 4|r 2,A2x .5,r .5,A2x .5,r .5'] },
      { name: 'edge', bpm: 124, mark: 'mp', lead: '1/2 12 1/2 1/2', place: ['1>.75 .75>.5 .5>.25 .25>0', '1>.75 .75>.5 .5>.25 .25>0'],      // from B up, by turns: a third, a fourth, a step more (pressed), and with the next bar line the fifth
        one: ['D4 .5,A4w 1.5,A3- 1,n:E4_ 1|r 1,D5t2 .5,B4 .5,A4+n:E4 1,A4+n:E4 1|E4 .5,B4w 1.5,B3- 2|B4 .5,E5w 1.5,E4- .5,n:A4_ .5,A3- .5,n:A4_ .5', 'r 4|r 4|r 2,n:D4_ 1,f:B3_ 1|r 4'],
        two: ['D3- 1,n:A3_ 1,E4 .5,B4w 1.5|r 2,A4!+n:E4 1,A4!+n:E4 1|A3- 2,B4 .5,D5w 1.5|E4- .5,n:A4_ .5,E4- .5,n:A4_ .5,B4 .5,E5^1@.5 1.5', 'r 4|r 4|r 1,n:E4_ 1,r 2|r 4'],
        band: ['r 4|r 2,A4_ 2|=A4_ 2,-D5_ 2|-E5_ 3,/F5_ 1', rests(4, 4), 'D2 2,A2_ 2|D2_ 2,A2x .5,r .5,A2x .5,r .5|A2_ 4|B2_ 2,E2_ 2'] },
      { name: 'sun', bpm: 124, mark: 'ff', lead: '1 1 12 2 12',      // the F# at last, then once more with the G under it: now the ground can be seen. Tumble, claps and close in long notes; the light runs up over the strings, that is koto 2
        one: [`D3/A3/E4/B4/F#5w! 2,n:*F#5 2|D4/A4/F#5w! 2,E5t2 1,D5 1|B4w 2,${A}|${q('B3', 'D4', 'B4', 'D4', 'B3', 'D4', 'B4', 'D4', 'A3', 'E4', 'A4', 'E4', 'A3', 'A4', 'E4', 'A4')}|${D},>1-10 2`],
        two: `D3/A3/D4/D5! 1,${q('A3', 'D4', 'E4', 'A4', 'D4', 'A4', 'E4', 'A4', 'A3', 'D4', 'E4', 'A4')}|A3/D4/B4! .5,n:D4_ .25,f:A4_ .25,${q('D4', 'A4', 'B4', 'A4', 'E4', 'D4', 'A3', 'D4', 'F#4', 'D4', 'A3', 'D4')}|${q('D4', 'F#4', 'D4', 'A3', 'D4', 'F#4', 'A3', 'D4')},${ROLL_A}|F#5+f:F#4 1,B4+n:D4 1,E5t2+f:E4 1,A4+f:A3 1|${ROLL_D},>13-3 2`,
        band: ['F#5_ 2,-A5_ 2|-B5_ 1,-D6_w 3|=D6 2,r 2|B5_ 2,-A5_ 2|r 4', 'r 4|r 4|r 4|r 4|r 3,A3_ .5,A3u_ .5', `D2! .5,A2! .5,E3! .5,B3! .5,F#4! 2|G2! .5,D3! .5,A3! .5,E4! .5,B4! 2|B2! 2,${STOP_A}|B2 2,E3 1,A2 1|${STOP_D},D2_ 2`] },
      { name: 'town', bpm: 124, mark: 'mf', lead: '1 1 2 2 1 2 12 12', one: [bars(THROW, SUN, BACK, `${HOMEWARD},${D}`, LIFT, BELOW, THROW, HOME)], two: bars(BACK, `${UNDER},${ROLL_A}`, THROW, OVER_HOME, WITH, HALF, 'D3 .5,n:A3 1.5,A3 .5,n:E4 1.5', `D4 .5,n:F#4 .5,A3 .5,n:E4 .5,${ROLL_D}`),
        band: [`r 4|r 4|r 4|r 4|A5_ 2,-B5_ 2|-D6_ 2,r 2|r 4|r 2,D6_. 1,D6_. 1`, bars('G3 1,D4h 1,A3 1,D4h 1', `B3 1,D4h 1,${DRY_A}`, 'G3 1,D4h .5,G3u .5,A3 1,D4h .5,A3u .5', `B3 1,A3 1,${DRY_D}`, walk('D3', 'G3', 'A3'), `A3 .5,D4h_ .5,A3u_ .5,D4h_ .5,${DRY_A}`, 'G3 .5,D4h_ .5,G3u_ .5,D4h_ .5,A3 .5,E4h_ .5,A3u_ .5,E4h_ .5', `B3 .5,D4h_ .5,A3 .5,A3u_ .5,${DRY_D}`),
          `G2 2,A2 2|B2 2,${STOP_A}|G2 2,A2 2|B2 1,A2 1,${STOP_D}|D2 2,G2 2|F#2 2,${STOP_A}|G2 2,A2 2|B2 1,E2 .5,A2 .5,${STOP_D}`] },
      { name: 'game', place: ['0/.75 0/.75 .75/0 .75/0 .25 .2 0 0', '.75/0 .75/0 0/.75 0/.75 .25 .2 0 .75'], bpm: 124, lead: '1/2 1/2 2/1 2/1 12 12 12 1',      // left and right. Each side throws a stack of fifths: the kotos the tune, bass koto and shamisen a fifth under it. Throws of two beats, of one, of half a beat; and one flies up out of sight
        one: [`D4!+n:D3 .5,n:A4+f:A3 1.5,r 2|${TUMBLE.replace('F#5', 'F#5!+n:B4').replace('D5', 'D5!+n:D4')},${A}|r 2,E4!+n:A3 .5,n:B4+f:B3 1.5|r 2,${D}|F#5!+n:B4 .5,n:E5 .5,r 1,A4!+n:A3 1,r 1|D5!+n:D4 .5,n:B4 .5,r 1,E4!+n:A3 1,r 1|D4!+n:D3 1,E4!+n:A3 1,A4!+n:A3 1,B4!+n:B3 1|n:D5!+f:D4 .5,A5+n:A4 3.5`],
        two: [`r 2,E4!+n:A3 .5,n:B4+f:E4 1.5|r 2,${ROLL_A}|D4!+n:D3 .5,n:A4+f:A3 1.5,r 2|F#5!+n:F#4 .5,n:B4 .5,E5!+n:E4 .5,n:A4+f:A3 .5,${ROLL_D}|r 1,D5!+n:D4 .5,n:B4 .5,r 1,A4!+n:A3 1|r 1,A4!+n:A3 .5,n:F#4 .5,r 1,E4!+n:A3 1|r .5,A4!+n:A3 .5,r .5,B4!+n:E4 .5,r .5,E5!+n:E4 .5,r .5,F#5!+n:F#4 .5|r 2,D3- .5,n:A3_ 1.5`],
        band: [`r 4|r 2,A5_'. 1,A5_'. 1|r 4|r 2,D6_'. 1,D6_'. 1|r 4|r 4|D5_ 4|/A5_ 3,r 1`, `r 2,A3 .5,E4 1.5|r 2,${DRY_A}|G3 .5,D4 1.5,r 2|B3 .5,B3u_ .5,A3_ .5,A3u_ .5,D3x_ 1,A3x_ 1|r 1,D4 .5,B3 .5,r 1,A3x 1|r 1,A3 .5,F#3 .5,r 1,A3x 1|r .5,D4 .5,r .5,E4 .5,r .5,A4 .5,r .5,B4 .5|D3_ 1,A3h .5,A3h_ .5,D3_ 1,A3h .5,A3h_ .5`,
          `G2 .5,D3 1.5,r 2|B2 1,F#3 1,${STOP_A}|r 2,A2 .5,E3 1.5|r 2,${STOP_D}|B2 1,r 1,A2x .5,r 1.5|G2 1,r 1,A2x .5,r 1.5|G2 1,A2 1,D3 1,E3 1|D2 4`] },
      { name: 'kites', place: ['0>.4 .4 .35 .15 .8 .8 .8 .8', '.8 .8 .8 .8 0>.4 .4 .35 .15'], bpm: 124, mark: 'mf', lead: '1 1 1 1 2 2 2 2',      // everybody looks up, and there are the kites. The first tune leaps up and steps down; this one leaps down and steps up. One koto flies, the other throws on, softly; halfway they change
        one: ['A5 1.5,E5t2 1.5,F#5 1|B4w 3,D5 1|A4 1.5,B4t2 1.5,D5 1|E5^2~ 3,F#5 1|D4- .5,n:A4_ 1.5,A4- .5,n:E5_ 1.5|D4- .5,n:A4_ 1.5,A4- .5,n:D5_ 1.5|A3- .5,n:E4_ 1.5,E4- .5,n:A4_ 1.5|D4- .5,n:A4_ 1.5,A4- .5,n:D5_ 1.5',
          'r 4|r 1,f:A4_ .5,f:D4_ .5,n:B3_ 1,r 1|r 4|r 1,f:A4_ .5,f:E4_ .5,n:A3_ 1,r 1|r 1.5,f:E5_ .5,r 1.5,f:A5_ .5|r 1.5,f:F#5_ .5,r 2|r 1.5,f:B4_ .5,r 2|r 1.5,f:D5_ .5,r 1.5,f:F#5_ .5'],
        two: ['D3- .5,n:A3_ 1.5,A3- .5,n:E4_ 1.5|D4- .5,n:F#4_ 1.5,D4- .5,n:F#4_ 1.5|A3- .5,n:E4_ 1.5,A3- .5,n:E4_ 1.5|A3- .5,n:E4_ 1.5,A3- .5,n:E4_ 1.5|A5 1.5,E5t2 1.5,F#5 1|B4w 3,D5 1|A4 1.5,B4t2 1.5,E5 1|D5w 4',
          'r 1.5,f:E4_ .5,r 1.5,f:A4_ .5|r 1,f:A4_ .5,f:D4_ .5,r 1.5,f:B4_ .5|r 1.5,f:E4_ .5,r 1.5,f:B4_ .5|r 1.5,f:A4_ .5,r 1.5,f:A4_ .5|n:D4_ 1.5,f:A3_ 1.5,r 1|r 1,f:D4_ .5,f:A3_ .5,n:D4_ 1,r 1|n:A3_ 1.5,f:E4_ 1.5,r 1|r 1,f:F#4_ .5,f:D4_ .5,n:A3_ .5,f:D4_ .5,r 1'],
        band: ['r 4|r 1,F#5_ 2,r 1|A5_ 2,r 2|r 1,A5_ 3|r 4|r 1,F#5_ 2,r 1|A5_ 2,r 2|r 4', ['A3 A3', 'D4 D4', 'E4 D4', 'A3 A3', 'A3 A3', 'D4 D4', 'E4 A3', 'A3 A3'].map(x => x.split(' ').map(n => `r 1,${n} .5,${n}h .5`).join(',')).join('|'), 'D2 4|B2 4|E2 4|A2 4|F#2 4|G2 4|E2 2,A2 2|D2 4'] },
      { name: 'missed', bpm: 124, mark: 'mf', lead: '1 12',      // the shuttlecock comes down behind everybody's back
        one: [`>13-1 2,D3! 1,r 1|F#5t2 .5,n:F#5 .5,r 1,${A}`], two: `A3- 1,n:A3_ 1,D3! 1,r 1|r 1,D5 .5,n:D5 .5,${ROLL_A}`,
        band: ["r 3,D6_'. .25,B5_. .25,A5_. .25,F#5_. .25|D6_'. .25,B5_. .25,A5_. .25,F#5_. .25,r 3", `D3_ 1,A3h_ 1,D3x! 1,r 1|D3 .5,D3u .5,D4h .5,D4h .5,${DRY_A}`, `r 2,D2x! .5,r 1.5|D2 1,A2 1,${STOP_A}`] },
      { name: 'once more', bpm: 124, mark: 'mp', lead: '1/2 1/2 1/2 1/2 12 12',      // now everything is thrown back as it came; and this time one throw more
        one: [`D4!+n:D3 .5,n:A4+f:A3 1.5,r 2|E4!+n:A3 .5,n:B4+f:B3 1.5,r 2|F#5!+n:B4 .5,n:E5 .5,D5!+n:D4 .5,n:B4+f:B3 .5,r 2|${A},r 2|r .5,A4!+n:A3 .5,r .5,B4!+n:B3 .5,r .5,E5!+n:E4 .5,r .5,F#5!+n:B4 .5|r .5,A5!+n:A4 .5,r .5,B5!+n:B4 2.5`],
        two: [`r 2,D4!+n:D3 .5,n:A4+f:A3 1.5|r 2,E4!+n:A3 .5,n:B4+f:E4 1.5|r 2,F#5!+n:F#4 .5,n:E5+f:E4 .5,D5!+n:D4 .5,n:B4 .5|r 2,${ROLL_A}|D4!+n:D3 1,E4!+n:A3 1,A4!+n:A3 1,B4!+n:E4 1|D5!+n:D4 1,E5!+n:E4 1,A3 .5,n:D4 .5,E4 .5,n:A4 .5`],
        band: [`r 4|r 4|r 4|r 2,A5_'. 1,A5_'. 1|D5_< 2,/F#5_< 2|/B5_< 2,/D6_ 2`, `r 2,G3 .5,D4 1.5|r 2,A3 .5,E4 1.5|r 2,B3 .5,B3u .5,D4 .5,D4u .5|${DRY_A},${DRY_A}|G3 1,A3 1,D4 1,E4 1|G4 1,A4 1,A3 .5,A3u .5,A3 .5,A3u .5`,
          `G2 .5,D3 1.5,r 2|A2 .5,E3 1.5,r 2|B2 1,F#3 1,r 2|${STOP_A},${STOP_A}|r .5,D3 .5,r .5,E3 .5,r .5,A3 .5,r .5,B3 .5|r .5,D4 .5,r .5,E4 .5,*A2 2`] },
      { name: 'all', bpm: 124, mark: 'ff', lead: '12 12 12 12',      // everybody has the tune; koto 1 an octave higher at first
        one: [`D5!+n:D4 .5,n:A5+f:A4 1.5,E5!+n:E4 .5,n:B5+f:B4 1.5|F#5!+n:B4 .5,n:E5 .5,D5+n:D4 .5,n:B4 .5,${A}|D3/A3/D4! .5,n:A4w 1.5,A3/E4! .5,n:B4w 1.5|${HOME}`],
        two: `D4!+n:D3 .5,n:A4+f:A3 1.5,E4!+n:A3 .5,n:B4+f:D4 1.5|F#5!+n:F#4 .5,n:E5 .5,D5!+n:D4 .5,n:B4 .5,${ROLL_A}|D4!+n:D3 .5,n:A4+f:A3 1.5,E4!+n:A3 .5,n:B4+f:D4 1.5|F#5!+n:F#4 .5,n:B4 .5,E5!+n:E4 .5,n:A4 .5,${ROLL_D}`,
        band: [`r 4|r 2,A5_'. 1,A5_'. 1|D5_ 2,-E5_ 2|-D6_ 2,D6_'. 1,D6_'. 1`, bars(walk('G3!', 'A3!'), `B3! .5,B3u .5,D4h .5,D4h .5,${DRY_A}`, walk('G3!', 'A3!'), `B3! .5,D4h .5,A3! .5,A3u .5,${DRY_D}`), `G2! 2,A2! 2|B2! 2,${STOP_A}|G2! 2,A2! 2|B2! 1,A2! 1,${STOP_D}`] },
      { name: 'bow', bpm: 124, mark: 'f', lead: '1 2 1/2 12 12 12 12',      // broader and broader: the chain once more down in long notes, two claps, a bow, and the chord of the sunrise. Koto 2 ends on the bright F#, and koto 1 has the last word, high up
        one: [bars('A3/E4/A4! .5,n:E5w 1.5,B3/E4/B4! .5,n:F#5w 1.5', BELOW, 'D3/A3/D4! .5,n:A4w 1.5,A3- 2', 'F#5w+f:B4 1,B4+f:B3 1,E5t2+f:E4 1,A4+f:A3 1', `${D},>13-1 2`, 'D3/A3/E4/B4/F#5w! 4', 'r 2,D6+n:D5 2'), bars(rests(2, 4), 'r 2.5,n:E4_ 1.5', rests(4, 4))],
        two: [bars(WITH, HALF, 'D3- 2,E4! .5,n:B4w 1.5', 'D4!+n:F#4 1,D4 1,A3!+n:E4 1,A3 1', `${ROLL_D},A3- 2`, 'D3/A3/D4/D5! 1,D3 1,A3 1,E4 1', 'B4 1,F#5w! 3'), bars(rests(2, 4), 'r 1,n:A3_ 1,n:A3_ 2', 'r .5,f:A4_ 1,f:F#4_ 1,f:D4_ 1,f:E4_ .5', rests(3, 4))],
        band: ['A5_ 2,-B5_ 2|-D6_ 2,r 2|r 4|F#5_ 1,-B5_ 1,-A5_ 2|r 2,A5_ 2|A5_w 4|=A5_> 1.5,r 2.5', bars(walk('D3!', 'G3!', 'A3'), `A3! .5,D4h .5,A3u .5,D4h .5,${DRY_A}`, 'G3! .5,D4h .5,D4h .5,G3u .5,A3! .5,E4h .5,E4h .5,A3u .5', 'B3! 1,B3u 1,A3! 1,A3u 1', `${DRY_D},D3 1,A3 1`, 'D3+A3! 4', _), `D2! 2,G2! 2|F#2! 2,${STOP_A}|G2! 2,A2! 2|B2! 2,E2! 1,A2! 1|${STOP_D},*A2 2|D2!+A2! 4|r 4`] },
    ],
  }), { night: [[0, 60], [12, 64]], edge: [[0, 64], [16, 84]], sun: [[0, 85], [20, 96]], town: [[0, 96], [32, 108]], game: [[0, 108], [32, 117]], kites: [[0, 117], [12, 114], [32, 117]], missed: [[0, 117], [8, 118]], 'once more': [[0, 118], [24, 124]], all: [[0, 124], [16, 122]], bow: [[0, 121], [4, 117], [8, 109], [12, 99], [16, 88], [20, 77], [24, 69], [28, 66]] },
  [['edge', 0], ['edge', 15.2, 'mp'], ['sun', 12], ['game', 28], ['once more', 8]]);
},
'hina-no-yoru': function ({ piece: build, phrased, bend, strings, flute, sangen, bass, bars, times, rests }) {
  const piece = score => phrased(build(score), {
    grips: [{ '1/2': 7, '8/6': 11, '9/9': 4, '13/12': 7, '11/9': 4 }, { '10/9': 4, '8/7': 2, '6/6': 11 }],
    sway: [4.5, 15], breath: [175, 26],
    arcs: { lamps: [-1, 1, -1], company: [.5, -.4, 1.1, -.4, .8, -.4, 1.6, -.6], corridor: [-1, .3, 1, -1.7], tiptoe: [-1, 1.2], up: [0, 1.5], top: [0, .4, 1, .1, 1.5, 0, .7, 1.7, 1, -.8], places: [.6, -.3, -1.3, -1.9, -2.6] },
    under: { 'fans 4': -1.6, 'top 2': -1, 'top 8': -1 }, shape: (part, k, beat, along) => part === 'tiptoe' ? (along-.5) * 1.7 : 0,
  });
  const ONE = strings('E3 B3 C4 E4 F#4 G4 B4 C5 E5 F#5 G5 B5 D6'), TWO = strings('E3 G3 B3 C4 E4 F#4 G4 B4 C5 E5 F#5 G5 B5'), one = step => step + 2, two = step => step + 3;      // the string on which a step begins, on each koto
  const hop = (s, on = '') => `s${s} 1,s${s + 3} .5,n:s${s + 2} .5,r .5,s${s + 4}${on} .5,r 1`, bow = (s, on = '') => `s${s + 3} 1,s${s + 3}${on} 1,r .5,n:s${s + 2} .5,s${s + 1} 1`;      // on: what the left hand does on the landing, and on the second step
  const HOP = (s, on = '') => `s${s} .5,f:s${s + 1}_ .25,f:s${s + 2}_ .25,s${s + 3} .5,n:s${s + 2} .5,r .5,s${s + 4}${on} .5,r 1`, BOW = (s, on = '', low = '') => `s${s + 3}${low} 1,s${s + 3}${on} .5,f:s${s + 3}- .5,r .5,n:s${s + 2} .5,s${s + 1} 1`;
  const DOWN = (s, on = '') => `s${s} .25,f:s${s + 1}_ .25,f:s${s + 2}_ .5,s${s + 3}${on} .5,n:s${s + 2} .5`;      // half a bar: the hop without its landing. No time for that, and the feet trip
  const RUN = 'E4 .5,f:F#4_ .25,f:G4_ .25,B4 .5,n:G4 .5,r 1', PON = 'E4^2~@.2';      // the run-up to step two; the shoulder drum, whose tone slides up after the stroke
  const second = low => `${PON}- 1,G4- .5,n:F#4- .5|E4t1- 1,f:${low}_ .5,f:E4_ .5,C4- 1,B3- 1`;      // what whoever stands still hums: it comes in through the hole, with the drum
  const p = piece({
    id: 'hina-no-yoru', title: 'Hina no yoru', scene: 'dolls', both: true, even: true, expressed: true, strings: ONE, second: TWO, taste: [1, 0, 7.9],
    rough: 1,      // on the top step: the high D of the hop over a passing C of the other tune
    players: [flute(.85, { lowest: 64 }), sangen(1.4, strings('E3 B3 E4')), bass(.1, strings('C2 D2 E2 F#2 G2 A2 B2 C3 D3 E3 F#3 G3 A3 B3 C4 D4 E4'))],
    sections: [
      { name: 'lamps', bpm: 104, mark: 'mf', lead: '12 12 1/2', one: 'r 1,B4p 1,r 1,B4p 1|E3+f:B3 1,B4p 1,E3+f:B3 1,B4p 1|r .5,C5pt2 .5,n:B4p 1,r 1,E4p 1', two: 'E5\' 1,r 1,E5\' 1,r 1|E5\' 1,r 1,E5\' 1,r 1|E5\' 1,r 1,n:E5 .5,C5pt2 .5,r 1', band: [rests(3, 4), rests(3, 4), rests(3, 4)] },
      { name: 'first steps', bpm: 104, mark: 'mp', lead: '1 1', one: bars(hop(one(1), 't1'), bow(one(1), 't2')), two: `E5\' 1,B4p 1,E5\' 1,B4p 1|E5\' 1,C5p 1,${PON} 1,B3 .5,n:C4 .5`, band: [rests(2, 4), rests(2, 4), rests(2, 4)] },
      { name: 'company', bpm: 104, mark: 'mf', lead: '2/1 2/1 2/1 12 1 1 2 2',
        one: bars('E3-+f:B3 1,r 1.5,C5t1! .5,r 1', 'E3-+f:B3 1,r 1.5,C5! .5,r .5,E5t1 .5', 'n:E3-+f:B3 1,r 1.5,C5t2! .5,n:E5 .5,f:F#5 .5', 'E5+f:E4 1,E5t2 .5,f:E5- .5,r .5,n:C5 .5,B4 1', HOP(one(3), 't2'), BOW(one(3), 't2', '+f:G4'), `C4- 1,r .5,f:G4_ .5,${second('B3')}`),
        two: [bars(`${RUN},B3 .5,n:C4 .5`, `${RUN},B3 .5,n:C4 .5`, `${RUN},r 1`, 'B4+f:B3 1,B4t1 .5,f:B4- .5,r .5,n:G4 .5,F#4 1', `B3- 1,r .5,f:G3_ .5,${second('G3')}`, HOP(two(4)), BOW(two(4), 't1', '+f:C5')), bars(rests(3, 4), `r 2,${PON} 1,r 1`, rests(4, 4))],
        band: [bars(rests(4, 4), 'r 1,A4^_ 3', '-G4> 3,r 1', 'r 1,A4^_ 3', '-E5_ 3,r 1'), bars('r 1,E4x_ 1,r 1,E4x_ 1', 'r 1,E4x 1,r 1,E4x_ 1', 'r 1,E4x_ 1,r 2', 'r 1,E4x 1,r 1,B3x .5,B3xu_ .5', 'r .5,E4xu .5,E4x 1,r 1,B3x .5,B3xu .5', 'r .5,E4xu .5,E4x 1,r 1,E4x .5,E4xu .5', 'r .5,E4xu .5,E4x 1,r 1,B3x .5,B3xu .5', 'r .5,E4xu .5,E4x 1,r 1,E4x .5,E4xu .5'), bars(rests(4, 4), 'D2 2,A2 2', 'G2 2,E2 2', 'C2 2,G2 2', 'A2 2,G2 2')] },
      { name: 'fans', bpm: 104, mark: 'mf', lead: '1 1/2 2 2/1 1 1/2 2 2/1', place: [null, '.6 0 .8 .8 .6 0 .8'],
        one: bars('C4/E4/G4/G5 2,F#5 .5,n:G5 .5,C5t2 1', 'B4^1~@.5 2,r 2', 'r 1,E5- .5,n:B4° .5,r .5,f:B5_ .5,F#5- 1', 'G5- 1,E5- 1,>1-12 1.5,r .5', 'C4/G4/E5w 2,C5 .5,n:E5 .5,G4t2 1', 'F#4w 4', 'r 1,G5- .5,n:E4° .5,r .5,f:E5_ .5,B4- 1', 'r 1,G5 .5,n:E5 .5,C5t2 1,B4 1'),
        two: bars('E3- 1,G3- .5,n:C4- .5,r .5,f:G3_ .5,E4- 1', 'G4- 1,E4- 1,>1-13 1.5,r .5', 'E3/B3/F#4w 2,E4 .5,n:F#4 .5,B3 1', 'G3! 4', 'E3- 1,G3- .5,n:B3- .5,r .5,f:G3_ .5,C4- 1', 'B3- 1,E4- 1,>13-1 1.5,r .5', 'E3/G3/C4w! 2,B3! .5,n:C4 .5,F#4t1! 1', 'E4^2~@.25! 1.5,r 2.5'),
        band: [bars('r 3,E5^_ 1', '=E5w_> 3,r 1', 'r 1,A4^_ 3', '-B4w_> 3,r 1', 'r 2,E5^_ 2', '=E5w_> 3,r 1', 'r 2.5,A4^_ 1.5', '-G4w> 3,r 1'), bars('r 1,E4x 1,r 1,E4x 1', 'r 1,E4x_ 1,r 1,E4x 1', 'r 1,E4x 1,r 1,B3x 1', 'r 1,E4x_ 1,r 1,E4x 1', 'r 1,E4x 1,r 1,E4x 1', 'r 1,E4x_ 1,r 1,E4x 1', 'r 1,E4x 1,r 1,B3x 1', 'r 1,E4x 1,r 2'), 'C3_ 4|B2p 4|A2 4|G2 4|E2 4|D2 4|A2 2,B2p 2|E2 4'] },
      { name: 'corridor', place: ['0>.7 1.1 1.1 .65>.15', '.75 .25 .45 .9'], bpm: 104, lead: '1 2 2 1', one: ['B4 1,F#5 .5,n:E5 .5,r 2|r 4|E5- 4|G4v1 2,E4w 2', 'r 4|r 4|n:*E5 3.5,r .5|r 4'], two: 'G3- 2,E5\' 1,B4p 1|E3 1,B3 1,G3 1,C4^2~@.2 1|B3 1,B3 1,G3 1,E3 1|E5\' 1,B4p 1,E5\' 1,B4p 1',
        band: [rests(4, 4), 'r 2.5,E4x_ .5,r 1|r 4|r 4|r 4', rests(4, 4)] },
      { name: 'tiptoe', place: ['1.1>.75 .75>.4', '1.1>.75 .75>.4'], bpm: 104, mark: 'p', lead: '12 12', one: 'B4p 1,F#5p .5,n:E5p .5,r .5,G5p .5,r 1|F#5p 1,F#5pt1 1,r .5,n:E5p .5,C5p 1', two: 'r 1,B3p 1,F#4p .5,n:E4p .5,r .5,G4p .5|r 1,F#4p 1,F#4pt1 1,r .5,n:E4p .5', band: [rests(2, 4), rests(2, 4), rests(2, 4)] },
      { name: 'up', bpm: 104, mark: 'mf', lead: '2 2', one: `E4- 1,r .5,f:B3_ .5,${PON}- 1,G4- .5,n:F#4- .5|E4t1- 1,r 1,>1-12 2`, two: bars(HOP(two(6)).replace(/^s9/, 'C5+n:C4'), BOW(two(6), '', '+f:G4')),
        band: ['r 2,B4_ 2|=B4_< 2,r 2', 'r .5,E4xu .5,E4x 1,r 1,B3x .5,B3xu .5|B3x .5,B3xu .5,B3x .5,B3xu .5,r 2', 'A2_ 2,G2_ 2|B2p 2,r 2'] },
      { name: 'top', place: ['.4 .35 .3 .2 .1 0 .75', '.4 .35 .3 .2 .1 0 .15'], bpm: 104, mark: 'ff', lead: '12 12 12 12 12 12 2 2 2 2',
        one: bars('E4/B4/E5! .5,f:F#5_ .25,f:G5_ .25,B5!+n:B4 .5,n:G5 .5,r .5,D6!+n:B5 .5,r 1', 'B5+n:B4 1,B5+f:B4 .5,f:B5- .5,r .5,n:G5 .5,F#5t1 1', 'G5!+f:E5 2,F#5 .5,n:G5 .5,D6!+f:B5 1', 'B5!+n:B4 2,G5 .5,n:B5 .5,G5+f:B4 1', 'F#5w! 2,E5 .5,n:G5 .5,B5!+n:B4 1', 'G5! 1,f:E5_ .5,f:C5_ .5,>1-12 1.5,r .5', HOP(one(5)), BOW(one(5), 't2', '+f:B4'), HOP(one(7)), BOW(one(7), '', '+f:B4')),
        two: [bars('E4!+f:E3 .5,f:F#4_ .25,f:G4_ .25,B4 .5,n:G4 .5,r .5,B4!+n:G4 .5,r 1', 'B4 1,B4t1 .5,f:B4- .5,r .5,n:G4 .5,F#4 1', HOP(two(1), 't1'), BOW(two(1), 't2'), HOP(two(3), 't1'), BOW(two(3), 't2'), 'E3/B3/E4w! 2,C4! .5,n:E4 .5,G4t1!+n:G3 1', 'F#4! 4', 'E3/G3/C4w!+n:C5 2,B3!+n:B4 .5,n:C4 .5,F#4t1!+n:F#5 1', 'E4!+n:E3 1,f:B3_ .5,f:E4_ .5,>1-13 1.5,r .5'), bars(rests(7, 4), 'n:*F#4 3,f:E4_ .5,f:G4_ .5', rests(2, 4))],
        band: [bars('B4 4', '=B4> 2,-A4 1.5,r .5', 'E5 4', '=E5> 3,r 1', 'D5> 4', '-C5 2,r 2', 'B4 2,-A4 2', '=A4 3,r 1', 'A4 2,-B4 2', '-E5 2.5,r 1.5'),
          bars('E4x 2,B3x 1,E4x .5,E4xu .5', 'B3x 2,E4x 1,B3x .5,B3xu .5', 'E4x 2,A3x 1,B3x .5,B3xu .5', 'B3x 2,E4x 1,E4x .5,E4xu .5', 'B3x 2,E4x 1,B3x .5,B3xu .5', 'E4x 2,B3x 1,E4x .5,E4xu .5', 'E4x 2,E4x 1,B3x .5,B3xu .5', 'B3x 2,E4x 1,E4x .5,E4xu .5', 'E4x 2,E4x 1,B3x .5,B3xu .5', 'E4x 2,E4x 1,B3x .5,B3xu .5'),
          'E2! 2,B2p 2|D2! 2,A2! 2|C2! 2,A2! 2|G2! 2,G2 2|D2! 2,A2! 2|C2! 2,G2! 2|E2! 2,A2! 2|D2! 2,A2! 2|A2 2,B2p 2|E2! 2,E2 2'] },
      { name: 'first light', bpm: 104, mark: 'mf', lead: '1/2 1/2 1/2',
        one: bars(`${DOWN(one(7))},C4- .5,n:F#4_ .5,E4- .5,n:B3_ .5`, `${DOWN(one(5), 't1')},B3- .5,n:E4_ .5,C4- .5,n:E4_ .5`, `${DOWN(one(3), 't1')},E3- .5,n:B3_ .5,E4- .5,n:B3_ .5`),
        two: bars(`E3- .5,n:B3_ .5,E4- .5,n:B3_ .5,${DOWN(two(6))}`, `G3- .5,n:E4_ .5,B3- .5,n:E4_ .5,${DOWN(two(4), 't1')}`, `B3- .5,n:E4_ .5,G3- .5,n:E4_ .5,${DOWN(two(2), 't1')}`),
        band: ['B4_. .25,B4_. .25,E5_ .5,/B4_> 1,r 2|r 4|r 2,E5_ 2', bars('E4x .5,E4xu_ .5,E4x .5,E4xu_ .5,E4x .5,B3xu_ .5,E4x .5,B3xu_ .5', 'E4x .5,E4xu_ .5,B3x .5,B3xu_ .5,E4x .5,E4xu_ .5,E4x .5,E4xu_ .5', 'B3x .5,B3xu_ .5,E4x .5,E4xu_ .5,E4x .5,E4xu_ .5,E4x .5,E4xu_ .5'), 'E2 2,C3_ 2|B2p 2,G2 2|F#2 2,E2 2'] },
      { name: 'places', bpm: 104, mark: 'mf', lead: '12 12 12 12 12', one: 'C5 1,G5 .5,n:F#5 .5,B5+n:B4 2|G5 1,G5 1,F#5 1,E5 1|G4v1 2,F#4w 2|E3/B3/E4 2,B4p 2|B4p 4',
        two: 'C4 1,G4 .5,n:F#4 .5,B4 2|G4 1,G4t1 1,F#4 1,E4 1|E4v1 2,B3 2|B3/E4/B4 1,E5\' 1,r 1,E5\' 1|r 4',
        band: ['=E5_> 4|=E5_ 4|r 4|E4_> 2.5,r 1.5|r 4', 'E4x 1,E4x_ 1,E4x 1,E4x_ 1|E4x 1,E4x_ 1,B3x 1,E4x_ 1|E4x_ 1,E4x_ 1,B3x_ 1,B3x_ 1|E3+B3 4|r 4', 'C2 2,G2 2|E2 2,B2p 1,E2 1|C2_ 2,B2p 2|E2 4|r 4'] },
    ],
  });
  for (const [N, v] of [[p.notes, .15], [p.second.notes, .32]]) for (const n of N) if (n.tech === 'tremolo') n.v = v;      // a leg that trembles is hardly heard, and at the top the long tones of koto 2 leave room for the hop: the notation has no sign for that
  return bend(p, { lamps: [[0, 96]], 'first steps': [[0, 96], [8, 97]], company: [[0, 97], [32, 101]], fans: [[0, 101], [8, 98], [32, 97]], corridor: [[0, 97], [4, 96], [16, 96]], tiptoe: [[0, 96]], up: [[0, 97], [8, 103]], top: [[0, 103], [8, 104], [36, 104], [40, 103]], 'first light': [[0, 104], [8, 104], [12, 100]], places: [[0, 98], [4, 93], [8, 84], [12, 70], [16, 64], [20, 64]] },
    [['first steps', 0], ['fans', 28], ['corridor', 0, 'mp'], ['corridor', 4, 'p'], ['corridor', 8, 'mf'], ['corridor', 15, 'p'], ['up', 0], ['up', 7.5, 'f'], ['top', 0], ['top', 8, 'f'], ['top', 32, 'ff'], ['top', 39, 'f'], ['first light', 4]]);
},
'hoshiai': function ({ piece: build, phrased, bend, strings, flute, bars, rests }) {
  const piece = score => phrased(build(score), {
    grips: [{ '6/5': 10, '13/11': 6 }, { '5/3': 9, '2/4': 10, '10/8': 13, '8/6': 2, '8/9': 3, '3/1': 7, '9/7': 12 }],
    sway: [4.15, 19], breath: [220, 34],
    arcs: { across: [.1, .9, .4, -.7, .1, 1.2, .6, -1], river: [0, .8, .2, 1.1, 0, 1.35, .2, .9], meeting: [-1, -.2, .6, 1.4, .6, -.9], sky: [.7, .4, 1, .1, .4, .7, 1.4, -.5], parting: [1, .3, .7, -.2, -1, -1.3], 'next year': [0, .65, -.65, -2] },
    under: { 'river 4': -.9, 'river 6': -2.4, 'sky 1': -1.3, 'parting 6': -1.8 }, solo: { 'river 8': 2 }, trim: { shakuhachi: 1.55 }, balance: { shakuhachi: { 'river 6': -1.9, 'parting 5': -3.8, 'parting 6': -4.1, 'sky 1': -1.8 } }, shape: (part, k, beat, along) => part === 'parting' ? (k ? -.8 : .8) * Math.cos(Math.PI * along) : 0, quicker: part => part === 'parting' ? -.38 : 0,
    tone(n, at) { if (at === 'river 4' || at === 'river 6') { n.v *= .88; n.swell = .6; } if (at === 'parting 5') n.swell = .48; if (at === 'parting 6') { n.len *= .74; n.swell = .45; } },      // the shakuhachi leaves the last word of every exchange to a koto
  });
  const ONE = strings('G3 A3 B3 D4 E4 G4 A4 B4 D5 E5 G5 A5 B5'), TWO = strings('D3 E3 G3 A3 B3 C4 D4 E4 G4 A4 B4 D5 E5');
  const wind = (part, beat, mark) => [[part, beat - .3, mark], [part, beat, 'pp'], [part, beat + .5, mark]];      // the paper strips rustle: a quick slide of koto 2, so soft that one hardly notices it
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
},
'hyakki-yagyo': function ({ piece: build, phrased, bend, strings, sangen, bass, bars, rests }) {
  const piece = score => phrased(build(score), {
    grips: [{ '1/2': 7, '2/1': 5, '4/2': 7 }, { '10/10': 5, '11/11': 6, '7/5': 1, '9/7': 2, '4/2': 7 }],
    sway: [5, 17],
    arcs: { march: [.4, 0, .8, -.3, .5, 0, 1, .2], 'drips and drums': [.4, -.5, .9, 1.25], dance: [.25, .7, 1, -.4, .35, .85, 1.35, -.3], whole: [.2, .6, 1.1, 1.5, .6], steps: [-.5, -1.5] },
    under: { 'march 4': -1.3, 'march 5': -1.3 },
  });
  const NIGHT = 'D3 G3 G#3 C4 D4 D#4 G4 G#4 C5 D5 D#5 G5', DEEP = strings('C2 D2 D#2 G2 G#2 A2 C3 D3 D#3 E3 G3 G#3 A3 C4 D4 D#4 E4');
  const call = (a, b, c) => `${a} 1,${a} .5,n:${b} .5,${c} 1,r 2`, foot = (one, hop, four, b, c) => `${one} 2.5,n:${hop}- .5,${four} .5,n:${b} .5,${c} 1`;
  const UNDER = 'r 2.5,f:G3_ .5,r 1.5,f:G3_ .5', LAST = 'r 4.5,f:G3_ .5', TWO = 'r 1,f:G3_ 1,r 3';
  const SONG = ['D5w+n:D4 3,C5 .5,n:D#5 .5,D5 .5,n:C5° .5', 'C5w+n:C4 3,C5 .5,n:G#4 .5,G4t1 .5,n:C5° .5', 'D#5+n:G4 3,D5t1 1,C5 .5,n:C5° .5', 'G#4+n:G#3 1,C5t2+n:C4 2,D#5+n:G4 2'], HOME = ['D5w+n:D4 3,C5 .5,n:D#5 .5,D5t1 .5,n:C5° .5', 'C5w+n:C4 3,C5 .5,n:G#4 .5,G4t1 .5,n:C5° .5', 'G5!+n:G4 3,D#5 .5,n:D5 .5,C5t2 .5,n:C5° .5', 'G#4+n:G#3 1,C5t2+n:C4 2,D5w+n:D4 2'];
  const BELOW = ['r 2,f:G4_ .5,f:G3_ .5,r 2', 'r 2,f:G4_ .5,f:G3_ .5,r 2', 'r 2,f:C4_ .5,f:G3_ .5,r .5,n:D4_ .5,r 1', 'r .5,f:D#4_ .5,r 1.5,f:D#4_ .5,r 2'];
  const HOLE = ['D4+n:D3 .5,f:G3_ .5,D4 .5,n:G#4 .5,G4t1 .5,~G3 .5 1,r .5,n:G#4 .5,G4 1', 'C4+n:G3 .5,f:G3_ .5,C4 .5,n:D#4 .5,D4t1 .5,~G3 .5 1,r .5,n:D#4 .5,D4 1', 'C4+n:G3 .5,f:G3_ .5,G3 .5,n:D4 .5,C4t2 .5,~G3 .5 1,r .5,n:D4 .5,C4 1', 'G#4+n:G#3 1,G4 .5,n:D#4 .5,C4 1,G4- 2'];
  const DRUM = ['D4+n:D3 .5,f:G3_ .5,D4 .5,n:G#4 .5,G4+n:G3 1,G#4 .5,n:G#4 .5,G4t1+n:G3 1', 'C4+n:G3 .5,f:G3_ .5,C4 .5,n:D#4 .5,D4+n:G3 1,D#4 .5,n:D#4 .5,D4t1+n:G3 1', 'C4+n:G3 .5,f:G3_ .5,G3 .5,n:D4 .5,C4+n:G3 1,G3 .5,n:D4 .5,C4t2+n:G3 1', 'G#4+n:G#3 1,G4 .5,n:D#4 .5,C4 1,G4- 2'];
  const S = ['D3+G3! .5,G3u .5,r 1,D3 .5,C4u .5,G#3+D#4! 1,G3 1', 'D#3+G3! .5,G3u .5,r 1,D3 .5,C4u .5,D#3+G#3! 1,D3 1', 'C4+G4! .5,G3u .5,r 1,G3 .5,C4u .5,G3+D4! 1,C4 1', 'G#3+D#4! .5,G#3u .5,r 1,G#3 .5,C4u .5,C4+G4 1,G3 1'], WALK = ['D3+G3! 1,G3u 1,D3 1,G#3! 1,G3u 1', 'D#3+G3! 1,G3u 1,D3 1,G#3! 1,D3u 1', 'C4+G4! 1,G3u 1,G3 1,G3! 1,C4u 1', 'G#3+D#4! 1,C4u 1,G#3 1,D3+G3! 2'];
  const B = ['D2! 2,D2x .5,r .5,G#2x .25,r .25,G#2x .25,r .25,G2x .5,C2 .5', 'G2! 2,G2x .5,r .5,D#2x .25,r .25,D#2x .25,r .25,D2x .5,C2 .5', 'C2! 2,C2x .5,r .5,G2x .25,r .25,G2x .25,r .25,C2x .5,C2 .5', 'G#2! 2,G#2x .5,r .5,G2x .25,r .25,G2x .25,r .25,G2x .5,C2 .5'], STEPS = ['D2! 3,G#2! 1,G2! 1', 'G2! 3,D#2! 1,D2! 1', 'C2! 3,G2! 1,C2! 1', 'G#2! 3,D2! 2'];
  const p = piece({
    id: 'hyakki-yagyo', title: 'Hyakki yagyō', scene: 'spirits', both: true, even: true, expressed: true, strings: strings(`${NIGHT} A5`), second: strings(`${NIGHT} G#5`), bar: 5, taste: [1, 0, 14.9], players: [sangen(1.25, strings('D3 G3 D4')), bass(.092, DEEP)],
    sections: [
      { name: 'far', bpm: 124, mark: 'p', lead: '2 1/2 1/2 2/1', place: ['1 .8/1.2 .8/1.2 1/1.3', '1 1/1.3 1/1.3 .8/1.2'],
        one: [bars('D3- 3,G3- 2', call('D4p', 'G#4p', 'G4p'), call('C4p', 'D#4p', 'D4p'), foot('G3-', 'C4', 'G3-', 'D5p', 'C5p')), bars('r 5', UNDER, LAST, 'r 1,f:C4_ 1,r 3')],
        two: [bars('r 3.5,n:G#4p .5,G4p 1', foot('D3-', 'D4', 'G3-', 'G#4p', 'G4p'), foot('G3-', 'G3', 'D3-', 'D#4p', 'D4p'), call('G3p', 'D4p', 'C4p')), bars('r 5', TWO, TWO, LAST)],
        band: [rests(4, 5), 'D2_ 5|D2_ 5|G2_ 5|C2_ 5'] },
      { name: 'march', bpm: 124, mark: 'mp', lead: '2/1 2/1 1/2 1/2 2/1 2/1 1/2 12', place: ['.6/1 .6/1 0/.6 0/.6 .6/1 .6/1 0/.6 0', '0/.6 0/.6 .6/1 .6/1 0/.6 0/.6 .6/1 0'],
        one: [bars(foot('D3', 'D4', 'G3', 'G#4', 'G4t1'), foot('G3', 'G3', 'D3', 'D#4', 'D4t1'), call('G4', 'D5', 'C5t2'), 'G#4 1,G4 .5,n:D#4 .5,C4t2 1,r .5,n:D#4- .5,C4- 1', foot('D3!+n:G3', 'D3', 'D3!+n:G3', 'G#3!+f:D#4', 'G3!+n:D4'), foot('G3', 'G3', 'D3', 'D#5+f:G#4°', 'D5+n:G4°'), 'C5t2+n:C4 1,C5 .5,n:D#5 .5,D5 1,r 2', 'G#4+n:G#3 1,D#4 .5,n:C4 .5,G3 1,D3 .5,n:G3- .5,D4w- 1'), bars(TWO, TWO, UNDER, 'r 3,f:G3_ 1.5,f:G3_ .5', TWO, TWO, UNDER, 'r 5')],
        two: [bars(call('D4', 'G#4', 'G4t1'), call('C4!', 'D#4', 'D4t1'), foot('C4', 'C4', 'G3', 'D5', 'C5t2'), 'G#3 2.5,n:G3- .5,G4w 2', call('D4', 'G#4', 'G4t1'), call('C4!', 'D#4', 'D4t1'), foot('G3', 'D4', 'G3', 'D#5', 'D5t1'), 'C5+n:C4 1,G#4 .5,n:G4 .5,D#4 1,D4w+n:D3 2'), bars(UNDER, LAST, TWO, 'r 1,f:D#4_ 1,r 3', LAST, LAST, 'r 1,f:G4_ 1,r 3', 'r 5')],
        band: [bars('D3 1,r 1,G3u_ 1,D3 1,G3u_ 1', 'G3 1,r 1,G3u_ 1,D3 1,G3u_ 1', 'C4 1,r 1,G3u_ 1,G3 1,C4u_ 1', 'G#3 1,r 1,C4u_ 1,G3_ 1,C4u_ .5,D3u_ .5', 'D3 1,G3u 1,D3 1,G3 1,D3u 1', 'G3 1,C4u 1,G3 1,D3 1,G3u 1', 'C4 1,G3u 1,D3 1,G3 1,D3u 1', 'G#3 1,C4u 1,G3 1,D3! 1,D3u 1'),
          'D2x 2,r 1,G2x .5,r 1.5|G2x 2,r 1,D2x .5,r 1.5|C2x 2,r 1,G2x .5,r 1.5|G#2x 2,r 1,G2x .5,r 1.5|D2x! 2,r 1,D2x .5,r 1.5|G2x 2,r 1,D2x .5,r 1.5|C2x! 2,r 1,G2x .5,r 1.5|G#2x! 2,r 1,D2x! 2'] },
      { name: 'one by one', bpm: 124, mark: 'mf', lead: '1 1 2 2', place: ['-1 -1 .6', '.6 .6 0'],
        one: [bars('C5 .5,n:G4 .5,D5 .5,n:G4 .5,C5t2 1,D5 .5,n:G4 .5,C5t2 1', 'C5 .5,n:G4 .5,D#5 .5,n:G4 .5,D5t1 1,D#5 .5,n:G4 .5,D5t1 1', 'D3 1,D3 .5,n:G#3 .5,G3 1,r .5,n:G#3 .5,G3 1', 'G#3 1,G3 .5,n:D#4 .5,C4t2 1,r .5,n:D#4 .5,D4t1 1'), bars('r 2.5,f:C4_ .5,r 1.5,f:C4_ .5', 'r 2.5,f:C4_ .5,r 1.5,f:C4_ .5', 'r 2.5,f:D3_ .5,r 1.5,f:D3_ .5', LAST)],
        two: [bars('G3 1,G3 .5,n:D4 .5,C4t2 1,r .5,n:D4 .5,C4 1', 'C4 1,C4 .5,n:D#4 .5,D4t1 1,r .5,n:D#4 .5,D4 1', '>7-10 1,D5- 2,C5^2~@.5 2', '>8-11 1,D#5- 2,D5w 2'), bars(UNDER, UNDER, 'r 1,n:*D5 2,r 1.5,f:G4_ .5', 'r 1,n:*D#5 2,r 1.5,f:C5_ .5')],
        band: ['G3 .5,G3u .5,r 1.5,C4u! .5,D3 1,G3 1|G3 .5,G3u .5,r 1.5,C4u! .5,G#3 1,G3 1|D3 1,G3u 1,D3 1,C4 1,G3u 1|G#3 1,G3u 1,C4 1,D3 1,G3u 1', 'C2! 3,G2x .5,r 1.5|G2! 3,G#2x .5,r 1.5|D2! 3,G#2x .5,r 1.5|G#2! 3,D2! 2'] },
      { name: 'ladies', bpm: 124, mark: 'mf', lead: '2 2 1 1',
        one: [bars('D3- 1,n:G3- 1,G3/D4- 3', 'C4- .5,n:D#4- .5,D4t1- 1,C4- 3', 'G4/C5/D#5 3,D5t1 1,C5 1', 'C4/D#4/G#4 1,C5^2~@.5 2,D#5 2'), bars('r 2.5,f:G4_ .5,r 2', 'r 2.5,f:G3_ .5,r 2', 'r 1.5,f:C4_ .5,r 3', 'r 3.5,f:C5_ .5,r 1')],
        two: [bars('D4/G4/D5^1~@.5 3 1.8,C5 .5,n:D#5 .5,D5t1 1', 'D#4/G4/C5w 3,C5 .5,n:G#4 .5,G4t1 1', 'C4- .5,n:G#3- .5,G3- 1,G4w- 3', 'C4- 2,G4- 1,G#4- 2'), bars('r 1,f:G4_ 1,r 3', 'r 1.5,f:G4_ .5,r 3', 'r 3.5,f:D4_ .5,r 1', TWO)],
        band: ['r 1,G3 1,G3 1,r 1,G3u 1|r 1,G3 1,G3 1,r 1,G3u 1|r 1,G3 1,G3 1,r 1,C4u 1|r 1,C4 1,C4 1,r 1,C4u 1', 'D2 3,G#2x .5,r 1.5|G2 3,D#2x .5,r 1.5|C2 3,G2x .5,r 1.5|G#2 3,C2x .5,r 1.5'] },
      { name: 'drips and drums', place: ['.15/.8 .15/.8 .7 .45', '.8/.15 .8/.15 .7 .45'], bpm: 124, lead: '12 12 12 12',
        one: bars('D#5 1.5,n:D#4° .5,G#4 1.5,n:G#4° .5,C5 1', 'r .5,n:C5° .5,D#5 1.5,f:D#4° .5,G5 1.5,f:G4° .5', 'D3+f:G3 1,D3 .5,n:G#3 .5,G3+f:D3 1,G#3 .5,n:G#3 .5,G3+f:D3 1', 'C4+f:G3 1,C4 .5,n:D#4 .5,D4t1 1,>1-12 2'),
        two: [bars('r .5,n:G#4° .5,C5 1.5,f:C4° .5,D#5 1.5,f:C5° .5', 'G5 1.5,n:G4° .5,C5 1.5,n:C5° .5,D5 1', 'D4+f:G3 1,D4 .5,n:G#4 .5,G4+f:D4 1,G#4 .5,n:G#4 .5,G4t1+f:D4 1', 'C5t2+f:G4 1,C5 .5,n:D#5 .5,D5 1,D5- 2'), 'r 5|r 5|r 5|r 3,n:*G4 2'],
        band: ['G#3 1,r 1,G#3u_ 1,C4 1,G#3u_ 1|G3 1,r 1,C4u_ 1,C4 1,G3u_ 1|D3! 1,D3u 1,G3 1,G#3! 1,G3u 1|C4! 1,C4u 1,D3 1,D3! 1,D3u 1', 'G#2 3,D#2x .5,r 1.5|C2 3,G2x .5,r 1.5|D2! 3,G#2x .5,r 1.5|C2! 3,D2! 2'] },
      { name: 'gate', bpm: 124, mark: 'f', lead: '2 2 2 2', place: [null, '0/1'],
        one: bars('G3 .5,f:G3_ .5,G3 .5,n:D#4 .5,D4 .5,f:C4_ .5,r .5,n:D#5- .5,D5- .5,n:C5° .5', 'G3 .5,f:G3_ .5,G3 .5,n:G#3 .5,D3 .5,f:G3_ .5,r .5,n:G#4 .5,G4t1 .5,n:C5° .5', 'C4 .5,f:G3_ .5,C4 .5,n:G4 .5,G4t1 .5,f:C4_ .5,r .5,n:G5 .5,G5 .5,n:C5° .5', 'C4 .5,f:G#3_ .5,C4 .5,n:G#3 .5,G#3 1,>11-2 2'),
        two: [bars('D4+n:D3 1,D4 .5,n:G#4 .5,G4t1+n:G3 .5,~G3 .5 1,r .5,n:G#4 .5,G4+n:G3 1', 'C4+n:G3 1,C4 .5,n:D#4 .5,D4t1+n:G3 .5,~G3 .5 1,r .5,n:D#4 .5,D4+n:G3 1', 'G4+n:C4 1,G4 .5,n:D5 .5,C5t2+n:C4 .5,~G3 .5 1,r .5,n:D5 .5,C5+n:C4 1', 'G#4+n:G#3 1,G4 .5,n:D#4 .5,C4t2 1,G4w+n:C4 2'), bars(LAST, LAST, LAST, 'r 5')],
        band: [bars(S), bars(B)] },
      { name: 'dance', place: ['.45 .4 .35 .2 -.15 0 -.15 0', '-.15 0 -.15 0 .45 .4 .35 .2'], bpm: 124, lead: '12 12 12 12 12 12 12 12',
        one: [bars(HOLE, HOME), bars(rests(3, 5), 'r 3,n:*C4 2', BELOW)], two: [bars(SONG, DRUM), bars(BELOW, rests(3, 5), 'r 3,n:*D4 2')],
        band: [bars(S, WALK), bars(B, STEPS)] },
      { name: 'all', bpm: 124, mark: 'ff', lead: '12 12 12 12',
        one: bars('D4+f:D3 1,D4 .5,n:G#4 .5,G4t1+n:G3 1,r .5,n:G#4 .5,G4+f:G3 1', 'G4+f:G3 1,G4 .5,n:D5 .5,C5t2+n:C4 1,r .5,n:D5 .5,C5+f:C4 1', 'C5+f:C4 1,C5 .5,n:D#5 .5,D5t1+n:D4 1,r .5,n:D#5 .5,D5+f:D4 1', 'C5+f:C4 1,G#4 .5,n:G4 .5,D#4 1,D4w+f:D3 2'),
        two: bars('D5+f:D4 1,D5 .5,n:G#5 .5,G5!+f:G4 1,r .5,n:G#5 .5,G5!+n:G4 1', 'G5!+f:G4 1,G5! .5,n:G5! .5,D#5+f:G4 1,r .5,n:G5! .5,D#5+f:G4 1', 'C5+f:C4 1,C5 .5,n:G#5 .5,G5!+f:G4 1,r .5,n:G#5 .5,G5!+n:G4 1', 'C5+f:C4 1,G#5 .5,n:G5! .5,D#5 1,>10-1 2'),
        band: ['D3+G3! 1,D3+G3 1,G3+D4! 1,r 1,G3+D4! 1|G3! 1,G3 1,C4+G4! 1,r 1,C4+G4! 1|C4+G4! 1,C4+G4 1,G3+D4! 1,r 1,G3+D4! 1|C4+G4! 1,G#3+D#4 1,D#3 1,D3+G3! 2', 'D2! 1,D2 1,G2! 2,G2! 1|G2! 1,G2 1,C2! 2,C2! 1|C2! 1,C2 1,D2! 2,D2! 1|C2 1,G#2_ 1,D#2_ 1,D2x 2'] },
      { name: 'first light', bpm: 124, mark: 'mp', bar: 6, lead: '1/2 2/1',
        one: bars('D4 1,D4 .5,n:G#4 .5,G4t1 1,r 1,D3 1,D4 1', 'G3- 3,D#4^1@.75! 3'), two: bars('D3 3,G#4^1@.75! 3', 'C4! 1,C4! .5,n:D#4 .5,D4t1 1,r 1,G3 1,G4 .5,n:C5 .5'), band: ['D3 5,D3u_ 1|G3 5,G3u_ 1', 'D2x 2,r 3,A2x_ 1|C2x_ 2,r 3,G2x_ 1'] },
      { name: 'whole', place: ['0/.7 .7/0 .35 .15 0', '.7/0 0/.7 .35 .15 0'], bpm: 124, mark: 'mf', bar: 6, lead: '1/2 2/1 12 12 12',
        one: [bars('D5+n:D4 1,D5 .5,n:A5 .5,G5!+n:G4 1,r 3', 'G3- 2,D3- 1,C5 1,D5^2@.1 1,D5 1', 'G5!+n:G4 3,D5+n:D4 1,C5t2 2', 'G#4^1@1! 3,C5t2+n:C4 3', 'D5+n:D4 1,D5 .5,n:A5 .5,G5!+f:G4 1,D5+n:D4 1,A5!+f:D5 1,G5!+f:G4 1'), bars('r 4.5,f:A5_ .5,r 1', 'r 6', 'r 1.5,f:G4_ .5,f:C5_ 1,r 3', 'r 1,n:A5- 2,r 3', 'r 6')],
        two: [bars('D3- 2,G3- 1,D4 1,G#4^1@.1 1,G4t2 1', 'C4! 1,C4! .5,n:D#4^1@.1 .5,D4t2 1,r 3', 'C4 1,C4 .5,n:D4 .5,G4t2 1,D4 1,C4 .5,n:C4 .5,D4 1', 'D#4^1@1- 3,C4 1,G4 1,C5 1', 'D4+n:D3 1,D4 .5,n:D5 .5,G4t2+f:G3 1,D4+n:D3 1,D5+f:D4 1,G4+f:G3 1'), bars('r 1,f:D4_ 1,r 4', 'r 3,f:C4_ 1,f:G4_ 2', 'r .5,f:G4_ .5,r 1.5,f:C5_ .5,r .5,f:G4_ .5,r 2', 'r 6', 'r 6')],
        band: ['D3! 1,r 1,D3u 1,D3! 1,r 1,G3u 1|G3 1,r 1,G3u 1,C4 1,r 1,G3u 1|C4 1,r 1,G3u 1,G3 1,C4 1,G3u 1|C4 1,A3 1,E4u 1,C4 1,r 1,G3u 1|D3+A3! 1,r 1,D3u 1,D3+A3! 1,r 1,G3u 1', 'D2x! 2,r 1,A2x 2,r 1|C2x 2,r 1,G2x 2,r 1|C2x 2,r 1,G2 1,C2x 2|C2x_ 1,A2x_ 2,C2x_ 2,r 1|D2x! 2,r 1,A2x! 2,r 1'] },
      { name: 'steps', bpm: 124, mark: 'f', bar: 6, lead: '1/2 12',
        one: bars('C5+n:C4 1,G#4^1@.1! 1,G4t2 1,C4- 2,G3- 1', 'D3/D4/D5!+n:A5 3,D3 1,n:D5° 2'), two: bars('C4- 2,G3- 1,D#4^1@.1! 1,D4t2 1,C4 1', 'D3/D4!+n:D5 3,r 2,D3p- 1'),
        band: ['C4 1,r 1,G3u 1,G3 1,G3 1,G3 1|D3+A3! 6', 'C2x 2,r 1,C2x_ 1,G2x_ 1,C2x_ 1|D2+A2_ 3,r 3'] },
    ],
  });
  for (const n of [...p.notes, ...p.second.notes]) if (n.strings) n.v = .3;
  return bend(p, { far: [[0, 104], [20, 108]], march: [[0, 108], [40, 114]], 'one by one': [[0, 114], [20, 116]], ladies: [[0, 116]], 'drips and drums': [[0, 116], [20, 120]], gate: [[0, 120], [20, 122]], dance: [[0, 122], [40, 124]], all: [[0, 124], [10, 123], [20, 112]], 'first light': [[0, 110], [6, 97], [12, 90]], whole: [[0, 89], [12, 90], [18, 86], [24, 81], [30, 74]], steps: [[0, 73], [6, 63], [12, 58]] },
  [['far', 0], ['march', 0], ['one by one', 10, 'mp'], ['one by one', 12.5, 'f'], ['one by one', 15, 'mp'], ['one by one', 17.5, 'f'], ['drips and drums', 0, 'mf'], ['all', 15], ['first light', 0], ['first light', 3, 'f'], ['first light', 6, 'mp'], ['first light', 9, 'f'], ['whole', 0], ['steps', 8.5, 'mp']]);
},
'hyu-dorodoro': function ({ piece: build, phrased, bend, strings, flute, sangen, bass, bars, times, rests, up }) {
  const piece = score => phrased(build(score), {
    grips: [{ '1/2': 7, '5/3': 8, '4/2': 7, '9/7': 2, '6/4': 1, '10/8': 3, '11/9': 4, '12/11': 6, '3/1': 9, '2/1': 9, '8/6': 11 }, { '1/2': 7, '2/1': 9, '4/2': 7, '6/4': 1, '5/3': 8, '11/9': 4, '12/11': 6, '7/6': 11 }],
    sway: [4.9, 19], breath: [175, 35],
    arcs: { mist: [0, .4, -.5, .3, 0, -.4, .7, 0, 1.5, .6, 1.1, 1.6], partners: [0, .7, -.3, 1, .1, .7, -.3, 1.1, -.2, 1.35], moon: [0, .6, 1, -.5, 0, .6, 1, -.5, .3, 1, .3, 1.1, .6, 1.2, .7, -.7], bow: [.1, .8, .1, -.6, .3, -.6, -1.1, -.3, -1.5, -2] },
    under: { 'mist 9': -2.8, 'partners 10': -1 }, solo: { 'partners 10': 1 }, trim: { shamisen: 1.15 }, balance: { shakuhachi: { 'moon 4': -1.3 }, shamisen: { 'partners 3': -1, 'partners 10': -1.2, 'everybody 1': -1, 'everybody 10': -1 } },
  });
  const BOTH = strings('D3 A3 A#3 D4 D#4 F#4 A4 A#4 D5 D#5 F#5 A5 A#5');      // the same for both kotos, so that they can change places at any moment. G is missing: the bass stands on it, and at the end of "moon" both press a string up to it
  const DEEP = strings('D2 D2 D#2 F#2 G2 A2 A#2 D3 D#3 F#3 G3 A3 A#3 D4 D#4 F#4 A4');      // two strings on D2: the first is the temple bell and may ring, the second is the drum
  const FALL = 'D5! 1.5,f:A#4 .5,A4 1', OPEN = 'D4/F#4/D5 1.5,f:A#4 .5,A4t1 1', LAUGH = 'D5t1!+n:D4 1.5,f:A#4 .5,A4 1', LIGHT = 'D5t1 1.5,f:A#4 .5,A4 1', BROAD = 'D5+n:D4 1.5,f:A#4 .5,A4+n:A3 1', LOW = 'D4 1.5,f:A#3 .5,A3 1';
  const FROM_A = 'A4t1+n:A3 1.5,f:F#4 .5,D#4 1', FROM_B = 'A#4+n:A#3 1.5,f:A4 .5,F#4t1 1', HOME = 'F#4 1.5,f:A4 .5,A#4+n:A#3 1';
  const GLIDE = 'r 1,D5^1! 2', GLIDE_A = 'r 1,A4^1! 2', HIGH = 'r 1,F#5+n:F#4 2', HIGHER = 'r 1,A5!+n:A4 2', WAVE = 'r 1,A5+n:A4 1,F#5+n:F#4 1';
  const BONES = 'r 1,A#3 1,D4 1';      // the steps upside down: two knocks, and a stamp on the next ONE
  const knock = (a, b, low, on = low) => `r 1,${a}p-+n:${low}p_ 1,${b}p-+n:${on}p_ 1`;      // whoever has no tune is a bone: a bare finger on two and three
  const low = list => list.split(' ').map(x => `${x}x 1.5,r 1.5`), bones = (a, b = a, mark = '') => `r 1,${a}x${mark} 1,${b}x${mark} 1`, rattle = (a, b = a, mark = '') => `r 1,${a}x${mark} .5,${a}ux_ .5,${b}x${mark} 1`, full = (one, a, b = a) => `${one} 1,${a}x .5,${a}ux_ .5,${b}x 1`;
  const swoop = (from, n, last) => Array.from({ length: Math.abs(n) - 1 }, (_, i) => `/${up(from, Math.sign(n) * (i + 1))}_ ${i === Math.abs(n) - 2 ? last : .25}`).join(',');      // a slow glide of the shakuhachi: every half tone on the way slides into the next, n of them, up or down
  const ROLL = [null, ['p_', 'p_'], ['p', 'p_'], ['p!', 'p'], ['_', 'p!'], ['', '_'], ['!', '']], beat = (k, one) => k ? [0, 1, 1, 1].map(i => `s${k < 0 ? 3 : 2}${ROLL[Math.min(6, Math.abs(k) + (one && !i ? 1 : 0))][i]} .25`).join(',') : 'r 1', roll = (...n) => n.map((k, i) => beat(k, !i)).join(','), bell = (...n) => `D2_ 1,${n.map(k => beat(k)).join(',')}`;
  const heart = (x = 'D2') => `${x}p! .5,${x}p .5,r 2`;
  const p = piece({
    id: 'hyu-dorodoro', title: 'Hyū-dorodoro', scene: 'graves', both: true, even: true, expressed: true, strings: BOTH, second: BOTH, bar: 3, taste: [1, 0, 17.9], players: [flute(.85), sangen(1.43), bass(.135, DEEP)],
    sections: [
      { name: 'mist', bpm: 148, mark: 'mp', lead: '1 1 1 2 2 2 2 1 12 12 12 2', place: ['1 1 1 1 1 1 1 1 1 1 1 .3', '1 1 1 1 1 1 1 1 1 1 1 .3'],
        one: [bars('D5w!+n:D4 3', 'r 2,A#4!+n:A#3 1', 'A4w!+n:A3 3', 'r 2,A#3p! 1', 'D3- 3', 'n:A4° 1,D4p! 1,r 1', 'r 1,D4p! 1,D4p! 1', 'r 1,D5^1!+n:D4 2', 'D3! 1,D3 1,D3 1', 'D3! 1,D3! 1,D3! 1', 'r 1,D4p! 1,D4p! 1', 'r 1,D4p! 1,D4p! 1'),
          bars(rests(4, 3), 'n:*A3 3', rests(3, 3), times(2, 'r .5,f:D3_ .5,r .5,f:D3_ .5,r .5,f:D3_ .5'), rests(2, 3))],
        two: [bars('D3- 3', 'n:A3° 1,D4p! 1,r 1', 'r 2,D4p! 1', 'r 1,A4^1~!+n:D4 2', 'D4w!+n:D3 3', 'r 2,A#3!+n:A#4 1', 'A3!+n:D3 3', 'r 2,A#3p! 1', 'r .5,A3 1,A3 1,A3 .5', 'r .5,A#3! 1,A#3! 1,A#3! .5', 'r .5,A3! 1,A3! 1.5', '>1-13 2.5,r .5'),
          bars('n:*A3 3', rests(7, 3), times(2, 'f:D3_ .5,r .5,f:D3_ .5,r .5,f:D3_ .5,r .5'), 'f:D3_ 1,f:D3_ 2', 'r 3')],
        band: [bars('r 3', 'r 1,D4^_ 2', '=D4_> 2.5,r .5', 'r 3', 'r 1,D5^_ 2', '=D5w_ 3', `=D5_ .875,${swoop('D5', -5, .25)},/A4_> .625,r .5`, 'r 3', 'r 3', `D5^_ .875,${swoop('D5', 7, .25)},/A5w_ .625`, '=A5_ 3', '-A5_< 2.5,r .5'),
          bars(rests(4, 3), 'r 2,D4x_ 1', rests(5, 3), bones('D4', 'D4', '_'), bones('D4')),
          bars(bell(0, 1), roll(2, 3, 3), roll(3, 3, 3), roll(3, 2, 1), bell(1, 2), roll(2, 3, 3), roll(3, 3, 3), roll(3, 2, -2), bell(0, 1), roll(2, 3, 3), roll(4, 4, 4), roll(4, 4, 5))] },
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
      { name: 'bones', bpm: 148, lead: '2 2 1 1 2 2 1 1', place: ['-1', '-1'],
        one: [bars('r 3', 'r 1,F#5- .5,f:D#5_ .5,F#5- .5,f:D#5_ .5', 'r 1,A#3!+n:A#4! 1,D4!+n:D5! 1', 'F#4t1!+n:F#5 3', 'r 1,D#5-+n:A#4_ 1,r 1', 'F#5-+n:D5_ 1,r 1,A5-+n:F#5_ 1', 'A#3!+n:D3 2,A3!+n:D3 1', 'r 1,D4t1!+n:D3 2'),
          bars(rests(3, 3), 'r 1,n:A#3p_ .5,f:A#3p_ .5,n:A#3p_ .5,f:A#3p_ .5', rests(4, 3))],
        two: [bars('r 1,A#3!+n:A#4! 1,D4!+n:D5! 1', 'D#4w!+n:D#5 3', 'r 3', 'r 1,A#4- .5,f:D#5_ .5,F#5- 1', 'F#4!+n:A#3 2,D#4!+n:A#3 1', 'r 1,D4t1!+n:D3 2', 'r 1,D5-+n:D4_ 1,r 1', 'F#5-+n:D5_ 1,r 1,A5-+n:F#5_ 1'),
          bars('r 3', 'r 1,n:A#3p_ .5,f:A#3p_ .5,n:A#3p_ .5,f:A#3p_ .5', rests(6, 3))],
        band: [bars('=F#5_> 1,r 2', rests(3, 3), 'r 1,F#5^_ 2', '=F#5w_> 2,r 1', 'r 3', 'r 1,A4^_ 2'),
          bars('r 1,A#3x_ 1,D4x_ 1', 'D#4x 1,D#4x .5,D#4ux_ .5,D#4x 1', 'r 1,A#3x_ 1,D4x_ 1', 'F#4x 1,F#4x .5,F#4ux_ .5,F#4x 1', 'F#4x 1,F#4x .5,F#4ux_ .5,D#4x 1', 'A3x_ .5,A3ux_ .5,D4x 1,D4x_ .5,D4ux_ .5', 'A#3x 1,A#3x .5,A#3ux_ .5,A3x 1', 'A3x_ .5,A3ux_ .5,D4x 1,D4x_ .5,D4ux_ .5'),
          bars(low('A#2_ D#2 A#2_ D#2 D#2 D2 F#2 D2'))] },
      { name: 'partners', bpm: 148, lead: '12 12 12 12 1 1 2 12 2 1', place: ['.8 .8 -1 -1 0', '-1 -1 .8 .8 0'],
        one: [bars(LAUGH, HIGH, BONES, 'A4! .5,f:D5_ .5,r 1,D4- 1', 'F#5+n:F#4 1,D#5+n:D#4 1,A#4+n:A#3 1', 'F#4 1,A4^1~@.5! 2', 'A#3 1.5,f:D4 .5,D#4 1', 'D4 1,A5+n:A4 1,F#5+n:F#4 1', 'D4-+n:A3_ 3', 'r 1,A4- 1,F#4w- 1'),
          bars('r 2.5,f:D4_ .5', 'r 2,n:A3_ .5,f:F#4_ .5', rests(3, 3), 'r 2,n:D4_ .5,f:F#4_ .5', rests(4, 3))],
        two: [bars(BONES, 'F#4! .5,f:A4_ .5,r 1,D4- 1', LAUGH, HIGHER, 'F#4- 2,D4- 1', 'r 1,F#4- 2', HOME, 'D5w+n:F#4 3', WAVE, '>13-1 2.5,r .5'),
          bars('r 3', 'r 3', 'r 2.5,f:D4_ .5', 'r 2,n:A3_ .5,f:F#4_ .5', rests(6, 3))],
        band: [bars('=A4_> 1,r 2', 'r 2,F#5_ 1', '=F#5w_> 3', 'r 3', 'r 2,D5^_ 1', '=D5w_> 2,r 1', 'r 1,F#5^_ 2', '=F#5_> 1,r 2', 'r 1,D4^_ 2', '=D4_> 2,r 1'),
          bars(bones('D4'), rattle('A3'), bones('D4'), rattle('A3'), bones('A#3'), rattle('D4'), bones('A#3'), bones('A3'), bones('A3'), bones('D4', 'D4', '_')), bars(low('D2 F#2 A2 D2 A#2_ A2 D#2 D2 D2'), 'D2x_ 2,r 1')] },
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
      { name: 'lantern', bpm: 148, mark: 'p', lead: '1 12 2 1 2 1 12 12', place: ['1', '1'],
        one: 'D4w!+n:D3 3|r 1,A3! 2|~D3 1 1,r 2|r 1,A#3p 1,A#3p 1|~D3 1 1,r 2|r 1,F#4w! 2|A5 1,A5 1,A5 1|>1-13 2.5,r .5',
        two: 'r 3|A#3! 1,r 2|r 2,D5^2~@1! 1 4|~D3 1 1,r 2|D4! 1.5,f:A#3 .5,A3! 1|~D3 1 1,r 1.5,f:F#5_ .5|r .5,F#5 1,F#5 1,f:F#5 .5|A5 .5,f:F#5 .5,A5 .5,f:F#5 .5,A5! 1',
        band: [bars('=D5_> 1,r 2', rests(6, 3), 'r 1,F#5^_< 1.5,r .5'), bars(rests(3, 3), 'r 1.5,A#3x_ 1,A#3x_ .5', 'r 3', 'r 2,D4x_ 1', bones('D4', 'D4', '_'), bones('D4')), bars(times(3, heart()), heart('D#2'), heart(), heart(), roll(1, 2, 2), roll(3, 4, 5))] },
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
      { name: 'bow', bpm: 148, mark: 'f', lead: '12 12 2 1 1 2 12 12 12 1', place: ['0 0 .2 .2 .4 .4 .6 .8 0', '0 0 .2 .2 .4 .4 .6 .8 0'],
        one: bars('D5+n:D4 1.5,f:A#4 .5,A4t1+n:A3 1', HIGH, 'A#3 1.5,f:A3 .5,D4 1', 'r 1,D5^1!+n:F#4 2', FROM_A, 'r 1,F#4- 1,D#4- 1', 'D5+n:D4 1,A#4+n:A#3 1,A4+n:A3 1', 'D3/A3/D4/F#4! 3', 'r 1,A5+n:A4 2', 'F#5+n:F#4 3'),
        two: bars(LOW, 'r 1,D4 1,F#4 1', FROM_B, 'r 1,A#3- 1,F#4- 1', 'D4 2,A#3 1', 'r 1,A4^1!+n:F#4 2', 'D4+n:D3 1,A#3 1,A3+n:D3 1', 'D3/A3/D4! 3', 'r 2,D3p! 1', 'r 3'),
        band: [bars('r 3', 'r 2,F#5_ 1', '=F#5_> 3', 'r 1,F#5^_ 2', '=F#5_> 2,r 1', 'r 1,F#5^_ 2', '=F#5_> 1,r 2', 'D5w_> 3', 'r 3', 'r 3'),
          bars(bones('D4'), rattle('A3'), bones('D4'), bones('A#3'), bones('D4', 'A#3', '_'), 'r 1,D4x_ 1,A#3x_ 1', 'D3 1,A#3x 1,A3x 1', 'D3+A3 3', 'r 3', 'r 3'), bars(low('D2 F#2 D2 D#2 D2 D#2 A2'), 'D2_ 3', 'r 3', 'r 3')] },
    ],
  });
  for (const n of [...p.notes, ...p.second.notes]) if (n.tech === 'tremolo' && n.strings) n.v = .22;
  for (const [k, part, soft] of [[0, 'mist', .5], [0, 'moon', .5], [0, 'lantern', .65], [1, 'mist', .7], [1, 'lantern', .65]]) { const i = p.starts.findIndex(s => s.name === part), a = p.starts[i].t - .01, z = p.starts[i + 1].t - .01; for (const n of p.band[k].notes) if (n.t > a && n.t < z) n.v *= soft; }
  const wail = (N, part, from, climb, stay, sink) => {
    const s = p.starts.find(x => x.name === part), n = N.find(x => x.tech === 'push' && x.t > s.t), top = Math.max(...n.curve.map(q => q[1])), ease = u => (1 - Math.cos(Math.PI * Math.min(1, Math.max(0, u)))) / 2, curve = [[0, 0], [from * s.beat, 0]];
    for (let b = from + .05; b < from + climb + stay + sink + .01; b += .05) curve.push([b * s.beat, top * ease((b - from) / climb) * (sink ? 1 - ease((b - from - climb - stay) / sink) : 1)]); n.curve = curve;
  };
  wail(p.second.notes, 'mist', .3, .8, .2, .55); wail(p.notes, 'mist', .3, 1, .5, 0); wail(p.second.notes, 'lantern', .4, 1.4, .5, 1.4);
  return bend(p, { mist: [[0, 134], [36, 141]], waltz: [[0, 142], [24, 144], [48, 145]], partners: [[0, 145], [24, 145], [30, 141]], moon: [[0, 140], [6, 137], [36, 139], [48, 130]], lantern: [[0, 129], [15, 129], [24, 143]], everybody: [[0, 144], [24, 146], [42, 148], [48, 147], [60, 145]], bow: [[0, 144], [6, 137], [12, 125], [18, 110], [21, 100], [24, 90], [30, 84]] },
    [['mist', 24, 'p'], ['mist', 35, 'f'], ['partners', 24], ['moon', 24], ['moon', 36, 'mf'], ['lantern', 18], ['everybody', 27], ['everybody', 42, 'f'], ['bow', 6], ['bow', 15, 'mf'], ['bow', 21, 'f'], ['bow', 24, 'mf']]);
},
'lanchid': function ({ piece: build, phrased, bend, strings, flute, sangen, bass, bars, rests }) {
  const piece = score => phrased(build(score), {
    grips: [{ '4/2': 7, '5/4': 1, '5/3': 8, '6/8': 3, '4/6': 12, '3/5': 11, '8/6': 12 }, { '10/9': 3, '6/4': 10, '5/3': 9, '4/2': 8, '4/5': 11, '4/6': 1, '3/5': 11, '2/4': 10, '11/9': 3, '8/10': 4, '10/11': 5 }],
    sway: [4.6, 15], breath: [160, 20],
    arcs: { far: [.8], stars: [0, .6, -.5, .2, .9, -.4, .5, 1.1, -.2, 1, 1.5, -.8], dance: [.65, -.2, 1, .1, .85, .25, 1.3, .3], banks: [0, .5, 1, -.5, 0, .6, 1, -.5, .1, .6, 1.1, -.4, .4, .9, 1.4, .1] },
    under: { 'far 1': -1.4, 'stars 6': -1.7, 'point 1': -2.6, 'dance 8': -1.6, 'all 4': -2 }, solo: { 'far 1': 2 }, trim: { shakuhachi: 1.25 }, balance: { shakuhachi: { 'herd 7': -2.1, 'stars 5': -1.4, 'stars 6': -2.1, 'point 1': -3.2 }, shamisen: { 'dance 2': -2 }, bass: { 'all 4': -2.6, 'all 7': -1.3, 'all 8': -.8, 'all 9': -1.6 } },
    tone(n, at, p) { if (at === 'stars 12') { n.len = p.starts.find(s => s.name === 'point').t - n.t - .13; n.swell = .38; } if (at === 'far 1' || at === 'stars 6') n.v *= .85; },      // the last lamp dies away before koto 1 takes the same A
  });
  const ONE = strings('D3 A3 C4 D4 F4 G4 A4 C5 D5 E5 F5 G5 A5'), TWO = strings('D3 F3 G3 A3 C4 D4 E4 F4 G4 A4 C5 D5 F5'), DEEP = strings('C2 D2 E2 F2 G2 A2 A#2 C3 D3 E3 F3 G3 A3 A#3 C4 D4 F4');      // the bass koto has the B flat that the kotos do not have
  const wide = (k, text) => text.replace(/ ([\d.]+)/g, (_, d) => ` ${+(d * k).toFixed(4)}`), two = f => (...list) => list.map(f).join(',');
  const B4 = 'A4^2@.25 .5 .35', E4 = 'D4^2@.25 .5 .35';

  const VID = [`A4 .5,A4 .5,A4 .5,G4 .5,C5 .5,${B4}|A4/G4 1,A4t2 1,r 1`, `D5 .5,D5 .5,D5 .5,C5 .5,${B4},D5 .5|A4/G4w 2,G4t2 .5,r .5`, `A4w 1.5,F4 .5,${E4},D4 .5|G4 .5,A4 .5,G4t2 1,G4/F4w 1`, 'F4 .5,E4 .5,D4 .5,C4 .5,F4 .75,n:G4 .25|F4/D4w 2.25,D4 .75'];
  const STAR = ['D5 .5,D5 .5,E5 .5,D5 .5,A4 .5,F4w 1.5|D5 1,C5 1,A4 .5,G4w 1.5|D4w 2,D4 2', 'F4 .5,E4 .5,D4 .5,E4 .5,C4 1,C4t2 1|D4 .5,E4w 1.5,F4 .5,D4w 1.5|A3w 2,A3 2' /* koto 2, an octave lower */, 'F5 .5,E5 .5,D5 .5,E5 .5,C5 .5,C5w 1.5|D5w 1.5,E5 .5,F5 1,D5t2 1|A4w 2,G4/F4w 2', 'D5 .5,D5 .5,E5 .5,D5 .5,A4t2 1,F4 1|D5w 1.5,C5 .5,A4 .5,G4w 1.5|D4w 2,D4 2'];
  const X = 'F4 .5,n:D4 .5,F4 .5,n:G4 .5,A4 .5,n:C5 .5,A4 .5,n:G4 .5|F4 .5,n:D4w 1.5,D4 1,r 1', Y = 'D5 .5,n:C5 .5,A4 .5,n:G4 .5,C5 .5,n:C5 .5,D5 .5,n:D5 .5|C5 .5,n:A4w 1.5,A4 1,r 1', Z = Y.replace('D5 .5', 'D5t2 .5').replace('A4 1,r 1', 'G4t2 1,r 1');
  const X_LOW = 'F3 .5,n:D3 .5,F3 .5,n:G3 .5,A3 .5,n:C4 .5,A3 .5,n:G3 .5|F3 .5,n:D3 1.5,D3 1,r 1', Z_LOW = 'D4 .5,n:C4 .5,A3 .5,n:G3 .5,C4 .5,n:C4 .5,D4 .5,n:D4 .5|C4 .5,n:A3w 1.5,G3 1,A3 .5,n:G3 .5';
  const HIGH = first => `${first}|n:G5 .5,F5 1.5,n:E5 .5,D5w 1.5|C5w 1.5,F5 .5,n:E5 .5,D5w 1.5|n:D5 .5,A4w 1.5,A4 1`, THERE = 'A3 1,D4 1,F4 1,A4t2 1|n:G4 .5,F4w 1.5,n:E4 .5,D4w 1.5|C4w 1.5,F4 .5,n:E4 .5,D4w 1.5|n:D4 .5,A3w 1.5,A3 1', TURN = 'n:A4 .5,A4w 1.5,n:A4^1@.1 .5 .4,A4 1.5|n:D4 .5,D4w 1.5,G4w 2|n:C5 .5,A4^1@.1 1.5 1.3,n:A4 .5,F4w 1.5|D4^2@.1 1 .8,D4 1,A3 1';

  const um = two(([a, b]) => `${a}- .5,n:${b} .5`), after = two(c => `r .5,${c} .5`), light = (a, b) => `r 1.5,${a}_ .5,r 1.5,${b}_u .5`, claps = 'D4x! .5,D4x! .5';
  const river = two(([a, b, c]) => `${a}- .5,f:${b}_ .5,n:${c}_ .5`);
  const GARDON = (a, b, c, d) => `${a} 1.5,${b}x_ .25,r 1.25,${c} 1.5,${d}x_ .25,r 1.25`, DEEP3 = (a, b = a) => `${a} 3,${b}x_ .25,r 2.75`;

  const p = piece({
    id: 'lanchid', title: 'Lánchíd', scene: 'budapest', both: true, even: true, expressed: true, strings: ONE, second: TWO, bar: 4, taste: [4, 0, 15.9], players: [flute(.6), sangen(1.3), bass(.08, DEEP)],
    rough: 6,      // where the two songs cross: passing notes, a second or a seventh apart
    sections: [
      { name: 'far', bpm: 124, bar: 14, mark: 'p', lead: '1/2', place: [null, '1'], one: [wide(2, 'A5 .25,n:A5 .25,r .5,F4 .5,D4 .5,F4 .5,G4 .5,A4 .5,C5 .5,A4 .5,G4 .5,F4 .5,D4w 1.5'), wide(2, 'r 2,n:A3_ 1,r 1.5,f:C4_ 1,n:A3_ 1.5')],
        two: wide(2, 'D3- 1,n:A3_ 1,n:D4_ 1,F3- 1,n:C4_ 1,n:A3_ 1,F5 .5,D5 .5'), band: [wide(2, 'r .5,D5^_w> 5,r 1.5'), rests(1, 14), wide(2, 'D2_ 3.5,F2_ 2,D2_ 1.5')] },
      { name: 'herd', place: ['0>.25 .25 .8 .8 .15 0 .2 .3', '.8 .8>.3 0 .15 .8 .8 .2 .3'], bpm: 124, bar: 6, mark: 'mp', lead: '1 1 2 2 1 1 12 12', one: [wide(2, bars(VID[0], 'D3- 3', 'D3- .5,D5 .5,C5 .5,A4 .5,G4 1', VID[2], 'F5 .5,E5 .5,D5 .5,C5 .5,F5 .75,n:G5 .25', 'F5/D5 .75,A4- .75,F5 .75,D5 .75')), wide(2, bars('n:A3_ 1,f:D4_ 1,r 1', 'n:C4_ 1,r 2', 'n:*G4 3', 'r 3', 'n:C4_ 1,f:A3_ 1,r 1', 'n:C4_ 1,f:C4_ 1,f:A3_ 1', 'n:A4_ 3', 'n:D4_ 3'))],
        two: [wide(2, bars('D3- 3', 'G3- 2,D5 .5,A4 .5', VID[1], 'F3- 3', 'G3- 2,F3- 1', VID[3])), wide(2, bars('n:*D4 3', 'n:*G4 2,r 1', 'n:G4_ 1,f:D4_ 1,f:G4_ 1', 'n:G3_ 3', 'n:*C4 3', 'n:*G4 2,n:*C4 1', 'n:D3_ 1,f:A3_ 1,n:A3_ 1', 'n:D3_ 3'))],
        band: [bars('r 6', 'r 4,D5^_ 2', '=D5w> 5,r 1', 'r 6', 'r 6', 'r 6', 'A5^_< 6', '=A5w> 4,r 2'), rests(8, 6), bars(DEEP3('D3_'), DEEP3('C3_', 'G2'), DEEP3('G2_'), DEEP3('G2_', 'D3'), DEEP3('F2_'), 'C3_ 3,C3x_ .25,r .75,F2_ 2', DEEP3('A2_'), GARDON('D2', 'A2', 'D3_', 'A2'))] },
      { name: 'stars', bpm: 124, bar: 6, mark: 'mp', lead: '1 1 1 2 2 2 1 1 1 12 12 12', place: ['.8 .8 .7 .6 .6 .5 .4 .3 .2 .1 0', '.8 .8 .7 .6 .6 .5 .4 .3 .2 .1 0'],
        one: [bars(wide(1.5, STAR[0]), river(['A4', 'C5', 'F5'], ['D5', 'F5', 'A4'], ['C5', 'E5', 'G5'], ['G4', 'C5', 'E5']), river(['G4', 'D5', 'G5'], ['C5', 'E5', 'G5'], ['D5', 'F5', 'A5'], ['F5', 'D5', 'A4']), 'C4- .5,f:F4_ .5,n:A4_ .5,n:G4° .75,n:A4° .75,n:C5° .75,n:D5° .75,A4- .5,f:C5_ .5,n:D5_ .5', wide(1.5, STAR[2]), wide(1.5, STAR[3])),
          bars(wide(1.5, 'n:D4_ 2,n:C4_ 1,f:A3_ 1|n:D4_ 1,f:C4_ 1.5,f:C4_ 1.5|n:A3_ 1,f:D3_ 3'), rests(3, 6), wide(1.5, 'n:A4_ 1,f:D4_ 1,n:C4_ 2|n:D4_ 2,n:D4_ 1,f:F4_ 1|n:C4_ 1,f:F4_ 1,n:D4_ 2|n:D4_ 2,n:C4_ 1,f:A3_ 1|n:D4_ 1.5,f:C4_ 1,f:C4_ 1.5|n:A3_ 4'))],
        two: [bars('D3- 3,F3- 3', 'D3- 3,C4- 3', 'D3- .5,f:A3_ .5,n:F4_ .5,n:A4° 1.5,A3- .5,f:D4_ .5,n:F4_ .5,n:C5° 1.5', wide(1.5, STAR[1]), river(['F3', 'A3', 'C4'], ['A3', 'C4', 'F4'], ['C4', 'E4', 'G4'], ['G3', 'C4', 'E4']), river(['D3', 'A3', 'D4'], ['F4', 'D4', 'A3'], ['D4', 'F4', 'A4'], ['F4', 'D4', 'A3']), 'F3- .5,n:F4° .5,n:G4° .5,n:A4° .75,n:C5° .75,n:D5° .75,n:F5° .75,A3- .5,f:C4_ .5,n:D4_ .5', wide(1.5, 'A4 .5,A4 .5,C5 .5,A4 .5,F4 1,D4 1|A4w 1.5,G4 .5,F4 .5,E4w 1.5'), '>1-13 2.75,r .25,D3- 3'),
          bars('n:*D4 3,n:*C4 3', 'n:*D4 3,n:*G4 3', 'r 6', 'n:F3_ 3,n:G3_ 3', 'n:G3_ 3,f:F3_ 3', 'n:F3_ 3,f:C4_ 3', rests(3, 6), 'n:D4_ 3,n:F3_ 3', 'n:F3_ 3,n:C4_ 3', 'r 3,n:*A3 3')],
        band: [bars('r 6', 'r 4,D5^_ 2', '=D5w> 4.5,r 1.5', rests(2, 6), 'r 3,A5^_> 3', '=A5 2,r 4', 'r 6', 'r 3,D5^_ 1.5,-F5_ 1.5', '-A5_> 3,r 3', 'r 6', 'r 3,A4^_ 3'), rests(12, 6),
          bars(GARDON('D2_', 'A2', 'F2_', 'C3'), GARDON('G2_', 'G2', 'C3_', 'G2'), GARDON('D3_', 'A2', 'A2_', 'A2'), GARDON('F2_', 'F2', 'C3_', 'C3'), GARDON('G2_', 'G2', 'A#2_', 'F2'), GARDON('F2_', 'C3', 'A2_', 'A2'), GARDON('F2', 'F2', 'C3', 'C3'), GARDON('D3', 'D3', 'A#2', 'A#2'), GARDON('F2', 'F2', 'A#2', 'F2'), GARDON('D2_', 'A2', 'F2_', 'F2'), GARDON('D3_', 'A2', 'C3_', 'C3'), 'D2_ 3,D2_ 1,D2_ 1,D2_ 1')] },
      { name: 'point', bpm: 124, mark: 'p', lead: '1 1 2 12', place: [null, '1 1 0'], one: ['A4w 4|F4 .5,n:D4w 1.5,D4 2|r 1,F4- 1,r 1,F4- 1|F4! .5,n:D4 1.5,D5 .5,n:C5 .5,A4 .5,n:G4 .5', 'r 4|r 1,f:D3_ 1,f:A3_ 1,f:D3_ 1|r 1,n:C4_ 1,r 1,n:C4_ 1|n:D3_ 2,r 2'],
        two: ['D3- 1,D3- 1,D3- 1,D3- 1|r 1,A3- 1,r 1,A3- 1|C5 .5,n:A4w 1.5,A4 2|F3! .5,n:D3 1.5,D4 .5,n:C4 .5,A3 .5,n:G3 .5', 'r 4|r 1,n:D4_ 1,r 1,n:D4_ 1|n:C4_ 1,f:C4_ 1,f:F3_ 1,f:C4_ 1|r 4'],
        band: ['=A4w 4|r 4|r 4|r 4', `r 4|r 4|r 3,A3x .5,A3x .5|r 2,D3 .5,A3u .5,A3! .5,D4u .5`, 'D2_ 1,D2_ 1,D2_ 1,D2_ 1|D2 1,D2_ 1,D2 1,D2x! .25,r .25,D2x! .25,r .25|F2 1,F2_ 1,F2 1,F2x! .25,r .25,F2x! .25,r .25|D2 1,D2 1,G2 1,A2 1'] },
      { name: 'dance', bpm: 124, mark: 'mf', lead: '1 1/2 2 2/1 1 1/2 12 12', one: [bars(X, um(['D4', 'G4_+f:C5_'], ['F4', 'D4_+f:G4_'], ['C4', 'G4_+f:C5_'], ['G4', 'D4_+f:G4_']), `${um(['C4', 'F4_+f:C5_'], ['A3', 'F4_+f:C5_'], ['C4', 'F4_+f:C5_'])},A4 .5,n:C5 .5`, Z, X), bars('f:A3_ 1,r 1,f:D4_ 1,f:D4_ 1|r 4', rests(2, 4), 'f:D4_ 1,f:A3_ 1,f:C4_ 1,f:D4_ 1|r 4', 'r 4|r .5,n:A3_ 1.5,r 2')],
        two: bars(um(['D3', 'A3_+D4_'], ['A3', 'G3_+f:D4_'], ['F3', 'A3_+F4_'], ['A3', 'G3_+f:D4_']), `${um(['D3', 'A3_+D4_'], ['F3', 'A3_+D4_'], ['D3', 'A3_+D4_'])},A4 .5,n:C5 .5`, Y, um(['F3', 'A3_+C4_'], ['F3', 'G3_+f:D4_'], ['C4', 'G3_+f:E4_'], ['G3', 'D4_+f:G4_']), `${um(['F3', 'A3_+C4_'], ['A3', 'C4_+f:F4_'], ['C4', 'G3_+f:E4_'])},A3 .5,n:G3 .5`, X_LOW),
        band: ['r 4|r 4|r 4|r 2,A5^_ 2|=A5w> 4|r 4|D5^_w 4|=D5> 2,r 2', bars(after('A3+D4u', 'D4u', 'A3u', 'D4u'), after('A3+D4', 'A3+D4u', 'A3+D4', 'A3u'), after('G3u', 'D4u', 'G3u', 'D4u'), after('A3', 'C4u', 'A3', 'A3u'), after('A3u', 'D4u', 'G3u', 'D4u'), after('A3', 'C4u', 'G3', 'G3u'), after('A3+D4u', 'D4u', 'A3u', 'D4u'), `${after('A3+D4u', 'A3+D4u')},D3+A3! 1,${claps}`),
          'D2 1,A2 1,D2 1,A2 1|D2 1,A2 1,D2 1,A2 1|G2 1,D3 1,C3 1,G2 1|F2 1,C3 1,F2 1,A2 1|A#2 1,F2 1,C3 1,G2 1|F2 1,C3 1,C3 1,A2 1|D2 1,A2 1,F2 1,A2 1|A#2 1,A2 1,D2 2'] },
      { name: 'banks', place: ['.1 .2 .3 .3/.7 .8 .8 .8 .7/.25 .25 .2 .15 .1 0 .1 .2 .3', '.85 .8 .8 .7/.25 .25 .2 .15 .1/.6 .25 .2 .15 .1 0 .1 .2 .3'], bpm: 124, mark: 'mp', lead: '1 1 1 1/2 2 2 2 2/1 12 12 12 12 12 12 12 12', one: [bars(`${HIGH('n:A4 .5,D5w 1.5,F5 1,A5 1')},r 1`, 'r 1,D5/F5/A5- 3', 'r 1,D5/F5/G5- 2,F5 .5,n:D5 .5', 'r 1,A4/C5/F5- 3', 'r 2,D4 .5,n:F4 .5,A4 .5,n:G4 .5', `${TURN},r 1`, `${HIGH('A4 1,D5 1,F5 1,A5 1')},r 1`),
          bars(rests(8, 4), 'n:D4_ 1,f:D4_ 1,r 1,f:F4_ 1', 'r 4', 'n:F4_ 1,f:D4_ 1,r 2', 'r 4', 'n:D4_ 1,f:F4_ 1,n:C4_ 1,f:D5_ 1', 'n:C5_ 2,n:G4_ 2', 'n:F4_ 2,n:A4_ 2', 'n:D4_ 2.5,n:D5°! 1.5')],
        two: [bars('D3- 1,A3/D4/F4- 3', 'D3- 1,G3/D4/F4- 2,F4 .5,n:D4 .5', 'F3- 1,A3/C4/F4- 3', 'D3- 1,A3/D4/F4- 1,F4 .5,n:D4 .5,F4 .5,n:G4 .5', `${THERE},A3 .5,n:C4 .5`, Z_LOW, X_LOW, Z_LOW, X_LOW.replace('D3 1,r 1', 'D3 .5,n:A4°! 1.5')), bars(rests(8, 4), 'f:F3_ 1,f:F3_ 1,r 1,f:F3_ 1', 'r 2,f:C4_ 2', 'f:C4_ 1,f:D4_ 1,f:F4_ 1,f:C4_ 1', 'f:A3_ 2,f:A3_ 2', 'f:F3_ 1,f:F3_ 1,f:F3_ 1,f:A3_ 1', 'f:G3_ 2,f:C4_ 2', 'f:C4_ 1,f:C4_ 1,r 2', 'f:D4_ 2,r 2')],
        band: [bars(rests(4, 4), 'D5^_w 4', '=D5> 2,r 2', 'C5^_w 4', 'r 4', 'D5^_w 4', '=D5> 2,r 2', 'C5^_ 2,-A4_ 2', '-D5_> 3,r 1', 'A4^_ 1,-D5_ 1,-F5_ 1,-A5_ 1', '-G5_ .5,-F5_ 2,-D5_ 1.5', '-C5_ 3,-D5_ 1', '=D5 .5,-A4_w> 3,r .5'),
          bars(light('D4', 'D4'), light('D4', 'D4'), light('A3', 'G3'), light('D4', 'D4'), after('D4_u', 'D4_u', 'A3_u', 'D4_u'), after('D4_u', 'D4_u', 'G3_u', 'G3_u'), after('A3_u', 'A3_u', 'A3_u', 'D4_u'), after('D4_u', 'D4_u', 'A3u', 'G3'),
            after('A3', 'D4', 'A3', 'D4'), after('D4', 'D4', 'D4', 'G3'), after('D4', 'D4', 'A3', 'G3'), `${after('D4', 'D4', 'A3')},A3x! .5,A3x! .5`, after('A3', 'D4', 'A3', 'D4'), after('A3', 'C4', 'D4', 'G3'), after('D4', 'C4', 'A3', 'D4'), `${after('D4_', 'D4_')},D3+A3_ 1,${claps}`),
          bars('D2_ 2,A2_ 2|A#2_ 2,G2_ 2|F2_ 2,C3_ 2|D2_ 2,A2_ 2|D2_ 2,F2_ 2|A#2_ 2,C3_ 2|F2_ 2,A2_ 2|D2_ 2,D2 1,A2 1', 'D2 1,A2 1,G2 1,D3 1|G2 1,G2 1,C3 1,A2 1|F2 1,A#2 1,F2 1,C3 1|A2 1,D3 1,A2 1,A2 1', 'D3 1,A2 1,F2 1,D2 1|C3 1,F2 1,C3 1,A2 1|F2 1,A2 1,A2 1,D2 1|A#2 1,A2 1,D2 1,D2x! .25,r .25,D2x! .25,r .25')] },
      { name: 'all', bpm: 124, mark: 'f', lead: '2 2/1 1 1/2 12 12 12 12 12 12', one: [bars('D4 1.5,C4 1.5,D4 1', 'C4 1.5,C4 1.5,A4 .5,n:C5 .5', Z, 'F4!+f:A3 1,D4+n:D3 1,F4+f:C4 1,G4+n:C4 1|A4!+f:C4 1,C5+f:C4 1,A4+f:D4 1,G4+n:C4 1|F4!+n:D4 1,D4w+f:A3 3|D4!+n:D3 1,n:A4 .5,C5! 1,n:A4 .5,>1-13 1|D5!+f:D4 1.5,n:F4° 1,n:A4° 1,n:D5° .5|r .5,n:A5° 3.5'), bars('f:G4_ 1.5,f:G4_ 1.5,f:G4_ 1', 'f:F4_ 1.5,f:F4_ 1.5,r 1', 'f:G4_ 1,f:D4_ 1,f:G4_ 1,f:D4_ 1', 'f:F4_ 2,f:C4_ 2', rests(6, 4))],
        two: [bars(Y, 'G3 1.5,G3 1.5,G3 1', 'F3 1.5,A3 1.5,A3 .5,n:G3 .5', 'F3! .5,n:D3 .5,F3 .5,n:G3 .5,A3! .5,n:C4 1,n:G3 .5', 'F3! .5,n:D3 1.5,D3 1,C4 .5,n:G3 .5', 'F3! .5,n:D3 .5,F3 .5,n:G3 .5,A3! .5,n:C4 .5,A3 .5,n:G3 .5', 'D3! 1,n:F4 .5,A4! 1,n:F4 .5,A4! 1', 'D3!+n:A3 1,n:D4° 1,n:G4° 1,n:C5° 1', 'n:F5° 3,D3p- 1'), bars('f:G4_ 1,f:D4_ 1,f:G4_ 1,f:D4_ 1', 'f:F4_ 2,f:C4_ 2', 'f:D4_ 1.5,f:C4_ 1.5,f:D4_ 1', 'f:C4_ 1.5,f:C4_ 1.5,r 1', 'f:D4_ 2,f:F4_ 2', 'f:C4_ 2,r 2', 'f:D4_ 2,f:F4_ 2', 'n:A3! 1,f:A4 .5,n:C5! 1,f:A4 .5,n:C5! 1', rests(2, 4))],
        band: ['r 4|r 4|r 4|r 4|F5^_w 4|A5^_w 4|F5^_ 1,-D5_w 3|r 4|A5_w 4|=A5> 2.5,r 1.5',
          bars('G3+D4 1.5,G3+C4 1.5,G3+D4 1', 'F3+C4 1.5,F3+C4 1.5,A3x .5,A3x .5', 'G3+D4 1.5,G3+C4 1.5,G3+D4 1', 'F3+C4 1.5,F3+C4 1.5,A3x 1', 'F3! .5,D3 .5,F3 .5,G3u .5,A3! .5,C4u 1,G3u .5', 'F3! .5,D3 1,A3u .5,D3 .5,D4u .5,C4 .5,G3u .5', 'F3! .5,D3 .5,F3 .5,G3u .5,A3! .5,C4u .5,A3 .5,G3u .5', 'D3+A3! 1,A3! .5,C4! 1,A3! .5,C4! 1', 'D3+A3! 4', 'r 4'),
          'G2! 1.5,C3! 1.5,G2! 1|F2! 1.5,F2! 1.5,A2! 1|G2! 1.5,C3! 1.5,G2! 1|F2! 1.5,F2! 1.5,C3 1|D2! 1,A#2! 1,F2! 1,C3! 1|F2! 1,C3! 1,D3! 1,C3! 1|A#2! 1,A2! 1,D2! 2|D2! 1,A2! .5,C3! 1,A2! .5,C3! 1|D2! 4|r 4'] },
    ],
  });
  for (const n of [...p.notes, ...p.second.notes]) if (n.tech === 'tremolo') n.v = .2;
  return bend(p, { far: [[0, 113], [14, 114]], herd: [[0, 114], [12, 118], [36, 118], [48, 112]], stars: [[0, 112], [18, 120], [36, 123], [54, 123], [64, 114], [72, 102]], point: [[0, 102], [16, 112]], dance: [[0, 112], [32, 122]], banks: [[0, 122], [24, 124], [64, 124]], all: [[0, 124], [16, 123], [20, 120], [24, 112], [28, 103], [32, 94], [36, 85], [40, 80]] },
    [['stars', 0], ['stars', 48, 'mf'], ['point', 0], ['point', 12, 'mf'], ['banks', 24], ['banks', 32, 'mf'], ['banks', 56, 'mf']]);
},
'ryugu': function ({ piece: build, phrased, bend, strings, bars, up, flute, bass }) {
  const piece = score => phrased(build(score), {
    grips: [{ '7/6': 11, '11/9': 3, '5/3': 9, '7/5': 10, '9/7': 12, '8/6': 11, '10/9': 3, '12/12': 7, '7/9': 3 }, { '5/3': 9, '10/8': 13, '12/11': 5, '7/5': 11, '9/8': 13, '11/9': 3, '3/1': 8 }],
    sway: [3.85, 21], breath: [235, 38],
    arcs: { down: [-.6, .6, 1, -.7], gate: [.1, .8, 1, -.5, 0, .65, 1.15, -.35], 'eight arms': [.4, 1, .3, -.6, .4, 1.25, .25, -.7], 'three years': [.5, -.4, .6, -.8], box: [1.1, -1.1], old: [.8, .25, -.2, .2, -.8, .4, -1.4], sea: [-.6, .3, 1, -.5, .25, .9, 1.25, -.6], sand: [.2, -.6, .1, -.9, -1.2, -1.7, -2.2] },
    under: { 'gate 2': -1.6, 'gate 6': -1.3, 'gate 7': -1.5, 'box 1': -2.9, 'old 3': -1, 'old 6': -2.8 }, trim: { shakuhachi: 1.38, bass: 1.2 }, balance: { shakuhachi: { 'gate 2': -1.6, 'gate 6': -1.2, 'gate 7': -1.6, 'three years 3': -1.7, 'three years 4': -5.3, 'old 6': -5.3, 'old 7': -1.6 }, bass: { 'box 1': -2.1, 'old 3': -1.8, 'old 7': -2.6, 'sea 8': -2.3, 'three years 4': -3.1 } }, shape: (part, k, beat, along) => part === 'sea' || part === 'eight arms' ? (k ? 1 : -1) * .92 * Math.sin(2 * Math.PI * beat) : 0, quicker: part => part === 'old' ? -.75 : 0,
  });
  const ONE = strings('A3 A#3 C4 D#4 E4 F4 A4 A#4 C5 E5 F5 A5 C6'), TWO = strings('F3 G#3 A3 A#3 C4 D#4 E4 F4 A4 A#4 C5 E5 F5'), TURTLE = strings('C2 C#2 D2 E2 F2 G#2 A2 A#2 C3 C#3 D3 D#3 E3 F3 G#3 A3 C4');
  const NAME = 'A4 1,E5 .5,C5 .5,A#4^2~@.35 1 1.35', LOWER = 'F4 1,C5 .5,A#4 .5,A4^1~@.4 1 1.45', HIGHER = 'A#4 1,F5 .5,E5 .5,C5^2~@.35 1 1.35', DOWN = 'E5 1,C5 .5,A#4 .5,A4^1~@.4 1 1.45', UNDER = 'C5 1,A4 .5,F4 .5,E4^1~@.4 1 1.45';
  const ASKS = 'r .5,C5 .5,A4 .5,C5^2~@.35 1.5 1.35', SAYS = 'r .5,C5 .5,A4 .5,F4w+n:A3 1.5', CRIES = 'r .5,C5 .5,A4 .5,F5+n:F4 1.5', HOPES = 'r .5,C5 .5,A4 .5,E5^1~@.4 1.5', MISSES = 'r .5,C4 .5,A3 .5,E4^1~@.4 1.5', HIGH_HOME = 'r .5,C5 .5,E5 .5,F5+n:A4 1.5';
  const AGAIN = NAME.replace('A4', 'A4t1'), deep = text => up(text, -12), ring = text => text.replace('C5^2~@.35', 'C5^2~@.35+n:C4');      // the call once more, with a touch of the left hand; an octave lower; with an open string under the bent note
  const REST = 'r 3', step = (a, b) => `${a}p! 1.5,${b}p! 1.5`, BUBBLES = 'f:F4° .25,f:A4° .25,n:C5° .5';
  const down = { lead: '1 2 1 2', place: ['0>.3 .3>.6 .6>.9 .9', '0>.3 .3>.6 .6>.9 .9'],
    one: [bars('>13-5 2,r 1', REST, NAME, 'A3/C4/F4- 2,E4- .5,F4- .5'), bars(REST, `r 2,${BUBBLES}`, 'r .5,n:F4_ .5,r 2', 'r 1,f:C4_ .5,r 1.5')],
    two: [bars('r 1.5,F3 .5,C4 .5,E4 .5', 'A4w 1.5,E4 1,C4 .5', 'F3- 1.5,C4- 1,E4- .5', deep(ASKS)), bars(REST, 'r .5,f:C4_ .5,n:E4_ .5,r .5,f:A3_ .5,r .5', 'r 1,n:C4_ .5,r 1.5', 'n:F3_ .5,r 2,f:F3_ .5')],
    flute: bars('D5_> 3', REST, REST, REST), bass: bars(step('F2', 'C3'), step('F2', 'C3'), step('F2', 'C3'), step('F2', 'C3')) };
  const gate = { lead: '2 1 1 2 2 1 12 12', place: [null, '.7'],
    one: [bars('A3- 2,F4- .5,E4- .5', ring(ASKS), LOWER, 'A3/C4/F4- 2,C4- .5,E4- .5', 'A3- .5,F4- 1.5,F4- .5,E4- .5', CRIES, DOWN, HIGH_HOME),
      bars('r 1,n:C4_ .5,f:E4_ .5,r 1', 'r 2.5,f:C4_ .5', 'f:A#3_ .5,n:C4_ .5,r 2', 'r 1,n:A3_ .5,r 1.5', 'r 1,f:C4_ .5,n:E4_ .5,r 1', 'r 2,f:C4_ .5,r .5', 'r .5,n:E4_ .5,r 2', 'r 2.5,f:C5_ .5')],
    two: [bars(`F3/F4/${NAME}`, 'A3/C4/F4- 1.5,E4- .5,C4- .5,A3- .5', 'A#3- 1,F4- 1,C4- 1', SAYS, `F3/C4/F4/${AGAIN}`, 'F3/A#3/F4- 2,A4- .5,A#4- .5', UNDER, 'F3- .5,C4 .5,E4 .5,F4w 1.5'),
      bars('r .5,n:C4_ .5,r 2', 'r 1,f:C4_ .5,r 1.5', 'r 1.5,f:F3_ .5,r .5,f:F4_ .5', 'r 2.5,f:A3_ .5', 'r .5,n:C4_ .5,r 2', 'r 1,n:C4_ .5,f:F3_ .5,r 1', 'n:C4_ .5,r 2,f:C4_ .5', 'r 2,f:C4_ .5,n:A3_ .5')],
    flute: bars(REST, 'r 1.5,G4_< 1.5', '=G4 .5,r 1,D5_< 1.5', '=D5> 1.5,r 1.5', REST, 'r 1.5,D5_< 1.5', '=D5 .5,-G4_< 2,r .5', 'r 1.75,D5_> 1.25'),
    bass: bars(step('F2', 'C3'), step('F2', 'C3'), step('A#2', 'F2'), step('D2', 'A2'), step('F2', 'C3'), step('A#2', 'F2'), step('C3', 'A#2'), step('F2', 'C3')) };
  const lamps = { lead: '1 2 1 2 2 1 12 1', place: [null, '.7'],
    one: [bars('C5 .5,F5 .5,E5w+n:A4 2', 'C5- 2,F5- .5,C5- .5', 'A4 .5,E5 .5,C5^2~@.35 2 1.6', 'F5- 1.5,A#4- 1.5', 'A3- 1.5,C4- 1,E4- .5', 'F4 .5,A#4 .5,A4w 2', 'C4 1,E4 1,F4 1', 'C5^2~@.35 3 1.6'),
      bars('r 2.5,f:C5_ .5', 'r 1,n:F4_ .5,f:C4_ .5,r 1', 'r 2,n:F4_ .5,f:C4_ .5', `r 2,${BUBBLES}`, 'r .5,f:C4_ .5,n:E4_ .5,r 1.5', 'r 2,n:C4_ .5,f:E4_ .5', 'r 1.5,f:C4_ .5,r .5,n:C4_ .5', 'r .75,n:E4_ .75,r .75,n:E4_ .75')],
    two: [bars('A3- 1.5,C4- 1,E4- .5', 'F4 .5,A#4 .5,A4w 2', 'F4- 2,A#4- .5,F4- .5', 'C4^2@.1 .5 .4,A4 .5,F4w 2', 'C5 .5,F5 .5,E5+n:A4 2', 'C5- 1.5,F5- 1.5', 'E5 1,C5 1,A#4 1', 'r .75,C4- .75,r .75,C4- .75'),
      bars('r .5,f:C4_ .5,n:E4_ .5,r 1.5', 'r 2,n:F3_ .5,f:C4_ .5', 'r .5,n:A3_ .5,f:C4_ .5,r 1.5', 'r 2,f:A#3_ .5,f:C4_ .5', 'r 2,f:A4° .25,f:C5° .25,n:E5° .5', 'r 1,n:C4_ .5,f:F4_ .5,r 1', 'r .5,n:C4_ .5,r .5,n:E4_ .5,r .5,f:F4_ .5', 'r .75,n:A3_ .75,r .75,n:A3_ .75')],
    flute: bars(REST, 'r 1,D5_< 2', '=D5> 2,r 1', 'r 1,D5_< 2', '=D5> 1,r 2', 'r 1.5,D5_> 1.5', REST, 'G4_< 2.5,r .5'),
    bass: bars(step('A2', 'E3'), step('F2', 'C3'), step('D2', 'A2'), step('A#2', 'F2'), step('A2', 'C3'), step('F2', 'A#2'), 'C3p! 1,A2p! 1,A#2p! 1', 'C3p! 3') };
  const arms = { place: ['0/.7 .15 .35 .5 .7/0 .35 .15 0', '.7/0 .5 .35 .15 0/.7 .15 .35 0'], lead: '1/2 12 12 12 2/1 12 12 12',
    one: [bars('A4t1!+n:F4 1.125,E5 .375,r .75,F4-+n:C4 .75', 'C5 .75,C5t2 .75,F5!+f:C5 .75,F5!+f:C5 .75', 'A3 .75,E4+f:C4 .75,A4 .75,C5 .75', 'F5+n:A4 .75,C5 .75,F5!+f:C5 .75,F5!+f:C5 .75', 'r .75,C4-+n:F4 .75,A#4!+n:F4 1.125,A4 .375', 'r .375,A4 1.125,F5!+f:A4 .75,F5!+f:A4 .75', 'r .375,C4 .75,F4 .75,A#4 .75,E5 .375', 'r .375,E5 .75,A4 .75,E4 .75,A3 .375'),
      bars(REST, REST, 'r 1.5,f:E4_ .75,n:A4_ .75', REST, REST, REST, 'r 1.125,f:C4_ .75,n:F4_ .75,f:C5_ .375', 'r .375,f:C5_ 1.5,f:C4_ 1.125')],
    two: [bars('r .75,C4-+n:F4 .75,C5!+n:C4 1.125,A#4+f:F4 .375', 'r .375,A4 1.125,F4!+n:C4 .75,F4!+n:C4 .75', 'r .375,C4 .75,F4 .75,A#4 .75,E5 .375', 'r .375,E5 .75,n:A4 .375,F4!+n:C4 .75,F4!+n:C4 .75', 'F4t2!+n:A3 1.125,C5 .375,r .75,F4-+n:C4 .75', 'C5 .75,F4t2 .75,C5!+n:F4 .75,C5!+n:F4 .75', 'A3 .75,E4+f:C4 .75,A4 .75,C5 .75', 'F5+n:A4 .75,C5 .75,F4 .75,C4 .75'),
      bars(REST, REST, 'r 1.125,f:C4_ .75,n:F4_ .75,f:C5_ .375', REST, REST, REST, 'r 1.5,f:F4_ .75,n:A4_ .75', 'r 1.5,f:C4_ 1.5')],
    flute: bars('r .375,D5_< 2.625', '=D5> 1.5,r 1.5', 'r 1.875,D5_ 1.125', '=D5> 1.125,r 1.875', 'D5_ 3', '=D5> .75,r 2.25', 'r 1.5,D5_ 1.5', '=D5> 2,r 1'), bass: bars('F2p! 3', 'F2p! 3', 'F2p! 1.5,A2p! 1.5', 'F2p! 3', 'D2p! 1.5,A#2p! 1.5', 'F2p! 3', 'C3p! 1.5,A2p! 1.5', 'A2p! 1.5,F2p! 1.5') };
  const years = { place: ['.95 .15 .95 .45', '.15 .95 .45 .95'], lead: '2 1 2 1',
    one: [bars('r 2,F4- .5,E4- .5', 'r .5,C4 .5,A3 .5,C4 1.5', 'A#3- 1,F4- 1,C4- 1', MISSES), bars('r 1,n:C4_ .5,f:E4_ .5,r 1', 'r 2,n:F4_ .5,f:A3_ .5', 'r 1.5,f:A#3_ .5,r 1', 'r 2,f:C4_ 1')],
    two: [bars(`C4/F4/${AGAIN}`, 'C4/F4/A4- 2,C5- .5,A4- .5', LOWER, 'E4- 1.5,C4- 1.5'), bars('r .5,n:C4_ .5,r 2', 'r 1.5,n:F4_ .5,r 1', 'n:A#3_ .5,r .5,f:F4_ .5,r 1,f:C4_ .5', 'r 2.5,f:A3_ .5')],
    flute: bars('r 1.75,D5_< 1.25', '=D5> .75,r 2.25', 'D5_> 2,r 1', 'r 1.75,G4_> 1.25'), bass: bars(step('F2', 'C3'), step('F2', 'C3'), step('A#2', 'F2'), step('C3', 'A2')) };
  const box = { lead: '1 2', place: ['1', '0'], one: [bars('D#4w! 3', 'C4- 1.5,A#3- 1.5'), bars(REST, 'r 1,n:F4_ .5,r 1,f:F4_ .5')], two: [bars('F3/G#3- 3', '>13-1 3'), bars('r 1,n:F4_ .5,f:C4_ .5,r .5,f:F4_ .5', REST)], flute: bars(REST, REST), bass: bars('C#2_ 3', REST) };
  const old = { lead: '2 2 2 2 1 1 12', place: ['1', '1.3 1.3 1.2 1 .8 .5 .2'],
    one: [bars(REST, 'r 2,F4- .5,C5- .5', REST, 'r 1.5,F4- .5,C5- .5,F5- .5', 'D#4^2~@.35! 1,C4! .5,A#3! .5,r 1', 'r .5,C4! .5,D#4^1@.75! 2 3.5', 'F4 .75,>6-13 2.25')],
    two: [bars('G#3! 1,D#4! .5,C4! .5,A#3^2~@.35! 1 1.35', 'r .5,C4! .5,G#3! .5,C4w! 1.5', 'F3! 1,C4t1! .5,A#3! .5,G#3! 1', 'r .5,C4! .5,G#3! .5,F3! 1.5', 'r 2,G#3 1', REST, 'F3 1.5,C4 .5,F4 .5,C4 .5'),
      bars(REST, REST, REST, REST, REST, REST, 'r 1,n:C4_ .5,r 1.5')],
    flute: bars(REST, REST, REST, REST, REST, 'r 2,G4_ 1', '-A4_< 3'), bass: bars('C#2_ 1.5,G#2p! 1.5', 'G#2_ 1.5,D#3p! 1.5', 'C#2_ 1.5,F2p! 1.5', 'G#2_ 1.5,F2p! 1.5', 'G#2p! 1.5,C#2p! 1.5', 'C2_ 1.5,C3p_ 1.5', 'F2 1.5,C3p! 1.5') };
  const sea = { lead: '12 12 12 12 12 12 12 12', place: ['0', '1 1 .8 .6 .4 .2 0'],
    one: [bars(`C4/F4/${AGAIN.replace('E5', 'E5+n:E4')}`, ring(ASKS), HIGHER.replace('F5', 'F5+n:F4'), HOPES, 'C5 .5,F5+n:A4 .5,E5 .5,A4/C5/A5 1.5', 'F5+n:A4 .5,C5 .5,E5+n:A4 .5,F5+n:F4 1.5', UNDER, 'A3- .5,C4 .5,E4 .5,F4w 1.5'),
      bars('r 2.5,f:F4_ .5', 'n:F4_ .5,r 2,f:F4_ .5', 'n:F4_ .5,r 2,f:A4_ .5', 'n:F4_ .5,r 2.5', 'r 1.5,n:*A5 1.5', 'r 2,f:A4_ .5,n:C5_ .5', 'n:E4_ .5,f:C4_ .5,r 1.5,n:C4_ .5', 'r 2,n:C4_ .5,f:A3_ .5')],
    two: [bars('F3/A3/C4 1.5,F3! 1,C4! .5', 'A#3! .5,A3! 1.5,C4 .5,A3 .5', 'F3 1,A3! 1,E4! .5,C4! .5', 'A#3^2~@.35! 1.5 1.35,C4 .5,>7-13 1', 'C4 .5,F4+f:A3 .5,E4 .5,A4w+f:F4 1.5', 'F4+n:A3 .5,C4+f:F3 .5,E4 .5,F4w+n:F3 1.5', DOWN, HIGH_HOME),
      bars('r .5,f:A3_ .5,r 2', 'r 1,f:F4_ .5,r 1.5', 'r .5,n:F4_ .5,r .5,f:C4_ .5,r 1', 'r 1,n:F4_ .5,r 1.5', 'r 2,f:C4_ .5,f:F4_ .5', 'r 2,f:C4_ .5,r .5', 'n:C4_ .5,r 1,n:F4_ .5,r .5,f:C4_ .5', 'n:F3_ .5,r 2,f:F4_ .5')],
    flute: bars(REST, 'r 1.75,G4_< 1.25', 'D5_< 3', '=D5> 2,r 1', 'C5_< 3', '=C5> 2,r 1', REST, 'r 1.5,D5_> 1.5'),
    bass: bars('F2 1.5,C3 1.5', 'F2 1.5,A2 1.5', 'A#2 1.5,C3 1.5', 'F2 1.5,C3 1.5', 'E2 1.5,F2+C3! 1.5', 'A2 1.5,A#2 1.5', 'C3 1.5,A#2 1.5', 'C3 1.5,D2 1.5') };
  const sand = { lead: '12 1 2 12 12 12 12', place: ['0 0 0 0 0 .5 1', '0 0 0 0 0 .5 1'],
    one: [bars(NAME, ring(ASKS), 'A#3/C4/F4- 2,A4- .5,A#4- .5', 'r .5,C5 .5,E5^1@.5 2', 'A4/C5/F5! 3', 'r 1,>13-6 2', 'A4+f:C5 3'), bars('r .5,n:F4_ .5,r 1.5,f:F4_ .5', 'r 2.5,f:C4_ .5', 'r 1,n:F4_ .5,f:C4_ .5,r 1', 'n:C4_ .5,r 2.5', REST, REST, 'r 1.5,n:F4° 1.5')],
    two: [bars(deep(NAME), 'A3/C4/F4- 1.5,E4- .5,C4- .5,A3- .5', SAYS, 'r .5,C4 .5,E4^1@.5 2', 'F3!+n:C4 1,C4 .5,F4 .5,A4 .5,C5 .5', 'F5+f:A4 3', 'F3+n:C4 3'), bars('f:F3_ .5,n:C4_ .5,r 1.5,f:F3_ .5', 'r 1,n:C4_ .5,r 1.5', 'n:F3_ .5,r 1.5,f:C4_ .5,n:F3_ .5', 'r 2,f:A#3_ .5,n:C4_ .5', REST, REST, REST)],
    flute: bars(REST, 'r 1.75,G4_< 1.25', '-D5_ 2,r 1', 'G4_< 2.5,r .5', 'C5_> 3', REST, 'F4w_> 3'),
    bass: bars('F2 1.5,C3 1.5', 'F2p 1.5,A2p 1.5', step('A#2', 'F2'), step('C3', 'C2'), 'F2+C3p! 3', 'C2p! 3', 'F2p! 3') };
  const part = (name, mark, p) => ({ name, bpm: 84, ...(mark ? { mark } : {}), lead: p.lead, one: p.one, two: p.two, band: [p.flute, p.bass] });
  return bend(piece({
    id: 'ryugu', title: 'Ryūgū', scene: 'ryugu', both: true, even: true, expressed: true, strings: ONE, second: TWO, bar: 3, taste: [1, 0, 11.9], rough: 2, players: [flute(.8), bass(.1, TURTLE)],
    sections: [part('down', 'mp', down), part('gate', '', gate), part('lamps', 'mf', lamps), part('eight arms', '', arms), part('three years', 'mp', years), part('box', 'mp', box), part('old', 'p', old), part('sea', 'mf', sea), part('sand', 'mf', sand)],
  }), { down: [[0, 78], [12, 82]], lamps: [[0, 82], [12, 84]], 'eight arms': [[0, 84], [18, 84], [24, 81]], 'three years': [[0, 79], [12, 68]], box: [[0, 66], [6, 63]], old: [[0, 64], [12, 66], [21, 74]], sea: [[0, 77], [9, 83], [18, 83], [24, 81]], sand: [[0, 79], [3, 76], [6, 72], [9, 66], [12, 59], [18, 52]] },
  [['eight arms', 18], ['three years', 3], ['three years', 11.5, 'p'], ['old', 18], ['sea', 6], ['sea', 12, 'f'], ['sea', 18], ['sand', 13], ['sand', 18, 'mp']]);
},
'taketori': function ({ piece: build, phrased, bend, strings, flute, bars, rests }) {
  const piece = score => phrased(build(score), {
    grips: [{ '11/9': 4, '7/7': 3, '9/9': 4, '9/7': 3, '10/10': 7 }, { '8/8': 13, '7/5': 10, '5/7': 1 }],
    sway: [4.25, 18], breath: [240, 32],
    arcs: { stalk: [-1, -.5, .3, .85, -.7], child: [-.4, .1, .2, .4, .65, 1, 1.35, 1.7], moon: [0, .6, 1.25, .3, .7, -.8], cloud: [.25, .8, 1.3, -.35], farewell: [.5, .7, 1, .5, .1, -.2, -.6, -1.1], lights: [.2, -.2, .25, -.6, .1, -.8, -1.2, -1.6, -2, -2.4] },
    under: { 'moon 2': -.8, 'cloud 4': -1 }, shape: (part, k, beat, along) => part === 'farewell' ? (k ? 1 : -1) * (along-.5) * 4.4 : 0, quicker: part => part === 'lights' ? -.4 : 0,
  });
  const ONE = strings('D3 D#3 A3 D4 D#4 G4 A4 A#4 D5 E5 F5 A5 D6'), TWO = strings('D3 D#3 F3 G3 A3 A#3 D4 E4 F4 A4 A#4 D5 E5');
  const AXE = 'D3! 2,D3! 2', ECHO = 'r .5,A3- 1.5,r .5,A3- 1.5';
  const p = piece({
    id: 'taketori', title: 'Taketori', scene: 'kaguya', both: true, even: true, expressed: true, strings: ONE, second: TWO, bar: 4, taste: [1, 0, 7.9], players: [flute(.33)],
    sections: [
      { name: 'stalk', bpm: 76, mark: 'mp', lead: '12 1 2 1 12', place: ['1 0', '-1 0'],
        one: [bars(ECHO, 'D#4 .5,D4 .5,A4w 3', 'r 2,D#4-+n:D#3 2', 'D#4t1 .5,D4 .5,A4w 1.25,f:A4_ .25,A#4 .5,A4 1', 'r 2,G4-+n:D5 1.5,E5! .5'), bars('r 4', 'r 3,n:D4° 1', rests(3, 4))],
        two: [bars(AXE, 'r 2,D3- .5,A3- 1.5', 'D#3 .5,D3 .5,A3w 1.5,A#3 1.5', 'r 2,F3-+n:F4 2', 'D#3 .5,D3 .5,A3w 1.25,f:A3_ .25,A#3t1 .5,A3 1'), bars(rests(2, 4), 'r 3,n:D4° 1', rests(2, 4))], band: [rests(5, 4)] },
      { name: 'child', place: ['.6 .5 1 1 .3 .9 .15/.8 0', '1 1 .6 .5 .9 .3 .8/.15 0'], bpm: 76, mark: 'mp', lead: '1 1 2 2 1 2 1/2 12',
        one: [bars('D#4t1 .5,D4 .5,A4w+n:D4 1.25,f:A4_ .25,A#4 .5,A4 .5,E5 .5', 'r 1,F5 .5,E5 .5,A4^1~@.5 2 1.28', 'G4- 1.5,D4- .5,D5-+n:G4 1.5,A4- .5', 'A4- 1,f:A4_ .5,A4- .5,n:A4_ .5,A#4- .5,n:A4_ .5,D5- .5',
          'F5+f:D5 1.5,n:F5- .25,f:F5_ .25,A5+f:D5 1.5,n:A5- .25,f:A5_ .25', 'G4- .5,n:D4- .5,D5- .5,n:G4- .5,A4- .5,n:D4- .5,E5- .5,n:A4- .5', 'D5^1~@.3+f:G4 2 1.3,r 2', 'A#4+n:D#4 1.5,A4w+f:D4 2.5')],
        two: [bars('G3- 1.5,D3- .5,D4-+n:G3 1.5,A3- .5', 'A3-+f:D3 .5,D4- 2.5,D3-+n:A3 1', 'D#3 .5,D3 .5,A3w+n:D3 1.25,f:A3_ .25,A#3t1 .5,A3 .5,F4 .5', 'n:A3- 1,E4 .75,f:E4_ .25,D4 .75,f:D4_ .25,E4t1 1',
          'A4-+f:D4 .5,n:F4- .5,D4- .5,n:A3- .5,F3-+f:D4 .5,n:A3- .5,D4- .5,n:F4- .5', 'n:G3-+f:D3 1,F4 .75,f:F4_ .25,E4^1~@.3+n:A3 2 1.3', 'n:G3-+f:D3 1,D4t1 1,A#3 1,A3v1 1', 'D#3 1.5,D3 1.5,D3p- .5,D3p- .5')],
        band: [bars(rests(2, 4), 'r 2,G5^_ 2', '=G5 3,r 1', 'D5 4', '=D5 2,r 2', 'r 4', 'r 2,A5^_ 2')] },
      { name: 'moon', bpm: 76, mark: 'mp', lead: '1 12 12 12 1 12', place: [null, '.5 .5 .8 .8 1'],
        one: [bars('r 1,A4+f:D4 1,A#4w 2', 'D5^1~@.25 2.5 .95,D4- .5,A4- 1', 'r 1,A4 .5,D4- .5,A#4t1 .5,D4- .5,D5^2@.35 1 3', 'r 2.5,A4- .5,E5- 1', 'A4 .5,D4- .5,A#4 .5,D4- .5,D5t1+f:D4 .5,G4- .5,E5 .5,A4- .5', 'F5+f:D5 1.5,n:F5- .5,A5+f:A4 1,A5- 1'), bars('r 1.5,n:D4_ .5,r .5,n:D4_ .5,r 1', rests(5, 4))],
        two: [bars('D3p- 3,D3p- .5,D3p- .5', 'r 1,D#3 .5,D3 .5,A3w+n:D3 1.25,f:A3_ .25,A#3 .5', 'A3w+f:D3 2,G3- 2', 'A3- 1,A#3 .5,A3 .5,E4w+n:A3 1.25,f:E4_ .25,F4 .5', 'E4+f:A3 2,A3-+n:D3 .5,f:D4_ .5,G3- .5,f:D4_ .5', 'F3- 1,F4 1,E4 2'), bars(rests(5, 4), 'r 2,n:*E4 2')],
        band: [bars('=A5_> 2,r 2', 'r 2,A5_ 2', '=A5_> 2,r 1,A5_ 1', '=A5_> 1,r 3', 'r 2,A5_ 2', '=A5_ 2,r 2')] },
      { name: 'cloud', bpm: 76, mark: 'mp', lead: '12 12 12 12', place: ['1', '1'],
        one: [bars('>12-5 2,E5 1,A#4 1', 'r 1,A#4 2,D4 1', 'A4 2.5,F5 1.5', 'r .5,A4 1,D#4 2.5'), bars('r 4', 'r 4', 'n:*A4 2,r 2', 'r 4')],
        two: bars('~A3 2 2,r .5,n:F4° 1.5', 'r .5,A4 1,n:D#3° 2,n:D#3° .5', '>5-12 2,E5 1,A#4 1', 'r 1,A#4 2,D3 1'), band: [bars('A5_ 2,/G5_ 2', '=G5_> 4', 'r 2,G5_ 2', '-A5_> 1.5,r 2.5')] },
      { name: 'farewell', place: ['.15 .2 .3 .45 .6 .75 .9 1.1', '1.1 .9 .75 .6 .45 .3 .2 .15'], bpm: 76, mark: 'mf', lead: '12 12 12 12 12 12 12 12',
        one: [bars('r 1,A4!+f:D4 1,A#4w! 2', 'D5 2.5,A#4 .5,A4+f:D4 1', 'r 1,A4!+f:D4 1,A#4t1! 1,D5w!+f:A4 1', 'E5 2.5,F5 1,E5t1 .5', 'A4 .5,n:D4- .5,A#4 .5,n:D4- .5,D5t1 .5,n:A3- .5,E5 .5,n:A3- .5', 'F5+f:D5 1.5,n:F5- .25,f:F5_ .25,A5 2',
          'D#4t1 .5,D4 .5,A4w+n:D4 1.25,f:A4_ .25,A#4 .5,A4 .5,E5+n:A4 .5', 'r 1,F5 .5,E5 .5,D6!+f:D5 2'), bars('r 1.5,n:D4_ .5,r .5,n:D4_ .5,r 1', 'n:*D5 2,r 2', 'r 1.5,n:D4_ .5,r .5,n:D4_ .5,r 1', 'n:*E5 2,r 2', 'r 4', 'r 2,n:*A4 2', rests(2, 4))],
        two: [bars('D#3 .5,D3 .5,A3w 1.5,A#3 .5,A3 .5,E4+n:A3 .5', 'r 1,F4 .5,E4 .5,A3w+f:D3 2', 'D#3 .5,D3 .5,A3w+n:D3 1.5,A#3t1 .5,A3 .5,F4 .5', 'n:A3- 1,E4 .75,f:E4_ .25,D4 .75,f:D4_ .25,E4t1+f:A3 1', 'F4+n:F3 1,n:D4_ .5,n:F4- .5,A4t1+n:D4 1,n:E4_ .5,n:A4- .5', 'n:D3-+f:A3 1,F4 .75,f:F4_ .25,E4w+n:A3 1,f:D4- .25,f:A#3- .25,f:A3- .25,f:G3- .25',
          'D#3! .5,D3! .5,A3w!+n:D3 1.25,f:A3_ .25,A#3! .5,A3! .5,E4!+n:A3 .5', 'r 1,F4! .5,E4!+f:A3 .5,A3^1~@.5! 2 1.5')],
        band: [bars('r 2,G5 2', '=G5 2,r 2', 'r 4', 'A5 4', '=A5w 4', '=A5 2,r 2', rests(2, 4))] },
      { name: 'lights', bpm: 76, mark: 'p', lead: '12 1/2 12 12 12 12 12 12 12 12', place: ['1 0 0 0 0 0 0 0 0/1 0', '-1 0 0 0 0 0 0 0 0/-1 -1'],
        one: [bars(ECHO, 'D#3 .5,D3 .5,A3 3', 'D#4t1 .5,D4 .5,A4w+n:D4 1.25,f:A4_ .25,A#4 .5,A4 .5,F5+n:D5 .5', 'r 1,E5+n:A4 .75,f:E5_ .25,D5+f:A4 .75,f:D5_ .25,E5t1+n:A4 .75,f:E5_ .25', 'A4+f:D4 .5,D4- .5,A#4 .5,D4- .5,D5t1 .5,A3- .5,E5 .5,A3- .5', 'F5+f:D5 1.5,n:F5- .25,f:F5_ .25,A5+n:A4 1,f:A4- .25,f:D5- .25,f:E5- .25,f:F5- .25',
          'A5+f:D5 1,n:A4- .5,n:D5- .5,F5+n:A#4 1,E5+n:A4 1', 'A#4+n:D#4 1.5,A4w+f:D4 1.5,A4 .25,f:E5 .25,A5 .5', 'D6!+f:D5 3,r .5,A3- .5', 'r 4'), bars(rests(8, 4), 'r 1,n:*D5+D6 1.5,r 1.5', 'r 4')],
        two: [bars(AXE, 'r 2.5,A#3 .5,A3w 1', 'G3 1,A3!+f:D3 .5,n:D4_ .5,A#3!+f:D3 .5,n:F4_ .5,D4!+f:A3 .5,n:A4_ .5', 'E4!+n:A3 1,f:A3_ .5,A3- .5,n:A3_ .5,A#3- .5,n:A3_ .5,D4- .5', 'F4!+n:F3 1,n:D4_ .5,n:F4- .5,A4t1!+n:D4 1,n:E4_ .5,n:A4- .5', 'n:D3- .5,n:A3- .5,F4! .75,f:F4_ .25,E4w!+n:A3 1,n:A3- .5,n:E4- .5',
          'D4^1~@.5!+n:D3 2 1.5,A#3! .5,n:D#3- .5,A3! .5,n:D3- .5', 'D#3! 1.5,D3! .5,A3 .5,D4 .25,f:E4 1.25', 'D3!+f:D4 3,D3 1', 'r 2,D3 2'), bars(rests(8, 4), 'r 1,n:*A3+D4 1.5,r 1.5', 'r 4')],
        band: [bars(rests(2, 4), 'r 2,G5 2', '=G5 3,r 1', 'A5 4', '=A5w 2,r 2', 'D5 4', 'r 4', 'A5_> 2,r 2', 'r 4')] },
    ],
  });
  const HAND = [[1, 1, 1, 1.3, 1, .85, .95, 1.35, 1, .85, .85, 1.4, 1.1], [1, 1, 1, 1, 1, 1, 1.1, 1.05, .9, .85, 1, 1, .8]];
  for (const [k, N] of [p.notes, p.second.notes].entries()) for (const n of N) { const own = n.v ?? .62 * ((n.g ?? .5) / .5) ** .5, by = HAND[k][n.s]; if (n.tech === 'tremolo') n.v = n.strings && !k && n.s === 11 ? .7 : .38; else if (n.tech === 'harmonic') n.v = Math.min(1, 1.4 * own); else if (n.tech !== 'slide' && n.tech !== 'rub' && (by < 1 || (n.g ?? .5) >= .5)) n.v = Math.min(1, by * own); }
  return bend(p, { stalk: [[0, 68], [20, 71]], child: [[0, 71], [16, 74], [24, 74], [32, 70]], moon: [[0, 70], [16, 73], [24, 72]], cloud: [[0, 72], [16, 71]], farewell: [[0, 72], [16, 76], [22, 75], [28, 68], [32, 63]], lights: [[0, 62], [8, 64], [16, 68], [22, 67], [28, 61], [32, 53], [36, 48]] },
  [['child', 12], ['child', 16, 'mf'], ['child', 24], ['moon', 8], ['moon', 20, 'mf'], ['cloud', 10], ['farewell', 0, 'mf'], ['farewell', 16, 'f'], ['farewell', 30, 'f'], ['lights', 4], ['lights', 8, 'mp'], ['lights', 16, 'f'], ['lights', 24, 'f'], ['lights', 28, 'mf'], ['lights', 32, 'f'], ['lights', 34.5, 'mp']]);
},
'taki-nobori': function ({ piece: build, phrased, bend, strings, sangen, bass, bars, times, up }) {
  const piece = score => phrased(build(score), {
    grips: [{ '7/5': 1, '4/2': 8, '3/1': 11, '4/3': 9 }, { '7/9': 2, '9/11': 4, '9/7': 2, '12/10': 5, '13/11': 6, '6/4': 11, '8/10': 1 }],
    sway: [5.1, 14],
    arcs: { flags: [-.4, .4, 1.2, -.4], nobore: [.9, -.6, 1.1, -.6, .9, -.2, 1.5, -.4], first: [0, .6, 1.5, -.8], again: [-.4, .4, 1, -.4], second: [0, .3, 1, .5, 1.5, -1], pool: [0, -.8, -1, -1.5, -1, .1, .6, 1.1], third: [.2, 0, .8, .2, 1.3, .6, 1.6, .8, 2, 1.3], over: [1.4, .3, 1, -.3, .6, 1.1, 1.7, -.5], wind: [-1, .3, -1, .5], fly: [0, .7, 1.5, .4, 1, 1.5, .4, -1] },
    under: { 'nobore 3': -1.5, 'nobore 7': -.8, 'third 3': -1 }, shape: (part, k, beat, along) => part === 'third' ? (beat-.5) * 1.5 : 0, most: (n, part, k) => !k && part === 'fly' && n.tech === 'tremolo' ? .37 : 1,
  });
  const ONE = strings('A3 D4 E4 G4 A4 B4 C5 D5 E5 G5 A5 B5 D6'), TWO = strings('D3 E3 F3 G3 A3 B3 C4 D4 E4 F#4 G4 A4 B4'), THREE = strings('E3 A3 E4'), DEEP = strings('C2 D2 E2 F2 G2 A2 B2 C3 D3 E3 F#3 G3 A3 B3 C4 D4 E4');
  const CALL = (peak, higher, slip = 'G4', stone = 'E4', back = 'A4') => `${peak} .5,n:${slip} .5,r .5,n:${stone} .5,${higher} .5,n:${back} .5,r .5,n:${stone} .5`, LOW = (peak, higher) => CALL(peak, higher, 'G3', 'E3', 'A3');      // LOW: the same in koto 2, an octave lower
  const beat = (hit, back) => `${hit} .5,${back} .5`, clap = (low, n = 3) => Array(n).fill(`${low} 1`).join(',') + (n < 4 ? ',r 1' : ''), rush = (...list) => list.map(x => `${x} .25,${x}u_ .25`).join(','), daka = (...list) => list.map(([x, y]) => `${x}x .5,${y}_ .25,${y}u_ .25`).join(',');
  return bend(piece({
    id: 'taki-nobori', title: 'Taki-nobori', scene: 'carp', both: true, even: true, expressed: true, strings: ONE, second: TWO, taste: [1, 0, 15.9], players: [sangen(1.3, THREE), bass(.1, DEEP)],
    sections: [
      { name: 'flags', bpm: 124, mark: 'mp', lead: '12 1/2 1/2 1/2', place: [null, '.4 .4 1 .6'], one: bars('~D4 3 3,r .5,n:E4 .5', 'A4 .5,n:G4 .5,r 2.5,n:E4 .5', 'C5t2 .5,n:A4 .5,r 2.5,n:E4 .5', 'D5t2! .5,n:C5 .5,r 2.5,n:E4 .5'),
        two: bars('>1-13 2,A3- .5,n:E4_ .5,f:A4_ .5,f:E4_ .5', 'A3- .5,f:E4_ .5,f:C4_ .5,n:E4 .5,A4! .5,n:G4 .5,n:E4_ .5,f:C4_ .5', 'A3- .5,f:C4_ .5,f:F3_ .5,n:E3 .5,C4t2! .5,n:A3 .5,n:E4_ .5,f:A4_ .5', 'D4- .5,f:G4_ .5,f:G3_ .5,n:E3 .5,D4t2!+n:D3 .5,n:C4 .5,n:E4_ .5,f:E3_ .5'),
        band: [bars('r 4', 'r 4', 'r 4', 'r 3,E4_ .5,E4u_ .5'),
          bars('A2_ 2,A2_ 2', 'A2_ 2,A2_ 2', 'F2 2,A2_ 2', 'G2_ 2,G2_ 1,E2 1')] },
      { name: 'nobore', place: ['0 .2 .75 .75 0 .2 .15 0', '.75 .75 0 .2 .75 .75 .15 0'], bpm: 124, mark: 'mf', lead: '1 1 2 2 1 1 12 12',
        one: [bars(CALL('A4', 'C5t2'), 'D5! .5,n:C5 .5,n:A4 .5,D5! .5,n:C5 .5,E5t3+f:E4 1,r .5', 'C5-+n:A4 1,C5-+n:A4 1,A4-+n:A3 1,A4-+n:A3 1', 'G4-+n:D4 1,E4-+n:A3 1,G4-+n:E4 1,r .5,n:G4 .5', 'C5 .5,n:A4 .5,r .5,n:G4 .5,D5t2! .5,n:C5 .5,r .5,n:G4 .5', 'E5 .5,n:D5 .5,n:C5 .5,E5 .5,n:D5 .5,G5t2+f:G4 1,n:E4 .5', CALL('A4t3', 'C5t2'), 'D5t2! .5,n:C5 .5,n:E4 .5,A4 .5,n:G4 .5,A4t3+f:A3 1,r .5'),
          bars('r 4', 'r 4', 'r 4', 'r 4', 'r 1,f:E4_ .5,r 2.5', 'r 4', 'r 1,f:A3_ .5,r 1.5,f:A3_ .5,r .5', 'r 4')],
        two: bars('A3+n:E4 .5,f:E3_ .5,A3+n:E4 .5,f:E3_ .5,C4+n:E4 .5,f:E3_ .5,r 1', 'D4+n:G4 .5,f:E3_ .5,C4+n:E4 .5,f:A3_ .5,E4+n:A4 .5,f:A3_ .5,r .5,n:E3 .5', LOW('A3!', 'C4t2!'), 'D4t2! .5,n:C4 .5,n:E3 .5,A3 .5,n:G3 .5,A3t3 1,r .5', 'C4+n:G4 .5,f:E3_ .5,C4+n:G4 .5,f:E3_ .5,D4+n:G4 .5,f:G3_ .5,r .5,f:G3_ .5', 'E4+n:G4 .5,f:A3_ .5,C4+n:A4 .5,f:E3_ .5,D4+n:G4 .5,f:G3_ .5,r .5,n:E3 .5', LOW('A3t3', 'C4t2'), 'D4t2! .5,n:C4 .5,n:E3 .5,A3 .5,n:G3 .5,A3t3 1,r .5'),
        band: [bars('A3+E4x .5,E4u_ .5,A3+E4x .5,A3u_ .5,A3+E4x .5,E4u_ .5,r .5,E4h .5', 'D4+G4x .5,E4u_ .5,A3+E4x .5,A3u_ .5,C4+E4x .5,E4u_ .5,r .5,E4h .5', Array(4).fill(beat('C4+F4x_', 'C4u_')).join(','), 'D4+G4x_ .5,E4u_ .5,A3+E4x_ .5,E4u_ .5,G3+E4x_ .5,A3u_ .5,r .5,E4h .5',
          'C4+E4x_ .5,C4u_ .5,C4+E4x_ .5,C4u_ .5,D4+G4x_ .5,C4u_ .5,r .5,G4h .5', 'C4+E4x_ .5,A3u_ .5,A3+E4x .5,E4u_ .5,D4+G4x_ .5,E4u_ .5,r .5,E4h .5', Array(4).fill(beat('C4+F4x_', 'C4u_')).join(','), 'D4+G4x .5,E4u_ .5,A3+E4x .5,E4u_ .5,G3+E4x .5,A3u_ .5,r .5,E4h .5'),
          bars(clap('A2x'), 'G2x 1,A2x 1,C3x_ 1,r 1', clap('F2x!', 4), 'G2x 1,E2x! 1,E2x! 1,r 1', 'C3x_ 1,C3x_ 1,G2x 1,r 1', 'C3x_ 1,A2x 1,G2x 1,r 1', clap('F2x!', 4), 'G2x! 1,E2x! 1,E2x! .5,A2 1.5')] },
      { name: 'first', bpm: 124, lead: '1 1 1 1/2', one: bars('A4 .5,n:G4 .5,n:E4 .5,C5 .5,n:A4 .5,n:E4 .5,D5t2! .5,n:G4 .5', 'C5 .5,n:A4 .5,n:G4 .5,D5! .5,n:C5 .5,n:G4 .5,E5t3+f:E4 .5,n:A4 .5', 'D5! .5,n:C5 .5,n:A4 .5,E5 .5,n:D5 .5,n:A4 .5,G5t2+f:G4 1', '>10-1 1.5,r 2.5'),
        two: bars('C4 .5,n:D4 .5,n:E4 .5,A3 .5,n:C4 .5,n:E4 .5,G3 .5,n:D4 .5', 'A3 .5,n:C4 .5,n:D4 .5,G3 .5,n:A3 .5,n:D4 .5,E3 .5,n:C4 .5', 'G3 .5,n:A3 .5,n:C4 .5,E3 .5,n:G3 .5,n:C4 .5,D3 1', 'r 1,>13-1 1.5,r .5,E3! 1'),
        band: [bars(rush('E4', 'D4', 'C4', 'A3', 'E4', 'C4', 'D4', 'G3'), rush('E4', 'C4', 'D4', 'G3', 'E4', 'D4', 'C4', 'A3'), rush('G4', 'E4', 'C4', 'A3', 'G4', 'E4', 'D4', 'G3'), 'E3 .5,E4u_ .5,E3 .5,E4u_ .5,A3 .5,E4u_ .5,E3 .5,E4u_ .5'),
          bars('r 4', 'r 4', 'r 4', 'r 3,E2 1')] },
      { name: 'again', bpm: 124, mark: 'f', lead: '2 2 12 12', one: bars('r 1.5,n:E4 .5,A4t3 .5,n:G4 .5,r 1', 'r 1.5,n:E4 .5,C5t2 .5,n:A4 .5,r .5,n:E4 .5', 'D5! .5,n:C5 .5,n:A4 .5,D5! .5,n:C5 .5,E5t3 1,r .5', 'C5 1,E5w 2,r 1'),
        two: [bars('A3!+n:E3 1,G3t2!+n:D3 2,E3! 1', 'C4t2!+n:G3 1,A3t3!+n:E3 2,E3! 1', 'D4t2!+n:A3 1,C4!+n:E3 1,A3t3! 1,D4!+n:A3 1', 'C4!+n:G3 1,E4w!+n:E3 2,D4+n:G4! .5,n:D4+n:G4! .5'), bars('r 2,f:E4_ 1,r 1', 'r 2,f:E4_ 1,r 1', 'r 2,f:E4_ 1,r 1', 'r 2,f:G3_ 1,r 1')],
        band: [bars(times(2, Array(4).fill('r .5,E4u .5').join(',')), 'r .5,E4u .5,r .5,A3u! .5,r .5,E4u .5,r .5,A3u! .5', 'r .5,E4u .5,r .5,E4u .5,r .5,E4u .5,D4+G4_ .5,D4+G4u_ .5'),
          bars('A2 4', 'C3 4', 'D3 2,A2 2', 'C3_ 3,G2_ .5,G2_ .5')] },
      { name: 'second', bpm: 124, mark: 'mf', lead: '2 12 12 12 12 1', one: bars('r 1.5,C5! .5,n:G4 .5,f:E4 .5,E5t3! .5,n:G4 .5', 'f:A4 .5,D5! .5,n:C5 .5,f:A4 .5,r .5,G5t2! .5,n:D5 .5,f:A4 .5', 'f:C5 .5,E5! .5,n:D5 .5,f:C5 .5,A5! .5,n:E5 .5,f:C5 .5,G5t2! .5', 'r 1,B5! 1,n:*B5 2', '>13-1 2,r 2', 'r 1,E4! 1,D4! 1,A3! 1'),
        two: bars('f:G3 .5,C4t2! .5,n:A3 .5,f:G3 .5,E4t3! .5,n:C4 .5,f:G3 .5,D4! .5', 'f:A3 .5,D4t2! .5,n:C4 .5,f:A3 .5,G4! .5,n:D4 .5,f:A3 .5,E4! .5', 'f:C4 .5,E4t3! .5,n:D4 .5,f:C4 .5,A4! .5,n:E4 .5,f:C4 .5,G4! .5', 'r 1,B4! .5,n:F#4° .5,n:A4° .5,n:D4° .5,n:F#4° .5,n:A4° .5', 'r 1,>13-1 2,r 1', '~D3 1 1,A3- 1,G3- 1,E3- 1'),
        band: [bars('G3_ .5,G3+E4 .5,E4u_ .5,G3u_ .5,G3+E4_ .5,E4u_ .5,G3_ .5,G3+D4_ .5', 'A3_ .5,D4+A4 .5,E4u_ .5,A3u_ .5,C4+G4 .5,D4u_ .5,A3_ .5,A3+E4 .5', 'C4_ .5,C4+G4 .5,A3u_ .5,E4u_ .5,C4+E4 .5,E4u_ .5,C4_ .5,C4+G4 .5', Array(4).fill('D4 .5,D4u_ .5').join(','), Array(4).fill('E3 .5,E4u .5').join(','), 'A3 .5,E4u_ .5,A3_ .5,E4u_ .5,G3 .5,E4u_ .5,E3 .5,E4u_ .5'),
          bars('r .5,G2 1.5,G2 1.5,G2 .5', 'r .5,A2 1.5,C3_ 1.5,A2 .5', 'r .5,C3 1.5,C3_ 1.5,C3_ .5', 'D3 4', 'r 4', 'E2+A2_ 4')] },
      { name: 'pool', bpm: 124, mark: 'mp', lead: '1 2 2 1 12 12 2 1', place: ['.8', '.8'], one: bars('E5 1,C5^2@1 3', 'r 2.5,n:E4° .5,n:A4° .5,n:G4° .5', 'C5- .5,n:E5_ .5,f:A4_ .5,f:E5_ .5,A4- .5,n:C5_ .5,f:E5_ .5,f:C5_ .5', 'r .5,n:E4 .5,C5t2 .5,n:A4 2.5', 'E5 1,G4 1,A4t3 1,C5t2 1', 'G4 1,A4 1,E4 2', 'E4- .5,n:G4_ .5,f:A4_ .5,f:D5_ .5,G4- .5,n:D5_ .5,f:A4_ .5,f:D5_ .5', 'r 1,E4 1,D5w 2'),
        two: bars('A3- .5,n:C4_ .5,f:E4_ .5,f:C4_ .5,F3- .5,n:A3_ .5,f:C4_ .5,f:A3_ .5', 'r .5,n:E3 .5,A3t3 .5,n:G3 2.5', 'E4 1,A3t3 1,C4^2~ 2', 'r 2.5,n:E3° .5,n:C4° .5,n:A3° .5', 'E3 .5,n:G3_ .5,D4t2! .5,f:G3_ .5,C4 .5,n:F3_ .5,A3 .5,f:C4_ .5', 'D4! 1,C4 1,E4w 2', 'r 1,E3! 1,D4w! 2', 'E3- .5,n:A3_ .5,f:E4_ .5,f:A3_ .5,G3- .5,n:D4_ .5,f:E4_ .5,n:A3 .5'),
        band: [bars('r 1,E4h 1,r 1,E4h 1', 'r 1,E4h! 1,r 2', 'r 3,E4h 1', 'r 4', 'r 4', 'r 3,E4h! 1', 'r 3,A3h 1', 'r 1,E4h 1,r 1,E4h 1'),
          bars('A2p! 2,F2_ 2', 'C3p 2,G2_ 2', 'A2_ 2,F2_ 2', 'C3p 2,A2_ 2', 'C3p! 2,F2_ 2', 'G2_ 2,A2_ 2', 'E2_ 4', 'E2_ 4')] },
      { name: 'third', bpm: 124, mark: 'pp', lead: '12 12 12 12 12 12 12 12 12 12', place: ['.8 .75 .7 .6 .5 .4 .3 .2 0', '.8 .75 .7 .6 .5 .4 .3 .2 0'], one: bars('r 1.5,G4 .5,n:E4 .5,n:A3 .5,r 1', 'G4 .5,n:E4 .5,n:D4 .5,r 1.5,C5t2 .5,n:E4 .5', 'r 1.5,C5 .5,n:A4 .5,n:E4 .5,D5t2! .5,n:G4 .5', 'C5 1,D5! .5,n:G4 .5,E5t3 1,D5! .5,n:G4 .5', 'D5! .5,n:A4 .5,E5 1,G5t2 .5,n:A4 .5,E5 1',
        'E5t3!+n:E4 .5,f:C5_ .5,G5!+n:G4 .5,f:C5_ .5,A5!+n:A4 .5,f:E5_ .5,r 1', 'G5t2!+n:G4 .5,f:D5_ .5,A5!+n:A4 .5,f:D5_ .5,B5!+n:B4 .5,f:G5_ .5,>5-9 1', 'G5t2!+n:G4 .5,f:D5_ .5,A5!+n:A4 .5,f:D5_ .5,B5!+n:B4 .5,f:G5_ .5,A5!+n:A4 .5,f:D5_ .5', 'B5!+n:B4 .5,f:G5_ .5,A5!+n:A4 .5,f:G5_ .5,B5!+n:B4 .5,f:G5_ .5,r 1', 'r 1,>1-13 1.5,r .5,B4 1'),
        two: bars('E4 .5,n:D4 .5,n:A3 .5,r 1.5,A4 .5,n:D4 .5', 'r 1.5,A4 .5,n:G4 .5,n:D4 .5,r 1', 'A4 .5,n:G4 .5,n:E4 .5,r 1.5,D4t2! .5,n:G3 .5', 'C4 .5,n:G3 .5,D4! 1,E4t3 .5,n:G3 .5,D4! 1', 'D4! 1,E4t3 .5,n:A3 .5,G4 1,E4 .5,n:A3 .5',
          'E4!+n:C4 .5,n:G3 .5,G4!+n:C4 .5,n:G3 .5,A4!+n:E4 .5,n:G3 .5,>4-9 1', 'G4!+f:D4 .5,n:D3 .5,A4!+f:F#4 .5,n:D3 .5,B4!+f:G4 .5,n:D3 .5,r 1', 'G4!+f:D4 .5,n:D3 .5,A4!+f:F#4 .5,n:D3 .5,B4!+f:G4 .5,n:D3 .5,A4!+f:F#4 .5,n:D3 .5', 'B4!+f:G4 .5,n:D3 .5,A4!+f:F#4 .5,n:D3 .5,B4!+f:G4 .5,n:D3 .5,n:D4 .5,n:F#4 .5', '>1-13 1.5,r .5,F#4! .5,n:A4 .5,D4 1'),
        band: [bars('r 1,E4h_ 1,r 1,A3h 1', 'r .5,E4h .5,r .5,E4h .5,r .5,A3h .5,r .5,E4h .5', 'A3_ .5,E4u_ .5,r .5,E4u_ .5,A3_ .5,E4u_ .5,r .5,E4u_ .5', 'r .5,E4u_ .5,r .5,E4u_ .5,r .5,E4u_ .5,r .5,E4u_ .5', 'D4+A4x_ .5,A3u_ .5,A3+E4x .5,A3u_ .5,D4+G4x_ .5,A3u_ .5,A3+E4x .5,A3u_ .5',
          `${daka(['C4+E4', 'E4'], ['C4+E4', 'E4'], ['C4+E4', 'E4'])},r 1`, `${daka(['D4+G4', 'D4'], ['D4+A4', 'D4'], ['D4+G4', 'D4'])},r 1`, daka(['D4+G4', 'D4'], ['D4+A4_', 'D4'], ['D4+G4', 'D4'], ['D4+A4_', 'D4']), `${daka(['D4+G4', 'D4'], ['D4+A4_', 'D4'], ['D4+G4_', 'D4'])},r 1`, `${Array(6).fill('D4 .25,D4u_ .25').join(',')},D4 .5,A3 .5`),
          bars('E2_ 4', 'E2_ 4', 'F2 4', 'G2_ 4', 'A2 2,B2_ 2', clap('C3x'), clap('D3x!'), clap('D3x!', 4), clap('D3x!'), '*D2+D3 3,F#3! 1')] },
      { name: 'over', bpm: 124, mark: 'ff', lead: '1 1 2 2 1 2 12 12', one: [bars('D4/G4/E5+n:E4 1.5,D5t2!+n:D4 1.5,B4 1', 'G5t2+n:G4 1.5,E5+n:E4 1.5,B4t3 1', 'D5- .5,n:A5_ .5,f:D5_ .5,B4- .5,n:D5_ .5,f:A5_ .5,C5- .5,n:G5_ .5', 'D5- .5,n:A5_ .5,f:D5_ .5,G4- .5,n:B4_ .5,f:D5_ .5,G5- .5,n:D5_ .5', 'E5t3+n:E4 1.5,D5!+n:D4 1.5,B4 1', 'D5- .5,n:G4_ .5,f:B4_ .5,E5- .5,n:G4_ .5,f:B4_ .5,G5- .5,n:D5_ .5', 'B5!+n:E5 1.5,A5!+n:D5 1.5,G5t2!+n:C5 1', 'E5 .5,n:D5 .5,G5w+n:G4 2.5,n:B5 .5'),
        bars('r .5,f:G4_ .5,f:B4_ .5,r .5,f:G4_ .5,f:B4_ .5,r 1', 'r .5,f:E4_ .5,f:B4_ .5,r .5,f:B4_ .5,f:G4_ .5,r 1', 'r 4', 'r 4', 'r .5,f:G4_ .5,f:B4_ .5,r .5,f:G4_ .5,f:B4_ .5,r 1', 'r 4', 'r .5,f:E4_ .5,f:G4_ .5,r .5,f:D4_ .5,f:A4_ .5,r 1', 'r 1.5,f:D4_ .5,f:G4_ .5,f:B4_ .5,r 1')],
        two: [bars('G3- .5,n:D4 .5,f:G4 .5,B3- .5,n:D4 .5,f:G4 .5,D4- .5,n:G4 .5', 'E3- .5,n:B3 .5,f:E4 .5,G3- .5,n:B3 .5,f:E4 .5,B3- .5,n:G4 .5', 'D4/F#4/A4!+n:A3 1.5,G4!+n:D4 1.5,E4t3!+n:C4 1', 'A4!+f:F#4 1,n:G4 .5,B4!+f:D4 1.5,B3t3+n:G3 1', 'C4- .5,n:G4 .5,f:B4 .5,B3- .5,n:D4 .5,f:G4 .5,G3- .5,n:E4 .5', 'G4!+f:D4 1.5,E4t3!+n:B3 1.5,G4!+n:D4 1', 'B4!+n:E4 1.5,A4!+n:D4 1.5,G4!+n:C4 1', 'E4+n:A3 .5,n:D4+f:F#4 .5,G3! .5,n:D4 .5,n:G4 .5,n:B4 .5,n:G4 .5,n:B3 .5'),
          bars('r 4', 'r 4', 'r 4', 'r 4', 'r 4', 'r 4', 'r .5,n:B3_ .5,f:E4_ .5,r .5,n:A3_ .5,f:F#4_ .5,r .5,f:E4_ .5', 'r 4')],
        band: [bars('G3+E4 .5,D4u_ .5,G3 .5,D4+G4 .5,D4_ .5,D4u_ .5,D4 .5,G3u_ .5', 'E3 .5,E4u_ .5,E3 .5,G3+E4 .5,E4_ .5,E4u_ .5,E4 .5,E4u_ .5', 'A3 .5,A3u_ .5,D4 .5,D4 .5,A3 .5,A3u_ .5,E4 .5,E4u_ .5', 'A3 .5,D4u_ .5,D4 .5,D4+G4 .5,D4_ .5,D4u_ .5,G3 .5,D4u_ .5', 'C4+E4 .5,E4u_ .5,G3 .5,D4+G4 .5,G3_ .5,E4u_ .5,G3 .5,E4u_ .5', 'G3 .5,D4u_ .5,G3 .5,G3+E4 .5,G3_ .5,D4u_ .5,D4+G4 .5,D4u_ .5', 'G3+E4 .5,E4u_ .5,E4_ .5,D4+A4 .5,A3 .5,A3u_ .5,C4+G4 .5,E4u_ .5', 'A3+E4 .5,D4 .5,D4+G4 .5,D4u_ .5,G3 .5,D4u_ .5,G3 .5,G3u_ .5'),
          bars('G2! 1.5,G2 1.5,D3 1', 'E2! 1.5,E2 1.5,B2_ 1', 'D3! 1.5,D3 1.5,C3_ 1', 'D3! 1.5,G2 2.5', 'C3 1.5,G2 1.5,E2 1', 'B2_ 1.5,B2_ 1.5,G2 1', 'E2! 1.5,D2! 1.5,C2! 1', 'A2 .5,D2 .5,G2 3')] },
      { name: 'wind', place: ['0>.45 .45>0 0>.45 .45>0', '.45>0 0>.45 .45>0 0>.45'], bpm: 124, mark: 'f', lead: '12 12 12 12', one: bars('G5t2 .5,n:A5 .5,r .5,n:B5 .5,E5t3 .5,n:G5 .5,r .5,n:B5 .5', 'D5 .5,n:E5 .5,n:G5 .5,D5t2 .5,n:E5 .5,B4t3 1,n:B4 .5', up('A4 .5,n:G4 .5,r .5,n:E4 .5,C5 .5,n:A4 .5,r .5,n:E4 .5', 7), 'A5 .5,n:G5 .5,n:D5 .5,E5t3 .5,n:D5 .5,G5t2 1.5'),
        two: bars('E4t3! .5,n:D4 .5,r .5,n:B3 .5,G4! .5,n:E4 .5,r .5,n:B3 .5', 'A4! .5,n:G4 .5,n:E4 .5,A4! .5,n:G4 .5,B4! 1,n:B4 .5', 'G4 .5,n:A4 .5,r .5,n:B4 .5,E4t3 .5,n:G4 .5,r .5,n:B4 .5', 'D4t2 .5,n:E4 .5,n:A4 .5,G4 .5,n:A4 .5,n:E4 .5,B3t3! 1'),
        band: [bars('E4 .5,D4 .5,G3u_ .5,B3 .5,G4 .5,E4 .5,G3u_ .5,B3 .5', 'A4 .5,G4 .5,E4 .5,A4 .5,G4 .5,B4 1,B3u_ .5', 'G3 .5,D4u_ .5,D4+G4 .5,G3u_ .5,E4 .5,E4u_ .5,D4+G4 .5,G3u_ .5', 'D4 .5,E4u .5,D4 .5,E4 .5,D4u .5,G3 .5,G3 .5,D4u .5'),
          bars('G2! 2,E2! 2', 'D3! 1.5,D3 1,G2! 1.5', 'G2! 2,E2! 2', 'D3! 1.5,C3_ 1,G2 .5,B2_ 1')] },
      { name: 'fly', bpm: 124, mark: 'ff', lead: '2 2 1 12 12 12 12 2/1', one: bars('B5- .5,n:A5_ .5,G5- .5,n:E5_ .5,D5- .5,n:E5_ .5,G5- .5,n:A5_ .5', 'B5- .5,n:A5_ .5,G5- .5,n:E5_ .5,D5- .5,n:E5_ .5,G5- .5,n:A5_ .5', 'A5+n:A4 1,G5t2+n:G4 1,D5t2!+n:D4 1,E5 .5,n:D5 .5', 'G5w+n:G4 1,G4 .5,n:A4 .5,B4 .5,n:D5 .5,G5 .5,n:B5 .5', 'A4/D5/D6! 1,n:*D6 3', 'B4 .5,n:E5 .5,D5! .5,r .5,B4 .5,n:G5 .5,E5! .5,r .5', 'B4 .5,n:A5 .5,G5! .5,r .5,D4/G4/B4/G5! 2', 'r 2,D6+n:D5° 2'),
        two: bars('E4t3!+n:E3 1,D4t2!+n:D3 2,B3!+n:G3 1', 'G4!+n:G3 1,E4t3!+n:E3 2,B3t3!+n:G3 1', 'C4- .5,f:G3_ .5,E4- .5,f:C4_ .5,F#4- .5,f:D4_ .5,A4- .5,f:F#4_ .5', 'G3- .5,n:D4_ .5,E3 .5,n:A3 .5,B3 .5,n:D4 .5,E4 .5,n:G4 .5', 'D3! .5,n:A3 .5,F#4 .5,n:A4 .5,n:*D4+A4 2', 'B3+n:G3 .5,n:E4+f:G3 .5,D4t2!+n:G3 .5,r .5,B3+n:G3 .5,n:G4+f:B3 .5,E4t3!+n:G3 .5,r .5', 'B3+n:G3 .5,n:A4+f:D4 .5,G4!+n:D4 .5,r .5,D3/G3/B3! 2', '>13-4 1.5,r 2.5'),
        band: [bars('E4 .5,E4u_ .5,D4 .5,G3u_ .5,D4 .5,G3u_ .5,G3 .5,D4u_ .5', 'G3 .5,D4u_ .5,E4 .5,E4u_ .5,D4 .5,G3u_ .5,G3 .5,D4u_ .5', 'C4 .5,E4u .5,E4 .5,E4u .5,D4 .5,D4u .5,A3 .5,A3u .5', 'D4+G4 .5,D4u .5,E4 .5,E4u .5,G3 .5,G3u .5,C4+E4 .5,E4u .5', 'D4+A4 .5,D4u_ .5,D4 .5,D4u_ .5,D4 .5,D4u .5,D4! .5,D4u .5', 'D4+G4x .5,G3+E4x_ .5,D4+G4x .5,r .5,D4+G4x_ .5,D4+G4x_ .5,G3+E4x .5,r .5', 'D4+G4x .5,D4+A4x_ .5,D4+G4x .5,r .5,G3+D4+G4 2', 'r 4'),
          bars('G2 2,G2_ 2', 'G2! 2,G2 2', 'C3_ 2,D3 2', 'G2 1,E2 2,C3_ 1', 'D2! 4', 'G2x! .5,G2x! .5,G2x! .5,r .5,G2x! .5,G2x! .5,G2x! .5,r .5', 'G2x! .5,D3x! .5,G2x! .5,r .5,G2+D3! 2', 'r 4')] },
    ],
  }), { flags: [[0, 112], [16, 119]], nobore: [[0, 120]], first: [[0, 120], [12, 122], [16, 119]], again: [[0, 118]], second: [[0, 119], [12, 124], [16, 121], [24, 108]], pool: [[0, 105], [16, 103], [32, 104]], third: [[0, 105], [24, 122], [32, 124], [40, 121]], over: [[0, 120]], wind: [[0, 121]], fly: [[0, 120], [8, 114], [12, 108], [16, 100], [20, 92], [28, 82], [32, 74]] },
    [['flags', 0], ['again', 8], ['second', 16], ['third', 0], ['third', 20, 'mf'], ['fly', 16, 'f'], ['fly', 20, 'f']]);
},
'yukimi': function ({ piece: build, phrased, bend, strings, bars, bass, sangen }) {
  const piece = score => phrased(build(score), {
    grips: [{ '11/9': 5, '10/8': 3, '10/9': 4 }, { '4/2': 7, '2/3': 8, '7/5': 11, '7/6': 12 }],
    sway: [4.05, 14],
    arcs: { snow: [.4, -.55, .35, -.6, .5, -.45, .65, -.8], thicker: [-.45, .1, .45, .8, .3, .95, 1.3, .1], hush: [-.9], camellia: [.55, -.25, .65, -.4, .55, -.1, 1, -.45], lamp: [.1, .5, .2, -.2, .35, -.55, -1.05, -1.8] },
    under: { 'snow 2': -.9, 'snow 4': -.9, 'thicker 8': -.8, 'camellia 2': -.8 }, trim: { shamisen: 1.3, bass: 1.25 }, balance: { bass: { 'snow 2': -1.7, 'thicker 8': -1.8, 'camellia 2': -1.4 }, shamisen: { 'snow 4': -1.8 } }, shape: (part, k, beat, along) => part === 'camellia' && k && along<.25 ? .85 : 0,
  });
  const ONE = strings('E3 A3 B3 E4 F4 F#4 A4 B4 C5 E5 F5 A5 B5'), TWO = strings('D3 E3 F3 A3 B3 C4 E4 F4 F#4 A4 B4 C5 E5'), O = 'r 4';
  const beat = q => q.split('+').map(n => n.replace(/^(\w+)/, '$1px')).join('+'), dm = (a, b = a, c = b, d = b) => [a, b, c, d].map(q => `${beat(q)} .3,r .7`).join(',');
  const E = 'E2', EE = 'E2+E3_', D = 'D2!+D3_', A = 'A2_', F = 'F2', C = 'C2!', CE = 'C2!+E3_', E1 = 'E2+E3', D1 = 'D2!+D3', C1 = 'C2!+E3', A1 = 'A2', G1 = 'G2!', E2 = 'E2!+E3!', D2 = 'D2!+D3!', C2 = 'C2!+C3_', F2 = 'F2!+F3!', far = 'E2px_ .3,r .7';
  return bend(piece({
    id: 'yukimi', title: 'Yukimi', scene: 'winter', both: true, even: true, expressed: true, strings: ONE, second: TWO, taste: [5, 0, 8],
    rough: 3,      // the load of snow: E and F at once
    players: [sangen(1.05, strings('E3 B3 E4')), bass(.255)],
    sections: [
      { name: 'first', bpm: 66, mark: 'p', lead: '-', place: ['1.5', '.7'], one: 'r 3.5,B5- .5', two: 'r .5,E3- 1.5,B3- 2', band: [O, dm(E)] },
      { name: 'snow', place: ['.4 1 1 .35 .95 .25 .2 .95', '1 .4 .35 1 .3 .95 .95 .2'], bpm: 66, mark: 'p', lead: '1 2 2 1 2 1 1 2',
        one: bars('r 1,B4! 1,E5w! 1.5,C5t2! .5', 'r 3,B3- .5,E4- .5', 'r 1.5,E3- 1,A3- 1,E4- .5', 'r 1,F5!+f:F4 .5,E5! .5,C5v1! 1,B4!+n:B3 1', 'r .5,A3- 1,E4^1~@.5- 1.5 1.3,A3- .5,n:A4° .5', 'r 1,F4! .5,A4! .5,B4t1!+n:B3 2', 'r 1,B4!+f:B3 1,E5^1~@.5!+n:E4 1.5,C5! .5', 'r 2.5,F5p- .5,E5p- .5,C5p- .5'),
        two: [bars('r 2.5,B3- .5,E4w- 1', 'r 1.5,B4 .5,F4w 2', 'r 1,C5 .5,B4 .5,C5 1,E5 1', 'r 1.5,A3- 1,F3- .5,D3- .5,f:A4° .5', 'r 1,C5 .5,B4 .5,A4 .5,B4 .5,A4t2+n:E4 1', 'r 2.5,F3- .5,A3- .5,B3t1- .5', 'r .5,E3- 1,B3- 1,E4- 1.5', 'r 1.5,B4+f:B3 .5,E4w+n:E3 2'), bars(O, O, O, O, O, 'r .5,n:D3_ 3.5', O, O)],
        band: [bars(O, O, O, 'r 3.25,E4x_ .125,E4ux_ .125,E4x_ .125,E4ux_ .125,r .25' /* cold teeth */, 'r .5,E4h .5,r 2.5,C4h .5', 'r .5,A3h .5,r 3', 'r .5,E4h .5,r 3', O), bars(dm(EE, E), dm(D), dm(A), dm(F, F, F, D), dm(C), dm(D), dm(EE, E), dm(E))] },
      { name: 'thicker', bpm: 66, mark: 'p', lead: '2 2 2 12 2 2 12 12',
        one: bars('r 1,E5p .5,n:C5p .5,B4p .5,F5p .5,E5p .5,C5p .5', 'r 1,F5p .5,E5p .5,r .5,C5p .5,B4p .5,A4p .5', 'r 1,C5p .5,n:B4p .5,A4p .5,E5p .5,C5p .5,B4p .5', 'r 1,F5p .5,E5p .5,C5p .5,C5p .5,B4p .5,A4p .5',
          'r 1,F5p+n:C5p .5,E5p .5,C5p .5,B5p+n:B4p .25,f:B5p_ .25,A5p .25,f:A5p_ .25,F5p .25,f:F5p_ .25', 'r 1,A5p+n:A4p .5,F5p .5,r .5,B5p+n:B4p .25,f:B5p_ .25,A5p .25,f:A5p_ .25,F5p .25,f:F5p_ .25', 'r 1,B5p+n:B4p .25,f:B5p_ .25,A5p+n:A4p .25,f:A5p_ .25,B5p+n:B4p .25,f:B5p_ .25,A5p+n:A4p .25,f:A5p_ .25,>13-1 1', 'E3! 1,r 3'),
        two: [bars('r 1,B3! 1,E4w!+n:E3 1.5,C4! .5', 'r 1.5,B3! .5,F3! 2', 'r 1,C4! .5,B3! .5,C4! 1,E4w!+n:A3 1', 'r 1,F4! .5,E4! .5,C4v1! 1,B3!+n:D3 1', 'r 1,C4! .5,B3! .5,A3! .5,B3! .5,A3t2!+n:E3 1', 'r 1,F3! .5,A3! .5,B3t1!+n:D3 2', 'r 1,B3! 1,E4^1~@.5!+n:E3 1.5,C4! .5', 'E3!+n:F3! 1,r 3'),
          bars('r .5,n:E3_ 2.5,f:E3_ 1', 'r .5,n:D3_ 2,n:A3_ 1,f:D3_ .5', 'r .5,n:A3_ 2,f:E3_ 1,f:E3_ .5', 'r .5,n:F3_ 2,f:F3_ 1,f:D3_ .5', 'r .5,n:E3_ 3,f:F3_ .5', 'r .5,n:D3_ 2.5,f:F3_ .5,f:D3_ .5', 'r .5,n:E3_ 2.5,f:E3_ 1', O)],
        band: [bars('r .5,E3h .5,r 1,E4_ 1,E4u_ .5,r .5', 'r .5,A3h .5,r 1,F3_ 1,B3h .5,A3h .5', 'r .5,E3h .5,r 1,C4_ .5,C4u_ .5,E4_ .5,E4h .5', 'r .5,F3h .5,r 1,C4_ .5,C4u_ .5,B3_ .5,A3h .5', 'r .5,C4h .5,r 1,A3_ 1,A3_ .5,A3u_ .5', 'r .5,A3h .5,r 1,B3_ .5,B3u_ .5,A3h .5,A3u_ .5', 'r .5,E3h .5,B3_ .5,E3u_ .5,E4 .5,E4u .5,E4x! .5,r .5', O),
          bars(dm(EE, E, EE, E), dm(D, D, F, D), dm(A), dm(F, F, F, D), dm(CE, C, CE), dm(D1), dm(E1), `E2p!+E3p! 1,${far},${far},${far}`)] },
      { name: 'hush', bpm: 66, mark: 'pp', lead: '12', place: ['1', '1.6'], one: 'r 1,B4! 1,E5w 2', two: 'r 2.5,E4^1~@.1 1.5 1', band: [O, `${far},${far},r 2`] },
      { name: 'camellia', place: ['.9 .4 .2 .35 .85 .85 .2 0', '.2 .4 .9 .35 .2 0 .85 .85'], bpm: 66, mark: 'mp', lead: '2 12 1 12 2 2 1 1',
        one: bars('r 1.5,E3- .5,B3- .5,E4w- 1.5', 'r 1.5,B4 .5,F4^1@.5 2 3', 'r 1,F#4 .5,A4+f:A3 .5,C5v1+n:E4 1.5,B4+f:B3 .5', 'r 1.5,A4+f:A3 .5,B4w+n:B3 2', 'r 1.5,B4-+f:E4 1,E5-+n:B4 1,C5- .5', 'r 2.5,B4- 1,F#4-+n:A3 .5', 'r .5,A3- .5,C5+n:E4 .5,B4+f:E4 .5,A4+n:A3 .5,B4+f:E4 .5,A4+n:E4 1', 'r 1,F#4 .5,A4+f:A3 .5,B4w+n:B3 2'),
        two: [bars('r 1,B4+n:B3 1,E5+n:E4 1.5,C5+f:C4 .5', 'r 2.5,D3- .5,A3- .5,F4^1@.5! .5 3', 'r 2.5,E3- .5,A3- .5,F#4-+f:D3_ .5', 'r .5,D3- 2,B3-+n:D3_ .5,E4^2@.25 1', 'r 1,C4+n:E3_ .5,B3 .5,C4+f:E3_ 1,E4w+n:B3_ 1', 'r 1,F#4+n:D3_ .5,E4+f:A3_ .5,C4v1+f:E3_ 1,B3+n:D3_ 1', 'r 1.5,B3- 1,E4w-+f:B3_ 1,C4- .5', 'r 1,B3- 1,F#4- 1,>1-13 1'), bars(O, O, O, O, O, O, 'r .5,n:E3_ 1.5,f:E3_ 1,f:A3_ 1', 'r .5,n:D3_ 2,f:D3_ 1.5')],
        band: [bars(O, O, 'r .5,A3h! .5,r 3', 'r 3.5,A3_ .25,/B3_ .25', 'r .5,G3h! .5,r 2.5,G3h! .5', 'r .5,A3h! .5,r 2.5,F#3h! .5', 'r .5,E3h! .5,r .5,E4h! .5,r 1.5,A3h! .5', 'r .5,A3h! .5,r .5,A3_ .5,B3_ .5,B3u_ .5,F#4 .5,F#4u .5'),
          bars(dm(E1), dm(D1), dm(D1, D1, A1, D1), dm(G1), dm(C1, C1, C1, G1), dm(D1, D1, A1, D1), dm(A1), dm(D1))] },
      { name: 'lamp', bpm: 66, mark: 'mf', lead: '12 12 12 12 12 12 12 12', place: [null, '0 0 0 0 0 0 0 1'],
        one: [bars('r 1,B4!+n:E4 1,E5w!+n:B4 1.5,C5t2!+f:E4 .5', 'r 1.5,B4!+f:B3 .5,F4w!+n:A3 1.5,C5- .5', 'r 1,E5!+f:C5 .5,C5!+f:E4 .5,E5!+n:A4 .5,A3- .5,F5!+n:A4 1', 'r 1,A5!+n:C5 .5,F5!+f:A4 .5,E5!+n:A4 .5,A3- .5,C5v1!+n:F4 1', 'r 1,B4!+n:E4 1,E5^1~@.5!+n:B4 1.5,C5!+f:E4 .5', 'r 1,B4!+n:B3 1,F4v1!+f:A3 2', 'E3/B3/E4 1.5,B4-+f:E4 2.5', 'r 1.5,n:F#4° 2.5'), bars('r 1.5,f:E3_ 1.5,f:B3_ 1', O, O, O, 'r 1.5,f:E3_ 2.5', O, O, O)],
        two: [bars('r .5,E3- .5,B3 1,E4 .5,B3- 1,C4t2 .5', 'r .5,D3- 1,B3 .5,F3 1,A3- .5,C4- .5', 'r .5,E3- .5,E4 .5,C4 .5,E4+n:C4 1,F4+n:A3 .5,C4- .5', 'r .5,F3- .5,A4+f:C4 .5,F4+f:A3 .5,E4+n:C4 1,C4+n:F3 .5,A3- .5', 'r .5,E3- .5,B3 1,E4 .5,B3- 1,C4 .5', 'r .5,D3- .5,B3 1,A3w+n:D3 1,>1-13 1', 'E3+n:B3 2,E4w-+f:B3_ 2', 'r 1,E3/B3- 3'),
          bars('r 3,f:E3_ 1', 'r 1,n:A3_ 1.5,f:D3_ 1.5', 'r 2.5,f:E3_ 1.5', 'r 2.5,f:E3_ 1.5', 'r 3,f:E3_ 1', 'r 1.5,f:D3_ 2.5', O, O)],
        band: [bars('r .5,E3h! .5,B3 .5,B3u .5,E4! .5,E4u .5,E4h .5,C4 .5', 'r .5,A3h! .5,r .5,B3 .5,F4! .5,F4u .5,A3h .5,A3u .5', 'r .5,C4h! .5,E4 .5,C4 .5,E4! .5,E4u .5,F4! .5,F4u .5', 'r .5,F3h! .5,A4! .5,F4 .5,E4! .5,E4u .5,C4! .5,C4u .5', 'r .5,E3h! .5,B3 1,E4! 1,E4u .5,C4 .5', 'r .5,A3h! .5,B3 1,F4! 1,F4u .5,F4u .5', 'E3+B3! 4', O),
          bars(dm(E2), dm(D2), dm(C2), dm(F2, F2, A1, F2), dm(E2), dm(D2), `E2p!+E3p! 1,${beat(E)} .3,r .7,${beat(E)} .3,r .7,${far}`, 'E2px_ .3,r 1.7,E2px_ .3,r 1.7')] },
    ],
  }), { first: [[0, 61], [4, 63]], snow: [[0, 63], [32, 64]], thicker: [[0, 64], [28, 66], [32, 60]], hush: [[0, 60]], camellia: [[0, 60], [32, 63]], lamp: [[0, 63], [12, 62], [16, 59], [20, 54], [24, 45]] },
    [['thicker', 16], ['thicker', 27, 'mp'], ['thicker', 28, 'f'], ['thicker', 29, 'pp'], ['lamp', 25], ['lamp', 28, 'p']]);
},
'zwiefacher': function ({ piece: build, phrased, bend, strings, flute, sangen, bass, bars, rests, up }) {
  const piece = score => phrased(build(score), {
    grips: [{ '9/7': 2, '10/8': 3, '8/6': 13, '12/10': 5, '6/4': 11, '7/5': 12, '11/9': 4, '13/11': 6, '2/4': 9, '3/1': 8 }, { '9/7': 2, '8/6': 13, '8/10': 3, '7/5': 12, '12/10': 5, '6/4': 11, '10/8': 3, '11/9': 4, '11/13': 6, '13/11': 6 }],
    sway: [5.05, 13], breath: [145, 16],
    arcs: { barrel: [.6, 1.3], dance: [.4, .8, 1.3, -.35], song: [.4, .9, .35, -.6], wheel: [0, .6, 1, -.35, .25, .8, 1.25, -.25, .5, 1, .65, 1.25, .4, 1, .3, 1.6], mugs: [.45, 1.35], home: [.3, .9, 1.45], ring: [-.7] },
    under: { 'song 2': -.8, 'wheel 6': -1.5, 'wheel 7': -1, 'wheel 8': -1.5 }, balance: { shakuhachi: { 'wheel 6': -1, 'wheel 7': -.9, 'wheel 8': -1.6 } },
  });
  const ONE = strings('D4 E4 F#4 G4 A4 B4 C5 D5 E5 F#5 G5 A5 B5'), TWO = strings('D3 E3 F#3 G3 A3 B3 C4 D4 E4 F#4 G4 A4 B4'), DEEP = strings('C2 D2 E2 F#2 G2 A2 B2 C3 D3 E3 F#3 G3 A3 B3 C4 D4 E4');
  const low = text => up(text, -12), half = q => q.split(' ').map(x => `${x} .5`).join(','), twice = text => text.replace(/([A-G]#?\d)(t\d)?(!?)\+n:([A-G]#?\d) 1(?=,|$)/g, '$1$2$3+n:$4 .5,f:$1- .5');
  const boots = (first, after, end) => `${first}! 1,E4_+C4_ 1,${after} 1,A3! 1,D4+f:F#4 1,D4+n:F#4 .5,f:A3_ .5,D3! 1,C4_+A3_ .5,f:F#3_ .5,G3! 1,${end}`;
  return bend(piece({
    id: 'zwiefacher', title: 'Zwiefacher', scene: 'wiesn', both: true, even: true, expressed: true, strings: ONE, second: TWO, bar: 10, taste: [1, 0, 19.4],
    players: [flute(.78, { lowest: 64 }), sangen(1.45, strings('D3 G3 D4')), bass(.15, DEEP)],
    sections: [
      { name: 'barrel', bpm: 166, mark: 'f', lead: '12 12', place: ['-1', '-1'],
        one: bars('r 1,D5+n:D4 2,r 1,E5+n:E4 2,r 1,F#5+n:F#4 1,r 1,G5+n:G4 1', '>1-12 3,r 1,E5+n:C5 1,E5+n:C5 1,r 3,D5+n:A4 .5,f:D5- .5'),
        two: bars('D3/A3/D4! 3,E3/B3/E4! 3,F#3/D4/F#4! 2,G3/D4/G4! 2', 'r 3,A3! 1,E4+n:C4 1,E4+n:C4 1,D3! 1,F#4+n:A3 1,F#3! 1,D4+n:A3 .5,f:F#3_ .5'),
        band: [bars('r 10', 'r 3,A4< 6.5,r .5'),
          bars('r 10', 'r 3,A3! 1,E4 1,E4 1,D3! 1,D4 1,D3! 1,D4 1'),
          bars('D2x! .5,r 2.5,E2x! .5,r 2.5,F#2x! .5,r 1.5,G2x! .5,r 1.5', 'r 3,A2x 1,r 2,D3x 1,r 1,F#2x 1,r 1')] },
      { name: 'dance', bpm: 166, mark: 'mf', lead: '1 2 1 12', place: ['0 -1 0', '-1 0 -1 0'],
        one: bars('B4 1,C5 1,B4 1,F#5t1+f:D5 2.5,f:D5 .5,B4 1,C5 1,G5+f:D5 2',
          'r 1,G5-+n:D5_ 1,E5-+n:C5_ 1,r 1,D5+n:B4 1,D5+n:B4 1,r 1,F#5-+n:D5_ 1,r 1,D5+n:A4 .5,f:F#5 .5',
          'D5t2+n:B4 1,E5+n:C5 1,D5+n:B4 1,A5+f:F#5 2.5,f:F#5 .5,D5+n:B4 1,E5+n:C5 1,r 2',
          'D5t2+n:D4 1,E5+n:E4 1,D5+n:D4 1,E5t2+n:E4 1,F#5+n:F#4 1,E5+n:E4 1,F#5t1+n:F#4 1,A5+n:A4 1,G5+f:G4 2'),
        two: bars(boots('G3', 'D4_+B3_', 'D4+n:B3 .5,f:E4 .5'),
          low('C5t2+n:A4 1,D5!+n:B4 1,C5+n:A4 1,G5+f:D5 2.5,f:E5 .5,C5+n:A4 1,D5!+n:B4 1,A5!+f:F#5 2'),
          boots('B3', 'G4_+D4_', 'D4+n:B3 1'),
          'B3t1+n:G3 1,C4 1,B3 1,C4t2+n:G3 1,D4!+n:A3 1,C4 1,D4t2!+n:D3 1,F#4+n:A3 1,G4+f:B3 1,D4+n:B3 1'),
        band: [bars(rests(3, 10), 'D5_ 3,-E5_ 3,-F#5_ 2,-G5_ 1.5,r .5'),
          bars('G3! 1,G3h_ 1,G3h_ 1,D3! 1,r 2,D3! 1,A3h_ 1,G3! 1,r 1', 'A3 1,G3h_ 1,A3h_ 1,G3! 1,r 2,A3 1,D4h_ 1,D3! 1,r 1', 'G3! 1,G3h_ 1,G3h_ 1,D3! 1,r 2,D3! 1,A3h_ 1,G3! 1,r 1', 'G3! 1,G3h_ 1,G3h_ 1,G3! 1,D4h_ 1,G3h_ 1,D3! 1,A3h_ 1,G3! 1,r 1'),
          bars('G2x 1,r 2,A2x 1,r 2,D2x 1,r 1,G2x 1,r 1', 'C3x_ 1,r 2,G2x 1,r 2,A2x 1,r 1,D3x 1,r 1', 'B2x_ 1,r 2,A2x 1,r 2,D2x 1,r 1,G2x 1,r 1', 'B2x_ 1,r 2,C3x_ 1,r 2,D3x 1,r 1,G2x 1,r 1')] },
      { name: 'song', place: ['.15>.45 .85 .45>.1 0', '.85 .15>.45 .45>.1 0'], bpm: 166, mark: 'mf', lead: '1 2 12 12',
        one: [bars('G5+f:B4 4,D5!+f:F#4 1,F#5t1+f:A4 1,G5+f:B4 3,E5+f:G4 1',
          `r .5,${half('f:A4_ C5- f:E5_ A4- f:C5_ B4- f:D5_ n:G5_ f:D5_ n:B4_ f:D5_ n:C5_ f:E5_ G4- f:C5_ A4- f:D5_ n:F#4_ f:A4_')}`,
          'D5w!+n:B4 4,A4+n:E4 1,E5t2+n:C5 1,A5!+n:F#5 4',
          `G5+n:B4 1,${half('D5- f:G4_ B4- f:D5_ G4- f:C5_')},D5!+n:A4 1,E5t2+n:C5 1,D5w!+n:F#4 2,G4+n:D4 2`),
          bars(rests(2, 10), 'r 1,f:G4_ 1,f:B4_ 1,r 4,f:E5_ 1,f:B4_ 1,f:G4_ 1', 'r 10')],
        two: bars(half('G3- f:D4_ B3- f:G4_ D4- f:B3_ A3- f:D4_ n:F#4_ f:D4_ n:A4_ f:F#4_ B3- f:G4_ D4- f:B3_ C4- f:G4_ n:E4_ f:G4_'),
          low('E5w+f:C5 4,B4+f:G4 1,D5!+f:B4 1,E5w+f:C5 3,D5!+f:A4 1'),
          `${half('B3-+n:G3 f:G4_ D4- f:B3_ G4- f:D4_ E4- f:G4_')},C4t2+n:A3 1,G4+n:C4 1,F#4w+n:D4 2,E4t2+n:B3 1,G4+n:E4 1`,
          `G4!+n:G3 4,F#4+n:D4 1,G4+n:C4 1,F#4w+n:D4 2,${half('G3! f:D4 C4! f:A3')}`),
        band: [bars('G4_ 3,-A4_ 3,-B4_ 2,-C5_ 2', '-A4_ 3,-B4_ 3,-C5_ 2,-D5_ 1.5,r .5', 'B4_ 3,-C5_ 3,-D5_ 2,-E5_ 2', '-D5_ 3,-C5_ 3,-A4_ 2,-B4_ 1.5,r .5'),
          bars('G3! 1,D4 1,D4 1,D3! 1,D4 1,D4 1,G3! 1,D4 1,G3! 1,G3 1', 'A3! 1,A3 1,A3 1,G3! 1,D4 1,D4 1,G3! 1,G3 1,D3! 1,D4 1', 'D3! 1,G3 1,G3 1,G3! 1,A3 1,G3 1,D3! 1,A3 1,G3! 1,G3 1', 'G3! 1,D4 1,D4 1,G3! 1,A3 1,G3 1,D3! 1,A3 1,G3! 1,r 1'),
          bars('G2 3,A2 3,B2_ 2,C3_ 2', 'A2_ 3,B2_ 3,C3_ 2,D3 2', 'B2_ 3,C3_ 3,D3 2,E3 2', 'G2 3,C3_ 3,D3 2,G2x 1,r 1')] },
      { name: 'again', bpm: 166, mark: 'mf', lead: '2 2 12', place: ['-1 -1 0', '1 1 0'],
        one: bars('r 1,E5-+n:C5_ 1,D5-+n:B4_ 1,r 1,D5+n:A4 1,D5+n:A4 1,r 1,E5-+n:C5_ 1,G5 .5,f:B4- .5,G5+n:D5 1',
          'r 1,G5-+n:D5_ 1,E5-+n:C5_ 1,r 1,D5+n:B4 1,D5+n:B4 1,r 1,F#5-+n:D5_ 1,A5 .5,f:D5- .5,A5+n:F#5 1',
          'r 1,n:G4_ 1,n:B4_ 1,E5t2+n:C5 1,F#5+n:D5 1,E5+n:C5 1,r 1,n:D5_ 1,G5+n:B4 2'),
        two: bars('B3t1+n:G3 1,C4+n:A3 1,B3+n:G3 1,F#4^1~+n:D4 2.5,f:D4 .5,B3+n:G3 1,C4+n:A3 1,G4+n:G3 1.5,f:E4 .5',
          'C4t2+n:A3 1,D4!+n:B3 1,C4+n:A3 1,G4+n:G3 2.5,f:E4 .5,C4+n:A3 1,D4!+n:B3 1,A4!+n:A3 1.5,f:F#4 .5',
          'D4t2+n:B3 1,E4+n:C4 1,D4+n:B3 1,C4- 1,r 2,F#4t1+n:D4 1,A4+n:F#4 1,G3- 1,D4- .5,f:B3_ .5'),
        band: [bars(rests(2, 10), 'D5_> 2.8,r .2,E5_> 2.6,r 4.4'),
          bars('G3 1,A3h 1,G3h 1,D3! 1,r 2,G3 1,A3h 1,G3! 1,r 1', 'A3 1,G3h 1,A3h 1,G3! 1,r 2,A3 1,D4h 1,D3! 1,r 1', 'G3 1,G3 1,G3 1,G3 1,D4 1,G3 1,D3_ 1,D4_ 1,G3_ 1,D4_ 1'),
          bars('G2x 1,r 2,D3x 1,r 2,G2x 1,r 1,G2x 1,r 1', 'C3x_ 1,r 2,G2x 1,r 2,A2x 1,r 1,D3x 1,r 1', 'G2_ 3,C3_ 3,D3_ 2,G2_ 2')] },
      { name: 'wheel', bpm: 166, bar: 3, mark: 'mp', lead: '1 1 1 1 2 2 2 2 12 12 2 12 12 12 12 12', place: [null, '.6 .6 .6 .6 0 0 0 0 0 .6 1.5 0'],
        one: [bars('B4+n:G4 1,C5+n:A4 1,B4+n:G4 1', 'F#5^1~+n:D5 2,D5+n:A4 1', 'B4w+n:G4 2,C5+n:A4 1', 'G5+n:E5 2,E5+n:C5 1',
          half('A4- f:C5_ D5- n:G5_ C5- f:A4_'), half('B4- f:D5_ G5- n:D5_ B4- f:G4_'), half('C5- f:E5_ A5- n:E5_ D5- f:B4_'), half('D5- f:F#5_ A5- n:F#5_ D5- f:A4_'),
          'D5w+n:B4 2,E5+n:C5 1', 'r 1,G5 .5,n:B4 .5,G5 1', 'D5w 3',
          'G5+n:B4 3', 'F#4- 1,D5+n:A4 1,F#5t1+n:D5 1', half('G5 f:B4_ D5- n:G4_ B4- f:D5_'), 'G4- 1,C5- 1,E5t2+n:C5 1', 'E5+n:C5 1,D5v1+n:B4 1,C5+n:A4 1'),
          bars('r 3', 'r 1,f:A4_ 1,r 1', 'r 1,f:D5_ 1,r 1', 'r 1,f:C5_ 1,r 1', rests(4, 3), 'r 1,f:A4_ 1,r 1', 'r 3', 'r 1,D4- 1,D4- 1', 'r 1,f:D5_ 1,f:B4_ 1', rests(4, 3))],
        two: [bars(half('G3- f:C4_ E4- n:G4_ D4- f:B3_'), half('A3- f:D4_ F#4- n:A4_ D4- f:F#4_'), half('B3- f:D4_ G4- n:D4_ E4- f:G4_'), half('C4- f:E4_ G4- n:A4_ E4- f:G4_'),
          low('C5t2+n:A4 1,D5!+n:B4 1,C5+n:A4 1'), low('G5+n:D5 2,E5t2+n:G4 1'), low('C5w+n:A4 2,D5!+n:B4 1'), low('A5!+n:F#5 2,F#5t1+n:D5 1'),
          half('D4-+n:D3 f:F#3_ A3- n:D4_ E4-+n:C4 f:A3_'), 'G4- 1,D4- 1,D4- 1', 'G3- 1,G4 .5,n:B3 .5,G4 1',
          half('D4-+n:G3_ f:B3_ G4- n:D4_ B3- f:D4_'), half('A3- f:D4_ F#4t1 n:D4_ A4 f:F#4_'), 'G4+n:B3 3', half('C4- f:G4_ E4- f:C4_ G4 f:E4_'), 'G4+n:C4 1,F#4+n:B3 1,E4+n:A3 1'),
          bars(rests(9, 3), 'n:B4°! 3', rests(3, 3), 'r 1,f:D4_ 1,f:B3_ 1', rests(2, 3))],
        band: [bars('r 3', 'A4_^ 3', '-D5_ 3', '-E5_ 2.5,r .5', 'r 3', 'D5_^ 3', '-E5_ 3', '-F#5_ 2.5,r .5', rests(4, 3), 'A4_^ 3', '-B4_ 2.5,r .5', 'E5_ 3', '=E5_ 2.5,r .5'),
          bars('G3 1,A3_ 1,G3_ 1', 'D3 1,D4_ 1,D4_ 1', 'G3 1,G3_ 1,A3_ 1', 'G3 1,G3_ 1,G3_ 1', 'A3_ 1,G3_ 1,A3_ 1', 'G3_ 1,G3_ 1,G3_ 1', 'A3_ 1,A3_ 1,G3_ 1', 'D3_ 1,D4_ 1,D4_ 1', 'D3 1,D4_ 1,r 1', rests(2, 3), 'G3_ 1,G3_ 1,G3_ 1', 'D3 1,D4_ 1,D4_ 1', 'G3 1,G3_ 1,G3_ 1', 'G3 1,G3 1,G3 1', 'G3! 1,D4 1,A3 1'),
          'G2_ 3|A2_ 3|B2p 3|C3p 3|A2p 3|B2p 3|C3p 3|D3_ 3|D3_ 3|G2_ 3|r 3|G2_ 3|A2_ 3|B2p 3|C3_ 3|C3_ 2,A2 1'] },
      { name: 'mugs', place: ['-.25/.55 .25>-.3', '.55/-.25 .25>-.3'], bpm: 166, mark: 'mf', lead: '12 12',
        one: bars('B4t1+n:G4 1,C5+n:A4 1,G5!+f:D5! 3,r 2,A5!+f:F#5! 1,D5-+n:A4_ 1,D5-+n:A4_ 1', 'D5t2+n:B4 1,E5+n:C5 1,B5!+f:G5! 2,n:*B5 2,>13-1 2,r 1,D5+n:A4 .5,f:D5- .5'),
        two: bars('r 2,G4!+f:D4! 1,D4-+n:B3_ 1,D4-+n:B3_ 1,C4+n:A3 1,D4+n:B3 1,A4!+f:F#4! 3', 'D4t2+n:B3 1,E4+n:C4 1,B4!+f:G4! 2,>13-1 2,r 1,D3! 1,E3! 1,F#3! 1'),
        band: [bars('r 2,G5_< 3,r 2,A5_< 3', 'r 2,B5_ 4,r 4'),
          bars('G3 1,A3 1,D3+G3+D4! 1,r 2,A3 1,G3 1,D3+A3+D4! 1,r 2', 'G3 1,G3 1,D3+G3+D4! 1,G3+D4x 1,G3+D4x 1,G3+D4x 1,G3+D4x 1,r 3'),
          bars('r 2,G2+D3 3,r 2,D2+A2 3', 'r 2,G2+D3! 4,r 1,D2x! 1,E2x! 1,F#2x! 1')] },
      { name: 'everybody', bpm: 166, mark: 'f', lead: '12 12 12 12',
        one: bars(twice('B4t1+n:G4 1,C5+n:A4 1,B4+n:G4 1,F#5t1+f:D5 2.5,f:D5 .5,B4+n:G4 1,C5+n:A4 1,G5+f:E5 1.5,f:E5 .5'),
          twice('C5t2+n:A4 1,D5+n:B4 1,C5+n:A4 1,G5+f:D5 2.5,f:E5 .5,C5+n:A4 1,D5+n:B4 1,A5+f:F#5 2'),
          'D5!+n:B4 1,C5_+G4_ 1,B4_+G4_ 1,E4-+n:A4_ 1,A4+n:E4 1,E5t2+n:C5 1,A5!+n:F#5 1,C5_+E4_ 1,B5!+f:G5 2',
          'G5!+n:B4 1,C5_+G4_ 1,B4_+G4_ 1,E4-+n:G4_ 1,D5!+n:A4 1,E5t2+n:C5 1,D5!+n:A4 1,F#4_+D4_ 1,G5!+f:B4 2'),
        two: bars('G4!+n:B3 1,E4_+C4_ 1,D4_+B3_ 1,A3- 1,D4!+n:F#3 1,F#4t1+n:A3 1,G4!+n:B3 1,E4_+C4_ 1,C4- 1,E4+n:G3 1',
          'E4t2!+n:C4 1,G4_+D4_ 1,E4_+C4_ 1,G3- 1,B3+n:G3 1,D4!+n:B3 1,E4!+n:C4 1,G4_+D4_ 1,A3- 1,D4!+n:F#4 .5,f:F#4 .5',
          low(twice('D5t2!+n:B4 1,E5+n:C5 1,D5!+n:B4 1,A5!+f:E5 2.5,f:E5 .5,D5!+n:A4 1,E5+n:C5 1,B5!+f:G5 2')),
          low('D5t2!+n:B4 1,E5+n:C5 1,D5!+n:B4 1,E5t2+n:C5 1,F#5+n:D5 1,E5+n:C5 1,F#5t1+n:D5 1,A5!+n:D5 1,G5+f:D5 1,D5+n:B4 1')),
        band: [bars('D5 5.5,r .5,D5 2,-E5 1.6,r .4', 'E5 3,-D5 3,-E5 2,-D5 1.6,r .4', 'D5 3,-E5 3,-F#5 2,-G5 1.6,r .4', 'D5 3,-E5 3,-F#5 2,-G5 1.6,r .4'),
          bars('G3+D4! 1,A3 1,G3 1,D3+D4! 1,A3x 1,A3x 1,G3+D4 1,A3 1,G3! 1,G3x 1', 'A3+E4 1,G3 1,A3 1,G3+D4! 1,G3x 1,G3x 1,A3+E4 1,G3 1,D3+D4! 1,A3x 1', 'G3+D4! 1,G3 1,G3 1,A3+E4 1,A3x 1,A3x 1,D3+D4 1,A3 1,G3! 1,G3x 1', 'G3+D4! 1,G3 1,G3 1,G3! 1,D4 1,G3 1,D3+D4! 1,D4 1,G3+D4! 1,G3x 1'),
          bars('G2x! 1,r 2,A2x! 1,r 2,B2x 1,r 1,C3x 1,r 1', 'A2x! 1,r 2,B2x 1,r 2,C3x 1,r 1,D3x! 1,r 1', 'B2x 1,r 2,C3x 1,r 2,D3x! 1,r 1,E3x! 1,r 1', 'G2x! 1,r 2,C3x 1,r 2,D3x! 1,r 1,G2x! 1,r 1')] },
      { name: 'home', bpm: 166, lead: '12 12 12',
        one: bars('B4t1+n:G4 1,C5+n:A4 1,B4+n:G4 1,F#5t1+f:D5 2.5,f:D5 .5,B4+n:G4 1,C5+n:A4 1,G5+f:D5 2',
          'D5t2+n:B4 1,E5+n:C5 1,D5+n:B4 1,E5t2+n:C5 1,F#5+n:D5 1,E5+n:C5 1,F#5t1+n:D5 1,A5+n:C5 1,G5+f:D5 2',
          'D5!+f:B4! 1,D4-+n:G4_ 1,r 1,E5!+f:C5! 1,E4-+n:A4_ 1,r 1,F#5!+f:D5! 2,G5!+f:D5! 2'),
        two: bars('B3t1+n:G3 1,C4+n:A3 1,B3+n:G3 1,F#4t1+n:A3 1,D4+f:A3 1,D4+n:A3 1,B3+n:D3 1,C4+n:A3 1,G4+f:G3 1,D4+n:B3 1',
          'D4t2!+n:G3 1,E4+n:C4 1,D4!+n:B3 1,E4t2+f:C4 1,F#4+n:D4 1,E4+n:C4 1,F#4t1+f:D4 1,A4!+n:C4 1,G4+f:G3 1,D4+n:B3 1',
          'D4!+f:G3! 1,r 1,D4-+n:B3_ 1,E4!+f:A3! 1,r 1,E4-+n:C4_ 1,F#4!+f:D4! 2,G4!+f:G3! 2'),
        band: [bars('r 3,D5 3,-D5 2,-G5 1.5,r .5', 'D5 3,-E5 3,-F#5 2,-G5 1.5,r .5', 'D5 3,-E5 2.5,r .5,F#5. 2,G5. 2'),
          bars('G3+D4! 1,A3 1,G3 1,D3+D4 1,r 2,G3+D4 1,A3 1,G3+D4! 1,r 1', 'G3+D4! 1,G3 1,G3 1,G3! 1,D4 1,G3 1,D3+D4! 1,A3 1,G3+D4! 1,r 1', 'G3+D4! 1,G3 1,G3 1,A3+E4! 1,A3 1,A3 1,D3+A3+D4x! 2,D3+G3+D4x! 2'),
          bars('G2! 3,A2! 3,D2! 2,G2! 2', 'B2_ 3,C3_ 3,D3! 2,G2! 2', 'G2! 3,C3_ 3,D2x! .5,r 1.5,G2x! .5,r 1.5')] },
      { name: 'ring', place: ['-.3>.6', '-.15'], bpm: 166, bar: 5, lead: '12', one: 'r 1,n:G4° 1,r 1,n:B4° 2', two: 'r 2,n:A4° 1,r 2', band: ['r 5', 'r 5', 'r 5'] },
    ],
  }), { barrel: [[0, 150], [20, 162]], dance: [[0, 163]], again: [[0, 163], [10, 160], [30, 124]], wheel: [[0, 116], [12, 108], [24, 100], [30, 94], [33, 96], [48, 134]], mugs: [[0, 140], [10, 134], [15, 136], [20, 150]], everybody: [[0, 153], [8, 164], [34, 164], [40, 159]], home: [[0, 158], [10, 142], [20, 124], [30, 106]], ring: [[0, 88]] },
  [['again', 14], ['wheel', 30, 'p'], ['wheel', 33, 'mp'], ['mugs', 0], ['mugs', 10, 'ff']]);
},
};
