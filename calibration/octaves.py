# Octave pairs again, timing the lower string only by its odd overtones (the octave above has none of them). python octaves.py dir wav_dir (dir: notes with their sound)
import sys, os, glob, json, numpy as np
sys.path.insert(0, os.path.dirname(__file__)); from note_sound import load, feat; from figures import events
def one(a):
    f, w = a; J = json.load(open(f)); x = None; out = []
    for p in J['parts']:
        N = sorted([n for n in p.get('notes', []) if 'T' in n and n['rise'] > .25], key=lambda n: n['T'])
        if len(N) < 40: continue
        for e in events(N):
            if len(e['l']) != 2: continue
            lo, hi = sorted(e['l'], key=lambda n: n['m'])
            if hi['m'] - lo['m'] != 12: continue
            if x is None: x = load(w)
            c = (p.get('off') or 0) * 100; q = feat(x, lo['t'], lo['m'], c, odd=True); h = feat(x, hi['t'], hi['m'], c)
            if q and h and q['rise'] > .4 and h['rise'] > .4: out.append((hi['T'] - lo['T'], h['T'] - q['T'], hi['s'] - lo['s'], q['rise'], h['rise'], q['L'] - q['pre']))
    return out
if __name__ == '__main__':
    from multiprocessing import Pool
    jobs = [(f, f'{sys.argv[2]}/{os.path.basename(f)[:-5]}.wav') for f in sorted(glob.glob(sys.argv[1] + '/*.json'))]
    with Pool(8) as pl: R = [r for v in pl.map(one, jobs, chunksize=2) for r in v]
    R = np.array(R); R[:, :2] *= 1000; a, b = R[:, 0], R[:, 1]
    for thr in (1, 1.5, 2.5):
        w = (R[:, 3] > thr) & (R[:, 4] > thr) & (R[:, 5] > 10); v = b[w]; print(f'   both strings rising over {thr} dB/ms and the lower 10 dB above what rang before: n {w.sum()}, |apart| median {np.median(abs(v)):.1f} ms, quartiles {np.percentile(abs(v), [25, 75]).round(1)}, under 5 ms {np.mean(abs(v) < 5):.0%}, over 20 ms {np.mean(abs(v) > 20):.0%}')
    for nm, v in (('all overtones', a), ('lower string by odd overtones only', b)): print(f'{nm:36} n {len(v)}: |apart| median {np.median(abs(v)):.1f} ms, quartiles {np.percentile(abs(v), [25, 75]).round(1)}, under 5 ms {np.mean(abs(v) < 5):.0%}, over 20 ms {np.mean(abs(v) > 20):.0%}; upper string later {np.mean(v > 3):.0%}, earlier {np.mean(v < -3):.0%}, median {np.median(v):+.1f}')
