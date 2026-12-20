// The look of the cloth covers (below), and the fancy look of the lacquered kotos: a clear, polished coat that mirrors the sky of the scene, and gold dust under it that glitters.
// The glitter follows the idea of the sand in the game Journey: every flake lies at its own random angle and flashes only while it throws the light straight into the eye, so few flash at a time, and very brightly. There the player moves; here the light sways, and a ringing string shakes the flakes round it.
// Written once, in the shader language of WebGPU with a type on every `let`; `glsl` turns it into the one of WebGL for the still koto (still-view.js), where the light stands still. Both call it only for skins with a coat, so plain wood costs nothing more.
// soft() is the smooth noise of the wood in body-view.js and still-view.js.
export const COAT = `
// Strewn gold (蒔絵, maki-e) lies in clouds, so there are dense and empty places.
fn cloud(p: vec2f) -> f32 { let a: f32 = soft(p * vec2f(5., 13.) + vec2f(21.6 * p.y, 30.)); let b: f32 = soft(p * vec2f(15., 34.) + 71.); return smoothstep(.40, .80, .70 * a + .30 * b); }
// One layer of flakes, small cut leaves with seven sides or fewer. Out: how it is tilted (x, y), how much of it covers this spot, how bright it is.
fn flake(p: vec2f, turn: f32, size: f32, off: f32, few: f32, big: f32) -> vec4f {
  let q: vec2f = vec2f(p.x * cos(turn) - p.y * sin(turn), p.x * sin(turn) + p.y * cos(turn)) * size + off; let i: vec2f = floor(q); let a: vec2f = vec2f(rnd(i + 57.), rnd(i.yx + 113.)); let w: f32 = length(fwidth(q)) * .5 + .02; let c: vec2f = q - i - .3 - .4 * a; let g: f32 = 6.283 * rnd(i + 19.);
  let d: f32 = max(abs(dot(c, vec2f(cos(g), sin(g)))), max(abs(dot(c, vec2f(cos(g + 1.15), sin(g + 1.15)))), abs(dot(c, vec2f(cos(g + 2.0), sin(g + 2.0)))) * 1.25)); let r: f32 = big * (.35 + .65 * a.x * a.y);
  let far: f32 = .24 * sqrt(-2. * log(1. - .96 * rnd(i + 151.))); return vec4f(far * cos(g * 5.), far * sin(g * 5.), step(few, rnd(i.yx * 1.37 + 7.)) * (1. - smoothstep(r - w, r + w, d)) * clamp(2.2 * r / w, .25, 1.), .55 + .45 * a.y); }
fn strewn(p: vec3f) -> vec4f {      // four sizes, the larger ones on top, turned against each other, so that no rows show
  let s: vec2f = vec2f(p.x, p.y + p.z); let k: f32 = cloud(s); var o: vec4f = flake(s, 2.2, 640., 900., .98 - .62 * k, .30) * vec4f(1., 1., .85, .62); let c: vec4f = flake(s, .5, 400., 10., .985 - .55 * k, .30); let b: vec4f = flake(s, 1.3, 215., 250., .99 - .34 * k, .30); let a: vec4f = flake(s, .9, 92., 400., .995 - .17 * k, .27);
  if (c.z > .12) { o = c * vec4f(1., 1., 1., .8); } if (b.z > .12) { o = b; } if (a.z > .12) { o = a; } return o; }
fn gilt(under: vec3f, p: vec3f, o: vec4f, light: f32) -> vec3f { let k: f32 = cloud(vec2f(p.x, p.y + p.z)); let leaf: vec3f = vec3f(.80, .46, .12); return mix(under + leaf * (.004 + .045 * k * k) * light, leaf * (.10 + .42 * light) * o.w, o.z); }      // the gold in plain light; the finest powder cannot be seen one by one: a warm haze
fn lean(o: vec4f, n: vec3f, v: vec3f, sun: vec3f) -> vec2f { let h: vec3f = normalize(sun + v); return o.xy + .6 * (n.xy - h.xy); }      // how far a flake is from throwing the light into the eye: 0, 0 is a flash
fn glitter(e: vec2f, amount: f32) -> vec3f { let d: f32 = dot(e, e); return (vec3f(11., 8.4, 4.6) * exp(-330. * d) + vec3f(1.05, .60, .16) * exp(-18. * d)) * amount; }      // the flash, and the soft sheen of metal
// The way from the eye by the mirror to the sky. Out: sideways, up or down (0: straight above), how much is mirrored: little when one looks straight down on it, more at the far edge.
fn bounce(p: vec3f, n: vec3f, v: vec3f, coat: f32) -> vec3f { let m: vec3f = normalize(n + .012 * vec3f(soft(p.xy * vec2f(17., 46.) + 5.) - .5, soft(p.xy * vec2f(13., 38.) + 90.) - .5, 0.)); let r: vec3f = reflect(-v, m); return vec3f(r.x, atan2(-r.y, r.z), (.055 + .945 * pow(1. - max(dot(m, v), 0.), 5.)) * coat); }
// The sky in that mirror: the bright low sky with a few thin twigs before it, the sun or the moon as a long streak with its glow, the dark sky above, and toward the player the edge of a bright gap. way: where the light has swayed to.
fn heaven(to: vec2f, air: vec3f, lamp: vec3f, way: vec2f) -> vec3f {
  let x: f32 = to.x; let t: f32 = to.y + .04 * (soft(vec2f(x * 7. + 3., 8.)) - .5); let low: f32 = smoothstep(.52, 1.22, t + .3 * way.y); let u: vec2f = vec2f((x + .5 * way.x) * 9. + 11., (t + .4 * way.y) * 5.);
  let bough: f32 = soft(u) - .5; let twig: f32 = smoothstep(.05, .015, abs(bough)) * smoothstep(.55, .7, t) + .7 * smoothstep(.70, .80, soft(u * vec2f(3., 4.) + 40.)) * smoothstep(.30, .12, abs(bough)) * smoothstep(.55, .7, t);
  let d: vec2f = vec2f((x - .07 + way.x) / .15, (t - .38 + way.y) / .042); let q: f32 = dot(d, d); let disc: f32 = 1. - smoothstep(.75, 1.15, q);
  let gap: f32 = smoothstep(-.515, -.505, t + .5 * way.y) * (1. - smoothstep(-.50, -.42, t + .5 * way.y)) * smoothstep(.25, .75, soft(vec2f((x + way.x) * 5. + 20., 2.)));
  return air * (.006 + 3.2 * low * low * low * (1. - .8 * min(twig, 1.)) + 1.3 * gap) + lamp * (5.5 * disc + 1.1 * exp(-.30 * q) + .16 * exp(-.010 * q)); }`;
// Cloth over the right end: a rough plain weave. Each thread is round, dives under the next one and has its own thickness and colour; no polish, only the soft shine of fibres seen from the side. Out: how light the cloth is, and that soft shine.
export const CLOTH = `
fn cloth(p: vec3f, n: vec3f, v: vec3f, sun: vec3f) -> vec2f {
  let side: f32 = 1. - step(.5, abs(n.z)); let s: vec2f = vec2f(p.x + .0006 * soft(vec2f(p.x * 60., p.y * 240.)), mix(p.y, p.z, side) + .0006 * soft(vec2f(p.x * 240., p.y * 60. + 9.))); let q: vec2f = s / .0019; let i: vec2f = floor(q); let f: vec2f = q - i - .5;
  let far: vec2f = fwidth(q); let seen: f32 = 1. - smoothstep(.30, .85, max(far.x, far.y)); let up: f32 = step(.25, fract((i.x + i.y) * .5)); let round_: f32 = mix(f.y, f.x, up); let along: f32 = mix(f.x, f.y, up); let thread: f32 = rnd(vec2f(mix(i.y, i.x, up), 31. * up + 7.));
  let tip: vec2f = mix(vec2f(1.1 * along, 1.7 * round_), vec2f(1.7 * round_, 1.1 * along), up) * seen; let m: vec3f = normalize(n + vec3f(tip.x, tip.y * (1. - side), tip.y * side)); let gap: f32 = 1. - seen * (.62 * pow(abs(2. * round_), 4.) + .22 * pow(abs(2. * along), 4.));
  let worn: f32 = (.80 + .40 * mix(.5, thread, .35 + .65 * seen)) * (.86 + .28 * soft(s * vec2f(150., 420.))) * (.90 + .20 * soft(s * vec2f(34., 30.) + 5.)); return vec2f((.30 + .88 * max(dot(m, sun), 0.)) * gap * worn, .22 * pow(1. - max(dot(n, v), 0.), 3.)); }`;
export const glsl = s => s.replace(/fn (\w+)\(([^)]*)\) -> (\w+) \{/g, (_, name, args, out) => `${out} ${name}(${args.split(', ').map(a => a.split(': ').reverse().join(' ')).join(', ')}) {`).replace(/\b(?:let|var) (\w+): (\w+) =/g, '$2 $1 =').replace(/\bvec([234])f\b/g, 'vec$1').replace(/\bf32\b/g, 'float').replace(/\batan2\(/g, 'atan(');
// How the light sways: slow, never quite the same, t in seconds. Out: the sky sideways and up, and how that turns the flash of the flakes.
export const sway = t => { const x = .10 * Math.sin(t * .31) + .04 * Math.sin(t * .83 + 1), y = .055 * Math.sin(t * .43 + 2) + .02 * Math.sin(t * 1.07); return [x, y, 1.5 * x + .03 * Math.sin(t * 1.7), 2.6 * y + .03 * Math.sin(t * 1.3 + 1)]; };
