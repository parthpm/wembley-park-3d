// Exercise the actual tunnel camera, including the first turn after
// the dark handover. Neither simulation time nor the seat is advanced here.
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';
const s=readFileSync(new URL('../src/17d_a_way_in.js',import.meta.url),'utf8');
const code=s.slice(0,s.indexOf('/* the five places'));
const seat=readFileSync(new URL('../src/20e_seat.js',import.meta.url),'utf8');
const passage=readFileSync(new URL('../src/20k_passage.js',import.meta.url),'utf8');
const navigation=readFileSync(new URL('../src/20_navigation.js',import.meta.url),'utf8');
// Check the handler after stage.cjs has inserted pauses too. A published
// app.*.js can be passed as the first argument in place of the built page.
const bundle=readFileSync(process.argv[2]||new URL('../../index.html',import.meta.url),'utf8');
const at=bundle.indexOf('SEAT.enter=',bundle.indexOf('const W=WAYIN,m=BOWLT'));
const next=bundle.indexOf('const yw=(x,n)',at);
assert(at>0&&next>at);
const handler=bundle.slice(at,next).replace(/if\(SLO\.due\(\)\)await breathe\(\d+\);\s*$/,'');
const stagedCode=code.slice(0,code.indexOf('SEAT.enter='))+handler+code.slice(code.indexOf('const yw=(x,n)'));
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
function tour({full=false,phone=false,staged=false}={}){
 let t=0,menu=false,said=0,seatTicks=0;
 const listeners={},tasks=[];
 const H={};
 const doc={body:{append(){},classList:{remove(){},add(){}}},
  createElement:()=>({setAttribute(){},style:{},animate:()=>({cancel(){}})}),
  addEventListener:(n,f)=>listeners[n]=f,hidden:false};
 const game={PY:1,BOWLT:{mouths:{2:[70,20,30,0,0,6,.35]}},SEATS:{3:H},
  SEAT:{ok:true,i:3,say:()=>said++},document:doc,mode:'ride',innerWidth:phone?390:960,
  innerHeight:phone?844:540,cam:{position:{set(...x){this.p=x}},rotation:{set(){}},updateProjectionMatrix(){},fov:66},
  SLO:{full,ready:()=>true},ZONE:{busy:false},PRE:{todo:[]},mobile:phone,
  $:()=>({classList:{remove(){}}}),HAND:{covered:()=>menu},
  matchMedia:()=>({matches:false}),getComputedStyle:()=>({opacity:'0'}),T:12,
  addEventListener:(n,f)=>listeners[n]=f,performance:{now:()=>t},setTimeout:(f,n)=>tasks.push({f,n}),
  VIEW:{stop(){}},leaveSeat(){game.mode='ride'},goSeat(i){game.mode='seat';game.SEAT.i=i},
  seatStep(){seatTicks++},clamp,lerp:(a,b,k)=>a+(b-a)*k,
  sst(a,b,x){const k=clamp((x-a)/(b-a),0,1);return k*k*(3-2*k)}};
 const W=game.WAYIN=runInNewContext(seat.slice(seat.indexOf('const WAYIN='),seat.indexOf(';SEAT.enter='))+';WAYIN',game);
 game.go_=f=>f();
 runInNewContext((staged?stagedCode:code)+'\n'+passage.slice(passage.indexOf(' jump=f=>'),passage.indexOf(' parkView=')),game);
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
// An expired work budget must never defer the input itself. Simulate a
// redirect before the next build slice, on either side of team readiness.
for(const ready of [true,false]){
 const g=tour({staged:true}),a=g.game,paused=[];
 a.SLO.due=()=>true;a.breathe=()=>new Promise(resolve=>paused.push(resolve));
 a.SEAT.ok=ready;
 if(!ready)a.goSeat=i=>{a.SEAT.wait=i};
 const pending=a.SEAT.enter();
 a.jump(()=>{});
 a.SLO.due=()=>false;
 for(const resume of paused)resume();
 await pending;
 assert(!g.W.on&&a.SEAT.wait==null,'a paused build stole a later map choice');
 for(const t of g.tasks)t.f();
 assert.equal(a.mode,'ride');assert.equal(g.said(),0);
 assert.equal(paused.length,0)
}
// Choosing a different landmark on the map never calls leaveSeat(). Exercise
// the actual jump while waiting for teams, fading in and inside the tunnel.
{
 const g=tour(),a=g.game;
 a.SEAT.wait=3;a.SLO.rush=true;
 a.jump(()=>{});
 assert.equal(a.SEAT.wait,null);assert.equal(a.SLO.rush,false);
 a.bk={x:1,n:1};a.toast=()=>{};a.ZONE.busy=true;
 let resolve;
 a.SLO.window=()=>new Promise(done=>resolve=done);
 const late=a.SEAT.enter();
 a.jump(()=>{});resolve();await late;
 assert.equal(g.W.on,false);assert.equal(a.mode,'ride');
 a.ZONE.busy=false;
 await a.SEAT.enter();
 const first=g.tasks.find(t=>t.n===180);
 a.jump(()=>{});assert.equal(g.W.on,false);
 await a.SEAT.enter();first.f();assert.equal(a.mode,'ride','a cancelled request resumed');
 g.tasks.at(-1).f();assert.equal(a.mode,'seat');
 g.advance(1200);g.tasks.at(-1).f();
 for(let i=0;i<20;i++)g.move(.05);
 assert(g.W.on&&g.W.k>0&&g.W.k<.5);
 g.listeners.keydown({repeat:false});
 a.jump(()=>{a.mode='walk'});
 assert.equal(g.W.on,false);assert.equal(g.W.fast,false);assert.equal(g.said(),0);
 await a.SEAT.enter();assert(g.W.on,'can enter again after cancelling')
}
{
 const g=tour(),a=g.game;g.enter();a.SEAT.pose=[1,2,3];
 const start=navigation.indexOf('function setMode(m)');
 const switchMode=runInNewContext(navigation.slice(start,navigation.indexOf('if(document.pointerLockElement',start))+'mode=m};setMode',a);
 switchMode('drone');assert.equal(g.W.on,false);assert.equal(a.SEAT.pose,null)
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
