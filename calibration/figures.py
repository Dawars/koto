# Figures of koto playing found in the detected notes of many recordings: timing, when they are used, how they sound.
# python figures.py dir[:feat_dir...] out.json     each dir holds notes with their sound (note_sound.py)
import json, glob, os, sys, numpy as np, collections
def load(dirs, least=40):
    for d in dirs:
        for f in sorted(glob.glob(f'{d}/*.json')):
            J = json.load(open(f)); id = os.path.basename(f)[:-5]
            for k, p in enumerate(J['parts']):
                N = [n for n in p.get('notes', []) if 'T' in n and n['rise'] > .25]
                if len(N) >= least and p.get('tuning'): yield os.path.basename(d), id, k, p, sorted(N, key=lambda n: n['T'])
def events(N, gap=.045):
    ev = []
    for n in N:
        if ev and n['T'] - ev[-1]['l'][0]['T'] < gap: ev[-1]['l'].append(n)
        else: ev.append({'l': [n]})
    for e in ev: e['T'] = min(n['T'] for n in e['l']); e['s'] = tuple(sorted(n['s'] for n in e['l'])); e['one'] = len(e['l']) == 1
    return ev
def relative(N):
    "each note's level, brightness and click against the usual of its string in this stretch"
    by = collections.defaultdict(list)
    for n in N: by[n['s'], n['m'] + n.get('start', 0)].append(n)
    for l in by.values():
        ok = len(l) >= 6
        for k in ('L', 'cen', 'B', 'hf', 'click', 'fade'):
            v = [n[k] for n in l if n.get(k) is not None]; md = np.median(v) if len(v) >= 6 else None
            for n in l: n['z' + k] = None if md is None or n.get(k) is None or not ok else n[k] - md
def run(dirs):
    R = collections.defaultdict(list); secs = collections.Counter(); notes = collections.Counter(); nev = collections.Counter()
    for st, id, k, p, N in load(dirs):
        relative(N); ev = events(N); T = np.array([e['T'] for e in ev]); G = np.diff(T)
        if len(G) < 20: continue
        secs[st] += T[-1] - T[0]; notes[st] += len(N); nev[st] += len(ev)
        med = np.array([np.median([g for g in G[max(0, i - 8):i + 8] if g > .07] or [np.median(G)]) for i in range(len(ev))])
        key = (st, id, k); z = lambda n, q='zL': n.get(q)
        for i in range(len(ev) - 1):
            a, b = ev[i], ev[i + 1]; g = G[i]; g0 = G[i - 1] if i else None; g2 = G[i + 1] if i + 1 < len(G) else None
            if a['one'] and b['one']:
                x, y = a['l'][0], b['l'][0]; same = x['s'] == y['s'] and x['m'] + x.get('start', 0) == y['m'] + y.get('start', 0)
                d = lambda q: None if x.get(q) is None or y.get(q) is None else y[q] - x[q]
                if same: R['same'].append((key, g, g0, g2, med[i], d('L'), d('cen'), d('hf'), d('click'), d('B'), x['tech'], y['tech']))
                elif None not in (z(x), z(y)): R['diff'].append((key, g, g0, g2, med[i], y['zL'] - x['zL'], (y['zcen'] or 0) - (x['zcen'] or 0), (y['zhf'] or 0) - (x['zhf'] or 0), abs(y['s'] - x['s']), y['s'] - x['s']))
            if not a['one']:
                l = sorted(a['l'], key=lambda n: n['s'])
                if len(l) == 2:
                    lo, hi = l; R['pair'].append((key, hi['m'] - lo['m'], hi['s'] - lo['s'], hi['T'] - lo['T'], z(lo), z(hi), med[i], g, lo['s'], z(lo, 'zcen'), z(hi, 'zcen')))
                R['chord'].append((key, len(l), g, med[i]))
        # single notes by what comes before them: for accents
        for i in range(1, len(ev) - 1):
            e = ev[i]
            if e['one'] and e['l'][0].get('zL') is not None: n = e['l'][0]; R['single'].append((key, G[i - 1], G[i], med[i], n['zL'], n['zcen'], n['zhf'], n['s'], ev[i - 1]['s'][-1] - n['s'] if ev[i - 1]['one'] else None))
        # sha-sha-ten and shatten: a pair of neighbouring strings, perhaps twice, then one nearer string
        adj = lambda e: len(e['s']) == 2 and e['s'][1] - e['s'][0] == 1
        for i in range(len(ev) - 2):
            a, b, c = ev[i], ev[i + 1], ev[i + 2]
            if adj(a) and b['s'] == a['s'] and c['one'] and c['s'][0] > a['s'][1] and not (i and ev[i - 1]['s'] == a['s']):
                R['shashaten'].append((key, G[i], G[i + 1], G[i + 2] if i + 2 < len(G) else None, G[i - 1] if i else None, med[i], a['s'][0], c['s'][0], [z(n) for n in a['l']], [z(n) for n in b['l']], z(c['l'][0]), [n['T'] for n in sorted(a['l'], key=lambda n: n['s'])], [n['T'] for n in sorted(b['l'], key=lambda n: n['s'])]))
            if adj(a) and b['one'] and b['s'][0] > a['s'][1] and not (i and ev[i - 1]['s'] == a['s']):
                R['shatten'].append((key, G[i], G[i + 1], G[i - 1] if i else None, med[i], a['s'][0], b['s'][0], [z(n) for n in a['l']], z(b['l'][0]), [n['T'] for n in sorted(a['l'], key=lambda n: n['s'])]))
        low = lambda e: e['s'][0]; thick = lambda e: len(e['l']) > 1 or e['l'][0]['tech'] != 'plain'
        for i in range(len(ev) - 2):
            a, b, c = ev[i], ev[i + 1], ev[i + 2]
            if low(a) == low(b) and (thick(a) and thick(b)) and c['one'] and c['s'][0] - low(a) in (4, 5) and max(a['s']) < c['s'][0] and max(b['s']) < c['s'][0] and not (i and low(ev[i - 1]) == low(a) and G[i - 1] < 1.5 * G[i]):
                R['sst'].append((key, G[i], G[i + 1], G[i + 2] if i + 2 < len(G) else None, G[i - 1] if i else None, med[i], low(a), c['s'][0], len(a['l']), len(b['l']), ev[i + 3]['s'][0] - c['s'][0] if i + 3 < len(ev) and ev[i + 3]['one'] else None, G[i + 3] if i + 3 < len(G) else None))
        for e in ev:
            for n in e['l']:
                if n.get('zL') is not None: R['lev'].append((key, len(e['l']), n['zL'], n['zcen'], n['zhf'], n['zfade'], n['tech']))
        # three strings in a row, one note each: away from the player (kororin) or towards
        for i in range(len(ev) - 2):
            a, b, c = ev[i:i + 3]
            if not (a['one'] and b['one'] and c['one']): continue
            sa, sb, sc = a['s'][0], b['s'][0], c['s'][0]
            for nm, dr in (('down3', -1), ('up3', 1)):
                if sb - sa == dr and sc - sb == dr:
                    before = i and ev[i - 1]['one'] and ev[i - 1]['s'][0] == sa - dr and G[i - 1] < 1.2 * G[i]; after = i + 3 < len(ev) and ev[i + 3]['one'] and ev[i + 3]['s'][0] == sc + dr and G[i + 2] < 1.2 * G[i + 1]
                    if not before and not after: R[nm].append((key, G[i - 1] if i else None, G[i], G[i + 1], G[i + 2] if i + 2 < len(G) else None, med[i], sa, z(a['l'][0]), z(b['l'][0]), z(c['l'][0])))
        # runs over neighbouring strings, and one string again and again
        i = 0
        while i < len(ev) - 1:
            j = i
            if ev[i]['one'] and ev[i + 1]['one'] and abs(ev[i + 1]['s'][0] - ev[i]['s'][0]) == 1 and G[i] < .13:
                dr = ev[i + 1]['s'][0] - ev[i]['s'][0]
                while j < len(ev) - 1 and ev[j + 1]['one'] and ev[j + 1]['s'][0] - ev[j]['s'][0] == dr and G[j] < .13: j += 1
                if j - i >= 4: R['run'].append((key, dr, j - i + 1, list(G[i:j]), [z(e['l'][0]) for e in ev[i:j + 1]], ev[i]['s'][0], med[i], G[j] if j < len(G) else None, len(ev[j + 1]['l']) if j + 1 < len(ev) else 0))
            i = max(j, i + 1)
        i = 0
        while i < len(ev) - 1:
            j = i
            while j < len(ev) - 1 and ev[j]['one'] and ev[j + 1]['one'] and ev[j + 1]['s'] == ev[i]['s'] and G[j] < .35: j += 1
            if j - i >= 2: R['chain'].append((key, j - i + 1, list(G[i:j]), [e['l'][0]['L'] for e in ev[i:j + 1]], [e['l'][0]['cen'] for e in ev[i:j + 1]], [e['l'][0]['hf'] for e in ev[i:j + 1]], med[i], ev[i]['s'][0]))
            i = max(j, i + 1)
    return R, secs, notes, nev
if __name__ == '__main__':
    R, secs, notes, nev = run(sys.argv[1].split(':')); json.dump(dict(R=R, secs=secs, notes=notes, nev=nev), open(sys.argv[2], 'w'), default=lambda o: float(o) if isinstance(o, np.floating) else int(o) if isinstance(o, np.integer) else str(o))
    for s in secs: print(s, round(secs[s] / 60), 'min', notes[s], 'notes', nev[s], 'moments')
    print({k: len(v) for k, v in R.items()})
