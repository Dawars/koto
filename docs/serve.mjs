// Local server for the demo: node serve.mjs [port]. Only this computer can reach it.
import { createServer } from 'node:http'; import { readFile } from 'node:fs/promises'; import { join, normalize, extname } from 'node:path';
import { execFileSync } from 'node:child_process';
const git = (...a) => execFileSync('git', a, { cwd: import.meta.dirname, encoding: 'utf8' }).trim(), version = () => { try { return JSON.stringify({ commit: git('rev-parse', 'HEAD'), changed: !!git('status', '--porcelain', '--', '.') }); } catch { return '{}'; } };      // what GitHub writes into version.json when it publishes
const root = import.meta.dirname, port = +(process.argv[2] || process.env.PORT || 8123);
const types = { '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json', '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.gz': 'application/gzip', '.mp3': 'audio/mpeg', '.bin': 'application/octet-stream' };
createServer(async (q, r) => {
  try {
    const p = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)), f = join(root, p.endsWith('/') ? p + 'index.html' : p);
    if (!f.startsWith(root) || !types[extname(f)]) throw 0;
    const body = f === join(root, 'version.json') ? version() : await readFile(f); r.writeHead(200, { 'content-type': types[extname(f)], 'cache-control': 'no-store' }).end(body);
  } catch { r.writeHead(404, { 'content-type': 'text/html; charset=utf-8' }).end(await readFile(join(root, '404.html')).catch(() => 'Not found')); }      // as GitHub Pages does
}).listen(port, '127.0.0.1', () => console.log(`Koto demo: http://localhost:${port}`));
