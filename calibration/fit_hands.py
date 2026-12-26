"""Refit the time courses used by docs/hands.js from local, silent video frames.

Run python calibration/fit_hands.py [--write] with NumPy and OpenCV. The
crops and seed points refer to the original encodes in reference/. Coordinates
are pixels within each crop. Only aggregate curves and timings leave this file.
"""
import argparse
import json
from pathlib import Path

import cv2
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
# Frame from the start of the excerpt, x and y of the thumb band overhead.
# Align the traces on the frame just before the fast release.
DUET = [(20, 148, 164), (43, 148, 167), (65, 148, 198), (109, 149, 164),
        (131, 151, 194), (155, 156, 225), (178, 159, 192), (202, 150, 159)]
# The single-view lesson is seen along the strings. Thumb band x at y=116.
SOLO = [(21, 181), (52, 204), (107, 175), (137, 183), (168, 207), (223, 172),
        (249, 204), (275, 235), (303, 203), (333, 171), (360, 208), (375, 175)]


def frames(pattern, start, first, stop, fps, boxes):
    matches = list((ROOT / 'reference').glob(pattern))
    if len(matches) != 1:
        raise ValueError(f'Expected one local video at reference/{pattern}, found {len(matches)}')
    path = matches[0]
    video = cv2.VideoCapture(str(path))
    try:
        if not video.isOpened() or abs(video.get(cv2.CAP_PROP_FPS) - fps) > .05:
            raise ValueError(f'Check frame rate and codec of {path.name}')
        video.set(cv2.CAP_PROP_POS_FRAMES, round(start * fps) + first)
        views = [[] for _ in boxes]
        for _ in range(first, stop):
            ok, frame = video.read()
            if not ok:
                raise ValueError(f'Incomplete clip {path.name}')
            for view, (x, y, w, h) in zip(views, boxes):
                crop = frame[y:y+h, x:x+w]
                if crop.shape[:2] != (h, w):
                    raise ValueError(f'Check resolution of {path.name}')
                view.append(cv2.cvtColor(crop, cv2.COLOR_BGR2GRAY))
        return views
    finally:
        video.release()


def track(view, points, width=25):
    path = [np.float32(points)]
    for before, after in zip(view, view[1:]):
        p, ok, _ = cv2.calcOpticalFlowPyrLK(before, after, path[-1], None,
                                            winSize=(width, width), maxLevel=2)
        if not np.all(ok) or not np.isfinite(p).all():
            raise ValueError('Lost a seed. Check the source frames.')
        path.append(p)
    return np.array(path)


def stroke(paths):
    # Median displacement first, then normalize each landmark independently.
    # This avoids using projected pixel distances as real-world lengths.
    delta = np.median([p - p[:2].mean(0) for p in paths], axis=0)
    peak = delta.max(0)
    if np.any(peak < 6) or np.any(delta.argmax(0) < 6):
        raise ValueError('No clear forward stroke.')
    return np.clip(delta / peak, 0, 1)


def thumbs():
    top, end = frames('*TgMC-AKTXLQ*.mkv', 79, 0, 216, 30,
                      [(520, 70, 400, 380), (320, 542, 370, 238)])
    solo, = frames('*b8fw8vsMQxM*.webm', 8, 0, 389, 30000/1001,
                   [(1170, 0, 340, 200)])
    # Track pick and knuckle. The second duet view sees the hand well but
    # the thumb disappears behind it. Use only its knuckle, with a one-frame
    # offset between the two views estimated from the peak of the stroke.
    a = stroke([-track(top[n-6:n+14], [(x, y), (193, y-60)])[:, :, 1] for n, x, y in DUET])
    side = stroke([track(end[n-6:n+14], [(214, 100)])[:, 0, 0] for n, _, _ in DUET])
    lag = int(a[:, 1].argmax() - side.argmax())
    if abs(lag) > 2:
        raise ValueError('Duet cameras disagree.')
    a[:, 1] = (a[:, 1] + np.interp(np.arange(len(side)) - lag, np.arange(len(side)), side)) / 2
    b = stroke([-track(solo[n-6:n+14], [(x, 116), (x-39, 45)])[:, :, 0] for n, x in SOLO])
    return {name: dict(zip(('pick', 'hand'), curve.T.astype(float).round(2).tolist()))
            for name, curve in [('duet', a), ('solo', b)]}


def tremolo(start, first, stop):
    fps = 60000/1001
    top, end = frames('kotomen/*obF91hwo17g*.webm', start, first, stop, fps,
                      [(940, 130, 220, 210), (780, 420, 240, 180)])
    # One oscillation gives two strokes. The dark band stays visible in
    # both projections. Remove drift before finding the strongest frequency.
    def rate(x):
        t = np.arange(len(x)) / fps
        x = x - np.polyval(np.polyfit(t, x, 1), t)
        hz = np.arange(4, 8, .01)
        power = np.abs(np.exp(2j * np.pi * hz[:, None] * t) @ x)
        return hz[power.argmax()]
    a = rate(track(top, [(82, 128)])[:, 0, 1])
    b = rate(track(end, [(146, 100)])[:, 0, 0])
    if abs(a - b) > .15:
        raise ValueError('Tremolo cameras disagree.')
    return round(1000 / (a + b))


def press():
    # Six complete down/up cycles from the front view. Median motion of
    # four points on the pressing fingers, 10 to 90 percent of the plateau.
    fps = 60000/1001
    times = []
    for frame in [400, 950, 1300, 2670, 3150, 3380]:
        view, = frames('global_koto_music_network/*s7KPGm94ezg*.mp4', 680, frame, frame+160,
                       fps, [(350, 580, 610, 390)])
        p = track(view, [(395, 190), (378, 182), (385, 178), (395, 178)], 27)[:, :, 1]
        y = np.median(p - p[0], axis=1)
        if np.median(y[50:90]) < 12:
            raise ValueError('No clear press.')
        def rise(v):
            v = v - np.median(v[:12])
            plateau = np.median(v[-12:])
            if plateau < 6:
                raise ValueError('No clear press plateau.')
            v = v / plateau
            width = np.argmax(v >= .9) - np.argmax(v >= .1)
            if width <= 0:
                raise ValueError('Press too fast to measure.')
            return width
        times.append([rise(y[:75]), rise(y[:74:-1])])
    down, up = np.rint(1000 * np.median(times, axis=0) / fps).astype(int).tolist()
    return dict(down=down, up=up)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true', help='update docs/hand-fit.js')
    args = parser.parse_args()
    data = dict(thumb=thumbs(), tremolo=dict(anchored=tremolo(422, 40, 208),
                                            free=tremolo(443, 75, 151)), press=press())
    js = ('// Generated by calibration/fit_hands.py --write. Thumb samples at 30 Hz from frame -6, times in ms.\n'
          + 'export const FIT = ' + json.dumps(data, allow_nan=False) + ';\n')
    if args.write:
        (ROOT / 'docs/hand-fit.js').write_text(js)
    else:
        print(js, end='')
