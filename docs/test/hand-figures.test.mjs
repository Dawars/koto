// Silent gesture fixtures. These check the actual planner, rig and lesson
// rhythms independently of uncertain string assignment in recordings.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { matchFigures } from '../hand-figures.js';
import { rollGroup } from '../hand-motion.js';
import { createHands, rightPlan } from '../hands.js';
import { unpack } from '../hands-view.js';
import { tuningLengths } from '../koto-model.js';
import { onString } from '../body-view.js';
import { RING } from '../strings.js';
import { check } from '../user-levels.js';
import { addSakura, SONGS, chart, LEVELS, sung } from '../game-core.js';

const make = (strings,gaps=.13,mark) => {
  let t = .7;
  return strings.map((s,i)=>{
    const note = {t,strings:[s].flat(),mark:Array.isArray(mark) ? mark[i] : !i ? mark : undefined};
    t += Array.isArray(gaps) ? gaps[i] ?? .13 : gaps;
    return note;
  });
};
const plan = (...args) => matchFigures(make(...args));
const test = (s,d,m,name,variant,fingers) => {
  const out = plan(s,d,m);
  assert.equal(out[0]?.name,name,JSON.stringify([s,d,m]));
  assert.equal(out[0]?.variant,variant);
  assert.deepEqual(out.map(q=>q?.f),fingers);
};
const none = (...args) => assert.ok(plan(...args).every(q=>!q),JSON.stringify(args));
for (let s=2; s<=12; s++) {
  for (const [gap,variant] of [[[.11,.14],'fast'],[[1.11,.13],'bounce']]) {
    const run=[s,s-1,s-2];
    test(run,gap,null,'kororin',variant,[0,0,0]);
    assert.equal(plan([...run,s],[...gap,.2])[2].exit,'lift');
    assert.equal(plan(run,gap)[2].exit,s===2?'lift':'rest');
    none([s,s-2,s-1],gap);
    none(run,gap,'plain');
    none(run,.55);
    none(run,[.1,1]);
  }
}
const chain=plan([10,9,8,9,8,7,8,7,6,7,6,5],[.11,.13,.32,.11,.13,.21,.11,.13,.26,.11,.13]);
assert.ok(chain.every(q=>q.variant==='chain' && q.f===0));
assert.deepEqual(chain.filter(q=>q.index===2).map(q=>q.exit),['reset','reset','reset','rest']);
none([8,7,6,5],.21);
none([8,7,6],.11,[null,'plain']);
none([13,12,11],.1);
none([9,7,6],.11);
none([6,6],.2);
none([6,7],.2,[null,'sukui']);
none([[4,5],5],.2,[null,'sukui']);
none([6,6],.2,['plain','sukui']);
test([6,6],.19,[null,'sukui'],'sukuizume','return',[0,0]);
test([6,6],.6,[null,'sukui'],'sukuizume','supported',[0,0]);
assert.equal(plan([[2,7],7],.16,[null,'sukui'])[1].variant,'afterPinch');
test([[3,4],[3,4],8],.18,null,'warizume','shashaten',[1,2,0]);
test([[0,1],[0,1],4],.18,null,'warizume','shashaten',[1,2,0]);
test([[3,4],8],.3,null,'kakizume','shatten',[2,0]);
none([[2,3],[2,3],6],.15);
none([[2,4],[2,4],7],.15);
none([[2,3],[2,3],7],.8);
test([[11,12]],.2,'kakizume','kakizume','spring',[2]);
test([[3,4]],.2,'kakizume','kakizume','stop',[2]);
test([4,5,3,4,5,8],.2,null,'kakezume','full',[1,1,2,2,2,0]);
test([4,5,3,4,5,8],.1,null,'kakezume','fast',[1,1,2,2,2,0]);
assert.equal(plan([4,5,3,4,5,8,10],.15)[5].exit,'jump');
assert.equal(plan([4,5,3,4,5,8,7],.15)[5].exit,'down');
test([4,3,4,5,8],.18,null,'kakezume','half',[1,2,2,2,0]);
test([4,6,7,9],.12,null,'arpeggio','right',[2,1,1,0]);
test([3,5,8],.21,'three','arpeggio','three',[2,1,0]);
test([3,8,3,8],.21,null,'totetote','alternate',[2,0,2,0]);
test([3,8,3,8],.12,'toteIndex','totetote','flick',[1,0,1,0]);
test([0,4,0,4],.14,null,'totetote','flick',[2,0,2,0]);
none([2,6,2,6],.2);
test([8,3],.3,'split','awasezume','split',[0,2]);
none([2,10,2,10],.18);
test([1,2,3,4],.1,null,'hikiren','run',[2,2,2,2]);
test([[0,1],2,3,4],.13,null,'hikiren','pairs',[2,2,2,2]);
test([[11,12],[0,1]],.43,null,'nagashizume','ends',[0,0]);
test([9,8,7,6,5],.12,null,'nagashizume','run',[0,0,0,0,0]);
test([[5,6]],.1,'namigaeshi','namigaeshi','open',[2]);
test([7],.1,'uchizume','uchizume','tap',[0]);
test([9,8,7,6],.12,'ren','ren','written',[0,0,0,0]);
test([9,8,7,6],.12,'nijuren','nijuren','written',[0,0,0,0]);
test([5,5],.16,'kachijimi','kachijimi','alternate',[1,2]);
test([[1,2],[3,4]],.16,'houchijimi','houchijimi','four',[1,2]);
for (const m of ['kozume','kaeshizume','kakijimi']) test([7],.1,m,m,'under',[0]);
for (const m of ['chichinuwa','nadebyoshi']) test([7],.1,m,m,'arc',[0]);
test([7],.1,'sawaru','sawaru','soft',[0]);
assert.deepEqual(rollGroup([4,6,10]).map(q=>q.f),[0,1,2]);
assert.equal(rollGroup([0,5,12]),null);

const blossoms = (strings,gaps,mark) => make(strings,gaps,mark).map(({t,strings,mark})=>({
  t,lane:strings[0],notes:strings.map(s=>({t,s,gesture:mark})),state:''
}));
const run = blossoms([8,7,6],.38);
assert.equal(rightPlan(run).timed.length,0);
assert.equal(rightPlan(run,1.5).timed.length,3);
for (const conflict of [{bell:true},{roll:{strings:[7],end:.5}},{push:{s:7}},{rub:{s:7}},{bare:'right'}]) {
  const b = blossoms([8,7,6],.1);
  Object.assign(b[1],conflict);
  assert.equal(rightPlan(b).timed.length,0);
}
const slide = (t,strings) => ({t,lane:strings[0],notes:[{s:strings[0]}],state:'',
  slide:{strings,at:strings.map((_,i)=>.1*i),dir:-1,to:strings.at(-1)}});
const courtRun = blossoms([8,7,6,5],.1);
for (const b of courtRun) b.notes[0].court='hayagaki';
assert.equal(rightPlan(courtRun).timed.length,0);
courtRun[0].notes[0].gesture='ren';
assert.equal(rightPlan(courtRun).timed.filter(q=>q.name==='ren').length,4);
const triple = slide(.7,[8,7,6]);
assert.deepEqual(rightPlan([triple]).timed.map(q=>[q.variant,q.index]),[['fast',0],['fast',1],['fast',2]]);
const roll = {...blossoms([12])[0],roll:{strings:[12],end:1.2}};
const sweep = slide(1.95,[11,10,9,8,7,6,5]);
assert.deepEqual(rightPlan([roll,sweep]).timed.map(q=>q.f),[2,1,2,1,0,0,0]);
assert.ok(rightPlan([sweep]).timed.every(q=>q.name==='nagashizume'));
const input = {tuning:{strings:Array(13).fill(60)},notes:[{t:0,s:6,gesture:'thumb'}]};
assert.equal(check(input).notes[0].gesture,'thumb');
assert.throws(()=>check({...input,notes:[{...input.notes[0],gesture:'unknown'}]}));
addSakura(JSON.parse(readFileSync(new URL('../pieces/sakura.json',import.meta.url))));
for (const level in LEVELS) {
  const c=chart(SONGS[0],level), groups=sung(c).filter(q=>q.w==='kororin');
  const before=structuredClone(c.blossoms), {right}=rightPlan(c.blossoms,c.speed);
  assert.equal(groups.length,5);
  for (const {of} of groups) assert.deepEqual(of.map(b=>right.get(b).steps?.[0]?.index),[0,1,2]);
  assert.deepEqual(before,c.blossoms);
}
console.log('ok   Gesture variants, skipped notes, conflicts, tempo, roll handoff, all Sakura levels');

const bin=gunzipSync(readFileSync(new URL('../hand.bin.gz',import.meta.url)));
const {rig}=unpack(bin.buffer.slice(bin.byteOffset,bin.byteOffset+bin.byteLength)), L=tuningLengths('hirajoshi');
function simulate(who,b,events=b.flatMap(q=>q.notes.map(n=>[q.t,['p',n.s,.6,0,0]]))) {
  const H=createHands(rig,{lengths:()=>L,who}), frames=[];
  const point = (h,f) => {
    const [o,x,y,z]=h.W, [a,b,c]=H.S.tip(h.a,f,!h.left);
    return o.map((v,k)=>v+x[k]*a+y[k]*b+z[k]*c);
  };
  let j=0;
  for (let ms=300;ms<=events.at(-1)[0]*1000+300;ms+=10) {
    const t=ms/1000;
    while (j<events.length && events[j][0]<=t+.0001) {
      const [at,e]=events[j++];
      H.touch(e,ms);
      for (const q of b) if (Math.abs(q.t-at)<.004) q.state='good';
    }
    const [r,l]=H.at(ms,{blossoms:b,t,speed:1});
    assert.ok([...r.a,...l.a,...r.W.flat(),...l.W.flat()].every(Number.isFinite));
    frames[ms]={p:f=>point(r,f),l:f=>point(l,f),dent:H.dent(l)};
  }
  return frames;
}
const y=(s)=>onString(s,L[s],RING)[1];
for (const who of ['first','large']) {
  for (const gap of [.12,1.1]) {
    const b=blossoms([8,7,6],[gap,.12]), frames=simulate(who,b);
    for (const {t,lane} of b) {
      const ms=Math.round(1000*t);
      assert.ok(frames[ms-20].p(0)[1]>y(lane) && frames[ms+70].p(0)[1]<y(lane),who+' crosses '+lane);
    }
    if (gap>1) for (let ms=800; ms<1800; ms+=20)
      assert.ok(frames[ms].p(0)[1]<y(8) && frames[ms].p(0)[1]>y(7),'stays in gap through long ko');
  }
  const both=simulate(who,[],[[.5,['b',6,1]],[.6,['b',7,1]],[1,['b',7,0]],[1.3,['b',6,0]]]);
  assert.equal(both[890].dent?.s,6);
  assert.equal(both[890].dent?.second?.s,7);
  assert.equal(both[1210].dent?.s,6);
  const scooped=simulate(who,blossoms([6,6],.31,[null,'sukui']));
  assert.ok(scooped[940].p(0)[1]<y(6) && scooped[1100].p(0)[1]>y(6));
  simulate(who,blossoms([[3,4],[3,4],8],.16));
  simulate(who,blossoms([4,5,3,4,5,8],.12));
  simulate(who,blossoms([2,7,2,7],.18));
  console.log('ok   '+who+' rig, three thumb crossings, held gap, scoop, two presses and releases');
}

// Exercise every marked pose on the mesh, including techniques which
// cannot be inferred safely from the notes of an unmarked performance.
for (const who of ['first','large']) {
  const b = [], e = [];
  let t = .7;
  function play(strings,gesture,extra={},gap=.45) {
    const notes = [strings].flat().map(s=>({t,s,gesture}));
    const lane = notes[0].s;
    b.push({t,lane,notes,state:'',...extra});
    for (const n of notes) e.push([t,['p',n.s,.6,0,0]]);
    t+=gap;
  }
  for (const court of ['shizugaki','hayagaki','musubute']) {
    play(3,court==='musubute'?'kaeshizume':'middle');
    b.at(-1).notes[0].court=court;
    play(8,'kozume');
    b.at(-1).notes[0].court=court;
  }
  for (const mark of ['thumb','index','middle','sawaru','uchizume','kakijimi','chichinuwa','nadebyoshi',
    'keshizume','damp','tibyoshi']) play(6,mark);
  play(6,'snap',{bare:'left'});
  for (const mark of ['namigaeshi','kakizume','pinch']) play([5,6],mark);
  play(6,'kachijimi',{},.16); play(6);
  play([4,5],'houchijimi',{},.14); play([6,7]);
  for (const [j,s] of [2,7,2,7].entries()) play(s,j===0?'toteIndex':undefined,{},.13);
  t+=.5;
  for (const mark of ['tamijiru','uuijiru']) {
    const start=t;
    play(7,mark,{push:{s:7,rise:.07,end:.3}},.68);
    e.push([start+.07,['b',7,mark==='tamijiru'?1:.4]],[start+.3,['b',7,0]]);
  }
  b.push({t,lane:4,notes:[{t,s:4,gesture:'surizume',busy:.8}],rub:{s:4},state:''});
  e.push([t,['r',4,.5]],[t+1,['p',3,.5,0,0]]);
  const frames = simulate(who,b,e);
  const x = delta => frames[10*Math.round(100*(t+delta))].p(2)[0];
  assert.ok(x(.54)>x(.08)+.055 && x(.54)>x(.81)+.055,'scrape returns along both strings');
  const tripleRoll={...blossoms([9])[0],roll:{strings:[4,6,9],end:.5}};
  simulate(who,[tripleRoll],[9,6,4,9,6,4].map((s,i)=>[.7+i*.08,['p',s,.5,0,0]]));
  console.log('ok   '+who+' marked poses, court boundaries, left accents, rub reversal, three-string tremolo');
}
