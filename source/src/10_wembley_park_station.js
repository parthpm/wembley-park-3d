
/* ---------- Wembley Park station ---------- */
function sign(text,w,h,opt={}){const[c,g]=canv(1024,Math.round(1024*h/w));g.fillStyle=opt.bg||'#1c3f94';if(opt.bg!=='none')g.fillRect(0,0,c.width,c.height);g.fillStyle=opt.fg||'#fff';g.textAlign='center';g.textBaseline='middle';let s=c.height*(opt.k||.62);g.font=`${opt.wt||600} ${s}px Avenir Next,Helvetica,Arial`;const mw=g.measureText(text).width;if(mw>980)g.font=`${opt.wt||600} ${s*980/mw}px Avenir Next,Helvetica,Arial`;g.fillText(text,512,c.height*.53);const t=tex(c),m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:t,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.1,roughness:.5,transparent:opt.bg==='none'}));glowSigns.push(m.material);scene.add(m);return m}

{const ST=D.station,rw=K('#e6e7e5'),terra=K('#a97f6c'),conc=K('#aeaaa1'),hall=pts(ST.hall[0]);if(THREE.ShapeUtils.isClockWise(hall))hall.reverse();
 // the entrance has its own axes: s across the steps (east), t up them (north)
 const NS=42,{a,b}=STN,dx=b[0]-a[0],dn=b[1]-a[1],L=Math.hypot(dx,dn),ux=dx/L,un=dn/L,px=un,pn=-ux,W=10.8,A=Math.atan2(pn,px),SP=(s,t)=>[a[0]+px*s+ux*t,a[1]+pn*s+un*t],V=(s,t,y)=>{const p=SP(s,t);return[p[0],y,-p[1]]},T3=(s,t,y)=>new V3(...V(s,t,y)),bx=(S_,s,t,y,w,d,h,c)=>{const p=SP(s,t);S_.box(p[0],p[1],y,w,d,h,A,c)};
 // floor, roof and the soffit over the tracks
 RINT.poly(hall,[],HALL_Y,K('#6b6963')/* no paler than the steps before it, where the sun reaches both */);decks.push({o:hall,y:()=>HALL_Y,s:1});{/* over the head of the steps the canopy is the roof: the flat one starts behind it */const HR=hall.map(p=>{const s=STN.s(p.x,p.y),t=STN.t(p.x,p.y),k=t<20&&s>-17&&s<29?20-t:0;return new THREE.Vector2(p.x+ux*k,p.y+un*k)});R.poly(HR,[],13.75,K('#8f918f'));RINT.poly(HR,[],13.3,K('#74797a'),false)}RINT.poly(hall,[],8.86,K('#a5a49f'),false);
 for(let i=0;i<hall.length;i++){const p=hall[i],q=hall[(i+1)%hall.length],l=Math.hypot(q.x-p.x,q.y-p.y);if(l<.05)continue;const nx=(q.y-p.y)/l,nn=-(q.x-p.x)/l,mx=(p.x+q.x)/2,mn=(p.y+q.y)/2,f=(e,y,o=0)=>[e.x+nx*o,y,-(e.y+nn*o)],s=(mx-a[0])*px+(mn-a[1])*pn,front=mn<783.2&&s>-14&&s<9,road=nx>.5&&mx>-10,brk=mn<784&&s>=9,over=mn>803&&hT(mx+nx*2,mn+nn*2)<6.6&&!road;
  if(!(front||brk))RSTL.quad(f(p,13.3,.12),f(q,13.3,.12),f(q,13.95,.12),f(p,13.95,.12),rw);
  if(over)RSTL.quad(f(p,8.5),f(q,8.5),f(q,9.25),f(p,9.25),RNAVY);else if(!front)rWall(RCLD,p.x,p.y,q.x,q.y,()=>HALL_Y,(x,n)=>hT(x,n)-1,terra,K('#4a4f52'));
  if(front||inPoly(BQ,mx,mn))continue;if(!road)rSolid(p.x,p.y,q.x,q.y,.35);/* under the canopy on Bridge Road the pavement runs on to the wall (09i_b): no glass there */
  if(road)continue;// green-framed glazing over a cladding sill
  RCLD.quad(f(p,HALL_Y),f(q,HALL_Y),f(q,HALL_Y+.95),f(p,HALL_Y+.95),over?K('#75594c'):terra);if(brk)continue;/* the green office stands before it, and beside that it is open */RGRN.quad(f(p,HALL_Y+.95),f(q,HALL_Y+.95),f(q,13.3),f(p,13.3),K('#2c5a52'));
  const k=Math.max(1,Math.round(l/1.6));for(let j=0;j<=k;j++){const x=lerp(p.x,q.x,j/k)+nx*.03,n=lerp(p.y,q.y,j/k)+nn*.03;tube(v(x,HALL_Y+.95,n),v(x,13.3,n),.045)}for(const y of[HALL_Y+.95,11.6])tube(v(p.x+nx*.03,y,p.y+nn*.03),v(q.x+nx*.03,y,q.y+nn*.03),.045)}
 flushTint('#2b5f55');
 // Bridge Road front: pantiled booking hall of the 1920s, glass awning, terracotta bays
 {const P=[-6.5,785.5],Q_=[19.6,828.5],l=Math.hypot(Q_[0]-P[0],Q_[1]-P[1]),e=[(Q_[0]-P[0])/l,(Q_[1]-P[1])/l],o=[e[1],-e[0]],g=(u,w,y)=>[P[0]+e[0]*u+o[0]*w,y,-(P[1]+e[1]*u+o[1]*w)],ra=Math.atan2(e[1],e[0]),q=(u0,u1,w,y0,y1,S_,c)=>S_.quad(g(u0,w,y0),g(u1,w,y0),g(u1,w,y1),g(u0,w,y1),c),tl=K('#8f4a31');
  q(0,l,.35,7.5,13.2,RCLD,terra);q(0,l,.37,7.5,HALL_Y+.75,RCLD,K('#39322f'));R.quad(g(-.4,1.0,12.9),g(l+.4,1.0,12.9),g(l+.4,-5.5,17.3),g(-.4,-5.5,17.3),tl);R.quad(g(l+.4,-12,13.9),g(-.4,-12,13.9),g(-.4,-5.5,17.3),g(l+.4,-5.5,17.3),tl);
  for(const u of[0,l]){RSTL.quad(g(u,.6,13.35),g(u,-11.9,13.35),g(u,-11.9,13.9),g(u,-5.5,17.2),rw);RSTL.tri(g(u,.6,13.35),g(u,-5.5,17.2),g(u,.6,13.1),rw)}
  for(let k=0;k<7;k++){const u=2.5+k*7.2;if(k===1||k===4||k===5){q(u,u+5.2,.42,HALL_Y,12.2,RSTL,K('#15171a'));for(let j=1;j<14;j++)tube(new V3(...g(u+j*.37,.46,HALL_Y)),new V3(...g(u+j*.37,.46,11.4)),.018);const c=g(u+2.6,.5,11.5);RSG.put(RSGN.station,c[0],11.5,-c[2],ra,5,.42,false,.3,.7);RAIL_LIT.box(c[0]-o[0]*.8,-c[2]-o[1]*.8,12.05,3.6,.2,.08,ra,K('#fff2d8'))}else{const c=g(u+1.3,.42,HALL_Y+1);RSG.put(RSGN.map,c[0],HALL_Y+1.05,-c[2],ra,1.7,1.24);const d=g(u+3.6,.42,0);RSG.put(k%2?RSGN.sorted:RSGN.every,d[0],HALL_Y+1.0,-d[2],ra,1.0,1.4)}
   for(const j of[0,5.9]){const c=g(u-.5+j,2.7,0);tube(new V3(...g(u-.5+j,.4,11.6)),new V3(...g(u-.5+j,3.0,12.5)),.05)}}
  RGRN.quad(g(-.3,.4,12.3),g(l+.3,.4,12.3),g(l+.3,3.3,12.75),g(-.3,3.3,12.75),K('#7f9a92'));RSTL.quad(g(-.3,3.3,12.62),g(l+.3,3.3,12.62),g(l+.3,3.3,12.85),g(-.3,3.3,12.85),K('#5e6b69'));flushTint('#4a5150');
  const z=g(l+.45,-5.5,13.6);RSG.put(RSGN.under,z[0],13.7,-z[2],ra+Math.PI/2,2.6,2.17,true)}
 /* the steps (p045, p048, p055 to p057): pale weathered stone with a crisp light edge, three flights with two landings; ten polished double rails 2.27 m apart, each flight's own,
    joined by a bow at both ends and carried on single posts; stepped glass balustrades with a steel rail */
 /* wound so that every face looks outwards: the shadow is looked up a little way along the normal, and a normal pointing into the stone makes it shade itself in ripples */
 {const DQ=(a,b,c,d,k)=>DK.quad(d,c,b,a,k);let py=2.15;const tr=['#d3d0cb','#cac7c2','#dbd8d3'].map(K),ri=K('#c2bfb9'),nos=new C(1.1,1.09,1.06)/* the deck finish darkens by two thirds */,{run,LAND,RI,T:TT}=STN;for(let k=0,i=0;k<3;k++){const o=k*(run+LAND);for(let q=0;q<14;q++,i++){const t0=o+q/14*run,t1=q===13&&k<2?o+run+LAND:o+(q+1)/14*run,y=2.15+RI*(i+1);DQ(V(W,t0,py),V(-W,t0,py),V(-W,t0,y-.011),V(W,t0,y-.011),ri);DQ(V(W,t0,y-.011),V(-W,t0,y-.011),V(-W,t0,y),V(W,t0,y),nos);DQ(V(W,t0,y),V(-W,t0,y),V(-W,t1,y),V(W,t1,y),tr[i%3]);DQ(V(W,t0+.005,y+.004),V(-W,t0+.005,y+.004),V(-W,t0+.055,y+.004),V(W,t0+.055,y+.004),nos);py=y}}
 decks.push({o:[[1,0],[1,1],[-1,1],[-1,0]].map(([s,t])=>new THREE.Vector2(a[0]+dx*t+px*W*s,a[1]+dn*t+pn*W*s)),y:(x,n)=>STN.y(x,n),s:1,on:[1]/* its head: a wall there would hold up everyone on their way down */},{o:[[-W,L-.05],[W,L-.05],[W,L+4],[-W,L+4]].map(([s,t])=>new THREE.Vector2(...SP(s,t))),y:()=>HALL_Y,s:1,on:[0,2]}/* on to the hall */);
 const yS=t=>STN.h(t);
  // Geograph 7991764 and 7991766 show the level returns, short bends
  // and shadowed fork beneath each pair. The rake stops at the last
  // tread. The two ends project over the landings.
  const railFront=()=>{
   const e=.15,r=.062,ext=.205,span=run+.10,rise=14*RI,h=.96;
   const P=[],arc=PHONE?2:4;
   const add=(s,t,y)=>P.push(new V3(px*s+ux*t,y,-pn*s-un*t));
   for(const end of [1,-1]){
    const y=h+(end>0?rise:0),t=end>0?span:0;
    add(-end*e,t,y);
    for(const side of [-1,1]){
     for(let i=0;i<=arc;i++){
      const th=side<0?i*Math.PI/(2*arc):(arc-i)*Math.PI/(2*arc);
      add(side*end*(e-r+r*Math.cos(th)),t+end*(ext-r+r*Math.sin(th)),y);
     }
    }
    add(end*e,t,y);
   }
   const rails=new THREE.InstancedMesh(railSweep(P,.024),archMat,30);
   const tr=new THREE.Matrix4();
   for(let i=0;i<10;i++){
    const s=-9.68+i*2.151;
    for(let k=0;k<3;k++){
     const base=k*(run+LAND),t0=base+.035,t1=t0+span;
     const p=SP(s,t0),q=SP(s,t1),y0=yS(base);
     rails.setMatrixAt(i*3+k,tr.makeTranslation(p[0],y0,-p[1]));
     for(let j=0;j<3;j++){
      const t=lerp(t0,t1,j/2),y=y0+h+rise*j/2;
      tube(T3(s,t,yS(t)-.09),T3(s,t,y-.076),.044);
      for(const side of [-1,1])tube(T3(s,t,y-.094),T3(s+side*e,t,y-.018),.023);
     }
     rSolid(p[0],p[1],q[0],q[1],.2);
    }
   }
   rails.renderOrder=-2;rails.castShadow=rails.receiveShadow=true;scene.add(rails);
   flushTint('#777a79');
  };
  railFront();
  for(const s of[-W-.12,W+.12]){const g_=K('#2f6a5c');for(let i=0;i<5;i++){const t0=TT[i],t1=TT[i+1],m=i&1?1:4;for(let j=0;j<m;j++){const u=lerp(t0,t1,j/m),w=lerp(t0,t1,(j+1)/m);RGRN.quad(V(s,u,yS(u)+.14),V(s,w,yS(w)+.14),V(s,w,yS(w)+1.08),V(s,u,yS(u)+1.08),g_);tube(T3(s,u,yS(u)-.2),T3(s,u,yS(u)+1.14),.03)}tube(T3(s,t0,yS(t0)+1.12),T3(s,t1,yS(t1)+1.12),.032);tube(T3(s,t0,yS(t0)+.1),T3(s,t1,yS(t1)+.1),.03);
    const y0=i?yS(t0):2.2;RCLD.quad(V(s,t0-(i?0:.2),.8),V(s,t1,.8),V(s,t1,yS(t1)),V(s,t0-(i?0:.2),y0),terra)}const p=SP(s,0),q=SP(s,L);rSolid(p[0],p[1],q[0],q[1],.3)}
  flushTint('#8b9290')}
 RINT.quad(V(-W,L-.05,HALL_Y-.004),V(W,L-.05,HALL_Y-.004),V(W,L+4.5,HALL_Y-.004),V(-W,L+4.5,HALL_Y-.004),K('#6b6963'));
 /* flank walls, measured on p045: the brick coloured walls lie back level with the head of the steps. West: a glazed room over the wall, a raking concrete fin, the block with the lift; east: the green glass office on its base */
 const FT=13.8;{const wall=(s0,t0,s1,t1,y0,y1,c)=>{RCLD.quad(V(s0,t0,y0),V(s1,t1,y0),V(s1,t1,y1),V(s0,t0,y1),c);const p=SP(s0,t0),q=SP(s1,t1);rSolid(p[0],p[1],q[0],q[1],.3)},G1=K('#141c1b'),G2=K('#86c7ab');
  wall(-16.8,FT,-W-.2,FT,0,8.7,terra);RGRN.quad(V(-16.8,FT,8.7),V(-W-.2,FT,8.7),V(-W-.2,FT,11.6),V(-16.8,FT,11.6),G1);RCLD.quad(V(-16.8,FT+.02,11.6),V(-W-.2,FT+.02,11.6),V(-W-.2,FT+.02,13.2),V(-16.8,FT+.02,13.2),K('#33302c'));for(let j=0;j<=3;j++){const q=lerp(-16.8,-W-.2,j/3);tube(T3(q,FT-.03,8.7),T3(q,FT-.03,11.6),.04)}for(const y of[8.7,9.7,10.7,11.6])tube(T3(-16.8,FT-.03,y),T3(-W-.2,FT-.03,y),.04);RCLD.quad(V(-W-.2,FT,8.7),V(-W-.2,L+2,8.7),V(-W-.2,L+2,13.2),V(-W-.2,FT,13.2),K('#5a5650'));{const p=SP(-W-.2,FT),q=SP(-W-.2,L+2);rSolid(p[0],p[1],q[0],q[1],.2)}RCLD.quad(V(-W-.2,L-.1,.8),V(-W-.2,FT,.8),V(-W-.2,FT,8.7),V(-W-.2,L-.1,8.7),terra);
  RSTL.quad(V(-17.75,FT-.9,1.5),V(-16.75,FT-.9,1.5),V(-16.75,FT-.1,12.8),V(-17.6,FT-.1,12.8),conc);RSTL.quad(V(-16.75,FT-.9,1.5),V(-16.75,FT+.6,1.5),V(-16.75,FT+.6,12.8),V(-16.75,FT-.1,12.8),K('#8b8781'));RSTL.quad(V(-17.75,FT+.6,1.5),V(-17.75,FT-.9,1.5),V(-17.6,FT-.1,12.8),V(-17.6,FT+.6,12.8),K('#8b8781'));
  const lx=-21.2;bx(RCLD,lx,FT+3.3,0,7,6.4,12.7,terra);bx(RSTL,lx,FT+3.3,12.7,7.3,6.7,.22,conc);for(const y of[4.2,6.4,8.6,10.8])bx(RSTL,lx,FT+.09,y,7,.03,.05,K('#7d5a4c'));RGRN.quad(V(lx-3.55,FT+6,3.4),V(lx-3.55,FT+.8,3.4),V(lx-3.55,FT+.8,12.3),V(lx-3.55,FT+6,12.3),K('#2c5a52'));{const p=SP(lx-2.6,FT+3.3),q=SP(lx+2.6,FT+3.3);for(const u of[-2.4,0,2.4])for(const w of[-2.2,0,2.2]){const c=SP(lx+u,FT+3.3+w);PLOB.push([c[0],c[1],1.2])}}
  const e0=10.4,e1=22.4,et=16.6,yb=9.2,yt=12.85;wall(W+.2,et,e1,et,0,yb,terra);wall(e1,et,e1,et+8,0,yb,terra);for(const[u0,t0,u1,t1]of[[e0,et,e1,et],[e1,et,e1,et+8],[e0,et+8,e0,et]]){RGRN.quad(V(u0,t0,yb),V(u1,t1,yb),V(u1,t1,yt),V(u0,t0,yt),G2);const ox=t0===t1?0:u0===e1?.03:-.03,ot=t0===t1?-.03:0;RSTL.quad(V(u0+ox,t0+ot,yb+1.18),V(u1+ox,t1+ot,yb+1.18),V(u1+ox,t1+ot,yb+2.43),V(u0+ox,t0+ot,yb+2.43),K('#20292b'));for(let j=0;j<=4;j++){const f=j/4;tube(T3(lerp(u0,u1,f)+ox*2,lerp(t0,t1,f)+ot*2,yb),T3(lerp(u0,u1,f)+ox*2,lerp(t0,t1,f)+ot*2,yt),.03)}for(const y of[yb,yb+1.18,yb+2.43,yt])tube(T3(u0+ox*2,t0+ot*2,y),T3(u1+ox*2,t1+ot*2,y),.03)}R.quad(V(e0,et,yt),V(e1,et,yt),V(e1,et+8,yt),V(e0,et+8,yt),K('#a9aba8'));
  // Four panes over the east return. The middle row has vertical office blinds (Romainbehar, large stairs access).
  for(let k=0;k<4;k++){
   const a=e0+3*k+.12,b=a+2.76,w=b-a,p=(u,h)=>{const[x,n]=SP(u,et-.054);return[x,h,n]},lo=yb+1.25,hi=yb+2.36,t=K(k===2?'#426559':'#587c6a');
   F.part([p(a,lo),p(b,lo),p(b,hi),p(a,hi)],[ux*-1,0,-un],9,t,t,w,hi-lo,{wk:8,seed:hash(k)})}
  // Downpipe at the exposed end of the office, with straps at the joints.
  tube(T3(e1+.09,et-.11,2.4),T3(e1+.09,et-.11,13.7),.092);
  for(const y of[3.4,6.2,9.15,12.75])bx(RSTL,e1+.06,et-.10,y,.28,.24,.07,K('#484941'));
  flushTint('#2b3f3b');
  // maps and notices in their steel cases, along the side of the steps
  for(const[t,r,w,h]of[[6.9,RSGN.map,1.5,1.1],[8.6,RSGN.map,1.5,1.1],[10.1,RSGN.every,.95,1.34]]){const p=SP(-W-.42,t),y=hT(p[0],p[1])+1.05;bx(RSTL,-W-.36,t,y-.06,.06,w+.14,h+.12,K('#7d8388'));RSG.put(r,p[0]-px*.03,y,p[1]-pn*.03,A-Math.PI/2,w,h)}
  // floodlights on slim grey columns either side of the steps
  for(const[s,t]of[[-13.3,9.9],[W+2,8.3]]){const p=SP(s,t),g=hT(p[0],p[1]),y=13.0;tube(T3(s,t,g-.2),T3(s,t,g+5),.16);tube(T3(s,t,g+5),T3(s,t,y),.12);for(let k=0;k<8;k++){const f=k/8*Math.PI*2,c=Math.cos(f)*(k&1?1.35:.95),q=Math.sin(f)*(k&1?1.05:.7),z=y+.1+.3*(k&1);tube(T3(s,t,y-.15),T3(s+c,t+q,z),.035);bx(RSTL,s+c,t+q,z,.46,.34,.17,K('#34383a'));bx(RAIL_LIT,s+c,t+q,z-.02,.36,.24,.02,K('#ffe9c4'))}PLOB.push([p[0],p[1],.24])}
  tube(T3(W+.75,L-.3,2.15),T3(W+.75,L-.3,14.4),.5)/* the concrete column under the mast */;flushTint('#a9adac')}
 /* the canopy (p045): a thin straight edge high over the head of the steps, level, about 14 m; dark beams fan out from the hall and white cloth hangs in soft folds between them. A light truss lies on top with the name standing free before it */
 {const S0=-18.1,S1=27,TB=23,F_=s=>[15.54-.0683*s,14.8],PT=(s,q,g=0)=>{const[t,y]=F_(s);return[s+.27*(25-s)*q,lerp(t,TB,q),y-1.35*q-g]},cA=K('#c5bca9'),cB=K('#a89e89'),BL=K('#2a2e31'),nb=9,m=8,VV=p=>V(p[0],p[1],p[2]);
  for(let k=0;k<nb;k++){const a0=lerp(S0,S1,k/nb),a1=lerp(S0,S1,(k+1)/nb),sg=(f,q)=>.42*Math.sin(f*Math.PI)*(.35+.65*q);for(let i=0;i<m;i++){const f0=i/m,f1=(i+1)/m,s0=lerp(a0,a1,f0),s1=lerp(a0,a1,f1),c=cA.clone().lerp(cB,.5-.5*Math.cos((f0+f1)*Math.PI*1)*(i<m/2?1:-.3));for(const[q0,q1]of[[0,.5],[.5,1]])RINT.quad(VV(PT(s1,q0,sg(f1,q0))),VV(PT(s0,q0,sg(f0,q0))),VV(PT(s0,q1,sg(f0,q1))),VV(PT(s1,q1,sg(f1,q1))),c)}}
  {const B1=PT(S1,1,-.3),B0=PT(S0,1,-.3),Q=STN.roof;R.poly(Q.map(q=>new THREE.Vector2(...q)),[],15.12,K('#b4b7b5'));for(let i=1;i<Q.length;i++){const p=Q[i],q=Q[(i+1)%Q.length];RSTL.quad([p[0],13,-p[1]],[q[0],13,-q[1]],[q[0],15.12,-q[1]],[p[0],15.12,-p[1]],K('#8f9496'))}for(const[p,q,d]of[[PT(S0,0),PT(S1,0),0]]){RSTL.quad(V(p[0],p[1]-.06,p[2]-.02),V(q[0],q[1]-.06,q[2]-.02),V(q[0],q[1]-.06,q[2]+.3),V(p[0],p[1]-.06,p[2]+.3),K('#8f9496'));RSTL.quad(V(p[0],p[1]-.08,p[2]+.2),V(q[0],q[1]-.08,q[2]+.2),V(q[0],q[1]-.08,q[2]+.32),V(p[0],p[1]-.08,p[2]+.32),K('#dfe1df'))}
   // closed at the back, down from the ceiling of the hall
   RINT.quad(V(B0[0],TB,12.3),V(B1[0],TB,12.3),V(B1[0],TB,13.3),V(B0[0],TB,13.3),K('#8b8780'))}
  for(let k=0;k<=nb;k++){const s=lerp(S0,S1,k/nb),p=PT(s,0),q=PT(s,1),w=.17,d0=.34,d1=.62;for(const o of[-w,w])RSTL.quad(V(p[0]+o,p[1],p[2]-d0),V(q[0]+o,q[1],q[2]-d1),V(q[0]+o,q[1],q[2]+.1),V(p[0]+o,p[1],p[2]+.1),BL);RSTL.quad(V(p[0]-w,p[1],p[2]-d0),V(p[0]+w,p[1],p[2]-d0),V(q[0]+w,q[1],q[2]-d1),V(q[0]-w,q[1],q[2]-d1),BL);if(k&&k<nb)for(const f of[.3,.75]){const z=PT(s+1.6,f,.34);bx(RAIL_LIT,z[0],z[1],z[2]-.12,1.4,.14,.06,K('#fff6e6'))}}
  const top=s=>T3(s,F_(s)[0]+1.1,F_(s)[1]+1.55-.0022*(s-4)*(s-4)),lo=s=>T3(s,F_(s)[0]+.25,F_(s)[1]+.42),lo2=s=>T3(s,F_(s)[0]+2.3,F_(s)[1]+.42),NT=18;for(let i=0;i<NT;i++){const s=lerp(S0+1.5,S1-3,i/NT),e=lerp(S0+1.5,S1-3,(i+1)/NT),m=(s+e)/2;tube(top(s),top(e),.06);tube(lo2(s),lo2(e),.045);tube(lo(s),top(m),.032);tube(top(m),lo(e),.032);tube(lo2(s),top(m),.032)}
  // the name: slim letters 1.5 m high, each on its own two pins; places read off the photograph
  for(const[ch,m]of[['W',-10.6],['E',-8.55],['M',-6.7],['B',-4.75],['L',-3.1],['E',-1.6],['Y',.05],['P',2.95],['A',4.75],['R',6.75],['K',8.75]]){const s=8.45+(m-8.75)*.945,[t,y]=F_(s),r=RSGN.letters[ch],h=1.62,pw=h*r[2]/r[3];for(const o of[0,.05,.1]){const p=SP(s,t-.3+o);RSG.put(r,p[0],y+.05,p[1],A,pw,h,true)}for(const o of[-.3,.3])tube(T3(s+o,t-.18,y+.2),T3(s+o,t+.1,y+.2),.02)}
  const rs=17.2,[rt,ry]=F_(rs);{const p=SP(rs,rt+.1);RSG.put(RSGN.under,p[0],ry+.95,p[1],A,2.45,2.04,true);tube(T3(rs,rt+.2,ry+.3),T3(rs,rt+.2,ry+1.1),.05)}
  // concrete column at the head of the steps, the white mast on it, and the stays
  const mx=W+.75,mt=L-.3,mast=T3(mx,mt,27);{const g=new THREE.CylinderGeometry(.07,.42,23.4,16).translate(0,11.7,0),m=new THREE.Mesh(g,white);m.position.set(...V(mx,mt,13));m.castShadow=true;scene.add(m);const p=SP(mx,mt);PLOB.push([p[0],p[1],.55]);}// Cables terminate on a collar below the tip of the station mast.
  for(const y of[26.75,27.18])tube(T3(mx,mt,y),T3(mx,mt,y+.063),.277);
  flushTint('#dfe2e2');
  for(const s of[13.5,17,20.5,23.5,-3,2.5])tube(top(s),mast,.022);
  for(const q of[T3(4,38,14),T3(14,40,14)])tube(q,mast,.022);
  latticeRuns();
  tube(T3(W+12,15.6,hT(...SP(W+12,15.6))-.2),T3(W+12,15.6,14.8),.11);
  flushTint('#dfe2e2')}
 // blue name beam on white posts at the head of the steps, gate line and ticket hall behind it
 {bx(RSTL,-1,17.9,12.1,23.6,.5,.66,K('#0e2050'));bx(RSTL,-1,17.9,12.76,23.6,.3,.12,K('#3a3d3e'));bx(RSTL,-1,17.9,12.0,23.6,.54,.1,K('#a9aaa6'));const p=SP(-1.6,17.62);RSG.put(RSGN.station,p[0],12.13,p[1],A,14.4,.6);for(const s of[-12.2,-6.6,-1,4.6,10.2]){bx(RSTL,s,18.3,HALL_Y,.62,.62,4.2,K('#d3d4d1'));const q=SP(s,18.3);PLOB.push([q[0],q[1],.42]);
   // Small enamel instruction plates facing the stair, below the name beam.
   bx(RSTL,s,17.97,10.38,.295,.045,.55,K('#d1d2ca'));
   bx(RSTL,s,17.94,10.69,.265,.02,.22,K('#a93436'));
   bx(RSTL,s,17.94,10.43,.265,.02,.22,K('#21558c'))}
  // Camera housings and their short brackets on the posts below the blue beam.
  for(const s of[-12.2,10.2]){
   bx(RSTL,s,17.86,11.45,.12,.42,.10,K('#363b40'));bx(RSTL,s,17.65,11.47,.24,.39,.19,K('#c2c1bb'));
   bx(RSTL,s,17.445,11.48,.17,.035,.13,K('#25292c'));bx(RSTL,s,17.60,11.65,.26,.55,.035,K('#d5d7d4'))}
  for(let k=0;k<19;k++){const s=-12.6+k*1.02;bx(RSTL,s,32,HALL_Y,.24,1.7,1.02,K('#1d2023'));bx(RSTL,s,32,HALL_Y+1.02,.26,1.72,.03,K('#c9b02c'));bx(RSTL,s,31.3,HALL_Y+1.02,.20,.22,.12,K('#2a55c0'));if(k<18)bx(RGRN,s+.51,32.1,HALL_Y+.35,.72,.05,.7,K('#58666b'));const q=SP(s,32);PLOB.push([q[0],q[1],.55])}
  bx(RSTL,-3.4,33.2,12.0,20,.3,.5,K('#14307f'));for(const[s,r]of[[-10,RSGN.led[0]],[-6.6,RSGN.led[1]],[1,RSGN.led[2]],[4.4,RSGN.led[3]]]){const q=SP(s,32.6);RSG.put(r,q[0],11.1,q[1],A,2.7,.66)}{const q=SP(-3,32.98);RSG.put(RSGN.way,q[0],12.05,q[1],A,1.5,.42)}
  bx(RINT,-4,45,HALL_Y,30,.3,4,K('#aeb1af'));for(let k=0;k<3;k++){const q=SP(-12+k*4,44.8);RSG.put(RSGN.tickets,q[0],11.5,q[1],A,3.4,.57);bx(RAIL_LIT,-12+k*4,44.82,10.1,3,.04,1.2,K('#f0c98a'))}for(const[s,r]of[[3,RSGN.map],[5.6,RSGN.sorted],[7.6,RSGN.every]]){const q=SP(s,44.8);RSG.put(r,q[0],10.2,q[1],A,r===RSGN.map?2:1.1,1.5)}
  for(let t=21;t<44;t+=4.6)for(let s=-13;s<9;s+=5.4)bx(RAIL_LIT,s,t,13.12,2.4,.22,.07,K('#fff6e6'));
  // dark steel under the ceiling, columns, folded lattice gates at each side of the opening
  for(let t=20;t<46;t+=3.6)bx(RSTL,-4,t,12.72,34,.22,.5,K('#2c3034'));for(let s=-18;s<13;s+=6.2)bx(RSTL,s,32,12.95,.18,28,.3,K('#2c3034'));for(const t of[25,38])for(const s of[-13,-1,10]){bx(RSTL,s,t,HALL_Y,.5,.5,3.6,K('#c4c5c1'));bx(RSTL,s,t,HALL_Y,.54,.54,1.1,K('#5d666b'));const q=SP(s,t);PLOB.push([q[0],q[1],.45])}
  for(const s0 of[-11.6,-6.0,5.2]){const w=s0===-11.6?1.7:1.5;for(let k=0;k<=9;k++){const s=s0+k*w/9;tube(T3(s,18.55,HALL_Y),T3(s,18.55,HALL_Y+2.9),.016);if(k<9)for(let j=0;j<5;j++){tube(T3(s,18.55,HALL_Y+j*.58),T3(s+w/9,18.55,HALL_Y+(j+1)*.58),.009);tube(T3(s+w/9,18.55,HALL_Y+j*.58),T3(s,18.55,HALL_Y+(j+1)*.58),.009)}}}flushTint('#33383c');
  // tactile strip at the head of the steps; the one at their foot is part of the paving (osq in 03)
  for(const[t,y]of[[17.3,HALL_Y+.01]]){const q0=SP(-W,t),y0=t<0?hT(...SP(0,t))+.02:y;RSTL.quad(V(-W,t,y0),V(W,t,y0),V(W,t+.8,y0),V(-W,t+.8,y0),K('#a59a86'))}}
 /* ---- platforms ---- */
 const YP=5.86,cans=ST.can.map(c=>({o:pts(c.p),h:c.h.map(pts)})),under=(x,n)=>cans.some(c=>inPoly(c.o,x,n)&&!c.h.some(h=>inPoly(h,x,n)))||inPoly(hall,x,n),CH=[];for(const c of D.chains)for(let i=0;i<c.length;i+=3)CH.push([c[i],c[i+1],c[i+2]]);const trk=(x,n)=>{let b=99;for(const c of CH){const d=Math.abs(c[0]-x)+Math.abs(c[1]-n)<18?Math.hypot(c[0]-x,c[1]-n):99;if(d<b)b=d}return b},trkL=(x,n)=>{let b=99;for(const c of D.chains)for(let i=3;i<c.length;i+=3){if(Math.abs(c[i]-x)>16||Math.abs(c[i+1]-n)>16)continue;const ax=c[i-3],an=c[i-2],ex=c[i]-ax,en=c[i+1]-an,u=clamp(((x-ax)*ex+(n-an)*en)/(ex*ex+en*en||1),0,1);b=Math.min(b,Math.hypot(x-ax-ex*u,n-an-en*u))}return b};
 for(const c of cans){RINT.poly(c.o,c.h,8.98,K('#dfe1de'),false);R.poly(c.o,c.h,9.35,K('#6d7072'));for(const r of[c.o,...c.h]){const o=r.slice();if(THREE.ShapeUtils.isClockWise(o)!==(r!==c.o))o.reverse();for(let i=0;i<o.length;i++){const p=o[i],q=o[(i+1)%o.length];RSTL.quad([p.x,8.72,-p.y],[q.x,8.72,-q.y],[q.x,9.42,-q.y],[p.x,9.42,-p.y],RNAVY)}}}
 const eU=[],eP=[];D.plats.forEach((p,pi)=>{const o=pts(p.p);if(THREE.ShapeUtils.isClockWise(o))o.reverse();const wp=pi>1,y=wp?YP:p.y+.42;DK.poly(o,[],y,wp?K('#66666a'):K('#a39d92'));p.y=y-.95;
  for(let i=0;i<o.length;i++){const a=o[i],b=o[(i+1)%o.length],l=Math.hypot(b.x-a.x,b.y-a.y);if(l<.05)continue;const nx=(b.y-a.y)/l,nn=-(b.x-a.x)/l,mx=(a.x+b.x)/2,mn=(a.y+b.y)/2;RSTL.quad([a.x,y-1.7,-a.y],[b.x,y-1.7,-b.y],[b.x,y,-b.y],[a.x,y,-a.y],K('#6a665f'));if(l>5&&trkL(mx+nx*1.4,mn+nn*1.4)<2.4){const Z=(e,w)=>[e.x-nx*w,y+.012,-(e.y-nn*w)],f=[Z(a,0),Z(b,0),Z(b,1.5),Z(a,1.5)],u=l/1.5;for(const k of[0,1,2,0,2,3]){eP.push(...f[k]);eU.push(k===1||k===2?u:0,k>1?1:0)}RSTL.quad([a.x+nx*.06,y-.18,-a.y-nn*.06],[b.x+nx*.06,y-.18,-b.y-nn*.06],[b.x+nx*.06,y+.01,-b.y-nn*.06],[a.x+nx*.06,y+.01,-a.y-nn*.06],K('#d8d5cc'))}}
  // furniture down the middle of each island
  let cx=0,cn=0,best=0,dir=0;for(const q of o){cx+=q.x/o.length;cn+=q.y/o.length}for(let i=0;i<o.length;i++){const q=o[(i+1)%o.length],l=Math.hypot(q.x-o[i].x,q.y-o[i].y);if(l>best){best=l;dir=Math.atan2(q.y-o[i].y,q.x-o[i].x)}}const c=Math.cos(dir),s=Math.sin(dir);let k=0;for(let u=-75;u<76;u+=5.4){let v0=null,v1=null;for(let w=-16;w<16;w+=.35)if(inPoly(o,cx+c*u-s*w,cn+s*u+c*w)){if(v0===null)v0=w;v1=w}if(v0===null||v1-v0<3.2)continue;const w=(v0+v1)/2,x=cx+c*u-s*w,n=cn+s*u+c*w,cov=under(x,n),z=k++;if([[0,0],[2,2],[-2,2],[2,-2],[-2,-2]].some(([e,f])=>inPoly(WHD,x+e,n+f)))continue;
   if(cov){RSTL.box(x,n,y,.30,.30,3.1,dir,RNAVY);RSTL.box(x,n,y+1.35,.32,.32,.28,dir,K('#b9bcbd'));RSTL.box(x,n,y+2.95,.34,v1-v0-1.2,.17,dir,RNAVY);const q=z%5;for(const g of[-1.35,1.35])RAIL_LIT.box(x+c*g,n+s*g,y+3.0,1.5,.16,.06,dir,K('#fff6e6'));
    const X=x+c*2.7,N_=n+s*2.7;if(q===0){RSG.put(RSGN.led[[0,0,0,0,1,2,3,3][pi]],X,y+2.35,N_,dir+Math.PI/2,1.9,.46,true)}else if(q===1){RSTL.box(X,N_,y+.42,2.1,.5,.06,dir,K('#2b3c66'));RSTL.box(X,N_,y+.45,2.1,.06,.45,dir,K('#2b3c66'));for(const g of[-.8,0,.8])RSTL.box(X+c*g,N_+s*g,y,.06,.4,.42,dir,K('#6f757a'))}else if(q===2){RSTL.box(X,N_,y+.55,1.9,.10,1.5,dir,K('#e8eae8'));for(const h of[0,Math.PI]){const m=dir+h;RSG.put(RSGN.name,X+Math.sin(m)*.06,y+.62,N_-Math.cos(m)*.06,m,1.6,1.34)}}else if(q===3){RSTL.box(X,N_,y,.42,.34,2.1,dir,K('#c9ced2'));for(const h of[0,Math.PI]){const m=dir+h;RSG.put(RSGN.help,X+Math.sin(m)*.18,y+.9,N_-Math.cos(m)*.18,m,.40,.8)}}else{RSTL.box(X,N_,y+.5,2.5,.12,1.6,dir,K('#868c91'));for(const h of[0,Math.PI]){const m=dir+h;for(const[g,r]of[[-.62,RSGN.sorted],[.62,RSGN.every]])RSG.put(r,X+Math.sin(m)*.07+Math.cos(m)*g,y+.6,N_-Math.cos(m)*.07+Math.sin(m)*g,m,1.0,1.4)}}
    if(z%3===1)RSG.put(pi===5?RSGN.jub:pi===4?RSGN.jubN:RSGN.met,x-c*1.9,y+2.5,n-s*1.9,dir+Math.PI/2,1.5,.39,true);if(z%4===2)RSG.put(RSGN.way,x-c*2.6,y+2.35,n-s*2.6,dir+Math.PI/2,1.3,.4,true)}
   else if(z%3===0){tube(v(x,y,n),v(x,y+4.6,n),.055);for(const g of[-1,1]){tube(v(x,y+4.5,n),v(x-s*g*1.1,y+4.75,n+c*g*1.1),.03);RAIL_LIT.box(x-s*g*1.1,n+c*g*1.1,y+4.68,.24,.5,.06,dir,K('#fff1d6'))}tube(v(x+c*.25,y+3.6,n+s*.25),v(x,y+3.6,n),.03);RSTL.box(x+c*.32,n+s*.32,y+3.5,.34,.13,.13,dir,K('#e4e6e6'))}
   else if(z%3===1){RSTL.box(x,n,y+.42,1.9,.5,.06,dir,K('#3a4048'));RSTL.box(x,n,y+.45,1.9,.06,.45,dir,K('#3a4048'));for(const g of[-.7,.7])RSTL.box(x+c*g,n+s*g,y,.06,.4,.42,dir,K('#6f757a'))}
   else{tube(v(x-c*.7,y,n-s*.7),v(x-c*.7,y+2.3,n-s*.7),.035);tube(v(x+c*.7,y,n+s*.7),v(x+c*.7,y+2.3,n+s*.7),.035);RSG.put(wp?RSGN.name:RSGN.wst,x,y+(wp?1.05:1.9),n,dir,wp?1.45:2.4,wp?1.21:.21,true)}}});
 // the stairwells between the platform halves: floor filled, a flight with yellow nosings climbing to the hall
 for(const[g,e]of[[[-20,827.9,-4.7,819.7,-2.8,823.2,-18.1,831.4],1],[[-69.9,854.6,-47.3,842.4,-45.5,845.7,-68.1,857.9],1],[[-59.3,869,-40.2,857.1,-38.9,859.5,-58.7,870.1],1],[[-12.4,842,2.9,833.8,4.7,837.2,-10.6,845.4],1]]){const o=pts(g);DK.poly(o,[],YP-.01,K('#66666a'));const w0=[(g[0]+g[6])/2,(g[1]+g[7])/2],w1=[(g[2]+g[4])/2,(g[3]+g[5])/2],l=Math.hypot(w1[0]-w0[0],w1[1]-w0[1]),d=Math.atan2(w1[1]-w0[1],w1[0]-w0[0]),c=Math.cos(d),s=Math.sin(d),wd=Math.min(3.0,Math.hypot(g[6]-g[0],g[7]-g[1])-.4),n=20,f=Math.max(1.5,l-8.5);
  for(let i=0;i<n;i++){const u=f+i*.30,x=w0[0]+c*u,q=w0[1]+s*u;RSTL.box(x,q,YP,.30,wd,(i+1)*.167,d,K('#77746f'));RSTL.box(x-c*.13,q-s*.13,YP+(i+1)*.167,.05,wd,.006,d,K('#e2bb1c'))}
  for(const k of[-1,1]){const x=-s*k*(wd/2+.12),q=c*k*(wd/2+.12);RSTL.quad([w0[0]+c*f+x,YP,-(w0[1]+s*f+q)],[w0[0]+c*(f+6)+x,YP,-(w0[1]+s*(f+6)+q)],[w0[0]+c*(f+6)+x,YP+3.1,-(w0[1]+s*(f+6)+q)],[w0[0]+c*f+x,YP+1.0,-(w0[1]+s*f+q)],K('#5b4a42'));tube(v(w0[0]+c*f+x,YP+1.05,w0[1]+s*f+q),v(w0[0]+c*(f+5)+x,YP+3.0,w0[1]+s*(f+5)+q),.035)}
  RSG.put(RSGN.way,w0[0]+c*f,YP+2.45,w0[1]+s*f,d-Math.PI/2,1.5,.46,true)}
 flushTint('#5d656c');
 // platform edge: white coping, ribbed strip with the yellow line, buff tactile
 {const[c,g]=canv(256,256);g.fillStyle='#d6d3ca';g.fillRect(0,0,256,256);g.fillStyle='#cbb58e';g.fillRect(0,0,256,96);for(let i=0;i<16;i++)for(let j=0;j<6;j++){g.fillStyle=(i+j)&1?'#b9a27a':'#dcc7a0';g.fillRect(i*16+4,j*16+4,8,8)}g.fillStyle='#74777a';g.fillRect(0,96,256,112);for(let j=0;j<7;j++){g.fillStyle='#4e5154';g.fillRect(0,98+j*16,256,6)}g.fillStyle='#e6bf1d';g.fillRect(0,150,256,20);g.fillStyle='rgba(60,54,44,.35)';for(let i=0;i<70;i++)g.fillRect(rnd()*256,rnd()*256,2+rnd()*7,1+rnd()*3);g.fillStyle='rgba(40,38,34,.8)';g.fillRect(0,208,2,48);g.fillRect(128,208,2,48);
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(eP,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(eU,2));G.computeVertexNormals();const m=new THREE.Mesh(G,M(0xffffff,.8,0,{map:tex(c,true,true),side:2}));m.receiveShadow=true;scene.add(m)}
 // lamps under every canopy also light the ground map
 {const T=U.uLight.value,c=T.image,g=c.getContext('2d'),k=.65;g.globalCompositeOperation='lighter';for(const q of[...rLitP(RAIL_LIT)]){const X=(q[0]-TR.x0)*k,Y=(TR.n0-q[1])*k,r=8*k,G=g.createRadialGradient(X,Y,0,X,Y,r);G.addColorStop(0,'rgba(255,240,214,.85)');G.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=G;g.fillRect(X-r,Y-r,2*r,2*r)}T.needsUpdate=true}}
