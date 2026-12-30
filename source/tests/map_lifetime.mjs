// The small map must work before opening the large one, after closing
// it, and when the full bitmap finishes decoding after a scene change.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const s=readFileSync(new URL('../src/20_navigation.js',import.meta.url),'utf8');
const code=s.slice(s.indexOf('const AIR={'),s.indexOf('{const i=setInterval',s.indexOf('const AIR={')));
for(const mobile of [false,true]){
 let listener,busy,shown=0,opened=0,closed=0,loads=0,id=0;
 const timers=new Map();
 const defer=(fn,n)=>{if(!n)return queueMicrotask(fn);timers.set(++id,fn);return id};
 const map={hidden:true},source={width:2268};
 class Watch{constructor(f){listener=f}observe(t){assert.equal(t,map)}}
 const A=Function('mobile','location','fetch','requestAnimationFrame','setTimeout','clearTimeout','window','canv','createImageBitmap','AREA','KEEP','$','drawMap',code+';return AIR')(
  mobile,{protocol:'https:'},async()=>({ok:true,blob(){loads++;return source}}),queueMicrotask,defer,t=>timers.delete(t),{MutationObserver:Watch},
  w=>[{width:w},{drawImage:()=>{}}],async (b,o)=>{
   if(busy)await busy;
   const pic={width:o?.resizeWidth??b.width,close(){closed++}};
   opened++;return pic
  },{shade(){}},{url:f=>f},()=>map,()=>shown++
 );
 await A.ask();assert.equal(A.s.width,1300);assert.equal(A.i,null);
 assert.equal(opened,1);assert.equal(closed,1);
 function hide(hidden){map.hidden=hidden;listener()}
 hide(false);await Promise.all([A.ask(),A.ask()]);
 assert.equal(A.i.width,mobile?1400:2268);assert.equal(shown,1);
 hide(true);hide(false);await A.ask();assert.equal(timers.size,0);assert.equal(opened,2);
 hide(true);for(const f of timers.values())f();
 assert.equal(A.i,null);assert.equal(closed,2);
 let done;busy=new Promise(r=>done=r);
 hide(false);const attempt=A.detail();hide(true);done();await attempt;
 assert.equal(A.i,null);assert.equal(closed,3);
 hide(false);await A.ask();assert.equal(shown,2);assert.equal(loads,1);
 assert.equal(A.s.width,1300);assert.equal(opened,4);
}
console.log('Map decoded once per opening, no repeated fetch, late decodes closed. Both device profiles passed.');
