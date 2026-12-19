"""How fast the echo dies in the real recording: the steepest steady falls in each band after plucks, taken from every gap in the playing."""
import sys; sys.path.insert(0, 'calibration'); import numpy as np, soundfile as sf, subprocess, json; from scipy.signal import butter, sosfiltfilt
FS = 48000
def falls(stem, bands=(500, 1000, 2000, 4000, 8000), x=None):
    if x is None: x, _ = sf.read(f'reference/{stem}.wav'); x = x.mean(1)
    res = {}
    for f in bands:
        y = sosfiltfilt(butter(3, [f/1.414, min(f*1.414, 20000)], 'band', fs=FS, output='sos'), x); n = 480; e = np.sqrt((y[:len(y)//n*n].reshape(-1, n)**2).mean(1)); L = 20*np.log10(e+1e-9); fl = np.percentile(L, 3); v = []
        for i in range(len(L)-16):                                             # 150 ms windows, straight, falling, well above the noise
            s = L[i:i+15]; 
            if s[-1] < fl+10 or s[0] < fl+22: continue
            k, b = np.polyfit(np.arange(15)*.01, s, 1); r = s-(k*np.arange(15)*.01+b)
            if k < -15 and np.abs(r).max() < 2.2: v.append(-60/k)
        res[f] = (len(v), np.percentile(v, [5, 15, 50]) if len(v) > 20 else [np.nan]*3)
    return res
if __name__ == '__main__':
    print('time to fall 60 dB, s: steepest 5%, 15%, median (number of windows)')
    for s in ('qSYQPFxqDBw', 'QFbX-8CKY3Y', 'wAU3iHjaMIY', 'pmtP5S43JW0', 'tfJVnklPTHw', 'Juq8Wq57ALQ', 'y44s0GHRFks', 'TMJA-cwsvxU'): print(s, ' | '.join(f'{f}: {v[0]:.2f} {v[1]:.2f} {v[2]:.2f} ({n})' for f, (n, v) in falls(s).items()))
