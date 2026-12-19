"""Loss of real string partials against frequency: decay of every partial that stands alone, from the notes themselves."""
from common import *; from scipy.optimize import nnls
m = ref().mean(1); f0 = np.load('f0.npy'); B = lambda f: np.pi**3*10e9*.0011**4/(64*147*(np.sqrt(147/.00105)/2/f)**2); fp = lambda s, n: n*f0[s]*np.sqrt((1+B(f0[s])*n*n)/(1+B(f0[s])))
rows = []
for i, (s, t) in enumerate(NOTES):
    end = NOTES[i+1][1] if i < 25 else t + 1.2; end = min(end, t + .5) if i != 12 else t + .6
    for n in range(2, 30):
        f = fp(s, n)
        if f > 9000: break
        others = [fp(q, k) for q in range(13) if q != s for k in range(1, 40)]
        if min(abs(o - f) for o in others) < 22: continue                     # another string would be in the way
        T = .06; ts = np.arange(t + .03, end - T - .01, .012); g, _ = peak(m, f, t + .04, .1, 15); v = dB([amp(m, g, q, T) for q in ts]); before = dB(amp(m, g, t - .07, T)); keep = v > max(before + 6, -78)
        k = len(v) if keep.all() else np.argmin(keep)
        if k < 6: continue
        p, r = np.polyfit(ts[:k], v[:k], 1, full=True)[:2]; rms = np.sqrt(r[0]/k) if len(r) else 9
        if rms < 2.2 and p[0] < -3: rows.append((s+1, n, f, -p[0], -p[0]/27.29/f, rms))
R = np.array(rows); print(len(R), 'clean partials'); 
for a, b in ((300,700),(700,1200),(1200,1800),(1800,2600),(2600,3600),(3600,5000),(5000,9000)):
    q = R[(R[:,2]>=a)&(R[:,2]<b)]
    for nm, w in (('strings 1-6', q[q[:,0]<=6]), ('strings 7-13', q[q[:,0]>6])): 
        if len(w): print(f'{a}-{b} Hz {nm}: {len(w)} partials, loss factor median {np.median(w[:,4]):.5f} (quartiles {np.percentile(w[:,4],25):.5f}-{np.percentile(w[:,4],75):.5f}) = {np.median(w[:,3]):.0f} dB/s')
f = R[:,2]; M = .0011/4*np.sqrt(2*np.pi*f/1.5e-5); rho = .00105/(np.pi*.0011**2/4); air = 1.2/rho*(2*np.sqrt(2)*M+1)/M**2*1.3; EI = 10e9*np.pi*.0011**4/64; kk = (2*np.pi*f/374.2)**2; st = EI*kk/(147+EI*kk)
A = np.column_stack([np.ones_like(f), st]); y = R[:,4] - air; w = np.ones_like(f)
for _ in range(30): x, _r = nnls(A*w[:,None], y*w); w = 1/np.sqrt(np.maximum(abs(A@x-y), 1e-4))
print('air part at 1k, 4k', np.interp([1000,4000], np.sort(f), np.sort(air)[::-1]).round(5), '| constant loss', x[0].round(5), 'bending tan delta', x[1].round(4))
