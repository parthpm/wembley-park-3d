/* ---------- take a seat: five places to watch the match from ---------- */
const SEAT={i:0,L:[0,2,3,4,5]/* in the order of the keys. The dugout (1) saw mostly empty grass */,at:0,f:56,k:1,p0:new V3(),q0:new THREE.Quaternion(),from:'ride',pose:null,ok:false,
 pending:null,get wait(){return this.pending},
 set wait(i){this.pending=i;$('#seatWait').hidden=i==null},
 broke:false,/* is there a match to sit down to? */can:()=>LITE<2&&!SEAT.broke};// wait: a seat chosen before the teams are ready
// Show the request until it ends, including a failed load or a change of mode.
// Cancel just the trip. The stadium can finish loading in the background.
{
 const cancel=()=>{
  if(SEAT.wait==null)return;
  SEAT.wait=null;
  SLO.rush=false;
  el.focus()
 };
 $('#cancelSeat').onclick=cancel;
 addEventListener('keydown',e=>{
  if(e.code!=='KeyX'||e.ctrlKey||e.altKey||e.metaKey||e.repeat||SEAT.wait==null||!$('#map').hidden)return;
  e.preventDefault();e.stopImmediatePropagation();cancel()
 },true)
}
/* how one comes in from outside: 17d_a_way_in.js. HOME: the place one is led to */const WAYIN={on:false,t:-1,k:0,HOME:3,D:5.4,
 // The player can choose another destination before a seat is ready or
 // partway down the tunnel. No delayed handoff may take them back inside.
 cancel(){
  if(SEAT.wait!=null){SEAT.wait=null;SLO.rush=false}
  this.interrupt?.()
 }
};SEAT.enter=()=>goSeat(mobile?TVP:WAYIN.HOME);
/* the goal once more. While the one goal of the day is near, the bodies of the twenty-five on the grass, the ball and the net are kept as they were drawn, thirty times a second for the last eleven seconds; the television place shows them again, and slowly where it counts */
const REC={N:330,M:25,F:null,W:0,n:0,k:0,last:0,goal:0,play:0,t:0,X:null,S:{ball:{x:0,y:0,z:0,vx:0,vz:0},own:null,phase:'play',dir:[1,-1],cele:null,hd:null},
 want:S=>!REC.play&&mode==='seat'&&S.half===2&&(S.phase==='play'&&!S.score[1]&&S.clk>4236||S.cele&&S.cele.t===1&&S.T-S.cele.at<3.2),
 save(S,BT,L,P,b,net){if(S.T-REC.last<.031&&S.T>=REC.last)return;if(!REC.F){REC.L=L;REC.W=14+REC.M*3+L;REC.F=new Float32Array(REC.W*REC.N)}if(S.T<REC.last||S.T-REC.last>1)REC.n=0;REC.last=S.T;if(S.cele)REC.goal=S.cele.at;const o=(REC.k=(REC.k+1)%REC.N)*REC.W,F=REC.F;REC.n=Math.min(REC.N,REC.n+1);F[o]=S.T;F[o+1]=b.position.x;F[o+2]=b.position.y;F[o+3]=b.position.z;F[o+4]=b.quaternion.x;F[o+5]=b.quaternion.y;F[o+6]=b.quaternion.z;F[o+7]=b.quaternion.w;F[o+8]=net.x;F[o+9]=net.y;F[o+10]=net.z;F[o+11]=net.w;F[o+12]=S.net.t;for(let i=0;i<REC.M*3;i++)F[o+14+i]=P[i];F.set(BT.subarray(0,L),o+14+REC.M*3)},
 /* is all of it there? */has:()=>!!REC.F&&REC.goal>0&&REC.n>150&&!!window.MSIM&&MSIM.S.score[1]===1,first:()=>REC.F[((REC.k-REC.n+1+REC.N)%REC.N)*REC.W],
 start(done){REC.t=Math.max(REC.first()+.05,REC.goal-6.4);REC.i=(REC.k-REC.n+1+REC.N)%REC.N;while(REC.i!==REC.k&&REC.F[((REC.i+1)%REC.N)*REC.W]<=REC.t)REC.i=(REC.i+1)%REC.N;{const o=REC.i*REC.W,B=REC.S.ball;B.x=REC.F[o+1];B.y=REC.F[o+2]-PY;B.z=5-REC.F[o+3];B.vx=B.vz=0}REC.done=done;REC.play=1},stop(){if(!REC.play)return;REC.play=0;const f=REC.done;REC.done=null;f?.()},
 put(dt,BT,P,b,net){if(mode!=='seat'||SEAT.i!==TVP){REC.stop();return false}const F=REC.F,W=REC.W,g=REC.t-REC.goal;REC.t+=dt*(g<-1.25||g>.35?1:.34);const at=j=>F[j*W];let a=REC.i,c=(a+1)%REC.N;while(a!==REC.k&&at(c)<=REC.t){a=c;c=(a+1)%REC.N}REC.i=a;if(a===REC.k||g>2.5){REC.stop();return false}const o=a*W,p=c*W,k=clamp((REC.t-F[o])/(F[p]-F[o]||1),0,1),m=i=>F[o+i]+(F[p+i]-F[o+i])*k,B=REC.S.ball,x=m(1),z=5-m(3),q=F[o+4]*F[p+4]+F[o+5]*F[p+5]+F[o+6]*F[p+6]+F[o+7]*F[p+7]<0?-1:1;B.vx=(F[p+1]-F[o+1])*30;B.vz=(F[o+3]-F[p+3])*30;B.x=x;B.y=m(2)-PY;B.z=z;b.position.set(x,m(2),m(3));b.quaternion.set(...[4,5,6,7].map(i=>F[o+i]*(1-k)+F[p+i]*k*q)).normalize();net.set(m(8),m(9),m(10),m(11));REC.nt=m(12);for(let i=0;i<REC.M*3;i++)P[i]=m(14+i);for(let i=0,e=14+REC.M*3;i<REC.L;i++)BT[i]=F[o+e+i]+(F[p+e+i]-F[o+e+i])*k;return true}};
function goSeat(i){if(mode==='intro')return;if(mobile&&!SEAT.walk)i=TVP;SEAT.at=T;if(!match)setMatch(true);if(!SEAT.ok){/* the lightest form of the town has no match, and one that broke does not come */if(!SEAT.can()){toast(LITE>1?'This phone shows the town without the match.':'The match can’t be shown just now.');return}SEAT.wait=i;return}if(mode!=='seat'){/* remember exactly where you were */SEAT.from=mode==='drone'||mode==='walk'?mode:'ride';SEAT.pose=SEAT.from==='ride'?[bk.x,bk.n,bk.a,bk.y,bk.view]:SEAT.from==='drone'?[cam.position.clone(),ty,uPit]:[me.x,me.n,me.y,ty,tp_];/* the first time one sits down is the kick-off, whatever the hour was outside: the teams stand ready, the stands are full. Whoever comes back finds the match where it would be by now */const r=window.MSIM?.real;if(r){if(!MATCH.sat||MSIM.S.phase==='pre')r.seek(0);MATCH.sat=true;r.quick=1}}SEAT.i=(i+SEATS.length)%SEATS.length;SEAT.k=0;SEAT.p0.copy(cam.position);SEAT.q0.copy(cam.quaternion);const s=SEATS[SEAT.i],d=new V3(s.look[0]-s.eye[0],s.look[1]-s.eye[1],-(s.look[2]-s.eye[2])).normalize();yaw=ty=Math.atan2(-d.x,-d.z);pit=tp_=Math.asin(d.y);if(mode!=='seat')setMode('seat');cam.position.set(s.eye[0],s.eye[1],-s.eye[2]);SEAT.say=()=>{if(!found.has('The pitch')&&FIND.some(f=>f[0]==='The pitch'))foundOne('The pitch');else if(mobile)toast(s.name)/* the row of seats says it: 17d_a_way_in.js */};if(!SEAT.walk)SEAT.say()}
function leaveSeat(free){const P=SEAT.pose,m=SEAT.from;if(!P)return;SEAT.pose=null;if(m==='ride'){PPL_GR.room=[P[0]+Math.cos(P[2])*2,P[1]+Math.sin(P[2])*2,13]/* and nobody's back right in front of one's eyes */;mount(P[0],P[1],P[2],P[3]);bk.view=P[4]}setMode(m);if(m==='drone'){cam.position.copy(P[0]);ty=yaw=P[1];uPit=P[2];vel.set(0,0,0);droneUp=0}else if(m==='walk'){me.x=P[0];me.n=P[1];me.y=P[2];me.vx=me.vn=0;ty=yaw=P[3];tp_=pit=P[4]}if(!free)capture()}
SEAT.go=d=>{const L=SEAT.L,n=L.length;goSeat(L[(Math.max(0,L.indexOf(SEAT.i))+d+n)%n])};
// while the mouse is held, browsers keep Escape for themselves and only let go of it: that counts as the key too
document.addEventListener('pointerlockchange',()=>{if(mode==='seat'&&!document.pointerLockElement&&document.hasFocus()&&$('#map').hidden)leaveSeat(true)});
function seatStep(dt){if(SEAT.i===TVP)return;/* that camera moves by itself: 20d_match_watch.js */WATCH.gaze(dt);const s=SEATS[SEAT.i],k=1-Math.exp(-dt*45);yaw+=(ty-yaw)*k;pit+=(tp_-pit)*k;cam.position.set(s.eye[0],s.eye[1]+Math.sin(T*.9)*.004+(STG.rise||0),-s.eye[2]);cam.rotation.set(pit,yaw,0,'YXZ');const up=innerWidth<innerHeight,wide=up?72:SEAT.i<4?56:46;/* first the whole bowl; after a few quiet seconds the eyes settle on the play, as they would. A hand that looks round has the wide view back */let f=wide,rest_=SEAT.i>1&&T-SEAT.at>4.5&&T-dLook>5&&!!window.MSIM;if(rest_){const B=MSIM.S.ball,c=cam.position;f=clamp(114.6*Math.atan((up?24:14)/Math.hypot(B.x-c.x,5-B.z-c.z)),up?32:SEAT.i===2?33:21,wide);/* close behind the net one would open the eyes wide just as the ball comes, and the men would shrink: one stays with them, and with the scorer; the stand comes after. At the last whistle everything opens */const S=MSIM.S,g=S.cele?S.T-S.cele.at:-1;if(SEAT.i===2&&!up&&(g>=0?g<8:B.x<-18))f=Math.min(f,g>=0?36:38);if(S.phase==='ft')f=wide}if(T-SEAT.at<.3)SEAT.f=wide;SEAT.f+=(f-SEAT.f)*(1-Math.exp(-dt*(rest_?.7:3.2)));fovT(keys.ShiftLeft||keys.ShiftRight?Math.min(24,SEAT.f*.62):SEAT.f,dt)}
// near the ground on a match day, or hovering over the bowl
const nearGate=()=>mode==='ride'?Math.hypot(bk.x+6,bk.n-262)<42||bk.y>ST1-1&&bk.y<ST1+2&&bk.n>140&&bk.n<262&&Math.abs(bk.x+5)<22/* and all the way to the doors */:mode==='walk'?Math.hypot(me.x+6,me.n-262)<42:mode==='drone'?Math.hypot(cam.position.x,cam.position.z+10)<210:false;
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.repeat)return;if(mode==='seat'){const num=/^(?:Digit|Numpad)([1-9])$/.exec(e.code);if(e.code==='KeyE'||e.code==='Tab'||e.code==='Escape'&&$('#map').hidden){e.preventDefault();e.stopImmediatePropagation();leaveSeat(e.code==='Escape')}else if(e.code==='KeyD'||e.code==='ArrowRight')SEAT.go(1);else if(e.code==='KeyA'||e.code==='ArrowLeft')SEAT.go(-1);else if(num){/* in a seat the numbers are seats, never scenes */e.preventDefault();e.stopImmediatePropagation();if(num[1]<=SEAT.L.length)goSeat(SEAT.L[num[1]-1])}}else if(e.code==='KeyE'&&match&&SEAT.can()&&nearGate()&&!REST.here()){e.stopImmediatePropagation();SEAT.enter()}},true);
/* no camera of any kind may sit below the grass or inside a stand: whatever moved it, it ends above the floor of the bowl */
{const f=navigate;navigate=dt=>{f(dt);const p=cam.position;if(!WAYIN.on/* the passage leads under the rows */&&Math.hypot(p.x,p.z)<128){const y=bowlFloor(p.x,-p.z)+(mode==='seat'?.2:.9);if(p.y<y)p.y=y}/* the opening of the roof, as drawn in 06c */if(wx==='rain')rain.visible=!roofIn.under(p)||Math.abs(p.x)<=66&&p.z<=52&&p.z>=-42}}
