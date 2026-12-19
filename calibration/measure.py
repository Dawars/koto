from common import *
x = ref(); m = x.mean(1); print('channel correlation', np.corrcoef(x[:,0], x[:,1])[0,1].round(3), 'rms L/R', x.std(0).round(4))
tA = {}; f0 = np.zeros(13)
for s in range(13):
    g = 293.665 * 2 ** (STEPS[s] / 12); est = []
    for q, t in NOTES:
        if q == s:
            for n in (1, 2, 3): f, v = peak(m, n * g, t + .05, .25, 60); est.append((f / n, v))
    est = np.array(est); f0[s] = np.average(est[:,0], weights=est[:,1])
print('f0', f0.round(1), 'cents vs A440:', (1200*np.log2(f0/(293.665*2**(STEPS/12)))).round(0)); np.save('f0.npy', f0)
sim = render(f0).mean(1); sf.write('sim_before.wav', sim, FS)
# inharmonicity: partial frequency offsets in cents on long notes
for s, t, T in ((0, 3.885, .9), (12, 8.533, .9)):
    row = []
    for n in range(1, 17):
        if n * f0[s] > 9000: break
        f, v = peak(m, n * f0[s], t + .03, .35, 60); row.append((n, round(1200*np.log2(f/(n*f0[s]))), round(dB(v))))
    print('string', s+1, '(partial, cents, dB):', row)
def decay(x, f, t, t1, T=.09):
    ts = np.arange(t + .04, t1 - T, .03); v = dB([amp(x, f, q, T) for q in ts]); return np.polyfit(ts, v, 1)[0]
for s, t, t1 in ((0, 3.885, 5.2), (12, 8.533, 9.9)):
    for name, y in (('real', m), ('sim ', sim)):
        print(name, 'string', s+1, 'level dB@40ms/decay dB/s over 0.45 s:', [(n, round(dB(amp(y, n*f0[s], t+.03, .08))-dB(amp(y, f0[s], t+.03, .08))), round(decay(y, n*f0[s], t, t+.5))) for n in range(1, 13) if n*f0[s] < 9000])
        print('   fundamental dB at 0,50,100,200,400,700,1000,1300 ms:', [round(dB(amp(y, f0[s], t+q, .06))) for q in (0,.05,.1,.2,.4,.7,1,1.3)])
E = np.array([60,125,250,500,1000,2000,4000,8000,16000])
for name, y in (('real', m), ('sim ', sim)):
    r = np.mean([[10*np.log10(bands(y, t+d, .02, E)+1e-12) for d in (-.03,-.01,0,.01,.02,.04,.07,.12,.2)] for s, t in NOTES], 0); r -= r.max()
    print(name, 'mean band level dB (rows: ms after onset; cols: 60 125 250 500 1k 2k 4k 8k-16k)'); [print('  %5d' % d, r[i].round(0).astype(int)) for i, d in enumerate((-30,-10,0,10,20,40,70,120,200))]
    lo = [10*np.log10(bands(y, t+.0, .04, np.array([60,20000]))[0]) - 10*np.log10(bands(y, t+.16, .04, np.array([60,20000]))[0]) for s, t in NOTES]; print('  attack over 160 ms later, dB per note', np.round(lo).astype(int))
