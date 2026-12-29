// node source/tests/seat_load.mjs
// Synthetic clocks check that a slow display cannot pin the streaming
// queue to one upload per frame while the player waits for a seat.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {runInNewContext} from 'node:vm';
const text=fs.readFileSync('source/src/00b_stage.js','utf8');
const code=text.slice(text.indexOf('SLO.seatLoad='),text.indexOf('SLO.fill='));
assert(code.length>100);
function sample(){
 let now=0,next=0,id=0,scheduled=[],beats=0,pumps=0;
 const state={
  SOFTWARE:true,document:{hidden:false},SEAT:{wait:0,ok:false},window:{READY:true},
  SLO:{rush:true,on:true,full:false,stopped:()=>false,beat:()=>beats++,pump:n=>{assert.equal(n,6);pumps++}},
  performance:{now:()=>now},
  setTimeout(fn,delay){assert(delay>=10);scheduled.push([fn,now+delay]);assert.equal(scheduled.length,1);return ++id}
 };
 runInNewContext(code,state);
 const advance=dt=>{
  next=now+dt;
  while(scheduled.length&&scheduled[0][1]<=next){const [fn,t]=scheduled.shift();now=t;fn()}
  now=next;
  assert.equal(beats,pumps);
  return beats
 };
 return {state,advance,frame:state.SLO.seatLoad,pending:()=>scheduled.length}
}
for(const stop of [
 s=>s.SOFTWARE=false,s=>s.SLO.full=true,s=>s.window.READY=false,
 s=>s.SLO.on=false,s=>s.SLO.rush=false,s=>s.SEAT.ok=true,s=>s.SEAT.wait=null,
 s=>s.SLO.stopped=()=>true,s=>s.document.hidden=true
]){
 const a=sample();
 stop(a.state);a.frame();assert.equal(a.pending(),0);
 const b=sample();
 b.frame();const count=b.advance(80);assert(count>0);
 stop(b.state);assert.equal(b.advance(450),count);
 assert.equal(b.pending(),0)
}
const run=sample();
for(let i=0;i<60;i++){run.frame();assert.equal(run.advance(16),0)}
// Frame scheduling stalls for 1.4 seconds. The queue keeps moving
// without a synthetic frame or an unbounded loop in a single task.
run.frame();const n=run.advance(1400);assert(n>=85&&n<=100);
run.state.SEAT.wait=null;assert.equal(run.advance(1500),n);
run.state.SEAT.wait=3;run.frame();assert(run.advance(100)>n);
run.state.document.hidden=true;
const hold=run.advance(5000);assert.equal(run.pending(),0);
run.state.document.hidden=false;run.frame();assert(run.advance(500)>hold);
console.log('Shared load turns during 60 regular frames and a simulated 1.4 s stall',0,n)

// Input can arrive after a frame has requested the match and before a
// timer completes the upload. Exercise the same guard at both handoffs.
const passage=fs.readFileSync('source/src/20k_passage.js','utf8');
const bowl=fs.readFileSync('source/src/17d_a_bowl.js','utf8');
const setup=passage.slice(passage.indexOf('const f=goSeat,g=step;'),passage.indexOf('{const f=leaveSeat;'));
const sit=bowl.slice(bowl.indexOf('sit(){SEAT.checkWait'),bowl.indexOf('tick(dt,see){const asked='));
assert(setup&&sit);
for(const frame of [false,true])for(const [mode,moved,expected] of [
 ['ride',0,1],['ride',12,1],['ride',12.01,0],['walk',0,0],['drone',0,0]
]){
 let enters=0;
 const scene={bk:{x:40,n:2},mode:'ride',step(){},SEAT:{enter(){enters++}},
  goSeat(i){scene.SEAT.wait=i},go_:f=>f(),WAYIN:{HOME:0},mobile:false};
 runInNewContext('{'+setup+';this.team={'+sit+'}',scene);
 scene.goSeat(0);
 scene.bk.n+=moved;scene.mode=mode;
 if(frame)scene.step(.05);
 scene.team.sit();
 assert.equal(enters,expected);
 assert.equal(scene.SEAT.wait,null)
}
console.log('Seat handoff respects mode and distance on frames and between frames')
