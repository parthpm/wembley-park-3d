/* ---------- loop ---------- */
const fw=new V3();
function shadows(){const alt=mode==='ride'&&!SLO.film?2:Math.max(cam.position.y-groundAt(cam.position.x,-cam.position.z,cam.position.y),1.5);cam.getWorldDirection(fw);NEAR_S.center.copy(cam.position).add(fw);const r=clamp(alt*2.2+58,62,520);const k=r*.62;const fx=cam.position.x+fw.x*k,fz=cam.position.z+fw.z*k,s=sun.shadow.camera;if(Math.abs(s.right-r)>r*.08||!s.userData.i){s.userData.i=1;s.left=s.bottom=-r;s.right=s.top=r;s.near=10;s.far=1700;s.updateProjectionMatrix();sun.shadow.normalBias=r/1500;/* the margin that stops a surface shading itself, kept to about one shadow pixel: any more and shadows part from what casts them */sun.shadow.bias=-(r*2/sun.shadow.mapSize.x)*.9/(s.far-s.near)}// move the shadow map in whole texels as the sun sees them, or every shadow edge crawls while riding
 _su.set(0,1,0);_sr.crossVectors(_su,sunDir).normalize();_su.crossVectors(sunDir,_sr);_st.set(fx,10,fz);KEPT.place(s,_st,_sr,_su,sun.target.position);{const q=sun.target.position,B=SHB;B.x=q.x;B.y=q.y;B.z=q.z;B.r=s.right;B.a=_sr.x;B.b=_sr.y;B.c=_sr.z;B.d=_su.x;B.e=_su.y;B.f=_su.z}sun.position.copy(sun.target.position).addScaledVector(sunDir,900)}
const _sr=new V3(),_su=new V3(),_st=new V3();
let last=performance.now(),T=40,ft=[],lvl=0;
/* a net under the camera and the bike: should one of their numbers ever not be one, the picture before comes back, standing, instead of an empty screen. Looked at when a step begins, when body and eye have been moved, also if that
   broke off, and once more just before the picture is drawn: whoever asks for the ground at no number throws, and the rest of the step would never be reached. It mends nothing: window.NANS counts, window.NAN1 says where, and the tests fail on it */
window.NANS=0;const NET=(()=>{/* two places are kept: when a step begins the camera stands where the eye is (perhaps still on its way, 20k_passage.js), after navigate where the body is */const K=[0,1].map(()=>({p:new V3(),q:new THREE.Quaternion(),f:60,n:0})),S=[0,0,0,0];let on=false;
 const bad=(o,n)=>Object.keys(o).filter(k=>typeof o[k]==='number'&&!Number.isFinite(o[k])).map(k=>n+k),z=v=>Number.isFinite(v)?v:0;
 /* true: something was no number, and is one again */
 return(dt,k)=>{const L=K[k],p=cam.position,q=cam.quaternion,s=p.x+p.y+p.z+q.x+q.y+q.z+q.w+cam.fov+vel.x+vel.y+vel.z+yaw+pit+ty+tp_,b=bk.y===undefined||bk.n===undefined?0:bk.x+bk.n+bk.y+bk.v+bk.a;
  if(s-s===0&&b-b===0){L.n=1;L.p.copy(p);L.q.copy(q);L.f=cam.fov;on=bk.n!==undefined;if(on){S[0]=bk.x;S[1]=bk.n;S[2]=bk.y;S[3]=bk.a}return false}
  if(!L.n)return false;if(!window.NANS++)window.NAN1={mode,seat:SEAT.i,shot:cs.i,T,dt,bad:[...bad({x:p.x,y:p.y,z:p.z,turn:q.x+q.y+q.z+q.w,fov:cam.fov},'camera '),...bad(bk,'bike '),...bad(vel,'flight '),...bad({yaw,pit,ty,tp_,uPit,aPit,roll,dTurn},'')],last:L.p.toArray(),at:new Error().stack};
  yaw=z(yaw);ty=z(ty);pit=z(pit);tp_=z(tp_);uPit=z(uPit);aPit=z(aPit);roll=z(roll);dTurn=z(dTurn);vel.set(0,0,0);/* only what is broken */const V=VIEW,w=V.p.x+V.p.y+V.p.z+V.s.x+V.s.y+V.s.z+(V.k||0)+(V.d||0)+(V.lift||0);if(w-w!==0){/* a way from or to nowhere is no way */V.stop();V.p.copy(K[1].p);V.s.copy(K[0].p);V.v?.set(0,0,0)}const v=!k&&V.on;if(!Number.isFinite(p.x+p.y+p.z))p.copy(v?VIEW.s:L.p);if(!Number.isFinite(q.x+q.y+q.z+q.w))q.copy(L.q);if(!Number.isFinite(cam.fov)){cam.fov=L.f;cam.updateProjectionMatrix()}
  if(b-b!==0){for(const k in bk)if(typeof bk[k]==='number'&&!Number.isFinite(bk[k]))bk[k]=0;if(on)[bk.x,bk.n,bk.y,bk.a]=S;bk.v=0}return true}})();
{const f=navigate;navigate=dt=>{try{f(dt)}catch(e){if(!NET(dt,1))throw e;return}NET(dt,1)}}
/* Every part of a step runs behind its own bulkhead. An error in one of them used to end the step: the bike no longer answered, the camera stood still, and the page looked frozen for good. Now that part
   misses its turn and everybody else goes on; one that fails thirty times running rests for five seconds. Each kind is said aloud once, as an error of the page, so that every test still ends with it */
const HULL=(()=>{const N={},told=new Set();return(k,f,a,b)=>{const q=N[k]||(N[k]={n:0,till:0});if(q.till>T)return;try{f(a,b);q.n=0}catch(e){if(++q.n>=30){q.n=0;q.till=T+5}const m=k+': '+(e?.message||e);if(!told.has(m)){told.add(m);(window.HULLS||(window.HULLS=[])).push(m);if(window.reportError)reportError(e);else console.error(e)}}}})();
function step(dt){if(!(dt>=0))return;NET(dt,0);T+=dt;U.uTime.value=T;const M=SLO.mv;HULL('trains',M.trains,T);HULL('signals',M.signals,T);HULL('cars',M.cars,dt,true);
 // A live descent can land in a single frame. Wait for cullTiles to
 // refresh the frustum and occluders used by camSees for that view.
 // On the road, keep predictions before the bike moves.
 // Skipping the flight switches modes between renders. The eyes
 // stay above the roofs until navigate() places them at the bars.
 const flying=(mode==='intro'||step.cut)&&!SLO.film&&!ROAD_TIME.intermediate;
 if(!flying)HULL('people',M.people,dt,T);
 HULL('life',M.life,dt);tRib.offset.x=T*.05;tunnelLED.forEach(m=>m.material.map.offset.x=Math.floor(T*6)/280);
 HULL('light',lightStep,dt);HULL('evening',EVE.step,dt);HULL('ride',navigate,dt);
 SLO.film?.();/* source/pipeline/intro sets the camera here */HULL('guide',guide,dt);HULL('moments',MOM.step,dt);shadows();NET(dt,0);
 if(ROAD_TIME.intermediate)return;
 HULL('tiles',cullTiles);
 if(flying){step.cut=false;HULL('people',M.people,dt,T)}
 if(carsToDraw)HULL('vehicles',fleetEnd);HULL('map',minimap);HULL('sound',audio);rain.material.uniforms.uC.value.copy(cam.position);grade.uniforms.t.value=T;if(FLOOR.on)HULL('floor',FLOOR.look,dt);if(MIRR.on)HULL('mirror',MIRR.look,dt)}
/* steady frames: measure what this machine can do, pick a resolution it can hold, and pace the clock evenly */
let sdt=1/60,debt=0,PX=2.4e6,rf=1/60,hz=[],every=1,fc=0;
/* Sharp comes first. Most of a frame's cost here does not depend on the resolution, so a lower one is only kept if it really made the frames quicker. */
const pxMax=()=>Math.min(innerWidth*innerHeight*devicePixelRatio**2,PHONE?GOV.px():ECO?1.25e6:5.6e6),pxMin=()=>Math.min(pxMax(),innerWidth*innerHeight*Math.min(devicePixelRatio,mobile?1:devicePixelRatio>1.4?1.5:.9)**2);
/* a new size empties the canvas. Asked for after a picture has been drawn (GOV.look, tune), it would show black until the next one: so it waits, and is made just before that one */
const RESZ={after:false,due:0};
function setPx(px,win){RESZ.due=0;if(!win)setPx.want=px/* what was chosen: a window made small and large again gets it back */;PX=clamp(px,PHONE?PHONE.pxLow:6e5,5.6e6);const w=innerWidth,h=innerHeight,r=Math.min(devicePixelRatio,Math.sqrt(PX/(w*h)));if(TOWNR.on){/* only the town's picture; the canvas has the screen's own points */const f=Math.min(devicePixelRatio,Math.sqrt(5.6e6/(w*h)));if(Math.abs(r-TOWNR.r)/r<.02&&Math.abs(f-renderer.getPixelRatio())<.01)return;if(RESZ.after){RESZ.due=r;return}TOWNR.r=r;if(Math.abs(f-renderer.getPixelRatio())>=.01)renderer.setPixelRatio(f);size();return}if(Math.abs(r-renderer.getPixelRatio())/r<.02)return;if(RESZ.after){RESZ.due=r;return}renderer.setPixelRatio(r);size()}
/* A change of size throws the picture's memory away and makes new: 40 to 70 ms, a stop of its own. The ride begins with the largest size. While somebody rides it only ever goes down, a step at a time, when a fifth of
   the pictures came late for two seconds and it is the card that is slow: a slow page is not helped by a smaller picture. A step that saves no more than a fifth of the points is not worth a stop: like all others it
   may be taken in the still seconds before the ride, after two short looks, or at a halt. Up again, or back after a step that did not help, only when nobody is on the move, and only where the size was not chosen before the ride (PACE) */
/* ---------- computers: how large a picture, and how many a second: settled before the ride ----------
   Large windows on fine screens have five million points. A card that cannot draw those in time used to find out while somebody rode: late pictures for two seconds, a smaller size with a stop of 40 to 70 ms, and the
   same again. So the card is asked before: two sizes, a few pictures each, drawn to the very end. What a picture costs is a part that is always there (shapes, shadows) and a part for every point, and from the two follows
   the largest size that fits into the time between two pictures with a reserve. A screen of 120 pictures a second gets all of them where that size is still sharp (PACE.fine), otherwise every second one, evenly.
   The answer is kept: the next visit asks nothing. On the way only the pace may give (no memory is made anew for that, so nobody feels a stop); the size gives way once at most, when the card keeps nowhere near an even pace (tune), and never grows */
const PACE={k:0,px:0,beat:0,a:0,b:0,page:0,log:[],
 load:.74,   // so much of the time between two pictures may be used. Tried on rides: at .85 every fourteenth picture came late, at .76 every sixtieth, at .72 none
 /* and so much for points beyond the fine size below. A card with time to spare lowers its clock and its voltage: measured on a laptop, 10.3 ms of work a picture took 6.7 W, 8 ms 3.1 W, 7.3 ms 2.6 W, and three
    minutes at the full clock start the fans. So what is saved elsewhere goes into coolness, not into more points: with every saving this number goes down by its share, and the size stays what it was at .74 */
 cool:.72,
 grow:1.0,  // the town is not complete when the card is asked: what the rest adds
 fine:1.25, // points for every point of the window, each way: 120 pictures a second are not bought with less
 low:()=>Math.min(pxMin(),innerWidth*innerHeight*Math.min(devicePixelRatio,1.1)**2), // an even pace is worth more than points; below this signs begin to blur
 most:()=>Math.max(1,Math.round((1/62)/PACE.beat)),
 /* u: an answer from a busy moment; t: when the card gave it. Who comes back (DOOR) sees no film, so there asking holds up the ride by most of a second: such an answer does for a day, then the card is asked anew.
    Nor is it asked again there because the screen's beat looks another: on a busy page it cannot be told, and screens change it by themselves. The points stay, and the pictures are given as many refreshes as last as long (first) */
 kept(){try{const q=JSON.parse(localStorage.getItem('wpu-size')||'null'),n=innerWidth*innerHeight*devicePixelRatio**2;return q&&q.v===3&&Date.now()-q.t<(q.u?1:7)*864e5&&Math.abs(q.n/n-1)<.1&&(window.DOOR||!q.u&&Math.abs(q.beat/PACE.beat-1)<.1)?q:null}catch{return null}},
 keep(){if(!PACE.px||PHONE)return;try{const q=PACE.unsure&&PACE.kept();if(q&&!q.u)return;localStorage.setItem('wpu-size',JSON.stringify({v:3,u:PACE.unsure?1:0,t:PACE.unsure&&PACE.asked||(PACE.asked=Date.now()),n:innerWidth*innerHeight*devicePixelRatio**2,beat:PACE.beat,px:Math.round(PACE.wet?PACE.dry:PX),k:PACE.k}))}catch{}},
  /* pictures one after the other, as on a ride, and only the last is waited for: a single one that is waited for each time finds the card half asleep and adds the page's work on top, and costs two or three times as much.
     One such row at a time (yield): behind the opening film the page breathes in between. m: so many rows of each size; somebody waits for the answer where they are two, so they are shorter as well */
  *ask(m=3){const gl=renderer.getContext(),o=new Uint8Array(4),end=()=>gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,o),P=[],n=m>2?4:3,one=function*(){const L=[];comp.render();yield;if(m>2){comp.render();end();yield}else end();for(let i=0;i<m;i++){const t0=performance.now();for(let k=0;k<n;k++){const t=performance.now();comp.render();P.push(performance.now()-t)}end();L.push((performance.now()-t0)/n);yield}if(PACE.wild(L))PACE.unsure=true;return Math.min(...L)/* whatever else the computer does only makes it longer */};
   const A=pxMax(),B=Math.max(6e5,A*.4),t0=performance.now();setPx(B);const y=yield*one();setPx(A);const x=yield*one();PACE.b=Math.max(0,(x-y)/(A-B));PACE.a=Math.max(0,x-PACE.b*A);PACE.page=P.sort((a,b)=>a-b)[P.length>>1];PACE.log.push(['asked',+x.toFixed(1),+y.toFixed(1),+PACE.page.toFixed(1),Math.round(performance.now()-t0)])},
 /* the same picture six times, and they do not agree: something else is keeping the card busy */
 wild:L=>{const q=[...L].sort((a,b)=>a-b);return q[q.length>>1]>q[0]*1.15},
 /* An answer from a busy moment (the times scatter, or only the smallest size is left) is not kept: the next visit asks anew. This one stays with it. The card used to be asked once more on the way, when nobody rode;
    but a seat in the stadium or a look at the sky is a cheap picture: the town was drawn with 1.7 times the points from there on, too many for the Way, and the next visit began with them */
 unsure:false,
 /* the largest size that fits when a picture stays for k refreshes */
 fit:(k,load=PACE.load)=>(PACE.beat*k*1e3*load/PACE.grow-PACE.a)/Math.max(1e-9,PACE.b),
 choose(){const w=innerWidth*innerHeight,fine=Math.min(pxMax(),w*Math.min(devicePixelRatio,PACE.fine)**2),K=PACE.most();for(let k=1;k<=K;k++){const n=PACE.fit(k);if(k===K||n>=fine&&PACE.page<PACE.beat*k*600){PACE.k=k;PACE.px=clamp(n,k===K?PACE.low():fine,pxMax());if(PACE.px>fine)PACE.px=clamp(PACE.fit(k,PACE.cool),fine,PACE.px);break}}PACE.log.push(['chosen',PACE.k,+(PACE.px/1e6).toFixed(2)])},
 /* Wet ground mirrors the town, and a point of it costs the card twice as much: at the size of a dry day every third picture came late. So rain gets fewer points, and the dry day its own back. The change takes 16 ms and lies under the melting picture of the weather before */
 wet:false,dry:0,sky(){const w=wx==='rain';if(w===PACE.wet||!PACE.k||PHONE||Q.has('px')||mode==='cine'||mode==='intro')return;PACE.wet=w;if(w){PACE.dry=PX;setPx(Math.max(Math.min(PX,PACE.low()),PX*.62))}else if(PACE.dry)setPx(PACE.dry)},
 known(){if(PHONE||SLO.full||Q.has('px')||Q.has('shot'))return false;PACE.beat=beatNow();return!!PACE.kept()},
 /* before the ride: size and pace, asked or remembered */
 first(){if(PHONE||SLO.full||Q.has('px')||Q.has('shot'))return;PACE.beat=beatNow();const q=PACE.kept();/* a page that builds without a pause sees too few refreshes to know the screen's beat: then the one of last time */if(q&&!beatNow.sure)PACE.beat=q.beat;rf=PACE.beat;fc=50;if(q){PACE.unsure=!!q.u;PACE.asked=q.t;PACE.k=clamp(Math.round(q.k*q.beat/PACE.beat),1,PACE.most());PACE.px=clamp(q.px,PACE.low(),pxMax());PACE.log.push(['kept',q.k,+(q.px/1e6).toFixed(2)]);PACE.take();return}/* One usable resolution. At 1x a picture can lose at most 19% of
     its pixels, less than the step that warrants a reallocation (tune).
     Small windows can even have two identical sample sizes. Use the native
     size and learn the cadence from frames on the ride (way). */
   const top=pxMax();
   if(ECO||top<=6e5||PACE.low()>=.79*top){
     PACE.k=1;PACE.px=top;PACE.log.push(['native',Math.round(top)]);
     PACE.take();return
   }
   /* with the film in front the card is asked behind it, a picture at each refresh (frame); without one half as many pictures have to do */const film=window.ENT?.film?.();PACE.job=PACE.ask(film?3:2);if(!film)PACE.now()},
 take(){every=PACE.k;setPx(PACE.px);PACE.keep()},
 job:null,next(){if(PACE.job.next().done)PACE.now()},
 now(){if(!PACE.job)return;for(const _ of PACE.job);PACE.job=null;PACE.choose();if(PACE.px<=PACE.low()*1.03)PACE.unsure=true;PACE.take()},
 /* on the way: late pictures for a second at the full pace, and every second refresh is enough for a while; each time that happens, a longer while */
 n:0,late:0,until:0,rest:15000,
 way(dt,tgt,now){if(!PACE.k)return;const K=PACE.most();PACE.n++;if(dt>tgt*1.25)PACE.late++;if(PACE.n*tgt<1)return;const l=PACE.late/PACE.n;PACE.n=PACE.late=0;BETW.way(l,now);if(every<K&&l>.12){every=K;PACE.until=now+PACE.rest;PACE.rest=Math.min(24e4,PACE.rest*2);PACE.log.push([Math.round(now),'pace',every,+l.toFixed(2)])}else if(every>PACE.k&&now>PACE.until&&l<.02&&!SLO.on&&!ZONE.busy){every=PACE.k;PACE.log.push([Math.round(now),'pace',every])}}};
/* the screen's own beat, from the gaps between refreshes while the page loads: work only makes gaps longer, so the short ones tell */
const beatNow=()=>{const g=(window.BEAT||[]).filter(x=>x>3&&x<40).sort((a,b)=>a-b);beatNow.sure=g.length>=20;if(!beatNow.sure)return 1/60;const s=g[g.length*.1|0],e=g.filter(x=>x>s*.85&&x<s*1.3);return clamp(e.reduce((a,b)=>a+b,0)/e.length/1e3,1/240,1/50)/* the mean of the short ones: single ones wobble by half a millisecond */};
const TUNE={n:0,sum:0,late:0,bad:0,can:false,page:0,was:0,back:0,ms:0,card:0,quiet:0,calm:0,wait:20000,good:0,fixed:false,log:[]};
function tune(dt,tgt,now){const q=TUNE;if(q.fixed||Q.has('px')||now<SLO.t2+600)return;if(!q.n)GOV.C.length=0;q.n++;q.sum+=dt;q.page+=APP.ms[0]+APP.ms[1];if(dt>tgt*1.25/* three refreshes of a 120 Hz screen instead of two are just under one and a half: that hid for months that such a screen got 40 */&&++q.late>2&&q.late>q.n*.15&&(q.can||pxMin()<PX*.79&&!PACE.k)){GOV.k=0;GOV.mark()}
 const still=q.can=SLO.calm()&&!SLO.win&&SLO.rested(700),to=(px,why)=>{q.log.push([Math.round(now),why,+(PX/1e6).toFixed(2),+(px/1e6).toFixed(2)]);setPx(px);PACE.keep()};
 if(still&&q.back&&!PACE.k){to(q.back,'no help');q.back=q.was=0;q.quiet=now+45000;q.n=q.sum=q.late=q.page=0;return}
 if(q.sum<(still?.8:2))return;const n=q.n,ms=q.sum/n,late=q.late/n,C=GOV.C,card=C.length>1?Math.min(...C):0,page=q.page/n;q.n=q.sum=q.late=q.page=0;
 if(q.was){/* pictures a second go in the screen's own steps: the card's time tells sooner whether it helped */if(ms>q.ms*.92&&!(card&&card<q.card*.92))q.back=q.was;else{q.calm=now+q.wait;q.wait=Math.min(240000,q.wait*2)}q.was=0;if(PACE.k)q.back=0;return}
 if(late>=.2){q.good=0;if(still?++q.bad>1:pxMin()<PX*.79&&(!PACE.k||every===PACE.most()&&late>.6)/* the size was chosen before the ride: only a card that keeps nowhere near an even pace gives points on the way */)if(now>q.quiet&&!q.back&&!(PACE.k&&q.log.length)/* a computer's size was chosen before the ride: it gives way once at most, and is never raised under somebody's eyes */&&PX>pxMin()*1.03&&page<ms*750/* else it is the page that is slow, and its marker (GOV.mark) comes late as well */&&!(card&&card<tgt*600)){q.bad=0;q.was=PX;q.ms=ms;q.card=card;to(Math.max(pxMin(),PX*.75),'card '+card.toFixed(0)+' page '+page.toFixed(0)+' of '+(ms*1e3).toFixed(0))}}
 else{q.bad=0;if(late<=.015)q.good+=still?.4:1;else q.good=0}
 if(!PACE.k&&still&&q.good>1&&now>q.calm&&PX<pxMax()*.98){q.good=0;to(Math.min(pxMax(),PX/.75),'still')}}
/* a key or a button that has just gone down is answered by the very next refresh, not by the one after it */if(!PHONE)for(const k of['keydown','pointerdown'])addEventListener(k,e=>{if(!e.repeat)frame.hot=true},{passive:true,capture:true});
if(!PHONE)addEventListener('resize',()=>TUNE.fixed?setPx(PX*1.0001):setPx(Math.min(pxMax(),TUNE.log.length?setPx.want||PX:Math.max(setPx.want||PX,PACE.low())),true));
/* computers: nobody rides, steers or looks round, or the map lies over the picture: 30 pictures a second, evenly, and the card rests for more than half of the time. The first key, press or movement of the
   mouse, and the very next refresh is one of the full pace again. A film, a match from the seat and a town still being built keep theirs */
const CALM={t:0,on:false,after:4000,look(now){if(now-CALM.t>CALM.after-100){const g=navigator.getGamepads?.()[0];if(g&&(g.axes.some(x=>Math.abs(x)>.12)||g.buttons.some(b=>b.pressed)))CALM.t=now}CALM.on=!!window.RIDE&&!SLO.on&&!SLO.win&&!SLO.film&&(HAND.covered()||HAND.standing()&&now-CALM.t>(document.hasFocus()?CALM.after:1000)&&!keys.KeyW&&!keys.ArrowUp);return CALM.on?Math.max(every,Math.round((1/31)/rf)):every}};
if(!PHONE)for(const k of['keydown','pointerdown','pointermove','wheel'])addEventListener(k,()=>{CALM.t=performance.now()},{passive:true,capture:true});
function frame(now){if(HAND.lost)return;/* the old page cannot draw again: keep the rider where the card was lost */requestAnimationFrame(frame);if(HOLD.on&&!Q.has('allframes')){if(PACE.job){PACE.next();return}/* the opening film is still in front: the graphics card is its own, and the time goes into the rest of the town *//* The town is covered. Advance the visibility, audio and tile queues,
    but draw only after geometry has actually arrived and needs uploading.
    A phone waiting for a tap already has its last picture. */
   if(++HOLD.n%9===1&&SLO.on&&(!SOFTWARE||now>=(HOLD.stepAt||0))){
     HOLD.stepAt=now+950;
     last=now;step(1e-4);
     // On software the upload is much cheaper than drawing the town a
     // second time. The final frame of the film already paints it all.
     if(!SOFTWARE&&SLO.shownBytes>0&&now>=(HOLD.drawAt||0)){
       comp.render();SLO.shownBytes=0;HOLD.drawAt=performance.now()+350
     }
   }
   SLO.beat();if(SLO.on)SLO.pump(window.ENT?.film?.()?22:/* only a picture in front: nothing moves that could stutter */60);/* and squeeze the pictures that are done: they used to wait until somebody had ridden for six seconds, and all of them lay on the card at full size until then, 900 MB more than afterwards */if(SQUEEZE)SQUEEZE.step(PHONE?1.6e6:5e6);return}/* a frame asked for while the page was busy can carry a time from before the clock was set: never step backwards */if(now<=last)return;
 if(entering){
  if(entering())return;
  entering=null
 }
 const raw0=(now-last)/1000;hz.push(raw0-(frame.p||0)*0);
 // fast screens get every second refresh: an even 60 feels smoother than anything that wobbles
 if(PHONE){if(GOV.skip(now,raw0)&&!SLO.sized)return}else{if(fc<50){fc++;if(raw0>.002)frame.m=Math.min(frame.m||1,raw0);if(fc===50){rf=clamp(frame.m,1/240,1/50);every=PACE.k||Math.max(1,Math.round((1/62)/rf))}}
 frame.k=(frame.k||0)+1;const ev=CALM.look(now);if(ev>1&&frame.k%ev&&raw0<rf*(ev-.4)&&!SLO.sized&&!frame.hot){if(ev===2&&every===2)BETW.half(now,rf*2);return}if(frame.hot){frame.hot=false;frame.k=0/* and evenly on from there */}}last=now;PACE.sky();if(RESZ.due&&!HAND.covered()){const r=RESZ.due;RESZ.due=0;if(TOWNR.on)TOWNR.r=r;else renderer.setPixelRatio(r);size()}const sized=SLO.sized;SLO.sized=false;hz.length=0;
 const raw=clamp(raw0,0,.1),tgt=PHONE?GOV.pace:rf*(CALM.on?Math.max(every,Math.round((1/31)/rf)):every);// timestamps wobble by a millisecond or two; the picture should not
 const snap=Math.max(1,Math.round(raw/tgt))*tgt,want=Math.abs(snap-raw)<tgt*.25?snap:raw;debt+=raw-want;const fix=clamp(debt,-.0006,.0006);debt-=fix;sdt=want+fix;const pre=BETW.done(sdt),c0=performance.now()-pre;if(!pre){
  // Background work can still be furnishing a district after READY.
  // It need not hold the bike to one step while the rider passes it.
  const live=ROAD_TIME.on&&window.RIDE&&window.READY&&!SLO.win&&!document.hidden&&!sized&&
    !SLO.film&&!HAND.covered()&&!VIEW.on&&(mode==='ride'||mode==='walk'||mode==='drone');
  const held=ROAD_TIME.pressed>=0?ROAD_TIME.held(raw0,live):0;
  if(!live||raw0<=.05&&!ROAD_TIME.slow){
   if(ROAD_TIME.slow)ROAD_TIME.reset();
   step(Math.min(.05,sdt))
  }else ROAD_TIME.advance(sdt,raw0,mode,step,held)
 }
 const c1=performance.now();const cov=HAND.covered();let must=sized||LIGHT.on;if(cov&&LIGHT.snap){/* a light chosen on the map begins at once, without a picture to melt from, and is drawn, so that the map does not lie over the old one */const g=LIGHT.snap;LIGHT.snap=null;g();must=true}if(cov&&!must){APP.ms=[c1-c0,0]}else{comp.render();
  if(doorPic.landing&&window.RIDE)afterLanding();
  if(SQUEEZE&&window.RIDE)SQUEEZE.step(SLO.on?6e5:1.6e6);BETW.take();if(LIGHT.snap)lightSnap();APP.ms=[c1-c0,performance.now()-c1];APP.fr=(APP.fr||0)+1}
 SLO.beat();/* still building: spend what is left of this frame on it, more when nothing on screen is moving */if(SLO.on){if(SOFTWARE&&SLO.rush){
  SLO.seatLoad();
  // Building the stadium can compete with several queued renders of
  // the street. Leave room for the incoming uploads until this picture
  // is finished. Input and completion both end the wait immediately.
  if(SEAT.wait!=null&&!SEAT.ok&&!SLO.win&&!document.hidden)
   entering=launchFrame(renderer.getContext(),()=>SLO.on&&SLO.rush&&!SEAT.ok&&SEAT.wait!=null)
 }SLO.pump(SLO.share(performance.now()-c0,tgt*1e3,raw>tgt*1.3));RESZ.after=true;if(PHONE)GOV.look(raw,now,true);else if(window.READY&&!SLO.win&&!document.hidden&&raw0<=.25)tune(raw,tgt,now);RESZ.after=false;return}if(Q.has('shot')||document.hidden)return;
 if(PHONE?!GOV.accept(raw0,ZONE.busy):raw0>.25)return;
 RESZ.after=true;if(PHONE)GOV.look(raw,now,ZONE.busy);else if(!CALM.on){PACE.way(raw,tgt,now);tune(raw,tgt,now)}RESZ.after=false}
setMatch(!Q.has('shot'));stand_([-14.5,3.6,560],[-9,20,150]);placeBike(0);setSky(true);await tick('Switching on the lights…');
window.APP={clock:ROAD_TIME,ECO,SOFTWARE,SQUEEZE,HULL,rest:()=>REST.sit(),movers:()=>SLO.mv,map:toggleMap,AREA,BETW,TUNE,PACE,CALM,every:()=>every,/* what is near and has not come yet, for the tests */late:()=>{const c=cam.position,o=[];if(LITE<2&&typeof pD2!=='undefined'){pDist();AV.forEach((a,i)=>{if(!a.mid&&pD2[i]<1600)o.push('body '+i)})}for(const q of LITE<2?carsNear(c.x,c.z,40,0):[])o.push('car '+q.k);for(const e of KN.values())if(e.need&&e.Q.some(q=>Math.hypot(q[1]-c.x,q[2]+c.z)<e.p.nr))o.push('shape '+e.k);if(CARLATE.length)o.push('vehicles');if(SLO.on||SLO.go.length)o.push('the build');if(!SLO.all)o.push('better pictures');return o},SHARE,CARD,/* the film at shot i, share k of it: for the tests */shot:(i,k)=>{playShot(i);cs.t=SHOTS[i].d*k},OCC,HAND,SN,FLOOR,MIRR,KEPT,VF,CUT,PHONE,GOV,GROVE_SH,GROVES,/* the inside of things, for the tests */lab:()=>({WSEG,frontOf,FRN,D,SOL,POOLS,VT,trains,decks,inBlock,indoors,solidPush,wallPush,vehPush,deepAt,personNear,openWay,edges,nodes,SIG,STOPS,MOD,JUN,RRT,ribAt,scene,GCH,WALLS,PLW,PPL_GR}),PIC,PARK,PNEAR,ribs,trail,PLOB,SOLQ,hT,holds,rideStep,AVN:AV.map(a=>a.n),LITE,SLO,PRE,ZONE,LEAN,leanAll,size,setPx,px:()=>PX,pools:()=>POOLS.length+"/"+POOLS.reduce((a,p)=>a+(p.packed?.tint.length??p.M.length/16),0),waterY:(x,n)=>{for(const o of PONDS)if(Math.hypot(o.p[0]-x,o.p[1]-n)<90&&inPoly(ringOf(o),x,n))return o.y;return -99},off:()=>getOff(),me,EVE,REST,trees:()=>TREES,vel:()=>vel,scene:i=>scene_(i-1),look:a=>{ty=yaw=a},fly:(p,a)=>{cam.position.set(p[0],p[1],-p[2]);ty=yaw=a;vel.set(0,0,0);uPit=0;aPit=0;droneUp=0},goSeat,leaveSeat,FIND:()=>FIND,foundOne,groundAt,owY,underDeck,hP,ram(lim=1e9,step=3){// ride at every wall from outside, at full speed, square on and at a slant; report where the bike ends up indoors
 const ov=muted;muted=true;const bad=[],by={};let n=0;const inB=(x,q,y)=>{for(const[b,o]of BGR.get(Math.floor(x/20)*5000+Math.floor(q/20))||[])if(b.b<y+1.9&&b.t>y+.6&&inPoly(o,x,q)&&!(b.h||[]).some(h=>inPoly(pts(h),x,q)))return b;return null};
 for(let i=0;i<WALLS.length&&n<lim;i+=step){const[ax,an,bx,bn,y0,y1]=WALLS[i],L=Math.hypot(bx-ax,bn-an);if(L<2.5)continue;const mx=(ax+bx)/2,mn=(an+bn)/2,nx=(bn-an)/L,nn=-(bx-ax)/L,sx=mx+nx*5,sn=mn+nn*5,g=hT(sx,sn);if(AREA.far(sx,sn)>AREA.EDGE||y0>g+1.4||y1<g+1.5||inB(sx,sn,g)||inB(sx+nx*2,sn+nn*2,g)||inB(sx+nx,sn+nn,g))continue;n++;for(const sl of[0,.7]){mount(sx+nx*2,sn+nn*2,Math.atan2(-nn,-nx)+sl);bk.v=9;rin.f=1;rin.s=0;rin.hard=true;rin.brake=rin.hop=rin.wh=false;let hitB=null;for(let t=0;t<2.6&&!hitB;t+=1/60){rideStep(1/60);hitB=inB(bk.x,bk.n,bk.y)}if(hitB){const k=hitB.n||hitB.k;by[k]=(by[k]||0)+1;bad.push([Math.round(bk.x),Math.round(bk.n),k,+(hitB.b-hT(bk.x,bk.n)).toFixed(1)]);break}}}
 rin.f=0;rin.hard=false;muted=ov;return{walls:n,inside:bad.length,by:Object.entries(by).sort((a,b)=>b[1]-a[1]).slice(0,22),where:bad.filter((_,i)=>i%Math.ceil(bad.length/18)===0)}},GUIDE,WAY,PLP,mb,drn:()=>({ty,uPit,pit,yaw,vel:vel.toArray().map(q=>+q.toFixed(2)),y:cam.position.y}),topY:(x,n)=>Math.max(hT(x,n),ribAt(x,n)??-99),VT,people,STILL,PARKED:()=>PARKED,moveCars,T:d=>{T+=d},toRoad,campos:()=>cam.position.toArray().map(q=>Math.round(q)),step,render:()=>comp.render(),set(o){if(o.tod!=null)tod=o.tod;if(o.wx)wx=o.wx;if(o.match!=null)setMatch(o.match);/* pictures beside a photograph taken just after rain: wet ground, no drops */if(o.drops!=null)rain.layers.set(o.drops?0:1);setSky(true)},cam:stand_,info:()=>renderer.info.render,setMode,bot,ride:(x,n,a,v)=>{mount(x,n,a);bk.v=v||0;setMode('ride');mount(x,n,a);bk.v=v||0},bk,rin,keys,startRide,dbg:()=>({mode,tod,wx,match,bar:grade.uniforms.bar.value,yaw:+yaw.toFixed(2),ty:+ty.toFixed(2),x:me.x,n:me.n,y:me.y,T,lock:document.pointerLockElement===el,cine:[cs.i,cs.play,cs.play]})};
APP.x={F:THREE.Frustum,RC:THREE.Raycaster,scene,ao,bloom,grade,dof,sun,renderer,comp,U,cam,setMatch,V3};
// Keep recent pacing decisions for inspection, even on rides that last all day.
class TimingLog extends Array{push(row){if(this.length>=128)this.shift();return super.push(row)}}
PACE.log=new TimingLog();TUNE.log=new TimingLog();
/* every shader at once: the driver builds them side by side instead of one after another */
/* the movers as they are now: the second part wraps more round them, and that counts only once it is complete */SLO.movers=()=>{SLO.mv={trains:moveTrains,signals:moveSignals,cars:moveCars,people:movePeople,life:moveLife}};SLO.movers();if(!window.DOOR||SLO.full)step(.016)/* who comes back: ride1 does it once, right before the first picture */;/* nobody waits for this: the second part goes on beside it, and shows nothing before the ride has begun (SLO.last) */if(!SLO.full)SLO.last=(async()=>{if(renderer.compileAsync){const o=renderer.getRenderTarget();renderer.setRenderTarget(gRT);renderer.debug.checkShaderErrors=Q.has('log');/* a look at the log makes the page wait for the card, three times a program */try{PRE.mark('built');PRE.take();/* before any pause */SLO.effects();const near=PB.start();/* fetched meanwhile, waited for below: a pause here would let the second part into the list of what the ride needs, 22 programs too many */SLO.pictures();audioPrep();await PRE.wait();await near;PNEAR.first();PRE.keys=new Set(renderer.info.programs.map(p=>p.cacheKey))}catch(e){console.warn('programs',e.message)}renderer.setRenderTarget(o)}/* what the ride itself puts into the town is not part of the second part */const on=SLO.on;SLO.on=false;try{ride1()}finally{SLO.on=on}})();
if(Q.has('log')){/* what goes to the card, when, how big */const L=APP.TXQ=[],gl=renderer.getContext();for(const k of['texImage2D','texSubImage2D','texSubImage3D','texStorage2D','bufferData','generateMipmap']){const f=gl[k];gl[k]=function(...a){const t=performance.now(),r=f.apply(gl,a),d=performance.now()-t,o=a[a.length-1],n=k==='bufferData'?(a[1]?.byteLength||a[1]||0):o?.width?o.width*o.height*4:k==='texSubImage3D'?a[5]*a[6]*a[7]*4:0;if(n>3e6||d>8)L.push([Math.round(t-(window.PLAY||0)),k,(n/1e6).toFixed(0)+'MB',d.toFixed(0)+'ms']);return r}}}
/* the ride begins: the town stands ready behind the opening film (ENT in page.html), which says when it takes over */
// All the work of setting up the rider and uploading the town still
// happens behind the film. A software GPU can spend seconds painting
// the half-built town that nobody sees. Capture the complete view at
// handover instead. A direct view keeps its original draw.
const oneCoveredPaint=()=>SOFTWARE&&!!window.ENT&&!SLO.full&&!Q.has('doublepaint');
function handover({film,why}){if(HAND.lost)return;PACE.now();HOLD.on=false;SLO.crowd?.end();SN.openStreet?.();last=performance.now();const snapDoor=!doorPic.had&&why!=='land'&&mode==='ride'&&bk.view===0&&(oneCoveredPaint()||PRE.late?.length&&!PRE.late.some(o=>o.userData.show));if(film&&mode==='ride'&&bk.view===0){/* the last picture of the film shows a little less at top and bottom on a very wide screen: begin with the same view, then open up */const f=innerWidth<innerHeight?84:66;cam.fov=Math.atan(Math.tan(rad(f/2))*Math.min(1,film/(innerWidth/innerHeight)))*360/Math.PI;cam.updateProjectionMatrix();FOVS.t=T+2.6}step(1/60);comp.render();if(snapDoor)doorPic();
 // A real-time camera descent can replace a missing film. Its first
 // render is still in the air. Save the first view from the bars.
 if(why==='land'&&oneCoveredPaint()&&!doorPic.had)doorPic.landing=true;
 if(SOFTWARE&&!SLO.full&&window.READY&&why!=='land'&&mode==='ride'&&!Q.has('queueparked')&&
    !stickOn&&!Object.values(keys).some(Boolean))entering=launchFrame(renderer.getContext());
 setTimeout(()=>{HERE.n=HERE.last=placeName(bk.x,bk.n);sayPlace(HERE.n)},1500)}
/* the first picture of the ride, kept for the next visit: it stands in front there while the town is made (DOOR in page.html). Taken anew when the page, the window or what is ready at the start has changed */
// The cover for the next visit is a cache, so it can wait for the
// graphics queue. A synchronous canvas copy here made the first steering
// input wait for a second frame of the whole street on software drivers.
function collectDoor(gl,w,h,accept){
 const target=gl.PIXEL_PACK_BUFFER,n=w*h*4,buffer=gl.createBuffer();
 if(!buffer)return;
 let fence=null;
 const release=()=>{
  if(!HAND.lost&&!gl.isContextLost()){
   if(fence)gl.deleteSync(fence);
   gl.deleteBuffer(buffer)
  }
 };
 try{
  gl.bindBuffer(target,buffer);
  gl.bufferData(target,n,gl.STREAM_READ);
  gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,0);
  gl.bindBuffer(target,null);
  fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
  if(!fence){release();return}
  gl.flush()
 }catch{
  gl.bindBuffer(target,null);
  release();return
 }
 const until=performance.now()+15000;
 const poll=()=>{
  if(HAND.lost||gl.isContextLost())return;
  const state=gl.clientWaitSync(fence,0,0);
  if(state===gl.TIMEOUT_EXPIRED){
   if(performance.now()>until)release();else setTimeout(poll,80);
   return
  }
  if(state===gl.WAIT_FAILED){release();return}
  let pixels;
  try{
   pixels=new Uint8ClampedArray(n);
   gl.bindBuffer(target,buffer);
   gl.getBufferSubData(target,0,pixels)
  }catch{return}finally{gl.bindBuffer(target,null);release()}
  // Canvas rows run from the top. Only keep one row of scratch.
  try{
   const stride=w*4,row=new Uint8ClampedArray(stride);
   for(let i=0,j=n-stride;i<j;i+=stride,j-=stride){
    row.set(pixels.subarray(i,i+stride));
    pixels.copyWithin(i,j,j+stride);
    pixels.set(row,j)
   }
   accept(new ImageData(pixels,w,h))
  }catch{}
 };
 setTimeout(poll,80)
}
// Release links on Pages carry a revision in the URL. They point at
// the standard ride too. Never store an export or a customised view.
const ordinaryDoor=search=>!search||/^\?v=[a-f0-9]{7,64}$/i.test(search);
function afterLanding(){
 doorPic.landing=false;
 if(mode==='ride'&&bk.view===0&&!HAND.covered()&&!doorPic.had)doorPic()
}
function doorPic(){
 if(SLO.full||window.BACK||!ordinaryDoor(location.search))return;
 try{
  const all=PRE.late?.some(o=>o.userData.show)?0:1,
   w=[innerWidth,innerHeight,KEEP.ver].join(),v=w+','+all,
   h=localStorage.getItem('wp-door')||'',aspect=(innerWidth/innerHeight).toFixed(4);
  if(h.startsWith(w+',1|')||h.startsWith(v+'|')||doorPic.had>=all)return;
  doorPic.had=all;
  const c=document.createElement('canvas'),k=Math.min(1,(PHONE?1100:1600)/Math.max(el.width,el.height));
  c.width=el.width*k;c.height=el.height*k;
  const save=()=>c.toBlob(b=>{
   c.width=c.height=0;
   if(!b||doorPic.had!==all)return;
   const f=new FileReader();
   f.onload=()=>{
    let done=false;
    const put=()=>{
     if(done)return;
     done=true;removeEventListener('pagehide',put);
     if(doorPic.had===all)try{localStorage.setItem('wp-door',[v,aspect,f.result].join('|'))}catch{}
    };
    addEventListener('pagehide',put);setTimeout(put,2500)
   };
   f.readAsDataURL(b)
  },'image/jpeg',.8);
  if(SOFTWARE&&k===1&&!renderer.getRenderTarget()){
   collectDoor(renderer.getContext(),el.width,el.height,image=>{
    if(doorPic.had!==all)return;
    c.getContext('2d').putImageData(image,0,0);
    save()
   })
  }else{
   c.getContext('2d').drawImage(el,0,0,c.width,c.height);save()
  }
 }catch{}
}
/* The ride begins in a finished town. It used to begin with what the first picture shows, and the rest came in while one rode: people stood in the air where the station's stairs were still to come, and riders sat on no
   bike, for two seconds on a fast computer and far longer on a slow one, above all on the first visit after every release. So the picture or the film stays in front until all is built and shown (READY).
   Only a build that has stopped moving is not waited for: twelve seconds without a step, and the ride begins with what there is. Time in a hidden tab does not count */
SLO.whole=async()=>{
 const at=new Set();
 let was='',lastPoll=performance.now(),quiet=0;
 while(!window.READY){
  at.add(SLO.at);
  const progress=[SLO.made,at.size,ZONE.done,PRE.drawn,SLO.mats.size,SLO.sent||0].join(),now=performance.now();
  // A slow graphics driver can block JavaScript for tens of seconds.
  // Only count time we could actually poll, as in DUMB.ask. Repeated
  // visits to one statement cannot defeat the watchdog.
  if(progress!==was||document.hidden)quiet=0;
  else quiet+=Math.min(now-lastPoll,160);
  was=progress;lastPoll=now;
  if(quiet>12000){
   PRE.mark('not whole');console.warn('the town is not complete, going on without:',progress);return
  }
  if(SLO.tail)window.ENT?.near();
  window.LP?.(.75+.12*ZONE.done/Math.max(1,ZONE.done+ZONE.q.length)+.12*SLO.made/SLO.sum);
  // Keep the build independent of the display while it is covered. A
  // refresh can be seconds away on a CPU rasteriser. A timer may resume
  // CPU tasks but never counts as a rendered frame or a passed GL fence.
  if(!document.hidden&&SLO.on&&SLO.go.length&&now-SLO.t0>55)SLO.pump(SOFTWARE?20:6);
  await new Promise(r=>setTimeout(r,50))
 }
 PRE.layouts();
};
function ride1(){mount(...SPOT);bk.view=0;setMode('ride');/* the size is known already: no second canvas, and the first picture is no larger than the next */const known=window.DOOR&&PACE.known();if(known)PACE.first();else setPx(Q.has('px')?+Q.get('px')*1e6:pxMax());mount(...SPOT);begin();/* let the camera settle behind the bars before anyone sees it */{/* only the camera and the bike: the town does not have to run along */const m=SLO.mv,o=()=>{};SLO.mv={trains:o,signals:o,cars:o,people:o,life:o};try{
   // Let the suspension, controls and camera settle for the original
   // 46 ticks. Only the final 16 can feed the rolling mirror or floor.
   for(let i=0;i<46;i++){ROAD_TIME.intermediate=i<30&&!SLO.full;step(.03)}
  }finally{ROAD_TIME.intermediate=false;SLO.mv=m}
  if(window.DOOR)step(.048);else for(let i=0;i<3;i++)step(.016)}
 const single=oneCoveredPaint();
 if(!single)comp.render();
 // The loading cover stays up for the whole second build. Let the CPU
 // start it while a software renderer finishes the first draw. The driver
 // processes all commands in order, including the copy for the next visit.
 const gl=renderer.getContext();
 if(SOFTWARE&&window.ENT&&!SLO.full)gl.flush();
 else gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
 if(!single)doorPic();if(!known)PACE.first();last=performance.now();requestAnimationFrame(frame);window.PLAY=performance.now();if(window.ENT&&!SLO.full){HOLD.on=true;SLO.whole().then(()=>ENT.ready(handover))}else{$('#load')?.remove();document.body.classList.remove('cover');window.RIDE=window.PLAY}/* what is on the card by now need not stay in memory as well. Who comes back rides already: there it waits until the page has a moment */if(!SLO.full){if(window.DOOR&&!LITE)setTimeout(leanAll,900);else leanAll()}}
// scene export for the Blender film (source/blender_scene.py)
{let ML=[],MP=new Map();const b64=a=>{const u=new Uint8Array(a.buffer,a.byteOffset,a.byteLength);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)};
APP.export=()=>{ML=[];const out=[],mp=t=>{if(!t||!t.image||!t.image.toDataURL)return null;for(const[k,v]of MP)if(v===t.image)return k;const k='map'+MP.size;MP.set(k,t.image);return k};scene.updateMatrixWorld(true);
 scene.traverse(o=>{if(!o.isMesh||!o.visible||['walls','leaf','trunk','ppl','ground'].includes(o.userData.x)||o===sky)return;const ms=Array.isArray(o.material)?o.material:[o.material];if(o.isInstancedMesh&&!o.count)return;const id=ML.length;ML.push(o);const g=o.geometry,arr=['pos'];if(g.index)arr.push('idx');if(g.attributes.uv&&ms.some(m=>m.map))arr.push('uv');if(g.attributes.color)arr.push('col');if(o.isInstancedMesh){arr.push('inst');if(o.instanceColor)arr.push('icol')}
  out.push({id,arr,x:o.userData.x||'',n:o.count||1,w:o.matrixWorld.elements.slice(),groups:g.groups,mats:ms.map(m=>({c:m.color?m.color.toArray():[1,1,1],r:m.roughness??1,m:m.metalness??0,e:m.emissive?m.emissive.toArray():[0,0,0],basic:!!m.isMeshBasicMaterial,map:mp(m.map),rep:m.map?[...m.map.repeat.toArray(),...m.map.offset.toArray()]:null,op:m.opacity,k:m===archMat?'arch':m===lampMat?'lamp':m===pitchMat?'pitch':m===railMat?'rail':glowSigns.includes(m)?'sign':trainGlow.includes(m)?'train':bannerMats.includes(m)?'banner':''}))})});
 const maps=[...MP.keys(),'cBig','cCore','cCls','cCls2'];MP.set('cBig',cBig);MP.set('cCore',cCore);MP.set('cCls',cCls);MP.set('cCls2',cCls2);
 return{meshes:out,maps,walls:WALLS.map(([a,b,c,d,y0,y1,s,v0,H,bw,nb])=>[a,b,c,d,y0,y1,v0,H,bw,nb,s.t,s.x??3,s.fh,s.ww,s.wh,s.gf||0,s.seed||0,s.c.getHexString(),(s.c2||s.c).getHexString(),s.pal||0]),trees:TREES,TR,CR,OW,people:people.map(p=>[p.a,p.l?1:0,p.n||0,p.o,p.v,p.ph,p.h,p.sc,p.l||0,p.s||0,p.d||0]),av:AV.map(a=>[a.stride,a.dur]),names:WPPL.map(a=>a.n),stair,far:0}};
APP.exportArr=(i,k)=>{const o=ML[i],g=o.geometry;return b64({pos:()=>g.attributes.position.array,idx:()=>new Uint32Array(g.index.array),uv:()=>g.attributes.uv.array,col:()=>g.attributes.color.array,inst:()=>o.instanceMatrix.array.slice(0,o.count*16),icol:()=>o.instanceColor.array.slice(0,o.count*3)}[k]())};
APP.exportMap=k=>MP.get(k).toDataURL('image/png')}
