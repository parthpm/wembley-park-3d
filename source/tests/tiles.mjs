// Rotated, translated and differently scaled rows, looking through the
// same frustum as the game. Test each triangle corner separately from
// the pool's cell bounds. These tests exercise the shipped renderer.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=name=>readFileSync(new URL(name,import.meta.url),'utf8');
const THREE=Function(read('../../data/renderer.js')+';return WPRenderer')();
const file=read('../src/18b_tiles.js');
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(54,16/9,.15,9000);
const occ={n:0,set(){},e:new THREE.Vector3(),hid(){return false}};
const {pool,pools,update,see}=Function('THREE','scene','cam','OCC',
 'const CUT={screen:()=>OCC.hidden?OCC:null},WHITEI=null,Q=new URLSearchParams(),sun={shadow:{camera:{right:80}}},stillSee=()=>{};'+
 file+';return {pool,pools:POOLS,update:cullTiles,see:poolSee}')(THREE,scene,camera,occ);
const geometry=new THREE.BoxGeometry(3,1,1).translate(-.25,.5,1);
const p=geometry.attributes.position;
let seed=92;
const rng=()=>(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
const object=new THREE.Object3D();
const create=(n,kind='slab')=>{
 const m=new THREE.InstancedMesh(geometry,new THREE.MeshStandardMaterial(),n);
 m.userData.x=kind;
 for(let i=0;i<n;i++){
  object.position.set(rng()*1400-700,rng()*48,rng()*1400-700);
  object.rotation.set(.2*rng(),6.28*rng(),rng()*.2);
  object.scale.set(.1+rng()*20,.1+rng()*3,.1+rng()*4);
  object.updateMatrix();m.setMatrixAt(i,object.matrix);
  m.setColorAt(i,new THREE.Color(i+1,0,0))
 }
 pool(m,60);return pools.at(-1);
};
const a=create(1800),b=create(1800,'farL');
const pos=new THREE.Vector3(),m=new THREE.Matrix4(),projection=new THREE.Matrix4(),frustum=new THREE.Frustum();
let checked=0;
for(const pool of [a,b]){
 const points=[];
 for(const [j,c]of pool.cells.entries())for(let i=c.st;i<c.st+c.n;i++){
  m.fromArray(pool.M,i*16);
  for(let k=0;k<p.count;k+=2){
   pos.fromBufferAttribute(p,k).applyMatrix4(m);
   assert(Math.abs(pos.x-c.x)<=pool.tight[j*3]+1e-4);
   assert(Math.abs(pos.y-c.y)<=pool.tight[j*3+1]+1e-4);
   assert(Math.abs(pos.z-c.z)<=pool.tight[j*3+2]+1e-4);
   points.push([pos.clone(),pool.Cc[i*3]])
  }
 }
 pool.points=points
}
for(let i=0;i<40;i++){
 if(i%5===0)camera.position.set(rng()*600-300,rng()*120,rng()*600-300);
 camera.rotation.set(rng()*.8-.7,1.6*i,0,'YXZ');update();
 frustum.setFromProjectionMatrix(projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
 for(const pool of [a,b]){
  const visible=new Set();
  for(let j=0;j<pool.near.count;j++)visible.add(pool.near.instanceColor.array[j*3]);
  for(const [p,index]of pool.points){
   if(frustum.containsPoint(p)){
    assert(visible.has(index),'inside frustum on a fast turn');checked++
   }
  }
 }
}
assert(checked>10000);
// Two different lists of two cells can have exactly the same hash using
// h*31+cell*2. Verify the second view replaces the first in that case.
const group=create(100);
assert(group.cells.length>=42);
group.tight=null;group.f=null;group.h=-1;
group.cells.forEach((c,i)=>{c.x=i;c.y=0;c.z=-150;c.r=10});
let visible=[0,41];
occ.n=1;occ.hid=x=>!visible.includes(x);
camera.position.set(0,0,0);camera.rotation.set(0,0,0);update();
const verify=()=>{
 see(group,125,0,0,0);
 let offset=0;
 for(const c of visible){
  const {n,st}=group.cells[c];
  for(let i=0;i<n;i++)assert.equal(group.near.instanceColor.array[3*offset++],group.Cc[3*(st+i)])
 }
 assert.equal(group.near.count,offset);
};
verify();visible=[1,10];verify();visible=[];verify();
// Two distance filters change together on a stationary camera. Their
// coarse cells still update on alternate frames. The narrower tests,
// in contrast, must both respond immediately to a new occluder.
pools.length=0;
const fixed=()=>{
 const m=new THREE.InstancedMesh(geometry,new THREE.MeshStandardMaterial(),1);
 m.userData.x='slab';m.setMatrixAt(0,new THREE.Matrix4().makeTranslation(0,0,-60));
 pool(m,60,120);
 return pools.at(-1)
};
const u=fixed(),v=fixed(),total=()=>u.near.count+v.near.count;
occ.hid=()=>false;occ.hidden=()=>false;update();update();
assert.equal(total(),2);
u.maxD=v.maxD=1;
update();assert.equal(total(),1);update();assert.equal(total(),0);
u.maxD=v.maxD=120;
update();assert.equal(total(),1);update();assert.equal(total(),2);
occ.hidden=()=>true;
update();assert.equal(total(),0);
occ.hidden=()=>false;
update();assert.equal(total(),2);
// A caster in the near part of the shadow map stays present.
u.near.castShadow=v.near.castShadow=true;
update();update();occ.hidden=()=>true;
update();assert.equal(total(),2);
console.log(checked,'visible samples kept through 40 camera changes, including both pools and colliding cell lists');
