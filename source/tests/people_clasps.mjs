// node source/tests/people_clasps.mjs
// Two hands of ONE person, in front and behind. Sample the shoulder rotations,
// half-float pose rows and weighted hand vertices before whole-body sway.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {inflateSync} from 'node:zlib';

const read=f=>fs.readFileSync(f,'utf8'),src=f=>read('source/src/'+f+'.js');
const body=src('17_people'),street=src('17a_crowd'),worker=src('00i_beside');
function part(s,a,b){
 const i=s.indexOf(a),j=s.indexOf(b,i+1);
 assert(i>=0&&j>i,a);return s.slice(i,j)
}
const THREE=Function(read('data/renderer.js')+';return WPRenderer')();
const {Vector3:V3,Quaternion:Q,DataUtils:{fromHalfFloat:unpack}}=THREE;
const {bodies,BONEK}=Function(part(worker,'const BONEK=','const HAND_=')+'return {bodies,BONEK}')();
const PK=Function(part(body,'const PK={','const PD=')+'return PK')();
const ids=[0,15],game={};
function fixture(LITE){
 Function('window',read('data/people.js'))(game);
 const PD=game.WPPL,AV=[],PZ_=new Uint8Array(inflateSync(Buffer.from(PD.z,'base64')));
 PD.av=ids.map(i=>PD.av[i]);
 const BO=bodies(PD,PZ_,LITE,BONEK.KB,BONEK.NK,BONEK.links,LITE?0:BONEK.live+BONEK.fixed);
 const env={PD,PZ_,AV,BO,BONEK,THREE,V3,PK,LITE};
 const {PB,tB}=Function(...Object.keys(env),[
  'const psub=([a,n])=>PZ_.subarray(a,a+n),CLIP={};',
  'const '+part(body,'PB={KB:BONEK','/* the tables of the bodies'),
  part(body,'{const f32=r=>new Float32Array(psub(r)',' /* pictures: colour at half size'),
  'return {PB,tB}}'
 ].join('\n'))(...Object.values(env));
 AV.forEach((a,i)=>a.hg=PD.av[i].hg);
 const draw=Function('PB',[
  'let T;const PZ={},PST={},MV={wet:false},SUNNY={on:false},HOLD={on:false},CROWD={shirt:new Set()};',
  part(src('00_imports'),'const lerp=(a,b,t)=>','\n'),
  part(street,'const PR_=','\n'),
  part(street,'function armAt(','/* From the height of a pair'),
  'return (p,A,k,t,dt,cut,pr=0)=>{T=t;const c=A.cl[k],f=t*c.n/c.dur,j=Math.floor(f);',
  'PZ.a=c.f0+j%c.n;PZ.b=c.f0+(j+1)%c.n;PZ.f=f-j;',
  'PST.I=PST.L=PST.R=PST.W=0;const yaw=0,d2=9,project=true,st=1;let aL=0,aR=0;',
  'arms(p,A,k,pr,dt,cut);',
  part(street,'  if(project){','  if(linked>0)'),
  '}return {...PST,aL,aR,f:PZ.a}}'
 ].join('\n'))(PB);
 return {AV,PB,draw,D:tB.image.data}
}
function mesh(i,lite){
 const n=lite?1:2;
 Function('window',read('data/people'+n+'-'+i+'.js'))(game);
 const {z,m}=game['WPPL'+n][i],bin=Buffer.from(z,'base64').subarray(0,m[0]);
 return PK.mesh(inflateSync(bin),m[1],m[2],true,!lite)
}
const Z=new V3(0,0,1);
const actor=(k,r)=>({ls:k[0]==='w'?r===4?1.7:1.88:r===4?1.35:1.50,k:k[0]==='w'?0:1,
 hL:0,hR:0,hW:0,ag:.86,ao:.015,bd:0,tip:0,vx:1,vn:0,nd:0,eg:0,em:0});
for(const lite of [false,true]){
 const {AV,PB,draw,D}=fixture(lite),{TB}=PB.links;
 let maxBone=0,released=0,wrongSide=0,vertices=0;
 const gaps=[];
 for(const [i,A]of AV.entries()){
  const M=mesh(ids[i],lite),hands=[[],[]];
  for(let j=0;j<M.n;j++){
   const b=M.si[j*4];
   if(b===9||b===13||b>=22)hands[b===9||b>=22&&b<37?0:1].push(j)
  }
  const val=(f,b,d)=>unpack(D[((f*8+i)*TB+b)*8+d]);
  const point=(f,b)=>new V3(val(f,b,4),val(f,b,5)+.9,val(f,b,6));
  const bind=b=>new V3(val(A.F,b,0),val(A.F,b,1),val(A.F,b,2));
  const quat=(f,b)=>new Q(val(f,b,0),val(f,b,1),val(f,b,2),val(f,b,3));
  function pose({L,R,aL,aR,f}){
   const transform=[];
   for(const s of [0,1]){
    const u=7+4*s,w=u+2,h=s?R:L,angle=Math.fround(10*h+(s?aR:aL))-10*h;
    const rot=new Q().setFromAxisAngle(Z,Math.abs(angle)>.003?angle:0);
    const root=point(f,u),rest=point(h,u);
    let last;
    for(let j=0;j<18;j++){
     const b=j<3?u+j:22+15*s+j-3;
     if(lite&&j>=3){
      // On phones the finger is stored relative to the wrist, once per clip.
      const a=A.F+1+2*val(h,w,7)+s,k=j-3,H=transform[w];
      const t=new V3(val(a,k,4),val(a,k,5),val(a,k,6)).applyQuaternion(H.q).add(H.t);
      transform[b]={t,q:H.q.clone().multiply(quat(a,k))};continue
     }
     const p=point(h,b).sub(rest).applyQuaternion(rot).add(root);
     const q=quat(h,b).normalize().premultiply(rot);
     if(j===1||j===2){
      const a=new V3().fromArray(A.hd,3*b),b0=new V3().fromArray(A.hd,3*b-3);
      maxBone=Math.max(maxBone,Math.abs(p.distanceTo(last)-a.distanceTo(b0)))
     }
     last=p;transform[b]={q,t:p.clone().sub(bind(b).applyQuaternion(q))}
    }
   }
   const tmp=new V3();
   return hands.map(list=>list.map(j=>{
    const v=new V3();let weight=0;
    for(let k=4*j;k<4*j+4;k++){
     const a=M.sw[k];if(a<=5)continue;
     const {q,t}=transform[M.si[k]];
     v.addScaledVector(tmp.fromArray(M.p,j*3).applyQuaternion(q).add(t),a);weight+=a
    }
    return v.multiplyScalar(1/weight)
   }))
  }
  for(const k of ['w1','w2','w3','wq','ws','i1','i2','ls'])for(const r of [4,5]){
   const p=actor(k,r),c=A.cl[k];
   for(let j=0;j<c.n;j++){
    const F=draw(p,A,k,(j+.00001)*c.dur/c.n,1/60,true);
    if(!F.W){assert.equal(k,'i2');released++;continue}
    assert.equal(F.W,1);assert.equal(F.L,PB.FK+r);assert.equal(F.R,F.L);
    const [l,m]=pose(F);
    // Check both separation and crossing. Within a 6 mm footprint in the
    // plane of the grip, the outer hand should lie over the inner hand.
    let d=Infinity;
    for(const a of l){
     let depth=0;
     for(const b of m){
      const x=a.x-b.x,y=a.y-b.y,z=a.z-b.z,v=y*y+z*z;
      d=Math.min(d,x*x+v);
      if(v<.006**2)depth=Math.max(depth,r===4?-x:x)
     }
     vertices++;if(depth>.02)wrongSide++
    }
    gaps.push(Math.sqrt(d))
   }
  }
  // Keep the clasp clear of a rucksack and leave a linked hand to JOIN.
  const bag=draw(actor('i1',5),A,'i1',0,1/60,true,1);
  assert.equal(bag.L,PB.FK+4);assert.equal(bag.R,bag.L);
  const linked={...actor('w1',4),handPair:{child:{kd:1}}};
  assert.equal(draw(linked,A,'w1',0,1/60,true).W,0);
  for(const hz of [30,60,120])for(const r of [4,5]){
   const p=actor('i2',r);let w=1,open=0;
   for(let j=0;j<11*hz;j++){
    const F=draw(p,A,'i2',j/hz,1/hz,!j);
    assert(Math.abs(w-F.W)<.035+4.8/hz);
    if(!F.W&&w)open++;
    w=F.W
   }
   assert.equal(open,1);assert.equal(w,1)
  }
 }
 gaps.sort((a,b)=>a-b);
 const mm=x=>+(x*1000).toFixed(2),q=t=>gaps[Math.floor((gaps.length-1)*t)];
 console.log({lite,poses:gaps.length,released,gapMm:[.5,.95,.99,1].map(t=>mm(q(t))),
  boneErrorMm:mm(maxBone),wrongSide,vertices});
 assert(gaps.length>760&&released>0&&released<80);
 assert(q(.95)<.015&&q(1)<.055);
 assert(maxBone<.002&&wrongSide<vertices*.05)
}
