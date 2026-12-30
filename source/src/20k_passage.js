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
 const css=document.createElement('style');css.textContent='#cloud{position:fixed;inset:0;z-index:1;pointer-events:none;overflow:hidden;opacity:0;visibility:hidden}/* square, and wider than the longer side of the window however it is turned: the ends of a drift are never seen. Made small and drawn large, which a phone keeps in little memory */#cloud i{position:absolute;left:50%;top:50%;width:44vmax;height:44vmax;margin:-22vmax;opacity:0;background-size:100% 100%;will-change:transform}';document.head.append(css);
 const cloud=document.createElement('div');cloud.id='cloud';cloud.setAttribute('aria-hidden','true');cloud.append(...[0,1,2].map(()=>document.createElement('i')));document.body.append(cloud);
 const puff=(()=>{let u=0;return()=>{if(u)return;u=1;const n=96,[c,g]=canv(n,n,true),I=g.createImageData(n,n),G=[5,9,17,33].map(k=>({k,v:Float32Array.from({length:(k+1)*(k+1)},Math.random)})),at=(o,x,y)=>{const a=x*o.k,b=y*o.k,i=a|0,j=b|0,f=a-i,h=b-j,s=f*f*(3-2*f),t=h*h*(3-2*h),w=o.k+1;return lerp(lerp(o.v[j*w+i],o.v[j*w+i+1],s),lerp(o.v[j*w+w+i],o.v[j*w+w+i+1],s),t)};
   for(let y=0;y<n;y++)for(let x=0;x<n;x++){let v=0,m=.5;for(const o of G){v+=at(o,x/n,y/n)*m;m*=.5}const i=(y*n+x)*4;I.data[i]=I.data[i+1]=I.data[i+2]=255;I.data[i+3]=255*sst(.42,.74,v)*sst(0,8,Math.min(x,y,n-1-x,n-1-y))}g.putImageData(I,0,0);const s=`url(${c.toDataURL()})`;for(const q of cloud.children)q.style.backgroundImage=s;[0,180,90].forEach((a,i)=>cloud.children[i].style.rotate=a+'deg')}})();
 // Only the current fade may hide the cloud or signal that it covers the town.
 // A second jump or an early dismount continues from the opacity on screen.
 let fade=null,wisp=[];
 const fadeTo=(to,ms,done)=>{
  const opacity=fade?getComputedStyle(cloud).opacity:0;
  fade?.cancel();
  const a=fade=cloud.animate([{opacity},{opacity:to}],{duration:ms,delay:to?80:0,easing:'ease-in-out',fill:'both'});
  a.onfinish=()=>{if(a===fade)done()}
 };
 const clearWisps=()=>{for(const a of wisp)a.cancel();wisp=[]};
 const hide=()=>{cloud.style.visibility='hidden';fade?.cancel();fade=null;clearWisps()};
 /* sky, darker above, and wisps that keep coming at you and pass, each a third of the way behind the last: it reads as flying, however long it lasts */
 const shut=ms=>{puff();const N=U.uNight.value,g=wx==='clear'?sst(17,18.4,tod):0,mix=(a,b,k)=>a.map((q,i)=>lerp(q,b[i],k)),c=(d,e,n)=>`rgb(${mix(wx==='clear'?mix(d,e,g):[128,138,148],n,N).map(Math.round).join()})`;
  cloud.style.background=`linear-gradient(${c([92,134,182],[120,132,160],[9,13,24])},${c([176,198,220],[226,178,140],[30,34,48])})`;cloud.style.visibility='visible';clearWisps();
  const top=lerp(wx==='clear'?.92:.6,.13,N);V.shut=false;wisp=[...cloud.children].map((q,k)=>q.animate([{transform:'scale(2.6)',opacity:0},{transform:'scale(4.2)',opacity:top,offset:.4},{transform:'scale(7)',opacity:top*.8,offset:.75},{transform:'scale(11)',opacity:0}],{duration:1500,iterations:3,delay:-500*k-200,easing:'linear'}));
  fadeTo(1,ms,()=>{V.shut=true})};
 const open=ms=>fadeTo(0,ms,hide);
 /* how much higher the way has to be so that it clears the roofs between here and there */
 const over=(a,b)=>{let L=0;for(let i=1;i<14;i++){const k=i/14,e=ease(k),x=lerp(a.x,b.x,e),y=lerp(a.y,b.y,e),n=-lerp(a.z,b.z,e),d=Math.hypot(x,n-10),h=d<147?(b.y>30&&Math.hypot(b.x,-b.z-10)<147||a.y>30&&Math.hypot(a.x,-a.z-10)<147?0:74):hit(x,n)?hAt_(x,n):-9;if(h>-9)L=Math.max(L,(h+2.5-y)/Math.max(.3,bell_(k)))}return clamp(L,0,90)};
 /* to the bike: a curve that ends along the street, from behind and above, so that the last of the way never leads through a house. b1 is over the start, b2 behind the goal; both are raised until the curve clears the roofs */
 const b1=new V3(),b2=new V3(),bez=(o,a,b,c,d,k)=>{const j=1-k,A=j*j*j,B=3*j*j*k,C_=3*j*k*k,D_=k*k*k;return o.set(a.x*A+b.x*B+c.x*C_+d.x*D_,a.y*A+b.y*B+c.y*C_+d.y*D_,a.z*A+b.z*B+c.z*C_+d.z*D_)},
  curve=(a,g,h,dist)=>{const L=clamp(dist*.30,3,30),s=Math.min(14,4+dist*.12);b1.copy(a).lerp(g,.18);b1.y=Math.max(a.y,g.y)+L*.6;b2.set(g.x-Math.cos(h)*s,g.y+Math.min(16,3+L*.6),g.z+Math.sin(h)*s);let up=0;for(let i=1;i<20;i++){const k=i/20;bez(pe,a,b1,b2,g,k);const n=-pe.z,H=Math.hypot(pe.x,n-10)<147?74:hit(pe.x,n)?hAt_(pe.x,n):-9;if(H>-9)up=Math.max(up,(H+2.5-pe.y)/(3*k*(1-k)))}up=clamp(up,0,95);b1.y+=up;b2.y+=up};
 /* the true view back in place: for whoever asks between two pictures */
 const stop=(instant=false)=>{
  if(V.on&&V.far){V.n++;if(!instant&&V.st!==2)open(200)}
  if(instant&&fade)hide();
  V.on=V.far=false
 };
 // Inside go_, setMode may already have placed the eye beside the bike.
 // Elsewhere a new camera takes over and must release the cloud too.
 const live=()=>{if(!V.on||V.fresh||V.in)return;if(cam.position.distanceToSquared(V.s)>1e-6)return stop();cam.position.copy(V.p);cam.quaternion.copy(V.q);V.s.copy(V.p)};
 /* f does the change itself (as it always did); the eye then follows. goal: where the body is afterwards */
 const go_=(f,o={})=>{
  if(V.in)return f();
  const skip=!window.RIDE||SLO.full||document.hidden||Q.has('shot');
  if(skip||calm()){
   if(!skip){comp.render();LIGHT.snap=()=>{};lightSnap()}
   live();stop(true);V.in=true;try{return f()}finally{V.in=false}
  }
  pe.copy(cam.position);qe.copy(cam.quaternion);const vv=V.v||(V.v=new V3()),m0=mode,x0=bk.x,n0=bk.n;live();V.in=true;let r;try{r=f()}finally{V.in=false}
  if(!PLAY(mode)||mode==='intro'){stop();return r}
  // Parking or changing view at the destination can happen mid-climb.
  // Finish the covered crossing before following that new viewpoint.
  if(o.small&&V.on&&V.far&&V.st<2){V.fresh=true;V.hurry=4;return r}
  const g=mode==='ride'?a_.set(bk.x,bk.y+1.5,-bk.n):a_.copy(cam.position),dist=Math.hypot(g.x-pe.x,g.z-pe.z),fr=Math.hypot(dist,g.y-pe.y);/* nothing has moved (the seat was asked for before the teams are ready): then the eye stays where it is as well */if(m0===mode&&!o.small&&(mode==='ride'?Math.hypot(bk.x-x0,bk.n-n0):fr)<.4)return r;
  p0.copy(pe);q0.copy(qe);
  const far=dist>130&&!o.small&&!o.glide;
  if(!far&&V.far)stop();
  v0.copy(vv).clampLength(0,14);if(m0==='seat')v0.set(0,0,0);V.far=far;V.goal=[g.x,-g.z];Object.assign(V,{on:true,fresh:true,t:0,k:0,hurry:1,st:0,n:V.n+1,at:performance.now(),ready:false,lift:0,down:0});
  if(V.far){V.d=.3;const n=V.n;(mode==='seat'?work(150,{})/* from a seat one sees no street */:work(900,{x:V.goal[0],n:V.goal[1]})).then(()=>{if(V.n===n)V.ready=true});wind(.20,.6,1500,1.15);shut(200)}
  else if(o.small){/* another view of the same bike: over the shoulder, not through the head */V.bz=false;V.lift=.35;V.d=o.d}
  else{const inBowl=mode==='seat'&&m0==='seat';V.bz=mode==='ride';if(V.bz){curve(p0,g,bk.a,dist);V.lift=Math.max(b1.y,b2.y)-Math.max(p0.y,g.y)}else V.lift=inBowl?Math.min(6,fr*.05):Math.max(over(p0,g),dist>25?Math.min(26,dist*.22):0);V.d=o.d||(o.glide?clamp(.8+fr/420,.9,1.8):clamp(.55+Math.sqrt(fr)*.045,.6,1.1));const dy=p0.y-g.y;V.down=inBowl?0:mode==='drone'&&m0==='ride'?.24:clamp(Math.atan2(Math.abs(dy)+V.lift*.7,dist*.5+9)*.55,0,.7);work(V.d*1000,o.glide?{x:g.x,n:-g.z}:{});wind(.13,V.d,dy>0?900:1400,dy>0?.85:1.15)}
  return r};
 const show=dt=>{const c=cam.position;if(!V.on){V.v?.copy(c).sub(was).divideScalar(Math.max(dt,.004));was.copy(c);return}
  V.p.copy(c);V.q.copy(cam.quaternion);V.fresh=false;if(!PLAY(mode)||SLO.film){stop();return}
  const late=V.far&&V.st<2&&performance.now()-V.at>1750;
  V.t+=dt;V.rate=(V.rate||1)+((V.hurry-(V.rate||1))*(1-Math.exp(-dt*14)));V.k=Math.min(1,V.k+dt/V.d*V.rate);const e=ease(V.k);a_.copy(p0).addScaledVector(v0,Math.min(V.t,.8));
  if(!V.far){if(V.bz)bez(c,a_,b1,b2,V.p,e);else{c.lerpVectors(a_,V.p,e);c.y+=V.lift*bell_(e)}qa.slerpQuaternions(q0,V.q,ease(Math.min(1,V.k*1.12)));if(V.down)qa.multiply(qi.setFromAxisAngle(X,-V.down*bell_(e)));cam.quaternion.copy(qa);if(V.k>=1)V.on=false}
  else if(V.st===0){/* up and towards it */const dx=V.goal[0]-p0.x,dz=-V.goal[1]-p0.z,l=Math.hypot(dx,dz)||1,u=V.k*V.k;c.copy(a_);c.x+=dx/l*34*u;c.z+=dz/l*34*u;c.y+=30*(.35*V.k+.65*u);const g=hit(c.x,-c.z)?hAt_(c.x,-c.z)+2:-99;if(c.y<g)c.y=g;/* the head turns towards it, but never whips round */E.setFromQuaternion(q0,'YXZ');const h0=E.y,t=Math.atan2(-dx,-dz)-h0;E.set(-.20,h0+clamp(Math.atan2(Math.sin(t),Math.cos(t)),-1.1,1.1),0,'YXZ');qe.setFromEuler(E);cam.quaternion.copy(q0).slerp(qe,ease(V.k));
   // A slow display can spend seconds on a single step. Once the cloud
   // covers the view, the same wall clock bounds the climb and the wait.
   if(V.shut&&(V.k>=1||late)){V.st=1;V.cloud=V.t;V.frame=window.APP.fr||0}}
  if(V.far&&V.st>0){/* behind the goal and above it, in the way you will look */b_.set(0,0,1).applyQuaternion(V.q);b_.y=0;b_.normalize();const seat=mode==='seat';pe.copy(V.p).addScaledVector(b_,seat?0:30);pe.y+=seat?9:22;if(!seat&&hit(pe.x,-pe.z))pe.y=Math.max(pe.y,hAt_(pe.x,-pe.z)+3);qe.copy(V.q).multiply(qi.setFromAxisAngle(X,seat?-.12:-.30));
   if(V.st===1){c.copy(pe);cam.quaternion.copy(qe);
    // Several simulation steps can pass without drawing the destination.
    if((window.APP.fr||0)!==V.frame&&(late||V.ready&&V.t-V.cloud>.06)){V.st=2;V.k=0;V.d=.6;V.rate=1;open(280);wind(.15,.6,900,.85)}}
   else{const f=1-(1-V.k)**3,k=lerp(f,V.k*V.k*(3-2*V.k),.45);c.lerpVectors(pe,V.p,k);cam.quaternion.slerpQuaternions(qe,V.q,k);if(V.k>=1)V.on=V.far=false}}
  /* you see yourself on the bike until your eyes are back in your head */if(mode==='ride'&&bk.view===0&&c.distanceTo(V.p)>.75){hands(false);lap(false)/* made for your own eyes only */}
  /* on board, the drone's arms come into the picture from below towards the end */if(mode==='drone'&&!dChase&&V.on){const k=V.far?V.st===2?V.k:0:V.k;b_.copy(DRONE.position).sub(V.p).applyQuaternion(qi.copy(V.q).invert());b_.y-=(1-sst(.55,1,k))*.45;DRONE.position.copy(b_.applyQuaternion(cam.quaternion)).add(c);DRONE.quaternion.premultiply(qi).premultiply(cam.quaternion)}
  V.s.copy(c);was.copy(c);cam.updateMatrixWorld()};
 /* the drone on board or ahead of you: it slides from the one to the other */const dA={p:new V3(),q:new THREE.Quaternion(),s:1},dB={p:new V3(),q:new THREE.Quaternion(),s:1};let dk=1,dc=null;
 const slide=dt=>{if(mode!=='drone'){dc=null;return}qi.copy(cam.quaternion).invert();const p=b_.copy(DRONE.position).sub(cam.position).applyQuaternion(qi),q=qa.copy(DRONE.quaternion).premultiply(qi);let s=DRONE.scale.x;if(dc!==null&&dc!==dChase&&!calm()){dk=0;dA.p.copy(dB.p);dA.q.copy(dB.q);dA.s=dB.s}dc=dChase;
  if(dk<1){dk=Math.min(1,dk+dt/.24);const e=ease(dk);p.lerpVectors(dA.p,p,e);q.slerp(dA.q,1-e);s=lerp(dA.s,s,e);DRONE.position.copy(p).applyQuaternion(cam.quaternion).add(cam.position);DRONE.quaternion.copy(q).premultiply(cam.quaternion);DRONE.scale.setScalar(s)}dB.p.copy(p);dB.q.copy(q);dB.s=s};
 /* something found: the head turns to it, a little, and back. The camera on the bike is made anew every picture, so nothing has to be undone */
 const gaze=dt=>{const G=MOM.gaze;if(G.t>1.9||mode!=='ride'||V.on)return;G.t+=dt;if(T-dLook<.25)G.k*=Math.exp(-dt*7);const w=Math.sin(Math.PI*Math.min(1,G.t/1.9))**2*G.k;b_.copy(G.p).sub(cam.position);E.setFromQuaternion(cam.quaternion,'YXZ');let y=Math.atan2(-b_.x,-b_.z)-E.y;y=Math.atan2(Math.sin(y),Math.cos(y));if(Math.abs(y)>1.3)return;const p=Math.atan2(b_.y,hyp2(b_.x,b_.z))-E.x;cam.quaternion.premultiply(qi.setFromAxisAngle(Y,clamp(y,-G.m,G.m)*w)).multiply(qi.setFromAxisAngle(X,clamp(p,-.05,.16)*w));cam.updateMatrixWorld()};
 {const f=navigate;navigate=dt=>{live();f(dt)}}{const f=shadows;shadows=()=>{show(V.dt||1/60);gaze(V.dt||1/60);slide(V.dt||1/60);f()}}{const f=step,b=grade.uniforms.bar;step=dt=>{V.dt=dt;f(dt);/* the film's dark bars open again */if(mode!=='cine'&&b.value){b.value=b.value<.0005?0:b.value*Math.exp(-dt*5);if(b.value<.01)document.body.classList.remove('film')}}}
 {const f=setMode;setMode=m=>{if(m!==mode&&(mode==='ride'&&m==='drone'||mode==='drone'&&m==='ride'))return go_(()=>f(m));live();f(m)}}
 {const f=nextView;nextView=()=>go_(f,{small:1,d:.24})}
 {
  const f=goSeat,g=step;
  let at=null;
  goSeat=i=>{
   const r=SEAT.walk?f(i):go_(()=>f(i));
   at=SEAT.wait!=null?[mode,bk.x,bk.n]:null;
   return r
  };
  // A player can take off or ride on while the teams are loading.
  // Recheck at handoff too, in case the last upload finishes between
  // an input event and the next simulation step.
  SEAT.checkWait=()=>{
   if(!at)return;
   if(SEAT.wait==null)at=null;
   else if(mode!==at[0]||mode==='ride'&&Math.hypot(bk.x-at[1],bk.n-at[2])>12){
    SEAT.wait=null;at=null
   }
  };
  step=dt=>{SEAT.checkWait();g(dt)}
 }
 {const f=leaveSeat;leaveSeat=q=>go_(()=>f(q))}
 // A map jump can leave the mode unchanged while abandoning a seat request.
 jump=f=>{WAYIN.cancel();return go_(f)};
 parkView=(fn,near)=>go_(fn,near?{small:1,d:.4}:{});
 /* a key or a finger that comes after the start wants to be there: the rest of the way goes quickly */
 for(const k of['keydown','pointerdown'])addEventListener(k,e=>{if(V.on&&!e.repeat&&performance.now()-V.at>150)V.hurry=4},{passive:true,capture:true});
 {const i=setInterval(()=>{if(window.READY&&window.RIDE){clearInterval(i);puff()}},900)}
 VIEW.go=go_;VIEW.stop=stop;VIEW.puff=puff}
