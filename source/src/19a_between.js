/* ---------- computers with a fast screen: a picture in between ----------
   A screen of 120 refreshes a second got a picture for every second one: the town takes the page and the card longer than one refresh lasts. But the last picture knows, point by point, how far away everything is.
   So for the refresh in between it is not drawn again but moved: for every point the last pass looks up where the thing that is seen there stood in the last picture, from where the eye will be by then.
   What is near slides more than what is far, as it should; the bike and the hands, which travel with the eye, stay where they are. People and cars take their steps 60 times a second as before.
   The eye's place in between is the last way carried on by half a step. It costs the card the last pass and nothing else.
   And the page gets its work done in two halves, or there would be no refresh free for it: in the refresh in between the town takes its step for the picture to come, in the next one that picture is drawn. Nothing is shown later than before: both together took longer than one refresh already. Only with ?between for now: close to people who walk, their outline frays in it */
const BETW={on:!PHONE&&!SLO.full&&Q.has('between'),n:0,until:0,rest:8000,ready:0,take(){},look(){return false},half(){},done:()=>0,way(){}};
if(BETW.on){const A={p:new V3(),q:new THREE.Quaternion(),m:''},B={p:new V3(),q:new THREE.Quaternion(),m:''},VP=new THREE.Matrix4(),IV=new THREE.Matrix4(),M=new THREE.Matrix4(),p=new V3(),q=new THREE.Quaternion(),one=new V3(1,1,1),u=grade.uniforms,WALKS=/^(ride|drone|walk)$/;
 /* a real picture has been drawn: from here, looking there */
 BETW.take=()=>{A.p.copy(B.p);A.q.copy(B.q);A.m=B.m;B.p.copy(cam.position);B.q.copy(cam.quaternion);B.m=mode;VP.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);IV.copy(VP).invert();BETW.ready=BETW.ready<0?0:Math.min(2,BETW.ready+1)};
 BETW.look=now=>{if(BETW.ready<2||now<BETW.until||A.m!==B.m||mode!==B.m||/* another picture was drawn since, from elsewhere */!IV.equals(u.iVP.value)||!WALKS.test(mode)||dof.enabled||SLO.film||HAND.covered())return false;
  const d=A.p.distanceToSquared(B.p),a=1-Math.abs(A.q.dot(B.q));/* a jump is no way, and who stands still needs nothing in between */if(d>1.2||a>.004||d<1e-7&&a<1e-10)return false;
  p.copy(B.p).multiplyScalar(1.5).addScaledVector(A.p,-.5);q.copy(A.q).slerp(B.q,1.5).normalize();
  // from the points of the new picture straight to those of the old one, worked out in full numbers here: the card's are too coarse for a town
  M.compose(p,q,one).invert().premultiply(cam.projectionMatrix).invert().premultiply(VP);u.wM.value.copy(M);
  if(mode==='ride'){const c=Math.cos(bk.a),s=Math.sin(bk.a);u.wC.value.set(bk.x+c*.2,bk.y,-bk.n-s*.2,bk.a);u.wB.value.set(1.15,.5+1.2*Math.abs(Math.sin(bIn.rotation.x)),.05,2.3)}else if(mode==='drone'){u.wC.value.set(DRONE.position.x,DRONE.position.y,DRONE.position.z,0);u.wB.value.set(.8,.8,-.6,.6)}else u.wB.value.set(0,0,0,0);
  u.wp.value=1;try{grade.again()}finally{u.wp.value=0}BETW.n++;return true};
 /* the refresh in between: first the moved picture, then the step for the next real one. What the clock says otherwise by then is owed to the step after it */
 let ms=0,owe=0,made=0,bad=0;const upset=()=>{if(ms)ms=-1};for(const k of['keydown','keyup','pointerdown','pointerup','click','resize'])addEventListener(k,upset);
 BETW.half=(now,dt)=>{if(ms||now<BETW.until||!WALKS.test(mode)||SLO.film||HAND.covered()||document.hidden)return;BETW.look(now);const t=performance.now();made=clamp(dt+owe,.001,.05);owe=0;step(made);ms=Math.max(.01,performance.now()-t)};
 /* the real one's turn: how long its step took, or 0 when it has none yet. After a key or a press what was worked out may no longer hold: a hair of a step sets it right */
 BETW.done=dt=>{const w=ms;ms=0;if(!w){owe=0;return 0}owe=clamp(dt-made,-.004,.05);if(w<0){step(1e-4);return .01}return w};
 /* so many of the real pictures came late, two seconds running: then the card has nothing to spare, and the ones in between are left out for a while. One such second is a corner of the town that came in, or the ride's first */
 BETW.way=(late,now)=>{bad=late>.12?bad+1:0;if(bad>1&&now>BETW.until&&BETW.n>BETW.was){bad=0;BETW.until=now+BETW.rest;BETW.rest=Math.min(6e4,BETW.rest*2)}BETW.was=BETW.n};BETW.was=0}
