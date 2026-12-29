/* ---------- Alameda is two buildings under one outline ----------
   A sand-coloured brick tower (laser survey 53.6 m) stands along Olympic Way; the dark brown wing that bends round Arena Square is only 39.5 m high.
   Heights, storeys and window spacing measured on photograph p141 (April 2026) through its solved camera: a storey is 2.72 m in the wing and 2.82 m in the tower,
   one balcony and two windows repeat every 9.64 m, seven times. The outline on the ground stays the surveyed one, so nothing changes for whoever walks or rides round it.
   Split here, after the ground has been levelled, because the paving belongs to both. */
const ALAM=(()=>{const b=D.B.find(b=>b.i===12935229);if(!b)return null;const f0=b.f0??b.b,PALE='#cbbeb1',DARK='#3c3532',
 // along the bend, a blank metre and a half before the first balcony: put in as corners of the outline, too short to carry a window
 J=[-82.7,250.7],I=[-124.2,197.5],at=t=>[lerp(J[0],I[0],t/67.47),lerp(J[1],I[1],t/67.47)],
 tower={...b,h:[],p:[-68.1,251.5,-68.5,269.7,-50.7,270.2,-49.4,220.1,-67.2,219.6],_q:undefined,_s:{t:8,x:0,c:PALE,c2:'#3b4144',bw:3,fh:2.82,ww:.8,wh:.8,gf:10.7-f0,bal:null,pal:null,wk:0,nd:1}};
 b.whole=b.p;b.t=39.5;delete b._q;b.p=[-68.1,251.5,-67.2,219.6,-67.2,213.2,-84.1,189.9,-95,175.7,-124.2,197.5,...at(67.47-1.83),...at(1.4),-82.7,250.7];
 b._s={t:4,x:0,c:'#e2dfd8',c2:DARK,bw:3.213,fh:2.72,ww:.35,wh:.80,gf:13.57-f0,bal:['#a9bfc1',3,1,1.4,1,'#f0ede6'],j0:1,pal:null,wk:1,tp:[PALE,0,{t:8}]};
 b.hid=(p,q)=>p.x>-68.3&&q.x>-68.3&&Math.min(p.y,q.y)>219&&Math.max(p.y,q.y)<252;// the wall the two share
 D.B.push(tower);const q=pts(tower.p);for(let i=-4;i<=-3;i++)for(let j=10;j<=13;j++){const k=i*5000+j;let g=BGR.get(k);if(!g)BGR.set(k,g=[]);g.push([tower,q])}
 return tower})();
/* The two pale ends facing Engineers Way. Three stacks between projecting blades on both
   buildings. Along Olympic Way there are five narrow stacks on Madison and two long
   ones on Alameda. Recesses, the exposed edges above the roof, and the return of each
   wall are actual geometry. The reference views are Olympic Way Matchnight and Olympic
   Steps (London Travel Geek), Exterior Madison (Quintain Living) and the Olympic Way
   view on Wembley Park's filming locations page. The west return follows p141.
   The outlines, ground floor entrances and surveyed roof heights stay in place. */
for(const b of [ALAM,D.B.find(v=>v.i===852502942)])if(b){
 const mad=b!==ALAM,st0=styleOf(b),baseY=b.f0??b.b;
 if(mad)b._s={...st0,t:8,x:0,c:'#c8b9ab',c2:'#2e2a27',gf:5.95,fh:(b.t-baseY-7.05)/15,
  ww:.8,wh:.86,wk:1,bal:null,lg:0,lb:null,fin:null,nd:2};
 b.recess=[];
 b.skin=(p,q,base,st,f0,Hf)=>{
  const len=Math.hypot(q.x-p.x,q.y-p.y),ux=(q.x-p.x)/len,un=(q.y-p.y)/len,nx=un,nn=-ux,
   east=un>.99,west=un<-.99,north=ux<-.99,shared=!mad&&west&&p.y<252,
   T=b.t,Y=f0+st.gf,lo=shared?39:Y,soffit=Y+15*st.fh,
   pale=st.c,shadow_=K('#393330'),frame=K('#28282a'),flashing=K('#626264'),
   P=(u,d,h)=>[p.x+ux*u+nx*d,h,p.y+un*u+nn*d],
   panel=(a,z,d,bot,top,style={solid:1})=>{
    if(z-a<.05||top-bot<.01)return;
    const A=P(a,d,bot),B=P(z,d,bot),k=WALLS.length;
    F.wall(A[0],A[2],B[0],B[2],bot,top,{...st,bw:z-a,...style},bot-f0,Math.max(Hf,soffit+1-f0));
    WALLS.length=k;
   },
   edge=(a,z,d,e,y,up,c)=>F.part([P(a,d,y),P(z,d,y),P(z,e,y),P(a,e,y)],[0,up,0],9,c,c,z-a,e-d),
   cheek=(u,d,e,y,h,s,c)=>{const a=s>0?e:d,z=s>0?d:e;
    F.part([P(u,a,y),P(u,z,y),P(u,z,h),P(u,a,h)],[ux*s,0,un*s],8,c,c,e-d,h-y,{x:0,seed:st.seed,H:99})},
   tray=(a,z,d,e,y,c)=>{const[x,,n]=P((a+z)*.5,d,y);
    // The blades close both sides, so only the street face needs glass.
    b.recess.push([x,y,n,Math.atan2(un,ux),z-a-.035,'#abc1c5',1,e-d,c,1])};
  if(!shared){
   // Keep exactly one full-height wall in the route and reflection maps.
   F.wall(p.x,p.y,q.x,q.y,base,Y,mad?{...st,c:shadow_,x:2,bw:3.8,shop:1}:st,base-f0,Hf);
   WALLS[WALLS.length-1][5]=T;
   if(mad){
    const count=Math.round(len/3.84);
    for(let i=0;i<=count;i++)R0B(F,p,q,len,clamp(len*i/count,.31,len-.31),base,Y,.62,.75,pale,st);
   }
  }
  // Parts are set out in order. A slot is a full-height strip, with four or
  // five floors sharing a reveal. A loggia has dark sliding doors at its back.
  let u=0;
  const brick=z=>{panel(u,z,0,lo,T);u=z},
   slot=(mid,w=1.08)=>{
    const a=mid-w*.5,z=mid+w*.5;brick(a);
    const top=T-.69,inner=-.19,lining=K('#2b2624');
    panel(a,z,inner,lo,top,{c:lining,x:2,ww:.976,wh:.82,grp:mad?4:5,fc:3,wk:3,c2:frame,seed:hash(p.x+mid)});
    panel(a,z,0,top,T);
    for(const[v,sg]of[[a,1],[z,-1]])cheek(v,inner,0,lo,top,sg,lining);
    edge(a,z,inner,0,lo,1,frame);edge(a,z,inner,0,top,-1,frame);
    u=z;
   },
   bay=(z,d,e=0,roof=false)=>{
    const a=u,w=z-a,h=roof?T-.12:soffit,k=Math.max(1,Math.round(w/3.8));
    panel(a,z,d,lo,h,{c:K('#251f1f'),c2:frame,x:2,bw:w/k,ww:.84,wh:.86,wk:1,seed:hash(p.x+a+.73)});
    panel(a,z,e,h,T,roof?{solid:1,c:frame,x:2}:{solid:1});
    for(const[v,s]of[[a,1],[z,-1]])cheek(v,d,0,lo,h,s,K('#897b70'));
    edge(a,z,d,e,h,-1,shadow_);edge(a,z,d,e,lo,1,pale);
    for(let j=0;j<15;j++)tray(a,z,d+.015,e-.015,Y+j*st.fh+.01,'#383535');
    if(roof){
     tray(a,z,d,e-.27,T-.12,'#343437');
     const[x,,n]=P(.5*(a+z),e-.31,T);
     R.box(x,n,T+.975,w,.054,.072,Math.atan2(un,ux),frame);
    }
    u=z;
   },
   blade=(at,w,d,h,back=0)=>{
    R0B(F,p,q,len,at,lo-.08,back?T:h,w,d,pale,st);
    if(back){
     // These are brick partitions between terraces, running well back over
     // the roof. End the inner face behind the low guard over each loggia.
     const a=at-w*.5,z=at+w*.5;
     F.part([P(a,d,T),P(z,d,T),P(z,d,h),P(a,d,h)],[nx,0,nn],8,pale,pale,w,h-T,{x:0,H:99});
     F.part([P(z,-back,T-.91),P(a,-back,T-.91),P(a,-back,h),P(z,-back,h)],[-nx,0,-nn],8,pale,pale,w,h-T+.91,{x:0,H:99});
     for(const[v,sg]of[[a,-1],[z,1]]){
      cheek(v,-back,d,T,h,sg,pale);
      cheek(v,-back,0,T-.91,T,sg,pale);
     }
    }
    const[x,,n]=P(at,(d-back)*.5,h);
    R.box(x,n,h-.016,w+.055,d+back+.085,.069,Math.atan2(un,ux),flashing);
   };
  if(north){
   const w=mad?.53:.50,pitch=mad?5.95:5.12,left=(len-3*pitch)*.5+(mad?.21:0);
   for(let k=0;k<=3;k++){
    const m=left+pitch*k;
    brick(m+w*.5);blade(m,w,1.72,T+(mad?.72:3.45),mad?3.55:4.75);
    if(k<3)bay(m+pitch-w*.5,-.72,mad?1.48:1.38,true);
   }
  }else if(mad&&west){
   // Five deeply divided bays under a common coping. The frame projects
   // beyond the brickwork but ends one storey below the tops of the blades.
   slot(4.95);slot(8.12);slot(11.30);
   // Light horizontal courses cross the three deep slots at the
   // joints in the glazing, visible in Olympic Way Matchnight. Give
   // the exposed lower edge the full depth of the recessed reveals.
   for(let j=4;j<=12;j+=4){
    const h=Y+st.fh*j,a=.06,b=14.94,c=K('#ded2c1');
    F.part([P(a,.027,h-.07),P(b,.027,h-.07),P(b,.027,h+.105),P(a,.027,h+.105)],[nx,0,nn],9,c,c,b-a,.175);
    edge(a,b,-.193,.027,h-.07,-1,K('#6d625b'));
    edge(a,b,-.193,.027,h+.105,1,c);
   }
   const a=15.15,w=.52,pitch=5.57,out=1.25;
   for(let k=0;k<=5;k++){
    const m=a+k*pitch;
    brick(m+w*.5);blade(m,w,out,T);
    if(k<5){
     bay(m+pitch-w*.5,-.95,out-.17);
     const[x,,n]=P(m+pitch*.5,out*.5,soffit);
     R.box(x,n,soffit,pitch,out+.12,T-soffit,Math.atan2(un,ux),pale);
    }
   }
   slot(45.43);slot(49.57);
  }else if(!mad&&east){
   const a=7.42,w=.56,pitch=15.18;
   for(let k=0;k<=2;k++){
    const m=a+k*pitch;
    brick(m+w*.5);blade(m,w,1.08,T);
    if(k<2)bay(m+pitch-w*.5,-1.05,.94);
   }
   slot(40.24,.59);slot(46.51,.88);
  }else if(!mad&&west){
   if(shared){slot(7.05);slot(8.65)}
   else{slot(4);slot(9.8);brick(11.40);bay(14.4,-1.5);slot(15.85);slot(len-.55,1)}
  }else if(mad&&east){
   slot(3.9);slot(6.95);brick(10.4);bay(15.1,-1.95);brick(16.65);bay(21.35,-1.95);
   brick(32.2);bay(36.9,-1.95);brick(38.4);bay(43.1,-1.95);slot(46.45);slot(49.57);
  }else{
   // No clear view of the south end. Continue the window strips.
   slot(4.55);if(mad){slot(8.15);slot(11.25);slot(14.6)}
  }
  brick(len);
 };
}
