// Town batching must preserve every triangle including winding, and every
// point of every triangle must lie inside the range used for visibility.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const THREE=Function(readFileSync(new URL('../../data/renderer.js',import.meta.url),'utf8')+';return WPRenderer')();
const src=readFileSync(new URL('../src/01e_district.js',import.meta.url),'utf8');
const CUT={was:new WeakMap()},Q=new URLSearchParams();
Function('CUT','Q','THREE','SHARE',src)(CUT,Q,THREE,{go(){}});
let seed=75142;
const rng=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
for(const T of [null,Uint16Array,Uint32Array]){
 const count=T===Uint32Array?72000:30000;
 const g=new THREE.BufferGeometry(),a=new Float32Array(count*3);
 for(let k=0;k<count;k+=3){
  const u=k<2604?0:(rng()-.5)*1650,v=k<2604?0:(rng()-.5)*1850;
  const l=k%37===0?292:rng()*25;
  a.set([u,.2,v,u+l,41,v,u,5,v-.7],k*3)
 }
 const p=new THREE.BufferAttribute(a,3);
 g.setAttribute('position',p);
 if(T)g.setIndex(new THREE.BufferAttribute(T.from({length:count},(_,i)=>count-1-i),1));
 const mesh=new THREE.Mesh(g,new THREE.MeshStandardMaterial());
 Q.set('nosquares','1');CUT.district(mesh);assert(!CUT.was.has(g));Q.delete('nosquares');
 assert.equal(CUT.district(mesh),mesh);
 const r=CUT.was.get(g);
 assert.equal(r.n,count);assert.equal(r.st[r.m],count);
 assert.equal(g.attributes.position,p);
 assert.ok(g.index.array instanceof (T||Uint32Array));
 const hit=new Uint8Array(count/3);
 for(let i=0;i<r.m;i++){
  const start=r.st[i],end=r.st[i+1];
  assert(start%3===0&&end>start&&end-start<=768);
  for(let k=start;k<end;k++){
   const j=g.index.array[k],orig=T?count-1-j:j;
   assert.equal(orig%3,k%3);
   if(k%3===0)hit[orig/3]++;
   else assert.equal(j,g.index.array[k-1]+(T?-1:1));
   let d=0;
   for(let c=0;c<3;c++){
    const x=a[j*3+c]-r.s[i*4+c];
    assert(Math.abs(x)<r.box[i*3+c]+.001);
    d+=x*x
   }
   assert(Math.sqrt(d)<r.s[i*4+3]+.001)
  }
 }
 assert(hit.every(h=>h===1));
 console.log(count/3,'triangles;',r.m,'bounds checked on',T?.name||'unindexed','input')
}
// The base spans three squares. Its two long insets and the return
// touch each other in plan and must keep authored depth-tie order.
{
 const g=new THREE.BufferGeometry(),positions=[];
 for(let j=0;j<900;j++)for(const [a,b]of [[85,-2],[-2,10],[11,50],[85,72]]){
  positions.push(a,2,11,b,2,11,b,3,11)
 }
 const p=new THREE.Float32BufferAttribute(positions,3);
 g.setAttribute('position',p);
 const mesh=new THREE.Mesh(g,new THREE.MeshStandardMaterial());
 CUT.district(mesh);
 assert.ok(g.index.array.every((v,i)=>v===i));
 console.log('Touching wall details kept source order across three grid cells.')
}
