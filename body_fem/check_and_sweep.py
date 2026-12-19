import numpy as np, sys; from koto_fem import *
np.set_printoptions(precision=1, suppress=True, linewidth=200)
# 1. known answers: solid isotropic bar (Timoshenko) and a closed rigid air box
L,b,h,E,nu,rho=1.8,.06,.06,10e9,.3,500.
m=MeshHex.init_tensor(np.linspace(0,L,31),np.linspace(0,b,3),np.linspace(0,h,3)); B=Basis(m,ElementVector(ElementHex2()),intorder=4)
D=np.zeros((6,6)); la=E*nu/(1+nu)/(1-2*nu); mu=E/2/(1+nu); D[:3,:3]=la; D[range(6),range(6)]+=[2*mu]*3+[mu]*3
w2,U=modes_banded(asm(el,B,D=D),asm(mass,B,rho=rho),B.doflocs,16,(2*np.pi*40)**2); f=np.sqrt(np.maximum(w2[6:],0))/2/np.pi
from scipy.optimize import brentq
def timo(n):                                             # free-free Timoshenko via fine 1-D finite differences would hide errors; use the standard small correction
    bl=[4.730,7.853,10.996][n]; I=h**3*b/12; A=b*h; f0=bl**2/(2*np.pi*L**2)*np.sqrt(E*I/rho/A); r2=I/A/L**2; return f0*(1-.5*r2*bl**2*(1+E/(5/6*mu)) )  # leading order, sinusoidal estimate
print('bar FEM pairs',f[:8],'| estimate',[round(timo(n),1) for n in range(3)],'| axial',round(np.sqrt(E/rho)/2/L,1),'torsion',round(np.sqrt(mu/rho*.1406*6)/2/L,1))
m=MeshHex.init_tensor(np.linspace(0,1.7,31),np.linspace(0,.2,5),np.linspace(0,.04,3)); B=Basis(m,ElementHex2(),intorder=4)
a,_=modes_banded(asm(lap,B),asm(sm,B)/C_AIR**2,B.doflocs,12,1e4); print('air box FEM',np.sqrt(np.maximum(a,0))[:10]/2/np.pi,'| exact',np.sort([C_AIR/2*np.hypot(i/1.7,j/.2) for i in range(10) for j in range(3)])[:10])
# 2. which unknown details matter
def row(name,**k):
    r=solve({**P,**k},nev=26,nair=16,verbose=False); i=int(np.argmax(r['air'][:4])); s=[f'{f:.0f}'+('a' if a>.5 else '') for f,a in zip(r['f'][:13],r['air'])]; print(f'{name:34s}',' '.join(s),flush=True)
print('target (Ando 1986, Coaldrake 2019)  85a 100 132 181 211 365 405 451')
row('base')
for s in (.5,0.): row(f'end_share {s}',end_share=s)
for o in (.15,.3): row(f'brace_open {o}',brace_open=o)
for d in (.03,.08): row(f'hole_delta {d}',hole_delta=d)
row('holes nearer middle',holes=((.30,.42),(1.30,1.42))); row('crown 27',crown=.027); row('crown 38',crown=.038); row('EL 8.4',EL=8.4e9); row('GRT x2, ET x2',GRT=.136e9,ET=.378e9)
