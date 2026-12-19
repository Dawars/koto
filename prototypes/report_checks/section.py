import numpy as np
W,H=.25,.085; side,back=.015,.010; Hs=.045  # side height 4.5 cm, arch above
dy=2e-4; y=np.arange(-W/2,W/2,dy)+dy/2; z=np.arange(0,H,dy)+dy/2
Y,Z=np.meshgrid(y,z,indexing='ij')
top=lambda y:Hs+(H-Hs)*(1-(2*y/W)**2)
def sec(crown):
    t=crown*(1-0.22*np.abs(2*Y/W))          # shoulders ~22% thinner
    outer=Z<top(Y)
    cav=(np.abs(Y)<W/2-side)&(Z>back)&(Z<top(Y)-t)
    m=outer&~cav; A=m.sum()*dy*dy; zc=(Z*m).sum()*dy*dy/A
    return A,((Z-zc)**2*m).sum()*dy*dy
L=1.82; rho=260
A0,I0=sec(.032); extra=6.6-rho*A0*L
for c in (.020,.024,.028,.032,.036,.040):
    A,I=sec(c); row=[]
    for E in (4.5e9,7.3e9,8.4e9):
        row.append(22.373/(2*np.pi*L**2)*np.sqrt(E*I/((rho*A*L+extra)/L)))
    print(f"crown {c*1e3:.0f} mm A {A*1e4:.0f} cm2 I {I*1e8:.0f} cm4 wood {rho*A*L:.1f} kg f1(4.5/7.3/8.4 GPa)",[round(v) for v in row])
print('extra mass',extra,'flat 32mm plate f1',22.373/(2*np.pi*L**2)*np.sqrt(7.3e9*.032**2/12/rho))
