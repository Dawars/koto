# python figures_table.py name=figures.json ...: the figures side by side for several groups of recordings
import json, sys, numpy as np, collections
def col(rows, i): return np.array([np.nan if r[i] is None else r[i] for r in rows], float)
md = lambda v: np.nan if len(v) == 0 else float(np.nanmedian(v))
rows = collections.OrderedDict(); names = []
def put(k, v, fmt='{:.2f}'): rows.setdefault(k, []).append('-' if v is None or (isinstance(v, float) and np.isnan(v)) else fmt.format(v))
for a in sys.argv[1:]:
    nm, f = a.split('='); names.append(nm); J = json.load(open(f)); R = collections.defaultdict(list, J['R']); mins = sum(J['secs'].values()) / 60; per = lambda n: n / mins
    put('minutes', mins, '{:.0f}'); put('pieces', len({tuple(r[0][:2]) for r in R['single']}), '{}'); put('notes a second', sum(J['notes'].values()) / mins / 60)
    S = R['same']; g = col(S, 1); dl = col(S, 5)
    put('same string twice in a row, under 0.25 s apart: a minute', per((g < .25).sum())); put('  .. 0.25-0.7 s apart: a minute', per(((g >= .25) & (g < .7)).sum()))
    put('  second stroke against first, under 0.25 s: dB', md(dl[g < .25]), '{:+.1f}'); put('  .. softer by over 2 dB: %', 100 * np.nanmean(dl[g < .25] < -2), '{:.0f}'); put('  .. louder by over 2 dB: %', 100 * np.nanmean(dl[g < .25] > 2), '{:.0f}')
    D = R['diff']; gd = col(D, 1); put('  other strings, same gaps: softer by over 2 dB: %', 100 * np.nanmean(col(D, 5)[gd < .25] < -2), '{:.0f}')
    C = R['chain']; c3 = [c for c in C if c[1] >= 3]; put('one string 3 times or more (under 0.35 s apart): a minute', per(len(c3)))
    if c3:
        put('  time between strokes: ms', 1000 * md([np.median(c[2]) for c in c3]), '{:.0f}'); zz = np.array([c[3][1] - (c[3][0] + c[3][2]) / 2 for c in c3]); en = np.array([c[3][2] - c[3][0] for c in c3]); put('  alternation (0.75 = none)', zz.var() / en.var())
    P = R['pair']; iv = col(P, 1); ds = col(P, 2); dt = col(P, 3) * 1000; ga = col(P, 7) / col(P, 6)
    for nm2, w in (('octave pairs', iv == 12), ('pairs of neighbouring strings', (ds == 1) & (iv != 12))):
        put(f'{nm2}: a minute', per(w.sum())); put(f'  {nm2}, apart: ms', md(abs(dt[w])), '{:.0f}'); put(f'  {nm2}, time to the next note / usual gap', md(ga[w]))
    X = R['single']; put('single notes: time to the next note / usual gap', md(col(X, 2) / col(X, 3)))
    for key, title in (('down3', 'three strings in a row away from the player'), ('up3', 'three strings in a row towards the player')):
        X = R[key]; put(f'{title}: a minute', per(len(X)))
        if len(X) > 5:
            g1, g2, g3, m = col(X, 2), col(X, 3), col(X, 4), col(X, 5); ok = (g1 < 1.5) & (g2 < 1.5); r = g1[ok] / (g1[ok] + g2[ok]); lg = r > .71; T = '  ' + ('away' if key == 'down3' else 'towards'); put(T + ': long, then two quick: %', 100 * lg.mean(), '{:.0f}')
            if lg.sum() > 4:
                put(T + '  .. time between the two quick ones: ms', 1000 * md(g2[ok][lg]), '{:.0f}'); z = np.array([[np.nan if v is None else v for v in x[7:10]] for x in X])[ok][lg]; put(T + '  .. level of the middle note: dB', md(z[:, 1]), '{:+.1f}'); put(T + '  .. first gap: ms', 1000 * md(g1[ok][lg]), '{:.0f}')
            else: [put(T + k, None) for k in ('  .. time between the two quick ones: ms', '  .. level of the middle note: dB', '  .. first gap: ms')]
            ev = (r > .45) & (r < .55); put(T + '  even: %', 100 * ev.mean(), '{:.0f}')
    X = R['sst']; put('sha-sha-ten (loose): a minute', per(len(X)))
    if len(X) > 3:
        ab, bc, m = col(X, 1), col(X, 2), col(X, 5); ok = (ab < 2.5) & (bc < 2.5); r = ab[ok] / (ab[ok] + bc[ok]); put('  share of sha-sha: median', md(r)); put('  even (45-55%): %', 100 * np.mean(abs(r - .5) < .05), '{:.0f}'); put('  sha-sha / usual gap', md(ab[ok] / m[ok]))
    else: [put(k, None) for k in ('  share of sha-sha: median', '  even (45-55%): %', '  sha-sha / usual gap')]
    X = R['single']; gb = col(X, 1) / col(X, 3); zl = col(X, 4); put('quick note (gap before under 0.35 x usual): level dB', md(zl[gb < .35]), '{:+.1f}'); put('note after a pause (over 2.5 x usual): level dB', md(zl[gb > 2.5]), '{:+.1f}')
w = max(len(k) for k in rows); print(' ' * w, *[f'{n:>10}' for n in names])
for k, v in rows.items(): print(f'{k:{w}}', *[f'{x:>10}' for x in v])
