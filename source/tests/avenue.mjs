// Run with Node. Exercise the real survey, twig generator and typed
// buffers after a staged load as well as one big initial texture.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {runInNewContext} from 'node:vm';
const load=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const {T}=Function('window',load('../../data/data.js')+';return window.WEMBLEY')({});
const original=T.slice(),trees=[];
const apply=Function('D',load('../src/02_avenue.js')+';return avenueTree')({T});
for(let i=0;i<T.length;i+=3){
 const t={x:T[i],n:T[i+1],h:T[i+2],lx:.02,lz:0,c:[1,1,1]};
 assert.equal(t.x,original[i]);assert.equal(t.n,original[i+1]);
 apply(t);
 if(t.v!==undefined)trees.push(t);
 else assert.equal(t.h,original[i+2])
}
assert.equal(trees.length,48);
trees.sort((a,b)=>a.n-b.n);
assert.equal(new Set(trees.map(t=>t.v)).size,6);
for(let i=0;i<48;i+=2){
 const a=trees[i],b=trees[i+1];
 assert(Math.abs(a.x-b.x)>21&&Math.abs(a.x-b.x)<24);
 assert(Math.abs(a.n-b.n)<1.5);assert.equal(a.v,b.v);
 for(const p of [a,b]){
  assert(p.h>7&&p.h<9);assert(p.w>6.5&&p.w<10)
 }
}
const entranceTree=trees.find(t=>t.x===-25.6&&t.n===492.8);
assert.ok(entranceTree&&entranceTree.w/entranceTree.h<.81&&entranceTree.h>8);
const src=load('../src/14_trees.js');
const market=Function(src.match(/const inMarketSquare=[^;]+;/)[0]+'return inMarketSquare')();
let cherries=0;
for(let i=0;i<T.length;i+=3)if(market(T[i],T[i+1]))cherries++;
assert.equal(cherries,19);
assert(src.includes('k=inMarketSquare(x,n)?4:'));
assert(src.includes("{n:'cherry',"));
const start=src.indexOf('const NS='),
  code=src.slice(start,src.indexOf('const LEAFN=',start))+'const '+src.slice(src.indexOf('VTW=1024'),src.indexOf('VTV=`'))+'end=0;\n'
  +src.slice(src.indexOf('const SPEC='),src.indexOf('const CI='))
  +src.slice(src.indexOf('{const NO=mobile?'),src.indexOf(' const HAS=SLO.full'))+'return {kinds,storePlant,leafSet,NO,N,packVT,grown}}';
const THREE=runInNewContext(load('../../data/renderer.js')+'\nWPRenderer',{console});
const {toHalfFloat,fromHalfFloat}=THREE.DataUtils;
for(const phone of [true,false]){
 const {kinds,storePlant,leafSet,NO,N,packVT,grown}=Function('mobile','LITE','THREE','V3','lerp','clamp',code)(phone,+phone,THREE,THREE.Vector3,THREE.MathUtils.lerp,THREE.MathUtils.clamp);
 // At BOXPARK's East End, keep the foliage over people's heads
 // without moving the tree pit or changing the surveyed height.
 const entrance=kinds[entranceTree.v][0];
 assert(entrance.cl*entranceTree.h>=2.4&&entrance.cl*entranceTree.h<2.7);
 const all=kinds.map(([s,id])=>leafSet(s,id,0,s.q?N[0]:NO[0]));
 const full=packVT(all),split=packVT(all.map((a,i)=>i>=16?a:[]));
 let collapsed=0;
 for(let i=0;i<16;i++){
  const off=i*full.vn*12,p=all[i];
  const deferred=split.t.image.data;
  storePlant(deferred,off,p);
  for(let j=0;j<p.length;j+=12){
   const value=deferred[off+j+1];
   if(phone){
    assert.equal(value,toHalfFloat(p[j+1]));
    assert(Math.abs(fromHalfFloat(value)-p[j+1])<.002);
    if(Math.trunc(p[j+1])===0)collapsed++
   }else assert.equal(value,Math.fround(p[j+1]))
  }
 }
 assert.deepEqual(full.t.image.data,split.t.image.data);
 const high=kinds.map(([s,id])=>grown(s,id,0));
 // The leaves stay anchored when the trunk is redrawn with fewer
 // triangles. A different random stream for the medium version used
 // to send every bough after the first in a different direction.
 for(const [spec,id] of kinds){
  const a=high[id].tw,b=grown(spec,id,1).tw;
  if(spec.n==='cherry'){
   // Exactly one full turn of the grain, including the duplicated
   // end of each ring, after the phone's half-float transport.
   for(const [t,n]of [[high[id],9],[grown(spec,id,1),5]]){
    const x=j=>t.Wd[j*12+8];
    const turn=(x(n)-x(0))*8;
    assert.equal(turn,1);
    assert.equal(fromHalfFloat(toHalfFloat(turn)),1);
    for(let i=1;i<=n;i++)assert(x(i)>x(i-1))
   }
  }
  const positions=tw=>tw.flatMap(([line])=>line.flatMap(v=>[v.x,v.y,v.z]));
  assert.deepEqual(positions(a),positions(b),spec.n+' medium twig positions')
 }
 // Stem triangles share one set of indices across variants.
 const max=high.reduce((a,b)=>a.WI.length>b.WI.length?a:b);
 for(const t of high)assert.deepEqual(t.WI,max.WI.slice(0,t.WI.length));
 for(const {v} of trees)assert.equal(kinds[v][1],v);
 console.log(phone?'phone':'desktop','24 paired crowns,',kinds.length,'total shapes, streamed = full.',phone?collapsed+' vertex heights previously truncated to zero':'')
}
