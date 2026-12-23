/* A robot cyclist rides every road, path, ramp, bridge and square edge with the real keys and lists each place where a visitor gets stuck, falls, is thrown, sinks, floats, or meets something invisible.
   node source/tests/routes.mjs [folder] [net|turns|free|ram|people|solids|open] [part, or 0,1,2 for three at once in one browser] [of]      env: OUT=file.json (all findings), SHOW=20 (lines printed per kind), BOX=x0,n0,x1,n1 (only there), MIN=60 (free: simulated minutes over all parts)
   Each part takes about a minute; parts can run side by side. net 12 parts, turns 4, free 6, ram 3, people 3, solids 1, open 1. All of it: net 0,1,2 12, then 3,4,5 and so on */
import{createRequire}from'module';import{fileURLToPath}from'url';import path from'path';import fs from'fs';
const A=process.argv.slice(2),here=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..'),dir=path.resolve(A[0]||here),job=A[1]||'net',parts=(A[2]||'0').split(',').map(Number),of=+(A[3]||1);
const{chromium}=createRequire(process.env.PW||import.meta.url)('playwright');setTimeout(()=>{console.log('TIMEOUT');process.exit(1)},(+process.env.LIMIT||170)*1000);
const b=await chromium.launch({args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist']});const RR=await Promise.all(parts.map(async part=>{const p=await b.newPage({viewport:{width:320,height:180}});p.on('pageerror',e=>console.log('PAGE ERROR',e.message,(e.stack||'').split('\n').slice(1,3).join(' ')));p.on('console',m=>{if(process.env.LOG&&/^robot/.test(m.text()))console.error(m.text())});
await p.goto('file://'+dir+'/index.html?shot&keep');await p.waitForFunction(()=>window.READY,null,{timeout:100000});
return p.evaluate(async({job,part,of,box,min,budget})=>{
 const L=APP.lab(),{D,SOL,POOLS,decks}=L,B=APP.bk,K=APP.keys,T0=performance.now(),V3=APP.x.V3,hT=APP.hT,X0=-822,N0=-442,X1=692,N1=1162;
 APP.set({match:false,wx:'clear',tod:15});APP.setMode('ride');
 /* ---- what is drawn: floors as triangles in 1 m squares, everything upright as marks in a 25 cm grid, one bit for each half metre of height ---- */
 const G=4,GWd=(X1-X0)*G,GH=(N1-N0)*G,occ=new Uint32Array(GWd*GH),h0=new Float32Array((X1-X0+1)*(N1-N0+1));for(let j=0;j<=N1-N0;j++)for(let i=0;i<=X1-X0;i++)h0[j*(X1-X0+1)+i]=hT(X0+i,N0+j);
 const base=(x,n)=>h0[Math.min(N1-N0,Math.max(0,Math.round(n-N0)))*(X1-X0+1)+Math.min(X1-X0,Math.max(0,Math.round(x-X0)))]-3;
 const mark=(x,y,n)=>{const i=((x-X0)*G)|0,j=((n-N0)*G)|0;if(x<X0||n<N0||i>=GWd||j>=GH)return;const k=Math.floor((y-base(x,n))*2);if(k>=0&&k<32)occ[j*GWd+i]|=1<<k};
 const FT=[];let nf=0;const FB=new Map(),e=new V3(),q0=new V3(),q1=new V3(),q2=new V3();
 const tri=(a,b,c,fl)=>{const x0=Math.min(a.x,b.x,c.x),x1=Math.max(a.x,b.x,c.x),n0=-Math.max(a.z,b.z,c.z),n1=-Math.min(a.z,b.z,c.z);if(!(x1-x0<1e5&&n1-n0<1e5)||x1<X0||x0>X1||n1<N0||n0>N1)return;const lo=Math.min(a.y,b.y,c.y);if(!(lo<base((x0+x1)/2,(n0+n1)/2)+22))return;
  const ux=b.x-a.x,uy=b.y-a.y,uz=b.z-a.z,vx=c.x-a.x,vy=c.y-a.y,vz=c.z-a.z,nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,l=Math.hypot(nx,ny,nz);if(l<1e-7)return;const up=Math.abs(ny)/l;
  if(up>.55&&fl){const o=FT.length;FT.push(a.x,a.y,-a.z,b.x,b.y,-b.z,c.x,c.y,-c.z);nf++;if((x1-x0)*(n1-n0)>90000)return;for(let i=Math.floor(x0);i<=x1;i++)for(let j=Math.floor(n0);j<=n1;j++){const k=(i+1000)*4000+j+1000,g=FB.get(k);g?g.push(o):FB.set(k,[o])}}
  if(up<.9){const E=Math.max(Math.hypot(ux,uy,uz),Math.hypot(vx,vy,vz),Math.hypot(ux-vx,uy-vy,uz-vz)),s=Math.min(400,Math.ceil(E/.2));for(let i=0;i<=s;i++)for(let j=0;j<=s-i;j++)mark(a.x+ux*i/s+vx*j/s,a.y+uy*i/s+vy*j/s,-(a.z+uz*i/s+vz*j/s))}};
 const LEAF=/^(ppl|bike|leaf|leafN|leafF|far|farL|carF|tuft|sky|bal\d|room|room0|roof|bowlglass|sleep)$/;
 const geo=(g,m,fl)=>{const P=g.attributes.position,I=g.index?g.index.array:null,c=I?I.length:P.count;if(!P||c<3)return;for(let i=0;i<c;i+=3){q0.fromBufferAttribute(P,I?I[i]:i).applyMatrix4(m);q1.fromBufferAttribute(P,I?I[i+1]:i+1).applyMatrix4(m);q2.fromBufferAttribute(P,I?I[i+2]:i+2).applyMatrix4(m);tri(q0,q1,q2,fl)}};
 const M4=APP.x.cam.matrixWorld.clone(),live=o=>{for(let q=o;q;q=q.parent)if(q.userData.live||q===APP.x.cam)return true;return false},poolM=new Set();for(const P of POOLS){poolM.add(P.near);if(P.far)poolM.add(P.far)}
 {const seen=new Set();APP.x.scene.traverse(o=>{if(!o.isMesh||poolM.has(o)||o.isSkinnedMesh||LEAF.test(o.userData.x||'')||live(o)||!o.geometry.attributes.position)return;const mt=Array.isArray(o.material)?o.material[0]:o.material;if(mt.type==='ShaderMaterial'&&!o.userData.x)return;let vis=o.visible||o.isBatchedMesh;for(let q=o.parent;q;q=q.parent)if(!q.visible)vis=false;if(!vis&&!o.userData.x)return;/* what has a name is only hidden while it is far away */
   o.updateMatrixWorld();if(o.isBatchedMesh){/* street furniture: many shapes in one */const P=o.geometry.attributes.position,I=o.geometry.index?.array,Gi=o._geometryInfo,A_=o._instanceInfo;if(!P.array.length)return;for(let i=0;i<A_.length;i++){if(!A_[i].active)continue;o.getMatrixAt(i,M4);M4.premultiply(o.matrixWorld);const g=Gi[A_[i].geometryIndex];for(let k=g.start;k<g.start+g.count;k+=3){q0.fromBufferAttribute(P,I?I[k]:k).applyMatrix4(M4);q1.fromBufferAttribute(P,I?I[k+1]:k+1).applyMatrix4(M4);q2.fromBufferAttribute(P,I?I[k+2]:k+2).applyMatrix4(M4);tri(q0,q1,q2,false)}}return}
   if(o.isInstancedMesh){if(o.count>40000)return;for(let i=0;i<o.count;i++){o.getMatrixAt(i,M4);M4.premultiply(o.matrixWorld);geo(o.geometry,M4,false)}}else geo(o.geometry,o.matrixWorld,true)});
  for(const P of POOLS){if(P.minD>0||LEAF.test(P.near.userData.x||''))continue;const g=P.near.geometry;for(let i=0;i<P.M.length;i+=16){M4.fromArray(P.M,i);const x=M4.elements[12],n=-M4.elements[14];if(x<X0||x>X1||n<N0||n>N1)continue;geo(g,M4,false)}}}
 const F=new Float32Array(FT);FT.length=0;const tb=performance.now()-T0;
 // drawn floor nearest under or a little over height y
 const drawn=(x,n,y)=>{const g=FB.get((Math.floor(x)+1000)*4000+Math.floor(n)+1000);let b=null;if(!g)return b;for(const o of g){const ax=F[o],an=F[o+2],bx=F[o+3],bn=F[o+5],cx=F[o+6],cn=F[o+8],d=(bn-cn)*(ax-cx)+(cx-bx)*(an-cn);if(Math.abs(d)<1e-9)continue;const u=((bn-cn)*(x-cx)+(cx-bx)*(n-cn))/d,v=((cn-an)*(x-cx)+(ax-cx)*(n-cn))/d;if(u<-1e-4||v<-1e-4||u+v>1.0001)continue;const h=F[o+1]*u+F[o+4]*v+F[o+7]*(1-u-v);if(h<=y+.42&&(b===null||h>b))b=h}return b};
 // is anything upright drawn within r of here, between heights a and b above y?
 const upright=(x,n,y,r,a,b)=>{const lo=Math.ceil((y+a-base(x,n))*2-.001),hi=Math.floor((y+b-base(x,n))*2+.001);let m=0;for(let k=Math.max(0,lo);k<Math.min(32,hi);k++)m|=1<<k;const i0=Math.floor((x-r-X0)*G),i1=Math.floor((x+r-X0)*G),j0=Math.floor((n-r-N0)*G),j1=Math.floor((n+r-N0)*G);for(let j=Math.max(0,j0);j<=Math.min(GH-1,j1);j++)for(let i=Math.max(0,i0);i<=Math.min(GWd-1,i1);i++)if(occ[j*GWd+i]&m)return true;return false};
 /* ---- findings, one for each place and kind ---- */
 const R={},f1=v=>+v.toFixed(2),put=(k,o,key)=>{const g=R[k]??=new Map(),q=Math.round(B.x/4)+','+Math.round(B.n/4)+','+Math.round(B.y/3)+(key||''),z=g.get(q);if(z)z.times++;else g.set(q,{at:[B.x,B.n,B.y].map(f1),a:f1(B.a),v:f1(B.v),times:1,...o})};
 const stat={km:0,sec:0,rides:0,skipped:0},norm=a=>Math.atan2(Math.sin(a),Math.cos(a)),keysOff=()=>{for(const k in K)K[k]=0};
 const inside=(x,n)=>x>-812&&x<682&&n>-432&&n<1152;
 const DT=1/20,hist=[];let placed=0,airY=null,fl=0,vb=[],camB=0,thr=0,H_=null;
 const fresh=()=>{hist.length=0;airY=null;fl=0;vb=[];camB=0;thr=0};
 // one step with every check
 const step=()=>{const x=B.x,n=B.n,y=B.y,v=B.v,a=B.a;APP.step(DT);stat.sec+=DT;const d=Math.hypot(B.x-x,B.n-n),dy=B.y-y;stat.km+=d/1000;if(!isFinite(B.x+B.n+B.y+B.v)){put('not a number',{});return}
  const al=(B.x-x)*Math.cos(a)+(B.n-n)*Math.sin(a);if(stat.sec-placed>.4&&d>Math.max(Math.abs(v),Math.abs(B.v))*DT+.16)put('thrown',{by:f1(d-Math.abs(v)*DT),back:al*Math.sign(v||1)<-.1,why:APP.holds(x,n,y,a).slice(0,3)});
  if(Math.abs(dy)>.15+d*.35&&B.air<=0)put('height jump',{dy:f1(dy)});
  if(B.air>0){if(airY===null)airY=y}else if(airY!==null){if(airY-B.y>.9)put('fall',{h:f1(airY-B.y),from:f1(airY)});airY=null}
  // wheels against the drawn floor
  if(B.air<=0){const c=Math.cos(B.a),s=Math.sin(B.a),g=Math.tan(B.gs||0);let bad=0;for(const o of[.60,-.55]){const X=B.x+c*o,N=B.n+s*o,wy=B.y+g*o;let lo=99,hi=-99;for(const e of[-.26,0,.26]){const h=drawn(X+c*e,N+s*e,wy);if(h===null)continue;lo=Math.min(lo,h);hi=Math.max(hi,h)}const z=hi<-90?.5:wy>hi+.06?wy-hi:wy<lo-.06?wy-lo:0;if(Math.abs(z)>Math.abs(bad))bad=z}
   fl=bad?fl+1:0;if(fl>=4)put(bad>0?'floats':'sinks',{by:f1(bad),h:f1(B.y-hT(B.x,B.n))})}
  // the camera
  {const q=APP.x.cam.position,cx=q.x,cn=-q.z,g=APP.groundAt(cx,cn,q.y-.55),dg=drawn(cx,cn,q.y-.3),bad=q.y<g+.06||dg!==null&&q.y<dg+.06?'under the ground':L.inBlock(cx,cn,q.y)?'in a wall':0;camB=bad?camB+1:0;if(camB===3)put('camera '+bad,{view:B.view,cam:[cx,cn,q.y].map(f1)})}
  // speed lost to nothing one can see
  vb.push(v);if(vb.length>5)vb.shift();const was=vb[0];if(!K.KeyS&&!K.KeyQ&&was-B.v>1.6&&B.v>=0&&B.air<=0&&Math.abs(B.cr||0)<.2&&!B.ah){const c=Math.cos(B.a),s=Math.sin(B.a),X=B.x+c*.5,N=B.n+s*.5;if(!upright(X,N,B.y,.85,.15,1.7)&&!L.personNear(X,N,1.4)&&!L.vehPush(X,N,1.4,B.y)&&!L.deepAt(B.x+c*1.2,B.n+s*1.2)&&!deckNear(X,N,B.y)&&inside(B.x,B.n)&&Math.abs(APP.groundAt(X+c*.4,N+s*.4,B.y+.2)-B.y)<.3){put('slowed by nothing',{lost:f1(was-B.v),why:APP.holds(B.x,B.n,B.y,B.a).slice(0,3)});vb=[]}}
  // through something drawn
  if(d>.03&&upright(B.x+Math.cos(B.a)*.2,B.n+Math.sin(B.a)*.2,B.y,.001,.5,1.5)){if(++thr===2)put('through something',{})}else thr=0;
  return d};
 // a step or a terrace edge close by is a thing one can see
 const deckNear=(x,n,y)=>{for(const a of[0,1.57,3.14,4.71]){const g=drawn(x+Math.cos(a)*.7,n+Math.sin(a)*.7,y+1);if(g!==null&&g-y>.25)return true}return false};
 /* ---- the rider: looks ahead along the line, turns with A and D, pedals with W, brakes with S ---- */
 const steer=(tx,tn,v0)=>{const e=norm(Math.atan2(tn-B.n,tx-B.x)-B.a),d=.05+(K.KeyA||K.KeyD?0:.05);K.KeyA=e>d?1:0;K.KeyD=e<-d?1:0;const v=Math.abs(e)>1?2.6:Math.abs(e)>.5?4:v0;K.KeyW=B.v<v?1:0;K.KeyS=B.v>v+1.6?1:0};
 // forwards for four seconds and less than a metre further: stuck. Then back off, turn, try again, as a person would
 const isStuck=()=>{hist.push(B.x,B.n,K.KeyW);const m=Math.round(4/DT)*3;if(hist.length>m+3)hist.splice(0,3);if(hist.length<m)return false;let w=0;for(let i=2;i<hist.length;i+=3)w+=hist[i];return w>hist.length/3*.9&&Math.hypot(B.x-hist[0],B.n-hist[1])<1};
 // a person looks where it is open, then reverses, turns and rides out that way: eight seconds
 const open=()=>{let b=null,bs=-1;for(let k=0;k<16;k++){const a=B.a+k*.3927;let d=.9;for(;d<5;d+=.35){const X=B.x+Math.cos(a)*d,N=B.n+Math.sin(a)*d,g=APP.groundAt(X,N,B.y+.25);if(!okAt(X,N,g)||Math.abs(g-B.y)>.35+d*.2)break}const s=d-Math.min(k,16-k)*.06;if(s>bs){bs=s;b=a}}return b};
 const free=()=>{const x=B.x,n=B.n;let t=0,w=0,back=1.2;let a=open();while(t<8){keysOff();const e=norm(a-B.a);if(back>0){back-=DT;K.KeyS=1;if(Math.abs(e)>2.3){const z=norm(a+Math.PI-B.a);K.KeyA=z<-.08?0:z>.08?1:0;K.KeyD=z<-.08?1:0;/* going backwards the bars work the other way round */[K.KeyA,K.KeyD]=[K.KeyD,K.KeyA];back=Math.max(back,.2)}else K[e>0?'KeyD':'KeyA']=1}else{K.KeyW=1;K.KeyA=e>.1?1:0;K.KeyD=e<-.1?1:0;w=B.v<.4?w+DT:0;if(w>.8){back=1.4;w=0;a=open()}}
   step();t+=DT;if(Math.hypot(B.x-x,B.n-n)>2.4){keysOff();return t}}keysOff();return 0};
 const place=(x,n,a,y)=>{APP.ride(x,n,a,0);if(y!==undefined){B.y=APP.groundAt(x,n,y+.1);B.gp=undefined;B.hy=null}placed=stat.sec;fresh()};
 // can a rider stand here?
 const okAt=(x,n,y)=>inside(x,n)&&!L.indoors(x,n,y)&&!L.solidPush(x,n,.3,y+.3)&&!L.wallPush(x,n,.32,y)&&!L.deepAt(x,n);
 const run=(P,nm,v0=6.2,yv)=>{// P: points a metre apart [x, n, y or undefined]
  let i=0;const yAt=k=>P[k][2]??hT(P[k][0],P[k][1])+.1,set=k=>{for(;k<P.length-4;k++){let y=yAt(k);if(!inside(P[k][0],P[k][1]))continue;y=APP.groundAt(P[k][0],P[k][1],y);if(!okAt(P[k][0],P[k][1],y)){const t=APP.groundAt(P[k][0],P[k][1],60);if(t-y<1||!okAt(P[k][0],P[k][1],t))continue;y=t}const q=P[Math.min(P.length-1,k+4)];place(P[k][0],P[k][1],Math.atan2(q[1]-P[k][1],q[0]-P[k][0]),y);i=k;return true}return false};if(!set(0)){stat.skipped++;return}stat.rides++;
  let last=0,tries=0,at=null;for(let t=0;t<900&&i<P.length-3;t+=DT){let b=i,bd=1e9;for(let k=i;k<Math.min(P.length,i+14);k++){const d=Math.hypot(P[k][0]-B.x,P[k][1]-B.n)+(k-i)*.02;if(d<bd){bd=d;b=k}}if(bd<4.5&&b>i){i=b;last=t}if(!inside(P[i][0],P[i][1]))break;const q=P[Math.min(P.length-1,i+Math.round(2.4+Math.max(0,B.v)*.45))];steer(q[0],q[1],v0);step();
   if(isStuck()||t-last>14){const far=t-last>14&&!(hist.length&&Math.hypot(B.x-hist[0],B.n-hist[1])<1),o={l:nm,why:APP.holds(B.x,B.n,B.y,B.a).slice(0,4),to:q.slice(0,2).map(f1)},x=B.x,n=B.n;if(!far){put('stuck',o);const f=free();if(!f)put('TRAPPED',o);tries++}
    hist.length=0;if(far||tries>2||at&&Math.hypot(at[0]-x,at[1]-n)<3){put('no way on',o);tries=0;last=t;let k=i+6;if(!set(k))break}at=[x,n]}}keysOff()};
 const walk=(p,off,rev,close)=>{const q=[];for(let i=0;i<p.length;i+=2)q.push([p[i],p[i+1]]);if(rev)q.reverse();const s=rev?1:1,o=[];for(let i=1;i<q.length;i++){const dx=q[i][0]-q[i-1][0],dn=q[i][1]-q[i-1][1],l=Math.hypot(dx,dn);if(l<.05)continue;const k=Math.max(1,Math.round(l));for(let j=0;j<k;j++)o.push([q[i-1][0]+dx*j/k-dn/l*off*s,q[i-1][1]+dn*j/k+dx/l*off*s])}return o};
 const IN=(x,n)=>!box||x>box[0]&&x<box[2]&&n>box[1]&&n<box[3],over=()=>performance.now()-T0>budget;let done=0,todo=0;
 if(!/^(free|people)$/.test(job)){const z=()=>{};APP.SLO.mv={trains:z,signals:z,cars:z,people:z,life:z};L.VT.length=0;L.PPL_GR.H.fill(-1)}
 const jobs=[];
 if(job==='net'){
  for(const l of D.lines){if(l.c==='water'||l.p.length<4)continue;let len=0;for(let i=2;i<l.p.length;i+=2)len+=Math.hypot(l.p[i]-l.p[i-2],l.p[i+1]-l.p[i-1]);if(len<5||!l.p.some((q,i)=>i%2===0&&inside(q,l.p[i+1])&&IN(q,l.p[i+1])))continue;const road=/^(prim|sec|tert|uncl|resid)/.test(l.c),w=l.w||3;
   for(const rev of[0,1]){const O=[...new Set([road&&!l.o?w/4:0,w/2-.55,-(w/2-.55)].map(q=>+q.toFixed(2)))];for(const o of O)if(!(road&&!l.o&&o<0&&Math.abs(o)>w/4)||rev)jobs.push([()=>run(walk(l.p,o,rev),l.c+(l.nm?' '+l.nm:'')+' '+o+(rev?' back':'')),len])}}
  // bridges, ramps and raised paths, at their own height
  for(const r of D.ribs)for(const rev of[0,1])for(const o of[0,Math.max(0,r.w/2-.5),-Math.max(0,r.w/2-.5)]){const q=[];for(let i=0;i<r.r.length;i+=3)q.push([r.r[i],r.r[i+1],r.r[i+2]]);if(!q.some(z=>inside(z[0],z[1])&&IN(z[0],z[1])))continue;if(rev)q.reverse();const P=[];let len=0;for(let i=1;i<q.length;i++){const dx=q[i][0]-q[i-1][0],dn=q[i][1]-q[i-1][1],l=Math.hypot(dx,dn);len+=l;if(l<.05)continue;const k=Math.max(1,Math.round(l));for(let j=0;j<k;j++)P.push([q[i-1][0]+dx*j/k-dn/l*o,q[i-1][1]+dn*j/k+dx/l*o,q[i-1][2]+(q[i][2]-q[i-1][2])*j/k+.1])}if(P.length>5)jobs.push([()=>run(P,'raised '+r.c+' '+(r.nm||'')+' '+o.toFixed(1)+(rev?' back':'')),len])}
  // edges of squares, parks, courts, car parks: a metre inside, both ways round
  for(const a of[...D.areas.filter(a=>/^(ped|park|grass|play|pitch|garden|parking)/.test(a.c||a.k)),...D.decks,...L.PLW.filter(o=>/^(cars|park|play|dog|gym|pitch|muga|padel)$/.test(o.k))]){const p=a.p;if(!p||p.length<8)continue;let s=0,len=0;for(let i=0;i<p.length;i+=2){const j=(i+2)%p.length;s+=p[i]*p[j+1]-p[j]*p[i+1];len+=Math.hypot(p[j]-p[i],p[j+1]-p[i+1])}if(len<24||!p.some((q,i)=>i%2===0&&inside(q,p[i+1])&&IN(q,p[i+1])))continue;const c=[...p,p[0],p[1]],g=s>0?1:-1;for(const rev of[0,1])jobs.push([()=>run(walk(c,(rev?-1:1)*g*1.1,rev),'edge of '+(a.k||a.c||'square')+' '+(a.nm||a.n||a.i||'')+(rev?' back':'')),len])}
 }
 if(job==='turns'){// every arm of every junction into every other
  const ND=new Map(),kk=(x,n)=>Math.round(x*2)+','+Math.round(n*2);for(const l of D.lines){if(l.c==='water')continue;for(let i=0;i<l.p.length;i+=2){const k=kk(l.p[i],l.p[i+1]);let q=ND.get(k);if(!q)ND.set(k,q={x:l.p[i],n:l.p[i+1],A:[]});for(const d of[-2,2])if(l.p[i+d]!==undefined)q.A.push([l,i,d])}}
  const along=([l,i,d],m)=>{const o=[];let x=l.p[i],n=l.p[i+1],t=0;for(let j=i+d;j>=0&&j<l.p.length&&t<m;j+=d){const X=l.p[j],N=l.p[j+1],s=Math.hypot(X-x,N-n);if(s<.05)continue;const w=(/^(prim|sec|tert|uncl|resid)/.test(l.c)&&!l.o?(l.w||6)/4:0),k=Math.max(1,Math.round(s));for(let q=0;q<k&&t<m;q++){o.push([x+(X-x)*q/k,n+(N-n)*q/k,(N-n)/s*w,-(X-x)/s*w]);t+=s/k}x=X;n=N}return o};
  for(const q of ND.values()){if(q.A.length<3||!inside(q.x,q.n)||!IN(q.x,q.n))continue;for(const a of q.A)for(const c of q.A)if(a!==c)jobs.push([()=>{const p=along(a,11).reverse().map(z=>[z[0]+z[2],z[1]+z[3]]),r=along(c,11).map(z=>[z[0]-z[2],z[1]-z[3]]);if(p.length+r.length>9)run([...p,...r],'turn '+a[0].c+' to '+c[0].c)},22])}
 }
 const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647,rn=rng(7919*(part+1)+13);
 if(job==='free'){// goes for a place it picks and pedals straight at it, whatever stands in between
  const S=[];while(S.length<400){const x=-800+rn()*1470,n=-420+rn()*1560;if(rn()<.55?false:Math.abs(x)>330)continue;if(!IN(x,n))continue;const y=APP.groundAt(x,n,60);if(okAt(x,n,y))S.push([x,n,y])}
  const leg=45,cnt=Math.round(min*60/leg/of);for(let s=0;s<cnt;s++)jobs.push([()=>{const q=S[s%S.length];stat.rides++;place(q[0],q[1],rn()*6.283,q[2]);B.view=s%3;let g=null,gt=0,at=null,tr=0;for(let t=0;t<leg;t+=DT){if(!g||t>gt||Math.hypot(g[0]-B.x,g[1]-B.n)<5){const a=B.a+(rn()-.5)*2.4,d=25+rn()*60;g=[Math.min(675,Math.max(-805,B.x+Math.cos(a)*d)),Math.min(1145,Math.max(-425,B.n+Math.sin(a)*d))];gt=t+14}steer(g[0],g[1],rn()<.5?6.5:7);step();
     if(isStuck()){const o={why:APP.holds(B.x,B.n,B.y,B.a).slice(0,4),to:g.map(f1)};put('stuck',o);const f=free();t+=f||8;if(!f){put('TRAPPED',o);keysOff();return}hist.length=0;const a=B.a+(rn()<.5?1:-1)*(1.4+rn());g=[B.x+Math.cos(a)*30,B.n+Math.sin(a)*30];gt=t+7}}keysOff()},leg*6])}
 if(job==='ram'){// head on, at a slant and along: everything solid, then off to the side
  const U=new Set();for(const g of SOL.values())for(const w of g)U.add(w);const W_=[...U].filter(w=>inside(w[0],w[1])&&IN(w[0],w[1]));const pick=W_.filter((_,i)=>i%Math.max(1,Math.floor(W_.length/9000))===0);stat.solids=W_.length;
  const at=(mx,mn,nx,nn,r,why,y)=>{for(const sl of[0,.65]){const c=Math.cos(sl),s=Math.sin(sl),dx=-(nx*c-nn*s),dn=-(nn*c+nx*s),x=mx-dx*(r+4.2),n=mn-dn*(r+4.2),g=APP.groundAt(x,n,y??hT(x,n)+.1);if(!okAt(x,n,g))continue;stat.rides++;place(x,n,Math.atan2(dn,dx),g);B.v=6.5;const X=B.x,N=B.n;let far=0,mx_=0;for(let t=0;t<4;t+=DT){K.KeyW=1;step();const o=(B.x-X)*dx+(B.n-N)*dn;far=Math.max(far,o);if(far-o>.5&&B.v>-.2&&mx_<.1)mx_=far-o;if(t>1.6&&t<2.6){K.KeyA=1}else K.KeyA=0}keysOff();
     if(mx_>1.2&&Math.hypot(B.x-X,B.n-N)<2)put('thrown back',{why});let m=0;const x0=B.x,n0=B.n;for(let t=0;t<3.2;t+=DT){K.KeyW=1;K.KeyA=1;step();m=Math.max(m,Math.hypot(B.x-x0,B.n-n0))}keysOff();if(m<1&&Math.hypot(B.x-X,B.n-N)<9){const f=free();put(f?'needs to back off':'TRAPPED',{why:[why,...APP.holds(B.x,B.n,B.y,B.a).slice(0,3)]})}}};
  for(const w of pick)jobs.push([()=>{const l=Math.sqrt(w[4]);let nx=1,nn=0;if(l>.3){nx=-w[3]/l;nn=w[2]/l}else{const a=(w[0]*7+w[1]*3)%6.28;nx=Math.cos(a);nn=Math.sin(a)}const s=(w[0]*13|0)&1?1:-1,y=w[6]>-90?w[6]+1.2:undefined;at(w[0]+w[2]*.5,w[1]+w[3]*.5,nx*s,nn*s,w[5],w.map(f1),y)},8]);
  // corners of buildings, the steps, the underpass from both ends and the walls beside it
  for(const w of L.WALLS){if(!inside(w[0],w[1])||!IN(w[0],w[1])||w[4]>hT(w[0],w[1])+1.2)continue;const l=Math.hypot(w[2]-w[0],w[3]-w[1]);if(l<1)continue;const nx=(w[3]-w[1])/l,nn=-(w[2]-w[0])/l;if((w[0]*31|0)%4===0)jobs.push([()=>at(w[0],w[1],nx,nn,.3,'corner'),8])}
 }
 if(job==='people'){// where the routes of the people on foot meet something solid, and whether anybody walks into it while the bike stands near by
  const solidAt=(x,n,y,r)=>{const q=L.solidPush(x,n,r,y+.3);if(q&&q[2]>.12)return[1,q[2]];const w=L.wallPush(x,n,r,y);return w&&w[2]>.12&&w[2]<1.5?[2,w[2]]:null},ls=new Set();for(const p of APP.people)if(p.l)ls.add(p.l);const V=[],add=(k,x,n,o)=>{const g=R[k]??=new Map(),q=Math.round(x/4)+','+Math.round(n/4),z=g.get(q);if(z)z.times++;else g.set(q,{at:[f1(x),f1(n)],times:1,...o})};let len=0,cross=0;
  for(const l of ls)for(let k=2,q=0;k<l.length;k+=2){const dx=l[k]-l[k-2],dn=l[k+1]-l[k-1],Q=Math.hypot(dx,dn)||1;for(let t=0;t<Q;t++){const x=l[k-2]+dx*t/Q,n=l[k-1]+dn*t/Q,y=APP.groundAt(x,n,hT(x,n)+.6);len++;const z=solidAt(x,n,y,.2);if(!z)continue;cross++;let way=false;for(let o=-6.5;o<=6.5;o+=.5)if(!solidAt(x-dn/Q*o,n+dx/Q*o,y,.25))way=true;add(way?'route meets something solid, room beside it':'route is closed',x,n,{});if(!V.some(v=>Math.hypot(v[0]-x,v[1]-n)<45))V.push([x,n])}}
  stat.routes=ls.size;stat.routeMetres=len;stat.crossing=cross;for(let n=330;n<760;n+=55)V.push([-13,n]);stat.samples=0;stat.inside=0;
  for(let i=part;i<V.length;i+=of)jobs.push([()=>{const[x,n]=V[i];APP.set({match:i%4===3});APP.ride(x+7,n+7,0,0);for(let k=0;k<330;k++){APP.step(1/30);if(k<30||k%6)continue;for(const p of APP.people){if(!p.vis||p.act)continue;stat.samples++;const z=solidAt(p.gx,p.gn,p.gy,.1);if(z){stat.inside++;add('somebody inside something solid',p.gx,p.gn,{deep:+z[1].toFixed(2),match:i%4===3})}}}APP.set({match:false})},11])
 }
 if(job==='open'){// the other way round: drawn upright from knee to chest, and nothing there to stop a wheel
  const M=new Map();let n0=0;for(let j=0;j<GH;j++)for(let i=0;i<GWd;i++){const w=occ[j*GWd+i];if(!w)continue;const x=X0+(i+.5)/G,n=N0+(j+.5)/G;if(!inside(x,n)||!IN(x,n))continue;const g=hT(x,n),k=Math.floor((g+.55-base(x,n))*2),m=7<<k;if(k<0||k>28||(w&m)!==m)continue;n0++;
   if(L.solidPush(x,n,.3,g+.3)||L.wallPush(x,n,.3,g)||L.inBlock(x,n,g+1)||L.indoors(x,n,g)||L.deepAt(x,n))continue;const q=Math.round(x/3)+','+Math.round(n/3),z=M.get(q);if(z)z.times++;else M.set(q,{at:[f1(x),f1(n),f1(g)],times:1})}
  stat.upright=n0;R['drawn upright but open to ride through']=new Map([...M].filter(z=>z[1].times>1))
 }
 if(job==='solids'){// what is solid but not drawn. A rod counts if nothing upright is drawn near any part of it
  const U=new Set();for(const g of SOL.values())for(const w of g)U.add(w);const O=[];let n=0;for(const w of U){if(!inside(w[0],w[1])||!IN(w[0],w[1]))continue;n++;const l=Math.sqrt(w[4]),k=Math.max(1,Math.ceil(l/.5));let bad=0;for(let i=0;i<=k;i++){const x=w[0]+w[2]*i/k,q=w[1]+w[3]*i/k,g=hT(x,q),top=APP.groundAt(x,q,60),ys=[g,...(top-g>1?[top]:[])].filter(y=>y+.6>=w[6]&&y+.2<=w[7]);if(!ys.length)continue;if(!ys.some(y=>upright(x,q,y,w[5]+.3,.05,1.75)))bad++}if(bad)O.push([bad*l/k||w[5],w,bad,k+1])}O.sort((a,b)=>b[0]-a[0]);stat.solids=n;stat.unseen=O.length;R['solid but not drawn']=new Map(O.map(([s,w,b,k],i)=>[i,{at:[w[0],w[1],w[0]+w[2],w[1]+w[3]].map(f1),r:f1(w[5]),from:w[6],to:f1(w[7]),part:b+'/'+k,times:1}]))
 }
 // share the work out evenly: the longest first, each to the part with the least
 {const J=jobs.map((j,i)=>[...j,i]).sort((a,b)=>b[1]-a[1]||a[2]-b[2]),W=new Float64Array(of);const mine=[];for(const j of J){let k=0;for(let i=1;i<of;i++)if(W[i]<W[k])k=i;W[k]+=j[1]+8;if(k===part||job==='free')mine.push(j)}todo=mine.length;let v=0;for(const j of mine){if(over())break;B.view=v++%4===3?1:0;const w=B.view;j[0]();done++;B.view=w}}
 keysOff();const out={};for(const k in R)out[k]=[...R[k].values()];return{stat:{...stat,km:+stat.km.toFixed(2),sec:Math.round(stat.sec),jobs:done+' of '+todo,floors:nf,index:Math.round(tb),took:Math.round(performance.now()-T0)},out}},
 {job,part,of,box:process.env.BOX?process.env.BOX.split(',').map(Number):null,min:+process.env.MIN||60,budget:(+process.env.BUDGET||75)*1000})}));
// one list out of all parts
const r={stat:{parts:RR.map(q=>q.stat.jobs).join(', ')},out:{}};for(const q of RR){for(const k in q.stat)if(typeof q.stat[k]==='number')r.stat[k]=/^(floors|index|took|solids|unseen)$/.test(k)?Math.max(r.stat[k]||0,q.stat[k]):+((r.stat[k]||0)+q.stat[k]).toFixed(2);for(const k in q.out)(r.out[k]??=[]).push(...q.out[k])}
console.log(job,parts+'/'+of,JSON.stringify(r.stat));const show=+process.env.SHOW||12;for(const[k,l]of Object.entries(r.out).sort()){console.log('\n'+k+': '+l.length+' places');for(const o of l.sort((a,b)=>b.times-a.times).slice(0,show))console.log('  ',JSON.stringify(o).slice(0,260))}
if(process.env.OUT)fs.writeFileSync(process.env.OUT,JSON.stringify(r));await b.close();process.exit(r.out.TRAPPED?.length?1:0);
