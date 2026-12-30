// Check each removed train instance against an independent view of
// its corners, face centres and edges. Keep platform gaps open and
// leave simulation rows and shadow draws exactly as they were.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const THREE=Function(read('../../data/renderer.js')+';return WPRenderer')();
const rail=read('../src/15_railway.js'),walls=read('../src/01e_panels.js');
const cam=new THREE.PerspectiveCamera(94,16/9,.1,1500),aux=cam.clone();
const sun=new THREE.OrthographicCamera(-100,100,100,-100,.1,500);
const OCC={n:1,e:cam.position.clone()},CUT={off:false,screen(){screen.reset(cam.position);return screen}};
const vehicleRows=Function('THREE','cam','CUT','OCC',
 read('../src/14z_vehicle_rows.js')+';return vehicleRows')(THREE,cam,CUT,OCC);
const {streetPanels,wallRuns}=Function(walls+';return {streetPanels,wallRuns}')();
const screen=streetPanels(wallRuns([-40,-25,24,40,-25,24,40,18,24,-40,18,24],[0,1,2,0,2,3]));
function mesh(n,L=16,h=3,w=2.9){
 const g=new THREE.BoxGeometry(L,h,w).translate(.35,h*.5,-.2);
 const m=new THREE.InstancedMesh(g,new THREE.MeshStandardMaterial(),n);
 vehicleRows(m);
 return m
}
function eye(x,y,z,X,Y,Z){
 cam.position.set(x,y,z);cam.lookAt(X,Y,Z);cam.updateMatrixWorld();
 OCC.e.copy(cam.position)
}
const A=new THREE.Matrix4(),W=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Vector3();
let keep=0,drop=0,seen=0,behind=0;
function draw(m,c=cam){
 const n=m.count,original=m.instanceMatrix.array.slice();
 m.onBeforeRender(null,null,c);
 const k=m.count;
 assert(k>=0&&k<=n);
 if(k<n){
  assert.equal(m._detailCount,n);
  assert.equal(m._detailRows,m.instanceMatrix.array)
 }
 if(c!==cam||CUT.off)assert.equal(k,n);
 m.onAfterRender();
 assert.equal(m.count,n);assert.equal(m._detailCount,undefined);
 assert.deepEqual(m.instanceMatrix.array,original);
 return k
}
function check(m){
 const e=cam.position,n=draw(m);
 keep+=n;drop+=m.count-n;
 for(let i=0;i<m.count;i++){
  m.getMatrixAt(i,A);W.multiplyMatrices(m.matrixWorld,A);
  const {min,max}=m.geometry.boundingBox;
  for(let u=0;u<=2;u++)for(let v=0;v<=2;v++)for(let t=0;t<=2;t++){
   p.set(min.x+(max.x-min.x)*u*.5,min.y+(max.y-min.y)*v*.5,min.z+(max.z-min.z)*t*.5).applyMatrix4(W);
   q.copy(p).project(cam);
   if(Math.max(Math.abs(q.x),Math.abs(q.y),Math.abs(q.z))>1)continue;
   const a=(24-e.z)/(p.z-e.z);
   const x=e.x+a*(p.x-e.x),y=e.y+a*(p.y-e.y);
   if(a>0&&a<1&&x>=-40&&x<=40&&y>=-25&&y<=18){behind++;continue}
   seen++;
   assert(i<n,'a visible point was cut')
  }
 }
}
eye(0,1,0,0,1,80);
const m=mesh(8);
for(let i=0;i<8;i++)m.setMatrixAt(i,A.makeTranslation(0,0,100+i*20));
assert.equal(draw(m),0);
assert.equal(draw(m,aux),8);assert.equal(draw(m,sun),8);
CUT.off=true;assert.equal(draw(m),8);CUT.off=false;
OCC.e.x=1;assert.equal(draw(m),8);OCC.e.copy(cam.position);
OCC.n=0;assert.equal(draw(m),8);OCC.n=1;
m.setMatrixAt(3,A.makeTranslation(0,0,.15));
assert.equal(draw(m),4);
m.setMatrixAt(6,A.makeTranslation(0,64,80));
assert.equal(draw(m),7);
m.count=0;assert.equal(draw(m),0);m.count=8;
let seed=123;
const rnd=()=>(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
for(let i=0;i<150;i++){
 cam.aspect=.42+2.6*rnd();cam.fov=18+85*rnd();cam.updateProjectionMatrix();
 eye(rnd()*35-18,rnd()*14,rnd()*32-17,rnd()*160-80,rnd()*32-16,rnd()*150-20);
 for(let j=0;j<m.count;j++){
  A.makeRotationFromEuler(new THREE.Euler(rnd()*.5,rnd()*6,rnd()*.2));
  A.scale(p.set(rnd()+.45,rnd()+.6,rnd()+.6));
  m.setMatrixAt(j,A.setPosition(rnd()*220-110,rnd()*48-27,rnd()*230-45))
 }
 m.rotation.y=i%2?.9:0;m.updateMatrixWorld();
 check(m)
}
// Near body and wheel uploads use the bounds of the finished vehicle.
// Running the older callback is what marks a buffer as uploaded, even
// when the entire first group of wheels was behind the rider.
{
 const h=new THREE.InstancedMesh(new THREE.BoxGeometry(.1,.1,.1),new THREE.MeshStandardMaterial(),4);
 let before=0,after=0;
 h.onBeforeRender=function(){assert.equal(this.count,4);before++};
 h.onAfterRender=function(){assert.equal(this.count,4);after++};
 vehicleRows(h,new THREE.BoxGeometry(6.9,2.8,2.2));
 cam.fov=60;cam.aspect=1;cam.updateProjectionMatrix();eye(0,1,0,0,1,-12);
 for(let i=0;i<4;i++)h.setMatrixAt(i,A.makeTranslation(0,0,10));
 assert.equal(draw(h),0);assert.equal(draw(h,sun),4);
 h.setMatrixAt(1,A.makeTranslation(7.4,1,-9));
 assert.equal(draw(h),2);assert.equal(before,3);assert.equal(after,3)
}
// Move all three vehicle types over the game's real route segments.
const D=Function('window',read('../../data/data.js')+';return window.WEMBLEY')({});
const at=rail.indexOf('const KD='),type=rail.slice(at,rail.indexOf('];',at)+2);
const route=rail.slice(rail.indexOf('ZONE.at(-55,852,drawn(mobile?'),rail.indexOf('/* the doors'));
const KD=Function(type+';return KD')();
for(const mobile of [false,true]){
 const TK=KD.map(k=>{
  const unit=n=>mesh(n,k.L,k.h,k.w);
  const cab=[unit(12)];cab.fr=[unit(12),unit(12)];
  return {...k,mid:[unit(30)],cab,nf:[0,0]}
 });
 const move=Function('THREE','D','mobile','TK','rnd',`
  const trains=[],ZONE={at(x,y,f){f()}},drawn=(n,f)=>f;
  const _a=new THREE.Vector3(),_b=_a.clone(),sendNew=()=>{};
  const clamp=(x,l,h)=>Math.max(l,Math.min(h,x)),lerp=(a,b,t)=>a+(b-a)*t;
  {${route}
  return moveTrains`)(THREE,D,mobile,TK,rnd);
 cam.fov=62;cam.aspect=16/9;cam.updateProjectionMatrix();
 for(let i=0;i<48;i++){
  move(i*17.3);
  const x=i%2?-55:-370,z=i%2?-852:195;
  eye(x+Math.sin(i)*20,9+i%5*10,z+Math.cos(i)*20,x,8,z);
  for(const k of TK)for(const a of [...k.mid,...k.cab,...k.cab.fr])check(a)
 }
}
assert(keep>100&&drop>500&&seen>200&&behind>500);
console.log('Train draws keep visible carriages, original instance order and full shadow counts.',{keep,drop,seen,behind});
