// node source/tests/people_ambient.mjs
// Every visibility sample belongs to a vertex in the original Rocketbox body.
// Repacked phone pictures, extra hair shells and either load order must not shift them.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {inflateSync} from 'node:zlib';

const read=f=>fs.readFileSync(f,'utf8'),src=read('source/src/17_people.js');
const {PK,pplAmbient}=Function(src.slice(src.indexOf('const PK={'),src.indexOf('const PD='))+
 'return {PK,pplAmbient}')();
const fine=read('source/src/17d_a_people_fine.js');
function install(AV,mobile,data,counts){
 const part=fine.slice(fine.indexOf('const applyAO='),fine.indexOf('const ambient='));
 Function('AV','mobile','pplAmbient','data','counts',part+'applyAO(data,counts)')(AV,mobile,pplAmbient,data,counts)
}
const game={};
function load(file){Function('window',read('data/'+file+'.js'))(game)}
load('people');load('peopleAO');
const {av}=game.WPPL,{counts,z}=game.WPPLAO,bytes=inflateSync(Buffer.from(z,'base64'));
assert.equal(counts.length,2*av.length);
const avatars=av.map(()=>({M:[],mid:false,fine:false}));
install(avatars,false,bytes,counts);
let n=0,necklines=0;
for(const [i,a] of av.entries())for(const l of [1,0]){
 const id=l?1:2,file='people'+id+'-'+i,asset=()=>game['WPPL'+id][i];
 load(file);
 const {m,z}=asset(),packed=Buffer.from(z,'base64').subarray(0,m[0]);
 if(l){
  load(file+'-p');
  assert.deepEqual(asset().m,m);
  assert(packed.equals(Buffer.from(asset().z,'base64').subarray(0,m[0])))
 }
 const mesh=PK.mesh(inflateSync(packed),m[1],m[2],true,!l),A=avatars[i];
 const count=m[1],array=new Float32Array(count+(l?0:3)),aC={array,count:array.length};
 const g={attributes:{aC},userData:{surfaceCount:count}};
 array.set(mesh.c);array.fill(5,count);
 A.M[l]={geometry:g};
 const w=A.ambient[l];
 assert.equal(w.length,count);
 pplAmbient(A,g,l);
 assert(aC.needsUpdate);
 let lit=0,shaded=0,seam=0,head=0;
 for(let j=0;j<count;j++){
  const material=Math.floor(array[j]),byte=Math.round((array[j]-material)*256);
  assert.equal(material,mesh.c[j]);
  assert.equal(byte,w[j]);assert((byte&7)<=5);
  if((byte&7)<2)lit++;
  if((byte&7)>2)shaded++;
  if((byte>>3)===31){if(material===1)seam++;if(material===3)head++}
  n++
 }
 assert(lit>0&&shaded>0,a.n+' lighting range');
 if(a.n!=='Female_Adult_06'){
  assert(seam>=4&&head>=4,a.n+' collar');
  necklines++
 }
 if(!l)assert(array.slice(count).every(x=>x===5));
 A[l?'mid':'fine']=true
}
assert.equal(n,bytes.length);
for(const mobile of [false,true]){
 for(const a of avatars)for(const m of a.M)m.geometry.attributes.aC.needsUpdate=false;
 install(avatars,mobile,bytes,counts);
 for(const a of avatars){
  assert(a.M[1].geometry.attributes.aC.needsUpdate);
  assert.equal(a.M[0].geometry.attributes.aC.needsUpdate,!mobile)
 }
}
console.log(n,'vertices,',necklines,'collars,',av.length,'phone meshes, either load order');
