"""Features of lone notes: 14 bands x 12 moments, and level + decay of the first 10 partials. Loudness removed."""
import json; from common import *; from notes import part
EDGE = np.array([110, 220, 355, 500, 710, 1000, 1410, 2000, 2800, 4000, 5600, 8000, 11300, 16000.]); DT = np.array([.002, .008, .016, .028, .045, .07, .1, .15, .22, .32, .45, .65]); N = 768
_f = np.fft.rfftfreq(4096, 1/FS); BM = np.array([(_f >= a) & (_f < b) for a, b in zip(EDGE[:-1], EDGE[1:])], float); W1 = np.hanning(N)
def onset(m, t):                                                               # exact start: first sample above 8% of the early peak
    a = int((t-.02)*FS); s = np.abs(m[a:a+int(.06*FS)]); return (a + np.argmax(s > .12*s.max()))/FS
def feat(x, t0, f0, room):
    m = x if x.ndim == 2 else x[:, None]; F = np.full((len(DT), len(EDGE)-1), np.nan)
    for j, d in enumerate(DT):
        if d > room-.03: break
        a = int((t0+d)*FS)-N//2+200; s = m[a:a+N]
        if len(s) == N: F[j] = 10*np.log10(((np.abs(np.fft.rfft(s*W1[:, None], 4096, axis=0))**2).mean(1)) @ BM.T + 1e-12)
    mm = m.mean(1); lv, dc = np.full(10, np.nan), np.full(10, np.nan); T = .07; end = min(room-.08, .5); ts = np.arange(.03, end, .02)
    for n in range(1, 11):
        f = part(f0, n)
        if f > 9000: break
        g, _ = peak(mm, f, t0+.03, .12, 18); v = dB([amp(mm, g, t0+d, T) for d in ts]); lv[n-1] = v[0]; k = max(4, int((v > v.max()-32).sum()))
        if len(v) >= 6: dc[n-1] = -np.polyfit(ts[:k], v[:k], 1)[0]
    return F, lv, dc
def load(stems=None, per=4):
    A = json.load(open('notes.json')); out = []; STEP = np.array([0,-7,-5,-4,1,5,7,8,12,13,17,19])
    for stem, q in A.items():
        if stems and stem not in stems: continue
        x, _ = sf.read(ROOT/'reference'/f'{stem}.wav'); m = x.mean(1); cnt = {}; fl = features_floor(x)
        for n in sorted(q, key=lambda n: -n['room']*n['harm']):
            st = 12*np.log2(n['f0']/293.665); near = STEP[np.argmin(abs(STEP-st))]
            if abs(st-near) > .35 or cnt.get(near, 0) >= per: continue
            cnt[near] = cnt.get(near, 0)+1; t0 = onset(m, n['t']); F, lv, dc = feat(x, t0, n['f0'], n['room']); out.append(dict(rec=stem, step=int(near), f0=n['f0'], t=t0, room=n['room'], F=np.where(F > fl+6, F, np.nan), low=F <= fl+6, lv=lv, dc=dc))
    return out
def features_floor(x):
    a = np.arange(0, len(x)-N, N); S = np.array([10*np.log10(((np.abs(np.fft.rfft(x[i:i+N]*W1[:, None], 4096, axis=0))**2).mean(1)) @ BM.T + 1e-12) for i in a[::2]]); return np.percentile(S[S.max(1) > -110], 6, axis=0)
