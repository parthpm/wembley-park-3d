// node source/tests/walk.mjs
// Exercise the actual parking and input code without starting the renderer.
// Use a raised deck so losing the fourth mount argument fails the test.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const source=readFileSync(new URL('../src/20c_ride.js',import.meta.url),'utf8');
function slice(from,to){
 const a=source.indexOf(from),b=source.indexOf(to,a);
 assert(a>=0&&b>a,from);
 return source.slice(a,b);
}
function simulation(){
 const controls=slice('let gpP={};','function padRaw()');
 const travel=slice('function closeToBike(','function toRoad(');
 const mount=slice('function mount(','\n');
 return Function(`
 let mode='ride',gyS,camInit,yaw,ty,pit,tp_,bob,bobA;
 const me={x:0,n:0,y:0,air:true,crouch:1,vn:9},avatar={},bk={roadAssist:true,view:1};
 const STANDS=[],REST={on:false},DRIVE={reset(){}},AREA={far:()=>0,EDGE:700};
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 const hT=()=>0,groundAt=(x,n,y)=>y>6?12:0;
 const doc={remove(){}},document={body:{classList:doc}},touch=false;
 const cam={position:{set(){}},quaternion:{setFromEuler(){}}},_e={set(){}};
 const deny={},messages=[],toast=s=>messages.push(s);
 const check=(id,...args)=>!!deny[id]?.(...args);
 const pushOut=(o,r,y)=>!check('solid',o,r,y),blocked=(...p)=>check('wall',...p);
 const personNear=(...p)=>check('person',...p),deepAt=(...p)=>check('deep',...p);
 const vehPush=(...p)=>check('car',...p),underDeck=(...p)=>check('deck',...p);
 const setMode=m=>{mode=m;if(m!=='ride'){bk.on=false;bk.offT=0}};
 const rin={};
 function rideInput(){Object.assign(rin,{f:1,s:.7,hard:true,wh:true,hop:true,brake:false})}
 ${mount}
 ${controls}
 ${travel}
 mount(-13,560,0,12);
 return {bk,me,rin,deny,messages,changeTravel,rideInput,stepOffPoint,closeToBike,nearestBike,setMode,mode:()=>mode}
 `)();
}

for(const obstacle of ['wall','person','car','deep','deck','solid']){
 const t=simulation();
 t.deny[obstacle]=(x,n)=>(obstacle==='solid'?x.n:n)>560;
 t.changeTravel();
 assert.equal(t.mode(),'walk');
 assert(t.me.n<560,obstacle);
 assert.equal(t.me.air,false);
 assert.equal(t.me.vn,0);
 assert(!t.closeToBike(t.me.x,t.me.n,t.me.y));
 assert(t.closeToBike(-12.5,560,12));
 assert(!t.closeToBike(-12.5,560,0));
 assert.deepEqual(t.nearestBike(),[-13,560,0,12]);
 t.me.n+=30;
 assert.equal(t.nearestBike(),null);
 t.changeTravel();
 assert.equal(t.mode(),'ride');
 assert.deepEqual([t.bk.x,t.bk.n,t.bk.a,t.bk.y,t.bk.view,t.bk.roadAssist],[-13,560,0,12,1,true]);
}
{
 const t=simulation();
 t.deny.wall=()=>true;
 t.changeTravel();
 assert.equal(t.mode(),'ride');
 assert(t.bk.on);
 assert.match(t.messages.at(-1),/room/);
}
{
 const t=simulation();
 t.bk.v=12;
 t.changeTravel();
 t.rideInput();
 assert(t.rin.brake&&!t.rin.f&&!t.rin.hop&&!t.rin.wh&&!t.rin.hard);
 t.bk.v=.4;
 for(const [key,value] of [['air',.1],['hp',.1],['wh',.09]]){
  t.bk[key]=value;
  t.rideInput();await Promise.resolve();
  assert.equal(t.mode(),'ride',key);
  t.bk[key]=0;
 }
 t.rideInput();t.rideInput();await Promise.resolve();
 assert.equal(t.mode(),'walk');
 assert.equal(t.bk.v,0);
 assert(!t.bk.on);
}
for(const cancel of ['drone','button']){
 const t=simulation();
 t.bk.v=-5;
 t.changeTravel();t.rideInput();
 t.bk.v=0;t.rideInput();
 if(cancel==='drone')t.setMode('drone');
 else t.changeTravel();
 await Promise.resolve();
 assert.equal(t.mode(),cancel==='drone'?'drone':'ride');
 assert(!t.bk.offT);
}
console.log('Parking, clearance, braking, cancellation and raised-deck return passed.');
