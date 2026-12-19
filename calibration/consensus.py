from simnotes import *; np.set_printoptions(linewidth=170, suppress=True, precision=0); import sys
N_ = load(FIT+TEST, per=3); P = dict(json.load(open('fit_mesh.json'))['params']); room = P.pop('room'); print(len(N_), 'notes')
SF, SL, SD = simfeat(N_, params=P, room=room); R = np.array([n['F'] for n in N_]); RL = np.array([n['lv'] for n in N_]); RD = np.array([n['dc'] for n in N_]); rec = np.array([n['rec'] for n in N_]); st = np.array([n['step'] for n in N_])
D = R-SF; D -= np.nanmean(D[:, 1:7], axis=(1, 2), keepdims=True)
print('real minus simulated, dB. rows: ms after onset, columns: bands', EDGE[:-1].astype(int))
for name, sel in [('ALL', rec != '')]+[(r, rec == r) for r in FIT+TEST]:
    print(name, sel.sum()); M = np.nanmean(D[sel], 0); [print('  %4d' % (DT[j]*1000), M[j].round(0)) for j in ((0, 2, 4, 6, 8, 9, 11) if name != 'ALL' else range(len(DT)))]
print('partials 1-10 (level rel. to strongest | decay dB/s), median'); 
for lo, hi, nm in ((-8, -3, 'low strings 2-4'), (-1, 6, 'middle 1,5-7'), (6, 20, 'high 8-13')):
    q = (st >= lo) & (st < hi); z = lambda L: np.nanmedian(L-np.nanmax(L, 1, keepdims=True), 0)
    print(nm, '\n  real', z(RL[q]), '|', np.nanmedian(RD[q], 0)); print('  sim ', z(SL[q]), '|', np.nanmedian(SD[q], 0))
    print('  by recording, decay:', {r[:4]: np.nanmedian(RD[q & (rec == r)], 0).round(0).tolist() for r in FIT+TEST[:1] if (q & (rec == r)).any()})
