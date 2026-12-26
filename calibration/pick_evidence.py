"""Look for small ivory tips next to darker pick bands. This is a second
screen for likely plucking hands. It cannot certify which hand is playing.
"""
from concurrent.futures import ThreadPoolExecutor
import json
import cv2
import numpy as np
from measure_gestures import REF, CACHE
from string_projection import grid

OUT = CACHE/'picks'


def visible(frame,h,seed):
    # Work in the same pixels as Vision. A white string passing the hand
    # should be too thin to fill a pick-tip patch.
    w = h['width']
    path = np.array(h['path'])[seed]
    count = 0
    y,x = np.mgrid[-1:1:41j,-1:1:41j]
    radius = np.hypot(x,y)
    for u,v in path:
        patch = cv2.remap(frame,(u+.53*w*x).astype('f'),(v+.53*w*y).astype('f'),cv2.INTER_LINEAR)
        bright = (patch.min(2)>158) & (patch.max(2)-patch.min(2)<57)
        dark = patch.max(2)<87
        # A compact white patch near the tip plus a dark band behind it.
        density = cv2.blur(bright.astype('f'),(7,7))
        if (density[radius<.71].max()>.58 and dark[radius<.94].mean()>.09 and
                bright[radius<.92].mean()<.48):
            count += 1
    return count


def process(row):
    name = row['key']+'.json'
    path = CACHE/'geometry'/name
    out = OUT/name
    if not path.exists() or out.exists():
        return
    record = {}
    video = None
    try:
        for shot in json.loads(path.read_text()):
            hands = [h for h in shot['hands'] if h['width']>=15 and min(h['confidence'])>=40]
            if not hands:
                continue
            h = max(hands,key=lambda h:h['width'])
            index = shot['seed']
            point = np.array(h['path'])[index].mean(0)
            if not grid(shot['segments'],point,h['width']):
                continue
            if video is None:
                video = cv2.VideoCapture(str(REF/row['file']),cv2.CAP_FFMPEG,[cv2.CAP_PROP_N_THREADS,2])
            t = shot['times'][index-1]
            video.set(cv2.CAP_PROP_POS_MSEC,t*1000)
            ok, frame = video.read()
            if not ok or abs(video.get(cv2.CAP_PROP_POS_MSEC)/1000-t)>.05:
                continue
            height,width = frame.shape[:2]
            ratio = min(640/max(height,width),1)
            frame = cv2.resize(frame,(round(width*ratio),round(height*ratio)),interpolation=cv2.INTER_AREA)
            record[str(shot['t'])] = visible(frame,h,index)
        out.write_text(json.dumps(record))
    finally:
        if video is not None:
            video.release()


if __name__ == '__main__':
    cv2.setNumThreads(1)
    OUT.mkdir(exist_ok=True)
    with ThreadPoolExecutor(4) as pool:
        for i,_ in enumerate(pool.map(process,json.loads((CACHE/'index.json').read_text())),1):
            if i%200==0:
                print(i,flush=True)
