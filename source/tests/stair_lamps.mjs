// Geometry check for the five 16 m columns at the foot of the steps,
// both taller columns by the crossing and the nine on the upper terrace.
// Run with node source/tests/stair_lamps.mjs, no canvas or network needed.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const THREE=Function(read('../../data/renderer.js')+';return WPRenderer')();
const src=read('../src/08_decks_ramps_steps.js');
const start=src.indexOf('const stairMast='),end=src.indexOf('const ms=new THREE.Mesh(mergeGeometries(STAIRM',start);
assert(start>=0&&end>start);
const v=new THREE.Vector3(),almost=(a,b)=>assert(Math.abs(a-b)<.00006,a+' vs '+b);
for(const phone of [false,true]){
 const shape=Function('THREE','PHONE',src.slice(start,end)+';return stairMast')(THREE,phone);
 let tris=0,prev=0;
 for(const h of [16,12]){
  const copies=h===16?7:9,x=-5.85,y=4,n=266.6;
  const parts=shape([x,n,h,y]),lamp=THREE.mergeGeometries(parts);
  const {position:p,normal:N,aE:e}=lamp.attributes;
  const {index}=lamp;
  assert.equal(N.count,p.count);assert.equal(e.count,p.count);
  let glass=0,base=2,top=0;
  for(let i=0;i<p.count;i++){
   v.fromBufferAttribute(p,i);
   const tag=e.getX(i),t=(v.y-y)/h;
   assert(Number.isFinite(v.x+v.y+v.z+tag));
   if(tag<3.5)almost(tag,2+t);
   else if(tag>5.5){
    almost(tag,6);assert(t>=.99999);
   }else{
    // Normal towards the station. Keep the lens just outside the shaft
    // at both ends, without an air gap between steel and housing.
    assert(N.getZ(i)<-.99);
    almost(tag,4+(t-.61)/.376);
    almost(-n-v.z,.044+h*(.0167-.009*t));
    almost(Math.abs(v.x-x),.054);
    base=Math.min(base,t);top=Math.max(top,t);glass++;
   }
   v.fromBufferAttribute(N,i);almost(v.length(),1);
  }
  assert.equal(glass,4);almost(base,.610);almost(top,.986);
  const group=i=>e.getX(index.getX(i))<3.5?0:e.getX(index.getX(i))<5.5?1:2;
  for(let i=0;i<index.count;i+=3){
   assert.equal(group(i),group(i+1));assert.equal(group(i),group(i+2))
  }
  tris+=copies*index.count/3;
  prev+=copies*((phone?10:16)*2+26*new THREE.CylinderGeometry(.103,.194,.19,6).index.count/3);
 }
 assert(tris<prev/4);
 console.log((phone?'phone':'desktop')+' columns and lights '+prev+' -> '+tris+' triangles')
}
