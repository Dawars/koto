"""Distance between a rendering and the recording: level in 14 frequency bands, from 10 ms before to 320 ms after each of the 26 notes."""
import sys; from common import *
EDGE = np.array([80, 160, 250, 355, 500, 710, 1000, 1410, 2000, 2800, 4000, 5600, 8000, 11300, 16000.]); DT = np.array([-.012, -.004, .004, .012, .022, .035, .05, .07, .1, .14, .19, .25, .32]); N = 1024
_f = np.fft.rfftfreq(4096, 1/FS); BM = np.array([(_f >= a) & (_f < b) for a, b in zip(EDGE[:-1], EDGE[1:])], float); BM /= 1
NEXT = [NOTES[i+1][1] - t if i < 25 else 1.2 for i, (s, t) in enumerate(NOTES)]; VALID = np.array([[d < nx - .03 for d in DT] for nx in NEXT])
def features(x):
    out = np.empty((26, len(DT), len(BM)))
    for i, (s, t) in enumerate(NOTES): 
        a = ((t + DT) * FS).astype(int); seg = np.stack([x[q - N//2:q + N//2] for q in a]) * np.hanning(N)[None, :, None]; out[i] = ((np.abs(np.fft.rfft(seg, 4096, axis=1))**2).mean(2)) @ BM.T
    return 10*np.log10(out + 1e-9)
REAL = features(ref())
def score(x, lam=.35, detail=False):
    F = features(x); w = VALID[:, :, None] * np.ones(len(BM)); gain = ((REAL - F) * w * (REAL > REAL.max() - 45)).sum() / (w * (REAL > REAL.max() - 45)).sum(); floor = REAL.max() - 62
    d = np.maximum(REAL, floor) - np.maximum(F + gain, floor); eq = (d * w).sum((0, 1)) / w.sum((0, 1)) / (1 + lam); r = d - eq; e = np.sqrt((r**2 * w).sum() / w.sum()); pen = np.sqrt(np.mean(eq**2) * lam); tot = np.hypot(e, pen)
    if not detail: return tot
    print(f'total {tot:.2f} dB, after tone control {e:.2f} dB; gain {gain:.1f}\n  bands Hz ', EDGE[:-1].astype(int), '\n  real-sim ', eq.round(0).astype(int)); print('  by time after onset (ms, real-sim mean over bands 1-2.8k | 4-16k)', [(int(1000*DT[j]), round(np.average(r[:, j, 6:9], weights=w[:, j, 6:9]), 1), round(np.average(r[:, j, 10:], weights=w[:, j, 10:]), 1)) for j in range(len(DT)) if w[:, j].sum()]); return tot
