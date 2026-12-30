// Project the measured town from street level and above. Compare the
// selected buildings with a scan of every shadow volume, including
// directions exactly on the boundaries and the disabled states.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const src=f=>read('../src/'+f+'.js');
const THREE=Function(read('../../data/renderer.js')+';return WPRenderer')();
const D=Function('window',read('../../data/data.js')+';return window.WEMBLEY')({});
await Function('D','return (async()=>{'+src('00a_town')+'})()')(D);
const terrain=src('02_terrain_sampling');
const make=Function('THREE','D','LITE',`
 const TR=D.ter,GW=(TR.nx-1)*TR.s,GH=(TR.nz-1)*TR.s,V3=THREE.Vector3,clamp=THREE.MathUtils.clamp;
 const LMK=new Set(),Q=new URLSearchParams(),window={PLAY:true},SLO={full:true};
 ${terrain.slice(0,terrain.indexOf('function inPoly'))}
 ${src('18b_0_horizon')}
 ${src('18b_a_hidden')}
 return {OCC,hT}
`);
const places=[[-13,596,1.8],[-15,537,1.7],[-6,308,2],[-265,120,5],[410,470,74],[-233,730,130],[0,0,20]];
let checks=0,hidden=0,possible=0,candidates=0;
for(const lite of [false,true]){
 const {OCC,hT}=make(THREE,D,lite);
 const test=(x,y,z,r)=>{
  const {n,P}=OCC;
  let answer=false;
  for(let k=0;k<n;k++){
   const i=16*k;
   if(P[i]*x+P[i+1]*z+P[i+2]>r&&P[i+3]*x+P[i+4]*z+P[i+5]>r&&
     P[i+6]*x+P[i+7]*z+P[i+8]>r&&P[i+9]*x+P[i+10]*y+P[i+11]*z+P[i+12]>r){
    answer=true;break
   }
  }
  assert.equal(OCC.hid(x,y,z,r),answer);
  checks++;if(answer)hidden++;
  if(n&&r>.01){
   const dx=x-OCC.e.x,dz=z-OCC.e.z;
   let mask=OCC.bins[(dx<0?1:0)|(dz<0?2:0)|(Math.abs(dz)>Math.abs(dx)?4:0)];
   possible+=n;
   for(;mask;mask&=mask-1)candidates++
  }
 };
 for(const [x,n,height]of places){
  const p=new THREE.Vector3(x,hT(x,n)+height,-n);
  for(let tick=0;tick<5;tick++){
   if(tick===3){p.x+=.002;p.z-=.06}
   OCC.set(p,!tick);
   for(let i=0;i<D.T.length;i+=3){
    const x=D.T[i],n=D.T[i+1],h=D.T[i+2];
    test(x,hT(x,n)+h*.5,-n,h*.62+1)
   }
   for(let sx=-1;sx<=1;sx++)for(let sz=-1;sz<=1;sz++){
    for(const r of [-30,0,1e-10,.01,1.4,29])for(const delta of [-1e-10,0,1e-10]){
     test(p.x+sx*300+delta,p.y-5,p.z+sz*300,r)
    }
   }
  }
  OCC.on=false;OCC.set(p,false);test(0,0,0,1);assert(!OCC.n);OCC.on=true;
  OCC.bare=()=>true;OCC.set(p,false);assert.equal(OCC.n,0);OCC.bare=()=>false
 }
}
assert(hidden>1000&&candidates<possible*.6);
console.log(checks,'visibility queries matched,',hidden,'hidden,',candidates,'of',possible,'candidate buildings');
