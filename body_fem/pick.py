import numpy as np; d=np.load('modes.npz'); f,port,H=d['f'],d['port'].astype(float),d['H']; xs=d['xs']; eta=d['wood']+d['rad']+.01; w=2*np.pi*f
print('Q at 100,500,1k,2k,4k', [round(1/np.median(eta[abs(f/q-1)<.2])) for q in (100,500,1000,2000,4000)], 'radiation share', [round(np.median((d['rad']/eta)[abs(f/q-1)<.2]),3) for q in (100,500,1000,2000,4000)])
out=(port**2).mean((1,2,3))*(abs(H)**2).mean(0)/eta/w; adm=(port**2).mean((1,2,3))/eta
B=[0,250,500,1000,1500,2000,3000,4000,5000]
for lo,hi in zip(B[:-1],B[1:]):
    m=(f>=lo)&(f<hi); r=[]
    for e in (out,adm): q=np.sort(e[m])[::-1]; c=np.cumsum(q)/q.sum(); r.append([int((c<t).sum()+1) for t in (.8,.95)])
    Y=[np.median([abs((port[:,p,s,i]**2*1j*g/(w**2-g**2+1j*w*g*eta)).sum()) for g in 2*np.pi*np.linspace(max(lo,60),hi,40) for s,i in ((1,50),(6,20),(12,6))]) for p in (0,1)]
    print(f'{lo}-{hi} Hz: {m.sum()} modes; for 80/95% of sound {r[0]}, of string coupling {r[1]}; median admittance up-down {Y[0]:.1e} sideways {Y[1]:.1e}')
