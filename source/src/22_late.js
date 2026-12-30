/* ---------- the second part is built: bring it to life ---------- */
Object.assign(APP,{VS,laneOff});
for(const _ of solidGen()); // a pause between batches
// Placements so far used the original outer survey. The same point
// queries can now see the painted railway and planting beds.
cCls.publish();
for(const k of['f','dm']){
 const flat=RFD[k];
 RFD[k]=thin(flat,RFW,RFH);
 if(RFD[k].d.buffer!==flat.buffer)gone(flat)
}
PAVE_H.thin();
if(mobile){/* plain open country out to the haze instead of the mapped city */const g=new THREE.RingGeometry(520,7000,48,1).rotateX(-Math.PI/2).translate(-65,-6,-360),q=new THREE.Mesh(g,M(0x66705a,1));q.receiveShadow=false;scene.add(q)}
// Full mobile builds have already filled the stands in SLO.game.
// In manual screenshot mode there is no animation loop to resume
// the deferred players. Include them before READY in this mode.
// Ordinary phone visits continue to fetch them at the gates.
if(SLO.full&&LITE===1){
 if(Q.has('shot')){await SLO.teams();TEAM_.out()}
 else TEAM_.st=9
}
findLeaves();setMatch(SLO.full?!Q.has('shot'):match);
SLO.tail=true;await SLO.show();SLO.tail=false;await TEAM_.run;SLO.movers();
if(LITE)while(HOLD.on&&RO.tick(true))await frames(1);/* the shops round the start: otherwise they are furnished one after another in the first seconds of the ride */
/* The last show has finished. The floor can still add its first draw while
   the film is on, and waits for us to take it out of the queue. */
while(HOLD.on&&FLOOR.busy){if(PRE.todo.length)PRE.draw(1);await frames(1)}
/* The build inserts a deadline check between statements. Remove the deadline
   before switching off the only thing that can resume a paused build. */
SLO.end=1e18;SLO.on=false;SLO.add?.();
if(SLO.full){if(!Q.has('shot'))ride1();else{comp.render();$('#load')?.remove();document.body.classList.remove('cover');window.RIDE=performance.now()}}
SLO.t2=performance.now();/* what is no longer needed in ordinary memory goes, a little at a time */if(SLO.full)leanAll();else{const all=()=>scene.children.forEach(q=>LEAN.q.push({q,t:0}));all();[12,40].forEach(s=>setTimeout(()=>{LEAN.I?.clear();all();LEAN.q.push({q:'END',t:0})},s*1000));setInterval(leanNew,120)}window.READY=true;if(LITE){/* the film may still be in front: use what is left of it */PARK.look();(async()=>{for(let i=0;i<40&&FLOOR.on&&HOLD.on&&!FLOOR.ok;i++){FLOOR.look(1/60);await frames(1)}await frames(20);/* a film that is over hands over now: nothing may be half done then */while(HOLD.on&&SLO.inner.length&&!SLO.on)await SLO.indoor(2)})()}try{localStorage.setItem('wpu-seen',KEEP.ver)}catch{}ZONE.watch();setTimeout(()=>{lived();KEEP.sweep()},LITE?12e3:8e3);
