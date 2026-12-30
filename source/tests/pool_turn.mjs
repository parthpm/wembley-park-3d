// Orbit the bundled street survey with and without reusable obstruction
// results. Check cell lists and plant rows through a new skyline, moving
// shadows, terrain openings, range changes, cuts and changed lenses.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const src=f=>read('../src/'+f+'.js');
const THREE=Function(read('../../data/renderer.js')+';return WPRenderer')();
const D=Function('window',read('../../data/data.js')+';return window.WEMBLEY')({});
const plants=[];
for(let i=0;i<D.T.length;i+=3){
 const x=D.T[i],n=D.T[i+1],h=D.T[i+2];
 plants.push({x,n,h,y:Math.sin(.01*n)*5+4,w:.93*h,r:.5,c:[.8,1,.9],s:.02*i,v:i%19})
}
const draw=src('00g_draw'),trees=src('14_trees'),mem=src('00c_memory');
const make=Function('THREE','cam','OCC','CUT',`
 const V3=THREE.Vector3,GROVES=[],scene=new THREE.Scene(),Q=new URLSearchParams('notile');
 const sun={shadow:{camera:{right:75}}},WHITEI=null,stillSee=()=>{},KEPT={on:true};
 const hyp2=(x,z)=>Math.sqrt(x*x+z*z);
 ${draw.slice(draw.indexOf('const SHB='))}
 ${mem.slice(mem.indexOf('const sendNew'),mem.indexOf('const LEAN='))}
 ${src('18b_tiles')}
 ${trees.slice(trees.indexOf('const GROVE_SH='),trees.indexOf('{const NO=mobile?'))}
 return {Grove,KEPT,pool,POOLS,cullTiles,SHB}
`);
function world(reuse){
 const cam=new THREE.PerspectiveCamera(63,1.7,.12,5000);
 let generation=1,edge=60,gate=140,roof=-115,shown=true,calls=0,checks=0;
 const panels={version:1,hidden(x,y,z,w,h,l){calls++;return x+w< -gate&&z+l< -370}};
 const OCC={n:1,e:new THREE.Vector3(),set(p){this.e.copy(p)},
  get version(){return reuse?generation:undefined},
  hid(x,y,z,r){checks++;return x-r>edge&&z-r> -260},
  sky:{hidden(x,y,z,w){return x+w<roof&&z> -150}}
 };
 const o=make(THREE,cam,OCC,{screen:()=>shown?panels:null});
 const mesh=new THREE.InstancedMesh(new THREE.BoxGeometry(2,4,1),new THREE.MeshStandardMaterial(),plants.length);
 mesh.userData.x='slab';mesh.castShadow=true;
 const M=new THREE.Matrix4();
 plants.forEach(({x,n,y},i)=>mesh.setMatrixAt(i,M.makeTranslation(x,y,-n)));
 o.pool(mesh,28,770);
 const p=o.POOLS[0];p.near.castShadow=false;
 const levels=[[0,0,26,4],[26,4,92,9],[92,9,260,20],[260,20,4000,1]].map(([d0,b0,d1,b1])=>({
  d0,b0,d1,b1,sh:false,parts:[[new THREE.BufferGeometry(),new THREE.MeshStandardMaterial()]]
 }));
 const g=new o.Grove(plants,levels);
 assert(p.cells.length>128&&g.cells.length>128);
 let blocked=0,walls=0;
 const tick=f=>{
  cam.position.set(f<155?-13:f<170?-13.001:45,3,f<170?-550:-380);
  const a=f%48*Math.PI/24;
  cam.rotation.set(.07*Math.sin(a),a,0,'YXZ');
  if(f===105){gate=15;panels.version++}
  if(f===112){edge=-50;roof=80;generation++}
  if(f===119||f===134)shown=!shown;
  if(f===124||f===139){cam.aspect=f===124?.75:1.7;cam.updateProjectionMatrix()}
  if(f===127||f===135){p.maxD=f===127?120:770;p.minD=f===127?30:0}
  if(f===132||f===148){p.near.castShadow=f===132;o.KEPT.on=f!==132}
  if(f===144||f===151){OCC.n=f===144?0:1;generation++}
  Object.assign(o.SHB,{x:-13,y:3,z:-550,a:1,e:.74,f:.65,r:35+f%61});
  calls=checks=0;o.cullTiles();
  if(f>=56&&f<104){walls+=calls;blocked+=checks}
  g.update(cam.position,cam.quaternion);
  for(const m of [p.near,p.far])m.instanceMatrix.clearUpdateRanges();
  for(const l of levels)for(const a of [l.ms[0].instanceMatrix,l.ms[0].instanceColor,l.v])a.clearUpdateRanges()
 };
 return {p,levels,tick,counts:()=>({walls,blocked})}
}
const control=world(false),fast=world(true);
let count=0,rows=0;
for(let frame=0;frame<190;frame++){
 control.tick(frame);fast.tick(frame);
 const a=control.p,b=fast.p;
 assert.equal(b.h,a.h);assert.equal(b.parts.total,a.parts.total);
 for(let j=0;j<a.h;j++)assert.equal(b.vis[j],a.vis[j]);
 for(let j=0;j<a.parts.total;j++)assert.equal(b.parts.coarse[j],a.parts.coarse[j]);
 for(const name of ['near','far'])assert.equal(b[name].count,a[name].count);
 count+=a.h/2;
 for(let k=0;k<control.levels.length;k++){
  const l=control.levels[k],m=fast.levels[k];
  assert.equal(m.c,l.c);
  for(let j=0;j<l.c;j++){assert.equal(m.row[j],l.row[j]);assert.equal(m.fade[j],l.fade[j]);rows++}
 }
}
const before=control.counts(),after=fast.counts();
assert(count>10000&&rows>10000);
assert(before.walls>1000&&after.walls<before.walls*.1);
assert(before.blocked>1000&&after.blocked<before.blocked*.1);
console.log(count,'selected groups and',rows,'plant rows matched. Repeat sweep queries',before,after);
