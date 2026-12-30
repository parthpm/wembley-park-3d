/* ---------- ?fps: what this device really does, in plain text ----------
   Browsers on a phone show no figures of their own, so the page can say them aloud. Everything stands inside this block: without ?fps nothing of it exists and nothing is measured.
   fps     pictures really drawn in the last second, and how often the screen could show one
   page    milliseconds the page itself needs for a picture (moving everything + giving the orders); the graphics card's own time cannot be read in Safari
   long    pictures of the last minute that stood longer than 34 ms and longer than one and a half times the present pace; the worst of them
   memory  what is on the graphics card (shapes, pictures, the pictures the town is drawn into) and, as far as it can be looked up, what the page keeps beside it. Safari closes a page somewhere above 1000 to 1500 MB
   Touch it: the whole ride opens, a line for every minute (the last twelve), and the governor's steps; and all of it is copied. One picture of that after ten minutes tells what is wrong:
     long or worst growing from minute to minute, memory level    the phone gets warm: look at the card's time and the steps
     memory growing                                             something is kept that should go
     long only while the town still comes in                      building
     'started again'                                             Safari closed the page or took the card away; the line before says how much was held then */
if(Q.has('fps')){
// Compare what the rider sees with the time advanced in the simulation.
// Include the slowest displayed intervals. Ignore time outside the tab,
// a menu and dismounts. Fixed-size history, only with the optional meter.
function rideReadings(){
 const times=[],limit=120;
 let prev=null,key=null,first=null,metre=null;
 const interrupt=()=>{prev=null;key=null};
 const press=(at,t,x,n)=>{
  if(key||first!==null)return;
  key={at:Math.abs(t-at)<6e4&&at>=0?at:t,x,n}
 };
 function read(t,sim,x,n,v){
  if(key&&first===null&&Math.abs(v)>.01&&Math.hypot(x-key.x,n-key.n)>.0001)first=t-key.at;
  if(key&&first!==null&&metre===null&&Math.hypot(x-key.x,n-key.n)>=1)metre=t-key.at;
  if(prev&&t>prev.t&&sim>=prev.sim){
   times.push([t-prev.t,sim-prev.sim]);
   if(times.length>limit)times.shift()
  }
  prev={t,sim}
 }
 function stats(){
  const n=times.length,g=times.map(a=>a[0]).sort((a,b)=>a-b);
  const wall=g.reduce((s,x)=>s+x,0),clock=times.reduce((s,a)=>s+a[1],0);
  return {n,p95:g[Math.ceil(n*.95)-1]??null,fps:n?n*1000/wall:null,
   pace:n?clock*1000/wall:null,delay:first,metre}
 }
 return {press,read,interrupt,stats}
}

 const history=rideReadings();
 const record=e=>{
  if(!e.isTrusted||!window.RIDE||mode!=='ride'||!bk.on||HAND.covered())return;
  if(e.type==='keydown'?!['KeyW','ArrowUp'].includes(e.code):!e.target.closest?.('#pad'))return;
  history.press(e.timeStamp,performance.now(),bk.x,bk.n)
 };
 for(const k of ['keydown','pointerdown'])addEventListener(k,record,{passive:true,capture:true});
 const box=document.createElement('pre');box.id='fpsm';box.style.cssText='position:fixed;left:6px;top:calc(env(safe-area-inset-top,0px) + 66px);margin:0;padding:5px 7px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#fff;background:rgba(0,0,0,.62);border-radius:6px;z-index:9999;max-width:calc(100vw - 18px);max-height:calc(100% - 98px);box-sizing:border-box;overflow:auto;overscroll-behavior:contain;touch-action:pan-y;white-space:pre-wrap;overflow-wrap:anywhere;pointer-events:auto;user-select:none;-webkit-user-select:none';box.textContent='…';
 box.setAttribute('role','button');box.tabIndex=0;
 box.setAttribute('aria-expanded','false');
 box.title='Expand or collapse the meter and copy the readings';
 document.body.append(box);
 let open=false,m=null,mt=0,mem=[],t0=performance.now();const STEP=(+Q.get('fps')||60)*1e3/* ?fps=10: a line every ten seconds, for tests */,MB=n=>(n/1e6).toFixed(0),st=[],HK='wpu-fps',min={t:t0,n:0,long:0,worst:0,ms:0,card:0,cn:0};
 /* earlier starts in this tab: what the last one held when it ended */let was=[];try{was=JSON.parse(sessionStorage.getItem(HK)||'[]').slice(-3)}catch{}const me_={s:Date.now(),M:mem,st};const save=()=>{try{sessionStorage.setItem(HK,JSON.stringify([...was,{s:me_.s,e:Date.now(),M:mem.slice(-12),lost:HAND.lost}]))}catch{}};
 {const set=GOV.set;GOV.set=(l,slow)=>{const a=GOV.lv,b=GOV.slow;set(l,slow);if(GOV.lv!==a||GOV.slow!==b){st.push([performance.now()-t0,GOV.lv+(GOV.slow?'s':'')]);if(st.length>40)st.shift()}}}
 const clock=t=>Math.floor(t/6e4)+':'+String(Math.floor(t/1e3)%60).padStart(2,'0');
 // Tapping a reading must not take brake and jump keys from the rider.
 box.addEventListener('mousedown',e=>e.preventDefault());
 box.addEventListener('keydown',e=>{
  if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();if(!e.repeat)box.click()}
 });
 // Copy while a real tap or key still owns the clipboard permission.
 // A timer can expire before the next frame and copy the compact meter,
 // or lose the gesture completely in Safari.
 box.addEventListener('click',()=>{
  open=!open;box.setAttribute('aria-expanded',String(open));
  const now=performance.now();
  if(!m){m=CARD.page();mt=now}
  printMeter(now);
  if(open)try{navigator.clipboard?.writeText(box.textContent).catch(()=>{})}catch{}
 });
 const gaps=[],long=[];let n0=APP.fr||0,seen=n0,tl=0,ta=0,ref=[],ms=[0,0],k=0,shown=0;
 addEventListener('visibilitychange',()=>{history.interrupt();tl=ta=0;gaps.length=0});
 const beat=t=>{requestAnimationFrame(beat);if(ta&&t-ta>1&&t-ta<60){ref.push(t-ta);if(ref.length>90)ref.shift()}ta=t;
  if((APP.fr||0)!==seen){seen=APP.fr;
   if(window.RIDE&&mode==='ride'&&bk.on&&!document.hidden&&!HAND.covered())
    history.read(performance.now(),T,bk.x,bk.n,bk.v);
   else history.interrupt();
   const g=tl?t-tl:0;tl=t;if(g>0){gaps.push([t,g]);const pace=(PHONE?GOV.pace:1/60)*1000;min.n++;if(g>Math.max(34,pace*1.5)){long.push([t,g]);min.long++;min.worst=Math.max(min.worst,g)}}const m=APP.ms;if(m){ms[0]+=m[0];ms[1]+=m[1];k++;min.ms+=m[0]+m[1]}}
  if(t-min.t>=STEP){const q=CARD.page();mem.push([Math.round((t-t0)/STEP),Math.round(min.n*1e3/(t-min.t)),min.long,Math.round(min.worst),+(min.ms/Math.max(1,min.n)).toFixed(1),Math.round(min.cn?min.card/min.cn:0),Math.round((CARD.shape+CARD.pic+CARD.target)/1e6),Math.round((q.snd+q.pic+q.park+q.num)/1e6)]);if(mem.length>60)mem.shift();Object.assign(min,{t,n:0,long:0,worst:0,ms:0,card:0,cn:0});save()}
  if(t-shown<500)return;shown=t;if(GOV.card){min.card+=GOV.card;min.cn++}{const c=CARD.shape+CARD.pic+CARD.target;CARD.top=Math.max(CARD.top,c)}if(!m||t-mt>(open?4e3:15e3)){/* a look through the whole town: not often */mt=t;m=CARD.page()}while(gaps.length>1&&gaps[0][0]<t-1000)gaps.shift();while(long.length&&long[0][0]<t-60000)long.shift();
  printMeter(t)
 };
 function printMeter(t){
  const s=gaps.reduce((a,g)=>a+g[1],0),r=ref.slice().sort((a,b)=>a-b)[ref.length>>1]||16.7,c=renderer.domElement,I=renderer.info,p=cam.position;
  const rate=s?gaps.length*1000/s:0,pace=rate?rate.toFixed(rate<10?2:0):'–';
  const h=history.stats();
  if(!open){
   const q=h.n?'  ·  Ride p95 '+Math.round(h.p95)+' ms':'';
   let v=pace+' fps'+q;
   if(k)v+='\nPage '+((ms[0]+ms[1])/k).toFixed(1)+' ms  ·  Card '+MB(CARD.shape+CARD.pic+CARD.target)+' MB';
   if(h.delay!==null)v+='\nPedal '+Math.round(h.delay)+' ms'+(h.metre!==null?'  ·  1 m in '+(h.metre/1000).toFixed(2)+' s':'');
   box.textContent=v+'\n'+(SLO.on?'Building  ·  ':'')+'Tap for details and copy';
   ms[0]=ms[1]=k=0;return
  }
  box.textContent=`${pace} fps  (screen ${(1000/r).toFixed(0)})  worst ${gaps.reduce((a,g)=>Math.max(a,g[1]),0).toFixed(0)} ms\npage ${k?(ms[0]/k).toFixed(1):'-'} + ${k?(ms[1]/k).toFixed(1):'-'} ms\n${c.width} x ${c.height}  (${(c.width*c.height/1e6).toFixed(2)} Mpx, x${renderer.getPixelRatio().toFixed(2)})\nprofile ${LITE}  step ${PHONE?GOV.lv+(GOV.slow?' (30)':GOV.idle?' (resting)':GOV.cap?' (30 by the phone)':'')+'  card ~'+GOV.card.toFixed(0)+' ms':'-'}\nlong ${long.length} in 60 s${long.length?`, worst ${long.reduce((a,g)=>Math.max(a,g[1]),0).toFixed(0)} ms`:''}\n${mode==='ride'?placeName(bk.x,bk.n):placeName(p.x,-p.z)}  ${Math.round(p.x)}, ${Math.round(-p.z)}  up ${p.y.toFixed(0)}`+(SLO.on?'\nbuilding':'');ms[0]=ms[1]=k=0;
  box.textContent+=`\nmemory  card ${MB(CARD.shape+CARD.pic+CARD.target)} MB (most ${MB(CARD.top)})  page ${MB(m.snd+m.pic+m.park+m.num)}+ MB`;
  if(window.RIDE)box.textContent+='\nControls   '+(window.RIDE/1000).toFixed(2)+' s from navigation';
  if(h.n){
   box.textContent+='\nRide   '+h.n+' intervals   '+h.fps.toFixed(1)+' fps   p95 '+h.p95.toFixed(1)+' ms';
   box.textContent+='\nBike clock   '+h.pace.toFixed(2)+' s per real second';
   if(h.delay!==null)box.textContent+='\nPedal to motion   '+Math.round(h.delay)+' ms'+(h.metre!==null?'   1 m in '+(h.metre/1000).toFixed(2)+' s':'')
  }
  box.textContent+=`\n  shapes ${MB(CARD.shape)} in ${CARD.nb}, pictures ${MB(CARD.pic)} in ${CARD.nt}, screens ${MB(CARD.target)}\n  sound ${MB(m.snd)}, picture files ${MB(m.pic)}, folded places ${MB(m.park)}, numbers ${MB(m.num)}\n${I.programs.length} programs, ${I.memory.geometries} shapes, ${PARK.L.filter(e=>e.st).length} of ${PARK.L.length} folded, ${ZONE.q.length} places to come\n${clock(t-t0)} since the start, sound ${AC?AC.state:'off'}, ${innerWidth} x ${innerHeight} at ${devicePixelRatio}\nmin fps long worst page card  MB card+page\n${mem.slice(-12).map(q=>q.map((v,i)=>String(v).padStart([3,4,5,6,5,5,8,5][i])).join('')).join('\n')||'(the first line comes after a minute)'}\nsteps ${st.slice(-10).map(q=>clock(q[0])+'>'+q[1]).join('  ')||'none'}`;
  for(const q of was){const l=q.M.at(-1);box.textContent+=`\nstarted again after ${clock(q.e-q.s)}${q.lost?' (card taken away)':''}${l?`: ${l[6]}+${l[7]} MB, ${l[1]} fps, ${l[2]} long`:''}`}};addEventListener('pagehide',save);addEventListener('webglcontextlost',save,true);requestAnimationFrame(beat)}
