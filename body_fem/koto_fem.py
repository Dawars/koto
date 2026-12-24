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
    taper=((0, .72, 1.82), (.965, 1., .935)),               # [P] Ando 24.9 / 25.4 / 23.0 cm; the same in the archive's photo of the underside: narrowest at the tail
    braces=(.261, .609, .957, 1.305), brace_t=.030, brace_h=.017,   # [P] 4 bars 3 cm wide, 34.8 cm apart, counted from the tail (Ando drawing); 1.7 cm thick, lying on the back from side to side, the air passes above (Nogawa 2011, fig. 1)
    partition=(1.653, .012),                                # [P] board 16.7 cm from the tail that keeps the string ends out of the body; as low as the bars [A]
    ends=(.012, .042),                                      # [P] board at the head, block at the tail (Ando drawing)
    holes=('head', 'tail'), hole_delta=.037,                # HOLES below; extra air length outside each hole, set with end_share to meet 85/100 Hz: theory for this size 3.2-4.5 cm
    end_share=.2,                                           # [A] share of the fittings' weight at the ends; the rest is spread over the body
    head_x=.09,                                             # [A] from the player's end to the fixed bridge there, as headX in docs/koto-model.js; on Coaldrake's koto 10.9 cm
    walls=(), top_at=None, height_at=None,                  # full-height walls inside, as (x, thickness); thickness of the shell along the middle and height of the body, as (x, value) from a scan, instead of crown and height
    ridge=0., ridge_k=(.1, .1, .1), ridge_w=1/3, thin=0.,    # carved zigzag: depth, and the carved layer's share of solid wood's stiffness along, across, in shear, and weight (ridges.py); thin: wood taken off the inside evenly
    rho=260., mass=6.6, extra=None,                                     # [P] Yoshikawa 2008; Kita & Seo 2026
    EL=7.3e9, ER=.437e9, ET=.189e9, GLR=.819e9, GLT=.649e9, GRT=.068e9, nLR=.34, nLT=.52, nRT=.56,   # [P] EL Yoshikawa; rest Coaldrake 2012 "provisional"
    tL=.0072, tT=.020,                                      # [P] Minato 2005 along the grain; [B] across and in shear
)

# Outlines of the openings inside their rims, traced from the close-up photos of the Koizumi Fumio archive and smoothed: x of both ends, half width, then share of the length -> share of the half width.
# Edo koto measure the same (Nogawa 2011, table 2): head hole 11-14 cm from the end, 7.5-9.5 x 10.6-13.8 cm; tail hole 2.6-5.4 cm from the end, 7.5-9.8 x 11.2-12.7 cm.
HOLES = dict(
    head=(.130, .214, .0635, ((0, 0), (.01, .279), (.03, .466), (.06, .626), (.10, .756), (.16, .870), (.23, .940), (.31, .980), (.40, .998), (.50, .997), (.60, .976), (.70, .925), (.78, .850), (.85, .745), (.91, .606), (.95, .465), (.98, .301), (.993, .180), (1, 0))),     # an egg, blunt towards the head
    tail=(1.687, 1.771, .0645, ((0, 0), (.01, .298), (.03, .498), (.06, .667), (.10, .802), (.16, .916), (.23, .978), (.31, 1), (.40, .988), (.50, .947), (.60, .888), (.70, .822), (.80, .761), (.90, .722), (1, .700))),     # a bell: the strings leave over its straight edge
)
def wide(p, x): return np.interp(x, *p['taper'])                                # width along the koto, 1 at the widest place

def rect(h, cut=.07):
    """The part of an opening that the rectangle of bricks stands for: x of its corners and how wide the opening is there."""
    a, b, w, o = HOLES[h]; u, v = np.array(o).T; at = [cut, 1 - cut if v[-1] == 0 else 1.]; return a + (b - a) * at[0], a + (b - a) * at[1], at, w * np.interp(at, u, v)

def bend(p, x, y, hw, wi):
    """Moves the straight grid lines (seen from above) so that the rectangle round each hole gets the traced outline. Fades out towards the walls and 6 cm along the koto."""
    x, y = x.copy(), y.copy(); X, Y = x.copy(), y.copy()
    for h in p['holes']:
        a, b, w, o = HOLES[h]; u, v = np.array(o).T; xa, xb, at, hc = rect(h); top = u[np.argmax(v)]; t = np.clip(Y / hw, -1, 1); q = np.clip((X - xa) / (xb - xa), 0, 1)
        side = w * np.interp(at[0] + q * (at[1] - at[0]), u, v) - hw                                                              # the long sides move out
        near = np.interp(np.abs(t) * hc[0] / w, v[u <= top], u[u <= top]); far = np.interp(np.abs(t) * hc[1] / w, v[u >= top][::-1], u[u >= top][::-1]) if v[-1] == 0 else np.ones_like(t)     # the short sides bulge
        dy = t * ((1 - q) * (hc[0] - hw) + q * (hc[1] - hw)); dy = np.where(np.abs(Y) <= hw, dy + (side - (1 - q) * (hc[0] - hw) - q * (hc[1] - hw)) * t, np.sign(Y) * side * (wi - np.abs(Y)) / (wi - hw))
        dx = ((1 - q) * (near - at[0]) + q * (far - at[1])) * (b - a) * (np.abs(Y) <= hw); out = np.maximum(xa - X, X - xb); k = np.clip(1 - np.maximum(out, 0) / .06, 0, 1) * (np.abs(Y) <= wi)
        x += dx * k; y += dy * k
    return x, y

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
    L, W = p['length'], p['width']; bt = p['brace_t']; e0, e1 = p['ends']; bars = [*((b, bt) for b in p['braces']), *([p['partition']] if p['partition'] else [])]; walls = p['walls']; H = [rect(h)[:2] for h in p['holes']]
    marks = sorted({0, L, e0, L - e1, *[b + k * t/2 for b, t in [*bars, *walls] for k in (-1, 1)], *[v for h in H for v in h]})
    xs = np.unique(np.round(np.concatenate([np.linspace(a, b, max(1, int(np.ceil((b - a) / hx - .2))) + 1) for a, b in zip(marks[:-1], marks[1:])]), 9))
    wi = W/2 - p['side']; hw = .045
    yi = np.concatenate([np.linspace(-wi, -hw, max(1, ny//4) + 1), np.linspace(-hw, hw, ny//2 + 1)[1:], np.linspace(hw, wi, max(1, ny//4) + 1)[1:]])
    ys = np.concatenate([[-W/2], yi, [W/2]]); zs = np.arange(1 + ncav + nsh + 1.)           # z is a layer index until mapped
    cut = p['ridge'] > 0; zs = np.append(zs, zs[-1] + 1) if cut else zs; m = MeshHex.init_tensor(xs, ys, zs); X = m.p.copy(); mid = X[:, m.t].mean(1)
    def mapz(x, y, lay):
        u = 2*x/L - 1; H = np.interp(x, *p['height_at']) if p['height_at'] else p['height'] - (p['height'] - p['height_end']) * u**2; v = np.clip(np.abs(2*y/W), 0, 1)
        hs = p['side_h'] * H / p['height']; top = hs + (H - hs) * (1 - v**2); t = (np.interp(x, *p['top_at']) if p['top_at'] else p['crown'] * (H / p['height'])**.5) * (1 - (1 - p['shoulder']) * v); ct = np.maximum(top - t + p['thin'], p['back'] + .004); cs = ct + p['ridge']      # cs: the bottom of the grooves
        h = ct - p['back']; low = np.minimum(p['brace_h'], h / ncav)                            # the lowest layer of the hollow is as high as the bars
        z = np.where(lay <= 1, lay * p['back'], np.where(lay <= 2, p['back'] + (lay - 1) * low, np.where(lay <= 1 + ncav, p['back'] + low + (lay - 2) / max(1, ncav - 1) * (h - low), np.where(lay <= 2 + ncav, ct + (lay - 1 - ncav) * p['ridge'], cs + (lay - 2 - ncav) / nsh * (top - cs)) if cut else ct + (lay - 1 - ncav) / nsh * (top - ct))))
        return z + p['bow'] * (1 - u**2)
    grid = m.p.copy(); X[0], X[1] = bend(p, X[0], X[1], hw, wi); X[2] = mapz(X[0], X[1], X[2]); X[1] = X[1] * wide(p, X[0])
    x, y, lay = mid; inside = (np.abs(y) < wi) & (x > e0) & (x < L - e1)
    cav = inside & (lay > 1) & (lay < 1 + ncav); brace = np.zeros_like(cav)
    for b, t in bars: brace |= cav & (np.abs(x - b) < t/2) & (lay < 2)
    for b, t in walls: brace |= cav & (np.abs(x - b) < t/2)
    hole = np.zeros_like(cav)
    for a, b in H: hole |= (lay < 1) & (x > a) & (x < b) & (np.abs(y) < hw)
    air = (cav & ~brace) | hole; ends = (x < e0) * 1 + (x > L - e1) * 2; carved = inside & (lay > 1 + ncav) & (lay < 2 + ncav) & cut
    return MeshHex(X, m.t), dict(grid=MeshHex(grid, m.t), air=air, brace=brace, hole=hole, ends=ends, carved=carved, xs=xs, ys=ys, mapz=mapz, nz=len(zs))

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
    bs = Basis(ms, es, intorder=4); ba = Basis(ma, ea, intorder=4); lab = {k: g[k][sol] for k in ('brace', 'ends', 'carved')}; gs, ga = (Basis(g['grid'].restrict(np.flatnonzero(q)), e, intorder=1).doflocs for q, e in ((sol, es), (g['air'], ea)))      # places in the straight grid, to sort the unknowns by
    Kr = Ki = 0
    for sel, ax in ((~lab['brace'] & ~lab['carved'], 'LTR'), (lab['carved'], 'LTR'), (lab['brace'], 'RLT')):     # braces: grain across the koto
        if not sel.any(): continue
        b = bs.with_elements(np.flatnonzero(sel)); D = stiffness(p, True, ax)
        if sel is lab['carved']: kx, ky, ks = p['ridge_k']; q = np.sqrt([kx, ky, p['ridge_w'], p['ridge_w'], p['ridge_w'], ks]); D = D * np.outer(q, q)
        Kr = Kr + asm(el, b, D=D.real); Ki = Ki + asm(el, b, D=D.imag)
    vol = sm.assemble(Basis(ms, ElementHex2(), intorder=4)); own = p['rho'] * np.where(lab['carved'], p['ridge_w'], 1.); wood = p['rho'] * vol.sum() - p['rho'] * (1 - p['ridge_w']) * (sm.assemble(Basis(ms, ElementHex2(), intorder=4, elements=np.flatnonzero(lab['carved']))).sum() if lab['carved'].any() else 0); vend = [sm.assemble(Basis(ms, ElementHex2(), intorder=4, elements=np.flatnonzero(lab['ends'] == k))).sum() for k in (1, 2)]
    extra = p['mass'] - wood if p['extra'] is None else p['extra']; rho = own + extra * (np.select([lab['ends'] == 1, lab['ends'] == 2], [p['end_share'] / 2 / v for v in vend], 0) + (1 - p['end_share']) / vol.sum())
    M = asm(mass, bs, rho=np.repeat(rho[:, None], bs.X.shape[-1], 1)); say('solid', bs.N, 'dofs, wood', round(wood, 2), 'kg, added at the ends', round(extra, 2), 'kg')
    w2, U = modes_banded(Kr, M, gs, nev + 6, (2*np.pi*40)**2); w2, U = w2[6:], U[:, 6:]; say('structure alone', np.sqrt(w2[:14])/2/np.pi, '... top', np.sqrt(w2[-1])/2/np.pi)
    # air inside, with the outside air at the holes as a lumped mass
    zmin = p['bow'] * (1 - (2*ma.p[0]/p['length'] - 1)**2); bf = ma.boundary_facets(); hf = bf[np.all(np.abs(ma.p[2] - zmin)[ma.facets[:, bf]] < 1e-9, 0)]; wf = np.setdiff1d(bf, hf)
    fh = FacetBasis(ma, ea, facets=hf, intorder=4); Ka = (asm(lap, ba) + asm(sm, fh) / p['hole_delta']) / RHO_AIR; Ma = asm(sm, ba) / (RHO_AIR * C_AIR**2)
    a2, R = modes_banded(Ka, Ma, ga, nair, (2*np.pi*40)**2); say('air alone', np.sqrt(a2[:6])/2/np.pi)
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
    ra = np.sqrt(np.maximum(a2, 0)); n = len(w2); A = np.block([[np.diag(w2) + Cp @ Cp.T, -Cp * ra], [-(Cp * ra).T, np.diag(a2)]]); lam, Q = eigh(A); q = lam > (2*np.pi*5)**2; lam, Q = lam[q], Q[:, q]; om = np.sqrt(np.abs(lam))      # without the even pressure of a closed chamber: it stiffens the wood (Cp @ Cp.T), but is no resonance
    Uc = U @ Q[:n]; pr = R @ (ra[:, None] * Q[n:] - Cp.T @ Q[:n]); air = (Q[n:]**2).sum(0)
    eta = np.einsum('ij,ij->j', Uc, Ki @ Uc) / lam; say('coupled', [(round(f), f'{a:.2f}') for f, a in zip(om[:16]/2/np.pi, air[:16])])
    return dict(p=p, mesh=m, g=g, ms=ms, ma=ma, bs=bs, ba=ba, cs=cs, U=Uc, pr=pr, f=om/2/np.pi, air=air, eta=eta, hole_facets=hf, f_dry=np.sqrt(w2)/2/np.pi, f_air=np.sqrt(np.abs(a2))/2/np.pi, wood=wood)

import os; from versions import use as _use, IN_USE; VERSION = os.environ.get('KOTO_BODY', IN_USE); _use(VERSION, P, HOLES)      # P above is body-2; this makes it the koto in use, or another one for a test

if __name__ == '__main__':
    np.set_printoptions(precision=1, suppress=True, linewidth=180)
    r = solve(nev=60, nair=30)
