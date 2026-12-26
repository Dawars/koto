// Feed local measurements to the *game* matcher. Return only non-musical
// annotations and counts. Unknown string assignments must break runs.
import { createInterface } from 'node:readline';
import assert from 'node:assert/strict';
import { matchFigures } from '../docs/hand-figures.js';
import { deal, covers } from '../docs/hand-motion.js';
import { findTuning } from '../docs/transcribe.js';

for await (const line of createInterface({input:process.stdin})) {
  const peaks = JSON.parse(line), notes = [];
  let assigned = 0, pairs = 0;
  // A programme may change its tuning. Do not mix assignments across cuts.
  for (let i=0; i<peaks.length;) {
    let end=i+1;
    while (end<peaks.length && peaks[end][0]-peaks[i][0]<240) end++;
    const chunk=peaks.slice(i,end);
    const tuning=findTuning(chunk.map(([,m,,,g])=>({m,g}))).strings;
    if (i) notes.push({t:chunk[0][0],strings:[]});
    for (const [t,m,other,ratio] of chunk) {
      // Prefer the ordinary string when the first is its unison.
      const a=tuning.lastIndexOf(m), b=tuning.lastIndexOf(other);
      const strings=a<0 ? [] : ratio < .65 ? [a] :
        b<0 || Math.abs(a-b)>9 ? [] : [Math.min(a,b), Math.max(a,b)];
      if (strings.length) assigned++;
      if (strings.length===2) pairs++;
      notes.push({t,strings});
    }
    i=end;
  }
  const motion=matchFigures(notes), counts={}, hits=[], targets=[];
  for (let i=0; i<notes.length; i++) {
    const {strings,t}=notes[i], step=motion[i];
    if (!strings.length) { assert(!step); continue; }
    const group=deal(strings);
    assert(group && strings.every(s=>group.some(q=>covers(q,s))));
    targets.push(strings);
    if (!step) {
      // The unlabelled solo is a thumb baseline, not a fingering prediction.
      hits.push([t,strings.length===1?'solo':group.length===1?'double':'pair',group.length===1?group[0].f:-1]);
      continue;
    }
    assert(step.f>=0 && step.f<=2);
    assert.equal(step.strings, strings);
    const key=step.name==='kororin' ? step.name+'_'+step.variant : step.name;
    hits.push([t,key,step.f]);
    if (step.index) continue;
    counts[key]=(counts[key]??0)+1;
    for (let j=0; j<step.length; j++) {
      const q=motion[i+j];
      assert(q.name===step.name && q.variant===step.variant && q.index===j);
      if (j) assert(q.t>motion[i+j-1].t);
      if (q.name==='kororin') assert(q.f===0 && q.strings[0]===strings[0]-j && q.length===3);
    }
  }
  console.log(JSON.stringify({assigned,pairs,counts,hits,targets}));
}
