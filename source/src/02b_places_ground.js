/* ---------- parks, ponds and gardens: shape the ground first, so everything else sits on it ---------- */
const PLW=window.WPLACES.W,PLN=window.WPLACES.N,PLK_=new Map(),PLK=k=>{let v=PLK_.get(k);if(!v)PLK_.set(k,v=PLW.filter(o=>o.k===k));return v},PLOB=[],SOLQ=[],FLYR=[],PLP=[],PONDS=[],CPK=[],PODIUM=[],solFull={on:false};/* solFull: the whole map of solid things exists (20c0) */let leafKit=null;
/* an index under a growing list, for "is anything within r of here". any() asks f only about what is near and gives the same answer as list.some(), as long as f is false beyond r.
   list: a function that returns the list; X, N: where an item is; s: size of the squares */
const gridUp=(list,X,N,s=8)=>{let G=new Map(),L0=null,done=0,last;const sync=L=>{if(L!==L0||done&&L[done-1]!==last){G=new Map();done=0;L0=L}for(;done<L.length;done++){const q=L[done],k=Math.floor(X(q)/s)*16384+Math.floor(N(q)/s),g=G.get(k);g?g.push(q):G.set(k,[q])}last=L[done-1]};
 return(x,n,r,f)=>{const L=list();if(L!==L0||L.length!==done||L[done-1]!==last)sync(L);r+=1e-6;const i1=Math.floor((x+r)/s),j0=Math.floor((n-r)/s),j1=Math.floor((n+r)/s);for(let i=Math.floor((x-r)/s);i<=i1;i++)for(let j=j0;j<=j1;j++){const g=G.get(i*16384+j);if(g)for(let k=0;k<g.length;k++)if(f(g[k]))return true}return false}};
// inside an outline? Its box is asked first
const inRing=(q,x,n)=>{let b=q.bb;if(!b){b=q.bb=[1e9,1e9,-1e9,-1e9];for(const p of q){b[0]=Math.min(b[0],p.x);b[1]=Math.min(b[1],p.y);b[2]=Math.max(b[2],p.x);b[3]=Math.max(b[3],p.y)}b[0]-=1e-6;b[1]-=1e-6;b[2]+=1e-6;b[3]+=1e-6}return x>=b[0]&&x<=b[2]&&n>=b[1]&&n<=b[3]&&inPoly(q,x,n)};
const ringOf=o=>o.q||(o.q=pts(o.p)),areaOf=o=>Math.abs(THREE.ShapeUtils.area(ringOf(o))),
 /* squares first: only a distance that may be the smallest so far is worked out in full */segD=(p,x,n,close)=>{let b=1e9,b2=1e18;const L=p.length;for(let i=2;i<=L-(close?0:2);i+=2){const ax=p[i-2],an=p[i-1],bx=p[i%L],bn=p[(i+1)%L],dx=bx-ax,dn=bn-an,u=clamp(((x-ax)*dx+(n-an)*dn)/(dx*dx+dn*dn||1),0,1),ex=x-ax-dx*u,en=n-an-dn*u,d2=ex*ex+en*en;if(d2>b2)continue;b=Math.min(b,Math.hypot(ex,en));b2=b*b*1.000000001}return b},
 LNG=(()=>{
  const G=new Map(),put=(x,n,e)=>{
   const k=Math.floor(x/12)*5000+Math.floor(n/12);
   let g=G.get(k);if(!g)G.set(k,g=[]);if(g[g.length-1]!==e)g.push(e)
  };
  for(const l of D.lines){
   if(l.c==='water')continue;
   const kind=/^(foot|path|cycle|ped|steps)/.test(l.c)?1:l.c==='service'?2:0;
   for(let i=2;i<l.p.length;i+=2){
    const e=[l.p[i-2],l.p[i-1],l.p[i],l.p[i+1],l.w/2,l.c,kind,null];
    const L=Math.hypot(e[2]-e[0],e[3]-e[1]);
    for(let t=0;t<=L;t+=5)put(lerp(e[0],e[2],t/(L||1)),lerp(e[1],e[3],t/(L||1)),e)
   }
  }
  return G
 })(),
 // The grid keeps a segment in every square it passes through. When
 // making a neighbourhood for the first time, stamp each segment with
 // that square's cache key so a second appearance costs no allocation.
 LNB=new Map(),noLines=Object.assign(new Float64Array(0),{cars:0}),
 lineNear=(a,c)=>{
  const k=a*5000+c,cached=LNB.get(k);if(cached)return cached;
  const refs=[];let cars=0;
  for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){
   const g=LNG.get((a+i)*5000+c+j);if(!g)continue;
   for(let b=0;b<g.length;b++){
    const e=g[b];if(e[7]===k)continue;
    e[7]=k;refs.push(e);if(e[6]!==1)cars+=7
   }
  }
  // Preserve first encounter order within each class. Paths follow
  // vehicle roads so callers can stop after the last road.
  const v=refs.length?new Float64Array(refs.length*7):noLines;
  let road=0,path=cars;
  for(let i=0;i<refs.length;i++){
   const e=refs[i],dx=e[2]-e[0],dn=e[3]-e[1],foot=e[6]===1;
   const j=foot?path:road;if(foot)path+=7;else road+=7;
   v[j]=e[0];v[j+1]=e[1];v[j+2]=dx;v[j+3]=dn;
   v[j+4]=dx*dx+dn*dn||1;v[j+5]=e[4];v[j+6]=e[6]
  }
  v.cars=cars;LNB.set(k,v);return v
 },
 lineGap=(x,n,carsOnly)=>{const v=lineNear(Math.floor(x/12),Math.floor(n/12)),m=carsOnly?v.cars:v.length;let b=9;for(let i=0;i<m;i+=7){const px=x-v[i],pn=n-v[i+1],dx=v[i+2],dn=v[i+3];let u=(px*dx+pn*dn)/v[i+4];u=u>1?1:u>0?u:0;const ex=px-dx*u,en=pn-dn*u,w=v[i+5],t=b+w;if(t<=0||ex*ex+en*en>t*t*1.000000001)continue;b=Math.min(b,Math.hypot(ex,en)-w)}return b},
 BGR=(()=>{const G=new Map();for(const b of D.B){if(b.k==='canopy')continue;const q=pts(b.p);let a=1e9,c=1e9,d=-1e9,e=-1e9;for(const p of q){a=Math.min(a,p.x);d=Math.max(d,p.x);c=Math.min(c,p.y);e=Math.max(e,p.y)}for(let i=Math.floor(a/20);i<=Math.floor(d/20);i++)for(let j=Math.floor(c/20);j<=Math.floor(e/20);j++){const k=i*5000+j;let g=G.get(k);if(!g)G.set(k,g=[]);g.push([b,q])}}return G})(),
 /* the Arena is drawn by hand and is not among the mapped blocks, so tell the ground about it: nothing may stand, grow or ride inside */ARENA=(()=>{const b={p:[-290.2,264.2,-288.2,192.4,-276,193.2,-177,193.2,-162.3,193.7,-163.8,265,-177,266.2,-276,266.2],h:[],b:4.6,t:21.6,k:'yes',n:'',i:0},q=pts(b.p);for(let i=-15;i<=-9;i++)for(let j=9;j<=13;j++){const k=i*5000+j;let g=BGR.get(k);if(!g)BGR.set(k,g=[]);g.push([b,q])}return b})(),
 bldTop=(x,n)=>{let t=-99;for(const[b,q]of BGR.get(Math.floor(x/20)*5000+Math.floor(n/20))||[])if(b.t>t&&inRing(q,x,n))t=b.t;return t},
 free=(x,n,r=.6)=>bldTop(x,n)<-90&&bldTop(x+r,n)<-90&&bldTop(x-r,n)<-90&&bldTop(x,n+r)<-90&&bldTop(x,n-r)<-90;
// scatter points inside a polygon, never closer together than "gap"
/* inPoly for an outline that is asked thousands of times: its edges are sorted into bands from south to north, so each question looks at the few edges on its own height. Same sums, same answers */
const ringTest=q=>{const L=q.length;if(L<9)return(x,n)=>inPoly(q,x,n);let c=1e9,e=-1e9;for(const p of q){c=Math.min(c,p.y);e=Math.max(e,p.y)}const K_=Math.min(128,L),s=K_/(e-c||1),R=Array.from({length:K_},()=>[]);for(let i=0,j=L-1;i<L;j=i++){const a=q[i],b=q[j],k0=clamp(Math.floor((Math.min(a.y,b.y)-c)*s)-1,0,K_-1),k1=clamp(Math.floor((Math.max(a.y,b.y)-c)*s)+1,0,K_-1);if(a.y!==b.y)for(let k=k0;k<=k1;k++)R[k].push(a.x,a.y,b.y,b.x-a.x,b.y-a.y)}const T_=R.map(r=>new Float64Array(r));
 return(x,n)=>{if(!(n>=c&&n<=e))return false;const E=T_[clamp(Math.floor((n-c)*s),0,K_-1)];let r=false;for(let i=0;i<E.length;i+=5)if((E[i+1]>n)!=(E[i+2]>n)&&x<E[i+3]*(n-E[i+1])/E[i+4]+E[i])r=!r;return r}};
function scatter(q,N,gap,ok){const g=scatterG(q,N,gap,ok);let r;while(!(r=g.next()).done);return r.value}
// the same, stopping for breath every thousand tries
function*scatterG(q,N,gap,ok){let a=1e9,c=1e9,d=-1e9,e=-1e9;for(const p of q){a=Math.min(a,p.x);d=Math.max(d,p.x);c=Math.min(c,p.y);e=Math.max(e,p.y)}const O=[],g=Math.max(gap,.3),gg=gap*gap*1.000000001,inside=ringTest(q);
 // squares of side g; each holds the last point put in it and each point the one before
 const u0=Math.floor(a/g)-1,w0=Math.floor(c/g)-1,W_=Math.floor(e/g)-w0+2,n_=(Math.floor(d/g)-u0+2)*W_,flat_=N>150&&n_<4e6,H=flat_?new Int32Array(n_):new Map(),nx=[0];
 for(let i=0;i<N*14&&O.length<N;i++){if(i%50===49)yield;const x=lerp(a,d,rnd()),n=lerp(c,e,rnd());if(!inside(x,n)||ok&&!ok(x,n))continue;const u=Math.floor(x/g)-u0,w=Math.floor(n/g)-w0;let bad=false;for(let s=-1;s<2&&!bad;s++)for(let t=-1;t<2&&!bad;t++){const k=(u+s)*W_+w+t;for(let z=flat_?H[k]:H.get(k)||0;z;z=nx[z]){const p=O[z-1],dx=p[0]-x,dn=p[1]-n;if(dx*dx+dn*dn<gg&&Math.hypot(dx,dn)<gap){bad=true;break}}}if(bad)continue;const k=u*W_+w;O.push([x,n]);if(flat_){nx.push(H[k]);H[k]=O.length}else{nx.push(H.get(k)||0);H.set(k,O.length)}}return O}
{const at=(x,n)=>[Math.round((x-TR.x0)/TR.s),Math.round((TR.n0-n)/TR.s)];
 /* a mapped pond is a handful of straight edges: round it, let the bank wander, and hold it clear of paths and site fences so there is always a planted margin */
 const shore=o=>{const q=ringOf(o),L=q.length,P=[];for(let i=0;i<L;i++){const a=q[(i+L-1)%L],b=q[i],c=q[(i+1)%L],d=q[(i+2)%L],m=Math.max(1,Math.round(b.distanceTo(c)/.8));for(let k=0;k<m;k++){const t=k/m,t2=t*t,t3=t2*t,f=(A,B,C_,E)=>B+.35*(-A+C_)*t+(.7*A-2.65*B+2.3*C_-.35*E)*t2*1+(-.35*A+1.65*B-1.65*C_+.35*E)*t3;P.push([f(a.x,b.x,c.x,d.x),f(a.y,b.y,c.y,d.y)])}}
  const n=P.length,cw=THREE.ShapeUtils.isClockWise(P.map(p=>new THREE.Vector2(p[0],p[1])))?-1:1,sites=PLK('site').filter(z=>Math.abs(z.p[0]-P[0][0])<260&&Math.abs(z.p[1]-P[0][1])<260),nrm=P.map((_,i)=>{const a=P[(i+n-2)%n],b=P[(i+2)%n],dx=b[0]-a[0],dn=b[1]-a[1],l=Math.hypot(dx,dn)||1;return[-dn/l*cw,dx/l*cw]});/* inward normals */
  let off=P.map(([x,y],i)=>{const w=.5+.55*Math.sin(i*.19+1)+.35*Math.sin(i*.53+2)+.18*Math.sin(i*1.31);let d=Math.max(0,w);for(let k=0;k<22;k++){const X=x+nrm[i][0]*d,N=y+nrm[i][1]*d;if(lineGap(X,N)>2.1&&sites.every(z=>segD(z.p,X,N,true)>2.8&&!inPoly(ringOf(z),X,N)))break;d+=.3}return d});
  for(let r=0;r<5;r++){const e=off.slice();off=off.map((v,i)=>Math.max(v,(e[(i+n-1)%n]+e[i]*2+e[(i+1)%n])/4))}for(let r=0;r<3;r++){const e=off.slice();off=off.map((v,i)=>(e[(i+n-1)%n]+e[i]*2+e[(i+1)%n])/4)}
  const S=P.map((p,i)=>[p[0]+nrm[i][0]*off[i],p[1]+nrm[i][1]*off[i]]);o.p=S.flat().map(v=>+v.toFixed(2));o.q=null;ringOf(o);o.in=nrm};
 // sink the ponds into the terrain; the shore is wherever the ground meets the water
 for(const o of PLK('pond')){const A=areaOf(o),q=ringOf(o);
  if(o.formal){/* a formal pool, full to the brim: level water at 4.02, the bed sunk under it, the pavement beyond the wall left where it is */o.basin=true;o.lo=3.2;o.y=4.02;PONDS.push(o);const[i0,j1]=at(150,232),[i1,j0]=at(222,298);for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=TR.x0+i*TR.s,n=TR.n0-j*TR.s,k=j*TR.nx+i,d=segD(o.p,x,n,true);if(inPoly(q,x,n)||d<1.2)th[k]=Math.min(th[k],330);else if(n>281&&x>188&&d<8)th[k]=Math.min(th[k],Math.round(100*clamp(3.05+(289-n)*.05,3.05,3.7)));else if(x<189&&n<288&&d<9){const lobe=x>169&&n<262,w=clamp((9-d)/4,0,1);th[k]=Math.round(lerp(th[k],lobe?458:442,lobe?1:w))}}continue}
  o.basin=A<60;let lv=1e9,hv=-1e9;if(!o.basin)shore(o);for(const p of o.basin?q:ringOf(o)){lv=Math.min(lv,hT(p.x,p.y));hv=Math.max(hv,hT(p.x,p.y))}o.lo=lv;o.y=o.basin?hv+.06:lv-.12;PONDS.push(o);if(!o.basin){const[i0,j1]=at(Math.min(...q.map(p=>p.x))-4,Math.min(...q.map(p=>p.y))-4),[i1,j0]=at(Math.max(...q.map(p=>p.x))+4,Math.max(...q.map(p=>p.y))+4);for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=TR.x0+i*TR.s,n=TR.n0-j*TR.s,k=j*TR.nx+i;if(inPoly(ringOf(o),x,n)&&segD(o.p,x,n,true)>5)th[k]=Math.min(th[k],Math.round((o.y-1.3)*100))}}}
 for(const[x0,n0,r,y,b]of LEVELP){const[i0,j1]=at(x0-r-b,n0-r-b),[i1,j0]=at(x0+r+b,n0+r+b);for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const w=clamp((r+b-Math.hypot(TR.x0+i*TR.s-x0,TR.n0-j*TR.s-n0))/b,0,1),k=j*TR.nx+i;th[k]=Math.round(lerp(th[k],y*100,w*w*(3-2*w)))}}
 // and the brook, where it runs in the open
 for(const o of PLK('brook')){o.s=[];for(let i=2;i<o.p.length;i+=2){const ax=o.p[i-2],an=o.p[i-1],dx=o.p[i]-ax,dn=o.p[i+1]-an,L=Math.hypot(dx,dn);if(L<.1)continue;for(let t=0;t<L;t+=2){const x=ax+dx*t/L,n=an+dn*t/L,ok=x>TR.x0+12&&x<TR.x0+GW-12&&n<TR.n0-12&&n>TR.n0-GH+12&&lineGap(x,n,true)>3.2&&free(x,n,3);let y=1e9;if(ok)for(let k=-4;k<=4;k+=2)y=Math.min(y,hT(x-dn/L*k,n+dx/L*k));o.s.push([x,n,y,-dn/L,dx/L,ok])}}}
 for(const o of PLK('brook'))for(const s of o.s)if(s[5]){const[i,j]=at(s[0],s[1]);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const x=TR.x0+(i+a)*TR.s,n=TR.n0-(j+b)*TR.s;if(Math.hypot(x-s[0],n-s[1])<2.9&&lineGap(x,n,true)>1.5){const k=(j+b)*TR.nx+i+a;th[k]=Math.min(th[k],Math.round((s[2]-1.1)*100))}}}
 for(const o of PLK('brook'))for(let r=0;r<3;r++)o.s.forEach((s,i)=>{const L=o.s.slice(Math.max(0,i-4),i+5).filter(q=>q[5]);if(s[5])s[2]=L.reduce((a,q)=>a+q[2],0)/L.length})}
/* is a point on one of these lines, c metres of margin included? The same answer as measuring to every piece of every line, but only those that pass the 16 m square of the point are asked */
const onLines=(L,c)=>{let G=null;const at=(i,j)=>i*8192+j;return(x,n)=>{if(!G){G=new Map();for(const l of L){const r=l.w/2+c,p=l.p;for(let i=2;i<p.length;i+=2){const s=[p[i-2],p[i-1],p[i]-p[i-2],p[i+1]-p[i-1],r],a1=Math.floor((Math.max(p[i-2],p[i])+r)/16),b1=Math.floor((Math.max(p[i-1],p[i+1])+r)/16);
  for(let a=Math.floor((Math.min(p[i-2],p[i])-r)/16);a<=a1;a++)for(let b=Math.floor((Math.min(p[i-1],p[i+1])-r)/16);b<=b1;b++){const k=at(a,b),g=G.get(k);g?g.push(s):G.set(k,[s])}}}}
 const g=G.get(at(Math.floor(x/16),Math.floor(n/16)));if(g)for(const[ax,an,dx,dn,r]of g){const u=clamp(((x-ax)*dx+(n-an)*dn)/(dx*dx+dn*dn||1),0,1);if(Math.hypot(x-ax-dx*u,n-an-dn*u)<r)return true}return false}};
const inBB=(o,x,n,r)=>{let b=o.bb;if(!b){b=o.bb=[1e9,1e9,-1e9,-1e9];for(let i=0;i<o.p.length;i+=2){b[0]=Math.min(b[0],o.p[i]);b[1]=Math.min(b[1],o.p[i+1]);b[2]=Math.max(b[2],o.p[i]);b[3]=Math.max(b[3],o.p[i+1])}}return x>=b[0]-r&&n>=b[1]-r&&x<=b[2]+r&&n<=b[3]+r};
const inWater=(x,n,r=0)=>PONDS.some(o=>Math.abs(o.p[0]-x)<90&&Math.abs(o.p[1]-n)<90&&inBB(o,x,n,r)&&(inPoly(ringOf(o),x,n)||r&&segD(o.p,x,n,true)<r));
// podium gardens, one storey up between the towers
{const id=new Set([1464141152,1492437720,1492437721,1492947764,1492947765,1485957439,852414427,542239027,542239002,1485316190,1007529390]);for(const b of D.B)if(id.has(b.i)&&b.t<15.5&&b.t-b.b<10){const o={p:b.p,y:b.t,b};if(areaOf(o)>400)PODIUM.push(o)}}
const clearDeck=(o,x,n,r)=>[[0,0],[r,0],[-r,0],[0,r],[0,-r]].every(([a,b])=>inPoly(ringOf(o),x+a,n+b)&&bldTop(x+a,n+b)<=o.y+.05);
// trees planted since the laser survey: only where a mapped green space has none
const NEWT=[];{const T0=[];for(let i=0;i<D.T.length;i+=3)T0.push([D.T[i],D.T[i+1]]);const add=(x,n,h)=>{NEWT.push([x,n,h]);T0.push([x,n])},T0G=gridUp(()=>T0,t=>t[0],t=>t[1]),far_=(x,n,r)=>!T0G(x,n,r,t=>!(Math.abs(t[0]-x)>r||Math.hypot(t[0]-x,t[1]-n)>r));
 for(const o of[...PLK('park'),...PLK('play')]){const A=areaOf(o);if(A<150||A>32000)continue;const nm=/Union/.test(o.n),q=ringOf(o),ok=(x,n)=>lineGap(x,n)>1.3&&free(x,n,2.6)&&!inWater(x,n,2)&&far_(x,n,7.5)&&!['muga','pitch','padel','dog','gym'].some(k=>PLK(k).some(z=>Math.abs(z.p[0]-x)<60&&Math.abs(z.p[1]-n)<60&&(inPoly(ringOf(z),x,n)||segD(z.p,x,n,true)<(k==='gym'?5:1.5))))&&(lineGap(x,n)<4.5||segD(o.p,x,n,true)<7||Math.sin(x*.071+1.3)*Math.cos(n*.063)>.42);for(const p of scatter(q,Math.min(150,A/(nm?170:190)),nm?5.5:7,ok))add(p[0],p[1],nm?4.5+rnd()*4.5:5+rnd()*5)}
 for(const o of PLK('wood'))for(const p of scatter(ringOf(o),Math.min(260,areaOf(o)/(o.i>=900200?52:26)),o.i>=900200?5.5:4,(x,n)=>lineGap(x,n)>1.5&&free(x,n,2)&&far_(x,n,4)))add(p[0],p[1],7+rnd()*8);
 for(const o of PLK('treerow'))for(let i=2;i<o.p.length;i+=2){const L=Math.hypot(o.p[i]-o.p[i-2],o.p[i+1]-o.p[i-1]);for(let t=2;t<L;t+=6){const x=lerp(o.p[i-2],o.p[i],t/L),n=lerp(o.p[i-1],o.p[i+1],t/L);if(far_(x,n,4))add(x,n,6)}}
 for(const o of PODIUM)for(const p of scatter(ringOf(o),areaOf(o)/62,5.2,(x,n)=>clearDeck(o,x,n,2.6)&&KCL.every(k=>Math.hypot(k[0]-x,k[1]-n)>k[2])))NEWT.push([p[0],p[1],4+rnd()*3.2,o.y]);
 CG.trees(NEWT);for(const t of NEWT)if(t[3]===undefined)D.T.push(+t[0].toFixed(1),+t[1].toFixed(1),+t[2].toFixed(1))}
