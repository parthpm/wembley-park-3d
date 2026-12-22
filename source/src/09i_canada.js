/* ---------- Canada Gardens, the walls: the front on Union Park, the pier rows between the blocks, balconies set into the corners, the pool's lit steps ----------
   After photographs of the front by day and by night, of the pier row in March 2026 and of the whole group from across the pool. All of it goes into the wall tiles that are there anyway. */
{const PB=K('#c6c2ba'),COP=K('#cbc6bb'),LV=K('#191a1c'),GRY=K('#7d8182'),FR=K('#1c1e20'),DKI=K('#151617'),FROST=K('#a6b9ba'),STONE=K('#c9c2b2'),STONED=K('#3b3a37'),MT=K('#2b2a2a'),BROWN=K('#5d4d44'),PALE=K('#bdb9b1'),BAND=K('#cdc8be'),SLAB=K('#6a655f'),
  T0=7.9,GT=9.85,SP_=10.4,TOP=13.27,CT=14.06;// door and window head, top of the glass, top of the grey panel, top of the piers, top of the coping
 // a pier: brick front and two sides, with a lamp if gl is set (height above its foot; 50 more: shining down only)
 const pier=(g,u0,u1,o0,o1,y0,y1,c,gl,mix)=>{const O={x:0,seed:.3,H:99,wk:mix?4000:0};g.face(u0,u1,o1,y0,y1,0,c,c,gl?{...O,gl}:O);g.side(u0,o0,u0,o1,y0,y1,0,c,c,O);g.side(u1,o1,u1,o0,y0,y1,0,c,c,O);
  if(gl){const h=y0+(gl>50?gl-50:gl),m=(u0+u1)/2;gl>50?g.box(m-.15,m+.15,o1,o1+.17,h,h+.13,DKI,1):g.box(m-.05,m+.05,o1,o1+.12,h-.15,h+.15,DKI,1)}};
 // what stands between two piers, from the ground up: g glass, f frosted glass, d a door in frosted glass, m the café's door
 const bay=(g,u0,u1,o,y0,k,sd)=>{const W=u1-u0,win=(a,b,y,z,s)=>g.face(a,b,o+.03,y,z,5,FR,FR,{ww:.985,wh:.985,wk:0,seed:s,n:1,H:9}),pan=(y,z,s,f)=>f?g.face(u0+.05,u1-.05,o+.03,y,z,9,FROST,FROST):win(u0+.05,u1-.05,y,z,s);
  g.face(u0,u1,o,y0-.4,TOP,9,FR,FR);g.face(u0,u1,o+.10,SP_,TOP,9,LV,LV,{wk:3});g.face(u0,u1,o+.05,GT,SP_,9,GRY,GRY,{wk:2});pan(T0+.05,GT-.05,sd,/[fd]/.test(k));
  if(/[dm]/.test(k)){const h=y0+2.35;pan(h+.08,T0-.05,sd+.11,k==='d');g.box(u0+.08,u1-.08,o,o+.09,y0-.1,h,GRY);k==='d'?g.face(u0+.2,u1-.2,o+.10,y0+.12,h-.12,9,FROST,FROST):g.face(u0+.2,u1-.2,o+.10,y0+.12,h-.12,5,FR,FR,{ww:.985,wh:.985,seed:sd+.2,n:1,H:9});g.box(u1-.30,u1-.27,o+.10,o+.15,y0+.8,y0+1.5,GRY)}
  else{pan(y0+.14,T0-.05,sd+.11,k==='f')}};
 /* the front */
 {const f=BNEAR(205,262),g=BAT(f,...CG.A,CG.ux,CG.un,0),L=CG.L,gy=u=>CG.y(...CG.P(u,.3)),PW=.72,PI=2.083,U0=10.89,LB=U0-PW/2,D_=.42;
  const KIND='gmgdffggdgg',LIT=[.31,.52,.77,.1,.2,.3,.44,.61,.15,.83,.27],LAMP={0:1,2:1,3:2,4:1,6:1,8:1,9:2,10:1};
  for(let k=0;k<11;k++){const u=U0+k*PI,y0=gy(u)-.35,h=7.15-y0;pier(g,u-PW/2,u+PW/2,-D_,0,y0,TOP,PB,LAMP[k]?h+(LAMP[k]-1)*50:0);const a=u+PW/2,b=k<10?a+PI-PW:33.29;bay(g,a,b,-D_,gy((a+b)/2),KIND[k],LIT[k])}
  pier(g,33.29,L,-D_,0,gy(34)-.4,TOP,PB,57.3-gy(34)+.4);g.box(33.4,33.86,0,.07,gy(33.6)+.05,gy(33.6)+2.5,K('#e9e9e6'));// the broad panel at Heward's end with its white board
  g.box(L-.02,L,-3.6,-D_,gy(L)-.4,TOP,PB);
  // canopy over the door next to it, a pale sign box on top (what is on it cannot be read, so it stays blank)
  {const u=U0+8*PI+PI/2,y=gy(u)+2.62;g.box(u-1.0,u+1.0,-.3,1.25,y,y+.10,DKI,1);g.box(u-.62,u+.62,.95,1.15,y+.10,y+.52,K('#dcdedc'))}
  // coping over everything, with the soffit of the lobby recess under it
  g.box(-.05,L+.1,-.75,.10,TOP,CT,COP,1);g.box(-.05,L+.1,.10,.14,CT-.12,CT,COP,1);
  // lobby: set back 1.3 m, tall panes between thin dark posts
  const R=-1.3,G0=4.17;{const s={t:2,x:3,c:DKI,c2:DKI,bw:LB/9,fh:9.15-3.72+.01,ww:.97,wh:.985,gf:3.72,fc:5,seed:.417,bal:null,pal:null},k=WALLS.length,a=CG.P(0,R),b=CG.P(LB,R);f.wall(a[0],a[1],b[0],b[1],G0,TOP,s,0,14.5);WALLS.length=k}
  for(let i=0;i<=9;i++){const u=clamp(i*LB/9,.05,LB-.05);g.box(u-.035,u+.035,R,R+.13,G0,TOP,FR)}for(const y of[G0,T0-.05,10.33,9.42,TOP-.12])g.box(0,LB,R,R+(y===10.33||y===9.42?.17:.10),y,y+.07,FR,1);
  g.face(0,LB,R+.01,G0-1,G0,9,FR);{const P=(u,o,y)=>g.P(u,o,y);f.part([P(0,0,TOP-.01),P(LB,0,TOP-.01),P(LB,R,TOP-.01),P(0,R,TOP-.01)],[0,-1,0],9,K('#3a3937'),K('#3a3937'),LB,1.3)}
  g.side(LB,R,LB,0,G0-.4,TOP,0,PB,PB,{x:0,seed:.3,H:99});
  // the entrance: a dark box with glazed doors, number 2
  {const a=2.35,b=5.35,o1=.55+R,yh=6.55;g.box(a,a+.14,R,o1,G0-.2,7.3,FR);g.box(b-.14,b,R,o1,G0-.2,7.3,FR);g.box(a,b,R,o1,yh,7.3,FR,1);const n=LENT.length;g.face(a+.14,b-.14,R+.16,G0,yh,11,FR,FR,{seed:.41});LENT.length=n;DOORS.push([g.X((a+b)/2,0),g.N((a+b)/2,0)])}
  // solid: the panes are the wall, so nobody walks through them
  SOLQ.push([...CG.P(LB,-.2),...CG.P(L,-.2),.22,0,14]);}
 /* the same piers between Heward and Lismer and between Lismer and Collyer, at the back of the park. The first keeps a gap for its two shopfronts */
 const row=(ax,an,bx,bn,skip)=>{const L=Math.hypot(bx-ax,bn-an),g=BAT(BNEAR(ax,an),ax,an,(bx-ax)/L,(bn-an)/L,0),n=Math.floor((L-.72)/2.083),s0=(L-.72-n*2.083)/2+.36,gy=u=>hP(g.X(u,.6),g.N(u,.6));
  for(let k=0;k<=n;k++){const u=s0+k*2.083,y0=gy(u)-.35;if(!skip||u<skip[0]||u>skip[1])pier(g,u-.36,u+.36,0,.42,y0,TOP,PB,k%2?0:2.95);else pier(g,u-.36,u+.36,0,.42,y0+5.1,TOP,PB);if(k<n){const m=gy(u+1.04);if(skip&&u+1.7>skip[0]&&u+.36<skip[1]){g.face(u+.36,u+1.723,.03,SP_,TOP,9,LV,LV,{wk:3})}else bay(g,u+.36,u+1.723,0,m,'g',hash('cg'+ax+k))}}
  g.box(-.05,L+.05,-.1,.52,TOP,CT,COP,1)};
 row(193.8,234.9,194.8,207.8,[7.6,24.4]);row(195.1,194,195.9,166.4);
 /* tall brick piers round the ground floor of the blocks that face the park */
 const legs=(ax,an,bx,bn,u0,c,top,pi,pw,mix,lamp)=>{const L=Math.hypot(bx-ax,bn-an),g=BAT(BNEAR(ax,an),ax,an,(bx-ax)/L,(bn-an)/L,0),n=Math.max(1,Math.round((L-u0-pw)/pi)),p=(L-u0-pw)/n;for(let k=0;k<=n;k++){const u=u0+pw/2+k*p,y0=hP(g.X(u,.6),g.N(u,.6))-.35;pier(g,u-pw/2,u+pw/2,0,.30,y0,top,c,lamp&&k%2===0?3.05:0,mix);if(k<n){const a=u+pw/2,b=u+p-pw/2,m=hP(g.X((a+b)/2,.6),g.N((a+b)/2,.6));g.face(a,b,.02,m-.4,top,9,FR);g.face(a,b,.05,top-1.9,top,9,LV,LV,{wk:3});g.face(a+.05,b-.05,.05,m+.2,m+2.75,5,FR,FR,{ww:.985,wh:.985,seed:hash('lg'+ax+k),n:1,H:9});g.face(a+.05,b-.05,.05,m+2.85,top-2,5,FR,FR,{ww:.985,wh:.985,seed:hash('lh'+ax+k),n:1,H:9})}}};
 legs(229.5,288.1,217.6,275.4,0,K('#7f7067'),10.95,2.9,1.05,1,1);
 /* balconies cut into the corners: floor slabs, one brick post on the corner, metal bars in the two openings */
 for(const b of D.B)if(b.lg){const f0=b.f0??b.b,Z=styleOf(b),fl=Math.floor((b.t-f0-Z.gf-.9)/Z.fh),yp=CG.Z+(fl-Z.tp[1])*Z.fh,west=pts(b.p).reduce((s,p)=>s+p.x,0)/pts(b.p).length;
  for(const c of b.lg){// seen from outside: along the outline into the corner (e side), then away from it (f side)
   const cc=[c.v.x-c.e[0]*0,c.v.y];let e=c.e,f=c.f,ke=c.ke,kf=c.kf;/* the outline must run anticlockwise for the wall frames */if(e[0]*f[1]-e[1]*f[0]>0){[e,f]=[f,e];[ke,kf]=[kf,ke]}
   const F_=BNEAR(cc[0],cc[1]),g=BAT(F_,cc[0]+e[0]*ke,cc[1]+e[1]*ke,-e[0],-e[1],0),h=BAT(F_,cc[0],cc[1],f[0],f[1],0),pw=.9,gr=hP(cc[0]-e[0]-f[0],cc[1]-e[1]-f[1]),deck=c.v.x>220;
   const post=(y0,y1,col)=>{const O={x:0,seed:.4,H:99};g.face(ke-pw,ke,.02,y0,y1,0,col,col,O);h.face(0,pw,.02,y0,y1,0,col,col,O);g.side(ke-pw,-pw,ke-pw,.02,y0,y1,0,col,col,O);h.side(pw,.02,pw,-pw,y0,y1,0,col,col,O)};
   post(deck?CG.Z-.1:gr-.4,yp,BROWN);post(yp,b.t-.55,PALE);g.box(-.05,ke+.06,-kf,.06,b.t-.55,b.t+.06,PALE,1);h.box(-.06,kf+.05,-ke,.06,b.t-.55,b.t+.05,PALE,1);
   for(let j=0;j<fl;j++){const y=CG.Z+j*Z.fh,bd=j%3===0;g.box(.02,ke-.03,-kf,-.03,y-.24,y,SLAB,1);if(bd){g.box(-.02,ke+.07,-.25,.07,y-.2,y+.2,BAND,1);h.box(-.07,kf+.02,-.25,.07,y-.2,y+.2,BAND,1)}
    if(j===0&&!deck){/* the open corner at the pavement: a glazed door and a tall pane at the back of it */const a=[cc[0]+e[0]*ke,cc[1]+e[1]*ke],I=[a[0]+f[0]*kf,a[1]+f[1]*kf];for(const[G,L]of[[BAT(F_,...a,f[0],f[1],0),kf],[BAT(F_,...I,-e[0],-e[1],0),ke]]){const m=hP(cc[0]-e[0]-f[0],cc[1]-e[1]-f[1]);bay(G,.9,2.75,.02,m,'d',.52);bay(G,2.85,Math.min(L-.1,3.9),.02,m,'g',.31)}}
    for(const[q,u0,u1,ax,an]of[[g,0,ke-pw,-e[0],-e[1]],[h,pw,kf,f[0],f[1]]]){const m=(u0+u1)/2;bal.push([q.X(m,-.16),y+(bd?.12:0),q.N(m,-.16),Math.atan2(an,ax),u1-u0-.04,'#2b2a2a',0,.10,'#6a655f'])}}}}
 /* brick legs of Heward, Lismer and Collyer towards the park, from the open corner to the next one */
 for(const b of D.B)if(b.lg){const c=b.lg.find(c=>c.v.x<200);if(!c)continue;const s=Math.abs(c.e[1])>.7?[c.e,c.ke]:[c.f,c.kf],p=pts(b.p),far=p.reduce((m,q)=>{const d=(q.x-c.v.x)*s[0][0]+(q.y-c.v.y)*s[0][1],w=Math.abs((q.x-c.v.x)*s[0][1]-(q.y-c.v.y)*s[0][0]);return w<1&&d>m?d:m},0);legs(c.v.x+s[0][0]*s[1],c.v.y+s[0][1]*s[1],c.v.x+s[0][0]*far,c.v.y+s[0][1]*far,0,BROWN,CG.Z-.35,2.35,1.05,0,1)}
 /* the pump house on the lawn: a flat-roofed timber box with a louvre and a red lifebuoy on its side */
 {const b=D.B.find(b=>b.i===1239739659);if(b){const o=pts(b.p);if(THREE.ShapeUtils.isClockWise(o))o.reverse();const WD=K('#83624a'),y0=(b.f0??b.b)-.6;for(let i=0;i<4;i++){const p=o[i],q=o[(i+1)%4],L=Math.hypot(q.x-p.x,q.y-p.y),g=BAT(BNEAR(p.x,p.y),p.x,p.y,(q.x-p.x)/L,(q.y-p.y)/L,0);g.face(-.05,L+.05,.06,y0,b.t+.05,9,WD,WD,{wk:1});g.box(-.08,L+.08,-.1,.09,b.t+.02,b.t+.12,WD);if(L>4&&i%2===0){g.box(.5,1.4,.06,.10,b.t-1.1,b.t-.55,LV)}}}}
}
