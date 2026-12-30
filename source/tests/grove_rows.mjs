// Independently assemble the shadow prefix by swapping complete plant
// records. Emulate the graphics card by accepting ONLY the ranges marked
// dirty. Travel, turn, repeat an identical view and switch detail levels.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const THREE=Function(read('../../data/renderer.js')+';return WPRenderer')();
const src=n=>read('../src/'+n+'.js');
const tiles=src('18b_tiles'),trees=src('14_trees'),draw=src('00g_draw'),memory=src('00c_memory');
const V=THREE.Vector3;
const {Grove,SHB,shSees,KEPT,camSees}=Function('THREE',`
const GROVES=[],scene=new THREE.Scene(),V3=THREE.Vector3,OCC={n:0},KEPT={on:true};
const hyp2=(x,z)=>Math.sqrt(x*x+z*z);
const camSees=(x,y,z,r)=>z<SHB.z+r&&Math.abs(x-SHB.x)<.7*(SHB.z-z)+r*1.23;
`+draw.slice(draw.indexOf('const SHB='))+'\n'
 +memory.slice(memory.indexOf('const sendNew'),memory.indexOf('const LEAN='))+'\n'
 +tiles.slice(tiles.indexOf('function poolLimit('),tiles.indexOf('function pool(m,'))+'\n'
 +trees.slice(trees.indexOf('const GROVE_SH='),trees.indexOf('{const NO=mobile?'))
 +'\nreturn {Grove,SHB,shSees,KEPT,camSees}')(THREE);
let seed=952;
const random=()=>(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
const plants=Array.from({length:1250},(_,i)=>({
 x:random()*170-85,n:random()*170,y:random()*3,w:random()*7+1,h:random()*11+1,
 r:random()*6.28,c:[random(),.3,.4],s:random(),v:i%19
}));
const levels=[[0,0,26,4],[26,4,92,9],[92,9,260,20]].map(([d0,b0,d1,b1])=>({
 d0,b0,d1,b1,parts:[0,1].map(()=>[new THREE.BufferGeometry(),new THREE.MeshStandardMaterial()])
}));
const grove=new Grove(plants,levels);
const p=new V(),q=new THREE.Quaternion();
Object.assign(SHB,{a:1,f:1,r:34});
const buffers=new Map();
function upload(a){
 const data=buffers.get(a)||new Float32Array(a.array.length);
 buffers.set(a,data);
 for(const {start,count}of a.updateRanges)data.set(a.array.subarray(start,start+count),start);
 a.clearUpdateRanges();return data
}
let records=0;
for(let step=0;step<64;step++){
 KEPT.on=step<32;
 p.set(step%15===1?176:Math.cos(step*.5)*22,2,10-step*2.7);
 SHB.x=p.x;SHB.y=p.y;SHB.z=p.z;
 grove.update(p,q);grove.update(p,q);
 for(const l of levels){
  let shadow=0;
  const rows=[];
  for(const c of grove.cells){
   const dc=p.distanceTo(c)-c.r;
   if(dc>260||!camSees(c.x,c.y,c.z,c.r+(KEPT.on?1:dc<70?16:dc<170?6:1)))continue;
   for(const i of c.g){
    const t=plants[i],y=t.y+t.h*.5,d=p.distanceTo({x:t.x,y,z:-t.n});
    if(d<l.d0-l.b0||d>=l.d1||!camSees(t.x,y,-t.n,t.h*.62+(KEPT.on?1:d<60?14:d<150?5:1)))continue;
    const f=d<l.d0?(d-l.d0)/l.b0:d>l.d1-l.b1?(l.d1-d)/l.b1:1;
    let k=rows.length;rows[k]=[i,f];
    if(shSees(t.x,y,-t.n,Math.hypot(t.w,t.h)*.6+1.5)){
     [rows[k],rows[shadow]]=[rows[shadow],rows[k]];shadow++
    }
   }
  }
  const m=l.ms[0],X=upload(m.instanceMatrix),Y=upload(m.instanceColor),Z=upload(l.v);
  assert.equal(m.ns,shadow);assert.equal(m.count,rows.length);
  rows.forEach(([i,f],k)=>{
   const t=plants[i];
   for(let j=0;j<16;j++)assert.equal(X[k*16+j],grove.M[i*16+j]);
   for(let j=0;j<3;j++)assert.equal(Y[k*3+j],grove.C[i*3+j]);
   for(const [j,value]of [t.v,t.s,f,t.y].entries())assert.equal(Z[k*4+j],Math.fround(value));
   records++
  })
 }
}
assert(records>10000);console.log(records,'plant records, fades and shadow order matched after partial uploads');
