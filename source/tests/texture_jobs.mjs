// A phone can finish decoding pictures after WebGL has come back with
// an empty context. The old page must release the images without
// replacing or deleting resources in the new context.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {setImmediate as tick} from 'node:timers/promises';

function object(file,name,end,env){
 const text=readFileSync(new URL('../src/'+file,import.meta.url),'utf8');
 const a=text.indexOf('const '+name+'={'),b=text.indexOf(end,a);
 assert.ok(a>=0&&b>a,'Missing '+name);
 return runInNewContext(text.slice(a,b)+'\n'+name,env);
}
for(const phase of ['before','street','person','fabric','detail','active']){
 const log=[],HAND={lost:phase==='before'};
 let release;
 const wait=new Promise(resolve=>{release=resolve});
 const decode=async key=>{
  log.push('read '+key);
  if(key===phase||key==='fabric'&&phase==='detail')await wait;
  return {close:()=>log.push('close '+key)};
 };
 const env={HAND,performance,document:{hidden:false},LITE:1,LEAN:{keep:false},
  renderer:{initTexture:()=>log.push('upload')},
  console:{warn:(...a)=>log.push(a.join(' '))}};
 if(phase==='street'||phase==='before'||phase==='active'){
  const PIC=object('00c_memory.js','PIC','const _pm=',{...env,createImageBitmap:()=>decode('street'),
   V3:class{copy(){}},cam:{position:{distanceTo:()=>0}}});
  PIC.L.set(1,{n:1,lv:0,w:48,h:48,t:{},src:{}});
  PIC.first=()=>{};PIC.need=()=>4;PIC.level=()=>3;PIC.up=()=>log.push('replace');
  const pending=PIC.look();
  if(phase==='street')HAND.lost=true;
  release();await pending;
  assert.deepEqual(log,phase==='active'?['read street','replace','upload','close street']:
   phase==='street'?['read street','close street']:[]);
  if(phase==='street')continue;
  log.length=0;
 }
 const A={big:phase==='detail',pb:'person',fp:phase==='active'?null:'fabric'};
 const P=object('17_people.js','PNEAR','if(PNEAR.on)setInterval',{...env,
  PIC:{v:0},PK:{pic:decode},AV:[A],people:[]});
 P.g={drawImage:()=>log.push('paint')};P.dist=()=>[0];
 P.rough=()=>1;P.pic=im=>{im.close();return 1};P.put=()=>log.push('replace');
 const pending=P.look();await tick();
 if(phase!=='active')HAND.lost=true;
 release();await pending;
 const expected={
  before:[],
  active:['read person','close person','replace'],
  person:['read person','close person'],
  fabric:['read person','read fabric','close fabric','close person'],
  detail:['read fabric','close fabric']
 };
 assert.deepEqual(log,expected[phase],phase);
}
// On a desktop, the decode of a second strip can finish after loss too.
{
 const text=readFileSync(new URL('../src/00b_stage.js',import.meta.url),'utf8');
 const HAND={lost:false},SLO={on:true,stopped:()=>HAND.lost};
 let n=0,sent=0,closed=0;
 const createImageBitmap=async()=>{
  if(++n===2)HAND.lost=true;
  return {close:()=>closed++};
 };
 const renderer={initTexture(){},capabilities:{maxTextureSize:4096},properties:{get:()=>({})},
  getContext:()=>({pixelStorei(){},texSubImage2D(){sent++}}),state:{bindTexture(){}}};
 const t={image:{width:1024,height:1024},isTexture:true,source:{dataReady:true},
  type:1,format:2,onUpdate:()=>assert.fail('A lost texture was marked ready')};
 const update=t.onUpdate;
 runInNewContext(text.slice(text.indexOf('SLO.send=async'),text.indexOf('/* ---------- where a wait')),
  {window:{PLAY:1},SLO,HAND,renderer,LITE:0,THREE:{UnsignedByteType:1,RGBAFormat:2},
   HTMLImageElement:class{},createImageBitmap,frames:async()=>{}});
 await SLO.send(t);
 assert.equal(t.onUpdate,update);
 assert.equal(t.source.dataReady,true);
 assert.equal(sent,1);
 assert.equal(closed,2);
}
console.log('Phone and desktop texture refreshes stop on loss, including pending decodes');
