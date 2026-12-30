// Re-expand each indexed triangle and match every attribute bit,
// including signed zero, odd strides and a position with many UV seams.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const THREE=Function(read('../../data/renderer.js')+';return WPRenderer')();
const code=read('../src/00c_shared.js'),memory=read('../src/00c_memory.js');
const gone=memory.slice(memory.indexOf('const gone='),memory.indexOf('/* A list that is written'));
const SHARE=Function('THREE','Q',gone+code+'\nreturn SHARE')(THREE,new URLSearchParams());
const make=(n,kind)=>{
 const g=new THREE.BufferGeometry();
 const A=new Float32Array(n*3),U=new Float32Array(n*2),N=new Int8Array(n*3),M=new Uint16Array(n*3),I=new Uint8Array(n*4);
 const quad=[0,1,2,0,2,3],keys=[];
 for(let i=0;i<n;i++){
  const k=kind==='flat'?0:kind==='unique'?i:kind==='seams'?i>>1:(i/6|0)*4+quad[i%6];
  const p=kind==='seams'?0:k;
  keys.push(k);
  A[3*i]=p%17*.457;A[3*i+1]=p%2?-0:0;A[3*i+2]=p*2.4;
  U[2*i]=k*.103;U[2*i+1]=k*1.07;
  N[3*i]=k%3-1;N[3*i+1]=k%123-85;N[3*i+2]=k%239-119;
  M[3*i]=k*2;M[3*i+1]=k%301;M[3*i+2]=k%32768;
  I[4*i]=k%9;I[4*i+1]=k%127;I[4*i+2]=k%23;I[4*i+3]=k%251
 }
 g.setAttribute('position',new THREE.BufferAttribute(A,3));
 g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));
 g.setAttribute('normal',new THREE.BufferAttribute(N,3,true));
 g.setAttribute('aM',new THREE.BufferAttribute(M,3));
 g.setAttribute('aI',new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(I,4),3,0,true));
 g.setAttribute('aLive',new THREE.InstancedBufferAttribute(new Float32Array(6),2));
 return {g,keys}
};
for(const [n,kind]of [[2400,'quad'],[65535,'quad'],[65538,'quad'],[105000,'quad'],[48000,'seams']]){
 const {g,keys}=make(n,kind),old={...g.attributes};
 const sibling=new THREE.BufferGeometry();sibling.attributes={...old};
 g.userData.park=1;g.attributes.normal.park=1;
 SHARE.go(g);SHARE.go(sibling);
 assert.ok(g.index&&g.index===sibling.index);
 assert.equal(g.index.park,1);assert.equal(g.index.isIx,true);
 const ids=new Map();
 for(let i=0;i<n;i++){
  const k=keys[i];if(!ids.has(k))ids.set(k,ids.size);
  assert.equal(g.index.array[i],ids.get(k))
 }
 assert.equal(g.index.array.constructor,ids.size<65536?Uint16Array:Uint32Array);
 assert.equal(g.attributes.normal.park,1);
 for(const [k,a] of Object.entries(g.attributes)){
  assert.equal(a,sibling.attributes[k]);assert.equal(a.normalized,old[k].normalized);
  if(a.isInstancedBufferAttribute){assert.equal(a,old[k]);continue}
  assert.equal(a.count,ids.size);assert.equal(a.itemSize,old[k].itemSize);
  const get=t=>t.isInterleavedBufferAttribute?t.data.array:t.array;
  const stride=(a.isInterleavedBufferAttribute?a.data.stride:a.itemSize)*get(a).BYTES_PER_ELEMENT;
  const bits=t=>{const q=get(t);return new Uint8Array(q.buffer,q.byteOffset,q.byteLength)};
  const src=bits(old[k]),dst=bits(a);
  for(let i=0;i<n;i++){
   const j=g.index.array[i];
   for(let u=0;u<stride;u++)if(src[i*stride+u]!==dst[j*stride+u])assert.fail('different '+k+' at vertex '+i);
  }
 }
}
for(const kind of ['flat','unique','small','byId','changing','live','indexed','groups']){
 const {g}=make(kind==='small'?999:12300,kind);
 if(kind==='byId')g.userData.byId=true;
 if(kind==='changing')g.attributes.normal.setUsage(THREE.DynamicDrawUsage);
 if(kind==='live')g.attributes.uv.live=true;
 if(kind==='indexed')g.setIndex([0,1,2]);
 if(kind==='groups'){g.addGroup(0,3);g.addGroup(3,3)}
 const index=g.index,p=g.attributes.position;
 SHARE.go(g);assert.equal(g.index,index);assert.equal(g.attributes.position,p)
}
console.log('All shared triangles, seams, odd strides, index widths, aliases and unchanged paths matched.');
