// Ground lookup tables serve the tyres, placements and small map. Every byte
// must survive replacing the drawing and its flat CPU copy with sparse tiles.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const code=(name,a,b)=>{
 const s=readFileSync(new URL('../src/'+name+'.js',import.meta.url),'utf8');
 const i=s.indexOf(a),j=s.indexOf(b,i);
 assert.ok(i>=0&&j>i);
 return s.slice(i,j)
};
const init=Function('cCls','cCls2','ImageData','LEAN','SOFTWARE','setTimeout','frames',
 'const window={READY:true};'+
 code('00c_memory','const thinAt=','/* A list that is written')+
 code('03_textures_ground','for(const c of[cCls,cCls2])','const finishSheets='));
class ImageData {
 constructor(w,h){this.width=w;this.height=h;this.data=new Uint8ClampedArray(w*h*4)}
}
function canvas(width,height){
 const data=new Uint8ClampedArray(width*height*4);
 const g={
  getImageData(x,y,w,h){
   const out=new ImageData(w,h);
   for(let j=0;j<h;j++)out.data.set(data.subarray(((y+j)*width+x)*4,((y+j)*width+x+w)*4),4*w*j);
   return out
  },
  fillRect(x,y,w,h){
   for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)for(let k=0;k<4;k++)data[(j*width+i)*4+k]=(i*11+j*3+k*99)&255
  }
 };
 g.fillRect(2,5,6,height-6);
 g.fillRect(8,7,width-8,1);
 return {getContext:()=>g,width,height,data}
}
for(const software of [false,true])for(const keep of [false,true]){
 let yields=0;
 const a=canvas(81,257),b=canvas(32,32);
 const pause=()=>{
  // The sheet may change after the first strip was read. No incomplete
  // snapshot should become the final lookup table.
  if(!yields++)a.getContext().fillRect(0,0,3,3)
 };
 init(a,b,ImageData,{keep},software,fn=>{pause();fn()},async()=>{assert.ok(!software);pause()});
 const draw=a.getContext(),before=draw.getImageData(0,0,a.width,a.height);
 assert.equal(before.data,a.table().d);
 draw.fillRect(68,254,13,3);
 await a.done();await b.done();
 if(keep){
  assert.equal(yields,0);
  assert.equal(a.table().d,before.data);
  continue
 }
 assert.ok(yields>=4);
 for(const c of [a,b]){
  const {w,h,d,at}=c.table();
  assert.equal(c.width,w);assert.equal(c.height,h);
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   const off=at(i,j);
   for(let k=0;k<4;k++)assert.equal(d[off+k],c.data[(j*w+i)*4+k])
  }
  assert.deepEqual(c.getContext().getImageData(0,0,w,h).data,c.data)
 }
}
console.log('Both ground sheets match byte for byte, including edge tiles, repaints and retained exports.');

// Road distances and pavement heights use the same generator with a
// scalar sample. Adjacent fractional heights must remain distinguishable.
const fold=Function(code('00c_memory','const thinAt=','/* A list that is written')+'return thin')();
for(const T of [Float32Array,Int16Array]){
 const w=121,h=97,x=new T(w*h).fill(7);
 for(let i=0;i<w;i++)x[(i*h)%x.length]=i/7-.875;
 const {at,d}=fold(x,w,h);
 for(let i=0;i<x.length;i++)assert.equal(d[at(i%w,i/w|0)],x[i]);
}
// More than 65,536 distinct blocks. The last one must keep its own index.
{
 const w=2056,h=2048,data=new Uint32Array(w*h);
 for(let y=0;y<h;y+=8)for(let x=0;x<w;x+=8)data[y*w+x]=1+y*w+x;
 const {at,d}=fold(new Uint8Array(data.buffer),w,h,4),pixels=new Uint32Array(d.buffer);
 for(let y=0;y<h;y+=8)for(let x=0;x<w;x+=8)assert.equal(pixels[at(x,y)>>2],data[y*w+x]);
}
console.log('Scalar and colour tables retain all indices and original sample precision.');
// Run changes can land on or next to a directory boundary. A detailed
// sheet where every pixel differs should keep its one original buffer.
for(const dense of [false,true]){
 const w=259,h=7,source=new Uint32Array(w*h);
 for(let i=0;i<source.length;i++)source[i]=dense?i:i%256<2?i^0x11223344:i>>>8;
 const {at,d}=fold(new Uint8Array(source.buffer),w,h,4);
 assert.equal(d.buffer===source.buffer,dense);
 const pixels=new Uint32Array(d.buffer);
 for(let i=0;i<source.length;i++)assert.equal(pixels[at(i%w,i/w|0)>>2],source[i]);
}
console.log('Run boundaries, the last incomplete group and the dense fallback are exact.');

// A bounded fill or a round-capped stroke only refreshes affected squares.
// A drawing outside that contract must restore the complete cache.
{
 const a=canvas(777,523),b=canvas(389,263),g=a.getContext(),read=g.getImageData;
 let pixels=0,id=true,during=null;
 const yieldNow=()=>{if(during){const f=during;during=null;f()}};
 g.getTransform=()=>({isIdentity:id});
 g.globalCompositeOperation='source-over';g.filter='none';
 g.getImageData=(x,y,w,h)=>{pixels+=w*h;return read(x,y,w,h)};
 init(a,b,ImageData,{keep:false},true,f=>{yieldNow();f()},async()=>{throw Error('unexpected frame wait')});
 const full=c=>c.getContext().getImageData(0,0,c.width,c.height);
 const prior=full(a),total=a.width*a.height;
 const check=kind=>{
  const im=full(a);
  assert.equal(im,prior);
  assert.deepEqual(im.data,a.data);
  if(kind==='partial')assert.ok(pixels>0&&pixels<total/2);
  else assert.equal(pixels,kind==='full'?total:0);
  pixels=0
 };
 pixels=0;
 a.paths(touch=>{
  touch(130,256,135,256,5);g.fillRect(125,251,15,10);
  touch(777,523,775,520);g.fillRect(775,520,2,3)
 });
 assert.deepEqual(g.getImageData(128,252,3,3),read(128,252,3,3));
 pixels=0;check('partial');
 a.paths(touch=>{touch(-100,-100,-40,-40);g.fillRect(1,1,0,0)});
 check('none');
 const one=()=>a.paths(touch=>{touch(511,410,489,413);g.fillRect(489,410,22,3)});
 one();g.fillRect(300,120,3,6);check('full');
 id=false;one();check('full');id=true;
 g.globalCompositeOperation='copy';one();check('full');g.globalCompositeOperation='source-over';
 g.filter='blur(5px)';one();check('full');g.filter='none';
 g.shadowOffsetX=3;one();check('full');g.shadowOffsetX=0;
 a.paths(touch=>{touch(NaN,0,1,10);g.fillRect(11,22,4,4)});
 check('full');
 one();
 during=()=>a.paths(touch=>{touch(92,11,95,16);g.fillRect(92,11,3,5)});
 await a.done();
 assert.equal(during,null);
 assert.deepEqual(full(a).data,a.data);
 // A reader may also request its first full copy during a staged read.
 during=()=>{assert.deepEqual(full(b).data,b.data)};
 await b.done();
 assert.equal(during,null);
 assert.deepEqual(full(b).data,b.data)
}
console.log('Dirty tile edges, off-sheet bounds, full fallbacks and concurrent reads match.');
// Ground dressing can still run while the regular sheets are discarded.
// Rail paint must become visible only after the old survey is released.
for(const whole of [false,true])for(const software of [false,true]){
 const a=canvas(521,291),b=canvas(32,64),g=a.getContext();
 g.getTransform=()=>({isIdentity:true});
 g.globalCompositeOperation='source-over';
 let waits=0,before;
 const compare=old=>{
  const G=a.table();
  for(let j=0;j<G.h;j++)for(let i=0;i<G.w;i++){
   const c=a.rgb(i,j,G),k=(j*G.w+i)*4;
   if(c[0]!==old[k]||c[1]!==old[k+1]||c[2]!==old[k+2])throw Error('placement changed at '+i+','+j)
  }
 };
 const observe=()=>{if(!(waits++))compare(before)};
 init(a,b,ImageData,{keep:false},software,f=>{observe();f()},async()=>observe());
 before=g.getImageData(0,0,a.width,a.height).data.slice();
 const changes=touch=>{
  for(const [x,y,w,h] of [[4,120,17,34],[126,129,257,4],[519,255,2,34],[134,41,9,7]]){
   touch(x,y,x+w,y+h);g.fillRect(x,y,w,h)
  }
 };
 if(whole)changes(()=>{});else a.paths(changes);
 a.hold();await a.done();compare(before);
 assert.deepEqual(g.getImageData(0,0,a.width,a.height).data,a.data);
 a.publish();compare(a.data);a.publish()
}
console.log('The placement survey survives sparse and whole refreshes until publication.');
