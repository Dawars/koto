// The audience of "Together" as figures of a Japanese woodblock print: long faces seen from half the side, eyes like slits, a brushed nose, small red lips, hair as people wore it in Edo, and kimono with the patterns of the time. No existing print is copied.
// They are paper people of a toy theatre: a body in four poses (listening, one arm up, hands apart, hands together) and a head of its own with three faces (calm, laughing, eyes closed). together-world.js puts them together on their seats, moves them, and gives those who cheer a fan.
// In metres, x to the right and z up from the seat (or from the ground, for people who stand).
import { sheet, mixed, curve } from './together-prints.js';
const { sin, cos, PI, floor } = Math, dice = s => () => (s = s * 48271 % 2147483647) / 2147483647;
const INK = '#2b2636', HAIR = '#26222e', GREY = '#9a98a0', PAPER = '#f3e9d2', RED = '#c2432f', GOLD = '#dfb25a', NIGHT = '#263d63';
export const COUNT = 20, COLS = 10, WIDE = 1.04, LEGS = .62, tall = stand => 1.12 + (stand ? LEGS : 0);
// The heads stand in rows below the bodies, one row for each face. NECK: the middle of a head above the seat; BELOW: how much of its field lies below that middle.
export const POSES = 4, FACES = 3, HEAD = [WIDE * COLS / COUNT, .54], NECK = .80, BELOW = .24, high = stand => POSES * COUNT / COLS * tall(stand) + FACES * HEAD[1];
// To which side a figure looks as it is drawn: 1 to the right of the picture, -1 to the left.
export const facing = v => (v * 7 + 2) % 5 < 2 ? -1 : 1;
// Which hand holds the fan (-1: on the left of the picture), and where that hand is while they cheer.
export const sideOf = v => v % 3 === 1 ? -1 : 1, HAND = [.36, .985], sizeOf = v => WHO[v].endsWith('child') ? .8 : 1;
const WHO = ['maiden', 'man', 'wife', 'man', 'child', 'oldman', 'maiden', 'band', 'wife', 'man', 'oldwoman', 'band', 'maiden', 'monk', 'wife', 'man', 'maiden', 'oldman', 'boychild', 'scarf'];
const isMan = w => ['man', 'oldman', 'band', 'monk', 'boychild'].includes(w);

// the colours of their kimono in each setting
export const COATS = { hall: ['#5b3a5c', '#33447a', '#8a5a34', '#3f6a55', '#8c3438', '#5a4a86', '#b0904c', '#c9bfae'], matsuri: ['#2f55a8', '#c9364e', '#ece4f2', '#2d8a80', '#d97f28', '#7a4fc0', '#f0c84a'], garden: ['#4f6fb8', '#b8586e', '#6f9a5c', '#d09a48', '#8465b0', '#3f8e9c', '#e6dfd2'] };

// ---- patterns ---- drawn inside a shape
const PATTERNS = {
  stripes(g, c) { g.strokeStyle = c; g.lineWidth = .014; for (let x = -.6; x < .6; x += .046) { g.beginPath(); g.moveTo(x, -.1); g.lineTo(x, 2); g.stroke(); } },
  checks(g, c) { g.fillStyle = c; for (let i = -12; i < 12; i++) for (let j = -2; j < 36; j++) if ((i + j) % 2 === 0) g.fillRect(i * .052, j * .052, .052, .052); },
  waves(g, c) { g.strokeStyle = c; g.lineWidth = .0085; for (let j = 40; j >= -2; j--) for (let i = -10; i < 11; i++) for (const r of [.045, .026]) { g.beginPath(); g.arc((i + (j & 1) / 2) * .1, j * .046, r, 0, PI); g.stroke(); } },
  dots(g, c) { g.fillStyle = c; for (let j = -2; j < 46; j++) for (let i = -14; i < 15; i++) { g.beginPath(); g.arc((i + (j & 1) / 2) * .056, j * .04, .0105, 0, 7); g.fill(); } },
  hemp(g, c) { g.strokeStyle = c; g.lineWidth = .0075; const s = .09, h = s * .866; for (let j = -1; j < 24; j++) for (let i = -8; i < 9; i++) { const x = (i + (j & 1) / 2) * s, z = j * h; for (let k = 0; k < 6; k++) { const a = k * PI / 3 + PI / 6; g.beginPath(); g.moveTo(x, z); g.lineTo(x + s * .56 * cos(a), z + s * .56 * sin(a)); g.stroke(); } } },
  flowers(g, c, P) { const r = dice(41); for (let j = 0; j < 22; j++) for (let i = -4; i < 5; i++) P.flower((i + (j & 1) / 2) * .15 + .03 * r(), j * .088, .034, c, GOLD, r() * 6); },
  bars(g, c) { g.fillStyle = c; for (let z = -.02; z < 2; z += .105) { g.fillRect(-.7, z, 1.4, .03); g.fillRect(-.7, z + .042, 1.4, .01); } },
  plain() {},
};
const NAMES = Object.keys(PATTERNS);
// A piece of cloth: colour, pattern, outline.
export function cloth(P, p, col, name, ink, w = .0125) { const { g } = P; P.cut(p, col, w); if (name === 'plain') return; g.save(); g.beginPath(); for (const [x, z] of p) g.lineTo(x, z); g.closePath(); g.clip(); PATTERNS[name](g, ink, P); g.restore(); P.line(p, w, INK, true); }

// ---- the head ---- its middle at 0, 0; one unit is half its width or height. f: 1 looks to the right of the picture, -1 to the left. face: 0 calm, 1 laughing, 2 with closed eyes
export function head(P, x, z, f, who, face3, skin, roll) {
  const glad = face3 === 1, shut = face3 > 0;
  const A = .112, B = .148, at = ([a, b]) => [x + f * a * A, z + b * B], C = (p, closed = true) => curve(p.map(at), closed, 5), line = (p, w, col = INK) => P.line(C(p, false), w, col), man = isMan(who), old = who.startsWith('old'), hair = old ? GREY : HAIR, comb = old ? '#6f6d78' : '#59536a';
  const face = C([[.60, .56], [.66, .22], [.75, -.06], [.64, -.46], [.30, -.93], [-.14, -.90], [-.60, -.50], [-.82, -.05], [-.84, .50], [-.46, .96], [.18, 1.0]]), woman = !man && who !== 'child' && who !== 'scarf';
  if (woman) { P.cut(C([[-.95, -.62], [-1.32, -.2], [-1.34, .45], [-.8, 1.02], [.3, 1.06], [1.02, .62], [1.08, .12], [.7, -.1], [-.5, -.5]]), hair, .01); }
  if (who === 'child') P.cut(C([[-1.02, -.42], [-1.1, .3], [-.8, .96], [0, 1.2], [.78, .9], [.96, .3], [.84, -.36], [.4, -.3], [-.4, -.4]]), hair, .01);
  P.cut(face, skin, .0115); P.cut(C([[-.80, .14], [-1.0, .16], [-1.02, -.12], [-.86, -.28], [-.74, -.2]]), skin, .008); line([[-.94, .06], [-.86, -.04], [-.9, -.14]], .005);
  // eyes, brows, nose, mouth
  const brow = man ? .017 : .0125; line([[.10, .33], [-.12, .43], [-.40, .36]], brow, hair === GREY ? '#77747e' : HAIR); line([[.36, .34], [.50, .42], [.63, .34]], brow * .85, hair === GREY ? '#77747e' : HAIR);
  const e = shut ? .06 : 0; for (const [a, b, up] of [[.10, -.38, .07], [.37, .61, .05]]) { const m = (a + b) / 2, d = (b - a) / 2; line([[a, .02], [m, .09 + e], [b, .03 + up]], .0105); if (!shut) { line([[a, .01], [m + d * .1, -.03], [b, .04 + up]], .0055); P.fill(C([[m - .052, .08], [m + .052, .08], [m + .042, -.005], [m - .042, -.005]]), HAIR); } }
  line([[.24, .24], [.34, .0], [.42, -.22], [.30, -.31], [.20, -.27]], .0085);
  if (glad) { P.cut(C([[.02, -.47], [.24, -.50], [.44, -.47], [.38, -.68], [.24, -.74], [.10, -.68]]), '#7c2430', .007); P.fill(C([[.08, -.50], [.24, -.52], [.39, -.50], [.24, -.55]]), PAPER); } else { P.fill(C([[.10, -.55], [.19, -.49], [.25, -.52], [.31, -.49], [.40, -.55], [.25, -.65]]), man ? '#a8503f' : RED); line([[.08, -.55], [.25, -.565], [.41, -.55]], .005); }
  if (old) for (const p of [[[-.18, -.3], [-.12, -.42], [-.16, -.54]], [[-.5, .0], [-.6, .04]], [[-.1, .6], [.2, .64], [.45, .6]]]) line(p, .005, '#8a6a5c'); if (who === 'oldman') P.cut(C([[-.02, -.86], [.52, -.86], [.42, -1.2], [.24, -1.42], [.1, -1.2]]), '#d9d6d2', .007);
  const strokes = (list, w = .005) => { for (const p of list) line(p, w, comb); };
  // hair in front
  if (woman) {
    P.cut(C([[-1.04, -.36], [-1.30, .1], [-1.18, .68], [-.6, 1.12], [.22, 1.16], [.86, .82], [1.06, .34], [.86, .06], [.72, .34], [.56, .66], [.16, .78], [-.34, .72], [-.66, .42], [-.76, .0]]), hair, .01); strokes([[[-.7, .5], [-.95, .3], [-1.12, -.02]], [[-.62, .62], [-.95, .55], [-1.2, .28]], [[-.3, .8], [-.6, .95], [-.9, .86]], [[.5, .74], [.72, .66], [.94, .36]], [[.05, .84], [.1, 1.0], [.02, 1.12]]]);
    if (who === 'oldwoman') { P.cut(C([[-.62, 1.06], [-.5, 1.42], [-.05, 1.48], [.26, 1.3], [.22, 1.08]]), hair, .01); line([[-.7, 1.2], [.42, 1.34]], .013, '#8a5a34'); }
    else { P.cut(C([[-.74, 1.0], [-.86, 1.38], [-.4, 1.62], [.3, 1.62], [.72, 1.4], [.58, 1.04], [-.1, 1.14]]), hair, .01); strokes([[[-.6, 1.2], [-.1, 1.42], [.5, 1.3]], [[-.5, 1.36], [0, 1.54], [.45, 1.46]]]); P.cut(C([[-.42, 1.08], [-.36, 1.28], [.26, 1.28], [.32, 1.08], [-.05, 1.16]]), who === 'maiden' ? RED : '#8fa3b5', .007); P.cut(C([[-.18, .92], [.0, 1.1], [.36, 1.08], [.5, .88], [.15, .96]]), GOLD, .007);
      const p = at([.98, 1.02]), q = at([.4, 1.3]); P.line([q, p], .01, '#a87b35'); if (who === 'maiden') { P.flower(p[0], p[1], .034, '#f0b9bd', GOLD, roll() * 6); for (let i = 1; i < 4; i++) P.fill(Array.from({ length: 8 }, (_, j) => [p[0] + .008 * cos(j * PI / 4), p[1] - .026 * i - .012 + .008 * sin(j * PI / 4)]), '#e08d97'); } else P.fill(Array.from({ length: 10 }, (_, j) => [p[0] + .014 * cos(j * PI / 5), p[1] + .014 * sin(j * PI / 5)]), RED); }
  } else if (who === 'child') { P.cut(C([[-.98, -.3], [-1.04, .4], [-.7, 1.0], [0, 1.2], [.7, .92], [.88, .36], [.74, .3], [.66, .5], [.1, .54], [-.5, .5], [-.72, .4], [-.78, -.26]]), hair, .01); strokes([[[-.4, .56], [-.36, .84]], [[-.1, .58], [-.04, .94]], [[.24, .58], [.24, .9]], [[-.88, .3], [-.88, -.1]]]); const [a, b] = at([-.75, .95]); P.flower(a, b, .045, RED, GOLD, 1); }
  else if (who === 'scarf') { P.cut(C([[-.92, -.5], [-1.16, .1], [-1.1, .8], [-.5, 1.24], [.3, 1.24], [.86, .86], [.94, .3], [.78, -.2], [.66, .3], [.5, .68], [.05, .78], [-.45, .68], [-.7, .3], [-.72, -.2], [-.5, -.62], [.2, -1.0], [.05, -1.12], [-.62, -.86]]), '#e9e2cf', .01); P.g.fillStyle = NIGHT; for (const q of [[-.9, .3], [-.7, .8], [-.2, 1.0], [.4, .98], [.76, .6], [-.88, -.16]]) { const [a, b] = at(q); P.g.beginPath(); P.g.arc(a, b, .012, 0, 7); P.g.fill(); } }
  else if (who === 'monk') { P.g.save(); P.g.globalAlpha = .28; P.fill(C([[-.84, .30], [-.80, .56], [-.46, .92], [.16, .95], [.54, .6], [.1, .72], [-.5, .62]]), '#7f93a6'); P.g.restore(); }
  else {      // 丁髷: the crown shaved, a knot laid forward over it
    P.g.save(); P.g.globalAlpha = .55; P.fill(C([[-.62, .52], [-.70, .74], [-.44, .92], [.16, .95], [.52, .66], [.06, .72]]), '#93a7b4'); P.g.restore(); P.cut(C([[-.74, -.20], [-1.0, .14], [-1.04, .56], [-.78, .92], [-.36, 1.04], [-.42, .84], [-.62, .66], [-.60, .38], [-.72, .16]]), hair, .009); P.cut(C([[.56, .60], [.64, .34], [.74, .46], [.62, .80], [.44, .88]]), hair, .007); strokes([[[-.7, .3], [-.86, .5], [-.7, .84]], [[-.8, .12], [-.95, .4], [-.88, .66]]]);
    if (who === 'boychild') P.cut(C([[-.24, .92], [-.32, 1.2], [-.04, 1.36], [.2, 1.18], [.12, .94]]), hair, .008); else { P.cut(C([[-.72, .94], [-.80, 1.16], [-.5, 1.28], [.12, 1.2], [.36, 1.06], [.30, .98], [-.1, 1.04], [-.46, 1.04]]), hair, .009); line([[-.44, 1.02], [-.46, 1.3]], .014, old ? '#7a7780' : PAPER); }
    if (who === 'band') { P.cut(C([[-.94, .34], [-.5, .56], [.1, .62], [.70, .50], [.72, .68], [.1, .82], [-.5, .76], [-.98, .54]]), PAPER, .009); for (let i = 0; i < 6; i++) line([[-.76 + i * .27, .46 + .08 * sin(i / 5 * PI)], [-.66 + i * .27, .72 + .06 * sin(i / 5 * PI)]], .007, i % 2 ? RED : NIGHT); P.cut(C([[-.92, .44], [-1.26, .72], [-1.12, .82], [-.9, .58], [-1.26, .34], [-1.14, .24]]), PAPER, .008); }
  }
}

const skinOf = v => isMan(WHO[v % COUNT]) ? ['#e9c39c', '#dfb48c', '#eccba8'][v % 3] : ['#f5e2cb', '#f2dac0'][v % 2], headOf = (P, v, x, z, face) => head(P, x, z, facing(v), WHO[v % COUNT], face, skinOf(v), dice(v * 97 + 5));
// ---- the whole figure ---- pose: 0 listening, 1 one hand is up, 2 clapping, hands apart, 3 clapping, hands together. face: as above, or null for a body without its head
export function figure(P, v, { coats, stand = false, pose = 0, face = null, skin: own }) {
  const arm = pose === 1, claps = pose > 1;
  const { g } = P, roll = dice(v * 97 + 5), who = WHO[v % COUNT], man = isMan(who), s = sideOf(v), L = stand ? LEGS : 0, up = p => p.map(([x, z]) => [x, z + L]), C = (p, n = 5) => curve(up(p), true, n), small = sizeOf(v % COUNT); g.save(); g.scale(small, small);
  const coat = mixed(coats[v % coats.length], '#8f7f6d', .2), light = mixed(coat, PAPER, .72), deep = mixed(coat, INK, .5), pale = parseInt(coat.slice(3, 5), 16) > 150, ink = pale ? mixed(coat, NIGHT, .75) : v % 4 === 1 ? deep : light, name = who === 'monk' ? 'plain' : man ? ['stripes', 'plain', 'bars', 'hemp', 'checks', 'plain', 'waves'][v % 7] : NAMES[(v * 5 + 5) % 6], sash = who === 'monk' ? '#a88640' : [RED, GOLD, NIGHT, '#5f7f6a', '#a45a6a', '#e4d6b4'][(v * 5 + 1) % 6], lining = man ? PAPER : ['#d46a5a', '#e8b4b0'][v % 2], skin = own ?? skinOf(v);
  // below the sash
  if (stand) { for (const k of [-1, 1]) { P.cut([[k * .03, .0], [k * .15, .0], [k * .15, .055], [k * .10, .10], [k * .04, .10]], PAPER, .01); P.rect(Math.min(k * .02, k * .16), -.0, .14, .02, '#6a4630'); } cloth(P, C([[-.17, .38], [-.215, .12], [-.225, -.2], [-.205, -.52], [0, -.545], [.205, -.52], [.225, -.2], [.215, .12], [.17, .38]]), coat, name, ink); P.line(curve(up([[.06, .3], [.0, -.1], [-.09, -.53]])), .011); P.line(curve(up([[-.12, .1], [-.13, -.2], [-.15, -.46]])), .007); }
  else { cloth(P, C([[-.17, .38], [-.26, .23], [-.35, .10], [-.34, .012], [0, .006], [.34, .012], [.35, .10], [.26, .23], [.17, .38]]), coat, name, ink); P.line(curve([[.05, .3], [-.02, .12], [-.10, .01]]), .011); P.line(curve([[-.12, .2], [-.22, .12], [-.31, .1]]), .007); P.line(curve([[.12, .2], [.22, .12], [.31, .1]]), .007); }
  // neck, body, collars: the left side of the kimono always lies over the right one
  P.cut(up([[-.05, .74], [.05, .74], [.058, .62], [0, .54], [-.058, .62]]), skin, .009); cloth(P, C([[-.062, .665], [-.165, .612], [-.212, .50], [-.18, .30], [.18, .30], [.212, .50], [.165, .612], [.062, .665]]), coat, name, ink);
  P.fill(up([[-.056, .672], [.056, .672], [.004, .52]]), skin); const band = (a, b, w, col) => { const n = Math.hypot(b[0] - a[0], b[1] - a[1]), x = -(b[1] - a[1]) / n * w / 2, z = (b[0] - a[0]) / n * w / 2; P.cut(up([[a[0] - x, a[1] - z], [b[0] - x, b[1] - z], [b[0] + x, b[1] + z], [a[0] + x, a[1] + z]]), col, .009); }, edge = who === 'monk' ? '#4a4450' : man ? deep : light;
  band([-.052, .672], [.02, .51], .03, PAPER); band([-.076, .668], [-.004, .515], .034, edge); band([.052, .672], [-.03, .49], .03, PAPER); band([.076, .668], [-.075, .37], .036, edge);
  if (man) { P.cut(up([[-.19, .30], [.19, .30], [.188, .355], [-.188, .355]]), sash, .01); if (v % 2) for (const k of [-1, 1]) { g.fillStyle = PAPER; g.beginPath(); g.arc(k * .125, .55 + L, .017, 0, 7); g.fill(); g.fillStyle = coat; g.beginPath(); g.arc(k * .125, .55 + L, .007, 0, 7); g.fill(); } }
  else { P.cut(up([[-.19, .27], [.19, .27], [.192, .42], [-.192, .42]]), sash, .011); g.save(); g.beginPath(); g.rect(-.19, .27 + L, .38, .15); g.clip(); g.translate(0, .02); PATTERNS[['checks', 'hemp', 'waves', 'dots'][v % 4]](g, mixed(sash, v % 3 ? PAPER : INK, .4), P); g.restore(); P.cut(up([[-.19, .333], [.19, .333], [.19, .357], [-.19, .357]]), v % 2 ? PAPER : RED, .007); }
  // arms: sleeves hang from them like bags
  for (const k of [-s, s]) {
    const lifted = arm && k === s, X = p => p.map(([x, z]) => [k * x, z]);
    if (lifted) { P.limb(up(X([[.31, .72], [.345, .84], [HAND[0], HAND[1] - .01]])), .10, skin, .010); P.cut(C(X([[.322, .94], [.312, .985], [.330, 1.03], [.372, 1.036], [.404, 1.0], [.398, .945]]), 4), skin, .009); for (const z of [.985, 1.004]) P.line(up(X([[.33, z], [.375, z + .002]])), .005); cloth(P, C(X([[.12, .625], [.20, .665], [.30, .80], [.345, .835], [.405, .80], [.455, .60], [.435, .46], [.345, .43], [.255, .50], [.20, .44], [.15, .46]])), coat, name, ink); P.cut(C(X([[.300, .795], [.345, .84], [.408, .80], [.392, .765], [.345, .79]]), 4), lining, .008); P.line(curve(up(X([[.19, .56], [.25, .60], [.29, .68]]))), .007); }
    else if (claps) { const h = pose === 3 ? .002 : .105, B = h + .055; P.cut(C(X([[h, .545], [h - .004, .61], [h + .014, .655], [h + .04, .62], [h + .058, .55], [h + .04, .52]]), 4), skin, .008); cloth(P, C(X([[.135, .625], [.225, .55], [.285, .42], [.27, .27], [.20, .19], [.12, .25], [B - .01, .40], [B - .015, .50], [B + .01, .555], [.15, .50]])), coat, name, ink); P.cut(C(X([[B - .02, .49], [B - .005, .56], [B + .02, .55], [B + .005, .45]]), 4), lining, .007); P.line(curve(up(X([[.16, .40], [.215, .42], [.235, .48]]))), .007); }
    else { cloth(P, C(X([[.135, .625], [.225, .54], [.292, .37], [.30, .20], [.265, .075], [.15, .065], [.085, .16], [.055, .225], [.075, .285], [.155, .33], [.165, .45]])), coat, name, ink); P.cut(C(X([[.055, .225], [.075, .285], [.108, .30], [.112, .20], [.088, .155]]), 4), lining, .008); P.line(curve(up(X([[.17, .33], [.215, .38], [.225, .46]]))), .007); if (!arm || man) P.cut(C(X([[.062, .275], [.0, .268], [-.028, .24], [-.01, .212], [.06, .222]]), 4), skin, .008); }
  }
  if (face !== null) headOf(P, v, 0, NECK + L, face); g.restore();
}

// folk: other listeners than people (together-folk.js).
// All figures on one sheet: COLS bodies beside each other, pose after pose, and below them the heads, face after face.
export function crowdSheet({ coats, stand, folk }, k) {
  const h = tall(stand), T = high(stand), P = sheet(0, COLS * WIDE, 0, T, k), { g } = P;
  for (let i = 0; i < POSES * COUNT; i++) { g.save(); g.translate((i % COLS + .5) * WIDE, T - (floor(i / COLS) + 1) * h + .012); if (folk) { g.beginPath(); g.rect(-WIDE / 2, -.008, WIDE, h - .008); g.clip(); folk.body(P, i % COUNT, floor(i / COUNT), false); } else figure(P, i % COUNT, { coats, stand, pose: floor(i / COUNT) }); g.restore(); }
  for (let f = 0; f < FACES; f++) for (let v = 0; v < COUNT; v++) (folk ? folk.head.bind(folk) : headOf)(P, v, (v + .5) * HEAD[0], (FACES - 1 - f) * HEAD[1] + BELOW, f); return P.print();
}
