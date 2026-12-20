"""Fit one set of koto settings to four recordings at once. Each recording gets its own loudness, room level and gentle microphone tone
(slope + curve only, so it cannot hide a narrow fault in the koto). python fit_multi.py GENERATIONS | python fit_multi.py score FILE.json"""
import os; os.environ['OPENBLAS_NUM_THREADS']='1'; os.environ['VECLIB_MAXIMUM_THREADS']='1'
import sys; from simnotes import *; from multiprocessing import Pool; from scipy.optimize import differential_evolution
PAR = [('pluckPos',.008,.09,1),('pluckAngle',10,85,0),('release',.03,.8,1),('scrape',.003,1.5,1),('hiss',.1,10,1),('jointLoss',.002,.03,1),('mobility',.5,2.5,1),('stringLoss',.0002,.0025,1),('tanDelta',.003,.015,1),('footStiff',4e5,4e7,1),('bridgeQ',.7,12,1)]
LO = np.array([np.log(a) if l else a for _,a,b,l in PAR]); HI = np.array([np.log(b) if l else b for _,a,b,l in PAR]); STEP = sorted(STRING); ROOMS = (0, .3, .7, 1.2)
X = np.log2(np.sqrt(EDGE[:-1]*EDGE[1:])/1000); BASIS = np.stack([np.ones(len(X)), X, X**2-np.mean(X**2)], 1); TONED = 0; PRIOR = np.diag([0, (1/3)**2, (1/1.0)**2])*25.   # tone: about 3 dB/octave slope, 1 dB curve allowed cheaply
def prep(recs):
    N_ = load(recs, per=3)
    for n in N_: F = n['F']; top = np.nanmax(F) if np.isfinite(F).any() else 0; n['F'] = np.where(F > top-48, F, np.nan)      # quieter than that is codec noise
    return [n for n in N_ if np.isfinite(n['F']).sum() > 30]
def simulate(p, secs=.58):
    q = [dict(step=s, f0=293.665*2**(s/12), room=secs) for s in STEP]; y0 = sim(q, p, secs=secs); out = []
    for g in ROOMS:
        E = {}
        for y, n in zip(y0, q):
            z = with_room(y, g) if g else y; m = y.mean(1); t0 = .045+np.argmax(np.abs(m[2160:5040]) > .12*np.abs(m[2160:5040]).max())/FS
            F = feat(z, t0, n['f0'], .035)[0] if 0 else bandsonly(z, t0); E[n['step']] = F
        out.append(E)
    P = {n['step']: feat(y, .05, n['f0'], secs)[1:] for y, n in zip(y0, q)}; return out, P
def bandsonly(x, t0):
    F = np.full((len(DT), len(EDGE)-1), np.nan)
    for j, d in enumerate(DT):
        a = int((t0+d)*FS)-N//2+200; s = x[a:a+N]
        if len(s) == N: F[j] = 10*np.log10(((np.abs(np.fft.rfft(s*W1[:, None], 4096, axis=0))**2).mean(1)) @ BM.T + 1e-12)
    return F
def compare(N_, S, P, detail=False):
    res = {}; B, D_ = [], {}
    for rec in dict.fromkeys(n['rec'] for n in N_):
        q = [n for n in N_ if n['rec'] == rec]; best = None
        for g, E in zip(ROOMS, S):
            D = np.array([n['F']-E[n['step']] for n in q]); D = D-np.nanmedian(D, axis=(1, 2), keepdims=True); tone = np.zeros(BASIS.shape[1])
            for _ in range(3):
                R = np.clip(D - (BASIS@tone), -15, 15)+BASIS@tone; ok = np.isfinite(R); A = BASIS[np.nonzero(ok)[2]]; tone = np.linalg.solve(A.T@A+PRIOR*len(q), A.T@R[ok])
            R = D-BASIS@tone; R = R-np.nanmedian(R, axis=(1, 2), keepdims=True); c = np.sqrt(np.nanmean(np.clip(R, -15, 15)**2))
            if best is None or c < best[0]: best = (c, g, tone, R)
        dl = np.array([[np.log2(max(a, 3)/max(b, 3)) if np.isfinite(a+b) else np.nan for a, b in zip(n['dc'][:8], P[n['step']][1][:8])] for n in q]); ll = np.array([n['lv'][:8]-P[n['step']][0][:8] for n in q]); ll = ll-np.array([np.interp(np.log2(n['f0']*np.arange(1, 9)/1000), X, BASIS@best[2]) for n in q])*TONED; ll = ll-np.nanmedian(ll, 1, keepdims=True)
        res[rec] = (best[0], np.sqrt(np.nanmean(np.clip(dl, -2, 2)**2)), np.sqrt(np.nanmean(np.clip(ll, -20, 20)**2)), best[1], best[2], best[3])
    c = np.mean([v[0]+2.0*v[1]+.15*v[2] for v in res.values()]); return (c, res) if detail else c
def dec(v): return {n: float(np.exp(x) if l else x) for (n,_,_,l), x in zip(PAR, v)}
def cost(v):
    c = compare(DATA, *simulate(dec(v))); return c if np.isfinite(c) else 99.
DATA = None
def share(d): global DATA; DATA = d
OLD = dict(pluckPos=.049, pluckAngle=74, release=.16, scrape=.056, hiss=3.35, jointLoss=.004, mobility=1.48, stringLoss=.0006, tanDelta=.0095, footStiff=3e6, bridgeQ=1)
def show(name, p, recs):
    c, r = compare(prep(recs), *simulate(p), detail=True); print(f'{name}: total {c:.3f}'); [print(f'  {k}: bands {v[0]:.2f} dB | decay off by x{2**v[1]:.2f} | partials {v[2]:.1f} dB | room {v[3]} | mic tone {v[4][1]:.1f} dB/oct, {v[4][2]:.1f}') for k, v in r.items()]; return r
if __name__ == '__main__':
    if sys.argv[1] == 'score':
        p = {**OLD, **json.load(open(sys.argv[2]))['params']}; [show(a, b, r) for r in (FIT, TEST) for a, b in (('before', OLD), ('after', p))]; sys.exit()
    DATA = prep(FIT); print(len(DATA), 'notes', flush=True); import time; t = time.time(); print('before', round(compare(DATA, *simulate(OLD)), 3), 'one try takes', round(time.time()-t, 1), 's', flush=True)
    if sys.argv[1] == '0': sys.exit()
    c = {**OLD, **{k: v for k, v in json.load(open('fit_multi.json'))['params'].items() if k in OLD}}   # start from the last fit
    c; c = np.array([np.log(c[n]) if l else c[n] for n,_,_,l in PAR]); rng = np.random.default_rng(5)
    init = np.clip(c+rng.normal(0, .3, (40, len(PAR)))*(HI-LO)*np.r_[[0], np.ones(39)][:, None], LO, HI)
    with Pool(8, share, (DATA,)) as pool: r = differential_evolution(cost, list(zip(LO, HI)), init=init, maxiter=int(sys.argv[1]), tol=0, seed=2, workers=pool.map, updating='deferred', polish=False, mutation=(.4, .9), recombination=.8, callback=lambda intermediate_result: print(round(intermediate_result.fun, 3), json.dumps({k: float(f'{v:.3g}') for k, v in dec(intermediate_result.x).items()}), flush=True))
    json.dump(dict(params=dec(r.x), cost=r.fun), open('fit_multi.json', 'w')); print('best', r.fun)
