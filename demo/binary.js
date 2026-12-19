// Loads NAME.bin. The published copy has NAME.json instead (the same bytes, gzipped, as base64 pieces), because that host serves no .bin files.
export async function binary(name) {
  const get = u => fetch(u).then(r => r.ok ? r : null).catch(() => null), raw = await get(`${name}.bin`); if (raw) return raw.arrayBuffer();
  const j = await get(`${name}.json`); if (!j) throw Error(`${name}.bin is missing`);
  const parts = (await j.json()).map(s => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < u.length; i++) u[i] = b.charCodeAt(i); return u; });
  return new Response(new Blob(parts).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}
