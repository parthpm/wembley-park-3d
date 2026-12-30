import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const js=readFileSync(new URL('../src/20z_road_time.js',import.meta.url),'utf8');
function simulate(){
 const events={},steps=[];
 let ms=0,cost=2;
 const env={performance:{now:()=>ms},Q:new URLSearchParams(),mode:'ride',SLO:{},bk:{v:0},
  addEventListener(k,f){events[k]=f}};
 const clock=runInNewContext(js+'\nROAD_TIME',env);
 const frame=(gap,active=env.mode)=>{
  const p=steps.length;
  clock.advance(Math.min(.1,gap),gap,active,d=>{steps.push({d,extra:clock.intermediate});ms+=cost});
  const slice=steps.slice(p);
  assert.ok(slice.length>=1&&slice.length<=4);
  assert.ok(slice.every(x=>x.d>=0&&x.d<=.05));
  assert.deepEqual(slice.map(x=>x.extra),slice.map((x,i)=>i<slice.length-1));
  return slice.reduce((n,x)=>n+x.d,0)
 };
 return {events,steps,clock,frame,cost:n=>cost=n,env}
}
for(const hz of [120,60,30,25,20,16,15,12,10,8,6,5,1]){
 const {frame,clock}=simulate();
 const dt=1/hz;
 assert.equal(frame(dt),Math.min(dt,.05));
 for(let i=0;i<120;i++)assert.ok(Math.abs(frame(dt)-Math.min(.20,dt))<1e-7);
 if(hz>=20)assert.equal(clock.extra,0)
}
for(const speed of [-3,2,3,4,5,6,8,11]){
 const {frame,env}=simulate();
 env.bk.v=speed;
 frame(1);
 const step=frame(1);
 assert.ok(step>=.10&&step<=.20);
 assert.ok(Math.abs(speed*step)<=Math.max(.5,Math.abs(speed)*.10)+1e-6);
 assert.equal(frame(.10),.10)
}
const {frame,events,clock,cost,env}=simulate();
for(const event of ['visibilitychange','blur','focus','pagehide','resize']){
 assert.equal(frame(.9),.05);assert.equal(frame(.9),.2);
 events[event]();
}
assert.equal(frame(20),.05);
assert.equal(frame(.12),.05);
assert.equal(frame(.12),.12);
env.mode='drone';
assert.equal(frame(.12),.05);
assert.equal(frame(.1),.1);
assert.equal(frame(.2,false),.05);
assert.equal(frame(.2),.05);
cost(95);
assert.equal(frame(.2),.1); // pre-empted after one extra
for(let i=0;i<6;i++)frame(.2);
assert.equal(frame(.2),.05);
cost(2);
for(let i=0;i<25;i++)frame(.2);
assert.equal(frame(.2),.2);
assert.throws(()=>clock.advance(.1,.12,'drone',()=>{throw Error('stop')}),/stop/);
assert.equal(clock.intermediate,false);
console.log('Cadences from 1 to 120 Hz, handover, time limits and foreground recovery passed');
