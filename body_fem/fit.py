import numpy as np; from koto_fem import *
np.set_printoptions(precision=0, suppress=True, linewidth=200)
def row(name,mesh={},**k):
    r=solve({**P,**k},nev=26,nair=16,verbose=False,**mesh); s=[f'{f:.0f}'+('a' if a>.5 else '') for f,a in zip(r['f'][:15],r['air'])]; print(f'{name:40s}',' '.join(s),flush=True)
print('target 85a 100 132 181 211 365 405 451')
H=((.06,.16),(1.66,1.76))
row('holes at ends',end_share=.2,holes=H)
row('holes at ends, narrow brace gap',end_share=.2,holes=H,brace_open=.21)
row('holes in, narrow gap',end_share=.2,brace_open=.21)
row('holes in, narrow gap, delta .08',end_share=.2,brace_open=.21,hole_delta=.08)
row('holes at ends, narrow, delta .08',end_share=.2,holes=H,brace_open=.21,hole_delta=.08)
row('  same, finer mesh',dict(hx=.025,ny=12,ncav=2,nsh=3),end_share=.2,holes=H,brace_open=.21)
