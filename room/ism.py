"""Shoebox room by mirror images, one absorption per surface and octave band. Koto = source, camera = microphone."""
import numpy as np; FS = 48000; BANDS = np.array([125, 250, 500, 1000, 2000, 4000, 8000])
# energy absorption by octave band, textbook values for similar surfaces; the true materials are only seen in the picture, not measured
CARPET = np.array([.03, .07, .16, .35, .55, .62, .65]); PANEL = np.array([.28, .22, .17, .10, .10, .11, .12]); BOARD = np.array([.25, .12, .07, .05, .07, .09, .10]); AIR = np.array([0, .0003, .0006, .001, .0024, .0065, .022])   # air: 1/m, energy
def room_ir(W, D, H, src, mic, scale=1., secs=.6, floor=CARPET, wall=PANEL, ceil=BOARD, person=True, seed=0):
    c = 344.; R = secs*c; a = lambda s: np.clip(1-(1-s)**scale, .005, .99); bw, bf, bc = [np.sqrt(1-a(s)) for s in (wall, floor, ceil)]; n = [int(np.ceil(R/(2*L)))+1 for L in (W, D, H)]; d0 = np.linalg.norm(np.subtract(src, mic)); out = np.zeros((len(BANDS), int(secs*FS)+8)); rng = np.random.default_rng(seed)
    nx, ny, nz = np.meshgrid(*[np.arange(-k, k+1) for k in n], indexing='ij')
    for px in (0, 1):
        for py in (0, 1):
            for pz in (0, 1):
                d = np.sqrt(((1-2*px)*src[0]+2*nx*W-mic[0])**2+((1-2*py)*src[1]+2*ny*D-mic[1])**2+((1-2*pz)*src[2]+2*nz*H-mic[2])**2); ok = (d < R-3); dd = d[ok]
                kw = (np.abs(nx-px)+np.abs(nx)+np.abs(ny-py)+np.abs(ny))[ok]; kf = np.abs(nz-pz)[ok]; kc = np.abs(nz)[ok]; skip = (kw == 0) & (kc == 0) & (kf <= 1)                # direct sound and first floor bounce are already in the koto model
                sg = np.where(kw+kf+kc > 3, rng.choice([-1, 1], len(dd)), 1); t = np.round((dd-d0)/c*FS).astype(int)                                                          # far echoes come from furniture and edges too, so their signs are mixed
                for b in range(len(BANDS)): np.add.at(out[b], np.clip(t[~skip], 0, out.shape[1]-1), (sg*d0/dd*bw[b]**kw*bf[b]**kf*bc[b]**kc*np.exp(-AIR[b]*(dd-d0)/2))[~skip])
    N = out.shape[1]*2; f = np.fft.rfftfreq(N, 1/FS); x = np.log2(np.maximum(f, 1)/125); y = 0
    for b in range(len(BANDS)): w = np.clip(1-np.abs(x-b), 0, 1); w = np.where((b == 0) & (x < 0), 1, w); w = np.where((b == len(BANDS)-1) & (x > b), 1, w); y = y+np.fft.rfft(out[b], N)*w
    return np.fft.irfft(y, N)[:out.shape[1]-8]
def rt(h, f0):                                                                # reverberation time in one octave, from the backward sum, -5 to -25 dB
    N = len(h)*2; f = np.fft.rfftfreq(N, 1/FS); y = np.fft.irfft(np.fft.rfft(h, N)*((f > f0/1.414) & (f < f0*1.414)), N)[:len(h)]; e = np.cumsum(y[::-1]**2)[::-1]; L = 10*np.log10(e/e[0]+1e-12); i, j = np.argmax(L < -5), np.argmax(L < -25); return 3*(j-i)/FS if j else np.nan
