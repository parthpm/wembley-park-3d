// Full-resolution surface uploads keep their order, CPU budget and bounded lifetime.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {setImmediate as settle} from 'node:timers/promises';
import {runInNewContext} from 'node:vm';

const renderer=readFileSync(new URL('../src/01_renderer.js',import.meta.url),'utf8');
const start=renderer.indexOf('async function sharpLayers(');
const helper=renderer.slice(start,renderer.indexOf("await tick('Laying the streets",start));
assert.ok(start>0&&helper.length>100);

for(const relief of [false,true])for(const how of ['normal','full','last','empty','stalled','closed','upload','decode','mipmap']){
 const released=[],requested=[],uploaded=[],waiting=[],turns=[];
 let open=0,peak=0,turn=0,mips=0,lost=how==='closed';
 const SLO={end:-1,on:how!=='full',stopped:()=>lost};
 const count=how==='empty'?0:how==='last'?1:12;
 const target={};
 const fn=runInNewContext(helper+'\nsharpLayers',{
  SLO,performance,
  bmp(i,sz){
   assert.equal(sz,relief?1024:undefined);
   requested.push(i);
   return new Promise((yes,no)=>{
    waiting.push(()=>{
     if(how==='decode'&&i===1){no(new Error('decode'));return}
     let live=true;
     open++;peak=Math.max(peak,open);
     yes({i,close(){assert.equal(live,true);live=false;open--;released.push(i)}})
    })
   })
  },
  async breathe(budget){assert.equal(budget,relief?5:4);turn++;if(how==='stalled'&&turn===2)lost=true},
  arrPut(texture,i,im){
   assert.equal(texture,target);assert.equal(i,im.i);
   if(how==='upload'&&i===1)throw new Error('upload');
   uploaded.push(i);turns.push(turn)
  },
  arrMip(texture){
   assert.equal(texture,target);mips++;
   if(how==='mipmap')throw new Error('mipmap')
  }
 });
 const numbers=Array.from({length:count},(_,i)=>i);
 const job=fn(target,numbers,relief?1024:undefined).catch(e=>e.message);
 while(waiting.length){
  // Resolve each second decode before the first.
  waiting.pop()();
  await settle()
 }
 const result=await job;
 await settle();
 assert.equal(open,0,how);
 assert.ok(peak<=2,how);
 assert.deepEqual(released.sort((a,b)=>a-b),requested.filter(i=>how!=='decode'||i!==1),how);
 if(['normal','full','last','empty'].includes(how)){
  assert.equal(result,true);assert.equal(mips,1);
  assert.deepEqual(uploaded,numbers);
  assert.deepEqual(turns,numbers.map(i=>SLO.on?i+1:0));
  assert.equal(turn,SLO.on?count+1:0)
 }else if(['closed','stalled'].includes(how)){
  assert.equal(result,false);assert.equal(mips,0);
  assert.deepEqual(uploaded,how==='closed'?[]:[0])
 }else{
  assert.equal(result,how);
  assert.deepEqual(uploaded,how==='mipmap'?numbers:[0])
 }
}
console.log('sharp layers: ordering, lifetime, failures, suspension and full mode passed');
