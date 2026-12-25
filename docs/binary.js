// Loads NAME.bin, which is stored gzipped (tools/pack.mjs). The private online copy has NAME.json instead (the same bytes as base64 pieces), because that host serves no binary files.
const open = async body => new Response(body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
// their address goes by their content: README, "Notes to the code"
export const SAME = { 'body-mesh': '8310c7c7', 'body-glow': 'e15409c4' };
export async function binary(name) {
  const v = globalThis.VERSION ?? '', get = u => fetch(u + (v && SAME[name] ? `?h=${SAME[name]}` : v)).then(r => r.ok ? r : null).catch(() => null), z = await get(`${name}.bin.gz`);
  if (z) { const b = await z.arrayBuffer(), u = new Uint8Array(b, 0, 2); return u[0] === 31 && u[1] === 139 ? open(new Blob([b]).stream()) : b; }      // some servers unpack it on the way
  const j = await get(`${name}.json`); if (!j) throw Error(`${name}.bin.gz is missing`);
  return open(new Blob((await j.json()).map(s => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < u.length; i++) u[i] = b.charCodeAt(i); return u; })).stream());
}
