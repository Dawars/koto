import os; os.environ['OPENBLAS_NUM_THREADS']='1'; os.environ['VECLIB_MAXIMUM_THREADS']='1'
import sys, json; from score import *; from multiprocessing import Pool
from scipy.optimize import differential_evolution
PAR = [('lead',0,.008,0),('pluckPos',.008,.09,1),('pluckAngle',10,85,0),('release',.03,.8,1),('scrape',.003,1.5,1),('hiss',.1,10,1),('jointLoss',.002,.03,1),('mobility',.6,1.7,1),('room',.02,1.2,1)]
F0 = np.load('f0.npy'); LO = np.array([np.log(a) if l else a for _,a,b,l in PAR]); HI = np.array([np.log(b) if l else b for _,a,b,l in PAR])
def dec(v): p = {n: float(np.exp(x) if l else x) for (n,_,_,l), x in zip(PAR, v)}; return p.pop('lead'), p
def cost(v):
    lead, p = dec(v)
    try: g = p.pop('room'); return score(with_room(render(F0, p, body=BODY, lead=lead), g))
    except Exception: return 99.
BODY = sys.argv[1]; GEN = int(sys.argv[2]) if len(sys.argv) > 2 else 22
if __name__ == '__main__':
    c = dict(lead=.0015, pluckPos=.045, pluckAngle=60, release=.08, scrape=.03, hiss=3, jointLoss=.006, mobility=1.2, room=.3); c = np.array([np.log(c[n]) if l else c[n] for n,_,_,l in PAR]); rng = np.random.default_rng(3)
    init = np.clip(c + rng.normal(0, .28, (32, len(PAR))) * (HI - LO) * np.r_[[0], np.ones(31)][:, None], LO, HI)
    with Pool(8) as pool:
        r = differential_evolution(cost, list(zip(LO, HI)), init=init, maxiter=GEN, tol=0, seed=1, workers=pool.map, updating='deferred', polish=False, mutation=(.4,.9), recombination=.8, callback=lambda x, convergence: print(round(cost(x),3), flush=True))
    lead, p = dec(r.x); print(BODY, 'best', round(r.fun,3), 'lead ms', round(1000*lead,1), json.dumps({k: float(f'{v:.3g}') for k, v in p.items()})); json.dump(dict(lead=lead, params=dict(p), cost=r.fun), open(f'fit_{BODY}.json','w')); g = p.pop('room'); score(with_room(render(F0, p, body=BODY, lead=lead), g), detail=True)
