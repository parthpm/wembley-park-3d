// Exercise the real corner compactor, the WebGL upload callback and an
// unrelated pair of attributes sharing a backing store.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=n=>readFileSync(new URL(n,import.meta.url),'utf8');
const T=Function(read('../../data/renderer.js')+';return WPRenderer')();
const core=read('../src/00c_memory.js'),kit=read('../src/14a_kit.js');
const part=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
const code=part(core,'const gone=','const leanTex=')+part(kit,'function kitSeal(','/* shapes that stand');
const {kitSeal,leanAttr,LEAN}=Function('THREE','SHARE','Q',code+';return {kitSeal,leanAttr,LEAN}')(T,{on:true,min:0,n:0,now:0,was:0,ms:0},new Set());
const n=24000,G=new T.BufferGeometry();
for(const [name,t,d] of [['position',Float32Array,3],['normal',Int8Array,4],['aU',Float32Array,2],['aM',Uint8Array,4]]){
 const a=new t(n*d);
 for(let i=0;i<n;i+=2)a[i*d]=a[(i+1)*d]=i/2;
 G.setAttribute(name,new T.BufferAttribute(a,d));
}
const B=new T.BatchedMesh(1,n,0,new T.MeshStandardMaterial());
const id=B.addGeometry(G);
B.getBoundingSphereAt(id,new T.Sphere());
const raw=Object.values(B.geometry.attributes).map(a=>a.array.buffer);
kitSeal(B);
const ix=B.geometry.index.array;
for(let i=0;i<n;i++){
 const v=ix[i];
 assert.equal(B.geometry.attributes.position.array[3*v],i>>1);
}
const sum=()=>raw.reduce((n,b)=>n+b.byteLength,0);
const before=sum();assert(before>0);
for(const a of Object.values(B.geometry.attributes)){
 assert(LEAN.sealed.has(a.array));
 a.onUploadCallback();assert(LEAN.up.has(a));
}
assert.equal(sum(),before);
for(const a of LEAN.up)leanAttr(a);
if(typeof ArrayBuffer.prototype.transfer==='function')assert.equal(sum(),0);
const pair=new Uint32Array(20000).fill(79),left=new T.BufferAttribute(pair.subarray(0,10000),1);
leanAttr(left);assert.equal(pair[19999],79);assert.equal(pair.length,20000);
console.log(ix.length,'triangle indices matched and',before-sum(),'bytes freed without detaching the other shared store.');
