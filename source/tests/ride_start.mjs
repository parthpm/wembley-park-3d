// The first stroke on a slow display uses the existing drivetrain.
// Spend at most the elapsed hold, with no advance while hidden.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const source=f=>readFileSync(new URL('../src/'+f+'.js',import.meta.url),'utf8');
const times=source('20z_road_time'),clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const drive=runInNewContext(source('20c1_drive')+'\nDRIVE',{
 bk:{},Q:new URLSearchParams(),clamp,lerp:(a,b,t)=>a+(b-a)*t,
 sst:(a,b,x)=>{const u=clamp((x-a)/(b-a),0,1);return u*u*(3-2*u)}
});
function start(how,delay=800){
 const events={},b={on:true,x:0,n:0,a:0,v:0,roadAssist:true,air:0,wh:0,odo:0,si:0,
  li:0,steer:0,lean:0,wheel:0,crank:0,ft:0,brk:0,pd:0,cad:0};
 drive.reset(b);
 let t=2000;
 const env={performance:{now:()=>t},keys:{KeyW:true},mb:{},mode:'ride',SLO:{},
  document:{hidden:false},window:{RIDE:1000,READY:910},bk:b,padV:[0,0],el:{},stickOn:false,
  HAND:{covered:()=>how==='map'},Q:new URLSearchParams(),addEventListener:(k,f)=>events[k]=f};
 const clock=runInNewContext(times+'\nROAD_TIME',env);
 const e={type:'keydown',isTrusted:how!=='fake',code:'KeyW',repeat:how==='auto',target:env.el};
 if(how==='touch'||how==='mouse'){
  e.type='pointerdown';env.keys.KeyW=false;
  if(how==='mouse')env.mb.go=1;
  else{env.stickOn=true;env.padV[1]=-1;e.target={closest:()=>true}}
 }
 if(how==='fast')b.v=2;
 if(how==='intro')env.window.RIDE=0;
 if(how==='back')env.keys.KeyS=true;
 if(how==='brake')env.keys.KeyQ=true;
 events[e.type](e);
 if(how==='up')env.keys.KeyW=false;
 if(how==='blur')events.blur();
 if(how==='hidden')events.visibilitychange();
 t+=delay;
 const gap=how==='normal'?.016:how==='stall'?8:Math.max(.5,delay*.001);
 const held=clock.held(gap,how!=='inactive');
 assert.equal(clock.held(gap,true),0);
 let sim=0;const dist=[];
 clock.advance(Math.min(gap,.1),gap,env.mode,d=>{
  assert(d<=.05);sim+=d;
  for(let j=0;j<6;j++){
   const dt=d/6;
   drive.push(b,{f:1,s:0,brake:false,hard:false},dt,0,[255,0,0],0);
   drive.turn(b,0,dt,true);
   const p=drive.position(b,Math.cos(b.a),Math.sin(b.a),dt);
   b.x=p.x;b.n=p.n;drive.spin(b,dt)
  }
  dist.push(b.x);t+=how==='expensive'?300:3
 },held);
 return {held,sim,v:b.v,x:b.x,wheel:b.wheel,dist}
}
for(const mode of ['fake','auto','blur','hidden','brake','back','up','fast','map','intro','normal','inactive'])assert.equal(start(mode).held,0,mode);
assert.equal(start('keyboard',50).held,0);
assert.equal(start('keyboard',4050).held,0);
assert.equal(start('keyboard',150).held,.15);
const a=start('keyboard');
assert.equal(a.held,.20);assert.equal(a.sim,.20);
assert.deepEqual(start('mouse'),a);assert.deepEqual(start('touch'),a);
assert.deepEqual(start('stall'),a);
assert.ok(a.v>.22&&a.v<.5&&a.x>0&&a.x<.07);
assert.equal(start('expensive').sim,.10);
console.log('First held pedal stroke with road assistance',a);
