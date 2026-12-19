import sys, numpy as np, soundfile as sf, matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt; from pathlib import Path; from scipy.signal import stft
R = Path(__file__).resolve().parent.parent/'reference'; W = sorted(p for p in R.glob('*.wav') if p.stem != 'ref'); fig, a = plt.subplots(len(W), 1, figsize=(20, 2.5*len(W)))
for ax, p in zip(a, W):
    x, fs = sf.read(p); m = x.mean(1)[:120*fs]; f, t, Z = stft(m, fs, nperseg=4096, noverlap=2048); D = 20*np.log10(abs(Z)+1e-7); ax.pcolormesh(t, f/1000, D-D.max(), vmin=-80, vmax=-10, shading='auto', rasterized=True); ax.set_ylim(0, 10); ax.set_title(f'{p.stem}  {len(x)/fs:.0f}s  stereo {np.corrcoef(x.T)[0,1]:.2f}  top of sound {f[np.where(D.max(1) > D.max()-75)[0][-1]]/1000:.1f} kHz', loc='left')
plt.tight_layout(); plt.savefig(R.parent/'calibration/overview.png', dpi=60)
