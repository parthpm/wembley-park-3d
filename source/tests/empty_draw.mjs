// Three still calls onBeforeRender and onAfterRender. Only the setup
// between them can disappear. Compare the two traces at the GL boundary.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const src=readFileSync(new URL('../src/01f_empty_draw.js',import.meta.url),'utf8');
let saved=0,total=0;
for(const indexed of [false,true]){
 const run=skip=>{
  const cam={},page={RIDE:0,READY:0},range={n:420,k:0},CUT={now:range},log=[];
  const g={index:indexed?{count:420}:null,attributes:{position:{count:indexed?132:420}},drawRange:{start:0,count:Infinity}};
  const o={geometry:g,userData:{cut:range}},m={version:1};
  const renderer={renderBufferDirect(c,s,h,w,obj,group){
   assert.equal(this,renderer);
   if(!skip){total++;saved++}else saved--;
   const n=Math.min(h.drawRange.count,(h.index||h.attributes.position).count);
   const draw=group?6:w.wireframe?n*2:n;
   if(!CUT.now||CUT.now.n!==draw||range.k)log.push(draw);
  }};
  Function('Q','cam','window','renderer','CUT',src)(new URLSearchParams(skip?'':'bindempty'),cam,page,renderer,CUT);
  const go=(a=cam,b=g,d=m,f=null)=>renderer.renderBufferDirect(a,null,b,d,o,f);
  go();page.RIDE=1;go();page.READY=1;go();
  for(let i=0;i<600;i++){
   range.k=i%4===0?2:0;
   go();go({});go(cam,{...g,index:{count:36}});
   go(cam,g,m,{start:0,count:6});go(cam,g,{...m,wireframe:true});
   g.drawRange.count=30;go();g.drawRange.count=Infinity;
   CUT.now=null;go();CUT.now=range;
   if(i%41===0)m.version++
  }
  return log
 };
 const original=run(false);
 assert.deepEqual(run(true),original)
}
assert.equal(total,8406);assert(saved>840&&saved<910);
console.log('Matched all draws in',total,'calls, skipping',saved,'empty setups.');
