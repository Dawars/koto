"""Solver bricks + air pressure of the lowest resonances -> docs/mesh-view.bin, for looking inside the koto in the live 3D view (docs/body-inside.js).
Same solve as export.py. The wood's movement comes from body-motion.bin (run export_motion.py first), so the sign of each pressure is matched to it."""
import json, numpy as np; from pathlib import Path; from koto_fem import *; from versions import MODES; from ports import ports; from places import mixed
NM = 48; F_ = np.load('modes.npz')['f']; r = solve(nev=MODES.get(VERSION, (430, 420))[0], nair=MODES.get(VERSION, (430, 420))[1], hx=.03, ny=8, ncav=2, nsh=2); m, g = r['mesh'], r['g']; ms, ma, bs, ba = r['ms'], r['ma'], r['bs'], r['ba']
from scipy.spatial import cKDTree
tree = cKDTree(m.p.T); vs = tree.query(ms.p.T)[1]; va = tree.query(ma.p.T)[1]; N = m.p.shape[1]
U = np.zeros((NM, N, 3)); P = np.zeros((NM, N)); onwood = np.zeros(N, np.uint8); onwood[vs] = 1
for k in range(3):
    d = bs.nodal_dofs[k]; assert (r['cs'][d] == k).all() and np.allclose(bs.doflocs[:, d], ms.p); U[:, vs, k] = r['U'][d, :NM].T
d = ba.nodal_dofs[0]; assert np.allclose(ba.doflocs[:, d], ma.p); P[:, va] = r['pr'][d, :NM].T
z = np.load('modes.npz'); M_ = mixed(z, ports(r, r['f'] < 5000, z['xs'])); n_ = min(NM, len(M_)); mix = np.eye(NM); mix[:n_, :n_] = M_[:n_, :n_]; U, P = np.tensordot(mix.T, U, 1), mix.T @ P      # as they are with the floor close below (places.py)
kind = np.where(g['air'], np.where(g['hole'], 4, 3), np.where(g['brace'], 1, np.where(g['ends'], 2, 0))).astype(np.uint8)     # 0 shell/back/sides, 1 brace, 2 end wood, 3 air, 4 soundhole
F = [list(f) for f in m.elem.refdom.facets]; X = m.p[:, m.t[:, 0]]
for f in F:                                                                    # put the corners of each face in running order
    best = min(([f[0], *o] for o in ((f[1], f[2], f[3]), (f[1], f[3], f[2]), (f[2], f[1], f[3]))), key=lambda o: sum(np.linalg.norm(X[:, o[i]] - X[:, o[(i+1) % 4]]) for i in range(4))); f[:] = best
b = Path('../docs/body-motion.bin').read_bytes(); hl = int(np.frombuffer(b, '<u4', 1)[0]); h = json.loads(b[4:4+hl]); o = 4 + hl; pts = np.frombuffer(b, '<f4', 3*h['n'], o).reshape(-1, 3); skin = np.frombuffer(b, 'i1', 3*h['n']*h['K'], o + 12*h['n'] + 16*h['quads'] + 12*h['K']).reshape(h['K'], -1, 3)[:NM].astype(float)
d, j = cKDTree(pts).query(m.p.T); on = d < 1e-5; a = U[:, on].reshape(NM, -1); c = skin[:, j[on]].reshape(NM, -1); corr = (a*c).sum(1) / np.sqrt((a*a).sum(1) * (c*c).sum(1)); assert np.abs(corr).min() > .95, corr; P *= np.sign(corr)[:, None]
print(on.sum(), 'corners on the skin | same shapes, worst match', np.abs(corr).min().round(4), '| signs turned', (corr < 0).sum())
sp_ = np.maximum(np.abs(P).max(1), 1e-30); q = lambda a: np.round(a * 32767).astype('<i2')
head = json.dumps(dict(nv=N, ne=m.t.shape[1], nm=NM, faces=[[int(i) for i in f] for f in F], f=[round(float(v), 1) for v in F_[:NM]], air=[round(float(v), 2) for v in r['air'][:NM]], wood=round(float(r['wood']), 2), dofs=int(bs.N + ba.N), modes=int((r['f'] < 5000).sum()))).encode(); head += b' ' * (-(len(head) + 4) % 4)
parts = [np.array([len(head)], '<u4').tobytes(), head, m.p.T.astype('<f4').tobytes(), m.t.T.astype('<u4').tobytes(), q(P / sp_[:, None]).tobytes(), kind.tobytes()]
p = Path('../docs/mesh-view.bin'); p.write_bytes(b''.join(parts)); z = np.load('modes.npz'); print(N, 'points', m.t.shape[1], 'bricks', np.bincount(kind), p.stat().st_size / 1e6, 'MB; frequencies match demo body:', np.abs(z['f0'][:NM] - r['f'][:NM]).max()); print(F); print([(round(f), round(a, 2)) for f, a in zip(F_[:NM], r['air'])])
import subprocess; subprocess.run(['node', str(Path(__file__).parent.parent / 'docs/tools/models.mjs'), 'made', 'mesh-view.bin'])      # notes the version it was made with
