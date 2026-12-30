// node source/tests/people_seats.mjs
// Sample the same half-float rows read by the vertex shader. Include both
// skeletons, the two phone hand indices, actual skirts, and the live baker.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {inflateSync} from 'node:zlib';

const read=f=>fs.readFileSync(f,'utf8'),source=n=>read('source/src/'+n+'.js');
const worker=source('00i_beside'),live=source('17f_l1_pose');
const body=source('17_people'),street=source('17a_crowd'),match=source('17g_match_stage');
const between=(s,a,b)=>{
 const i=s.indexOf(a),j=s.indexOf(b,i+1);
 assert(i>=0&&j>i,a+' … '+b);
 return s.slice(i,j)
};
const THREE=Function(read('data/renderer.js')+';return WPRenderer')();
const {Vector3:V3,Quaternion:Q,DataUtils:{fromHalfFloat:unpack}}=THREE;
const {bodies,BONEK}=Function(between(worker,'const BONEK=','const HAND_=')+'return {bodies,BONEK}')();
const PK=Function(between(body,'const PK={','const PD=')+'return PK')();
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),sst=(a,b,x)=>{
 const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)
};
const game={},ids=[0,15];
function load(){
 Function('window',read('data/people.js'))(game);
 const PD=game.WPPL;
 PD.av=ids.map(i=>PD.av[i]);
 return PD
}
const mesh=ids.map(i=>{
 Function('window',read('data/people2-'+i+'.js'))(game);
 const {z,m}=game.WPPL2[i],bin=Buffer.from(z,'base64').subarray(0,m[0]);
 return PK.mesh(inflateSync(bin),m[1],m[2],true,true)
});
function fixture(lite){
 const PD=load(),bytes=new Uint8Array(inflateSync(Buffer.from(PD.z,'base64')));
 // Use the actual worker payload. Sending just the generic skeleton
 // loses corrections for individual meshes such as the skirt and heels.
 const bodyJob=Function('beside','bodies','BONEK','LITE',
  'const '+between(worker,' bodyJob=','\n')+'return bodyJob'
 )((fn,args)=>args,bodies,BONEK,lite);
 const args=bodyJob(PD,bytes);
 assert.deepEqual(args[0].av.map(a=>a.n),PD.av.map(a=>a.n));
 const result=bodies(...args);
 const AV=result.av.map((a,i)=>({...a,g:PD.av[i].g,n:PD.av[i].n,cl:{},F:a.bz.length/2}));
 return {PD,AV,TB:result.TB}
}
function joint(table,level,i,f,b){
 const o=((f*8+i)*level+b)*8;
 return {
  p:new V3(unpack(table[o+4]),unpack(table[o+5])+.9,unpack(table[o+6])),
  q:new Q(unpack(table[o]),unpack(table[o+1]),unpack(table[o+2]),unpack(table[o+3])).normalize()
 }
}
const desktop=fixture(false),phone=fixture(true);
let lengths=0,inside=0,covered=0,worst=0;
function lap(i,f){
 const {AV,TB}=desktop,{hd}=AV[i],m=mesh[i];
 const joints=Array.from({length:52},(_,b)=>joint(TB,52,i,f,b));
 // Find a leg directly under each hand vertex, within a 2 cm footprint.
 // Compare against the highest local surface of the actual garment.
 const hands=[],cloth=[];
 for(let j=0;j<m.n;j++){
  const b=m.si[j*4],pt=new V3();
  if(!(b===9||b===13||b>=22||b===14||b===18||b===15||b===19))continue;
  let w=0;
  for(let k=4*j;k<4*j+4;k++){
   const a=m.sw[k],index=m.si[k];
   if(a<=5)continue;
   const {p,q}=joints[index],bind=new V3().fromArray(hd,index*3);
   pt.addScaledVector(new V3().fromArray(m.p,j*3).sub(bind).applyQuaternion(q).add(p),a);
   w+=a
  }
  (b===9||b===13||b>=22?hands:cloth).push(pt.multiplyScalar(1/w))
 }
 for(const p of hands){
  let top=0;
  for(const q of cloth)if(Math.abs(q.x-p.x)<.020&&Math.abs(q.z-p.z)<.020)top=Math.max(top,q.y);
  if(!top)continue;
  covered++;
  if(p.y<top-.015)inside++;
  worst=Math.max(worst,top-p.y)
 }
}
for(const [i,A]of desktop.AV.entries()){
 for(const [k,f0,n]of desktop.PD.an[A.g].c){
  if(!['s1','s2','st','sp','sd'].includes(k))continue;
  for(let j=0;j<n;j++){
   const f=f0+j;
   for(const b of [7,8,11,12]){
    const a=joint(desktop.TB,52,i,f,b),u=joint(desktop.TB,52,i,f,b+1);
    const v=joint(phone.TB,22,i,f,b+1);
    assert(u.p.distanceTo(v.p)<.0005);
    const bind=new V3().fromArray(A.hd,3*b+3).sub(new V3().fromArray(A.hd,3*b));
    const gap=bind.applyQuaternion(a.q).add(a.p).distanceTo(u.p);
    assert(gap<.0015,A.n+' '+k+' gap '+gap);
    lengths++
   }
   if((k==='s1'||k==='s2')&&j%10===0)lap(i,f)
  }
 }
}
assert(covered>2500&&inside/covered<.05&&worst<.038,JSON.stringify({inside,covered,worst}));

// The seated poses of Female_Adult_02 used to cross both heels
// inside the opposite shoe. Check lateral clearance on the heels and
// toes of both shoes without changing the lengths of the lower legs.
let ankleRows=0,shoeRows=0,clearance=Infinity;
{
 const i=1,{AV,TB}=desktop,{hd}=AV[i],m=mesh[i];
 for(const [k,f0,n]of desktop.PD.an.f.c){
  if(!['s1','s2','st','sp','sd','sb','sr','sl'].includes(k))continue;
  for(let j=0;j<n;j++){
   const f=f0+j,J=b=>joint(TB,52,i,f,b);
   for(const b of [15,19]){
    const ankle=J(b+1),knee=J(b);
    const bind=new V3().fromArray(hd,3*b+3).sub(new V3().fromArray(hd,3*b));
    const gap=bind.applyQuaternion(knee.q).add(knee.p).distanceTo(ankle.p);
    assert(gap<.0015,k+' shin length error '+gap);
    assert(ankle.p.distanceTo(joint(phone.TB,22,i,f,b+1).p)<.0005)
   }
   ankleRows++;
   if(j%5)continue;
   const legs=Array.from({length:8},(_,b)=>J(14+b));
   let left=-Infinity,right=Infinity;
   for(let v=0;v<m.n;v++){
    if(m.c[v]!==0||m.p[3*v+1]>.112)continue;
    let weight=0,z=0;
    for(let o=4*v;o<4*v+4;o++){
     const w=m.sw[o],b=m.si[o];
     if(w<=5)continue;
     const {p,q}=legs[b-14],bind=new V3().fromArray(hd,3*b);
     z+=w*(new V3().fromArray(m.p,v*3).sub(bind).applyQuaternion(q).z+p.z);
     weight+=w
    }
    if(m.p[v*3+2]<0)left=Math.max(left,z/weight);
    else right=Math.min(right,z/weight)
   }
   clearance=Math.min(clearance,right-left);
   shoeRows++
  }
 }
 assert(ankleRows>210&&shoeRows>40&&clearance>.003&&clearance<.10,JSON.stringify({ankleRows,shoeRows,clearance}))
}

// Keep the production sampling, inverse kinematics and half-float write.
// Only the unrelated action clips and GPU upload are left out.
const globals={THREE,V3,BONEK,clamp,sst,PD:desktop.PD,WPPL:desktop.PD.av,AV:desktop.AV};
const bake=Function(...Object.keys(globals),[
 'const CHEST={},PB={KB:[3,4,5,9,13,16,20],ROW:AV[0].F},PPL_GR={t:1},SCN={dbg:0};',
 between(street,' for(const a of AV){a.hb=','\n'),
 between(live,'const bytes=','\n'),
 'const LPOSE=(()=>{',
 between(live,' const NB=',' /* the shared bone texture'),
 'const TW=52*16,H0=PB.ROW,fixed=new Uint16Array(TW*FIX*4);',
 between(live,' const LIVE=', ' const lz='),
 between(live,' for(const[ai,A]of AV.entries()', ' function sendFix'),
 between(live,' // which way fingers',' const clr_='),
 'return{bake,fixed,fu,FIX,start:H0+ROWS,sendFix(){}}})();',
 'const MEN=[0],WOM=[1],MEN2=[],WOM2=[];',
 between(match,' const both=',' // sit, stand, clap, sing'),
 'moreMoves();moreMoves();return LPOSE'
].join('\n'))(...Object.values(globals));
let poses=0,arms=0;
for(const [i,A]of desktop.AV.entries()){
 assert(bake.fu[i]*3<=bake.FIX);
 for(const {k,f0,n}of Object.values(A.cl)){
  const pose=(b,j)=>joint(bake.fixed,52,i,f0+j-bake.start,b);
  for(let j=1;j<n;j++)for(let b=0;b<52;b++){
   assert(pose(b,j).q.dot(pose(b,j-1).q)>=0,'sign flip in '+k+' bone '+b)
  }
  poses+=n
 }
 for(const k of ['xg','xv','xw','xk','xr']){
  assert(Object.hasOwn(A.cl,k));
  const {f0,n}=A.cl[k];
  for(let j=0;j<n;j++){
   const row=b=>joint(bake.fixed,52,i,f0+j-bake.start,b),palms=[];
   for(let s=0;s<2;s++){
    const H=A.hb[s],{p,q}=row(9+4*s);
    const palm=p.clone().addScaledVector(H.d.clone().applyQuaternion(q),.063)
              .addScaledVector(H.n0.clone().applyQuaternion(q),.018);
    const index=palm.distanceTo(row(27+15*s).p),middle=palm.distanceTo(row(30+15*s).p);
    if(k==='xg'||k==='xv'){
     assert(middle<.038);
     assert(k==='xv'&&s?index>.070:index<.046)
    }
    if(k==='xw')assert(index>.070&&middle>.070);
    palms.push(palm);arms++
   }
   if(k==='xr'||k==='xk'){
    const width=palms[0].distanceTo(palms[1]);
    assert(width>(k==='xr'?.5:.35)&&width<.85);
    if(k==='xr')assert(Math.min(...palms.map(p=>p.y))>row(5).p.y)
   }
  }
 }
}
for(const s of [body,street])for(const [,a,b]of s.matchAll(/smoothstep\((-?[.\d]+),(-?[.\d]+),/g)){
 assert(+a<+b,'descending GLSL smoothstep '+a+', '+b)
}
console.log({lengths,inside,covered,worst,poses,arms,ankleRows,shoeRows,clearance});
