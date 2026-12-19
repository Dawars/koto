// 13 strings x 2 polarisations x 2 segments, waveguides, coupled to modal body through exact junction.
// checks: energy never grows (passivity), pitch, cost.
const fs=48000, NS=13, P=26;
function run(M,secs,opt={}){
 const f0=[293.7,196,220,233.1,293.7,311.1,392,440,466.2,587.3,622.3,784,880],R=0.393,c=374,Ltot=1.8;
 // modes: freqs 85.., masses, Q, shapes = beam-like cos * across
 const w=new Float64Array(M),cc=new Float64Array(M),ss=new Float64Array(M),g=new Float64Array(M),phi=new Float64Array(M*P),s1=new Float64Array(M),s2=new Float64Array(M);
 let seed=1;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 for(let m=0;m<M;m++){const f=100+m*(6000/M);const Q=f<100?15:f<500?30:40;const r=Math.exp(-Math.PI*f/(Q*fs));
  cc[m]=2*r*Math.cos(2*Math.PI*f/fs);ss[m]=r*r;const mass=1.5;g[m]=(1-r*r)/2/(2*Math.PI*f/Q)/mass; // peak admittance Q/(w m)
  for(let j=0;j<NS;j++){phi[m*P+j]=Math.cos((m%7+1)*Math.PI*(0.15+0.05*j))*(0.5+rnd());phi[m*P+13+j]=1.2*(rnd()-.5);}}
 // H(z)=g(1-z^-2)/(1-cc z^-1+ss z^-2): instantaneous g, direct form
 const D=2*R;const A=[];for(let a=0;a<P;a++){A.push(new Float64Array(2*P));for(let b=0;b<P;b++){let y=0;for(let m=0;m<M;m++)y+=g[m]*phi[m*P+a]*phi[m*P+b];A[a][b]=y*D+(a==b?1:0);}A[a][P+a]=1;}
 for(let i=0;i<P;i++){let p=A[i][i];for(let k=0;k<2*P;k++)A[i][k]/=p;for(let j=0;j<P;j++)if(j!=i){const q=A[j][i];for(let k=0;k<2*P;k++)A[j][k]-=q*A[i][k];}}
 const inv=new Float64Array(P*P);for(let i=0;i<P;i++)for(let j=0;j<P;j++)inv[i*P+j]=A[i][P+j];
 // delay lines: round trip N samples, lossless rigid end (-1) with simple one-pole loss
 const Nr=[],Nl=[],br=[],bl=[],ir=new Int32Array(P),il=new Int32Array(P);
 for(let p=0;p<P;p++){const j=p%13,n=Math.round(fs/f0[j]);Nr.push(n);const Ls=c/(2*f0[j]);Nl.push(Math.max(4,Math.round(2*(Ltot-Ls)/c*fs)));br.push(new Float64Array(n));bl.push(new Float64Array(Nl[p]));}
 if(opt.pluck!==undefined){const p=opt.pluck,n=Nr[p];for(let i=0;i<n;i++)br[p][i]=(i<n*0.06?1:-0.06/0.94)*0.5;}
 const inc=new Float64Array(P),rhs=new Float64Array(P),vb=new Float64Array(P),vh=new Float64Array(P);const N=Math.floor(secs*fs),out=new Float64Array(N);const en=[];
 const loss=opt.loss??1;
 const t0=performance.now();
 for(let n=0;n<N;n++){
  vh.fill(0);for(let m=0;m<M;m++){const h=s1[m];const o=m*P;for(let p=0;p<P;p++)vh[p]+=phi[o+p]*h;}
  for(let p=0;p<P;p++){const a=-loss*br[p][ir[p]],b=-loss*bl[p][il[p]];inc[p]=a+b;rhs[p]=vh[p];}
  // vb=(I+Y0 D)^-1 (vh + Y0 D inc) ; Y0 D = A-I -> vb = inc + inv*(vh-inc)
  for(let p=0;p<P;p++)rhs[p]=vh[p]-inc[p];
  for(let a=0;a<P;a++){let s=0;const o=a*P;for(let b=0;b<P;b++)s+=inv[o+b]*rhs[b];vb[a]=inc[a]+s;}
  let y=0;
  for(let p=0;p<P;p++){const a=-loss*br[p][ir[p]],b=-loss*bl[p][il[p]];br[p][ir[p]]=vb[p]-a;bl[p][il[p]]=vb[p]-b;if(++ir[p]==Nr[p])ir[p]=0;if(++il[p]==Nl[p])il[p]=0;vh[p]=D*(inc[p]-vb[p]);}
  for(let m=0;m<M;m++){let F=0;const o=m*P;for(let p=0;p<P;p++)F+=phi[o+p]*vh[p];const yy=g[m]*F+s1[m];s1[m]=s2[m]+cc[m]*yy;s2[m]=-g[m]*F-ss[m]*yy;y+=yy*phi[o];}
  out[n]=y;
  if(opt.energy&&n%4800==0){let e=0;for(let p=0;p<P;p++){for(const v of br[p])e+=v*v;for(const v of bl[p])e+=v*v;}en.push(e*R);}
 }
 return{load:(performance.now()-t0)/1000/secs,en,out};}
const e=run(120,4,{pluck:6,energy:true});let up=0;for(let i=1;i<e.en.length;i++)if(e.en[i]>e.en[i-1]*(1+1e-9))up++;
console.log('string energy start/1s/2s/end',e.en[0],e.en[10],e.en[20],e.en.at(-1),'increases',up);
// pitch
{const N=48000,o=e.out;let best=0,bf=0;for(let f=380;f<404;f+=.1){let a=0,b=0;for(let n=0;n<N;n++){const x=o[n+4800]*(.5-.5*Math.cos(2*Math.PI*n/N));a+=x*Math.cos(2*Math.PI*f*n/fs);b+=x*Math.sin(2*Math.PI*f*n/fs);}const q=a*a+b*b;if(q>best){best=q;bf=f;}}console.log('peak near 392 Hz (delay rounded):',bf.toFixed(1),'ideal',(fs/Math.round(fs/392)).toFixed(2));}
// violent random test of stability
{const r=run(60,1,{pluck:1,energy:true});console.log('max out',Math.max(...r.out.map(Math.abs)));}
for(const M of[40,80,120,200,400]){let b=9;for(let k=0;k<4;k++)b=Math.min(b,run(M,1,{pluck:6}).load);console.log('body modes',M,'26-port coupled load % of real time',(b*100).toFixed(1));}
