// Drawing in three dimensions for browsers that only have WebGL 1, such as those of televisions. still-view.js and together-world.js are written for WebGL 2; open() gives them a WebGL 1 that answers to the same names, and old() turns their shaders into its older language.
// What WebGL 1 cannot do stays out: g.one says so, and the two files then leave away or replace that part. No picture at all (null) where something is missing that nearly every browser has. ?webgl=1 in the address forces WebGL 1, to try it on any computer.
const NEEDS = ['OES_vertex_array_object', 'OES_standard_derivatives', 'ANGLE_instanced_arrays'];
export function open(canvas, how) {
  if (new URLSearchParams(globalThis.location?.search).get('webgl') !== '1') { const g = canvas.getContext('webgl2', how); if (g) return g; }
  const g = canvas.getContext('webgl', how), [v, , a] = NEEDS.map(n => g?.getExtension(n)); if (!g || NEEDS.some(n => !g.getExtension(n)) || g.getParameter(g.MAX_VERTEX_ATTRIBS) < 10) return null; g.one = true; g.deep = g.getExtension('WEBGL_depth_texture');
  g.createVertexArray = () => v.createVertexArrayOES(); g.bindVertexArray = x => v.bindVertexArrayOES(x); g.deleteVertexArray = x => v.deleteVertexArrayOES(x); g.drawArraysInstanced = (...x) => a.drawArraysInstancedANGLE(...x); g.vertexAttribDivisor = (...x) => a.vertexAttribDivisorANGLE(...x); return g;
}
// A shader in the older language, without its first line (#version). Out: the text, and which place each input has. The shaders keep to what both languages know: no lists written out, loops of a fixed length, only decimal numbers handed on to the dots.
export function old(s, dots) {
  const at = {}; s = s.replace(/^#version.*\n/, '').replace(/layout\(location = (\d+)\) in (\w+) (\w+);/g, (_, i, type, name) => { at[name] = +i; return `attribute ${type} ${name};`; }).replace(/\bflat (?=in |out )/g, '').replace(/\btexture\(/g, 'texture2D(');
  if (!dots) return { s: s.replace(/(^|[;}\s])out (?=\w+ [\w, ]+;)/g, '$1varying ').replace(/(^|[;}\s])in (?=\w+ [\w, ]+;)/g, '$1attribute '), at };
  return { s: `#extension GL_OES_standard_derivatives : enable\n${s.replace(/\bout vec4 o;/, 'vec4 o;').replace(/(^|[;}\s])in (?=\w+ [\w, ]+;)/g, '$1varying ').replace('void main()', 'void paint()')}\nvoid main() { paint(); gl_FragColor = o; }`, at };
}
// WebGL 1 makes the smaller copies of a picture, for when it is seen from afar, only if its sides are 256, 512, 1024 and so on: the picture stretched to the nearest of these.
export function squared(pic, most) {
  const near = v => Math.min(most, 2 ** Math.round(Math.log2(v))), w = near(pic.width), h = near(pic.height); if (w === pic.width && h === pic.height) return pic; const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(pic, 0, 0, w, h); return c;
}
