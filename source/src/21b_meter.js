/* ---------- ?fps: what this device really does, in plain text ----------
   Browsers on a phone show no figures of their own, so the page can say them aloud. Everything stands inside this block: without ?fps nothing of it exists and nothing is measured.
   fps     pictures really drawn in the last second, and how often the screen could show one
   page    milliseconds the page itself needs for a picture (moving everything + giving the orders); the graphics card's own time cannot be read in Safari
   long    pictures of the last minute that stood longer than 34 ms and longer than one and a half times the present pace; the worst of them
   Touch it to copy the lines. */
if(Q.has('fps')){const box=document.createElement('pre');box.id='fpsm';box.style.cssText='position:fixed;left:6px;top:calc(env(safe-area-inset-top,0px) + 66px);margin:0;padding:5px 7px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#fff;background:rgba(0,0,0,.62);border-radius:6px;z-index:9999;white-space:pre;pointer-events:auto;user-select:none;-webkit-user-select:none';box.textContent='…';document.body.append(box);
 box.addEventListener('click',()=>{try{navigator.clipboard.writeText(box.textContent)}catch{}});
 const gaps=[],long=[];let n0=APP.fr||0,seen=n0,tl=0,ta=0,ref=[],ms=[0,0],k=0,shown=0;
 const beat=t=>{requestAnimationFrame(beat);if(ta&&t-ta>1&&t-ta<60){ref.push(t-ta);if(ref.length>90)ref.shift()}ta=t;
  if((APP.fr||0)!==seen){seen=APP.fr;const g=tl?t-tl:0;tl=t;if(g>0&&g<4000){gaps.push([t,g]);const pace=(PHONE?GOV.pace:1/60)*1000;if(g>Math.max(34,pace*1.5))long.push([t,g])}const m=APP.ms;if(m){ms[0]+=m[0];ms[1]+=m[1];k++}}
  if(t-shown<500)return;shown=t;while(gaps.length&&gaps[0][0]<t-1000)gaps.shift();while(long.length&&long[0][0]<t-60000)long.shift();
  const s=gaps.reduce((a,g)=>a+g[1],0),r=ref.slice().sort((a,b)=>a-b)[ref.length>>1]||16.7,c=renderer.domElement,I=renderer.info,p=cam.position;
  box.textContent=`${s?(gaps.length*1000/s).toFixed(0):0} fps  (screen ${(1000/r).toFixed(0)})  worst ${gaps.reduce((a,g)=>Math.max(a,g[1]),0).toFixed(0)} ms\npage ${k?(ms[0]/k).toFixed(1):'-'} + ${k?(ms[1]/k).toFixed(1):'-'} ms\n${c.width} x ${c.height}  (${(c.width*c.height/1e6).toFixed(2)} Mpx, x${renderer.getPixelRatio().toFixed(2)})\nprofile ${LITE}  step ${PHONE?GOV.lv+(GOV.slow?' (30)':GOV.idle?' (resting)':GOV.cap?' (30 by the phone)':'')+'  card ~'+GOV.card.toFixed(0)+' ms':'-'}\nlong ${long.length} in 60 s${long.length?`, worst ${long.reduce((a,g)=>Math.max(a,g[1]),0).toFixed(0)} ms`:''}\n${mode==='ride'?placeName(bk.x,bk.n):placeName(p.x,-p.z)}  ${Math.round(p.x)}, ${Math.round(-p.z)}  up ${p.y.toFixed(0)}`+(SLO.on?'\nbuilding':'');ms[0]=ms[1]=k=0};requestAnimationFrame(beat)}
