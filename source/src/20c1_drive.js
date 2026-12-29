/* The wheels run in their own planes. b.v is the signed rolling speed at the rear
   contact, b.x and b.n are the point .55 m in front of it. Forces below are
   divided by the all-up mass (95 kg). Geometry and inertia are on the scale of
   the measured Browser bicycle in Moore's BicycleParameters, with this frame's
   axle spacing and tyres. The two high assist speeds are choices of the game. */
const DRIVE=(()=>{
 const g=9.81,base=1.15,r=.33,rear=.55;
 // Wheel revolutions per revolution of the cranks. The click and the feet must
 // agree, even if the sound starts halfway up a hill. Shift down later than up.
 const ratios=[0,1.25,1.95,2.8,3.75,4.8,5.85],up=[0,3.55,6.15,8.95,11.95,14.95];
 function reset(b){
  b.gear=b.roadAssist?3:1;b.shift=b.drive=b.pow=b.skid=b.fLoad=b.sideG=b.yawRate=0;
  b.loose=b.setts=b.lawn=b.fork=b.forkSpeed=b.seat=b.seatSpeed=b.headTurn=b.steerAim=0;
  b.frontJoint=b.backJoint=null;b.bottleX=.586;b.bottleV=b.knocks=0;
  b.turnGrip=b.grip=7.85;b.spinR=b.spinF=null;b.frontWheel=b.wheel;
  b.gf=b.gx=b.gv=b.lc=b.as_=b.asT=b.ah=b.hdY=b.gz=b.b0=b.bump=0;
  b.guard=b.brakeAid=b.leftLever=b.rightLever=0;
  b.pt=0;b.ht=b.hk=-9;b.gs=b.rv=undefined;
 }
 function push(b,i,dt,slope,road,rain){
  const v=b.v,s=Math.abs(v),atRoad=b.air<=0;
  const aid=i.f>0&&!i.hard&&!i.brake&&v>.72?b.brakeAid:0;
  const f=i.brake||aid?0:Math.max(0,i.f),push=f>0;
  // The same masks as the ground and the sound. Blend as a tyre crosses an
  // edge. The blue channel on Olympic Way means paving joints, elsewhere grit.
  const t=1-Math.exp(-dt*14);
  b.lawn+=((road[1]>120?1:0)-b.lawn)*t;
  b.setts+=((road[2]>120?1:0)-b.setts)*t;
  b.loose=Math.max(b.lawn,b.setts*.16);
  const grip=b.grip=(7.85-2.65*rain)*(1-b.loose*.48);
  const shift=b.gear;
  if(b.roadAssist)b.gear=3;
  else{
   while(b.gear<6&&s>up[b.gear])b.gear++;
   while(b.gear>1&&s<up[b.gear-1]-.85)b.gear--;
  }
  if(shift!==b.gear&&b.cad>1)b.shift=.115;
  b.shift=Math.max(0,b.shift-dt);
  // The two brake controls squeeze the same levers. The brake switch always
  // cuts the motor, including on a steep incline and at a standing start.
  const brake=i.brake?1:i.f<0&&v>.15?-i.f:aid/6.4;
  b.brk+=(brake-b.brk)*(1-Math.exp(-dt*(brake?20:16)));
  b.pd+=(f-b.pd)*(1-Math.exp(-dt*(push?20:14)));
  let a=-.0036*v*s,force=0,motor=0,walking=false; // air drag (CdA about .56 m²)
  if(atRoad){
   a-=g*Math.sin(slope);
   if(s>.03)a-=Math.sign(v)*(.055+.014*b.setts+.45*b.lawn*Math.min(1,s)+.018*rain);
   // A tyre has one grip budget. Cornering leaves less for braking or driving.
   // Leave room for the change in side force between this contact
   // and the next. Full throttle cannot lock the bars on wet grass.
   const rise=Math.max(Math.abs(i.s||0),Math.abs(b.as_||0),Math.min(1,Math.abs(b.si||0)*12));
   const side=Math.min(Math.abs(b.sideG)+rise*dt*28,grip*.84,4.5);
   const along=Math.sqrt(grip*grip-side*side);
   if(push){
    // A small push on a stick permits riding at walking pace. Two power
    // strokes per turn, least pressure at dead centre. Ease through a shift.
    const stroke=1+.43*Math.cos(b.crank*12.56637);
    if(b.roadAssist){
     // UK pedal assist, https://www.gov.uk/electric-bike-rules
     // Power fades by 25 km/h. Above that only legs and gravity help.
     const top=25/3.6,cut=1-sst(top-.84,top,s);
     const ease=f<.99?1-sst((top-.8)*f,top*f,s):1;
     const thrust=Math.min(110,250/Math.max(.1,s))*cut;
     const legs=Math.min(i.hard?105:62,(i.hard?310:105)/Math.max(.1,s))*stroke;
     force=b.pd*ease*(thrust+legs)/95;
     motor=b.pd*ease*thrust*s;
     if(v<-.05)force+=1.5
    }else{
     const limit=(i.hard?18.1:13.3)*f,cut=clamp((limit-s)/(1.8*f),0,1);
     const handover=1-.30*Math.sin(b.shift*27.318);
     const legs=(i.hard?430:210)*stroke*handover;
     motor=(i.hard?3000:1750)*cut*b.pd;
     const human=legs*(f<1?cut+(1-cut)*f:1)*b.pd;
     force=Math.min(b.pd*(i.hard?4.4:3.7),(motor+human)/(95*Math.max(s,1.7)));
     if(v<-.05)force+=3;
     else if(s<.7)force+=(1-s/.7)*Math.max(0,4.9*f-force)
    }
    force=Math.min(force,along);
    // Walk a bank too steep for the motor. This is deliberately confined to
    // low speed so that neither the brake nor a half-pressed stick is fought.
    if(slope>.10&&v<((b.cr||0)>.27?2.6:1.5)*f&&v>-.6){
     walking=true;force=Math.max(force,1.6*f-a)
    }
   }else if(brake){
    // Dry-road braking scale: SAE 2020-01-0876. Load transfer limits
    // braking before the rear wheel lifts. Cornering uses grip as well.
    const limit=g*(base-.41)/.97;
    const effort=Math.min(limit,i.brake||aid?6.4:5.7)*b.brk;
    force=-Math.sign(v)*Math.min(along,effort);
   }else if(i.f<0){
    if(v>-1.1)force=1.1*i.f;
   }else if(s>.03)force=-Math.sign(v)*((s<1.6?.9:0)+(i.ease?1.1:0));
  }
  b.drive=push&&atRoad?b.pd:0;b.pow=motor;
  // At a walk the rider can also push against the ground with a foot.
  b.turnGrip=walking?grip:Math.sqrt(Math.max(0,grip*grip-force*force));
  let nv=v+(a+force)*dt;
  if(atRoad){
   if(brake&&(v*nv<=0||s<.05))nv=0;
   if(!i.brake&&i.f===0&&s<.12&&Math.abs(slope)<.05)nv=0;
  }
  b.v=clamp(nv,-1.4,18.5);
  b.fLoad=atRoad?clamp((.41-.97*force/g)/base,0,1):0;
  // Left lever first for a gentle reduction, then the right (front)
  // lever. The rear alone can transmit at most a = grip*(1-frontLoad).
  const rearOnly=grip*(base-.41)/(base+grip*.97/g);
  const effort=b.brk*(i.brake||aid?6.4:5.7);
  b.leftLever=Math.min(1,effort/(1.2*rearOnly));
  b.rightLever=clamp((effort-.87*rearOnly)/(6.4-.87*rearOnly),0,1);
  // The lightly loaded rear tyre can lock while the front is still rolling.
  const slip=brake&&atRoad?sst(.55,1,b.brk)*sst(3,7,s)*sst(.42,.88,b.fLoad+rain*.17):0;
  b.skid+=(slip-b.skid)*(1-Math.exp(-dt*(slip>b.skid?19:12)));
  // Arms and back take up changes in load. Gravity is already in the pitch of
  // the road, so free fall cannot pitch the rider forward as braking does.
  b.gf+=(clamp(force,-6,3)-b.gf)*(1-Math.exp(-dt*9));
  b.gv+=((b.gf-b.gx)*46-b.gv*12.4)*dt;b.gx+=b.gv*dt;
 }
 function turn(b,input,dt,hand){
  const s=Math.abs(b.v),cap=Math.min(4.5,b.grip*.84);
  const mx=Math.min(lerp(.60,.07,sst(0,9,s)),Math.atan(cap*base/Math.max(.5,s*s)));
  const k=1-Math.exp(-dt*(hand?input?17:15:input?8.5:11));
  b.si+=(mx*input-b.si)*k;b.steerAim+=(b.si-b.steerAim)*k;
  // On road assist the rider presses the inside grip briefly to start a
  // bank, then steers into it. The same action lifts the bike on release.
  // Ease this out at walking speed. See Sheldon Brown, Countersteering.
  const counter=b.roadAssist&&hand&&b.air<=0?(b.si-b.steerAim)*.82*sst(3.6,6,s):0;
  // Rolling faster during a turn shortens the available steering
  // range. Apply that limit after the bar and hand response too.
  const max=Math.atan(Math.min(cap,b.turnGrip)*base/Math.max(.18,s*s));
  b.steer=clamp(b.steerAim-counter,-max,max);
  b.yawRate=b.air>0?0:b.v*Math.tan(b.steer)/base;
  b.a-=b.yawRate*dt;
  b.sideG=b.v*b.yawRate;
  // Begin banking as pressure comes onto the bars. At constant speed the
  // balance angle is atan(v²/(g*radius)), with the shoulders a little higher.
  const lead=b.air>0?0:((b.si-b.steerAim)*.35+counter)*s*s/base;
  const tilt=b.air>0?b.lean:clamp(Math.atan((b.sideG+lead)/g),-.60,.60);
  const q=1-Math.exp(-dt*(hand?19:13));b.li+=(tilt-b.li)*q;b.lean+=(b.li-b.lean)*q;
 }
 // Travel along the bisector at the rear axle, then put the origin back
 // .55 m ahead. Advancing the centre instead makes both tyres scrub sideways.
 const next={x:0,n:0};
 function position(b,cos,sin,dt){
  const c=Math.cos(b.a),s=Math.sin(b.a),half=b.v*dt*.5;
  next.x=b.x+(cos+c)*half+(c-cos)*rear;
  next.n=b.n+(sin+s)*half+(s-sin)*rear;
  return next
 }
 // A joint passes first under one tyre and then under the other. Use distance
 // for both sounds and contact, so stopping halfway across stops the sequence.
 function contact(b,dt){
  const grounded=b.air<=0,s=Math.abs(b.v),f=grounded&&b.wh<.06;
  const front=Math.floor(b.odo/8.7),back=Math.floor((b.odo-base)/8.7);
  const seam=Math.min(1,s/7)*(1-b.lawn);
  if(f&&b.frontJoint!=null&&front!==b.frontJoint)b.forkSpeed+=.28*seam;
  if(grounded&&b.backJoint!=null&&back!==b.backJoint)b.seatSpeed+=.22*seam;
  b.frontJoint=front;b.backJoint=back;
  // The rigid fork has no suspension travel. Rubber, flex in the bars and
  // the rider's elbows take up a few millimetres. Filter out the individual
  // setts at speed. The rear contact passes over the same length of paving.
  const rough=(.00075+.0017*b.setts+.0029*b.lawn)*Math.min(1,s*.7);
  const road=x=>rough*(Math.sin(x*3.38)+.60*Math.sin(x*6.57+1.71)+.32*Math.sin(x*13.53));
  const load=b.fLoad-.41/base;
  const a=f?road(b.odo)-load*.008:0,c=grounded?road(b.odo-base)+load*.006:0;
  // Critical damping, integrated exactly for either a fast or a slow frame.
  const h=b.fork-a,k=(b.forkSpeed+48*h)*dt,u=Math.exp(-dt*48);
  b.fork=a+(h+k)*u;b.forkSpeed=(b.forkSpeed-48*k)*u;
  const j=b.seat-c,w=(b.seatSpeed+32*j)*dt,v=Math.exp(-dt*32);
  b.seat=c+(j+w)*v;b.seatSpeed=(b.seatSpeed-32*w)*v;
  // The bottle lies across the rack. Its angular velocity is constrained by
  // rolling contact. The wall takes the hit once it has crossed the tray.
  if(f){
   b.bottleV=(-.65*(b.gf+g*Math.sin(b.wh))*dt+b.bottleV)*Math.exp(-dt*3);
   const next=b.bottleX+b.bottleV*dt;
   b.bottleX=clamp(next,.531,.653);
   if(next!==b.bottleX){
    if(Math.abs(b.bottleV)>.19)b.knocks++;
    b.bottleV*=-.21
   }
  }
  const look=clamp(.14*b.yawRate+.18*b.steer*Math.min(1,s/2),-.22,.22);
  b.headTurn+=(look-b.headTurn)*(1-Math.exp(-dt*13))
 }
 function spin(b,dt){
  contact(b,dt);
  const v=b.v,s=Math.abs(v),air=b.air>0;
  // The front axle rolls the longer arc. In flight both wheels coast under
  // their own inertia. A squeeze can then stop the rim but cannot slow the jump.
  const drag=Math.exp(-dt*(.10+b.brk*18)),vr=v/r,vf=vr/Math.cos(b.steer);
  b.spinR=air?(b.spinR??vr)*drag:vr*(1-b.skid);
  b.spinF=air||b.wh>.10?(b.spinF??vf)*drag:vf;
  b.frontWheel+=b.spinF*dt;b.wheel+=b.spinR*dt;
  const cd=b.drive>0&&b.wh<.3?Math.max(2.2,Math.min(s/(r*ratios[b.gear]),10.5)):0;
  b.cad+=(cd-b.cad)*(1-Math.exp(-dt*(cd?16:10)));
  if(b.cad>.02)b.crank+=b.cad*dt/6.283185;
  const ft=s<.32&&!b.drive&&!air?1:0;
  b.ft+=(ft-b.ft)*(1-Math.exp(-dt*(ft?5.2:7.5)));
  if(ft&&b.cad<.3){let q=(-.1056-b.crank)%1;q-=Math.round(q);b.crank+=q*(1-Math.exp(-dt*4))}
 }
 // Does the tyre meet anyone before the rider can slow? Follow the sweep
 // of the leading edge of the bicycle, including the sideways motion of
 // the bars about the rear contact. A straight run needs just one segment.
 const path=new Float64Array(4*18);
 function preview(b,v,own,grid,cell){
  const front=.84,ahead=rear+front,grip=Math.max(1,Math.min(6.4,b.grip*.95));
  const far=own?v*.55+.30:Math.min(36,Math.max(1.7,v*1.24+.36,v*v/(1.60*grip)+v*.29+.35));
  const k=Math.tan(b.steer)/base;
  // At most 25 mm between an arc and the chord by which we test it.
  const m=Math.min(18,Math.max(1,Math.ceil(far*Math.sqrt(Math.abs(k)*6.6))));
  const ds=far/m,dt=ds/v,turn=-ds*k,c=Math.cos(turn),s=Math.sin(turn);
  const scale=ds*(Math.abs(turn)>.0001?Math.tan(turn*.5)/turn:.5);
  let dx=Math.cos(b.a),dn=Math.sin(b.a),x=b.x+front*dx,n=b.n+front*dn;
  let west=x,east=x,south=n,north=n;
  for(let i=0;i<4*m;i+=4){
   const tx=dx*c-dn*s,tn=dn*c+dx*s;
   path[i]=x;path[i+1]=n;
   x+=path[i+2]=(dx+tx)*scale+ahead*(tx-dx);
   n+=path[i+3]=(dn+tn)*scale+ahead*(tn-dn);
   west=Math.min(west,x);east=Math.max(east,x);
   south=Math.min(south,n);north=Math.max(north,n);
   dx=tx;dn=tn
  }
  // Test continuous relative motion. A person crossing while the rear
  // wheel is still approaching can already be at the front tyre.
  const X=(west+east)*.5,N=(south+north)*.5,pad=3.6;
  const nx=Math.ceil((east-west+2*pad)*.25),nn=Math.ceil((north-south+2*pad)*.25);
  // On Road give a less predictable walker a wider berth. A supporter
  // can check a step or turn back into the line before the next scan.
  const headingX=Math.cos(b.a),headingN=Math.sin(b.a);
  const cautious=b.roadAssist&&!own,margin=cautious?.125*sst(1,5,v):0;
  let risk=0,pressure=0;
  for(let i=-nx;i<=nx;i++)for(let j=-nn;j<=nn;j++){
   for(let q=grid.H[cell(X+i*2,N+j*2)];q>=0;q=grid.N[q]){
    const p=grid.P[q];
    if(p.sit||p.gx<west-pad||p.gx>east+pad||p.gn<south-pad||p.gn>north+pad||Math.abs((p.foot0??p.gy??b.y)-b.y)>1.6)continue;
    const vx=p.halt?0:p.vx||0,vn=p.halt?0:p.vn||0;
    const cross=Math.abs(vx*headingN-vn*headingX);
    const radius=own?.43:cautious?.615+margin*(1+(p.re?1:sst(.17,.82,cross)*.72)):.615,r2=radius*radius;
    for(let tip=p.bug&&Number.isFinite(p.yaw)?1:0;tip>=0;tip--){
     let px=p.gx+(tip?.74*Math.cos(p.yaw):0),pn=p.gn+(tip?.74*Math.sin(p.yaw):0);
     for(let u=0;u<4*m;u+=4){
      const a=path[u]-px,h=path[u+1]-pn;
      const A=path[u+2]-vx*dt,B=path[u+3]-vn*dt;
      px+=vx*dt;pn+=vn*dt;
      const dot=-(a*A+h*B);
      if(dot<=0)continue;
      const vv=A*A+B*B,f=Math.min(1,dot/vv),r=a+A*f,t=h+B*f;
      if(r*r+t*t>r2)continue;
      const entry=Math.max(0,(dot-Math.sqrt(Math.max(0,dot*dot-vv*(a*a+h*h-r2))))/vv);
      const seconds=(u*.25+entry)*dt;
      const centre=r*r+t*t;
      const chance=clamp(1-seconds*v/far,.12,own?.5:1)*sst(0,.078,r2-centre);
      risk=Math.max(risk,chance);
      if(!own){
       // A gentle squeeze of the rear brake, then both levers when the
       // remaining distance demands it. Allow for sensing and lever travel.
       const lead=(vx*path[u+2]+vn*path[u+3])/ds;
       const goal=clamp(lead-.2,.52,v);
       const clear=Math.max(.08,v*(seconds-.13));
       const required=(v*v-goal*goal)/(2*clear);
       pressure=Math.max(pressure,Math.min(6.4,required)*sst(.02,.37,chance))
      }
      break
     }
    }
   }
  }
  // Let the brake out over two scans if someone is still turning.
  if(cautious&&b.guard>3.2){
   pressure=Math.max(pressure,b.guard-3.2);risk=Math.max(risk,.1)
  }
  b.ah=risk;b.guard=pressure
 }
 return{reset,push,turn,position,spin,preview}
})();
// Start at hire-bike pace. A shared route can choose the faster game
// setting for one visit. Only a rider's deliberate switch is saved.
const assistance=(()=>{
 const key='wpu-bike-assist';
 function road(){
  const mode=Q.get('assist');
  if(mode==='game'||mode==='road')return mode==='road';
  try{return localStorage.getItem(key)!=='game'}catch{return true}
 }
 function save(road){try{localStorage.setItem(key,road?'road':'game')}catch{}}
 return {road,save}
})();
bk.roadAssist=assistance.road();
DRIVE.reset(bk);
