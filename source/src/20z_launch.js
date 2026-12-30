/* The first street view has just been submitted. A software rasteriser
   can queue several more complete views of the parked bike before the
   next key or touch gets a turn. Give it one fence, without waiting on
   either the graphics thread or the event loop. Drawing normally resumes
   at first input, after one completed picture or on a slow driver timeout. */
function launchFrame(gl,wanted){
 const wait=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
 if(!wait)return null;
 gl.flush();
 const until=performance.now()+3000;
 let live=true;
 const events=['pointerdown','keydown','wheel','touchstart','blur','visibilitychange','resize'];
 function clear(){
  if(live){
   live=false;
   if(!gl.isContextLost())gl.deleteSync(wait);
   for(const k of events)removeEventListener(k,clear,true)
  }
 }
 for(const k of events)addEventListener(k,clear,{capture:true,passive:true});
 return function busy(){
  if(!live)return false;
  let gp;
  try{gp=navigator.getGamepads?.()[0]}catch{clear();return false}
  if((!wanted||wanted())&&performance.now()<until&&!document.hidden&&!gl.isContextLost()&&
     !(gp&&(gp.axes.some(a=>Math.abs(a)>.12)||gp.buttons.some(b=>b.pressed)))&&
     gl.clientWaitSync(wait,0,0)===gl.TIMEOUT_EXPIRED)return true;
  clear();return false
 }
}
let entering=null;
