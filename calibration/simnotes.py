from multi import *; STRING = {-7:1,-5:2,-4:3,0:4,1:5,5:6,7:7,8:8,12:9,13:10,17:11,19:12}
def sim(notes, params=None, body='mesh', secs=.8, room=0, vel=.8):
    q = dict(fs=FS, secs=secs, params=params or {}, body=body, notes=[dict(s=STRING[n['step']], f0=n['f0'], vel=vel) for n in notes]); r = subprocess.run(['node', str(ROOT/'calibration/notes_render.mjs')], input=json.dumps(q).encode(), capture_output=True); assert r.returncode == 0, r.stderr.decode()[-500:]
    x = np.frombuffer(r.stdout, np.float32).reshape(len(notes), -1, 2).astype(float); return np.stack([with_room(np.vstack([np.zeros((2400, 2)), y]), room) for y in x]) if room else np.pad(x, ((0, 0), (2400, 0), (0, 0)))
def simfeat(notes, **k):
    out = []
    for y, n in zip(sim(notes, **k), notes):
        m = y.mean(1); t0 = .045+np.argmax(np.abs(m[2160:2160+2880]) > .12*np.abs(m[2160:5040]).max())/FS; F, lv, dc = feat(y, t0, n['f0'], min(n['room'], .74)); out.append((F, lv, dc))
    return [np.array(v) for v in zip(*out)]
FIT = ['QFbX-8CKY3Y', 'wAU3iHjaMIY', '1PNl_ePC3bY', 'AmljZH7OrZg']; TEST = ['Juq8Wq57ALQ', 'uOuk1SsvWug', 'KbnT_R_6W64']
