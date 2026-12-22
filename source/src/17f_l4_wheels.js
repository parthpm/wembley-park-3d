/* ---------- life, part 4: getting on and off a bicycle ----------
   Everything is measured in the bicycle's own frame: x ahead, y up, z to the right. The rider's hips, feet and hands are led along short paths there. */
const LRIDE=LSC?(()=>{
 const GR=[[.311,1.118],[.345,1.100]],SAD=[1.035,.985],kf=(o,t,K)=>{let i=1;while(i<K.length-1&&t>K[i][0])i++;const a=K[i-1],b=K[i];let u=clamp((t-a[0])/(b[0]-a[0]),0,1);u=u*u*(3-2*u);o[0]=a[1]+(b[1]-a[1])*u;o[1]=a[2]+(b[2]-a[2])*u;o[2]=a[3]+(b[3]-a[3])*u;return o};
 const v3=[0,0,0],K_R=[[0,0,0,0],[.16,-.22,.20,-.40],[.40,-.74,1.02,-.16],[.58,-.52,1.10,.10],[.76,-.16,.62,.29],[.94,.00,.085,.23]],K_P=[[0,0,0,0],[.30,-.14,.93,-.36],[.62,-.07,.965,-.13],[.94,-.05,.93,0]];
 const D_=[1,-.22,0],Dl=[.95,-.2,.28],Dr=[.95,-.2,-.28],N_=[-.15,-1,0];
 const make=(k,col)=>({k,x:0,n:0,a:0,v:0,vt:0,lean:0,wh:rnd()*6,cr:.1,col:K(col),on:true,m:0,path:null,pi:0,sb:0,mt:0});
 const draw=b=>{if(b.on)lbike(b.k,b.x,hP(b.x,b.n)+.004,b.n,b.a,b.lean,b.wh,b.cr,b.col)};
 // a point of the leaning bicycle, in the upright frame
 const lp=(b,x,y,z)=>{const c=Math.cos(b.lean),s=Math.sin(b.lean);v3[0]=x;v3[1]=y*c-z*s;v3[2]=y*s+z*c;return v3};
 function grips(a,b,s,rt){const g=GR[b.k];lp(b,g[0],g[1],(s?1:-1)*.29);a.hand(s,1,v3[0]/a.sc,(v3[1]+.012)/a.sc,v3[2]/a.sc,.78,{d:s?Dr:Dl,n:N_,e:[-.35,-.7,s?.55:-.55],rt:rt||3.2,hard:a.hd[s].w>.95})}
 // stand on the left of a bicycle and hold it
 function side(a,b,u=-.12,w=.46){const c=Math.cos(b.a),s=Math.sin(b.a);return[b.x+u*c-w*s,b.n+u*s+w*c]}
 function hold(a,b){grips(a,b,0);lp(b,-.25,SAD[b.k]+.01,0);const c=Math.cos(b.a),s=Math.sin(b.a);a.hand(1,0,b.x+v3[0]*c+v3[2]*s,hP(b.x,b.n)+v3[1]+.02,b.n+v3[0]*s-v3[2]*c,.35,{rt:3})
  const g=GR[b.k];lp(b,g[0],g[1],-.29);a.hand(0,0,b.x+v3[0]*c+v3[2]*s,hP(b.x,b.n)+v3[1]+.012,b.n+v3[0]*s-v3[2]*c,.78,{rt:3})}
 // walking it along: the bicycle goes where its owner goes
 function lead(a,b,dt){const u=-.12,w=.46,c=Math.cos(a.yaw),s=Math.sin(a.yaw),x=a.x-(u*c-w*s),n=a.n-(u*s+w*c),d=(x-b.x)*c+(n-b.n)*s;b.wh+=d/.33;b.x=x;b.n=n;b.a=a.yaw;b.lean+=(-.05-b.lean)*Math.min(1,dt*5);hold(a,b)}
 function start(a,b){a.ride=1;a.path=null;a.ty=null;const c=Math.cos(b.a),s=Math.sin(b.a),dx=a.x-b.x,dn=a.n-b.n,X=dx*c+dn*s,Z=dx*s-dn*c;for(let i=0;i<3;i++){const e=i*3;a.lp0||(a.lp0=new Float32Array(9));a.lp0[e]=a.lp[e]*a.sc+X;a.lp0[e+1]=a.lp[e+1]*a.sc;a.lp0[e+2]=a.lp[e+2]*a.sc+Z}a.x=a.gx=b.x;a.n=a.gn=b.n;a.yaw=b.a;a.hipW=a.hipT=1;for(const e of a.fT){e.w=e.tw=1;e.kx=1;e.ky=.25;e.kz=0;e.yw=0;e.p=0}b.mt=0;b.sb=0;b.lf=0;a.rest('i1',.5);a.still=1;b.rider=a}
 // from m=0, standing beside it, to m=1, astride with both feet down, then sb=1 in the saddle
 function pose(a,b,dt){const sc=a.sc,m=b.mt,t=m*.94,g=GR[b.k];b.x+=Math.cos(b.a)*b.v*dt;b.n+=Math.sin(b.a)*b.v*dt;b.wh+=b.v*dt/.33;a.x=b.x;a.n=b.n;a.yaw=b.a;a.gy=hP(b.x,b.n);
  if(m<1){const e=Math.sin(Math.min(1,m*1.25)*Math.PI);b.lean+=(-.19*Math.max(0,e)-b.lean)*Math.min(1,dt*7)}
  const q=a.lp0;K_P[0][1]=q[0];K_P[0][2]=q[1];K_P[0][3]=q[2];K_R[0][1]=q[6];K_R[0][2]=q[7];K_R[0][3]=q[8];
  kf(v3,t,K_P);let sx=v3[0],sy=v3[1],sz=v3[2];const r=b.sb;/* in the saddle */lp(b,-.27,SAD[b.k]+.06,0);sx+=(v3[0]-sx)*r;sy+=(v3[1]-sy)*r;sz+=(v3[2]-sz)*r;a.hip[0]=sx/sc;a.hip[1]=sy/sc;a.hip[2]=sz/sc;
  a.ppT=.06*m+.12*r;a.lnT=.22*Math.sin(m*3.14)+.06*m+.12*r;a.nodT=-.10*r;
  const pd=(s)=>{const e=s?1:-1,ph=b.cr*6.28318;lp(b,.02+e*Math.cos(ph)*.165-.115,.30-e*Math.sin(ph)*.165+.105+.02*Math.sin(ph)*e,e*.150);return v3};
  {const f=a.fT[1];kf(v3,t,K_R);let x=v3[0],y=v3[1],z=v3[2];const w=b.rf;pd(1);const l=Math.sin(w*3.14)*.05;f.x=(x+(v3[0]-x)*w)/sc;f.y=(y+(v3[1]-y)*w+l)/sc;f.z=(z+(v3[2]-z)*w)/sc;f.p=(m<1?-.6*Math.sin(clamp((t-.1)/.7,0,1)*3.14):0)+.14*w}
  {const f=a.fT[0],u=clamp((t-.55)/.35,0,1);let x=lerp(q[3],-.02,u),y=q[4]+Math.sin(u*3.14)*.05,z=lerp(q[5],-.225,u);const w=b.lf;pd(0);const l=Math.sin(w*3.14)*.06;f.x=(x+(v3[0]-x)*w)/sc;f.y=(y+(v3[1]-y)*w+l)/sc;f.z=(z+(v3[2]-z)*w)/sc;f.p=-.25*Math.sin(w*3.14)+.14*w}
  grips(a,b,0);if(m>.22)grips(a,b,1,2.6);else{lp(b,-.25,SAD[b.k]+.01,0);a.hand(1,1,v3[0]/sc,(v3[1]+.02)/sc,v3[2]/sc,.35)}}
 // ride along a path of points: steer, lean, pedal, slow for the end
 function ride(a,b,dt){const P=b.path;let want=0;if(P){const tx=P[b.pi],tn=P[b.pi+1],dx=tx-b.x,dn=tn-b.n,d=Math.hypot(dx,dn),last=b.pi>=P.length-2;if(!last&&d<1.7)b.pi+=2;else if(last&&d<.25||last&&d<1.2&&dx*Math.cos(b.a)+dn*Math.sin(b.a)<0){b.path=null;want=0}
   if(b.path){want=last?Math.min(b.vt,Math.sqrt(2*.9*Math.max(0,d-.1))+.12):b.vt;let e=Math.atan2(dn,dx)-b.a;e=Math.atan2(Math.sin(e),Math.cos(e));if(Math.abs(e)>.6)want=Math.min(want,2);const w=clamp(e*2.2,-1.5,1.5)*Math.min(1,b.v/1.3);b.yw=(b.yw||0)+(w-(b.yw||0))*Math.min(1,dt*5);b.a+=b.yw*dt;b.lean+=(clamp(b.yw*b.v*.10,-.3,.3)*-1-b.lean)*Math.min(1,dt*5)}}
  else b.lean+=(-b.lean)*Math.min(1,dt*4);
  // hold back for people in the way
  if(want>0){const c=Math.cos(b.a),s=Math.sin(b.a),q=personNear(b.x+c*2.6,b.n+s*2.6,1);if(q&&PNR.p!==a)want=Math.min(want,.9)}
  if(want>0&&lineGap(b.x,b.n,true)<4.5&&SCN.carsAhead(b.x,b.n,b.a,Math.max(b.v,1.6),null,.75))want=0;
  b.v+=clamp(want-b.v,-2.6*dt,1.1*dt);if(want===0&&b.v<.04)b.v=0;if(b.v>.5&&want>=b.v-.1)b.cr=(b.cr+b.v*dt/4.6)%1;
  const down=b.v<.75&&(want<b.v||!P);b.lf=clamp(b.lf+(down?-1:b.v>.35?1:0)*dt*2.4,0,1);b.rf=clamp((b.rf||0)+(b.sb>.5?1:-1)*dt*2.4,0,1);pose(a,b,dt)}
 // off again: the person is beside it, on their own feet
 function finish(a,b){const p=side(a,b);a.ride=0;a.hipT=0;a.hipW=0;for(const e of a.fT)e.w=e.tw=0;a.x=a.gx=p[0];a.n=a.gn=p[1];a.yaw=b.a;a.spd=0;for(const f of a.ft){f.on=0;f.dx=f.dn=f.dy=0;f.st=0}a.ppT=a.lnT=a.nodT=0;a.pp=0;a.ln=0;a.still=0;a.snap(.45);b.rider=null}
 /* what a rider's script says: yield* LRIDE.on(a,b) ... */
 function*on(a,b){start(a,b);a.bkm=1;b.rf=0;const t=()=>{b.mt=Math.min(1,b.mt+PPL_GR.dt/1.9);return b.mt>=1};yield t;a.bkm=2;yield()=>{b.sb=Math.min(1,b.sb+PPL_GR.dt*2.6);return b.sb>=1}}
 function*off(a,b){yield()=>b.v===0&&b.lf<=0;yield()=>{b.sb=Math.max(0,b.sb-PPL_GR.dt*2.4);return b.sb<=0};b.rf=0;a.bkm=1;const p=side(a,b),c=Math.cos(b.a),s=Math.sin(b.a),dx=p[0]-b.x,dn=p[1]-b.n,X=dx*c+dn*s,Z=dx*s-dn*c,q=a.lp0,h=AV[a.a].hd;q[0]=X;q[1]=h[1]*a.sc*.985;q[2]=Z;q[3]=X+h[48]*a.sc;q[4]=h[49]*a.sc;q[5]=Z+h[50]*a.sc*.8;q[6]=X+h[60]*a.sc;q[7]=h[61]*a.sc;q[8]=Z+h[62]*a.sc*.8;yield()=>{b.mt=Math.max(0,b.mt-PPL_GR.dt/1.8);return b.mt<=0};finish(a,b);a.bkm=0}
 const go=(b,P,v)=>{b.path=P;b.pi=0;b.vt=v;return()=>!b.path&&b.v===0};
 // called every frame, before bodies are posed
 function tick(a,b,dt){if(a.bkm===1)pose(a,b,dt);else if(a.bkm===2)ride(a,b,dt);else if(a.bkm===3)lead(a,b,dt);else if(a.bkm===4)hold(a,b)}
 return{make,draw,side,start,on,off,go,tick,hold}})():null;
