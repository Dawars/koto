import json, subprocess, numpy as np, soundfile as sf
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent; FS = 48000
DOWN = [.389,.827,1.144,1.443,1.725,2.0,2.243,2.475,2.715,2.96,3.232,3.515,3.885]; UP = [5.331,5.736,6.04,6.293,6.531,6.744,6.981,7.184,7.419,7.653,7.891,8.155,8.533]
NOTES = [(12 - i, t) for i, t in enumerate(DOWN)] + [(i, t) for i, t in enumerate(UP)]
STEPS = np.array([0,-7,-5,-4,0,1,5,7,8,12,13,17,19])
def ref():
    x, fs = sf.read(ROOT / 'reference/ref.wav'); assert fs == FS; return x
def amp(x, f, t, T):
    a, n = int(t * FS), int(T * FS); s = x[a:a + n]; w = np.hanning(len(s)); return 2 * abs(np.sum(s * w * np.exp(-2j * np.pi * f * np.arange(len(s)) / FS))) / w.sum()
def peak(x, f, t, T, cents=25):
    fs_ = f * 2 ** (np.linspace(-cents, cents, 41) / 1200); v = [amp(x, q, t, T) for q in fs_]; i = int(np.argmax(v)); return fs_[i], v[i]
def render(f0, params=None, notes=NOTES, secs=11.13, body='mesh', vel=.8, lead=.004):
    q = dict(fs=FS, secs=secs, f0=[float(v) for v in f0], params=params or {}, notes=[dict(s=s, t=max(0, t - lead), vel=vel) for s, t in notes])
    q['body'] = body
    r = subprocess.run(['node', str(ROOT / 'calibration/render.mjs')], input=json.dumps(q).encode(), capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32).reshape(-1, 2).astype(float)
def bands(x, t, T, edges):
    a, n = int(t * FS), int(T * FS); s = x[a:a + n] * np.hanning(n); P = np.abs(np.fft.rfft(s, 8192)) ** 2; f = np.fft.rfftfreq(8192, 1 / FS); return np.array([P[(f >= lo) & (f < hi)].sum() for lo, hi in zip(edges[:-1], edges[1:])])
_r = np.random.default_rng(11); _n = int(.5*FS); _t = np.arange(_n)/FS
def _room():                                                                  # same recipe as smallRoom() in demo/app.js
    out = np.zeros((_n, 2))
    for ch in range(2):
        a = np.exp(-2*np.pi*(9000*np.exp(-_t/.12)+700)/FS); r = _r.uniform(-1, 1, _n); y = 0; i0 = int(.006*FS)
        for i in range(i0, _n): y = a[i]*y + (1-a[i])*r[i]; out[i, ch] = y*np.exp(-6.9*_t[i]/.38)*min(1, (_t[i]-.006)/.012)
        for ms, g in (((4.3,.5),(7.9,-.35),(12.7,.3),(19.1,.2)) if ch else ((3.6,.5),(8.8,.35),(11.3,-.3),(21.7,.2))): out[round(ms*FS/1000), ch] += g*.25
        out[:, ch] /= np.sqrt((out[:, ch]**2).sum())
    return out
ROOM = _room()
def with_room(x, g):
    from scipy.signal import fftconvolve
    return x + g * np.column_stack([fftconvolve(x[:, c], ROOM[:, c])[:len(x)] for c in (0, 1)])
dB = lambda v: 20 * np.log10(np.maximum(v, 1e-9))
