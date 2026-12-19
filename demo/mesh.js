// WebGPU viewer of the solver mesh (body_fem/export_view.py): real bricks, real computed motion.
import { binary } from './binary.js';
const $ = id => document.getElementById(id), cv = $('view'), say = t => { $('state').textContent = t; };
const KIND = { brace: 1, end: 2, air: 3, hole: 4 };

const buf = await binary('mesh-view').catch(e => { say(`The mesh could not be loaded: ${e.message}`); throw e; });
const hl = new Uint32Array(buf, 0, 1)[0], H = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl))); let o = 4 + hl; const take = (T, n) => { const a = new T(buf, o, n); o += a.byteLength; return a; };
const V = take(Float32Array, H.nv * 3), E = take(Uint32Array, H.ne * 8), U = take(Int16Array, H.nm * H.nv * 3), P = take(Int16Array, H.nm * H.nv), K = take(Uint8Array, H.ne);

// Which bricks go away in each cut: layer 0 is the back, 1-2 the hollow, 3-4 the shell.
const cen = Array.from({ length: H.ne }, (_, e) => { const c = [0, 0, 0]; for (let i = 0; i < 8; i++) for (let k = 0; k < 3; k++) c[k] += V[3 * E[8 * e + i] + k] / 8; return c; });
const layer = new Uint8Array(H.ne); { const col = new Map(); cen.forEach((c, e) => { const k = `${c[0].toFixed(3)} ${Math.round(c[1] * 500)}`; (col.get(k) ?? col.set(k, []).get(k)).push(e); }); for (const a of col.values()) a.sort((p, q) => cen[p][2] - cen[q][2]).forEach((e, i) => { layer[e] = i; }); }
const faceKey = (e, f) => H.faces[f].map(i => E[8 * e + i]).sort((a, b) => a - b).join();
const st = { cut: 'whole', air: false, lines: true, mode: 0, amp: 25, yaw: -0.62, pitch: 0.5, dist: 1.75 };

function buildFaces() {                                                        // faces with no visible neighbour behind them
  const isAir = e => K[e] >= KIND.air, gone = e => (st.cut === 'half' && cen[e][1] < 0) || (st.cut === 'lid' && layer[e] >= 3), show = e => !gone(e) && (st.air || !isAir(e)), seen = new Map();
  for (let e = 0; e < H.ne; e++) if (show(e)) for (let f = 0; f < 6; f++) { const k = faceKey(e, f), q = seen.get(k); if (!q) seen.set(k, [e, f]); else if (isAir(q[0]) === isAir(e)) seen.delete(k); }
  const list = [...seen.values()], d = new Float32Array(list.length * 6 * 10), m = st.mode - 1, share = m < 0 ? 0 : Math.sqrt(1 - H.air[m]) / 32767, UV = [[0, 0], [1, 0], [1, 1], [0, 1]]; let i = 0;
  for (const [e, f] of list) { const c = H.faces[f].map(j => E[8 * e + j]), air = isAir(e); for (const j of [0, 1, 2, 0, 2, 3]) {
    const v = c[j]; d[i++] = V[3 * v] - 0.91; d[i++] = V[3 * v + 1]; d[i++] = V[3 * v + 2] - 0.055; d[i++] = UV[j][0]; d[i++] = UV[j][1]; d[i++] = K[e];
    if (m >= 0 && !air) for (let k = 0; k < 3; k++) d[i++] = U[3 * (m * H.nv + v) + k] * share; else i += 3;
    d[i++] = m >= 0 && air ? P[m * H.nv + v] / 32767 : 0; } }
  return d;
}

const SHADER = `
struct G { mvp: mat4x4f, eye: vec4f, ctl: vec4f };                             // ctl: phase, exaggeration (m), lines on, unused
@group(0) @binding(0) var<uniform> g: G;
struct O { @builtin(position) p: vec4f, @location(0) w: vec3f, @location(1) uv: vec2f, @location(2) @interpolate(flat) kind: f32, @location(3) amt: f32, @location(4) pr: f32 };
@vertex fn vs(@location(0) x: vec3f, @location(1) uv: vec2f, @location(2) kind: f32, @location(3) u: vec3f, @location(4) pr: f32) -> O {
  var o: O; o.w = x + u * g.ctl.y * g.ctl.x; o.p = g.mvp * vec4f(o.w, 1.); o.uv = uv; o.kind = kind; o.amt = length(u); o.pr = pr * g.ctl.x; return o; }
@fragment fn fs(i: O) -> @location(0) vec4f {
  var n = normalize(cross(dpdx(i.w), dpdy(i.w))); let v = normalize(g.eye.xyz - i.w); if (dot(n, v) < 0.) { n = -n; }
  let e2 = min(i.uv, 1. - i.uv); let fw = fwidth(i.uv); let line = 1. - min(smoothstep(0., fw.x * 1.1, e2.x), smoothstep(0., fw.y * 1.1, e2.y));
  var c = vec3f(.80, .63, .42); if (i.kind > .5 && i.kind < 1.5) { c = vec3f(.56, .33, .17); } if (i.kind > 1.5 && i.kind < 2.5) { c = vec3f(.64, .47, .29); }
  c = mix(c, vec3f(.153, .271, .486), pow(clamp(i.amt, 0., 1.), .8) * .9);
  if (i.kind > 2.5) { c = mix(vec3f(.90, .92, .88), select(vec3f(.153, .271, .486), vec3f(.64, .29, .11), i.pr > 0.), clamp(abs(i.pr), 0., 1.)); }
  let light = .50 + .42 * max(dot(n, normalize(vec3f(-.35, -.55, .9))), 0.) + .14 * max(dot(n, v), 0.);
  c = c * light; c = mix(c, c * .42, line * .75 * g.ctl.z); return vec4f(c, 1.); }`;

const adapter = await navigator.gpu?.requestAdapter(); if (!adapter) { say('This viewer needs WebGPU, which this browser does not offer. A current Chrome, Edge or Safari has it.'); throw Error('no WebGPU'); }
const dev = await adapter.requestDevice(), ctx = cv.getContext('webgpu'), format = navigator.gpu.getPreferredCanvasFormat(); ctx.configure({ device: dev, format, alphaMode: 'premultiplied' });
let broken = false; dev.addEventListener('uncapturederror', e => { if (!broken) { broken = true; say('The 3D view failed to draw. Details are in the browser console.'); console.error(e.error.message); } });
const mod = dev.createShaderModule({ code: SHADER }), at = (shaderLocation, offset, format) => ({ shaderLocation, offset, format });
const pipe = dev.createRenderPipeline({ layout: 'auto', vertex: { module: mod, entryPoint: 'vs', buffers: [{ arrayStride: 40, attributes: [at(0, 0, 'float32x3'), at(1, 12, 'float32x2'), at(2, 20, 'float32'), at(3, 24, 'float32x3'), at(4, 36, 'float32')] }] },
  fragment: { module: mod, entryPoint: 'fs', targets: [{ format }] }, primitive: { topology: 'triangle-list' }, depthStencil: { format: 'depth24plus', depthWriteEnabled: true, depthCompare: 'less' }, multisample: { count: 4 } });
const uni = dev.createBuffer({ size: 96, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST }), bind = dev.createBindGroup({ layout: pipe.getBindGroupLayout(0), entries: [{ binding: 0, resource: { buffer: uni } }] });
let vb = null, count = 0, ms = null, depth = null;
function rebuild() { const d = buildFaces(); vb?.destroy(); vb = dev.createBuffer({ size: d.byteLength, usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST }); dev.queue.writeBuffer(vb, 0, d); count = d.length / 10; wake(); }
function size() { const r = cv.getBoundingClientRect(), q = Math.min(2, devicePixelRatio || 1), w = Math.max(1, Math.round(r.width * q)), h = Math.max(1, Math.round(r.height * q)); if (ms && cv.width === w && cv.height === h) return; cv.width = w; cv.height = h; ms?.destroy(); depth?.destroy(); const t = f => dev.createTexture({ size: [w, h], sampleCount: 4, format: f, usage: GPUTextureUsage.RENDER_ATTACHMENT }); ms = t(format); depth = t('depth24plus'); }

const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = a => { const l = Math.hypot(...a); return a.map(v => v / l); };
function camera() {
  const aspect = cv.width / cv.height, d = st.dist * Math.max(1, 1.9 / aspect), eye = [d * Math.cos(st.pitch) * Math.sin(st.yaw), -d * Math.cos(st.pitch) * Math.cos(st.yaw), d * Math.sin(st.pitch)], z = unit(eye), x = unit(cross([0, 0, 1], z)), y = cross(z, x), f = 1 / Math.tan(0.3), n = 0.05, r = 20;
  const A = f / aspect, B = r / (n - r), C = n * r / (n - r), t = [-dot(x, eye), -dot(y, eye), -dot(z, eye)];
  return { eye, m: [0, 1, 2, 3].flatMap(c => { const q = k => c < 3 ? k[c] : null, X = c < 3 ? q(x) : t[0], Y = c < 3 ? q(y) : t[1], Z = c < 3 ? q(z) : t[2]; return [A * X, f * Y, B * Z + (c === 3 ? C : 0), -Z]; }) };
}
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches; let due = 0; const wake = () => { due ||= requestAnimationFrame(frame); };
function frame(now) {
  due = 0; if (!vb || broken) return; size(); const { eye, m } = camera(), phase = st.mode ? (calm ? 1 : Math.sin(now / 1000 * 2 * Math.PI * 0.7)) : 0;
  dev.queue.writeBuffer(uni, 0, new Float32Array([...m, ...eye, 1, phase, st.amp / 1000, st.lines ? 1 : 0, 0]));
  const enc = dev.createCommandEncoder(), p = enc.beginRenderPass({ colorAttachments: [{ view: ms.createView(), resolveTarget: ctx.getCurrentTexture().createView(), loadOp: 'clear', storeOp: 'discard', clearValue: { r: 0, g: 0, b: 0, a: 0 } }], depthStencilAttachment: { view: depth.createView(), depthClearValue: 1, depthLoadOp: 'clear', depthStoreOp: 'discard' } });
  p.setPipeline(pipe); p.setBindGroup(0, bind); p.setVertexBuffer(0, vb); p.draw(count); p.end(); dev.queue.submit([enc.finish()]); if (st.mode && !calm) wake();
}

// ---- controls ----
const ptr = new Map(); let gap = 0; const turn = (dx, dy) => { st.yaw -= dx; st.pitch = Math.max(-1.5, Math.min(1.5, st.pitch + dy)); wake(); }, zoom = k => { st.dist = Math.max(0.35, Math.min(5, st.dist * k)); wake(); };
cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]); gap = 0; });
cv.addEventListener('pointermove', e => { const q = ptr.get(e.pointerId); if (!q) return; const n = [e.clientX, e.clientY]; if (ptr.size === 1) turn((n[0] - q[0]) * 0.007, (n[1] - q[1]) * 0.007); ptr.set(e.pointerId, n); if (ptr.size === 2) { const [a, b] = [...ptr.values()], g = Math.hypot(a[0] - b[0], a[1] - b[1]); if (gap) zoom(gap / g); gap = g; } });
for (const t of ['pointerup', 'pointercancel']) cv.addEventListener(t, e => { ptr.delete(e.pointerId); gap = 0; });
cv.addEventListener('wheel', e => { e.preventDefault(); zoom(Math.exp(e.deltaY * 0.0015)); }, { passive: false });
cv.addEventListener('keydown', e => { const k = { ArrowLeft: [-.1, 0], ArrowRight: [.1, 0], ArrowUp: [0, .1], ArrowDown: [0, -.1] }[e.key]; if (k) { e.preventDefault(); turn(...k); } else if (e.key === '+' || e.key === '=') zoom(0.9); else if (e.key === '-') zoom(1.1); });
const texts = () => {
  const m = st.mode - 1, a = H.air[m]; $('modeOut').textContent = m < 0 ? 'at rest' : `${Math.round(H.f[m])} Hz`; $('ampOut').textContent = `${st.amp} mm`; for (const i of ['modeOut', 'ampOut']) $(i.slice(0, -3)).setAttribute('aria-valuetext', $(i).textContent);
  $('modeText').textContent = m < 0 ? 'Move the slider to see how the body vibrates. The koto has many preferred frequencies, and each one has its own pattern.' : `Number ${st.mode} of ${H.modes}. ${a > 0.6 ? 'Mostly the air moving: turn on the air to see where pressure builds up.' : a > 0.2 ? 'Wood and air move together.' : 'Mostly the wood moving.'} ${a > 0.6 ? 'Orange and blue are opposite pressures.' : 'The bluer the wood, the more it moves; a bridge on a still spot hardly drives this one.'}`;
  say(m < 0 ? `${H.ne.toLocaleString('en')} bricks, at rest` : `Resonance ${st.mode}: ${H.f[m]} Hz`);
};
$('cut').addEventListener('change', e => { st.cut = e.target.value; rebuild(); });
$('air').addEventListener('change', e => { st.air = e.target.checked; if (st.air && st.cut === 'whole') { st.cut = 'lid'; document.querySelector('input[name=cut][value=lid]').checked = true; } rebuild(); });
$('lines').addEventListener('change', e => { st.lines = e.target.checked; wake(); });
$('mode').max = H.nm; $('mode').addEventListener('input', e => { st.mode = +e.target.value; rebuild(); texts(); }); $('amp').addEventListener('input', e => { st.amp = +e.target.value; texts(); wake(); });
const solid = K.reduce((n, k) => n + (k < 3), 0);
$('facts').textContent = `The exact mesh the simulator's body was computed from: ${solid.toLocaleString('en')} bricks of paulownia (${H.wood} kg) and ${(H.ne - solid).toLocaleString('en')} of air, ${H.dofs.toLocaleString('en')} unknowns. It has ${H.modes} resonances below 5,000 Hz. The lowest ${H.nm} are shown here; the simulator uses all of them.`;
new ResizeObserver(wake).observe(cv); texts(); rebuild(); window.meshView = { st, H, rebuild, get count() { return count; } };
