import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const loop=readFileSync(new URL('../src/21_loop.js',import.meta.url),'utf8');
const code=loop.slice(loop.indexOf('const oneCoveredPaint='),loop.indexOf('function handover('));
const test=Function('SOFTWARE','window','SLO','Q',code+'return oneCoveredPaint()');
for(let mask=0;mask<16;mask++){
 const skip=test(!!(mask&1),{ENT:mask&2},{full:mask&4},new Set(mask&8?['doublepaint']:[]));
 assert.equal(skip,mask===3);
}
assert.match(loop,/const single=oneCoveredPaint\(\);\s+if\(!single\)comp\.render\(\)/);
assert.match(loop,/const snapDoor=.*oneCoveredPaint\(\).*comp\.render\(\);if\(snapDoor\)doorPic\(\);/);
console.log('One covered paint only on the software intro. Direct and accelerated views retain the early draw.');

const landed=loop.slice(loop.indexOf('function afterLanding()'),loop.indexOf('function doorPic()'));
assert.match(loop,/if\(why==='land'&&oneCoveredPaint\(\)&&!doorPic\.had\)doorPic\.landing=true/);
assert.match(loop,/comp\.render\(\);\s*if\(doorPic\.landing&&window\.RIDE\)afterLanding\(\)/);
for(const reason of ['normal','menu','other','recorded','aerial']){
 let copies=0;
 const pic=()=>copies++;pic.landing=true;
 if(reason==='recorded')pic.had=1;
 const save=Function('doorPic','mode','bk','HAND',landed+';return afterLanding')(
  pic,reason==='aerial'?'intro':'ride',{view:reason==='other'?1:0},{covered:()=>reason==='menu'});
 for(let i=0;i<10;i++)if(pic.landing)save();
 assert.equal(pic.landing,false);
 assert.equal(copies,reason==='normal'?1:0)
}
console.log('After a live descent only one uncovered handlebar view goes into the return cache.');
