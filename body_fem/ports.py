"""How each resonance moves the string groove of a bridge standing at 62 places under each string: up-down and sideways, the bridge rocking on its two feet.
python ports.py recomputes this for the saved resonances after a change of the bridge shape (ji.py), keeping their computed sound."""
import numpy as np; from koto_fem import *; from versions import MODES
def ports(r, keep, xs, stand=None):
    from scipy.interpolate import CloughTocher2DInterpolator
    from ji import STAND, KIND_OF
    g, pr, bs, cs, pitch = r['g'], r['p'], r['bs'], r['cs'], .0175; stand = stand or [STAND[k] for k in KIND_OF]
    top = np.abs(bs.doflocs[2] - g['mapz'](bs.doflocs[0], bs.doflocs[1] / wide(pr, bs.doflocs[0]), np.full(bs.N, g['nz'] - 1.))) < 2e-3
    def motion(k):
        J = np.flatnonzero(top & (cs == k)); pts = bs.doflocs[:2, J].T * [1, 3]; u, i = np.unique(np.round(pts, 6), axis=0, return_index=True); tri = CloughTocher2DInterpolator(u, r['U'][J[i]][:, keep]); return lambda x, y: tri(np.column_stack([x, 3*y]))
    fz, fy = motion(2), motion(1); port = np.zeros((keep.sum(), 2, 13, len(xs)), np.float32)
    for s, (D, HJ) in enumerate(stand):
        y0 = (6 - s) * pitch; lim = .113; a, b = min(y0 + D/2, lim), max(y0 - D/2, -lim); A, B = np.full_like(xs, a), np.full_like(xs, b); za, zb, ya, yb = fz(xs, A), fz(xs, B), fy(xs, A), fy(xs, B); t = (y0 - b) / (a - b)
        port[:, 0, s] = (t * za + (1 - t) * zb).T; port[:, 1, s] = ((ya + yb)/2 - HJ * (za - zb) / (a - b)).T
    assert np.isfinite(port).all(); return port
if __name__ == '__main__':
    import sys; z = dict(np.load('modes.npz')); r = solve(nev=MODES.get(VERSION, (430, 420))[0], nair=MODES.get(VERSION, (430, 420))[1], hx=.03, ny=8, ncav=2, nsh=2); keep = r['f'] < 5000; assert np.allclose(r['f'][keep], z['f0'], rtol=1e-5); from places import mixed; mix = mixed(z, ports(r, keep, z['xs'])); turn = lambda p: np.concatenate([np.tensordot(mix.T, p[:len(z['mix'])], 1), p[len(z['mix']):]])
    old = turn(ports(r, keep, z['xs'], [(.05, .055)]*13 if 'old' in sys.argv else None)); K = len(z['f']); a, b = old.reshape(K, -1), z['port'].reshape(K, -1); c = (a*b).sum(1)/np.sqrt((a*a).sum(1)*(b*b).sum(1)); print('agreement with the saved shapes: worst', np.abs(c).min(), 'flipped', (c < 0).sum())
    if 'old' in sys.argv: assert np.abs(c).min() > .99
    new = turn(ports(r, keep, z['xs']))*np.sign(c)[:, None, None, None]; q = lambda p, i: np.sqrt((p[:, i]**2).mean()); print('size of motion, new/old: up', q(new, 0)/q(z['port'], 0), 'sideways', q(new, 1)/q(z['port'], 1)); z['port'] = new.astype(np.float32); np.savez('modes.npz', **z)
