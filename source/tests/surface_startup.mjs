// Run the original asynchronous entry points in either arrival order.
// Cover 1x and 2x texture sizes and the synchronous fallback for wear.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {setImmediate as settle} from 'node:timers/promises';
const read=k=>readFileSync(new URL('../src/'+k+'.js',import.meta.url),'utf8');
const renderer=read('01_renderer'),page=read('01d_page_work');
const part=(s,a,b)=>{
 const i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i,a);return s.slice(i,j)
};
const probe=part(renderer,'const CHIP=','const SOFTWARE=');
const wait=part(page,'if(!LITE&&CHIP.apple','/* Street furniture');
for(const name of ['Apple M4','ANGLE (Mesa)','',null]){
 let asks=0,flushes=0;
 const gl={getExtension:()=>name===null?null:{UNMASKED_RENDERER_WEBGL:37446},
  getParameter(k){assert.equal(k,37446);asks++;return name},
  flush(){flushes++}};
 const r={getContext:()=>gl,renderBufferDirect(){},info:{render:{triangles:500001}}};
 runInNewContext(probe+wait,{renderer:r,LITE:false,Q:new Set()});
 r.renderBufferDirect();
 assert.equal(asks,name===null?0:1);
 assert.equal(flushes,name==='Apple M4'?1:0)
}
const setup=part(renderer,'const TAS=','const WEARJ=')+
 part(renderer,'const skyTex=','const fontOf=')+read('02d_wear')+';({TEXP,up:WEAR.up})';
for(const mobile of [false,true])for(const scansFirst of [false,true])for(const fallback of [false,true]){
 const size=mobile?512:1024,offset=mobile?0:1,layers=new Map(),events=[];
 const t={image:{width:size}},U={tA:{value:null}};
 const wear=()=>Array.from({length:mobile?3:6},(_,k)=>[mobile?512:size>>(k&1),k]);
 const imgs=Array.from({length:12},(_,i)=>i);
 let scans,marks,closed=0;
 const file=new Promise(r=>{scans=r});
 const WEARJ=new Promise((r,j)=>{marks=()=>fallback?j(Error('use fallback')):r(wear())});
 const {TEXP,up}=runInNewContext(setup,{
  mobile,PHONE:mobile,U,WEARJ,WTEX:{A:imgs,sky:[]},SLO:{file:()=>file},setTimeout(){},
  ImageData:class{constructor(d,w,h){assert.equal(w,h);this.width=w}},
  wearSheets:wear,arrNew:(w,n)=>{assert.equal(w,size);assert.equal(n,mobile?16:15);return t},
  bmp:()=>({width:512,close(){closed++}}),
  arrPut(target,i,img,lv){
   assert.equal(target,t);
   assert.equal(img.width,size>>lv);
   assert(!layers.has(i+':'+lv));layers.set(i+':'+lv,true)
  },
  arrMip(target,lv){
   assert.equal(target,t);assert.equal(lv,offset);
   for(let i=0;i<15;i++)assert(layers.has(i+':'+lv),i);
   events.push('mip')
  },
  arrLod(target,lv){assert.equal(target,t);assert.equal(lv,1);events.push('lod')}
 });
 if(scansFirst){scans();await TEXP}else{marks();await up}
 await settle();assert.deepEqual(events,[]);
 if(scansFirst)marks();else scans();
 await Promise.all([TEXP,up]);assert.equal(closed,12);
 assert.deepEqual(events,mobile?['mip']:['mip','lod'])
}
console.log('One renderer query and one complete surface filter in both arrival orders.');
