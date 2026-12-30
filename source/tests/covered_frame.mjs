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

// A slow display can jump from the aerial view to the saddle in a single
// step. Test the actual frustum used by put() as well as the eye height.
const step=loop.slice(loop.indexOf('function step(dt)'),loop.indexOf('/* steady frames'));
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const THREE=Function(read('../../data/renderer.js')+';return WPRenderer')();
const cam=new THREE.PerspectiveCamera(84,390/844,.12,9000);
const {cullTiles,camSees}=Function('THREE','cam',`
 const scene=new THREE.Scene(),Q=new URLSearchParams('notile');
 const OCC={n:0,e:new THREE.Vector3(),version:0,set(){}};
 const sun={shadow:{camera:{right:90}}},stillSee=()=>{};
 ${read('../src/18b_tiles.js')}
 return {cullTiles,camSees}
`)(THREE,cam);
const guide=read('../src/20d_guide.js');
const cut=guide.slice(guide.indexOf('introStep=function'),guide.indexOf('/* ---------- the same tab'));
const walker=()=>camSees(-13.2,.9,-570,5);
for(const start of ['ride','walk','drone','intro','skip','recording','intermediate']){
 const middle=start==='intermediate',record=start==='recording';
 let count=0,tiles=0,observed;
 const nop=()=>{};
 cam.position.set(-8,69,-465);
 cam.rotation.set(-.14,Math.PI+.014,0,'YXZ');
 cullTiles();
 assert.equal(walker(),false);
 const env={
  NET:nop,T:0,U:{uTime:{}},mode:record||middle?'intro':start,
  SLO:{mv:{people:(dt,t)=>{count++;observed=[cam.position.y,walker()];assert.equal(t,dt)}},film:record?nop:null},
  tRib:{offset:{}},tunnelLED:[],EVE:{},guide:nop,lightStep:nop,MOM:{},shadows:nop,
  ROAD_TIME:{intermediate:middle},carsToDraw:false,cullTiles:()=>{tiles++;cullTiles()},
  minimap:nop,audio:nop,FLOOR:{},MIRR:{},
  rain:{material:{uniforms:{uC:{value:{copy:nop}}}}},grade:{uniforms:{t:{}}},cam,
  HULL:(name,f,a,b)=>{if(['ride','people','tiles'].includes(name))f(a,b)}
 };
 Function(...Object.keys(env),step+`
  function navigate(){mode='ride';cam.position.set(-13.2,1.7,-596)}
  if(mode==='skip'){
   // The tap causes an aerial frame to dissolve into the next ride
   // frame. The camera still points at the rooftops when snap runs.
   let intro={skip:true,t0:8.2,d:11.2,s:performance.now(),at(){}},introStep,camInit;
   const LIGHT={},placeBike=()=>{},document={body:{classList:{remove(){}}}},
    setMode=m=>mode=m,window={},HERE={},placeName=()=>'',bk={},setTimeout=()=>{};
   ${cut}
   introStep(.05);
   LIGHT.snap();
   if(mode!=='ride')throw Error('The skip failed')
  }
  step(.05)
 `)(...Object.values(env));
 assert.equal(count,1);
 assert.equal(tiles,middle?0:1);
 assert.deepEqual(observed,start==='intro'||start==='skip'?[1.7,true]:[69,false],start);
}
console.log('One crowd update per step, with the landing frame using the new eye height and frustum.');
