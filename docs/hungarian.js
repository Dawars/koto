// Four old Hungarian folk songs, each a piece of its own for two kotos, for the Hungarian Route (hungary.js) and for "Play together" (shows.js). Written by Codex on 26 December 2026; how they are laid out and where the tunes come from: ../scores/hungarian.md.
// Only the two kotos carry the tunes. The flute and the shamisen can drop out completely.
export const titles = { csillagok: 'Csillagok, csillagok', vidrocki: 'A Vidrócki híres nyája', csitari: 'A csitári hegyek alatt', erdo: 'Erdő, erdő' };
// The tunes note for note, a line of the song in each text; the same ones as in ../scores/show/lanchid.mjs. Every note but the rests (r) is one syllable: lyrics.js finds the words by them.
const B4 = 'A4^2@.25 .5 .35', E4 = 'D4^2@.25 .5 .35';
const VIDROCKI = [`A4 .5,A4 .5,A4 .5,G4 .5,C5 .5,${B4}|A4/G4 1,A4t2 1,r 1`, `D5 .5,D5 .5,D5 .5,C5 .5,${B4},D5 .5|A4/G4w 2,G4t2 .5,r .5`, `A4w 1.5,F4 .5,${E4},D4 .5|G4 .5,A4 .5,G4t2 1,G4/F4w 1`, 'F4 .5,E4 .5,D4 .5,C4 .5,F4 .75,n:G4 .25|F4/D4w 2.25,D4 .75'];
const CSILLAGOK = ['D5 .5,D5 .5,E5 .5,D5 .5,A4 .5,F4w 1.5|D5 1,C5 1,A4 .5,G4w 1.5|D4w 2,D4 2', 'F4 .5,E4 .5,D4 .5,E4 .5,C4 1,C4t2 1|D4 .5,E4w 1.5,F4 .5,D4w 1.5|A3w 2,A3 2' /* koto 2, an octave lower */, 'F5 .5,E5 .5,D5 .5,E5 .5,C5 .5,C5w 1.5|D5w 1.5,E5 .5,F5 1,D5t2 1|A4w 2,G4/F4w 2', 'D5 .5,D5 .5,E5 .5,D5 .5,A4t2 1,F4 1|D5w 1.5,C5 .5,A4 .5,G4w 1.5|D4w 2,D4 2'];
const X = 'F4 .5,n:D4 .5,F4 .5,n:G4 .5,A4 .5,n:C5 .5,A4 .5,n:G4 .5|F4 .5,n:D4w 1.5,D4 1,r 1', Y = 'D5 .5,n:C5 .5,A4 .5,n:G4 .5,C5 .5,n:C5 .5,D5 .5,n:D5 .5|C5 .5,n:A4w 1.5,A4 1,r 1', Z = Y.replace('D5 .5', 'D5t2 .5').replace('A4 1,r 1', 'G4t2 1,r 1');
const HIGH = first => `${first}|n:G5 .5,F5 1.5,n:E5 .5,D5w 1.5|C5w 1.5,F5 .5,n:E5 .5,D5w 1.5|n:D5 .5,A4w 1.5,A4 1`, THERE = 'A3 1,D4 1,F4 1,A4t2 1|n:G4 .5,F4w 1.5,n:E4 .5,D4w 1.5|C4w 1.5,F4 .5,n:E4 .5,D4w 1.5|n:D4 .5,A3w 1.5,A3 1', TURN = 'n:A4 .5,A4w 1.5,n:A4^1@.1 .5 .4,A4 1.5|n:D4 .5,D4w 1.5,G4w 2|n:C5 .5,A4^1@.1 1.5 1.3,n:A4 .5,F4w 1.5|D4^2@.1 1 .8,D4 1,A3 1';
export const TUNES = { csillagok: CSILLAGOK, vidrocki: VIDROCKI, csitari: [HIGH('n:A4 .5,D5w 1.5,F5 1,A5 1'), THERE, TURN, HIGH('A4 1,D5 1,F5 1,A5 1')].map(x => x + ',r 1'), erdo: [X, Y, Z, X] };
export function hungarian({piece,strings,flute,sangen,bars,phrased,bend}) {
  // In each paired verse, give a whole sung line to one player. On the way home
  // exchange roles, change the register of the answer and let the last pulse hang.
  const songs=[]
  function setting(id,bpm,bar,lines,answer,air,bridge,opening,close,curve,rate,depth) {
    const dance=id==='erdo', high=id==='csitari', star=id==='csillagok'
    const T=strings((high?'':'D3 ')+'A3 C4 D4 E4 F4 G4 A4 C5 D5 E5 F5 G5'+(high?' A5':''))
    const sections=[], arcs={}
    const clean=x=>x.replace(/(A3|C4|F5|G5|A5)(w|t2)/g,'$1').replace(high?/D4(w|t2)/g:/E5(w|t2)/g,high?'D4':'E5').replace(high?'D4^2@.1 1 .8':'--','E4 1')
    function add(name,mark,rows,weights) {
      const col=i=>bars(rows.map(r=>r[i]??'r '+bar))
      sections.push({name,bpm,mark,lead:rows.map(r=>r[3]||'12').join(' '),
        place:[0,1].map(k=>rows.map((r,i)=>r[3]===String(2-k)?'.94':name==='mist'||name==='home'?'.45>1.1':dance?'0>.23':i%2?'.3>.72':'.12').join(' ')),
        one:clean(col(0)),two:clean(col(1)),band:[col(2)]})
      arcs[name]=weights
    }
    function verse(which,again=false){
      const rows=[], shape=[]
      for(const j of which){
        const owner=(j%2)^(+again), tune=lines[j].split('|')
        tune.forEach((v,i)=>{
          const idx=j*tune.length+i
          // The last bar answers the voice with its own descending figure.
          let other=answer[idx]
          if(again)other=other.replace(/D3/g,'D4').replace(/A3/g,'A4').replace(/C4/g,'C5')
          const parts=[v,other]
          if(owner)parts.reverse()
          rows.push([...parts,again&&!dance&&i===0?undefined:air[idx],i===tune.length-1?'12':String(owner+1)])
          shape.push(curve[idx]+(again?.35:0))
        })
      }
      add(again?'return':'song',again?'mf':'mp',rows,shape)
    }
    add('mist','p',opening,[-.8,.45])
    verse([0,1,2,3])
    add('tegoto',dance?'f':'mf',bridge,[.1,.85,1.3,-.4])
    verse(star||high?[2,3]:[0,1,2,3],true)
    add('home','mp',close,[.75,-1.5])
    const p=piece({id,title:titles[id],scene:'budapest',equal:true,both:true,expressed:true,even:true,bar,strings:T,second:T,taste:[1,0,bar*3],players:[dance?sangen(.75):flute(star?.32:.38)],sections})
    // Easy follows the pulse, Normal adds the lifted eighths, Hard adds the
    // low responses and octave punctuation. Leave bent tones to a single finger.
    for(const q of [p,p.second]){
      const added=[]
      for(const n of q.notes) {
        const s=p.starts.findLast(s=>s.t<=n.t+.001)
        if(!s||n.koto==='easynormalfull')continue
        const b=(n.t-s.t)/s.beat, f=b-Math.floor(b+.001)
        if(n.tech==='harmonic'){n.koto='easy';continue}
        if(n.tech==='slide')continue
        if(f>.1&&(!n.tech||n.tech==='plain'))n.koto=f>.6?'easynormal':'easy'
        if(n.tech==='push'&&f>.1)n.koto='easy'
        if((!n.tech||n.tech==='plain')&&!n.curve?.length&&Math.abs(f)<.001&&(Math.round(b)%bar===0||Math.round(b)%bar===2&&s.name==='return')){
          const pitch=T[n.s], i=T.indexOf(pitch+(pitch>=69?-12:12))
          if(i>=0&&Math.abs(i-n.s)>=3&&Math.abs(i-n.s)<=8)
            added.push({t:n.t,s:i,g:.34,beats:.5,koto:'easynormal',low:true,along:n.along})
        }
      }
      q.notes.push(...added);q.notes.sort((a,b)=>a.t-b.t)
    }
    const pace={mist:[[0,bpm-13],[2*bar,bpm-4]],song:[[0,bpm-4],[bar*3,bpm-1]],tegoto:[[0,bpm],[4*bar,bpm-2]],return:[[0,bpm-2]],home:[[0,bpm-4],[bar*1.6,bpm-(dance?26:18)]]}
    songs.push(bend(phrased(p,{grips:[{},{}],sway:[rate,depth],breath:[star?245:190,high?29:19],arcs,
      shape:(name,k,beat,pos)=>name==='home'?-2.8*pos:name==='tegoto'?1.1*Math.sin(3.14*pos):0}),pace))
  }

  // A pair of distant bells. The second player lights the gap in each long line.
  setting('csillagok',80,4,TUNES.csillagok,[
    'D3 1,n:A3 .5,F4 .5,A3 1,D4 1','D3 1,C4 1,r .5,D4 .5,n:G4 1','D4 1,n:F4 .5,A4 .5,D5 1,n:A4° 1',
    'F4 1,D4 1,C5 1,n:G4 .5,F4 .5','D5 1,n:A4 1,F5 1,A4 1','A4 1,n:C5 .5,D5 .5,E5 1,n:A4° 1',
    'F4 1,D4 1,C4 1,G4 .5,n:C5 .5','D3 1,n:A3 .5,E4 .5,F4 1,D4 1','A3 1,D4 .5,n:A4 .5,C4 1,n:F4 .5,C4 .5',
    'D3 1,n:A3 .5,F4 .5,A3 1,D4 1','D3 1,n:F4 .5,C4 .5,A3 1,D4 1','D5 1,A4 .5,n:F4 .5,D4 1,n:D4° 1'
  ],['r 4','r 3,D5^_ 1','=D5w> 3,r 1','r 4','r 4','A4^_ 2,-E5_> 1,r 1','r 4','r 4','r 2,C5^_> 1.5,r .5','r 4','r 3,G5^_ 1','-D5_> 3,r 1'],[
    ['A4 1,n:D5 .5,A4 .5,F4 1,n:D4° 1','D3 1,n:A3 .5,D4 .5,A3 1,F4 1','D5^_ 3,r 1'],
    ['D4 1,A4 .5,n:C5 .5,D5 1,r 1','F4 1,n:D4 .5,A3 .5,D4 1,n:A4° 1'],
    ['F5 1,n:E5 .5,D5 .5,A4 1,F4 1','F4 1,n:A3 .5,D4 .5,D3 1,n:D4 .5,A3 .5','A5^_w> 3,r 1'],
    ['G4 1,n:A4 .5,C5 .5,D5 1,r 1','C4 1,n:F4 .5,G4 .5,D4 1,n:A3 .5,F4 .5']
  ],[
    ['D4 1,n:A4° 1,r 1,A4 1','D3 1,n:A3 .5,D4 .5,F4 1,A3 1'],
    ['A4 1,>6-11 2,r 1','D4 1,A3 1,n:D4 .5,A4 .5,F4 1','A4^_> 2,r 2']
  ],[
    ['D5 1,A4 1,F4 .5,n:A4 .5,D4 1','D3 1,>9-4 2,r 1','D5^_w> 3,r 1'],
    ['D4w 2,n:D4° 2','D3 1,A3 1,D4 2']
  ],[.35,1,-1,.1,.6,-1.2,.7,1.3,.15,.4,.8,-1.1],4.05,15)

  // A three-beat lament. The first breath comes only after the two bent calls.
  setting('vidrocki',70,3,TUNES.vidrocki,[
    'D3 1,D4 1,A3 1','D3 .5,n:A3 .5,F4 .5,n:D4 .5,A3 1',
    'D3 1,A3 1,D4 1','D3 .5,n:G4 .5,D4 1,G4 1',
    'F4 1,n:C4 .5,F4 .5,A3 1','C4 1,G4 1,D4 1',
    'F4 1,D4 1,C4 1','A3 1,n:D4 .5,F4 .5,D4 1'
  ],['r 3','r 3','r 3','r 1,D5^_w> 1.75,r .25','r 3','r 1,G5^_ 1,-D5_ 1','r 3','r 1,A4^_> 2'],[
    ['A4 1,n:G4 .5,F4 .5,D4 1','D3 .5,n:A3 .5,C4 1,A3 1','D5^_ 2,r 1'],
    ['G4 1,D4 1,n:A3 .5,C4 .5','C4 .5,n:D4 .5,F4 1,A3 1'],
    ['F4 .5,n:G4 .5,A4 1,D5 1','D3 1,F4 .5,n:A3 .5,D4 1','A4^_ 1,-F5_ 1,-D5_ 1'],
    ['C5 1,n:A4 .5,G4 .5,F4 1','F4 1,D4 .5,n:C4 .5,A3 1']
  ],[
    ['A4 1,n:D4° 1,A4 1','D3 1,A3 .5,n:D4 .5,A3 1','D5^_> 2,r 1'],
    ['>5-10 2,r 1','D4 1,A3 1,D3 1']
  ],[
    ['F4 .5,n:G4 .5,A4 1,F4 1','D3 1,>10-4 1.5,r .5','D5^_> 2,r 1'],
    ['D4w 2,D4 1','D3 1,A3 1,n:D4° 1']
  ],[.5,-1,1.3,-.55,.65,.95,.1,-1.4],4.45,22)

  // Long arcs across two octaves. The air enters from below the koto's pitch.
  setting('csitari',82,4,TUNES.csitari,[
    'D4 1,n:F4 .5,A3 .5,D4 1,F4 1','C4 1,n:F4 .5,A3 .5,C4 1,D4 1','F4 1,n:C4 .5,A3 .5,C4 1,D4 1','D4 1,n:A3 .5,D4 .5,F4 1,A4 1',
    'A4 1,D5 .5,n:A4 .5,F5 1,D5 1','C5 1,n:F5 .5,A4 .5,C5 1,D5 1','F5 1,n:C5 .5,A4 .5,C5 1,D5 1','D5 1,n:A4 .5,F4 .5,D4 1,A3 1',
    'D4 1,n:A3 .5,F4 .5,D4 1,F4 1','D4 1,n:A3 .5,F4 .5,C4 1,D4 1','F4 1,n:D4 .5,F4 .5,D4 1,A3 1','A3 1,D4 1,F4 .5,n:D4 .5,A3 1',
    'A3 1,D4 1,F4 .5,n:D4 .5,A4 1','C4 1,n:F4 .5,A3 .5,C4 1,D4 1','F4 1,n:C4 .5,A3 .5,C4 1,D4 1','D4 1,n:F4 .5,D4 .5,A3 1,n:A4° 1'
  ],['r 4','r 4','r 2,A4^_ 2','=A4w> 3,r 1','r 4','r 4','r 2,E5^_ 1,-D5_ 1','-A4_> 3,r 1','r 4','r 2,G5^_ 2','-C5_> 1,r 3','r 4','r 4','r 4','r 2,A4^_ 2','=A4w> 3,r 1'],[
    ['A4 1,F4 .5,n:D4 .5,A3 1,D4 1','D4 1,n:A4 .5,F4 .5,D5 1,n:F5 .5,A5 .5'],
    ['C5 1,n:D5 .5,F5 .5,E5 1,D5 1','F4 1,D4 .5,n:A3 .5,C4 1,D4 1','C5^_ 1,-D5_ 1,-A4_> 1,r 1'],
    ['G4 1,n:A4 .5,C5 .5,D5 1,A4 1','C4 1,D4 .5,n:F4 .5,A4 1,F4 1'],
    ['D5 1,A4 1,F4 .5,n:D4 .5,A3 1','A4 1,D4 1,n:A3 .5,F4 .5,A4 1','A4^_w> 3,r 1']
  ],[
    ['A4 1,n:F4 .5,D4 .5,A3 1,n:A4° 1','D4 1,A3 1,D4 1,F4 1'],
    ['A4 1,>4-12 2,r 1','F4 1,D4 .5,n:A3 .5,D4 1,A4 1','A4^_ 2,-D5_> 1,r 1']
  ],[
    ['F5 1,D5 1,A4 .5,n:F4 .5,D4 1','D4 1,>11-4 2,r 1','D5^_> 3,r 1'],
    ['A4w 2,n:A4° 2','A3 1,D4 1,A3 2']
  ],[.2,1,.6,-1,.1,.4,.7,-.85,.85,.1,1.3,-1.3,.7,1.2,.25,-1],4.15,20)

  // A festival dance. The shamisen leaves a hole on beat one for the dancers.
  const step='r .5,D3u .5,r .5,G3u .5,r .5,A3u .5,r .5,G3u .5'
  const turn='r .5,C4u .5,r .5,G3u .5,r .5,C4u .5,r .5,D4u .5'
  const stop='r .5,D3 .5,r 1,D4x .5,r .5,A3u .5,D4x .5'
  const back='r .5,A3 .5,r 1,A3x 1,r .5,D4u .5'
  setting('erdo',112,4,TUNES.erdo,[
    'D3 1,F4 1,A3 1,D4 1','D3 1,n:A3 .5,D4 .5,A3 1,F4 .5,n:G4 .5',
    'D4 1,A3 1,C4 1,D4 1','C4 1,n:A3 .5,D4 .5,F4 1,A4 .5,n:G4 .5',
    'D3 1,F4 1,C4 1,D4 1','C4 1,n:A3 .5,D4 .5,C4 1,G4 .5,n:A4 .5',
    'D3 1,F4 1,A3 1,D4 1','D3 1,n:A3 .5,D4 .5,D3 1,n:A3 .5,D4 .5'
  ],[step,stop,turn,back,turn,back.replace('A3x','G3x'),step,stop],[
    ['D4 .5,n:F4 .5,G4 1,A4 .5,n:C5 .5,D5 1','A3 1,C4 .5,n:D4 .5,F4 1,D4 1','D3x 1,r 1,A3x 1,r 1'],
    ['D5 1,A4 .5,n:G4 .5,F4 1,D4 1','D4 .5,n:F4 .5,A4 1,D4 .5,n:A3 .5,D3 1','r 1,D4x 1,A3x 1,D3x 1'],
    ['G4 .5,n:A4 .5,C5 1,D5 .5,n:F5 .5,D5 1','C4 1,n:G4 .5,A3 .5,D4 1,A3 1','G3 1,C4x 1,D4x 1,r 1'],
    ['C5 1,A4 1,G4 .5,n:F4 .5,D4 1','F4 .5,n:G4 .5,A4 1,C4 1,D4 1','r .5,G3u .5,A3x 1,r 1,D3! 1']
  ],[
    ['F4 .5,n:D4 .5,F4 1,A4 1,n:D4° 1','D3 1,A3 .5,n:F4 .5,D4 1,A3 1','D3x 1,r 1,A3x 1,r 1'],
    ['>4-11 2,r 1,D5 1','D3 1,A3 1,D4 .5,n:F4 .5,D4 1','r 2,D3 1,D4x 1']
  ],[
    ['A4 .5,n:G4 .5,F4 1,D4 .5,n:F4 .5,A4 1','D3 1,>10-4 2,r 1','A3 1,r 1,D3x 1,A3x 1'],
    ['F4 .5,n:D4 .5,D4 1,D5 2','D3 1,A3 1,n:D4° 2','D3x 1,r 1,D4! 1,r 1']
  ],[.4,-.4,.8,-.25,1.3,.4,1,-.8],5.05,14)
  return songs
}
