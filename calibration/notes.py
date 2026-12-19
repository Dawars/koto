"""Find clean, lone koto notes in every recording: pitched, sudden, and followed by enough quiet. Writes notes.json + the clips (notes.npz)."""
import json; from common import *; from scipy.signal import stft, find_peaks
STIFF = lambda f: np.pi**3*10e9*.0011**4/(64*147*(np.sqrt(147/.00105)/2/f)**2); part = lambda f, n: n*f*np.sqrt((1+STIFF(f)*n*n)/(1+STIFF(f)))
def pitch(s):                                                                  # comb over stiff-string partials, 140-1000 Hz
    S = np.abs(np.fft.rfft(s*np.hanning(len(s)), 1<<17)); fr = FS/(1<<17); C = np.sqrt(S); best = []
    for f in 140*2**(np.arange(0, 2.84, 1/240)):
        n = np.arange(1, 9); i = np.round(part(f, n)/fr).astype(int); j = np.round(part(f, n-.5)/fr).astype(int); best.append((np.mean([C[a-3:a+4].max() for a in i]) - np.mean([C[a-3:a+4].max() for a in j]), f))
    v, f = max(best); P = S**2; tot = P[int(120/fr):int(6000/fr)].sum(); h = sum(P[int(part(f, k)/fr)-60:int(part(f, k)/fr)+60].sum() for k in range(1, 14) if part(f, k) < 6000); return f, h/tot
def find(x):
    m = x.mean(1); f, t, Z = stft(m, FS, nperseg=1024, noverlap=1024-128); M = np.log(np.abs(Z)/np.abs(Z).max()+3e-5); fl = np.maximum(M[:, 3:]-M[:, :-3], 0)[8:260].mean(0); p, _ = find_peaks(fl, height=.45, distance=30); on = t[p+1]; out = []
    for i, a in enumerate(on):
        nx = on[i+1] if i+1 < len(on) else len(m)/FS; seg = m[int((a+.03)*FS):int((a+.28)*FS)]
        if nx-a < .55 or a < .12 or len(seg) < .25*FS: continue
        e = lambda b, T: np.sqrt(np.mean(m[int(b*FS):int((b+T)*FS)]**2)+1e-14); jump = dB(e(a+.01, .06)/e(a-.08, .06))
        if jump < 12: continue
        f0, h = pitch(seg)
        if h < .6: continue
        lev = dB(np.array([e(a+.03, .05), e(a+min(nx-a-.06, .5), .05)])); 
        if lev[1]-lev[0] > -2: continue
        out.append(dict(t=float(a), f0=float(f0), room=float(nx-a), harm=float(h), jump=float(jump), rms=float(lev[0])))
    return out
if __name__ == '__main__':
    A = {}
    for p in sorted((ROOT/'reference').glob('*.wav')):
        if p.stem == 'ref': continue
        x, _ = sf.read(p); q = find(x); A[p.stem] = q; st = [round(12*np.log2(n['f0']/293.665), 1) for n in q]; print(p.stem, len(q), 'notes; semitones from D4:', st[:40])
    json.dump(A, open('notes.json', 'w'))
