"""Measure short windows in each local video using Apple Vision and OpenCV.
See the hand motion report for the commands. No images are saved.
"""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import base64
import collections
import json
import re
import subprocess
import sys
import threading
import cv2
import numpy as np
from measure_gestures import REF, CACHE, ROOT

OUT = CACHE / 'hands'
local = threading.local()


def annotations():
    # One example per teacher section per source, plus the specific demos.
    links = collections.defaultdict(list)
    for page in ['teachers_right_hand', 'teachers_left_hand', 'techniques']:
        section = ''
        for line in (ROOT / 'research_notes' / 'Koto knowledge base' / (page+'.md')).read_text().splitlines():
            if line.startswith('## '):
                section = line[3:]
            for key, t in re.findall(r'watch\?v=([\w-]{11})&t=(\d+)s', line):
                if section and not any(s == section for s, _ in links[key]):
                    links[key].append((section, int(t)))
    links['WfY49XZMpoQ'] = [('fast', 83.7), ('bounce', 90.5), ('chain', 98.2)]
    return links


def windows(row, duration):
    if OUT.name == 'figures':
        # The rarest shape first. Take a second, different shape if present.
        path = CACHE/'predictions'/(row['key']+'.json')
        if not path.exists():
            return []
        hits = json.loads(path.read_text())['hits']
        points = []
        for kind in ['warizume','kakezume','kororin_chain','arpeggio','hikiren','nagashizume',
                     'kororin_bounce','totetote','kakizume','kororin_fast']:
            i = next((i for i, (_,k,_) in enumerate(hits) if k == kind), None)
            if i is None:
                continue
            j = i
            while j+1<len(hits) and hits[j+1][1]==kind and hits[j+1][0]-hits[i][0]<1.3:
                j += 1
            t = (hits[i][0]+hits[j][0])/2
            if all(abs(t-other)>1.7 for other in points):
                points.append(t)
            if len(points)==2:
                break
        return points
    points = [t for _, t in LINKS.get(row['id'], []) if 1 <= t < duration-1]
    audio = CACHE / (row['key']+'.npz')
    # Prefer a rapid attack cluster, and a separate time in the other half.
    if audio.exists():
        with np.load(audio) as rec:
            hits = rec['peaks'][:, 0]
        if len(hits) > 5:
            indices = np.flatnonzero((hits > duration*.08) & (hits < duration*.92))
            if len(indices):
                i = indices[np.argmax(np.searchsorted(hits, hits[indices]+.56) -
                                      np.searchsorted(hits, hits[indices]-.56))]
                points.append(float(hits[i]))
    if not points:
        points = [duration*.33]
    if duration > 4:
        points.append(duration*(.71 if points[-1] < duration*.5 else .28))
    out = []
    for t in points:
        if all(abs(t-other) > 1 for other in out):
            out.append(t)
    return out


def detect(frame):
    if not hasattr(local, 'vision'):
        local.vision = subprocess.Popen([sys.argv[1]], stdin=subprocess.PIPE, stdout=subprocess.PIPE)
    p = local.vision
    ok, jpg = cv2.imencode('.jpg', frame)
    if not ok:
        raise ValueError('JPEG')
    p.stdin.write(base64.b64encode(jpg)+b'\n')
    p.stdin.flush()
    hands = json.loads(p.stdout.readline())
    if hands is None:
        raise RuntimeError('Vision error')
    return hands


def flow(frames, seed):
    p = np.float32(seed)
    tracks = [p]
    valid = np.ones(len(p), dtype=bool)
    def step(a, b, q):
        return cv2.calcOpticalFlowPyrLK(a, b, q, None, winSize=(15, 15), maxLevel=2)
    for a, b in zip(frames, frames[1:]):
        q, ok, _ = step(a, b, p)
        back, good, _ = step(b, a, q)
        valid &= (ok.ravel() > 0) & (good.ravel() > 0) & (np.linalg.norm(back-p, axis=1) < 1.6)
        tracks.append(np.where(valid[:, None], q, np.nan))
        p = q
    return np.array(tracks)


def window(video, t, fps, duration, geometry=False):
    start = max(0, t-.82)
    video.set(cv2.CAP_PROP_POS_MSEC, start*1000)
    frames, times = [], []
    for i in range(round(1.7*fps)):
        if not video.grab():
            break
        if fps > 48 and i % 2:
            continue
        ok, image = video.retrieve()
        if not ok:
            break
        h, w = image.shape[:2]
        ratio = min(640/max(w,h), 1)
        frame = cv2.resize(image, (round(w*ratio), round(h*ratio)), interpolation=cv2.INTER_AREA)
        frames.append(frame)
        times.append(video.get(cv2.CAP_PROP_POS_MSEC)/1000)
    if len(frames) < 4:
        return None
    at = len(frames)//2
    if np.ptp(times) < .02 or abs(times[0]-start) > .25:
        return None
    hands = detect(frames[at])
    gray = [cv2.cvtColor(im, cv2.COLOR_BGR2GRAY) for im in frames]
    result = []
    for hand in hands:
        a = np.array(hand)
        p = a[:, :2]*np.array(gray[0].shape[::-1])/1000
        # The palm width sets scale. Reject small / hidden hands.
        span = np.linalg.norm(p[6]-p[8])
        if min(a[6, 2], a[8, 2]) < 30 or span < 11 or max(a[1:4, 2]) < 40:
            continue
        fw = flow(gray[at:], p)
        bw = flow(gray[at::-1], p)
        path = np.concatenate([bw[:0:-1], fw])
        path[:, a[:, 2] < 30] = np.nan
        # Motion relative to the palm removes common camera translation.
        palm = (path[:, 6]+path[:, 8])/2
        tips = (path[:, 1:4]-palm[:, None])/span
        dis = np.linalg.norm(np.diff(tips, axis=0), axis=2)
        drift = np.linalg.norm(np.diff(palm, axis=0), axis=1)/span
        result.append(dict(width=round(span, 1), confidence=a[1:4, 2].tolist(),
                           motion=np.nan_to_num(np.c_[dis,drift], nan=-1).round(4).tolist()))
        if geometry:
            result[-1]['path'] = np.nan_to_num(path[:,1:4],nan=-1).round(2).tolist()
    record = dict(t=round(t, 3), times=np.round(times[1:], 4).tolist(), hands=result)
    if geometry and result:
        record['seed'] = at
        record['segments'] = lines(gray[at])
    return record


def lines(gray):
    # Long edges of light strings with a dark background on at least
    # one side. Retain the segments, never the source image.
    segments = cv2.createLineSegmentDetector(cv2.LSD_REFINE_STD, .94).detect(gray)[0]
    if segments is None:
        return []
    a = segments.reshape(-1,4)
    d = a[:,2:]-a[:,:2]
    length = np.linalg.norm(d,axis=1)
    keep = length>13
    a, d = a[keep], d[keep]/length[keep,None]
    if not len(a):
        return []
    mid = (a[:,:2]+a[:,2:])/2
    unit = d[:,::-1]*[1,-1]
    points = mid[:,None,None,:] + d[:,None,None,:]*np.arange(-5,6)[None,:,None,None] + unit[:,None,None,:]*np.arange(-4,5)[None,None,:,None]
    x,y = np.rint(points).astype(int).transpose(3,0,1,2)
    profile = gray[y.clip(0,gray.shape[0]-1),x.clip(0,gray.shape[1]-1)].mean(axis=1)
    bright = profile[:,2:7].argmax(axis=1)+2
    contrast = profile[np.arange(len(a)), bright] - np.maximum(profile[:,0],profile[:,-1])
    shift = unit * (bright-4)[:,None]
    return np.c_[a+np.tile(shift,(1,2)),contrast][contrast>5].round(2).tolist()


def process(row):
    key = row['key']+'.json'
    out = OUT / key
    geometry = OUT.name == 'geometry'
    if geometry:
        targets = set()
        for folder in ('hands','figures'):
            path = CACHE/folder/key
            if path.exists():
                for x in json.loads(path.read_text()):
                    if x['hands']:
                        targets.add(x['t'])
        done = json.loads(out.read_text()) if out.exists() else []
        targets.difference_update(x['t'] for x in done)
        if not targets:
            return
    if OUT.name == 'figures' and not windows(row, 0):
        return
    if not geometry and out.exists():
        return
    video = cv2.VideoCapture(str(REF / row['file']), cv2.CAP_FFMPEG,
                             [cv2.CAP_PROP_N_THREADS, 2])
    try:
        fps = video.get(5)
        dur = video.get(7)/fps if fps > 0 else 0
        if not (0 < fps <= 130 and dur > 0):
            return
        shots = (done+[window(video,t,fps,dur,True) for t in sorted(targets)] if geometry
                 else [window(video, t, fps, dur) for t in windows(row, dur)])
        if any(shots):
            out.write_text(json.dumps([s for s in shots if s]))
    finally:
        video.release()


if __name__ == '__main__':
    cv2.setNumThreads(1)
    LINKS = annotations()
    if '--geometry' in sys.argv:
        OUT = CACHE/'geometry'
        sys.argv.remove('--geometry')
    if '--figures' in sys.argv:
        OUT = CACHE/'figures'
        sys.argv.remove('--figures')
    OUT.mkdir(exist_ok=True)
    rows = json.loads((CACHE/'index.json').read_text())
    if '--reverse' in sys.argv:
        rows.reverse()
        sys.argv.remove('--reverse')
    if len(sys.argv)>2:
        rows = [r for r in rows if r['id'] in sys.argv[2:]]
    with ThreadPoolExecutor(max_workers=3) as pool:
        for i, _ in enumerate(pool.map(process, rows), 1):
            if i%50 == 0 or i == len(rows):
                print(i, rows[i-1]['folder'], flush=True)
