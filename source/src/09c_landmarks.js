/* ---------- landmarks built volume by volume from the photographs: Novotel (p019, p030, p052) and Brent Civic Centre (p008, p020, p025, p076) ---------- */
{const lum=BLUM,GR=K('#5d6163'),ST=(t,x,c,c2,o)=>({t,x,c:K(c),c2:K(c2),bw:3,fh:4,ww:.9,wh:.9,gf:0,bal:null,pal:null,seed:.37,shop:1,...o}),frame=(ax,an,bx,bn,y)=>{const L=Math.hypot(bx-ax,bn-an);return Object.assign(BAT(F,ax,an,(bx-ax)/L,(bn-an)/L,y),{L})},
  // A section with another section above it needs no spare height for a parapet.
  wall=(ax,an,bx,bn,y0,y1,s,extra=0)=>{const k=WALLS.length;F.wall(ax,an,bx,bn,y0,y1,s,0,y1-y0+extra);WALLS.length=k};
 const nov=D.B.find(b=>b.n==='Novotel London');if(nov){
  /* Novotel. The front to Olympic Way panel by panel from an elevation (Geograph 5856114, 2018), sizes from the solved photograph of 15 April 2024 and one from the south of March 2025:
     32 columns of 1.985 m; nine storeys of 2.9 m in the north wing, seven under the notch, ten in the tall wing. Every column is boarded, and every second pair of storeys carries a wedge:
     a flat terracotta face that leaves the wall at its north edge, and the windows in the return, looking south. So one sees panels coming from the station and windows coming from the stadium */
  // Novotel London Wembley, London Travel Geek. With a storey at
  // 2.90 m, the lowest wedge is 7.36 m above the paving, and the lobby
  // glass goes up about 4.9 m. Both heights include a shallow plinth.
  const f0=nov.f0??nov.b,CW=1.985,FH=2.9,BT=7.10,B0=5.42,NC=32,TAN=['#ba8366','#b67e60','#be8668'].map(K),BRD=['#864f40','#975e49','#a5644d'].map(K),DK=K('#292833'),GRY=K('#4a4d50'),BAND=K('#424855'),STL=K('#69716f'),WHR=K('#d3d4d1'),RF=K('#8d8a84'),
   UN=16*CW,UT=22*CW,nw=[9.8,607.1],ne=[28,607.9],se=[28.5,560.2],sw=[11.4,542.3],W=frame(...nw,...sw,f0),L=W.L,nN=607.1-UN,nT=607.1-UT,tall=u=>37.7-(u-UT)*.04,top=c=>c<16?33.2:c<22?26.9:tall((c+.5)*CW),
   strip=(g,u0,u1,y0,h0,h1,r,o=.03)=>{const c=BRD[r*3|0];F.part([g.P(u0+.035,o,y0),g.P(u1-.035,o,y0),g.P(u1-.035,o,h1),g.P(u0+.035,o,h0)],g.dir(0,1,0),9,c,c,u1-u0-.07,Math.max(h0,h1)-y0,{wk:1,seed:1.01+r*.99,hl:h0-y0,hr:h1-y0})},
   sheet=(g,u0,u1,y0,h0,h1,c,o=0)=>F.part([g.P(u0,o,y0),g.P(u1,o,y0),g.P(u1,o,h1),g.P(u0,o,h0)],g.dir(0,1,0),9,c,c,u1-u0,Math.max(h0,h1)-y0,{hl:h0-y0,hr:h1-y0}),
   cope=(g,u0,u1,h0,h1,c=GRY)=>{F.part([g.P(u0,.12,h0-.12),g.P(u1,.12,h1-.12),g.P(u1,.12,h1+.12),g.P(u0,.12,h0+.12)],g.dir(0,1,0),9,c,c,u1-u0,.24);F.part([g.P(u0,.12,h0+.12),g.P(u1,.12,h1+.12),g.P(u1,-.45,h1+.12),g.P(u0,-.45,h0+.12)],[0,1,0],9,c,c,u1-u0,.57)};
  // ground floor: one grid of glass, slats over it, the grey band; the same foot all round
  const glass=ST(8,2,'#34383b','#262b2e',{bw:CW*.75,fh:B0-.7,ww:.95,wh:.93,wk:0,fc:0}),plain=ST(8,3,'#6c3a2b','#403a37',{bw:3.05,fh:FH,ww:.36,wh:.66,wk:4,fc:3});
  for(const[a,b]of[[nw,sw],[sw,se],[se,ne],[ne,nw]]){wall(...a,...b,f0-3,f0+.02,ST(8,1,'#6f6a62','#555',{ww:0}));{const k=WALLS.length;F.wall(...a,...b,f0,f0+B0-.7,glass,0,9);WALLS.length=k}const g=frame(...a,...b,f0);g.face(-.02,g.L+.02,.05,B0-.7,B0,12,GRY,GRY);g.box(-.1,g.L+.1,0,.26,B0,BT,BAND,1)}
  for(let c=1;c<NC;c+=1)W.face(c*CW-.012,c*CW+.012,.27,B0+.03,BT-.03,9,DK);
  // the front
  sheet(W,0,UN,BT,33.2,33.2,DK);sheet(W,UN,UT,BT,26.9,26.9,DK);sheet(W,UT,L,BT,tall(UT),tall(L),DK);
  for(let c=0;c<=NC;c++){const u0=c*CW,u1=c<NC?u0+CW:L,T0=c<22?top(c):tall(u0),T1=c<22?T0:tall(u1),kt=c<16?9:c<22?7:10;let y=BT,r=0;const seg=h=>{if(h-y>.15)strip(W,u0,u1,y,h,h,hash('nb'+c+'_'+(r++)))};
   if(c<NC)for(let k=[1,-1,2,0][c&3];k<kt;k+=4){const k0=Math.max(k,0),k1=Math.min(k+2,kt),y0=BT+k0*FH,y1=Math.min(BT+k1*FH,T0-.12,T1-.12);seg(y0);y=y1;
    const m=u0+CW*.52,D=.98,b1=u1-.03,b0=u0+.03,t=TAN[hash('nt'+c+k)*3|0],ts=lum(t,.72);
    W.side(b0,.05,m,D,y0,y1,9,t,t,{wk:2});W.side(m,D,b1,.05,y0,y1,9,ts,t);
    {const dx=b1-m,dy=.05-D,l=Math.hypot(dx,dy),nx=-dy/l,ny=dx/l,q=(e,z)=>[m+dx*e+nx*z,D+dy*e+ny*z],A=q(.10,.02),B=q(.93,.02),A2=q(.14,.035),B2=q(.89,.035);W.side(...A,...B,y0+.14,y1-.14,9,GRY,GRY);for(let j=k0;j<k1;j++)W.side(...A2,...B2,BT+j*FH+.32,Math.min(y1-.2,BT+j*FH+2.5),8,GRY,GRY,{ww:.97,wh:.985,wk:3,seed:hash('nv'+c+'_'+j),H:9,x:3})}
    F.part([W.P(b0,.05,y0),W.P(b1,.05,y0),W.P(b1,.05,y0),W.P(m,D,y0)],[0,-1,0],9,lum(t,.45),t,1.9,.9);F.part([W.P(b0,.05,y1),W.P(m,D,y1),W.P(b1,.05,y1),W.P(b1,.05,y1)],[0,1,0],9,lum(t,.9),t,1.9,.9)}
   if(T0-y>.15)strip(W,u0,u1,y,T0,T1,hash('nb'+c+'_'+r))}
  cope(W,0,UN,33.2,33.2);cope(W,UN,UT,26.9,26.9);cope(W,UT,L,tall(UT),tall(L));
  // the end towards the station: boards only, climbing away from the street under a white metal roof
  {const g=frame(...ne,...nw,f0),n=9,h=u=>33.2+Math.min(3.9,(g.L-u)*.32);for(let k=0;k<n;k++){const a=k*g.L/n,b=(k+1)*g.L/n;sheet(g,a,b,BT,h(a),h(b),DK);strip(g,a,b,BT,h(a),h(b),hash('ne'+k));cope(g,a,b,h(a),h(b),WHR)}}
  R.poly(pts([9.8,607.1,28,607.9,28.3,nN,10.6,nN]),[],x=>f0+33.1+Math.min(3.9,Math.max(0,x-10)*.32),WHR);
  // the notch: a low roof in front, the grey plant wall set back, the grey flank of the tall wing
  R.poly(pts([10.6,nN,28.3,nN,28.4,nT,10.9,nT]),[],f0+26.6,RF);
  {const g=frame(17,nN,17.2,nT,f0);sheet(g,0,g.L,26.6,31.4,31.4,STL);for(const u of[1.2,2.9])for(const y of[27.4,29.3])g.face(u,u+1.2,.04,y,y+1.6,8,GRY,GRY,{ww:.96,wh:.97,wk:3,seed:.3+u*.1,H:9,x:3});cope(g,0,g.L,31.4,31.4);R.poly(pts([17,nN,28.3,nN,28.4,nT,17.2,nT]),[],f0+31.3,RF)}
  {const g=frame(28.4,nT,10.9,nT,f0);sheet(g,0,g.L,26.6,33.4,tall(UT),STL);for(let k=1;k<9;k++)g.face(k*g.L/9-.015,k*g.L/9+.015,.03,26.6,33.2,9,GRY);cope(g,0,g.L,33.4,tall(UT));const e=frame(10.6,nN,28.3,nN,f0);sheet(e,0,e.L,26.6,33.2,37.1,BRD[1]);cope(e,0,12.2,33.2,37.1)}
  R.poly(pts([10.9,nT,28.4,nT,28.5,560.2,11.4,542.3]),[],x=>f0+37.4-(x-10.9)*.24,RF);
  // the slanting end over the lower wing: strips of boards with single windows, sloping down to the east
  {const g=frame(...sw,...se,f0),n=12,h=u=>tall(L)-u*.15;for(let k=0;k<n;k++){const a=k*g.L/n,b=(k+1)*g.L/n;sheet(g,a,b,21,h(a),h(b),DK);strip(g,a,b,21,h(a),h(b),hash('ns'+k));cope(g,a,b,h(a),h(b));for(let j=6;j<11;j++)if((k+j*2)%4===1&&BT+j*FH+2.4<h(b)-1)g.face(a+.35,b-.35,.06,BT+j*FH+.4,BT+j*FH+2.4,8,GRY,GRY,{ww:.96,wh:.97,wk:3,seed:hash('nw'+k+j),H:9,x:3})}}
  // the back
  wall(...se,28.4,nT,f0+BT,f0+33.4,plain);wall(28.4,nT,28.3,nN,f0+BT,f0+31.4,plain);wall(28.3,nN,...ne,f0+BT,f0+37,plain);}

 /* The station end of Merevale House. The letters run down the lift core, with pairs of windows above and below (Geograph 7399820 and 8003223). */
 {const g=frame(1.9,708.4,2.1,694.9,0),c=K('#d3d0c7'),ink=K('#21262d'),mid=6.4;
  g.box(mid-2.75,mid+2.75,0,.22,2.6,38.65,c);g.box(mid-2.75,mid+2.75,-1.2,.22,38.62,47.13,c);
  for(let j=0;j<6;j++){const y=33.4-j*2.32;g.face(mid-1.46,mid+1.46,.24,y-1.15,y+1.15,13,c,ink,{n:nameRow('VONDER'[j])})}
  for(const y of[5.55,8.73,11.91,15.09,37.3,40.06,42.78])g.face(mid-1.33,mid+1.33,.25,y-.69,y+.69,8,ink,ink,{ww:.99,wh:.96,wk:1,H:5,seed:hash(y)});
  const r=frame(3.1,707.1,27.9,707.6,47.1),rail=K('#696c70');
  for(let u=0;u<=r.L;u+=2.75)r.box(u,u+.04,-.36,-.32,0,.91,rail);
  r.box(0,r.L,-.36,-.32,.88,.92,rail);
  // Aerials rise above the rail at either end of the roof (At London 2025 820).
  for(const u of[2.1,5.2,r.L-2.9]){
   r.box(u-.06,u+.06,-1.55,-1.43,-1,2.62,rail);
   r.box(u-.4,u+.42,-1.55,-1.44,1.45,1.52,rail);
   r.box(u+.24,u+.5,-1.65,-1.35,.83,2.28,K('#9e9c97'))}}
 /* Gate from the Olympic Steps (Geograph 8003227 and Unite Students in Wembley Park, Public Fan).
    Two uninterrupted central stacks. On each outer wing a short balcony alternates with one twice as long.
    The tall bronze panels stand against the short balconies, the pale privacy screens divide the long ones. */
 for(const b of D.B)if(b.gateFaces){const trays=b.recess=[],fh=styleOf(b).fh,bronze=K('#4c3e34'),frameC=K('#393a39'),frost=K('#9eafaa');
  for(const[p,q]of b.gateFaces){const g=frame(p.x,p.y,q.x,q.y,b.b),a=Math.atan2(q.y-p.y,q.x-p.x),pair=g.L>18,inward=p.y>350?1:-1;
   // Projecting glazed bays between the stacks.
   const bay=pair?g.L*.5:inward>0?g.L-1.14:1.14;
   g.box(bay-.91,bay+.91,0,.54,.08,fh*13,bronze);
   for(let j=0;j<13;j++){
    const y=j*fh+.14,gl={ww:.985,wh:.97,wk:1,H:6,seed:hash(p.y+j)};
    g.face(bay-.83,bay+.83,.57,y+.08,y+2.76,8,frameC,frameC,gl);
    for(const side of[-1,1]){const edge=bay+side*.93;g.side(edge,0,edge,.54,y+.08,y+2.76,8,frameC,frameC,gl)}
    for(const centre of pair?[.245,.755]:[inward<0?.624:.54]){
     const short=!pair&&j%2===1,w=pair?7.15:short?3.7:8.1,d=1.62,u=g.L*centre+(short?inward*2.2:0);
     const side=pair?(j+(centre<.5?1:0))%2?1:-1:inward,edge=u+side*w*.5;
     trays.push([g.X(u,0),b.b+y,g.N(u,0),a,w,hash(p.x+j+centre)>.46?'#afc2c1':'#8b9e9e',1,d,'#594b3f']);
     if(pair||short)g.box(edge-.06,edge+.06,0,d,y-.09,y+fh-.07,bronze);
     if(!short)g.side(u,0,u,1.35,y+.09,y+1.72,9,frost);
     g.face(u-w*.5,u+w*.5,d+.01,y-.10,y+.10,9,bronze);
     g.face(u-w*.5,u+w*.5,d-.018,y+1.10,y+1.15,9,frameC);
     for(const offset of[-.25,0,.25])g.face(u+w*offset-.018,u+w*offset+.018,d-.018,y+.10,y+1.10,9,frameC);
     g.face(u-1.42,u+1.42,.035,y+.08,y+2.65,8,frameC,frameC,{...gl,seed:hash(p.y+j+centre)});
    }}}}
 /* Olympic House (Geograph 8003225, 16 March 2025; Olympic Way, 15 April 2024; Geograph 5856114, 2018): six bays of 4.23 m with five windows each, six storeys, in every storey a row of brown-grey panels under
    the windows, thin white uprights and a stouter one at each bay, a white band above and below; the end to the station in dark brick between white bands; under it all a dark front set back behind white posts.
    A storey is about 3.1 m in the photographs, built 3.0 so that the front below stays high enough for a door. The one shop name that can be read, in yellow at the end wall, is in 16c */
 const oh=D.B.find(b=>b.n==='Olympic House');if(oh){const T=oh.t,B=2.85,Y=3.25,Z=T-1.05,WHI=K('#dedcd6'),BRN=K('#746d65'),nw=[9,632.5],sw=[9.8,607.1],se=[23.9,607.6],ne=[23.3,633],win=ST(8,2,'#c9c8c2','#8d9192',{bw:.846,fh:1.65,ww:.99,wh:.97,wk:1,fc:1,shop:0}),dark=ST(8,2,'#2b2d2f','#1f2123',{bw:2.1,fh:B,ww:.74,wh:.93,wk:0,fc:0});
  for(const[a,b]of[[nw,sw],[se,ne]]){const g=frame(...a,...b,0),L=g.L;
   for(let j=0;j<6;j++){const y=Y+j*3,k=WALLS.length;F.wall(...a,...b,y+1.35,y+3,{...win,seed:hash(a[0]+j)},0,2.65);WALLS.length=k;g.face(0,L,.03,y,y+1.35,9,BRN);for(const e of[0,1.35])g.face(0,L,.05,y+e-.04,y+e+.04,9,WHI)}
   for(let k=0;k<31;k++){const w=k%5?.061:.135,u=clamp(k*L/30,w,L-w);g.box(u-w,u+w,0,k%5?.15:.28,Y,Z,WHI)}}
  const g=frame(...ne,...nw,0),L=g.L;wall(...ne,...nw,B,T,ST(0,0,'#5b4438','#444',{ww:0}));for(let j=1;j<6;j++)g.box(0,L,0,.06,Y+j*3-.15,Y+j*3+.15,WHI);for(const u of[0,L-.95])g.box(u,u+.95,0,.12,B,T,WHI);
  for(const[a,b]of[[ne,nw],[nw,sw],[se,ne]]){const f=frame(...a,...b,0);f.box(-.28,f.L+.02,0,.28,Z,T-.32,WHI,1);f.box(-.36,f.L+.02,0,.36,T-.3,T+.12,WHI,1);f.box(-.15,f.L,0,.15,B,Y,WHI,1);for(let k=0;k<=f.L;k+=2)f.box(k,k+.04,-.34,-.3,T,T+1,GR);f.box(0,f.L,-.34,-.3,T+.97,T+1.01,GR)}
  // the front below
  const W=frame(...nw,...sw,0),A=[W.X(1,-1.7),W.N(1,-1.7)],C=[W.X(W.L,-1.7),W.N(W.L,-1.7)],D_=[ne[0],ne[1]-1];wall(...A,...C,-1,B,dark);wall(...D_,...A,-1,B,dark);wall(...se,...D_,-1,B,dark);R.poly(pts([...nw,...ne,...se,...sw]),[],B,WHI,false);for(let k=0;k<6;k++)W.box(k*W.L/6-(k?.15:0),k*W.L/6+(k?.15:.3),-.3,-.02,-1,B,WHI)}

/* the hotel at the end of Wembley Park Boulevard, from a photograph of June 2019: beige cladding with upright strips of windows that run through three, four, three and two storeys, a dark foot, and at the south end a dark tower a good two storeys higher with a milky glazed box let into its top. Outline from the map, height from the laser survey, the tower's by eye; its sign: 16c_shops.js */
 const pi=D.B.find(b=>b.n==='Premier Inn London Wembley Stadium');if(pi){
  const f0=pi.f0??pi.b,H=pi.t-f0,NE=[-307.6,-12.6],SE=[-306.1,-47.5],NW=[-323.2,-13],SW=[-322.2,-47.5],BE=K('#c7beaa'),DG=K('#4a4850'),CP=K('#3a3a40'),fh=2.85,y0=H-.75-12*fh,
   /* one band: n storeys behind one tall opening */
   band=(a,b,y,n,o)=>{const k=WALLS.length;F.wall(...a,...b,f0+y,f0+y+n*fh,ST(8,3,'#c7beaa','#29292f',{bw:3.05,fh,ww:.33,wh:.56,grp:n,wk:0,fc:3,shop:0,...o}),0,n*fh+.95);WALLS.length=k},
   face=(a,b,blank)=>{const g=frame(...a,...b,f0),e=[lerp(a[0],b[0],1-blank/g.L),lerp(a[1],b[1],1-blank/g.L)];g.face(0,g.L,.04,-3,y0,9,CP,CP);let y=y0;for(const n of[3,4,3,2]){band(a,e,y,n);y+=n*fh}g.face(0,g.L,0,y,H,9,BE,BE);if(blank)g.face(g.L-blank,g.L,0,y0,y,9,BE,BE);g.box(0,g.L,-.3,.06,H-.12,H+.08,CP,1);return g};
  face(SE,NE,4.3);face(NE,NW,0);face(NW,SW,0);R.poly(pts([...NE,...NW,...SW,...SE]),[],f0+H-.5,K('#8c8b87'));
  /* the tower */
  const T=H+6.2,O=[[-304.9,-57.8],[-305.1,-47.4],[-322.6,-47.4],[-321.8,-64],[-310.3,-63.7]];O.forEach((a,i)=>{const b=O[(i+1)%5],g=frame(...a,...b,f0),L=g.L,k=WALLS.length;
   F.wall(...a,...b,f0-3,f0+T-8.6,ST(8,3,'#4a4850','#3a3a40',{bw:L/Math.max(1,Math.round(L/3.2)),fh,ww:.17,wh:.52,wk:0,fc:3,shop:0}),-3,T-7.6);WALLS.length=k;g.face(0,L,0,T-8.6,T,9,DG,DG);g.box(0,L,-.3,.06,T-.15,T+.1,CP,1);
   if(i<2){const u0=i?2.6:1.5,u1=L-(i?1.6:1.4);g.face(u0,u1,.05,T-8.2,T-1.3,9,K('#dfe3e6'),K('#dfe3e6'));for(let u=u0;u<=u1+.01;u+=(u1-u0)/6)g.face(u-.03,u+.03,.07,T-8.2,T-1.3,9,K('#a9aeb2'),K('#a9aeb2'));g.face(u0,u1,.07,T-4.8,T-4.74,9,K('#a9aeb2'),K('#a9aeb2'))}});
  R.poly(pts(O.flat()),[],f0+T-.4,K('#6d6c6a'))}
 const cc=D.B.find(b=>b.n==='Brent Civic Centre');if(cc){const g=cc.f0??cc.b,STL=K('#a9adac'),DST=K('#4a5053'),CON=K('#b9b5aa'),TIM=K('#9a6f48'),GRN=K('#7d9a8b'),
   tower=ST(2,2,'#363d41','#2f6672',{bw:1.55,fh:4.1,ww:.95,wh:.84}),towerL=ST(2,2,'#41484c','#34505f',{bw:1.55,fh:4.1,ww:.95,wh:.86,wk:6}),lou=ST(2,2,'#5a5f60','#4c5a5c',{bw:2.1,fh:4.1,ww:.97,wh:.9,wk:6}),base=ST(2,2,'#50585a','#4d8074',{bw:2.6,fh:6.3,ww:.97,wh:.95}),clear=ST(2,2,'#8e9493','#8fb0ac',{bw:2.05,fh:3.55,ww:.98,wh:.965}),solid=ST(8,1,'#8d8c86','#777',{ww:0,bw:6,fh:3}),
   T=39/* the roof's edge lies at 43.7 m in the open laser survey: a tall ground floor and eight storeys of 4.1 */,CP=30.2,W=(ax,an,bx,bn,y0,y1,s)=>wall(ax,an,bx,bn,g+y0,g+y1,s),X0=-181.6,X1=-165,XA=-128,XE=-86.2,NS=293.7,NR=298.6,NN=348;
  // feet
  for(const[a,b,c,d]of[[X0,NS,XE,296],[XE,296,-88.1,364.4],[-88.1,364.4,X0,361.5],[X0,361.5,X0,NS]])W(a,b,c,d,-3,.03,solid);
  // glazed stair and lift tower at the south-west corner, offices behind it and along the north side
  W(X0,NS,X1,NS,0,6.2,base);W(X0,NS,X1,NS,6.2,T,tower);W(X1,NS,X1,NN,0,6.2,base);W(X1,NS,X1,NN,6.2,T,towerL);W(X0,361.5,X0,NS,0,6.2,base);W(X0,361.5,X0,NS,6.2,T,towerL);W(-88.1,364.4,X0,361.5,0,6.2,base);W(-88.1,364.4,X0,361.5,6.2,T,towerL);W(X1,NN,-88.1,NN,0,T,tower);W(-88.1,NN,-88.1,364.4,0,6.2,base);W(-88.1,NN,-88.1,364.4,6.2,T,towerL);
  R.poly(pts([X0,NS,X1,NS,X1,NN,-88.1,NN,-88.1,364.4,X0,361.5]),[],g+T-.6,K('#8d8a84'));
  for(const[a,b,c,d]of[[X0,NS,X1,NS],[X1,NS,X1,NN],[X0,361.5,X0,NS],[-88.1,364.4,X0,361.5],[X1,NN,-88.1,NN],[-88.1,NN,-88.1,364.4]]){const f=frame(a,b,c,d,g);f.box(-.15,f.L+.15,-.3,.30,T-.3,T+.15,STL);for(let y=6.2;y<T-2;y+=4.1)f.box(0,f.L,.02,.24,y-.10,y+.10,DST,1);const m=Math.max(2,Math.round(f.L/7.6));for(let k=0;k<=m;k++){if(b===d&&b===NS&&k===1)continue;const u=k/m*f.L;f.box(u-.10,u+.10,.1,.36,0,T,k%m?DST:STL)}}
  {/* the bracing before the narrow glazed end, after a photograph of March 2016: two slim posts let in from the corners, between them four crossed frames of two storeys each, the one diagonal in front of the other. Flat bars, seen from the square */
   const f=frame(X0,NS,X1,NS,g),a=2.8,e=f.L-3.2,bar=(u0,y0,u1,y1,o,w,c)=>{const l=Math.hypot(u1-u0,y1-y0),x=(y0-y1)/l*w/2,y=(u1-u0)/l*w/2;F.part([f.P(u0-x,o,y0-y),f.P(u1-x,o,y1-y),f.P(u1+x,o,y1+y),f.P(u0+x,o,y0+y)],[0,0,1],9,c,c,l,w)};
   for(const u of[a,e])f.box(u-.11,u+.11,.40,.62,-.3,T,STL);for(let k=0;k<=4;k++){const y=6.2+k*8.2;f.box(a,e,.44,.58,y-.10,y+.10,STL);if(k<4){bar(a,y,e,y+8.2,.42,.13,DST);bar(a,y+8.2,e,y,.56,.15,STL)}}
   const u=BAT(F,-173,300,1,0,g+T-.6);u.box(-5.5,5.5,-4,4,0,3.6,K('#5d6467'));for(const e of[-3.5,2.5])tube(new V3(-173+e,g+T,-297),new V3(-173+e,g+T+9,-297),.05);W(-179,345,-167,345,T-.6,T+2.6,lou);W(-167,345,-167,310,T-.6,T+2.6,lou);W(-179,310,-179,345,T-.6,T+2.6,lou);W(-167,310,-179,310,T-.6,T+2.6,lou)}
  // atrium: set back behind the line of the tower, glass from the terrace to the roof, doors beneath
  const AT=22.6;W(X1,NR,XA,NR,0,5.4,clear);W(X1,NR,XA,NR,5.4,6.2,solid);W(X1,NR,XA,NR,6.2,10.6,lou);W(X1,NR,XA,NR,11.4,AT,clear);W(XA,NR,XA,NS+.8,0,6.2,base);W(XA,NN,XA,NS+.8,14.6,AT+1,clear);
  {const f=frame(X1,NR,XA,NR,g);f.box(0,f.L,-.4,2.3,10.6,11.4,CON,1);f.box(0,f.L,2.2,2.3,11.4,12.35,STL);for(let k=0;k<26;k++)PLNT.push([f.X(1+k*1.4,1.6),f.N(1+k*1.4,1.6),g+11.4,.8+hash('at'+k)*.7]);f.box(-.1,f.L+.1,-.4,.6,AT-.2,AT+.5,STL,1);const P=(u,o,y)=>{const q=f.P(u,o,y);return new V3(q[0],q[1],-q[2])};
   for(let k=0;k<=5;k++){const u=k*f.L/5;tube(P(u,.42,0),P(u,.42,AT),.13);tube(P(u,1.15,11.4),P(u,1.15,AT),.05);for(let y=12.2;y<AT-1;y+=3.4){tube(P(u,.42,y),P(u,1.15,y+1.7),.03);tube(P(u,1.15,y+1.7),P(u,.42,y+3.4),.03)}if(k<5)for(const y of[15,18.6])tube(P(u,.42,y),P(u+f.L/5,.42,y),.055)}
   R.poly(pts([X1,NR,XA,NR,XA,NN,X1,NN]),[],g+AT,K('#9fb0b2'));for(let k=0;k<9;k++){const n=NR+3+k*5.5,t=BAT(F,X1,n,1,0,g+AT);t.box(0,XA-X1,-.12,.12,0,.55,STL)}
   // the way in: glass canopy on steel arms, the name on the beam over the doors, yuccas in concrete boxes
   const u0=12.3,h=3.5,w=11;f.box(u0-w/2-.3,u0-w/2,0,.7,-.2,h+.5,DST);f.box(u0+w/2,u0+w/2+.3,0,.7,-.2,h+.5,DST);f.face(u0-w/2,u0+w/2,.08,.03,h,11,DST,DST,{seed:.61});f.box(u0-w/2-.3,u0+w/2+.3,0,.66,h,h+1.0,DST,1);f.face(u0-w/2+.4,u0+w/2-.4,.68,h+.08,h+.94,13,DST,K('#f0f2f0'),{n:nameRow('Brent Civic Centre')});
   f.box(u0-10,u0+15,.7,9.6,5.02,5.08,GRN,1);for(let k=0;k<=10;k++){const u=u0-10+k*2.5;f.box(u-.045,u+.045,.4,9.9,5.08,5.30,STL);if(k<10)f.box(u+1.23,u+1.27,.7,9.6,5.08,5.13,STL)}f.box(u0-10.2,u0+15.2,9.55,9.75,4.86,5.24,STL,1);f.box(u0-10.2,u0+15.2,4.9,5.1,4.80,5.02,STL,1);for(const u of[u0-9.6,u0+2.5,u0+14.6]){tube(P(u,9.0,-.3),P(u,9.0,4.9),.15);PLOB.push([f.X(u,9),f.N(u,9),.35])}
   for(let k=0;k<6;k++){const u=u0+6.6+k*1.55,b=f.P(u,6.6,0);f.box(u-.55,u+.55,6.1,7.2,-.3,.85,K('#b3ada0'));PLNT.push([b[0],b[2],g+.85,.95],[f.X(u+.1,6.7),f.N(u+.1,6.7),g+1.3,.8]);PLOB.push([b[0],b[2],.8])}DOORS.push([f.X(u0,0),f.N(u0,0)])}
  // library block: glass below, bladed floors, a terrace, and the timber drum under the great roof
  const TE=14.6;W(XA,NS+.8,XE,296,0,6.3,base);W(XA,NS+.8,XE,296,6.3,TE,lou);W(XE,296,-88.1,NN,0,6.3,base);W(XE,296,-88.1,NN,6.3,TE,lou);R.poly(pts([XA,NS+.8,XE,296,-88.1,NN,XA,NN]),[],g+TE,K('#a49d90'));
  for(const[a,b,c,d]of[[XA,NS+.8,XE,296],[XE,296,-88.1,NN]]){const f=frame(a,b,c,d,g);f.box(-.1,f.L+.1,-.1,.35,TE-.25,TE+.25,STL,1);f.box(-.1,f.L+.1,-.1,.3,6.05,6.5,STL,1);f.box(0,f.L,.12,.15,TE+.25,TE+1.3,GRN);f.box(0,f.L,.08,.2,TE+1.3,TE+1.36,STL);const m=Math.round(f.L/8.4),P=(u,o,y)=>{const q=f.P(u,o,y);return new V3(q[0],q[1],-q[2])};for(let k=0;k<=m;k++){const u=clamp(k*f.L/m,.4,f.L-.4),y=hT(f.X(u,2),f.N(u,2))-g-.3;tube(P(u,2.0,y),P(u,2.0,CP),.17);tube(P(u,0,TE),P(u,2.0,TE),.07);tube(P(u,0,6.3),P(u,2.0,6.3),.07);PLOB.push([f.X(u,2),f.N(u,2),.35])}
   if(c>d*-1&&a===XE)f.face(6,21,.32,4.5,5.6,13,K('#3f5a55'),K('#d9682c'),{n:nameRow('Wembley Library')})}
  {const cx=-107.5,cn=321,r=14.5,N=48,H0=TE,H1=27.6;for(let k=0;k<N;k++){const a=k/N*6.2832,b=(k+1)/N*6.2832;if(k%2===0){const c=(k+2)/N*6.2832;W(cx+Math.cos(a)*r,cn+Math.sin(a)*r*.86,cx+Math.cos(c)*r,cn+Math.sin(c)*r*.86,H0,H1,ST(2,2,'#5a4a3c','#6b7a78',{bw:1.9,fh:3.2,ww:.94,wh:.9}))}
    for(const t of[a,(a+b)/2]){const x=cx+Math.cos(t)*(r+.7),n=cn+Math.sin(t)*(r+.7)*.86,f=BAT(F,x,n,-Math.sin(t),Math.cos(t),g),c=lum(TIM,.82+.3*hash('d'+k+t));f.box(-.09,.09,-.32,.12,H0+.5,H1+.4,c)}}
   const cp=[];for(let k=0;k<N;k++)cp.push(cx+Math.cos(k/N*6.2832)*r,cn+Math.sin(k/N*6.2832)*r*.86);R.poly(pts(cp),[],g+H1,K('#7b7f80'))}
  // the roof: steel edge beams and rows of blades you can see the sky through
  {const xa=XA-3,xb=XE+4,na=NS-3.6,nb=NN+2,f=BAT(F,xa,na,1,0,g+CP),w=xb-xa,d=nb-na;f.box(0,w,-.45,0,0,1.0,STL,1);f.box(0,w,-d,-d+.45,0,1.0,STL,1);f.box(0,.45,-d,0,0,1.0,STL,1);f.box(w-.45,w,-d,0,0,1.0,STL,1);for(let k=1;k<6;k++)f.box(k*w/6-.16,k*w/6+.16,-d,0,.05,.9,STL,1);for(let k=1;k<46;k++){const o=-k*d/46;F.part([f.P(0,o,.85),f.P(w,o,.85),f.P(w,o-.72,1.15),f.P(0,o-.72,1.15)],[0,.9,-.4],9,K('#c5c8c6'),STL,w,.8)}}
  flushTubes(white,8)}
 /* Landsby and Vista: the ends to the south in full-width balconies between brick piers that stand out as far as they do; the long sides in brick with narrow windows one above the other in upright slots and a balcony stack every 11 to 12 m */
 for(const b of D.B)if(b.face&&b.i!==542239027){const T=b.t,BRK_=K('#b5aca1'),DRK=K('#26292b'),gl=ST(8,2,'#1d2022','#2a3133',{bw:1.9,fh:3.2,ww:.9,wh:.84,wk:3,shop:0}),sl=ST(8,2,'#2b2d30','#363b3e',{bw:1.,fh:3.2,ww:.87,wh:.76,wk:3,shop:0}),br=ST(0,0,'#b5aca1','#444',{ww:0}),o=b.recess=[];
  for(const[p,q,y0,n]of b.face){const g=frame(p.x,p.y,q.x,q.y,0),L=g.L,ux=(q.x-p.x)/L,un=(q.y-p.y)/L,at=(a,e,O,y,Y,s)=>wall(g.X(a,O),g.N(a,O),g.X(e,O),g.N(e,O),y,Y,{...s,seed:hash(p.x+a)},s===br?0:.95),yt=y0+n*3.2,bal_=(u,w,d,j)=>o.push([g.X(u,0),y0+j*3.2,g.N(u,0),Math.atan2(un,ux),w,'#718580',1,d,'#212324']);if(L<2)continue;
   if(ux<-.5&&L>5){/* to the north: brick, windows in slots, one dark recess between two piers (2023 Challenge Cup Final Boxpark Wembley Hoardings) */for(const[u,v]of[[0,.5],[.5+Math.min(3.6/L,.25),1]])at(u*L,v*L,0,y0,T,br);g.box(0,L,0,.12,T-.1,T+.12,BRK_);const a=L*.5,e=L*.5+Math.min(3.6,L*.25);at(a,e,.03,y0,T-.4,gl);for(const u of[a-.8,e])g.brk(u,u+.8,0,.6,y0,T+.7,BRK_);for(const u of[.12,.33,.88])at(L*u-.50,L*u+.50,.05,y0,yt,sl)}
   else if(Math.abs(un)<.5&&L>5){const m=Math.max(1,Math.round(L/8)),w=L/m;at(0,L,0,y0,T,gl);for(let k=0;k<m;k++){const a=k*w+.05,e=(k+1)*w-(L>9||k<m-1?1.15:.9);g.brk(e,(k+1)*w,0,1.5,y0,T+(m>1&&k===m-2?1.6:.2),BRK_);g.box(a,e,0,1.45,yt-.1,yt+.5,DRK,1);for(let j=0;j<n;j++){g.face(a,e,1.42,y0+j*3.2-.34,y0+j*3.2+.04,9,DRK);bal_((a+e)/2,e-a,1.4,j)}}}
   else{at(0,L,0,y0,T,br);g.box(0,L,0,.12,T-.1,T+.12,BRK_);const s=un>0?1:-1,m=Math.max(1,Math.round((L-4)/11.8)),c=[];for(let k=0;k<m;k++)c.push(L*(m>1?.375+.565*k/(m-1):.5));const U=u=>s>0?u:L-u;for(const u of c){at(U(u)-1.05,U(u)+1.05,.03,y0,yt,gl);for(let j=0;j<n;j++)bal_(U(u)+s*.7,3.5,1.5,j)}
    for(let u=L>20?L*.145:1.6;u<L-1;u+=L>20?3.4:2.6)if(c.every(v=>Math.abs(v-u)>1.7))at(U(u)-.43,U(u)+.43,.05,y0,yt,sl)}}}
 /* Unite Students on Olympic Way. Three stepped fronts under the white frame.
    Each bedroom has a bronze panel with a narrow vent beside a strip of glass.
    The glazed corners step forward every other three floors (opposite phases on adjoining fronts). */
 const un_=D.B.find(b=>b.i===542239027&&b.t>40);if(un_){const T=un_.t,Y=un_.b,H=50.5,WHI=K('#dad6ce'),LIN=K('#d8d7d1'),DRK=K('#34383c'),VENT=K('#47361f'),h=(H-Y)/15,rearH=(51.6-Y)/15,
   gl=ST(4,2,'#303639','#373e41',{bw:1.04,fh:h,ww:.96,wh:.48,wk:1,shop:0}),bronze=ST(8,2,'#a6875e','#a6875e',{bw:1.5,fh:h,ww:0,shop:0}),
   bk=ST(8,3,'#cfcac0','#4a5053',{bw:2.3,fh:rearH,ww:.42,wh:.66,wk:3,shop:0}),wh=ST(8,1,'#d2cec6','#888',{ww:0}),
   xw=n=>27.9-(n-384.7)*.0264,q=(g,a,e,O,y,z,s)=>wall(g.X(a,O),g.N(a,O),g.X(e,O),g.N(e,O),y,z,s,s.t===2||s.t===4?.95:0);
  {const b=D.B.find(b=>b.i===542239027&&b.t<12),o=pts(b.p);if(THREE.ShapeUtils.isClockWise(o))o.reverse();o.forEach((p,i)=>{const e=o[(i+1)%o.length],g=frame(p.x,p.y,e.x,e.y,b.t);g.box(-.8,g.L+.8,-.2,.8,-.75,.15,WHI,1)})}
  wall(30.4,384.8,48.5,385.1,Y,T,wh);wall(48.5,385.1,47.4,437.7,Y,T,bk);wall(47.4,437.7,29,437.7,Y,T,{...wh,c:K('#2b3033')});
  /* the end towards the station (At London 2025 820 and 824): two plain grey slabs, between them a dark recess with one row of windows, at the east corner a lower brown bay */
  {const g=frame(47.4,437.7,29,437.7,0),SL=K('#a3a19d'),BRN_=K('#4c4038'),pane=ST(8,2,'#2b3033','#39444a',{bw:2.05,fh:rearH,ww:.74,wh:.72,wk:3,shop:0});q(g,7.9,12.1,.03,Y,T-1.6,pane);for(const[a,e]of[[0,7.9],[12.1,18.35]])g.box(a,e,0,.75,Y-.3,T+.05,SL,1);
   const e=frame(50,437.6,47.4,437.6,0);e.box(0,e.L+.02,-4,0,Y,T-6.8,BRN_,1);q(e,.15,e.L-.15,.03,Y+.2,T-7.2,{...pane,bw:e.L,ww:.62,c:BRN_})}
  {const g=frame(29,437.7,30.4,384.8,0),L=g.L;q(g,0,L,-1.3,H-.2,T,{...gl,t:2,wk:0,bw:1.47,fh:(T-H+.2)/2,ww:.55,wh:.47,c:K('#272e35')});g.box(0,L,-1.4,.05,T-1.1,T+.1,WHI,1);for(const u of[0,L-1])g.box(u,u+1,-1.4,.05,Y,T-1,WHI)}
  const panel=(g,a,e,left,seed)=>{
   // Butt the vent against the sheet to keep the two surfaces distinct at long range.
   const u=left?a+.055:e-.46,v=u+.405;
   q(g,left?v:a,left?e:u,0,Y,H,{...bronze,bw:e-a-.46,seed});
   g.face(left?a:v,left?u:e,0,Y,H,9,bronze.c);
   for(let i=0;i<15;i++){const y=Y+i*h;
    g.face(u,v,0,y,y+h-.18,9,VENT,VENT,{wk:1});g.face(u,v,0,y+h-.18,y+h,9,bronze.c)}
  };
  for(let s=0;s<3;s++){const n0=384.75+s*17.65,n1=n0+17.65,x0=xw(n0),x1=xw(n1)+(s<2?2.5:.1),g=frame(x1,n1,x0,n0,0),L=g.L,r=frame(x0,n0,s?xw(n0)+2.5:30.4,n0,0);
   const A=s===2?3.6:1.55,B=L-(s===0?3.6:1.55),count=s===1?5:4,pitch=(B-A)/(count-.36),paneWidth=.36*pitch;
   R.poly(pts([x0,n0,xw(n0)+4,n0,xw(n1)+4,n1,x1,n1]),[],H,K('#b9b7b0'));
   for(let i=0;i<count;i++){const a=A+i*pitch,b=a+pitch-paneWidth;
    panel(g,a,b,true,hash(n0+i));
    if(i<count-1)q(g,b,a+pitch,0,Y,H,{...gl,bw:paneWidth,seed:hash(n1+i)})}
   /* A single pane turns each outside corner. On the end walls the vents run beside the white frame. */
   q(r,0,.55,0,Y,H,{...gl,bw:.55,seed:hash(n0)});panel(r,.55,r.L,s!==0,hash(n0+1));
   if(s===2){const e=frame(29,n1,x1,n1,0);panel(e,0,e.L-.55,true,hash(n1));q(e,e.L-.55,e.L,0,Y,H,{...gl,bw:.55,seed:hash(n1+1)});
    for(let k=1;k<=5;k++){const z=Y+k*3*h;e.box(0,e.L,0,.075,z-.22,z,LIN,1)}}
   if(s===1){ // glass balustrade on the middle terrace
    g.face(.2,L-.2,-.24,H,H+1.1,9,K('#3e4950'));
    for(let i=0;i<=17;i++){const u=.2+(L-.4)*i/17;g.face(u-.031,u+.031,-.19,H,H+1.12,9,LIN)}
    g.face(.15,L-.15,-.19,H+1.12,H+1.16,9,DRK)}
   for(let k=0;k<5;k++){const y=Y+k*3*h,z=y+3*h,d=(k+s)%2?0:.95;
    for(const[a,e]of[[0,A],[B,L]]){
     const pane={...gl,bw:(e-a)/(e-a>3?4:2),seed:hash(y+s+a)};
     q(g,a,e,d,y,z,pane);
     if(d){for(const[u,p,t]of[[a,0,d],[e,d,0]])wall(g.X(u,p),g.N(u,p),g.X(u,t),g.N(u,t),y,z,{...pane,bw:d},.95);
      g.box(a-.04,e+.04,0,d+.07,z-.25,z,LIN,1);g.box(a-.04,e+.04,0,d+.07,y,y+.12,LIN);
      g.slope(a,e,0,y,d+.07,y,DRK)}
    }
    g.box(0,L,0,.075,z-.22,z,LIN,1);r.box(0,r.L,0,.075,z-.22,z,LIN,1)
   }
  }}}
