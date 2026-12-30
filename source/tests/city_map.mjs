// Exercise the reflection map with trees, competing walls, sloping ground
// and a partial last strip. The image is an exact half-float table.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const THREE=Function(read('../../data/renderer.js')+';return WPRenderer')();
const body=read('../src/18a_citymap.js');
const map=Function('args','return (async()=>{const {U,GW,GH,TR,HMAX,hT,D,WALLS,THREE,SLO,LEAN,renderer,breathe,frames,gone}=args;'+body+';return U.uH.value})()');
const W=521,H=533,GW=W,GH=H,TR={x0:-220,n0:377},HMAX=130;
const hT=(x,n)=>2.375+x*.013+n*.004;
const D={T:[]},WALLS=[];
for(let i=0;i<360;i++)D.T.push((i*31%568)-234,390-(i*71%577),3+(i*7%76));
for(let i=0;i<890;i++){
 const x=i*71%560-230,n=390-(i*33%575);
 WALLS.push([x,n,x+(i*7%11)-5,n+(i*3%15)-7,4,i%11===0?5:4+(i*53%56),{gf:i%5}])
}
WALLS.push([1,2,222,2,0,40,{gf:1}],[1,2,222,2,0,40,{gf:6}]);
const run=async(on,keep)=>{
 const rows=[],data=new Uint16Array(W*H*4);
 const g={getImageData(x,y,w,h){
  assert.equal(w,W);assert.equal(x,0);
  const data=new Uint8ClampedArray(w*h*4);
  for(let j=0,p=0;j<h;j++)for(let i=0;i<w;i++,p+=4)data[p]=((j+y)*59+i*33)%200;
  return {data}
 }};
 const cv={width:W,height:H,getContext:()=>g};
 let disposed=0,bound=false,sends=0;
 const U={uH:{value:{image:cv,dispose(){disposed++}}}};
 const gl={pixelStorei(){},texSubImage2D(k,l,x,y,w,h,f,z,d,p){
  assert.equal(bound,true);assert.equal(p,y*W*4);assert.equal(x,0);
  data.set(d.subarray(p,p+w*h*4),p);rows.push([y,h])
 }};
 const renderer={getContext:()=>gl,properties:{get:()=>({__webglTexture:{}})},initTexture(t){
  assert.equal(t.source.dataReady,false);sends++
 },state:{bindTexture(){bound=true},unbindTexture(){bound=false}}};
 const LEAN={keep,mb:0},seen=[];
 const gone=a=>{seen.push(a.byteLength);if(a.buffer.transfer)a.buffer.transfer(0)};
 const t=await map({U,GW,GH,TR,HMAX,hT,D,WALLS,THREE,SLO:{on},LEAN,renderer,breathe:async()=>{},frames:async()=>{},gone});
 assert.deepEqual([cv.width,cv.height,disposed,bound],[0,0,1,false]);
 assert.equal(t.type,THREE.HalfFloatType);assert.equal(t.format,THREE.RGBAFormat);
 if(on){
  assert.equal(sends,1);assert.equal(rows.length,2);
  assert.equal(rows[1][0]+rows[1][1],H);
  if(keep)assert.deepEqual(t.image.data,data);
  else assert.equal(t.image.data,null)
 }else data.set(t.image.data);
 let hash=0x811c9dc5;
 for(const n of data)hash=Math.imul(hash^n,0x01000193);
 assert.equal(hash>>>0,2498598833);
 if(on&&!keep)assert.equal(seen.at(-1),data.byteLength);
 return data
};
const direct=await run(false,false);
for(const keep of [false,true])assert.deepEqual(await run(true,keep),direct);
console.log('Reflection map matches the original half-float values across direct, staged and export uploads.');
