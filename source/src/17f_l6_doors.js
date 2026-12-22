/* ---------- life, part 6: doors, deliveries, tables, buses and the gym ---------- */
if(LSC){const{actor,scene,door,at,wrap,R,unseen,enter,exit,dp}=LSC,M_=k=>AX['Male_Adult_'+k],F_=k=>AX['Female_Adult_'+k],PI=Math.PI,day=(a,b)=>tod>a&&tod<b,dry=()=>wx!=='rain',keep=SCN.keep,leave=SCN.leave;
 // both hands on the sides of a box carried against the stomach
 const box=(a,on,y=1.0)=>{if(!on){a.drop();a.lnT=0;return}for(const e of[0,1])a.hand(e,1,.37,y,(e?1:-1)*.30,.45,{d:[.9,-.1,(e?-1:1)*-.1],n:[0,-.1,e?-1:1],e:[-.7,-.8,(e?.2:-.2)],rt:4});a.lnT=-.05};
 const between=(a,k,dy=-.12,da=PI/2,sc=1)=>{const h=a.hd;LPROP.at(k,(h[0].kx+h[1].kx)/2,(h[0].ky+h[1].ky)/2+dy,(h[0].kn+h[1].kn)/2,a.yaw+da,sc)};
 // a loose bag in the right hand
 const inHand=(a,k,dy=0,s=1)=>LPROP.at(k,a.hd[s].kx,a.hd[s].ky+dy,a.hd[s].kn,a.yaw);
 const lob={k:'leafl',bk:'lobby',w:.87,h:2.42,off:.10,always:false,pair:1,dy:.01};
 const lobby=(s,x,n,a)=>door(s,x+Math.sin(a)*.87,n-Math.cos(a)*.87,a,lob);
 /* ---- couriers: ride up, look at the phone, carry the bag to the door, wait, hand it over, ride off ---- */
 const courier=(id,dx,dn,a0,P,Q,o={})=>{const c0=Math.cos(a0),z0=Math.sin(a0),s=scene(id,{x:dx+c0*4,n:dn+z0*4,r:4,gap:20,when:()=>day(10,23)});const c=actor(s,{a:o.a??M_('12'),sc:1,ax:0,gait_:'wf'}),h=actor(s,{a:o.b??F_('17'),sc:.98,gait_:'ws',pr0:0,ax:0});s.A=[c,h];keep.push([dx+c0*2,dn+z0*2,2.4],[P[P.length-2],P[P.length-1],1.8]);
  const b=LRIDE.make(1,o.col||'#2f5a48'),d=lobby(s,dx,dn,a0),park=[P[P.length-2],P[P.length-1]];s.init=()=>{Object.assign(b,{x:P[0],n:P[1],a:Math.atan2(P[3]-P[1],P[2]-P[0]),v:3,mt:1,sb:1,lf:1,rf:1,on:true,lean:0,path:null})};s.f.bag=0;
  c.script=function*(c){at(c,b.x,b.n,b.a);c.lp.fill(0);LRIDE.start(c,b);b.mt=b.sb=b.lf=b.rf=1;b.v=3;c.bkm=2;c.hipW=1;yield LRIDE.go(b,P.slice(2),4);yield*LRIDE.off(c,b);b.a=c.yaw;b.rider=null;c.drop();yield .6;c.rest('tx');c.pr=PR_.PHONE;s.f.box=1;yield 3;c.pr=0;c.rest('i1');
   /* out comes the bag */yield .3;c.play('dt',1.15);yield 1.6;s.f.bag=1;yield c.done;yield c.go(...dp(d,1.25,d.w*1.25),{f:a0+PI,v:1.05});c.hand(1,0,dx+c0*.12-z0*1.95,hP(dx,dn)+1.32,dn+z0*.12+c0*1.95,0,{rt:3});yield .9;c.drop(1);yield .4;c.rest('tx');yield .4;c.rest('i1');s.f.ring=1;yield()=>s.f.met;c.watch(h);
   // hand to hand
   const mx=()=>(c.x+h.x)/2,mn=()=>(c.n+h.n)/2;c.hand(0,0,mx(),c.y+1.02,mn(),.6);yield .8;s.f.bag=2;c.drop(0);yield .5;c.over('wv1',2,1.2);yield 1.3;c.over(null);c.eye=null;s.f.bye=1;const p=LRIDE.side(c,b);yield c.go(p[0],p[1],{f:b.a,v:1.05});c.bkm=4;yield .7;c.bkm=0;yield*LRIDE.on(c,b);LRIDE.go(b,Q,4.2);yield()=>!b.path||c.d0>4900||c.d0>1500&&!camSees(c.x,c.y+1,-c.n,4)||SCN.dbg&&!b.path;c.show=false;c.ride=0;c.bkm=0;c.hipT=c.hipW=0;for(const e of c.fT)e.w=e.tw=0;b.on=false};
  h.script=function*(h){h.show=false;yield()=>s.f.ring;yield 3.5;h.idle='i1';yield()=>!d.use;d.use=1;d.tg=1;at(h,...dp(d,-1,d.w*.5),a0);yield .4;yield h.line([...dp(d,.42,d.w*.55)],{v:.8,f:a0});h.watch(c);yield h.to(c.x,c.n);s.f.met=1;h.hand(1,0,(c.x+h.x)/2,h.y+1.04,(c.n+h.n)/2,.6);yield()=>s.f.bag===2;yield .5;h.drop(1);yield()=>s.f.bye;yield .4;h.eye=null;yield h.face(a0+PI);yield h.line(dp(d,-1,d.w*.5),{v:.8});h.show=false;d.tg=0;d.use=0};
  s.pre=(s,dt)=>{LRIDE.tick(c,b,dt);if(s.f.bag===1&&!c.hd[0].tw){/* held a little out from the leg */}};
  s.draw=()=>{LRIDE.draw(b);if(c.show){const A=AV[c.a],q=c.hd;joint(A,c.fa,0,_kp,_kq);const cc=Math.cos(c.yaw),z=Math.sin(c.yaw);toWorld(c.x,c.y,c.n,cc,z,c.sc);LPROP.q.setFromAxisAngle(_ky,c.yaw).multiply(_kq);LPROP.set('box',_kp.x,_kp.y+.05,-_kp.z,c.sc)}if(s.f.bag===1)inHand(c,'sbag',0,0);else if(s.f.bag===2&&h.show)inHand(h,'sbag',0,1)};return s};
 courier('courier',141.9,348.9,.04,[168,372,160,366,151,357.5,146.8,352.6],[147.5,345,152,338,166,330,184,325],{});
 keep.push([-7,656,2.2],[0,645,2.6]);courier('courier2',16.6,642.9,-1.54,[-9,662,-4,652,4,641,11.6,638.4],[18,636,24,630,24,600],{a:M_('04'),b:M_('10'),col:'#25425e'});
 /* ---- home again, and out: people at the doors of the flats ---- */
 const flat=(id,x,n,a,out,A)=>{const s=scene(id,{x:x+Math.cos(a)*3,n:n+Math.sin(a)*3,r:3,gap:14,when:()=>day(6.5,23.5)}),p=actor(s,{a:A[0],gait_:'w2'}),q=actor(s,{a:A[1],gait_:'wb'});s.A=[p,q];keep.push([x+Math.cos(a)*1.6,n+Math.sin(a)*1.6,2.1]);const d=lobby(s,x,n,a);
  p.script=function*(p){p.show=false;yield 2+R()*4;yield*exit(p,d);p.pr=PR_.PHONE;p.rest('tx');yield p.go(...dp(d,3,-.4));yield 2.6;p.pr=0;p.rest('i1');yield*leave(p,out[0],out[1])};
  q.script=function*(q){q.show=false;yield 14;yield()=>unseen(out[2],out[3])||s.t>50;at(q,out[2],out[3],a+PI);q.pr=PR_.TOTE;yield q.go(...dp(d,1.9,d.w*1.3),{f:a+PI});/* keys */q.hand(0,1,.24,1.02,-.03,.4);q.nodT=.45;yield 1.6;q.drop(0);q.nodT=0;yield*enter(q,d);q.pr=0};return s};
 flat('home1',-56.9,378.8,.02,[-43,361,-42,397],[F_('05'),M_('03')]);flat('home2',192.2,242.7,-3.12,[187.4,214,186.9,217],[M_('01'),F_('09')]);
 /* ---- hotel terrace: a waiter brings coffee to two guests, who drink it ---- */
 {const s=scene('cafe',{x:8,n:578,r:3,gap:8,when:()=>day(8,21.5)&&dry()}),w=actor(s,{a:AX.Business_Male_06,sc:1,gait_:'w2',ax:0,nobody:1}),g1=actor(s,{a:F_('12'),sc:1,ax:0}),g2=actor(s,{a:M_('09'),sc:.99,ax:0});s.A=[w,g1,g2];keep.push([8.6,578.4,1.7],[8.4,581.5,2]);
  const d=lobby(s,10.4,581.5,-3.12),MG=[0,1].map(()=>({st:0,x:0,y:0,n:0}));let T_=null,S1=null,S2=null;
  s.ready=()=>{let b=1e9;for(const q of PITEMS)if(q[0]==='table'){const e=Math.hypot(q[1]-8.6,q[2]-578.6);if(e<b){b=e;T_=q}}const L=(window.SEAT_||[]).filter(q=>Math.hypot(q[0]-T_[1],q[1]-T_[2])<1);S1=L[0];S2=L[1]};
  s.init=()=>{for(const m of MG)m.st=0;s.f.tray=1};
  const seat=(a,S,c)=>{at(a,S[0]-Math.cos(S[2])*.02,S[1]-Math.sin(S[2])*.02,S[2]);a.fix=1;a.sit_=1;a.idle=c;a.clip(c,.01);a.free=false};
  const spot=(S,k)=>{const e=Math.atan2(S[1]-T_[2],S[0]-T_[1]);return[T_[1]+Math.cos(e+.55)*.20,hP(T_[1],T_[2])+.748,T_[2]+Math.sin(e+.55)*.20]};
  const guest=(a,S,k,clips)=>function*(a){seat(a,S(),clips[0]);a.watch(k?g1:g2);yield()=>MG[k].st===2;a.watch(w);yield 2;a.watch(k?g1:g2);for(let j=0;j<7;j++){a.rest(clips[j%clips.length]);yield 3+R()*4;const m=MG[k];/* reach, lift, sip, put it back */a.hand(1,0,m.x,m.y+.05,m.n,.5,{rt:2.4});yield 1;m.st=3;a.hand(1,2,.235,1.515,.02,.55,{d:[-.15,.35,-.9],n:[-.7,.2,.2],e:[-.3,-.7,.8],rt:3});yield 1.0;a.nodT=-.22;yield 1.1;a.nodT=0;a.hand(1,0,m.x,m.y+.05,m.n,.5);yield .95;m.st=2;a.drop(1);yield .3}};
  g1.script=guest(g1,()=>S1,0,['sr','sb','sl']);g2.script=guest(g2,()=>S2,1,['s2','sr','sb']);
  w.script=function*(w){w.show=false;yield 3;w.trayOn=1;yield*exit(w,d);const e=Math.atan2(581-T_[2],6.6-T_[1]),P=[T_[1]+Math.cos(e)*.98,T_[2]+Math.sin(e)*.98];yield w.go(P[0],P[1],{v:.92,tight:1});yield w.to(T_[1],T_[2]);w.watch(g1);yield .5;for(const k of[0,1]){const m=MG[k],q=spot(k?S2:S1,k);w.hand(1,0,w.hd[0].kx,w.hd[0].ky+.08,w.hd[0].kn,.55);yield .75;m.st=1;w.lnT=.34;w.hand(1,0,q[0],q[1]+.07,q[2],.55,{rt:2.6});yield 1.15;m.st=2;m.x=q[0];m.y=q[1];m.n=q[2];w.drop(1);w.lnT=0;yield .5;w.watch(k?g1:g2)}w.rest('ls');yield 2.2;w.over('lb',4);yield 1.2;w.over(null);w.eye=null;w.rest('i1');w.trayOn=2;yield .5;yield*enter(w,d);w.trayOn=0;s.f.served=1;yield 30};
  s.pre=()=>{if(w.trayOn===1&&w.show)w.hand(0,1,.30,1.17,-.30,.12,{d:[.85,.05,-.4],n:[0,1,0],e:[-.4,-1,-.2],rt:9});else if(w.trayOn===2&&w.show){/* empty, flat against the side */w.hand(0,1,.05,.80,-.30,.7,{e:[-1,-.4,-.3]})}};
  s.draw=()=>{const h=w.hd[0];if(w.show&&w.trayOn===1){LPROP.at('tray',h.kx,h.ky+.012,h.kn,w.yaw);for(const k of[0,1])if(!MG[k].st)LPROP.at('mug',h.kx+(k?.07:-.07),h.ky+.022,h.kn+(k?.02:-.03),k)}else if(w.show&&w.trayOn===2){LPROP.q.set(0,Math.sin(w.yaw/2),0,Math.cos(w.yaw/2)).multiply(LPROP.q2.set(Math.SQRT1_2,0,0,Math.SQRT1_2));LPROP.set('tray',h.kx,h.ky-.08,h.kn)}
   for(const k of[0,1]){const m=MG[k],a=k?g2:g1;if(m.st===1)LPROP.at('mug',w.hd[1].kx,w.hd[1].ky-.05,w.hd[1].kn,1);else if(m.st===2)LPROP.at('mug',m.x,m.y,m.n,k*2);else if(m.st===3){const c=a.hd[1];LPROP.at('mug',c.kx,c.ky-.035,c.kn,a.yaw)}}}}
 /* ---- a van driver carries crates to the hotel door ---- */
 {const vx=4.5,vn=590.4,va=PI/2,s=scene('van',{x:6,n:585.5,r:4,gap:25,when:()=>day(6,20)}),a=actor(s,{a:M_('18'),sc:1.02,gait_:'w1',ax:0});s.A=[a];keep.push([vx,586.2,2],[8.3,584.4,1.7]);
  // the van itself is parked for good, with the parked cars, so it is drawn and solid like them
  {const mod=MOD[KIND('van')],o=new THREE.Object3D(),W=[];o.position.set(vx,hT(vx,vn)+.012,-vn);o.rotation.set(0,va,0);o.updateMatrix();for(let k=0;k<4;k++){const f=k<2,q=k&1?-1:1,m=new THREE.Matrix4().makeRotationY(q!==mod.side?PI:0);m.setPosition(f?mod.ff:mod.ff-mod.wb,mod.wr,q*mod.tr);W.push(m.premultiply(o.matrix))}PKC.push({m:o.matrix.clone(),W,mod,col:K(VANL[0][0]),row:1,x:vx,y:o.position.y,z:-vn,a:va});SOLQ.push([vx,vn-1.75,vx,vn+1.75,1.02])}
  const A0=[vx-.1,586.9],B0=[8.55,584.55],C=[0,1,2,3].map(i=>({i,at:0}));s.init=()=>{for(const c of C)c.at=0};
  const lift=function*(a,x,n,y,c,down){a.lnT=.2;if(y<.55){a.hold('ci',1.2);yield .55}const e=Math.atan2(n-a.n,x-a.x);for(const q of[0,1]){const z=(q?-1:1)*.30;a.hand(q,0,x-Math.sin(e)*z,hP(x,n)+y+.13,n+Math.cos(e)*z,.5,{rt:3})}if(!down){yield .85;c.at=1;box(a,1);if(y<.55){a.play('co',1.3);yield 1.3}else yield .6}else{if(y<.55)yield .7;yield .55;c.at=2;a.drop();if(y<.55){a.play('co',1.3);yield 1.1}else yield .4}a.lnT=down?0:-.05;a.rest('i1')};
  const ht=k=>k*.262;
  a.script=function*(a){at(a,vx+1.6,588.6,-PI/2);yield 1.5;for(let i=0;i<4;i++){yield a.go(A0[0]+.05,A0[1]-.72,{f:PI/2,tight:1});yield*lift(a,A0[0],A0[1],ht(3-i),C[3-i],0);yield a.go(B0[0]-.72,B0[1],{f:0,v:.86});yield*lift(a,B0[0],B0[1],ht(i),C[3-i],1);C[3-i].k=i}
   a.play('ld');yield a.done;yield a.go(vx+1.7,589.6,{});a.rest('tx');a.pr=PR_.PHONE;yield 14;a.pr=0;a.rest('i1');yield 1};
  s.pre=()=>{};s.draw=()=>{for(const c of C)if(c.at===0)LPROP.at('crate',A0[0],hP(...A0)+ht(c.i),A0[1],.03*c.i);else if(c.at===2)LPROP.at('crate',B0[0],hP(...B0)+ht(c.k),B0[1],PI/2+.04*c.k-.05);else between(a,'crate',-.13)}}
 /* ---- Buzz Gym: in with a bag, out with a bottle; and a runner who stretches first ---- */
 {const x=43.2,n=274.33,s=scene('gym',{x,n:278,r:4,gap:12}),d=door(s,x+.92,n,PI/2,{k:'leafg',off:.27,always:false,pair:1,h:2.4}),a=actor(s,{a:AX.Sports_Male_04,gait_:'w2',ax:0}),b=actor(s,{a:AX.Sports_Female_02,gait_:'w3',ax:0}),c=actor(s,{a:M_('10'),gait_:'w1',ax:0});s.A=[a,b,c];keep.push([x,276.5,2.6],[49.4,282.8,2]);
  a.script=function*(a){at(a,31,286.4,-.5);a.pr=PR_.BAG;yield a.go(...dp(d,1.6,1.5));yield*enter(a,d);a.pr=0};
  b.script=function*(b){b.show=false;yield 16;yield*exit(b,d);yield b.go(...dp(d,3.6,2.4),{f:.9});b.bot=1;b.rest('i1');b.hand(1,2,.24,1.52,.03,.7,{d:[-.2,.5,-.8],n:[-.7,.1,.3],e:[-.3,-.6,.8]});yield .9;b.nodT=-.35;yield 1.8;b.nodT=0;b.hand(1,1,.12,.86,.30,.7);yield .8;yield b.play('sc');b.drop();b.bot=0;yield*leave(b,29,282.5,{g:'rn'})};
  c.script=function*(c){at(c,49.4,282.8,2.6);yield 2;yield c.play('sa');yield*quad(c,1);yield*quad(c,0);yield c.play('lg');yield 1;yield*leave(c,78,284,{g:'rn'})};
  s.draw=()=>{if(b.bot&&b.show)LPROP.at('bottle',b.hd[1].kx,b.hd[1].ky-.09,b.hd[1].kn,b.yaw)}}
 // pull one foot up behind, holding the ankle
 function*quad(a,s){const e=a.fT[s],z=(s?1:-1)*.10;e.kx=.15;e.ky=-1;e.kz=0;e.kw=1;e.yw=0;a.still=1;a.foot(s,-.30,.62,z,2.2);yield .35;a.hand(s,1,-.27,.70,z+(s?.03:-.03),.7,{e:[-.6,.1,s?.8:-.8],rt:3});a.hand(1-s,1,.42,1.18,(s?-1:1)*.38,.1,{rt:2});a.sdT=(s?-.05:.05);yield 5.5;a.drop();a.sdT=0;yield .3;e.tw=0;e.kx=1;e.ky=.25;yield 1;e.kw=.6;a.still=0}
 SCN.quad=quad;
 /* ---- waiting for the bus: whichever stop you are near ---- */
 {const s=scene('bus',{x:117,n:300,r:6,gap:4,loop:70,when:()=>true}),L=[M_('20'),F_('14'),F_('02'),M_('07'),F_('09')].map((a,i)=>actor(s,{a,gait_:['w1','w2','w3'][i%3]}));s.A=L;let st=null,dir=0,sd=1,bus=null,ask=0;
  // where the pavement runs, and which way the road lies
  const frame=()=>{let b=1e9;for(const e of edges){const dx=(e.b.x-e.a.x)/e.L,dn=(e.b.n-e.a.n)/e.L,t=clamp((st.x-e.a.x)*dx+(st.n-e.a.n)*dn,0,e.L),px=e.a.x+dx*t,pn=e.a.n+dn*t,d=Math.hypot(st.x-px,st.n-pn),l=-(st.x-px)*dn+(st.n-pn)*dx;if(l>0&&d<b){b=d;dir=Math.atan2(dn,dx);st.e=e;st.d=d}}};
  s.place=()=>{let b=1e9,q=null;for(const o of STOPS){const d=(o.x-cam.position.x)**2+(o.n+cam.position.z)**2;if(d<b){b=d;q=o}}if(SCN.dbg||SCN.only)q=STOPS[0];if(q&&q!==st){st=q;s.x=q.x;s.n=q.n;frame()}};s.place();
  // along the kerb, away from the road
  const P=(u,w)=>[st.x+Math.cos(dir)*u-Math.sin(dir)*w,st.n+Math.sin(dir)*u+Math.cos(dir)*w],toR=()=>dir-PI/2,ok=(x,n)=>LSC.okAt(x,n,.22,hP(x,n));
  const HOME=[[-2.7,.15],[2.75,-.25],[3.5,.35],[-3.4,-.3]];
  const here=()=>bus&&bus.dw>1.2;
  s.tick=(s,dt)=>{bus=null;for(const c of VT)if(c.mod.k==='bus'&&(c.dw>0)&&Math.hypot(c.x-st.x,-c.z-st.n)<13)bus=c;s.f.bus=bus;if(bus&&s.f.busy>0)bus.dw=Math.max(bus.dw,2.6);/* if none has come for a while, one that nobody can see is sent */if(!bus&&s.t>7&&T>ask){ask=T+40;send()}};
  function send(){if(!st.e)return;for(const c of VT)if(c.mod.k==='bus'&&Math.hypot(c.x-st.x,-c.z-st.n)<150)return;let c=null;for(const q of VT)if(q.mod.k==='bus'&&(q.x-cam.position.x)**2+(q.z-cam.position.z)**2>40000){c=q;break}if(!c)return;let e=st.e,d=0;const rt=[];for(let i=0;i<14;i++){const u=Math.atan2(e.b.n-e.a.n,e.b.x-e.a.x);let b=null,bd=1.2;for(const q of edges){if(q.b!==e.a||q===e.rev||q.dead||q.shut||!c.ro.has(q.c))continue;const v=Math.abs(wrap(Math.atan2(q.b.n-q.a.n,q.b.x-q.a.x)-u));if(v<bd){bd=v;b=q}}if(!b)break;rt.unshift(e);e=b;d+=b.L;if(d>85&&unseen(e.a.x,e.a.n)&&!VT.some(q=>q!==c&&Math.hypot(q.x-e.a.x,-q.z-e.a.n)<18))break}if(d<60||!unseen(e.a.x,e.a.n))return;unbook(c);c.e=e;c.s=1;c.rt=rt;c.init=1;c.v=6;c.lo=0;c.dw=0;c.done=null;c.stuck=0;c.off=0}
  // a point beside the bus: u ahead of its middle, w out from its middle to the near side
  const B=(u,w)=>{const c=Math.cos(bus.a),z=Math.sin(bus.a);return[bus.x+c*u-z*w,-bus.z+z*u+c*w]};
  const step_=(x,n)=>hP(x,n)+(bus&&Math.abs(-(x-bus.x)*Math.sin(bus.a)+(n+bus.z)*Math.cos(bus.a))<1.42?.27:0);
  const wait_=(i,first)=>function*(a){const h=HOME[i],p=P(h[0],h[1]);if(!ok(...p)){a.show=false;yield()=>false}
   if(first)at(a,p[0],p[1],toR()+(R()-.5)*.8);else{const q=P(h[0]+(i%2?17:-17),.2);yield 5+i*3+R()*10;yield()=>unseen(...q);at(a,q[0],q[1],dir);yield a.go(p[0],p[1],{f:toR()+(R()-.5)*.6})}
   const m=['tx','i2','dr','i1'][i%4];if(m==='tx')a.pr=PR_.PHONE;if(m==='dr')a.pr=PR_.CUP;a.rest(m);
   yield()=>here()||s.f.bus;a.rest('i1');if(a.pr===PR_.PHONE)a.pr=0;a.eye={x:bus.x,n:-bus.z,y:a.y+2};yield()=>here()&&(s.f.out||0)<=0;a.eye=null;s.f.busy=(s.f.busy||0)+1;s.f.q=(s.f.q||0)+1;const my=s.f.q;yield()=>!s.f.door||!here();
   if(here()){s.f.door=1;yield a.go(...B(4.56,1.95),{tight:1,v:1.05});if(here()){a.yf=step_;yield a.line(B(4.56,.75),{v:.8});a.yf=null;a.show=false}s.f.door=0}s.f.busy--;a.pr=0;if(a.show){yield 1}else{yield()=>!s.f.bus;yield 6+R()*14}};
  L.forEach((a,i)=>{if(i<3)a.script=function*(a){let f=true;for(;;){yield*wait_(i,f)(a);f=false}};else a.script=function*(a){for(;;){a.show=false;yield()=>!s.f.bus;yield()=>here();s.f.out=(s.f.out||0)+1;s.f.busy=(s.f.busy||0)+1;yield .6+(i-3)*1.5;if(here()){at(a,...B(-.15,.75),bus.a+PI/2);a.show=true;a.yf=step_;yield a.line(B(-.15+(i-3)*.2,2.25),{v:.85});a.yf=null}s.f.out--;s.f.busy--;if(a.show){const q=P(i===3?20:-20,.3);yield*leave(a,q[0],q[1])}}}});
  s.draw=()=>{if(here())for(const u of[4.56,-.15]){const p=B(u,1.285);LPROP.at('busin',p[0],bus.y+.34,p[1],bus.a+PI,.98,1.95,1)}}}
 /* ---- late for the train ---- */
 {const s=scene('late',{x:-24,n:728,r:14,gap:18,when:()=>day(6,24)}),a=actor(s,{a:AX.Business_Female_01,sc:1,gait_:'rn'}),b=actor(s,{a:AX.Business_Male_05,sc:1,gait_:'rn'});s.A=[a,b];const up=(x,n)=>n>763.4?owY(n):hP(x,n);
  const run=(a,x,t)=>function*(a){a.show=false;yield t;yield()=>unseen(x,676)||s.t>t+20;at(a,x,676,PI/2);a.yf=null;a.pr=a===b?PR_.BAG:PR_.TOTE;a.go(x+2-6,722,{g:'rn',v:1.12});yield 3+R();/* a look at the time */if(a===a){a.hand(0,2,.32,1.30,-.02,.6,{d:[.2,.1,.95],n:[-.6,-.7,0]});a.nodT=.3;yield 1.3;a.drop(0);a.nodT=0}yield a.there;yield a.go(-31.6,763,{g:'rn',v:1.12});a.yf=up;a.flat=1;yield a.line([-35.2,779.3],{g:'wf',v:1.25});yield a.line([-35.6,786],{g:'wf'});a.show=false;a.yf=null;a.flat=0;a.pr=0};a.script=run(a,-14,3);b.script=run(b,-19,31)}
}
