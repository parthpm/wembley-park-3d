/* ---------- the way in: out of the dark passage into the light and the noise ----------
   Whoever goes in to the match does not land in a seat. It gets dark, the crowd sounds as it does through concrete, and one walks out of a real way into the lower tier (BOWLT.mouths, 06b_bowl_detail.js)
   until the whole bowl lies open. What the card has to do for the stadium happens in the dark. A key hurries it; whoever wants less motion simply sits there. */
{const W=WAYIN,m=BOWLT.mouths[2],ux=Math.cos(m[6]),un=Math.sin(m[6]),s0=-(m[5]+2.1),L=.65-s0,H=SEATS[W.HOME],calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;let rate=1,said=false,a=null;
 /* the place one comes out at is one's own: the corner of the lower tier, with the near goal, the benches and the open roof in one view */
 H.eye=[m[0]+ux*.65,m[1]+1.62,m[2]+un*.65];H.look=[8,PY+7.5,2];
 const dark=document.createElement('div');dark.id='dark';dark.setAttribute('aria-hidden','true');dark.style.cssText='position:fixed;inset:0;z-index:1;pointer-events:none;background:#08090b;opacity:0';document.body.append(dark);
 const fade=(to,ms)=>{const from=getComputedStyle(dark).opacity;a?.cancel();dark.style.opacity=to;a=dark.animate([{opacity:from},{opacity:to}],{duration:ms,easing:'ease-in-out'})},end=()=>{W.on=false;W.k=1;document.body.classList.remove('dark');fade(0,200)};W.fade=fade;
 /* The street stays for as long as there is anything to wait for: the teams, programs still being made. The dark covers the change alone, a few pictures. It used to come first, and a phone stood black for a second and a half */
 let due=false,request=0;
 W.interrupt=()=>{request++;due=false;if(W.on){W.fast=false;end()}};
 const words=()=>{$('#head').classList.remove('show');$('#toast').classList.remove('show')};W.pend=0;
 // The walk through the tunnel is a camera move. A slow display may
 // draw only one frame a second, turning 5.4 seconds into two minutes.
 // Keep the existing camera path and hurry control. After two slow
 // intervals let the camera catch up, always showing at least 18 views
 // at normal walking speed. The match and the bike keep their own clock.
 const arrival={
  reset(){this.last=null;this.slow=false},
  tick(dt){
   if(SLO.full||document.hidden||HAND.covered()||!(dt>0)){
    this.reset();return dt
   }
   const now=performance.now(),gap=(now-(this.last??now))*.001;
   this.last=now;
   const slow=gap>.052&&gap<4;
   const elapsed=slow&&this.slow?Math.max(dt,Math.min(.30,gap)):dt;
   this.slow=slow;
   return elapsed
  }
 };
 document.addEventListener('visibilitychange',()=>arrival.reset());
 // Register the request during the input event. stage.cjs inserts pauses
 // into async functions here. A pause before registration would let a later
 // map jump cancel nothing, only for this request to start after the jump.
 SEAT.enter=()=>{
  if(W.on||due||mode==='seat')return;
  if(SLO.full||calm()||document.hidden){goSeat(mobile?TVP:W.HOME);return}
  if(!SEAT.ok){$('#head').classList.remove('show');goSeat(mobile?TVP:W.HOME);return}
  const id=++request;
  const start=()=>{
   words();document.body.classList.add('dark');W.on=true;W.t=-1;W.f=W.k=0;W.fast=false;rate=1;said=false;fade(1,170);
   setTimeout(()=>{
    if(!W.on||id!==request)return;
    VIEW.stop();SEAT.walk=true;
    try{goSeat(W.HOME)}finally{SEAT.walk=false}
    if(mode!=='seat')return end();
    // Show the tunnel once it has been drawn, waiting at most one second.
    const t0=performance.now(),light=()=>{
     if(!W.on||id!==request)return;
     if(W.f<6&&performance.now()-t0<1000)return setTimeout(light,12);
     arrival.reset();W.t=0;document.body.classList.remove('dark');fade(0,800)
    };
    light()
   },180)
  };
  if(!ZONE.busy&&!PRE.todo.length&&!SLO.inn&&SLO.ready())return start();
  const m=mode,x=bk.x,n=bk.n;
  due=true;toast('The teams are coming out…');
  return Promise.race([SLO.window(150,{}),new Promise(r=>setTimeout(r,1500))]).then(()=>{
   if(id!==request)return;
   due=false;
   if(mode!==m||W.on||m==='ride'&&Math.hypot(bk.x-x,bk.n-n)>12)return;
   start()
  })
 };
 const yw=(x,n)=>Math.atan2(-x,n),yIn=yw(ux,un),turn=(a,b,k)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*k;
 {const f=seatStep;seatStep=dt=>{if(!W.on)return f(dt);if(SEAT.i!==W.HOME){end();return f(dt)}
  if(W.t>=0){
   const elapsed=arrival.tick(dt);
   rate+=((W.fast?3:1)-rate)*(1-Math.exp(-elapsed*5));
   W.t+=Math.min(.45,elapsed*rate)
  }
  /* in the dark the card draws the way once from its end and its middle, so that nothing is new to it when it gets light */const up=innerWidth<innerHeight,k=W.t<0?[1,1,.6,.6,.3][W.f=(W.f|0)+1]??0:clamp(W.t/W.D,0,1),q=clamp((k-.78)/.22,0,1),e=(k<.78?k:.78+.22*(q-q*q/2))/.89/* a steady walk that comes to rest */,s=s0+L*e,l=[H.look[0]-H.eye[0],H.look[1]-H.eye[1],H.look[2]-H.eye[2]],go=1-sst(.78,1,k);W.k=W.t<0?0:k;
  /* the eyes: straight ahead in the passage, up to the roof as it opens, then down to the play */
  ty=yaw=turn(yIn,yw(l[0],l[2]),sst(.52,.99,k));const p1=Math.atan2(l[1],Math.hypot(l[0],l[2]));tp_=pit=lerp(.015,p1+(up?.09:0),sst(.6,1,k))+.13*sst(.34,.62,k)*(1-sst(.6,1,k));
  cam.position.set(m[0]+ux*s,m[1]+1.62-.022*(1-Math.cos(s*Math.PI*2/.74))*go,-(m[2]+un*s));cam.rotation.set(pit,yaw,Math.sin(s*Math.PI/.74)*.0035*go,'YXZ');const v=lerp(up?82:66,up?74:56,sst(.35,1,k));if(Math.abs(cam.fov-v)>.01){cam.fov=v;cam.updateProjectionMatrix()}
  if(W.t<0)return;if(k>.86&&!said){said=true;if(!mobile)SEAT.say?.()}if(k>=1){W.on=false;dLook=T;/* a phone is too small to follow the play from here: a moment to look round, then up to the television place */if(mobile)setTimeout(()=>{if(mode!=='seat'||SEAT.i!==W.HOME)return;fade(1,200);setTimeout(()=>{if(mode==='seat'&&SEAT.i===W.HOME){SEAT.walk=2;try{goSeat(TVP)}finally{SEAT.walk=false}SEAT.say()}fade(0,380)},230)},1700)}}}
 {const f=leaveSeat;leaveSeat=q=>{document.body.classList.remove('dark');W.on=false;W.fast=false;fade(0,120);return f(q)}}
 for(const k of['keydown','pointerdown'])addEventListener(k,e=>{if(W.on&&W.t>=0&&!e.repeat)W.fast=true},{passive:true,capture:true});for(const k of['keyup','pointerup'])addEventListener(k,()=>{W.fast=false},{passive:true,capture:true})}
/* the five places, on show when one sits down or changes, so that nobody has to guess the keys */
if(!mobile){const o=document.createElement('div');o.id='seats';o.className='panel seg';o.setAttribute('role','group');o.setAttribute('aria-label','Seats');const st=document.createElement('style');st.textContent=`#seats{left:0;right:0;margin:0 auto;width:max-content;bottom:var(--b);transform:translateY(14px);display:flex;gap:1px;padding:4px;z-index:5;opacity:0;visibility:hidden;transition:opacity .5s,transform .5s var(--e),visibility 0s .5s}#seats.show{opacity:1;visibility:visible;transform:none;transition:opacity .3s,transform .4s var(--e)}#seats button{display:flex;align-items:center;gap:7px;padding:0 15px 1px 13px;font-size:15.5px;flex:none}#seats kbd{min-width:0;padding:0;background:none;box-shadow:none;font-weight:500;opacity:.5}@media(max-width:1180px){#seats kbd{display:none}}@media(max-width:900px){#seats{display:none}}`;document.head.append(st);
 ['Pitchside','Behind the goal','Lower tier','Upper tier','TV camera'].forEach((n,j)=>{const i=SEAT.L[j],b=document.createElement('button'),k=document.createElement('kbd');k.textContent=j+1;b.append(k,n);b.onclick=()=>{goSeat(i);el.focus();capture()};o.append(b)});document.body.append(o);
 let till=0,was=-2;setInterval(()=>{const on=mode==='seat'&&!WAYIN.on&&!REC.play&&$('#map').hidden,i=on?SEAT.i:-1,now=performance.now();if(i!==was){if(on){till=now+(was<0?9000:3500);o.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',SEAT.L[j]===i))}was=i}o.classList.toggle('show',on&&(now<till||!locked()&&!noLock))},100)}
/* ---------- the moments ----------
   The final takes as long as it took. Whoever has a minute only is taken to a quarter of a minute before the goal, then to the shot against the post, to the last whistle, and back to the kick-off: one button, and what it
   says is what comes. All of it happens at the west end in front of the lower rows, so one sees it from there, on a phone too. The change itself lies in the dark */
function toEvening(){tod=19.2;wx='clear';setSky(true);const x=stepMid(-5);mount(x,SN1-3,Math.PI/2,ST1);setMode('ride');mount(x,SN1-3,Math.PI/2,ST1);REST.sit();REST.k=1;setTimeout(()=>{if(REST.on)toast(touch?'Tap to ride on':'Press W to ride on')},9e3)}
{const K2=3660,W=WAYIN,L=[{t:4248,s:2,n:'See the goal',hot:1},{t:5049,s:2,n:'Off the post'},{t:5691,s:2,n:'The final whistle'},{t:0,s:3,n:'From the kick-off'},/* and when it is over: out of the ground, down on the top step, and the evening comes */{n:'Out into the evening',hot:1,go(){out=true;leaveSeat(true);toEvening()}}],
 st=document.createElement('style');st.textContent=`#next,#eve{position:fixed;right:var(--r);bottom:calc(var(--b) + 68px);display:flex;padding:5px;z-index:6;opacity:0;visibility:hidden;transform:translateY(8px);transition:opacity .4s,transform .5s var(--e),visibility 0s .4s}#next.show,#eve.show{opacity:1;visibility:visible;transform:none;transition:opacity .4s,transform .5s var(--e)}#next button,#eve button{min-height:48px;padding:0 24px 1px;font-size:18px;font-weight:600;display:flex;align-items:center;gap:11px}#next kbd,#eve kbd{font-size:14px;padding:8px 12px 9px;border-radius:99px}#next:has(kbd) button,#eve:has(kbd) button{padding-left:10px}#next .hot kbd{background:rgba(27,22,8,.16)}@media(hover:none){#next,#eve{right:0;left:0;margin:0 auto;width:max-content;transform:translateY(8px)}#next.show,#eve.show{transform:none}}#again{position:fixed;right:var(--r);bottom:calc(var(--b) + 134px);display:flex;padding:5px;z-index:6;opacity:0;visibility:hidden;transform:translateY(8px);transition:opacity .4s,transform .5s var(--e),visibility 0s .4s}#again.show{opacity:1;visibility:visible;transform:none;transition:opacity .4s,transform .5s var(--e)}#again button{min-height:48px;padding:0 24px 1px;font-size:18px;font-weight:600;display:flex;align-items:center;gap:11px}#again kbd{font-size:14px;padding:8px 12px 9px;border-radius:99px}#again:has(kbd) button{padding-left:10px}@media(hover:none){#again{right:0;left:0;margin:0 auto;width:max-content;transform:translateY(8px)}#again.show{transform:none}}`;document.head.append(st);
 const o=document.createElement('div'),b=document.createElement('button');o.id='next';o.className='panel';o.append(b);document.body.append(o);let rest=0,shown=-1,gone=0,goals=0,ph='',out=false;
 const what=()=>{const S=MSIM.S;return S.phase==='ft'?out?3:4:S.half===2&&S.clk>5690?-1:S.half===2&&S.clk>5049?2:S.score[1]?1:S.half===2&&S.clk>4244?-1:0},
  jump_=()=>{const i=shown;if(i<0||mode!=='seat'||W.on||gone)return;const m=L[i];gone=1;W.fade(1,220);$('#head').classList.remove('show');$('#toast').classList.remove('show');document.body.classList.add('dark');audioOn();setTimeout(()=>{if(mode==='seat'&&m.go)m.go();else if(mode==='seat'){MSIM.real.seek(m.t&&K2+m.t-2700);const s=mobile&&!m.t?TVP:m.s;if(SEAT.i!==s){SEAT.walk=2;try{goSeat(s)}finally{SEAT.walk=false}}else SEAT.at=T;WATCH.tv=false/* the television place begins where the ball is */;dLook=-99;if(mobile||m.t)WATCH.gaze(1);rest=performance.now()+(m.t===5049?20e3:5e3)}gone=0;setTimeout(()=>{document.body.classList.remove('dark');W.fade(0,520)},90)},250)};
 /* the goal once more, from the television place, and back to where one sat */
 const o2=o.cloneNode(false),b2=document.createElement('button');o2.id='again';o2.append(b2);if(!touch){const k=document.createElement('kbd');k.textContent='R';b2.append(k)}b2.append('See it again');document.body.append(o2);
 const again=()=>{if(gone||W.on||mode!=='seat'||!REC.has())return;gone=1;const seat=SEAT.i,dark=v=>{document.body.classList.toggle('dark',!!v);W.fade(v,v?220:420)},go=i=>{SEAT.walk=2;try{goSeat(i)}finally{SEAT.walk=false}WATCH.tv=false};dark(1);setTimeout(()=>{if(mode!=='seat'){gone=0;dark(0);return}go(TVP);REC.start(()=>{if(mode!=='seat'){gone=0;return}if(SEAT.i!==TVP){gone=0;return}dark(1);setTimeout(()=>{if(mode==='seat'){go(seat);SEAT.at=T-5;dLook=-99;if(seat!==TVP)WATCH.gaze(1);rest=performance.now()+1500}gone=0;setTimeout(()=>dark(0),90)},240)});setTimeout(()=>dark(0),90)},250)};
 b2.onclick=()=>{again();el.focus();if(!mobile)capture()};addEventListener('keydown',e=>{if(e.code==='KeyR'&&mode==='seat'&&!e.repeat&&!e.metaKey&&!e.ctrlKey&&o2.classList.contains('show')){e.preventDefault();e.stopImmediatePropagation();again()}},true);
 setInterval(()=>{const s=window.MSIM?.S;o2.classList.toggle('show',mode==='seat'&&!gone&&!W.on&&$('#map').hidden&&!document.body.classList.contains('clean')&&REC.has()&&s.half===2&&s.T-REC.goal>8.5&&s.T-REC.goal<44)},200);
 /* all twelve places seen: the round ends on the top step, with the evening coming down over Olympic Way. Offered for half a minute, when the last place has said its line */
 const o3=o.cloneNode(false),b3=document.createElement('button');o3.id='eve';b3.className='hot';o3.append(b3);if(!touch){const k=document.createElement('kbd');k.textContent='Enter';b3.append(k)}b3.append('Watch the evening');document.body.append(o3);let till=0;
 const eve=()=>{if(!till)return;till=0;o3.classList.remove('show');W.fade(1,300);setTimeout(()=>{if(mode==='drone')setMode('ride');toEvening();setTimeout(()=>W.fade(0,900),90)},320)};
 {const f=MOM.found;MOM.found=n=>{f(n);if(found.size===FIND.length)till=performance.now()+38e3}}
 b3.onclick=()=>{eve();el.focus()};addEventListener('keydown',e=>{if(e.code==='Enter'&&!e.repeat&&o3.classList.contains('show')){e.preventDefault();e.stopImmediatePropagation();eve()}},true);
 setInterval(()=>{const t=performance.now();if(till&&t>till)till=0;o3.classList.toggle('show',till>0&&t>till-31e3&&(mode==='ride'||mode==='drone'||mode==='walk')&&!REST.on&&$('#map').hidden&&!document.body.classList.contains('clean'))},250);
 b.onclick=()=>{jump_();el.focus();if(!mobile)capture()};
 addEventListener('keydown',e=>{if(e.code==='Space'&&mode==='seat'&&!e.repeat&&!e.metaKey&&!e.ctrlKey){e.preventDefault();e.stopImmediatePropagation();jump_()}},true);
 setInterval(()=>{const g=window.MSIM?.S.score[1]|0;if(g>goals&&mode==='seat')rest=performance.now()+11e3/* a goal is enjoyed first */;goals=g;const f=window.MSIM?.S.phase;if(f!==ph){if(f==='ft'&&ph&&mode==='seat')rest=performance.now()+1e4;ph=f}const on=mode==='seat'&&!W.on&&!gone&&!!window.MSIM&&MATCH.ready&&match&&$('#map').hidden&&performance.now()>rest&&!document.body.classList.contains('clean'),i=on?what():-1;if(i>=0&&i!==shown){b.textContent='';if(!touch){const k=document.createElement('kbd');k.textContent='Space';b.append(k)}b.append(L[i].n);b.classList.toggle('hot',!!L[i].hot)}shown=i;o.classList.toggle('show',i>=0)},200)}
