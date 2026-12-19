"""How much room sound is in the recording? Decay after the last note, per band."""
from common import *; x = ref(); E = [250,500,1000,2000,4000,8000,16000]
for t0, t in ((3.885, 5.2), (8.533, 10.05)):
    ts = np.arange(t0, t - .03, .04); L = np.array([10*np.log10(bands(x.mean(1), q, .04, np.array(E)) + 1e-12) for q in ts]); print('from', t0); [print(f'  {E[i]}-{E[i+1]}', (L[:, i] - L[:4, i].max()).round(0).astype(int)[::2]) for i in range(len(E)-1)]
m, s = x.mean(1), (x[:, 0] - x[:, 1]) / 2
print('side/mid dB at onsets and 150 ms later', [(round(10*np.log10(bands(s, t+.005, .03, np.array([200,16000]))[0] / bands(m, t+.005, .03, np.array([200,16000]))[0]), 1), round(10*np.log10(bands(s, t+.15, .06, np.array([200,16000]))[0] / bands(m, t+.15, .06, np.array([200,16000]))[0]), 1)) for _, t in NOTES[::4]])
