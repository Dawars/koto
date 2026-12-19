// Free orthotropic plate, Rayleigh-Ritz, Legendre products, arbitrary h(x,y), rho(x,y), E scaling
function leg(n,x){const P=[1,x],D=[0,1],S=[0,0];for(let k=1;k<n;k++){P[k+1]=((2*k+1)*x*P[k]-k*P[k-1])/(k+1);D[k+1]=D[k-1]+(2*k+1)*P[k];S[k+1]=S[k-1]+(2*k+1)*D[k];}
 const c=i=>Math.sqrt((2*i+1)/2);return [P,D,S].map(A=>Array.from({length:n},(_,i)=>(A[i]||0)*c(i)));}
function gauss(m){const x=[],w=[];for(let i=0;i<m;i++){let z=Math.cos(Math.PI*(i+.75)/(m+.5)),pp;for(let it=0;it<100;it++){let a=1,b=0;for(let j=0;j<m;j++){const c=b;b=a;a=((2*j+1)*z*b-j*c)/(j+1);}pp=m*(z*a-b)/(z*z-1);const d=a/pp;z-=d;if(Math.abs(d)<1e-15)break;}x.push(z);w.push(2/((1-z*z)*pp*pp));}return[x,w];}
function chol(M,n){const L=new Float64Array(n*n);for(let j=0;j<n;j++)for(let i=j;i<n;i++){let s=M[i*n+j];for(let k=0;k<j;k++)s-=L[i*n+k]*L[j*n+k];L[i*n+j]=i==j?Math.sqrt(s):s/L[j*n+j];}return L;}
function eig(A,n){ // Householder tridiag + QL with vectors (tred2/tql2)
 const z=[];for(let i=0;i<n;i++)z.push(A.slice(i*n,i*n+n));const d=new Float64Array(n),e=new Float64Array(n);
 for(let i=n-1;i>0;i--){const l=i-1;let h=0,sc=0;if(l>0){for(let k=0;k<=l;k++)sc+=Math.abs(z[i][k]);if(sc===0)e[i]=z[i][l];else{for(let k=0;k<=l;k++){z[i][k]/=sc;h+=z[i][k]**2;}let f=z[i][l];let g=f>=0?-Math.sqrt(h):Math.sqrt(h);e[i]=sc*g;h-=f*g;z[i][l]=f-g;f=0;for(let j=0;j<=l;j++){z[j][i]=z[i][j]/h;g=0;for(let k=0;k<=j;k++)g+=z[j][k]*z[i][k];for(let k=j+1;k<=l;k++)g+=z[k][j]*z[i][k];e[j]=g/h;f+=e[j]*z[i][j];}const hh=f/(h+h);for(let j=0;j<=l;j++){f=z[i][j];e[j]=g=e[j]-hh*f;for(let k=0;k<=j;k++)z[j][k]-=f*e[k]+g*z[i][k];}}}else e[i]=z[i][l];d[i]=h;}
 d[0]=0;e[0]=0;for(let i=0;i<n;i++){const l=i-1;if(d[i]){for(let j=0;j<=l;j++){let g=0;for(let k=0;k<=l;k++)g+=z[i][k]*z[k][j];for(let k=0;k<=l;k++)z[k][j]-=g*z[k][i];}}d[i]=z[i][i];z[i][i]=1;for(let j=0;j<=l;j++)z[j][i]=z[i][j]=0;}
 for(let i=1;i<n;i++)e[i-1]=e[i];e[n-1]=0;
 for(let l=0;l<n;l++){let m,it=0;do{for(m=l;m<n-1;m++){const dd=Math.abs(d[m])+Math.abs(d[m+1]);if(Math.abs(e[m])<=1e-15*dd)break;}if(m!==l){if(it++>60)throw 'ql';let g=(d[l+1]-d[l])/(2*e[l]),r=Math.hypot(g,1);g=d[m]-d[l]+e[l]/(g+(g>=0?r:-r));let s=1,c=1,p=0,i;for(i=m-1;i>=l;i--){let f=s*e[i];const b=c*e[i];r=Math.hypot(f,g);e[i+1]=r;if(r===0){d[i+1]-=p;e[m]=0;break;}s=f/r;c=g/r;g=d[i+1]-p;r=(d[i]-g)*s+2*c*b;p=s*r;d[i+1]=g+p;g=c*r-b;for(let k=0;k<n;k++){const zk=z[k];f=zk[i+1];zk[i+1]=s*zk[i]+c*f;zk[i]=c*zk[i]-s*f;}}if(r===0&&i>=l)continue;d[l]-=p;e[l]=g;e[m]=0;}}while(m!==l);}
 return d;}
export function solve(o){const{nx,ny,Lx,Ly,h,rho,Ex,Ey,G,nu}=o,n=nx*ny,qx=o.qx||2*nx+4,qy=o.qy||2*ny+4;const[X,WX]=gauss(qx),[Y,WY]=gauss(qy);
 const bx=X.map(x=>leg(nx,x)),by=Y.map(y=>leg(ny,y)),sx=2/Lx,sy=2/Ly;const K=new Float64Array(n*n),M=new Float64Array(n*n);const t0=performance.now();
 const a=new Float64Array(n),b=new Float64Array(n),c=new Float64Array(n),w=new Float64Array(n);const nyx=nu*Ey/Ex,q=1/(1-nu*nyx);
 for(let p=0;p<qx;p++)for(let r=0;r<qy;r++){const W=WX[p]*WY[r]*Lx*Ly/4,H=h(X[p],Y[r]),s=o.es?o.es(X[p],Y[r]):1,I=W*H**3/12*s;const D1=I*Ex*q,D2=I*Ey*q,D12=I*nu*Ey*q,D6=I*G*4,m=W*rho(X[p],Y[r])*H;
  let k=0;for(let i=0;i<nx;i++)for(let j=0;j<ny;j++,k++){w[k]=bx[p][0][i]*by[r][0][j];a[k]=bx[p][2][i]*by[r][0][j]*sx*sx;b[k]=bx[p][0][i]*by[r][2][j]*sy*sy;c[k]=bx[p][1][i]*by[r][1][j]*sx*sy;}
  for(let i=0;i<n;i++){const u=D1*a[i]+D12*b[i],v=D2*b[i]+D12*a[i],z=D6*c[i],y=m*w[i],o1=i*n;for(let j=0;j<=i;j++){K[o1+j]+=u*a[j]+v*b[j]+z*c[j];M[o1+j]+=y*w[j];}}}
 for(let i=0;i<n;i++)for(let j=0;j<i;j++){K[j*n+i]=K[i*n+j];M[j*n+i]=M[i*n+j];}const t1=performance.now();
 const L=chol(M,n);for(let col=0;col<n;col++)for(let i=0;i<n;i++){let s=K[i*n+col];for(let k=0;k<i;k++)s-=L[i*n+k]*K[k*n+col];K[i*n+col]=s/L[i*n+i];}
 for(let row=0;row<n;row++)for(let i=0;i<n;i++){let s=K[row*n+i];for(let k=0;k<i;k++)s-=L[i*n+k]*K[row*n+k];K[row*n+i]=s/L[i*n+i];}
 const d=eig(K,n);const t2=performance.now();return{f:Array.from(d).sort((x,y)=>x-y).map(v=>Math.sqrt(Math.max(v,0))/2/Math.PI),asm:t1-t0,eig:t2-t1};}
const base={Lx:1.8,Ly:0.25,h:()=>0.008,rho:()=>260,Ex:7.3e9,Ey:0.5e9,G:0.4e9,nu:0};
// analytic check: nu=0 uniform -> lengthwise bending modes are exact free-free beam modes
const roots=[];for(let k=1;k<=5;k++){let a=(k+.5)*Math.PI-.3,b=a+.6;const g=x=>Math.cos(x)-1/Math.cosh(x);for(let i=0;i<80;i++){const m=(a+b)/2;g(a)*g(m)<=0?b=m:a=m;}roots.push(a);}
const exact=roots.map(r=>r*r/(2*Math.PI*1.8*1.8)*Math.sqrt(7.3e9*0.008**2/12/260));
for(const[nx,ny]of[[10,4],[14,6],[20,6]]){const r=solve({...base,nx,ny});console.log(nx+'x'+ny,'beam check err %',exact.map(e=>(100*Math.min(...r.f.map(f=>Math.abs(f/e-1)))).toExponential(1)).join(' '));}
// varying thickness, density, stiffness; convergence and timing
const v={...base,nu:0.3,h:(x,y)=>0.008*(1+0.25*x*x-0.2*y*y),rho:(x,y)=>260*(1+0.1*Math.sin(5*x+9*y)),es:(x,y)=>1+0.15*Math.sin(5*x+9*y)};
const ref=solve({...v,nx:30,ny:10,qx:64,qy:24}).f.slice(3);
console.log('ref first modes Hz',ref.slice(0,8).map(f=>f.toFixed(1)).join(' '),' count<2k',ref.filter(f=>f<2000).length);
for(const[nx,ny]of[[12,5],[16,6],[20,6],[24,8]]){let b=null;for(let i=0;i<5;i++){const r=solve({...v,nx,ny});if(!b||r.asm+r.eig<b.asm+b.eig)b=r;}const f=b.f.slice(3);const e=k=>(100*Math.max(...f.slice(0,k).map((q,i)=>Math.abs(q/ref[i]-1)))).toFixed(3);console.log(nx+'x'+ny,'n='+nx*ny,'assemble',b.asm.toFixed(1),'ms solve',b.eig.toFixed(1),'ms  max err% first10/20/40',e(10),e(20),e(40),'f20',ref[19].toFixed(0),'f40',ref[39].toFixed(0));}
