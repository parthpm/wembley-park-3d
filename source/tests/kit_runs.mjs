// Split the real BatchedMesh command tables. For each possible command
// compare the instance number and every triangle offset with a simple
// per-run filter, including the last, partial run.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const THREE=Function(read('../../data/renderer.js')+';return WPRenderer')();
const part=read('../src/01d_kit_runs.js');
let skipped=0,used=0,changes=0,refreshed=0;
for(const bytes of [1,2,4]){
 let test;
 const {kitRuns,kitVisible}=Function('KEPT_ON','Q','renderer','poolOutside',part+';return {kitRuns,kitVisible}')(true,new URLSearchParams(),{extensions:{has:k=>k==='WEBGL_multi_draw'}},(...v)=>test(...v));
 const tiles=[3,192,384,387,576,588,1179,5283],n=tiles.length+3,MAX=tiles.reduce((x,y)=>x+y,0)+6;
 const B=new THREE.BatchedMesh(n,MAX,0,new THREE.MeshStandardMaterial());
 B.fl={L:new Int32Array(n),s:new Float32Array(n*4),up:0};
 B.fl.main=B._multiDrawCounts;B.fl.depth=new Int32Array(n);
 const box=new THREE.Sphere(),origin=new THREE.Matrix4();
 const add=(count,offset)=>{
  const p=new Float32Array(count*3);
  for(let i=0;i<count;i++){
   const x=offset+((i/192)|0);
   p[i*3]=x;p[i*3+1]=i%5;p[i*3+2]=-9
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.BufferAttribute(p,3));
  const k=B.addGeometry(g),e=B._geometryInfo[k];
  e.byteStart=e.start*bytes;
  for(let i=0;i<(offset===512?3:1);i++){
   const row=B.addInstance(k);B.setMatrixAt(row,origin);
   B.getBoundingSphereAt(k,box);
   B.fl.s.set([...box.center.toArray(),box.radius],row*4);
   B.fl.L[n-row-1]=row
  }
 };
 tiles.forEach((size,k)=>add(size,64*k));add(6,512);
 const all=B.geometry.attributes.position.array;
 const order=bytes===1?null:(bytes===2?Uint16Array:Uint32Array).from({length:MAX},(_,i)=>MAX-i-1);
 if(order){
  const o=all.slice();
  for(let j=0;j<MAX;j++)for(let a=0;a<3;a++)all[order[j]*3+a]=o[j*3+a];
  B.geometry.setIndex(new THREE.BufferAttribute(order,1))
 }
 const before=B.geometry.index?.array?.slice();
 kitRuns(B,tiles.length);
 assert.deepEqual(B.geometry.index?.array,before);
 assert.equal(B._maxInstanceCount,n);
 const texture=B._indirectTexture,im=texture.image;
 assert.equal(im.data.length,im.width*im.height);
 assert(im.data.length>=B._multiDrawStarts.length);
 assert.strictEqual(B.fl.main,B._multiDrawCounts);
 const original=all.slice();
 const visits=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15];
 for(const pass of visits){
  const from=pass%5;
  // A whole model behind a wall stays out. Alternating visibility is
  // the worst possible command count for each built-in square.
  const panels=pass&8?{hidden:(x,y,z,r)=>x-r>300}:null;
  test=(x,y,z,w,h,d)=>pass<2?false:pass===2?true:!!(pass&(1<<(Math.round(x)&3)));
  const expected=[];
  for(let p=from;p<n;p++){
   const i=B.fl.L[p],e=B._geometryInfo[B._instanceInfo[i].geometryIndex],s=B.fl.s,k=i*4;
   if(panels&&panels.hidden(s[k],s[k+1],s[k+2],s[k+3]+.6))continue;
   for(let j=0;j<e.count;j+=3){
    const t=e.start+j,x=all[(order?order[t]:t)*3];
    if(e.runs&&(test(x)||panels&&panels.hidden(x,0,0,.6))){skipped++;continue}
    expected.push(i,t);used++
   }
  }
  const compact=()=>{
   kitVisible(B,from,panels);
   assert(B._multiDrawCount<=B._multiDrawStarts.length);
   const actual=[];
   for(let j=0;j<B._multiDrawCount;j++){
    const i=im.data[j],start=B._multiDrawStarts[j]/bytes,len=B._multiDrawCounts[j];
    assert.equal(start%3,0);assert(len>0&&len%3===0);
    for(let k=0;k<len;k+=3)actual.push(i,start+k)
   }
   assert.deepEqual(actual,expected);
   assert.equal(B.layers.mask,B._multiDrawCount||!B.fl.up?1:0);
   assert.equal(B.castShadow,false);assert.equal(B.fl.ns,0)
  };
  const v0=texture.version;
  compact();
  const v1=texture.version;
  if(v0!==v1)changes++;
  B.fl.up=1;compact();assert.equal(texture.version,v1);refreshed++;
 }
 assert.deepEqual(all,original)
}
assert(skipped>20000&&used>30000&&changes>=15);
console.log('Furniture commands matched for',used,'triangles with',skipped,'hidden.',refreshed,'repeats avoided a second ID upload.');
