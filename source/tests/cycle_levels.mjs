// Use the real poses and both actual wheel assemblies. No browser or asset
// pipeline dependencies needed. Run with node source/tests/cycle_levels.mjs.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {own,hire,rider,THREE} from '../pipeline/cycle_meshes.mjs';
const src=f=>readFileSync(new URL('../src/'+f+'.js',import.meta.url),'utf8');
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(60,16/9,.12,4000);
let height=720;
const calls=[];
const detail=Function('THREE','Q','scene','cam','TOWNR','shMesh','lifeShut',
 src('17c0_cycle_tables')+src('17c0_distant')+';return cycleDetail')(
 THREE,new URLSearchParams(),scene,cam,{high:()=>height},(m,attrs)=>{m.ns=0;m.shA=attrs},
 (m,attrs)=>calls.push([m,attrs])
);
const group=(g,isRider)=>{
 const m=new THREE.InstancedMesh(g,new THREE.MeshStandardMaterial(),8),own=[];
 m.customDepthMaterial=new THREE.MeshDepthMaterial();
 for(const [name,w]of Object.entries(isRider?{rT:3,rB:3,rS:2,aPh:1}:{c1:3,c2:3,c3:3,aI:4})){
  const a=new THREE.InstancedBufferAttribute(new Float32Array(w*8),w);
  g.setAttribute(name,a);
  if(name!=='aPh')own.push([a,a.array.slice(),w])
 }
 m.own=own;
 return {m,own}
};
const B=[group(hire),group(own)],r=group(rider.g,true),l={B,r:r.m};
detail.build(l);detail.start(l);
let total=0,coarse=0;
for(const [i,group]of [...B,r].entries()){
 const other=l.distant[i];
 assert.ok(other);
 const near=group.m.geometry,far=other.m.geometry;
 assert.equal(group.m.material,other.m.material);
 assert.equal(group.m.customDepthMaterial,other.m.customDepthMaterial);
 assert.equal(far.attributes.position,near.attributes.position);
 assert.equal(other.m.count,0);
 assert.equal(other.m.shA.length,4);
 for(let j=0;j<group.own.length;j++){
  assert.equal(other.own[j][1],group.own[j][1]); // same source wardrobe
  assert.notEqual(other.own[j][0].array,group.own[j][0].array);
 }
 const ix=far.index.array,attr=near.attributes;
 assert.equal(ix.length%3,0);
 assert.ok(ix.length<near.index.count*.4);
 for(let j=0;j<ix.length;j++){
  assert.ok(ix[j]<attr.position.count);
  if(i!==2&&j%3){
   const part=ix[j-j%3],v=ix[j];
   assert.equal(attr.aV.getX(v),attr.aV.getX(part),'a triangle joins moving parts');
   assert.equal(attr.aV.getY(v),attr.aV.getY(part),'mixed rider colours')
  }
 }
 total+=near.index.count/3;coarse+=ix.length/3
}
detail.end(l);assert.equal(calls.length,3);
const track={};
assert.equal(detail.far(l,track,0,0,-18),false);
assert.equal(detail.far(l,track,0,0,-48),true);
assert.equal(detail.far(l,track,0,0,-34),true);
assert.equal(detail.far(l,track,0,0,-28),false);
assert.equal(detail.far(l,track,0,0,-34),false);
assert.equal(detail.far(l,track,22,0,-26),false); // view depth
height=2160;detail.start(l);
assert.equal(detail.far(l,track,0,0,-58),false);
assert.equal(detail.far(l,track,0,0,-102),true);
cam.fov=15;cam.updateProjectionMatrix();detail.start(l);
assert.equal(detail.far(l,track,0,0,-102),false);
const old=own.index.array[0];
own.index.array[0]=own.index.array[1];
detail.build(l);
assert.equal(l.distant[1],null,'edited sources use the full model');
own.index.array[0]=old;
console.log('Cycle index lists, rider buffers, conservative zoom and fallback passed',total,coarse);
