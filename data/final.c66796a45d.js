/* ---------- the final as it was played on Saturday 16 May 2026: a light hand over the simulation ----------
   Two things are fixed, the rest is alive: WHEN something happened (minute, side, shirt number, kind of ending: the list MOM, from the match reports named in the README), and that
   nothing else may count. For a moment the hand lets the right side have the ball, sends the right men to the right places and gives the last touch its ending; every pass, run, dive
   and bounce in between is the simulation's own. Between moments it watches one thing only: a ball that would go in, and that the keeper would not reach, leaves the boot a little wider.
   Shirt numbers, substitution order and minimum added time were checked against
   https://www.bbc.co.uk/sport/football/live/clypx2em7drt
   https://www.espn.com/soccer/commentary/_/gameId/401867655
   Times cue play. A substitution still has to wait for a break in play.
   Attacking frame of a side: f metres from the centre spot towards the goal it attacks, r metres to its own right. */
/* a file of its own: it comes with the teams, to those who come near the ground (17e_match.js puts it over the simulation) */
window.WFINAL=FB=>{FB.real=(()=>{const{X,S,TM,emit,TU,angD}=FB,{P,B,HX,HZ,PW,PH,BR,hyp,cl,mix,rr,gs,plan,free_,roll,near,foul,stop,kick,fly,doPass,dirU,glance}=X,abs=Math.abs,at2=Math.atan2,sg=x=>x<0?-1:1;
const M=(m,s=0)=>m*60+s,ANY=-1;
// [match clock, side, the way there [number, f, r, high?], ending, by]
const MOM=[
 {at:M(5,10),t:1,c:[[20,8,-4],[42,27,18],[7,41,3]],e:'gather'},// turns ten metres out, the keeper has it
 {at:M(7,20),t:1,c:[[42,27,7]],e:'won'},// free kick,
 {at:M(7,40),t:1,fk:1,c:[],e:'wall',by:42},// into the wall
 {at:M(9,30),t:0,c:[[8,2,-10],[10,27,3]],e:'tackled',by:45},
 {at:M(17,20),t:0,c:[[10,22,10],[27,40,25]],e:'behind',by:27},// headed behind at the back post: a corner, and nothing from it
 {at:M(20),t:0,c:[[8,20,-10],[20,38,-2]],e:'slip'},
 {at:M(23,20),t:1,c:[[20,14,0],[9,45,11]],e:'across'},
 {at:M(25,20),t:1,c:[[20,12,4],[27,45,17,0,1],[9,48,-3]],e:'offside',by:27},
 {at:M(28,20),t:0,foul:8},{at:M(31,20),t:0,foul:3},
 {at:M(39),t:1,c:[[20,14,6],[42,33,13]],e:'throw'},
 {at:M(42,20),t:1,c:[[11,22,-14],[9,45,-9]],e:'save'},
 {at:M(46,20),t:1,c:[[11,18,-20],[33,40,-25],[42,46,2.5,1]],e:'over'},
 {at:M(53,40),t:0,c:[[10,24,8],[27,41,26]],e:'behind',by:33},{at:M(54,20),t:0,corner:[25,45.5,-1],c:[],e:'line',by:16},
 {at:M(55,20),t:1,foul:45},
 {at:M(61),t:0,c:[[8,20,-8],[20,42,6]],e:'fall'},
 {at:M(70,48),t:1,must:M(71,40),c:[[20,10,-2],[9,29,3],[ANY,30,9],[9,46.5,14],[42,47.6,3.4]],e:'goal'},// one-two, down the right channel, low across, flicked in at the near post
 {at:M(73,20),t:0,c:[[10,29,19],[6,44,-4,1],[8,47.5,1.5,1]],e:'over'},
 {at:M(76,30),t:0,c:[[10,20,6],[ANY,43,-6]],e:'fall'},
 {at:M(79),t:0,c:[[10,18,4],[7,42,-10]],e:'save'},
 {at:M(84,10),t:1,c:[[20,14,4],[27,36,11]],e:'post'},{at:M(84,50),t:1,c:[[ANY,36,-7]],e:'save'},
 // 90+1. A header from the centre from 27's cross, before the last booking.
 {at:M(90,4),t:0,c:[[10,24,14],[27,40,24],[9,46,0,1]],e:'over'},
 {at:M(91,5),t:0,foul:25}],
SUB=[{at:M(64,34),t:1,off:16,on:8},{at:M(73,41),t:0,off:3,on:7,four:1},{at:M(82,6),t:0,off:24,on:9,two:1},{at:M(85,3),t:0,off:20,on:49}],
FOUR=[['RB',.02,.78,.40,.92],['CB',0,.27,0,.36],['CB',0,-.27,0,-.36],['LB',.02,-.78,.34,-.90],['DM',.33,.2,.27,.16],['DM',.33,-.22,.44,-.24],['LW',.66,-.8,.86,-.88],['RW',.66,.8,.86,.86],['AM',.80,0,.74,.05],['ST',1,0,1.04,0]],FOURK=[4,1,2,3,5,6,7,8,9,10];
const D0=P.map(p=>[p.num,p.role,p.df,p.at]),FIRST_ADDED=180,FIRST_END=2700+FIRST_ADDED,
 K2=3660/* City clock used for the second half and the replay shortcuts. */,END=6660;
const H={on:0,rate:1,sec:-2880,m:0,s:0,st:0,see:false,leak:0,log:[],card:null,beat:0,fly:null,quick:8};
let mo=null,i=0,tI=0,t0=0,corner=null,busy=0,lastT=0;
const man=(t,n,f,r)=>{if(n===ANY||!TM[t].some(p=>p.k&&p.num===n)){const d=S.dir[t],x=d*f,z=-d*r;let b=null,bd=1e9;for(const p of TM[t]){if(!p.k||p===S.own||p===S.last)continue;const q=hyp(p.x-x,p.z-z);if(q<bd){bd=q;b=p}}return b}return TM[t].find(p=>p.k&&p.num===n)},
 W=(t,f,r)=>[S.dir[t]*f,-S.dir[t]*r],done=ok=>{if(mo)H.log.push([mo.e||'foul '+mo.foul,+(S.clk/60).toFixed(2),ok?1:0]);mo=null;H.on=0;H.st=0;i=0;H.m++};
/* ---- the ball must do as told: start speed and direction for a point, found by letting it fly there first ---- */
const F_={x:0,y:0,z:0,vx:0,vy:0,vz:0,sw:0,lift:0},R_=[0,0,0,0];
function trial(vx,vy,vz,sw,D,ux,uz){Object.assign(F_,{x:B.x,y:B.y,z:B.z,vx,vy,vz,sw,lift:0});let t=0;while(t<5){const a=(F_.x-B.x)*ux+(F_.z-B.z)*uz;if(a>=D)break;fly(F_,.01);t+=.01}R_[0]=t;R_[1]=F_.y;R_[2]=(F_.z-B.z)*ux-(F_.x-B.x)*uz;return t<5}
function aim(v,x,y,z,sw=0){const dx=x-B.x,dz=z-B.z,D=hyp(dx,dz)||1,ux=dx/D,uz=dz/D;let a=at2(dz,dx),t=D/v,vy=(y-B.y)/t+4.9*t;for(let k=0;k<7;k++){if(!trial(Math.cos(a)*v,vy,Math.sin(a)*v,sw,D,ux,uz))break;a-=R_[2]/D;vy+=(y-R_[1])/R_[0]*.9}busy=1;FB.launch(Math.cos(a)*v,vy,Math.sin(a)*v,sw,0);busy=0}
/* a ball that nobody asked for and that would go in: if the keeper is sure to have it, let it be; else it passes the post or the bar */
function guard(){if(busy||S.phase!=='play'||abs(B.vx)<.4)return;const e=sg(B.vx),k=TM[S.dir[0]===e?1:0][0];Object.assign(F_,{x:B.x,y:B.y,z:B.z,vx:B.vx,vy:B.vy,vz:B.vz,sw:B.sw,lift:B.lift});let t=0,kt=-1,kz=0,ky=0;for(;t<6&&abs(F_.x)<=HX+.12;t+=.0083){fly(F_,.0083);/* as finely as the ball itself flies */if(kt<0&&(F_.x-k.x)*e>-.42){kt=t;kz=F_.z;ky=F_.y}if(abs(F_.z)>HZ+1||hyp(F_.vx,F_.vz)<.05)return}
 if(t>=6||abs(F_.z)>PW+.45||F_.y>PH+.4)return;const ad=abs(kz-k.z),stand=!k.act&&!(k.stun>0);if(stand&&!(H.on&&H.st!==3)&&B.held!==k&&(!S.own||hyp(B.vx,B.vz)>9)&&(kt>.34&&ad<.5+3.6*(kt-.22)&&ad<2.5&&ky<2.15||!H.on&&!S.own&&hyp(B.vx,B.vz)<8&&kt>.9&&ad<2.5))return;
 const v=hyp(B.vx,B.vz),z=(abs(F_.z)>.3?sg(F_.z):sg(gs()))*(PW+rr(.55,1.9)),a=at2(z-B.z,e*(HX+.1)-B.x);if((HX-e*B.x)<.6||v<3&&HX-e*B.x<2){B.vx=-e*Math.max(2,v*.4);return}B.vx=Math.cos(a)*v;B.vz=Math.sin(a)*v;B.sw*=.2}
const frame=(b,e)=>{if(b.vx*e>0)b.vx*=-.35;b.vz*=1.1};
/* ---- the endings ---- */
const KEEP=(p,off)=>{const k=TM[1-p.t][0],s=B.z>k.z?-1:1;return cl(k.z+s*off,-PW+.35,PW-.35)};
const ENDS={gather:p=>[14,HX,.5,KEEP(p,.35)],save:p=>{const D=HX-abs(B.x);return D<11?[14.5,HX,.6,KEEP(p,.75)]:[19,HX,.75,KEEP(p,1.2)]},over:(p,hd)=>[hd?11:22,HX,PH+(hd?.75:1.5),gs()*2.4],
 across:p=>[19,HX-2.6,.25,-sg(B.z)*9],goal:p=>[13.5,HX,.32,-sg(B.z)*(PW-.42)],offside:p=>[12,HX,.4,gs()],post:p=>[24,HX+.06,.55,sg(B.z)*(PW+.05)],line:p=>[9.5,HX,1.72,H.lz||1.4],
 throw:p=>[23,HX-17,1.4,sg(B.z)*(HZ+3)],slip:p=>[7,HX,.12,KEEP(p,.3)],wall:p=>[27,HX,.9,KEEP(p,.35)]/* should it slip through, it is the keeper's */};
const ALLOW={goal:1,offside:1};
function fire(p,hit,hd,dead){const k=mo.e,d=S.dir[p.t],e=ENDS[k](p,hd),gx=d*e[1],a0=at2(e[3]-B.z,gx-B.x);if(!hd&&!dead&&abs(angD(a0,p.yaw))>1.35&&k!=='goal'){p.turn=a0;return false}
 const by=mo.by,go=()=>{const q=ENDS[k](p,hd);aim(q[0],d*q[1],q[2],q[3],0);H.fly={k,t:S.T,by:p};H.beat=ALLOW[k]?1:0;free_(p);S.rec=null;S.offs=null;S.stats.shot++;const on=/goal|save|gather|line|offside/.test(k);if(on)S.stats.on++;S.shot={p,t:S.T,on,z:q[3],y:q[2],D:hyp(d*HX-B.x,B.z)};S.hot=1;emit('shot',p.t);
  if(k==='slip'||k==='gather')H.on=0;if(k==='slip'){p.act={k:'fall',t:0,dur:2.3};p.stun=2}
  if(k==='line'){/* he stands on the line and heads it away */const o=man(1-p.t,by),t=S.bt;X.pathNew();let h=0;Object.assign(F_,{x:B.x,y:B.y,z:B.z,vx:B.vx,vy:B.vy,vz:B.vz,sw:0,lift:0});while(h<3&&F_.x*d<HX-.55){fly(F_,.01);h+=.01}o.x=mix(o.x,F_.x+d*.1,0);const near_=hyp(o.z-F_.z,o.x-F_.x)<1.3;if(near_){plan(o,'head','h',h,.42,()=>{busy=1;FB.launch(-d*rr(7,9),rr(5,7),sg(B.z)*rr(4,8));busy=0;free_(o);S.rec=null;S.shot=null;S.hot=1;emit('save',o.t);H.fly=null},{u:dirU(d>0?Math.PI:0,.5)});o.act.y=Math.max(0,F_.y-1.75);o.act.dur=h+.42;H.lineman=[o,F_.z,S.T+h]}else{busy=1;aim(10,d*HX,PH+.8,H.lz||1.4);busy=0;free_(p);H.fly={k:'over',t:S.T}}}
  if(k==='wall'){let n=0;for(const o of TM[1-p.t])if(o.wall&&!o.act&&hyp(o.x-B.x,o.z-B.z)<12){const v=hyp(B.vx,B.vz),f=hyp(o.x-B.x,o.z-B.z);plan(o,'block','f',Math.max(.05,(f-.4)/v),.4,glance(o,p),{u:[-B.vx/v,0,-B.vz/v]});o.act.of=p;n++}if(!n){busy=1;aim(24,d*HX,PH+1.2,gs()*2);busy=0;free_(p);H.fly={k:'over',t:S.T}}}
  H.st=3;t0=S.T};
 H.lane=hd?null:[gx,e[3],S.T+hit+.05];S.hot=Math.max(S.hot,.8);if(hd)plan(p,'head','h',hit,.42,go,{u:dirU(a0,-.1)});else if(dead)p.job={fn:go,pow:1,ang:a0,vy:.25};else kick(p,go,k==='slip'||k==='gather'?.7:k==='goal'?.35:1,hit,k==='goal'?p.yaw:a0,.15);return true}
/* what the man on the ball does while a moment is under way: true, he has begun it; false, he runs on; null, it is none of ours */
function decide(p,hit){const sb=SUB[H.s];if(sb&&H.see&&S.clk>sb.at+30&&!H.on&&!(mo&&mo.must)&&p.k&&abs(p.x)<44){/* somebody has stood at the line for half a minute: the next ball goes into touch */const e=p.z<0?-1:1,x=p.x+S.dir[p.t]*7,z=e*(HZ+4);if(abs(p.z)>9){const a=at2(z-p.z,x-p.x);if(abs(angD(a,p.yaw))<1.3){kick(p,()=>{aim(cl(hyp(x-B.x,z-B.z)*.75,11,20),x,.3,z);free_(p);S.rec=null;S.offs=null},.6,Math.max(hit,.2),a,.1);return true}p.turn=a;return false}}if(H.st===1&&mo&&mo.foul&&p.t!==mo.t){/* he runs on, and is brought down */const q=man(mo.t,mo.foul);const D=hyp(q.x-p.x,q.z-p.z);if(p.x*S.dir[p.t]>HX-20&&abs(p.z)<21)return null;/* not there: it would be a penalty */if(D<16)return false;const m=near(p.t,q.x,q.z,p,1)[0],E=m?hyp(m.x-p.x,m.z-p.z):0;if(E>4&&E<42&&hyp(m.x-q.x,m.z-q.z)<D-5)return doPass(p,{m,qx:m.x+m.vx*.5,qz:m.z+m.vz*.5,D:E,va:6,noOff:1},Math.max(hit,.2))}
 if(H.st===1&&mo&&(p.t===mo.t)===!!mo.foul){/* the other side has it and is about to lose it: a pass that finds the wrong man */const[m,D]=near(1-p.t,p.x+S.dir[p.t]*6,p.z,null,1);if(m&&D<24&&D>3&&(S.T-t0>4||mo.foul)&&p.x*S.dir[p.t]<34)return doPass(p,{m,qx:m.x+m.vx*.4,qz:m.z+m.vz*.4,D:hyp(m.x-p.x,m.z-p.z),va:5,noOff:1},Math.max(hit,.2));return null}
 if(!H.on||!mo||p.t!==mo.t)return H.on?false:null;const c=mo.c;if(i<c.length){const[n,f,r,hi,off]=c[i],m=who(i),w=W(p.t,f,r);if(m===p){i++;tI=S.T;return decide(p,hit)}const e=hyp(m.x-w[0],m.z-w[1]);const nx=hi&&c[i+1]?who(i+1):null,nw=nx&&W(p.t,c[i+1][1],c[i+1][2]);if((e>(hi?2.2:4)||nx&&hyp(nx.x-nw[0],nx.z-nw[1])>2.5)&&S.T-tI<(hi?8:5)){p.slow=1;return false}
  const D1=hyp(m.x-p.x,m.z-p.z),tl=cl(D1/13,.3,1.6);let qx=w[0],qz=w[1];const reach=m.vmax*.75*tl+1;if(e>reach){qx=m.x+(w[0]-m.x)*reach/e;qz=m.z+(w[1]-m.z)*reach/e}const D=hyp(qx-p.x,qz-p.z);if(D<2.5){tI=S.T-9;return false}
  const q=doPass(p,{m,qx:cl(qx,-HX+2,HX-2),qz:cl(qz,-HZ+1.5,HZ-1.5),D,va:f>36?4.6:D>16?7:5.4,loft:hi?1:0,cross:hi?1:0,noOff:1},Math.max(hit,hi?.28:.2));if(q){i++;tI=S.T;H.lane=[qx,qz,S.T+Math.max(hit,hi?.28:.2)+.05]}return q}
 return finish(p,hit,false)}
function finish(p,hit,hd){const k=mo.e,d=S.dir[p.t];if(ENDS[k])return fire(p,Math.max(hit,k==='goal'?.12:.24),hd);
 if(k==='fall'){S.own=null;S.last=p;p.act={k:'fall',t:0,dur:2.6};p.stun=2.4;B.vx*=.5;B.vz*=.5;X.pathNew();emit('foul',p.t);S.hot=.8;done(1);return true}
 if(k==='won'){if(hyp(HX-abs(p.x),p.z)>25||abs(p.z)>17)return false;/* near enough for a wall and a shot */const o=near(1-p.t,p.x,p.z,null,1)[0];if(hyp(o.x-p.x,o.z-p.z)>2.2&&S.T-tI<5)return false;foul(o,p);done(1);return true}
 if(k==='tackled'||k==='behind'){H.slide=H.slide||[man(1-p.t,mo.by),S.T];return false}return false}
let W_=null;const who=j=>{const c=mo.c[j];return c.m||(c.m=man(mo.t,c[0],c[1],c[2]))};
function receive(p,t,y){if(!H.on||!mo||p.t!==mo.t)return false;const last=i>=mo.c.length&&(!mo.corner||p===corner);if(last&&y>1.25&&ENDS[mo.e]){fire(p,t,true);p.act.y=Math.max(0,y-1.75);p.act.dur=t+.42;return true}
 if(last&&y<.9&&(mo.e==='goal'||mo.e==='offside'))return fire(p,Math.max(.09,t),false);if(y>1.5){/* heads it on to the next man */const j=i<mo.c.length?i:-1,m=j<0?near(p.t,p.x,p.z,p,1)[0]:who(j),w=j<0?[m.x,m.z]:W(p.t,mo.c[j][1],mo.c[j][2]);if(m===p)return false;plan(p,'head','h',t,.42,()=>{const D=hyp(w[0]-B.x,w[1]-B.z);busy=1;aim(cl(D*1.5,6,12),w[0],j<0?.3:1.55,w[1]);free_(p);S.rec=m;m.from=p;S.offs=S.psA=null;if(j>=0){i++;tI=S.T;const tt=R_[0];if(i>=mo.c.length&&ENDS[mo.e]&&!m.act){fire(m,tt,true);m.act.y=.1;m.act.dur=tt+.42}}},{u:dirU(at2(w[1]-p.z,w[0]-p.x),.1)});p.act.y=Math.max(0,y-1.75);p.act.dur=t+.42;return true}if(y>.98)return false;plan(p,'trap','f',t,.22,()=>{X.complete(p);X.take(p);p.think=.1;p.nt=S.bt+.35;FB.launch(p.vx*.8,0,p.vz*.8)},{u:X.inc()});return true}
/* restarts that belong to a moment */
function restart(tk,k,D,d,t){if(!mo||t!==mo.t)return false;if(mo.fk&&k==='free'){H.on=1;H.st=2;i=0;fire(tk,.3,false,1);return true}
 if(mo.corner&&k==='corner'){const[n,f,r]=mo.corner,w=W(t,f,r);corner=man(t,n);H.on=1;H.st=2;i=0;t0=tI=S.T;doPass(tk,{m:corner,qx:w[0],qz:w[1],D:34,loft:1,cross:1,noOff:1},.3,1);S.hot=.8;return true}return false}
/* ---- every step: where the men of the moment go ---- */
const go_=(p,x,z,u=.92)=>{if(!p||p.act&&p.act.b&&!p.act.done||p===S.own)return;p.tx=x;p.tz=z;p.sp=null;p.fine=0;p.run=0;p.urg=hyp(p.x-x,p.z-z)<2?.4:u;p.yawT=at2(B.z-p.z,B.x-p.x)};
/* in a moment the ball has its way. So that it does not have it through somebody's legs, whoever stands in the line takes a step out of it, from the time the boot is drawn back */
function lane(dt){const v=hyp(B.vx,B.vz),L=H.lane;let ux,uz,far;if(L&&S.T<L[2]&&S.own){const dx=L[0]-B.x,dz=L[1]-B.z,D=hyp(dx,dz)||1;ux=dx/D;uz=dz/D;far=Math.min(D,9)}else if((H.on||H.fly&&S.T-H.fly.t<1.2)&&!S.own&&!B.held&&v>5&&B.y<2){ux=B.vx/v;uz=B.vz/v;far=Math.min(9,v*.6)}else return;
 const side=S.own?S.own.t:S.last?S.last.t:-1;for(const p of P){if(p.t===side||p===S.rec||p===S.last&&S.bt-S.lastT<.5||!p.k||p.wall||p.act&&(p.act.b&&!p.act.done||p.act.k==='fall'||p.act.k==='slide'))continue;const x=p.x-B.x,z=p.z-B.z,a=x*ux+z*uz;if(a<.25||a>far)continue;const c=x*-uz+z*ux,w=.56-abs(c);if(w<=0)continue;const q=Math.min(w,dt*(a<4?3.6:2.4))*(c<0?-1:1);p.x+=-uz*q;p.z+=ux*q}}
function men(dt){const T=S.T;lane(dt);if(S.phase==='play'&&!S.own&&!H.on&&!B.held)for(const t of[0,1]){/* a slow ball that rolls past a keeper's boots is his */const k=TM[t][0],d=S.dir[t],v=hyp(B.vx,B.vz);if(k.act||k.stun>0||B.vx*d>-.3||v>9||B.y>.9||hyp(B.x-k.x,B.z-k.z)>1.05)continue;const mine=S.last&&S.last.t===t&&S.last!==k;plan(k,mine?'trap':'pick',mine?'f':'g',.05,.4,()=>mine?X.first(k):X.hold(k),{u:X.inc()})}
 if(H.card)card(dt);subs();const L=MOM[H.m];
 if(!mo){if(!L||S.clk<L.at||S.phase==='goal'||S.half===1&&L.at>2700)return;if(S.clk>L.at+(L.foul?330:110)&&!L.must){H.log.push([L.e||'foul',+(S.clk/60).toFixed(2),0]);H.m++;return}mo=L;for(const c of L.c||[])c.m=null;H.st=1;i=0;t0=T;corner=null;H.slide=null;H.fly=null}
 if(H.st===1&&S.phase!=='play'&&!mo.fk&&!mo.corner)t0+=dt;
 if(H.st!==3&&H.st&&T-t0>(mo.foul?170:75)&&!mo.must){H.on=0;done(0);return}
 if(mo.foul){const p=man(mo.t,mo.foul),o=S.own;if(S.phase!=='play'||!o)return;if(o.t===mo.t)return;const d=S.dir[mo.t];if(!o.k||p.x*d<-HX+18&&abs(p.z)<20.5)return;const D=hyp(p.x-o.x,p.z-o.z);go_(p,o.x+o.vx*.5,o.z+o.vz*.5,1);if(D<(T-t0>90?3:T-t0>40?2.3:1.6)&&!p.act){plan(p,D>1&&p.spd>3?'slide':'poke','',.2,.8,()=>{},{u:dirU(at2(o.z-p.z,o.x-p.x))});foul(p,o);S.dead.wait=Math.max(S.dead.wait,17);H.card={p,t:-3.5};done(1)}return}
 if(mo.fk||mo.corner){if(S.phase==='dead'&&S.dead.t===mo.t&&S.dead.k===(mo.fk?'free':'corner')){const D=S.dead,a=T-D.at;if(mo.fk&&D.taker.num!==mo.by&&!D.set){D.set=1;D.taker=man(mo.t,mo.by)}if(mo.corner){const[n,f,r]=mo.corner,p=man(mo.t,n),w=W(mo.t,f,r);if(a>D.wait-3)go_(p,w[0],w[1],.6);const o=man(1-mo.t,mo.by);H.lz=-sg(D.z)*1.4;go_(o,sg(D.x)*(HX-.55),H.lz,a>D.wait-8?.8:.4)}return}
  if(H.st===1){if(S.phase==='play'&&T-t0>25||S.phase==='dead'&&S.dead.t!==mo.t){done(0)}return}}
 if(H.st===1){const o=S.own;if(S.phase==='play'&&o&&o.t===mo.t&&B.held!==o&&o.k){H.st=2;H.on=1;i=0;t0=tI=T;for(const c of mo.c)c.m=null}else if(S.phase==='play'&&o&&B.held===o&&o.t===mo.t)o.hold=Math.max(o.hold,3);return}
 if(H.st===2){if(S.phase!=='play'||S.own&&S.own.t!==mo.t||T-t0>34){/* it went wrong: once more, from the next ball that is ours */H.on=0;H.st=1;H.slide=null;if((mo.tr=(mo.tr||0)+1)<4)t0=T;else if(!mo.must)done(0);else t0=T;return}
  S.offs=null;S.safe=T+1;if(mo.corner)go_(man(1-mo.t,mo.by),S.dir[mo.t]*(HX-.55),H.lz,.8);for(let j=i;j<Math.min(mo.c.length,i+2);j++){const m=who(j),c=mo.c[j],w=W(mo.t,c[1],c[2]);if(m!==S.rec&&m!==S.own)go_(m,w[0],w[1],j===i||mo.c[i][3]?.95:.75)}
  if(i>=mo.c.length&&S.rec&&!S.own&&mo.c.length&&S.rec===who(mo.c.length-1)&&B.y>2){const c=mo.c[mo.c.length-1]}
  const sl=H.slide,o=S.own;if(sl&&o&&!o.act?.dead){const p=sl[0],D=hyp(p.x-o.x,p.z-o.z);go_(p,o.x+o.vx*.45,o.z+o.vz*.45,1);if((D<1.7||T-sl[1]>5&&D<3)&&!p.act){const k=mo.e,u=dirU(at2(o.z-p.z,o.x-p.x));plan(p,'slide','',.22,.9,()=>{if(S.own!==o)return;const d=S.dir[p.t];o.stun=.8;o.act=null;S.own=null;S.last=p;S.lastT=S.kT=S.bt;S.kt=p.t;S.lock=p;S.lockT=S.T+.5;S.rec=null;S.psA=null;busy=1;if(k==='behind')aim(cl(HX-abs(B.x)+9,13,25),-d*(HX+1),1,sg(B.z)*cl(abs(B.z)+3,12,30));else FB.launch(d*rr(4,7),.6,rr(-4,4));busy=0;emit('save',p.t);S.hot=.8;H.fly={k,t:S.T};H.st=3;t0=S.T},{u})}}return}
 if(H.st===3){const f=H.fly;if(S.phase!=='play'||B.held||S.own||T-t0>4.5){const ok=!mo.must||S.score[1]===1;if(mo.e==='wall'||ok){H.beat=0;done(1)}else{H.beat=0;H.on=0;H.st=1;t0=T}}else if(T-t0>1.6&&!ALLOW[mo.e])H.on=0}}
/* the ball is over the line between the posts */
function goal(t){const f=H.fly;if(f&&f.k==='goal'&&t===1&&S.score[1]===0&&S.half===2){H.t72=S.clk;return true}if(f&&f.k==='offside'){const q=man(t,mo?mo.by:27);S.flag[S.dir[t]>0?0:1]=S.T;S.wh=S.T;S.stats.off++;H.beat=0;stop('free',1-t,S.dir[t]*(HX-7),cl(q.z,-18,18),rr(24,30));H.on=0;done(1);return false}
 H.leak++;H.why=[S.clk/60,mo&&mo.e,H.st,S.hit&&S.hit.k];const e=sg(B.x);stop('goalkick',S.dir[0]===e?1:0,e*(HX-5.2),5,20);return false}
/* a yellow card: he waits where he is, the referee comes up to him, takes it from the pocket and lifts it */
function card(dt){const c=H.card,r=S.refs[0],q=c.p,dx=r.x-q.x,dz=r.z-q.z,D=hyp(dx,dz)||1,end=()=>{r.act=null;r.yawT=r.go=null;H.card=null};c.t+=dt;c.a=(c.a||0)+dt;if(S.phase!=='dead'){end();return}
 if(c.a>1){r.go=[q.x+dx/D*1.5,q.z+dz/D*1.5];r.yawT=at2(-dz,-dx);S.dead.wait=Math.max(S.dead.wait,S.T-S.dead.at+3);if(!q.act&&S.dead.taker!==q){q.hold_=1;q.tx=q.x;q.tz=q.z;q.sp=0;q.yawT=at2(dz,dx)}}if(c.t<0)return;
 if(!c.on){if(D>2.2&&c.a<14){c.t=0;return}c.on=1;r.act={k:'card',t:0,dur:3};c.p.mood=0;H.cards=(H.cards||0)+1}r.act&&(r.act.t+=dt);if(c.t>1.1&&!c.r){c.r=1;q.ges={k:q.k%2?'call':'hips',t:0,dur:2.6}}if(c.t>3)end()}
/* ---- changes ---- */
const set=(p,q)=>{p.role=q[0];p.df=[q[1],q[2]];p.at=[q[3],q[4]]};function change(s){const p=TM[s.t].find(p=>p.k&&p.num===s.off);if(p){p.num=s.on;s.p=p}if(s.four)FOURK.forEach((k,j)=>set(TM[0][k],FOUR[j]));if(s.two)set(TM[0][5],['ST',.92,.3,.98,.24])}
function subs(){const s=SUB[H.s];if(!s||S.clk<s.at)return;if(!H.see){if(S.phase==='dead'||S.clk>s.at+90){change(s);H.s++}return}const D=S.dead;if(S.phase!=='dead'||D.k==='kickoff'||mo&&(mo.fk||mo.corner)){H.out=null;return}const p=TM[s.t].find(p=>p.k&&p.num===s.off);if(!p||D.taker===p)return;const z=37.4,x=s.t?-6:6;D.wait=Math.max(D.wait,S.T-D.at+4);p.tx=x;p.tz=z;p.sp=hyp(p.x-x,p.z-z)>3?3.4:1.5;p.fine=0;p.yawT=null;H.out=p;if(p.z>z-.9&&(!H.ready||H.ready()||(H.w8=(H.w8||0)+1)>500)){H.w8=0;change(s);H.s++;H.out=null}}
/* ---- before, between, after ---- */
const WP=P.map((p,k)=>{const j=p.k;return p.k?[13+((j*7)%5)*6.4,-20+((j*3)%7)*6.6]:[44,0]});let wt=0,wa=0;
function warm(dt){const T=S.T;if(H.in_){P.forEach((p,i)=>{const e=hyp(p.x,p.z-39);p.tx=p.z>33?(p.t?.8:-.8):(p.t?2:-2);p.tz=p.z>33||abs(p.x)<4?46+(i%11)*.8:35;p.sp=e>30?6:4.4;p.fine=0;p.yawT=null;p.ges=null});if(!B.held&&hyp(B.vx,B.vz)>0){fly(B,dt);X.pathNew()}return}for(const p of P){const g=p.t?-1:1/* their own people behind them */,[x,z]=WP[p.i];if(!p.k){p.tx=g*x+Math.sin(T*.6+p.i)*1.2;p.tz=z+Math.sin(T*.9+p.i)*2.2;p.sp=2.2;p.fine=1;p.yawT=g>0?Math.PI:0;continue}const u=(T+p.k*3.1+p.t*5)%27,a=p.k*2.4+p.t;let q=0;/* a run out and back, side by side with the next man, then a rest */if(u<5)q=1;else if(u<11)q=0;else if(u<14)q=.6;p.tx=g*(x+q*12);p.tz=z;p.sp=u<5?4.6:u<11?2.2:u<14?5.4:1.5;if(hyp(p.tx-p.x,p.tz-p.z)<.5&&u>14){p.sp=0;if(!p.ges&&X.gs()>.44)p.ges={k:['hips','talk','clap','wipe'][p.k%4],t:0,dur:2.4}}else if(p.ges)p.ges=null;if(hyp(p.tx-p.x,p.tz-p.z)>30)p.sp=5;p.yawT=null;if(p.act&&(p.act.t+=dt)>p.act.dur)p.act=null}
 // two pairs keep a ball going between them
 const a=TM[1][5],b=TM[1][6],g=-1;a.tx=g*22;a.tz=-8;b.tx=g*22;b.tz=6;for(const p of[a,b]){const o=p===a?b:a;p.sp=hyp(p.tx-p.x,p.tz-p.z)>.3?Math.min(4,hyp(p.tx-p.x,p.tz-p.z)*2):0;p.fine=1;p.yawT=at2(o.z-p.z,o.x-p.x);p.ges=null}fly(B,dt);X.pathNew();const to=wa?b:a;if(B.held||hyp(B.x-a.x,B.z)>16){B.held=null;B.x=a.x;B.z=a.z+.5;B.y=BR;B.vx=B.vy=B.vz=0;wa=0;wt=T+1}
 const d=hyp(B.x-to.x,B.z-to.z);if(d<1.1&&T>wt||T>wt+4){const o=to===a?b:a,dx=o.x-B.x,dz=o.z-(o===b?.45:-.45)-B.z,D=hyp(dx,dz)||1,v=roll(D,4)[0];if(D<20&&d<2){to.act={k:'kick',b:'f',t:.18,hit:.2,dur:.6,pow:.3,done:true,c:[B.x,B.y,B.z],u:[dx/D,0,dz/D],left:false};B.vx=dx/D*v;B.vz=dz/D*v;B.vy=0}wa=wa?0:1;wt=T+.8}}
function after(dt){const a=S.T-S.brk;for(const p of P){if(p.t){const x=-41-((p.k*5)%4)*2.1,z=-11+p.k*2.3;p.tx=a<9?S.dir[1]*0+p.x*.4+(-20)*.6:x;p.tz=a<9?p.k*1.2-6:z;p.urg=a<9?.8:.5;p.mood=a<9?1:(a+p.k*3)%16<9?1:0;p.yawT=p.spd<.8?Math.PI:null}else{const slow=a<14;p.mood=a<30?-1:0;p.tx=slow?p.x:30+((p.k*3)%4)*2.4;p.tz=slow?p.z:-12+p.k*2.4;p.urg=.15;p.yawT=p.spd<.6&&!slow?0:null;if(!slow&&a>40&&!p.ges&&p.spd<.5&&(a+p.k*2)%9<4)p.ges={k:'clap',t:0,dur:3.5}}}if(hyp(B.vx,B.vz)>0)fly(B,dt)}
const rest=dt=>{if(S.phase==='pre')warm(dt);else if(S.phase==='ft')after(dt)};
/* ---- the clock of the day, in seconds from three o'clock ---- */
const now=()=>S.phase==='pre'||S.phase==='ht'||S.phase==='ft'?H.sec:S.half===1?S.clk:K2+S.clk-2700;
const clean=()=>{P.forEach((p,j)=>{const q=D0[j];p.num=q[0];p.role=q[1];p.df=q[2];p.at=q[3];p.act=p.job=null;p.throw=p.stun=p.mood=0;p.ges=null;p.wall=0});mo=null;H.on=H.st=H.m=H.s=H.beat=H.in_=H.pace=0;H.fly=H.card=H.slide=H.out=H.lane=null;H.w8=0;S.refs[0].go=S.refs[0].yawT=null;for(const m of MOM)m.tr=0;S.cele=null;S.shot=null;S.own=null;S.rec=null;S.refs[0].act=null};
/* put the match where that moment of the day finds it */
function seek(sec,walk){H.sec=sec;S.hd=H;clean();FB.restart();if(sec<-50){S.phase='pre';S.dead=null;for(const p of P){const g=p.t?-1:1;if(walk){p.x=g;p.z=41+p.k;p.yaw=-1.571}else{p.x=g*WP[p.i][0];p.z=WP[p.i][1]}p.vx=p.vz=0}B.x=99;return}
 if(sec<60){if(walk)FB.enter();return}const sc=sec-K2>=M(71,40)-2700;const half=sec<FIRST_END?1:2;S.clk=half===1?sec:Math.max(2700,sec-K2+2700);if(half===2){if(sec>=K2)change({t:1,off:7,on:10});S.score=[0,sc?1:0];S.stats.goal=sc?1:0}
 // In first-half stoppage time 46:20 still belongs to the second half.
 while(MOM[H.m]&&MOM[H.m].at<Math.min(half===1?2700:1e9,S.clk-20))H.m++;if(!sc)while(H.m>0&&MOM.findIndex(m=>m.must)<H.m)H.m--;while(SUB[H.s]&&SUB[H.s].at<S.clk)change(SUB[H.s++]);
 if(half===2)S.dir=[1,-1];S.half=half;if(sec>=FIRST_END&&sec<K2){S.half=1;S.clk=2700;S.dir=[-1,1];S.phase='ht';S.brk=S.T;S.dead=null;for(const p of P){p.x=p.tx=rr(-1.2,1.2);p.z=p.tz=44+p.i*.9;p.vx=p.vz=0}return}
 if(sec>=END){S.phase='ft';S.clk=5700;S.brk=S.T-60;S.dead=null;after(.02);for(const p of P){p.x=p.tx;p.z=p.tz;p.vx=p.vz=0}return}
 // Let the players find their places. Keep the match clock at the
 // chosen instant. Previously these 6.4 seconds could put a substitute
 // on the pitch before the change was due, especially after fast play.
 const c=S.clk,rate=H.rate;X.kickoff(half===1?0:1,true);S.clk=c;S.dead.wait=.1;H.rate=0;
 try{for(let n=0;n<160;n++)FB.step(.04)}finally{H.rate=rate;S.clk=c}
}
function second(){change({t:1,off:7,on:10});S.half=2;S.clk=2700;S.add=0;S.dir=[1,-1];X.kickoff(1,!H.see)}
/* once a picture, before the simulation's step. see: is the pitch in sight? Out of sight the day goes on faster, as it does on the steps in the evening */
function tick(dt,see){H.see=see;const ph=S.phase;H.rate=1;
 if(ph==='pre'){/* nobody waits long for kick-off: ten seconds of the warm-up, then they jog in, and come out in two files */if(!see){H.pace=0;H.sec+=dt*(H.in_?60:30);if(H.sec>=0){H.in_=0;seek(0);H.rate=0}}
  else if(!H.in_){H.pace=H.pace||Math.max(40,(-480-H.sec)/10);H.sec+=dt*H.pace;if(H.sec>-480)H.in_=S.T}
  else{H.sec=Math.min(-60,H.sec+dt*30);if(P.every(p=>p.z>42)||S.T-H.in_>19){H.in_=0;clean();FB.restart();FB.enter();S.dead.wait=12;H.sec=-45;H.rate=0}}}
 else if(ph==='ht'){H.sec+=dt*(see?6:H.quick);if(H.sec>=K2){second();H.rate=0}}
 else if(ph==='ft')H.sec+=dt*(see?3:1);
 else if(S.dead&&S.dead.k==='kickoff'&&(S.clk===0||S.clk===2700)){H.rate=0}
 else{H.rate=see||H.st||H.card||S.phase==='goal'||S.clk>M(84)?1:H.quick;const n=MOM[H.m];if(H.rate>1&&n&&S.clk<n.at)H.rate=Math.min(H.rate,Math.max(1,(n.at-S.clk)/dt));if(mo&&mo.must&&S.clk>mo.must&&!S.score[1])H.rate=.2/* the clock waits a little for the one thing that must be on time */;H.sec=now()}
 S.stay=ph==='ft'}
/* how many are not in their seats. Below nought: not yet come, on both sides; above: gone home, on the losing side */
const empty=()=>S.phase==='pre'?-cl(-(H.sec+300)/4200,0,.62):S.phase==='ft'?cl((H.sec-END-60)/900,0,.93):0;
/* while he waits for the others he carries the ball to his own place and on towards the goal, not round in circles */
function lead(p){const c=mo&&mo.c[i-1],d=S.dir[p.t],w=c?W(p.t,c[1],c[2]):[p.x+d*9,p.z*.9],D=hyp(w[0]-p.x,w[1]-p.z);p.da=D>2.5?at2(w[1]-p.z,w[0]-p.x):at2(-p.z*.6,d*HX-p.x);p.ds=D>2.5?3.2:p.x*d>HX-8?.6:1.3;const g=angD(p.da,p.yaw);if(abs(g)>1.6)p.da=p.yaw+sg(g)*1.6}
Object.assign(H,{lead,decide,receive,guard,frame,men,goal,restart,rest,tick,seek,empty,change,now,MOM,SUB,
 off:t=>H.on&&(!mo||t!==mo.t||H.st===3&&!0),not:p=>H.on&&mo&&p.t===mo.t&&S.rec&&S.rec.t===p.t&&p!==S.rec,
 sh:1.9/* fewer shots of its own: the reports name those there were */,tk:(p,own)=>H.st===1&&mo&&!mo.foul&&own.t!==mo.t?.75:TU.tk,add:()=>S.half===1?FIRST_ADDED:300,/* the referee lets the last of it be played */wait:()=>S.half===2&&(!!mo||!!H.card||H.m<MOM.length)&&S.clk<5820,
 hour:()=>15+now()/3600});
return H})();};
