// Exercise the actual tunnel camera, including the first turn after
// the dark handover. Neither simulation time nor the seat is advanced here.
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';
const s=readFileSync(new URL('../src/17d_a_way_in.js',import.meta.url),'utf8');
const code=s.slice(0,s.indexOf('/* the five places'));
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
function tour({full=false,phone=false}={}){
 let t=0,menu=false,said=0,seatTicks=0;
 const listeners={},tasks=[];
 const W={on:false,t:-1,k:0,HOME:3,D:5.4},H={};
 const doc={body:{append(){},classList:{remove(){},add(){}}},
  createElement:()=>({setAttribute(){},style:{},animate:()=>({cancel(){}})}),
  addEventListener:(n,f)=>listeners[n]=f,hidden:false};
 const game={WAYIN:W,PY:1,BOWLT:{mouths:{2:[70,20,30,0,0,6,.35]}},SEATS:{3:H},
  SEAT:{ok:true,i:3,say:()=>said++},document:doc,mode:'ride',innerWidth:phone?390:960,
  innerHeight:phone?844:540,cam:{position:{set(...x){this.p=x}},rotation:{set(){}},updateProjectionMatrix(){},fov:66},
  SLO:{full,ready:()=>true},ZONE:{busy:false},PRE:{todo:[]},mobile:phone,
  $:()=>({classList:{remove(){}}}),HAND:{covered:()=>menu},
  matchMedia:()=>({matches:false}),getComputedStyle:()=>({opacity:'0'}),T:12,
  addEventListener:(n,f)=>listeners[n]=f,performance:{now:()=>t},setTimeout:(f,n)=>tasks.push({f,n}),
  VIEW:{stop(){}},leaveSeat(){game.mode='ride'},goSeat(i){game.mode='seat';game.SEAT.i=i},
  seatStep(){seatTicks++},clamp,lerp:(a,b,k)=>a+(b-a)*k,
  sst(a,b,x){const k=clamp((x-a)/(b-a),0,1);return k*k*(3-2*k)}};
 runInNewContext(code,game);
 function enter(){
  game.mode='seat';game.SEAT.i=3;W.on=true;W.t=0;W.fast=false
 }
 function move(gap,dt=Math.min(.05,gap)){
  t+=gap*1000;game.seatStep(dt);
  assert.equal(game.T,12);
  for(const x of game.cam.position.p||[])assert(Number.isFinite(x))
 }
 return {game,W,H,doc,enter,move,tasks,listeners,menu:x=>menu=x,advance:x=>t+=x,
  said:()=>said,seatTicks:()=>seatTicks}
}
for(const hz of [30,60,120,18,12,8,4,1,.55]){
 const g=tour();g.enter();let n=0,last=0;
 while(g.W.on&&n<900){
  n++;g.move(1/hz);
  assert(g.W.t-last<=.300001);
  assert(g.W.t>last);last=g.W.t
 }
 assert.equal(g.W.on,false);assert.equal(g.said(),1);assert.equal(g.W.k,1);
 assert.equal(g.seatTicks(),0);
 const [x,y,z]=g.game.cam.position.p;
 assert(Math.hypot(x-g.H.eye[0],y-g.H.eye[1],z+g.H.eye[2])<1e-6);
 if(hz>=30)assert(Math.abs(n/hz-5.4)<1/hz+.001);
 else if(hz>=4)assert(Math.abs(n/hz-5.4)<3/hz);
 else assert(n>=18&&n<=22);
 console.log(hz,'Hz to seat in',n,'draws')
}
{
 const g=tour();g.enter();
 for(const gap of [.05,.05,.9,.05,.9,5,.9])g.move(gap);
 assert(Math.abs(g.W.t-.35)<1e-6);
 g.doc.hidden=true;g.listeners.visibilitychange();g.advance(300000);
 g.doc.hidden=false;g.listeners.visibilitychange();g.move(1);
 g.menu(true);g.move(1);g.menu(false);g.move(1);
 assert(Math.abs(g.W.t-.5)<1e-6);
 g.move(.9);g.listeners.keydown({repeat:false});
 const start=g.W.t;g.move(1);assert(Math.abs(g.W.t-start-.45)<1e-6);
 g.listeners.keyup();assert.equal(g.W.fast,false);
 g.game.SEAT.i=2;g.move(.05);assert.equal(g.W.on,false);assert.equal(g.seatTicks(),1)
}
{
 const g=tour({full:true});g.enter();for(let i=0;i<10;i++)g.move(.85);
 assert(Math.abs(g.W.t-.50)<1e-6)
}
{
 const g=tour({phone:true});
 await g.game.SEAT.enter();assert.equal(g.W.t,-1);
 g.tasks.shift().f();g.move(.05);
 g.advance(1200);g.tasks.shift().f();assert.equal(g.W.t,0);
 for(let i=0;i<24&&g.W.on;i++)g.move(.8);
 assert.equal(g.W.on,false);assert.equal(g.tasks.at(-1).n,1700);
 g.game.leaveSeat();assert.equal(g.game.mode,'ride')
}
console.log('Steady refresh, delayed frames, dark handover, visibility, hurry control and early exits passed.');
