// node source/tests/people_hands.mjs
// Exercise the street's hand clasp against the real pose texture. Read back the
// half-float rows, checking reach, continuity, joint lengths and mobile clip indices.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {inflateSync} from 'node:zlib';

const read=path=>fs.readFileSync(path,'utf8');
const part=(src,from,to)=>{
 const a=src.indexOf(from),b=src.indexOf(to,a+1);
 assert.ok(a>=0&&b>a,from+' … '+to);
 return src.slice(a,b)
};
const src=read('source/src/17_people.js'),crowd=read('source/src/17a_crowd.js');
const worker=read('source/src/00i_beside.js');
const {bodies,BONEK}=Function(part(worker,'const BONEK=','const HAND_=')+'return {bodies,BONEK}')();
const THREE=Function(read('data/renderer.js')+';return WPRenderer')();
const V3=THREE.Vector3,Q=THREE.Quaternion,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const lerp=(a,b,q)=>a+(b-a)*q,sst=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};

function fixture(LITE){
 const w={},AV=[],PST={},PZ={},PPL_GR={t:0,dt:1/60},MV={wet:false},people=[];
 Function('window',read('data/people.js'))(w);
 const PD=w.WPPL,PZ_=new Uint8Array(inflateSync(Buffer.from(PD.z,'base64')));
 const BO=bodies(PD,PZ_,LITE,BONEK.KB,BONEK.NK,BONEK.links);
 const code=[
  "const psub=([a,n])=>PZ_.subarray(a,a+n),CLIP={},mobile=LITE;",
  part(src,'const PK={','const PD='),
  'const '+part(src,'PB={KB:BONEK','/* the tables of the bodies'),
  part(src,'{const f32=r=>new Float32Array(psub(r)',' /* pictures: colour at half size'),
  'AV.forEach((a,i)=>a.hg=PD.av[i].hg);',
  part(crowd,' for(const a of AV){a.hb=','\n'),
  part(crowd,'const PR_=','\n'),
  part(crowd,'const JOIN=','const SUNNY=').replace('return{attach,begin,flush,arm}','return{attach,begin,flush,arm,texels}'),
  'return {PB,JOIN,tB,PR_}}'
 ].join('\n');
 const globals={LITE,PD,PZ_,BO,BONEK,THREE,V3,AV,PST,PZ,PPL_GR,MV,people,clamp,lerp,sst};
 const api=Function(...Object.keys(globals),code)(...Object.values(globals));
 return {...globals,...api}
}

for(const lite of [true,false]){
 const {PD,PB,AV,JOIN,tB,PPL_GR:G,MV,PST,PZ,PR_}=fixture(lite);
 const {top,W,TB}=PB.links,hf=THREE.DataUtils.fromHalfFloat;
 assert.equal(tB.image.height,top+BONEK.links);
 assert.equal(tB.image.data.length,tB.image.height*W*4);
 const kids=[],adults=[];
 AV.forEach((a,i)=>(a.n.includes('_Child_')?kids:adults).push(i));
 assert.equal(kids.length,3);
 let n=0,worstBone=0,worstTurn=0;
 const gaps=[];
 function player(ai,scale,x,y,z,yaw){
  return {a:ai,sc:scale,gx:x,gy:y,gn:z,ph:0,yaw,kd:0,vis:1,cv:0,l:null,mf:true}
 }
 function move(p,pr=0){
  const a=AV[p.a],c=a.cl.w1,u=(p.ph%1)*c.n;
  Object.assign(PZ,{a:c.f0+Math.floor(u),b:c.f0+(Math.floor(u)+1)%c.n,f:u%1});
  const phase=p.ph*6.283;
  Object.assign(PST,{L:0,R:0,W:0,g:Math.cos(phase)*.50,l:.04,tw:.06*Math.cos(phase),
   sz:.023*Math.sin(phase),h:(p.a%3-1)*.006,S:a.hg.S});
  return JOIN.arm(p,a,p.a,pr,p.gx,p.gy,p.gn,p.yaw,p.sc,9)
 }
 function readHand(p,e){
  const A=AV[p.a],side=e>0?1:0,b=7+side*4,w=b+2;
  const row=(side?PST.R:PST.L)+(p.a>>3)*PB.ROW-top;
  assert.ok(row>=0&&row<BONEK.links);
  const base=(row*W+p.a%8*TB*2)*4;
  const get=(b,i)=>hf(JOIN.texels[base+8*b+i]);
  const point=b=>new V3(get(b,4),get(b,5)+.9,get(b,6));
  const rest=b=>new V3().fromArray(A.hd,b*3);
  const orientation=b=>new Q(get(b,0),get(b,1),get(b,2),get(b,3));
  for(let i=0;i<(lite?3:18);i++){
   const j=i<3?b+i:22+15*side+(i-3),parent=PD.par[j];
   const t=orientation(j),err=Math.abs(1-t.length());
   assert.ok(err<.0015,'invalid quaternion on bone '+j);
   if(j===b)continue;
   const boneError=Math.abs(rest(j).distanceTo(rest(parent))-point(j).distanceTo(point(parent)));
   worstBone=Math.max(worstBone,boneError);
   const q=orientation(parent).normalize();
   const predicted=rest(j).sub(rest(parent)).applyQuaternion(q).add(point(parent));
   worstTurn=Math.max(worstTurn,predicted.distanceTo(point(j)))
  }
  if(lite)assert.equal(get(w,7),PD.an[A.g].c.findIndex(c=>c[0]==='tx'));
  const scale=A.hg.S,H=A.hb[side],q=orientation(w).normalize();
  const palm=point(w);palm.z+=e*PST.h;
  palm.addScaledVector(H.d.clone().applyQuaternion(q),.083*scale)
   .addScaledVector(H.n.clone().applyQuaternion(q),.022*scale);
  const k=sst(.80,1.60,palm.y/scale),turn=PST.tw*sst(.95,1.35,palm.y/scale);
  palm.x+=PST.l*k*k;
  palm.applyAxisAngle(new V3(0,1,0),turn);
  palm.z+=PST.sz*sst(.15,1,palm.y/scale);
  palm.y-=PST.g*.10*scale*clamp(palm.z/scale,-.2,.2);
  palm.z+=PST.g*.012*scale;
  palm.multiplyScalar(p.sc);
  const c=Math.cos(p.yaw),s=Math.sin(p.yaw);
  return new V3(p.gx+palm.x*c+palm.z*s,p.gy+palm.y,p.gn+palm.x*s-palm.z*c)
 }
 // Vary body scales, positions, slopes and directions. The second case is out of reach.
 const cases=[
  [1,.92,.78,0,.02,0],
  [1.06,.76,.93,.47,-.07,-.11],
  [.95,1,.70,-.5,.08,.14],
  [1.04,.84,.83,.30,-.02,.08]
 ];
 for(const a of adults)for(const k of kids)for(const e of [-1,1])for(const [j,example] of cases.entries()){
  const yaw=(a*17+k)*.71,c=Math.cos(yaw),s=Math.sin(yaw),x=-11.31,z=357;
  const [sc,kc,lat,long,dy,heading]=example;
  const adult=player(a,sc,x,3.2,z,yaw),child=player(k,kc,x+e*lat*s+long*c,3.2+dy,z-e*lat*c+long*s,yaw+heading);
  child.ld=adult;child.kd=1;JOIN.attach(child);
  assert.ok(adult.handPair&&adult.handPair===child.handPair);
  const hz=[30,60,120][k%3];G.dt=1/hz;
  for(let i=0;i<hz;i++){
   G.t++;JOIN.begin();adult.ph=i/hz;child.ph=i/hz*1.3+.27;
   const reached=move(adult,PR_.SCARF);
   if(j===1){assert.equal(reached,0);assert.equal(move(child),0);continue}
   assert.equal(reached,e);
   const h=readHand(adult,e);
   assert.equal(move(child),-e);
   const g=readHand(child,-e);
   if(i>hz/2){assert.equal(PST.W,1);gaps.push(h.distanceTo(g))}
   n++
  }
  G.t++;JOIN.begin();
  assert.equal(move(adult,PR_.PHONE),0);assert.equal(move(child),0);
  G.t++;JOIN.begin();MV.wet=true;
  assert.equal(move(adult,-1),0);assert.equal(move(child),0);
  G.t++;JOIN.begin();MV.wet=false;
  move(adult);assert.equal(move(child,PR_.CUP),0);
  G.t++;JOIN.begin();child.gn+=4;
  assert.equal(move(adult),0);assert.equal(move(child),0)
 }
 gaps.sort((a,b)=>a-b);
 const mm=x=>+(x*1000).toFixed(2);
 console.log({lite,n,boneErrorMm:mm(worstBone),jointErrorMm:mm(worstTurn),
  palmMm:[.5,.9,.95,.99,1].map(q=>mm(gaps[Math.floor((gaps.length-1)*q)]))});
 assert.ok(worstBone<.002&&worstTurn<.002);
 assert.ok(gaps.length>10000&&gaps.at(-1)<.002)
}
