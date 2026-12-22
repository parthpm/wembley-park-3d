/* ---------- take a seat: six places to watch the match from ---------- */
const SEAT={i:0,k:1,p0:new V3(),q0:new THREE.Quaternion(),from:'ride'};
function goSeat(i){if(!SEATS?.length)return;if(!match)setMatch(true);if(mode!=='seat')SEAT.from=mode==='drone'?'drone':'ride';SEAT.i=(i+SEATS.length)%SEATS.length;SEAT.k=0;SEAT.p0.copy(cam.position);SEAT.q0.copy(cam.quaternion);const s=SEATS[SEAT.i],d=new V3(s.look[0]-s.eye[0],s.look[1]-s.eye[1],-(s.look[2]-s.eye[2])).normalize();yaw=ty=Math.atan2(-d.x,-d.z);pit=tp_=Math.asin(d.y);if(mode!=='seat')setMode('seat');cam.position.set(s.eye[0],s.eye[1],-s.eye[2]);toast(s.name)}
function leaveSeat(){if(SEAT.from==='drone'){cam.position.set(0,120,-330);cam.rotation.set(-.25,0,0,'YXZ');setMode('drone')}else{mount(-7,300,-Math.PI/2);setMode('ride')}capture()}
function seatStep(dt){const s=SEATS[SEAT.i],k=1-Math.exp(-dt*13);yaw+=(ty-yaw)*k;pit+=(tp_-pit)*k;cam.position.set(s.eye[0],s.eye[1]+Math.sin(T*.9)*.004,-s.eye[2]);cam.rotation.set(pit,yaw,0,'YXZ');fovT(keys.ShiftLeft||keys.ShiftRight?24:SEAT.i<3?56:46,dt)}
// near the ground on a match day, or hovering over the bowl
const nearGate=()=>mode==='ride'?Math.hypot(bk.x+6,bk.n-262)<42:mode==='walk'?Math.hypot(me.x+6,me.n-262)<42:mode==='drone'?Math.hypot(cam.position.x,cam.position.z+10)<210:false;
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.repeat)return;if(mode==='seat'){if(e.code==='KeyE'||e.code==='Tab'){e.preventDefault();e.stopImmediatePropagation();leaveSeat()}else if(e.code==='KeyD'||e.code==='ArrowRight')goSeat(SEAT.i+1);else if(e.code==='KeyA'||e.code==='ArrowLeft')goSeat(SEAT.i-1);else if(/^Digit[1-6]$/.test(e.code))goSeat(+e.code[5]-1)}else if(e.code==='KeyE'&&match&&nearGate()){e.stopImmediatePropagation();goSeat(0)}},true);
/* no camera of any kind may sit below the grass or inside a stand: whatever moved it, it ends above the floor of the bowl */
{const f=navigate;navigate=dt=>{f(dt);const p=cam.position;if(p.y<66&&Math.hypot(p.x,p.z)<128){const y=bowlFloor(p.x,-p.z)+(mode==='seat'?.2:.9);if(p.y<y)p.y=y}}}
$('#watch').onclick=()=>{goSeat(0);$('#settings').hidden=true;el.focus();audioOn();capture()};
