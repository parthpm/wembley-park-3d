/* ---------- sound: a street you can hear. Recordings (data/sound.js, all CC0) and synthesis, placed in space around your ears ---------- */
let AC=null,muted=false;const SN={b:{},veh:[],trn:[],wal:[],one:0,t:0,last:-1,ex:.45,exT:.45};
const sRnd=(a,b)=>a+Math.random()*(b-a);
/* on its way to where it is already going: nothing to say. (Every word starts a curve anew, and the sound thread follows a curve sample by sample.) Who sets such a level in another way forgets _v (sPut) */
const sTo=(p,v,t,k=.08)=>{if(v-v===0&&(v!==p._v||k!==p._k)){p._v=v;p._k=k;p.setTargetAtTime(v,t,k)}};
/* Opening the sound device holds the page up for a tenth of a second or more, so 00b_stage.js opens it (silent) at the very start, while the files are still on their way.
   The first touch or key only starts it; the street is then put together beside the page. */
let AB=0;const audioCtx=()=>{AC=AC||SLO.sound||SLO.device()};
/* An iPhone plays a page's sound as if it were a ringtone: with the switch on its side (or in the Control Centre) set to silent there is none at all. Saying that this is playback, like a film, puts that right.
   After a call, an alarm or a look at another app its state is 'interrupted', not 'suspended', so ask whenever it is not running. */
function audioOn(){if(muted||Q.has('shot'))return;try{if(navigator.audioSession&&navigator.audioSession.type!=='playback')navigator.audioSession.type='playback'}catch{}audioCtx();if(!AC)return;if(AC.state!=='running')AC.resume().catch(()=>{});audioPrep()}
/* the street is put together and its recordings unpacked while the device is still silent (behind the opening film), so that the first touch is answered at once */
function audioPrep(){audioCtx();if(!AC||AB||Q.has('shot'))return;AB=1;audioBuild(AC).then(()=>audioLoad(AC)).catch(e=>console.warn('sound',e.message))}
/* What is recorded comes by the place: first what one hears everywhere, then the rest one at a time, when it is about to be heard. x, n, y: where the ear is */
const S0=['roar','city','walla'],SFIRST=['steps','bell','free','wings'],sVeh=(L,r,x,n)=>L.some(c=>(c.x-x)**2+(c.z+n)**2<r*r),SWANT={robin:()=>tod>5&&tod<20,black:()=>tod>5&&tod<20,rain:()=>wx==='rain',drone:()=>mode==='drone',
 cafe:(x,n)=>EATS.some(e=>(e[0]-x)**2+(e[1]-n)**2<11e3),bus:(x,n)=>sVeh(BUSES_(),170,x,n),train:(x,n)=>trains.some(q=>q.cars.some(c=>c.visible&&(c.position.x-x)**2+(c.position.z+n)**2<9e4)),tannoy:(x,n)=>Math.hypot(x+34,n-812)<230,
 ooh:(x,n)=>match&&Math.hypot(x,n)<700,chant:(x,n)=>match&&Math.hypot(x,n)<700,goal:(x,n)=>match&&Math.hypot(x,n)<570,chant2:(x,n)=>match&&Math.hypot(x,n)<450,black2:()=>tod>5&&tod<20,air:(x,n)=>sVeh(BUSES_(),120,x,n),door:(x,n)=>sVeh(BUSES_(),120,x,n)};
const BUSES_=()=>BUSES_.L||(VT.length?BUSES_.L=VT.filter(c=>c.len>9):VT);
/* Only a recording that has played or is on its way counts as taken.
   The first three share one file. Its failure must not lose the bell and steps too. */
const sGet=async(ac,k)=>{if(SN.got.has(k))return;SN.got.add(k);
 try{const one=S0.includes(k);
  if(one){if(!window.WSND){if(SN.retryBase>performance.now())return;
    if(!await SLO.file('data/sound.js',undefined,false)){SN.retryBase=performance.now()+20000;return}}}
  else if(!window.WSND2?.[k]&&!await SLO.file('data/sound2.js',k,false))return;
  const q=(one?window.WSND:window.WSND2)?.[k];if(!q)return;
  const u=unB64(q.b);
  const b=await ac.decodeAudioData(u.buffer);SN.b[k]=q.loop?loopBuf(ac,b,q.loop,q.n):trimBuf(ac,b,q.n);
  if(one)q.b='';else delete WSND2[k];SN.on[k]?.()
 }catch(e){console.warn('sound',k,e.message)}
 finally{if(!SN.b[k])setTimeout(()=>SN.got.delete(k),20000)}};
const sFirst=[...S0,...SFIRST];
/* about once a second, one at a time, including another try at any of the first seven */
const sAsk=(x,n)=>{if(!SN.got||SN.asks||!window.PLAY||document.hidden)return;
 const ask=k=>{SN.asks=1;sGet(SN.ac,k).finally(()=>{SN.asks=0})};
 for(const k of sFirst)if(!SN.got.has(k))return ask(k);
 for(const k in SWANT)if(!SN.got.has(k)&&SWANT[k](x,n))return ask(k)};
async function audioLoad(ac){if(SN.got)return;SN.got=new Set();
 for(const k of S0)await sGet(ac,k);while(!SLO.full&&!window.PLAY)await new Promise(r=>setTimeout(r,300));for(const k of SFIRST)await sGet(ac,k);if(window.WSNDALL||SLO.full)for(const k in SWANT)await sGet(ac,k)}
// every clip carries a little spare at both ends, so codec padding never reaches the ear
function trimBuf(ac,b,sec){const L=Math.min(b.length,Math.round(sec*b.sampleRate)),o=Math.max(0,b.length-L>>1),r=ac.createBuffer(1,L,b.sampleRate);r.copyToChannel(b.getChannelData(0).subarray(o,o+L),0);return r}
// a loop with no seam: the tail is folded over the head at equal power
function loopBuf(ac,b,xf,sec){
 // The decoder already owns the samples. Read the same centred interval
 // as trimBuf and copy into the final loop once, including its seam.
 const frames=Math.min(b.length,Math.round(sec*b.sampleRate));
 const start=(b.length-frames)>>1,X=Math.round(xf*b.sampleRate);
 const n=frames-X,r=ac.createBuffer(1,n,b.sampleRate),o=r.getChannelData(0);
 const d=b.getChannelData(0);
 o.set(d.subarray(start,start+n));
 for(let i=0;i<X;i++){
  const k=i/X*Math.PI/2;
  o[i]=d[start+i]*Math.sin(k)+d[start+n+i]*Math.cos(k)
 }
 return r
}
/* the synthesised raw material: nothing but sums, so it is worked out in a thread of its own */
function audioSynth(R){const mk=(s,X,rms,f)=>{// synthesise a little extra and fold it back over the start, so every loop closes
  const n=Math.round(s*R),x=Math.round(X*R),d=new Float32Array(n+x);f(d,n+x);const o=d.slice(0,n);for(let i=0;i<x;i++){const k=i/x*1.5708;o[i]=d[i]*Math.sin(k)+d[n+i]*Math.cos(k)}let q=0;for(const v of o)q+=v*v;q=rms/Math.sqrt(q/n||1);for(let i=0;i<n;i++)o[i]*=q;return o};
 // synthesised raw material
 const B={},w_=()=>Math.random()*2-1;
 B.brown=mk(6,.4,.12,(d,n)=>{let l=0;for(let i=0;i<n;i++){l=(l+.02*w_())/1.02;d[i]=l}});B.pink=mk(5,.4,.12,(d,n)=>{let a=0,b=0,c=0;for(let i=0;i<n;i++){const w=w_();a=.997*a+w*.029591;b=.985*b+w*.032534;c=.95*c+w*.048056;d[i]=a+b+c+w*.05}});B.white=mk(3,.2,.12,(d,n)=>{for(let i=0;i<n;i++)d[i]=w_()});
 // tyres on tarmac: a broad hump around 800 Hz that is never quite steady
 B.tyre=mk(7,.5,.12,(d,n)=>{let l=0,l2=0,h=0,m=1,mt=1;for(let i=0;i<n;i++){if(i%2400===0)mt=.72+Math.random()*.56;m+=(mt-m)*.0006;const w=w_();l+=(w-l)*.17;l2+=(l-l2)*.24;h+=(l2-h)*.035;d[i]=(l2-h)*m+w*.012}});
 // four-stroke engine, 50 firings a second at normal speed; every firing differs a little, the diesel adds a knock
 const eng=dsl=>mk(4,0,.12,(d,n)=>{const T_=R/50;for(let c=0;c*T_<n-1;c++){const a=.80+Math.random()*.4+(c%4===0?.18:c%2?-.08:0),o=c*T_+Math.random()*T_*.03;for(let i=0;i<T_*2.6;i++){const k=Math.round(o+i)%n,t=i/R;d[k]+=a*(Math.exp(-t*95)*Math.sin(6.2832*92*t)+.5*Math.exp(-t*150)*Math.sin(6.2832*205*t+.6)+.18*Math.exp(-t*260)*Math.sin(6.2832*520*t))+(dsl?a*.28*Math.exp(-t*700)*w_():.02*Math.exp(-t*300)*w_())}}});B.eng=eng(0);B.dsl=eng(1);
 // the bike rolling, written at 6 m/s so that playing it faster is riding faster: setts every 11 cm, slabs with a joint every 60
 const roll=(step,jit,amp,hiss)=>mk(5,.2,.12,(d,n)=>{let l=0,l2=0;for(let i=0;i<n;i++){l+=(w_()-l)*.10;l2+=(l-l2)*.20;d[i]=l2*hiss}for(let x=0;x<n;){const a=amp*(.35+Math.random()*.9),f=140+Math.random()*130,f2=900+Math.random()*900,m=R*.022|0;for(let i=0;i<m&&x+i<n;i++){const t=i/R;d[x+i]+=a*(Math.exp(-t*210)*Math.sin(6.2832*f*t)+.10*Math.exp(-t*600)*Math.sin(6.2832*f2*t))}x+=Math.round(step/6*R*(1+(Math.random()-.5)*jit))}});B.setts=roll(.112,.45,.20,.8);B.slab=roll(.60,.06,.10,1.0);
 // rear hub when you stop pedalling: pawls dropping on the ratchet, written at 60 clicks a second
 B.freeS=mk(2,0,.06,(d,n)=>{const T_=R/60;for(let c=0;c*T_<n-1;c++){const a=.7+.3*(c%3===0)+Math.random()*.15,o=c*T_+Math.random()*12;for(let i=0;i<R*.006;i++){const t=i/R,k=Math.round(o+i)%n;d[k]+=a*Math.exp(-t*1500)*(Math.sin(6.2832*3300*t)+.7*Math.sin(6.2832*5150*t+1)+.5*w_())}}});
 B.chain=mk(3,0,.06,(d,n)=>{const T_=R/38;for(let c=0;c*T_<n-1;c++){const a=.4+Math.random()*.6,o=c*T_+Math.random()*T_*.25,f=1500+Math.random()*1400;for(let i=0;i<R*.010;i++){const t=i/R,k=Math.round(o+i)%n;d[k]+=a*Math.exp(-t*620)*(.5*Math.sin(6.2832*f*t)+.6*w_())}}});
 // steel wheels: rumble with a clatter over the joints, written at 15 m/s
 B.rail=mk(6,.05,.12,(d,n)=>{let l=0,l2=0,r=0;for(let i=0;i<n;i++){const w=w_();l+=(w-l)*.05;l2+=(l-l2)*.12;r+=(w-r)*.34;d[i]=l2*2.4+r*.10}for(let x=0;x<n;x+=R*1.2)for(const o of[0,.14,.86,1.0]){const s=(x+o*R*.95)|0;for(let i=0;i<R*.08&&s+i<n;i++){const t=i/R;d[s+i]+=.42*Math.exp(-t*60)*Math.sin(6.2832*118*t)+.12*Math.exp(-t*140)*Math.sin(6.2832*640*t)}}});
 // brakes: air let go under a bus is recorded; a wet rim is a thin tone that wavers
 B.squeal=mk(1.2,0,.10,(d,n)=>{let p=0,p2=0,a=0,at=1,l=0;for(let i=0;i<n;i++){if(i%900===0)at=.4+Math.random()*.8;a+=(at-a)*.004;l+=(w_()-l)*.02;const f=1880+l*900;p+=6.2832*f/R;p2+=6.2832*f*2.02/R;d[i]=a*(Math.sin(p)+.35*Math.sin(p2)+.5*l)}});
 /* a short cry without a word, for whoever is startled or pushed: a man, a woman, a child, each in two ways (oh, falling; ah, up and down). Breath and pulses of the voice through the three hollows of a mouth that closes */
 {const say=(f0,z,up,F,G,L)=>mk(L,0,.12,(d,n)=>{let ph=0,j=1,jt=1,sh=1;const Z=[0,0,0,0,0,0,0,0];for(let i=0;i<n;i++){const t=i/n;if(i%400===0)jt=1+w_()*.022;j+=(jt-j)*.01;const f=f0*j*(up?.86+.34*Math.sin(Math.min(1,t*1.25)*2.7):1.16-.42*t);ph+=f/R;if(ph>=1){ph-=1;sh=.88+Math.random()*.24}
   const o=ph<.42?Math.sin(ph/.42*1.5708)**2:ph<.51?Math.cos((ph-.42)/.09*1.5708):0,a=Math.min(1,i/R/.022)*(t>.55?Math.cos((t-.55)/.45*1.5708)**1.4:1)*(1.5-1.15*t),br=.10+.35*Math.exp(-i/R*38)+.22*t*t,x=(o*sh*(1-br*.5)+w_()*br*.34)*a;let y=0;
   for(let k=0;k<4;k++){const c=(F[k]+(G[k]-F[k])*Math.min(1,t*1.5))*z,bw=[90,110,170,260][k]*(1+.35*t),r=Math.exp(-3.1416*bw/R),b=2*r*Math.cos(6.2832*c/R),v=x*(1-r)+b*Z[k*2]-r*r*Z[k*2+1];Z[k*2+1]=Z[k*2];Z[k*2]=v;y+=(k&1?-1:1)*v*[1,1.05,.95,.8][k]}d[i]=y}
   /* lips: the higher, the clearer */let q=0;for(let i=0;i<n;i++){const v=d[i];d[i]=v-q*.93;q=v}});
 const A=[760,1180,2550,3500],O=[520,900,2450,3400];for(const[k,f,z]of[['M',178,1],['F',318,1.17],['K',395,1.36]]){B['cry'+k+0]=say(f,z,0,A,O,k==='K'?.26:.32);B['cry'+k+1]=say(f*1.08,z,1,O,A,k==='K'?.30:.36)}}
 for(let ch=0;ch<2;ch++){const d=B['rev'+ch]=new Float32Array(Math.floor(R*1.3));let l=0;for(let i=0;i<d.length;i++){const t=i/R;l+=(Math.random()*2-1-l)*(.55*Math.exp(-t*3)+.08);d[i]=t<.012?0:l*Math.exp(-t*5.2)*.55}for(const[t,g]of[[.021,.5],[.034,-.38],[.052,.30],[.077,-.22],[.108,.16]]){const i=((t+ch*.0043)*R)|0;for(let k=0;k<40;k++)d[i+k]+=g*(Math.random()*2-1)*Math.exp(-k/12)}}
 return B}
// A one-shot worker owns its script URL even if the browser refuses to start it.
const soundJob=(source,input,done,fail)=>{let url,w;const close=()=>{if(w){w.onmessage=w.onerror=w.onmessageerror=null;w.terminate()}if(url)URL.revokeObjectURL(url)};
 try{url=URL.createObjectURL(new Blob([source],{type:'text/javascript'}));w=new Worker(url);w.onmessage=e=>{close();done(e.data)};w.onerror=w.onmessageerror=e=>{e.preventDefault?.();close();fail(e)};w.postMessage(input)}catch(e){close();fail(e)}};
const audioRaw=R=>new Promise(r=>soundJob(audioSynth+';onmessage=e=>{const B=audioSynth(e.data);postMessage(B,Object.values(B).map(a=>a.buffer))}',R,r,()=>r(audioSynth(R))));
const aNext=()=>new Promise(r=>setTimeout(r,20));
// Positions and head direction follow the existing smooth 30 ms curves.
// Updating the source-listener transform once per Web Audio block gives
// 375 spatial updates a second at 48 kHz. Asking for one per audio sample
// kept a CPU core busy even when the view barely changed. Leave gains,
// pitch and the binaural convolution at their own rates.
function soundPose(obj,listener=false){
 if(!obj||Q.has('samplepose'))return;
 try{
  for(const name of listener?['position','forward','up']:['position','orientation']){
   for(const axis of 'XYZ'){
    const p=obj[name+axis];
    if(p&&p.automationRate==='a-rate')p.automationRate='k-rate'
   }
  }
 }catch{/* Some engines fix this control at the sample rate. */}
}
// Traffic speed and distance to a wall change over tens of milliseconds.
// Filter the continuous street beds once per block too. Bells, sirens,
// knocks and other short transients use their own nodes and envelopes.
function bedFilter(w){
 if(!Q.has('samplefilters')){
  try{
   for(const param of [w.frequency,w.detune,w.Q,w.gain])
    if(param.automationRate==='a-rate')param.automationRate='k-rate'
  }catch{/* Use the engine's fixed rate. */}
 }
 return w
}
// The stadium flyover has its own crowd source feeding the speakers.
// Build and decode the street in parallel, but keep its output detached
// until that source starts its fade. Otherwise the audio thread mixes
// cars, listeners, reverberation and a stationary bicycle under the film.
// With no film sound (or for an offline render) connect straight away.
function streetOutput(ac,output){
 const attach=()=>output.connect(ac.destination);
 if(SLO.full||SN.off||!SLO.crowd||SLO.crowd.gone){attach();return}
 SN.openStreet=()=>{
  if(!SN.openStreet||!SLO.crowd.gone&&!window.RIDE)return;
  SN.openStreet=null;attach()
 }
}
async function audioBuild(ac){soundPose(ac.listener,true);const R=ac.sampleRate,W=await audioRaw(R),B=SN.b;for(const k in W)if(k.slice(0,3)!=='rev'){const b=ac.createBuffer(1,W[k].length,R);b.copyToChannel(W[k],0);B[k]=b}await aNext();
 const gain=(v,to)=>{const g=ac.createGain();g.gain.value=v;if(to){g.connect(to);g.to_=to}return g},filt=(t,f,q,to)=>{const w=bedFilter(ac.createBiquadFilter());w.type=t;w.frequency.value=f;w.Q.value=q;if(to)w.connect(to);return w};
 Object.assign(SN,{gain,filt,on:{}});
 // mixing desk: beds, things in space, your own bike or drone; then a gentle bus compressor and a safety limiter
 const lim=ac.createDynamicsCompressor();lim.threshold.value=-6;lim.knee.value=2;lim.ratio.value=20;lim.attack.value=.002;lim.release.value=.12;const fin=gain(.80);streetOutput(ac,fin);lim.connect(fin);const cmp=ac.createDynamicsCompressor();cmp.threshold.value=-15;cmp.knee.value=12;cmp.ratio.value=1.9;cmp.attack.value=.018;cmp.release.value=.35;const post=gain(1.15,lim);cmp.connect(post);
 SN.out=gain(0,filt('highpass',30,.6,cmp));SN.bed=gain(1,SN.out);SN.wrd=gain(1,SN.out);SN.self=gain(1,SN.out);
 // the street answers back: early slaps off the facades, a short tail; more of it under a bridge
 {const c=ac.createConvolver(),b=ac.createBuffer(2,W.rev0.length,R);b.copyToChannel(W.rev0,0);b.copyToChannel(W.rev1,1);c.buffer=b;const wet=gain(.5,SN.out),hp=filt('highpass',180,.5,wet);c.connect(hp);SN.rev=c;SN.send=gain(.16,c);SN.sendS=gain(.05,c);SN.wrd.connect(SN.send);SN.self.connect(SN.sendS)}
 // a voice: looping source, filter, level, and optionally a place in space
 const loop=SN.loop=(buf,to,rate=1)=>{const s=ac.createBufferSource();s.buffer=buf;s.loop=true;s.playbackRate.value=rate;s.connect(to);s.start(0,Math.random()*buf.duration);return s},pan=SN.pan=(to,ref=4,roll=1.15,hr=true)=>{const p=ac.createPanner();p.panningModel=hr&&!mobile?'HRTF':'equalpower';soundPose(p);p.distanceModel='inverse';p.refDistance=ref;p.rolloffFactor=roll;p.maxDistance=2000;p.connect(to);return p};
 const bedV=(buf,type,f,q,rate,st)=>{const g=gain(0,SN.bed),w=filt(type,f,q,g);/* one stretch of wind for each ear */for(const e of st?[-1,1]:[0]){const p=ac.createStereoPanner();p.pan.value=e*.85;p.connect(w);loop(buf,p,rate*(1+e*.03))}return{g,w}};SN.wind=bedV(B.brown,'lowpass',420,.4,1.4,1);SN.wind2=bedV(B.pink,'bandpass',900,.5,1,1);SN.hum=bedV(B.brown,'lowpass',210,.5,.8);
 // beds from recordings start when they have been decoded, each as two copies at slightly different speeds so nothing repeats
 const two=(k,to,r=1,w=.6)=>{SN.on[k]=()=>{for(const[s,q]of[[-1,.97],[1,1.035]]){const p=ac.createStereoPanner();p.pan.value=s*w;p.connect(to);loop(B[k],p,r*q)}}};
 SN.city=gain(0,SN.bed);SN.cityF=filt('lowpass',5200,.4,filt('highpass',70,.5,SN.city));two('city',SN.cityF);SN.rain=gain(0,SN.bed);SN.rainF=filt('lowpass',9000,.4,SN.rain);two('rain',SN.rainF,1,.8);
 // the stadium: one direction from afar, all around you inside
 SN.stP=pan(SN.wrd,1,0,false);SN.stG=gain(0,SN.stP);SN.stF=filt('lowpass',900,.5,SN.stG);SN.stIn=gain(0,SN.bed);SN.stBus=gain(1,SN.stF);SN.stBus.connect(SN.stIn);SN.stH=filt('highpass',420,.6,SN.stBus)/* a goal heard from outside: voices, not rumble. The deep part only used up the room the limiter leaves */;SN.roarG=gain(.6,SN.stBus);two('roar',SN.roarG,1,.5);
 // talk around you: four listening sectors, each its own stretch of the recording
 for(let i=0;i<4;i++){const p=pan(SN.wrd,6,0),f=filt('lowpass',5200,.3,p),g=gain(0,f);SN.wal.push({p,g,v:0,b:1,bt:1,a:i*Math.PI/2+.4})}SN.on.walla=()=>SN.wal.forEach((w,i)=>loop(B.walla,w.g,[.98,1.03,.94,1.07][i]));
 SN.cafe={g:gain(0)};SN.cafe.p=pan(SN.wrd,5,1.0);SN.cafe.g.connect(SN.cafe.g.to_=SN.cafe.p);SN.on.cafe=()=>loop(B.cafe,SN.cafe.g);
 // moving vehicles: tyres, engine, and spray when the road is wet
 for(let i=0;i<(mobile?4:8);i++){const p=pan(SN.wrd,4.4,1.25),oc=filt('lowpass',15000,.3,p),g=gain(0,oc),bus=i<2,ty=gain(0,g),tf=filt('lowpass',1500,.3,ty),en=gain(0,g),ef=filt('lowpass',bus?1500:900,.4,en),wt=gain(0,g),wf=filt('highpass',1700,.4,wt),V={p,oc,g,ty,tf,en,ef,wt,bus,c:null,d:0,rp:900,sw:0,s1:loop(B.tyre,tf),s2:bus?loop(B.dsl,ef):loop(B.eng,ef),s3:loop(B.white,wf)};SN.veh.push(V)}
 SN.on.bus=()=>SN.veh.forEach(V=>{if(V.bus){V.s2.stop();V.s2=loop(B.bus,V.ef);V.rec=1}});
 for(let i=0;i<2;i++){const p=pan(SN.wrd,9,1.1),g=gain(0,p),f=filt('lowpass',2600,.4,g),mo=gain(0,g),o=ac.createOscillator(),o2=ac.createOscillator();o.type='triangle';o2.type='triangle';o.connect(mo);o2.connect(mo);o.start();o2.start();SN.trn.push({p,g,f,mo,o,o2,s:loop(B.rail,f),t:null,v:0})}
 {const p=pan(SN.wrd,200,1.0,false),g=gain(0,p),f=filt('lowpass',520,.4,g);loop(B.brown,f,1.2);loop(B.pink,f,.7);SN.pl={p,g,f}}
 // your own machine
 const own=(b,t,f,q,x=0)=>{const g=gain(0),w=filt(t,f,q,g),p=ac.createStereoPanner();p.pan.value=x;g.connect(g.to_=p);p.connect(SN.self);return{g,w,s:loop(B[b],w)}};SN.setts=own('setts','lowpass',2600,.4);SN.slab=own('slab','lowpass',2400,.4);SN.free=own('freeS','highpass',900,.4);SN.chain=own('chain','bandpass',2100,.6);SN.pad=own('white','bandpass',2300,2.2);SN.spr=own('white','highpass',1900,.4);
SN.on.free=()=>{SN.free.s.stop();SN.free.s=loop(B.free,SN.free.w);SN.freeR=53};SN.on.train=()=>SN.trn.forEach(V=>{V.s.stop();V.s=loop(B.train,V.f);V.rec=1});
 {const g=gain(0,SN.self),o=ac.createOscillator(),o2=ac.createOscillator();o2.type='triangle';o.connect(g);o2.connect(gain(.25,g));o.start();o2.start();SN.mot={g,o,o2}}
 {const g=gain(0,SN.self),f=filt('lowpass',5200,.4,g),lo=filt('highpass',120,.5,f);SN.dr={g,f,s:[]};SN.on.drone=()=>{for(const q of[.985,1.02])SN.dr.s.push([loop(B.drone,lo,q),q])}}
 /* cars, trains and rain that have not come yet are not worked out either (sLevel plugs them in) */
 for(const g of[...SN.veh.flatMap(V=>[V.g,V.ty,V.en,V.wt]),...SN.trn.flatMap(V=>[V.g,V.mo]),SN.rain,SN.stG,SN.stIn,SN.cafe.g,SN.pl.g,SN.mot.g,SN.dr.g,SN.spr.g,SN.pad.g,SN.free.g,SN.chain.g])if(g.to_&&g.gain.value===0)SN.fade.set(g,0);
 SN.ac=ac;// everything is there: audio() may begin
}
/* one thing happening once, somewhere */
function sfx(k,o={}){const ac=SN.ac,b=SN.b[k];if(!ac||muted||!b||SN.one>26||mode==='title')return null;const t=ac.currentTime+(o.at||0),s=ac.createBufferSource(),g=ac.createGain(),d=o.dur||(b.duration-(o.off||0))/(o.rate||1);s.buffer=b;s.playbackRate.value=o.rate||1;let n=s;if(o.lp||o.hp){const f=ac.createBiquadFilter();f.type=o.hp?'highpass':'lowpass';f.frequency.value=o.lp||o.hp;f.Q.value=.4;n.connect(f);n=f}n.connect(g);const v=o.g??1,a=o.in||.004,r=o.out||.03;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setValueAtTime(v,Math.max(t+a,t+d-r));g.gain.linearRampToValueAtTime(0,t+d);if(o.x!==undefined){const p=SN.pan(o.to||SN.wrd,o.ref||4,o.roll||1.2);p.positionX.value=o.x;p.positionY.value=o.y;p.positionZ.value=o.z;g.connect(p);s._p=p}else g.connect(o.to||SN.self);s.start(t,o.off||0);s.stop(t+d+.02);SN.one++;s.onended=()=>{SN.one--;g.disconnect();s._p&&s._p.disconnect()};return s}
// one footstep out of the recorded walk
function stepAt(g,x,y,z,soft){const S=window.WSND&&WSND.steps;if(!S||!SN.b.steps)return;const c=S.cut[Math.random()*S.cut.length|0];sfx('steps',{off:c[0],dur:c[1],g:g*c[2],rate:sRnd(.90,1.12),lp:soft?1100:0,...(x===undefined?{}:{x,y,z,ref:2.2,roll:1.5})})}
function foot(k){if(!SN.ac||muted)return;stepAt(.36*k,undefined,0,0,clsAt(me.x,me.n)[1]>120)}
// somebody startled or pushed by the bike: always the same voice for the same person, and never a choir
let _cry=-9;function cry(p,g){if(!SN.ac||muted||T-_cry<.3)return;_cry=T;const y=(p.gy||0)+1.5*p.sc,h=p.ls*13%1;sfx('cry'+(p.kd===1?'K':AV[p.a].g==='f'?'F':'M')+(p.ls*7+(p.rk===2?0:1)&1),{g:g*1.5,rate:.90+h*.2,x:p.gx,y,z:-p.gn,ref:3.2,roll:1.2,lp:5200,out:.05});stepAt(.9*g,p.gx,y-1.4,-p.gn)}
// tyres meeting a kerb or the ground: a low knock, the frame, and whatever is in the basket
function knock(k){const ac=SN.ac;if(!ac||muted)return;const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(125,t);o.frequency.exponentialRampToValueAtTime(52,t+.10);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.34*k,t+.004);g.gain.exponentialRampToValueAtTime(.0006,t+.17);o.connect(g).connect(SN.self);o.start(t);o.stop(t+.19);sfx('pink',{g:.7*k,dur:.05,off:Math.random()*4,lp:950,in:.002,out:.04});for(let i=0;i<4;i++)if(Math.random()<.4+k*.6)sfx('chain',{g:.34*k*sRnd(.4,1),at:.015+i*.028+Math.random()*.02,dur:.03,off:Math.random()*2.8,rate:sRnd(.7,1.5),out:.02});if(k>.35)ting(.05*k,.03)}
function ting(v,at=0){const ac=SN.ac,t=ac.currentTime+at,g=ac.createGain(),f=sRnd(1650,1900);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.002);g.gain.exponentialRampToValueAtTime(.0002,t+.22);g.connect(SN.self);for(const[m,a]of[[1,.6],[2.32,.35],[3.9,.18]]){const o=ac.createOscillator(),q=ac.createGain();o.frequency.value=f*m;q.gain.value=a;o.connect(q).connect(g);o.start(t);o.stop(t+.25);if(m>3)o.onended=()=>g.disconnect()}}
/* Forty loops run all the time, most of them turned down to nothing: rain on a dry day, the drone while you ride, cars that are not there. The sound thread works every one of them out as long as it is
   plugged in, and that is heat. So a voice that has faded right away is unplugged, and plugged in again the moment it is to be heard, still at nought: no click, no difference. */
const sLevel=(g,v,t,k)=>{sTo(g.gain,v,t,k);if(!g.to_)return;if(v>1e-5){SN.fade.delete(g);if(g.out_){g.out_=false;g.connect(g.to_)}}else if(!g.out_&&!SN.fade.has(g))SN.fade.set(g,t+k*10+.1)},
 sUnplug=t=>{for(const[g,at]of SN.fade)if(t>at){SN.fade.delete(g);g.out_=true;g.disconnect(g.to_)}};SN.fade=new Map();
const sPos=(p,x,y,z,t)=>{sTo(p.positionX,x,t,.03);sTo(p.positionY,y,t,.03);sTo(p.positionZ,z,t,.03)},sPut=(p,x,y,z,t)=>{for(const[q,v]of[[p.positionX,x],[p.positionY,y],[p.positionZ,z]]){q.cancelScheduledValues(t);q.setValueAtTime(v,t);q._v=undefined}};
// is a building in the way? then it reaches you dull
const sBlock=(x,n,cx,cn,cy)=>{const d=Math.hypot(x-cx,n-cn),k=Math.min(14,d/3|0);for(let i=1;i<k;i++){const q=i/k,X=lerp(cx,x,q),N=lerp(cn,n,q);if(hit(X,N)&&hAt_(X,N)>lerp(cy,1,q))return true}return false};
const EATS=[];for(const q of(window.WPLACES?.N||[]))if(/cafe|restaurant|pub|bar|fast_food|food_court/.test(q[2]))EATS.push([q[0],q[1]]);EATS.push([-24,508],[-24,540]);
const _sf=new V3(),_su2=new V3();
/* once the teams are out the stands follow what happens on the grass, seen or only heard through the wall: they swell with danger, hold their breath at a shot, groan when it is wide, roar at a goal.
   Until then it goes by chance (audio(), match day) */
function cheer(t){const S=window.MSIM?.S;if(!window.MATCH?.ready||!S)return false;const up=(v,d)=>{SN.exT=v;SN.lift=t+d},ooh=()=>{up(.8,1.6);sfx('ooh',{to:SN.stBus,g:.95,in:.05,out:1.6,rate:sRnd(.95,1.04)})};/* out of the gate while they still sing for the goal: it breaks out once more behind one's back */if(SN.wasIn&&!SN.bw&&S.phase!=='ft'&&REC.goal>0&&S.T>REC.goal&&S.T-REC.goal<60){up(1,8);sfx('goal',{to:SN.stH,g:2,in:.5,out:3})}SN.wasIn=SN.bw;SN.ev=Math.max(SN.ev??(S.evBase+S.evs.length),S.evBase);
 if((SN.lift||0)<t)SN.exT=.26+.62*clamp(S.intensity,0,1);if(S.intensity>.4)SN.chN=Math.max(SN.chN||0,t+4);
 for(;SN.ev<S.evBase+S.evs.length;SN.ev++){const e=S.evs[SN.ev-S.evBase];if(S.T-e.t>1.5)continue;if(e.type==='goal'){SN.sh=0;up(1,9);/* outside the talk stops for a moment and the wall roars */SN.hs=t+4;SN.sgN=Math.max(SN.sgN||0,t+9);if(!SN.bw)try{SN.sg?.stop(t+.25)}catch{}/* nobody sings on through a goal */;sfx('goal',{to:SN.bw?SN.stBus:SN.stH,g:SN.bw?1.15:2.6,in:.06,out:2.5});sfx('ooh',{to:SN.bw?SN.stBus:SN.stH,g:SN.bw?.7:1.5,in:.03,out:1.5,rate:1.12})}else if(e.type==='shot'){SN.sh=S.T;up(.95,1.5)}else if(e.type==='save'){SN.sh=0;ooh()}else if(e.type==='corner')up(.62,4);else if(e.type==='foul')up(.7,2.2)}
 if(SN.sh&&S.phase!=='goal'&&(S.T-SN.sh>1.5||S.phase==='dead')){SN.sh=0;ooh()}return true}
/* and those on their way up the steps sing: one place on the stairs or the terrace after another, never on top of you */
function singing(t,x,y,n){if(t<(SN.sgN||0)||Math.hypot(x+6,n-240)>95||y>45||tod<10||tod>23)return;const k=Math.random()<.5?'chant':'chant2',b=SN.b[k];if(!b){SN.sgN=t+2;return}let X,N,i=0;do{X=sRnd(-22,9);N=sRnd(206,268)}while(Math.hypot(X-x,N-n)<14&&++i<9);SN.sg=sfx(k,{x:X,y:groundAt(X,N,20)+1.6,z:-N,ref:14,roll:1,g:.8,in:1.6,out:2.8,rate:sRnd(.97,1.03),lp:6500});SN.sgN=t+b.duration+sRnd(3,11)}
function audio(){const ac=SN.ac;if(!ac)return;
 if(SN.openStreet){SN.openStreet();if(SN.openStreet)return}
 const t=ac.currentTime,p=cam.position,x=p.x,y=p.y,n=-p.z,hush=muted||mode==='title'||document.hidden&&!SN.off;
 if(hush!==SN.hu){SN.hu=hush;SN.out.gain.setTargetAtTime(hush?0:1,t,hush?.06:.7);/* 20y_in_the_hand.js sets it as well */clearTimeout(SN.st);if(AC&&hush)SN.st=setTimeout(()=>{if(SN.hu)AC.suspend().catch(()=>{})},600);else if(AC)AC.resume().catch(()=>{})}if(hush)return;
 const dt=clamp(t-SN.t,0,.2);SN.t=t;const slow=t-SN.last>.18;if(slow){SN.last=t;SN.gy=groundAt(x,n,y)}/* above what one stands on: the steps and the terrace lie up to nine metres over the land, and the crowd there used to sound as if one flew over it */const ag=Math.max(0,y-Math.max(hT(x,n),SN.gy??-99)),hi=clamp(ag/90,0,1),ng=U.uNight.value,wet=U.uWet.value,L=ac.listener;
 cam.getWorldDirection(_sf);_su2.set(0,1,0).applyQuaternion(cam.quaternion);if(L.positionX){sPos(L,x,y,p.z,t);sTo(L.forwardX,_sf.x,t,.03);sTo(L.forwardY,_sf.y,t,.03);sTo(L.forwardZ,_sf.z,t,.03);sTo(L.upX,_su2.x,t,.03);sTo(L.upY,_su2.y,t,.03);sTo(L.upZ,_su2.z,t,.03)}else{L.setPosition(x,y,p.z);L.setOrientation(_sf.x,_sf.y,_sf.z,_su2.x,_su2.y,_su2.z)}
 const jump=SN.lx===undefined||Math.hypot(x-SN.lx,y-SN.ly,p.z-SN.lz)>12;SN.lx=x;SN.ly=y;SN.lz=p.z;const set=(g,v,k=.25)=>sLevel(g,v,t,k);if(slow)sUnplug(t);
 {const w=performance.now();/* not by the sound's own clock: on a machine whose sound device is choked it hardly moves */if(w-(SN.askT||0)>900){SN.askT=w;sAsk(x,n)}}
 if(slow){// the slow survey, five times a second: who is near, what covers you, how far the ground
  if(!SN.roads||jump||t-SN.roadT>1.5){SN.roadT=t;SN.roads=1/(1+Math.max(0,lineGap(x,n,true))*.03)}
  SN.tun=ag<4.5&&groundAt(x,n,y+14)>y+1.2?1:0;set(SN.city,(.095+.10*SN.roads*(1-hi))*(1-.45*ng)*(SN.tun?.6:1)*(1-.35*hi),.8);sTo(SN.cityF.frequency,lerp(5200,1500,hi),t,.6);set(SN.hum.g,.075+.05*hi,1);set(SN.send,SN.tun?.62:.16*(1-hi*.7),.25);set(SN.sendS,SN.tun?.45:.05,.25);
  set(SN.rain,wx==='rain'?(SN.tun?.11:.33)*(1-.4*hi):0,.8);sTo(SN.rainF.frequency,SN.tun?2200:9000,t,.3);
  const w=[0,0,0,0],add=(px,pn,k)=>{const dx=px-x,dn=pn-n,d2=dx*dx+dn*dn;if(!(d2<1600))return;const d=Math.sqrt(d2)+.01,q=k/(1+d2/42);for(let i=0;i<4;i++){const c=(dx*Math.cos(SN.wal[i].a)+dn*Math.sin(SN.wal[i].a))/d;if(c>0)w[i]+=q*c*c}};
  for(const q of people)if(q.vis)add(q.gx,q.gn,match&&q.lane!=null?.9/* close together on the steps, and everybody talks */:.36);for(const q of STILL)if(match||!(q.hv<2))add(q.x,q.n,1);const lo=Math.exp(-ag/16);for(let i=0;i<4;i++){const W=SN.wal[i];/* talk comes and goes: a laugh here, a lull there */if(Math.random()<.10)W.bt=sRnd(.35,1.5);W.b+=(W.bt-W.b)*.22;W.v=Math.min(match?.42:.26,Math.sqrt(w[i])*.12)*lo*W.b*(match&&y<40?(1+.85*sst(285,205,Math.hypot(x,n)))*(1-.38*sst(200,165,Math.hypot(x,n)))/* from the foot of the steps to the terrace everybody gets louder; in the queue at the doors one listens to what is going on inside */:1);set(W.g,t<(SN.hs||0)&&!SN.bw?W.v*.3:W.v,.5)}
  // the nearest place with cups and cutlery
  let b=null,bd=2600;for(const e of EATS){const d=(e[0]-x)**2+(e[1]-n)**2;if(d<bd){bd=d;b=e}}const op=tod>7.5&&tod<23.3;if(b&&op){if(SN.cafe.e!==b){SN.cafe.e=b;SN.cafe.sw=t+.5}if(t>(SN.cafe.sw||0)){sPos(SN.cafe.p,b[0],hT(b[0],b[1])+1.2,-b[1],t);set(SN.cafe.g,.30*lo,.5)}else set(SN.cafe.g,0,.12)}else set(SN.cafe.g,0,.4);
  // hand vehicle voices to whoever is closest, buses to the diesel ones
  const C_=[[],[]];for(const c of VT){const d=(c.x-x)**2+(c.z-p.z)**2+(c.y-y)**2;if(d<6400){c._sd=d;C_[c.len>9?0:1].push(c)}}for(const l of C_)l.sort((a,b)=>a._sd-b._sd);for(const bus of[1,0]){const l=C_[bus?0:1],vs=SN.veh.filter(V=>V.bus===!!bus),keep=l.slice(0,vs.length+1),need=l.slice(0,vs.length).filter(c=>!vs.some(V=>V.c===c));for(const V of vs){if(V.c&&!keep.includes(V.c)){V.c=null;V.sw=t+.25;set(V.g,0,.07)}if(!V.c&&t>V.sw&&need.length){V.c=need.shift();V.new=1}if(V.c)V.bl=sBlock(V.c.x,-V.c.z,x,n,y)}}
  // A train remains visible on the line for kilometres. Keep only the two nearest within earshot.
  let first=null,second=null,d1=160000,d2=160000;for(const q of trains){let d=1e9;for(const c of q.cars)if(c.visible)d=Math.min(d,c.position.distanceToSquared(p));if(d<d1){d2=d1;second=first;d1=d;first=q}else if(d<d2){d2=d;second=q}}
  for(const V of SN.trn)if(V.t&&V.t!==first&&V.t!==second){V.t=null;V.mv=V.dr=0;set(V.g,0,.2)}
  for(let i=0;i<2;i++){const q=i?second:first;if(!q||SN.trn[0].t===q||SN.trn[1].t===q)continue;const V=SN.trn[0].t?SN.trn[1]:SN.trn[0];V.t=q;V.hd=null;V.v=0;V.new=1}}
 // ---- traffic
 for(const V of SN.veh){const c=V.c;if(!c)continue;const dx=c.x-x,dy=c.y+.8-y,dz=c.z-p.z,d=Math.hypot(dx,dy,dz),v=c.v;if(V.new){V.new=0;V.d=d;V.vr=0;sPut(V.p,c.x,c.y+.8,c.z,t);V.ws=v>.5}else sPos(V.p,c.x,c.y+.8,c.z,t);if(dt>0){const r=clamp((d-V.d)/dt,-32,32);V.vr+=(r-V.vr)*(1-Math.exp(-dt*9))}V.d=d;const dop=clamp(343/(343+V.vr*1.25),.88,1.13);set(V.g,1,.12);sTo(V.oc.frequency,V.bl?620:clamp(17000-d*110,5200,15000),t,.15);
  const f=v/11;set(V.ty,Math.pow(f,1.45)*(V.bus?1.35:1.25)*(V.bl?.5:1),.1);sTo(V.tf.frequency,500+v*125,t,.1);sTo(V.s1.playbackRate,(V.bus?.72:.94)*dop*(.82+.18*f),t,.04);set(V.wt,wet*Math.pow(f,1.6)*.20*(V.bl?.4:1),.1);
  // revs climb through each gear and drop at the change
  const G_=V.bus?[0,3.4,6.6,12]:[0,4.2,7.6,11,16];let k=1;while(k<G_.length-1&&v>G_[k])k++;const u=clamp((v-G_[k-1])/(G_[k]-G_[k-1]),0,1),load=clamp(.45+c.acc*.42,.22,1),rp=k===1?(V.bus?640:820)+u*1050:lerp(1250,V.bus?1750:2150,u);V.rp+=(rp-V.rp)*(1-Math.exp(-dt*5));const ev=c.mod.k==='electric';sTo(V.s2.playbackRate,(V.rec?.62+V.rp/1700:V.rp/1500)*dop,t,.05);set(V.en,ev?0:(V.bus?.80:.34)*(.42+.58*load)*(V.bl?.5:1),.12);sTo(V.ef.frequency,(V.bus?900:420)+load*(V.bus?1500:900),t,.15);
  // a bus settles at its stop: air brakes, then the doors
  if(V.bus){if(v>1.5)V.ws=true;else if(v<.12&&V.ws){V.ws=false;V.dt=t+1.1;sfx('air',{x:c.x,y:c.y+.6,z:c.z,g:.45,ref:4.5,rate:sRnd(.92,1.08)})}if(V.dt&&t>V.dt){V.dt=0;if(v<.1)sfx('door',{x:c.x,y:c.y+1.4,z:c.z,g:.5,ref:4.5})}}}
 // ---- trains
 for(const V of SN.trn){const q=V.t;if(!q)continue;let b=null,bd=1e18;for(const c of q.cars)if(c.visible){const d=c.position.distanceToSquared(p);if(d<bd){bd=d;b=c}}if(!b)continue;const h=q.cars.find(c=>c.visible);if(V.hd===h&&dt>0){const v=h.position.distanceTo(V.lp)/dt;if(v<60)V.v+=(v-V.v)*(1-Math.exp(-dt*5))}V.hd=h;(V.lp||(V.lp=new V3())).copy(h.position);const c=b.position,v=V.v;if(V.new){V.new=0;sPut(V.p,c.x,c.y+.6,c.z,t)}else sPos(V.p,c.x,c.y+.6,c.z,t);const f=v/15;set(V.g,Math.min(1.1,Math.pow(f,1.2)*.85+.035),.15);sTo(V.s.playbackRate,V.rec?clamp(.35+f*.5,.35,1.2):clamp(f,.18,1.5),t,.1);sTo(V.f.frequency,500+f*2200,t,.15);
  // traction motors sing as a train pulls in or away
  const ch=v>.3&&v<11?Math.sin(Math.min(1,v/11)*Math.PI):0;set(V.mo,ch*.030,.12);sTo(V.o.frequency,150+v*62,t,.08);sTo(V.o2.frequency,(150+v*62)*1.505,t,.08);
  if(v>3)V.mv=1;else if(v<.25&&V.mv&&q.stop>=0){V.mv=0;V.dr=t+1.2}if(V.dr&&t>V.dr){V.dr=0;if(bd<14400){for(const k of[0,1,2])chime(c,k);if(Math.random()<.75)sfx('tannoy',{x:-34,y:hT(-34,770)+8,z:-812,g:.6,ref:16,roll:1,at:3.2,in:.1,out:.4,lp:3400})}}}
 // ---- match day: the ground breathes, groans and roars; now and then it sings
 if(match){const d=Math.hypot(x,n),dd=Math.max(0,d-125),bowl=SN.bw=d<128&&y<85&&y>-5||WAYIN.pend>0;if(!cheer(t)){if(t>(SN.exN||0)){SN.exN=t+sRnd(4,10);SN.exT=sRnd(.30,.66)}if(t>(SN.ohN||(SN.ohN=t+sRnd(9,20)))){SN.ohN=t+sRnd(24,55);SN.exT=1.0;SN.exN=t+sRnd(2.2,4);sfx('ooh',{to:SN.stBus,g:sRnd(.5,.9),in:.12,out:2,rate:sRnd(.95,1.05)})}if(t>(SN.glN||(SN.glN=t+sRnd(70,130)))){SN.glN=t+sRnd(170,330);SN.exT=1.0;SN.exN=t+9;sfx('goal',{to:SN.stBus,g:1.0,in:.25,out:2.5})}}SN.ex+=(SN.exT-SN.ex)*(1-Math.exp(-dt*(SN.exT>SN.ex?2.4:.55)));/* outside, the murmur of ninety thousand has to carry over the talk of those around you, more so with every step nearer */set(SN.roarG,SN.ex*.85*(bowl?1:1+2.8*Math.exp(-dd/90)),.25);
  if(t>(SN.chN||(SN.chN=t+sRnd(4,12)))){const k=['chant','chant2'][Math.random()*2|0],b=SN.b[k];if(b){sfx(k,{to:SN.stBus,g:sRnd(.55,.85),in:2.2,out:3});SN.chN=t+b.duration+sRnd(8,26)}else SN.chN=t+3}
  const a=1/Math.pow(1+dd/105,1.25);/* the nearer, the more of it comes over the roof and out of the gates */set(SN.stG,bowl?.25:a*.85*(SN.tun&&dd>70?.6:1)+(.2*Math.exp(-dd/130)+.35/(1+Math.exp((dd-108)/9))+.2/(1+Math.exp((dd-60)/6))/* and through the open gates at the doors, where few stand about and talk */)*(t<(SN.hs||0)?1.7:1)/* and clearly more once one is up on the terrace. It leaves room: a goal has to stand out from what one heard a moment ago */,t<(SN.hs||0)?.08:.5);if(!bowl)singing(t,x,y,n);const in_=WAYIN.on||WAYIN.pend>0,w_=in_?.30+.70*sst(.30,.72,WAYIN.on?WAYIN.k:0):1;/* through the concrete of the passage, then all at once around one */set(SN.stIn,bowl?.48*w_:0,in_?.12:.6);sTo(SN.stF.frequency,bowl?in_?320*Math.pow(28,sst(.25,.75,WAYIN.on?WAYIN.k:0)):9000:550+5200*Math.exp(-dd/190),t,.5);sPos(SN.stP,0,48,0,t)}else{set(SN.stG,0,.8);set(SN.stIn,0,.8)}
 // ---- air: past your ears on the bike, thin and gusty high up
 {const sp=mode==='ride'?Math.abs(bk.v):mode==='drone'?vel.length()*.45:mode==='walk'?Math.hypot(me.vx,me.vn)*.4:0;SN.gu=(SN.gu??1)+((SN.gT??1)-(SN.gu??1))*(1-Math.exp(-dt*1.6));if(t>(SN.gN||0)){SN.gN=t+sRnd(.5,2.2);SN.gT=sRnd(.55,1.45)}const s2=sp*sp;set(SN.wind.g,(.035+.17*hi+Math.min(.27,s2*.0030))*SN.gu,.15);sTo(SN.wind.w.frequency,210+sp*34+hi*160,t,.2);set(SN.wind2.g,Math.min(.055,s2*.00055)*SN.gu*SN.gu,.12);sTo(SN.wind2.w.frequency,650+sp*55*SN.gu,t,.15)}
 // ---- your bike
 {const on=mode==='ride',v=on?Math.abs(bk.v):0,f=v/6,g=bk.air>0?0:1;if(slow&&on){const c=clsAt(bk.x,bk.n);SN.rf=c[2]>120?1:0;SN.gs=c[1]>120}SN.r1=(SN.r1||0)+((SN.rf||0)-(SN.r1||0))*(1-Math.exp(-dt*10));const a=Math.min(1.1,Math.pow(f,.9));set(SN.setts.g,a*SN.r1*.44*g,.05);set(SN.slab.g,a*(1-SN.r1*.8)*.38*g,.05);const r=clamp(f,.12,2.2);sTo(SN.setts.s.playbackRate,r,t,.05);sTo(SN.slab.s.playbackRate,.35+r*.65,t,.05);sTo(SN.setts.w.frequency,900+v*190,t,.1);sTo(SN.slab.w.frequency,(SN.gs?500:900)+v*150,t,.1);
  set(SN.spr.g,wet*Math.min(1,f*f*.5)*.11*g,.1);const spin=Math.abs(bk.spinR||0),co=on&&bk.cad<1&&spin>2?1:0;set(SN.free.g,co*(.24+.10*Math.min(1,f))*(1-.5*bk.brk),.06);sTo(SN.free.s.playbackRate,clamp(spin/6.283185*17/(SN.freeR||60),.05,1.5),t,.06);const cd=on?clamp(bk.cad/8,0,1.1):0;set(SN.chain.g,cd*.21*(.7+.3*Math.sin(bk.crank*12.566)),.05);sTo(SN.chain.s.playbackRate,.5+cd*.6,t,.08);
  const mo=on&&bk.pow>0?bk.roadAssist?bk.pow/250:clamp((18.5-v)/5,.25,1)*Math.min(1,v/1.5)*(rin.hard?1.5:1):0;set(SN.mot.g,mo*.017,.12);sTo(SN.mot.o.frequency,180+v*46,t,.08);sTo(SN.mot.o2.frequency,360+v*92,t,.08);set(SN.pad.g,on?bk.brk*Math.min(1,v/2)*.10*g:0,.05);sTo(SN.pad.w.frequency,1500+v*170,t,.05);
  if(on&&bk.brk>.8&&g&&v<5.5&&v>1.2&&!SN.bq&&(wet>.3||Math.random()<dt*1.1)){SN.bq=1;sfx('squeal',{g:.11,rate:sRnd(.94,1.06),lp:6000,in:.08,out:.15,dur:Math.min(.9,v/5)})}if(bk.brk<.3)SN.bq=0;if(on&&SN.r1>.5&&v>3&&g&&Math.random()<dt*v*.16)ting(sRnd(.004,.012));
  if(on){// the small things: gears, joints in the paving, a skid, the saddle, a foot on the ground, a puddle
   const gr=bk.gear;if(gr!==SN.gr){if(SN.gr&&bk.cad>1&&g){sfx('chain',{g:.42,dur:.05,off:Math.random()*2.5,rate:1.7,out:.02});sfx('chain',{g:.30,at:.075,dur:.04,off:Math.random()*2.5,rate:2.1,out:.02});ting(.010,.08)}SN.gr=gr}
   // Mark each contact as it happens. The second wheel might still stop
   // before it reaches the joint, or land the other side of it.
   for(const k of ['frontJoint','backJoint']){
    const j=bk[k];
    if(j!==SN[k]){
     if(j!=null&&SN[k]!=null&&v>2.5&&g&&!SN.gs&&(k==='backJoint'||bk.wh<.06)){
      sfx('pink',{g:.16+.018*Math.min(12,v),dur:.035,off:Math.random()*4,lp:420+v*18,in:.002,out:.05});
      if(Math.random()<.5)sfx('chain',{g:.10,at:.02,dur:.025,off:Math.random()*2.5,rate:sRnd(.8,1.3),out:.02})
     }
     SN[k]=j
    }
   }
   if(bk.knocks!==SN.knocks){if(bk.knocks>0&&g)ting(.008);SN.knocks=bk.knocks}
   if(bk.skid>.35&&v>6.5&&g&&t>(SN.sk||0)){SN.sk=t+.09;sfx('pink',{g:.20*Math.min(1.4,v/9),dur:.10,off:Math.random()*4,lp:SN.gs?900:2900,in:.02,out:.07})}
   if(rin.hard&&bk.cad>4&&g){const q=Math.floor(bk.crank*2);if(q!==SN.cr){SN.cr=q;if(Math.random()<.45)sfx('squeal',{g:sRnd(.010,.022),rate:sRnd(.30,.40),lp:750,in:.02,out:.07,dur:.10})}}
   const fd=bk.ft>.5;if(fd!==SN.fd){if(fd&&SN.fd!==undefined)stepAt(.30);SN.fd=fd}
   if(wet>.4&&v>2.5&&g&&Math.random()<dt*v*.10)sfx('pink',{g:sRnd(.10,.24),dur:.16,off:Math.random()*4,lp:sRnd(1800,4200),in:.01,out:.16})}}
 // ---- rotors: pitch follows the work they do, each pair a shade apart
 {const on=mode==='drone'&&SN.dr.s.length,ax=dt>0?(vel.length()-(SN.dv||0))/dt:0;SN.dv=vel.length();const th=clamp(1+vel.y*.013+Math.abs(ax)*.007+Math.hypot(vel.x,vel.z)*.0028+Math.abs(dTurn)*.02,.86,1.32);SN.th=(SN.th||1)+(th-(SN.th||1))*(1-Math.exp(-dt*5));set(SN.dr.g,on?.062*(.7+.3*SN.th*SN.th):0,.25);sTo(SN.dr.f.frequency,1250+900*SN.th,t,.1);for(const[s,q]of SN.dr.s)sTo(s.playbackRate,q*SN.th*(1+.006*Math.sin(t*(5.3+q))),t,.05)}
 // ---- small life
 if(ag<14){for(const q of people){if(!q.vis)continue;const dx=q.gx-x,dn=q.gn-n,d=dx*dx+dn*dn;if(d>90){q.sP=undefined;continue}const f=Math.floor(q.ph*2);if(q.sP!==undefined&&f!==q.sP&&SN.one<16&&t-(SN.fs||0)>.045){SN.fs=t;stepAt(.34,q.gx,hP(q.gx,q.gn),-q.gn)}q.sP=f}
  let up=0,ux,un,uy;for(const g of LIFE.pg){if(g.st===1&&g._s!==1){up++;ux=g.x;un=g.n;uy=g.y}g._s=g.st}if(up&&t-(SN.pgT||-9)>.10){SN.pgT=t;for(let i=0;i<Math.min(3,up);i++)sfx('wings',{x:ux+sRnd(-1,1),y:uy+.6+i*.4,z:-un+sRnd(-1,1),g:.5,ref:3,at:i*.09+Math.random()*.05,rate:sRnd(.92,1.12)})}}
 if(t>(SN.bdN||(SN.bdN=t+1.5))){const day=(tod>4.5&&tod<21.5?1:.12)*(wx==='rain'?.35:1);SN.bdN=t+sRnd(3,8)/Math.max(.1,day);if(ag<40&&Math.random()<day+.05){const c=[];for(let i=0;i<D.T.length;i+=3){const d=(D.T[i]-x)**2+(D.T[i+1]-n)**2;if(d>60&&d<2600)c.push(i)}if(c.length){const i=c[Math.random()*c.length|0];sfx(['black','robin','black2'][Math.random()*3|0],{x:D.T[i],y:hT(D.T[i],D.T[i+1])+6,z:-D.T[i+1],g:sRnd(.30,.5),ref:5,roll:.9,in:.03,out:.2,rate:sRnd(.97,1.04)})}}}
 // green man: pips while the traffic is held
 if(slow&&ag<9){let b=null,bd=1500;for(const g of SIG){const d=(g.x-x)**2+(g.n-n)**2;if(d<bd){bd=d;b=g}}if(b){const k=(T+(b.ax?14:0))%28-13.4;if(k>=0&&k<6.4&&t>(SN.bpN||0)){for(let q=0;q<Math.min(2,Math.ceil((6.4-k)/.25));q++)pip(b,q*.25);SN.bpN=t+.49}}}
 // an airliner on its way into Heathrow, and once in a while a siren several streets off
 if(LIFE.pl){const q=LIFE.pl.position,d=q.distanceTo(p);sPos(SN.pl.p,q.x,q.y,q.z,t);set(SN.pl.g,.34*clamp(1.6-d/2100,0,1),.5);sTo(SN.pl.f.frequency,260+420*clamp(1.4-d/1600,0,1),t,.5)}
 if(t>(SN.siN||(SN.siN=t+sRnd(35,80)))){SN.siN=t+sRnd(110,260);siren()}}
// door chime on a train
function chime(c,k){const ac=SN.ac,t=ac.currentTime+k*.42,o=ac.createOscillator(),g=ac.createGain(),p=SN.pan(SN.wrd,5,1.1);p.positionX.value=c.x;p.positionY.value=c.y+2;p.positionZ.value=c.z;o.type='triangle';o.frequency.value=k%2?1480:1760;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.10,t+.01);g.gain.setValueAtTime(.10,t+.26);g.gain.linearRampToValueAtTime(0,t+.32);o.connect(g).connect(p);o.start(t);o.stop(t+.34);o.onended=()=>p.disconnect()}
function pip(b,at){const ac=SN.ac,t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain(),p=SN.pan(SN.wrd,3.5,1.2),f=ac.createBiquadFilter();p.positionX.value=b.x;p.positionY.value=hT(b.x,b.n)+2.3;p.positionZ.value=-b.n;o.type='triangle';o.frequency.value=2450;f.type='lowpass';f.frequency.value=5000;f.Q.value=.5;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.055,t+.006);g.gain.setValueAtTime(.055,t+.10);g.gain.linearRampToValueAtTime(0,t+.118);o.connect(f).connect(g).connect(p);o.start(t);o.stop(t+.13);o.onended=()=>p.disconnect()}
function siren(){const ac=SN.ac,t=ac.currentTime,o=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain(),p=SN.pan(SN.wrd,1,0,false),D_=sRnd(13,21),a=Math.random()*6.28;o.type='sawtooth';f.type='lowpass';f.frequency.value=950;f.Q.value=.5;for(let q=0;q<D_;q+=2.1){o.frequency.setValueAtTime(610,t+q);o.frequency.linearRampToValueAtTime(1190,t+q+.85);o.frequency.linearRampToValueAtTime(610,t+q+2.1)}g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.020,t+D_*.45);g.gain.linearRampToValueAtTime(0,t+D_);const X=cam.position.x,Z=cam.position.z;p.positionY.value=20;p.positionX.setValueAtTime(X+Math.cos(a)*300,t);p.positionX.linearRampToValueAtTime(X+Math.cos(a+1.3)*300,t+D_);p.positionZ.setValueAtTime(Z+Math.sin(a)*300,t);p.positionZ.linearRampToValueAtTime(Z+Math.sin(a+1.3)*300,t+D_);o.connect(f).connect(g).connect(p);const s=ac.createGain();s.gain.value=2.2;g.connect(s).connect(SN.rev);o.start(t);o.stop(t+D_+.1);o.onended=()=>{p.disconnect();s.disconnect()}}
// for the tests: the same mixer on an offline context, driven by the running game
/* An offline mix has no PLAY. Its caller starts building and loading
   together, but the loops need the mixing desk before they can start. */
window.WSNDTEST={SN,audioBuild(ac){return this.built=audioBuild(ac)},async audioLoad(ac){await this.built;return audioLoad(ac)},audio,sfx,bell,knock};
