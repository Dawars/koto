"""Local motion audit. Scan all video files, including unindexed performances.

Run with NumPy, SciPy, ffmpeg and ffprobe. The ignored cache only supports
analysis. Never include event arrays, video frames or audio in the game.
"""
from pathlib import Path
from concurrent.futures import ProcessPoolExecutor
import argparse
import json
import re
import subprocess
import numpy as np
from scipy import fft, signal, ndimage

ROOT = Path(__file__).resolve().parents[1]
REF = ROOT / 'reference'
CACHE = REF / 'gesture_checks'
RATE = 8000
EXT = {'.mp4', '.mkv', '.webm', '.mov', '.m4v', '.avi', '.flv', '.ts', '.mpg', '.mpeg'}


def inventory():
    rows = []
    for path in sorted(REF.rglob('*')):
        if path.suffix.lower() not in EXT or not path.is_file():
            continue
        rel = path.relative_to(REF)
        folder = rel.parts[0] if len(rel.parts) > 1 else 'root'
        name = path.stem.removesuffix('.video')
        m = re.search(r'\[([\w-]{11})\]$', name)
        key = m[1] if m else name
        rows.append(dict(file=str(rel), folder=folder, id=key, size=path.stat().st_size,
                         key=f'{folder}-{key}-{path.stat().st_size}'))
    return rows


def peaks(x):
    # Detect fast increases in several bands. A noisy attack alone is
    # insufficient evidence for a string. Require a resolved spectral peak.
    if len(x) < 800 or not np.any(x):
        return np.empty((0, 5))
    def frames(n):
        return np.lib.stride_tricks.sliding_window_view(x, n)
    spec = np.abs(fft.rfft(frames(256)[::80] * np.hanning(256).astype('f'), axis=1))
    log = np.log1p(spec[:, 5:120] / max(1e-6, np.max(spec) * .001))
    flux = np.maximum(0, log[2:] - log[:-2]).sum(1)
    floor = ndimage.median_filter(flux, 51)
    hits = signal.find_peaks(flux, height=np.maximum(3., floor*1.65), distance=5, prominence=2)[0]
    hits = hits[(hits >= 8) & (hits*80 + 720 < len(x))]
    if not len(hits):
        return np.empty((0, 5))
    win = np.hanning(560).astype('f')
    def energy(start):
        return np.abs(fft.rfft(frames(560)[start] * win, 1024, axis=1))
    d = np.maximum(0, energy(hits*80+160) - energy(hits*80-560))
    # Candidate fundamentals with inharmonic partials. The second string
    # must explain a distinct peak and may not just be an overtone.
    steps = np.arange(48, 86)
    f = 440 * 2.**((steps-69)/12)
    k = np.arange(1, 5)
    bins = np.rint(f[:, None] * k * np.sqrt(1+.00015*k*k)*1024/RATE).astype(int)
    partial = ndimage.maximum_filter1d(d, 3, axis=1)[:, bins.clip(max=512)]
    power = (partial * [1, .52, .33, .24]).sum(2)
    power *= np.minimum(1, 3*partial[:, :, 0] / (power + 1e-9))
    best = power.argmax(1)
    rows = np.arange(len(hits))
    top = power[rows, best]
    dist = np.arange(len(steps))[None, :] - best[:, None]
    power[np.isin(np.abs(dist), [0, 1, 12, 19, 24, 28, 31, 34, 36])] = 0
    other = power.argmax(1)
    ratio = power[rows, other] / (top+1e-9)
    strength = top / (d[:, 14:400].mean(1)+1e-8)
    ok = (top > np.median(top)*.05) & (strength > 10)
    return np.column_stack(((hits+.8)/100, steps[best], steps[other], ratio, strength))[ok]


def scan(row):
    out = CACHE / (row['key']+'.npz')
    if out.exists():
        return 'cached'
    path = REF / row['file']
    cmd = ['ffmpeg', '-v', 'error', '-nostdin', '-threads', '1', '-i', str(path), '-vn',
           '-map', '0:a:0', '-ac', '1', '-ar', str(RATE), '-f', 'f32le', '-']
    proc = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)
    chunks, total = [], 0
    with proc:
        while raw := proc.stdout.read(90*RATE*4):
            x = np.frombuffer(raw, '<f4')
            a = peaks(x)
            a[:, 0] += total/RATE
            chunks.append(a)
            total += len(x)
    data = np.vstack(chunks) if chunks else np.empty((0, 5))
    status = 'silent' if total == 0 else 'partial' if proc.returncode else 'ok'
    np.savez(out, sec=total/RATE, status=status, peaks=data.astype('f'))
    return status


if __name__ == '__main__':
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument('--jobs', type=int, default=5)
    opt = args.parse_args()
    CACHE.mkdir(exist_ok=True)
    rows = inventory()
    print(len(rows), 'files', len(set(r['key'] for r in rows)), 'cache keys', flush=True)
    (CACHE/'index.json').write_text(json.dumps(rows, ensure_ascii=False))
    with ProcessPoolExecutor(max_workers=opt.jobs) as pool:
        for i, status in enumerate(pool.map(scan, rows), 1):
            if i % 50 == 0 or i == len(rows):
                print(i, rows[i-1]['folder'], status, flush=True)
