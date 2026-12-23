/* ---------- landmarks built volume by volume from the photographs: Novotel (p019, p030, p052) and Brent Civic Centre (p008, p020, p025, p076) ---------- */
{const lum=BLUM,ST=(t,x,c,c2,o)=>({t,x,c:K(c),c2:K(c2),bw:3,fh:4,ww:.9,wh:.9,gf:0,bal:null,pal:null,seed:.37,shop:1,...o}),frame=(ax,an,bx,bn,y)=>{const L=Math.hypot(bx-ax,bn-an);return Object.assign(BAT(F,ax,an,(bx-ax)/L,(bn-an)/L,y),{L})},
  wall=(ax,an,bx,bn,y0,y1,s)=>{const k=WALLS.length;F.wall(ax,an,bx,bn,y0,y1,s,0,y1-y0);WALLS.length=k};
 const nov=D.B.find(b=>b.n==='Novotel London');if(nov){
  /* Novotel. The front to Olympic Way panel by panel from an elevation (Geograph 5856114, 2018), sizes from the solved photograph of 15 April 2024 and one from the south of March 2025:
     32 columns of 1.985 m; nine storeys of 2.9 m in the north wing, seven under the notch, ten in the tall wing. Every column is boarded, and every second pair of storeys carries a wedge:
     a flat terracotta face that leaves the wall at its north edge, and the windows in the return, looking south. So one sees panels coming from the station and windows coming from the stadium */
  const f0=nov.f0??nov.b,CW=1.985,FH=2.9,BT=5.3,B0=3.76,NC=32,TAN=['#bd8361','#b47b5a','#c48b69'].map(K),BRD=['#5a3427','#6e4231','#87573f'].map(K),DK=K('#211d1c'),GRY=K('#4a4d50'),BAND=K('#44484c'),STL=K('#69716f'),WHR=K('#d3d4d1'),RF=K('#8d8a84'),
   UN=16*CW,UT=22*CW,nw=[9.8,607.1],ne=[28,607.9],se=[28.5,560.2],sw=[11.4,542.3],W=frame(...nw,...sw,f0),L=W.L,nN=607.1-UN,nT=607.1-UT,tall=u=>37.7-(u-UT)*.04,top=c=>c<16?33.2:c<22?26.9:tall((c+.5)*CW),
   strip=(g,u0,u1,y0,h0,h1,r,o=.03)=>{const c=BRD[r*3|0];F.part([g.P(u0+.035,o,y0),g.P(u1-.035,o,y0),g.P(u1-.035,o,h1),g.P(u0+.035,o,h0)],g.dir(0,1,0),9,c,c,u1-u0-.07,Math.max(h0,h1)-y0,{wk:1,hl:h0-y0,hr:h1-y0})},
   sheet=(g,u0,u1,y0,h0,h1,c,o=0)=>F.part([g.P(u0,o,y0),g.P(u1,o,y0),g.P(u1,o,h1),g.P(u0,o,h0)],g.dir(0,1,0),9,c,c,u1-u0,Math.max(h0,h1)-y0,{hl:h0-y0,hr:h1-y0}),
   cope=(g,u0,u1,h0,h1,c=GRY)=>{F.part([g.P(u0,.12,h0-.12),g.P(u1,.12,h1-.12),g.P(u1,.12,h1+.12),g.P(u0,.12,h0+.12)],g.dir(0,1,0),9,c,c,u1-u0,.24);F.part([g.P(u0,.12,h0+.12),g.P(u1,.12,h1+.12),g.P(u1,-.45,h1+.12),g.P(u0,-.45,h0+.12)],[0,1,0],9,c,c,u1-u0,.57)};
  // ground floor: one grid of glass, slats over it, the grey band; the same foot all round
  const glass=ST(8,2,'#34383b','#262b2e',{bw:CW,fh:B0-.7,ww:.95,wh:.93,wk:0,fc:0}),plain=ST(8,3,'#6c3a2b','#403a37',{bw:3.05,fh:FH,ww:.36,wh:.66,wk:4,fc:3});
  for(const[a,b]of[[nw,sw],[sw,se],[se,ne],[ne,nw]]){wall(...a,...b,f0-3,f0+.02,ST(8,1,'#6f6a62','#555',{ww:0}));{const k=WALLS.length;F.wall(...a,...b,f0,f0+B0-.7,glass,0,9);WALLS.length=k}const g=frame(...a,...b,f0);g.face(-.02,g.L+.02,.05,B0-.7,B0,12,GRY,GRY);g.box(-.1,g.L+.1,0,.26,B0,BT,BAND,1)}
  for(let c=1;c<NC;c+=1)W.face(c*CW-.012,c*CW+.012,.27,B0+.03,BT-.03,9,DK);
  // the front
  sheet(W,0,UN,BT,33.2,33.2,DK);sheet(W,UN,UT,BT,26.9,26.9,DK);sheet(W,UT,L,BT,tall(UT),tall(L),DK);
  for(let c=0;c<=NC;c++){const u0=c*CW,u1=c<NC?u0+CW:L,T0=c<22?top(c):tall(u0),T1=c<22?T0:tall(u1),kt=c<16?9:c<22?7:10;let y=BT,r=0;const seg=h=>{if(h-y>.15)strip(W,u0,u1,y,h,h,hash('nb'+c+'_'+(r++)))};
   if(c<NC)for(let k=[1,-1,2,0][c&3];k<kt;k+=4){const k0=Math.max(k,0),k1=Math.min(k+2,kt),y0=BT+k0*FH,y1=BT+k1*FH;seg(y0);y=y1;
    const m=u0+CW*.52,D=.98,b1=u1-.03,b0=u0+.03,t=TAN[hash('nt'+c+k)*3|0],ts=lum(t,.72);
    W.side(b0,.05,m,D,y0,y1,9,t,t,{wk:2});W.side(m,D,b1,.05,y0,y1,9,ts,t);
    {const dx=b1-m,dy=.05-D,l=Math.hypot(dx,dy),nx=-dy/l,ny=dx/l,q=(e,z)=>[m+dx*e+nx*z,D+dy*e+ny*z],A=q(.10,.02),B=q(.93,.02),A2=q(.14,.035),B2=q(.89,.035);W.side(...A,...B,y0+.14,y1-.14,9,GRY,GRY);for(let j=k0;j<k1;j++)W.side(...A2,...B2,BT+j*FH+.32,BT+j*FH+2.5,8,GRY,GRY,{ww:.97,wh:.985,wk:3,seed:hash('nv'+c+'_'+j),H:9,x:3})}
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

 const cc=D.B.find(b=>b.n==='Brent Civic Centre');if(cc){const g=cc.f0??cc.b,STL=K('#a9adac'),DST=K('#4a5053'),CON=K('#b9b5aa'),TIM=K('#9a6f48'),GRN=K('#7d9a8b'),
   tower=ST(2,2,'#363d41','#2c4a60',{bw:1.55,fh:4.1,ww:.95,wh:.84}),towerL=ST(2,2,'#41484c','#34505f',{bw:1.55,fh:4.1,ww:.95,wh:.86,wk:6}),lou=ST(2,2,'#5a5f60','#4c5a5c',{bw:2.1,fh:4.1,ww:.97,wh:.9,wk:6}),base=ST(2,2,'#50585a','#4d8074',{bw:2.6,fh:6.3,ww:.97,wh:.95}),clear=ST(2,2,'#8e9493','#8fb0ac',{bw:2.05,fh:3.55,ww:.98,wh:.965}),solid=ST(8,1,'#8d8c86','#777',{ww:0,bw:6,fh:3}),
   T=42.4,CP=30.2,W=(ax,an,bx,bn,y0,y1,s)=>wall(ax,an,bx,bn,g+y0,g+y1,s),X0=-181.6,X1=-165,XA=-128,XE=-86.2,NS=293.7,NR=298.6,NN=348;
  // feet
  for(const[a,b,c,d]of[[X0,NS,XE,296],[XE,296,-88.1,364.4],[-88.1,364.4,X0,361.5],[X0,361.5,X0,NS]])W(a,b,c,d,-3,.03,solid);
  // glazed stair and lift tower at the south-west corner, offices behind it and along the north side
  W(X0,NS,X1,NS,0,6.2,base);W(X0,NS,X1,NS,6.2,T,tower);W(X1,NS,X1,NN,0,6.2,base);W(X1,NS,X1,NN,6.2,T,towerL);W(X0,361.5,X0,NS,0,6.2,base);W(X0,361.5,X0,NS,6.2,T,towerL);W(-88.1,364.4,X0,361.5,0,6.2,base);W(-88.1,364.4,X0,361.5,6.2,T,towerL);W(X1,NN,-88.1,NN,0,T,tower);W(-88.1,NN,-88.1,364.4,0,6.2,base);W(-88.1,NN,-88.1,364.4,6.2,T,towerL);
  R.poly(pts([X0,NS,X1,NS,X1,NN,-88.1,NN,-88.1,364.4,X0,361.5]),[],g+T-.6,K('#8d8a84'));
  for(const[a,b,c,d]of[[X0,NS,X1,NS],[X1,NS,X1,NN],[X0,361.5,X0,NS],[-88.1,364.4,X0,361.5],[X1,NN,-88.1,NN],[-88.1,NN,-88.1,364.4]]){const f=frame(a,b,c,d,g);f.box(-.15,f.L+.15,-.3,.30,T-.3,T+.15,STL);for(let y=6.2;y<T-2;y+=4.1)f.box(0,f.L,.02,.24,y-.10,y+.10,DST,1);const m=Math.max(2,Math.round(f.L/7.6));for(let k=0;k<=m;k++){const u=k/m*f.L;f.box(u-.10,u+.10,.1,.36,0,T,k%m?DST:STL)}}
  {// exposed cross-bracing on the narrow glazed end, a frame every three floors
   const f=frame(X0,NS,X1,NS,g),P=(u,y)=>{const q=f.P(u,.52,y);return new V3(q[0],q[1],-q[2])};for(let k=0;k<3;k++){const a=6.2+k*12.07,b=a+12.07;tube(P(.2,a),P(f.L-.2,b),.085);tube(P(f.L-.2,a),P(.2,b),.085);tube(P(0,b),P(f.L,b),.12)}tube(P(0,0),P(0,T),.15);tube(P(f.L,0),P(f.L,T),.15);tube(P(0,6.2),P(f.L,6.2),.12);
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
  flushTubes(white,8)}}
