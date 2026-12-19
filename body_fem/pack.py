"""modes.npz -> demo/body-mesh.bin (small file for the live demo)."""
import numpy as np; from pathlib import Path
d = np.load('modes.npz'); f, H, port, xs = d['f'], d['H'], d['port'].astype(np.float64), d['xs']; K = len(f); top = np.abs(port).max((1, 2, 3)); q = np.round(port / top[:, None, None, None] * 32767).astype('<i2')
head = np.array([K, len(xs), xs[0] - .09, xs[1] - xs[0]], '<f4'); per = np.stack([f, d['wood'], d['rad'], d['air'], H[0].real, H[0].imag, H[1].real, H[1].imag, top]).astype('<f4')
p = Path('../demo/body-mesh.bin'); p.write_bytes(head.tobytes() + per.tobytes() + q.tobytes()); print(K, 'modes', p.stat().st_size / 1e6, 'MB')
