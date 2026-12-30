/* Below 20 frames per second, a single 50 ms step stretches every second
   of the ride. Keep tyre contact, traffic and crowd avoidance on the same
   clock. Only the last step needs a map, sound mix and reflection pass.
   No debt is carried across a menu, a pause or a return to the tab. */
const ROAD_TIME={
 on:!SLO.full&&!Q.has('classicclock'),intermediate:false,
 slow:0,mode:'',cost:0,extra:0,
 reset(){this.slow=0;this.mode='';this.cost=0},
 advance(dt,gap,active,run){
  let n=1,d=Math.min(.05,dt);
  if(!active||gap>4||!(gap>0)){
   this.reset();run(d);return
  }
  if(this.mode!==active){this.reset();this.mode=active}
  // Ignore one-off stalls and the small timestamp jitter around 20 Hz.
  if(gap<=.051)this.slow=Math.max(0,this.slow-1);
  else this.slow=Math.min(this.slow+1,4);
  // A draw may have blocked the final submit. Charge only the extra
  // steps against one quarter of the last frame, keeping 75% for display.
  const before=performance.now(),budget=Math.min(250,gap*250);
  if(this.slow>=2&&gap>.051){
   // A single update must not carry a moving rider an entire metre
   // through a crowd before another steering input can arrive. Constrain
   // severe stalls at cycling speed, retaining full time down to 10 Hz.
   // At a standing start allow the longer catch-up while the tyre moves
   // only centimetres. Braking distance is still integrated in 50 ms or less.
   const reach=active==='ride'&&gap>.10?Math.max(.10,.50/(Math.abs(bk.v)+.35)):.20;
   const wanted=gap>.10?Math.min(.20,reach,gap):dt;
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
