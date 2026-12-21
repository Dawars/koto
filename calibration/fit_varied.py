"""Refit the shared settings on performances: every player counts the same. python fit_varied.py GENERATIONS"""
from varied import *
PAR = [('pluckPos',.028,.055,1),('contact',1,25,1),('pluckAngle',10,88,0),('release',.03,.9,1),('scrape',.002,1.5,1),('hiss',.1,20,1),('jointLoss',.002,.08,1),('mobility',.4,2.5,1),('stringLoss',.0001,.0025,1),('tanDelta',.003,.02,1),('footStiff',4e5,4e7,1),('bridgeQ',.4,12,1)]
now = dict(pluckPos=.035,contact=4,pluckAngle=71.9,release=.464,scrape=.00553,hiss=7.04,jointLoss=.0297,mobility=.681,stringLoss=.000251,tanDelta=.00767,footStiff=1.05e7,bridgeQ=.723)
LO = np.array([np.log(a) if l else a for _,a,b,l in PAR]); HI = np.array([np.log(b) if l else b for _,a,b,l in PAR])
dec = lambda v: {n: float(np.exp(x) if l else x) for (n,_,_,l), x in zip(PAR, v)}; DATA = None
def fade(N_,P):                                                                 # mean bias of the fading of overtones 1-6, octaves of speed
    return float(np.mean([abs(np.nanmedian([np.log2(max(n['dc'][k],3)/max(P[n['step']][1][k],3)) for n in N_ if np.isfinite(n['dc'][k])])) for k in range(6)]))
def share(d): global DATA; free() if fm.TONED == 0 else None; DATA = d; fm.STEP = sorted({n['step'] for n in d})
def cost(v):
    try: S = fm.simulate(dec(v)); c = total(players(DATA, V_FIT, *S))+1.0*fade(DATA,S[1])+.25*float(np.sqrt(np.mean(split(DATA,S[1],V_FIT)[0]**2)))+.2*float(np.sqrt(np.mean(colour(DATA, V_FIT, *S)[1:-1]**2)))
    except Exception: return 99.
    return c if np.isfinite(c) else 99.
if __name__ == '__main__':
    D = single(get(V_FIT, per=3, most=36), now); share(D); rng = np.random.default_rng(7); c = np.array([np.log(now[n]) if l else now[n] for n,_,_,l in PAR]); print(len(D), 'notes', len(fm.STEP), 'pitches, now', round(cost(c), 3), flush=True)
    init = np.clip(c+rng.normal(0, .25, (32, len(PAR)))*(HI-LO)*np.r_[[0], np.ones(31)][:, None], LO, HI)
    def say(intermediate_result): r = intermediate_result; json.dump(dict(params=dec(r.x), cost=float(r.fun)), open('fit_varied.json', 'w')); print(round(r.fun, 3), json.dumps({k: float(f'{v:.3g}') for k, v in dec(r.x).items()}), flush=True)
    with Pool(8, share, (D,)) as pool: r = differential_evolution(cost, list(zip(LO, HI)), init=init, maxiter=int(sys.argv[1]), tol=0, seed=13, workers=pool.map, updating='deferred', polish=False, mutation=(.4, .9), recombination=.8, callback=say)
    print('DONE', r.fun)
