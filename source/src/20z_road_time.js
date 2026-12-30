/* Below 20 frames per second, a single 50 ms step stretches every second
   of the ride. Keep tyre contact, traffic and crowd avoidance on the same
   clock. Only the last step needs a map, sound mix and reflection pass.
   No debt is carried across a menu, a pause or a return to the tab. */
const ROAD_TIME={
 on:!SLO.full&&!Q.has('classicclock'),intermediate:false,
 pressed:-1,slow:0,mode:'',cost:0,extra:0,
 reset(){this.pressed=-1;this.slow=0;this.mode='';this.cost=0},
 // With the bike at rest a single long frame can hide the entire
 // first pedal stroke. Count only the part of it we know the player
 // held the control, and never carry the remainder to another frame.
 held(gap,active){
  const stamp=this.pressed;this.pressed=-1;
  if(stamp<0||!active||gap<=.10||mode!=='ride'||!bk.on||Math.abs(bk.v)>.10||
     !(keys.KeyW||keys.ArrowUp||mb.go||stickOn&&padV[1]<-.2)||
     keys.KeyQ||keys.KeyS||keys.ArrowDown||mb.back)return 0;
  const dt=(performance.now()-stamp)*.001;
  return dt>.10&&dt<4?Math.min(.2,gap,dt):0
 },
 advance(dt,gap,active,run,held=0){
  let n=1,d=Math.min(.05,dt);
  if(!active||gap>4&&!held||!(gap>0)){
   this.reset();run(d);return
  }
  if(this.mode!==active){this.reset();this.mode=active}
  // Ignore one-off stalls and the small timestamp jitter around 20 Hz.
  if(gap<=.051)this.slow=Math.max(0,this.slow-1);
  else this.slow=Math.min(this.slow+1,4);
  // A draw may have blocked the final submit. Charge only the extra
  // steps against one quarter of the last frame, keeping 75% for display.
  const before=performance.now(),budget=Math.min(250,gap*250);
  if(held||this.slow>=2&&gap>.051){
   // A single update must not carry a moving rider an entire metre
   // through a crowd before another steering input can arrive. Constrain
   // severe stalls at cycling speed, retaining full time down to 10 Hz.
   // At a standing start allow the longer catch-up while the tyre moves
   // only centimetres. Braking distance is still integrated in 50 ms or less.
   const reach=active==='ride'&&gap>.10?Math.max(.10,.50/(Math.abs(bk.v)+.35)):.20;
   const wanted=held|| (gap>.10?Math.min(.20,reach,gap):dt);
   // Give input and the next draw priority on a CPU-bound machine.
   const limit=1+Math.floor(budget/Math.max(.5,this.cost));
   n=Math.min(4,limit,Math.ceil(wanted/.05));
   d=Math.min(.05,wanted/n)
  }
  let taken=0,middle=0;
  try{
   // Stop if a transition or a slow step has consumed the budget.
   while(taken+1<n){
    this.intermediate=true;
    run(d);taken++;this.extra++;middle=performance.now()-before;
    if(middle+this.cost>budget||mode!==active||SLO.win)break
   }
  }finally{this.intermediate=false}
  run(d);
  // Intermediate steps never upload or draw. Measure their cost
  // directly whenever one ran, using the whole step as a fallback.
  const cost=taken?middle/taken:performance.now()-before;
  // A single driver stall should not slow the next minute of cycling.
  this.cost=this.cost?this.cost*.60+.40*Math.min(cost,this.cost*3):cost
 }
};
for(const e of ['visibilitychange','pagehide','blur','focus','resize'])
 addEventListener(e,()=>ROAD_TIME.reset(),true);

// These observers never claim the input. The ride still chooses the
// gear, controls, grip and assistance at every physics step.
if(ROAD_TIME.on){
 const pedalDown=e=>{
  if(!e.isTrusted||e.repeat||!window.RIDE||!window.READY||mode!=='ride'||
     !bk.on||Math.abs(bk.v)>.10||HAND.covered()||document.hidden)return;
  if(e.type==='keydown'?!['KeyW','ArrowUp'].includes(e.code):
    e.target!==el&&!e.target.closest?.('#pad,#padz'))return;
  ROAD_TIME.pressed=performance.now()
 };
 for(const k of ['keydown','pointerdown'])addEventListener(k,pedalDown,{passive:true,capture:true})
}
