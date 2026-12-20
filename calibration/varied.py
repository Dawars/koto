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
if __name__ == '__main__':                                                     # first find the lone notes
    from notes import find; json.dump({i: find(sf.read(wav(i))[0]) for W in (V_FIT, V_TEST) for q in W.values() for i in q}, open('notes_varied.json', 'w'))
