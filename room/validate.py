"""Which room makes the simulated koto most like the real recording? The pictured corner is fixed; unseen walls, ceiling and softness vary."""
import sys; sys.path[:0] = ['../room', '.']; from fit_each import *; from ism import *; from scipy.signal import fftconvolve; import warnings; warnings.simplefilter('ignore')
SRC, MIC = (1.0, .95, .2), (.52, 2.14, .9)
def features(y0, q, h):
    E = {}
    for y, n in zip(y0, q):
        z = y if h is None else y+np.column_stack([fftconvolve(y[:, c], h)[:len(y)] for c in (0, 1)]); m = y.mean(1); t0 = .045+np.argmax(np.abs(m[2160:5040]) > .12*np.abs(m[2160:5040]).max())/FS; E[n['step']] = bandsonly(z, t0)
    return E
def error(N_, E):                                                              # per note, gentle microphone tone removed
    D = np.array([n['F']-E[n['step']] for n in N_]); D -= np.nanmedian(D, axis=(1, 2), keepdims=True); tone = np.zeros(3)
    for _ in range(3): R = np.clip(D-BASIS@tone, -15, 15)+BASIS@tone; ok = np.isfinite(R); A = BASIS[np.nonzero(ok)[2]]; tone = np.linalg.solve(A.T@A+PRIOR*len(N_), A.T@R[ok])
    R = D-BASIS@tone; R -= np.nanmedian(R, axis=(1, 2), keepdims=True); return np.sqrt(np.nanmean(np.clip(R, -15, 15)**2, axis=(1, 2)))
if __name__ == '__main__':
    q = [dict(step=s, f0=293.665*2**(s/12)) for s in STEP]; y0 = sim(q, SHARED, secs=.58); rooms = {'no room': None, 'old general room': ROOM[:, 0]*.55}
    for W, D, H, nm in ((1.9, 2.7, 2.3, '2 mats'), (2.7, 2.7, 2.4, '4.5 mats'), (2.7, 3.6, 2.4, '6 mats'), (3.6, 3.6, 2.4, '8 mats'), (3.6, 5.4, 2.5, '12 mats'), (6, 9, 3, 'class room'), (12, 18, 6, 'hall')):
        for sc in (1, 2, 4): rooms[f'{nm} {W}x{D}x{H} softness x{sc}'] = room_ir(W, D, H, SRC, MIC, scale=sc)
    Fs = {k: features(y0, q, h) for k, h in rooms.items()}; rng = np.random.default_rng(0)
    for rec in ('qSYQPFxqDBw', 'Juq8Wq57ALQ', 'QFbX-8CKY3Y', 'wAU3iHjaMIY', 'TMJA-cwsvxU'):
        N_ = prep([rec]); e = {k: error(N_, F) for k, F in Fs.items()}; o = sorted(e, key=lambda k: e[k].mean()); best = e[o[0]]; print(f'\n{rec}, {len(N_)} notes'); 
        for k in o[:6]+[k for k in ('no room', 'old general room', 'hall 12x18x6 softness x1') if k not in o[:6]]:
            d = e[k]-best; bs = np.array([d[rng.integers(0, len(d), len(d))].mean() for _ in range(2000)]); print(f'  {e[k].mean():.2f} dB  {k:38s} worse than best by {d.mean():.2f} ({np.percentile(bs, 5):.2f} to {np.percentile(bs, 95):.2f})')
