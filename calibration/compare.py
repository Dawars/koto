from score import *; import json, matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
f0=np.load('f0.npy'); q=json.load(open('fit_mesh.json')); p=dict(q['params']); g=p.pop('room'); X={'real':ref()}
for b in ('mesh','sketch'): X[b]=with_room(render(f0,p,body=b,lead=q['lead']),g)
X['v1 (first version)']=np.repeat(sf.read('sim_before.wav')[0][:,None],2,1)
for k,x in X.items(): 
    if k!='real': print('==',k); score(x,detail=True)
    sf.write('cmp_'+k.split()[0]+'.wav',x/np.abs(x).max()*.7,FS)
fig,a=plt.subplots(4,1,figsize=(15,15),sharex=True)
from scipy.signal import stft
for ax,(k,x) in zip(a,X.items()): f,t,Z=stft(x.mean(1),FS,nperseg=2048,noverlap=1536); D=20*np.log10(abs(Z)+1e-7); ax.pcolormesh(t,f/1000,D-np.percentile(D,99.8),vmin=-60,vmax=0,shading='auto'); ax.set_ylim(0,12); ax.set_title(k); ax.set_ylabel('kHz')
plt.tight_layout(); plt.savefig('compare.png',dpi=65)
