"""Solve, radiate and write what the live demo needs: modes.npz (the koto on the floor; pack.py makes docs/body-mesh.bin of it) and modes-stand.npz, modes-stage.npz, modes-desk.npz (the same koto elsewhere, places.py)."""
import os; os.environ.setdefault("VECLIB_MAXIMUM_THREADS","1" if __name__!="__main__" else "8"); os.environ.setdefault("OPENBLAS_NUM_THREADS",os.environ["VECLIB_MAXIMUM_THREADS"])
import json, sys, time, numpy as np; from pathlib import Path; from koto_fem import *; from radiate import surface; from radiate_mps import radiate; from ports import ports; from places import place, settle, heard
def main(where=('floor', 'stand', 'stage', 'desk')):
    FMAX = 5000; t0 = time.time(); r = solve(nev=430, nair=420, hx=.03, ny=8, ncav=2, nsh=2); keep = (r['f'] < FMAX); say = lambda *a: print(f'[{time.time()-t0:.0f}s]', *a, flush=True)
    say('modes under', FMAX, 'Hz:', keep.sum(), 'solid-only top', r['f_dry'][-1], 'air-only top', r['f_air'][-1])
    c, n, A, w, hole, x = surface(r); w = w[:, keep]; f0 = r['f'][keep]; flow = {h: (w[hole & s] * A[hole & s, None]).sum(0) for h, s in (('head', c[0] < .9), ('tail', c[0] > .9))}; xs = np.linspace(.09 + .13, .09 + 1.34, 62); port0 = ports(r, keep, xs); np.set_printoptions(precision=4, suppress=True, linewidth=180)
    for name in where:
        q = place(name); f, V = settle(f0, flow, q['added']); H, rad = radiate(c, n, A, w @ V, f, x, say=say, **q); H = heard(H); m = int((f0 < 800).sum()); port = np.tensordot(V.T, port0, 1).astype(np.float32); mix = V[:m, :m]**2; mix = mix / mix.sum(0); air = r['air'][keep].copy(); eta = r['eta'][keep].copy(); air[:m] = air[:m] @ mix; eta[:m] = eta[:m] @ mix
        np.savez('modes.npz' if name == 'floor' else f'modes-{name}.npz', port=port if name == 'floor' else port[:m], xs=xs, H=H, f=f, wood=eta, rad=rad, air=air, f0=f0, mix=V[:m, :m]); say('saved', name)
        for k in range(16 if name != 'floor' else 24): print(f"{f[k]:7.1f} Hz (free {f0[k]:.1f}) air {air[k]:.2f} wood loss {eta[k]:.4f} radiation loss {rad[k]:.4f} |p| {abs(H[0, k]):.3f} {abs(H[1, k]):.3f} biggest up-down shape {np.abs(port[k,0]).max():.2f} sideways {np.abs(port[k,1]).max():.2f}")

if __name__ == '__main__': main(*([sys.argv[1:]] if sys.argv[1:] else []))
