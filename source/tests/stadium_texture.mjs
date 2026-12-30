// Begin a stadium lighting change using the real library and the
// production material-cloning code. Vary when the finer texture arrives.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const T=Function(read('../../data/renderer.js')+';return WPRenderer')();
const extract=(f,a,b)=>{const s=read('../src/'+f+'.js'),i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i);return s.slice(i,j)};
const PB={};
Function('PB',extract('17_people','PB.inBowl=new','// Release the old VAO'))(PB);
const later=extract('00b_stage','const lateMat=','/* shared by both parts');
const lit=extract('17g_match_stage','const done=new Map(),lit=','for(const A of AV)for(const o');
const swap=new Map(),SLO={on:true,swap};
for(const when of ['before','during','after','direct']){
 SLO.on=when!=='direct';swap.clear();
 const make=()=>new T.Texture({width:64,height:64});
 const texture=make(),m=new T.MeshStandardMaterial({map:texture});
 const A={M:[{material:m},{material:m}],map:texture},replacement=make();
 let freed=0;
 texture.addEventListener('dispose',()=>{
  assert(A.M.every(o=>o.material.map===replacement));
  assert(!swap.has(m)||swap.get(m).map===replacement);
  freed++;
 });
 if(when==='before')PB.dress(A,replacement);
 const light=Function('PB','SLO',later+lit+';return lit')(PB,SLO);
 const n=light(m,A.M[0]);
 assert.equal(n,light(m,A.M[1]));
 if(when==='during')PB.dress(A,replacement);
 for(const o of A.M)o.material=n;
 if(when==='after'||when==='direct')PB.dress(A,replacement);
 assert.equal(freed,1);assert.equal(n.map,replacement);
 assert(A.M.every(o=>o.material.map===A.map));
}
console.log('Both body levels and their stadium materials retain the latest texture in all four arrival orders.');
