"""modes.npz -> docs/body-mesh.bin (small file for the live demo): the koto on the floor. modes-stand.npz, modes-stage.npz, modes-desk.npz -> docs/body-stand.bin, body-stage.bin, body-desk.bin: what differs there, with the shapes of only the resonances below 800 Hz."""
import numpy as np; from pathlib import Path
for name, out in (('modes', 'mesh'), ('modes-stand', 'stand'), ('modes-stage', 'stage'), ('modes-desk', 'desk')):
    if not Path(f'{name}.npz').exists(): continue
    d = np.load(f'{name}.npz'); f, H, port, xs = d['f'], d['H'], d['port'].astype(np.float64), d['xs']; K, n = len(f), len(port); top = np.abs(port).max((1, 2, 3)); q = np.round(port / top[:, None, None, None] * 32767).astype('<i2'); top = np.r_[top, np.zeros(K - n)]
    head = np.array([K, len(xs), xs[0] - .09, xs[1] - xs[0]] if n == K else [K, len(xs), n, 0], '<f4'); per = np.stack([f, d['wood'], d['rad'], d['air'], H[0].real, H[0].imag, H[1].real, H[1].imag, top]).astype('<f4')
    p = Path(f'../docs/body-{out}.bin'); p.write_bytes(head.tobytes() + per.tobytes() + q.tobytes()); print(out, K, 'modes', p.stat().st_size / 1e6, 'MB')
