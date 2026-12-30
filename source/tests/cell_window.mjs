// Check the moving shortlist against every original sphere and every
// planted centre. Use the street survey, a moving view, an asymmetric
// projection and camera cuts. No renderer or graphics driver required.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const src=f=>read('../src/'+f+'.js');
const THREE=Function(read('../../data/renderer.js')+';return WPRenderer')();
const D=Function('window',read('../../data/data.js')+';return window.WEMBLEY')({});
const trees=src('14_trees'),draw=src('00g_draw'),memory=src('00c_memory');
const cam=new THREE.PerspectiveCamera(58,16/9,.12,9000);
const {Grove,KEPT,camSees,cullTiles,cellWindow,SHB}=Function('THREE','cam',`
 const V3=THREE.Vector3,GROVES=[],Q=new URLSearchParams('notile');
 const scene=new THREE.Scene(),OCC={n:0,e:new V3(),set(){}},KEPT={on:true};
 const hyp2=(x,z)=>Math.sqrt(x*x+z*z),sun={shadow:{camera:{right:75}}},stillSee=()=>{};
 ${draw.slice(draw.indexOf('const SHB='))}
 ${memory.slice(memory.indexOf('const sendNew'),memory.indexOf('const LEAN='))}
 ${src('18b_tiles')}
 ${trees.slice(trees.indexOf('const GROVE_SH='),trees.indexOf('{const NO=mobile?'))}
 return {Grove,KEPT,camSees,cullTiles,cellWindow,SHB}
`)(THREE,cam);
const plants=[];
for(let i=0;i<D.T.length;i+=3){
 const x=D.T[i],n=D.T[i+1],h=D.T[i+2];
 plants.push({x,n,h,y:Math.sin(.01*n)*5+4,w:.93*h,r:.5,c:[.8,1,.9],s:.02*i,v:i%19})
}
const levels=[[0,0,26,4],[26,4,92,9],[92,9,260,20],[260,20,4000,1]].map(([d0,b0,d1,b1])=>({
 d0,b0,d1,b1,sh:false,parts:[0,1].map(()=>[new THREE.BufferGeometry(),new THREE.MeshStandardMaterial()])
}));
const grove=new Grove(plants,levels);
let id=0;
for(const l of levels){
 assert.equal(l.ms[0].instanceColor.count,plants.length);
 assert.equal(l.ms[0].instanceMatrix.count,l.row.length);
 assert.equal(l.v.count,l.row.length);
 assert.strictEqual(l.ms[0].instanceMatrix,l.ms[1].instanceMatrix);
 assert.strictEqual(l.ms[0].instanceColor,l.ms[1].instanceColor);
 if(l.row.length<plants.length)id++
}
assert(id>=2);
const rows=levels.map(()=>[]),eye=cam.position,owner={};
const cells=grove.cells,flat=Float64Array.from(cells.flatMap(c=>[c.x,c.y,c.z,c.r]));
let checked=0,reused=0,shortened=0,cuts=0;
for(let frame=0;frame<168;frame++){
 const j=frame%28;
 KEPT.on=frame<84;levels[0].only=frame%7<4?16:undefined;
 if(j===0){
  cam.fov=47+frame/6;cam.aspect=frame%56?9/16:16/9;
  cam.updateProjectionMatrix();cam.projectionMatrix.elements[8]=.07
 }
 eye.set(-13+.021*frame,3+.1*Math.sin(frame*.2),-596+frame*.73);
 cam.rotation.set(-.1+Math.sin(frame*.02)*.2,.012*j+.4*(frame-j),0,'YXZ');
 SHB.r=75+j;cullTiles();
 grove.update(eye,cam.quaternion);
 for(const row of rows)row.length=0;
 const low=frame%34<17?26:92,reach=frame<110?590:1200;
 const window=cellWindow(owner,flat,4,eye.x,eye.y,eye.z,reach,low);
 if(!window)cuts++;
 else{
  if(window.z!==eye.z)reused++;
  if(window.n<cells.length*.6)shortened++
 }
 let next=0;
 for(let i=0;i<cells.length;i++){
  const c=cells[i],x=c.x-eye.x,y=c.y-eye.y,z=c.z-eye.z,r=c.r;
  const d2=x*x+y*y+z*z,d=Math.sqrt(d2)-r;
  if(window){
   if(window.rows[next]===i&&next<window.n)next++;
   else assert(d<low||d>reach||!camSees(c.x,c.y,c.z,r+9))
  }
  if(d2>(4000+r)**2+1e-6||!camSees(c.x,c.y,c.z,r+(KEPT.on?1:d2<(70+r)**2?16:d2<(170+r)**2?6:1)))continue;
  for(const u of c.g){
   const t=plants[u],dx=t.x-eye.x,dy=t.y+t.h*.5-eye.y,dz=-t.n-eye.z,len=Math.sqrt(dx*dx+dy*dy+dz*dz);
   if(!camSees(t.x,t.y+t.h*.5,-t.n,t.h*.62+(KEPT.on?1:len<60?14:len<150?5:1)))continue;
   const first=t.v<levels[0].only?1:0;
   for(let k=first;k<levels.length;k++){
    const l=levels[k],d0=k===first?0:l.d0;
    if(len>=d0-l.b0&&len<l.d1)rows[k].push(u)
   }
  }
 }
 if(window)assert.equal(next,window.n);
 levels.forEach((l,k)=>{
  assert.equal(l.c,rows[k].length);
  for(let i=0;i<l.c;i++){assert.equal(l.row[i],rows[k][i]);checked++}
 })
}
assert(checked>5000&&reused>70&&shortened>50&&cuts>0);
console.log(checked,'plant rows in order,',reused,'moving views reused,',cuts,'cuts');
