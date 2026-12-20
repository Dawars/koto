"""Like simnotes.load / fit_multi, but for notes of any tuning: the nearest semitone instead of the hirajoshi steps on D."""
import simnotes, fit_multi as fm, sys, os, json, numpy as np
from fit_multi import *
WAV = [Path(p) for p in os.environ.get('WAVS', '').split(':') if p]+[ROOT/'reference']
def wav(stem): return next(d/f'{stem}.wav' for d in WAV if (d/f'{stem}.wav').exists())
_k = np.array(sorted(STRING)); _v = np.array([STRING[k] for k in _k]); STEPS_ = range(-10, 23)
simnotes.STRING.update({s: int(_v[np.argmin(abs(_k-s))]) for s in STEPS_ if s not in STRING}); fm.STEP = list(STEPS_)
def load(stems, per=3, most=40, A=None):
    A = A or json.load(open('notes_varied.json')); out = []
    for stem in stems:
        x, _ = sf.read(wav(stem)); m = x.mean(1); cnt = {}; fl = features_floor(x); k = 0
        for n in sorted(A[stem], key=lambda n: -n['room']*n['harm']):
            st = int(round(12*np.log2(n['f0']/293.665)))
            if st not in STEPS_ or cnt.get(st, 0) >= per or k >= most: continue
            cnt[st] = cnt.get(st, 0)+1; k += 1; t0 = onset(m, n['t']); F, lv, dc = feat(x, t0, n['f0'], n['room']); F = np.where(F > fl+6, F, np.nan)
            top = np.nanmax(F) if np.isfinite(F).any() else 0; F = np.where(F > top-48, F, np.nan)
            if np.isfinite(F).sum() > 30: out.append(dict(rec=stem, step=st, f0=n['f0'], t=t0, room=n['room'], F=F, lv=lv, dc=dc))
    return out
# players by number; each counts the same. Audio is looked for in the folders of WAVS=a:b and in reference/. One more check recording is private and not listed
V_FIT = dict(zip(range(1, 8), [['9Ok7dypEQxw', 'y44s0GHRFks'], ['qSYQPFxqDBw', 'qwRy3xzdQbU', 'JrheY2sDO3U'], ['TMJA-cwsvxU'], ['pmtP5S43JW0', 'tfJVnklPTHw'], ['qOGoKR64xtA', 'WiMo8F6rKA8'], ['8rIrT5mUmSY'], ['X2wq2mcIaw8']]))
V_TEST = dict(zip(range(8, 17), [['nQH4jZq6FTc', '-3p7SAafsAw'], ['-XW0fVs0Xuc'], ['tg6ypk3P9Co'], ['LrQiEXOiEto'], ['qL6na3eqp2c'], ['C4OiryV4DOU'], ['H9mgP5woKWE', 'VFK8_9RcaOc'], ['rAatHbZZQf8'], ['xGASEtCvA-s']]))
def get(W, **k): return load([r for v in W.values() for r in v], **k)
def players(N_, W, S, P):                                                      # {player: (bands dB, decay factor log2, partials dB, total)}, recordings of one player averaged
    _, r = fm.compare(N_, S, P, detail=True); ok = lambda v: np.isfinite(v[0]+v[1]+v[2]); return {w: np.mean([(r[i][0], r[i][1], r[i][2], r[i][0]+2*r[i][1]+.15*r[i][2]) for i in v if i in r and ok(r[i])], 0) for w, v in W.items() if any(i in r and ok(r[i]) for i in v)}
def total(p): return float(np.mean([v[3] for v in p.values()]))

def free():                                                                     # each recording its own colour in every band: microphone, room and place together
    n = len(fm.X); fm.BASIS = np.hstack([fm.BASIS[:, :3], np.eye(n)]); fm.PRIOR = np.diag([0, (1/3)**2, 1.]+[(1/4)**2]*n)*25.; fm.TONED = 1
def colour(N_, W, S, P):                                                       # what all the recordings share of that colour: the koto, or what all microphones share
    r = fm.compare(N_, S, P, detail=True)[1]; return np.mean([np.mean([r[i][4][3:] for i in v if i in r], 0) for v in W.values()], 0)
# recording minus simulation = note + colour of that recording at this frequency + something that belongs to the overtone number. No microphone can make the last one
def split(N_,P,W,lam=1.):                                                       # rec-sim = note + recording colour(f) + shared b(k)
    EDG=np.log2(np.array([110,160,220,300,400,550,750,1000,1400,2000,2800,4000,6000])); recs=list(dict.fromkeys(n['rec'] for n in N_)); nb=len(EDG)-1; K=8; rows=[];y=[];w=[]
    per={r:w_ for w_,v in W.items() for r in v}; cn={r:sum(n['rec']==r for n in N_) for r in recs}
    n0=len(N_); n1=n0+nb*len(recs); tot=n1+K
    A=np.zeros((tot,tot)); b=np.zeros(tot); data=[]
    for i,n in enumerate(N_):
        for k in range(K):
            d=n['lv'][k]-P[n['step']][0][k]; f=np.log2(n['f0']*(k+1)); j=np.searchsorted(EDG,f)-1
            if np.isfinite(d) and 0<=j<nb: data.append((i,n0+nb*recs.index(n['rec'])+j,n1+k,d,1/cn[n['rec']]))
    wt=np.array([v[4] for v in data]); 
    for it in range(8):
        A[:]=0;b[:]=0
        for (i,j,k,d,_),q in zip(data,wt):
            for a in (i,j,k): b[a]+=q*d; A[a,i]+=q; A[a,j]+=q; A[a,k]+=q
        A[np.arange(n0,n1),np.arange(n0,n1)]+=lam*.05; A[np.arange(n1,tot),np.arange(n1,tot)]+=1e-3; A[np.arange(n0),np.arange(n0)]+=1e-6
        x=np.linalg.solve(A,b); r=np.array([d-x[i]-x[j]-x[k] for i,j,k,d,_ in data]); wt=np.array([v[4] for v in data])/np.sqrt(1+(r/6)**2)
    C=x[n0:n1].reshape(len(recs),nb); B=x[n1:]; return B-B.mean(),np.nanmean(C-C.mean(1,keepdims=True),0),EDG,np.sqrt(np.mean(r**2))
def single(N_, now):                                                                  # two strings an octave apart sound like one note with strong even overtones: leave those out
    P = {}; st = sorted({n['step'] for n in N_}); q = [dict(step=s, f0=293.665*2**(s/12), room=.58) for s in st]
    for n, y in zip(q, sim(q, now, secs=.58)): P[n['step']] = feat(y, .05, n['f0'], .58)[1]
    eo = lambda n: (lambda d: np.nanmean(d[[1, 3, 5]])-np.nanmean(d[[0, 2, 4]]))(n['lv'][:8]-P[n['step']][:8]); return [n for n in N_ if n['step'] > 8 or not eo(n) > 12]
if __name__ == '__main__':                                                     # first find the lone notes
    from notes import find; json.dump({i: find(sf.read(wav(i))[0]) for W in (V_FIT, V_TEST) for q in W.values() for i in q}, open('notes_varied.json', 'w'))
