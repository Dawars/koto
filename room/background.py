"""Median of many frames: the player moves, the room does not. Then find the straight panel lines on the back wall."""
import subprocess, numpy as np; from pathlib import Path; from PIL import Image
R = Path(__file__).resolve().parent.parent; f = next(p for p in (R/'reference/frames').glob('qSYQPFxqDBw.*') if p.suffix != '.png')
r = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(f), '-vf', 'fps=0.25', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True, stdin=subprocess.DEVNULL).stdout; F = np.frombuffer(r, np.uint8).reshape(-1, 720, 1280, 3); print(len(F), 'frames')
M = np.median(F, 0).astype(np.uint8); Image.fromarray(M).save(R/'room/background.png'); np.save(R/'room/background.npy', M)
g = M.astype(float).mean(2)
def dips(y0, y1):                                                              # dark vertical grooves, averaged over a band of rows
    v = g[y0:y1].mean(0); s = np.convolve(np.pad(v, 12, 'edge'), np.ones(25)/25, 'valid') - v; return [(x, round(s[x], 1)) for x in range(5, 1275) if s[x] > 5 and s[x] == s[x-5:x+6].max()]
for a, b in ((4, 16), (120, 132), (240, 252), (360, 372), (440, 452), (470, 482)): print((a+b)//2, dips(a, b))
