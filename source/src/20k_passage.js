/* ---------- on the way: from one place, height or light to the next ----------
   The body is at the goal at once, only the eye travels. Controls, physics, people and places know the true view (VIEW.p, VIEW.q); what is drawn lies between the old view and that one, put on just before
   the shadows and taken off again before the next step. So nothing about riding or flying changes, and a key or a finger simply shortens the way.
   near: a glide over the real town. far: a short climb towards the goal, through a cloud, and down behind yourself in the way you will ride. Work for the goal goes on meanwhile (SLO.window). */
const VIEW={on:false,p:new V3(),q:new THREE.Quaternion(),s:new V3(),n:0};
{const V=VIEW,p0=new V3(),q0=new THREE.Quaternion(),v0=new V3(),was=new V3(),pe=new V3(),qe=new THREE.Quaternion(),a_=new V3(),b_=new V3(),qa=new THREE.Quaternion(),qi=new THREE.Quaternion(),E=new THREE.Euler(),Y=new V3(0,1,0),X=new V3(1,0,0);
 const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,ease=k=>lerp(1-(1-k)**3,k*k*(3-2*k),.65),bell_=k=>Math.sin(Math.PI*clamp(k,0,1));
 const work=(ms,need)=>SLO.window?SLO.window(ms,need):new Promise(r=>{const t0=performance.now(),f=()=>{const far=need?.x!==undefined&&ZONE.q.some(e=>Math.hypot(e[0]-need.x,e[1]-need.n)-e[3]<150);if(!far&&!ZONE.busy||performance.now()-t0>2500)r({ready:!far,ms:performance.now()-t0});else setTimeout(f,60)};setTimeout(f,120)});
 const wind=(g,d,lp,rate=1)=>sfx('pink',{g,dur:d,lp,rate,off:Math.random()*2,in:d*.4,out:d*.55});
 /* the cloud: moved by the browser's own compositor, so it keeps drifting while the town is being made behind it */
 const css=document.createElement('style');css.textContent='#cloud{position:fixed;inset:0;z-index:1;pointer-events:none;overflow:hidden;opacity:0;visibility:hidden}#cloud i{position:absolute;inset:-35%;background-size:100% 100%;will-change:transform}';document.head.append(css);
 const cloud=document.createElement('div');cloud.id='cloud';cloud.setAttribute('aria-hidden','true');cloud.append(document.createElement('i'),document.createElement('i'));document.body.append(cloud);
 const puff=(()=>{let u=0;return()=>{if(u)return;u=1;const n=96,[c,g]=canv(n,n,true),I=g.createImageData(n,n),G=[5,9,17,33].map(k=>({k,v:Float32Array.from({length:(k+1)*(k+1)},Math.random)})),at=(o,x,y)=>{const a=x*o.k,b=y*o.k,i=a|0,j=b|0,f=a-i,h=b-j,s=f*f*(3-2*f),t=h*h*(3-2*h),w=o.k+1;return lerp(lerp(o.v[j*w+i],o.v[j*w+i+1],s),lerp(o.v[j*w+w+i],o.v[j*w+w+i+1],s),t)};
   for(let y=0;y<n;y++)for(let x=0;x<n;x++){let v=0,m=.5;for(const o of G){v+=at(o,x/n,y/n)*m;m*=.5}const i=(y*n+x)*4;I.data[i]=I.data[i+1]=I.data[i+2]=255;I.data[i+3]=255*sst(.34,.72,v)}g.putImageData(I,0,0);const s=`url(${c.toDataURL()})`;for(const q of cloud.children)q.style.backgroundImage=s;cloud.children[1].style.rotate='180deg'}})();
 const run=(o,k,t)=>{const a=o.animate(k,{duration:t,easing:'ease-in-out',fill:'forwards'});return a};
 const shut=ms=>{puff();const N=U.uNight.value,c=(a,b)=>`rgb(${a.map((q,i)=>Math.round(lerp(q,b[i],N))).join()})`,gold=wx==='clear'?sst(17,18.4,tod):0,d=wx==='clear'?[lerp(206,224,gold),lerp(218,196,gold),lerp(230,168,gold)]:[160,168,176];cloud.style.background=c(d,[22,28,40]);cloud.style.visibility='visible';for(const i of cloud.children)i.style.opacity=lerp(.85,.10,N);
  run(cloud,[{opacity:0},{opacity:1}],ms);[...cloud.children].forEach((i,k)=>run(i,[{transform:`scale(${.75+k*.2})`},{transform:`scale(${2.6+k*.5})`}],2600))};
 const open=ms=>{const a=run(cloud,[{opacity:1},{opacity:0}],ms),n=V.n;a.onfinish=()=>{if(V.n===n||!V.on||!V.far)cloud.style.visibility='hidden'}};
 /* how much higher the way has to be so that it clears the roofs between here and there */
 const over=(a,b)=>{let L=0;for(let i=1;i<14;i++){const k=i/14,e=ease(k),x=lerp(a.x,b.x,e),y=lerp(a.y,b.y,e),n=-lerp(a.z,b.z,e),d=Math.hypot(x,n-10),h=d<147?(b.y>30&&Math.hypot(b.x,-b.z-10)<147||a.y>30&&Math.hypot(a.x,-a.z-10)<147?0:74):hit(x,n)?hAt_(x,n):-9;if(h>-9)L=Math.max(L,(h+2.5-y)/Math.max(.3,bell_(k)))}return clamp(L,0,90)};
 /* the true view back in place: for whoever asks between two pictures */
 const live=()=>{if(!V.on||V.fresh)return;if(cam.position.distanceToSquared(V.s)>1e-6){V.on=false;return}cam.position.copy(V.p);cam.quaternion.copy(V.q);V.s.copy(V.p)};
 const stop=()=>{if(V.on&&V.far){V.n++;open(200)}V.on=false};
 /* f does the change itself (as it always did); the eye then follows. goal: where the body is afterwards */
 const go_=(f,o={})=>{if(!window.RIDE||V.in||SLO.full||document.hidden||Q.has('shot'))return f();if(calm()){comp.render();LIGHT.snap=()=>{};lightSnap();V.in=true;try{return f()}finally{V.in=false}}
  p0.copy(cam.position);q0.copy(cam.quaternion);const vv=V.v||(V.v=new V3()),m0=mode;live();V.in=true;let r;try{r=f()}finally{V.in=false}
  if(!PLAY(mode)||mode==='intro'){stop();return r}
  const g=mode==='ride'?a_.set(bk.x,bk.y+1.5,-bk.n):a_.copy(cam.position),dist=Math.hypot(g.x-p0.x,g.z-p0.z),fr=Math.hypot(dist,g.y-p0.y);if(fr<.4&&m0===mode)return r;
  if(V.on&&V.far)open(200);v0.copy(vv).clampLength(0,14);if(m0==='seat')v0.set(0,0,0);V.far=dist>130;V.goal=[g.x,-g.z];Object.assign(V,{on:true,fresh:true,t:0,k:0,hurry:1,st:0,n:V.n+1,at:performance.now(),ready:false,lift:0,down:0,back:0});
  if(V.far){V.d=.5;const n=V.n;work(1200,{x:V.goal[0],n:V.goal[1]}).then(()=>{if(V.n===n)V.ready=true});wind(.20,.8,1500,1.15);shut_=setTimeout(()=>{if(V.n===n)shut(260)},190)}
  else{const inBowl=mode==='seat'&&m0==='seat';V.lift=inBowl?Math.min(6,fr*.05):Math.max(over(p0,g),dist>25?Math.min(26,dist*.22):0);V.d=o.d||clamp(.85+Math.sqrt(fr)*.055,.9,1.5);const dy=p0.y-g.y;V.down=inBowl?0:mode==='drone'&&m0==='ride'?.24:clamp(Math.atan2(Math.abs(dy)+V.lift*.7,dist*.5+9)*.55,0,.7);V.back=mode==='ride'&&m0==='drone'?clamp(dy*.14+2,0,10):0;work(V.d*1000,{});wind(.13,V.d,dy>0?900:1400,dy>0?.85:1.15)}
  return r};let shut_=0;
 const show=dt=>{const c=cam.position;if(!V.on){V.v?.copy(c).sub(was).divideScalar(Math.max(dt,.004));was.copy(c);return}
  V.p.copy(c);V.q.copy(cam.quaternion);V.fresh=false;if(!PLAY(mode)||SLO.film){stop();return}
  V.t+=dt;V.rate=(V.rate||1)+((V.hurry-(V.rate||1))*(1-Math.exp(-dt*14)));V.k=Math.min(1,V.k+dt/V.d*V.rate);const e=ease(V.k);a_.copy(p0).addScaledVector(v0,Math.min(V.t,.8));
  if(!V.far){c.lerpVectors(a_,V.p,e);c.y+=V.lift*bell_(e);if(V.back){b_.set(0,0,1).applyQuaternion(V.q);b_.y=0;b_.normalize();c.addScaledVector(b_,V.back*bell_(e)*e)}qa.slerpQuaternions(q0,V.q,ease(Math.min(1,V.k*1.12)));if(V.down)qa.multiply(qi.setFromAxisAngle(X,-V.down*bell_(e)));cam.quaternion.copy(qa);if(V.k>=1)V.on=false}
  else if(V.st===0){/* up and towards it */const dx=V.goal[0]-p0.x,dz=-V.goal[1]-p0.z,l=Math.hypot(dx,dz)||1,u=V.k*V.k;c.copy(a_);c.x+=dx/l*34*u;c.z+=dz/l*34*u;c.y+=30*(.35*V.k+.65*u);const g=hit(c.x,-c.z)?hAt_(c.x,-c.z)+2:-99;if(c.y<g)c.y=g;/* the head turns towards it, but never whips round */E.setFromQuaternion(q0,'YXZ');const h0=E.y,t=Math.atan2(-dx,-dz)-h0;E.set(-.20,h0+clamp(Math.atan2(Math.sin(t),Math.cos(t)),-1.1,1.1),0,'YXZ');qe.setFromEuler(E);cam.quaternion.copy(q0).slerp(qe,ease(V.k));
   if(V.k>=1&&(V.t>.5)){V.st=1;V.cloud=V.t}}
  if(V.far&&V.st>0){/* behind the goal and above it, in the way you will look */b_.set(0,0,1).applyQuaternion(V.q);b_.y=0;b_.normalize();const seat=mode==='seat';pe.copy(V.p).addScaledVector(b_,seat?0:30);pe.y+=seat?9:22;if(!seat&&hit(pe.x,-pe.z))pe.y=Math.max(pe.y,hAt_(pe.x,-pe.z)+3);qe.copy(V.q).multiply(qi.setFromAxisAngle(X,seat?-.12:-.30));
   if(V.st===1){c.copy(pe);cam.quaternion.copy(qe);/* one picture of the goal is drawn behind the cloud before it opens */if((V.ready||performance.now()-V.at>1750)&&V.t-V.cloud>.06){V.st=2;V.k=0;V.d=.8;V.rate=1;open(420);wind(.15,.8,900,.85)}}
   else{const f=1-(1-V.k)**3,k=lerp(f,V.k*V.k*(3-2*V.k),.45);c.lerpVectors(pe,V.p,k);cam.quaternion.slerpQuaternions(qe,V.q,k);if(V.k>=1)V.on=V.far=false}}
  /* you see yourself on the bike until your eyes are back in your head */if(mode==='ride'&&bk.view===0&&c.distanceTo(V.p)>.75)hands(false);
  /* on board, the drone's arms come into the picture from below towards the end */if(mode==='drone'&&!dChase&&V.on){const k=V.far?V.st===2?V.k:0:V.k;b_.copy(DRONE.position).sub(V.p).applyQuaternion(qi.copy(V.q).invert());b_.y-=(1-sst(.55,1,k))*.45;DRONE.position.copy(b_.applyQuaternion(cam.quaternion)).add(c);DRONE.quaternion.premultiply(qi).premultiply(cam.quaternion)}
  V.s.copy(c);was.copy(c);cam.updateMatrixWorld()};
 {const f=navigate;navigate=dt=>{live();f(dt)}}{const f=shadows;shadows=()=>{show(V.dt||1/60);f()}}{const f=step;step=dt=>{V.dt=dt;f(dt)}}
 {const f=setMode;setMode=m=>{if(m!==mode&&(mode==='ride'&&m==='drone'||mode==='drone'&&m==='ride'))return go_(()=>f(m));live();f(m)}}
 {const f=goSeat;goSeat=i=>go_(()=>f(i))}{const f=leaveSeat;leaveSeat=q=>go_(()=>f(q))}
 jump=f=>go_(f);
 /* a key or a finger that comes after the start wants to be there: the rest of the way goes quickly */
 for(const k of['keydown','pointerdown'])addEventListener(k,e=>{if(V.on&&!e.repeat&&performance.now()-V.at>150)V.hurry=4},{passive:true,capture:true});
 {const i=setInterval(()=>{if(window.READY&&window.RIDE){clearInterval(i);puff()}},900)}
 VIEW.go=go_;VIEW.stop=stop;VIEW.puff=puff}
