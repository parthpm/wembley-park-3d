// Node-only checks for request order and the lifetime of startup workers.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {setImmediate as tick} from 'node:timers/promises';

const read=f=>readFileSync(new URL('../src/'+f,import.meta.url),'utf8');
const source=read('00b_stage.js');
const extras=['data/life.js','data/relief.js','data/tex2.js','data/far.js'];
const gate=()=>{
 let release;
 return {wait:new Promise(resolve=>{release=()=>resolve(true)}),release}
};

for(const path of ['desktop','phone','lite','save','disk','stopped','return','full']){
 const files=gate(),sound=gate(),log=[];
 const LITE=path==='phone'?1:path==='lite'?2:0;
 const window={DOOR:path==='return',STOPPED:path==='stopped',ENT:{start:()=>log.push('intro')},hall:()=>log.push('crowd')};
 const KEEP={lean:path==='save',on:path!=='disk',first:['tex','rider','car-suv'],pick:f=>f,
  run(f){log.push(f);return f==='data/sound.js'?sound.wait:files.wait},
  ahead(f){log.push(f)}
 };
 const env={window,KEEP,LITE,mobile:LITE>0,performance,Q:new URLSearchParams(path),V3:class{},addEventListener(){}};
 runInNewContext(source+'\nSLO.hall=()=>window.hall()',env);
 await tick();
 const expected=['data/tex.js','data/rider.js'];
 assert.deepEqual(log,expected,path+' must wait for the first files');
 files.release();await tick();expected.push('intro');
 if(path!=='full')expected.push('data/sound.js');
 else expected.push(...extras);
 assert.deepEqual(log,expected,path+' must give the opening soundtrack priority');
 sound.release();await tick();
 if(path!=='full'&&path!=='return')expected.push('crowd');
 if(['desktop','return'].includes(path))expected.push(...extras);
 assert.deepEqual(log,expected,path+' should only prefetch the files the device will need');
}
// A hidden desktop has a timer to keep the build going, separate from
// the draw loop. Neither that timer nor a late pump may resume an upload
// on an empty graphics context.
for(const phase of ['active','start','flight','direct','phone']){
 const events=[],listeners={},HAND={lost:phase!=='active'};
 const window={PLAY:!['start','direct'].includes(phase),RIDE:phase==='direct',STOPPED:phase==='start'};
 const env={window,HAND,KEEP:{first:[],pick:f=>f,run:()=>new Promise(()=>{})},
  LITE:0,PHONE:phase==='phone',V3:class{},Q:new URLSearchParams(),performance,document:{hidden:true},
  addEventListener:(name,f)=>{listeners[name]=f},setTimeout:()=>events.push('timer')};
 const SLO=runInNewContext(source+';SLO',env);
 SLO.on=true;SLO.beat=()=>events.push('frame');
 SLO.go.push(()=>events.push('pending task'));
 listeners.visibilitychange();
 SLO.go.push(()=>events.push('later task'));
 SLO.pump(1);
 assert.deepEqual(events,phase==='active'?['frame','pending task','timer','later task']:[],phase);
}
// A priority shopfront that failed to warm must not stay hidden.
for(const ahead of [false,true]){
 const prefix=source.slice(source.indexOf('SLO.show=()=>'),source.indexOf('const rest=()=>'));
 const shown=[],errors=[];
 const q=['shop','other'].map((name,i)=>({parent:{},userData:{soon:i?0:2,show:()=>shown.push(name)}}));
 const SLO={q,swap:new Map(),on:true,ahead,show_:async()=>{throw Error('test failure')}};
 await runInNewContext(prefix+'\nSLO.show()',{SLO,LITE:0,console:{error:(name,e)=>errors.push(e.message)}});
 assert.deepEqual(shown,['shop','other']);
 assert.deepEqual(errors,['test failure']);
}
// A worker can finish before the next request arrives. Close the pool
// only after all four replies, even if the jobs finish out of order.
for(const path of ['all','fallback']){
 let closed=0;
 const replies=[];
 const window={HANDS:Array.from({length:3},()=>({
  postMessage([i]){replies[i]=()=>this.onmessage({data:[i,i?i:[]]})},
  terminate(){closed++}
 }))};
 const jobs=runInNewContext(read('00i_beside.js')+`
  ({start:()=>Promise.allSettled([
    SWIRLJ,beside(wearSheets,[],x=>x,1),beside(roadField,[],x=>x,2),beside(bodies,[],x=>x,1)
   ]),end:HAND_.end})`,{window,mobile:false});
 replies[0]();assert.equal(closed,0);
 const done=jobs.start();
 replies[2]();replies[1]();
 assert.equal(closed,0);
 if(path==='all')replies[3]();else jobs.end();
 assert.equal(closed,3);
 assert.equal(window.HANDS.length,0);
 const result=await done;
 assert.equal(result[3].status,path==='all'?'fulfilled':'rejected');
 if(path==='all')assert.equal(result[3].value,3);
 jobs.end();
 assert.equal(closed,3);
}
// The software driver still receives new programs ordered during a ride.
// A real device keeps its first draw in both phases.
{
 const early=read('01b_early.js');
 const want=early.slice(early.indexOf('PRE.want='),early.indexOf('PRE.shadow='));
 for(const SOFTWARE of [false,true])for(const READY of [false,true]){
  const PRE={todo:[],had:new Set(),warm:false};
  runInNewContext(want+'\nPRE.want({geometry:{attributes:{}}},{},{id:1})',
   {PRE,SOFTWARE,window:{READY},SLO:{on:!READY}});
  assert.equal(PRE.todo.length,SOFTWARE&&!READY?0:1);
 }
}
// A main road, a service street, a junction and a closed loop. These
// outputs were captured before packing the two links of a kerb edge
// into one byte and before sharing the tunnel paint's noise grid.
{
 const {roadField,swirls}=runInNewContext(read('00i_beside.js')+'\n({roadField,swirls})',{window:{},mobile:true});
 const raw=roadField([
  {p:[-3,5,21,5],w:3,m:true},
  {p:[8,5,8,14,17,14],w:2,m:false},
  {p:[16,11,22,17],w:1.7,m:true}
 ],23,21,0,19,4);
 // Use the exact transfer list from the worker call. The smooth
 // curves, their open or closed ends, and both fields must survive it.
 const script=read('01a_streets.js').split('RFJ=beside(roadField,RFA,')[1].split(',2);')[0];
 const transfer=runInNewContext(script,{});
 const q=structuredClone(raw,{transfer:transfer(raw)});
 assert.ok(!raw.f.byteLength&&!raw.dm.byteLength&&raw.kerb.every(c=>!c.p.byteLength));
 const points=q.kerb.map(c=>[!!c.loop,Array.from({length:c.p.length/2},(_,i)=>[c.p[i*2],c.p[i*2+1]])]);
 const hash=data=>createHash('sha256').update(data).digest('hex');
 assert.equal(hash(q.f),'ae696a9523aad0d398d004c61cd2e3c812a31052e1d9130de9d35d04f52334a9');
 assert.equal(hash(q.dm),'dfa9111ac70c9b6b1f7c027af2c1d6c46dcbca2bf7a0d6b8aded2c5ff00a4096');
 assert.equal(hash(JSON.stringify(points)),'cabe48fc6ae339036e53a017a56fa51921d66cc86d55d9574d57544d7253b808');
 const [square,strip]=swirls([[24,24,3,.42],[1250,3,23,.8]]);
 assert.equal(hash(square.d),'63eaeac67caa651db4ea55f2811e8efb3952c5b010e50e030eefbdac79b3ae3d');
 assert.equal(hash(strip.d),'774532c3a9d2aa4ccdeac065b8e0fe340ca4cf4f41b922cc61c3c50407b47372');
}
console.log('Request order, worker cleanup, first draws, kerbs and tunnel paint verified');
