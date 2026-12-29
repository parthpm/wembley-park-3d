// Use the shipped vehicle meshes, renderer and worker function. Run with
// node source/tests/car_levels.mjs. No browser or unpacked models required.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {inflateSync} from 'node:zlib';

const testImages=process.argv.includes('--project');
const project=testImages?(await import('./car_project.mjs')).project:null;
const images=new Map();
const get=path=>readFileSync(new URL('../../'+path,import.meta.url),'utf8');
const THREE=Function(get('data/renderer.js')+';return WPRenderer')();
const models=Function('window',get('data/cars.js')+';return window.WCARS')({});
const fleet=get('source/src/15a_fleet.js');
const body=fleet.slice(fleet.indexOf('carGeo=(d,b)=>'),fleet.indexOf('/* bodies and wheels')).trim().slice(0,-1);
const load=Function('THREE','C','const '+body+';return carGeo')(THREE,THREE.Color);
const src=get('source/src/01f_fewer_corners.js');
const thin=Function(src.slice(src.indexOf('const thinLists='),src.indexOf('if(THIN.on)'))+';return thinLists')();
const one=Function('const '+src.slice(src.indexOf(' one='),src.indexOf('/* asked for at the first draw')).trim().slice(0,-1)+';return one')();
const at=[12,25,50,100,200,400,800],sums=at.map(m=>({m,faces:0,lamps:0}));
assert.equal(models.length,12);
for(const d of models){
 const g=load(d.lod,inflateSync(Buffer.from(d.lod.z,'base64'))),a=g.attributes,I=g.index.array;
 g.computeBoundingSphere();
 const K=one(a.aK,true);
 assert.deepEqual(K,Float32Array.from(K,(_,i)=>a.aK.getW(i)),d.k+' part');
 assert.deepEqual(one(a.aK,false),Float32Array.from(K,(_,i)=>a.aK.getX(i)),d.k+' default');
 const lists=thin(a.position.array,I,a.normal.array,K,g.boundingSphere.radius,at,1.3/1215,.6,true);
 let last=I.length;
 for(const r of sums){
  const J=lists.filter(q=>q[0]<=r.m).at(-1)?.[1]||I;
  assert.ok(J.length<=last,d.k+' levels do not increase');
  if(testImages&&r.m>=50){
   if(!images.has(r.m))images.set(r.m,{m:r.m,union:0,overlap:0,change:0,lit:0,retained:0});
   project(a.position.array,K,I,J,images.get(r.m));
  }
  last=J.length;
  r.faces+=J.length/3;
  for(let j=0;j<J.length;j+=3){
   const k=K[J[j]];
   assert.ok(Number.isInteger(k)&&k>=0&&k<=8);
   assert.equal(k,K[J[j+1]],d.k+' at '+r.m+'m');
   assert.equal(k,K[J[j+2]],d.k+' at '+r.m+'m');
   if(k===3||k===4||k===6||k===8)r.lamps++;
  }
 }
}
console.table(sums);
// Lamp index lists include a handful of degenerate source triangles.
// Check the actual levels used when driving past and along a street.
for(const r of sums){
 if(r.m<=200)assert.ok(r.lamps>=4000,'dropped a lamp at '+r.m+'m');
 else assert.ok(r.lamps>=900,'too few lamp faces at '+r.m+'m');
}
assert.ok(sums.slice(2).reduce((n,row)=>n+row.faces,0)<=102000,'combined far mesh budget');
assert.ok(sums[5].faces<=10000,'400 m mesh budget');

if(testImages)console.table([...images.values()].map(q=>({
 metres:q.m,coverage:(100*q.overlap/q.union).toFixed(2)+'%',
 materialChanges:(100*q.change/q.overlap).toFixed(2)+'%',
 lampsRetained:(100*q.retained/q.lit).toFixed(2)+'%'
})));
