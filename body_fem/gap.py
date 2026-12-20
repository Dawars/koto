"""How hard it is for air to leave a sound hole when a floor or desk is close below: slow flow around the koto's underside, its strips and the floor, in small cubes.
Result: inertance (1/m) outside the hole, whose change against the free koto shifts the air tones (places.py). python gap.py"""
import numpy as np, scipy.sparse as sp; from scipy.sparse.linalg import cg; from koto_fem import P, HOLES, wide
LEGS, STRIPS = .080, .017                                                       # [A] legs under the right end, from video pictures; [P] strips under the left end 1.7 cm high, 1.1 cm wide, 24 cm long
under = lambda x: P['bow'] * (1 - (2 * x / P['length'] - 1)**2)
floor = lambda x: -(LEGS + (STRIPS - LEGS) * x / P['length'])                   # height of the floor below the koto, which stands on its legs and strips
def steps(lo, a, b, hi, h, grow=1.18):
    v = list(np.linspace(a, b, int(round((b - a) / h)) + 1)); s = h
    while v[0] > lo: s = min(s * grow, .06); v.insert(0, v[0] - s)
    s = h
    while v[-1] < hi: s = min(s * grow, .06); v.append(v[-1] + s)
    return np.array(v)
def inertance(hole, ground=None, h=.004, R=.7):
    a, b, w, o = HOLES[hole]; u, v = np.array(o).T; L = P['length']; m = (a + b) / 2; z0 = float(under(m))
    X = steps(m - R, a - .02, b + .02, m + R, h); Y = steps(0, 0, w + .01, R, h); Z = np.arange(-.12, .0301, h / 2) if ground else steps(-R, -.04, .03, .4, h); Z = np.concatenate([Z, steps(.03, .03, .031, .4, h)[2:]]) if ground else Z
    x, y, z = (np.diff(q) / 2 + q[:-1] for q in (X, Y, Z)); gx, gy, gz = np.meshgrid(x, y, z, indexing='ij'); half = P['width'] / 2 * wide(P, gx); on = (gx > 0) & (gx < L)
    wall = on & (gy < half) & (gz > under(gx)) & (gz < under(gx) + .08) | on & (gx > L - .24) & (gy < half) & (gy > half - .0115) & (gz <= under(gx)) & (gz > under(gx) - STRIPS)
    if ground: wall |= gz < ground(gx)
    free = ~wall; n = -np.ones(free.shape, int); n[free] = np.arange(free.sum()); N = free.sum(); d = [np.diff(q) for q in (X, Y, Z)]; r, c, g = [], [], []; far = np.zeros(N)
    for k in range(3):                                                          # flow between neighbouring cubes; open outer sides are far away, at rest
        A = np.ones(free.shape) * np.prod(np.meshgrid(*[d[j] if j != k else np.ones_like(d[j]) for j in range(3)], indexing='ij'), 0); q = np.moveaxis(n, k, 0); A = np.moveaxis(A, k, 0); D = d[k]; i, j = q[:-1], q[1:]; ok = (i >= 0) & (j >= 0); G = A[:-1] / ((D[:-1] + D[1:]) / 2)[:, None, None]; r.append(i[ok]); c.append(j[ok]); g.append(G[ok])
        for e in ((0, -1) if k != 1 else (-1,)): s = q[e]; np.add.at(far, s[s >= 0], (A[e] / (D[e] / 2))[s >= 0])
    r, c, g = map(np.concatenate, (r, c, g)); K = sp.coo_matrix((np.r_[-g, -g], (np.r_[r, c], np.r_[c, r])), (N, N)).tocsr(); K = K + sp.diags(far - np.asarray(K.sum(1)).ravel())
    s = (gx - a) / (b - a); mouth = (s > 0) & (s < 1) & (gy < w * np.interp(s, u, v)) & free; top = mouth & np.concatenate([wall[:, :, 1:], np.zeros_like(wall[:, :, :1])], 2) & (gz > under(gx) - .02); area = (d[0][:, None, None] * d[1][None, :, None] * np.ones(free.shape))
    f = np.zeros(N); f[n[top]] = area[top] / area[top].sum(); p, info = cg(K, f, rtol=1e-7, M=sp.diags(1 / K.diagonal()), maxiter=20000); assert info == 0; return float(f @ p) / 2, 2 * area[top].sum()      # half the koto was used: the whole has twice the flow
if __name__ == '__main__':
    for h in HOLES:
        (i0, A), (i1, _) = inertance(h), inertance(h, floor); print(f'{h}: opening {A*1e4:.0f} cm2, gap {(under(sum(HOLES[h][:2])/2)-floor(sum(HOLES[h][:2])/2))*100:.1f} cm | extra air length outside: free {i0*A*100:.1f} cm, over the floor {i1*A*100:.1f} cm | inertance {i0:.2f} -> {i1:.2f} per m', flush=True)
