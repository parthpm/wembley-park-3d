// The shipped renderer, no network request or separate version of Three.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const THREE=Function(read('../../data/renderer.js')+';return WPRenderer')();
const file=read('../src/04b_far.js');
const {indexCrown,pairs}=Function('THREE','mergeGeometries',
 file.slice(0,file.indexOf('await SLO.file'))+
 'return {indexCrown,pairs:'+file.split('for(const[g,x]of')[1].split('){const m=new THREE.InstancedMesh(indexCrown')[0]+'}')(THREE,THREE.mergeGeometries);
for(const [g,name]of pairs){
 const compact=indexCrown(g);
 const count=compact.attributes.position.count;
 assert.equal(count,name==='far'?36:6);
 assert.equal(compact.index.count,g.attributes.position.count);
 const copy=compact.toNonIndexed();
 for(const k of ['position','normal']){
  const src=g.attributes[k].array;
  copy.attributes[k].array.forEach((v,i)=>assert(v===src[i],k+' '+i))
 }
 console.log(name,g.attributes.position.count,'to',count,'vertices, every triangle and normal unchanged')
}
