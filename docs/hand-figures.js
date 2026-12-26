// A figure describes strokes, not notes to add to the score. All times are
// wall seconds. Finger 0 = thumb, 1 = index, 2 = middle. Strings run far to
// near. See "Checking the hand gestures" for sources and heuristic limits.
const adjacent = a => a.length === 2 && a[1] === a[0] + 1;
const only = a => a?.length === 1 ? a[0] : null;
const inTime = (a, b, max) => b && b.t - a.t >= .034 && b.t - a.t <= max;
const valid = s => Number.isInteger(s) && s >= 0 && s < 13;
// Only explicitly marked strokes use a different school's vocabulary.
// No inference of school, bar number or unplayed notes from pitches.
export const GESTURES = new Set([
  'plain','kororin','sukui','split','three','kakizume','namigaeshi','uchizume',
  'chirashizume','waren','surizume','keshizume','damp','snap','pinch','thumb','index','middle',
  'hikiren','nagashizume','kozume','kaeshizume','sawaru','ren','nijuren',
  'kakijimi','kachijimi','houchijimi','chichinuwa','nadebyoshi','tibyoshi',
  'tamijiru','uuijiru','toteIndex',
]);
export const COURT = new Set(['shizugaki','hayagaki','musubute']);
export const handMark = b => b.gesture ?? b.notes?.find(n => n.gesture)?.gesture;

// Flatten a written run for matching, preserving the original blossom
// and its individual onset times. Unrelated techniques break a pattern.
export function strokes(events, speed) {
  const out = [];
  for (const e of events) {
    const b = e.b[0], slide = b.slide;
    const mark = e.b.map(handMark).find(Boolean);
    if (slide?.strings?.length && slide.at?.length === slide.strings.length) {
      slide.strings.forEach((s, i) => {
        const note = b.notes[0]?.run?.[i];
        out.push({ e, t: e.t + slide.at[i] / speed, strings: note?.orn || note?.start ? [] : [s],
          slide, mark: note?.gesture ?? (i ? undefined : mark) });
      });
      continue;
    }
    const blocked = !e.free || e.b.some(x => x.push || x.bell || x.early ||
      x.notes.some(n => n.start || n.orn || n.tech && n.tech !== 'plain' && n.tech !== 'pull'));
    out.push({ e, t: e.t, mark, strings: blocked ? [] : e.strings, pull: b.pull, roll: b.roll,
      end: e.t + (b.roll?.end ?? 0) / speed });
  }
  return out.sort((a, b) => a.t - b.t);
}

// Shared by the animation and the recording audit. Do not infer scoops
// from repeated pitch alone, or split off triples from a longer sweep.
export function matchFigures(notes) {
  const out = Array(notes.length).fill(null), N = notes.length;
  const one = i => only(notes[i]?.strings), pair = i => adjacent(notes[i]?.strings ?? []);
  const gap = i => notes[i + 1] ? notes[i + 1].t - notes[i].t : Infinity;
  const link = (i, limit) => notes[i]?.e?.court === notes[i+1]?.e?.court &&
    (inTime(notes[i], notes[i + 1], limit) ||
      !!notes[i]?.slide && notes[i].slide === notes[i + 1]?.slide && gap(i) > 0);
  const fits = (i, n, limit) => {
    if (i + n > N) return false;
    for (let k = i; k < i+n; k++) {
      const q = notes[k];
      if (out[k] || q.pull && k !== i+n-1 || !q.strings.length || !q.strings.every(valid) ||
          k > i && (!link(k-1, limit) || q.mark && q.mark !== notes[i].mark)) return false;
    }
    return true;
  };
  function put(start, name, variant, fingers, exit = 'rest') {
    const length = fingers.length;
    for (let j = 0; j < length; j++) {
      const i = start+j, q = notes[i];
      out[i] = { name, variant, index: j, length, f: fingers[j], t: q.t, strings: q.strings,
        exit: j === length-1 ? exit : 'through', gap: gap(i) };
    }
  }
  // An explicit return mark belongs only to a stroke on the same string.
  // A preceding pinch may supply that thumb stroke as well.
  for (let i = 1; i < N; i++) {
    const s = one(i), a = notes[i-1].strings;
    if (notes[i].mark !== 'sukui' || !valid(s) || !a.every(valid) || notes[i-1].pull ||
        notes[i-1].mark && notes[i-1].mark !== 'thumb' || s !== a.at(-1) || a.length > 2 ||
        pair(i-1) || s-a[0]>9 || out[i-1] || !link(i-1, 1.25)) continue;
    const variant = gap(i-1) > .42 ? 'supported' : 'return';
    if (a.length === 1) put(i-1, 'sukuizume', variant, [0, 0], 'lift');
    else put(i, 'sukuizume', 'afterPinch', [0], 'lift');
  }
  for (let i = 0; i < N; i++) {
    const q = notes[i], s = one(i);
    if (out[i] || q.e?.court && !q.mark || !q.strings.length || !q.strings.every(valid)) continue;
    if (q.mark && !['kororin','kakizume','uchizume','namigaeshi','split','three','toteIndex'].includes(q.mark)) {
      const finger = ['thumb','index','middle'].indexOf(q.mark);
      if (s != null && finger>=0) put(i,'stroke',q.mark,[finger]);
      if (s != null && ['kozume','kaeshizume','kakijimi'].includes(q.mark))
        put(i,q.mark,'under',[0],'lift');
      if (s != null && ['chichinuwa','nadebyoshi','sawaru'].includes(q.mark))
        put(i,q.mark,q.mark==='sawaru'?'soft':'arc',[0],'lift');
      if (q.mark === 'kachijimi' && s != null && fits(i,2,.6) && one(i+1)===s)
        put(i,q.mark,'alternate',[1,2],'lift');
      if (q.mark === 'houchijimi' && pair(i) && fits(i,2,.6) && pair(i+1) &&
          Math.abs(q.strings[0]-notes[i+1].strings[0])===2)
        put(i,q.mark,'four',[1,2],'lift');
      if (['ren','nijuren','hikiren','nagashizume'].includes(q.mark)) {
        const up = q.mark === 'hikiren', dir = up ? 1 : -1;
        const edge = j => notes[j].strings.at(up ? -1 : 0);
        let j = i;
        while (j+1<N && (one(j+1)!=null || pair(j+1)) && fits(j,2,.55) &&
            (notes[j+1].strings.at(up?0:-1)-edge(j))*dir>0 &&
            (!['ren','nijuren'].includes(q.mark) || (j-i<3 && one(j+1)===one(j)-1))) j++;
        if (j>i && (s!=null || pair(i))) put(i,q.mark,'written',Array(j-i+1).fill(up?2:0),'lift');
      }
      continue;
    }
    if (q.mark === 'uchizume' && s != null) { put(i, 'uchizume', 'tap', [0], 'lift'); continue; }
    if (q.mark === 'namigaeshi' && pair(i)) { put(i, 'namigaeshi', 'open', [2], 'lift'); continue; }
    if (pair(i)) {
      if (q.mark && q.mark!=='kakizume') continue;
      // The classical abbreviated sweep sounds only its two endpoint
      // pairs. Clear the intermediate strings without inventing touches.
      if (!q.mark && fits(i,2,.65) && pair(i+1) &&
          Math.abs(q.strings[0]-notes[i+1].strings[0])===11) {
        const up = q.strings[0]===0;
        put(i,up?'hikiren':'nagashizume','ends',up?[2,2]:[0,0],'lift');
        continue;
      }
      const [far, near] = q.strings;
      const closes = j => one(j) === far + (far === 0 ? 4 : 5);
      if (!q.mark && far===0 && one(i+1)===2 && fits(i,4,.24) && one(i+2)===3 && one(i+3)===4) {
        let j = i+3;
        while (j+1<N && fits(j,2,.24) && one(j+1)===one(j)+1) j++;
        if (one(j)===10 && pair(j+1) && notes[j+1].strings[0]===11 && fits(j,2,.24)) j++;
        put(i,'hikiren','pairs',Array(j-i+1).fill(2),'lift');
      } else if (!q.mark && fits(i, 3, .46) && pair(i+1) && notes[i+1].strings[0] === far && closes(i+2) &&
          Math.max(gap(i), gap(i+1)) <= 2 * Math.min(gap(i), gap(i+1))) {
        put(i, 'warizume', 'shashaten', [1, 2, 0], 'lift');
      } else if (fits(i, 2, .46) && closes(i+1) && !(pair(i-1) && notes[i-1].strings[0] === far && gap(i-1) < .46)) {
        put(i, 'kakizume', 'shatten', [2, 0]);
      } else if (q.mark === 'kakizume') {
        put(i, 'kakizume', near === 12 || gap(i) < .3 ? 'spring' : 'stop', [2], near === 12 || gap(i) < .3 ? 'lift' : 'rest');
      }
      continue;
    }
    if (s == null || ['namigaeshi','kakizume'].includes(q.mark)) continue;
    // The full and shortened kakezume share a final octave. The small
    // middle-finger notes can be printed as one run.
    const pattern = (offsets, limit) => fits(i, offsets.length, limit) && offsets.every((d,j) => one(i+j) === s+d);
    const full = pattern([0,1,-1,0,1,4], .48), half = !full && pattern([0,-1,0,1,4], .48);
    if (!q.mark && (full || half)) {
      const end = i+(full ? 5 : 4), follow = one(end+1);
      const exit = follow === one(end)-1 && gap(end)<.45 ? 'down'
        : follow>one(end) && gap(end)<.45 ? 'jump' : 'lift';
      put(i, 'kakezume', half ? 'half' : gap(i) < .16 ? 'fast' : 'full',
        full ? [1,1,2,2,2,0] : [1,2,2,2,0], exit);
      continue;
    }
    if (!q.mark && pattern([0,2,3,5], .18)) {
      put(i, 'arpeggio', 'right', [2,1,1,0], 'lift');
      continue;
    }
    // Only the specific high-string tremolo leads into uraren. Leave
    // an ordinary descending glissando to the thumb.
    const prev = notes[i-1];
    let last = i;
    const dir = one(i+1) - s;
    if (Math.abs(dir) === 1) {
      while (last+1 < N && valid(one(last+1)) && !notes[last].pull && one(last+1) === one(last)+dir && !out[last+1] &&
        (!notes[last+1].mark || notes[last+1].mark === q.mark) && link(last, .24)) last++;
    }
    const len = last-i+1;
    if (!q.mark && dir < 0 && len >= 5 && s >= 11 && prev?.roll?.strings.length === 1 &&
        prev.roll.strings[0] === 12 && q.t >= prev.end-.16 && q.t <= prev.end+.36) {
      put(i, 'uraren', 'backs', Array.from({length:len}, (_, j) => j >= len-3 ? 0 : j%2 ? 1 : 2));
      continue;
    }
    // An uninterrupted push. A long first interval can still belong to
    // the same gesture if the following two strokes are close together.
    const triple = j => {
      if (!fits(j, 3, 2.2) || one(j) == null || one(j+1) !== one(j)-1 || one(j+2) !== one(j)-2) return null;
      const a = gap(j), b = gap(j+1);
      if (a >= .31 && b <= .25 && a >= 2.1*b) return 'bounce';
      if (a <= .3 && b <= .3 && Math.max(a,b) <= 2.2*Math.min(a,b)) return 'fast';
      if (a <= (notes[j].mark === 'kororin' ? 1.2 : .62) && b <= (notes[j].mark === 'kororin' ? 1.2 : .62) && Math.max(a,b) <= 1.45*Math.min(a,b)) return 'even';
      return null;
    };
    const longer = j => one(j+3) === one(j)-3 && link(j+2, Math.max(.24, 1.25*gap(j+1)));
    const shape = triple(i);
    if ((!q.mark || q.mark==='kororin') && shape && !longer(i) && !(one(i-1) === s+1 && gap(i-1) <= Math.max(.24, gap(i)*1.25) && shape !== 'bounce')) {
      let j = i;
      while (!notes[j+2].pull && (!notes[j+3]?.mark || notes[j+3].mark==='kororin') && one(j+3) === one(j)-1 && link(j+2, .68) && triple(j+3) && !longer(j+3)) j += 3;
      if (j > i || shape !== 'even' || q.mark === 'kororin' || q.slide) {
        for (let k = i; k <= j; k += 3) {
          const up = one(k+2) === 0 || one(k+3) != null && one(k+3) > one(k+2) && gap(k+2) < .4;
          put(k, 'kororin', j > i ? 'chain' : shape, [0,0,0], k < j ? 'reset' : up ? 'lift' : 'rest');
        }
        continue;
      }
    }
    if (!q.mark && len >= 3 && dir>0 && one(last)===10 && pair(last+1) &&
        notes[last+1].strings[0]===11 && !notes[last+1].mark && !out[last+1] && link(last,.24)) {
      put(i,'hikiren','finish',Array(len+1).fill(2),'lift');
      continue;
    }
    if (!q.mark && len >= 4 && (q.slide || gap(i) < .16)) {
      put(i, dir > 0 ? 'hikiren' : 'nagashizume', 'run', Array(len).fill(dir > 0 ? 2 : 0));
      continue;
    }
    const other = one(i+1);
    if ((!q.mark || q.mark==='toteIndex') && other != null && (Math.abs(s-other)===5 || Math.min(s,other)===0 && Math.max(s,other)===4) && fits(i, 4, .45) &&
        one(i+2) === s && one(i+3) === other) {
      let j = i+3;
      while (j+1 < N && !notes[j].pull && !out[j+1] && !notes[j+1].mark && link(j, .45) && one(j+1) === one(j-1)) j++;
      const finger = q.mark==='toteIndex' ? 1 : 2;
      const fast = Math.max(gap(i),gap(i+1),gap(i+2))<.17;
      put(i, 'totetote', fast ? 'flick' : 'alternate',
        Array.from({length:j-i+1}, (_,k) => one(i+k) === Math.max(s,other) ? 0 : finger));
    } else if (q.mark === 'split' && fits(i,2,.8) && other != null && Math.abs(s-other) >= 2 && Math.abs(s-other) <= 9) {
      put(i, 'awasezume', 'split', s > other ? [0,2] : [2,0]);
    } else if (q.mark === 'three' && fits(i,3,.4) && one(i+2) != null && other != null &&
        other > s && other-s <= 3 && one(i+2) > other && one(i+2)-other <= 5) {
      put(i, 'arpeggio', 'three', [2,1,0]);
    }
  }
  return out;
}
