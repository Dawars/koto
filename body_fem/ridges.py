"""What the carved zigzag ridges (ayasugi) on the inside of the shell do to the board: one repeat of the pattern as a solid block, stretched, bent and twisted.
Gives the stiffness of the carved skin as a thin layer, so that the whole koto (koto_fem.py, ridge=depth) need not model single grooves. python ridges.py
Pattern from the archive's close-up photos: grooves 9.5 mm apart, zigzag 28 mm wide, running 40 degrees either side of straight across. Depth is NOT published: 1-3 mm tried. Each groove is a round gouge cut."""
import numpy as np; from koto_fem import *
from scipy.sparse.linalg import splu
PITCH, ZIG, SWING = .0095, .028, .006

def block(p, T, d, n=(6, 10, 5), flat=False):
    """Plate stiffness (stretch xx yy xy, then bending xx yy xy) per metre, and weight per area, of a board T thick with grooves d deep; flat: the same weight without grooves."""
    z1 = np.linspace(0, 1, n[2] + 1)**1.5; m = MeshHex.init_tensor(np.linspace(0, 1, n[0] + 1), np.linspace(0, 1, n[1] + 1), z1); X = m.p.copy(); f = X[0].copy()
    cut = d * (2/3 if flat else 4 * f * (1 - f)); zig = 0 if flat else SWING * (np.abs(2 * X[1] - 1) * 2 - 1)
    q = np.stack([f * PITCH + zig, X[1] * ZIG, cut + X[2] * (T - cut)]); ref = X; m = MeshHex(q, m.t)
    b = Basis(m, ElementVector(ElementHex2()), intorder=4); D = stiffness(p); K = asm(el, b, D=D).tocsr(); xr = Basis(MeshHex(ref, m.t), ElementVector(ElementHex2()), intorder=1).doflocs; x = b.doflocs
    comp = np.empty(b.N, int); comp[b.nodal_dofs] = np.arange(3)[:, None]; comp[b.edge_dofs] = np.arange(3)[:, None]; comp[b.facet_dofs] = np.arange(3)[:, None]; comp[b.interior_dofs] = np.arange(3)[:, None]
    key = np.round(np.stack([xr[0] % (1 - 1e-9), xr[1] % (1 - 1e-9), xr[2], comp]), 5); _, one = np.unique(key, axis=1, return_inverse=True); one = one.ravel(); R = sp.csr_matrix((np.ones(b.N), (np.arange(b.N), one)))      # opposite sides move alike
    z = x[2]; pat = []
    for k in range(6):
        e = np.eye(3)[k % 3]; s = np.ones_like(z) if k < 3 else z; u = np.zeros(b.N); exx, eyy, gxy = e; ux = s * (exx * x[0] + gxy * x[1] / 2); uy = s * (eyy * x[1] + gxy * x[0] / 2); uz = 0 if k < 3 else -(exx * x[0]**2 + eyy * x[1]**2 + gxy * x[0] * x[1]) / 2
        u = np.where(comp == 0, ux, np.where(comp == 1, uy, uz)); pat.append(u)
    V = np.array(pat).T; A = (R.T @ K @ R).tocsc(); keep = np.setdiff1d(np.arange(A.shape[0]), [one[np.flatnonzero((comp == c))[0]] for c in range(3)]); rhs = -(R.T @ (K @ V))[keep]; w = np.zeros((A.shape[0], 6)); w[keep] = splu(A[keep][:, keep], permc_spec='MMD_AT_PLUS_A', diag_pivot_thresh=0., options=dict(SymmetricMode=True)).solve(rhs)
    U = V + R @ w; return U.T @ (K @ U) / (PITCH * ZIG), p['rho'] * asm(sm, Basis(m, ElementHex2(), intorder=4)).sum() / (PITCH * ZIG)

def about_middle(S, z):
    """The same stiffness with the bending taken about the height z."""
    T = np.eye(6); T[:3, 3:] = np.eye(3) * z; return np.linalg.inv(T).T @ S @ np.linalg.inv(T)
def bending(S):
    A, B, D = S[:3, :3], S[:3, 3:], S[3:, 3:]; return D - B.T @ np.linalg.solve(A, B)      # free to stretch

def skin(p=P, d=.002, T=.030):
    """The carved layer, d thick, as a uniform material: share of solid wood's stiffness along x, along y and in shear, and of its weight."""
    S, w = block(p, T, d); F, _ = block(p, T - d, 0, flat=True); G, _ = block(p, T, 0, flat=True); return [float((S[k, k] - F[k, k]) / (G[k, k] - F[k, k])) for k in range(3)], float((w - p['rho'] * (T - d)) / (p['rho'] * d))

if __name__ == '__main__':
    T = .030; S0, w0 = block(P, T, 0, flat=True); Q = stiffness(P); C = np.linalg.inv(np.linalg.inv(Q)[np.ix_([0, 1, 5], [0, 1, 5])]); print('smooth board against the formula', np.round(np.diag(bending(S0)) / np.diag(C * T**3 / 12), 4))
    for d in (.001, .002, .003):
        S, w = block(P, T, d); F, wf = block(P, T, d, flat=True); b, f, o = [np.diag(bending(s)) for s in (S, F, S0)]
        print(f'{d*1e3:.0f} mm: weight {w/w0:.3f} (smooth board of the same weight {wf/w0:.3f}) | bending stiffness along, across, twist: carved', np.round(b / o, 3), 'same weight smooth', np.round(f / o, 3), '| pitch of its bending tones against the smooth one, %', np.round(50 * (b / f - 1), 2))
        k, r = skin(P, d, T); print('      as a layer: stiffness', np.round(k, 3), 'weight', round(r, 3), '| finer blocks', np.round(np.diag(bending(block(P, T, d, (8, 16, 6))[0])) / o, 3) if d == .002 else '')
