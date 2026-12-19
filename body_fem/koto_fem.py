"""Whole-koto body: 3-D orthotropic solid + air cavity + soundholes. Quadratic bricks, modes up to fmax.
Evidence tags: [P] published for koto/paulownia, [B] borrowed, [A] assumed. Sources: research_notes/.../koto_acoustics.md"""
import sys, time, numpy as np, scipy.sparse as sp
from scipy.linalg import cholesky_banded, cho_solve_banded, eigh
from scipy.sparse.linalg import eigsh, LinearOperator
from scipy.spatial import cKDTree
from skfem import MeshHex, Basis, FacetBasis, ElementHex2, ElementVector, BilinearForm, asm
from skfem.helpers import dot, grad

RHO_AIR, C_AIR = 1.2, 343.0
P = dict(
    length=1.82, width=.25, height=.085, height_end=.062,   # [P] Ando/CT sections; end height [A]
    side_h=.045, side=.015, back=.010,                      # [P] CT slices
    crown=.032, shoulder=.78,                               # [P] 27-38 mm at the crown, thinner shoulders
    bow=.025,                                               # [P] about 2.4-2.8 cm (Ando drawing)
    braces=(.167, .515, .863, 1.211, 1.559), brace_t=.030,  # [P] 34.8 cm pitch, 3 cm thick (Ando drawing)
    brace_open=.5,                                          # [A] open fraction of the brace width
    end=.035,                                               # [P] 4.2 and 1.2 cm end wood, averaged
    holes=((.06, .16), (1.66, 1.76)), hole_w=.09,         # [P] near each end, ~9x12 cm (10 here); exact position [A]
    hole_delta=.037,                                        # [A] extra air length outside each hole, set with end_share to meet 85/100 Hz
    end_share=.2,                                           # [A] share of the fittings' weight at the ends; the rest is spread over the body
    rho=260., mass=6.6,                                     # [P] Yoshikawa 2008; Kita & Seo 2026
    EL=7.3e9, ER=.437e9, ET=.189e9, GLR=.819e9, GLT=.649e9, GRT=.068e9, nLR=.34, nLT=.52, nRT=.56,   # [P] EL Yoshikawa; rest Coaldrake 2012 "provisional"
    tL=.0072, tT=.020,                                      # [P] Minato 2005 along the grain; [B] across and in shear
)

def stiffness(p, loss=False, axes='LTR'):
    """6x6 stiffness in (x,y,z), Voigt xx yy zz yz xz xy. axes: which grain direction lies along x,y,z."""
    c = (lambda v, t: v * (1 + 1j * t)) if loss else (lambda v, t: v)
    E = dict(L=c(p['EL'], p['tL']), R=c(p['ER'], p['tT']), T=c(p['ET'], p['tT']))
    G = {frozenset('LR'): c(p['GLR'], p['tT']), frozenset('LT'): c(p['GLT'], p['tT']), frozenset('RT'): c(p['GRT'], p['tT'])}
    nu = {('L','R'): p['nLR'], ('L','T'): p['nLT'], ('R','T'): p['nRT']}
    S = np.zeros((6, 6), complex if loss else float)
    for i, a in enumerate(axes):
        S[i, i] = 1 / E[a]
        for j, b in enumerate(axes):
            if i != j: S[i, j] = -(nu[a, b] / E[a].real if (a, b) in nu else nu[b, a] / E[b].real)
    for k, (i, j) in ((3, (1, 2)), (4, (0, 2)), (5, (0, 1))): S[k, k] = 1 / G[frozenset((axes[i], axes[j]))]
    return np.linalg.inv(S)

def build(p, hx=.035, ny=8, ncav=2, nsh=2):
    L, W = p['length'], p['width']; bt = p['brace_t']
    marks = sorted({0, L, p['end'], L - p['end'], *[b - bt/2 for b in p['braces']], *[b + bt/2 for b in p['braces']], *[v for h in p['holes'] for v in h]})
    xs = np.unique(np.round(np.concatenate([np.linspace(a, b, max(1, int(np.ceil((b - a) / hx - .2))) + 1) for a, b in zip(marks[:-1], marks[1:])]), 9))
    wi = W/2 - p['side']; hw = p['hole_w']/2
    yi = np.concatenate([np.linspace(-wi, -hw, max(1, ny//4) + 1), np.linspace(-hw, hw, ny//2 + 1)[1:], np.linspace(hw, wi, max(1, ny//4) + 1)[1:]])
    ys = np.concatenate([[-W/2], yi, [W/2]]); zs = np.arange(1 + ncav + nsh + 1.)           # z is a layer index until mapped
    m = MeshHex.init_tensor(xs, ys, zs); X = m.p.copy(); mid = X[:, m.t].mean(1)
    def mapz(x, y, lay):
        u = 2*x/L - 1; H = p['height'] - (p['height'] - p['height_end']) * u**2; v = np.clip(np.abs(2*y/W), 0, 1)
        hs = p['side_h'] * H / p['height']; top = hs + (H - hs) * (1 - v**2); t = p['crown'] * (H / p['height'])**.5 * (1 - (1 - p['shoulder']) * v); ct = np.maximum(top - t, p['back'] + .004)
        z = np.where(lay <= 1, lay * p['back'], np.where(lay <= 1 + ncav, p['back'] + (lay - 1) / ncav * (ct - p['back']), ct + (lay - 1 - ncav) / nsh * (top - ct)))
        return z + p['bow'] * (1 - u**2)
    X[2] = mapz(X[0], X[1], X[2]); X[1] = X[1] * np.interp(X[0], [0, 1.1, L], [.935, 1.0, .965])          # [P] widths 23.0 / 25.4 / 24.9 cm, rescaled
    x, y, lay = mid; inside = (np.abs(y) < wi) & (x > p['end']) & (x < L - p['end'])
    cav = inside & (lay > 1) & (lay < 1 + ncav); brace = np.zeros_like(cav)
    for b in p['braces']: brace |= cav & (np.abs(x - b) < bt/2) & (np.abs(y) > wi * p['brace_open'])
    hole = np.zeros_like(cav)
    for a, b in p['holes']: hole |= (lay < 1) & (x > a) & (x < b) & (np.abs(y) < hw)
    air = (cav & ~brace) | hole; ends = (x < p['end']) | (x > L - p['end'])
    return MeshHex(X, m.t), dict(air=air, brace=brace, hole=hole, ends=ends, xs=xs, ys=ys, mapz=mapz, nz=len(zs))

@BilinearForm
def el(u, v, w):
    g, h = grad(u), grad(v); e = [g[0,0], g[1,1], g[2,2], g[1,2]+g[2,1], g[0,2]+g[2,0], g[0,1]+g[1,0]]; f = [h[0,0], h[1,1], h[2,2], h[1,2]+h[2,1], h[0,2]+h[2,0], h[0,1]+h[1,0]]
    D = w.D; return sum(D[i,j] * e[j] * f[i] for i in range(6) for j in range(6) if D[i,j] != 0)
mass = BilinearForm(lambda u, v, w: w.rho * dot(u, v)); lap = BilinearForm(lambda p, q, w: dot(grad(p), grad(q))); sm = BilinearForm(lambda p, q, w: p * q)
press = BilinearForm(lambda p, v, w: dot(v, w.n) * p)          # trial p, test v

def modes_banded(K, M, locs, nev, sig):
    """Lowest modes of a long slender body: sort nodes along x, factor K + sig*M as a band matrix."""
    o = np.lexsort((locs[2], locs[1], np.round(locs[0], 7))); K, M = K.tocsr()[o][:, o], M.tocsr()[o][:, o]; A = sp.tril(K + sig * M).tocoo(); b = int((A.row - A.col).max())
    ab = np.zeros((b + 1, K.shape[0])); ab[A.row - A.col, A.col] = A.data; c = cholesky_banded(ab, lower=True, overwrite_ab=True, check_finite=False)
    op = LinearOperator(K.shape, matvec=lambda v: cho_solve_banded((c, True), v, check_finite=False), dtype=float)
    w, V = eigsh(K, k=nev, M=M, sigma=-sig, OPinv=op, which='LM', tol=1e-7); i = np.argsort(w); U = np.empty_like(V); U[o] = V[:, i]; return w[i], U

def solve(p=P, nev=220, nair=90, verbose=True, **mesh):
    t0 = time.time(); say = (lambda *a: print(f'[{time.time()-t0:5.0f}s]', *a, flush=True)) if verbose else (lambda *a: None)
    m, g = build(p, **mesh); sol = ~g['air']; ms = m.restrict(np.flatnonzero(sol)); ma = m.restrict(np.flatnonzero(g['air'])); es, ea = ElementVector(ElementHex2()), ElementHex2()
    bs = Basis(ms, es, intorder=4); ba = Basis(ma, ea, intorder=4); lab = {k: g[k][sol] for k in ('brace', 'ends')}
    Kr = Ki = 0
    for sel, ax in ((~lab['brace'], 'LTR'), (lab['brace'], 'RLT')):                           # braces: grain across the koto
        b = bs.with_elements(np.flatnonzero(sel)); D = stiffness(p, True, ax); Kr = Kr + asm(el, b, D=D.real); Ki = Ki + asm(el, b, D=D.imag)
    vol = sm.assemble(Basis(ms, ElementHex2(), intorder=4)); wood = p['rho'] * vol.sum(); vend = sm.assemble(Basis(ms, ElementHex2(), intorder=4, elements=np.flatnonzero(lab['ends']))).sum()
    extra = p['mass'] - wood; rho = p['rho'] + extra * (np.where(lab['ends'], p['end_share'] / vend, 0) + (1 - p['end_share']) / vol.sum())
    M = asm(mass, bs, rho=np.repeat(rho[:, None], bs.X.shape[-1], 1)); say('solid', bs.N, 'dofs, wood', round(wood, 2), 'kg, added at the ends', round(extra, 2), 'kg')
    w2, U = modes_banded(Kr, M, bs.doflocs, nev + 6, (2*np.pi*40)**2); w2, U = w2[6:], U[:, 6:]; say('structure alone', np.sqrt(w2[:14])/2/np.pi, '... top', np.sqrt(w2[-1])/2/np.pi)
    # air inside, with the outside air at the holes as a lumped mass
    zmin = p['bow'] * (1 - (2*ma.p[0]/p['length'] - 1)**2); bf = ma.boundary_facets(); hf = bf[np.all(np.abs(ma.p[2] - zmin)[ma.facets[:, bf]] < 1e-9, 0)]; wf = np.setdiff1d(bf, hf)
    fh = FacetBasis(ma, ea, facets=hf, intorder=4); Ka = (asm(lap, ba) + asm(sm, fh) / p['hole_delta']) / RHO_AIR; Ma = asm(sm, ba) / (RHO_AIR * C_AIR**2)
    a2, R = modes_banded(Ka, Ma, ba.doflocs, nair, (2*np.pi*40)**2); say('air alone', np.sqrt(a2[:6])/2/np.pi)
    S = asm(press, FacetBasis(ma, ea, facets=wf, intorder=4), FacetBasis(ma, es, facets=wf, intorder=4)); bav = Basis(ma, es, intorder=1)
    tree = cKDTree(bs.doflocs[:, ::3].T) if np.allclose(bs.doflocs[:, 0], bs.doflocs[:, 1]) else None
    comp = lambda N, b: np.concatenate([np.broadcast_to(np.arange(3), (n // 3, 3)).ravel() for n in (b.nodal_dofs.size, b.edge_dofs.size, b.facet_dofs.size, b.interior_dofs.size)])
    cs = np.empty(bs.N, int); ca = np.empty(bav.N, int)
    for b, c in ((bs, cs), (bav, ca)):
        for d in (b.nodal_dofs, b.edge_dofs, b.facet_dofs, b.interior_dofs):
            for k in range(3): c[d[k]] = k
    Cp = np.zeros((U.shape[1], R.shape[1])); Sr = S.tocsr() @ R
    for k in range(3):
        I, J = np.flatnonzero(ca == k), np.flatnonzero(cs == k); d, q = cKDTree(bs.doflocs[:, J].T).query(bav.doflocs[:, I].T); ok = d < 1e-8; Cp += U[J[q[ok]]].T @ Sr[I[ok]]
    ra = np.sqrt(np.maximum(a2, 0)); n = len(w2); A = np.block([[np.diag(w2) + Cp @ Cp.T, -Cp * ra], [-(Cp * ra).T, np.diag(a2)]]); lam, Q = eigh(A); om = np.sqrt(np.abs(lam))
    Uc = U @ Q[:n]; pr = R @ (ra[:, None] * Q[n:] - Cp.T @ Q[:n]); air = (Q[n:]**2).sum(0)
    eta = np.einsum('ij,ij->j', Uc, Ki @ Uc) / lam; say('coupled', [(round(f), f'{a:.2f}') for f, a in zip(om[:16]/2/np.pi, air[:16])])
    return dict(p=p, mesh=m, g=g, ms=ms, ma=ma, bs=bs, ba=ba, cs=cs, U=Uc, pr=pr, f=om/2/np.pi, air=air, eta=eta, hole_facets=hf, f_dry=np.sqrt(w2)/2/np.pi, f_air=np.sqrt(np.abs(a2))/2/np.pi, wood=wood)

if __name__ == '__main__':
    np.set_printoptions(precision=1, suppress=True, linewidth=180)
    r = solve(nev=60, nair=30)
