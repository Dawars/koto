"""Check the three labelled demonstrations in the local Hasegawa lesson.
The annotations delimit examples only. Neither attack times nor strings
are supplied to the recognizer. Everything musical stays in memory.
"""
import json
import subprocess
import numpy as np
from scipy import fft, ndimage, signal
from measure_gestures import REF, ROOT, inventory

LESSON = 'WfY49XZMpoQ'
EXAMPLES = [(83.3,84.2,'fast',1), (89.5,91.4,'bounce',1), (97.25,99.4,'chain',4)]
RATE = 24000


def measurements(x):
    # The high-frequency click is a better attack marker than a change
    # in the fundamental when the last string is still ringing.
    frames = np.lib.stride_tricks.sliding_window_view(x,512)[::120]
    s = np.sqrt(np.abs(fft.rfft(frames*np.hanning(512),axis=1)[:,30:]))
    flux = np.maximum(0,s[2:]-s[:-2]).sum(1)
    times = signal.find_peaks(flux,distance=11,prominence=32)[0]*.005+.02
    times = [t for t in times if any(a<=t<=b for a,b,_,_ in EXAMPLES)]
    # Fit the tonic across all three examples. Compare new spectral
    # energy at each open string and its first three overtones.
    offsets = np.array([0,-7,-5,-4,0,1,5,7,8,12,13,17,19])  # hirajoshi
    pitches = np.arange(57,70)[:,None]+offsets
    h = np.rint(440*2**((pitches-69)/12)).astype(int)
    win = np.hanning(1200)
    def spectrum(j):
        return np.abs(fft.rfft(win*x[j:j+1200],RATE))
    scores = []
    for t in times:
        j = int(t*RATE)
        power = ndimage.maximum_filter1d(np.maximum(0,spectrum(j+120)-spectrum(j-1200)),size=9)
        v = power[h]+.65*power[2*h]+.35*power[3*h]+.25*power[4*h]
        scores.append(v/v.max())
    scores = np.stack(scores)
    key = scores.max(axis=2).sum(0).argmax()
    return [{'t':t,'strings':[int(s)]} for t,s in zip(times,scores[:,key].argmax(axis=1))]


def check():
    row = next(r for r in inventory() if r['id']==LESSON)
    raw = subprocess.check_output(['ffmpeg','-v','error','-i',str(REF/row['file']),
        '-vn','-ac','1','-ar',str(RATE),'-f','f32le','-'])
    notes = measurements(np.frombuffer(raw,'<f4'))
    source = """
      import { matchFigures } from './docs/hand-figures.js';
      import { readFileSync } from 'node:fs';
      const steps=matchFigures(JSON.parse(readFileSync(0,'utf8')));
      console.log(JSON.stringify(steps.map(q=>q && [q.variant,q.index,q.exit,q.f])));
    """
    steps = json.loads(subprocess.check_output(['node','--input-type=module','-e',source],
                       input=json.dumps(notes).encode(),cwd=ROOT))
    for a,b,variant,groups in EXAMPLES:
        selected = [q for n,q in zip(notes,steps) if a<=n['t']<=b]
        assert len(selected)==3*groups, (variant,len(selected))
        for i,q in enumerate(selected):
            assert q and q[:2]==[variant,i%3] and q[3]==0, (variant,i,q)
            if variant=='chain' and i%3==2 and i+1<len(selected):
                assert q[2]=='reset'
        print(variant,groups,'groups,',len(selected),'attacks verified')


if __name__ == '__main__':
    check()
