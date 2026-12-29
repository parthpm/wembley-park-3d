// node source/tests/people_steps.mjs
// Read the same stair profile, pocket choices and pose controls that draw the walkers.
import fs from 'node:fs';
import assert from 'node:assert/strict';
const read=name=>fs.readFileSync('source/src/'+name+'.js','utf8');
const src=read('17a_crowd'),profile=read('02_terrain_sampling'),imports=read('00_imports');
const part=(s,a,b)=>{
 const i=s.indexOf(a),j=s.indexOf(b,i+1);
 assert(i>=0&&j>i,a);
 return s.slice(i,j);
};
const PST={},PR_={PACK:1,BAG:2,PHONE:4,CUP:8,SCARF:16,TOTE:32,DOG:64};
const {STN,stationPose,habit,ARMS}=Function('PST','PR_',[
 'const HALL_Y=8,T=40,PB={FK:1000},CROWD={shirt:new Set()},SUNNY={on:false};',
 part(imports,'const lerp=(a,b,t)=>','\n'),
 part(profile,'const STN=(()=>','function owY('),
 part(src,'const ARMS=[0,0]','const telling='),
 part(src,'function stationPose(','function put('),
 'return {STN,stationPose,habit,ARMS}'
].join('\n'))(PST,PR_);
const setup=()=>Object.assign(PST,{N:0,l:0,S:1,I:.10});
const here=t=>[STN.a[0]+STN.ux*t,STN.a[1]+STN.un*t];
const base={d:0,mf:true,hm:false,b:true,k:0,ls:1.26,tip:0,re:0,gn:770,gx:-34,look:0,cv:0,lw:-1};
const run=(p,t,ph,pr=0,k='w1')=>stationPose(p,...here(t),36,ph,k,pr,.31);
const out=[];
for(const d of [-1,1]){
 let pitch=0,lean=0,gap=0,N=0,lo=1,hi=-1;
 for(let f=0;f<3;f++)for(let j=0;j<14;j++){
  const t=STN.T[f*2]+STN.run*(j+.5)/14;
  for(let seed=0;seed<16;seed++)for(let u=0;u<8;u++){
   setup();
   const yaw=run({...base,mf:seed%2,hm:seed%2?d>0:d<0,b:seed%2?d<0:d>0,ls:(seed+.39)*1.5321},t,u/8);
   assert(yaw>=-.17&&yaw<.31&&PST.N>0&&PST.N<.55);
   assert(PST.l>0&&PST.l<.13&&PST.I<.01);
   // For a free hand 54 cm below its shoulder, how much inward travel
   // has been removed? This does not assume a specific trouser thickness.
   gap+=.54*(Math.sin(.1)-Math.sin(PST.I));
   pitch+=.012*Math.round(PST.N/.012);lean+=PST.l;
   lo=Math.min(lo,PST.N);hi=Math.max(hi,PST.N);N++;
  }
 }
 assert(hi-lo>.14);
 out.push({d,N,pitchDeg:pitch*180/Math.PI/N,forwardMm:lean*1000/N,clearanceMm:gap*1000/N});
}
assert(out[0].pitchDeg>out[1].pitchDeg+6&&out[0].forwardMm<out[1].forwardMm-25);
const actor={cl:{tx:{f0:77},i1:{f0:88}}};
let pockets=0,kept=0;
for(let i=0;i<384;i++)for(const pr of [0,1,2,4,8,16,32]){
 const p={...base,ls:i*.23};
 habit({...p,gn:716},actor,'w1',pr);
 const prev=ARMS.slice();
 habit(p,actor,'w1',pr);
 for(let j=0;j<2;j++){
  if(prev[j]===1000||prev[j]===1001){assert.equal(ARMS[j],0);pockets++}
  else{assert.equal(ARMS[j],prev[j]);if(prev[j])kept++}
 }
}
assert(pockets>200&&kept>200);
for(const q of [{k:1},{l:[1,2]},{sit:1},{rk:2},{tip:.15},{cv:1},{look:43},{lw:1}]){
 setup();assert.equal(run({...base,...q},2,.4),.31);assert.equal(PST.l,0);assert.equal(PST.I,.1);
}
for(const t of [-2,STN.L+2]){setup();assert.equal(run(base,t,.1),.31);assert.equal(PST.N,0)}
setup();PST.I=.78;run(base,2,.4,-1,'wd');assert.equal(PST.I,.78);
setup();run(base,2,.4,4,'wt');assert.equal(PST.N,0);
setup();run({...base,handPair:{}},2,.4);assert.equal(PST.I,.1);assert.equal(PST.l,0);
console.log(JSON.stringify({out,pockets,kept}));
