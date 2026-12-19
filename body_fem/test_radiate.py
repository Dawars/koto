import os; os.environ.setdefault('VECLIB_MAXIMUM_THREADS','1'); os.environ.setdefault('OPENBLAS_NUM_THREADS','1')
import numpy as np, time; from koto_fem import *; from radiate import *
if __name__=='__main__':
    np.set_printoptions(linewidth=200,suppress=True)
    for mesh in (dict(hx=.035),dict(hx=.025,ny=12)):
        r=solve(nev=60,nair=40,verbose=False,**mesh); c,n,A,w,hole,x=surface(r); pick=[0,1,2,3,4,5,8,20]; t=time.time()
        test=[n[2], np.cos(3*np.pi*c[0]/1.82)*n[2], np.cos(6*np.pi*c[0]/1.82)*np.cos(np.pi*c[1]/.25)*n[2], hole*1.]; f=np.r_[100.,300,1500,85,r['f'][pick]]
        H,e=radiate(c,n,A,np.column_stack([*test,w[:,pick]]),f,x,say=lambda *_:None); print(len(A),f'faces {time.time()-t:.0f}s\n Hz  ',f.round(),'\n |pL|',np.abs(H[0]).round(3),'\n loss',e.round(6))
