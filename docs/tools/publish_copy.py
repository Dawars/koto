"""Writes ../published/: the demo as it goes online. No tests or tools, and .bin.gz and .mp3 files as .json (see binary.js, light-sound.js)."""
import base64, json, shutil, subprocess; from pathlib import Path
src = Path(__file__).resolve().parent.parent; out = src.parent / 'published'
if out.exists(): shutil.rmtree(out)
out.mkdir(); (out / 'pieces').mkdir()
for p in sorted([*src.glob('*.html'), *src.glob('*.css'), *src.glob('*.js'), *(src / f'{n}.json' for n in ('kotos', 'concerts', 'order', 'notes-map')), *src.glob('pieces/*.json')]): shutil.copy(p, out / p.relative_to(src))
shutil.copy(src / 'play.html', out / 'index.html')      # that host opens index.html inside a frame: give it the game itself instead of a forward
for p in [*src.glob('*.bin.gz'), src / 'notes.mp3', src / 'fall.mp3']:
    z = p.read_bytes(); n = 3 << 18
    (out / (p.name.removesuffix('.bin.gz') + '.json')).write_text(json.dumps([base64.b64encode(z[i:i + n]).decode() for i in range(0, len(z), n)], indent=0))
commit = subprocess.run(['git', 'rev-parse', 'HEAD'], cwd=src, capture_output=True, text=True).stdout.strip(); (out / 'version.json').write_text(json.dumps({'commit': commit}))      # the settings show it
for p in sorted(out.rglob('*')):
    if p.is_file(): print(p.stat().st_size, p.relative_to(out))
