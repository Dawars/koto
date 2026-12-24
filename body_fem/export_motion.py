"""Outside skin of the koto with the motion of ALL resonances below 5 kHz -> docs/body-motion.bin for the live 3D view (docs/body-view.js).
Same solve as export.py. Signs are matched to modes.npz, because the live view adds resonances together."""
import json, numpy as np; from pathlib import Path; from koto_fem import *; from versions import MODES; from ports import ports; from places import mixed
r = solve(nev=MODES.get(VERSION, (430, 420))[0], nair=MODES.get(VERSION, (430, 420))[1], hx=.03, ny=8, ncav=2, nsh=2); z = np.load('modes.npz'); K = len(z['f']); assert np.abs(z['f0'] - r['f'][:K]).max() < .05; m, g, bs = r['mesh'], r['g'], r['bs']
bf = m.boundary_facets(); bf = bf[~g['air'][m.f2t[0, bf]]]; c = m.facets[:, bf]; P0 = m.p                                    # outer faces of wood only; each becomes 2 x 2 tiles, using the middle points of the quadratic bricks
quads, pts = [], []; num = {}
def node(p):
    k = tuple(np.round(p, 7)); 
    if k not in num: num[k] = len(pts); pts.append(p)
    return num[k]
for q in c.T:
    A = P0[:, q].T; o = min(([0, *o] for o in ((1, 2, 3), (1, 3, 2), (2, 1, 3))), key=lambda o: sum(np.linalg.norm(A[o[i]] - A[o[(i+1) % 4]]) for i in range(4))); A = A[o]; mid = A.mean(0); e = [(A[i] + A[(i+1) % 4]) / 2 for i in range(4)]
    for i in range(4): quads.append([node(A[i]), node(e[i]), node(mid), node(e[i-1])])
pts = np.array(pts); n = len(pts); U = np.zeros((K, n, 3))
for k in range(3):
    I = np.flatnonzero(r['cs'] == k); d, j = cKDTree(bs.doflocs[:, I].T).query(pts); assert d.max() < 1e-6, d.max(); U[:, :, k] = r['U'][I[j], :K].T
# the sign of a resonance is free, so each solve may turn some round: turned here to match the bridge motion that the sound uses, worked out from this solve in the same way
W = ports(r, r['f'] < 5000, z['xs']); mix = mixed(z, W); n_ = len(mix); U[:n_] = np.tensordot(mix.T, U[:n_], 1)                    # as they are with the floor close below (places.py)
W[:n_] = np.tensordot(mix.T, W[:n_], 1); W = W[:, 0].reshape(K, -1); R = z['port'][:, 0].reshape(K, -1); corr = (W * R).sum(1) / np.sqrt((W**2).sum(1) * (R**2).sum(1)); size = np.sqrt((W**2).sum(1) / (R**2).sum(1)); U *= np.sign(corr)[:, None, None]
print('flipped', (corr < 0).sum(), '| match with the bridge motion of the sound: worst', np.abs(corr).min().round(4), '| size ratio', size.min().round(3), size.max().round(3)); assert np.abs(corr).min() > .99
su = np.abs(U).max((1, 2)); head = json.dumps(dict(n=n, quads=len(quads), K=K)).encode(); head += b' ' * (-(len(head) + 4) % 4)
out = [np.array([len(head)], '<u4').tobytes(), head, pts.astype('<f4').tobytes(), np.array(quads, '<u4').tobytes(), np.stack([z['f'], z['air'], su]).astype('<f4').tobytes(), np.round(U / su[:, None, None] * 127).astype('i1').tobytes()]
p = Path('../docs/body-motion.bin'); p.write_bytes(b''.join(out)); print(n, 'points', len(quads), 'tiles', round(p.stat().st_size / 1e6, 1), 'MB')
import subprocess; subprocess.run(['node', str(Path(__file__).parent.parent / 'docs/tools/models.mjs'), 'made', 'body-motion.bin'])      # notes the version it was made with
