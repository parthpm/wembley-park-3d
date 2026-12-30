// The first minimap and the ordinary retry share one request. Give the
// large sheet no memory until the map has actually been opened.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const code=readFileSync(new URL('../src/20_navigation.js',import.meta.url),'utf8');
const launch=code.slice(code.indexOf('const AIR={'),code.indexOf('const mm='));
const draw=code.slice(code.indexOf('function miniSheet('),code.indexOf('/* the name of a place'));
for(const mobile of [false,true])for(const state of ['early','retry','offline','late','hidden','busy','3g','slow-2g','save','full','jump']){
 let tick,now=100,decode=0;
 const priorities=[],window={MutationObserver:class{observe(){}},PLAY:0};
 const loader=Function('mobile','window','document','navigator','location','SLO','KEEP','performance',
  'canv','createImageBitmap','AREA','$','fetch','requestAnimationFrame','setTimeout','setInterval','clearInterval',launch+';return AIR');
 const AIR=loader(mobile,window,{hidden:state==='hidden'},{connection:{saveData:state==='save',effectiveType:state}},
  {protocol:'https:'},{full:state==='full',win:state==='jump'},{url:f=>f,busy:state==='busy'},{now:()=>now},
  w=>[{width:w,height:w},{drawImage(){}}],async()=>{decode++;return{close(){}}},{shade(){}},()=>({hidden:true}),
  async(f,opt)=>{assert.equal(f,'data/air.webp');priorities.push(opt?.priority);return{
   ok:state!=='offline'&&(state!=='retry'||!opt),blob:async()=>({width:2268})}},
  queueMicrotask,queueMicrotask,f=>{tick=f;return 1},()=>{tick=null});
 const done=()=>new Promise(r=>setImmediate(r));
 tick();assert.equal(priorities.length,0);
 window.PLAY=now;
 if(state==='late')window.RIDE=now;
 tick();tick();await done();tick?.();
 const early=['early','retry','offline'].includes(state);
 assert.deepEqual(priorities,early?['low']:[],state);
 assert.equal(AIR.no,false);
 window.RIDE=now;now+=3000;
 tick?.();await done();
 if(state==='jump'){assert.equal(priorities.length,0);continue}
 if(state==='offline'){assert.equal(AIR.no,true);assert.deepEqual(priorities,['low',undefined]);continue}
 assert.deepEqual(priorities,state==='early'?['low']:early?['low',undefined]:[undefined]);
 assert.equal(decode,1);
 assert.equal(AIR.s.width,1300);assert.equal(AIR.i,null);
 const layers=[];
 const mx=new Proxy({drawImage(im){layers.push([im.width,this.globalAlpha])}},{get:(o,k)=>o[k]??(()=>{})});
 const render=Function('AIR','mx','performance',`
 const mm={width:240},mode='ride',MMV=[],document={body:{classList:{contains:()=>false}}};
 let mmT=0,_mi=null;
 const WAY={},third=false,cam={position:{x:0,z:-580}},STANDS=[],TR={x0:-800,n0:1106},mapS=1;
 class V3{applyQuaternion(){return {x:0,z:1}}}
 ${draw}
 return minimap
 `)(AIR,mx,{now:()=>AIR.t+1});
 render();render();
 assert.deepEqual(layers,[[1300,1]]);
}
console.log('Map shown on its first usable frame. Single in-flight request, constrained links, retries and offline fallback passed.');
