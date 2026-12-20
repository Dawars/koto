"""Metal (MPS) version of radiate.radiate: same boundary-element equations, many frequencies at once, single precision."""
import numpy as np, torch, time; from scipy.spatial import cKDTree
from radiate import static_matrix, MICS, FLOOR, SKY, RHO_AIR, C_AIR
G = torch.device('mps')
t = lambda a: torch.tensor(np.ascontiguousarray(a), dtype=torch.float32, device=G)

def system(g, k):                                                             # k: (batch,1,1). Real and imaginary parts of the surface equation
    x = k * g['R']; s, c = torch.sin(x), torch.cos(x); re = g['D'] + (x * s - 2 * torch.sin(x / 2)**2) * g['near']; im = (x * c - s) * g['near']
    x = k * g['Ri']; s, c = torch.sin(x), torch.cos(x); return re + (c + x * s) * g['img'], im + (x * c - s) * g['img']

def solve(re, im, b):
    """Direct solve of the complex system as a real one of twice the size, with one correction step for single precision."""
    M = torch.cat([torch.cat([re, -im], 2), torch.cat([im, re], 2)], 1); r = torch.cat([b, torch.zeros_like(b)], 1)[..., None]; LU, piv = torch.linalg.lu_factor(M); x = torch.linalg.lu_solve(LU, piv, r)
    x = x + torch.linalg.lu_solve(LU, piv, r - torch.bmm(M, x)); res = torch.linalg.vector_norm(r - torch.bmm(M, x), dim=1) / torch.linalg.vector_norm(r, dim=1); N = b.shape[1]
    return torch.stack([x[:, :N, 0], x[:, N:, 0]]), 1, float(res.max())

def mirrored(x, y, c, im, n, A, M, near=.12):
    """Where a face is close to the mirror image of another, as in the narrow gap above a floor: averages over 16 points of each instead of their middles."""
    tree = cKDTree(im.T)
    for i, js in enumerate(tree.query_ball_point(c.T, near)):
        if js: d = x[:, i, :, None, None] - y[:, js][:, None]; M[i, js] = ((d * n[:, i, None, None, None]).sum(0) / (4*np.pi*np.sqrt((d**2).sum(0))**3)).mean((0, 2)) * A[js]
    return M

def radiate(c, n, A, w, f, x, batch=4, say=print, ground=(np.array([0, 0, FLOOR]), np.array([0, 0, 1.])), mics=MICS, extra=None, added=None):
    """ground: the hard plane the sound is mirrored at (point, normal). extra: hard surfaces that do not move, such as a desk (places.py)."""
    if extra: c, n, A, x, w = np.concatenate([c, extra[0]], 1), np.concatenate([n, extra[1]], 1), np.r_[A, extra[2]], np.concatenate([x, extra[3]], 1), np.concatenate([w, np.zeros((len(extra[2]), w.shape[1]))])
    foot, up = ground; mirror = lambda q: (q.reshape(3, -1) - 2 * up[:, None] * (up @ (q.reshape(3, -1) - foot[:, None]))).reshape(q.shape)
    D = static_matrix(x, c, n, A); d = c[:, :, None] - c[:, None, :]; R = np.sqrt((d**2).sum(0)); np.fill_diagonal(R, 1); im = mirror(c); di = c[:, :, None] - im[:, None, :]; Ri = np.sqrt((di**2).sum(0))
    near = (d * n[:, :, None]).sum(0) / (4*np.pi*R**3) * A; np.fill_diagonal(near, 0); g = dict(D=t(D), R=t(R), near=t(near), Ri=t(Ri), img=t(mirrored(x, mirror(x), c, im, n, A, (di * n[:, :, None]).sum(0) / (4*np.pi*Ri**3) * A)))
    mid = np.array([.91, 0, 0]); e = np.cross(up, [0, 1., 0]); sky = np.stack([e / np.linalg.norm(e), np.cross(up, e / np.linalg.norm(e)), up], 1) @ SKY; pts = np.concatenate([mics, (mid - up * (up @ (mid - foot)) + 40 * sky.T)]).T; far = [np.sqrt(((pts[:, :, None] - s[:, None, :])**2).sum(0)) for s in (c, im)]; o = np.array([.91, 0, .05]); r0 = np.linalg.norm(mics - o, axis=1).mean(); N = len(mics); H = np.zeros((N, len(f)), complex); eta = np.zeros(len(f)); worst = 0
    for a in range(0, len(f), batch):
        fb = f[a:a+batch]; om = 2*np.pi*fb; re, i_ = system(g, t(om / C_AIR)[:, None, None]); q, it, res = solve(re, i_, t(w[:, a:a+batch].T)); worst = max(worst, res); q = q.cpu().numpy().astype(float); q = (q[0] + 1j*q[1]) * A
        for b, k in enumerate(om / C_AIR): p = 1j*om[b]*RHO_AIR * sum(np.exp(-1j*k*r) / (4*np.pi*r) for r in far) @ q[b]; H[:, a+b] = p[:N] * np.exp(1j*k*r0); eta[a+b] = 2 * np.mean(np.abs(p[N:])**2) / (2*RHO_AIR*C_AIR) * 2*np.pi*40**2 / om[b]
        if a % 120 == 0: say(f'  mode {a} {fb[0]:.0f} Hz')
    say(f'  worst residual {worst:.1e}'); return H, eta
