// Build both forms of the stands with the shipped renderer and no WebGL.
// Compare every triangle and attribute, including after a phone visits twice.
// Also check how the distant city is split into its 900 m squares.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const src=f=>read('../src/'+f+'.js');
const THREE=Function(read('../../data/renderer.js')+';return WPRenderer')();
function part(s,a,b){
 const i=s.indexOf(a),j=b?s.indexOf(b,i):s.length;
 assert(i>=0&&j>i,'Missing '+a+' to '+b);
 return s.slice(i,j)
}
const grow=part(src('00b_stage'),'class Grow');
const bowl=src('06b_bowl_detail');
const make=Function('THREE','LITE','keep',`
 const LEAN={keep};
 const scene={children:[]},BOWL=new THREE.Group(),PIT=14.4,lerp=(a,b,t)=>a+(b-a)*t;
 ${grow}
 ${part(bowl,'const bRing=',' const uSt=')}
 const m=new THREE.MeshBasicMaterial(),me=new THREE.Mesh(new THREE.BufferGeometry(),m);
 let clock=0;const performance={now:()=>clock+=10};
 ${part(bowl,' if(LITE){me.visible=',' /* nobody at the start')}
 for(const _ of lay()){}
 const desk=on?shape():null;
 return {desk,BOWLT,BOWL,SG,colors:new Float32Array(standColors.flat()),plan:BSEAT,seats:()=>BSEAT,empty:()=>BSEAT=new Float32Array(0)}
 }
`);
function same(a,b){
 assert.equal(a.constructor,b.constructor);
 assert.equal(a.buffer.byteLength,a.byteLength,'The upload should release the whole buffer');
 const bytes=v=>Buffer.from(v.buffer,v.byteOffset,v.byteLength);
 assert(bytes(a).equals(bytes(b)))
}
const ref=make(THREE,0),g=ref.desk;
assert.equal(g.attributes.position.count,525376);
for(const a of Object.values({...g.attributes,index:g.index}))assert.equal(a.array.buffer.byteLength,a.array.byteLength);
assert.equal(ref.plan.length/7,59768);
assert.equal(ref.SG.length,128);
// Kept scene exports use the original float attributes. Decode every
// packed vertex and compare against the same stand prepared for export.
{
 const out=make(THREE,0,true).desk,colors=ref.colors;
 const {color:c,aS2:k}=g.attributes,n=c.count;
 assert.equal(c.itemSize,4);assert.equal(c.normalized,false);
 assert.equal(k.itemSize,2);assert.ok(c.array instanceof Uint8Array);
 const rgb=new Float32Array(3*n),labels=new Float32Array(4*n);
 for(let i=0;i<n;i++){
  const j=i*4,slot=c.array[j]*3;
  rgb[i*3]=colors[slot];rgb[i*3+1]=colors[slot+1];rgb[i*3+2]=colors[slot+2];
  labels[j]=k.array[i*2];labels[j+1]=k.array[i*2+1];
  labels[j+2]=c.array[j+1];labels[j+3]=c.array[j+2]-128;
  assert.equal(c.array[j+3],1)
 }
 same(rgb,out.attributes.color.array);same(labels,out.attributes.aS2.array);
 same(out.attributes.position.array,g.attributes.position.array);
 same(out.attributes.normal.array,g.attributes.normal.array);
 same(out.index.array,g.index.array)
}
const normals=new THREE.BufferGeometry();
normals.setAttribute('position',g.attributes.position);
normals.setIndex(g.index);normals.computeVertexNormals();
same(normals.attributes.normal.array,g.attributes.normal.array);
for(const lite of [1,2]){
 const {BOWLT,BOWL,plan,SG,seats,empty}=make(THREE,lite);
 assert.equal(BOWL.children.length,0);
 same(plan,ref.plan);
 empty(); // 17d_b_crowd has taken its own copy
 const here={x:0,y:50,z:0},far={x:0,y:20,z:-900};
 for(const rush of [false,true]){
  let steps=0;
  do{BOWLT.near(here,rush,!rush);assert(++steps<2000)}while(BOWLT.busy);
  if(rush)assert.equal(steps,1);else assert(steps>1);
  assert.deepEqual(SG,ref.SG);assert.deepEqual(BOWLT.mouths,ref.BOWLT.mouths);
  assert.equal(seats().length,0);
  assert.equal(BOWL.children.length,11);
  let v=0,i=0;
  for(const {geometry:h} of BOWL.children){
   for(const [k,a] of Object.entries(g.attributes)){
    const p=h.attributes[k].array,start=v*a.itemSize;
    same(p,a.array.subarray(start,start+p.length))
   }
   for(const ix of h.index.array)assert.equal(ix+v,g.index.array[i++]);
   v+=h.attributes.position.count
  }
  assert.equal(v,g.attributes.position.count);assert.equal(i,g.index.count);
  BOWLT.near(far,false,false);assert.equal(BOWL.children.length,0)
 }
}
console.log('Stands, desktop and both phone tiers. Every vertex, normal, colour, label, gate and seat matches through two visits.');
const far=src('04b_far');
const W=Function('const window={};'+read('../../data/far.js')+';return window.WEMBLEY_FAR')();
const {B,GD}=await Function('W',`return (async()=>{
 ${part(src('00a_town'),'const NUMS=','if(D.z)')}
 ${part(far,'const farList=','{const W=window.WEMBLEY_FAR')}
 const get=await NUMS(W.z),B=farList(get,6,true);
 farList(get,2);farTrees(get(),get(),get());get();get();
 return {B,GD:new Uint8Array(Int16Array.from(get()).buffer)}
})()`)(W);
const cities=Function('THREE','B','GD',`
 const scene=new THREE.Scene(),fm=new THREE.MeshBasicMaterial(),lerp=(a,b,t)=>a+(b-a)*t;
 ${part(src('00_imports'),'const hash=','\n')}
 ${grow}
 ${part(far,'const nums=','/* the lists of houses')}
 ${part(far,' // buildings. aW =',' const fm=patch(')}
 ${part(far,' for(const tile of squares.tiles.values())',' for(let i=0;i<RD.length;')}
 return {meshes:scene.children,units:FARU.length}
`)(THREE,B,GD);
assert.equal(cities.units,68295);assert.equal(cities.meshes.length,64);
let vertices=0,indices=0;
const squares=new Set();
for(const {geometry:g}of cities.meshes){
 const p=g.attributes.position,n=p.count,ix=g.index.array,used=new Uint8Array(n);
 let square;
 for(const k of ['normal','aW','aK'])assert.equal(g.attributes[k].count,n);
 for(let i=0;i<ix.length;i++){
  const j=ix[i];assert(j<n);used[j]=1;
  if(i%3)continue;
  const x=p.getX(j),z=p.getZ(j);
  // An exact point on a tile edge can round either way in Float32.
  if([x,z].some(v=>Math.abs(v-900*Math.round(v/900))<.001))continue;
  const key=Math.floor(x/900)*4096+Math.floor(z/900);
  if(square===undefined)square=key;
  else assert.equal(key,square)
 }
 assert(!used.includes(0));squares.add(square);vertices+=n;indices+=ix.length
}
assert.equal(squares.size,64);assert.equal(vertices,772844);assert.equal(indices,1192002);
console.log('London. All '+cities.units+' homes, '+vertices+' corners and '+indices/3+' triangles accounted for in '+squares.size+' squares.');
