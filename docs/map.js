// The map of "Your paths": Japan with a path for each region, and a ship on the ocean for the songs from abroad. Loaded when the map is opened (play.js).
// On a wide screen the country is turned by 50 degrees, the north to the right, so that it fills a phone that lies sideways. On an upright one north is up. The compass says which.
// The wide printed maps of the Edo period (Ishikawa Ryusen, 1691) also have the north-east at the right end, but they keep north at the top and bend the country flat. Tried here too: Kyushu and Hokkaido lose their shapes, and those are what people know. Plain, with north up, the buttons cover each other.
// The coasts are drawn by hand from longitude and latitude, simplified to what can be told apart at this size. They are a picture, not a survey.
const COAST = {
  hokkaido: '140 41.45,140.2 41.4,140.75 41.8,141.2 41.8,140.6 42.15,140.35 42.5,140.8 42.6,141 42.3,141.7 42.6,142.4 42.3,143.2 41.95,143.35 42.35,143.9 42.8,144.4 42.98,145.2 43.1,145.8 43.37,145.25 43.55,145.1 43.8,145.35 44.33,144.7 43.95,144.3 44.02,143.4 44.35,142.6 44.9,142 45.5,141.65 45.42,141.75 45,141.65 44.3,141.63 43.94,141.3 43.65,141.35 43.25,140.95 43.2,140.4 43.33,140.5 43,139.85 42.6,139.8 42.25,140.1 41.95',
  honshu: '140.9 41.53,141.46 41.43,141.4 40.95,141.5 40.55,141.85 40.1,142.05 39.6,141.9 39.2,141.6 38.85,141.55 38.3,141.1 38.4,140.95 38.15,140.95 37.8,141.05 37.4,140.95 36.95,140.6 36.4,140.6 36.1,140.87 35.73,140.45 35.55,140.35 35.15,139.85 34.9,139.8 35.3,140.1 35.6,139.8 35.65,139.65 35.4,139.7 35.15,139.2 35.28,139.1 35,138.85 34.6,138.75 35.05,138.5 34.95,138.2 34.6,137.6 34.67,137.05 34.6,137.25 34.75,136.95 34.72,136.88 35.05,136.6 34.9,136.55 34.65,136.9 34.3,136.3 34.1,136 33.7,135.77 33.44,135.35 33.7,135.1 34,135.15 34.3,135.4 34.6,135.2 34.68,134.7 34.77,134.2 34.6,133.9 34.5,133.3 34.4,132.75 34.2,132.4 34.35,132.15 33.95,131.7 34,131.1 33.95,130.87 33.98,130.9 34.35,131.4 34.45,131.9 34.75,132.6 35.2,132.65 35.45,133.2 35.58,133.4 35.45,134.2 35.55,134.9 35.67,135.2 35.78,135.4 35.5,135.75 35.5,136.05 35.75,136 36,136.15 36.25,136.6 36.6,136.75 37,136.7 37.35,137.3 37.5,137 37.15,137.05 36.85,137.3 36.75,137.6 36.95,138.2 37.2,138.6 37.45,139 37.95,139.45 38.2,139.8 38.8,139.95 39.3,140.05 39.7,139.72 39.9,139.98 40.2,139.9 40.6,140.3 40.8,140.34 41.26,140.65 41.1,140.75 40.87,141.1 40.9,141.2 41.2,140.8 41.15',
  shikoku: '132 33.35,132.5 33.6,132.7 33.85,132.95 34.1,133.4 33.97,133.65 34.2,134 34.37,134.6 34.22,134.7 33.85,134.2 33.25,133.9 33.5,133.5 33.48,133.25 33.2,133 32.73,132.65 32.8,132.45 33.1,132.45 33.35',
  kyushu: '130.95 33.92,131 33.65,131.4 33.65,131.73 33.6,131.6 33.3,131.9 33.25,132 32.9,131.7 32.6,131.45 31.9,131.35 31.4,131.1 31.3,130.7 31,130.8 31.35,130.75 31.7,130.58 31.6,130.6 31.2,130.2 31.27,130.3 31.65,130.2 32.05,130.5 32.4,130.62 32.75,130.4 33.1,130.2 33.1,130.35 32.7,130.15 32.6,129.8 32.6,129.7 33,129.65 33.35,129.95 33.5,130.35 33.65,130.6 33.9',
  sado: '138.2 37.8,138.55 37.9,138.5 38.3,138.25 38.1', awaji: '134.7 34.2,134.95 34.3,135.02 34.6,134.8 34.45',
};
// Okinawa lies 600 km further out. As on most maps of Japan it has a corner of its own, and it is drawn larger. In thousandths of its corner.
const OKINAWA = [[250, 900], [400, 850], [430, 690], [560, 590], [640, 430], [760, 330], [860, 130], [760, 90], [680, 230], [560, 300], [470, 270], [480, 420], [400, 500], [350, 640], [230, 720]];
// Where a path's land ends inside Honshu. The rest of the country is paper: no path has come there yet.
const LAND = {
  north: ['hokkaido', 'honshu 141.8 36.8,140.9 36.85,140.4 37,139.9 37.1,139.4 37.1,139.3 37.6,139.7 38,139.5 38.45,138.8 38.6,138.8 42,142.8 42'],
  edo: ['honshu 139.1 34.6,139.15 35.1,138.95 35.25,138.9 35.6,138.7 35.95,138.4 36.4,138.75 36.9,139.2 37.05,139.9 37.1,140.4 37,140.9 36.85,141.8 36.8,141.4 34.4'],
  kansai: ['awaji', 'honshu 137.3 34.5,136.85 35,136.7 35.15,136.45 35.25,136.25 35.6,135.95 35.65,135.5 35.4,135.4 36,134.4 36,134.35 35.3,134.25 34.9,134.3 34,134.9 33,137.3 33.3'],
  kyushu: ['kyushu'],
};
const SEAT = { north: [142.6, 43.45], edo: [139.75, 36.05], kansai: [135.5, 34.75], kyushu: [130.95, 32.65] }, FUJI = [138.73, 35.3];
// The emblems, 48 by 48: what stands for a region at a glance.
const K = '#1d1b3a', line = `fill="none" stroke="${K}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"`;
export const EMBLEM = {
  edo: `<circle cx="24" cy="19" r="10" fill="#e8574a"/><path d="M5 34Q24 14 43 34L43 39Q24 21 5 39Z" fill="#bf2f2a" stroke="${K}" stroke-width="2" stroke-linejoin="round"/><path d="M13 33V26M24 29V19.500M35 33V26M8 28Q24 13 40 28" ${line}/><path d="M6 43q4-3 8 0t8 0 8 0 8 0 4-1" ${line}/>`,
  kansai: `<path d="M24 3V9" ${line}/>${[[9, 7], [16.5, 9], [24, 11], [31.5, 13]].map(([y, w]) => `<path d="M${24 - w * .55} ${y + 3}h${w * 1.1}v5h${-w * 1.1}z" fill="#f6d9a8" stroke="${K}" stroke-width="1.600"/><path d="M${24 - w - 2} ${y + 4}Q${24 - w * .5} ${y + 3} 24 ${y - .5}Q${24 + w * .5} ${y + 3} ${24 + w + 2} ${y + 4}Z" fill="#b5452c" stroke="${K}" stroke-width="1.600" stroke-linejoin="round"/>`).join('')}<path d="M12 43H36" ${line}/>`,
  north: `<g stroke="#2c5a86" stroke-width="2.600" stroke-linecap="round" fill="none">${[0, 60, 120, 180, 240, 300].map(a => `<path transform="rotate(${a} 24 24)" d="M24 24V6M24 12L19.500 8M24 12L28.500 8M24 18L20.500 15M24 18L27.500 15"/>`).join('')}</g>`,
  kyushu: `<path d="M19 13Q14 9 19 6Q20 1 26 4Q33 3 31 9Q32 13 27 13Z" fill="#fff" stroke="${K}" stroke-width="1.800"/><path d="M4 41Q14 34 18 17Q24 20 30 17Q34 34 44 41Z" fill="#8d5068" stroke="${K}" stroke-width="2" stroke-linejoin="round"/><path d="M18 17Q24 20 30 17L31.500 23Q28 22 27 28Q24 23 21.500 26Q20 22 16.700 22.500Z" fill="#ff9142"/>`,
  okinawa: `${[0, 72, 144, 216, 288].map(a => `<path transform="rotate(${a} 24 25)" d="M24 25C13 19 13 5 22 5Q24 8 26 5C35 5 35 19 24 25Z" fill="#e2403f" stroke="${K}" stroke-width="1.600"/>`).join('')}<circle cx="24" cy="25" r="4" fill="#8f1f2c"/><path d="M24 25L34 12" stroke="#ffd45e" stroke-width="3.200" stroke-linecap="round"/>`,
  sea: `<path d="M31 14Q36 8 43 9" fill="none" stroke="#8a86a0" stroke-width="3.600" stroke-linecap="round"/><path d="M13 31V7M37 31V12" ${line}/><path d="M14.500 9Q24 12 21 21L14.500 22Z" fill="#fff" stroke="${K}" stroke-width="1.600" stroke-linejoin="round"/><path d="M25 31V16h6V31Z" fill="#bf2f2a" stroke="${K}" stroke-width="1.800"/><path d="M4 29H45Q43 39 36 39H12Q6 38 4 29Z" fill="${K}"/><path d="M9 33.500H40" stroke="#f6d9a8" stroke-width="1.600"/><path d="M3 43q4-3 8 0t8 0 8 0 8 0 8 0" ${line}/>`,
};
const NS = 'http://www.w3.org/2000/svg', picture = (view, inner, cls) => { const v = document.createElementNS(NS, 'svg'); v.setAttribute('viewBox', view); v.setAttribute('class', cls); v.setAttribute('aria-hidden', 'true'); v.innerHTML = inner; return v; };
export const emblem = id => picture('0 0 48 48', EMBLEM[id], 'emblem');
const points = text => text.split(',').map(p => p.split(' ').map(Number));
// Puts the country into a window of W by H points: turned by 50 degrees when the window is wide, so that the country lies flat. pad: free space at the edges [x, top, bottom]. Returns a function from longitude and latitude to the window, the size of a degree, and the turn.
export function project(W, H, pad = [W * .05, H * .08, H * .1]) {
  const all = Object.values(COAST).flatMap(points), flat = ([lon, lat], a) => { const x = (lon - 137) * .8, y = lat - 37; return [x * Math.cos(a) + y * Math.sin(a), x * Math.sin(a) - y * Math.cos(a)]; };
  const a = W > H ? 50 * Math.PI / 180 : 0, q = all.map(p => flat(p, a)), xs = q.map(p => p[0]), ys = q.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), k = Math.min((W - 2 * pad[0]) / (x1 - x0), (H - pad[1] - pad[2]) / (y1 - y0)), dx = (W - k * (x0 + x1)) / 2, dy = pad[1] + (H - pad[1] - pad[2] - k * (y0 + y1)) / 2;
  return { at: p => { const [x, y] = flat(p, a); return [x * k + dx, y * k + dy]; }, k, a };
}
// Where the buttons stand, in points of the window. Okinawa has the lower left corner, the ship the lower right one: there the map is ocean at every size.
export function seats(W, H) {
  const P = project(W, H), tall = H > W, big = Math.min(W, H) * (tall ? .3 : .42), corner = { x: 0, y: H - big, w: big * 1.25, h: big }, away = tall ? { edo: [10, -24], kansai: [-2, 10], kyushu: [0, -16] } : {}, out = Object.fromEntries(Object.entries(SEAT).map(([id, p]) => { const [x, y] = P.at(p), [dx, dy] = away[id] ?? [0, 0]; return [id, [x + dx, y + dy]]; }));      /* upright the country is small, and the labels need some air */
  return { P, corner, seats: { ...out, okinawa: [corner.x + corner.w * .46, corner.y + corner.h * .42], sea: tall ? [W * .76, H * .76] : [W * .74, H * .76] } };
}
const smooth = q => { const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], f = p => p.map(v => v.toFixed(1)).join(' '), m = q.map((p, i) => mid(p, q[(i + 1) % q.length])); return `M${f(m.at(-1))}${q.map((p, i) => `Q${f(p)} ${f(m[i])}`).join('')}Z`; };
const FILL = { north: '#c3d8ef', edo: '#f9bccb', kansai: '#f7cd8e', kyushu: '#e8a48c', okinawa: '#f58f86' }, PAPER = '#f7ecd9';
// Draws the sea and the land. Returns the picture and the seats of the buttons.
export function draw(W, H) {
  const { P, corner, seats: at } = seats(W, H), path = id => smooth(points(COAST[id]).map(P.at)), edge = `stroke="${K}" stroke-width="1.600" stroke-linejoin="round"`, clips = [], land = [];
  for (const [id, pieces] of Object.entries(LAND)) for (const s of pieces) { const [name, ...rest] = s.split(/ (.*)/); if (rest[0]) { const c = `land-${id}`; clips.push(`<clipPath id="${c}"><path d="M${points(rest[0]).map(p => P.at(p).map(v => v.toFixed(1)).join(' ')).join('L')}Z"/></clipPath>`); land.push(`<path d="${path(name)}" fill="${FILL[id]}" clip-path="url(#${c})"/>`); } else land.push(`<path d="${path(name)}" fill="${FILL[id]}"/>`); }
  // waves, the way they are printed on cloth: rows of arcs, faint, over all of the sea
  const r = Math.max(16, Math.min(W, H) * .05), wave = `<pattern id="waves" width="${2 * r}" height="${r}" patternUnits="userSpaceOnUse"><g fill="none" stroke="#5fa3b5" stroke-opacity=".17" stroke-width="1.2">${[[0, r], [2 * r, r], [r, r * .5], [r, r * 1.5]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r * .72}"/><circle cx="${x}" cy="${y}" r="${r * .4}"/>`).join('')}</g></pattern>`;
  const oki = smooth(OKINAWA.map(([x, y]) => [corner.x + corner.w * (.06 + x * .00075), corner.y + corner.h * (.1 + y * .00085)])), [fx, fy] = P.at(FUJI), f = P.k * .42, [sx, sy] = at.sea, tokyo = P.at([140, 35.2]), n = [W - 26, 28], up = -P.a * 180 / Math.PI;
  const svg = `<defs>${clips.join('')}${wave}</defs><rect width="${W}" height="${H}" fill="#cfe7ea"/><rect width="${W}" height="${H}" fill="url(#waves)"/>
    <path d="M${sx} ${sy}Q${(sx + tokyo[0]) / 2} ${Math.max(sy, tokyo[1]) + H * .06} ${tokyo.join(' ')}" fill="none" stroke="${K}" stroke-opacity=".450" stroke-width="2" stroke-dasharray="1 7" stroke-linecap="round"/>
    <path d="M${corner.x} ${corner.y}H${corner.x + corner.w * .7}L${corner.x + corner.w} ${corner.y + corner.h * .4}V${corner.y + corner.h}" fill="none" stroke="${K}" stroke-opacity=".350" stroke-width="1.500" stroke-dasharray="6 5"/><path d="${oki}" fill="${FILL.okinawa}" ${edge}/>
    ${Object.keys(COAST).map(id => `<path d="${path(id)}" fill="${PAPER}"/>`).join('')}${land.join('')}${Object.keys(COAST).map(id => `<path d="${path(id)}" fill="none" ${edge}/>`).join('')}
    <path d="M${fx - f} ${fy}Q${fx - f * .35} ${fy - f * .25} ${fx - f * .2} ${fy - f * .95}H${fx + f * .2}Q${fx + f * .35} ${fy - f * .25} ${fx + f} ${fy}Z" fill="#7f93bd" ${edge}/><path d="M${fx - f * .31} ${fy - f * .6}L${fx - f * .2} ${fy - f * .95}H${fx + f * .2}L${fx + f * .31} ${fy - f * .6}L${fx + f * .12} ${fy - f * .7}L${fx} ${fy - f * .52}L${fx - f * .12} ${fy - f * .7}Z" fill="#fff"/>
    <g transform="translate(${n.join(' ')}) rotate(${-up})"><circle r="15" fill="#fdebe6" stroke="${K}" stroke-width="1.400"/><path d="M0 -11L4 3H-4Z" fill="#bf2f2a"/><path d="M0 11L4 3H-4Z" fill="${K}"/></g>`;
  return { svg: picture(`0 0 ${W} ${H}`, svg, 'chart'), seats: at };
}
