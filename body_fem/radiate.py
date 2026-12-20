"""Sound radiated by each body mode: single-layer boundary elements on the outer surface, over a hard floor."""
import numpy as np, time
from scipy.spatial import cKDTree
from koto_fem import RHO_AIR, C_AIR
FLOOR = -.10; MICS = np.array([[.61, 1.5, 1.0], [1.21, 1.5, 1.0]])           # [A] koto 10 cm above the floor, listener 1.5 m in front

def surface(r):
    m, p = r['mesh'], r['p']; bf = m.boundary_facets(); V = m.p[:, m.facets[:, bf]]; c = V.mean(1)
    turns = [[0, 1, 2, 3], [0, 1, 3, 2], [0, 2, 1, 3]]; way = np.argmin([sum(np.linalg.norm(V[:, o[i]] - V[:, o[(i+1) % 4]], axis=0) for i in range(4)) for o in turns], 0); V = np.take_along_axis(V, np.array(turns)[way].T[None], 1)      # corners in running order, tile by tile
    a = V[:, 2] - V[:, 0]; b = V[:, 3] - V[:, 1]
    n = np.cross(a.T, b.T).T / 2; A = np.linalg.norm(n, axis=0); n /= A; e = m.f2t[0, bf]; out = c - m.p[:, m.t[:, e]].mean(1); n *= np.sign((n * out).sum(0)); hole = r['g']['air'][e]
    f = r['f']; N = len(f); w = np.zeros((len(bf), N)); bs, cs = r['bs'], r['cs']
    for k in range(3):
        J = np.flatnonzero(cs == k); d, q = cKDTree(bs.doflocs[:, J].T).query(c[:, ~hole].T); assert d.max() < 1e-6; w[~hole] += n[k, ~hole][:, None] * r['U'][J[q]]
    d, q = cKDTree(r['ba'].doflocs.T).query(c[:, hole].T); assert d.max() < 1e-6; w[hole] = -r['pr'][q] / (RHO_AIR * p['hole_delta'] * (2*np.pi*f)**2)
    V2 = V; g = (np.arange(4) + .5) / 4                                          # 4 x 4 points per face
    x = np.stack([(1-s)*(1-t)*V2[:, 0] + s*(1-t)*V2[:, 1] + s*t*V2[:, 2] + (1-s)*t*V2[:, 3] for s in g for t in g], 2)
    return c, n, A, w, hole, x

def greens(x, s, k, n=None):                                                  # monopole over a rigid floor; pressure per (j w rho q), and its normal derivative
    G = 0; D = 0
    for flip in (1, -1):
        s2 = s.copy(); s2[2] = s[2] if flip == 1 else 2*FLOOR - s[2]; d = x[:, :, None] - s2[:, None, :]; R = np.sqrt((d**2).sum(0)); g = np.exp(-1j*k*R) / (4*np.pi*R); G = G + g
        if n is not None: D = D - (1j*k + 1/R) * g * (d * n[:, :, None]).sum(0) / R
    return G, D

_h = np.arange(300) + .5; _ph = np.arccos(1 - _h/300); _th = np.pi*(1+5**.5)*_h; SKY = np.array([np.cos(_th)*np.sin(_ph), np.sin(_th)*np.sin(_ph), np.cos(_ph)])   # even points over the half space above the floor

def static_matrix(x, c, n, A, near=.12):
    """Average over face i of the normal flow from unit source density on face j (k = 0). Sub-points where faces are close; diagonal set so each source's total outflow is exact."""
    N = len(A); D = np.zeros((N, N)); tree = cKDTree(c.T); dx = c[:, :, None] - c[:, None, :]; R = np.sqrt((dx**2).sum(0)); np.fill_diagonal(R, 1); D = (dx * n[:, :, None]).sum(0) / (4*np.pi*R**3) * A
    for i, js in enumerate(tree.query_ball_point(c.T, near)):
        js = np.array([j for j in js if j != i]); d = x[:, i, :, None, None] - x[:, js][:, None]; R = np.sqrt((d**2).sum(0)); D[i, js] = ((d * n[:, i, None, None, None]).sum(0) / (4*np.pi*R**3)).mean((0, 2)) * A[js]
    np.fill_diagonal(D, 0); np.fill_diagonal(D, (A - A @ D) / A); return D

S = {}
def init(c, n, A, D): S.update(c=c, n=n, A=A, D=D); d = c[:, :, None] - c[:, None, :]; R = np.sqrt((d**2).sum(0)); np.fill_diagonal(R, 1); S['R'] = R; S['cos'] = (d * n[:, :, None]).sum(0) / R
def one(a):
    w, fi = a; c, n, A, D, R, cs = (S[q] for q in ('c', 'n', 'A', 'D', 'R', 'cos')); om = 2*np.pi*fi; k = om/C_AIR; o = np.array([.91, 0, .05]); r0 = np.linalg.norm(MICS - o, axis=1).mean()
    im = c.copy(); im[2] = 2*FLOOR - c[2]; B = D + (((1 + 1j*k*R) * np.exp(-1j*k*R) - 1) / (4*np.pi*R**2) * cs - 0) * A
    d = c[:, :, None] - im[:, None, :]; Ri = np.sqrt((d**2).sum(0)); B = B + (1j*k + 1/Ri) * np.exp(-1j*k*Ri) / (4*np.pi*Ri) * (d * n[:, :, None]).sum(0) / Ri * A
    q = np.linalg.solve(B, w.astype(complex)) * A
    far = 1j*om*RHO_AIR * (greens(np.array([[.91], [0], [FLOOR]]) + 40 * SKY, c, k)[0] @ q); P = np.mean(np.abs(far)**2) / (2*RHO_AIR*C_AIR) * 2*np.pi*40**2
    return 1j*om*RHO_AIR * (greens(MICS.T, c, k)[0] @ q) * np.exp(1j*k*r0), 2*P/om

def radiate(c, n, A, w, f, x, procs=8, say=print):
    from multiprocessing import get_context; D = static_matrix(x, c, n, A)
    with get_context('spawn').Pool(procs, init, (c, n, A, D)) as pool:
        out = []
        for i, o in enumerate(pool.imap(one, [(w[:, i], f[i]) for i in range(len(f))])):
            out.append(o)
            if i % 60 == 0: say(f'  mode {i} {f[i]:.0f} Hz')
    H, eta = zip(*out); return np.array(H).T, np.array(eta)

if __name__ == '__main__':                                                    # known answers: pulsating and shaking sphere, no floor
    from skfem import MeshHex
    m = MeshHex.init_tensor(*[np.linspace(-1, 1, 13)]*3); p = m.p; a = .1; big = np.abs(p).max(0); X = np.where(big > 0, p / np.maximum(np.linalg.norm(p, axis=0), 1e-12) * big, 0) * a; m = MeshHex(X, m.t); bf = m.boundary_facets(); V = m.p[:, m.facets[:, bf]]
    V = V[:, [0, 1, 3, 2]] if np.linalg.norm(V[:, 0] + V[:, 2] - V[:, 1] - V[:, 3], axis=0).max() > .01 else V; c = V.mean(1); n = np.cross((V[:, 2] - V[:, 0]).T, (V[:, 3] - V[:, 1]).T).T / 2; A = np.linalg.norm(n, axis=0); n = n / A * np.sign((n * c).sum(0)); g = (np.arange(4) + .5) / 4
    x = np.stack([(1-s)*(1-t)*V[:, 0] + s*(1-t)*V[:, 1] + s*t*V[:, 2] + (1-s)*t*V[:, 3] for s in g for t in g], 2); off = np.array([.91, 0, 2.])[:, None]; FLOOR = -1e4; init(c + off, n, A, static_matrix(x, c, n, A)); d = MICS[0] - off[:, 0]; r = np.linalg.norm(d)
    for f in (50., 100., 500., 1000.):
        k = 2*np.pi*f/C_AIR; z = 1j*k*a; mono = RHO_AIR*C_AIR*k*a/np.sqrt(1+(k*a)**2)*a/r; dip = abs(RHO_AIR*C_AIR * k*a * (k*a)*a/r * (1 + 1/(1j*k*r)) / (2 + 2*z + z*z)) * abs(d[2]) / r
        print(f, 'pulsating', round(abs(one((np.ones(len(A)), f))[0][0]) / mono, 4), 'shaking', round(abs(one((n[2], f))[0][0]) / dip, 4))
