// Use real decal packing, buffers and tree positions, with a small sloping
// street. Verify both halves of the ground material layout.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=n=>readFileSync(new URL(n,import.meta.url),'utf8');
const THREE=Function(read('../../data/renderer.js')+';return WPRenderer')();
const {T}=Function('window',read('../../data/data.js')+';return window.WEMBLEY')({});
const src=read('../src/16b_street.js');
const market=read('../src/14_trees.js').match(/const inMarketSquare=[^;]+;/)[0];
const text=read('../src/16b_footprints.js')+'\n'+market+'\n'+
 src.slice(src.indexOf('class Tiles'),src.indexOf('const CELL='))+
 src.slice(src.indexOf('function decal('),src.indexOf('// where double yellows'));
const ground=(x,n)=>.016*x-.025*n,level=(x,n)=>x>0?.12:0;
const rig={
 THREE,hG:ground,hT:ground,PAVE_H:level,hash:()=>.74,MAST_R:.185,
 AREA:{gone:()=>false},ZONE:{at:(x,n,f)=>f()},scene:new THREE.Scene(),GCH:[],
 CELL:{treeBed:[.001,.875,.123,.999]},lerp:THREE.MathUtils.lerp,
 PITEMS:[['groveSeat',5,430,.31,ground(5,430)+.12,1.15],
  ['cbench',5,434,0,ground(5,434)+5,1],['cover',5,430,0,ground(5,430)+.12,1],
  ['bollard',6,432,0,ground(6,432)+.12,1],['bin',7,432,0,0,0]],
 TREES:[[-60,310,9,34]],MASTS:[[-20,391,ground(-20,391)]],HVM:[[-5.09,297]]
};
const {feet,pits,draw,dt,stone}=Function(...Object.keys(rig),text+
 'return {feet:markFeet,pits:marketPits,draw:decal,dt:DT,stone:marketStone}')(...Object.values(rig));
let shadows=[];
feet((...a)=>shadows.push(a));
assert.equal(shadows.length,4); // no marks below upstairs seating, covers or raised trees
const first=shadows[0];
assert.equal(first[9],.12);
assert.deepEqual(first[6],[.55*1.15*.5,2.65*1.15*.5,.37]);
assert(shadows[1][6][0]<0&&shadows[2][6][0]<0);
assert.equal(shadows[3][6][0],1.45/2);
const same=(a,b)=>assert(Math.abs(a-b)<.00004,a+' vs '+b);
draw(...first);
draw('solid',5,430,0,.13,4);
assert.equal(dt.m.size,1);
dt.mesh(new THREE.MeshBasicMaterial(),430,2);
assert.equal(rig.scene.children.length,1);
const mesh=rig.scene.children[0];
const {position:p,uv:t,aC:c}=mesh.geometry.attributes;
const {fromHalfFloat:decode}=THREE.DataUtils;
let footprint=0;
for(let i=0;i<p.count;i++){
 const x=p.getX(i),n=-p.getZ(i),u=t.getX(i)-4,v=t.getY(i)-4;
 const a=decode(c.array[i*4+3]);
 if(a>=-5){assert.equal(a,decode(THREE.DataUtils.toHalfFloat(.065)));continue}
 footprint++;
 same(x,5+v*Math.cos(.31)+u*Math.sin(.31));
 same(n,430+v*Math.sin(.31)-u*Math.cos(.31));
 same(p.getY(i),ground(x,n)+.12+.013);
 const h=-a-5;
 assert(Math.abs(h-.24*1.15)<.004&&h>0);
 const d=Math.hypot(Math.max(0,Math.abs(u)-decode(c.array[i*4])),
  Math.max(0,Math.abs(v)-decode(c.array[i*4+1])));
 if(Math.abs(u)>.49*first[4]||Math.abs(v)>.49*first[5])assert(d>=2.32*h);
}
assert(footprint>0&&footprint<p.count);
for(const j of mesh.geometry.index.array)assert(j<p.count);
for(let i=0;i<T.length;i+=3)rig.TREES.push(T.slice(i,i+3));
const sites=[];pits((...a)=>sites.push(a));
assert.equal(sites.length,19);
assert(sites.every(q=>q[0]==='treeBed'&&q[5]===1.55));
const sample=()=>{
 let b;
 stone({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData:im=>b=im.data});
 return b
};
const grit=sample();assert.equal(grit.length,256*256*4);assert.deepEqual(grit,sample());
for(let i=3;i<grit.length;i+=4)assert.equal(grit[i],255);
console.log('19 pits, raised deck excluded, round and rectangular shadows,',footprint,'shared corners. Height, orientation, falloff and sheet verified.');
