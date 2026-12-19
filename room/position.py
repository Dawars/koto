"""Two checks on the tatami room: does the place read from the picture beat a wrong place, and can the echo really die as fast as heard?"""
import sys; sys.path[:0] = ['../room', '.']; from validate import *
LIMIT = {1000: .96, 2000: .77, 4000: .52, 8000: .38}                          # steepest falls heard in this recording (echo.py): the echo must be at least this quick
if __name__ == '__main__':
    q = [dict(step=s, f0=293.665*2**(s/12)) for s in STEP]; y0 = sim(q, SHARED, secs=.58); N_ = prep(['qSYQPFxqDBw']); T = {}; e0 = error(N_, features(y0, q, None)); print('no room', e0.mean().round(2))
    for W, D, H in ((2.7, 2.7, 2.4), (2.7, 3.6, 2.4), (3.6, 3.6, 2.4), (3.6, 5.4, 2.4)):
        for sc in (1, 1.5, 2, 3):
            h = room_ir(W, D, H, SRC, MIC, scale=sc); r = {f: rt(h, f) for f in LIMIT}; a = error(N_, features(y0, q, h))
            dx, dy = W/2-(SRC[0]+MIC[0])/2, D/2-(SRC[1]+MIC[1])/2; b = error(N_, features(y0, q, room_ir(W, D, H, (SRC[0]+dx, SRC[1]+dy, .2), (MIC[0]+dx, MIC[1]+dy, .9), scale=sc))); c = error(N_, features(y0, q, room_ir(W, D, H, (SRC[0], SRC[1], .2), (MIC[0], MIC[1], .9), scale=sc, seed=5)))
            T[W, D, sc] = (a, b, c); print(f'{W}x{D} soft x{sc}: in the corner {a.mean():.2f} (other echo signs {c.mean():.2f}), moved to the middle {b.mean():.2f} | echo time', ' '.join(f'{f}:{v:.2f}' for f, v in r.items()), '| too slow at' if any(r[f] > 1.1*LIMIT[f] for f in r) else '| quick enough', [f for f in r if r[f] > 1.1*LIMIT[f]])
    d = np.mean([b-(a+c)/2 for a, b, c in T.values()], 0); rng = np.random.default_rng(0); bs = [d[rng.integers(0, len(d), len(d))].mean() for _ in range(4000)]; print(f'corner better than middle by {d.mean():.2f} dB ({np.percentile(bs, 5):.2f} to {np.percentile(bs, 95):.2f}), averaged over all rooms')
