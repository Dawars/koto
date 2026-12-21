# Exact onset of each detected note: where its own overtones rise fastest, 1 ms steps. Used to time notes inside a figure and the two strings of a pair.
import numpy as np, soundfile as sf
from scipy.signal import stft
def load(f):
    x, sr = sf.read(f, dtype='float32', always_2d=True); x = x.mean(1)
    if sr != 48000:
        from scipy.signal import resample_poly; x = resample_poly(x, 48000, sr).astype('float32')
    return x
def spec(x, a, b, n=1024, hop=48):
    a = max(0, int(a * 48000) - n); b = min(len(x), int(b * 48000) + n); f, t, Z = stft(x[a:b], 48000, nperseg=n, noverlap=n - hop, boundary=None, padded=False)
    return f, t + a / 48000 + n / 2 / 48000, np.abs(Z) ** 2
def rise(x, t, m, before=.06, after=.06, K=6):
    f, tt, P = spec(x, t - before - .03, t + after + .03); f0 = 440 * 2 ** ((m - 69) / 12); e = np.zeros(len(tt))
    for k in range(1, K + 1):
        if k * f0 > 6000: break
        sel = np.abs(f - k * f0 * np.sqrt(1 + 2e-4 * k * k)) < max(12, .025 * k * f0); e += P[sel].sum(0) / (k ** .5)
    d = np.convolve(np.diff(10 * np.log10(e + 1e-12)), np.ones(5) / 5, 'same'); w = (tt[1:] > t - before) & (tt[1:] < t + after)
    if not w.any(): return t, 0
    i = np.where(w)[0][np.argmax(d[w])]; return float(tt[1:][i]), float(d[i])
def hf(x, t, before=.06, after=.06):
    "the click of the pick: broad energy above 2.5 kHz"
    f, tt, P = spec(x, t - before - .02, t + after + .02, n=256, hop=24); e = P[f > 2500].sum(0); d = np.diff(10 * np.log10(e + 1e-12)); w = (tt[1:] > t - before) & (tt[1:] < t + after)
    return tt[1:][w], d[w]

# Timing in performances: pairs played together, figures of quick notes, the length of pauses.
# WAVS=folder:folder NOTES=folder python timing.py. NOTES holds the detector's notes (detect.mjs), FROM s into each recording, 90 s long.
import json, glob, os, sys
FROM = 15; ONLY = None; WAV = {os.path.basename(f)[:-4]: f for d in os.environ['WAVS'].split(':') for f in glob.glob(f'{d}/*.wav')}
def events(N, gap=.045):
    ev = []
    for n in sorted(N, key=lambda n: n['t']):
        if ev and n['t'] - ev[-1]['t'] < gap: ev[-1]['l'].append(n)
        else: ev.append({'t': n['t'], 'l': [n]})
    return ev
pairs, ratios, runs, pause, grace, rep, ritard, base = [], [], [], [], [], [], [], []
for f in sorted(glob.glob(os.environ['NOTES'] + '/*.json')):
    id = os.path.basename(f)[:-5]
    N = json.load(open(f))['notes']
    if len(N) < 40 or id not in WAV: continue
    x = load(WAV[id])[int(FROM * 48000):int((FROM + 90) * 48000)]
    for n in N: n['T'], n['q'] = rise(x, n['t'], n['m'], .05, .05)
    ev = events(N)
    for e in ev:
        l = sorted(e['l'], key=lambda n: n['m'])
        if len(l) == 2 and min(n['q'] for n in l) > .4: pairs.append((id, l[1]['m'] - l[0]['m'], l[1]['T'] - l[0]['T'], abs(l[1]['s'] - l[0]['s']), (l[1]['T'] - l[0]['T']) * np.sign(l[1]['s'] - l[0]['s'])))
        e['T'] = min(n['T'] for n in l); e['s'] = sorted(n['s'] for n in l)
    T = np.array([e['T'] for e in ev]); I = np.diff(T); I = I[I > .02]
    if len(I) < 30: continue
    med = np.median(I)
    r = I[:-1] / (I[:-1] + I[1:]); ratios += [(id, v) for v in r[(I[:-1] < 3 * med) & (I[1:] < 3 * med)]]
    pause += [(id, v / med) for v in I]
    # runs of at least three quick notes
    q = I < .6 * med; i = 0
    while i < len(I):
        if q[i]:
            j = i
            while j < len(I) and q[j]: j += 1
            if j - i >= 2: runs.append((id, I[i:j] / I[i:j].mean(), med))
            i = j
        else: i += 1
    T2 = [e for e in ev if True]; D = np.diff([e['T'] for e in T2])
    for i in range(len(D)):
        if .02 < D[i] < .09 and (i + 1 >= len(D) or D[i + 1] > 2 * D[i]) and (i == 0 or D[i - 1] > 2 * D[i]):
            a, b = T2[i]['s'], T2[i + 1]['s']; grace.append((id, D[i], 'same' if set(a) & set(b) else 'next' if min(abs(p - q) for p in a for q in b) == 1 else 'jump'))
    for i in range(3, len(D)):
        if D[i] > 2.5 * med and all(D[i - k] < 2 * med for k in (1, 2, 3)): ritard.append((id, [D[i - k] / med for k in (3, 2, 1)], D[i] / med))
    for i in range(3, len(D) - 3):
        if all(D[i - k] < 2 * med for k in (1, 2, 3)) and all(D[i + k] < 2 * med for k in (0, 1, 2)): base.append([D[i - k] / med for k in (3, 2, 1)])
    # the same string again and again
    by = {}
    for e in ev:
        for n in e['l']: by.setdefault(n['s'], []).append(e['T'])
    for s, ts in by.items():
        d = np.diff(ts); k = 0
        while k < len(d):
            j = k
            while j < len(d) and d[j] < 1.2 * med and (j == k or .5 < d[j] / d[j - 1] < 2): j += 1
            if j - k >= 3: rep.append((id, d[k:j] / d[k:j].mean()))
            k = max(j, k + 1)
    print(id, len(N), 'notes, median gap', round(med, 3), flush=True)
json.dump(dict(grace=grace, ritard=ritard, pairs=pairs, ratios=ratios, runs=[(a, list(b), c) for a, b, c in runs], pause=pause, rep=[(a, list(b)) for a, b in rep]), open('timing.json', 'w'))
P = np.array([p[2] for p in pairs]) * 1000; O = np.array([p[1] for p in pairs]); SD = np.array([p[3] for p in pairs])
print('\npairs', len(P), '| octave', (O == 12).sum())
for nm, s in (('octave', O == 12), ('neighbours', (O != 12) & (SD == 1)), ('other', (O != 12) & (SD > 1))):
    v = P[s]; w = np.array([p[4] for p in pairs])[s] * 1000; print(f'   nearer string (higher number) later in {np.mean(w > 2):.0%}, earlier in {np.mean(w < -2):.0%}'); print(f' {nm:7} n {len(v)}  high string later by median {np.median(v):+.1f} ms, |gap| median {np.median(abs(v)):.1f}, under 5 ms {np.mean(abs(v) < 5):.0%}, over 20 ms {np.mean(abs(v) > 20):.0%}, low first {np.mean(v > 2):.0%}, high first {np.mean(v < -2):.0%}')
R = np.array([r for _, r in ratios]); h, b = np.histogram(R, 20, (0, 1)); print('\nshare of the first of two gaps:', ' '.join(f'{b[i]:.2f}:{h[i]}' for i in range(20)))
for nm, c in (('1:1', .5), ('2:1', 2 / 3), ('1:2', 1 / 3), ('3:1', .75), ('1:3', .25)): print(f'  near {nm} (+-0.03): {np.mean(abs(R - c) < .03):.0%}')
for L in (2, 3, 4, 5):
    A = np.array([r for _, r, _ in runs if len(r) == L])
    if len(A): print(f'run of {L+1} quick notes, n {len(A)}: gaps relative to their mean', A.mean(0).round(2), '+-', (A.std(0) / len(A) ** .5).round(2))
for k in ('same', 'next', 'jump'):
    G = np.array([g for _, g, w in grace if w == k]) * 1000
    if len(G): print(f'quick note just before a longer one, {k} string: n {len(G)}, median {np.median(G):.0f} ms, quartiles', np.percentile(G, [25, 75]).round())
Rt = np.array([r for _, r, _ in ritard]); B = np.array(base); print('before a pause (>2.5x the usual gap), the last three gaps / usual:', Rt.mean(0).round(2), 'n', len(Rt), '| anywhere else', B.mean(0).round(2))
Q = np.array([p for _, p in pause]); print('gap relative to the median of its piece: share over 2x', f'{np.mean(Q > 2):.0%}', 'over 3x', f'{np.mean(Q > 3):.0%}', 'over 5x', f'{np.mean(Q > 5):.0%}')
for L in (3, 4, 5, 6):
    A = np.array([r[:L] for _, r in rep if len(r) >= L])
    if len(A) > 3: print(f'same string {L+1} times, n {len(A)}:', A.mean(0).round(2))
