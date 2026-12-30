// Validate every vertex inside the camera frustum against the actual
// submitted triangle ranges. Run both indexed and sequential draws and
// both WebGL paths. Keep the sun's view independent from the eye.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=name=>readFileSync(new URL(name,import.meta.url),'utf8');
const THREE=Function(read('../../data/renderer.js')+';return WPRenderer')();
const cut=read('../src/01e_cut.js');
let seed=517,visible=0,hidden=0;
const rand=()=>(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
for(const ext of [true,false]){
 const gl={UNSIGNED_INT:5125,UNSIGNED_SHORT:5123,drawArrays(mode,i,n){emit(i,n)},drawElements(mode,n,t,s){emit(s/(t===5123?2:4),n)}};
 const multi={
  multiDrawArraysWEBGL(mode,S,si,N,ni,count){for(let i=0;i<count;i++)emit(S[si+i],N[ni+i])},
  multiDrawElementsWEBGL(mode,N,ni,t,O,oi,count){for(let i=0;i<count;i++)emit(O[oi+i]/(t===5123?2:4),N[ni+i])}
 };
 const renderer={getContext:()=>gl,extensions:{get:()=>ext?multi:null}};
 const cam=new THREE.PerspectiveCamera(59,1.82,.1,3000),sun=new THREE.OrthographicCamera(-120,120,120,-120,.1,800);
 const CUT=Function('THREE','cam','renderer','OCC','Q',cut+';return CUT')(THREE,cam,renderer,{n:0},new URLSearchParams());
 const f=new THREE.Frustum(),matrix=new THREE.Matrix4(),point=new THREE.Vector3();
 let emitted,first;
 function emit(i,n){
  assert(i>=first&&n>0&&i+n<=emitted.length);
  assert.equal(i%3,0);assert.equal(n%3,0);
  first=i+n;
  emitted.fill(1,i,i+n)
 }
 for(const mode of ['pairs','seeds','tile']){
  const g=new THREE.BufferGeometry(),P=[],K=[],I=[],edges=[0];
  for(let i=0;i<3400;i++){
   const x=(Math.floor(i/16)%15)*36-260,y=rand()*60,z=Math.floor(i/240)*35-260,j=i*4;
   P.push(x,y,z,x+6,y,z,x+6,y+4,z,x,y+4,z);
   for(let h=0;h<4;h++)K.push(1,(i/7|0)*.001);
   I.push(j,j+1,j+2,j,j+2,j+3);
   if(i%64===63)edges.push(I.length)
  }
  edges.push(I.length);g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);
  const o=new THREE.Mesh(mode==='pairs'?g.toNonIndexed():g,new THREE.MeshStandardMaterial());
  if(mode==='seeds'){g.setAttribute('aK',new THREE.Float32BufferAttribute(K,2));o.userData.x='far'}
  if(mode==='tile')g.userData.sheet=new Int32Array(edges);
  o.position.set(3.2,8,19);o.rotation.set(.1,-.3,-.04);o.scale.set(.5,.85,1.2);o.updateMatrixWorld();
  CUT.take(o);
  const R=o.userData.cut,p=o.geometry.attributes.position;
  assert(R&&R.n===I.length);
  for(let i=0;i<R.m;i++){
   assert(R.st[i]>=0&&R.st[i+1]>R.st[i]);
   for(let j=R.st[i];j<R.st[i+1];j++){
    const k=o.geometry.index?I[j]:j;
    for(let axis=0;axis<3;axis++)assert(Math.abs(p.array[k*3+axis]-R.s[i*4+axis])<=R.box[i*3+axis]+.0001)
   }
  }
  assert.equal(R.st[R.m],I.length);
  emitted=new Uint8Array(R.n);
  for(const c of [cam,sun])for(let i=0;i<12;i++){
   const a=i*Math.PI/6;
   c.position.set(130*Math.sin(a),40+rand()*130,200*Math.cos(a));c.lookAt(0,0,0);c.updateMatrixWorld();
   f.setFromProjectionMatrix(matrix.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse));
   if(c===cam)o.onBeforeRender(renderer,null,c);
   else o.onBeforeShadow(renderer,null,cam,c);
   first=0;emitted.fill(0);
   if(o.geometry.index)gl.drawElements(4,I.length,5123,0);
   else gl.drawArrays(4,0,I.length);
   for(let j=0;j<I.length;j++){
    point.fromBufferAttribute(p,o.geometry.index?I[j]:j).applyMatrix4(o.matrixWorld);
    if(f.containsPoint(point)){assert.equal(emitted[j],1);visible++}
    if(!emitted[j])hidden++
   }
   if(c===cam)o.onAfterRender();else o.onAfterShadow();
   assert.equal(CUT.now,null)
  }
 }
}
assert(visible>1e5&&hidden>1e5);
console.log(visible,'frustum samples covered by ordered ranges,',hidden,'vertices outside the submitted lists.');
