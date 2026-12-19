"""The movable bridge (ji): real outline, its weight, and how it bends and rocks on the koto. Writes docs/ji.js.
Outline: traced from a face-on shop photo of a modern plastic set (normal, small, 13th-string), scaled to the published 57 mm height and 49 mm foot span.
Depth: published 17 mm at the feet; the narrowing toward the top is set so that the weight matches published weights.
In-plane motion only (up-down and sideways); flat elements of varying depth; feet stand on springs = the soft wood."""
import json, numpy as np; from pathlib import Path; from scipy.optimize import brentq; from scipy.sparse.linalg import splu, eigsh; import scipy.sparse as sp
from skfem import MeshTri, Basis, ElementTriP2, ElementVector, BilinearForm, LinearForm, asm; from skfem.helpers import sym_grad, dot, ddot, trace, eye
import gmsh
# right half, mm from the middle and from the floor: top, neck, shoulder, outer leg, foot, arch
OUTER = [(0,56.0),(.7,56.2),(1.1,57),(2.6,57),(3.3,56.3),(3.6,50),(4.2,45),(5.3,41),(7.3,38),(9.6,36.6),(11.6,36.4),(12.5,35.4),(14.2,28),(16.8,20),(20.3,10),(24.5,0)]
ARCH = [(16.2,0),(15.7,6),(13.7,11.5),(10,15.9),(5,18.5),(0,19.3)]
KINDS = {'normal': dict(h=1, w=1, g=25.0), 'small': dict(h=.833, w=.89, g=17.0), 'last': dict(h=1, w=1, g=25.0)}   # published weights 25-26, 17, 28 g (Hakuzo Takasago Gyokuryu); the last one's extra 3 g is its hook, low on one foot, left out of the motion
MAT = {'plastic': dict(E=8.5e9, rho=1500., nu=.33), 'ivory': dict(E=12e9, rho=1800., nu=.3)}                  # [A] melamine moulding; dentine-like ivory
FOOT = .017
def half(k): q = KINDS[k]; return np.array(OUTER)*[q['w'], q['h']], np.array(ARCH)*[q['w'], q['h']]
def outline(k):
    o, a = half(k); r = np.vstack([o, a]); left = r[1:-1][::-1]*[-1, 1]; return np.vstack([r, left])*1e-3
def mesh(k, size=.0011):
    gmsh.initialize(); gmsh.option.setNumber('General.Terminal', 0); p = outline(k); g = gmsh.model.geo
    P = [g.addPoint(x, z, 0, size) for x, z in p]; L = [g.addLine(P[i], P[(i+1) % len(P)]) for i in range(len(P))]; g.addPlaneSurface([g.addCurveLoop(L)]); g.synchronize(); gmsh.model.mesh.generate(2)
    t, c, _ = gmsh.model.mesh.getNodes(); idx = {v: i for i, v in enumerate(t)}; X = c.reshape(-1, 3)[:, :2]; e = gmsh.model.mesh.getElementsByType(2)[1].reshape(-1, 3); T = np.vectorize(idx.get)(e); gmsh.finalize()
    used = np.unique(T); new = -np.ones(len(X), int); new[used] = np.arange(len(used)); return MeshTri(X[used].T, new[T].T)
def build(k, mat='plastic', size=.0011):
    m = mesh(k, size); H = outline(k)[:, 1].max(); M = MAT[mat]; b = Basis(m, ElementVector(ElementTriP2())); one = b.with_element(ElementTriP2())
    vol = lambda top: M0(one, lambda z: FOOT+(top-FOOT)*z/H)
    top = brentq(lambda t: vol(t)*MAT['plastic']['rho']-KINDS[k]['g']*1e-3, .002, .05); d = lambda z: FOOT+(top-FOOT)*z/H
    la, mu = M['E']*M['nu']/(1-M['nu']**2), M['E']/2/(1+M['nu'])                                           # flat-element stiffness
    K = asm(BilinearForm(lambda u, v, w: d(w.x[1])*(la*trace(sym_grad(u))*trace(sym_grad(v))+2*mu*ddot(sym_grad(u), sym_grad(v)))), b); R = asm(BilinearForm(lambda u, v, w: d(w.x[1])*M['rho']*dot(u, v)), b)
    return dict(b=b, K=K.tocsc(), M=R.tocsc(), H=H, top=top, mass=vol(top)*M['rho'], d=d, kind=k)
def M0(one, d): return asm(LinearForm(lambda v, w: d(w.x[1])*v), one).sum()
def on_feet(s, kf):
    """Adds the wood springs: kf N/m per foot up-down, 0.8 of that sideways, spread over the foot face."""
    b = s['b']; m = b.mesh; fc = m.facets_satisfying(lambda x: x[1] < 1e-7, boundaries_only=True); from skfem import FacetBasis
    fb = FacetBasis(m, b.elem, facets=fc); A = 2*np.ptp(m.p[0][np.unique(m.facets[:, fc])][m.p[0][np.unique(m.facets[:, fc])] > 0])
    S = asm(BilinearForm(lambda u, v, w: kf*2/A*(u[1]*v[1]+.8*u[0]*v[0])), fb); return s['K']+S.tocsc()
def notch(s, c): b = s['b']; x = b.doflocs; z = np.zeros(b.N); j = np.flatnonzero((np.abs(x[0]) < 1.2e-3) & (x[1] > s['H']-1.3e-3) & (np.arange(b.N) % 2*0 == 0)); comp = np.zeros(b.N, int); comp[b.get_dofs(elements=True).all('u^2')] = 1; J = j[comp[j] == c]; z[J] = 1/len(J); return z
def lump(s, kf):
    """String notch as one weight on one spring, up-down and sideways: static give, and the lowest resonance that moves the notch."""
    K = on_feet(s, kf); lu = splu(K); w2, V = eigsh(K, 12, s['M'], sigma=0); f = np.sqrt(np.abs(w2))/2/np.pi; out = {}
    for name, c in (('side', 0), ('up', 1)):
        g = notch(s, c); C = g@lu.solve(g); part = (g@V)**2/w2; i = np.argmax(part); out[name] = dict(k=1/C, f=f[i], m=1/C/w2[i], share=part[i]/C)
    return out, f
def exact(s, kf, fr, c, loss=.05):
    K = on_feet(s, kf).astype(complex)*(1+1j*loss); g = notch(s, c); return np.array([g@splu((K-(2*np.pi*q)**2*s['M']).tocsc()).solve(g.astype(complex)) for q in fr])
STAND = {k: (round(float((half(k)[0][-1, 0]+half(k)[1][0, 0])*1e-3), 5), round(float(half(k)[0][0, 1]*1e-3), 5)) for k in KINDS}      # distance between the middles of the feet, height of the string groove
KIND_OF = ['normal', 'small']+['normal']*10+['last']                                                                                    # small one under string 2 (Coaldrake 2019), hooked one under string 13
if __name__ == '__main__':
    kfs = np.geomspace(3e5, 6e7, 12); tab = {}
    for mat in MAT:
        for k in KINDS:
            s = build(k, mat); rows = [lump(s, kf)[0] for kf in kfs]; tab.setdefault(mat, {})[k] = {n: [[float(f'{r[c][q]:.4g}') for r in rows] for q in ('k', 'm')] for n, c in (('up', 'up'), ('side', 'side'))}
            print(f"{k:7s} {mat:8s} {s['mass']*1e3:5.1f} g, depth at top {s['top']*1e3:.1f} mm, free-standing on foot 3e6:", {c: (round(v['f']), round(v['m']*1e3, 1)) for c, v in lump(s, 3e6)[0].items()})
            if k == 'normal' and mat == 'plastic':
                fr = np.array([200, 500, 1000, 2000, 3000, 4000, 5000.])
                for c, n in ((1, 'up'), (0, 'side')):
                    L = lump(s, 3e6)[0][n]; a = np.abs(exact(s, 3e6, fr, c)); b = np.abs(1/(L['k']*(1+.05j)-L['m']*(2*np.pi*fr)**2)); print('   one weight on one spring vs full shape,', n, 'dB at', fr.astype(int), np.round(20*np.log10(b/a), 1))
    out = dict(foot=[float(f'{v:.5g}') for v in kfs], table=tab, stand=STAND, outline={k: np.round(outline(k), 5).tolist() for k in KINDS}, depth=FOOT, kindOf=KIND_OF, mass={m: {k: KINDS[k]['g']*MAT[m]['rho']/MAT['plastic']['rho'] for k in KINDS} for m in MAT})
    Path('../docs/ji.js').write_text('// The real bridge (ji): outline, weight, and its give and moving weight at the string groove against foot stiffness. Written by body_fem/ji.py\nexport const JI = '+json.dumps(out)+';\n'); print('written', STAND)
