/* ---------- moments: what a place gives you when you come to it ----------
   Every place to discover (FIND in 20c_ride.js) answers in its own way, without a word: hooves on the station bridge, a splash at the old swimming pool, a hush before Bobby Moore. And each adds its note to one short tune, so that
   the last one brings the whole of it. All made here from sums, nothing recorded; nothing runs in between, and none of it is built before it is first wanted. */
const MOM=(()=>{const M={},B={},hz=m=>440*2**((m-69)/12),ok=()=>SN.ac&&!muted&&SN.out;
 // little noises, worked out once: f(second, index) gives the sample
 const mk=(k,s,f)=>B[k]||(B[k]=(()=>{const R=SN.ac.sampleRate,b=SN.ac.createBuffer(1,s*R|0,R),d=b.getChannelData(0);let q=0;for(let i=0;i<d.length;i++)q=Math.max(q,Math.abs(d[i]=f(i/R,i)));for(let i=0;i<d.length;i++)d[i]*=.9/(q||1);return b})());
 // one of them, somewhere (x, n, up) or beside you, with some of it sent through the echo of the street
 const play=(b,at,g,o={})=>{const ac=SN.ac,t=ac.currentTime+at,s=ac.createBufferSource(),v=SN.gain(g);s.buffer=b;s.playbackRate.value=o.r||1;s.connect(v);let p=null;if(o.x!==undefined){p=SN.pan(SN.wrd,o.ref||6,o.roll||1);p.positionX.value=o.x;p.positionY.value=o.y;p.positionZ.value=-o.n;v.connect(p)}else v.connect(SN.self);let e=null;if(o.wet){e=SN.gain(o.wet,SN.rev);v.connect(e)}s.start(t);s.onended=()=>{v.disconnect();p?.disconnect();e?.disconnect()}};
 /* the voice of the tune: a soft struck tone, half vibraphone, half felt piano */
 const note=(m,at=0,g=.05,len=2.6)=>{const ac=SN.ac,t=ac.currentTime+.02+at,out=SN.gain(1,SN.self),e=SN.gain(.8,SN.rev);out.connect(e);let last;for(const[k,a,l]of[[1,1,1],[2,.22,.55],[3.01,.07,.3],[5.4,.03,.08]]){const o=ac.createOscillator(),v=SN.gain(0,out);o.frequency.value=hz(m)*k;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g*a,t+.012);v.gain.exponentialRampToValueAtTime(g*a*.001+1e-6,t+len*l);o.connect(v);o.start(t);o.stop(t+len*l+.05);if(k===1)last=o}last.onended=()=>{out.disconnect();e.disconnect()}};
 const TUNE=[62,66,69,74,73,69,71,74,78,76,73,74];
 /* the n-th place: its note, led up to by the two before it. The last: all of them, over one long chord */
 const tune=n=>{if(n<TUNE.length&&n<FIND.length){for(let i=Math.max(0,n-3),k=0;i<n;i++,k++)note(TUNE[i],k*.21,i===n-1?.055:.028);return}TUNE.forEach((m,i)=>note(m,i*.27,.045+i*.002,3.2));for(const[m,g]of[[38,.075],[50,.05],[57,.04],[62,.035],[66,.03]])note(m,TUNE.length*.27,g,7)};
 /* ---- what each place does ---- */
 const clap=()=>mk('clap',.09,t=>(Math.random()*2-1)*(Math.exp(-t*420)+.35*Math.exp(-t*90))*Math.min(1,t*4000)),
  hoof=()=>mk('hoof',.16,t=>Math.exp(-t*55)*(Math.sin(6.2832*(620*t+60*Math.exp(-t*90)/90))+.5*Math.sin(6.2832*1130*t)*Math.exp(-t*60))+.5*(Math.random()*2-1)*Math.exp(-t*600)),
  splash=()=>{let a=0,b=0;return mk('splash',1.6,t=>{const w=Math.random()*2-1,k=.10+.45*Math.exp(-t*3);a+=(w-a)*k;b+=(a-b)*.04;return(a-b)*(Math.exp(-t*3.2)*Math.min(1,t*60)+.5*Math.exp(-(((t-.42)*9)**2)))})},
  applause=(x,n,y,s,g)=>{const c=clap();for(let p=0;p<9;p++){const r=.78+Math.random()*.5,st=.23+Math.random()*.08;let t=Math.random()*.5;const e=s*(.7+Math.random()*.3);for(;t<e;t+=st*(.9+Math.random()*.2))play(c,t,g*(.6+Math.random()*.5)*Math.min(1,(e-t)*1.2),{r,x:x+(p%3-1)*1.6,n:n+(p/3|0)*1.6,y})}},
  // the town holds its breath, and lets it go again
  hush=(s,to)=>{const t=SN.ac.currentTime;for(const g of[SN.bed,SN.wrd]){g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(to,t,.7);g.gain.setTargetAtTime(1,t+s,1.4)}},
  sing=()=>{const t=SN.ac.currentTime;if(match)SN.chN=t+.3};
 M.at={
  /* a goal on the big screens, through the wall */'BOXPARK':()=>sfx('goal',{x:-60,y:7,z:-490,g:.5,ref:12,lp:900,in:.3,out:2.5,dur:6}),
  /* up here the ground is behind you, and one hears it */'The Olympic Steps':sing,
  'Bobby Moore':()=>hush(4.5,.16),
  'The pitch':()=>{if(match)SN.glN=SN.ac.currentTime+.6},
  /* a run up the stairs */'Spanish Steps':()=>{[50,54,57,62,66,69,74,78,81,86].forEach((m,i)=>note(m,.5+i*.075,.020+i*.0015,1.5))},
  'Square of Fame':()=>applause(-172,238,hT(-172,238)+1.4,3.6,.30),
  'OVO Arena Wembley':()=>play(splash(),.5,.30,{x:-190,y:8,n:240,ref:40,wet:.8}),
  /* two low tones that lean against each other, like the light behind the slots */'Shadow Wall':()=>{for(const[m,d]of[[38,0],[45,.4],[52,.9],[57,1.5]])note(m,d,.045,5)},
  /* a horse walks over the bridge, and away */'White Horse Bridge':()=>{const h=hoof(),y=groundAt(-404,-205,30)+.3;let t=.7;for(let i=0;i<26;i++){t+=[.27,.25,.29,.25][i%4];play(h,t,.42*(i%2?.8:1),{r:[1,.86,1.08,.92][i%4]*(.97+Math.random()*.06),x:-396-i*.9,n:-196-i*1.5,y,ref:7,roll:1.1})}},
  'The top of the arch':()=>hush(6,.35),
  /* the bell, and the tunnel answers */'Bobby Moore Bridge':()=>{for(const[t,g]of[[.4,.22],[.95,.07],[1.45,.03]])sfx('bell',{g,at:t,lp:t>.5?2400:9000})},
  'Olympic Way':sing};
 M.found=n=>{M.show(n);/* all found: from here the day goes on by itself, and the evening comes */if(found.size===FIND.length&&wx==='clear'&&tod>10&&tod<20.5)EVE.set(true);if(!ok())return;try{tune(found.size);if(found.size<FIND.length||FIND.length>TUNE.length)M.at[n]?.()}catch(e){console.warn('moment',e.message)}};
 /* where to next: the round goes on from the last place found, but what lies right beside the way comes first. What only the drone or a match day can reach is named when it can be reached */
 M.next=(x,n)=>{const last=[...found].at(-1),at=Math.max(-1,FIND.findIndex(f=>f[0]===last)),N=FIND.length;let b=null,bs=1e9;for(let i=0;i<N;i++){const f=FIND[i],o=f[4]||0;if(found.has(f[0])||o.gate&&!match)continue;const k=(i-at-1+N)%N,d=Math.hypot(f[1]-x,f[2]-n);let s=k*140+d*.35-(f===WAY.f?60:0);if(d<70)s-=600;if(o.up){if(mode!=='drone')s+=3000;else if(d<320)s-=500}if(s<bs){bs=s;b=f}}return b};
 /* the thing itself, as a point in the world, and whether it is in the picture now */
 const pt=new V3();M.point=f=>{const s=f[4]?.see;return s?pt.set(s[0],s[2]??groundAt(s[0],s[1],hT(s[0],s[1])+2)+1.3,-s[1]):pt.set(f[1],f[4]?.up??groundAt(f[1],f[2],20)+4,-f[2])};
 const inPic=o=>{cam.updateMatrixWorld();const p=M.point([0,0,0,0,o]).applyMatrix4(cam.matrixWorldInverse);if(p.z>0)return false;p.applyMatrix4(cam.projectionMatrix);return Math.abs(p.x)<.86&&Math.abs(p.y)<.96};
 M.sees=o=>{if(!o)return true;if(o.gate||o.up)return false;if(o.south)return Math.sin(bk.a)<-.6;if(o.hi&&bk.y>o.hi||o.lo&&bk.y<o.lo)return false;if(!o.see||inPic(o))return true;/* what one rides past stands beside the picture, on a narrow phone above all: close by it counts too, and the head turns to it */const dx=o.see[0]-bk.x,dn=o.see[1]-bk.n;if(!o.d||hyp2(dx,dn)>o.d*.8)return false;let a=Math.atan2(dn,dx)-bk.a;a=Math.atan2(Math.sin(a),Math.cos(a));return Math.abs(a)<1};
 /* what one sees and feels at that moment: the mark on the thing opens into a ring of its own light, and the head turns to it a little and back (gaze, 20k_passage.js). Whoever looks about by hand is left alone */
 const css=document.createElement('style');css.textContent='#got{position:fixed;left:0;top:0;width:0;height:0;pointer-events:none;z-index:2}#got i{position:absolute;left:-60px;top:-60px;width:120px;height:120px;border-radius:50%;opacity:0}#got i:nth-child(1){background:radial-gradient(closest-side,rgba(255,226,150,.85),rgba(255,206,92,.32) 38%,rgba(255,206,92,0))}#got i:nth-child(n+2){box-shadow:inset 0 0 0 1.6px rgba(255,214,120,.95),0 0 14px rgba(255,206,92,.5)}';document.head.append(css);
 const got=document.createElement('div');got.id='got';got.setAttribute('aria-hidden','true');for(let i=0;i<3;i++)got.append(document.createElement('i'));document.body.append(got);
 M.show=n=>{const f=FIND.find(q=>q[0]===n);if(!f||document.body.classList.contains('clean'))return;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;const w=M.point(f).clone(),ring=()=>{cam.updateMatrixWorld();const p=w.clone().project(cam);if(!(p.z<1&&Math.abs(p.x)<1&&Math.abs(p.y)<1))return false;got.style.transform=`translate(${((p.x+1)/2*innerWidth).toFixed(1)}px,${((1-p.y)/2*innerHeight).toFixed(1)}px)`;
   [...got.children].forEach((e,i)=>e.animate(calm?[{opacity:0},{opacity:i?0:.8,offset:.25},{opacity:0}]:i?[{transform:'scale(.12)',opacity:0},{opacity:1,offset:.12},{transform:`scale(${2.5+i*1.1})`,opacity:0}]:[{transform:'scale(.3)',opacity:0},{transform:'scale(1.2)',opacity:1,offset:.16},{transform:'scale(1.9)',opacity:0}],{duration:i?1150+i*150:1000,delay:i>1?130:0,easing:'cubic-bezier(.16,.7,.3,1)'}));return true};
  const on=ring();if(!on&&!calm&&mode==='ride')setTimeout(ring,620)/* when the head has turned to it */;if(!calm&&mode==='ride')Object.assign(M.gaze,{t:0,k:1,p:w,m:on?.24:.52});try{navigator.vibrate?.(18)}catch{}};
 M.gaze={t:9,k:0,p:null};
 M.drone=(x,n)=>{for(const f of FIND){if(found.has(f[0]))continue;const o=f[4]||0,d=o.d?hyp2(o.see[0]-x,o.see[1]-n):Math.hypot(f[1]-x,f[2]-n),y=cam.position.y;if(o.gate){if(match&&Math.hypot(x,n)<62&&y<62)foundOne(f[0])}else if(o.up?d<f[3]&&Math.abs(y-o.up)<20:o.d?d<o.d*2+14&&y<60&&inPic(o):d<f[3]+10&&y<60&&(!o.see||inPic(o)))foundOne(f[0])}};
 return M})();
