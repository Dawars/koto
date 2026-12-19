from multi import *
A=json.load(open('notes.json'))
print('copied samples? best match between two plucks of the same string (1.000 = identical)')
for stem,q in A.items():
    x,_=sf.read(ROOT/'reference'/f'{stem}.wav'); m=x.mean(1); by={}
    for n in q: by.setdefault(round(12*np.log2(n['f0']/293.665)),[]).append(onset(m,n['t']))
    c=[]
    for ts in by.values():
        for a,b in zip(ts[:-1],ts[1:]):
            s=m[int(a*FS):int((a+.3)*FS)]; r=m[int((b-.004)*FS):int((b+.304)*FS)]; k=np.correlate(r,s,'valid'); e=np.sqrt((s**2).sum()*np.convolve(r**2,np.ones(len(s)),'valid')); c.append((k/e).max())
    print(f'  {stem}: median {np.median(c):.3f}, max {max(c):.4f} over {len(c)} pairs, {len(by)} pitches') if c else None
