/* ---------- the musician outside BOXPARK and the ring of friends who sing can be heard ----------
   Both have long been acting on Olympic Way (17f_l5_street.js, 17f_l8_match.js) in silence. Now the guitar sounds, stroke for stroke with his hand and chord for chord with his fingers; those who listen clap when the piece is
   over; and the friends' hands clap on two and four, as one sees them do. The piece is our own, made for this: plucked strings worked out in a thread of its own the first time somebody comes near, and played from one spot in the street.
   Afterwards it is one source and one place in space: nothing to do per frame. */
{const BEAT=Math.PI/4.7/* one stroke of his hand */,CH=BEAT*4,CYC=CH*16,SONG=CH*12;
 const synth=(R,BEAT)=>{const CH=BEAT*4,L=Math.round(CH*16*R),d=new Float32Array(L),w=()=>Math.random()*2-1;
  /* a string: a burst of noise runs round a loop as long as one swing of the note, and loses its brightness on every round (Karplus and Strong, 1983) */
  const pluck=(t,m,v,end,br=.5)=>{const f=440*2**((m-69)/12),s=.42,P=R/f-s,N=Math.floor(P),fr=P-N,b=new Float32Array(N+2),n0=Math.round(t*R),D=Math.min(2.8,end-t+.07),n=Math.round(D*R),rho=Math.pow(.001,1/(f*(f<130?4.2:f<260?3.2:2.3)));let q=0;for(let i=0;i<=N+1;i++){q+=(w()-q)*br;b[i]=q}
   const pk=Math.max(1,Math.round(N*.19)),c=b.slice();for(let i=0;i<=N+1;i++)b[i]=c[i]-.75*c[(i+N+2-pk)%(N+2)];let e=0;for(const x of b)e+=x*x;e=v*.32/Math.sqrt(e/b.length||1);
   let k=0,y1=0;const M=N+2;for(let i=0;i<n;i++){const a=b[(k+M-N)%M],z=b[(k+M-N-1)%M],x=a*(1-fr)+z*fr,y=rho*((1-s)*x+s*y1);y1=x;b[k]=y;k=(k+1)%M;const g=Math.min(1,i/(R*.0015),(n-i)/(R*.07)),o=(n0+i)%L;d[o]+=x*e*g}/* the first round comes out of the filled loop, the rest feed themselves */};
  const H=()=>w()*.006,CHD=[[50,57,62,64,69],[49,57,61,64,69],[47,54,62,66,69],[43,50,59,62,66]];
  // what sings over the chords: twelve bars, each [eighth in the bar, note]
  const TOP=[[[1,66],[3,69],[5,74]],[[1,73],[3,69],[6,64]],[[1,74],[3,73],[5,69],[7,66]],[[2,67],[5,69],[7,71]],[[1,74],[3,76],[5,78]],[[1,76],[4,73],[6,69]],[[1,71],[3,74],[5,78],[7,76]],[[2,74],[4,71],[6,67]],[[1,69],[3,74],[5,78],[6,81]],[[1,78],[3,76],[5,73]],[[1,74],[2,76],[4,74],[6,71]],[[2,69],[5,67],[7,64]]];
  for(let b=0;b<12;b++){const c=CHD[b%4],t=b*CH,e=t+CH;for(let q=0;q<4;q++){const s=t+q*BEAT+Math.abs(H()),dn=q%2===0;if(dn){pluck(s,q?c[1]:c[0],q?.62:.85,e,.42);for(let j=2;j<5;j++)pluck(s+.012+j*.011,c[j],.34+.05*w(),e,.5)}else for(let j=4;j>1;j--)pluck(s+(4-j)*.010,c[j],.22+.04*w(),e,.62)}for(const[k,m]of TOP[b])pluck(t+k*BEAT/2+H(),m,.60+.10*w(),Math.min(e+.25,t+k*BEAT/2+1.5),.66)}
  [38+12,57,62,66,69,74].forEach((m,j)=>pluck(12*CH+j*.045,m,.5,12*CH+3,.5));
  /* the box of the guitar rings along: air in the hole, top plate, back */
  {const o=d.slice();for(const[f,Q,g]of[[108,5,.85],[212,5,.6],[405,3,.3]]){const a=Math.sin(6.28318*f/R)/(2*Q),c=Math.cos(6.28318*f/R),a0=1+a;let x1=0,x2=0,y1=0,y2=0;for(let i=0;i<L;i++){const x=o[i],y=(a*x-a*x2+2*c*y1-(1-a)*y2)/a0;x2=x1;x1=x;y2=y1;y1=y;d[i]+=y*g}}}
  let pk=0;for(const x of d)pk=Math.max(pk,Math.abs(x));for(let i=0;i<L;i++)d[i]*=.8/pk;
  // hands: a crack, and the small hollow between the palms
  const clap=(o,t,v,f,LL)=>{const n0=Math.round(t*R),a=6.28318*f/R,r=.90;let y1=0,y2=0;for(let i=0;i<R*.05;i++){const u=i/R,x=w()*(Math.exp(-u*300)+.12*Math.exp(-u*70))*Math.min(1,u*3000),y=x+2*r*Math.cos(a)*y1-r*r*y2;y2=y1;y1=y;o[(n0+i+LL)%LL]+=y*v}};
  for(let p=0;p<7;p++){const f=850+Math.random()*900,st=.235+Math.random()*.06,z=12*CH+4.4+Math.random()*1.1;for(let t=12*CH+.5+Math.random()*.6;t<z;t+=st*(1+w()*.09))clap(d,t,(.045+Math.random()*.03)*Math.min(1,(z-t)*1.4),f,L)}
  // the friends: a beat is half a second; for two of every four bars of eight seconds five of them clap on two and four, and one or two of the others now and then
  const K=32*R,h=new Float32Array(K);for(let b=1;b<64;b+=2){const k=Math.floor(b/16);for(let i=0;i<9;i++){if(i===4||i===6||i===7)continue;const mode=(k+(i%4===3?1:0))%3;if(mode)continue;clap(h,b*.5+(((i*37)%10)/10-.5)*.05+w()*.008,.12+Math.random()*.05,800+i*110,K)}}
  return[d,h]};
 let raw=null,bufs=null,tick=0;const V={},make=()=>{raw=1;const go=a=>{bufs=a.map(q=>{const b=SN.ac.createBuffer(1,q.length,24000);b.copyToChannel(q,0);return b})};try{const u=URL.createObjectURL(new Blob(['const f='+synth+';onmessage=e=>{const a=f(24000,e.data);postMessage(a,a.map(q=>q.buffer))}'],{type:'text/javascript'})),k=new Worker(u);k.onmessage=e=>{go(e.data);k.terminate();URL.revokeObjectURL(u)};k.onerror=e=>{e.preventDefault?.();raw=2;console.warn('street music',e.message)};k.postMessage(BEAT)}catch{raw=2/* without a thread of its own: better silent than a frozen picture */}};
 /* a scene and its sound go by the same clock. The picture may fall behind the sound on a slow machine: then the hands catch up with the music, and only when far out is it taken up again at the right place */
 const voice=(id,i,on,at,ref,g)=>{const ac=SN.ac,v=V[id]||(V[id]={}),s=on?SCN.scenes.find(q=>q.id===id):null,live=!!(s&&s.on&&at(s)),L=bufs[i].duration;
  if(!live){if(v.s){v.g.gain.setTargetAtTime(0,ac.currentTime,.25);v.s.stop(ac.currentTime+1.2);const p=v.p,q=v.g;v.s.onended=()=>{p.disconnect();q.disconnect()};v.s=null}return}
  const t=ac.currentTime,want=((s.t+.02)%L+L)%L;if(v.s){let e=((t-v.t0)%L)-want;e-=Math.round(e/L)*L;/* a little out: his hand hurries or waits until it is on the beat again */if(Math.abs(e)<.7||t<v.no){s.t=Math.max(0,s.t+clamp(e*.5,-.045,.045));return}v.no=t+4;v.g.gain.setTargetAtTime(0,t,.03);v.s.stop(t+.25);const p=v.p,q=v.g;v.s.onended=()=>{p.disconnect();q.disconnect()}}
  const a=at(s),p=v.p=SN.pan(SN.wrd,ref,1.25);p.positionX.value=a.x;p.positionY.value=a.gy+1.1;p.positionZ.value=-a.n;v.g=SN.gain(0,p);v.g.gain.setTargetAtTime(g,t,v.s?.03:.5);v.s=ac.createBufferSource();v.s.buffer=bufs[i];v.s.loop=true;v.s.connect(v.g);v.s.start(t,want);v.t0=t-want};
 MOM.step=dt=>{if((tick-=dt)>0)return;tick=.25;if(!window.READY/* the scenes are made while one rides already: not a word of them before they stand */||!SN.ac||muted||SN.hu||!SCN.scenes.length)return;const x=cam.position.x,n=-cam.position.z,near=(X,N)=>Math.hypot(x-X,n-N)<62;const a=near(-10,505),b=match&&near(-3.4,551);if(!raw&&(a||b))make();if(!bufs)return;
  voice('busker',0,a,s=>!s.wet&&s.A[0].show&&(s.f.play||s.f.clap||s.t%CYC>=SONG)?s.A[0]:null,5,1.5);voice('song',1,b,s=>!s.wet&&s.A[0].show?s.A[4]:null,5,.65)};
 MOM.V=V;MOM.scn=id=>SCN.scenes.find(q=>q.id===id);window.MOMTEST=MOM/* for the tests */}
