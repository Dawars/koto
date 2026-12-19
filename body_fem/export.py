"""Solve, radiate and write what the live demo needs: demo/body-mesh.json + demo/body-mesh.bin"""
import os; os.environ.setdefault("VECLIB_MAXIMUM_THREADS","1" if __name__!="__main__" else "8"); os.environ.setdefault("OPENBLAS_NUM_THREADS",os.environ["VECLIB_MAXIMUM_THREADS"])
import json, sys, time, numpy as np; from pathlib import Path; from koto_fem import *; from radiate import surface; from radiate_mps import radiate
def main():
    FMAX = 5000; t0 = time.time(); r = solve(nev=430, nair=420, hx=.03, ny=8, ncav=2, nsh=2); keep = (r['f'] < FMAX); say = lambda *a: print(f'[{time.time()-t0:.0f}s]', *a, flush=True)
    say('modes under', FMAX, 'Hz:', keep.sum(), 'solid-only top', r['f_dry'][-1], 'air-only top', r['f_air'][-1])
    c, n, A, w, hole, x = surface(r); H, eta_rad = radiate(c, n, A, w[:, keep], r['f'][keep], x, say=say)
    xs = np.linspace(.09 + .13, .09 + 1.34, 62); g = r['g']; pr = r['p']; bs, cs = r['bs'], r['cs']; D = .05; HJ = .055; pitch = .0175                                         # bridge positions, feet and height as in koto-model.js
    top = np.abs(bs.doflocs[2] - g['mapz'](bs.doflocs[0], bs.doflocs[1] / np.interp(bs.doflocs[0], [0, 1.1, pr['length']], [.935, 1., .965]), np.full(bs.N, g['nz'] - 1.))) < 2e-3
    from scipy.interpolate import LinearNDInterpolator, CloughTocher2DInterpolator
    def top_motion(k):
        J = np.flatnonzero(top & (cs == k)); pts = bs.doflocs[:2, J].T * [1, 3]; u, i = np.unique(np.round(pts, 6), axis=0, return_index=True); tri = CloughTocher2DInterpolator(u, r['U'][J[i]][:, keep]); return lambda x, y: tri(np.column_stack([x, 3*y]))
    fz, fy = top_motion(2), top_motion(1); K = keep.sum(); port = np.zeros((K, 2, 13, len(xs)), np.float32)
    for s in range(13):
        y0 = (6 - s) * pitch; lim = .113; a, b = min(y0 + D/2, lim), max(y0 - D/2, -lim); za, zb = fz(xs, np.full_like(xs, a)), fz(xs, np.full_like(xs, b)); ya, yb = fy(xs, np.full_like(xs, a)), fy(xs, np.full_like(xs, b)); t = (y0 - b) / (a - b)
        port[:, 0, s] = (t * za + (1 - t) * zb).T; port[:, 1, s] = ((ya + yb)/2 - HJ * (za - zb) / (a - b)).T                                                                 # rigid bridge standing on two feet
    assert np.isfinite(port).all()
    f = r['f'][keep]; meta = dict(f=f, wood=r['eta'][keep], rad=eta_rad, air=r['air'][keep], HL=np.abs(H[0]), phL=np.angle(H[0]), HR=np.abs(H[1]), phR=np.angle(H[1]))
    np.savez('modes.npz', port=port, xs=xs, H=H, **{k: meta[k] for k in ('f','wood','rad','air')}); say('saved'); np.set_printoptions(precision=4, suppress=True, linewidth=180)
    for k in range(24): print(f"{f[k]:7.1f} Hz air {meta['air'][k]:.2f} wood loss {meta['wood'][k]:.4f} radiation loss {eta_rad[k]:.4f} |p| {meta['HL'][k]:.3f} {meta['HR'][k]:.3f} biggest up-down shape {np.abs(port[k,0]).max():.2f} sideways {np.abs(port[k,1]).max():.2f}")

if __name__ == '__main__': main()
