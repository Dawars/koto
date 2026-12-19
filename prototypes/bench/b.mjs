// modal bank: 2-pole resonators, 128-frame blocks, 48 kHz
function bank(N,ns){const a1=new Float64Array(N),a2=new Float64Array(N),b=new Float64Array(N),y1=new Float64Array(N),y2=new Float64Array(N);
 for(let i=0;i<N;i++){const f=60+i*(12000/N),r=Math.exp(-6.9/(0.5*48000)),w=2*Math.PI*f/48000;a1[i]=2*r*Math.cos(w);a2[i]=-r*r;b[i]=1e-3*Math.sin(w);}
 const inp=new Float64Array(128),out=new Float64Array(128);let s=0;
 const blocks=Math.floor(ns/128);const t=performance.now();
 for(let k=0;k<blocks;k++){for(let n=0;n<128;n++){inp[n]=Math.random()-.5;out[n]=0;}
  for(let i=0;i<N;i++){const A=a1[i],B=a2[i],G=b[i];let p=y1[i],q=y2[i];for(let n=0;n<128;n++){const y=A*p+B*q+G*inp[n];q=p;p=y;out[n]+=y;}y1[i]=p;y2[i]=q;}
  s+=out[5];}
 return [(performance.now()-t)/1000/(blocks*128/48000),s];}
for(const N of [100,1000,5000,10000,20000]){let m=1e9;for(let r=0;r<6;r++)m=Math.min(m,bank(N,48000)[0]);console.log('modes',N,'load % of one core',(m*100).toFixed(2));}
// dense symmetric eigensolve (cyclic Jacobi), as in a Rayleigh-Ritz update
function jac(n){const A=[];for(let i=0;i<n;i++){A.push(new Float64Array(n));}
 for(let i=0;i<n;i++)for(let j=0;j<=i;j++){const v=(i==j?(i+1)**2:0.3*Math.sqrt((i+1)*(j+1))*(Math.random()-.5));A[i][j]=v;A[j][i]=v;}
 const V=[];for(let i=0;i<n;i++){const v=new Float64Array(n);v[i]=1;V.push(v);}
 const t=performance.now();let sw=0;for(;sw<30;sw++){let off=0,dg=0;for(let i=0;i<n;i++){dg+=A[i][i]**2;for(let j=0;j<i;j++)off+=A[i][j]**2;}if(off<1e-18*dg)break;
  for(let p=0;p<n-1;p++)for(let q=p+1;q<n;q++){const apq=A[p][q];if(Math.abs(apq)<1e-300)continue;const th=(A[q][q]-A[p][p])/(2*apq);const t=Math.sign(th||1)/(Math.abs(th)+Math.sqrt(th*th+1));const c=1/Math.sqrt(t*t+1),s=t*c;
   const Ap=A[p],Aq=A[q];for(let k=0;k<n;k++){const x=A[k][p],y=A[k][q];A[k][p]=c*x-s*y;A[k][q]=s*x+c*y;}
   for(let k=0;k<n;k++){const x=Ap[k],y=Aq[k];Ap[k]=c*x-s*y;Aq[k]=s*x+c*y;}
   const Vp=V[p],Vq=V[q];for(let k=0;k<n;k++){const x=Vp[k],y=Vq[k];Vp[k]=c*x-s*y;Vq[k]=s*x+c*y;}}}
 return [performance.now()-t,sw];}
for(const n of [40,80,120,200]){let m=[1e9,0];for(let r=0;r<5;r++){const x=jac(n);if(x[0]<m[0])m=x;}console.log('dense eig',n,'x',n,m[0].toFixed(1),'ms sweeps',m[1]);}
