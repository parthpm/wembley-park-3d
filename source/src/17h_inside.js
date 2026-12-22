/* ---------- behind the glass, part 4: the people in the shops ----------
   Staff behind the counter, somebody at the till, guests at the tables: the same bodies, clothes and movements as the crowd outside, put where the room's own plan says.
   They come and go with the room; those with two places to be walk between them. */
if(RO.L.length){if(RO.wait)await RO.wait;
 const M_=k=>AX['Male_Adult_'+k],F_=k=>AX['Female_Adult_'+k],WHO=[M_('01'),F_('05'),M_('03'),F_('09'),M_('07'),F_('12'),M_('16'),F_('14'),M_('09'),F_('17'),M_('12'),F_('02'),M_('20'),F_('08'),M_('10'),AX.Business_Female_01,M_('17'),AX.Business_Male_05].filter(a=>a!==undefined),STAFF=[F_('09'),M_('10'),F_('14'),M_('16'),F_('05'),M_('12'),F_('12'),M_('07')].filter(a=>a!==undefined),SUIT=[AX.Business_Male_06,AX.Business_Female_01,AX.Business_Male_05].filter(a=>a!==undefined),SPORT=[AX.Sports_Male_04,AX.Sports_Female_02].filter(a=>a!==undefined);
 const EMP={cafe:'#1d1e20',rest:'#17181a',fast:'#1c1d20',hall:'#1b1c1e',pub:'#232427',groc:'#26384f',pharm:'#e6e8e8',hair:'#1a1b1d',beauty:'#efeeea'},HERE=new Map(),TWO=Math.PI*2;let turn_=0;
 const make=r=>{const L=[];r.folk.forEach((f,i)=>{if(!f||f.z>r.D-.25&&f.role!=='staff'||f.z<.2||Math.abs(f.x)>r.W/2-.2)return;const h=(r.i*.618+i*.377)%1,set=f.role==='staff'?STAFF:f.role==='suit'?SUIT:f.role==='sport'?SPORT:WHO,a=set[(r.i*5+i*7)%set.length],w=CROWD.wear(a);if(f.role==='staff'){const c=K(EMP[r.k]||'#22252a');w[0]=c.r;w[1]=c.g;w[2]=c.b;w[3]=1;w[8]=0}
   const at=(x,z)=>[r.x+r.rx*x-r.ox*z,r.n+r.rn*x-r.on*z],p=at(f.x,f.z),vx=r.rx*f.fx-r.ox*f.fz,vn=r.rn*f.fx-r.on*f.fz,yaw=Math.atan2(vn,vx),pr=f.c==='tx'||f.c==='st'||f.c==='sp'||f.c==='ph'?PR_.PHONE:f.c==='sd'||f.c==='dr'?PR_.CUP:0,A=AV[a],c=A.cl[f.c]?f.c:'i1';
   L.push({x:p[0],n:p[1],gx:p[0],gn:p[1],yaw,y0:yaw,yy:r.y+(f.up||0),a,ad:a,am:a,c,cm:c,sit:1,inside:1,r:f.run?1:.75+h*.5,sc:.96+h*.07,ph:h,wp:h,pr,pm:pr,w,wm:w,ax:0,axm:0,le:0,sw:0,bd:0,ag:1,ao:0,re:0,vl:0,vx:0,vn:0,k:1,hy:0,ls:h*99,hs:f.sit?(i&1?1:-1)*.5:0,st:A.cl.w1.st*A.sc,go:f.to?{A:p,B:at(...f.to),ya:yaw,t:4+h*9,s:0,at:0}:null,up:f.up||0})});return L};
 const old=movePeople;movePeople=(dt,T)=>{RO.tick();
  // the nearest dozen rooms have people in them; the rest are too far off to tell
  if((turn_++)%10===0||Q.has('shot')){const want=RO.L.filter(r=>r.sl[0]&&r.see&&r.d<58).sort((a,b)=>a.d-b.d).slice(0,mobile?4:12);for(const[r,L]of HERE)if(!want.includes(r)&&!(r.d<66&&r.see&&r.sl[0])){for(const p of L){const i=STILL.indexOf(p);if(i>=0)STILL.splice(i,1);claim(p,0)}HERE.delete(r)}for(const r of want)if(!HERE.has(r)&&r.folk){const L=make(r);HERE.set(r,L);STILL.push(...L);if(!Q.has('shot'))break}}
  // staff who move: stand a while, turn, a few steps along the counter, turn back
  for(const L of HERE.values())for(const p of L){const g=p.go;if(!g)continue;const cl=AV[p.a].cl;g.t-=dt;if(g.s===0){if(g.t<0){g.s=1;g.to=g.at?g.A:g.B}continue}const dx=g.to[0]-p.x,dn=g.to[1]-p.n,d=Math.hypot(dx,dn);
    if(g.s===1||g.s===2){const w=g.s===1&&d>.05?Math.atan2(dn,dx):g.ya;let e=w-p.yaw;e=Math.atan2(Math.sin(e),Math.cos(e));p.yaw+=clamp(e,-3.4*dt,3.4*dt);if(g.s===1){if(p.c!=='w1'){p.c=p.cm='w1';p.r=0;p.wp=0}if(Math.abs(e)<.7){const v=Math.min(1,d*2+.15)*.95*dt,m=Math.min(d,v);p.x+=dx/(d||1)*m;p.n+=dn/(d||1)*m;p.wp+=m/(cl.w1.st*AV[p.a].sc*p.sc)}else p.wp+=dt*.35;if(d<.04){g.s=2;p.c=p.cm='i2';p.r=.9;p.wp=(p.ls%1)-T/cl.i2.dur*.9}}else if(Math.abs(e)<.04){p.yaw=g.ya;g.s=0;g.at^=1;g.t=5+(p.ls*7+T)%9}}p.gx=p.x;p.gn=p.n}
  old(dt,T)};
 RO.HERE=HERE;
 // everybody is drawn after the rooms and before the lids that close the windows, so people indoors stay visible
 for(const A of AV)for(const m of A.M)m.renderOrder=-8;for(const m of PB.far)m.renderOrder=-8;for(const S of KIT.S)S.m.renderOrder=-8}
