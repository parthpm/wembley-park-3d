// node source/tests/passage.mjs
// Exercise the camera and park/remount code with a compositor clock that
// keeps advancing even if simulation steps and completed draws are rare.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const src=k=>read('../src/'+k+'.js');
const THREE=Function(read('../../data/renderer.js')+';return WPRenderer')();
const V3=THREE.Vector3,cam=new THREE.PerspectiveCamera(),noop=()=>{};
const ride=src('20c_ride'),loop=src('21_loop'),seat=src('20e_seat');
const entrance=seat.slice(seat.indexOf('const WAYIN='),seat.indexOf(';SEAT.enter='))+';';
const parking=ride.slice(ride.indexOf('let parkView='),ride.indexOf('function nearestBike'));
const safety=loop.slice(loop.indexOf('window.NANS=0;const NET='),loop.indexOf('{const f=navigate;'));
const active=new Set(),loads=[];
let time=0,reduced=false,texture;
function element(){
 return {children:[],style:{},classList:{remove:noop},setAttribute:noop,
  append(...items){this.children.push(...items)},
  animate(keys,{delay=0,duration,iterations=1,fill}){
   const start=time+delay,from=+keys[0].opacity,to=+keys.at(-1).opacity;
   const a={start,end:start+duration*iterations,from,to,fill,cancel(){active.delete(a)}};
   active.add(a);return this.last=a
  }}
}
function advance(ms,dispatch=true){
 time+=ms;
 if(dispatch)for(const a of active)if(!a.done&&a.end<=time){
  a.done=true;a.onfinish?.();
  if(!['both','forwards'].includes(a.fill))a.cancel()
 }
}
const clamp=(x,l,h)=>Math.min(h,Math.max(l,x)),lerp=(a,b,k)=>a+(b-a)*k;
const bk={x:-13,n:569,y:1,a:-1.57,v:0,view:1,on:true,air:0,wh:0};
const document={createElement:element,head:element(),body:element()};
const env={document,window:{RIDE:true,APP:{fr:0}},performance:{now:()=>time},
 getComputedStyle:({last:a})=>({opacity:lerp(a.from,a.to,clamp((time-a.start)/(a.end-a.start),0,1))}),
 matchMedia:()=>({matches:reduced}),addEventListener:noop,setInterval:noop,
 canv:()=>[{toDataURL:noop},{createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData:i=>texture=i.data}],
 THREE,V3,cam,bk,clamp,lerp,sst:(a,b,x)=>{const u=clamp((x-a)/(b-a),0,1);return u*u*(3-2*u)},
 _e:new THREE.Euler(),wx:'clear',tod:14,U:{uNight:{value:0}},Q:new Set(),
 SLO:{window:()=>({then:f=>loads.push(f)})},SEAT:{},REST:{},MOM:{gaze:{t:2}},LIGHT:{},
 grade:{uniforms:{bar:{value:0}}},comp:{render:noop},lightSnap:noop,hit:()=>false,
 T:1,cs:{},vel:new V3(),yaw:0,pit:0,ty:0,tp_:0,uPit:0,aPit:0,roll:0,dTurn:0,
 mode:'ride',touch:false,avatar:{},me:{},PLAY:m=>m==='ride'||m==='walk',
 setMode:m=>{env.mode=m;bk.on=m==='ride'},mount:(x,n,a,y)=>Object.assign(bk,{x,n,a,y,on:true}),
 stepOffPoint:()=>({x:bk.x+.8,n:bk.n,y:bk.y}),shadows:noop,goSeat:i=>{env.SEAT.wait=i},leaveSeat:noop,
 nextView:noop,sfx:noop,hands:noop,lap:noop,step:dt=>{env.navigate(dt);env.shadows()},
 navigate:()=>{const p=env.mode==='ride'?bk:env.me;cam.position.set(p.x,p.y+1.5,-p.n)}
};
env.navigate();
const {V,NET}=runInNewContext(entrance+parking+src('20k_passage')+safety+';({V:VIEW,NET})',env);
const cloud=document.body.children[0],jump=n=>env.jump(()=>{bk.n=n});
const tick=(ms=50,draw=true,dispatch=true)=>{
 advance(ms,dispatch);env.step(Math.min(ms/1000,.05));
 if(draw)env.window.APP.fr++
};
function clear(){
 assert.equal(cloud.style.visibility,'hidden','cloud left over the game');
 assert.equal(active.size,0,'old fades or wisps still running')
}

// Reproduce the Olympic Steps jump followed by P, walking, P again
// and requesting a seat while the teams are still loading.
env.SEAT.wait=3;env.SLO.rush=true;
jump(285);assert.equal(env.SEAT.wait,null);assert.equal(env.SLO.rush,false);
tick(600);tick(600);assert(V.shut&&V.far&&V.st===0);
env.changeTravel();assert.equal(env.mode,'walk');
tick(900);const covered=cloud.last.to===1&&V.st===1;
env.me.n-=.2;tick(900);env.changeTravel();assert.equal(env.mode,'ride');
tick(900);tick(900);tick(900);env.goSeat(3);assert.equal(env.SEAT.wait,3);
advance(87000);clear();assert(covered);env.SEAT.wait=null;V.stop();tick();
assert.match(document.head.children[0].textContent,/#cloud i\{[^}]*opacity:0/);
for(let i=0;i<96;i++)for(const p of [i,95*96+i,i*96,i*96+95])assert.equal(texture[4*p+3],0);
console.log('Dismount and remount during a covered jump release the cloud. Idle wisps and texture edges are transparent.');

// Interrupted fades resume at their current opacity. Late animation
// callbacks and a late district load belong to the previous journey.
jump(950);const first=cloud.last,ready=loads.at(-1);
tick(180);jump(300);const opening=cloud.last;
assert.equal(opening.from,.5);jump(50);
first.onfinish();opening.onfinish();ready();
assert(!V.shut&&!V.ready);assert.equal(cloud.style.visibility,'visible');
V.stop();advance(220);clear();tick();

// Time alone cannot uncover an undrawn view or move the camera before
// the compositor confirms full coverage. Simulate a missed paint too.
jump(1000);const origin=cam.position.z;
tick(2500,true,false);assert.equal(V.st,0);assert(Math.abs(cam.position.z-origin)<40);
tick(1100,false);assert.equal(V.st,1);assert(Math.abs(cam.position.z+1000)<40);
tick(1100,false);tick(1100);assert.equal(V.st,1);assert.equal(cloud.last.to,1);
tick(1100);assert.equal(V.st,2);advance(300);clear();
console.log('A delayed finish and skipped draws keep the destination covered until one frame is drawn.');

// Smooth displays retain the climb, short covered pause and descent.
for(const hz of [30,60,120]){
 V.stop();tick();const start=time;jump(bk.n===285?800:285);loads.at(-1)();
 while(V.st!==2&&time-start<1500)tick(1000/hz);
 assert(time-start>=350&&time-start<450);assert.equal(V.st,2);
 while(V.on&&time-start<1500)tick(1000/hz);
 assert(!V.on&&time-start>=950&&time-start<1100);clear();
 assert.equal(cam.position.z,-bk.n)
}
for(const reason of ['camera','film','recovery','stop','hidden','reduced','shot','full']){
 jump(bk.n===285?800:285);tick(350);assert(V.on&&V.far&&V.shut,reason);
 if(reason==='camera'){cam.position.x+=10;tick()}
 else if(reason==='film'){env.SLO.film=true;tick();env.SLO.film=false}
 else if(reason==='recovery'){
  NET(.05,0);NET(.05,1);cam.position.x=V.p.x=NaN;
  assert(NET(.05,0));assert(Number.isFinite(cam.position.x))
 }else if(reason==='stop')V.stop();
 else{
  document.hidden=reason==='hidden';env.SLO.full=reason==='full';
  reduced=reason==='reduced';if(reason==='shot')env.Q.add('shot');
  env.nextView();clear();
  document.hidden=env.SLO.full=reduced=false;env.Q.clear()
 }
 assert(!V.on&&!V.far,reason);advance(300);clear();tick()
}
console.log('Normal 30/60/120 Hz timing, stale callbacks, camera replacement, recovery, film and skip paths passed.');
