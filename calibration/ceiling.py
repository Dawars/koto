"""How different are two real kotos by the same measure, and what is left wrong in the simulator?"""
from fit_multi import *; np.set_printoptions(linewidth=170, suppress=True, precision=1); import warnings; warnings.simplefilter('ignore')
A = prep(FIT+TEST[:2]); recs = list(dict.fromkeys(n['rec'] for n in A)); p = json.load(open('fit_multi.json'))['params']; S, P = simulate(p); rows = []
for a in recs:
    R = {s: [n for n in A if n['rec'] == a and n['step'] == s] for s in STEP}; R = {s: v for s, v in R.items() if v}
    ref = {s: np.nanmean([n['F']-np.nanmedian(n['F']) for n in v], 0) for s, v in R.items()}; rp = {s: (np.nanmean([n['lv'] for n in v], 0), np.nanmean([n['dc'] for n in v], 0)) for s, v in R.items()}
    for b in recs:
        if a == b: continue
        q = [n for n in A if n['rec'] == b and n['step'] in ref]
        if len(q) < 4: continue
        real, rr = compare(q, [ref]*4, rp, True); simc, ss = compare(q, S, P, True); rows.append((rr[b][0], ss[b][0], rr[b][1], ss[b][1], rr[b][2], ss[b][2], real, simc))
m = np.mean(rows, 0); print(f'real koto vs real koto | simulator vs real koto, same notes, {len(rows)} pairs\n bands dB {m[0]:.2f} | {m[1]:.2f}\n decay off by x{2**m[2]:.2f} | x{2**m[3]:.2f}\n partials dB {m[4]:.1f} | {m[5]:.1f}\n total {m[6]:.2f} | {m[7]:.2f}')
c, r = compare(A, S, P, True); st = np.array([n['step'] for n in A]); Rs = np.concatenate([v[5] for v in r.values()])
print('left over, real minus simulated, dB; bands', EDGE[:-1].astype(int))
for lo, hi, nm in ((-8, -3, 'low strings'), (-1, 6, 'middle'), (6, 20, 'high')):
    q = (st >= lo) & (st < hi); print(nm, q.sum()); [print(f'  {DT[j]*1000:4.0f} ms', np.nanmedian(Rs[q, j], 0)) for j in (0, 2, 4, 6, 8, 10)]
for lo, hi, nm in ((-8, -3, 'low strings'), (-1, 6, 'middle'), (6, 20, 'high')):
    q = [n for n in A if lo <= n['step'] < hi]; z = lambda L: np.nanmedian(L-np.nanmax(L, 1, keepdims=True), 0)
    print(nm, 'levels real', z(np.array([n['lv'] for n in q])), '\n   sim', z(np.array([P[n['step']][0] for n in q])), '\n   decay real', np.nanmedian([n['dc'] for n in q], 0), '\n   sim', np.nanmedian([P[n['step']][1] for n in q], 0))
