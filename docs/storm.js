// The wind of a long run. A few petals drift all the time, and at 10, 20 and 30 in a row a gust blows over, the last one a dense petal storm (桜吹雪, sakura fubuki) that comes back while the run lasts; at 50 and every 25 after that the tempest. A wave is solid while it passes and gone about five seconds later.
// It blows from the upper right to the lower left, against the way the blossoms glide, so that nobody takes a petal for a note. It is drawn under the rings and blossoms (game-stage.js) and is paler next to them.
// Sizes are those of a picture 720 high; every other picture is the same one, larger or smaller.
export const HIGH = 720, AGAIN = 9;
// petals: how many on a computer. last: seconds in which they are let go. pace: how fast. whirl: how strong the eddy is that travels with them.
export const WAVES = { 10: { petals: 160, last: .8, pace: .85, whirl: 0 }, 20: { petals: 900, last: 1.1, pace: 1.1, whirl: 780 }, 30: { petals: 2600, last: 1.5, pace: 1.6, whirl: 780 }, 50: { petals: 5200, last: 2.2, pace: 2.4, whirl: 1150 } };
export const waveOf = run => WAVES[run >= 50 ? 50 : run >= 30 ? 30 : run >= 20 ? 20 : 10];
// How many petals a screen gets: as many as it has room for, so a phone gets about a third, and fewer still where power or speed is short.
export const shareOf = (W, H, { light = false, easy = false } = {}) => Math.min(1.5, Math.max(.22, W * H / (1280 * HIGH))) * (light ? .35 : easy ? .5 : 1);

export function createStorm({ rnd = Math.random } = {}) {
  const A = { petals: [], slow: 1 }, streams = [0, 1, 2]; let wave = null, born = 0, age = 0, pace = .5, next = 0, pics = null, picKey = '', t = 0;
  const petal = (wide, calm) => { const z = calm ? +(rnd() > .5) : rnd() < .62 ? 0 : rnd() < .96 ? 1 : 2; return { calm, z, r: z === 2 ? 22 + 20 * rnd() : z ? 7 + 7 * rnd() : 4 + 4 * rnd(), x: wide + 30 + rnd() * 260, y: rnd() * (HIGH + 420) - 420, v: (z === 2 ? 760 : z ? 380 : 310) * (.75 + .5 * rnd()), a: rnd() * 7, w: (rnd() - .5) * 7, f: rnd() * 7, pic: Math.floor(rnd() * 4), stream: calm || rnd() > .62 ? -1 : streams[Math.floor(rnd() * 3)], off: (rnd() + rnd() + rnd() - 1.5) * 150, fade: 0 }; };
  // a wave starts: run is the number of notes in a row
  A.blow = run => { wave = waveOf(run); born = age = 0; A.run = run; };
  Object.defineProperty(A, 'blowing', { get: () => !!wave });
  // dt: seconds since the last picture. drift: how many petals are in the air between two waves; 0 ends everything: the wind drops, and what still flies sinks and fades. run: notes in a row now
  A.step = (dt, W, H, { drift = 0, share = 1, on = true } = {}) => {
    const wide = HIGH * W / H, far = wide / 1280; t += dt; if (!on) wave = null;
    if (wave) { age += dt; const goal = Math.round(wave.petals * share * A.slow * Math.min(1, age / wave.last)); for (; born < goal; born++) A.petals.push(petal(wide, false)); if (age > AGAIN) { if (A.run >= 30) { A.blow(30); } else wave = null; } }
    if (on && t > next && A.petals.length < 4000 && A.petals.reduce((n, q) => n + q.calm, 0) < drift) { next = t + 2.6 / drift; A.petals.push(petal(wide, true)); }
    const want = !on ? .3 : wave && age < 6 ? Math.max(1.1, wave.pace) : .55; pace += (want - pace) * (1 - Math.exp(-dt * 2.5));
    const cx = wide + 420 * far - age * (wave?.whirl > 1000 ? 470 : 400) * far, cy = HIGH * .46 + 90 * Math.sin(age * 1.3), whirl = wave?.whirl ?? 0, sin = Math.sin, cos = Math.cos;
    let keep = 0; for (const q of A.petals) {
      const k = q.calm ? Math.min(.8, pace) : pace, u = sin(q.x * .006 + t * 1.7) + .6 * sin(q.y * .011 - t * 2.3), v = cos(q.x * .0075 - t * 1.4 + q.y * .004) + .5 * sin(q.y * .009 + t * 2);
      if (q.stream >= 0 && on) { const m = HIGH * (.16 + .3 * q.stream) + sin(q.x * .0052 + t * 1.25 + q.stream * 2.1) * (95 + 25 * q.stream) + q.off * (.7 + .5 * sin(q.x * .004 - t + q.stream)); q.y += (m - q.y) * Math.min(1, dt * 2.6 * pace); }
      if (whirl) { const dx = q.x - cx, dy = q.y - cy, d = Math.hypot(dx, dy) + 1, f = whirl * Math.exp(-d * d / 150000) * Math.min(1, d / 90) * dt / d; q.x += dy * f - dx * f * .16; q.y -= dx * f + dy * f * .16; }
      q.x -= q.v * k * far * (1 + .28 * u) * dt; q.y += (q.v * k * (.3 + .5 * v) + 160 * q.fade) * dt; q.a += q.w * k * dt; q.f += 5 * k * dt; q.k = k; if (!on) q.fade += dt * 1.1;
      if (q.fade < 1 && q.x > -90 && q.y < HIGH + 90 && q.y > -600) A.petals[keep++] = q;
    } A.petals.length = keep;
  };
  // One petal is painted once for each colour, sharp and soft, and then only moved. petalled: with a notch, as a cherry petal; otherwise a round flake, spark or drop. A petal holds its colour, which is what lets thousands lie over each other.
  const paint = (colours, petalled) => pics = colours.map(c => [0, 3].map(soft => { const s = document.createElement('canvas'); s.width = s.height = 64; const g = s.getContext('2d'); if (soft) g.filter = `blur(${soft}px)`; g.translate(32, 32); g.beginPath(); if (petalled) { const f = g.createLinearGradient(0, -24, 0, 24); f.addColorStop(0, c); f.addColorStop(1, colours[3]); g.fillStyle = f; g.moveTo(0, 24); g.bezierCurveTo(-22, 10, -20, -18, -7, -24); g.lineTo(0, -16); g.lineTo(7, -24); g.bezierCurveTo(20, -18, 22, 10, 0, 24); } else { g.fillStyle = c; g.arc(0, 0, 15, 0, 7); } g.fill(); return s; }));
  // grain: how large a blossom is on a koto far away (together.js), which then has petals of its own size.
  // clear: [x, y, r] of what has to stay easy to see. rings: where their column stands. wood: the outline of the koto, only where it is polished: there each petal also has its image in the lacquer. A petal flies LIFT above the wood, so its image lies twice as far below it, upside down, soft, and brighter toward the far edge, where one looks along the wood. In a thick storm every second one is enough
  // medals: how far down, in the picture, gold medals may fly instead of some of the petals; 0: none. They are round like the notes of some scenes, so they fade before they come to the strings. They are pictures that turn over as they go. A wreath of laurel round a head in profile: a drawing of our own, not the medal of the Nobel Foundation
  let coins = null; const mint = () => [0, 2.5].map(soft => { const s = document.createElement('canvas'); s.width = s.height = 96; const g = s.getContext('2d'); if (soft) g.filter = `blur(${soft}px)`; g.translate(48, 48); const f = g.createLinearGradient(-30, -36, 30, 36); f.addColorStop(0, '#fff0b4'); f.addColorStop(.45, '#eebb45'); f.addColorStop(1, '#b57a1c'); g.fillStyle = f; g.strokeStyle = '#8a5a14'; g.lineWidth = 2.5; g.beginPath(); g.arc(0, 0, 42, 0, 7); g.fill(); g.stroke(); g.lineWidth = 1.4; g.beginPath(); g.arc(0, 0, 37, 0, 7); g.stroke(); g.fillStyle = '#a06c18'; for (let i = 0; i < 22; i++) { const a = Math.PI / 2 + (i + .9) / 22.8 * 2 * Math.PI; g.save(); g.rotate(a); g.translate(31, 0); g.rotate(i < 11 ? .7 : -.7); g.beginPath(); g.ellipse(0, 0, 2.3, 5.4, 0, 0, 7); g.fill(); g.restore(); } g.fillStyle = '#8f5d14'; g.beginPath(); for (const [x, y] of [[-17, -4], [-13, -9], [-12, -15], [-6, -20], [3, -20], [11, -15], [14, -7], [12, 2], [10, 10], [15, 18], [-1, 21], [-4, 15], [-11, 16], [-15, 9], [-13, 3], [-15, 1]]) g.lineTo(x, y); g.closePath(); g.fill(); return s; });
  const LIFT = q => 26 + 24 * Math.abs(q.w);
  A.draw = (o, { W, H, D }, { colours, petalled = true, clear = [], rings = null, grain = 0, wood = null, medals = false }) => {
    if (!A.petals.length) return; const key = `${colours}${petalled}`; if (key !== picKey) { picKey = key; paint(colours, petalled); } if (medals) coins ??= mint();
    const k = H / HIGH, big = (grain ? grain / 25 : Math.max(.72, k)) / 24 * (petalled ? 1 : .65), thick = A.petals.length > 900; for (const twin of wood ? [true, false] : [false]) { if (twin) { o.save(); o.clip(wood); } for (const q of A.petals) {
      if (twin && thick && q.pic % 2) continue; const x = q.x * k, y = (q.y + (twin ? 2 * LIFT(q) : 0)) * k; if (twin && y < 0) continue; let a = (q.z === 2 ? .6 : q.z ? 1 : .92) * (1 - q.fade) * (twin ? .46 - .26 * Math.min(1, y / H) : 1); if (rings !== null) { const d = Math.abs(x - rings); if (d < 62) a *= .3 + .7 * Math.max(0, (d - 30) / 32); } for (let i = 0; i < clear.length; i++) { const c = clear[i], dx = x - c[0], dy = y - c[1]; if (dx * dx + dy * dy < c[2] * c[2]) { a *= .3; break; } } const coin = medals && q.z && q.pic === 3; if (coin) a *= Math.max(0, Math.min(1, (medals - y) / (.09 * H))); if (a < .03) continue;
      const r = q.r * big * D * (coin ? 2.3 : 1), c = Math.cos(q.a) * r, s = Math.sin(q.a) * r, f = petalled || coin ? (coin ? .12 : .35) + (coin ? .88 : .65) * Math.abs(Math.sin(q.f)) : 1, long = !coin && q.z < 2 && q.k > 1 ? 1 + .2 * q.k : 1; o.globalAlpha = a; const up = twin ? -1 : 1; o.setTransform(c * long, s * long * up, -s * f, c * f * up, x * D, y * D); o.drawImage((coin ? coins : pics[q.pic])[twin || q.z === 2 ? 1 : 0], -32, -32, 64, 64);
    } if (twin) o.restore(); } o.globalAlpha = 1; o.setTransform(D, 0, 0, D, 0, 0);
  };
  // A machine that cannot keep up gets fewer petals in the next wave: gap is the time between two pictures in ms, in a wave only
  let gaps = []; A.feel = gap => { if (!wave || age > 4 || gap > 250) { gaps = gaps.length > 40 ? judge() : []; return; } gaps.push(gap); }; const judge = () => { const mid = gaps.sort((a, b) => a - b)[gaps.length >> 1]; if (mid > 24) A.slow = Math.max(.2, A.slow * .6); return []; };
  return A;
}
