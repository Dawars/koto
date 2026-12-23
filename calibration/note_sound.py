# What each detected note sounds like: exact onset, level, brightness, click of the pick, fade. feat(x, t, m) for one note; python note_sound.py notes_dir wav_dir out_dir (notes from detect_whole.mjs) for whole folders.
import numpy as np, soundfile as sf, json, os, sys, glob
from scipy.signal import stft, resample_poly
SR = 48000
def load(f):
    x, sr = sf.read(f, dtype='float32', always_2d=True); x = x.mean(1)
    return x if sr == SR else resample_poly(x, SR, sr).astype('float32')
def spec(x, a, b, n, hop):
    a = max(0, int(a * SR) - n); b = min(len(x), int(b * SR) + n)
    if b - a < 2 * n: return None
    f, t, Z = stft(x[a:b], SR, nperseg=n, noverlap=n - hop, boundary=None, padded=False); return f, t + a / SR, np.abs(Z) ** 2
def bands(f, f0, K=12, odd=False):
    out = []
    for k in range(1, K + 1, 2 if odd else 1):
        c = k * f0 * np.sqrt(1 + 1.5e-4 * k * k)
        if c > 9000: break
        out.append(np.abs(f - c) < max(14, .022 * c))
    return out
def feat(x, t, m, cents=0, odd=False):
    "t: rough onset (within 60 ms), m: midi pitch. Returns dict or None"
    f0 = 440 * 2 ** ((m - 69 + cents / 100) / 12); S = spec(x, t - .1, t + .42, 1024, 48)
    if S is None: return None
    f, tt, P = S; B = bands(f, f0, 12, odd); H = np.array([P[b].sum(0) for b in B]); e = (H / np.arange(1, len(B) + 1)[:, None] ** .5).sum(0)   # odd: only the overtones an octave above does not share
    d = np.convolve(np.diff(10 * np.log10(e + 1e-12)), np.ones(5) / 5, 'same'); w = (tt[1:] > t - .06) & (tt[1:] < t + .06)
    if not w.any(): return None
    i = np.where(w)[0][np.argmax(d[w])]; T = float(tt[1:][i]); rise = float(d[i])
    win = lambda a, b: (tt >= T + a) & (tt < T + b)
    tot = H.sum(0); pre = tot[win(-.07, -.025)].mean() if win(-.07, -.025).any() else 0; on = win(.012, .075)
    if not on.any(): return None
    peak = tot[on].max(); hm = H[:, on].mean(1); lo = hm[:3].sum(); hi = hm[3:].sum() if len(hm) > 3 else 1e-12
    late = win(.25, .35); fade = 10 * np.log10(tot[late].mean() / tot[win(.03, .08)].mean() + 1e-12) if late.any() else None
    C = spec(x, T - .04, T + .14, 256, 24); click = hf = None
    if C is not None:
        cf, ct, CP = C; hfp = CP[(cf > 5000) & (cf < 14000)].sum(0); a = (ct > T - .015) & (ct < T + .02); b = (ct > T + .05) & (ct < T + .1)
        if a.any() and b.any(): click = 10 * np.log10(hfp[a].max() / (hfp[b].mean() + 1e-14)); hf = 10 * np.log10(hfp[a].max() / (peak + 1e-14))
    cen = float((np.arange(1, len(hm) + 1) * hm).sum() / hm.sum())
    return dict(T=round(T, 4), rise=round(rise, 2), L=round(float(10 * np.log10(peak + 1e-14)), 2), pre=round(float(10 * np.log10(pre + 1e-14)), 2), B=round(float(10 * np.log10(hi / lo + 1e-12)), 2), cen=round(cen, 3), fade=None if fade is None else round(float(fade), 2), click=None if click is None else round(float(click), 2), hf=None if hf is None else round(float(hf), 2))
def one(args):
    nf, wf, of = args
    if os.path.exists(of): return
    J = json.load(open(nf)); x = load(wf)
    for p in J['parts']:
        for n in p.get('notes', []):
            q = feat(x, n['t'], n['m'] + n.get('start', 0), (p.get('off') or 0) * 100)
            if q: n.update(q)
    json.dump(J, open(of + '.tmp', 'w')); os.replace(of + '.tmp', of)
if __name__ == '__main__':
    from multiprocessing import Pool
    nd, wd, od = sys.argv[1:4]; os.makedirs(od, exist_ok=True)
    jobs = [(f, f'{wd}/{os.path.basename(f)[:-5]}.wav', f'{od}/{os.path.basename(f)}') for f in sorted(glob.glob(f'{nd}/*.json'))]
    jobs = [j for j in jobs if os.path.exists(j[1])]
    with Pool(8) as p: p.map(one, jobs, chunksize=2)
    print('done', len(jobs))
