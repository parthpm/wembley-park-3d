// A driver can still be drawing the street while the cover is requested.
// Check the signalled readback and loss paths without sleeping.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const loop=readFileSync(new URL('../src/21_loop.js',import.meta.url),'utf8');
const i=loop.indexOf('function collectDoor('),j=loop.indexOf('function doorPic()',i);
assert(i>=0&&j>i);
const eligible=runInNewContext(loop.slice(i,j)+'\nordinaryDoor');
for(const s of ['','?v=da536ab9d833ed','?v=1802100455000'])assert(eligible(s));
for(const s of ['?shot','?full','?v=1234567&lite','?v=quick','?eco'])assert(!eligible(s));
for(const scenario of ['late','ready','odd','even','timeout','failed','lost','stopped','no-fence','no-data']){
 const queue=[],gone=[];
 let now=0,state=0,bound=null,accepted=null;
 const HAND={lost:false};
 class Picture{constructor(data,w,h){this.data=data;this.w=w;this.h=h}}
 const collect=runInNewContext(loop.slice(i,j)+'\ncollectDoor',{
  setTimeout:f=>queue.push(f),performance:{now:()=>now},ImageData:Picture,HAND
 });
 const h=scenario==='even'?4:3,w=7,N=w*h*4;
 const pixel=Uint8Array.from({length:N},(_,i)=>Math.floor(i/(w*4))*55+i);
 const gl={
  createBuffer:()=>12,bindBuffer:(target,x)=>{bound=x},bufferData:(_,n)=>assert.equal(n,N),
  readPixels:(x,y,W,H,fmt,type,dst)=>{assert.equal(bound,12);assert.deepEqual([x,y,W,H,dst],[0,0,w,h,0])},
  fenceSync:()=>scenario==='no-fence'?null:14,flush(){},isContextLost:()=>scenario==='lost',
  WAIT_FAILED:4,TIMEOUT_EXPIRED:5,clientWaitSync:(q,flags,n)=>{
   assert.deepEqual([q,flags,n],[14,0,0]);
   if(scenario==='failed')return 4;
   return ++state>1||scenario==='ready'||scenario==='late'?9:5
  },
  getBufferSubData:(target,offset,a)=>{
   if(scenario==='no-data')throw Error('unavailable');
   assert.equal(bound,12);a.set(pixel)
  },
  deleteSync:q=>gone.push(q),deleteBuffer:b=>gone.push(b)
 };
 collect(gl,w,h,a=>{accepted=a});
 assert.equal(bound,null);assert.equal(accepted,null);
 if(scenario==='stopped')HAND.lost=true;
 while(queue.length){now+=scenario==='timeout'||scenario==='late'?16000:80;queue.shift()();assert.equal(bound,null)}
 if(['late','ready','odd','even'].includes(scenario)){
  assert.deepEqual([accepted.w,accepted.h],[w,h]);
  for(let y=0;y<h;y++)for(let p=0;p<w*4;p++)assert.equal(accepted.data[y*w*4+p],pixel[(h-1-y)*w*4+p])
 }else assert.equal(accepted,null);
 assert.deepEqual(gone,scenario==='lost'||scenario==='stopped'?[]:scenario==='no-fence'?[12]:[14,12])
}
console.log('Door readback, orientation, timeouts and context loss passed');
