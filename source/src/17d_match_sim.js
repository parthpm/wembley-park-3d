/* ---------- the football: ball physics, two teams that keep their shape, press, pass, cross and shoot, and the laws around them ----------
   One rule holds it together: nothing moves the ball but a body. Every kick, header, first touch, tackle and save is planned a few tenths of
   a second ahead, for the moment the ball will be there, and the ball only changes course in the instant the boot, head or hands reach it.
   Pitch frame: x along the length (east), z across it (north), origin on the centre spot, metres. Nothing here draws anything. */
const FB=(()=>{
const HX=52.5,HZ=34,PW=3.66,PH=2.44,BR=.11,hyp=Math.hypot,cl=(x,a,b)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,ss=t=>{t=cl(t,0,1);return t*t*(3-2*t)};
let sd=20260516;const R=()=>{sd=(sd*48271)%2147483647;return sd/2147483647},rr=(a,b)=>a+(b-a)*R(),gs=()=>(R()+R()+R()-1.5)*.82;
const angD=(a,b)=>{let d=(a-b)%6.283185;if(d>3.14159)d-=6.283185;if(d<-3.14159)d+=6.283185;return d};
// role, shirt, [depth, width] without the ball, [depth, width] with it (depth 0 = back line, 1 = striker)
const TEAMS=[[['GK',1],['RB',24,.02,.78,.34,.92],['CB',29,0,.27,0,.36],['CB',23,0,-.27,0,-.36],['LB',3,.02,-.78,.40,-.95],['DM',25,.33,.2,.27,.16],['DM',8,.33,-.24,.46,-.26],['RW',41,.66,.8,.86,.90],['AM',10,.80,.06,.74,.12],['LW',49,.66,-.8,.88,-.86],['ST',20,1,0,1.04,0]],
 [['GK',25],['RB',27,.02,.78,.30,.38],['CB',3,0,.27,0,.44],['CB',24,0,-.27,0,-.30],['LB',33,.02,-.78,.12,-.80],['DM',16,.32,0,.25,.04],['CM',20,.56,.36,.70,.36],['CM',4,.56,-.36,.66,-.36],['RW',42,.70,.82,.92,.95],['LW',11,.70,-.82,.92,-.97],['ST',9,1,0,1.05,.02]]];
const S={P:[],refs:[],ball:{x:0,y:BR,z:0,vx:0,vy:0,vz:0,sw:0,lift:0,held:null,rx:0,rz:0},dir:[1,-1],score:[0,0],half:1,clk:0,add:0,T:0,phase:'pre',dead:null,own:null,last:null,lastT:0,rec:null,ph:[.5,.5],line:[-20,-20],lock:null,lockT:0,shot:null,hot:0,ev:null,bt:0,kT:-9,kt:0,safe:0,hit:null,nh:0,hb:[0,0,0],net:{x:0,y:0,z:0,s:0,t:9},bend:null,evs:[],off:[0,0],flag:[0,0],cele:null,spare:null,intensity:.2,wh:0,stats:{pass:0,ok:0,shot:0,on:0,goal:0,corner:0,throw:0,foul:0,off:0,gk:0}};
TEAMS.forEach((L,t)=>L.forEach((r,i)=>S.P.push({i:S.P.length,t,k:i,role:r[0],num:r[1],df:i?[r[2],r[3]]:[0,0],at:i?[r[4],r[5]]:[0,0],x:0,z:0,y:0,vx:0,vz:0,tx:0,tz:0,urg:0,yaw:0,spd:0,vmax:i?rr(8.1,9.2):7.6,act:null,stun:0,think:0,nt:0,w:0,sp:null,fine:0,job:null,tk:0,bar:0,ges:null,am:[0,0,0],ox:0,oz:0,nz:R()*99,run:0,runN:rr(1,6),mood:0,from:null,hold:0,left:R()<.25,carry:0,ph:R(),hurt:0})));
for(let i=0;i<3;i++)S.refs.push({k:i,x:i?0:4,z:i===1?35.2:i===2?-35.2:-6,vx:0,vz:0,yaw:0,spd:0,tx:0,tz:0,urg:0,vmax:7,ph:R(),flag:0,act:null,w:0,stun:0,mood:0,sp:null,fine:0});
const P=S.P,B=S.ball,team=t=>t?P.slice(11):P.slice(0,11),TM=[P.slice(0,11),P.slice(11)],emit=(type,side)=>{S.ev={type,t:S.T,side};S.evs.push(S.ev)};
/* ball: drag and swerve in the air, bounce with skid, slide then roll on wet-ish grass */
const RF=.6,RV=.13;function fly(b,h){const hs=hyp(b.vx,b.vz);if(b.y>BR+.004||b.vy>.3){const s=hyp(hs,b.vy),k=.0108*s;b.vx-=(b.vx*k+b.vz*b.sw)*h;b.vz-=(b.vz*k-b.vx*b.sw)*h;b.vy-=(9.81+b.vy*k-b.lift*hs)*h}else{b.y=BR;b.vy=0;if(hs>0){const f=Math.max(0,1-(RF+RV*hs)*h/hs);b.vx*=f;b.vz*=f}b.sw=b.lift=0}
 b.x+=b.vx*h;b.y+=b.vy*h;b.z+=b.vz*h;if(b.y<BR&&b.vy<0){b.y=BR;if(b.vy<-1){b.vy*=-.56;b.vx*=.80;b.vz*=.80;b.sw*=.4;b.lift*=.2}else b.vy=0}}
const roll=(D,v1)=>{let v=v1,t=0,x=0;while(x<D){const s=Math.min(1,D-x);t+=s/v;v+=(RF+RV*v)/v*s;x+=s}return[v,t]};
const T_={x:0,y:0,z:0,vx:0,vy:0,vz:0,sw:0,lift:0};
function loft(D,th,ye){let a=4,c=46,t=0;for(let k=0;k<13;k++){const v=(a+c)/2;T_.x=T_.z=0;T_.y=BR;T_.vx=v*Math.cos(th);T_.vy=v*Math.sin(th);T_.vz=T_.sw=0;T_.lift=.12;t=0;while(t<6){fly(T_,1/50);t+=1/50;if(T_.vy<0&&T_.y<=ye+.02)break}T_.x<D?a=v:c=v}return[(a+c)/2,t]}
const near=(t,x,z,skip,out)=>{let b=null,d=1e9;for(const p of TM[t]){if(p===skip||out&&p.k===0||p.stun>0)continue;const q=hyp(p.x-x,p.z-z);if(q<d){d=q;b=p}}return[b,d]};
/* the ball's way ahead is worked out once and shared. S.bt is the moment the ball is drawn at */
const PN=60,PATH=new Float32Array(4*(PN+1));let pathT=-1;function path(){if(S.bt-pathT<.08&&pathT>=0&&pathT<=S.bt)return;pathT=S.bt;Object.assign(T_,{x:B.x,y:B.y,z:B.z,vx:B.vx,vy:B.vy,vz:B.vz,sw:B.sw,lift:B.lift});for(let i=0;i<=PN;i++){PATH[i*4]=T_.x;PATH[i*4+1]=T_.y;PATH[i*4+2]=T_.z;PATH[i*4+3]=hyp(T_.vx,T_.vz);for(let k=0;k<4;k++)fly(T_,.02)}}
S.at=t=>{const o=S.bt;return ballAt(t)};const BA=[0,0,0,0];function ballAt(t){path();const q=Math.max(0,(t+S.bt-pathT)/.08),i=Math.min(PN-1,q|0),f=Math.min(1,q-i);for(let k=0;k<4;k++)BA[k]=mix(PATH[i*4+k],PATH[i*4+4+k],f);return BA}
/* where and when can this man first play the ball, and with what? [seconds, x, z, height] */
function eta(p,calm){path();const v=p.vmax*.80,rd=p.t===S.kt?.05:Math.max(0,S.kT+.40-S.bt),t0=S.bt-pathT;let best=null,bs=99;const gk=!p.k;
 for(let i=0;i<=PN;i++){const t=i*.08-t0;if(t<0)continue;if(t>bs)break;const x=PATH[i*4],y=PATH[i*4+1],z=PATH[i*4+2];if(Math.abs(z)>HZ+.3||Math.abs(x)>HX+.3){if(!best){const w=t+hyp(x-p.x,z-p.z)*.05;return[w+2,cl(x,-HX,HX),cl(z,-HZ,HZ),BR]}break}if(y>(gk?2.6:2.36))continue;
  const ex=x-p.x-p.vx*.2,ez=z-p.z-p.vz*.2,E=hyp(ex,ez),tn=E>1.2?Math.abs(angD(Math.atan2(ez,ex),p.yaw))*.13:0;if(E>.5+v*Math.max(0,t-rd-.10-tn))continue;
  const aw=gk?0:y<.45?0:y<.98?.55:y<1.5?.18:.06,c=calm?t*.35+E/5+aw:t+aw;if(c<bs){bs=c;best=[t,x,z,y]}else if(!calm)break}return best||[9,PATH[PN*4],PATH[PN*4+2],BR]}
function launch(vx,vy,vz,sw=0,lift=0){B.vx=vx;B.vy=vy;B.vz=vz;B.sw=sw;B.lift=lift;B.held=null;pathT=-1}
function free_(p){S.own=null;S.last=p;S.lastT=S.kT=S.bt;S.kt=p.t;S.lock=p;S.lockT=S.T+.6;p.job=null;pathT=-1}
const offLine=t=>{// how far forward an attacker of team t may stand, in his own attacking direction
 const d=S.dir[t];let a=-99,b=-99;for(const o of TM[1-t]){const x=o.x*d;if(x>a){b=a;a=x}else if(x>b)b=x}return Math.max(b,B.x*d,0)};
/* ---- a touch: when it will happen, what with, and what it does ---- */
const RSL=[1.2,-1,.6],RPK=[.62,-1,1.1],REACH={f:[.74,-1,.88],h:[.56,1.38,2.45],c:[.55,.80,1.62],g:[1.05,-1,2.9]};
// u: the way the ball will be pushed, so that the boot can be drawn on the right side of it
function plan(p,k,part,hit,dur,fn,o){const a=p.act={k,b:part,t:0,hit,dur:hit+dur,fn,done:false,c:[B.x,B.y,B.z],u:[1,0,0],left:p.left,...o};if(part!=='g'){a.left=side(p,hit)}return a}
const side=(p,hit)=>{const q=ballAt(hit),c=Math.cos(p.yaw),s=Math.sin(p.yaw),l=-(q[0]-p.x-p.vx*hit)*s+(q[2]-p.z-p.vz*hit)*c;return Math.abs(l)>.16?l>0:p.left?R()<.8:R()<.2};// l runs to his left
const dirU=(a,vy=0)=>{const l=1/hyp(1,vy);return[Math.cos(a)*l,vy*l,Math.sin(a)*l]};
// steer the body so the ball arrives at a comfortable distance in front of it
function meet(p,t,off=.44,ang=null){const q=ballAt(t);let a=ang;if(a==null){const D=hyp(q[0]-p.x,q[2]-p.z);a=D>1.1?Math.atan2(q[2]-p.z,q[0]-p.x):p.yaw}p.tx=q[0]-Math.cos(a)*off;p.tz=q[2]-Math.sin(a)*off;p.fine=1;p.run=0;const D=hyp(p.tx-p.x,p.tz-p.z);p.sp=cl(D/Math.max(.10,t-.04)*1.04,.35,p.vmax);return D}
function miss(skip){for(const p of P){const a=p.act;if(p!==skip&&a&&a.b&&a.of!==skip&&!a.done&&a.k!=='dive'){a.done=true;a.miss=1}}}
function kick(p,fn,pow,hit,ang,vy=0){plan(p,'kick','f',hit,.40+pow*.25,fn,{pow,u:dirU(ang,vy),ang})}
/* ---- decisions on the ball ---- */
function pressure(p){return near(1-p.t,p.x,p.z)[1]}
function passes(p,min=5,max=44){const d=S.dir[p.t];let best=null;const lim=offLine(p.t);
 for(const m of TM[p.t]){if(m===p||m.stun>0)continue;const D0=hyp(m.x-p.x,m.z-p.z),tl=cl(D0/14,.3,1.8);let qx=m.x+m.vx*tl*.8,qz=m.z+m.vz*tl*.8;if(m.run>0)qx+=d*4;qx=cl(qx,-HX+3,HX-3);qz=cl(qz,-HZ+1.6,HZ-1.6);const dx=qx-p.x,dz=qz-p.z,D=hyp(dx,dz);if(D<min||D>max)continue;const va=D<11?4.6:6.2,[v0,t]=roll(D,va);let mg=99,op=99;
  for(const o of TM[1-p.t]){const ox=o.x-p.x+o.vx*.2,oz=o.z-p.z+o.vz*.2,u=(ox*dx+oz*dz)/(D*D);op=Math.min(op,hyp(o.x+o.vx*.5-qx,o.z+o.vz*.5-qz));if(u<.02||u>1.06)continue;mg=Math.min(mg,Math.abs(ox*dz-oz*dx)/D-.70-Math.max(0,t*u*.92-.38)*4.4)}
  const pr=(qx-p.x)*d,turnA=Math.abs(angD(Math.atan2(dz,dx),p.yaw)),hotz=qx*d>30&&Math.abs(qz)<15?TU.hz:qx*d>14&&Math.abs(qz)>17?TU.wg:0;let s=Math.min(op,8)*.46+pr*TU.pg+hotz-Math.abs(D-15)*.03-Math.max(0,turnA-1.3)*.7+R()*1.0;if(m.x*d>lim+.3)s-=R()<.97?9:0;if(m===p.from)s-=.4;if(m.k===0)s-=1.6+(p.x*d>-15?3:0);if(p.x*d<-34&&Math.abs(p.z)<18&&Math.abs(qz)<16&&m.k)s-=1.2;if(op<1.6)s-=1.3;
  if(mg>TU.mg)s+=1.2+Math.min(mg,2.5)*.35;else{const sl=s-TU.ld-Math.max(0,28-D)*.09;s=D>19&&op>5?sl:-9;if(s>-9){if(!best||s>best.s)best={s,m,qx,qz,D,loft:1};continue}}
  if(!best||s>best.s)best={s,m,qx,qz,D,va,mg}}return best}
/* returns false when he must turn first */
function doPass(p,b,hit=.26,dead){const a0=Math.atan2(b.qz-p.z,b.qx-p.x);if(!dead&&Math.abs(angD(a0,p.yaw))>1.5){p.turn=a0;return false}
 const th=b.loft?b.cross?rr(.30,.42):rr(.50,.62):0,go=()=>{const dx=b.qx-B.x,dz=b.qz-B.z,D=hyp(dx,dz),e=(.012+.0010*D+(pressure(p)<1.8?.018:0))*TU.pe*(Math.abs(b.qz)>21&&!b.cross?TU.wd:1),a=Math.atan2(dz,dx)+gs()*e;if(b.loft){const[v]=loft(D,th,b.cross?1.7:.6),vv=v*(1+gs()*.03),sw=b.cross?(p.z>0?1:-1)*S.dir[p.t]*.28:gs()*.10,a2=a+sw*D/v*.55;launch(Math.cos(a2)*Math.cos(th)*vv,Math.sin(th)*vv,Math.sin(a2)*Math.cos(th)*vv,-sw,.12)}else{const[v]=roll(D,b.va||5.5),vv=v*(1+gs()*.04);launch(Math.cos(a)*vv,R()<.16&&D>14?rr(.4,1.3):0,Math.sin(a)*vv)}
  free_(p);S.rec=b.m;b.m.from=p;S.recT=S.T;S.stats.pass++;S.byT[p.t]++;S.psA=p;S.offs=null;const d=S.dir[p.t],lim=S.offL??offLine(p.t);if(!b.noOff&&b.m.x*d>Math.max(lim,0)+.25)S.offs=b.m;S.offX=b.m.x;S.offZ=b.m.z;b.m.run=0;blocks(p,b.cross&&!dead?.5:.12)};
 const pow=b.loft?.75:cl(b.D/40,.12,.6);if(dead)p.job={fn:go,pow,ang:a0,vy:b.loft?.5:0};else kick(p,go,pow,hit,a0,b.loft?.5:0);return true}
function shoot(p,part='f',hit=.28,dead){const d=S.dir[p.t],gx=d*HX,hd=part==='h',a0=Math.atan2(-B.z*.9,gx-B.x);if(!hd&&!dead&&Math.abs(angD(a0,p.yaw))>1.3){p.turn=a0;return false}const D0=hyp(gx-B.x,B.z),sideFar=B.z>0?-1:1,ez=(R()<.62?sideFar:-sideFar)*rr(1.5,3.9),ey=R()<.55?rr(.15,.8):rr(.9,2.5),pr=pressure(p),n1=gs(),n2=gs(),n3=gs(),n4=R();
 const go=()=>{const D=hyp(gx-B.x,B.z),er=(.15+D*.0085+(pr<1.6?.05:0))*(hd?1.5:1)*TU.se,v=hd?rr(11,16):cl(22+9*n4-Math.max(0,12-D)*.5,17,31),z=ez+n1*er*D*.95,y=Math.max(.12,ey+n2*er*D*.8),dx=gx-B.x,dz=z-B.z,L=hyp(dx,dz),t=L/(v*(1-.0055*L)),sw=hd?0:n3*.25,vy=(y-B.y+4.6*t*t)/t;const a=Math.atan2(dz,dx)-sw*t*.5;launch(Math.cos(a)*v,vy,Math.sin(a)*v,sw,0);free_(p);S.rec=null;S.offs=null;S.stats.shot++;const on=Math.abs(z)<PW&&y<PH;if(on)S.stats.on++;S.shot={p,t:S.T,on,z,y,D};S.hot=1;emit('shot',p.t);if(!TM[1-p.t].some(o=>o.act&&o.act.of===p&&!o.act.done))blocks(p,TU.bs)};
 S.hot=Math.max(S.hot,.8);if(hd)plan(p,'head','h',hit,.42,go,{u:dirU(a0,-.2)});else if(dead)p.job={fn:go,pow:1,ang:a0,vy:.25};else{kick(p,go,1,hit,a0,.2);brace(p,Math.atan2(ez+n1*(.15+D0*.0085+(pr<1.6?.05:0))*TU.se*D0*.95-B.z,gx-B.x)-n3*.25*.4,24,hit)}return true}
function boot(p,part='f',hit=.26,dead){const d=S.dir[p.t],hd=part==='h';let a=(d>0?0:Math.PI)+rr(-.7,.7)*(R()<.4?1.6:1);if(p.x*d<-HX+14&&R()<TU.bh)a=Math.atan2(Math.sign(p.z||1)*rr(.3,1),-d);/* close to his own line: behind for a corner */else if(Math.abs(p.z)>10&&R()<TU.out)a=Math.atan2(Math.sign(p.z)*rr(.8,1.6),d*rr(.3,1));/* safety first: into the stand */if(!hd&&!dead&&Math.abs(angD(a,p.yaw))>1.5)a=p.yaw+Math.sign(angD(a,p.yaw))*1.2;const go=()=>{const v=hd?rr(9,14):rr(19,27),th=hd?rr(.4,.8):rr(.5,.85);launch(Math.cos(a)*Math.cos(th)*v,Math.sin(th)*v,Math.sin(a)*Math.cos(th)*v,gs()*.2,.1);free_(p);S.rec=null;S.offs=null};hd?plan(p,'head','h',hit,.42,go,{u:dirU(a,.6)}):dead?p.job={fn:go,pow:1,ang:a,vy:.6}:kick(p,go,.95,hit,a,.6);return true}
const glance=(o,k)=>()=>{const v=hyp(B.vx,B.vz),D_=S.dir[k.t],by=B.x*D_>HX-24&&R()<TU.bl,/* near the goal line a hard ball glances on off the leg, and is gone behind */a=by?Math.atan2((Math.abs(B.z)>PW+3?Math.sign(B.vz)*rr(.1,.8):(R()<.5?-1:1)*rr(.35,1.2)),D_):Math.atan2(B.vz,B.vx)+Math.PI+gs()*2.2,w=v*(by?rr(.5,.75):rr(.18,.4));launch(Math.cos(a)*w,rr(.3,3.5),Math.sin(a)*w);S.last=o;S.lastT=S.kT=S.bt;S.kt=o.t;S.lock=o;S.lockT=S.T+.5;S.rec=null;if(S.shot)S.hot=Math.max(S.hot,.8);S.shot=null};
// a man who sees the shot coming throws a leg in its way while the other still draws his back
function brace(p,a,v,hit){const q0=ballAt(hit),ux=Math.cos(a),uz=Math.sin(a);let b=null,bf=5.5;for(const o of TM[1-p.t]){if(!o.k||o.act||o.stun>0)continue;const ox=o.x+o.vx*hit-q0[0],oz=o.z+o.vz*hit-q0[2],f=ox*ux+oz*uz;if(f>.7&&f<bf&&Math.abs(oz*ux-ox*uz)<.95){b=o;bf=f}}const o=b;if(!o||R()>TU.bs)return;plan(o,'block','f',hit+Math.max(.02,bf-.42)/v,.4,glance(o,p),{u:[-ux,0,-uz]});o.act.of=p;}
// opponents close to the line of a hard ball stick out a leg in time, or do not
function blocks(k,pr){const v=hyp(B.vx,B.vz);if(v<9)return;const ux=B.vx/v,uz=B.vz/v;for(const o of TM[1-k.t]){if(!o.k||o.act||o.stun>0)continue;const ox=o.x+o.vx*.25-B.x,oz=o.z+o.vz*.25-B.z,f=ox*ux+oz*uz,l=Math.abs(oz*ux-ox*uz),tc=f/v;if(f<1.3||tc<(pr>.4?.11:.2)||tc>.8||l>(pr>.4?.85:.62))continue;const q=ballAt(tc);if(q[1]>(pr>.4?1.1:.9)||R()>pr+(l<.28?.4:0))continue;
  plan(o,'block','f',tc,.4,glance(o,k),{u:[-ux,0,-uz]});return}}
function drib(p){// carry the ball into the emptiest sensible direction
 const d=S.dir[p.t];let b=-99,ba=0,bs=0;const tight=p.spd>2.5?1.0:1.7;for(let i=-9;i<=9;i++){const a=(d>0?0:Math.PI)+i*.33,cx=Math.cos(a),cz=Math.sin(a);let sp=14;for(const o of TM[1-p.t]){const ox=o.x+o.vx*.4-p.x,oz=o.z+o.vz*.4-p.z,f=ox*cx+oz*cz,l=Math.abs(oz*cx-ox*cz);if(f>-1&&f<14&&l<1.6+f*.28)sp=Math.min(sp,Math.max(0,f))}const ex=p.x+cx*7,ez=p.z+cz*7,ta=Math.abs(angD(a,p.yaw));let s=sp*.16+cx*d*1.0-ta*.35-Math.max(0,ta-tight)*3;if(Math.abs(ez)>HZ-1.5)s-=3;if(ex*d>HX-1.5)s-=3;if(ex*d>25)s-=Math.abs(ez)*.03;if(s>b){b=s;ba=a;bs=sp}}p.da=ba;p.ds=cl(1.1+bs*.40,1.6,bs>12?6.8:5.2);if(p.k<4&&p.x*d<-8&&bs>7)p.ds=Math.min(p.ds,2.6);if(p.slow)p.ds=Math.min(p.ds,1.7);return bs}
/* what next, at the touch that is coming up? */
function decide(p,hit){const d=S.dir[p.t],x=p.x*d,pr=pressure(p),dg=hyp(HX-x,p.z);let sh=-9;
 if(dg<32&&x<HX-2){let bl=0;const gx=d*HX;for(const o of TM[1-p.t]){if(!o.k)continue;const ox=o.x-p.x,oz=o.z-p.z,L=hyp(gx-p.x,-p.z),u=(ox*(gx-p.x)-oz*p.z)/L;if(u>0&&u<L&&Math.abs(oz*(gx-p.x)+ox*p.z)/L<.7+u*.08)bl++}const an=Math.atan2(PW*2*(HX-x),(HX-x)**2+p.z*p.z-PW*PW),A=an<0?3:an;sh=A*9.5-bl*TU.bp+(dg<17?.9:0)+R()*1.5+(dg>21?-.6:0)}
 if(Math.abs(p.z)>15.5&&x>26){let n=0;for(const m of TM[p.t])if(m!==p&&m.x*d>TU.cx&&Math.abs(m.z)<14)n++;if(n&&(pr<4||R()<.45)&&R()<TU.cr+n*.1){const c=TM[p.t].filter(m=>m!==p&&m.x*d>TU.cx&&Math.abs(m.z)<14),m=c[R()*c.length|0],far=-Math.sign(p.z);S.hot=Math.max(S.hot,.7);return doPass(p,{m,qx:d*(HX-rr(5,10)),qz:far*rr(-3,5.5),D:hyp(d*(HX-8)-p.x,p.z),loft:1,cross:1,noOff:p.x*d>=m.x*d},Math.max(hit,.28))}}
 if(pr<2.2&&x<18&&Math.abs(p.z)>HZ-12&&R()<TU.fk)return boot(p,'f',Math.max(hit,.26));
 const b=passes(p),sp=drib(p),dv=.8+sp*.15+(x>22&&Math.abs(p.z)>10?.8:0)+(pr<2?-1.4:0)+R()*.6;
 if(sh>TU.sh&&sh>(b?b.s-TU.sb:0))return shoot(p,'f',Math.max(hit,.26));
 if(b&&(b.s>dv&&(b.s>2.0||pr<3)||p.carry>3.6&&b.s>.4||pr<1.7&&b.s>.8))return doPass(p,b,Math.max(hit,b.loft?.28:.20));
 if(pr<1.9&&x<-24&&(!b||b.s<.6))return boot(p,'f',Math.max(hit,.26));
 return false}
// the dials: how readily he shoots, how often a challenge wins the ball or is a foul, how wide a gap a pass needs, how true passes and shots are
const TU={sh:.75,sb:7,tk:.15,fl:.1,mg:.7,pe:.38,se:1.35,out:.8,pg:.078,hz:4,cr:.8,ld:4.2,wd:1.3,fk:.18,bl:.8,bh:.6,ps:.6,bp:.15,bs:.85,cx:30,wg:3.5};
/* the man on the ball. He never holds it on a string: he pushes it on, runs after it, and each time he reaches it he plays it again */
function push(p){// the touch itself: send the ball to where his next step will find it
 const ta=angD(p.da,p.yaw);let ds=p.ds;if(Math.abs(ta)>.9)ds=Math.min(ds,1.9);const c=Math.cos(p.da),s=Math.sin(p.da),tau=ds<1.8?rr(.62,.95):ds<3.5?rr(.55,.72):rr(.52,.66),mx=p.x+(p.vx*.35+c*ds*.65)*tau+c*.46,mz=p.z+(p.vz*.35+s*ds*.65)*tau+s*.46,dx=cl(mx,-HX+.4,HX-.4)-B.x,dz=cl(mz,-HZ+.4,HZ-.4)-B.z,D=hyp(dx,dz)||.01,v=D/tau+.5*(RF+RV*D/tau)*tau;B.sw=B.lift=0;launch(dx/D*v,0,dz/D*v);p.nt=S.bt+tau;S.lastT=S.bt;p.taps=(p.taps||0)+1}
function onBall(p,dt){p.carry+=dt;p.yawT=null;const D=hyp(B.x-p.x,B.z-p.z);
 if(p.job){const j=p.job,off=j.pow>.7?.42:.44;p.tx=B.x-Math.cos(j.ang)*off;p.tz=B.z-Math.sin(j.ang)*off;p.fine=1;p.yawT=j.ang;const e=hyp(p.tx-p.x,p.tz-p.z),V=j.pow>.7?4.6:2.6;p.sp=V;if(!p.act&&(e<.12||e/Math.max(1,p.spd)<=.28)){kick(p,j.fn,j.pow,e<.12?.24:.28,j.ang,j.vy);p.act.dead=1}else if(p.act)p.sp=Math.max(1,e/Math.max(.05,p.act.hit-p.act.t));p.stk=(p.stk||0)+dt;if(p.stk>6){p.job=null;p.nt=S.bt+.1}return}p.stk=0;
 const a=p.act;if(a&&a.b&&!a.done){meet(p,Math.max(0,a.hit-a.t),.44,a.ang!=null&&Math.abs(angD(a.ang,p.yaw))<1?mix(p.yaw,p.yaw+angD(a.ang,p.yaw),.6):null);p.yawT=a.ang??p.da;return}
 if(D>2.6){S.own=null;S.last=p;pathT=-1;return}
 const tn=p.nt-S.bt;p.yawT=p.da;if(tn>.27){meet(p,tn,.44,p.da);return}
 // the next touch is near: what will it be?
 p.turn=null;const pr=pressure(p),hit=cl(tn,.15,.27);if(p.carry>p.think||pr<1.5){p.slow=R()<.4;if(decide(p,hit)){meet(p,p.act.hit);return}}
 drib(p);if(p.turn!=null){p.da=p.turn;p.ds=1.7;p.think=0}
 if(B.y>.3){p.nt=S.bt+.12;return}
 plan(p,'tap','f',hit,.16,()=>push(p),{u:dirU(p.da)});meet(p,hit)}
/* ---- stoppages ---- */
function stop(k,t,x,z,wait){S.dead={k,t,x,z,at:S.T,wait,taker:null,ready:0,moved:0};S.phase='dead';S.own=null;S.rec=null;S.shot=null;S.offs=null;for(const p of P){p.run=0;p.job=null;p.throw=0;if(p.act&&p.act.k!=='dive'&&p.act.k!=='slide'&&p.act.k!=='fall')p.act=null}
 const D=S.dead,tm=TM[t];if(k==='goalkick')D.taker=tm[0];else if(k==='throw')D.taker=tm.filter(p=>['RB','LB','RW','LW','DM'].includes(p.role)).sort((a,b)=>hyp(a.x-x,a.z-z)-hyp(b.x-x,b.z-z))[0];else if(k==='corner')D.taker=tm[[8,6][t]].z*z>0?tm[[8,6][t]]:tm[[9,9][t]];else if(k==='kickoff')D.taker=tm[10];else D.taker=k==='free'&&x*S.dir[t]>18?tm[[8,6][t]]:near(t,x,z,null,x*S.dir[t]>-30)[0]}
function goalFor(t,own){S.score[t]++;S.stats.goal++;emit('goal',t);S.hot=1;const sc=own?near(t,B.x,B.z,null,1)[0]:(S.shot&&S.shot.p.t===t?S.shot.p:S.last&&S.last.t===t&&S.last.k?S.last:near(t,B.x,B.z,null,1)[0]);S.shot=null;S.cele={t,p:sc,at:S.T,cx:S.dir[t]*(HX-2.5),cz:(sc.z>0?1:-1)*(HZ-3),slide:R()<.5};S.phase='goal';S.own=null;S.rec=null;for(const p of P){p.job=null;if(p.act&&p.act.k!=='dive')p.act=null}}
function outOfPlay(){const x=B.x,z=B.z,lt=S.last?S.last.t:0,t=1-lt;if(Math.abs(z)>HZ+BR){S.stats.throw++;stop('throw',t,cl(x,-HX+.5,HX-.5),Math.sign(z)*(HZ+.25),rr(11,23));S.wh=0;return}
 const e=Math.sign(x),df=S.dir[0]===e?1:0; // team defending this end
 if(lt===df){S.stats.corner++;stop('corner',1-df,e*(HX-.3),Math.sign(z||1)*(HZ-.3),rr(28,42));emit('corner',1-df);S.hot=Math.max(S.hot,.55)}else{S.stats.gk++;stop('goalkick',df,e*(HX-5.2),Math.sign(z||1)*rr(3,8),rr(20,33))}}
function foul(o,v){S.stats.foul++;v.act={k:'fall',t:0,dur:2.6};v.stun=2.4;S.own=null;B.vx*=.3;B.vz*=.3;pathT=-1;S.wh=S.T;emit('foul',v.t);stop('free',v.t,v.x,v.z,rr(22,40))}
/* ---- goalkeeper ---- */
function hold(p){B.held=p;p.hold=0;S.own=p;S.last=p;S.lastT=S.bt;S.shot=null;S.rec=null;S.offs=null;const c=Math.cos(p.yaw),s=Math.sin(p.yaw),x=B.x-p.x,z=B.z-p.z;S.hb=[x*c+z*s,B.y,-x*s+z*c];B.vx=B.vy=B.vz=0;pathT=-1}
function keeper(p,dt){const d=S.dir[p.t],gx=-d*HX,bx=B.x-gx,D=hyp(bx,B.z);p.sp=null;p.fine=0;p.want=0;
 if(B.held===p){if(p.act&&p.act.k==='dive'){p.tx=p.x;p.tz=p.z;return}p.tx=gx+d*cl(9+p.hold,8,14);p.tz=p.z*.9;p.urg=p.hold<1?.1:.3;p.yawT=d>0?0:Math.PI;p.hold+=dt;const b=p.hold>3&&!p.act?passes(p,12,54):null;if(p.hold>3&&!p.act&&(b&&(b.s>2.6||p.hold>5.5)||p.hold>7)){const long=!b||R()<.3;if(long){const m=TM[p.t][10],a=Math.atan2(m.z*.6-p.z,d*50);// drop it, then through the ball
     plan(p,'punt','f',.52,.6,()=>{const th=.72,D=rr(46,58),[v]=loft(D,th,1.5);launch(Math.cos(a)*Math.cos(th)*v,Math.sin(th)*v,Math.sin(a)*Math.cos(th)*v,0,.12);free_(p);S.rec=null},{pow:1,left:p.left,u:dirU(a,.8),ang:a});p.yawT=a}
    else{const a=Math.atan2(b.qz-p.z,b.qx-p.x),far=b.D>22;if(Math.abs(angD(a,p.yaw))<1.2)plan(p,far?'over':'roll','g',.5,.5,()=>{const dx=b.qx-B.x,dz=b.qz-B.z,L=hyp(dx,dz);if(far){const[w]=loft(L,.45,.5);launch(dx/L*Math.cos(.45)*w,Math.sin(.45)*w,dz/L*Math.cos(.45)*w)}else{const[v]=roll(L,5);launch(dx/L*v,-.2,dz/L*v)}free_(p);S.rec=b.m;b.m.from=p;S.stats.pass++;S.byT[p.t]++;S.psA=p},{u:dirU(a),left:false});p.yawT=a}}else if(p.act)p.yawT=Math.atan2(p.act.u[2],p.act.u[0]);return}
 // narrow the angle; hold a deeper line when the ball is far away
 const out=cl(1.2+D*.10,1.4,cl(D*.32,2,15)),a=Math.atan2(B.z*.92,Math.abs(bx)+1);let tx=gx+d*Math.cos(a)*out,tz=Math.sin(a)*out*(D<30?1:.6);p.urg=D<32?.55:.25;p.set=D<34?1:0;p.yawT=Math.atan2(B.z-p.z,B.x-p.x);
 const v=hyp(B.vx,B.vy,B.vz),mine=S.last&&S.last.t===p.t&&S.last!==p&&S.last.k&&S.psA===S.last;
 if(p.act&&p.act.b&&!p.act.done){if(p.act.k!=='dive'){meet(p,Math.max(0,p.act.hit-p.act.t),p.act.off??.40);p.yawT=Math.atan2(B.z-p.z,B.x-p.x)}return}
 if(!S.own&&!p.act&&B.vx*d<-4&&v>8){// something is coming at the goal: where will it pass him?
  path();const t0=S.bt-pathT;let h=null;for(let i=0;i<34;i++){const X=PATH[i*4];if((X-p.x)*d<.42){h=[i*.08-t0,0,0];if(i){const q=(p.x+d*.42-X)/((PATH[i*4-4]-X)||1);h=[(i-q)*.08-t0,mix(PATH[i*4+1],PATH[i*4-3],q),mix(PATH[i*4+2],PATH[i*4-2],q)]}break}}
  if(h&&h[0]>.05&&Math.abs(h[2])<PW+1.2&&h[1]<PH+.5){const[tc,y,z]=h,dz=z-p.z,ad=Math.abs(dz),rt=S.bt-S.kT;tz=z;tx=p.x;p.urg=1;p.fine=1;p.sp=cl(ad/Math.max(.1,tc),0,3.4);
   if(rt>.17&&tc<.60&&(ad>.62||tc<.34)){if(ad<.62&&y<2.35){// straight at him
      plan(p,'catch','g',tc,.5,()=>{const sh=S.shot;if(sh&&sh.on||v>14){emit('save',p.t);S.stats.save++;S.hot=Math.max(S.hot,.75)}if(v<21||R()<.55)hold(p);else parry(p,d,Math.sign(dz)||1)},{u:[d,0,0],off:.42});p.tz=z;p.tx=p.x;p.fine=1;return}
     if(ad<3.3&&(Math.abs(z)<PW+.35&&y<PH+.25)){const can=1.05+4.6*Math.max(0,tc-.03),q=ad<can?.93-Math.max(0,v-17)*.018-ad*.10-(y>1.8?.12:0):0,ok=R()<q,sg=Math.sign(dz),tg=ok?ad:Math.max(.5,Math.min(ad-.62,can)),hz=sg*Math.max(.22,Math.min(tg,2.9)-1.12);
      plan(p,'dive','g',Math.max(.10,tc),1.35,()=>{if(!ok){return}emit('save',p.t);S.stats.save++;S.hot=1;if(v<17&&R()<TU.ps*.7||v<11)hold(p);else parry(p,d,sg)},{dz:sg*tg,dy:ok?y:cl(y-.3,.2,2.2),hz,side:sg*d,sx:p.x,sz:p.z,ok,u:[d,0,0]});return}}
   p.tx=tx;p.tz=tz;return}}
 // come for loose balls, crosses and through balls when he gets there first
 if(!S.own&&!p.act&&B.x*-d>HX-22&&Math.abs(B.z)<24&&!(S.shot&&v>9)){const e=eta(p);let o=9;for(const q of TM[1-p.t])o=Math.min(o,eta(q)[0]);const box=e[0]<9&&e[1]*-d>HX-15.6&&Math.abs(e[2])<19.4;if(box&&(e[0]<o-.2||v<4&&e[0]<o)){p.want=1;S.gk=p;meet(p,e[0],.42);p.yawT=Math.atan2(B.z-p.z,B.x-p.x);if(e[0]<.36){if(mine)plan(p,'trap','f',Math.max(.1,e[0]),.3,()=>first(p),{u:inc()});else plan(p,e[3]<.75?'pick':'catch','g',Math.max(.1,e[0]),.6,()=>hold(p),{u:inc(),off:.42})}return}}
 p.tx=tx;p.tz=tz}
const inc=()=>{const v=hyp(B.vx,B.vz);return v>.6?[-B.vx/v,.15,-B.vz/v]:[0,1,0]};
function parry(p,d,sg){const w=rr(5,10),up=B.y>1.5,rd=R()<.5;launch(up||rd?-d*rr(3,7):d*rr(1,6),up?rr(3.5,5.5):rr(.8,3),sg*w);S.last=p;S.lastT=S.kT=S.bt;S.kt=p.t;S.lock=p;S.lockT=S.T+1;S.shot=null;S.rec=null}
/* ---- shape: who stands where ---- */
/* waiting is not standing: a man strolls a few steps, turns, shows himself, points, talks to the next man */
const GES=['point','hips','clap','talk','call','wipe'];
function amble(p,dt,k){const a=p.am;a[2]-=dt;if(a[2]<0){a[2]=rr(2.2,5.5);const w=R()*6.283,r=rr(.9,2.6)*k;a[0]=Math.cos(w)*r;a[1]=Math.sin(w)*r;if(!p.ges&&R()<.30)p.ges={k:GES[R()*GES.length|0],t:0,dur:rr(1.6,3.4)}}p.tx=(p.bx??p.tx)+a[0];p.tz=(p.bz??p.tz)+a[1];if(p.k===0){p.tx=mix(p.tx,p.bx??p.tx,.3)}const e=hyp(p.tx-p.x,p.tz-p.z);p.sp=e>16?3.4:e>8?2.5:e>3?1.6:e>.35?1.0+(p.i%5)*.07:0;p.fine=0}
function shape(dt){const T=S.T,own=S.own,inPoss=own?own.t:S.last?S.last.t:-1;
 for(const t of[0,1]){const w=S.phase==='dead'&&S.dead?S.dead.t:inPoss,g=w===t?1:0;S.ph[t]+=(g-S.ph[t])*(1-Math.exp(-dt*(g?.75:1.15)))}
 for(const t of[0,1]){const d=S.dir[t],bx=B.x*d,ph=S.ph[t],o=TM[1-t],Ld=cl(bx*.60-17,-38.5,1),La=cl(bx*.74-17,-35,9),want=mix(Ld,La,ph);S.line[t]+=cl(want-S.line[t],-5.2*dt,3.6*dt);const L=S.line[t],dep=mix(cl(24+(bx+30)*.12,20,30),39,ph),W=mix(21,30.5,ph),sh=B.z*mix(.40,.10,ph),lim=offLine(t);S.off[t]=lim;
  // attackers who make a run behind the line
  for(const p of TM[t]){if(!p.k)continue;p.runN-=dt;if(p.run>0)p.run-=dt;if(p.runN<0){p.runN=rr(3,9);if(own&&own.t===t&&own!==p&&p.at[0]>.6&&bx>-22)p.run=rr(1.4,2.6)}}
  for(const p of TM[t]){if(!p.k){keeper(p,dt);continue}const sx=mix(p.df[0],p.at[0],ph),sz=mix(p.df[1],p.at[1],ph);let x=L+sx*dep+Math.sin(T*.23+p.nz)*1.4,z=sz*W+sh+Math.sin(T*.19+p.nz*3)*1.7;
   if(ph>.5){// offer an angle to the man on the ball
    if(own&&own.t===t&&own!==p){const ox=p.x-own.x,oz=p.z-own.z,D=hyp(ox,oz);if(D<17&&D>1){const k=(D<8?8:11)/D*.45;x=mix(x,own.x*d+ox*d*(1+k)*.9,.28);z=mix(z,own.z+oz*(1+k)*.9,.28)}}
    const wide=Math.abs(sz)>.7;if(bx>27&&p.at[0]>.7){// arrive in the box
     const slot=p.role==='ST'?[HX-6.5,-Math.sign(B.z)*1.5]:wide?(B.z*sz>0?null:[HX-7,Math.sign(sz)*5.5]):[HX-13,Math.sign(sz||.5)*3];if(slot&&Math.abs(B.z)>9){x=mix(x,slot[0],.8);z=mix(z,slot[1],.8)}}
    if(p.run>0)x=Math.max(p.x*d+7,x+7);x=Math.min(x,p.run>0&&!own?HX-4:lim-.5)}
   else{// goal side of the nearest runner in your zone, tighter near your own goal
    let bo=null,bd=9;for(const q of o){if(!q.k)continue;const D=hyp(q.x*d-x,q.z-z)+(q===own?6:0);if(D<bd){bd=D;bo=q}}if(bo){const near_=cl((-12-bx)/22,0,1),k=(1-bd/9)*mix(.38,.8,near_),gx=-HX-bo.x*d,gz=-bo.z,G=hyp(gx,gz)||1,off=mix(2.6,1.1,near_);let mx=bo.x*d+gx/G*off;if(p.df[0]<.1)mx=Math.max(mx,L-3);x=mix(x,mx,k);z=mix(z,bo.z+gz/G*off,k)}}
   p.tx=d*cl(x,-HX+2,HX-2);p.tz=cl(z,-HZ+1,HZ-1);p.bx=p.tx;p.bz=p.tz;const e=hyp(p.tx-p.x,p.tz-p.z),bd=hyp(B.x-p.x,B.z-p.z),slow=S.phase==='dead';// real players walk or stand most of the time: a man far from the ball lets his place drift a few metres before he moves, then strolls or jogs back to it
   if(p.go){if(e<.8)p.go=0}else if(e>(slow?3.4:bd>32?4.2:bd>18?2.9:1.7)*(.8+.5*Math.abs(Math.sin(p.nz))))p.go=1;p.urg=p.run>0?1:e<5?.10:e<(bd>30?11:7)?.22:e<16?.46:.76;if(slow)p.urg=Math.min(p.urg,e>12?.42:.14);if(!p.go&&!(p.run>0)){p.tx=p.x;p.tz=p.z;p.urg=0}if(!slow&&ph<.5&&e>5&&(p.x*d-x)>5&&bx<p.x*d+6){p.tx=d*cl(x,-HX+2,HX-2);p.tz=cl(z,-HZ+1,HZ-1);p.urg=Math.max(p.urg,e>10?.74:.50)}p.yawT=null;p.sp=null;p.fine=0;if(slow)amble(p,dt,1)}}}
/* a loose ball: the man it is meant for and, if he can really get there, one of the others */
function chase(dt){const own=S.own;if(!own){if(B.held)return;const c=[null,null];for(const t of[0,1]){let b=null,be=9.9;for(const p of TM[t]){if(!p.k||p.stun>0||p===S.lock&&S.T<S.lockT||S.T<p.bar||p.act&&p.act.k==='fall')continue;const calm=p===S.rec&&pressure(p)>5,e=eta(p,calm);p.e=e;const s=e[0]-(p===S.rec?.8:0)-(p===S.ch[t]?.25:0);if(s<be){be=s;b=p}}c[t]=b;S.ch[t]=b}
  const gk=[0,1].map(t=>TM[t][0].want?TM[t][0]:null);
  for(const t of[0,1]){const b=c[t],o=c[1-t];if(!b||gk[t])continue;const e=b.e,late=o&&o.e[0]<e[0]-.22&&e[3]<1.5||gk[1-t]&&e[0]>.2;b.want=1;b.run=0;
   if(S.offs===b&&hyp(B.x-b.x,B.z-b.z)<1.3){S.offs=null;S.stats.off++;S.flag[S.offX>0?0:1]=S.T;S.wh=S.T;stop('free',1-t,S.offX,cl(S.offZ,-HZ+1,HZ-1),rr(20,32));return}
   if(b.act&&b.act.b&&!b.act.done){meet(b,Math.max(0,b.act.hit-b.act.t),b.act.k==='head'?.16:b.act.k==='chest'?.24:.44);b.yawT=b.act.ang??Math.atan2(B.z-b.z,B.x-b.x);continue}
   if(late){// second to it: close the winner down from the goal side instead of running into him
    const gx=-S.dir[t]*HX-e[1],gz=-e[2]*.8,G=hyp(gx,gz)||1;b.tx=o.e[1]+gx/G*2.1;b.tz=o.e[2]+gz/G*2.1;b.sp=null;b.fine=0;b.urg=hyp(b.tx-b.x,b.tz-b.z)>4?.8:.5;b.yawT=Math.atan2(B.z-b.z,B.x-b.x);continue}
   const hd=e[3]>1.5,ch=!hd&&e[3]>.98;meet(b,e[0],hd?.16:ch?.24:.44);if(b!==S.rec)b.sp=Math.min(b.vmax,Math.max(b.sp,e[0]>.8?4.5:0));b.yawT=hyp(B.x-b.x,B.z-b.z)<12||b.spd<2?Math.atan2(B.z-b.z,B.x-b.x):null;
   if(!b.act&&e[0]<=(hd?.40:.28))receive(b,Math.max(.09,e[0]),e[3])}return}
 if(!own.k){return}const t=1-own.t,d=S.dir[t],bx=B.x*d,L=TM[t].filter(p=>p.k&&p.stun<=0&&S.T>p.bar);if(!L.length)return;// one presses, one covers; how hard depends on where the ball is
 const sc=p=>hyp(p.x-own.x-own.vx*.4,p.z-own.z-own.vz*.4)+(p.x*d>bx+1?4:0)-(p===S.pr?1.6:0)+(p.df[0]===0&&bx>-22?4:0);L.sort((a,b)=>sc(a)-sc(b));const p=L[0],c=L[1];S.pr=p;if(own.job)return;const gx=-d*HX-own.x,gz=-own.z*.8,G=hyp(gx,gz)||1,far=hyp(p.x-own.x,p.z-own.z),hard=bx<-4||S.T%47<12,gap=hard?(far<3.5?1.15:1.5):3.8;
 p.run=0;if(!(p.act&&p.act.b&&!p.act.done)){p.sp=null;p.fine=0;p.tx=own.x+own.vx*.35+gx/G*gap;p.tz=own.z+own.vz*.35+gz/G*gap;p.urg=far>7?(hard?.95:.6):far>2.6?.72:.5;p.yawT=Math.atan2(B.z-p.z,B.x-p.x)}else{meet(p,Math.max(0,p.act.hit-p.act.t),p.act.k==='slide'?.9:.55);p.yawT=Math.atan2(B.z-p.z,B.x-p.x)}if(c&&bx<14&&!c.act){const k=.55;c.tx=mix(c.tx,own.x+gx/G*6,k);c.tz=mix(c.tz,own.z+gz/G*6,k);c.urg=Math.max(c.urg,.5)}
 // challenge: only when his foot can be at the ball in time. It is won cleanly, he is beaten, or it is a foul; whoever loses it is out of it for a while
 const q=ballAt(.24),bd=hyp(p.x+p.vx*.2-q[0],p.z+p.vz*.2-q[2]);if(bd<1.0&&!p.act&&S.T>p.tk&&S.T>S.safe){p.tk=S.T+rr(.8,1.9);const inBox=p.x*d<-HX+17&&Math.abs(p.z)<20.5,r=R(),u=dirU(Math.atan2(q[2]-p.z,q[0]-p.x));
  if(r<TU.tk){const sl=p.spd>3.6&&R()<.3;plan(p,sl?'slide':'poke','f',.24,sl?.9:.3,()=>{if(S.own!==own)return;own.stun=.55;own.bar=own.tk=S.T+2.4;own.act=null;own.job=null;S.safe=S.T+1.7;S.stats.tkl++;if(sl||R()<.35){S.own=null;let a=Math.atan2(q[2]-p.z,q[0]-p.x)+gs()*.8,v=rr(4,8);if(Math.abs(q[2])>HZ-13&&R()<TU.out+.2){a=Math.atan2(Math.sign(q[2])*1.2,Math.cos(a));v=rr(8,13)}else if(q[0]*d<-HX+12&&R()<TU.out){a=Math.atan2(Math.sin(a),-d*1.4);v=rr(8,13)}launch(Math.cos(a)*v,rr(0,1),Math.sin(a)*v);S.last=p;S.lastT=S.kT=S.bt;S.kt=p.t;S.lock=p;S.lockT=S.T+.5;S.rec=null;S.psA=null}else first(p)},{u});}
  else if(r<TU.tk+TU.fl&&!inBox)plan(p,'poke','',.22,.4,()=>{if(S.own===own&&S.phase==='play')foul(p,own)},{u});
  else if(r<TU.tk+TU.fl+.18){plan(p,'poke','',.22,.4,()=>{p.stun=rr(.4,.8)},{u,miss:1})}}}
/* the ball comes to him: kill it, play it first time, chest it or head it */
function receive(p,t,y){const d=S.dir[p.t],x=p.x*d,dg=hyp(HX-x,p.z),mine=S.last&&S.last.t===p.t,pr=pressure(p);
 if(y>1.5){const go=()=>{const m=near(p.t,p.x+d*6,p.z+gs()*8,p,1)[0],ex=m.x-B.x,ez=m.z-B.z,L=hyp(ex,ez)||1,w=cl(L*.7,4,10);launch(ex/L*w,rr(1,3),ez/L*w);free_(p);S.rec=m;m.from=p;S.offs=null;S.psA=null};
  if(x>HX-14&&Math.abs(p.z)<11&&R()<.8)shoot(p,'h',t);else if(x<-HX+24||R()<.25)boot(p,'h',t);else plan(p,'head','h',t,.42,go,{u:dirU(d>0?0:Math.PI,.2)});p.act.y=Math.max(0,y-1.75);p.act.dur=t+.42;return}
 if(y>.98){plan(p,'chest','c',t,.4,()=>{const v=hyp(B.vx,B.vz)||1;complete(p);S.own=p;S.last=p;S.lastT=S.bt;S.rec=null;S.shot=null;p.carry=0;p.think=rr(.5,1.2);const c=Math.cos(p.yaw),s=Math.sin(p.yaw),w=.9;launch(p.vx*.8+c*w,.3,p.vz*.8+s*w);const tf=Math.sqrt(2*(B.y-.13)/9.81)+.06;p.nt=S.bt+tf+.12;drib(p)},{u:[-Math.cos(p.yaw),0,-Math.sin(p.yaw)]});return}
 if(dg<16&&x<HX-1.5&&Math.abs(p.z)<13&&R()<.8&&shoot(p,'f',Math.max(t,.16)))return;
 if(x<-34&&pr<4&&!mine&&R()<.5&&boot(p,'f',Math.max(t,.16)))return;
 if(mine&&t>.14&&y<.3&&R()<(pr<3?.34:.12)){const b=passes(p,5,26);if(b&&b.s>2.6&&!b.loft&&doPass(p,b,t)){p.act.one=1;return}}
 plan(p,'trap','f',t,.22,()=>first(p),{u:inc()})}
// was that a pass that arrived?
function complete(p){if(S.psA){if(S.psA.t===p.t&&S.psA!==p){S.stats.ok++}S.psA=null}}
function first(p){complete(p);take(p);push(p)}
function take(p){const was=S.last;S.own=p;S.last=p;S.lastT=S.bt;S.rec=null;S.shot=null;S.offs=null;S.kT=S.bt;S.kt=p.t;p.carry=0;p.job=null;const pr=pressure(p);if(was&&was.t!==p.t){S.safe=Math.max(S.safe,S.T+1.4);was.bar=Math.max(was.bar,S.T+1.3)}else S.safe=Math.max(S.safe,S.T+.5);p.think=(pr<2.5?rr(.2,.7):pr<7?rr(.9,2.4):rr(1.6,4.2))*TM_;p.slow=pr>8&&R()<.6;p.run=0;p.nt=S.bt;drib(p)}
const TM_=1;
/* the ball meets a leg nobody planned to put there */
function bump(){const v=hyp(B.vx,B.vy,B.vz);if(v<2||B.y>1.75)return;for(const p of P){if(p===S.last&&S.bt-S.lastT<.5||p===S.rec||p===S.own||p.act&&(p.act.b&&!p.act.done||p.act.k==='dive'))continue;const dx=B.x-p.x,dz=B.z-p.z,D=hyp(dx,dz);if(D>.25||dx*B.vx+dz*B.vz>0)continue;const nx=dx/(D||1),nz=dz/(D||1),vn=B.vx*nx+B.vz*nz;launch((B.vx-1.25*vn*nx)*.55,B.vy*.4,(B.vz-1.25*vn*nz)*.55);S.last=p;S.lastT=S.kT=S.bt;S.kt=p.t;if(S.psA&&S.psA.t!==p.t)S.psA=null;S.rec=null;S.shot=null;return}}
/* ---- stoppage choreography ---- */
function deadStep(dt){const D=S.dead,k=D.k,t=D.t,d=S.dir[t],tk=D.taker,age=S.T-D.at;shape(dt);
 const put=(p,x,z,sp)=>{p.bx=x;p.bz=z;const c=k==='corner'?.55:.5;p.tx=x+p.am[0]*c;p.tz=z+p.am[1]*c;const e=hyp(p.tx-p.x,p.tz-p.z);p.sp=e>9?sp:e>3?Math.min(sp,2.4):e>.3?1.25:0;p.fine=0};
 if(k==='kickoff'){for(const p of P){const q=S.dir[p.t],mine=p.t===t;let x=q*Math.min(-1.6,p.k?mix(-36,-2.2,p.df[0]):-HX+4),z=(p.df[1])*26;if(!mine&&hyp(x,z)<11){const a=Math.atan2(z||.1,x);x=Math.cos(a)*11.4;z=Math.sin(a)*11.4}put(p,x,z,3.2);if(p.tx*q>-.5)p.tx=-.5*q;if(!mine&&hyp(p.tx,p.tz)<9.4){const r=9.5/hyp(p.tx,p.tz);p.tx*=r;p.tz*=r}p.yawT=p.spd<.6?Math.atan2(-p.z,-p.x):null}const m=TM[t][8];put(m,-d*8,4,3)}
 if(k==='corner'){const e=Math.sign(D.x),s=Math.sign(D.z);let i=0,j=0;const go=age>D.wait-2.5,A=[[5,-1],[6.5,2.5],[8,-4],[10,1],[4.5,4.5],[16,-3],[19,6]],Z=[[1.2,s*3.2],[4.8,s*3.4],[5.5,0],[5.5,-3],[6.8,s*1.6],[8.5,-1.4],[9.5,2.6],[13,0],[11,-5]];for(const p of TM[t]){if(!p.k||p===tk)continue;if(p.role==='LB'||p.role==='RB'){put(p,e*(p.role==='RB'?8:16),p.role==='RB'?6:-6,3);continue}const a=A[i++%7],w=go?1.6:0;put(p,e*(HX-a[0]-3.5+Math.min(3.5,Math.max(0,age-D.wait+2.5)*1.7)),a[1]*s,3.2);if(go)p.sp=Math.max(p.sp,2.2)}for(const p of TM[1-t]){if(!p.k){put(p,e*(HX-1),-s*.4,2.5);continue}if(p.role==='ST'){put(p,e*14,0,2.5);continue}const a=Z[j++%9];put(p,e*(HX-a[0]),a[1],3.2);p.yawT=p.spd<1?Math.atan2(D.z-p.z,D.x-p.x):null}}
 if(k==='goalkick'){const o=TM[t];put(o[2],-d*(HX-7),13,2.4);put(o[3],-d*(HX-7),-13,2.4);for(const p of TM[1-t])if(p.tx*-d>HX-19&&Math.abs(p.tz)<21)p.tx=-d*(HX-19)}
 if(k==='free'){const gd=hyp(d*HX-D.x,D.z);D.direct=gd<27&&Math.abs(D.z)<19;let w=0;for(const p of TM[1-t]){if(!p.k)continue;const r=hyp(p.tx-D.x,p.tz-D.z);if(D.direct&&w<4&&['CB','ST','DM','AM','CM'].includes(p.role)){const a=Math.atan2(-D.z,d*HX-D.x),j=age<D.wait-3?p.am[0]*.35:0;p.tx=D.x+Math.cos(a)*9.2-Math.sin(a)*((w-1.5)*.62+j);p.tz=D.z+Math.sin(a)*9.2+Math.cos(a)*((w-1.5)*.62+j);p.sp=hyp(p.tx-p.x,p.tz-p.z)>5?3.2:1.4;p.fine=1;p.yawT=a+Math.PI;p.wall=1;w++}else if(r<9.4){p.tx=D.x+(p.tx-D.x)/(r||1)*9.8;p.tz=D.z+(p.tz-D.z)/(r||1)*9.8}}}
 // the ball: retrieved, set down, or in the thrower's hands
 const thr=k==='throw';if(!D.moved&&age>(k==='kickoff'?0:Math.min(2.2,D.wait*.4))&&(hyp(B.vx,B.vz)<1.2||age>2.2)){if(hyp(B.x-D.x,B.z-D.z)>3)S.spare={x:B.x,y:B.y,z:B.z,vx:B.vx,vz:B.vz,t:S.T};B.held=null;B.x=D.x;B.z=D.z;B.y=BR;B.vx=B.vy=B.vz=B.sw=0;D.moved=1;pathT=-1}
 if(tk){tk.ges=null;const dirA=k==='corner'?Math.atan2(-D.z*.6,-Math.sign(D.x)*8):thr?(D.z>0?-1.57:1.57)+d*.5*(D.z>0?1:-1):k==='kickoff'?(d>0?Math.PI:0):Math.atan2(-D.z*.4,d*HX-D.x),near_=age<Math.min(D.wait-4.5,9),back=thr?.32:k==='kickoff'?.8:near_?.6:k==='goalkick'?4.2:D.direct?3.8:k==='corner'?3.2:1.8;// he sets the ball down, looks up, and steps back for his run
  tk.tx=D.x-Math.cos(dirA)*back;tk.tz=D.z-Math.sin(dirA)*back;const e=hyp(tk.tx-tk.x,tk.tz-tk.z);tk.sp=e>12?4.2:e>4?2.6:e>.12?1.25:0;tk.fine=1;tk.yawT=e<5?dirA:null;if(thr&&D.moved&&B.held!==tk&&hyp(tk.x-D.x,tk.z-D.z)<.9&&!tk.act){// bend for it
    if(e<.4)plan(tk,'pick','g',.35,.35,()=>{hold(tk);S.own=null;S.phase='dead';tk.throw=1},{u:[0,1,0]})}
  let set=true;if(k==='kickoff')for(const p of P)if(hyp(p.bx-p.x,p.bz-p.z)>4.5)set=false;
  if(D.moved&&!tk.act&&age>D.wait&&e<.45&&(!thr||B.held===tk)&&(set||age>D.wait+22)){S.phase='play';S.dead=null;S.own=tk;S.inn=k==='throw';S.last=tk;S.lastT=S.bt;tk.think=9;tk.carry=0;tk.nt=S.bt+9;S.safe=S.T+2;S.offL=k==='throw'||k==='goalkick'||k==='corner'?99:null;for(const p of P)p.ges=null;
   if(k==='kickoff'){emit('kickoff',t);S.wh=S.T;const m=TM[t][8];doPass(tk,{m,qx:m.x,qz:m.z,D:hyp(m.x-tk.x,m.z-tk.z),noOff:1},.26,1)}
   else if(k==='corner'){const c=TM[t].filter(p=>p!==tk&&Math.abs(p.x)>HX-14),m=c[R()*c.length|0]||TM[t][10];doPass(tk,{m,qx:Math.sign(D.x)*(HX-rr(4.5,8.5)),qz:-Math.sign(D.z)*rr(-3,4),D:34,loft:1,cross:1,noOff:1},.3,1);S.hot=Math.max(S.hot,.75)}
   else if(k==='throw'){const b=passes(tk,4,19)||{m:near(t,tk.x,tk.z,tk)[0]};const m=b.m,a=Math.atan2(m.z-tk.z,m.x-tk.x);plan(tk,'throwin','g',.55,.42,()=>{tk.throw=0;const dx=m.x+m.vx*.5-B.x,dz=m.z+m.vz*.5-B.z,D=hyp(dx,dz)||1,t_=Math.max(.45,D/11);launch(dx/t_,4.9*t_-1.6/t_,dz/t_);free_(tk);S.rec=m;m.from=tk;S.offs=null;S.psA=null},{u:dirU(a,.2),ang:a});tk.yawT=a}
   else if(D.direct)shoot(tk,'f',.3,1);else{const b=passes(tk,5,k==='goalkick'?30:46);if(k==='goalkick'&&(R()<.35||!b)){const m=TM[t][R()<.6?10:7];doPass(tk,{m,qx:d*rr(4,14),qz:cl(m.z,-20,20),D:62,loft:1,noOff:1},.3,1)}else if(b)doPass(tk,b,.26,1);else boot(tk,'f',.3,1)}
   S.offL=null}}}
function goalStep(dt){const c=S.cele,a=S.T-c.at,p0=c.p;for(const p of P){if(p.t===c.t){if(p===p0){p.tx=c.cx;p.tz=c.cz;p.urg=a<4.5?.86:.15;p.mood=a<9?2:0;if(c.slide&&a>2.2&&!c.done&&hyp(p.x-c.cx,p.z-c.cz)<7&&p.spd>4){c.done=1;p.act={k:'knees',t:0,dur:2.6}}if(hyp(p.x-c.cx,p.z-c.cz)<2)p.urg=0}else if(p.k){const r=1.1+(p.k%3)*.55,g=p.k*2.4;p.tx=p0.x+Math.cos(g)*r;p.tz=p0.z+Math.sin(g)*r;p.urg=a<.8?.3:a<12?.8:.3;p.mood=a<11?1:0;p.yawT=hyp(p.x-p0.x,p.z-p0.z)<4?Math.atan2(p0.z-p.z,p0.x-p.x):null}else{p.mood=a<9?1:0;p.urg=.2}}else{p.mood=-1;p.tx=mix(p.x,S.dir[p.t]*(p.k?mix(-30,-2,p.df[0]):-HX+4),.5);p.tz=p.df[1]*24;p.urg=a<2.5?.02:.22;p.yawT=null;if(a>2.5)amble(p,dt,1.3)}p.sp=null;p.fine=0}
 if(a>46){for(const p of P)p.mood=0;S.cele=null;stop('kickoff',1-c.t,0,0,9)}}
/* ---- bodies: a runner has momentum. He can only turn as fast as his speed allows, so to go back he brakes, plants and pushes off again ---- */
const SPD=[1.45,3.3,5.4];function move(p,dt){if(p.stun>0)p.stun-=dt;const dx=p.tx-p.x,dz=p.tz-p.z,D=hyp(dx,dz),a=p.act,u=p.urg;let v=p.sp!=null?p.sp:u<.2?SPD[0]*(D>.9?1:.4):u<.45?mix(SPD[0],SPD[1],(u-.2)/.25):u<.7?mix(SPD[1],SPD[2],(u-.45)/.25):mix(SPD[2],p.vmax,(u-.7)/.3);if(D<(p.fine?.03:.35))v=0;v=Math.min(v,p.fine?D*7+.05:Math.sqrt(2*3.6*D)+.1);if(p.stun>0)v=Math.min(v,.9);
 if(a){if(a.k==='dive'){p.vx*=.9;p.vz=0;p.x+=p.vx*dt;p.spd=0;p.w=0;return}if(a.k==='fall'||a.k==='slide'&&a.t>.08||a.k==='knees'){const f=Math.exp(-dt*(a.k==='fall'?3:1.7));p.vx*=f;p.vz*=f;p.x+=p.vx*dt;p.z+=p.vz*dt;p.spd=hyp(p.vx,p.vz)*.2;p.w=0;return}}
 const air=a&&a.k==='head'&&a.t>a.hit-.24&&a.t<a.hit+.22,md=D>.05?Math.atan2(dz,dx):p.yaw,df=Math.abs(angD(md,p.yaw)),side_=p.k===0?3.4:2.5;if(v>side_&&df>.65)v=Math.min(v,df>1.35?side_:mix(5.2,side_,(df-.65)/.7));
 const wx=D>.01?dx/D*v:0,wz=D>.01?dz/D*v:0,ex=wx-p.vx,ez=wz-p.vz,E=hyp(ex,ez),sp0=hyp(p.vx,p.vz),ac=air?.6*dt:(sp0>5?4.4:6.0)*dt*(v<sp0?1.3:1);if(E>ac){p.vx+=ex/E*ac;p.vz+=ez/E*ac}else{p.vx=wx;p.vz=wz}
 p.x+=p.vx*dt;p.z+=p.vz*dt;const s=p.spd=hyp(p.vx,p.vz);let want;const mv=s>.5?Math.atan2(p.vz,p.vx):md,lb=Math.atan2(B.z-p.z,B.x-p.x);if(s>3.4||v>side_&&s>1.2)want=v>1?md:mv;else if(p.yawT!=null)want=p.yawT;else want=s>2.2?mv+cl(angD(lb,mv),-.7,.7):s>.7&&S.phase!=='play'?mv+cl(angD(lb,mv),-.5,.5):lb;
 if(a&&!a.done&&a.b==='f'&&a.ang!=null&&s<3.4)want=a.ang;const wm=cl(5.4/(s+.75)+.35,1.0,4.9),g=angD(want,p.yaw),tw=cl(g*(S.phase==='play'?6:3.5),-wm,wm);p.w+=cl(tw-p.w,-dt*30,dt*30);p.w=cl(p.w,-wm,wm);if(Math.abs(g)<.02&&Math.abs(p.w)<.1)p.w=0;p.yaw+=p.w*dt}
function apart(dt){for(let i=0;i<22;i++)for(let j=i+1;j<22;j++){const a=P[i],b=P[j],dx=b.x-a.x,dz=b.z-a.z,D=dx*dx+dz*dz,m=S.phase==='goal'?.55:a.t===b.t?1.1:.66;if(D<m*m&&D>1e-5&&!(a.act&&a.act.k==='dive')&&!(b.act&&b.act.k==='dive')){const q=Math.sqrt(D),f=Math.min((m-q)*Math.min(.5,dt*7),dt*1.4)/q,ka=a===S.own?.3:1,kb=b===S.own?.3:1;a.x-=dx*f*ka;a.z-=dz*f*ka;b.x+=dx*f*kb;b.z+=dz*f*kb}}}
function officials(dt){const r=S.refs[0],a=S.T*.05;let gx=B.x*.86,gz=B.z*.55-11*Math.sign(Math.sin(a)*.2+.9);if(S.dead&&S.dead.k==='corner'){gx=Math.sign(B.x)*38;gz=-Math.sign(B.z)*8}if(S.dead&&S.dead.k==='kickoff'){gx=-4;gz=-5}r.tx=gx+Math.sin(S.T*.31)*1.6;r.tz=cl(gz,-26,26);const e=hyp(r.tx-r.x,r.tz-r.z);r.urg=e<2?.05:e<7?.38:e<14?.6:.8;move(r,dt);
 for(const i of[1,2]){const q=S.refs[i],s=i===1?1:-1;// each runs one half, level with the second last defender
  const t=S.dir[0]===s?1:0;let xs=TM[t].map(p=>p.x*s).sort((a,b)=>b-a);q.tx=s*cl(Math.max(xs[1],B.x*s),0,HX);q.tz=s*35.3;const e=Math.abs(q.tx-q.x);q.urg=e<.5?0:e<3?.4:e<8?.62:.9;move(q,dt);if(e<1.5)q.yaw+=cl(angD(s>0?-1.571:1.571,q.yaw),-dt*5,dt*5);q.flag=S.T-S.flag[i-1]<4&&S.flag[i-1]?1:S.dead&&S.dead.k==='throw'&&Math.sign(S.dead.z)===s&&S.T-S.dead.at<2?1:0}}
function ballWalls(px,pz){const b=B,e=Math.sign(b.x),ax=Math.abs(b.x);
 // posts and bar
 if(ax>HX-.6&&ax<HX+.4&&Math.abs(b.z)<PW+.5&&b.y<PH+.4){for(const s of[-1,1]){const dx=b.x-e*(HX+.06),dz=b.z-s*(PW+.06),D=hyp(dx,dz);if(D<.17&&b.y<PH+.1){const nx=dx/D,nz=dz/D,vn=b.vx*nx+b.vz*nz;if(vn<0){b.vx-=1.65*vn*nx;b.vz-=1.65*vn*nz;pathT=-1;S.hot=1;if(vn<-6)S.post=S.T}}}const dy=b.y-(PH+.06),dx=b.x-e*(HX+.06),D=hyp(dx,dy);if(D<.17&&Math.abs(b.z)<PW){const nx=dx/D,ny=dy/D,vn=b.vx*nx+b.vy*ny;if(vn<0){b.vx-=1.65*vn*nx;b.vy-=1.65*vn*ny;pathT=-1;S.hot=1;if(vn<-6)S.post=S.T}}}
 // inside the net
 const in_=ax>HX+.05&&Math.abs(pz)<PW&&b.y<PH+.05;if(in_&&S.phase!=='dead'){const back=HX+2.1-(b.y/PH)*.7;if(ax>back){const w=Math.abs(b.vx);if(w>2){S.net={x:b.x,y:b.y,z:b.z,s:cl(w*.035,.1,.85),t:0}}b.x=e*back;b.vx*=-.12;b.vz*=.35;b.vy*=.4}if(Math.abs(b.z)>PW-.1){b.z=Math.sign(b.z)*(PW-.1);b.vz*=-.15;if(S.net.t>.5)S.net={x:b.x,y:b.y,z:b.z,s:.3,t:0}}}
 else if(ax>HX&&ax<HX+2.2&&Math.abs(b.z)<PW+.15&&b.y<PH&&Math.abs(b.vz)>.5&&Math.abs(pz)>PW){b.z=Math.sign(pz)*(PW+.16);b.vz*=-.2;S.net={x:b.x,y:b.y,z:b.z,s:.3,t:0}}
 // boards round the ground
 if(ax>57&&b.y<1){b.x=e*57;b.vx*=-.35}if(Math.abs(b.z)>38.4&&b.y<1){b.z=Math.sign(b.z)*38.4;b.vz*=-.35}if(ax>60){b.x=e*60;b.vx*=-.2}if(Math.abs(b.z)>41){b.z=Math.sign(b.z)*41;b.vz*=-.2}}
// a ball in someone's hands goes where the hands go: body frame, forward / up / left
const KF=(t,K)=>{if(t<=K[0][0])return K[0];for(let i=1;i<K.length;i++)if(t<K[i][0]){const u=ss((t-K[i-1][0])/(K[i][0]-K[i-1][0]));return[0,1,2,3].map(j=>mix(K[i-1][j],K[i][j],u))}return K[K.length-1]};
function inHands(h,dt){const a=h.act,k=a?a.k:'';let f=[0,.34,1.16,0],r=9;if(k==='dive'){const q=ss((a.t-a.hit)/.4),c=Math.cos(h.yaw),s=Math.sin(h.yaw);B.x=h.x+S.dir[h.t]*.42;B.z=a.sz+a.dz;B.y=mix(S.hb[1],Math.max(.16,.2),q);if(a.t>a.hit+.62){const w=ss((a.t-a.hit-.62)/.6);B.z=mix(B.z,a.sz+a.hz,w);B.y=mix(B.y,.9,w)}const x=B.x-h.x,z=B.z-(a.sz+a.hz);S.hb=[x*c+z*s,S.hb[1],-x*s+z*c];if(a.t>a.dur-.03)S.hb[1]=B.y;B.vx=B.vy=B.vz=0;return}
 if(h.throw||k==='throwin'){f=k==='throwin'?KF(a.t/a.hit,[[0,.12,2.08,0],[.5,-.24,1.98,0],[1,.30,2.12,0]]):[0,.10,2.06,0];r=k==='throwin'?40:5}else if(k==='roll'){f=KF(a.t/a.hit,[[0,.34,1.1,0],[.5,-.30,.72,-.30],[1,.62,.20,-.26]]);r=30}else if(k==='over'){f=KF(a.t/a.hit,[[0,.34,1.1,0],[.55,-.42,1.62,-.38],[1,.38,2.05,-.26]]);r=30}else if(k==='punt')f=[0,.46,1.08,0];
 const q=1-Math.exp(-dt*r);for(let j=0;j<3;j++)S.hb[j]+=(f[j+1]-S.hb[j])*q;const c=Math.cos(h.yaw),s=Math.sin(h.yaw);B.x=h.x+c*S.hb[0]-s*S.hb[2];B.z=h.z+s*S.hb[0]+c*S.hb[2];B.y=S.hb[1];B.vx=h.vx;B.vz=h.vz;B.vy=0}
/* one step. `more` marks the second half of a drawn frame: once a boot has met the ball, the ball waits there until that frame has been seen */
function step(dt,more){S.T+=dt;const T=S.T;S.net.t+=dt;S.hot*=Math.exp(-dt*.22);if(!more)S.hit=null;for(const p of P)if(p.ges&&(p.ges.t+=dt)>p.ges.dur)p.ges=null;
 if(S.phase==='pre'||S.phase==='ht'||S.phase==='ft'){S.bt+=dt;for(const p of P){p.sp=null;p.fine=0;move(p,dt)}officials(dt);return}
 S.clk+=dt;const half=2700*S.half;if(S.clk>half&&!S.add)S.add=Math.round(rr(120,300));if(S.clk>half+S.add&&S.phase==='play'&&S.hot<.5&&!(S.own&&S.own.act)){S.wh=T;emit(S.half===1?'halftime':'fulltime',0);S.phase=S.half===1?'ht':'ft';S.brk=T;S.own=null;B.held=null;for(const p of P){p.tx=rr(-1.2,1.2);p.tz=44+p.i*.9;p.urg=.2;p.yawT=null;p.act=null;p.job=null;p.mood=0}return}
 if(S.phase==='play'){for(const p of P){p.sp=null;p.fine=0}shape(dt);const o=S.own;if(o&&!(B.held===o))onBall(o,dt);if(S.phase==='play')chase(dt);for(const p of P){const a=p.act;if(a&&a.k==='block'&&!a.done)meet(p,Math.max(0,a.hit-a.t),.42,p.yaw)}if(o&&B.held===o&&o.k){o.tx=o.x;o.tz=o.z}}
 else if(S.phase==='dead')deadStep(dt);else if(S.phase==='goal')goalStep(dt);
 for(const p of P)move(p,dt);apart(dt);officials(dt);
 // the ball flies until the first touch that falls due in this step, and the touch happens exactly there
 for(const p of P){const a=p.act;if(a&&a.k==='punt'&&B.held===p&&a.t>.17){B.held=null;const c=Math.cos(p.yaw),s=Math.sin(p.yaw);launch(p.vx+c*.25,.25,p.vz+s*.25)}}
 let left=dt;if(S.hit)left=0;for(let g=0;g<4&&!S.hit;g++){let q=null,qr=left+1e-6;for(const p of P){const a=p.act;if(a&&a.fn&&!a.done&&a.hit-a.t<=qr){qr=Math.max(0,a.hit-a.t);q=p}}
  if(!q)break;free__(qr);left-=qr;for(const p of P)if(p.act)p.act.t+=qr;S.bt+=qr;const a=q.act;if(!a||a.done)continue;if(S.phase!=='play'&&a.b&&a.k!=='pick'&&a.k!=='throwin'){a.done=true;continue}
  if(a.b){const r=a.k==='slide'?RSL:a.k==='pick'?RPK:REACH[a.b],D=hyp(B.x-q.x,B.z-q.z);if(a.k!=='dive'&&!(B.held===q)&&(D>(a.k==='tap'?.64:r[0])||a.b==='f'&&D>.16&&(B.x-q.x)*Math.cos(q.yaw)+(B.z-q.z)*Math.sin(q.yaw)<D*(a.k==='slide'?-1:.12)||B.y<r[1]||B.y>r[2])){if(a.t>a.hit+.28||a.k==='head'||a.k==='chest'||a.k==='block'||a.k==='catch'){a.done=true;a.miss=1;if(S.own===q&&!B.held)q.nt=S.bt+.1}else a.hit=a.t+.035;a.late=1;continue}
   a.c=[B.x,B.y,B.z];a.done=true;if(a.k==='dive'&&!a.ok){a.miss=1;continue}const was=[B.vx,B.vy,B.vz];miss(q);/* before the touch: a leg stuck out in answer to it must stand */a.fn();a.at=S.bt;S.hit={p:q,a,b:a.b,k:a.k,T:S.bt,x:B.x,y:B.y,z:B.z,was};S.nh++;if(!B.held)pathT=-1}
  else{a.done=true;a.fn()}}
 if(left>0&&!S.hit)free__(left);for(const p of P)if(p.act){p.act.t+=left;const a=p.act;if(a.t>a.dur){if(a.k==='dive'){p.z=a.sz+a.hz}p.act=null}}S.bt+=left;S.bt=S.T;
 // how excited is the place?
 mood(dt)}
/* fly the ball for a time, through posts, nets, legs and over the lines */
function free__(dt){if(dt<=0)return;if(B.held){inHands(B.held,dt);return}const n=Math.max(1,Math.ceil(dt*120)),h=dt/n;for(let i=0;i<n;i++){const px=B.x,pz=B.z;fly(B,h);ballWalls(px,pz);if(S.phase==='play'){if(Math.abs(B.x)>HX+BR&&Math.abs(px)<=HX+BR&&Math.abs(B.z)<PW&&B.y<PH-.05){const e=Math.sign(B.x),t=S.dir[0]===e?0:1;goalFor(t,S.last&&S.last.t!==t&&!S.shot);break}if(Math.abs(B.x)>HX+BR&&S.net.t>.4||Math.abs(B.z)>HZ+BR&&!(S.inn&&S.T-S.lastT<2)){outOfPlay();break}if(Math.abs(B.z)<HZ-.3)S.inn=false;bump()}}}
/* what the ground can feel: how near goal, how promising, and what has just happened */
function mood(dt){const o=S.own||S.rec,play=S.phase==='play',ax=o?B.x*S.dir[o.t]:Math.abs(B.x)-6,box=cl((ax-16)/26,0,1)*(1-.4*cl((Math.abs(B.z)-16)/16,0,1));let run=0;if(play&&o&&ax>8){let n=0;for(const q of TM[1-o.t])if(q.k&&q.x*S.dir[o.t]>ax-1)n++;run=cl((5-n)/5,0,1)*.45}const w=cl(.08+box*.46+run+S.hot*.55,0,1)*(play||S.phase==='goal'?1:.55);S.att=o?o.t:-1;S.chance=cl(box+run,0,1);S.intensity+=(w-S.intensity)*(1-Math.exp(-dt*(w>S.intensity?S.hot>.7?6:1.8:.55)))}
function kickoff(t,place){S.phase='dead';S.ph=[.3,.3];S.line=[-20,-20];if(place)for(const p of P){const q=S.dir[p.t];p.x=q*(p.k?mix(-36,-2,p.df[0]):-HX+4);p.z=p.df[1]*26;p.vx=p.vz=p.w=0;p.yaw=q>0?0:Math.PI;p.act=null;p.mood=0;p.stun=p.bar=0}stop('kickoff',t,0,0,place?5:4);B.x=B.z=0;B.y=BR;B.vx=B.vy=B.vz=0;B.held=null;pathT=-1}
function second(){S.half=2;S.clk=2700;S.add=0;S.dir=[-S.dir[0],-S.dir[1]];kickoff(1,true)}
// out of the tunnel in two files, referee in front
function enter(){for(const p of P){p.x=(p.t?.75:-.75);p.z=39+(p.k===8?0:p.k+1)*1.25;p.yaw=-1.571;p.vx=p.vz=0}S.refs.forEach((r,i)=>{r.x=(i-1)*.8;r.z=37.4;r.yaw=-1.571});S.dead.wait=26}
function restart(){S.half=1;S.clk=0;S.add=0;S.score=[0,0];S.dir=[1,-1];S.bt=S.T;S.ch=[null,null];S.byT=[0,0];S.psA=null;Object.assign(S.stats,{tkl:0,save:0});kickoff(0,true)}
return{S,step,enter,restart,second,stop,goalFor,shoot,take,TM,launch,seed:x=>{sd=x},R,emit,hyp,TU,angD}})();
