"""Estimate string positions across a hand. All coordinates in image pixels.

Fit a local bundle of lines without any pitch data. Resolve the mirror
orientation and uncertain outer offset with *other* attacks in the window.
A match checks spatial plausibility, not ground-truth finger contact.
"""
import numpy as np


def grid(segments, origin, width):
    """Estimate the perpendicular spacing and convergence near the fingers."""
    if len(segments)<9:
        return
    a = np.asarray(segments)
    mid = (a[:,:2]+a[:,2:4])/2 - origin
    d = a[:,2:4]-a[:,:2]
    length = np.linalg.norm(d,axis=1)
    direction = np.arctan2(d[:,1],d[:,0]) % np.pi
    weight = np.sqrt(np.minimum(95,length)*a[:,4].clip(6,80))
    weight /= 1+(np.linalg.norm(mid,axis=1)/max(75,4*width))**2
    angles = np.arange(60)*np.pi/60
    support = (np.abs(np.cos(direction[:,None]-angles))>.984).T @ weight
    best = None
    for _ in range(3):
        angle = angles[support.argmax()]
        support[np.abs(np.cos(angle-angles))>.90] = 0
        along = np.array([np.cos(angle),np.sin(angle)])
        across = np.array([-along[1],along[0]])
        x, y = mid @ along, mid @ across
        slope = (d @ across)/np.where(abs(d @ along)>.1,d @ along,1.)
        # Intersect segments on either side of the occlusion with the
        # transverse axis through the hand. Allow the strings to fan out.
        intercept = y-slope*x
        good = (abs(slope)<.22) & (abs(intercept)<width*4) & (abs(x)<max(115,6*width))
        if good.sum()<9:
            continue
        off, w = intercept[good], weight[good]
        # Score distinct occupied lines, not total edge count. Opposite
        # edges of one string should explain just one slot in the comb.
        high = min(43.,width*.39)
        if high<3.2:
            continue
        gaps = np.geomspace(max(3.1,width*.065),high,90)
        slots = np.arange(-12,13)
        phases = np.arange(6)/6
        pos = (slots[None,None,:]+phases[None,:,None])*gaps[:,None,None]
        # A quarter-pixel, line-strength weighted distance transform.
        size = int(high*13*4)+20
        profile = np.zeros(2*size+1)
        ix = np.rint(4*off).astype(int)+size
        inside = (ix>=0)&(ix<len(profile))
        np.maximum.at(profile,ix[inside],w[inside])
        bins = np.rint(4*pos).astype(int)+size
        strengths = np.zeros_like(pos)
        for k in range(-5,6):
            dx = np.rint(k*.16*gaps[:,None,None]).astype(int)
            np.maximum(strengths,profile[bins+dx]*(1-.155*abs(k)),out=strengths)
        value = (strengths/np.percentile(w,70)).clip(0,1)
        sums = np.lib.stride_tricks.sliding_window_view(value,13,axis=2).sum(3)
        idx = np.unravel_index(sums.argmax(),sums.shape)
        gap = gaps[idx[0]]
        start = pos[idx]
        # Refine the offset and gap by a robust local fit. Reject grids
        # supported only by a small central section, captions or noise.
        for _ in range(2):
            z = (off-start)/gap
            k = np.rint(z)
            keep = (abs(z-k)<.19)&(k>=0)&(k<=12)
            if np.unique(k[keep]).size<9:
                break
            X = np.c_[np.ones(keep.sum()),k[keep]]
            start,gap = np.linalg.lstsq(X*w[keep,None],off[keep]*w[keep],rcond=None)[0]
        else:
            top = np.zeros(13)
            np.maximum.at(top,k[keep].astype(int),w[keep])
            if (top>5).sum()<9 or not top[:2].any() or not top[-2:].any():
                continue
            # A common vanishing direction with a small linear fan.
            b = slope[good][keep]
            fit = np.linalg.lstsq(X*w[keep,None],b*w[keep],rcond=None)[0]
            aligned = abs(b-X@fit)<.068
            if len(np.unique(k[keep][aligned]))<9 or abs(fit[1])>.026:
                continue
            score = np.minimum(top,50).sum()
            if best is None or score>best[0]:
                best = (score,along,across,start,gap,*fit)
    if best is None:
        return
    _,along,across,start,gap,slope,fan = best

    def project(p):
        x,y = (p-origin) @ along,(p-origin) @ across
        local = gap + x*fan
        return (y-start-x*slope)/local if local>.55*gap else np.nan
    return project


def compare_strings(windows, data, picks=None):
    hits, targets = data['hits'], data['targets']
    t = np.array([q[0] for q in hits])
    grids, checked, visible, shifted = 0, {}, set(), {}
    picks = picks or {}
    # Favour the clearer view of duplicate attacks. Use the same hand
    # and identical landmarks for the grid and the appearance check.
    windows = sorted(windows,key=lambda q:-picks.get(str(q['t']),0)) if picks else windows
    for shot in windows:
        if not shot.get('hands') or not len(t):
            continue
        times = np.array(shot['times'])
        start, end = t.searchsorted(times[0]), t.searchsorted(times[-1],side='right')
        if end-start<3:
            continue
        hands = [h for h in shot['hands'] if h['width']>=15 and min(h['confidence'])>=40]
        if not hands:
            continue
        h = max(hands,key=lambda h:h['width'])
        path = np.array(h['path'])
        seed = path[shot['seed']]
        project = grid(shot['segments'],seed.mean(0),h['width'])
        if not project:
            continue
        grids += 1
        obs = []
        for i in range(start,end):
            at,kind,finger = hits[i]
            if len(targets[i])!=1 or finger<0:
                continue
            j = np.argmin(abs(times-at))
            point = path[j+1,finger]
            if min(point)<0 or abs(times[j]-at)>.05:
                continue
            pos = project(point)
            if -.9 <= pos <= 12.9:
                obs.append((i,pos,targets[i][0]))
        if len(obs)<3:
            continue
        # Never fit orientation or offset using the target event itself.
        # Require two different reference strings. Exclude ambiguous views.
        for i,pos,string in obs:
            if i in checked:
                continue
            rest = np.array([(p,s) for j,p,s in obs if i!=j])
            if np.ptp(rest[:,1])<2:
                continue
            options = []
            for sign in [1,-1]:
                y = rest[:,0] if sign>0 else 12-rest[:,0]
                delta = np.median(rest[:,1]-y).clip(-1.5,1.5)
                residual = abs(y+delta-rest[:,1])
                options.append((np.minimum(residual,4).mean(),sign,delta))
            (err,sign,delta),other = sorted(options)
            if err>1.3 or other[0]-err<.5:
                continue
            predicted = (pos if sign>0 else 12-pos)+delta
            if -.5<=predicted<=12.5:
                checked[i] = abs(round(predicted)-string)
                # Shift the finger track within the same camera view.
                # Use the same calibration and the same acoustic target.
                trial = []
                for off in (-.20,.20):
                    j = np.argmin(abs(times-t[i]-off))
                    point = path[j+1,hits[i][2]]
                    if min(point)<0 or abs(times[j]-t[i]-off)>.05:
                        continue
                    p = project(point)
                    if -.9<=p<=12.9:
                        trial.append(abs(round((p if sign>0 else 12-p)+delta)-string)<=1)
                if len(trial)==2:
                    shifted[i] = sum(trial)
                if picks.get(str(shot['t']),0)>=2:
                    visible.add(i)
    return dict(grids=grids,pick_checked=len(visible),
                pick_within_one=sum(checked[i]<=1 for i in visible),
                pick_figure=sum(hits[i][1] not in ('pair','solo','double') for i in visible),
                pick_figure_within_one=sum(checked[i]<=1 and hits[i][1] not in ('pair','solo','double') for i in visible),
                paired_positions=len(shifted),paired_within_one=sum(checked[i]<=1 for i in shifted),
                shifted_within_one=sum(shifted.values()),projected=len(checked),same=sum(d==0 for d in checked.values()),
                within_one=sum(d<=1 for d in checked.values()),
                figure_projected=sum(hits[i][1] not in ('pair','solo','double') for i in checked),
                figure_within_one=sum(hits[i][1] not in ('pair','solo','double') and d<=1
                                      for i,d in checked.items()))
