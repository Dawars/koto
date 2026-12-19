"""Solve, radiate and write what the live demo needs: demo/body-mesh.json + demo/body-mesh.bin"""
import os; os.environ.setdefault("VECLIB_MAXIMUM_THREADS","1" if __name__!="__main__" else "8"); os.environ.setdefault("OPENBLAS_NUM_THREADS",os.environ["VECLIB_MAXIMUM_THREADS"])
import json, sys, time, numpy as np; from pathlib import Path; from koto_fem import *; from radiate import surface; from radiate_mps import radiate; from ports import ports
def main():
    FMAX = 5000; t0 = time.time(); r = solve(nev=430, nair=420, hx=.03, ny=8, ncav=2, nsh=2); keep = (r['f'] < FMAX); say = lambda *a: print(f'[{time.time()-t0:.0f}s]', *a, flush=True)
    say('modes under', FMAX, 'Hz:', keep.sum(), 'solid-only top', r['f_dry'][-1], 'air-only top', r['f_air'][-1])
    c, n, A, w, hole, x = surface(r); H, eta_rad = radiate(c, n, A, w[:, keep], r['f'][keep], x, say=say)
    xs = np.linspace(.09 + .13, .09 + 1.34, 62); port = ports(r, keep, xs)
    f = r['f'][keep]; meta = dict(f=f, wood=r['eta'][keep], rad=eta_rad, air=r['air'][keep], HL=np.abs(H[0]), phL=np.angle(H[0]), HR=np.abs(H[1]), phR=np.angle(H[1]))
    np.savez('modes.npz', port=port, xs=xs, H=H, **{k: meta[k] for k in ('f','wood','rad','air')}); say('saved'); np.set_printoptions(precision=4, suppress=True, linewidth=180)
    for k in range(24): print(f"{f[k]:7.1f} Hz air {meta['air'][k]:.2f} wood loss {meta['wood'][k]:.4f} radiation loss {eta_rad[k]:.4f} |p| {meta['HL'][k]:.3f} {meta['HR'][k]:.3f} biggest up-down shape {np.abs(port[k,0]).max():.2f} sideways {np.abs(port[k,1]).max():.2f}")

if __name__ == '__main__': main()
