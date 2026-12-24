"""The body of the bass koto (jushichigen, 17 strings): the same solver as the koto (koto_fem.py, radiate_mps.py), with other sizes. Writes modes-bass.npz and docs/body-bass.bin, which holds only the resonances that are heard most.
python bass.py            solve, sound and pack (3 min)
python bass.py pack       only pack again
Evidence tags as in koto_fem.py. The wood is the koto's; sources: research_notes, 'Shakuhachi shamisen and bass koto/bass_koto.md'."""
import os; os.environ.setdefault('VECLIB_MAXIMUM_THREADS', '8'); os.environ['KOTO_BODY'] = 'body-4'
import sys, time, json, gzip, numpy as np; from pathlib import Path; from koto_fem import *; import koto_fem
HERE = Path(__file__).parent; Q = json.loads((HERE / 'bass.json').read_text()); L0, S = 1.84, Q['length'] / 1.84                     # S: how much longer than the koto it was scaled from
k = lambda t, sx, sz: (tuple(x * sx for x in t[0]), tuple(z * sz for z in t[1]))
P.update(length=Q['length'], width=Q['width'], mass=Q['mass'], back=Q['back'], bow=Q['bow'], side=Q['side'], head_x=Q['head_x'], braces=tuple(b * S for b in P['braces']), walls=tuple((x * S, t) for x, t in P['walls']), brace_h=P['brace_h'] * Q['height'] / .089,
    taper=k(P['taper'], S, 1), top_at=k(P['top_at'], S, Q['shell'] / .0385), height_at=k(P['height_at'], S, Q['height'] / .089), side_h=P['side_h'])
for h, (a, b, w) in Q['holes'].items(): HOLES[h] = (a, b, w, HOLES[h][3])
from radiate import surface; from radiate_mps import radiate; from places import place, settle, heard
NSB, FMAX = Q['strings'], Q['top']

def ports(r, keep, xs):                                                          # as in ports.py, for any number of strings
    from scipy.interpolate import CloughTocher2DInterpolator
    g, pr, bs, cs = r['g'], r['p'], r['bs'], r['cs']; D, HJ = Q['bridge']['feet'], Q['bridge']['height']
    top = np.abs(bs.doflocs[2] - g['mapz'](bs.doflocs[0], bs.doflocs[1] / wide(pr, bs.doflocs[0]), np.full(bs.N, g['nz'] - 1.))) < 2e-3
    def motion(c):
        J = np.flatnonzero(top & (cs == c)); pts = bs.doflocs[:2, J].T * [1, 3]; u, i = np.unique(np.round(pts, 6), axis=0, return_index=True); tri = CloughTocher2DInterpolator(u, r['U'][J[i]][:, keep]); return lambda x, y: tri(np.column_stack([x, 3*y]))
    fz, fy = motion(2), motion(1); port = np.zeros((keep.sum(), 2, NSB, len(xs)), np.float32); lim = pr['width'] / 2 * min(pr['taper'][1]) - .003
    for s in range(NSB):
        y0 = ((NSB - 1) / 2 - s) * Q['pitch']; a, b = min(y0 + D/2, lim), max(y0 - D/2, -lim); A, B = np.full_like(xs, a), np.full_like(xs, b); za, zb, ya, yb = fz(xs, A), fz(xs, B), fy(xs, A), fy(xs, B); t = (y0 - b) / (a - b)
        port[:, 0, s] = (t * za + (1 - t) * zb).T; port[:, 1, s] = ((ya + yb)/2 - HJ * (za - zb) / (a - b)).T
    assert np.isfinite(port).all(), 'a bridge stands beside the wood'; return port

def main():
    t0 = time.time(); say = lambda *a: print(f'[{time.time()-t0:.0f}s]', *a, flush=True); np.set_printoptions(precision=4, suppress=True, linewidth=180)
    r = solve(nev=Q['modes'][0], nair=Q['modes'][1], hx=.035, ny=8, ncav=2, nsh=2); keep = r['f'] < FMAX; say('modes under', FMAX, 'Hz:', keep.sum(), 'solid-only top', r['f_dry'][-1], 'air-only top', r['f_air'][-1])
    assert r['f_dry'][-1] > FMAX and r['f_air'][-1] > FMAX, 'ask for more modes in bass.json'
    c, n, A, w, hole, x = surface(r); w = w[:, keep]; f0 = r['f'][keep]; mid = P['length'] / 2; flow = {h: (w[hole & s] * A[hole & s, None]).sum(0) for h, s in (('head', c[0] < mid), ('tail', c[0] > mid))}; hx_ = P['head_x']; xs = np.linspace(hx_ + Q['reach'][0], hx_ + Q['reach'][1], 62); port0 = ports(r, keep, xs)
    q = place('floor'); f, V = settle(f0, flow, q['added']); H, rad = radiate(c, n, A, w @ V, f, x, say=say, **q); H = heard(H); m = int((f0 < 800).sum()); port = np.tensordot(V.T, port0, 1).astype(np.float32); mix = V[:m, :m]**2; mix = mix / mix.sum(0); air = r['air'][keep].copy(); eta = r['eta'][keep].copy(); air[:m] = air[:m] @ mix; eta[:m] = eta[:m] @ mix
    np.savez(HERE / 'modes-bass.npz', head=hx_, port=port, xs=xs, H=H, f=f, wood=eta, rad=rad, air=air, wooden=r['wood'])
    for i in range(24): print(f"{f[i]:7.1f} Hz air {air[i]:.2f} wood loss {eta[i]:.4f} radiation loss {rad[i]:.4f} |p| {abs(H[0, i]):.3f} {abs(H[1, i]):.3f}")
    pack()

def pack():
    """Keeps the resonances that matter: how strongly the strings move each one times how loud it is, as the ear hears its pitch."""
    d = np.load(HERE / 'modes-bass.npz'); f, H, port, xs = d['f'], d['H'], d['port'].astype(float), d['xs']; ear = lambda f: 1.2589 * (12194**2 * f**4) / ((f**2 + 20.6**2) * np.sqrt((f**2 + 107.7**2) * (f**2 + 737.9**2)) * (f**2 + 12194**2))
    q = 1 / (d['wood'] + d['rad'] + .03); drive = np.sqrt((port[:, 0]**2).mean((1, 2)) + .1 * (port[:, 1]**2).mean((1, 2))); w = (np.abs(H)**2).sum(0) * drive**2 * q / f * (ear(f) + .1)**2 * np.minimum(1, (700 / f)**2); keep = np.argsort(-w)[:Q['keep']]; print(f"{len(keep)} of {len(f)} resonances hold {100 * w[keep].sum() / w.sum():.1f} % of what is heard, up to {f[keep].max():.0f} Hz")
    f, H, port = f[keep], H[:, keep], port[keep]; top = np.abs(port).max((1, 2, 3)); i16 = np.round(port / top[:, None, None, None] * 32767).astype('<i2'); head = np.array([len(f), len(xs), xs[0] - float(d['head']), xs[1] - xs[0]], '<f4')
    per = np.stack([f, d['wood'][keep], d['rad'][keep], d['air'][keep], H[0].real, H[0].imag, H[1].real, H[1].imag, top]).astype('<f4'); out = HERE.parent / 'docs/body-bass.bin'; raw = head.tobytes() + per.tobytes() + i16.tobytes(); out.write_bytes(raw); out.with_suffix('.bin.gz').write_bytes(gzip.compress(raw, 9, mtime=0)); print(out.name, out.stat().st_size / 1e6, 'MB')
if __name__ == '__main__': pack() if 'pack' in sys.argv else main()
