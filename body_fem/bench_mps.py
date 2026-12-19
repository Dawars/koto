import os; os.environ.setdefault('VECLIB_MAXIMUM_THREADS','1')
import numpy as np, time; from koto_fem import *; import radiate as C
if __name__=='__main__':
    import radiate_mps as M; r=solve(nev=430,nair=420,hx=.03,verbose=False); k=np.flatnonzero(r['f']<5000)[::7]; c,n,A,w,hole,x=C.surface(r); f=r['f'][k]; W=w[:,k]; print(len(A),'faces',len(k),'modes')
    t=time.time(); H,e=C.radiate(c,n,A,W,f,x,say=lambda*_:None); tc=time.time()-t; t=time.time(); Hm,em=M.radiate(c,n,A,W,f,x); tm=time.time()-t
    d=np.abs(Hm-H).max(0)/np.abs(H).max(0); print(f'CPU 8 processes {tc:.1f}s, Metal {tm:.1f}s | pressure difference median {np.median(d):.1e} max {d.max():.1e} (at {f[d.argmax()]:.0f} Hz) | power difference max {np.abs(em/e-1).max():.1e}')
