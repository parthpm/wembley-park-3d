// The eye stays still while buildings arrive, a pond mask changes,
// a shadow pass hands off and the lens zooms. Upload only the dirty
// ranges, sometimes after several updates without a draw.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const THREE=Function(read('../../data/renderer.js')+';return WPRenderer')();
const cam=new THREE.PerspectiveCamera(60,16/9,.12,6000);
const scene=new THREE.Scene(),walls=new Set(),openings=new Set();
let asks=0,eyes=0;
const occ={n:1,e:new THREE.Vector3(),version:1,set(){},hid(x){asks++;return walls.has(x)}};
const panels={version:1,hidden(x){eyes++;return openings.has(x)}};
const {pool,pools,update,poolOutside,camSees}=Function('THREE','cam','scene','OCC','panels',`
 const CUT={screen:()=>panels},WHITEI=null,Q=new URLSearchParams('notile');
 const sun={shadow:{camera:{right:90}}},stillSee=()=>{},shSees=()=>true;
 ${read('../src/18b_tiles.js')}
 return {pool,pools:POOLS,update:cullTiles,poolOutside,camSees}
`)(THREE,cam,scene,occ,panels);
const N=257,box=new THREE.BoxGeometry(),mat=new THREE.MeshStandardMaterial();
const mesh=new THREE.InstancedMesh(box,mat,N),X=new THREE.Matrix4();
mesh.userData.x='slab';
for(let i=0;i<N;i++){
 mesh.setMatrixAt(i,X.makeTranslation(i-128,0,-400));
 mesh.setColorAt(i,new THREE.Color(i+1,.1,.7))
}
pool(mesh,1,800);
const p=pools[0],m=p.near,M=new Float32Array(N*16),C=new Float32Array(N*3);
let changed=0,saved=0;
const upload=(a,dst)=>{
 for(const {start,count}of a.updateRanges){
  assert(start+count<=dst.length);changed+=count;saved+=start;
  dst.set(a.array.subarray(start,start+count),start)
 }
 a.clearUpdateRanges()
};
const check=()=>{
 upload(m.instanceMatrix,M);upload(m.instanceColor,C);
 let i=0;
 for(let x=-128;x<=128;x++)if(!walls.has(x)&&!openings.has(x)){
  assert.equal(M[16*i+12],x);assert.equal(C[3*i],x+129);i++
 }
 assert.equal(m.count,i)
};
openings.add(-32);
for(let j=0;j<6;j++){update();check()}
const c0=asks,e0=eyes;
for(let k=0;k<12;k++){update();check()}
assert.equal(asks,c0);assert.equal(eyes,e0);
for(const x of [18,52,77,111]){
 openings.add(x);panels.version++;update();check()
}
assert(saved>0);
openings.delete(-32);panels.version++;update();
openings.add(45);panels.version++;update();check();
walls.add(63);occ.version++;update();update();check();
walls.clear();occ.version++;update();update();check();
p.maxD=230;update();update();assert.equal(m.count,0);
p.maxD=800;update();update();check();
cam.fov=7;cam.updateProjectionMatrix();update();update();
assert(m.count<150&&m.count>25);
cam.fov=60;cam.updateProjectionMatrix();update();update();check();
const before=asks;
p.near.castShadow=true;update();update();check();assert(asks>before);
p.near.castShadow=false;update();update();check();
console.log(changed,'floats sent,',saved,'unchanged starts kept in the simulated buffer');
// Dense cells contain many smaller blocks of instances. Keep the
// exact selection from a full test of every block, including margins.
pools.length=0;walls.clear();openings.clear();occ.version++;panels.version++;
const dense=new THREE.InstancedMesh(new THREE.BoxGeometry(3,1,1).translate(-.25,.5,1),mat,1680);
dense.userData.x='slab';
const pose=new THREE.Object3D();
for(let i=0;i<dense.count;i++){
 const j=i/70|0;
 pose.position.set((j%8-3.5)*48+19*Math.sin(i*1.37),12*Math.sin(i*.07),-120-96*(j/8|0)+21*Math.cos(i*.19));
 pose.rotation.set(.4*i,.72*i,.06*i);pose.scale.set(1+i%3,.25+i%5,2+i%13);
 pose.updateMatrix();dense.setMatrixAt(i,pose.matrix);dense.setColorAt(i,new THREE.Color(i+1,0,0))
}
pool(dense,48,800);
const a=pools[0],b=a.parts.b,lo=a.parts.first,st=a.parts.st,boxSizes=a.tight;
let full=0,edge=0,blocks=0;
for(let f=0;f<80;f++){
 cam.position.set(8*Math.cos(f*.17),6,-20+.4*f);
 cam.rotation.set(.12*Math.sin(f*.11),1.85*Math.sin(f*.07),.03*Math.sin(f*.41),'YXZ');
 cam.aspect=f%15<7?1.7:.68;cam.fov=58+.5*f;
 cam.updateProjectionMatrix();update();update();
 let n=0,rows=0;
 for(let i=0;i<a.cells.length;i++){
  const {x,y,z,r}=a.cells[i];
  if(cam.position.distanceTo(a.cells[i])-r>a.maxD||!camSees(x,y,z,r+3))continue;
  const w=boxSizes[i*3]+3,h=boxSizes[i*3+1]+3,l=boxSizes[i*3+2]+3;
  if(poolOutside(x,y,z,w,h,l))continue;
  if(!poolOutside(x,y,z,-w,-h,-l))full++;else edge++;
  for(let k=lo[i];k<lo[i+1];k++){
   const j=k*6;
   if(poolOutside(b[j],b[j+1],b[j+2],b[j+3],b[j+4],b[j+5]))continue;
   assert.equal(a.vis[n++],k);assert.equal(a.vis[n++],0);
   for(let t=st[k];t<st[k+1];t++)assert.equal(a.near.instanceColor.array[3*rows++],a.Cc[3*t]);
   blocks++
  }
 }
 assert.equal(a.h,n);assert.equal(a.near.count,rows)
}
assert(full>20&&edge>20&&blocks>1000);
console.log(blocks,'dense blocks in order,',full,'whole cells,',edge,'on edges');
