/* ---------- playing the match yourself: you lead one side of the simulation in 17d_match_sim.js ----------
   The rule of the simulation stays: only a boot, a head or a hand moves the ball. A key never moves the ball; it plans a touch for the first moment the man's foot can be there
   (0.11 to 0.25 s ahead), and his body begins that touch at once. What the keys say comes in through FBP.x, z, m, run (the direction held) and FBP.down(k), FBP.up(k).
   While nobody plays, S.me is null and nothing here runs. */
const FBP=(()=>{const{X,S,TM,launch,TU,angD,R}=FB,{P,B,HX,HZ,PW,PH,BR,RF,RV,hyp,cl,mix,rr,gs,plan,free_,roll,loft,ballAt,near,offLine,pressure,complete,take,hold,stop,foul,emit,dirU,blocks,brace,move,onBall,deadStep,inc,parry,doPass,kickoff,re}=X,at2=Math.atan2,abs=Math.abs;
/* the other side: how well it passes, shoots, tackles; how close it presses (gp) and how often it steps in (pt), how soon it reads a pass (rd), how fast it runs (v). mt: how often your own men win the ball without you, rm: how soon they read a pass. And ue: how true your own shots are, kq: how much their keeper lets through */
const LEVEL=[{n:'Easy',tk:.16,fl:.05,pe:.42,se:1.8,mt:.32,rm:.42,bs:.50,th:.9,gp:2.3,pt:3.4,rd:.62,v:.91,ue:1.7,kq:-.25,pg:.16,hz:5.5,sb:7.5,mg:.8,ld:10,fk:.06,sh:-.3},{n:'Normal',tk:.26,fl:.07,pe:.40,se:1.45,mt:.20,rm:.56,bs:.60,th:.7,gp:1.9,pt:2.6,rd:.48,v:.97,ue:1.85,kq:-.31,pg:.20,hz:5.5,sb:7.5,mg:.8,ld:10,fk:.06,sh:-.3},{n:'Hard',tk:.38,fl:.09,pe:.32,se:1.2,mt:.10,rm:.70,bs:.75,th:.55,gp:1.5,pt:1.9,rd:.38,v:1.02,ue:2,kq:-.36,pg:.24,hz:5.5,sb:7.5,mg:.8,ld:10,fk:.06,sh:-.2}],TU0={...TU};
const M={LEVEL,on:false,t:0,p:null,lv:0,get rate(){return this.wait_||S.phase==='goal'||S.dead&&S.dead.k==='kickoff'?0:15},had:-9,lt:-9,x:0,z:0,m:0,run:0,buf:null,chg:null,press:0,wait_:false,first_:0,sw:-9,man:-9,tgt:null,tt:0,auto:null,st:null,cut:f=>f(),why:'',log:null};
const has=()=>S.own&&S.own.t===M.t,ours=()=>has()||!S.own&&(S.rec&&S.rec.t===M.t||S.last&&S.last.t===M.t||S.T-M.lt<.12/* loose, and your man is there first */),dir=p=>M.m>.2?at2(M.z,M.x):p.yaw,setMan=(p,man)=>{if(!p||M.p===p)return;M.p=p;M.sw=S.T;p.still=0;p.run=0;p.ges=null;M.n=(M.n||0)+1;if(man)M.man=S.T+1.6};
/* how a body that you steer gains, loses and turns its speed: brakes harder than it speeds up, and turns wider the faster it runs */
const V=[0,0];function acc(vx,vz,wx,wz,dt,ball){const s=hyp(vx,vz);if(s<.7){const ex=wx-vx,ez=wz-vz,E=hyp(ex,ez),a=12*dt;if(E<=a){V[0]=wx;V[1]=wz}else{V[0]=vx+ex/E*a;V[1]=vz+ez/E*a}return}const ux=vx/s,uz=vz/s,da=cl(wx*ux+wz*uz-s,-(ball?12.5:14)*dt,Math.max(2.2,11.5-s*.98)*dt),l=(ball?11:12.5)*(s>6?.86:1)*dt,dl=cl(-wx*uz+wz*ux,-l,l);V[0]=vx+ux*da-uz*dl;V[1]=vz+uz*da+ux*dl}
const pace=(p,ball)=>M.m<.2?0:(M.run?ball?p.vmax*.80:p.vmax*.97:ball?4.5:5.4)*Math.min(1,M.m*1.05);
const go=(wx,wz,face=null,std=0)=>{M.auto={wx,wz,face,std}};
// face this way, but keep the ball in front of the shoulders
const faceFor=(p,a,qx,qz,lim=1.2)=>{if(hyp(qx-p.x,qz-p.z)<.2)return a;const b=at2(qz-p.z,qx-p.x);return b+cl(angD(a,b),-lim,lim)};
/* the first moment from t0 on at which his foot can be on the ball, or null */
function reach(p,t0,t1=.46,r0=.48){const c=Math.cos(p.yaw),s=Math.sin(p.yaw);for(let t=t0;t<=t1;t+=.02){const q=ballAt(t);if(q[1]>.8)continue;const dx=q[0]-p.x-p.vx*t,dz=q[2]-p.z-p.vz*t,D=hyp(dx,dz);if(D<r0+5*t*t&&(D<.3||dx*c+dz*s>-D*.5))return t}return null}
/* what he does next goes to the ball in rem seconds: run on as asked if that gets him there, otherwise go to it */
function meetIt(p,rem,wx,wz,a){const q=ballAt(rem),t=Math.max(.05,rem),px=p.x+(p.vx*.6+wx*.4)*t,pz=p.z+(p.vz*.6+wz*.4)*t,D=hyp(q[0]-px,q[2]-pz);if(D>.50||D<.18){const b=D<.18?a:at2(q[2]-p.z,q[0]-p.x),k=.40;let nx=(q[0]-Math.cos(b)*k-p.x)/t,nz=(q[2]-Math.sin(b)*k-p.z)/t;const n=hyp(nx,nz),m=Math.max(5,p.spd*1.25);if(n>m){nx*=m/n;nz*=m/n}wx=nx;wz=nz}go(wx,wz,faceFor(p,a,q[0],q[2]))}
/* ---- the ball at his feet ---- */
function push(p){const mv=M.m>.2;p.tt=S.bt;S.lastT=S.bt;p.taps=(p.taps||0)+1;let tx,tz,v;const s=p.spd;
 if(!mv){/* you let go: he takes the pace off it, then stands over it */const st=s*s/25,ux=s>.3?p.vx/s:0,uz=s>.3?p.vz/s:0;tx=p.x+ux*st+Math.cos(p.yaw)*.42;tz=p.z+uz*st+Math.sin(p.yaw)*.42;const D=hyp(tx-B.x,tz-B.z)||.01;v=Math.min(4,D/.36);if(D<.12)v=0;p.still=v<.6?1:0;p.nt=S.bt+(p.still?99:.34);p.da=p.yaw;B.sw=B.lift=0;launch((tx-B.x)/D*v,0,(tz-B.z)/D*v);return}
 // close control when he jogs; at a sprint he knocks it further ahead and is longer between touches
 const a=at2(M.z,M.x),w=pace(p,1),turn=abs(angD(a,s>1?at2(p.vz,p.vx):p.yaw)),slow=w-s>2.5,tau=M.run&&!slow?turn>.8?.44:rr(.48,.58):turn>.8||slow?.36:rr(.36,.44),c=Math.cos(a),z=Math.sin(a);let x=p.x,y=p.z,vx=p.vx,vz=p.vz;for(let i=0;i<10;i++){acc(vx,vz,c*w,z*w,tau/10,1);vx=V[0];vz=V[1];x+=vx*tau/10;y+=vz*tau/10}
 const lead=M.run&&!slow?.53:.46;tx=x+c*lead;tz=y+z*lead;const D=hyp(tx-B.x,tz-B.z)||.01;v=D/tau+.5*(RF+RV*D/tau)*tau;B.sw=B.lift=0;launch((tx-B.x)/D*v,0,(tz-B.z)/D*v);p.nt=S.bt+tau;p.da=a;p.still=0}
function ball(p,dt){setMan(p);p.carry+=dt;p.run=0;p.slow=0;const a=p.act;if(p.job){onBall(p,dt);go(0,0,null,1);return}const D=hyp(B.x-p.x,B.z-p.z),mv=M.m>.2,w=pace(p,1)*(M.chg?.82:1),wx=mv?M.x/M.m*w:0,wz=mv?M.z/M.m*w:0,ia=dir(p),pend=a&&a.b&&!a.done;
 if(M.chg&&M.chg.t>1.05)up('shot');
 if(M.buf&&(!pend||a.k==='tap'&&a.hit-a.t>.05)){if(act(p)){const b=p.act;if(b&&b.b)meetIt(p,b.hit-b.t,wx*.5,wz*.5,b.ang??ia);return}}
 if(p.act&&p.act.b&&!p.act.done){const b=p.act;b.k==='tap'?meetIt(p,Math.max(0,b.hit-b.t),wx,wz,ia):meetIt(p,Math.max(0,b.hit-b.t),wx*.55,wz*.55,b.ang??ia);return}
 if(D>2.9){S.own=null;S.last=p;re();return}
 const tn=p.nt-S.bt,since=S.bt-(p.tt||-9),bs=hyp(B.vx,B.vz);let want=0;if(mv){if(p.still||tn<.15)want=1;else if(since>.10&&abs(angD(ia,p.da))>.26)want=1}else if(!p.still&&since>.12||p.still&&bs>.9)want=1;
 if(want&&B.y<.8){const h=reach(p,mv&&!p.still&&tn>.11&&tn<.15?tn:.11);if(h!=null){plan(p,'tap','f',h,.16,()=>push(p),{u:mv?dirU(ia):inc(),me:1});meetIt(p,h,wx,wz,ia);return}}
 if(want||D>.85){/* out of reach: after it */const q=ballAt(cl(D/6,.1,.5)),ex=q[0]-p.x,ez=q[2]-p.z,E=hyp(ex,ez)||1,v=Math.min(p.vmax*.95,Math.max(w,2+E*4,p.spd));go(ex/E*v,ez/E*v,at2(ez,ex));return}
 if(mv){/* between two touches: be there for the next one */const t=Math.max(.08,tn),q=ballAt(t),c=Math.cos(p.da),s=Math.sin(p.da);let nx=(q[0]-c*.46-p.x)/t,nz=(q[2]-s*.46-p.z)/t;const n=hyp(nx,nz),m=w*1.12+.4;if(n>m){nx*=m/n;nz*=m/n}go(mix(wx,nx,.6),mix(wz,nz,.6),faceFor(p,ia,q[0],q[2]));return}
 go(0,0,at2(B.z-p.z,B.x-p.x))}
/* ---- whom do you mean? the man nearest to the way you hold, if the way to him is open ---- */
function find(p,k,a,min=3.5,max=46){const d=S.dir[M.t],lim=offLine(M.t),cone=M.m>.2?.95:1.35;let best=null;
 for(const m of TM[M.t]){if(m===p||m.stun>0||k==='through'&&!m.k)continue;let qx=m.x,qz=m.z,D=hyp(qx-p.x,qz-p.z),va=D<9?6:D<18?8:9,L=0,ex=0;if(D>max+6)continue;const off=m.x*d>lim+.2&&m.x*d>p.x*d;
  if(k==='through'){// a place ahead of him that he reaches before anybody else, the keeper too
   let rx=Math.cos(a)*.55+d*.9,rz=Math.sin(a)*.55;const r=hyp(rx,rz)||1;rx/=r;rz/=r;let bv=-99,bx=0,bz=0,bw=4;for(const l of[5,8,11,15,19]){const x=m.x+m.vx*.3+rx*l,z=m.z+m.vz*.3+rz*l;if(abs(x)>HX-3||abs(z)>HZ-1.5)continue;const E=hyp(x-p.x,z-p.z),tr=.25+l/7.4;let to=9;for(const o of TM[1-M.t])to=Math.min(to,.3+hyp(x-o.x-o.vx*.3,z-o.z-o.vz*.3)/7.4);for(const w of[2.6,4.5,7]){const tb=roll(Math.max(E,1),w)[1],v=Math.min(to-Math.max(tr,tb),1.4)*1.5-abs(tr-tb)*.8+l*.05;if(v>bv){bv=v;bx=x;bz=z;bw=w}}}if(bv<-90)continue;qx=bx;qz=bz;va=bw;L=1;ex=cl(bv,-2.5,2.5)*.8+(m.x*d>B.x*d-3?.5:0);D=hyp(qx-p.x,qz-p.z)}
  else for(let i=0;i<2;i++){const tt=k==='lob'?D/16+.5:k==='throw'?Math.max(.45,D/11):roll(Math.max(D,1),va)[1],l=Math.min(tt,1.5)*.85;qx=m.x+m.vx*l;qz=m.z+m.vz*l;D=hyp(qx-p.x,qz-p.z)}
  qx=cl(qx,-HX+1,HX-1);qz=cl(qz,-HZ+.8,HZ-.8);D=hyp(qx-p.x,qz-p.z);const ad=abs(angD(at2(qz-p.z,qx-p.x),a));if(ad>cone||D<min||D>max)continue;const dx=qx-p.x,dz=qz-p.z,T=k==='lob'||k==='throw'?1:roll(D,va)[1];let mg=3,op=9;for(const o of TM[1-M.t]){const ox=o.x-p.x+o.vx*.2,oz=o.z-p.z+o.vz*.2,u=(ox*dx+oz*dz)/(D*D);op=Math.min(op,hyp(o.x+o.vx*.4-qx,o.z+o.vz*.4-qz));if(u<.03||u>1.02)continue;mg=Math.min(mg,abs(ox*dz-oz*dx)/D-.6-Math.max(0,T*u-.45)*3)}
  const s=5-ad*ad*9-abs(D-13)*.035+(k==='lob'||k==='throw'?0:cl(mg,-1.4,1)*1.7)+Math.min(op,6)*.14-(off?k==='through'?3.5:1.6:0)-(m.k?0:p.x*d>-20?4:1.4)+ex;if(!best||s>best.s)best={s,m,qx,qz,D,va,ad,through:L}}
 return best}
// nobody there: into the space that way, and the nearest man goes after it
function space(p,a,D){let qx=cl(p.x+Math.cos(a)*D,-HX+1,HX-1),qz=cl(p.z+Math.sin(a)*D,-HZ+1,HZ-1);const m=near(M.t,qx,qz,p,1)[0];return{m,qx,qz,D:Math.max(3,hyp(qx-p.x,qz-p.z)),va:3}}
/* a kick, a header or a restart towards T */
function kickTo(p,T,h,o={}){const a0=at2(T.qz-p.z,T.qx-p.x),hd=o.part==='h',th=T.loft?T.cross?rr(.32,.42):rr(.46,.56):0,pow=T.loft?.75:cl(T.D/40,.12,.6),d=S.dir[M.t],
 fn=()=>{const dx=T.qx-B.x,dz=T.qz-B.z,D=hyp(dx,dz)||1,ta=abs(angD(at2(dz,dx),p.yaw)),e=(.007+.0005*D)*(1+Math.max(0,ta-.7))*(o.one?1.5:1)*(pressure(p)<1.3?1.4:1)*(hd?2.2:1),a=at2(dz,dx)+gs()*e;
  if(hd){const w=cl(D*.72,4,12);launch(Math.cos(a)*w,rr(.6,2.2),Math.sin(a)*w)}else if(T.loft){const[v]=loft(D,th,T.cross?1.7:.5),vv=v*(1+gs()*.02),sw=T.cross?(p.z>0?1:-1)*d*.24:0,b=a+sw*D/v*.55;launch(Math.cos(b)*Math.cos(th)*vv,Math.sin(th)*vv,Math.sin(b)*Math.cos(th)*vv,-sw,.12)}else{const v=Math.min(27,roll(D,T.va||5)[0]*(1+gs()*.025));launch(Math.cos(a)*v,0,Math.sin(a)*v)}
  free_(p);S.rec=T.m;T.m.from=p;S.recT=S.T;S.stats.pass++;S.byT[M.t]++;S.psA=p;S.offs=null;M.st.pass++;M.psT=S.T;const lim=o.off??offLine(M.t);if(!o.noOff&&T.m.x*d>Math.max(lim,0)+.25)S.offs=T.m;S.offX=T.m.x;S.offZ=T.m.z;T.m.run=T.through?2.2:0;blocks(p,T.cross&&!o.dead?.35:.06);setMan(T.m)};
 M.did&&M.did(o.k||'pass',p,h);if(o.dead)p.job={fn,pow,ang:a0,vy:T.loft?.5:0};else plan(p,hd?'head':'kick',hd?'h':'f',h,hd?h+.42:h+.40+pow*.25,fn,{pow,u:dirU(a0,T.loft?.5:hd?.2:0),ang:a0,me:1,one:o.one?1:undefined})}
/* a shot: the way you hold chooses the post, the time you held the key the pace and the height */
function shootAt(p,pow,h,o={}){const d=S.dir[M.t],gx=d*HX,hd=o.part==='h',D0=hyp(gx-B.x,B.z),k=TM[1-M.t][0],hz=M.m>.2?M.z/M.m:0,ez=abs(hz)>.3?Math.sign(hz)*rr(2.0,3.1):(abs(k.z)>.35?-Math.sign(k.z):B.z>0?-1:1)*rr(1.4,2.7),ey=.22+pow*pow*2.0,far=D0>40,n1=gs(),n2=gs(),n3=gs(),sr=rr(-1,1),a0=far&&M.m>.2?dir(p):at2(ez-B.z,gx-B.x),c1=cl(n1,-.62,.62),c2=cl(n2,-.7,.7),
 er=()=>(.075+D0*.0062+(pressure(p)<1.5?.05:0)+Math.max(0,pow-.82)*.55+Math.max(0,abs(angD(a0,p.yaw))-.8)*.10+(p.spd>6?.04:0)+(o.one?.04:0))*(hd?1.5:1)*TU.ue,
 fn=()=>{if(far){const v=17+12*pow,th=.35+.3*pow,a=a0+n1*.05;launch(Math.cos(a)*Math.cos(th)*v,Math.sin(th)*v,Math.sin(a)*Math.cos(th)*v,0,.1);free_(p);S.rec=null;S.offs=null;return}
  const D=hyp(gx-B.x,B.z),v=hd?rr(12,16):cl(18.5+12*Math.pow(pow,.8)+sr,17,32),e=er(),z=ez+c1*e*D*.95,y=Math.max(.12,ey+c2*e*D*.62),dx=gx-B.x,dz=z-B.z,L=hyp(dx,dz),t=L/(v*(1-.0055*L)),sw=hd?0:n3*.18,vy=(y-B.y+4.6*t*t)/t,a=at2(dz,dx)-sw*t*.5;launch(Math.cos(a)*v,vy,Math.sin(a)*v,sw,0);free_(p);S.rec=null;S.offs=null;S.stats.shot++;const on=abs(z)<PW&&y<PH;if(on)S.stats.on++;S.shot={p,t:S.T,on,z,y,D};S.hot=1;emit('shot',M.t);if(!TM[1-M.t].some(q=>q.act&&q.act.of===p&&!q.act.done))blocks(p,TU.bs);smother(M.t)};
 S.hot=Math.max(S.hot,.8);M.did&&M.did('shot',p,h);if(o.dead)p.job={fn,pow:1,ang:a0,vy:.25};else{plan(p,hd?'head':'kick',hd?'h':'f',h,hd?h+.42:h+.65,fn,{pow:.55+.45*pow,u:dirU(a0,.2),ang:a0,me:1,one:o.one?1:undefined});if(!hd&&!far)brace(p,a0,24,h)}}
// where a high ball should go: into the box from the wing, or to the man you mean
function lobFor(p,a){const d=S.dir[M.t];if(p.x*d>HX-30&&abs(p.z)>12&&(M.m<.2||Math.cos(a)*d>-.6)){const s=Math.sign(p.z),fz=M.m>.2?M.z/M.m:-s*.5,nearPost=fz*s>-.25,C=TM[M.t].filter(m=>m!==p&&m.k&&m.x*d>HX-26&&abs(m.z)<15);if(C.length){const zt=nearPost?s*3.2:-s*3.6,m=C.sort((a,b)=>hyp(a.x-d*(HX-7),a.z-zt)-hyp(b.x-d*(HX-7),b.z-zt))[0];return{m,qx:cl(m.x+m.vx*.9,-HX+4.5,HX-4.5)*.55+d*(HX-7)*.45,qz:mix(m.z+m.vz*.9,zt,.45),D:hyp(d*(HX-7)-p.x,p.z-zt),loft:1,cross:1}}}
 const T=find(p,'lob',a,9,52)||space(p,a,26);T.loft=1;return T}
/* a key was pressed: plan it for the first moment it can be done */
function act(p,first){const b=M.buf,k=b.k,h=first??reach(p,k==='shot'?.14:.12,.46,.62);if(h==null)return false;const a=dir(p),one=first!=null;M.buf=null;if(p.act&&!p.act.done)p.act=null;p.still=0;
 if(k==='shot')shootAt(p,b.pow,Math.max(h,.14),{one});else if(k==='lob')kickTo(p,lobFor(p,a),Math.max(h,.15),{one,k});else{const T=k==='through'&&find(p,'through',a)||find(p,'pass',a)||space(p,a,k==='through'?16:12);kickTo(p,T,h,{one,k})}return true}
/* ---- the ball comes: our nearest man is yours, and he goes to it unless you hold another way ---- */
function loose(b,o){const cur=M.p;if(b!==cur){if(S.T<M.man&&b.e[0]>.5&&b!==S.rec)return false;setMan(b)}const p=b,e=b.e,rec=p===S.rec,late=o&&o.e[0]<e[0]-.22&&e[3]<1.5;if(!o||o.e[0]>e[0])M.lt=S.T;if(p.act&&p.act.b&&!p.act.done){const r=Math.max(0,p.act.hit-p.act.t),q=ballAt(r),k=p.act.k==='head'?.16:p.act.k==='chest'?.24:.42;to(p,q[0],q[2],r,k,p.act.ang??at2(B.z-p.z,B.x-p.x));return true}
 const dx=e[1]-p.x,dz=e[2]-p.z,D=hyp(dx,dz)||.01,c=M.m>.2?(dx*M.x+dz*M.z)/D/M.m:0,mine=rec||M.m<.2&&(!late||M.press)||M.m>=.2&&(c>.35||D<1.1&&c>-.5);if(!mine)return true;const hd=e[3]>1.5,k=hd?.16:e[3]>.98?.24:.42;to(p,e[1],e[2],e[0],k,at2(B.z-p.z,B.x-p.x),M.run||late||!rec);
 if(!p.act&&e[0]<=(hd?.40:.28))receive(p,Math.max(.10,e[0]),e[3]);return true}
function to(p,x,z,t,k,face,hurry){const a=hyp(x-p.x,z-p.z)>1?at2(z-p.z,x-p.x):p.yaw,ex=x-Math.cos(a)*k-p.x,ez=z-Math.sin(a)*k-p.z,E=hyp(ex,ez);let v=E/Math.max(.09,t-.04)*1.05;if(hurry&&E>1.5)v=Math.max(v,5.2);v=Math.min(v,p.vmax*.98,E*8);go(E>.02?ex/E*v:0,E>.02?ez/E*v:0,face)}
function receive(p,t,y){setMan(p);const b=M.buf;if(b&&(y>1.5||y<.98)){// first time
  if(y<.98){act(p,Math.max(t,.12));p.act.dur=Math.max(p.act.dur,t+.4);return}M.buf=null;const a=dir(p);if(b.k==='shot')shootAt(p,b.pow,t,{part:'h',one:1});else kickTo(p,find(p,'pass',a,3,20)||space(p,a,9),t,{part:'h',one:1,k:b.k});p.act.y=Math.max(0,y-1.75);return}
 const tame=v=>()=>{complete(p);take(p);const a=dir(p),c=Math.cos(a),s=Math.sin(a);p.tt=S.bt;p.still=0;p.da=a;const u=v>1?1.8:.4;launch(p.vx*.7+c*v,-u,p.vz*.7+s*v);/* down to his feet */p.nt=S.bt+(Math.sqrt(u*u+19.62*Math.max(0,B.y-.13))-u)/9.81+.10};
 if(y>1.5){plan(p,'head','h',t,t+.42,tame(1.6),{u:dirU(dir(p),-.3)});p.act.y=Math.max(0,y-1.75);return}
 if(y>.98){plan(p,'chest','c',t,.4,tame(.9),{u:[-Math.cos(p.yaw),0,-Math.sin(p.yaw)]});return}
 plan(p,'trap','f',t,.22,()=>first(p),{u:inc(),me:1})}
function first(p){complete(p);take(p);setMan(p);push(p)}
/* ---- without the ball ---- */
const cost=(p,o)=>hyp(p.x-o.x-o.vx*.4,p.z-o.z-o.vz*.4)+(p.x*S.dir[M.t]>o.x*S.dir[M.t]+1?4:0);
function pick(dt){// who is yours now
 const o=S.own||S.dead&&{x:S.dead.x,z:S.dead.z,vx:0,vz:0}||S.rec||B,L=TM[M.t],c=M.p;if(has()){setMan(S.own);return}if(!S.own&&S.rec&&S.rec.t===M.t){if(S.T>=M.man||c&&hyp(c.x-S.rec.x,c.z-S.rec.z)>25)setMan(S.rec);return}
 if(S.T<M.man&&c&&!(c.act&&c.act.k==='fall'))return;let b=null,bs=99;for(const p of L){if(!p.k||p.stun>.3||p.act&&/fall|slide|knees/.test(p.act.k))continue;const s=cost(p,o);if(s<bs){bs=s;b=p}}if(!b||b===c)return;
 if(!c||!c.k||c.act&&/fall|knees/.test(c.act.k)){setMan(b);return}const s=cost(c,o),busy=c.act&&c.act.b&&!c.act.done||M.press&&hyp(c.x-o.x,c.z-o.z)<8;if(!busy&&s-bs>(S.T-M.sw<1.1?9:hyp(c.x-o.x,c.z-o.z)<6?4.5:2.6))setMan(b)}
function next(){// Q: the man you point at, or the next one for the ball
 const c=M.p,o=S.own||B;if(has()||!S.own&&S.rec&&S.rec.t===M.t&&S.rec===c)return;let b=null,bs=1e9;for(const p of TM[M.t]){if(!p.k||p===c||p.stun>.3)continue;let s=cost(p,o);if(M.m>.2&&c){const dx=p.x-c.x,dz=p.z-c.z,D=hyp(dx,dz)||1,k=(dx*M.x+dz*M.z)/D/M.m;if(k<.4)continue;s=D*(2-k)}else if(p===M.was)s+=6;if(s<bs){bs=s;b=p}}if(b){M.was=c;setMan(b,1)}}
// a standing tackle: won if the ball is there for his foot when it arrives. From behind there is a man in the way
function tackle(){const p=M.p,o=S.own;if(!p||!p.k||p.act&&p.act.b&&!p.act.done||p.stun>0||!o||o.t===M.t||B.held||S.phase!=='play'||S.T<(p.tk||0))return false;const h=.15,q=ballAt(h),mx=p.x+p.vx*h,mz=p.z+p.vz*h,g=hyp(q[0]-mx,q[2]-mz);if(g>1.45)return false;const ox=o.x+o.vx*h,oz=o.z+o.vz*h,bx=q[0]-ox,bz=q[2]-oz,b=hyp(bx,bz)||.01,nx=mx-ox,nz=mz-oz,n=hyp(nx,nz)||.01,cs=(bx*nx+bz*nz)/b/n,u=dirU(at2(q[2]-p.z,q[0]-p.x)),d=S.dir[M.t],box=p.x*d<-HX+17&&abs(p.z)<20.5;
 let w=cs>.25?.78:cs>-.35?.52:.08;w+=(b-.45)*.7-(g>.95?.30:0)-(S.T<S.safe?.25:0)-M.lv*.16;const win=R()<cl(w,.03,.96);p.tk=S.T+(win?.4:.8);
 if(win)plan(p,'poke','f',h,h+.24,()=>{if(S.own!==o)return;won(p,o);if(R()<.72)first(p);else knock(p,q[2]-p.z,q[0]-p.x,rr(4,7))},{u,me:1});else{const f=!box&&cs<-.35&&R()<.45;plan(p,'poke','',h,h+.3,()=>{if(f&&S.own===o&&S.phase==='play'){M.st.foul++;foul(p,o)}else p.stun=.38},{u,miss:1})}M.did&&M.did('tackle',p,h);return true}
const won=(p,o)=>{o.stun=.55;o.bar=o.tk=S.T+2.2;o.act=null;o.job=null;S.safe=S.T+1.2;S.stats.tkl++;M.st.tkl++},knock=(p,z,x,v)=>{S.own=null;const a=at2(z,x)+gs()*.7;launch(Math.cos(a)*v,rr(0,.8),Math.sin(a)*v);S.last=p;S.lastT=S.kT=S.bt;S.kt=p.t;S.lock=p;S.lockT=S.T+.35;S.rec=null;S.psA=null};
function slide(){const p=M.p,o=S.own;if(!p||!p.k||p.act&&/slide|fall/.test(p.act.k)||p.stun>0||S.phase!=='play'||B.held||has()||S.T<(p.tk||0))return false;let a=dir(p);const q0=ballAt(.3),b=at2(q0[2]-p.z,q0[0]-p.x),D=hyp(q0[0]-p.x,q0[2]-p.z);if(D<5&&abs(angD(a,b))<1.1)a=b;const v=Math.max(6.4,Math.min(8,p.spd+1)),c=Math.cos(a),s=Math.sin(a);p.vx=c*v;p.vz=s*v;p.yaw=a;p.w=0;p.tk=S.T+1.3;const X_=t=>(1-Math.exp(-1.7*t))/1.7*v;let h=null;for(let t=.13;t<.62;t+=.02){const q=ballAt(t);if(q[1]<.9&&hyp(q[0]-p.x-c*X_(t),q[2]-p.z-s*X_(t))<.95){h=t;break}}
 const d=S.dir[M.t],box=p.x*d<-HX+17&&abs(p.z)<20.5;M.did&&M.did('slide',p,h??.3);
 if(h!=null){const f=o&&(()=>{const q=ballAt(h),bx=q[0]-o.x,bz=q[2]-o.z,nx=p.x-o.x,nz=p.z-o.z;return(bx*nx+bz*nz)/(hyp(bx,bz)*hyp(nx,nz)||1)})()<-.3;if(f&&!box&&R()<.75)plan(p,'slide','',h,.9,()=>{if(S.own===o&&S.phase==='play'){M.st.foul++;foul(p,o)}},{u:dirU(a)});else plan(p,'slide','f',h,.9,()=>{if(S.own&&S.own.t!==M.t)won(p,S.own);knock(p,s,c,rr(6,10))},{u:dirU(a)})}
 else plan(p,'slide','',.3,.9,()=>{const o=S.own;if(o&&o.t!==M.t&&S.phase==='play'&&!box&&hyp(o.x-p.x,o.z-p.z)<.9){M.st.foul++;foul(p,o)}},{u:dirU(a)});return true}
/* ---- every step, last of all: what your man does with his legs ---- */
function ctl(dt){/* the power builds up as long as the key is held, also while the ball is still on its way */if(M.chg)M.chg.t+=dt;if(M.buf&&S.T-M.buf.at>M.buf.ttl)M.buf=null;if(M.chg&&S.phase==='play'&&!ours()&&!M.chg.keep)M.chg=null;const au=M.auto;M.auto=null;if(S.phase==='play')pick(dt);if(has())M.had=S.T;const p=M.p;M.mv=null;if(M.ck&&M.ck!==p)M.ck.cock=0;if(!p)return;p.cock=M.chg&&S.phase!=='goal'?Math.min(1,.45+M.chg.t*2):M.buf&&S.own===p?.5:0;M.ck=p;
 if(p.act&&p.act.k==='slide'||S.phase==='goal'){M.mv={std:1};return}
 if(S.phase==='dead'){const D=S.dead;if(D&&D.t===M.t&&D.taker){setMan(D.taker);M.mv={std:1}}else if(M.m>.2&&D&&D.moved&&hyp(p.x-D.x,p.z-D.z)>9.6)M.mv={wx:M.x*4,wz:M.z*4,face:null};else M.mv={std:1};return}
 if(au&&M.p===(M.aP||p)){M.mv=au;return}if(B.held===p||p.throw){M.mv={std:1};return}
 const v=pace(p,0),o=S.own;let wx=M.m>.2?M.x/M.m*v:0,wz=M.m>.2?M.z/M.m*v:0,face=null;const D=o?hyp(o.x-p.x,o.z-p.z):99;
 if(M.press&&o&&o.t!==M.t){// J held: he closes the man on the ball down from the goal side; the way you hold still bends his run
  const d=S.dir[M.t],gx=-d*HX-o.x,gz=-o.z*.8,G=hyp(gx,gz)||1,gap=D>4?1.2:.95,ex=o.x+o.vx*.4+gx/G*gap-p.x,ez=o.z+o.vz*.4+gz/G*gap-p.z,E=hyp(ex,ez)||.01,w=Math.min(M.run||D>5?p.vmax*.96:5.2,E*4.5);wx=mix(ex/E*w,wx,M.m>.2?.35:0);wz=mix(ez/E*w,wz,M.m>.2?.35:0)}
 if(o&&o.t!==M.t&&D<9&&!M.run)face=at2(B.z-p.z,B.x-p.x);M.mv={wx,wz,face}}
function mv(p,dt){const m=M.mv;if(!m||m.std||p.act&&/dive|fall|slide|knees/.test(p.act.k)){move(p,dt);return}if(p.stun>0)p.stun-=dt;let wx=m.wx,wz=m.wz;if(p.stun>0){const n=hyp(wx,wz);if(n>1.6){wx*=1.6/n;wz*=1.6/n}}
 // backwards and sideways nobody runs fast: facing the ball, he is held to a side-step
 if(m.face!=null&&S.own!==p){const n=hyp(wx,wz);if(n>3.6&&abs(angD(at2(wz,wx),m.face))>1.1&&!(p.act&&p.act.b)){wx*=3.6/n;wz*=3.6/n}}
 const air=p.act&&p.act.k==='head'&&p.act.t>p.act.hit-.24&&p.act.t<p.act.hit+.22;acc(p.vx,p.vz,wx,wz,air?dt*.15:dt,S.own===p);p.vx=V[0];p.vz=V[1];p.x+=p.vx*dt;p.z+=p.vz*dt;const s=p.spd=hyp(p.vx,p.vz),W=hyp(wx,wz);
 let want=m.face;if(want==null){if(W>.4){const a=at2(wz,wx);want=s>1.5?at2(p.vz,p.vx)+cl(angD(a,at2(p.vz,p.vx)),-.85,.85):a}else want=s>1.2?at2(p.vz,p.vx):hyp(B.x-p.x,B.z-p.z)<25?at2(B.z-p.z,B.x-p.x):p.yaw}
 const g=angD(want,p.yaw),wm=cl(10.5-s*.85,4.2,10),tw=cl(g*14,-wm,wm);p.w+=cl(tw-p.w,-dt*110,dt*110);if(abs(g)<.015&&abs(p.w)<.2)p.w=0;p.yaw+=p.w*dt}
/* ---- keys ---- */
function down(k){if(!M.on)return;if(M.log)M.log(k);const ph=S.phase;if(k==='run')return;const D=S.dead,mine=ours()||D&&D.t===M.t||ph==='goal';
 if(k==='switch'){if(ph==='play')next();return}
 if(k==='pass'){M.press=1;if(mine||ph==='dead')M.buf={k:'pass',at:S.T,ttl:ph==='dead'?1.2:.75};else{M.buf=null;/* what was asked for before the ball was lost is over */tackle()}return}
 /* a shot asked for as the ball is being lost is not a slide */if(k==='shot'){if(!mine&&S.T-M.had<.4)return;if(mine)M.chg={t:0,keep:ph==='dead'};else{M.buf=null;slide()}return}
 if(k==='through'||k==='lob'){if(mine)M.buf={k,at:S.T,ttl:ph==='dead'?1.2:.75}}}
function up(k){if(k==='pass')M.press=0;if(k==='shot'&&M.chg){const w=cl(M.chg.t/.85,0,1);M.chg=null;M.buf={k:'shot',pow:Math.max(.16,w),at:S.T,ttl:S.phase==='dead'?1.6:.6}}}
/* ---- keeper with the ball in his hands: throw it, or punt it ---- */
function keep(p,dt){setMan(p);const d=S.dir[M.t];p.hold+=dt;p.tx=p.x;p.tz=p.z;p.sp=0;p.fine=1;p.yawT=M.m>.2?at2(M.z,M.x):d>0?0:Math.PI;if(p.act){if(p.act.u)p.yawT=p.act.ang??p.yawT;return true}
 if(M.m>.2&&!M.buf){const x=cl(p.x+M.x*2,-HX+1,HX-1),z=cl(p.z+M.z*2,-19,19);if(HX+x*d<15.5){p.tx=x;p.tz=z;p.sp=2.6}}const b=M.buf;if(!b){if(p.hold>6)return false;return true}
 M.buf=null;const a=dir(p);if(b.k==='lob'||b.k==='shot'){const ang=M.m>.2&&Math.cos(a)*d>.2?a:d>0?0:Math.PI;plan(p,'punt','f',.45,.9,()=>{const th=.72,[v]=loft(rr(46,56),th,1.5);launch(Math.cos(ang)*Math.cos(th)*v,Math.sin(th)*v,Math.sin(ang)*Math.cos(th)*v,0,.12);free_(p);S.rec=null},{pow:1,left:p.left,u:dirU(ang,.8),ang})}
 else{const T=find(p,'throw',a,6,42)||space(p,a,14),ang=at2(T.qz-p.z,T.qx-p.x),far=T.D>20;plan(p,far?'over':'roll','g',.36,.8,()=>{const dx=T.qx-B.x,dz=T.qz-B.z,L=hyp(dx,dz);if(far){const[w]=loft(L,.45,.5);launch(dx/L*Math.cos(.45)*w,Math.sin(.45)*w,dz/L*Math.cos(.45)*w)}else{const[v]=roll(L,5);launch(dx/L*v,-.2,dz/L*v)}free_(p);S.rec=T.m;T.m.from=p;S.offs=null;S.stats.pass++;S.byT[M.t]++;S.psA=p;M.st.pass++;setMan(T.m)},{u:dirU(ang),left:false,ang})}return true}
/* a man alone in front of a keeper, either keeper: he comes out, makes himself big, and goes down at his feet when the ball is loose enough */
function rush(p,gx,d){const o=S.own;if(!o||o.t===p.t||!o.k||S.phase!=='play'||p.act)return false;const dx=(o.x-gx)*d,D=hyp(dx,o.z);if(D>20||abs(o.z)>15)return false;for(const q of TM[p.t])if(q.k&&q.stun<=0&&(q.x-gx)*d<dx-.3&&hyp(q.x-o.x,q.z-o.z)<4)return false;
 const ux=(gx-B.x)/hyp(gx-B.x,B.z),uz=-B.z/hyp(gx-B.x,B.z),e=hyp(B.x-p.x,B.z-p.z),k=e<4.5?1.9:2.4;p.tx=B.x+o.vx*.25+ux*k;p.tz=B.z+o.vz*.25+uz*k;if((p.tx-gx)*d<.8)p.tx=gx+d*.8;p.fine=1;p.sp=Math.min(e>4.5?6.2:3.4,hyp(p.tx-p.x,p.tz-p.z)*3);p.yawT=at2(B.z-p.z,B.x-p.x);p.set=1;
 if(e<1.75&&B.y<.6&&S.T>(p.tk||0)&&!(o.act&&o.act.k==='kick'&&!o.act.done)){p.tk=S.T+.9;const ok=R()<.30+(hyp(B.x-o.x,B.z-o.z)-.45)*.8;plan(p,'pick','g',.18,.55,()=>{if(S.own&&S.own!==o)return;emit('save',p.t);o.stun=.6;o.act=null;hold(p)},{u:[0,1,0]});if(!ok){p.act.b='';p.act.fn=()=>{p.stun=.35}}}return true}
/* a shot from close by: he has no time to see it, he goes with the kick */
function smother(t){const k=TM[1-t][0],d=S.dir[k.t];if(k.act||B.held||B.vx*d>-3)return;const tc=(B.x-k.x-d*.42)*d/-(B.vx*d);if(!(tc>.03&&tc<.36))return;const z=B.z+B.vz*tc,y=B.y+B.vy*tc-4.9*tc*tc,dz=z-k.z,ad=abs(dz),can=1.3+3.8*tc;if(y>2.6||ad>can+.7)return;const ok=ad<can&&R()<.96-ad*.11-(y>1.7?.12:0)-(t===M.t?TU.kq*.5:-.04),sg=Math.sign(dz)||1,tg=ok?ad:Math.max(.4,Math.min(ad-.55,can));plan(k,'dive','g',tc,1.2,()=>{if(!ok)return;emit('save',k.t);S.stats.save++;S.hot=1;parry(k,d,sg)},{dz:sg*tg,dy:ok?Math.max(.12,y):cl(y-.3,.2,2.2),hz:sg*Math.max(.1,tg-1.12),side:sg*d,sx:k.x,sz:k.z,ok,u:[d,0,0]})}
/* ---- restarts: a cut to the men in their places, and on it goes ---- */
const wait=(k,t)=>M.wait_?.6:k==='throw'?.95:k==='corner'?1.5:k==='kickoff'?1.1:1.25;
function stopped(D){M.buf=null;M.chg=null;const t=D.t;D.cut=0;if(D.k==='throw'||D.k==='free'&&!(D.x*S.dir[t]>18))D.taker=near(t,D.x,D.z,null,D.k==='throw'||D.x*S.dir[t]>-34)[0];M.cutAt=D.k==='kickoff'?0:S.T+(D.k==='throw'?.42:.62);M.cutD=D;if(D.k==='kickoff'&&M.fresh){M.fresh=0;D.cut=1;setUp()}}
// everybody is where the restart wants him
function setUp(){const D=S.dead;if(!D)return;D.cut=1;const near_=D.k==='throw',tk=D.taker;for(const p of P){p.act=null;p.stun=0;p.mood=0;p.am[0]=p.am[1]=0;p.am[2]=3;p.ges=null}if(D.k==='goalkick'||tk&&tk.k===0){tk.throw=0}B.held=null;deadStep(.001);if(!near_)for(let i=0;i<3;i++){for(const p of P){if(p.k===0&&p!==tk){p.x=p.tx;p.z=p.tz;continue}if(p.go===0&&p.bx!=null&&(p.tx===p.x)){p.tx=p.bx;p.tz=p.bz}p.x=p.tx;p.z=p.tz}deadStep(.001)}
 if(tk){tk.x=tk.tx;tk.z=tk.tz}for(const p of near_?[tk]:P){p.vx=p.vz=p.w=p.spd=0;p.yaw=p===tk&&p.yawT!=null?p.yawT:at2(D.z-p.z,D.x-p.x)}if(S.cele)S.cele=null;B.x=D.x;B.z=D.z;B.y=BR;B.vx=B.vy=B.vz=0;D.moved=1;S.spare=null;re();if(D.t===M.t)setMan(tk);else M.man=-9;if(M.p&&D.t!==M.t){M.p=null;pick()}
 if(D.t!==M.t&&!M.p)setMan(near(M.t,D.x,D.z,null,1)[0])}
const goNow=(tk,D,age)=>{setMan(tk);if(M.wait_)return false;if(M.chg){if(M.chg.t>1.05)up('shot');return false}return!!M.buf||age>D.wait+(D.k==='corner'||D.k==='free'&&D.direct?1.6:.95)};
function restart(tk,k,D,d,t){const b=M.buf||{k:k==='corner'?'lob':'pass'},a=M.m>.2?at2(M.z,M.x):null;M.buf=null;M.did&&M.did('restart',tk,0);
 if(k==='kickoff'){emit('kickoff',t);S.wh=S.T;const m=TM[t][8];doPass(tk,{m,qx:m.x,qz:m.z,D:hyp(m.x-tk.x,m.z-tk.z),noOff:1},.26,1);return}
 if(k==='throw'){const T=find(tk,'throw',a??at2(-D.z*.6,d*14),3,21)||{m:near(t,tk.x,tk.z,tk,1)[0]},m=T.m,an=at2(m.z-tk.z,m.x-tk.x);plan(tk,'throwin','g',.38,.80,()=>{tk.throw=0;const dx=m.x+m.vx*.5-B.x,dz=m.z+m.vz*.5-B.z,D=hyp(dx,dz)||1,t_=Math.max(.45,D/11);launch(dx/t_,4.9*t_-1.6/t_,dz/t_);free_(tk);S.rec=m;m.from=tk;S.offs=null;S.psA=null;setMan(m)},{u:dirU(an,.2),ang:an});tk.yawT=an;return}
 const o={dead:1,k:b.k,noOff:k!=='free',off:k==='free'?null:99};if(b.k==='shot'&&(k==='free'&&D.x*d>8)){shootAt(tk,b.pow,.28,{dead:1});return}
 if(k==='corner'&&b.k!=='pass'){const s=Math.sign(D.z),zt=(a!=null&&Math.sin(a)*s>.3?s*2.6:-s*rr(.5,3.6)),C=TM[t].filter(m=>m!==tk&&m.k&&m.x*d>HX-17),m=C.sort((p,q)=>hyp(p.x-d*(HX-6.5),p.z-zt)-hyp(q.x-d*(HX-6.5),q.z-zt))[0]||TM[t][10];kickTo(tk,{m,qx:d*(HX-rr(5.5,7.5)),qz:zt,D:34,loft:1,cross:1},.28,o);S.hot=Math.max(S.hot,.75);return}
 const da=a??(k==='corner'?at2(-D.z,-d*6):at2(-D.z*.3,d*20));if(k==='goalkick'&&b.k!=='pass'){const m=near(t,d*8,Math.sin(da)*16,tk,1)[0];kickTo(tk,{m,qx:d*8,qz:cl(m.z,-22,22),D:55,loft:1},.28,o);return}
 const T=b.k==='lob'?lobFor(tk,da):b.k==='through'&&find(tk,'through',da)||find(tk,'pass',da,4,44)||(()=>{const m=near(t,tk.x,tk.z,tk,1)[0];return{m,qx:m.x,qz:m.z,D:hyp(m.x-tk.x,m.z-tk.z),va:4.5}})();kickTo(tk,T,.26,o)}
/* ---- the match ---- */
const risk=o=>{const D=hyp(B.x-o.x,B.z-o.z);return cl(.35+(D-.45)*1.3+(M.run&&M.m>.2?.55:0)+(o.spd<1?1.1:0),.3,1.9)*(o.act&&o.act.k==='kick'?.3:1)};
const cheered=a=>{if(a<(M.celeb??5.2))return false;for(const p of P)p.mood=0;const t=1-S.cele.t;M.cutAt=0;M.cut(()=>{S.cele=null;M.fresh=1;S.phase='dead';S.ph=[.3,.3];S.line=[-20,-20];stop('kickoff',t,0,0,1)});return false};
function level(lv){M.lv=lv;const L=LEVEL[lv];for(const k in TU0)TU[k]=L[k]??TU0[k];for(const k of['gp','pt','rd','ue','kq','mt','rm'])TU[k]=L[k];for(const p of P){p.v0??=p.vmax;p.vmax=p.v0*(p.t===M.t?1:L.v)}}
// t: the side you lead, it kicks off. hold: wait until begin()
function start(t,lv=0,hold=true){if(S.hd)S.hd.leave();Object.assign(M,{on:true,t,x:0,z:0,m:0,run:0,buf:null,chg:null,press:0,wait_:hold,sw:-9,man:-9,p:null,st:{pass:0,tkl:0,foul:0},fresh:1,ev:0});S.me=M;S.evs.length=0;S.ev=null;S.cele=null;Object.assign(S.stats,{pass:0,ok:0,shot:0,on:0,goal:0,corner:0,throw:0,foul:0,off:0,gk:0});for(const p of P){p.act=null;p.job=null;p.throw=0;p.stun=0;p.mood=0;p.run=0}level(lv);M.fresh=0;FB.restart();M.fresh=1;S.phase='dead';stop('kickoff',t,0,0,1);S.intensity=.3}
function side(t){start(t,M.lv,M.wait_)}
const begin=()=>{M.wait_=false;M.buf=null;if(S.dead){S.dead.at=S.T;S.dead.wait=.35}};
function second(){FB.second();M.fresh=1;S.phase='dead';for(const p of P){p.act=null;p.stun=0;p.mood=0}stop('kickoff',1-M.t,0,0,1);M.buf=M.chg=null}
// you leave: the match goes on without you
function leave(){if(!M.on)return;if(M.ck)M.ck.cock=0;M.on=false;S.me=null;Object.assign(TU,TU0);for(const p of P){p.vmax=p.v0??p.vmax;p.yawT=null}M.p=null;M.buf=M.chg=null;const o=S.own;if(o&&S.phase==='play'&&B.held!==o){o.nt=S.bt;o.think=.4;o.da=o.yaw;o.ds=2}if(S.phase==='dead'&&S.dead){S.dead.at=S.T;S.dead.wait=3}/* and it is the real one again, at the hour it has got to */if(FB.real&&FB.real.kept!=null)FB.real.back()}
// before each step of the simulation: is there a cut to make?
function tick(){if(!M.on)return;if(M.cutAt&&S.T>=M.cutAt){M.cutAt=0;const D=M.cutD;if(S.dead===D){const tk=D.taker,run=D.k==='throw'&&hyp(tk.x-D.x,tk.z-D.z)<3;M.cut(()=>{if(S.dead===D)setUp()},run)}}
 if(S.phase==='play'&&has()&&S.own.k&&!B.held){if((M.tg=(M.tg||0)+1)%5===0){const T=find(S.own,'pass',dir(S.own));M.tgt=T&&T.m}}else M.tgt=null}
Object.assign(M,{risk,rush,smother,wait,stopped,keep,loose,receive,first,ball,ctl,move:mv,go:goNow,restart,cheered,down,up,start,side,begin,second,leave,tick,level,setUp,find,pace,ours,has,reach});return M})();
window.FBP=FBP;
