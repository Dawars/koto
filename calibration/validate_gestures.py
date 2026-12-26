"""Audit the local videos without exporting music, landmarks or frames.
Run after measure_gestures.py. The optional --prepare pass allows additional
optical checks centred specifically on multi-pluck predictions.
"""
import argparse
import collections
import csv
import json
import re
import subprocess
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from string_projection import compare_strings
from measure_gestures import REF, CACHE, ROOT, inventory

PRED = CACHE/'predictions'
BASE = ('solo', 'pair', 'double')
REPORT = ROOT/'reports'/'hand-gesture-audit.csv'


def probe(row):
    info = subprocess.check_output(['ffprobe','-v','error','-show_entries',
        'stream=codec_type,codec_name:format=duration','-of','json', str(REF/row['file'])])
    data = json.loads(info)
    return row['key'], {s['codec_type']:s['codec_name'] for s in data['streams']} | {
        'dur': float(data.get('format',{}).get('duration',0))}


def streams(rows):
    path = CACHE/'streams.json'
    data = json.loads(path.read_text()) if path.exists() else {}
    with ThreadPoolExecutor(4) as pool:
        data.update(pool.map(probe, [r for r in rows if r['key'] not in data]))
    path.write_text(json.dumps(data))
    return data


def prepare(rows, meta):
    PRED.mkdir(exist_ok=True)
    js = ROOT/'calibration'/'check_gestures.mjs'
    revision = max(p.stat().st_mtime for p in (js, ROOT/'calibration'/'validate_gestures.py', ROOT/'docs'/'hand-figures.js',
                 ROOT/'docs'/'hand-motion.js', ROOT/'docs'/'transcribe.js'))
    with subprocess.Popen(['node',str(js)], stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                          text=True) as proc:
        for i, row in enumerate(rows):
            key = row['key']
            out = PRED/(key+'.json')
            path = CACHE/(key+'.npz')
            if 'video' not in meta[key]:
                continue
            if 'audio' not in meta[key]:
                match = next((q for q in rows if (q['id']==row['id'] or q['id'].endswith('_'+row['id'])) and
                    'audio' in meta[q['key']] and abs(meta[q['key']]['dur']-meta[key]['dur']) < .5), None)
                if match:
                    path = CACHE/(match['key']+'.npz')
            if out.exists() and out.stat().st_mtime>max(revision,path.stat().st_mtime):
                continue
            with np.load(path) as a:
                raw, status, seconds = a['peaks'], str(a['status']), float(a['sec'])
            if path.stem != key and status == 'ok':
                status = 'paired'
            print(json.dumps(raw.tolist(),separators=(',',':')),file=proc.stdin,flush=True)
            data = json.loads(proc.stdout.readline())
            data.update(audio=status, seconds=round(seconds,2), onsets=len(raw))
            out.write_text(json.dumps(data,separators=(',',':')))
            if i%200 == 0:
                print(i, row['folder'],flush=True)
        proc.stdin.close()
        if proc.wait():
            raise ValueError('Matcher failed')


def compare(windows, data, stats):
    # Largest trackable hand only. We cannot identify player or handedness
    # reliably across mirrored footage. Test timing, not pitch or contact.
    hits = data['hits']
    t = np.array([a[0] for a in hits])
    found, tracked = set(), 0
    for shot in windows:
        times = np.array(shot['times'])
        hands = [h for h in shot['hands'] if h['width']>=15 and min(h['confidence'])>=40]
        if not hands or len(times)<6:
            continue
        hand = max(hands,key=lambda h:h['width'])
        motion = np.array(hand['motion'])
        good = (motion>=0).all(1) & (motion<.6).all(1)
        if good.sum()<6:
            continue
        tracked += 1
        for i in range(*t.searchsorted([times[0],times[-1]])):
            if i in found:
                continue
            at, key, finger = hits[i]
            def sample(offset):
                x = times-at-offset
                subset = motion[good & (x>=-.04) & (x<=.09)]
                if len(subset)>=2:
                    return subset.mean(0)
            a, b, c = map(sample, (0,-.2,.2))
            if a is None or b is None or c is None:
                continue
            found.add(i)
            control = (b+c)/2
            # Score common translation separately from relative finger motion.
            q = stats[key]
            q['tested'] += 1
            q['more_motion'] += int(a[:3].sum()+a[3] > control[:3].sum()+control[3])
            if finger>=0:
                q['finger_tests'] += 1
                q['finger_more'] += int(a[finger]>control[finger])
                q['dominant'] += int(a[finger]>max(np.delete(a[:3],finger)))
    return tracked


def catalogue():
    kb = ROOT/'research_notes'/'Koto knowledge base'
    def ids(text):
        return set(re.findall(r'watch\?v=([\w-]{11})',text))
    performing = ids((kb/'performances.md').read_text())
    lessons = ids((kb/'techniques.md').read_text().split('## Lesson videos for each technique')[1])
    index = (kb/'video_index.md').read_text()
    chapter = section = ''
    for line in index.splitlines():
        if line.startswith('## '):
            chapter,section = line[3:],''
        if line.startswith('### '):
            section = line[4:]
        if not line.startswith('| ') or not section:
            continue
        if chapter.startswith(('T. Miwa','Koto-studio','Kobayashi')) or (
                chapter.startswith(('Okimasa','Kotomen')) and section.startswith((
                    'Easy duos','Classical','Solos','Duos','Trios','ファミ箏','His own compositions',
                    "Kotomen's own pieces",'Covers','Ghibli','Anime','Pop songs'))):
            performing.update(ids(line))
    return performing,lessons,ids(index)


def summarize(rows, meta):
    performing, lessons, indexed = catalogue()
    results, total, folders = [], collections.defaultdict(collections.Counter), collections.defaultdict(collections.Counter)
    for row in rows:
        key = row['key']
        if 'video' not in meta[key]:
            continue
        data = json.loads((PRED/(key+'.json')).read_text())
        windows = []
        for folder in ['hands','figures']:
            path = CACHE/folder/(key+'.json')
            if path.exists():
                windows.extend(json.loads(path.read_text()))
        stats = collections.defaultdict(collections.Counter)
        tracked = compare(windows,data,stats)
        for k,q in stats.items():
            total[k].update(q)
        all_hits = sum(stats.values(),collections.Counter())
        multi = sum((q for k,q in stats.items() if k not in BASE),collections.Counter())
        figures = sum(data['counts'].values())
        result = dict(folder=row['folder'],id=row['id'],video_s=round(meta[key]['dur'],2),
                      audio=data['audio'],audio_s=data['seconds'],onsets=data['onsets'],
                      assigned=data['assigned'],pairs=data['pairs'],figures=figures,
                      windows=len(windows),tracked=tracked,compared=all_hits['tested'],
                      more_motion=all_hits['more_motion'],figure_strokes=multi['tested'],
                      figure_more_motion=multi['more_motion'],finger_more=multi['finger_more'],
                      dominant=multi['dominant'],**data['counts'])
        path = CACHE/'geometry'/(key+'.json')
        result['catalogue'] = ('performance' if row['id'] in performing else 'lesson' if row['id'] in lessons
                               else 'index' if row['id'] in indexed else 'other')
        tips = CACHE/'picks'/(key+'.json')
        result.update(compare_strings(json.loads(path.read_text()) if path.exists() else [], data,
                                      json.loads(tips.read_text()) if tips.exists() else {}))
        results.append(result)
        folders[row['folder']].update(files=1,audio=int(data['audio'] in ('ok','paired')),
            frames=int(bool(windows)),track=int(bool(tracked)),predicted=int(bool(figures)),
            compared=int(bool(all_hits['tested'])),matched=int(bool(multi['tested'])),projected=int(bool(result['projected'])))
    fixed = ['folder','id','catalogue','video_s','audio','audio_s','onsets','assigned','pairs','figures',
             'windows','tracked','compared','more_motion','figure_strokes','figure_more_motion',
             'finger_more','dominant','grids','projected','same','within_one','figure_projected','figure_within_one',
             'pick_checked','pick_within_one','pick_figure','pick_figure_within_one','paired_positions','paired_within_one','shifted_within_one']
    fields = fixed + sorted(set().union(*(r.keys() for r in results))-set(fixed))
    with REPORT.open('w') as f:
        writer = csv.DictWriter(f, fieldnames=fields,restval=0,lineterminator='\n')
        writer.writeheader()
        writer.writerows(results)
    for group,q in sorted(folders.items()):
        print(group,dict(q))
    print('files',dict(sum(folders.values(),collections.Counter())))
    for name,subset in [('totals',results),('performance',[r for r in results if r['catalogue']=='performance']),
                        ('lessons',[r for r in results if r['id'] in lessons])]:
        print(name,len(subset),len(set(r['id'] for r in subset)),'distinct IDs',
              {k:round(sum(r.get(k,0) for r in subset),1) for k in fields if k not in ('folder','id','audio','catalogue')})
        print('coverage',{k:sum(bool(r.get(k)) for r in subset) for k in fixed[6:]})
    print('missing',[(label,len(ids-set(r['id'] for r in results))) for label,ids in
                     [('indexed',indexed),('performance',performing),('lessons',lessons)]])
    print('audio',collections.Counter(r['audio'] for r in results))
    for k,q in sorted(total.items()):
        print(k,dict(q))


if __name__ == '__main__':
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument('--prepare',action='store_true')
    rows = json.loads((CACHE/'index.json').read_text())
    if rows != inventory():
        raise ValueError('Video inventory changed. Run measure_gestures.py first.')
    meta = streams(rows)
    prepare(rows,meta)
    if not args.parse_args().prepare:
        summarize(rows,meta)
