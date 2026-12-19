from score import *; import json
f0=np.load('f0.npy'); w=np.array([VALID[i] & VALID[25-i] for i in range(13)])[:,:,None]*np.ones(14); fl=REAL.max()-62
d=np.maximum(REAL[:13],fl)-np.maximum(REAL[25:12:-1],fl); d-=(d*w).sum((1,2),keepdims=True)/w.sum((1,2),keepdims=True); print('real koto against itself (same string, two plucks), loudness removed:',np.sqrt((d**2*w).sum()/w.sum()).round(2),'dB')
q=json.load(open('fit_mesh.json')); X=render(f0,q['params'],lead=q['lead']); score(X); sf.write('sim_mesh.wav',X/np.abs(X).max()*.6,FS); m=ref().mean(1); y=X.mean(1)
F=features(X); g=np.median(REAL[:,3:8]-F[:,3:8]); d=np.maximum(REAL,fl)-np.maximum(F+g,fl); d-=(d*VALID[:,:,None]).sum((1,2),keepdims=True)/(VALID[:,:,None]*np.ones(14)).sum((1,2),keepdims=True); print('model, same measure:',np.sqrt((d**2*VALID[:,:,None]).sum()/(VALID.sum()*14)).round(2))
B=lambda f: np.pi**3*10e9*.0011**4/(64*147*(np.sqrt(147/.00105)/2/f)**2)
def dec(x,f,t,a=.03,b=.23,T=.06):
    ts=np.arange(t+a,t+b,.02); v=dB([peak(x,f,q,T,12)[1] for q in ts]); return np.polyfit(ts,v,1)[0]
for s,t in ((0,3.885),(12,8.533),(12,.389),(11,.827),(10,1.144)):
    for nm,x in (('real',m),('sim ',y)): print(nm,'string',s+1,[(n,int(dB(peak(x,n*f0[s]*np.sqrt(1+B(f0[s])*n*n),t+.02,.06,20)[1])),int(dec(x,n*f0[s]*np.sqrt(1+B(f0[s])*n*n),t))) for n in range(1,9) if n*f0[s]<8000])
