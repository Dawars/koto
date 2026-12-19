"""One fitted koto per video. Every simulated koto is scored against all videos at once, so they share the search. python fit_each.py TRIES"""
from fit_multi import *; import time
SHARED = json.load(open('fit_multi.json'))['params']; V0 = np.array([np.log(SHARED[n]) if l else SHARED[n] for n,_,_,l in PAR]); G = {}
def first_video():
    x = ref(); f = np.load('f0.npy'); ts = sorted(NOTES, key=lambda n: n[1]); m = x.mean(1); fl = features_floor(x); out = []
    for i, (s, t) in enumerate(ts):
        if s == 0: continue
        room = (ts[i+1][1] if i+1 < len(ts) else t+1.2)-t; t0 = onset(m, t); F, lv, dc = feat(x, t0, f[s], room); F = np.where(F > fl+6, F, np.nan); F = np.where(F > np.nanmax(F)-48, F, np.nan); out.append(dict(rec='ref', step=int(STEPS[s]), f0=float(f[s]), t=t0, room=room, F=F, lv=lv, dc=dc))
    return out
def share2(d): G.update(d)
def one(v):
    S, P = simulate(dec(v)); return [compare(q, S, P) for q in G.values()]
if __name__ == '__main__':
    A = json.load(open('notes.json')); data = {'ref': first_video()}
    for k in A:
        if k == 'dVrdFOs_Gpk': continue                                        # repeated notes are identical copies: a sampled koto
        q = prep([k]) if A[k] else []
        if len(q) >= 6 and len({n['step'] for n in q}) >= 3: data[k] = q
    print({k: (len(q), len({n['step'] for n in q})) for k, q in data.items()}, flush=True); rng = np.random.default_rng(1); X_, C = [], []; pen = lambda v: .6*np.mean(((v-V0)/(HI-LO))**2)*4
    tries = int(sys.argv[1]); t = time.time()
    with Pool(8, share2, (data,)) as pool:
        batch = [V0]+[np.clip(V0+rng.normal(0, .3, len(PAR))*(HI-LO), LO, HI) for _ in range(95)]
        while True:
            for v, c in zip(batch, pool.map(one, batch, chunksize=1)): X_.append(v); C.append([a+pen(v) for a in c])
            K = np.array(C); print(len(X_), round(time.time()-t), 's', K.min(0).round(2).tolist(), flush=True)
            best = {k: dict(params=dec(X_[int(K[:, i].argmin())]), cost=float(K[:, i].min()), shared=float(K[0, i]), notes=len(data[k])) for i, k in enumerate(data)}; json.dump(best, open('fit_each.json', 'w'), indent=1)
            if len(X_) >= tries: break
            batch = []
            for j in range(48):
                o = np.argsort(K[:, (len(X_)+j) % len(data)])[:10]; a, b, c = [X_[i] for i in rng.choice(o, 3, replace=False)]; top = X_[o[0]]; w = a+rng.uniform(.3, .9)*(b-c)+rng.uniform(0, .6)*(top-a); batch.append(np.clip(np.where(rng.random(len(PAR)) < .85, w, top)+rng.normal(0, .01, len(PAR))*(HI-LO), LO, HI))
