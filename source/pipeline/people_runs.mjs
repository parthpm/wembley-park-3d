// The two coarse levels of every body as one shared list of corners, and a third, still coarser one.
//   node source/pipeline/people_runs.mjs data/people.js        run after people_pack.py; writes WPPL.cn, leaves everything else as it is
// All bodies of a level are drawn in one order, so they share one list of corners (index). Loose triangles fit that, but every corner is then worked out up to six times.
// Here each body is cut into short strips and fans, always the same number of each kind, so that one list fits every body and two thirds of the corners do.
// Third level (l4): the 400-triangle body brought down to FAR triangles by moving corners onto their neighbours (no new corners, so colours, bones and pictures stay right).
import fs from 'fs';import zlib from 'zlib';
const file=process.argv[2],FAR=+(process.argv[3]||72),src=fs.readFileSync(file,'utf8'),window={};new Function('window',src)(window);
const D=window.WPPL,U=zlib.inflateSync(Buffer.from(D.z,'base64'));let seed=11;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const un=(at,n,m)=>{const o=new Float32Array(n);let v=0;for(let i=0;i<n;i++){const z=U[at+i]|U[at+n+i]<<8;v=(v+((z>>>1)^-(z&1)))<<16>>16;o[i]=v*m}return o};
const mesh=([o,,n,nt])=>{const N=nt*3,I=new Uint16Array(N);let hw=0;for(let i=0;i<N;i++){const k=hw-(U[o+i]|U[o+N+i]<<8);I[i]=k;if(k===hw)hw++}let at=o+N*2;const P=[0,1,2].map(j=>un(at+j*2*n,n,1/16000));at+=6*n;const T=[0,1].map(j=>un(at+j*2*n,n,1/8191));at+=4*n;at+=2*n;const C=U.subarray(at,at+n);at+=n;const B=U.subarray(at,at+n);return{I,P,T,C,B,n}};
/* ---- the coarse body: collapse the edge that changes the shape least, over and over ---- */
function coarse(q,goal){const{P,T,C,B,n}=q,W=new Map(),w=new Int32Array(n);let nw=0;for(let i=0;i<n;i++){const k=[0,1,2].map(j=>Math.round(P[j][i]*4000)).join();if(!W.has(k))W.set(k,nw++);w[i]=W.get(k)}
 const X=[...Array(nw)],mem=[...Array(nw)].map(()=>[]);for(let i=0;i<n;i++){X[w[i]]=[P[0][i],P[1][i],P[2][i]];mem[w[i]].push(i)}
 let F=[];for(let i=0;i<q.I.length;i+=3)F.push([q.I[i],q.I[i+1],q.I[i+2]]);const Q=[...Array(nw)].map(()=>new Float64Array(10));
 const nr=(a,b,c)=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];return[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]};
 const add=(o,N,d,k)=>{const[a,b,c]=N,M=[a*a,a*b,a*c,a*d,b*b,b*c,b*d,c*c,c*d,d*d];for(let i=0;i<10;i++)o[i]+=M[i]*k},ev=(o,[x,y,z])=>o[0]*x*x+2*o[1]*x*y+2*o[2]*x*z+2*o[3]*x+o[4]*y*y+2*o[5]*y*z+2*o[6]*y+o[7]*z*z+2*o[8]*z+o[9];
 const ed=new Map();for(const f of F){const p=f.map(i=>X[w[i]]),N=nr(...p),L=Math.hypot(...N);if(L<1e-12)continue;const u=N.map(v=>v/L),d=-(u[0]*p[0][0]+u[1]*p[0][1]+u[2]*p[0][2]);for(const i of f)add(Q[w[i]],u,d,L);for(let e=0;e<3;e++){const a=w[f[e]],b=w[f[(e+1)%3]],k=a<b?a+','+b:b+','+a;ed.set(k,(ed.get(k)||[]).concat([[a,b,u]]))}}
 for(const L of ed.values())if(L.length===1){/* an open rim keeps its line */const[a,b,u]=L[0],e=[X[b][0]-X[a][0],X[b][1]-X[a][1],X[b][2]-X[a][2]],l=Math.hypot(...e)||1,N=[e[1]*u[2]-e[2]*u[1],e[2]*u[0]-e[0]*u[2],e[0]*u[1]-e[1]*u[0]].map(v=>v/l),d=-(N[0]*X[a][0]+N[1]*X[a][1]+N[2]*X[a][2]);for(const v of[a,b])add(Q[v],N,d,l*l*2)}
 while(F.length>goal){let best=null,bc=1e9;const V=[...Array(nw)].map(()=>[]);F.forEach((f,i)=>f.forEach(v=>V[w[v]].push(i)));const seen=new Set();
  for(const f of F)for(let e=0;e<3;e++)for(const[a,b]of[[w[f[e]],w[f[(e+1)%3]]],[w[f[(e+1)%3]],w[f[e]]]]){const k=a*65536+b;if(a===b||seen.has(k))continue;seen.add(k);/* a moves onto b */const S=Q[a].map((v,i)=>v+Q[b][i]);let c=Math.max(0,ev(S,X[b]))+Math.hypot(X[a][0]-X[b][0],X[a][1]-X[b][1],X[a][2]-X[b][2])**2*2e-5;
    const mp=new Map();let ok=true;for(const i of V[a]){const g=F[i];if(g.some(v=>w[v]===b))continue;const p=g.map(v=>X[w[v]]),p2=g.map(v=>w[v]===a?X[b]:X[w[v]]),N=nr(...p),M=nr(...p2),l=Math.hypot(...N),m=Math.hypot(...M);if(m<1e-9){ok=false;break}const t=(N[0]*M[0]+N[1]*M[1]+N[2]*M[2])/(l*m||1);if(t<.15&&l>1e-7){ok=false;break}c+=(1-t)*l*.004;
     for(const v of g)if(w[v]===a&&!mp.has(v)){/* the corner of b that has the same picture, part and bone */let z=-1,zc=1e9;for(const u of mem[b]){const h=(C[u]===C[v]?0:C[u]>2!==C[v]>2?9:1.2)+(B[u]===B[v]?0:.25)+Math.hypot(T[0][u]-T[0][v],T[1][u]-T[1][v])*3;if(h<zc){zc=h;z=u}}mp.set(v,z);c+=zc*zc*2.5e-5}}
    if(ok&&c<bc){bc=c;best=[a,b,mp]}}
  if(!best)break;const[a,b,mp]=best;for(let i=0;i<10;i++)Q[b][i]+=Q[a][i];F=F.map(f=>f.map(v=>w[v]===a?(mp.get(v)??mem[b][0]):v)).filter(f=>new Set(f.map(v=>w[v])).size===3)}
 return Uint16Array.from(F.flat())}
/* ---- strips and fans ---- */
const kinds=[];for(const L of[8,6,5,4,3,2,1])for(const fan of L>3&&L<8?[0,1]:[0])kinds.push([L,fan]);
function prep(I){const T=I.length/3,E=new Map();for(let t=0;t<T;t++)for(let e=0;e<3;e++){const k=I[t*3+e]*65536+I[t*3+(e+1)%3];E.has(k)||E.set(k,[]);E.get(k).push(t,I[t*3+(e+2)%3])}return{I,T,E}}
function place(b,cnt,shake){/* puts all triangles of a body into the slots, or says how many are left over */const{I,T,E}=b,used=new Uint8Array(T),slots=[];let left=T;const nb=(x,y)=>{const q=E.get(x*65536+y);if(q)for(let i=0;i<q.length;i+=2)if(!used[q[i]])return i;return-1},at=(x,y,i)=>E.get(x*65536+y)[i+1],tr=(x,y,i)=>E.get(x*65536+y)[i];
 const free=t=>{let n=0;for(let e=0;e<3;e++)if(nb(I[t*3+(e+1)%3],I[t*3+e])>=0)n++;return n},fr=new Uint8Array(T);
 kinds.forEach(([L,fan],k)=>{for(let c=0;c<cnt[k];c++){if(!left){slots.push([]);continue}let B=null,bs=-1e9;for(let t=0;t<T;t++)if(!used[t])fr[t]=free(t);
   for(let t=0;t<T;t++){if(used[t])continue;if(L<3&&fr[t]>1&&rnd()<.6)continue;for(let r=0;r<(L>1?3:1);r++){const v=[I[t*3+r],I[t*3+(r+1)%3],I[t*3+(r+2)%3]],ts=[t];let s=-fr[t];used[t]=1;while(ts.length<L){const m=v.length,x=fan?v[0]:ts.length&1?v[m-1]:v[m-2],y=fan?v[m-1]:ts.length&1?v[m-2]:v[m-1],/* the shared edge, the other way round */i=nb(x,y);if(i<0)break;const n=tr(x,y,i);used[n]=1;ts.push(n);v.push(at(x,y,i));s-=fr[n]}for(const n of ts)used[n]=0;s+=ts.length*100+rnd()*shake;if(ts.length<L)s-=(L-ts.length)*60;if(s>bs){bs=s;B=[v,ts]}}}
   if(!B){slots.push([]);continue}for(const n of B[1])used[n]=1;left-=B[1].length;slots.push(B[0])}});return{left,slots}}
const cost=c=>c.reduce((s,n,i)=>s+n*(kinds[i][0]+2),0),best=(b,c,tries)=>{let R=null;for(let i=0;i<tries;i++){const r=place(b,c,i?2+i*2:0);if(!R||r.left<R.left)R=r;if(!r.left)break}return R};
function level(L,ms){const Bs=L.map(prep),T=Math.max(...Bs.map(b=>b.T)),share=[.16,.06,.06,.06,.06,.07,.07,.16,.12,.18];let c=kinds.map(([l],i)=>Math.ceil(T*share[i]*.9/l));
 // enough of the small ones first, then take away what no body needs
 const all=(c,n)=>{for(const b of Bs)if(best(b,c,n).left){const i=Bs.indexOf(b);if(i){Bs.splice(i,1);Bs.unshift(b)}return false}return true};const order=Bs.slice();while(!all(c,3)){c[kinds.length-1]+=4;c[kinds.length-2]+=2}
 const end=Date.now()+ms;let n=0;while(Date.now()<end){const d=c.slice(),i=rnd()*kinds.length|0,j=rnd()*kinds.length|0;if(d[i]<1)continue;d[i]-=Math.min(d[i],1+(rnd()*3|0));if(rnd()<.75)d[j]+=1+(rnd()*2|0);if(cost(d)>=cost(c))continue;n++;if(all(d,3))c=d}
 const out=order.map(b=>{let r;for(let k=0;k<60;k++){r=best(b,c,4);if(!r.left)break}if(r.left)throw Error('does not fit');const o=[];let s=0;kinds.forEach(([l],k)=>{for(let i=0;i<c[k];i++,s++){const v=r.slots[s]||[],z=v.length?v[v.length-1]:0;for(let j=0;j<l+2;j++)o.push(v[j]??z)}});return o});
 return{c,out,n,T}}
export const list=c=>{/* the shared list of corners, as 17_people.js builds it */const o=[];let a=0;kinds.forEach(([l,fan],k)=>{for(let i=0;i<c[k];i++,a+=l+2)for(let j=0;j<l;j++)fan?o.push(a,a+j+1,a+j+2):j&1?o.push(a+j+1,a+j,a+j+2):o.push(a+j,a+j+1,a+j+2)});return o};
const nm=(a,b,c)=>{const m=Math.min(a,b,c);return(m===a?[a,b,c]:m===b?[b,c,a]:[c,a,b]).join()},same=(I,o,X)=>{const m=new Map();for(let i=0;i<I.length;i+=3){const k=nm(I[i],I[i+1],I[i+2]);m.set(k,(m.get(k)||0)+1)}for(let i=0;i<X.length;i+=3){const[a,b,c]=[o[X[i]],o[X[i+1]],o[X[i+2]]];if(a===b||b===c||a===c)continue;const k=nm(a,b,c);if(!m.get(k))return false;m.set(k,m.get(k)-1)}return[...m.values()].every(v=>!v)};
const M=D.av.map(a=>[mesh(a.xl),mesh(a.xx)]),L4=M.map(([q])=>coarse(q,FAR)),lv=[M.map(m=>m[0].I),M.map(m=>m[1].I),L4],R=[];const bytes=[];
lv.forEach((L,k)=>{const r=level(L,[+(process.argv[4]||70)*1000,50e3,25e3][k]),X=list(r.c);L.forEach((I,i)=>{if(!same(I,r.out[i],X))throw Error('level '+k+' body '+D.av[i].n+' is not the same')});console.log('level',k,'triangles',r.T,'corners now',r.T*3,'->',r.out[0].length,'triangles in the list',X.length/3,'pattern',r.c.join());R.push(r.c);for(const o of r.out){const u=Uint16Array.from(o);bytes.push(...[...u].map(v=>v&255),...[...u].map(v=>v>>8))}});
D.cn={k:kinds,c:R,z:zlib.deflateSync(Buffer.from(bytes),{level:9}).toString('base64')};console.log('added',(D.cn.z.length/1024).toFixed(0),'KB');
const head=src.slice(0,src.indexOf('window.WPPL='));fs.writeFileSync(file,head+'window.WPPL='+JSON.stringify(D)+';\n');
