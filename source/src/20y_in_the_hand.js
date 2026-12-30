/* ---------- in the hand: a phone is turned, put away, rung up, and gets warm ----------
   Nothing here is about the town; it is about the thing the town is shown on. */
const HAND={map:$('#map'),
 // the map lies over the whole picture, dark and nearly solid: the town goes on, but nobody sees it, so it is not drawn. The last picture stays where it is
 covered:()=>!HAND.map.hidden,
 // nobody rides, flies or walks (after some seconds without a touch, a key or the mouse this is worth 30 pictures a second, not 60: 20z_governor.js, on computers CALM in 21_loop.js). A film or a match moves by itself
 standing:()=>mode==='ride'?Math.abs(bk.v)<.05:mode==='drone'?vel.lengthSq()<.01:mode==='walk'?Math.hypot(me.vx,me.vn)<.05:mode==='orbit',
 lost:0};
/* Turning the phone, or the address bar coming and going, tells of several sizes one after another, some of them wrong. Every one used to throw away and make anew all the pictures the town is drawn into.
   Now the view takes the new shape at once (the old picture is stretched to the new screen, and the lens allows for that, so nothing looks squashed), and the pictures follow once, when it is over. */
if(PHONE){let t=0,w0=innerWidth,h0=innerHeight;const settle=()=>{const w=innerWidth,h=innerHeight;if(HAND.lost||!w||!h)return;if(w===w0&&h===h0){cam.aspect=w/h;cam.updateProjectionMatrix();return}w0=w;h0=h;if(HAND.covered())drawMap();const r=renderer.getPixelRatio();if(TUNE.fixed)setPx(PX*1.0001);else setPx(pxMax());if(renderer.getPixelRatio()===r)size()},
 turn=()=>{if(innerWidth&&innerHeight){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}clearTimeout(t);t=setTimeout(settle,200)};addEventListener('resize',turn);addEventListener('orientationchange',turn)}
/* Put away: no picture is asked for then, but the sound went on, because audio() only speaks once a picture. Off at once; it fades in again with the first picture after coming back. */
/* A call can interrupt the device before the page hears it has gone away.
   Mark it quiet then too, so audio() asks it back on the first visible frame. */
document.addEventListener('visibilitychange',()=>{if(document.hidden){releaseControls();if(AC&&(AC.state==='running'||AC.state==='interrupted')){SN.hu=true;clearTimeout(SN.st);if(SN.out){SN.out.gain.cancelScheduledValues(AC.currentTime);SN.out.gain.setValueAtTime(0,AC.currentTime)}if(AC.state==='running')AC.suspend().catch(()=>{})}}else last=performance.now()});
/* The browser takes the graphics card away: after a long time in the background, or when memory is short. Most shapes and pictures are held by the card alone (00c_memory.js), so they cannot simply be sent
   again. But the page knows where you were (20d_guide.js) and is back there in a few seconds, so it starts anew by itself, as soon as somebody looks.
   Twice within three minutes: the lighter form of the town. Three times: say so and leave the choice. */
/* Until the reload, keep three.js in its lost state. A restored context is empty
   and the old page has already given back the arrays it would try to upload. */
addEventListener('webglcontextrestored',e=>{if(HAND.lost&&e.target===el)e.stopPropagation()},true);
addEventListener('webglcontextlost',e=>{
 /* The direct view (?shot) skips ride1, so it has RIDE without PLAY.
    Letting the renderer rebuild its caches there left it trying to
    upload shapes and pictures that existed only on the old card. */
 if(e.target!==el||HAND.lost||!window.PLAY&&!window.RIDE)return;
 HAND.lost=1;
 /* During the flight, cover hides all controls except the loading
    screen. Leave it before adding the recovery button. */
 document.body.classList.remove('cover');
 /* The retry button must be reachable even when the user was steering
    with a captured pointer. */
 releaseControls();clearTimeout(grabT);
 try{if(document.pointerLockElement===el)document.exitPointerLock?.()}catch{}
 try{AC?.suspend().catch(()=>{})}catch{}
 let saved=false;
 try{saved=keepPlace()&&!/[?&](shot|full)\b/.test(location.search);sessionStorage.removeItem('wp-pic')}catch{}
 let n=1;try{const a=JSON.parse(sessionStorage.getItem('wpu-lost')||'null');if(a&&Date.now()-a.t<18e4)n=a.n+1;sessionStorage.setItem('wpu-lost',JSON.stringify({n,t:Date.now()}));if(n===2){localStorage.setItem('wpu-try',JSON.stringify({n:1,t:Date.now()}));keepLite=true}else if(n===1)lived()}catch{n=3}
 const c=document.createElement('div');c.id='lost';c.setAttribute('role','status');c.style.cssText='position:fixed;inset:0;z-index:20;display:grid;place-content:center;justify-items:center;gap:16px;padding:24px;text-align:center;font-size:17px;line-height:1.45;color:#fff;background:#10161c url('+KEEP.url('data/intro-'+(innerWidth/innerHeight<.7?'tall':'wide')+'.jpg')+') center/cover;text-shadow:0 1px 10px rgba(6,12,20,.8)';
 const p=document.createElement('div');p.style.cssText='background:rgba(13,19,26,.82);border-radius:14px;padding:14px 20px;max-width:320px';
 p.textContent=n<3?(saved?'Returning to where you were…':'Restarting Wembley Park…'):
  'Graphics stopped again. Close other tabs or apps, then '+(saved?'carry on where you were.':'try again.');
 c.append(p);document.body.append(c);
 const go=()=>{try{sessionStorage.setItem('wpu-lost',JSON.stringify({n:n>2?0:n,t:Date.now()}))}catch{}/* the page that follows asks for no tap: page.html */location.reload()};if(n>2){const b=document.createElement('button');b.textContent=saved?'Carry on':'Try again';b.className='hot again';b.style.minHeight='46px';b.onclick=go;c.append(b);b.focus();return}
 /* A phone may go to sleep just as the card is lost. Leave the old page
    quiet until it has been visible for the whole delay. */
 let pending;
 const when=()=>{
  clearTimeout(pending);
  if(document.hidden)return;
  pending=setTimeout(()=>{
   if(document.hidden)return;
   document.removeEventListener('visibilitychange',when);go()
  },350)
 };
 document.addEventListener('visibilitychange',when);when()
},true);
/* The browser's own gestures lie where the thumbs are.
   edge    a finger that comes in from the side turns the page back in Safari, and the left thumb steers just there. Said no to at the first touch, it stays with the game (buttons at the edge still work)
   two     two fingers, or two quick taps, enlarge the page; here they mean nothing, or belong to the view from above, which looks after itself */
if(touch){const no=e=>{if(e.cancelable)e.preventDefault()},P={passive:false,capture:true};
 addEventListener('touchstart',e=>{const x=e.changedTouches[0].clientX;if((x<30||x>innerWidth-30)&&!e.target.closest?.('button,a,input,select,label,#mini,#mapc'))no(e)},P);
 for(const k of['gesturestart','gesturechange','gestureend','dblclick'])addEventListener(k,no,P);addEventListener('touchmove',e=>{if(e.touches.length>1)no(e)},P);
 /* and if it gets through after all, or somebody means it: the first time back leads to the very same place (nothing is loaded, the ride goes on), a second time within four seconds leaves */
 let t=0;const guard=()=>{try{if(!history.state?.ride)history.pushState({...history.state,ride:1},'')}catch{}};addEventListener('pointerup',()=>{if(window.RIDE&&performance.now()-t>4000)guard()},{passive:true});
 addEventListener('popstate',()=>{if(!window.RIDE||/^#at=/.test(location.hash))return;keepPlace();if(history.state?.ride)return;t=performance.now();releaseControls();toast('Press back again to leave');setTimeout(()=>{if(!document.hidden)guard()},4100)})}
/* While there is something to watch and nothing to touch, the phone would dim and lock: a match from the seat, a film, the evening from the steps, the day going by. Kept awake then, but not for ever:
   five minutes after the last touch (a match: a quarter of an hour) it may sleep, and it is let go as soon as the page is out of sight. Refused (Low Power Mode): asked again only at the next touch */
if(navigator.wakeLock){let L=null,ask=false,no=false,t=performance.now();const want=()=>!HAND.lost&&!document.hidden&&(mode==='seat'||mode==='cine'&&cs.play||REST.on||EVE.on)&&performance.now()-t<(mode==='seat'?9e5:3e5),
 look=async()=>{const w=want();if(!w&&L){const l=L;L=null;l.release().catch(()=>{})}else if(w&&!L&&!ask&&!no){ask=true;try{const l=await navigator.wakeLock.request('screen');L=l;l.addEventListener('release',()=>{if(L===l)L=null})}catch{no=true}ask=false;if(L&&!want())look()}};
 for(const k of['pointerdown','keydown'])addEventListener(k,()=>{t=performance.now();no=false},{passive:true,capture:true});document.addEventListener('visibilitychange',()=>{if(!document.hidden)no=false;look()});setInterval(()=>{if(!document.hidden)look()},3000);HAND.awake=()=>!!L}
/* Opened from the home screen: this is a game of its own then, without a bar to find the way back by. An app is ended whenever the phone likes, so the place is kept a little longer than a tab keeps it (page.html
   reads it). And the picture an iPhone shows while such an app starts has to be made for exactly its screen: drawn here, once, the arch on the dark of the first moment, while nobody is riding */
if(window.HOME_APP)addEventListener('visibilitychange',()=>{if(document.hidden&&keepPlace())try{localStorage.setItem('wp-app',JSON.stringify({t:Date.now(),b:sessionStorage.getItem('wp-back')}))}catch{}});
else if(touch&&'standalone'in navigator)(async()=>{const W=t=>new Promise(r=>setTimeout(r,t));do await W(4000);while(!window.READY||!HAND.standing()||document.hidden);
 const a=Math.min(screen.width,screen.height),b=Math.max(screen.width,screen.height),d=document.querySelector('#arch path')?.getAttribute('d');if(d)for(const[w,h,o]of[[a,b,'portrait'],[b,a,'landscape']]){const k=devicePixelRatio,[c,g]=canv(w*k|0,h*k|0);g.fillStyle='#10161c';g.fillRect(0,0,c.width,c.height);const s=Math.min(w,h)*.62*k/634;g.translate(c.width/2-317.5*s,c.height*.52);g.scale(s,s);g.strokeStyle='#fff';g.lineWidth=2.2;g.lineJoin='round';g.stroke(new Path2D(d));
  const u=await new Promise(r=>c.toBlob(q=>{const f=new FileReader();f.onload=()=>r(f.result);f.onerror=()=>r('');q?f.readAsDataURL(q):r('')},'image/png'));c.width=c.height=0;if(!u)return;const l=document.createElement('link');l.rel='apple-touch-startup-image';l.media=`(orientation:${o})`;l.href=u;document.head.append(l);await W(600)}})().catch(()=>{});
/* The mark of a ride under way. Whoever leaves takes it along; if the phone closes the page for want of memory, nobody does, and the next start knows (keep.js) */
if(touch&&!Q.has('shot')){const mark=on=>{try{on?sessionStorage.setItem('wpu-riding','1'):sessionStorage.removeItem('wpu-riding')}catch{}},see=()=>mark(!!window.RIDE&&!document.hidden);setInterval(see,2000);document.addEventListener('visibilitychange',see);addEventListener('pagehide',()=>mark(false))}
