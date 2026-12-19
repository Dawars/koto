"""Writes ../published/: the demo as it goes online. No tests or tools, and .bin files as .json (see binary.js)."""
import base64, gzip, json, shutil; from pathlib import Path
src = Path(__file__).resolve().parent.parent; out = src.parent / 'published'
if out.exists(): shutil.rmtree(out)
out.mkdir(); (out / 'pieces').mkdir()
for p in sorted([*src.glob('*.html'), *src.glob('*.css'), *src.glob('*.js'), src / 'kotos.json', *src.glob('pieces/*.json')]): shutil.copy(p, out / p.relative_to(src))
for p in src.glob('*.bin'):
    z = gzip.compress(p.read_bytes(), 9, mtime=0); n = 3 << 18
    (out / (p.stem + '.json')).write_text(json.dumps([base64.b64encode(z[i:i + n]).decode() for i in range(0, len(z), n)], indent=0))
for p in sorted(out.rglob('*')):
    if p.is_file(): print(p.stat().st_size, p.relative_to(out))
