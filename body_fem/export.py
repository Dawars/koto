"""Solve, radiate and write what the live demo needs: modes.npz (the koto on the floor; pack.py makes docs/body-mesh.bin of it) and modes-stand.npz, modes-stage.npz, modes-desk.npz (the same koto elsewhere, places.py)."""
import os; os.environ.setdefault("VECLIB_MAXIMUM_THREADS","1" if __name__!="__main__" else "8"); os.environ.setdefault("OPENBLAS_NUM_THREADS",os.environ["VECLIB_MAXIMUM_THREADS"])
import json, sys, time, numpy as np; from pathlib import Path; from versions import VERSIONS, MODES, IN_USE; VERSION = next((a for a in sys.argv[1:] if a in VERSIONS), os.environ.get('KOTO_BODY', IN_USE)); os.environ['KOTO_BODY'] = VERSION; from koto_fem import *; from radiate import surface; from radiate_mps import radiate; from ports import ports; from places import place, settle, heard
def main(where=('floor', 'stand', 'stage', 'desk')):
    FMAX = 5000; t0 = time.time(); nev, nair = MODES.get(VERSION, (430, 420)); r = solve(nev=nev, nair=nair, hx=.03, ny=8, ncav=2, nsh=2); keep = (r['f'] < FMAX); say = lambda *a: print(f'[{time.time()-t0:.0f}s]', *a, flush=True)
    say('modes under', FMAX, 'Hz:', keep.sum(), 'solid-only top', r['f_dry'][-1], 'air-only top', r['f_air'][-1])
    c, n, A, w, hole, x = surface(r); w = w[:, keep]; f0 = r['f'][keep]; flow = {h: (w[hole & s] * A[hole & s, None]).sum(0) for h, s in (('head', c[0] < .9), ('tail', c[0] > .9))}; hx_ = P['head_x']; xs = np.linspace(hx_ + .13, hx_ + 1.34, 62); port0 = ports(r, keep, xs); np.set_printoptions(precision=4, suppress=True, linewidth=180)
    for name in where:
        q = place(name); f, V = settle(f0, flow, q['added']); H, rad = radiate(c, n, A, w @ V, f, x, say=say, **q); H = heard(H); m = int((f0 < 800).sum()); port = np.tensordot(V.T, port0, 1).astype(np.float32); mix = V[:m, :m]**2; mix = mix / mix.sum(0); air = r['air'][keep].copy(); eta = r['eta'][keep].copy(); air[:m] = air[:m] @ mix; eta[:m] = eta[:m] @ mix
        OUT.mkdir(parents=True, exist_ok=True); np.savez(OUT / ('modes.npz' if name == 'floor' else f'modes-{name}.npz'), version=VERSION, head=P['head_x'], port=port if name == 'floor' else port[:m], xs=xs, H=H, f=f, wood=eta, rad=rad, air=air, f0=f0, mix=V[:m, :m]); say('saved', name)
        for k in range(16 if name != 'floor' else 24): print(f"{f[k]:7.1f} Hz (free {f0[k]:.1f}) air {air[k]:.2f} wood loss {eta[k]:.4f} radiation loss {rad[k]:.4f} |p| {abs(H[0, k]):.3f} {abs(H[1, k]):.3f} biggest up-down shape {np.abs(port[k,0]).max():.2f} sideways {np.abs(port[k,1]).max():.2f}")

OUT = Path(__file__).parent / ('.' if VERSION == IN_USE else f'test/{VERSION}')
if __name__ == '__main__': w = [a for a in sys.argv[1:] if a not in VERSIONS]; main(*([w] if w else []))
