"""Where the koto stands: on the floor as tradition has it, on a stand, on a concert stand, or on a desk. Changes the air tones (the gap under the holes, gap.py), how the sound spreads, and where the listener's ears are.
floor: legs 8 cm under the right end, strips 1.7 cm under the left end; the listener kneels 1.5 m in front. stand: 46.5 cm high (shop pages), nothing close below; listener on a chair. stage: the same height, but a closed wooden stand with a slanted board (stage_stand). desk: on its legs on a hard top 180 x 60 x 3 cm, 70 cm high.
Left out: floor and desk are hard and do not swing along, and the player's body is missing."""
import numpy as np; from koto_fem import RHO_AIR, P; from gap import inertance, floor, LEGS, STRIPS
EARS = dict(kneel=.80, chair=1.15)                                              # [A] above the floor
L = P['length']; TILT = np.array([LEGS - STRIPS, 0, L]); TILT = TILT / np.linalg.norm(TILT); FOOT = np.array([0, 0, -LEGS])      # the plane the koto stands on, seen from the koto

def board(middle, axes, size, h=.03):
    """A hard board as rectangles: middle, outward normal, area and 16 points each. axes: its three directions (rows)."""
    ax = np.array(axes, float); out = []; g = (np.arange(4) + .5) / 4 - .5
    for k in range(3):
        i, j = [q for q in range(3) if q != k]; ni, nj = (max(1, round(size[q] / h)) for q in (i, j)); u = ((np.arange(ni) + .5) / ni - .5) * size[i]; v = ((np.arange(nj) + .5) / nj - .5) * size[j]; U, V = (q.ravel() for q in np.meshgrid(u, v))
        for s in (-1, 1):
            c = np.asarray(middle)[:, None] + ax[i][:, None] * U + ax[j][:, None] * V + (s * size[k] / 2 * ax[k])[:, None]; du, dv = size[i] / ni, size[j] / nj; out.append((c, np.repeat(s * ax[k][:, None], len(U), 1), np.full(len(U), du * dv), np.stack([c + (a * du * ax[i] + b * dv * ax[j])[:, None] for a in g for b in g], 2)))
    return tuple(np.concatenate([q[n] for q in out], 1 if n != 2 else 0) for n in range(4))
join = lambda *b: tuple(np.concatenate([q[n] for q in b], 1 if n != 2 else 0) for n in range(4))

def desk_top(size=(1.80, .60, .03)): ex = np.cross([0, 1, 0], TILT); ex /= np.linalg.norm(ex); return board(FOOT + ex * L / 2 - TILT * (size[2] / 2 + .0005), (ex, (0, 1, 0), TILT), size)
def stage_stand(H=.465, t=.02):
    """The wooden stand of concert halls, read from a stage video: two end boards, and between them a long board that leans back and throws the sound of the holes towards the audience. Sizes +- 5 cm, lean +- 15 degrees."""
    lo, hi = np.array([.12, .02 - H]), np.array([-.12, -.16]); d = hi - lo; w = np.hypot(*d); d /= w; x0, x1 = .10, L - .08; ends = [board((x, 0, -H / 2 - .002), np.eye(3), (t, .34, H - .016)) for x in (x0, x1)]      # y, z of its lower and upper edge
    return join(*ends, board(((x0 + x1) / 2, *(lo + hi) / 2), ((1, 0, 0), (0, *d), (0, -d[1], d[0])), (x1 - x0 - t - .01, w, t)))

def place(name):
    """The mirror plane (a point and its normal), the ears seen from the koto (two, each with 8 places around it), extra hard surfaces, and the added inertance at the holes."""
    if name in ('stand', 'stage'): n, p = np.array([0, 0, 1.]), np.array([0, 0, -.465]); ear = EARS['chair']; extra = stage_stand() if name == 'stage' else None; added = {}
    elif name == 'floor': n, p = TILT, FOOT; ear = EARS['kneel']; extra = None; added = {h: inertance(h, floor)[0] - inertance(h)[0] for h in ('head', 'tail')}
    else: n, p = TILT, FOOT - .70 * TILT; ear = EARS['chair']; extra = desk_top(); added = {h: inertance(h, floor)[0] - inertance(h)[0] for h in ('head', 'tail')}
    base = np.array([[x + a, 1.5 + b, 0] for x in (.61, 1.21) for a in (0, -.2, .2) for b in (0, -.2, .2)]); mics = base - ((base - p) @ n)[:, None] * n + ear * n; return dict(ground=(p, n), mics=mics, extra=extra, added=added)

def settle(f, flow, added, top=800.):
    """The resonances with more air to move at the holes. f in Hz, flow: volume each resonance pushes through each hole {name: values}. Returns new f and the mix of old shapes (columns)."""
    K = len(f); n = int((f < top).sum()); M = np.eye(n)
    for h, i in added.items(): q = flow[h][:n]; M += RHO_AIR * i * np.outer(q, q)
    from scipy.linalg import eigh; w, V = eigh(np.diag((2 * np.pi * f[:n])**2), M); V = V * np.sign(V[np.abs(V).argmax(0), range(n)]); F = f.copy(); F[:n] = np.sqrt(w) / 2 / np.pi; Q = np.eye(K); Q[:n, :n] = V; return F, Q

def mixed(z, port):
    """The mix of shapes saved in modes.npz (z), for another solve of the same koto: there each resonance may have the other sign. port: the bridge motion worked out from that solve."""
    mix = z['mix']; n = len(mix); was = np.linalg.solve(mix.T.astype(float), z['port'][:n].reshape(n, -1)); now = port[:n].reshape(n, -1); c = (was * now).sum(1) / np.sqrt((was**2).sum(1) * (now**2).sum(1)); assert np.abs(c).min() > .99, c; return np.sign(c)[:, None] * mix

def heard(H):
    """One value for each ear: as loud as the average over the places around it, because a head is never still and a room fills the gaps; timing from the middle one."""
    h = H.reshape(2, 9, -1); return np.sqrt((np.abs(h)**2).mean(1)) * np.exp(1j * np.angle(h[:, 0]))
