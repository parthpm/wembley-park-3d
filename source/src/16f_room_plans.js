/* ---------- behind the glass, part 3: who has what inside ----------
   Each trade has its own way of filling a room, each shop its own floor, walls, lamps, colours and order. Colours of the well-known houses follow their real shopfronts. */
if(RO.L.length)(()=>{
 const B=RO.B,P=RK,FLO={lam:16,herr:17,dark:18,tile:19,carp:20,oak:21,wal:22,chk:23,ter:24},W_=25,CEI=26,REN=27,BRI=28,CON=29,PI=Math.PI;
 const col=(c,k)=>'#'+new C(c).multiplyScalar(k).getHexString();
 /* how deep: as far as the building goes behind that wall, and never into the neighbour's room */
 RO.prep=async()=>{const want={cafe:7.5,restaurant:9.5,fast_food:8,convenience:9.5,supermarket:14,clothes:10,shoes:9,office:7,pub:10,hotel:8,fitness:12};
  for(const r of RO.L){const t=r.s.ty;let D=want[t]||want[r.s.ty2]||8;if(r.W<4)D=Math.min(D,6.5);if(r.W>13)D+=2;if(r.s.ty==='stall')D=2.7;for(let z=1;z<=D;z+=.5){if([-.3,0,.3].some(u=>bldTop(r.x+r.rx*r.W*u-r.ox*z,r.n+r.rn*r.W*u-r.on*z)<r.y+1.8)){D=Math.max(2.6,z-.45);break}}r.D=D}
  const box=r=>{const c=[r.x-r.ox*r.D/2,r.n-r.on*r.D/2];return{c,a:[[r.rx,r.rn,r.W/2-.06],[r.ox,r.on,r.D/2-.04]]}},hit=(p,q)=>{const A=box(p),C_=box(q),d=[C_.c[0]-A.c[0],C_.c[1]-A.c[1]];for(const X of[...A.a,...C_.a]){const s=Math.abs(d[0]*X[0]+d[1]*X[1]);let t=0;for(const Y of[...A.a,...C_.a])t+=Y[2]*Math.abs(Y[0]*X[0]+Y[1]*X[1]);if(s>=t)return false}return true};
  for(let i=0;i<RO.L.length;i++)for(let j=i+1;j<RO.L.length;j++){const p=RO.L[i],q=RO.L[j];if(Math.abs(p.x-q.x)>26||Math.abs(p.n-q.n)>26||Math.abs(p.y-q.y)>3)continue;for(let k=0;k<30&&hit(p,q);k++){const t=p.D>=q.D?p:q;if(t.D<=1.7)break;t.D-=.35}}
  const run={};for(const r of RO.L){r.k=kind(r);r.v=run[r.k]=(run[r.k]??-1)+1;RO.tx(r.i,2,r.H,r.D,0,0)}RO.touch()};
 const kind=r=>{const t=r.s.ty,u=r.s.ty2;if(t==='hall'||t==='stall')return t;if(/^(cafe|bakery|chocolate)$/.test(t))return'cafe';if(t==='pub')return'pub';if(t==='restaurant')return'rest';if(/fast_food|kiosk/.test(t))return'fast';if(/superm|conven|groc|alcohol|post_office/.test(t))return'groc';if(/^(clothes|fashion|outdoor|caps|department_store)$/.test(t))return'clothes';if(/shoes|^sports$/.test(t))return'shoes';
  if(/cosmetics|jewelry|optician|gift|houseware|kitchen|home|bed/.test(t))return'gift';if(/pharmacy|nutrition/.test(t))return'pharm';if(/hair/.test(t))return'hair';if(/beauty|massage/.test(t))return'beauty';if(/phone|electronics/.test(t))return'tech';if(t==='bookmaker')return'bet';if(t==='fitness')return'gym';if(t==='laundry')return'wash';if(t==='carpet')return'carpet';if(t==='hotel')return'hotel';if(t==='bicycle')return'bike';return'office'};
 /* the houses everybody knows, in the colours of their own fronts: [wall, feature wall, floor, floor tint, ceiling: w white g grid d dark open, lamp, chair, wood tint] */
 const S_={'Bonbon Pottery':['#d9b99c','#b5654a','tile','#cfcac2','d','globe','din','#c79a6a'],'Novotel restaurant':['#ddd5c8','#6b4a34','lam','#b08a64','w','cone','arm','#7a5236'],'Novotel bar':['#4a4038','#7a3a26','dark','#94765a','w','globe','din','#5b3a26'],'Wagamama':['#e8e2d6','#b3261e','herr','#ffffff','d','cone','st1','#d9a566'],'Starbucks':['#e9e2d3','#1e4a38','dark','#b79c80','d','cone','din','#8a5a36'],'Costa':['#efe7da','#6d1a35','lam','#c9a27c','w','globe','din','#7a4a2c'],'Pret A Manger':['#e9e4dc','#7d1f2a','tile','#cfc8bc','w','bulb','sch','#b98a58'],'Black Sheep Coffee':['#26272a','#1b1c1e','dark','#8d8580','d','bulb','st1','#6b4a32'],"McDonald's":['#e6e1d6','#26452f','tile','#b7b4ac','g','panel','sch','#a97c50'],
  'BOXPARK hall':['#34363b','#34363b','lam','#b69373','d','track','sch','#ae805b'],
  'BOXPARK kitchen 0':['#e2b95c','#c79a2e','tile','#b9a98c','d','bulb','sch','#a97c50'],'BOXPARK kitchen 1':['#d2452f','#f1c53a','tile','#b9a98c','d','bulb','sch','#a97c50'],
  'Five Guys':['#f3f1ec','#c4161c','chk','#ffffff','g','tube','wht','#c08a55'],'TGI Fridays':['#3a2a22','#a81f24','dark','#8a6a52','d','ind','din','#6a4128'],'Masalchi by Atul Kochhar':['#d9c9a8','#17605e','herr','#c59a68','w','paper','arm','#8a5a34'],'Estadio Lounge':['#3a4a44','#8c4a2a','dark','#a07d5c','d','bulb','lng','#6b452c'],'Meat & Social':['#2a2523','#7a2a20','dark','#7d6450','d','ind','st3','#5b3a26'],'Haute Dolci':['#1f1d20','#c9a45c','tile','#d9d3c8','d','globe','arm','#3a2a22'],
  'Greggs':['#eceae4','#1f3f8a','tile','#c5c6c6','g','panel','sch','#c39a68'],'Nike':['#ececea','#1a1b1d','ter','#b9babb','d','track','st1','#c9a57c'],'Adidas':['#e9e9e8','#17181a','ter','#a9abad','d','track','st1','#b08a62'],'JD Sports':['#202124','#f3c71c','ter','#6f7173','d','track','st1','#55565a'],'Lidl':['#eef0f1','#1a4f9c','ter','#c9cac8','g','tube','sch','#b0a58f'],'Tesco Express':['#eef1f3','#1a4f9c','ter','#c3c5c6','g','tube','sch','#b0a58f'],"Sainsbury's Local":['#efece6','#e2701a','ter','#c0bfba','g','tube','sch','#b0a58f'],'Co-op Food':['#eef0f1','#1296b0','ter','#bfc2c2','g','tube','sch','#b0a58f'],
  'Bread Ahead':['#f3efeb','#878182','ter','#f3efe6','exposed','track','sch','#dda35d'],'Amorino':['#f1e8d8','#4a2a1c','tile','#cdbfa8','w','globe','din','#5a3524'],'Papa Johns':['#eceae4','#1f5b3c','tile','#a8a59c','g','panel','sch','#a97c50'],'Subway':['#e8e6d8','#1c6b3f','tile','#b5ad9c','g','panel','sch','#c6a064'],'Taco Bell':['#e6dfe6','#4a2478','tile','#8f8c92','d','cone','st3','#c39a68']};
 // everyone else draws one of these, in turn along the street
 const V_={cafe:[['#efe9de','#3f5a4c','lam','#c7a17a','w','cone','wht','#b98a58'],['#e6ddd0','#8a4a32','herr','#b98a60','d','bulb','sch','#8a5a36'],['#dfe3df','#2f4858','tile','#cfcabf','w','globe','din','#c69a62'],['#f1ede4','#c98a3a','dark','#9a7a5c','d','ind','st3','#7a4a2c'],['#e9e1e0','#7d4a56','lam','#a98058','w','paper','wht','#d0a673']],
  rest:[['#e9dfcd','#7a2a22','herr','#a9774c','w','paper','din','#7a4a2c'],['#2c3a3a','#b5803a','dark','#8a6a50','d','globe','arm','#5b3a26'],['#efe8da','#2f5b4a','tile','#c9b89c','w','cone','wht','#b98a58'],['#4a2430','#c9a25c','dark','#7a5c48','w','globe','din','#4a2f20'],['#dfe0d8','#31506e','lam','#b08660','d','ind','sch','#9a6a40'],['#f0e4d0','#b5542a','chk','#d8cfc2','w','bulb','din','#8a5a36']],
  fast:[['#eceae3','#b3261e','tile','#b9b6ad','g','panel','sch','#c6a064'],['#e4e6e4','#26282b','tile','#8f8f8c','d','cone','st3','#a97c50'],['#f2eee2','#d9851f','chk','#ffffff','g','panel','wht','#b98a58'],['#dfe4df','#1f6b45','tile','#cfccc4','g','tube','sch','#8a5a36'],['#2a2b2d','#c43a24','ter','#8c8b88','d','bulb','st1','#6b452c']],
  groc:[['#eeefec','#2f6b3a','ter','#c4c4bf','g','tube','sch','#b0a58f'],['#e9ebe9','#8a2a24','tile','#b9b7b0','g','panel','sch','#a9947a'],['#f0eee6','#27507e','chk','#e9e6df','g','tube','sch','#b0a58f'],['#e6e8e4','#a8641f','lam','#b59a7c','g','tube','sch','#9a805e']],
  clothes:[['#f0efec','#2a2b2e','lam','#c3a07c','w','track','lng','#c69a62'],['#e6e3de','#6b5a48','ter','#b9b6b0','d','track','arm','#8a5a36'],['#eceae8','#2f4a5e','herr','#a87a50','w','track','lng','#6b452c'],['#f3f1ee','#8a4a3c','tile','#d6d3cc','d','track','arm','#b98a58'],['#d9d8d4','#1f2022','dark','#9a7c62','d','track','lng','#5b3a26']],
  shoes:[['#efefed','#232426','ter','#b5b6b6','d','track','lng','#c69a62'],['#e6e6e4','#a8322c','lam','#bc9a78','w','track','arm','#8a5a36'],['#26282b','#d8d9d8','ter','#7f8183','d','track','lng','#6b6c70'],['#f1efe9','#3d5a4a','herr','#b08560','w','track','arm','#b98a58']],
  gift:[['#f1ece4','#6b3a4a','tile','#d9d3c8','w','track','lng','#c69a62'],['#e9ebe9','#2a3f4a','lam','#c0a07e','w','track','arm','#8a5a36'],['#232428','#c9a45c','ter','#8f8f90','d','track','lng','#4a3426'],['#f0ede8','#a8642f','herr','#b98d64','w','track','arm','#b98a58']],
  pub:[['#d9cbb0','#4a1f1c','dark','#7d5a42','w','globe','din','#5b3524'],['#c9b896','#1f3a2c','carp','#6a2a24','w','globe','din','#4a2c1c'],['#e0d5c0','#27384a','dark','#8a6448','w','cone','din','#6b4028']],
  hair:[['#e9e7e2','#1f2022','tile','#b8b8b6','w','track','bar','#8a5a36'],['#2a2b2e','#a8322c','chk','#ffffff','d','bulb','bar','#6b452c'],['#f0ede6','#b98a4a','lam','#b89878','w','track','bar','#b98a58']],
  office:[['#edeeec','#2f5b8a','carp','#6d747c','g','panel','sch','#c69a62'],['#f1efe9','#8a4a32','lam','#b59a7c','g','panel','arm','#a97c50'],['#e6e9ea','#2a6b5c','carp','#4f5b63','w','panel','sch','#d0b890'],['#f0eee9','#6a5a8a','tile','#c9c8c4','g','panel','arm','#8a5a36']]};
 for(const[a,b]of[['hall','rest'],['stall','fast'],['pharm','groc'],['beauty','gift'],['tech','shoes'],['bet','office'],['gym','shoes'],['wash','office'],['carpet','clothes'],['hotel','rest'],['bike','shoes']])V_[a]=V_[b];
 RO.plan=r=>{const k=r.k,s=r.s,nm=(s.nm||'').replace(/ Coffee$|'s$/,m=>m),t=S_[nm]||S_[nm.replace(/ (Outlet|Caff.)$/,'')]||V_[k][r.v%V_[k].length],h=hash(nm+r.i),[wall,feat,fl,ft,ce,la,ch,wd]=t;
  // the shop's own colour comes inside as well, unless it is white
  const own=s.b&&s.b.bg&&!S_[nm]?s.b.bg:null;let ac=feat;if(own){const c=K(own),l=c.r*.3+c.g*.6+c.b*.1,q=Math.max(c.r,c.g,c.b)-Math.min(c.r,c.g,c.b);if(l<.45&&q>.03)ac=own}
  r.plan={k,wall,ac,fl:FLO[fl],ft:s.glassProfile===-1?'#888782':ft,ce,la,ch,wd,h,flip:h*97%1<.5?-1:1};r.dx=s.du0??0;r.dw=s.dw??1.6;
  r.big=r.W>9;
  // average tone, thrown about the room and shown when it is far away
  const cw=K(wall),cf=K(r.plan.ft),ca=K(ac),m=k==='groc'||k==='pharm'?.42:k==='clothes'||k==='shoes'?.40:.34;RO.tx(r.i,5,(cw.r*.5+cf.r*.25+ca.r*.25)*m+.06,(cw.g*.5+cf.g*.25+ca.g*.25)*m+.055,(cw.b*.5+cf.b*.25+ca.b*.25)*m+.05,s.b?.aw?1.3:0)};
 /* rooms with dark walls and ceilings swallow what the lamps give: there the lamps are stronger, as they are in such a shop */
 const DIM={'Bread Ahead':1.19,'BOXPARK hall':2.35,'The Chicken Shop':1.5,'Novotel restaurant':1.5,'Novotel bar':1.6,'Black Sheep Coffee':2.6,'Meat & Social':1.7,'Starbucks':1.35,'The White Horse':1.4,'TGI Fridays':1.5,'Haute Dolci':1.5,'Afrikana':1.5};
 const GAIN={groc:1.75,pharm:1.6,tech:1.6,clothes:1.4,shoes:1.4,gift:1.35,hair:1.35,fast:1.35,bet:1.25,office:1.25,gym:1.4,wash:1.5,carpet:1.5,beauty:1.2,cafe:1.15,rest:1.25,pub:1.2,hotel:1.2,hall:.2};
 const lampCol={cone:[1,.80,.55],globe:[1,.79,.54],bulb:[1,.72,.44],ind:[1,.83,.6],paper:[1,.76,.48],panel:[.96,1,1.0],tube:[.94,1,1.02],track:[1,.93,.82]};
 /* ---- the shell ---- */
 const shell=(r,pl)=>{const w=r.W/2-.04,H=r.H,D=r.D,z0=-r.dg+.02;
  P.base(()=>{// floor in squares, so nearer pieces can darken it
   B.m(pl.fl,pl.ft,pl.fl===20?.05:pl.fl===24||pl.fl===19?.72:.50);for(let z=z0;z<D-.01;z+=2.5)B.quad([[-w,0,z],[w,0,z],[w,0,Math.min(D,z+2.5)],[-w,0,Math.min(D,z+2.5)]],0,1,0);
   const sl=pl.k==='rest'||pl.k==='cafe'||pl.k==='pub',lay=pl.sl??(pl.k==='stall'?REN:pl.k==='fast'||pl.k==='groc'&&pl.h<.4?W_:pl.h*31%1<.22&&sl?BRI:REN),wc=lay===BRI?(pl.h*13%1<.5?'#b98a72':'#dcd8d0'):pl.wall;
   for(const e of[-1,1]){B.m(lay,wc,lay===W_?.6:.08);B.quad([[e*w,0,D],[e*w,0,z0],[e*w,H,z0],[e*w,H,D]],-e,0,0);if(sl&&lay!==BRI){B.m(pl.k==='pub'?22:255,pl.k==='pub'?pl.wd:pl.ac,.3);B.quad([[e*(w-.012),0,D],[e*(w-.012),0,z0],[e*(w-.012),1.05,z0],[e*(w-.012),1.05,D]],-e,0,0);B.m(255,col(pl.ac,.8),.3);B.quad([[e*(w-.03),1.05,D],[e*(w-.03),1.05,z0],[e*(w-.03),1.09,z0],[e*(w-.03),1.09,D]],-e,0,0)}else{B.m(255,'#d8d8d4',.3);B.quad([[e*(w-.012),0,D],[e*(w-.012),0,z0],[e*(w-.012),.10,z0],[e*(w-.012),.10,D]],-e,0,0)}}
   const bl=pl.k==='fast'?W_:pl.k==='rest'&&pl.h>.6?21:REN;B.m(bl,bl===W_?'#ffffff':bl===21?pl.wd:pl.ac,.15);B.quad([[-w,0,D],[w,0,D],[w,H,D],[-w,H,D]],0,0,-1);
   B.m(pl.ce==='g'?CEI:pl.ce==='d'||pl.ce==='exposed'?CON:REN,pl.ce==='exposed'?'#bda995':pl.ce==='d'?(pl.h<.5?'#2b2c2e':'#6d6c69'):'#f3f2ee',.05);for(let z=z0;z<D-.01;z+=3)B.quad([[-w,H,z],[w,H,z],[w,H,Math.min(D,z+3)],[-w,H,Math.min(D,z+3)]],0,-1,0);
   // head and sill of the opening, seen from inside at a slant
   B.m(255,'#c9c8c4',.1);B.quad([[-w,r.pane[3],z0],[w,r.pane[3],z0],[w,H,z0],[-w,H,z0]],0,0,1)});
  if(pl.ce==='d'){const n=r.W>7?2:1;for(let i=0;i<n;i++)P.duct((i?1:-1)*pl.flip*r.W*.27,.4,(i?1:-1)*pl.flip*r.W*.27,D,H-.30,H,.15+pl.h*.05,pl.h>.5?'#a9afb1':'#2f3133');P.base(()=>{B.m(255,'#7a5a3a',.3);B.rod([-w,H-.12,D*.45],[w,H-.12,D*.45],.018,5);B.m(255,'#b9bdbf',.4);B.box(-w,w,H-.10,H-.05,D*.62,D*.62+.2,'fu')})}
  // the small print of every shop: way out, alarm, heater, socket, camera
  const e=pl.flip;P.base(()=>{P.pic('exit',0,e*w*.72,Math.min(H-.25,2.55),D-.03,.42,.5)});P.near&&P.nearly(()=>{B.m(255,'#b3201c',.4);B.box(-e*(w-.02)-.05,-e*(w-.02)+.05,1.35,1.45,1.0,1.1,'flrktu');B.m(255,'#b51d1a',.5);B.turn(-e*(w-.13),.75,[[.075,.02],[.078,.42],[.05,.50],[.02,.53]],9);B.m(255,'#1a1a1a',.4);B.turn(-e*(w-.13),.75,[[.025,.53],[.03,.60]],6);B.m(255,'#e9eaea',.4);B.turn(e*w*.4,.9,[[.05,H-.06],[.055,H]],8);for(const z of[1.6,D*.7]){B.m(255,'#f4f4f2',.4);B.quad([[e*(w-.015),.30,z],[e*(w-.015),.30,z+.15],[e*(w-.015),.385,z+.15],[e*(w-.015),.385,z]],-e,0,0)}});
  P.pic&&P.base(()=>{if(H<3.6&&(pl.k==='fast'||pl.k==='groc'||pl.k==='hair')){const a=P.art('ac').r;B.m(255,'#eceded',.4);B.box(-e*w*.5-.45,-e*w*.5+.45,H-.42,H-.10,D-.24,D-.02,'flru');P.pic('ac',0,-e*w*.5,H-.26,D-.245,.9)}});
  P.mat(r.dx,.55,Math.min(1.8,r.dw+.3),.9)};
 /* lamps over the open floor, by the shop's kind */
 const light=(r,pl,z0=1,z1=r.D-1,k=1)=>{const w=r.W-1.2,H=r.H,t=pl.la,h=Math.min(H-.35,Math.max(2.05,H-.95));if(t==='panel'||t==='tube'){const nx=Math.max(1,Math.min(4,Math.round(w/2.6))),nz=Math.max(1,Math.min(nx>2?2:3,Math.round((z1-z0)/2.8)));for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const x=(i-(nx-1)/2)*w/nx,z=lerp(z0,z1,(j+.5)/nz);t==='panel'?P.panel(x,z,H,.58,k):P.tube(x,z-Math.min(1.2,(z1-z0)/nz*.42),z+Math.min(1.2,(z1-z0)/nz*.42),H>2.9?Math.max(2.55,H-.55):H-.06,H,k)}}
  else if(t==='track'){const nz=Math.max(1,Math.min(3,Math.round((z1-z0)/2.6)));for(let j=0;j<nz;j++)P.track(-w/2,w/2,lerp(z0,z1,(j+.4)/nz),Math.min(H-.06,3.2),H,w>6?6:4,k)}
  else{const nx=Math.max(1,Math.min(5,Math.round(w/1.7))),nz=Math.max(1,Math.min(2,Math.round((z1-z0)/3)));for(let j=0;j<nz;j++)for(let i=0;i<nx;i++)P.pend(t,(i-(nx-1)/2)*w/nx+(j&1?.2:-.2),lerp(z0,z1,(j+.5)/nz),h+(i&1&&t==='bulb'?.18:0),H,pl.ac,k)}};
 const down=(r,n,z,k=.7)=>{for(let i=0;i<n;i++)P.down((i-(n-1)/2)*(r.W-1)/n,z,r.H,k)};
 const who=(r,o)=>{if(!(r.folk.length>=r.s.few))r.folk.push(o)};// few: no more people than this in a room
 // is this spot in the way of somebody walking in?
 const lane=(r,x,z,p=.62)=>Math.abs(x-r.dx)<r.dw/2+p-.25&&z<r.back;
 // tables and chairs over a rectangle. set: how they are laid
 const seats=(r,pl,x0,x1,z0,z1,o={})=>{const g=P.dice(),tw=o.tw||.70,px=(o.px||2.0),pz=(o.pz||1.45),nx=Math.max(1,Math.floor((x1-x0+.5)/px)),nz=Math.max(1,Math.floor((z1-z0+.35)/pz));for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const x=nx>1?lerp(x0+.75,x1-.75,i/(nx-1)):(x0+x1)/2,z=lerp(z0+.45,z1-.45,nz>1?j/(nz-1):.5),q=g(),t=g();if(lane(r,x,z,1.0)||x1-x0<1.4)continue;const rd=o.round??(pl.h*7%1<.35),D_=o.long&&q<.4?1.3:tw;P.table(x,z,D_>1?tw:tw,D_,.74,{round:rd&&D_<1,lay:o.lay??21,c:pl.wd,set:o.set,nap:pl.ac,lc:pl.h>.5?'#1d1d1f':'#8b8f92'});const S=[];if(D_>1)for(const u of[-.33,.33])S.push([-.52,u,0],[.52,u,PI]);else S.push([-.52,0,0],[.52,0,PI]);
   S.forEach(([dx,dz,a],m)=>{P.chair(pl.ch==='st1'||pl.ch==='st3'?'sch':pl.ch,x+dx+(q-.5)*.05,z+dz,a+PI/2+(t-.5)*.24*(m&1?1:-1),pl.ch==='wht'?undefined:undefined);const tk=r.i*.37+i*.61+j*.83+m*.29;if(tk%1<(o.busy??.42)&&z<8)who(r,{x:x+dx*.94,z:z+dz,fx:dx<0?1:-1,fz:0,sit:1,duo:m,c:['sr','sb','sd','s2','sl'][(tk*10|0)%5]})})}};
 // a bench along the window with stools, the way small cafes use the glass
 const bar=(r,pl,x0,x1)=>{if(x1-x0<1.1)return;const g=P.dice();P.base(()=>{B.m(21,pl.wd,.4);B.box(x0,x1,.98,1.03,.18,.55,'flrktu');B.m(255,'#1d1d1f',.4);for(const x of[x0+.1,x1-.1])B.box(x-.02,x+.02,0,.98,.46,.50,'flrk')});for(let x=x0+.4,i=0;x<x1-.2;x+=.72,i++){P.chair('st1',x,.88,PI);const q=g(),t=g();P.nearly(()=>{if(q<.3)P.takeaway(x+.08,1.03,.36,'#efece4');else if(q<.5)P.cup(x-.06,1.03,.38)});if(t<.22)who(r,{x,z:.86,fx:0,fz:-1,sit:1,up:.30,c:t<.10?'st':'sp'})}};
 const F={};
 /* ---- cafes and bakeries ---- */
 // Bread Ahead's Wembley gallery. The counter returns in brass around the
 // concrete pier. The oven has a deep, open mouth in front of the hearth.
 // Its flue bends into the high ductwork (both photographs on their site).
 const bakery=(r,pl)=>{
  const H=r.H,D=r.D,w=r.W/2-.05,z=D-3.21,e=D-.94;
  const steel='#b8bec0',iron='#24272a',gold='#d7b679',oak='#ffe2b9',white='#fcfaf5';
  const box=(x0,x1,y0,y1,z0,z1,c,faces='flrt',gl=.32,lit=0,lay=255)=>{
   B.m(lay,c,gl,lit);B.box(x0,x1,y0,y1,z0,z1,faces);
  };
  r.back=z;
  // Checked tiles turn the corner with the counter. The rest is pale terrazzo.
  // Use the stone surface in both colours and carry its veining across joints.
  const tiles=(x,q,nx,nz)=>{
   for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
    const a=x+i*.30,b=q+j*.30;
    B.m(19,(i+j)%2?'#49464a':white,.68);
    B.quad([[a,.009,b],[a+.298,.009,b],[a+.298,.009,b+.298],[a,.009,b+.298]],0,1,0);
   }
  };
  P.foot(-.35,z+.42,3.03,.40,.68);
  P.foot(-3.05,z+1.55,.36,.73,.62);
  P.base(()=>{
   tiles(-4.22,z-1.2,23,4);tiles(-4.22,z,4,9);
   // Light oak with a recessed black plinth, brass till and marble top.
   box(-3.32,2.54,0,.09,z+.05,z+.81,iron,'flr');
   box(-3.38,2.59,.085,.94,z,z+.80,'#fff0dd','lr',.38,.08,21);
   box(-3.38,-2.62,.085,.94,z+.8,D-.22,'#ffefd9','l',.38,.06,21);
   box(-3.405,-2.28,.824,1.022,z-.024,z+.79,gold,'flrt',.82,.055);
   box(-3.405,-2.62,.93,1.022,z+.79,D-.21,gold,'lt',.82,.055);
   box(-2.28,2.62,.936,1.022,z-.026,z+.82,white,'frt',.64,.075,24);
   // Match successive oak boards from different parts of the grain.
   for(let i=0;i<21;i++){
    const a=-3.38+5.97*i/21,b=-3.38+5.97*(i+1)/21,t=(i*.38197)%1;
    const oak=['#ffe9d3','#eed0aa','#ffeed5','#f9dfc3','#ffe2c0'][(i*3+(i>>2))%5];
    B.m(21,oak,.36,.073).quad([[a,.085,z],[b,.085,z],[b,.94,z],[a,.94,z]],0,0,-1,
     [[t,0],[t+.16,0],[t+.16,.56],[t,.56]],.68,.71,.98,.89);
   }
   // The low glass case has green edges. Its open back faces the staff.
   box(-2.13,2.48,1.312,1.326,z+.063,z+.66,'#d0e3e1','flr',.98,.17);
   box(-2.13,2.48,1.025,1.043,z+.07,z+.09,steel,'f',.9);
   for(const u of[-2.13,-.59,.95,2.47])box(u,u+.011,1.02,1.318,z+.072,z+.086,'#809e9c','flr',.91);
   // The column carries a pair of ledges and electrical conduits.
   box(-2.93,-2.48,0,H,z+.47,z+.96,'#eee3d2','flr',.17,.04,CON);
   for(const h of[1.73,2.27])box(-3.15,-2.24,h,h+.036,z+.22,z+.75,oak,'flrtu',.38,0,21);
   for(const u of[-2.795,-2.735])
    B.m(255,steel,.86).rod([u,1.025,z+.457],[u,H,z+.457],.013,5);
   // Kitchen pass and tiles stood on end. Over it, the school windows.
   const q=D-.026;
   B.m(W_,white,.46,.034);
   B.quad([[-w,.03,q],[w,.03,q],[w,3.4,q],[-w,3.4,q]],0,0,-1,[[0,0],[0,w*2.65],[5.8,w*2.65],[5.8,0]]);
   box(-w+.1,-.18,1.12,2.03,q-.11,q,'#514941','f',.58);
   box(-w+.1,-.18,1.93,2.21,q-.46,q,steel,'fru',.75);
   box(-w+.2,-.26,1.918,1.936,q-.41,q-.33,'#ffedcf','fu',.27,.96);
   box(-w+.02,.16,2.96,3.11,q-.23,q,white,'fru');
   for(let i=0;i<4;i++){
    const x=-w+.21+i*1.12;
    box(x,x+1.05,3.18,4.54,q-.05,q,iron,'frl');
    box(x+.055,x+.995,3.24,4.48,q-.058,q-.05,i%3?'#4c4236':'#666562','f',.8,.11);
    box(x+.16,x+.90,4.23,4.257,q-.064,q-.059,'#ffe0aa','f',.46,.7);
   }
   box(-w+.02,-2.51,0,1.115,D-.7,q,'#bec0c4','ft',.7);
   box(-.54,2.53,0,1.06,e-.71,q,'#48403d','flr');
   box(-.58,2.57,1.05,1.117,e-.78,q,steel,'flrt',.79);
   // Cream refractory dome, black reveal, brick hearth and insulated flue.
   const x=1.40,c='#f1e5d1';
   B.m(255,c,.14,.12).turn(x,e,[[.87,1.448],[.855,1.61],[.799,1.74],[.672,1.88],[.51,1.96],[.30,2.004],[.108,2.015]],16);
   for(const dir of[-1,1]){
    const a=x+dir*.644;
    box(a-.21,a+.21,1.115,1.467,e-.686,e+.40,c,'flr',.18,.09);
   }
   box(x-.54,x+.54,1.115,1.515,e-.17,e+.18,'#402317','f',.1,.35);
   box(x-.43,x+.43,1.12,1.147,e-.711,e-.16,'#965530','ft',.14,.28);
   box(x-.482,x+.482,1.442,1.53,e-.891,e-.17,iron,'flu');
   for(const u of[x-.469,x+.469])box(u-.027,u+.027,1.115,1.46,e-.888,e-.156,iron,'flr');
   B.m(255,steel,.85,.10).turn(x,e,[[.143,2.00],[.143,2.12],[.105,2.14],[.105,H-.54]],10);
   // Exposed ventilation. A tall black frame carries the menu and pass lights.
   box(-w,w,3.59,3.68,z+.27,z+.355,iron,'fu');
   for(const a of[-w+.04,w-.04])box(a-.04,a+.04,0,3.6,z+.27,z+.355,iron,'flr');
   box(-w,w,H-.64,H-.25,z+.54,z+.995,'#a7a6a2','fu',.83,.09);
   for(let i=-4;i<=4;i++){
    const u=i+.12;
    box(u,u+.024,H-.663,H-.24,z+.532,z+.998,'#d3d1cd','fu',.86,.125);
   }
   for(const u of[-3.2,-1.04,1.18,3.27]){
    box(u-.016,u+.016,H-.30,H,2.41,2.5,iron,'fl');
    box(u-.033,u+.033,H-.33,H-.27,.21,D-.01,steel,'flu',.73);
   }
   const chalk=.27;
   for(const u of[.02,.51])box(u-.007,u+.007,3.27,3.595,z+.305,z+.33,iron,'fl');
   box(chalk-.37,chalk+.37,2.48,3.29,z+.28,z+.319,iron,'flr');
   P.pic('menu',0,chalk,2.884,z+.266,.683,.04,'#d6d1ca',.21,.755);
  });
  // Two levels of trays. Cut steel lips, a line of shelf tickets and
  // the warm strip just under the glass. Small stock only at close range.
  for(let i=0;i<6;i++){
   const x=-1.735+i*.749,t=z+.182;
   P.base(()=>{
    box(x-.351,x+.351,1.023,1.041,t-.032,t+.466,i%2?'#eed8bb':'#b79c75','ft',.43);
    box(x-.351,x+.351,1.041,1.115,t+.224,t+.466,'#c2aa87','frt',.42);
   });
   P.far(()=>{
    const c=['#865743','#cb8344','#c48a68','#d8ae71','#965022','#db9345'][i];
    box(x-.312,x+.312,1.04,1.146,t+.016,t+.203,c,'ft');
    box(x-.312,x+.312,1.114,1.204,t+.251,t+.41,c,'ft');
   });
   P.nearly(()=>{
    // The laminated tickets sit just behind the glass, not on the floor.
    box(x-.064,x+.064,1.028,1.102,t-.075,t-.055,i%3?'#292324':'#784135','ft');
    for(const y of[1.066,1.086])box(x-.049,x+(y>1.07?.044:.015),y,y+.006,t-.08,t-.075,white,'f');
    for(let j=0;j<2;j++){
     const y=j?1.116:1.042,a=t+.094+j*.251;
     if(i===1||i===4){
      // Scored sourdough. The long axis and split in the crust turn
      // a little from one loaf to the next.
      for(const e of[-1,1]){
       const c=i===1?'#b76225':j?'#85421c':'#ce8534';
       B.at(x+.167*e,a,(i===4?.14:-.09)*e,()=>{
        B.m(255,c,.27,.07).skin([[y,0,0,.115,.078],[y+.053,0,0,.152,.103],
         [y+.118,0,0,.107,.066],[y+.144,0,0,.026,.026]],7,([h,,,r,s],u)=>[r*Math.cos(u),h,s*Math.sin(u)]);
        B.disc(0,y+.144,0,.026,7);
        B.m(255,'#f3c179',.31,.075).rod([-.084,y+.115,-.054],[.069,y+.136,-.018],.012,5);
       });
      }
     }else if(i===2){
      // Small buns with their filling piped into the sugared crown.
      for(let k=-1;k<=1;k++){
       const c=x+.193*k,b=a+.012*Math.sin(k*3.87+j);
       B.m(255,'#c07b37',.19,.11).turn(c,b,[[.063,y],[.082,y+.044],[.069,y+.079]],7);
       B.m(255,'#f6dcac',.23,.13).turn(c,b,[[.069,y+.079],[.033,y+.095]],7);
       B.m(255,k===j?'#ac382c':'#fff3cb',.42,.09).disc(c,y+.095,b,.033,7);
      }
     }else{
      // Scans from the existing shop kit. Two larger cakes to a tray.
      const n=i===5?3:2;
      for(let k=0;k<n;k++){
       const m=i===5?'croissant':i===3?'strawberry_chocolate_cake':'carrot_cake';
       B.mdl(m,x+(k-(n-1)*.5)*(.631/n),y,a,.18*Math.sin(k*2.7+i+3*j),i===5?.91:.89);
      }
     }
    }
   });
  }
  P.nearly(()=>{
   box(-2.13,2.48,1.296,1.312,z+.072,z+.12,'#f6e6cc','fu',.49,.52);
   for(const a of[-2.12,-.59,.95,2.47])
    box(a-.017,a+.017,1.272,1.33,z+.061,z+.095,steel,'flrt',.83);
  });
  P.nearly(()=>{
   // Short courses of firebrick just visible behind the black arch.
   for(let j=0;j<3;j++)for(let i=0;i<4;i++){
    const u=.89+i*.235+(j%2)*.095,h=1.147+j*.092;
    box(u,u+.229,h,h+.084,e-.178,e-.171,(i+j)%3?'#9c6646':'#85543e','f',.11,.13);
   }
   // Split crust on a loaf resting just inside the mouth.
   B.m(255,'#b56b35',.21,.18).turn(1.31,e-.545,[[.131,1.147],[.126,1.205],[.083,1.262],[.034,1.272]],8);
   B.m(255,'#e8bc82',.3,.17).disc(1.31,1.272,e-.545,.034,8);
   B.rod([1.23,1.235,e-.612],[1.376,1.25,e-.61],.011,5);
  });
  P.till(-2.87,1.022,z+.20);
  // Espresso machine on the pass. An inset tray, twin group heads
  // and cup rail sit between the hot cabinet and the stone hearth.
  P.base(()=>{
   const a=e-.73;
   box(-.49,.36,1.118,1.226,a,a+.49,iron,'flrt',.7);
   box(-.48,.35,1.226,1.56,a+.17,a+.48,steel,'flrt',.78);
   box(-.49,.36,1.391,1.564,a,a+.22,'#c4c5c3','flrtu',.86);
   box(-.48,.35,1.51,1.54,a-.008,a,'#605753','f');
   box(-.16,.017,1.446,1.483,a-.005,a,'#9c1414','f',.64,.13);
   for(const a of[-2.32,-1.65,-.99,-.33])
    box(a,a+.022,1.104,1.97,D-.32,D-.27,iron,'flr');
   for(const y of[1.12,1.46,1.797])
    box(-2.32,-.31,y,y+.027,D-.378,D-.079,steel,'ftu',.78);
   // Copper-coloured light reflected in the racks in the kitchen.
   for(let j=0;j<2;j++)for(let i=0;i<4;i++){
    const x=-2.244+i*.458,y=1.15+j*.34;
    box(x,x+.371,y,y+.12,D-.351,D-.148,(i+j)%2?'#b8aba0':'#705642','frt',.6,.063);
    box(x-.015,x+.385,y+.12,y+.14,D-.369,D-.12,steel,'ft',.7,.06);
   }
  });
  P.nearly(()=>{
   const a=e-.73;
   for(const x of[-.27,.104]){
    B.m(255,steel,.9).turn(x,a+.083,[[.049,1.336],[.055,1.39]],8);
    B.m(255,iron,.39).rod([x,1.35,a+.083],[x+.038,1.337,a-.053],.012,5);
   }
   for(let i=0;i<7;i++){
    const x=-.39+.107*i,h=1.564;
    B.m(255,white,.58).turn(x,a+.083,[[.044,h],[.038,h+.048],[.024,h+.057]],6);
    B.disc(x,h+.057,a+.083,.024,6);
   }
   for(const y of[1.766,2.306])for(const x of[-3.05,-2.91,-2.73,-2.53,-2.34]){
    B.m(255,x===-2.73?steel:'#f4ede5',.74).turn(x,z+.32,[[.042,y],[.058,y+.081],[.048,y+.095]],7);
   }
  });
  // A folded metal shade over each tube, with the ballast and two
  // cable drops. The two runs hang at different heights over the tables.
  for(const row of[0,1])for(const x of[-2.98,-.09,2.83]){
   const q=row?z-.48:1.78,h=row?4.02:4.41,L=row?.926:x<-.5?.84:1.076;
   P.base(()=>{
    B.m(255,row?'#ffe4be':'#ffefce',.12,row?.88:.79).rod([x-L,h,q],[x+L,h,q],.033,6);
    box(x-L,x+L,h+.018,h+.065,q-.051,q+.051,'#98958f','ftu',.83,.063);
    for(const a of[x-L+.036,x+L-.036])
     box(a-.006,a+.006,h+.065,H,q-.006,q+.006,iron,'fl');
   });
   P.nearly(()=>{
    for(const a of[x-L+.036,x+L-.036])
     box(a-.038,a+.038,h-.039,h+.067,q-.055,q+.055,'#716e68','flrtu',.86);
    box(x-L+.08,x+L-.08,h+.069,h+.104,q-.036,q+.041,'#716e68','flrt',.57);
   });
   P.lamp(x,h-.09,q,row?1.35:1.0);
  }
  P.lamp(-1.83,2.06,D-.57,.56);P.lamp(1.43,2.44,e-1.01,.30);
  P.duct(-w,2.47,w,2.47,H-.60,H,.16,steel);
  P.duct(1.4,e,1.4,z+.87,H-.54,H,.128,steel);
  P.duct(-1.66,.01,-1.66,z+.51,H-.55,H,.142,'#c0bcba');
  P.duct(2.49,.01,2.49,z+.53,H-.52,H,.106,steel);
  P.duct(-2.72,.01,-2.72,D-.005,H-.89,H,.054,iron);
  who(r,{x:-1.29,z:z+1.204,fx:0,fz:-1,role:'staff',c:'i1'});
  who(r,{x:.21,z:z+1.204,fx:0,fz:-1,role:'staff',c:'i2',to:[-.49,z+1.204]});
  who(r,{x:-1.15,z:z-.62,fx:0,fz:1,c:'i1'});
  who(r,{x:-.24,z:z-1.06,fx:-.35,fz:1,c:'tx'});
  // A single bent plywood sheet, carried on black steel sleds.
  // The people sitting here use the same centre and seat height in
  // both versions. At long range the edge of the veneer disappears.
  const seat=(x,q,side)=>{
   P.foot(x,q,.195,.19,.42);
   const tint=x<0?'#ffb579':'#ffbf96';
   B.at(x,q,-side*PI/2,()=>{
    P.far(()=>{
     // Only the broad surfaces and the outer leg edges resolve at 36 m.
     box(-.21,.21,.417,.444,-.202,.184,tint,'lrt',.39,.06,21);
     box(-.206,.206,.444,.807,.156,.212,tint,'flrk',.39,.06,21);
     for(const e of[-.158,.158])for(const z of[-.156,.156])
      box(e-.011,e+.011,0,.42,z-.01,z+.01,iron,'l');
    });
    P.nearly(()=>{
     const profile=[[-.210,.419,.176],[-.187,.443,.204],[.115,.436,.199],
       [.157,.46,.187],[.18,.512,.164],[.227,.717,.19],[.247,.788,.201],[.25,.806,.173]];
     let prev;
     for(let i=0;i<profile.length;i++){
      const [a,h,u]=profile[i],t=clamp((h-.447)/.097,0,1);
      const ring=[[-u,h,a],[u,h,a],[u,h-.016*(1-t),a+.016*t],[-u,h-.016*(1-t),a+.016*t]];
      if(prev){
       const [b,y]=profile[i-1],len=Math.hypot(h-y,a-b);
       const uv=[[0,y],[.355,y],[.355,h],[0,h]];
       for(const j of[0,2]){
        const sign=j===0?1:-1;
        B.m(21,tint,.43,.069);
        B.quad([prev[j],prev[j+1],ring[j+1],ring[j]],0,sign*(a-b)/len,-sign*(h-y)/len,uv);
       }
       B.m(255,'#e7ac75',.43);
       B.quad([prev[3],prev[0],ring[0],ring[3]],-1,0,0);
       B.quad([prev[1],prev[2],ring[2],ring[1]],1,0,0);
      }
      if(i===0||i===profile.length-1)B.m(255,'#ebbe90',.43).quad(ring,0,i===0?0:1,i===0?-1:0);
      prev=ring;
     }
     B.m(255,iron,.67);
     for(const e of[-.17,.17]){
      const a=[e,.433,-.13],b=[e,.013,-.199],c=[e,.013,.196],d=[e,.426,.112];
      B.rod(a,b,.012,5);B.rod(b,c,.012,5);B.rod(c,d,.012,5);
      B.rod(a,d,.014,5);
     }
    });
   });
  };
  // Low tables with cognac chairs and a tall window rail with round stools.
  P.banq(w-.67,3.07,-PI/2,3.70,'#965539');
  for(const side of[-1,1]){
   const x=side*2.56;
   for(const j of[0,1]){
    const a=j?3.08:1.69;
    P.table(x,a,.79,.67,.747,{lay:j?24:21,c:white,lc:iron});
    for(const e of[-1,1]){
     const u=x+e*.536;
     seat(u,a,e);
     if((side+j+e+6)%3!==0)
      who(r,{x:u,z:a,fx:-e,fz:0,sit:1,c:e>0?'sr':'sl'});
    }
    P.nearly(()=>P.cup(x+.095,.747,a+.05));
   }
   P.base(()=>{
    box(x-1.03,x+1.03,.951,1.004,.02,.37,white,'flrt',.39,.03,21);
    for(const u of[x-.87,x+.87])box(u-.022,u+.022,0,.951,.28,.32,iron,'flr');
   });
   for(const d of[-1,0,1]){
    const u=x+.681*d;
    P.foot(u,.684,.16,.16,.42);
    P.far(()=>{
     box(u-.158,u+.158,.691,.746,.54,.83,'#985540','ftlr');
     for(const e of[-1,1])box(u+e*.14-.012,u+e*.14+.012,0,.69,.534,.565,iron,'f');
    });
    P.nearly(()=>{
     B.m(255,d?'#95563a':'#a9694e',.43).turn(u,.684,[[.159,.69],[.157,.738],[.137,.746]],7);
     B.disc(u,.746,.684,.137,7);
     for(const e of[-1,1])for(const f of[-1,1])
      B.m(255,'#555355',.68).rod([u+e*.14,.004,.684+f*.14],[u+e*.088,.70,.684+f*.088],.01,3);
    });
   }
  }
  // A pot on a low concrete plinth in the back corner.
  const pot=w-.91,at=D-1.71;
  P.foot(pot,at,.307,.317,.67);
  P.base(()=>box(pot-.308,pot+.308,0,.32,at-.31,at+.31,'#918379','flrt',.23,0,CON));
  P.far(()=>{
   box(pot-.204,pot+.204,.32,.81,at-.20,at+.20,'#8e7564','flrt');
   B.m(255,'#426032',.32).turn(pot,at,[[.106,.81],[.487,1.36],[.104,1.9]],6);
  });
  P.nearly(()=>B.mdl('potted_plant_02',pot,.32,at,-.074,2.03));
 };
 F.cafe=(r,pl,g)=>{
  if(r.s.glassProfile===-2&&r.W>=8.84&&r.D>=7.94&&r.H>=5.6)return bakery(r,pl);
  const W=r.W,D=r.D,e=pl.flip,w=W/2-.05,H=r.H,cl=Math.min(W*.62,4.6),cx=-e*(w-cl/2-(W>5?.5:.05)),cz=D-2.0;r.back=cz;
  const side=W<5.4&&D>5;if(side){const L=Math.min(D-2.6,4.2),z=D-.6-L/2,x=e*(w-1.35);r.back=D-1;P.counter(x,z,e*PI/2*-1,L,.65,.98,{slat:pl.h<.55,c:pl.h<.55?pl.wd:pl.ac,lay:255,top:pl.h>.5?19:255,tc:pl.h>.5?'#e4e0d8':'#2a2a2b',led:pl.h>.3});P.cakes(x-e*.02,z-L*.28,-e*PI/2,Math.min(1.5,L*.42),{h0:.98,H:.52,lv:2});P.till(x+e*.3,.98,z+.45,-e*PI/2);P.espresso(x+e*.18,.98,z+L*.34,-e*PI/2,pl.h<.4?'#c9cdce':'#26282a');
   for(let i=0;i<2;i++)P.base(()=>B.at(e*(w-.03),z+(i-.5)*L*.46,-e*PI/2,()=>P.pic('menu',r.v+i,0,Math.min(H-.55,2.35),0,Math.min(1.5,L*.44),.28)));P.shelf(e*(w-.26),z,-e*PI/2,L*.92,1.9,.26,3,['gift2','wine','gift'],{h0:1.05,wood:21,c:pl.wd,bc:pl.wall,open:1});for(let i=0;i<3;i++)P.pend(pl.la==='track'?'cone':pl.la,x,z+(i-1)*L*.33,Math.min(H-.4,2.12),H,pl.ac,1);
   who(r,{x:e*(w-.72),z:z+.4,fx:-e,fz:0,role:'staff',c:'i2',to:[e*(w-.72),z-L*.3]});if(pl.h>.25)who(r,{x:x-e*.75,z:z+.45,fx:e,fz:0,c:pl.h>.6?'i1':'tx'});seats(r,pl,e>0?-w+.1:-w+2.2,e>0?w-2.2:w-.1,1.0,D-.7,{set:'cafe',round:1,px:1.75});P.lamp(-e*W*.2,H-.3,1.4,.7)}
  else{P.counter(cx,cz,0,cl,.7,.98,{slat:pl.h<.6,c:pl.h<.6?pl.wd:pl.ac,lay:255,top:pl.h>.5?19:255,tc:pl.h>.5?'#e4e0d8':'#2a2a2b',led:pl.h>.25});P.cakes(cx-cl*.27,cz-.04,0,Math.min(1.9,cl*.42),{h0:.98,H:.56,lv:2});if(W>7)P.cakes(cx-e*0+cl/2+(e>0?.9:.9)*1*(cx<0?1:-1)*0+0,cz,0,.01,{h0:.98,H:.1,lv:1});P.till(cx+.35,.98,cz+.35,0);P.espresso(cx+cl*.30,.98,cz+.12,PI,pl.h<.4?'#c9cdce':'#26282a');
   P.shelf(cx,D-.34,0,cl,Math.min(2.25,H-.5),.3,2,['gift2','wine','gift'],{h0:1.35,wood:21,c:pl.wd,bc:pl.wall,open:1});P.box3(cx,D-.35,cl,.6,.92,'#b9bec0',255,.8);const nm=Math.max(2,Math.round(cl/1.5));P.base(()=>{for(let i=0;i<nm;i++)P.pic(pl.h>.7?'screen':'menu',r.v+i,cx+(i-(nm-1)/2)*cl/nm,Math.min(H-.45,2.75),D-.40,cl/nm*.92,pl.h>.7?.75:.30)});
   for(let i=0,n=Math.max(2,Math.round(cl/1.3));i<n;i++)P.pend(pl.la==='track'?'cone':pl.la,cx+(i-(n-1)/2)*cl/n,cz+.2,Math.min(H-.45,2.18),H,pl.ac,1);
   who(r,{x:cx+.38,z:cz+1.02,fx:0,fz:-1,role:'staff',c:'i1'});who(r,{x:cx+cl*.34,z:cz+1.0,fx:0,fz:1,role:'staff',c:'i2',to:[cx-cl*.2,cz+1.0]});who(r,{x:cx+.30,z:cz-.62,fx:0,fz:1,c:'i1'});if(W>6)who(r,{x:cx+.95,z:cz-1.35,fx:-.35,fz:1,c:'tx'});
   P.banq(e*(w-.62),D*.5-.4,-e*PI/2,Math.max(1.6,D-3.4),pl.ac);seats(r,pl,-w+.2,w-(e>0?.9:.2),1.35,cz-1.2,{set:'cafe',px:1.95});light(r,pl,1.2,cz-1,.8)}
  const dl=r.dx-r.dw/2-.3,dr=r.dx+r.dw/2+.3;if(pl.h*5%1<.62){bar(r,pl,-w+.2,Math.min(w-.2,dl));bar(r,pl,Math.max(-w+.2,dr),w-.2)}
  for(let i=0;i<3;i++)P.base(()=>B.at((side?-e:e)*(w-.02),1.6+i*1.05,(side?e:-e)*PI/2,()=>i<Math.floor((D-2.5)/1.1)&&P.frame('pic',r.v*3+i,0,1.75,0,.55)));P.plant(-e*(w-.35),D-2.6>1?.7:.7,.0,1.1);P.palm(e*(w-.4),.75,2.0,pl.ac)};
 /* ---- restaurants ---- */
 F.rest=(r,pl,g)=>{const W=r.W,D=r.D,w=W/2-.05,H=r.H,e=pl.flip,deep=D>4.6;r.back=D-1.2;const bz=D-1.55,bl=deep?Math.min(W*.55,5):0,bx=e*(w-bl/2-.1);
  if(deep){P.counter(bx,bz,0,bl,.6,1.08,{lay:pl.h<.5?22:255,c:pl.h<.5?pl.wd:pl.ac,top:19,tc:pl.h<.5?'#d9d3c6':'#3a3733',led:1,slat:pl.h>.8});P.backbar(bx,D-.36,bl*.96,Math.min(H-.25,2.5),pl.wd);if(pl.h>.4)P.taps(bx-bl*.2,1.08,bz+.3,4);P.till(bx+bl*.34,1.08,bz+.32,0);for(let u=bx-bl/2+.4;u<bx+bl/2-.3;u+=.68)P.chair('st1',u,bz-.36,PI*0+PI);
   who(r,{x:bx+bl*.1,z:bz+.86,fx:0,fz:-1,role:'staff',c:'i2',to:[bx-bl*.3,bz+.86]});
   // the pass into the kitchen
   const kx=-e*(w-1.15);P.base(()=>{B.m(255,'#17181a',.4);B.box(kx-.98,kx+.98,.95,2.05,D-.05,D-.02,'flrtu');P.pic('kitchen',0,kx,1.52,D-.056,1.84,.35,'#ffffff',.5,.92);B.m(255,'#c5c9ca',.9);B.box(kx-1.0,kx+1.0,.90,.95,D-.42,D-.02,'flrtu')});P.nearly(()=>{for(let i=0;i<3;i++)P.plate(kx-.55+i*.5,.95,D-.24,.12)});P.lamp(kx,1.95,D-.4,.55)}
  P.banq(-e*(w-.62),(1.0+bz)/2-.2,e*PI/2,Math.max(1.5,bz-1.5),pl.ac);
  seats(r,pl,-w+(e<0?.2:1.0),w-(e<0?1.0:.2),1.0,(deep?bz-1.25:D-.5),{set:'din',px:2.05,pz:1.4,long:W>7,tw:.78,busy:.46,lay:pl.h<.4?22:21});
  const nx=Math.max(2,Math.min(4,Math.round(W/2.2)));for(let i=0;i<nx;i++)P.pend(pl.la,(i-(nx-1)/2)*(W-1)/nx,lerp(1.4,bz-1.2,.28+(i&1)*.42),Math.min(H-.4,2.0+(pl.la==='paper'?.35:.1)),H,pl.ac,1.2);if(deep)for(let i=0;i<3;i++)P.pend(pl.la==='paper'?'globe':pl.la,bx+(i-1)*bl*.32,bz+.1,2.05,H,pl.ac,.8);
  // host's desk by the door and the walls' pictures
  P.box3(clamp(r.dx+pl.flip*(r.dw/2+.75),-w+.4,w-.4),.95,.55,.42,1.12,pl.wd,22,.4);for(let i=0;i<4;i++)P.base(()=>B.at(e*(w-.02),1.2+i*1.15,-e*PI/2,()=>1.6+i*1.15<bz-.4&&P.frame('pic',r.v*5+i,0,1.8,0,.62,pl.h>.5?'#7a5a34':'#1a1a1b')));P.palm(-e*(w-.38),.62,2.1,'#3a3a3b');P.palm(e*(w-.38),D>5?1.0:.62,1.8,pl.ac);who(r,{x:clamp(r.dx+pl.flip*(r.dw/2+.75),-w+.4,w-.4),z:1.45,fx:0,fz:-1,role:'staff',c:'i1'})};
 // one long room of shared tables and several kitchens: BOXPARK
 F.hall=(r,pl,g)=>{const W=r.W,D=r.D,w=W/2-.05,H=r.H,n=Math.round(W/5.2),cz=D-2.1;
  const east=r.s.nm==='BOXPARK hall'&&D>=9.95&&H>5.8&&Math.abs(W-20.6)<.05;
  r.back=cz;r.dw=3;r.dx=east?r.s.du0:0;const AC=['#b3261e','#1f6b6a','#d9851f','#2a3f7a','#7a2a5a'];for(let i=0;i<n;i++){const x=(i-(n-1)/2)*W/n,k=W/n*.86,c=AC[i%5];P.counter(x,cz,0,k,.7,1.05,{lay:[22,255,W_,255][i%4],c:['#40312b','#24282b',east?'#58433c':'#bb7342','#2f3431'][i%4],slat:east&&i===2,top:255,tc:i%3?'#817870':'#aeb2b5',led:1});P.base(()=>{B.m(255,'#16171a',.4);B.box(x-k/2-.1,x+k/2+.1,2.45,3.05,cz-.05,cz+.1,'flrtu');B.m(255,c,.2,.45);B.box(x-k/2,x+k/2,2.52,2.58,cz-.072,cz-.05,'f');
   const menus=[2,3,1,2][i%4];
   for(let j=0;j<menus;j++){
    const u=x+((j+.5)/menus-.5)*k*.84;
    P.pic(i%2?'menu':'screen',i+j,u,2.81,cz-.067,k*.68/menus,.64,'#fff5e8',.4,.41);
   }
   // A hatch, shelving, and a row of bottles break up the line of
   // stainless equipment. Keep the counter and the cooks in position.
   const shift=[.14,-.47,-.13,.60][i%4],scale=[.71,.47,.69,.54][i%4];
   P.pic('kitchen',0,x+shift,1.65,D-.05,k*scale,.14,i%2?'#94795a':'#879aa8',.5,1.38);
   B.m(255,i%2?'#8a7672':'#65737c',.62);B.box(x-k*.46,x+k*.46,2.06,2.35,D-.64,D-.12,'fulr');
   B.m(255,'#f8d29c',.3,.78);B.box(x-k*.42,x+k*.42,2.041,2.066,D-.52,D-.46,'fu');
   const tray=x+(i%2?.32:-.32)*k;
   B.m(255,'#171516',.30);B.box(tray-.57,tray+.57,1.23,1.28,D-.43,D-.02,'frlu');
   for(let j=0;j<6;j++){
    const b=tray+(j-2.5)*.17;
    B.m(255,['#823b2b','#386046','#b98c55','#777572'][(j*7+i)%4],.62);
    B.box(b-.056,b+.056,1.28,1.46+.03*((j*3+i)%5),D-.39,D-.25,'flr');
   }
   const e=i%2?-1:1;
   B.m(255,'#242329',.43);B.box(x-k*.55,x-k*.5,0,3.3,cz-.1,D,'flr');
   B.m(255,i%2?'#fff2c6':'#e0f3ff',.15,.91);B.box(x-.42,x+.42,2.36,2.41,cz-.11,cz+.13,'fu');
   P.pic('menu',i,x+e*k*.37,1.84,cz+.125,k*.21,.45,'#ffffff',.45,1.04)});P.till(x+k*.25,1.05,cz+.3,0);P.lamp(x,2.35,cz+.4,1);who(r,{x:x+k*.1,z:cz+1.05,fx:0,fz:-1,role:'staff',c:i&1?'i1':'i2',to:i&1?null:[x-k*.3,cz+1.05]});if(i%2===0)who(r,{x:x+k*.22,z:cz-.65,fx:0,fz:1,c:'i1'})}
  // Retain the original people in their original order, even where
  // two groups now share a bench. Empty table positions have no diners.
  const table=east?[0,1,2,-1,3,3,4,5,2,-1,6,7]:null;
  let set=0;
  for(let j=0;j<2;j++)for(let i=0;i<Math.floor(W/3.1);i++){
   const t=east?table[i+j*6]:0;
   if(t<0)continue;
   const x=east?[-8.84,-5.785,-8.84,-5.785,-8.84,-5.785,5.68,8.75][t]:(i-(Math.floor(W/3.1)-1)/2)*3.1;
   const z=1.5+(east?Math.min(2,t>>1):j)*2.1;
   if(z>cz-1.3)continue;
   if(!east||!(set&(1<<t))){
    set|=1<<t;
    P.table(x,z,2.2,.72,.75,{lay:21,c:'#c39a68',set:'fast',legs:1,lc:'#1b1b1c'});// Shared black steel benches have no backs. Keep the 44 cm seat height
    // and the same six places around each 75 cm table as the room rig.
    for(const e of[-1,1]){
     const v=z+e*.62;
     P.foot(x,v,.99,.145,.44);
     P.base(()=>{
      B.m(21,'#86583d',.43);
      B.box(x-1.09,x+1.09,.398,.44,v-.155,v+.155,'flrt');
      B.m(255,'#17191c',.51);
      B.box(x-.97,x+.97,.357,.396,v-.121,v+.121,'flr');
      for(const u of[x-.84,x+.84])for(const d of[-.10,.10])
       B.box(u-.021,u+.021,0,.397,v+d-.020,v+d+.020,'flr');
     });
    }
   }
   for(const u of[-.7,0,.7])for(const s of[-1,1]){const t=(i*.37+j*.51+u*.7+s*.23+9)%1;if(t<.30)who(r,{x:x+u,z:z+s*.60,fx:0,fz:-s,sit:1,up:0,c:['sr','sb','sd','s2'][(t*40|0)%4]})}}
  if(east){
   P.foot(-2.05,1.54,1.05,.39,.85);
   P.foot(7.52,4.01,.93,.10,.81);
   P.lamp(2.7,2.57,.49,2.03);
  }
  for(let i=0;i<4;i++)P.pend('cone',(i-1.5)*W/4,2.5,east&&i===1?4.90:3.0,H,'#1b1c1e',1.6);P.duct(-w,2.2,w,2.2,H-.5,H,.24);
  if(r.s.nm==='BOXPARK hall'&&H>5.8&&D>4)P.base(()=>{
   // East End. Behind the balcony rail the bright upper hall still
   // shows through, blue at the sides, warm light above the kitchens.
   // The roof grid sits nearer the window than the clerestory so the two
   // move across one another as a rider goes past (Wembley Park photo).
   const bars='#23272d',z=D-.16,d=D*.58;
   // The bright striped entrance in the East End photograph is a
   // foyer. The stair at its left rises away from Olympic Way to the
   // gallery. Its opening is cut out of the gallery's front rail below.
   const L=-3.06,R=-1.045;
   if(east){
    const h=3.27,risers=19,rise=h/risers,going=.255,start=d-going*(risers-1);
    for(let i=0;i<risers;i++){
     const f=start+i*going,y=(i+1)*rise;
     B.m(255,'#242334',.44);
     B.box(L,R,y-rise,y,f,f+going,i===risers-1?'f':'ft');
     B.m(255,i%3?'#dc6571':'#ed8b75',.36,.42);
     B.box(L+.067,R-.067,y-.046,y-.008,f-.012,f,'f');
    }
    for(const e of[-1,1]){
     const x=e<0?L:R,t=start-.07;
     B.m(255,bars,.46);
     const rim=x+e*.045;
     B.quad([[rim,0,t],[rim,h-.42,d],[rim,h+.09,d],[rim,rise+.10,t]],e,0,0);
     B.quad([[x,0,t],[x,h-.42,d],[x,h+.09,d],[x,rise+.10,t]],-e,0,0);
     B.quad([[x,rise+.10,t],[x,h+.09,d],[rim,h+.09,d],[rim,rise+.10,t]],0,.836,-.549);
     for(let i=0;i<=18;i+=3){
      const z=start+i*going,y=(i+1)*rise;
      B.box(x-.021,x+.021,y-.05,y+.94,z-.022,z+.022,'flr');
     }
     B.rod([x,rise+.42,start],[x,h+.42,d],.023,5);
     B.m(255,'#a48467',.67);
     B.rod([x,rise+.94,start],[x,h+.94,d],.04,6);
    }
    // Dark steel reveals into the lobby, the bank of little illuminated
    // listings to the right and the guide strips across the floor.
    B.m(255,'#15151e',.40);
    B.box(-3.41,-3.24,0,2.84,-.08,d,'frt');
    B.box(8.46,8.65,0,2.84,-.08,4.02,'flt');
    B.box(6.61,8.49,0,2.48,3.93,4.10,'flrt');
    B.m(255,'#593148',.40,.14);
    B.box(6.68,8.38,.23,2.28,3.91,3.93,'f');
    for(let i=0;i<5;i++){
     const x=6.745+i*.326;
     for(let j=0;j<5;j++){
      const y=.4+j*.37;
      B.m(255,j===1?'#ecc7cf':'#d9c0d6',.46,.37+.34*hash(i+'banner'+j));
      B.box(x,x+.119,y,y+.17,3.895,3.91,'f');
      B.box(x+.149,x+.232,y+.087,y+.11,3.895,3.91,'f');
     }
    }
    B.m(255,'#242030',.51,.037);
    for(const [a,b]of[[-.94,1.31],[4.13,8.38]])for(let j=0;j<7;j++){
     const z=.16+j*.461;
     B.box(a,b,.008,.014,z,z+.167,'t');
    }
    B.m(255,'#332a2b',.47);
    B.box(.74,4.65,2.70,2.91,-.08,1.03,'flru');
    B.m(255,'#ffd099',.3,.98);
    for(const x of[1.017,2.66,4.14])B.box(x,x+.144,2.67,2.701,.415,.559,'fu');
   }
   const colours=['#478ba8','#50b0ca','#9fabc5','#b2868e','#bac3d0','#dadbe4','#d8afa3','#b7c2d5','#bb9db4','#7799b9','#62b5d0','#588fae'];
   // The high lights are on the roof between steel ribs. Their width
   // and foreshortening change from one end of the view to the other.
   for(let j=0;j<4;j++){
    const Z=.16+j*D*.23;
    B.m(255,bars,.46);
    B.box(-w,w,H-.39,H-.15,Z,Z+.17,'fu');
    for(let i=0;i<9;i++){
     const a=(i/4.5-1)*w,b=a+w/4.5;
     B.m(255,(j+i)%5?'#c5c8c7':'#98a5b8',.3,.53+.17*hash(i+'bay'+j));
     B.box(a+.066,b-.066,H-.18,H-.15,Z+.18,Z+D*.204,'u');
    }
   }
   // Daylight above the opposite gallery, broken by mullions, the
   // return of the roof and overlapping diagonal truss members.
   for(let i=0;i<12;i++){
    const a=(i/6-1)*w,b=a+w/6,u=a+.12;
    B.m(255,colours[i],.49,.56+.31*hash('bp'+i));
    B.box(a,b-.056,5.08,H-.46,z,z+.05,'f');
    B.m(255,colours[(i+1)%12],.56,.38+.23*hash('bp-low'+i));
    B.box(a,b-.056,4.18,5.08,z,z+.05,'f');
    B.m(255,i<2||i>9?'#57849a':'#7a6062',.56,.22);B.box(a,b-.056,3.21,4.16,z,z+.05,'f');
    // A second line of steelwork stands in front of the high lights.
    B.m(255,bars,.37);B.box(a+w/12-.025,a+w/12+.025,4.18,H-.3,z-.44,z-.32,'f');
    B.m(255,bars,.46);B.box(i?a-.058:-w,i?a:-w+.045,3.21,H-.25,z-.17,z+.06,'flr');
    const y0=i%2===0?4.51:6.27,y1=10.78-y0;
    B.quad([[a,y0,z-.54],[b,y1,z-.54],[b,y1+.081,z-.54],[a,y0+.081,z-.54]],0,0,-1);
    if(i%3!==2){
     // Little points of light across the inside of the rail.
     B.m(255,i%2?'#ffd79b':'#ffc895',.35,.91);
     B.box(u,u+.095,4.01,4.112,d-.039,d,'f');
    }
   }
   for(const y of[4.18,5.05,H-.88]){
    B.m(255,bars,.43);B.box(-w,w,y,y+.09,z-.33,z+.06,'fu');
   }
   // Recessed gallery, rail and uprights, lights and the line of ducts.
   B.m(255,bars,.43);B.box(-w,w,3.06,3.27,d,D,east?'ut':'fu');
   for(const [a,b]of east?[[-w,L],[R,w]]:[[-w,w]]){
    B.m(255,bars,.43);
    if(east)B.box(a,b,3.06,3.27,d,D,'f');
    B.box(a,b,3.42,3.485,d-.04,d+.045,'fu');
    B.box(a,b,4.15,4.21,d-.04,d+.045,'fu');
    B.m(22,'#b48056',.45);B.box(a,b,4.205,4.26,d-.052,d+.056,'f');
   }
   B.m(255,bars,.4);
   for(let i=0;i<=50;i++){
    const a=(i/25-1)*w;if(east&&a>L&&a<R)continue;B.box(a-.016,a+.016,3.26,4.17,d,d+.04,'f');
   }
   for(const y of[3.18,4.37,H-1.21]){
    for(const [a,b]of east&&y<5?[[-w,L],[R,w]]:[[-w,w]]){
     B.m(255,bars,.5);B.box(a,b,y,y+.12,d-.04,d+.27,'fu');
     B.m(255,y===3.18?'#ffce82':'#bec3ca',.49,y===3.18?.98:.58);
     B.box(a,b,y+.081,y+.114,d-.056,d-.04,'f');
    }
   }
   for(let i=0;i<5;i++){
    const u=(i-2)*w*.44;
    B.m(255,'#aa3631',.36,.18);B.box(u-.091,u-.063,H-.94,H-.91,.21,d,'flu');
    B.m(255,bars,.38);B.box(u-.064,u+.064,3.12,H,d-.18,d,'flr');
    B.box(u-.06,u+.06,H-.98,H-.79,.2,d,'flru');
    B.m(255,'#ffe4c5',.28,.97);
    B.box(u+.13,u+1.14,H-1.18,H-1.1,d-.23,d,'fu');
    P.lamp(u,H-1.28,d,.58);
    // Ceiling trusses carry the black lighting bar on short hangers.
    B.m(255,bars,.41);B.box(u-1.24,u+1.24,H-.85,H-.75,d-1.16,d-1.09,'fu');
    for(const t of[-1,1]){
     B.box(u+t-.013,u+t+.013,H-.80,H,d-1.15,d-1.10,'f');
     B.box(u+t-.085,u+t+.085,H-1.01,H-.85,d-1.26,d-1.07,'flr');
     B.m(255,t>0?'#ffd399':'#e6ebff',.65,.87);
     B.box(u+t-.066,u+t+.066,H-.988,H-.87,d-1.27,d-1.26,'f');
     B.m(255,bars,.41);
    }
   }
  });
 };
 // a kitchen in a container with an open hatch: the pass along the front, the cooking line behind, one cook
 F.stall=(r,pl,g)=>{const W=r.W,D=r.D,w=W/2-.05,H=r.H;r.back=D-1.1;P.base(()=>{B.m(255,'#b4babc',.85);B.box(-w+.1,w-.1,0,.92,D-.75,D-.02,'ft');B.box(-w+.1,w-.1,1.9,2.3,D-.9,D-.02,'flu');P.pic('kitchen',0,-w*.48,1.4,D-.03,w*.95,.25,'#ffffff',.7,.95);P.pic('kitchen',0,w*.48,1.4,D-.031,w*.95,.25,'#ffffff',.7,.95);for(let i=0;i<3;i++)P.pic('menu',r.v+i,(i-1)*W*.31,1.72,D-.04,W*.29,1.0);B.m(255,'#c9cccd',.8);B.box(-w,w,.90,.95,.05,.55,'ft')});
  P.till(w*.55,.95,.36,PI);who(r,{x:-w*.2,z:.95,fx:0,fz:-1,role:'staff',c:'i1'});P.lamp(-W*.25,2.1,.9,1.5);P.lamp(W*.25,2.1,.9,1.5)};
 /* ---- counter food ---- */
 F.fast=(r,pl,g)=>{const W=r.W,D=r.D,w=W/2-.05,H=r.H,e=pl.flip,cz=Math.max(1.7,D-2.35);r.back=cz;const cl=W-.1-(W>4.5?.9:0),cx=W>4.5?-e*.45:0,n=Math.max(2,Math.round(cl/1.55));P.counter(cx,cz,0,cl,.72,1.02,{lay:pl.h<.4?W_:255,c:pl.h<.4?'#ffffff':pl.ac,top:255,tc:'#b9bec0',led:pl.h>.6});P.till(cx+cl*.2,1.02,cz+.36,0);if(cl>4)P.till(cx-cl*.12,1.02,cz+.36,0);
  P.cakes(cx-cl*.34,cz-.02,0,Math.min(1.5,cl*.3),{h0:1.02,H:.5,lv:2});P.base(()=>{for(let i=0;i<n;i++)P.pic(pl.h<.62?'screen':'menu',r.v+i,cx+(i-(n-1)/2)*cl/n,Math.min(H-.42,2.55),cz+.12,cl/n*.94,pl.h<.62?.85:.4);B.m(255,'#1a1b1c',.4);B.box(cx-cl/2,cx+cl/2,Math.min(H-.42,2.55)-.42,Math.min(H-.42,2.55)+.42,cz+.13,cz+.22,'lrtu');
   // the cooking line: hood, fryers, a hot-food lamp
   B.m(255,'#b4babc',.85);B.box(-w+.1,w-.1,1.95,2.45,D-.95,D-.02,'flu');B.box(-w+.1,w-.1,0,.9,D-.75,D-.02,'ft');P.pic('kitchen',0,-w*.45,1.42,D-.03,Math.min(2.6,w*.95),.25,'#ffffff',.6,1.0);P.pic('kitchen',0,w*.45,1.42,D-.031,Math.min(2.6,w*.95),.25,'#ffffff',.6,1.0);B.m(255,'#ff9a3a',0,.8);B.box(-w*.5,w*.5,1.935,1.95,D-.9,D-.84,'fu')});
  P.nearly(()=>{for(let i=0;i<4;i++){const x=-w+.7+i*(W-1.4)/3;B.m(255,'#2b2d2f',.6);B.box(x-.22,x+.22,.9,1.12,D-.66,D-.2,'flrt');B.m(255,'#c9a24a',.3);B.box(x-.16,x+.16,1.12,1.16,D-.58,D-.3,'ft')}for(let i=0;i<8;i++){B.m(255,i&1?'#e9e4da':'#b3261e',.2);B.turn(cx+cl*.40+(i%4)*.1-.15,cz+.5+(i>>2)*.12,[[.03,1.02],[.045,1.12+i%3*.1]],7)}});
  P.fridge(-e*(w-.02)*1+e*.42*0+(e>0?.38:-.38),D>4?cz-.9:.9,e*PI/2,.8,1.95,['drink','drink2','drink3'],{doors:1,c:pl.ac});
  who(r,{x:cx+cl*.2,z:cz+1.0,fx:0,fz:-1,role:'staff',c:'i1'});who(r,{x:cx-cl*.25,z:D-1.25,fx:0,fz:1,role:'staff',c:'i2',to:[cx+cl*.3,D-1.25]});who(r,{x:cx+cl*.2,z:cz-.62,fx:0,fz:1,c:'i1'});if(pl.h>.4)who(r,{x:cx-cl*.05,z:cz-1.1,fx:.2,fz:1,c:'tx'});
  seats(r,pl,-w+(e>0?.9:.15),w-(e>0?.15:.9),.95,cz-1.35,{set:'fast',px:1.85,pz:1.3,busy:.36,round:0,lay:255});light(r,pl,.9,cz-.6,.9);for(let i=0;i<3;i++)P.down((i-1)*W*.3,D-1.4,H,.8);if(W>8)for(let i=0;i<3;i++){const x=clamp(r.dx+e*(1.9+i*.8),-w+.5,w-.5);P.box3(x,2.2,.42,.2,1.75,'#1b1c1e',255,.5);P.base(()=>P.pic('screen',i,x,1.4,2.095,.38,.9,'#ffffff',.5,.62))}
  P.base(()=>B.at(e*(w-.02),1.6,-e*PI/2,()=>{P.frame('poster',r.v,0,1.7,0,.6);P.frame('poster',r.v+2,1.0,1.7,0,.6)}));P.box3(-e*(w-.32)+0,.5,.5,.5,1.1,'#3a3c3e',255,.3)};
 /* ---- food shops ---- */
 F.groc=(r,pl,g)=>{
  // The entrance photograph of the Civic Centre branch shows dark
  // gondola uprights, an anthracite floor and a shaded bank of tills.
  const civic=r.s.glassProfile===-1;
  const shelf=civic?{c:'#757270',bc:'#4c4643',mix:1,tick:1}:{mix:1,tick:1};
  const W=r.W,D=r.D,w=W/2-.05,H=r.H,e=pl.flip,Hs=Math.min(2.15,H-.35);r.back=D-1;const G=['groc','groc2','groc3','groc4','snack'],kw=2.0,kx=clamp(r.dx+(r.dx>0?-1:1)*(r.dw/2+1.35),-w+1.15,w-1.15);// till near the door
  const fL=pl.h<.5;for(let z=1.0,i=0;z<D-.7;z+=2.5,i++){const L=Math.min(2.44,D-.5-z);if(L<.9)break;P.shelf(-w+.42,z+L/2,PI/2,L,Hs,.40,5,[G[i%5],G[(i+2)%5]],civic?shelf:{mix:1,tick:1,c:'#dcdedc'});fL&&D>4?P.fridge(w-.62,z+L/2,-PI/2,L,Hs-.05,['drink','chill','drink3','drink2','drink'],{doors:pl.h<.3}):P.shelf(w-.42,z+L/2,-PI/2,L,Hs,.40,5,[G[(i+1)%5],'drink2',G[(i+3)%5]],shelf)}
  for(let u=-w+.5;u<w-1.2;u+=2.4){const L=Math.min(2.36,w-.5-u);P.fridge(u+L/2,D-.64,0,L,Hs,['chill','drink','drink2','chill','drink3'],{doors:pl.h>.4,c:civic?'#35383b':pl.h>.7?'#e6e8e8':'#1c1d1f'})}
  const n=Math.max(0,Math.floor((W-2.9)/2.15));for(let i=0;i<n;i++){const x=(i-(n-1)/2)*(W-2.9)/Math.max(1,n)*1.0,z0=2.9,L=Math.min(D-4.6,5);if(L<1.2)continue;for(let q=0;q<L-.6;q+=2.5){const l=Math.min(2.44,L-q),z=z0+q+l/2;P.shelf(x-.02,z,-PI/2+0,l,1.55,.36,4,[G[(i+q|0)%5],G[(i+3)%5]],shelf);P.shelf(x+.02,z,PI/2,l,1.55,.36,4,[G[(i+1)%5],G[(i+2)%5]],shelf)}P.shelf(x,z0-.06,0,.80,1.45,.30,4,['snack','drink2'],civic?shelf:{mix:1})}
  const kz=1.55;P.counter(kx,kz,0,kw,.55,1.0,{lay:255,c:civic?'#635756':pl.ac,top:255,tc:civic?'#696c6b':'#d9dad8'});P.till(kx+.3,1.0,kz+.3,0);P.shelf(kx,kz+1.75,0,kw,Math.min(2.2,H-.3),.28,1,[null],{bc:civic?'#635e58':'#c9cccd',c:civic?'#514f51':undefined,h0:.95,open:1});P.base(()=>P.pic('gantry',0,kx,Math.min(2.2,H-.3)-.5,kz+1.74,kw-.1,.05,civic?'#796e66':'#ffffff',.3,.92));
  if(civic)P.base(()=>{
   B.m(255,'#372f2a',.35);B.box(kx-1,kx+1,2.00,2.18,kz+1.65,kz+1.76,'frlu');
   B.m(255,'#f7cb83',.29,.8);B.box(kx-.96,kx+.96,1.978,2.,kz+1.67,kz+1.715,'fu');
   P.pic('screen',1,kx-.63,1.62,kz+1.73,.42,.22,'#cbc2bb',.4,.32);
  });
  P.nearly(()=>{for(let i=0;i<9;i++)P.goods(P.SETS.snack[i%10],kx-kw/2+.12+i*.15,.62,kz-.10)});P.shelf(kx-.0,kz-.02,0,kw*.96,.95,.16,3,['snack','book','gift'],civic?shelf:{});
  who(r,{x:kx+.3,z:kz+1.0,fx:0,fz:-1,role:'staff',c:'i1'});who(r,{x:kx+.3,z:kz-.75,fx:0,fz:1,c:pl.h>.5?'i1':'tx'});if(n)who(r,{x:(0-(n-1)/2)*(W-2.9)/n-.95,z:3.8,fx:1,fz:.1,c:'i2',to:[(0-(n-1)/2)*(W-2.9)/n-.95,Math.min(D-1.6,6.2)]});who(r,{x:w-1.25,z:Math.min(D-1.5,4.2),fx:1,fz:0,c:'i1'});
  P.nearly(()=>{for(let i=0;i<5;i++){B.m(255,pl.ac,.4);B.box(r.dx+(r.dx>0?1:-1)*(r.dw/2+.28)-.21,r.dx+(r.dx>0?1:-1)*(r.dw/2+.28)+.21,.02+i*.055,.21+i*.055,.75,1.05,'flrkt')}});light(r,{...pl,la:pl.la==='panel'?'panel':'tube'},.9,D-.7,1.15)};
 /* ---- clothes ---- */
 F.clothes=(r,pl,g)=>{const W=r.W,D=r.D,w=W/2-.05,H=r.H,e=pl.flip,sp=r.s.ty==='outdoor',pa=(r.v+(sp?4:0))%5,C_=P.CL[pa];r.back=D-1.5;
  // the window: dummies on a low stage, either side of the way in
  const dl=r.dx-r.dw/2-.25,dr=r.dx+r.dw/2+.25;let i=0;for(const[a,b]of[[-w+.15,dl],[dr,w-.15]]){if(b-a<.9)continue;P.base(()=>{B.m(pl.h<.5?21:255,pl.h<.5?pl.wd:'#e9e7e2',.3);B.box(a,b,0,.14,.10,1.05,'flrkt')});const n=Math.min(9,Math.max(1,Math.round((b-a)/(b-a>5?1.45:.95))));for(let k=0;k<n;k++,i++){const x=a+(k+.5)*(b-a)/n,q=(r.i*.31+i*.47)%1,f=r.s.ty2==='mens'?q<.2:q<.6;P.dummy(x+(k&1?.05:-.05),.58+(k&1?.14:-.04),(q-.5)*.7,{f,y:.14,sk:r.v%3===1?'#2c2d30':r.v%3===2?'#c9b49a':'#ecebe6',top:C_[(i*2+1)%6],bot:C_[(i*3+4)%6],skirt:f&&q<.26,coat:q>.55,denim:q>.3&&q<.55,pose:q>.7?1:0,bag:f&&q<.4?C_[(i+5)%6]:0,short:q>.42&&q<.55,shoe:q>.5?'#1f1f21':'#efece6'})}
   if(b-a>2)P.frame('glam',r.v+i,(a+b)/2,Math.min(H-.8,2.5),1.12,.7)}
  // walls: rails over rails, folded shelves between
  for(let z=1.7,k=0;z<D-1.9;z+=1.55,k++)for(const s of[-1,1]){const a=-s*PI/2,x=s*(w-.36),L=Math.min(1.4,D-1.7-z);if(L<.8)continue;P.base(()=>B.at(s*(w-.015),z+L/2,a,()=>{B.m(21,(k+(s>0?1:0))%2?pl.wd:'#e9e6df',.2);B.quad([[-L/2-.05,.05,0],[L/2+.05,.05,0],[L/2+.05,2.25,0],[-L/2-.05,2.25,0]],0,0,-1)}));if((k+(s>0?1:0))%3===2)P.shelf(s*(w-.42),z+L/2,a,L,2.15,.40,5,[null],{wood:21,c:pl.wd,open:1,h0:.2});else{P.rail(x,z+L/2,a,L,1.0,{wall:1,pal:pa,L:.72});P.rail(x,z+L/2,a,L,2.0,{wall:1,pal:(pa+k)%5,L:.74})}if((k+(s>0?1:0))%3===2){const q=P.dice();P.nearly(()=>B.at(s*(w-.42),z+L/2,a,()=>{for(let j=0;j<5;j++)for(let u=-L/2+.2;u<L/2-.1;u+=.31)P.folds(u,.2+j*.385,.05,2+q()*7|0,C_[q()*6|0],q)}));P.far(()=>B.at(s*(w-.42),z+L/2,a,()=>{for(let j=0;j<5;j++)for(let u=-L/2+.2,m=0;u<L/2-.1;u+=.31,m++){B.m(255,C_[(j*2+m)%6],.1);B.box(u-.13,u+.13,.2+j*.385,.32+j*.385,.05,.35,'ft')}}))}}
  // the floor: tables of folded things, round it free-standing rails
  const nx=Math.max(1,Math.floor((W-3.0)/2.0));for(let j=0;j<3;j++)for(let k=0;k<nx;k++){const x=(k-(nx-1)/2)*2.0+(nx===1?-Math.sign(r.dx||1)*.5:0),z=2.3+j*1.75;if(z>D-2.3||lane(r,x,z,.9)&&z<2.6)continue;(j+k+r.v)%2?P.rail(x,z,.25*(k&1?1:-1),1.25,1.32,{pal:(pa+j)%5,L:.80,c:pl.h>.5?'#c9a45c':'#1b1c1e'}):P.dtable(x,z,1.25,.85,.86,{pal:(pa+k)%5,c:pl.wd})}
  // the desk at the back, changing rooms beside it
  const kx=e*W*.16;P.counter(kx,D-1.45,0,Math.min(2.4,W*.4),.6,1.0,{lay:255,c:pl.ac,top:21,tc:pl.wd,led:1});P.till(kx+.3,1.0,D-1.15,0);for(let k=0;k<2;k++)P.curtain(-e*(w-.65-k*1.0),D-.35,0,.88,2.15,pl.h<.5?'#4a4038':pl.ac);P.mirror(-e*(w-.015),.2,D-1.9,e*PI/2,.6,1.75,{});P.frame('glam',r.v+1,kx,Math.min(H-.8,2.25),D-.04,1.0);
  who(r,{x:kx+.1,z:D-.55,fx:0,fz:-1,role:'staff',c:'i1'});who(r,{x:-e*(w-1.15),z:Math.min(D-2.2,3.4),fx:-e,fz:0,c:'i2',to:[-e*(w-1.15),2.3]});if(W>7)who(r,{x:kx,z:D-2.15,fx:0,fz:1,c:'i1'});light(r,{...pl,la:'track'},.9,D-.8,1.15)};
 /* ---- shoes and sportswear ---- */
 F.shoes=(r,pl,g)=>{const W=r.W,D=r.D,w=W/2-.05,H=r.H,e=pl.flip,sp=/sports/.test(r.s.ty),pa=2;r.back=D-1.5;const Hw=Math.min(2.45,H-.3);for(let z=1.35;z<D-1.2;z+=2.6){const L=Math.min(2.5,D-1.0-z);if(L<.8)break;P.shoewall(-w+.02,z+L/2,PI/2,L,Hw,{c:pl.wall,led:pl.h>.3});if(sp){P.rail(w-.36,z+L/2,-PI/2,L*.95,1.0,{wall:1,pal:2,L:.70});P.rail(w-.36,z+L/2,-PI/2,L*.95,1.98,{wall:1,pal:(r.v+2)%5,L:.70})}else P.shoewall(w-.02,z+L/2,-PI/2,L,Hw,{c:pl.wall,led:pl.h>.3})}
  const dl=r.dx-r.dw/2-.25,dr=r.dx+r.dw/2+.25;let i=0;for(const[a,b]of[[-w+.15,dl],[dr,w-.15]]){if(b-a<.8)continue;const n=Math.max(1,Math.round((b-a)/1.0));if(sp){P.base(()=>{B.m(255,'#1b1c1e',.5);B.box(a,b,0,.22,.12,1.15,'flrkt')});for(let k=0;k<n;k++,i++)P.dummy(a+(k+.5)*(b-a)/n,.62,(k&1?.5:-.35),{pose:i%2?2:1,f:i%3===1,y:.22,sk:'#4a4c50',top:P.CL[2][(i*2+2)%6],bot:P.CL[2][(i+3)%6],short:1,shoe:['#e0472e','#f0f0ee','#27a06a'][i%3]})}
   else for(let k=0;k<n;k++,i++){const x=a+(k+.5)*(b-a)/n,h=.45+(i%3)*.28;P.box3(x,.55,.5,.5,h,i&1?pl.ac:'#eceae5',255,.4);P.nearly(()=>{P.shoe(x-.1,h,.50,-.6,P.CL[(r.v+i)%5][i%6]);P.shoe(x+.09,h,.60,-.4,P.CL[(r.v+i)%5][i%6])})}}
  for(let z=2.6;z<D-2.4;z+=2.3){if(W<5)break;P.base(()=>{B.m(255,pl.ac,.3);B.box(-1.0,1.0,.30,.46,z-.24,z+.24,'flrkt');B.m(255,'#1d1d1f',.4);for(const x of[-.8,.8])B.box(x-.03,x+.03,0,.3,z-.2,z+.2,'flrk')});P.dtable(e*1.9*(W>7?1:0)+(W>7?0:9),z+.9,.9,.8,.5,{pal:2,c:pl.wd})}
  const kx=e*W*.14;P.counter(kx,D-1.45,0,Math.min(2.3,W*.4),.6,1.0,{lay:255,c:pl.ac,top:255,tc:'#e9e8e4',led:1});P.till(kx+.3,1.0,D-1.15,0);P.shelf(kx,D-.38,0,Math.min(W-1.2,5),Math.min(2.3,H-.3),.34,4,['shoeb','shoeb'],{c:'#3a3b3d',bc:'#2a2b2d',open:1});who(r,{x:kx,z:D-.62,fx:0,fz:-1,role:'staff',c:'i1'});who(r,{x:-w+1.05,z:Math.min(3.1,D-1.5),fx:-1,fz:0,c:'i2',to:[-w+1.05,1.9]});if(W>6)who(r,{x:.4,z:2.62,fx:-.2,fz:-1,sit:1,c:'s2'});light(r,{...pl,la:'track'},.8,D-.8,1.15)};
 /* ---- scent, glasses, jewellery, gifts, kitchen goods, beds, homeware ---- */
 F.gift=(r,pl,g)=>{const W=r.W,D=r.D,w=W/2-.05,H=r.H,e=pl.flip,t=r.s.ty,A=t==='cosmetics'?['toil2','gift']:t==='houseware'||t==='kitchen'?['gift2','gift']:t==='home'?['toil','groc','gift2']:t==='optician'?['gift']:['gift','book','gift2'];r.back=D-1.5;for(let z=1.2,i=0;z<D-1.1;z+=2.1,i++){const L=Math.min(2.0,D-1-z);if(L<.8)break;for(const s of[-1,1])P.shelf(s*(w-.34),z+L/2,-s*PI/2,L,Math.min(2.2,H-.35),.32,5,A,{mix:1,wood:21,c:i&1?pl.wd:'#f0eee9',bc:i&1?pl.ac:pl.wall,led:1,h0:.32})}
  const nx=Math.max(1,Math.floor((W-2.4)/2.0));for(let j=0;j<3;j++)for(let i=0;i<nx;i++){const x=(i-(nx-1)/2)*2+(nx===1?-Math.sign(r.dx||1)*.45:0),z=1.5+j*1.7;if(z>D-2.1||lane(r,x,z,.75))continue;if((i+j)%2){P.shelf(x,z-.2,0,1.1,1.25,.42,3,A,{c:'#f0eee9',bc:pl.ac,led:1,h0:.2});P.shelf(x,z+.26,PI,1.1,1.25,.42,3,A,{c:'#f0eee9',bc:pl.ac,h0:.2})}else{P.table(x,z,1.2,.8,.82,{lay:pl.h<.5?21:19,c:pl.h<.5?pl.wd:'#e9e6df',legs:1,lc:'#b08a4a'});const q=P.dice(),S=[];for(let u=-.48;u<.5;u+=.16)for(const v of[-.22,.02,.24])if(q()<.8)S.push([u,v,P.SETS[t==='cosmetics'?'toilet':'gift'][q()*(t==='cosmetics'?30:8)|0]]);P.nearly(()=>{for(const[u,v,k]of S)P.goods(k,x+u,.82,z+v)});P.far(()=>{for(const[u,v,k]of S){B.m(1,'#ffffff',.3).rect(P.PACK[k].r);B.quad([[x+u-.05,.82,z+v],[x+u+.05,.82,z+v],[x+u+.05,.95,z+v],[x+u-.05,.95,z+v]],0,0,-1)}})}}
  const kx=e*W*.12;P.counter(kx,D-1.4,0,Math.min(2.4,W*.42),.6,1.0,{lay:255,c:pl.ac,top:19,tc:'#e9e4da',led:1});P.till(kx+.3,1.0,D-1.1,0);P.frame('glam',r.v,kx,Math.min(H-.75,2.2),D-.04,.95);who(r,{x:kx,z:D-.5,fx:0,fz:-1,role:'staff',c:'i1'});who(r,{x:w-1.05,z:Math.min(D-1.4,2.7),fx:1,fz:0,c:'i2',to:[w-1.05,1.7]});if(W>7)who(r,{x:-w+1.1,z:3.1,fx:-1,fz:0,c:'ls'});light(r,{...pl,la:'track'},.8,D-.8,1.1);P.palm(-e*(w-.4),.55,1.8,pl.ac)};
 F.pharm=(r,pl,g)=>{const W=r.W,D=r.D,w=W/2-.05,H=r.H,e=pl.flip,A=['toil','toil2','gift'];r.back=D-1.8;for(let z=1.0;z<D-2;z+=2.1){const L=Math.min(2.04,D-1.9-z);if(L<.8)break;for(const s of[-1,1])P.shelf(s*(w-.40),z+L/2,-s*PI/2,L,Math.min(2.1,H-.35),.38,6,A,{mix:1,tick:1,c:'#f3f4f3',bc:'#e3e6e5',led:1})}const n=Math.max(1,Math.floor((W-2.6)/2.0));for(let i=0;i<n;i++){const x=(i-(n-1)/2)*2.0+(n===1?-Math.sign(r.dx||1)*.3:0),L=Math.min(2.4,D-4.6);if(L<1)break;for(const s of[-1,1])P.shelf(x+s*.02,2.2+L/2,s>0?PI/2:-PI/2,L,1.45,.33,4,A,{mix:1,tick:1,c:'#f3f4f3'})}
  P.counter(0,D-2.0,0,W-1.4,.6,1.05,{lay:255,c:'#eef1f0',top:255,tc:pl.ac});P.till(e*.7,1.05,D-1.7,0);P.shelf(0,D-.36,0,W-.3,Math.min(2.3,H-.25),.32,6,['toil2','book','gift'],{mix:1,c:'#eef0ef',bc:'#dfe3e2'});P.base(()=>{B.m(255,'#12924a',0,.75);const h=Math.min(H-.4,2.6);B.box(-.08,.08,h-.24,h+.24,D-2.05,D-2.0,'flrt');B.box(-.24,.24,h-.08,h+.08,D-2.055,D-2.0,'flrt')});who(r,{x:e*.7,z:D-1.0,fx:0,fz:-1,role:'staff',c:'i1',to:null});who(r,{x:-e*.9,z:D-.95,fx:0,fz:1,role:'staff',c:'i2'});who(r,{x:e*.7,z:D-2.65,fx:0,fz:1,c:'i1'});for(let i=0;i<2;i++)P.chair('sch',-e*(w-1.1),1.4+i*.6,e*PI/2);light(r,{...pl,la:'panel'},.9,D-.8,1.1)};
 /* ---- hair and beauty ---- */
 F.hair=(r,pl,g)=>{const W=r.W,D=r.D,w=W/2-.05,H=r.H,e=pl.flip;r.back=D-1;const n=Math.min(6,Math.floor((D-1.9)/1.35)),two=W>4.6;for(let i=0;i<n;i++)for(const s of two?[-1,1]:[e]){const z=1.55+i*1.35;P.mirror(s*(w-.02),.95,z,-s*PI/2,.75,1.15,{led:1});P.base(()=>B.at(s*(w-.02),z,-s*PI/2,()=>{B.m(22,pl.wd,.4);B.box(-.5,.5,.80,.85,-.34,0,'flrtu')}));P.chair('bar',s*(w-1.15),z,s>0?PI/2:-PI/2);P.nearly(()=>B.at(s*(w-.02),z,-s*PI/2,()=>{for(let k=0;k<5;k++)P.goods(P.SETS.toilet[(k*7+i*3)%39],-.42+k*.09,.85,-.22);B.m(255,'#1a1b1d',.5);B.turn(.28,-.2,[[.035,.85],[.03,.98],[.045,1.02],[.02,1.06]],7)}));const q=(r.i*.41+i*.37+(s>0?.2:0))%1;if(q<.55){who(r,{x:s*(w-1.13),z,fx:s,fz:0,sit:1,up:.03,c:q<.3?'s1':'st'});who(r,{x:s*(w-1.80),z:z+.12,fx:s,fz:-.12,role:'staff',c:q<.3?'ls':'i1'})}P.down(s*(w-.7),z,H,.8)}
  P.counter(-e*(two?0:w-.9),D-1.1,0,1.4,.55,1.05,{lay:255,c:pl.ac,top:255,tc:'#1b1b1c',led:1});P.till(-e*(two?0:w-.9),1.05,D-.8,0);P.shelf(0,D-.3,0,Math.min(2.6,W-.6),2.0,.26,4,['toil','toil2'],{wood:21,c:pl.wd,led:1});const q0=r.dx>0?-1:1;for(let i=0;i<2;i++)P.chair('lng',clamp(r.dx+q0*(r.dw/2+.7+i*.95),-w+.45,w-.45),.75,PI*0+(i?.2:-.1));P.frame('pic',r.v+3,e*0,Math.min(H-.6,2.35),D-.03,.7);light(r,pl,1.2,D-1,.6);P.plant(clamp(-r.dx,-w+.4,w-.4),.5,0,1)};
 F.beauty=(r,pl,g)=>{const W=r.W,D=r.D,w=W/2-.05,H=r.H,e=pl.flip;r.back=D-1.2;const kx=e*Math.min(1.2,W*.2);P.counter(kx,Math.min(2.4,D-1.4),0,Math.min(1.9,W*.5),.6,1.08,{lay:255,c:'#f1eeea',top:19,tc:'#eae4da',led:1,slat:pl.h>.5});P.till(kx+.2,1.08,Math.min(2.4,D-1.4)+.3,0);const n=Math.min(4,Math.floor((D-1.6)/1.5));for(let i=0;i<n;i++){const z=1.4+i*1.5,x=-e*(w-.85);P.table(x,z,.55,.95,.75,{lay:255,c:'#f4f2ee',gl:.6});P.chair('arm',x-e*.62,z,e>0?PI/2:-PI/2);P.office(x+e*.62,z,e>0?-PI/2:PI/2,'#e6e2dc');P.nearly(()=>{for(let k=0;k<6;k++){B.m(255,['#c9466a','#e6a0a8','#7d2a44','#f0d9c9','#2a2b2f','#b3261e'][(k+i)%6],.8);B.turn(x-.1+k%3*.07,z-.35+(k/3|0)*.07,[[.014,.75],[.014,.79],[.006,.80],[.007,.835]],6)}});if((r.i+i)%3!==0){who(r,{x:x-e*.60,z,fx:e,fz:0,sit:1,c:'s1'});who(r,{x:x+e*.58,z,fx:-e,fz:0,sit:1,role:'staff',c:'sb'})}P.pend('globe',x,z,2.0,H,'#fff',.8)}
  for(let z=3.1;z<D-1;z+=1.6)P.shelf(e*(w-.32),z,-e*PI/2,1.5,2.0,.3,4,['toil2','gift'],{wood:21,c:'#f0ece6',bc:pl.ac,led:1});for(let k=0;k<Math.min(3,W/2|0);k++)P.curtain((k-1)*1.1,D-.2,0,1.0,2.2,pl.h<.5?'#cdbfb0':'#8f7a80');who(r,{x:kx,z:Math.min(2.4,D-1.4)+.95,fx:0,fz:-1,role:'staff',c:'i1'});P.frame('glam',r.v,e*(w*.4),Math.min(H-.7,2.1),D-.04,.7);down(r,3,1.2,.8);down(r,3,D-1.2,.6);P.palm(e*(w-.4),.6,1.9,'#e9e4da')};
 /* ---- phones and screens ---- */
 F.tech=(r,pl,g)=>{const W=r.W,D=r.D,w=W/2-.05,H=r.H,e=pl.flip,big=W>9;r.back=D-1.4;for(let z=1.0;z<D-1;z+=1.9){const L=Math.min(1.84,D-.9-z);if(L<.8)break;for(const s of[-1,1])P.base(()=>B.at(s*(w-.05),z+L/2,-s*PI/2,()=>{if(big){for(const h of[1.15,2.0])P.tv(h>1.5?'tv':'screen',z*3|0,0,h,0,L*.82,.85)}else{B.m(255,'#d9dcdd',.3);B.box(-L/2,L/2,.55,2.2,0,.05,'flrt');P.pic('peg',0,0,1.72,-.004,L*.98,.03);P.pic('peg',0,0,.98,-.004,L*.98,.03)}}))}
  if(!big)for(const s of[-1,1]){const L=Math.min(D-2.4,3.6);if(L>1)P.cakes(s*(w-.62),1.3+L/2,-s*PI/2,L,{H:1.0,lv:1,c:'#eceeef'})}else for(let j=0;j<3;j++)for(let i=0;i<Math.floor(W/3);i++){const x=(i-(Math.floor(W/3)-1)/2)*2.9,z=2+j*2;if(z>D-2||lane(r,x,z,1))continue;P.table(x,z,1.8,.8,.88,{lay:21,c:pl.wd,legs:1});P.nearly(()=>{for(let k=0;k<4;k++){const u=x-.65+k*.43;B.m(255,'#2a2c2f',.6);B.box(u-.15,u+.15,.88,.895,z-.12,z+.08,'flrkt');B.m(3,'#ffffff',.5,.7).rect(P.art('desk').r);B.quad([[u-.15,.895,z+.08],[u+.15,.895,z+.08],[u+.15,1.09,z+.14],[u-.15,1.09,z+.14]],0,.2,-1)}})}
  P.counter(e*W*.1,D-1.3,0,Math.min(2.4,W*.5),.6,1.0,{lay:255,c:pl.ac,top:255,tc:'#f0f1f1',led:1});P.till(e*W*.1,1.0,D-1.0,0);P.base(()=>P.pic('peg',0,0,1.75,D-.03,Math.min(W-.6,3),.04));who(r,{x:e*W*.1+.1,z:D-.5,fx:0,fz:-1,role:'staff',c:'tx'});who(r,{x:e*W*.1,z:D-1.95,fx:0,fz:1,c:'i1'});light(r,{...pl,la:'panel'},.8,D-.7,1.2)};
 F.bet=(r,pl,g)=>{const W=r.W,D=r.D,w=W/2-.05,H=r.H,e=pl.flip;r.back=D-1.6;for(let z=1.3,i=0;z<D-1.7;z+=1.75,i++)P.base(()=>B.at(e*(w-.02),z+.8,-e*PI/2,()=>{for(const h of[1.35,2.15])P.tv(i&1&&h>2?'tv':'odds',i+(h>2?1:0),0,h,0,1.55,.95)}));for(let z=1.2;z<D-2;z+=.95){const x=-e*(w-.42);P.box3(x,z,.55,.6,1.55,'#17181b',255,.6);P.base(()=>B.at(x+e*.28,z,e*PI/2,()=>{P.pic('screen',z*7|0,0,1.32,-.004,.46,.95,'#ffffff',.5,.36);P.pic('odds',z*5|0,0,.98,-.004,.46,.8,'#ffffff',.5,.24)}));P.chair('st1',x+e*.68,z,e>0?PI/2:-PI/2);if((z*10+r.i|0)%3===0)who(r,{x:x+e*.66,z,fx:-e,fz:0,sit:1,up:.28,c:'s2'})}
  for(let z=1.7;z<D-2.2;z+=1.7){P.table(e*(w-1.75),z,.65,.65,1.0,{round:1,lay:255,c:pl.ac});if((z*7+r.i|0)%2)who(r,{x:e*(w-1.75)-e*.05,z:z+.62,fx:e,fz:-.1,c:'i2'})}P.counter(0,D-1.35,0,W-1.2,.6,1.15,{lay:255,c:pl.ac,top:255,tc:'#e9eaea',led:1});P.till(.5,1.15,D-1.05,0);P.base(()=>{for(let i=0;i<Math.floor(W/1.7);i++)P.tv('odds',i,(i-(Math.floor(W/1.7)-1)/2)*1.6,Math.min(H-.5,2.3),D-.08,1.45,.9)});who(r,{x:.5,z:D-.55,fx:0,fz:-1,role:'staff',c:'i1'});light(r,{...pl,la:'panel'},.9,D-.8,.8)};
 F.gym=(r,pl,g)=>{const W=r.W,D=r.D,w=W/2-.05,H=r.H,e=pl.flip;r.back=D-1;const n=Math.floor(W/1.25);for(let i=0;i<n;i++){const x=(i-(n-1)/2)*W/n,z=2.0;if(Math.abs(x-r.dx)<1.2)continue;P.base(()=>{B.m(255,'#1c1d20',.4);B.box(x-.38,x+.38,.05,.20,z-.8,z+.95,'flrkt');B.m(255,'#33363a',.1);B.box(x-.26,x+.26,.2,.21,z-.75,z+.9,'t');B.m(255,'#9ea4a8',.7);for(const s of[-1,1]){B.box(x+s*.34-.03,x+s*.34+.03,.2,1.25,z-.72,z-.64,'flrk');B.box(x+s*.34-.02,x+s*.34+.02,.95,1.0,z-.7,z+.1,'flrtu')}B.m(255,'#141518',.6);B.box(x-.37,x+.37,1.2,1.55,z-.78,z-.70,'flrkt')});P.base(()=>B.at(x,z-.695,PI,()=>P.pic('screen',i,0,1.40,-.004,.4,.9,'#ffffff',.5,.24)));if((r.i+i)%3===0)who(r,{x,z:z+.1,fx:0,fz:-1,up:.21,run:1,role:'sport',c:'rn'})}
  for(let i=0;i<Math.floor(W/2.2);i++){const x=(i-(Math.floor(W/2.2)-1)/2)*2.2,z=D-1.6;P.box3(x,z,.35,1.2,.46,'#8f1f1c',255,.4);P.base(()=>{B.m(255,'#c5c9cc',.8);B.rod([x-.95,1.05,z+.45],[x+.95,1.05,z+.45],.015,6);for(const s of[-1,1]){B.rod([x+s*.55,0,z+.5],[x+s*.55,1.08,z+.5],.03,6);B.m(255,'#17181a',.4);B.rod([x+s*.74,1.05,z+.45],[x+s*.84,1.05,z+.45],.21,10);B.m(255,'#c5c9cc',.8)}})}P.shelf(e*(w-.4),D*.55,-e*PI/2,2.2,1.0,.4,2,[null],{c:'#2a2b2e',bc:'#2a2b2e'});P.nearly(()=>{for(let j=0;j<3;j++)for(let k=0;k<6;k++)B.at(e*(w-.4),D*.55,-e*PI/2,()=>{B.m(255,'#17181a',.4);const u=-.9+k*.34,h=.24+j*.41;B.rod([u-.12,h,.15],[u-.04,h,.15],.06+j*.008,8);B.rod([u+.04,h,.15],[u+.12,h,.15],.06+j*.008,8);B.m(255,'#b9bec2',.9);B.rod([u-.05,h,.15],[u+.05,h,.15],.014,6)})});P.mirror(0,.3,D-.02,0,W-.6,Math.min(2.2,H-.5));light(r,{...pl,la:'tube'},.8,D-.6,1.2)};
 F.wash=(r,pl,g)=>{const W=r.W,D=r.D,w=W/2-.05,H=r.H,e=pl.flip;r.back=D-1.5;const n=Math.floor((D-2.2)/.72);for(let i=0;i<n;i++)P.base(()=>B.at(e*(w-.72),1.2+i*.72,-e*PI/2,()=>{B.m(255,'#e4e6e7',.5);B.box(-.33,.33,0,.98,0,.68,'flrt');P.pic('washer',0,0,.5,-.004,.64,.02,'#ffffff',.5,.94);B.box(-.33,.33,1.02,1.98,0,.68,'flrt');P.pic('washer',0,0,1.5,-.004,.64,.02,'#ffffff',.5,.94)}));P.counter(-e*W*.12,D-1.5,0,Math.min(2.6,W*.55),.6,1.0,{lay:255,c:pl.ac,top:255,tc:'#dcdedd'});P.till(-e*W*.12,1.0,D-1.2,0);for(let j=0;j<2;j++)P.rail(-e*W*.1,D-.75+j*.42,0,Math.min(3,W*.6),1.95,{wall:1,pal:j*3,L:1.05});P.rail(-e*(w-.4),D*.38,e*PI/2,Math.min(2.4,D-3),1.95,{wall:1,pal:0,L:1.1});P.base(()=>{B.m(255,'#7a5a3a',.3);B.box(-.9-e*.6,.9-e*.6,.40,.46,1.35,1.75,'flrkt');B.m(255,'#1d1d1f',.3);for(const x of[-.7,.7])B.box(x-e*.6-.03,x-e*.6+.03,0,.4,1.4,1.7,'flrk')});who(r,{x:-e*W*.12,z:D-.78,fx:0,fz:-1,role:'staff',c:'i1'});who(r,{x:-e*W*.12+.1,z:D-2.2,fx:0,fz:1,c:'tx'});light(r,{...pl,la:'tube'},.8,D-.6,1.1)};
 F.carpet=(r,pl,g)=>{const W=r.W,D=r.D,w=W/2-.05,H=r.H,e=pl.flip,CC=['#b9a58a','#8f9296','#6f3438','#cdbfa6','#5c6d7c','#a98a6a','#4c4f45'];r.back=D-1.2;for(const s of[-1,1])for(let z=1.0,i=0;z<D-1.4;z+=.27,i++){const c=CC[(i*3+(s>0?2:0))%7],x=s*(w-.25);P.base(()=>{B.m(20,c,.02);B.turn(x,z,[[.115,0],[.115,1.9+(i*.37%1)*.5]],7);B.m(255,'#d9d2c2',.1);B.disc(x,1.9+(i*.37%1)*.5,z,.115,7)})}for(let i=0;i<5;i++)P.base(()=>{B.m(20,CC[(i*2+1)%7],.02);const z=D*.45+i*.30;B.at(0,z,0,()=>{for(let k=0;k<2-(i&1?1:0);k++)B.rod([-1.3,.15+k*.27,0],[1.3,.15+k*.27,0],.14,8)})});P.desk(e*W*.16,D-1.5,PI,1.4,{c:pl.wd});P.office(e*W*.16,D-.55,PI);who(r,{x:e*W*.16,z:D-.58,fx:0,fz:-1,sit:1,role:'staff',c:'sb'});P.shelf(-e*W*.2,D-.3,0,1.6,2.0,.28,6,['book','book'],{c:'#e9e6e0'});light(r,{...pl,la:'tube'},.8,D-.6,1.1)};
 F.bike=(r,pl,g)=>{F.tech(r,{...pl},g);const wh=(x,h,z,R)=>{for(let k=0;k<16;k++){const a=k*.3927,b=a+.3927;B.rod([x+Math.cos(a)*R,h+Math.sin(a)*R,z],[x+Math.cos(b)*R,h+Math.sin(b)*R,z],.022,4)}};for(const s of[-1,1]){const x=clamp(r.dx+s*1.7,-r.W/2+.95,r.W/2-.95);if(Math.abs(x-r.dx)<r.dw/2+.6)continue;const c=s>0?'#2f8a5a':'#24262a';P.base(()=>{B.m(255,'#17181a',.3);wh(x-.5,.34,.75,.32);wh(x+.5,.34,.75,.32);B.m(255,c,.6);B.rod([x-.5,.34,.75],[x-.18,.72,.75],.022);B.rod([x-.18,.72,.75],[x+.34,.80,.75],.03);B.rod([x-.02,.32,.75],[x+.36,.72,.75],.032);B.rod([x-.02,.32,.75],[x-.2,.86,.75],.02);B.rod([x-.5,.34,.75],[x-.02,.32,.75],.016);B.rod([x+.5,.34,.75],[x+.33,.98,.75],.02);B.m(255,'#17181a',.3);B.box(x-.32,x-.08,.86,.92,.69,.81,'flrkt');B.rod([x+.30,1.0,.48],[x+.30,1.0,1.02],.015)})}};
 /* ---- pubs ---- */
 F.pub=(r,pl,g)=>{const W=r.W,D=r.D,w=W/2-.05,H=r.H,e=pl.flip,bl=Math.min(W*.72,6.5),bz=Math.max(1.9,D-1.7),bx=-e*(w-bl/2-.15);r.back=bz;P.counter(bx,bz,0,bl,.62,1.10,{lay:22,c:pl.wd,top:22,tc:col(pl.wd,.7)});P.taps(bx-bl*.22,1.10,bz+.25,5);P.taps(bx+bl*.2,1.10,bz+.25,4);P.till(bx,1.10,bz+.4,PI);P.backbar(bx,D-.36,bl*.95,Math.min(2.45,H-.2),pl.wd);P.base(()=>{B.m(255,'#c8a24a',.9);B.rod([bx-bl/2,.18,bz-.12],[bx+bl/2,.18,bz-.12],.02,6)});for(let u=bx-bl/2+.45;u<bx+bl/2-.3;u+=.78)P.chair('st1',u,bz-.42,PI);
  who(r,{x:bx+.5,z:bz+.95,fx:0,fz:-1,role:'staff',c:'i2',to:[bx-bl*.3,bz+.95]});who(r,{x:bx-bl*.1,z:bz-.5,fx:.2,fz:1,c:'dr'});who(r,{x:bx+bl*.26,z:bz-.52,fx:-.3,fz:1,c:'t1'});P.banq(e*(w-.62),(1.1+bz)/2,-e*PI/2,Math.max(1.4,bz-1.4),pl.h<.5?'#5a1f1c':'#23402f');seats(r,{...pl,ch:'din'},-w+.25,w-(e>0?.95:.25),1.05,bz-1.3,{set:'cafe',lay:22,px:2.0,busy:.4,round:1});P.base(()=>{B.at(e*(w-.02),Math.min(bz-.9,2.4),-e*PI/2,()=>P.tv('tv',0,0,Math.min(H-.6,2.25),0,1.35,.85))});for(let i=0;i<4;i++)P.pend(pl.la,bx+(i-1.5)*bl/4,bz+.05,2.0,H,'#8a6a2a',.9);const n=Math.max(2,Math.round(W/2.6));for(let i=0;i<n;i++)P.pend('globe',(i-(n-1)/2)*(W-1)/n,Math.max(1.1,bz*.42),2.15,H,'#fff',.9);for(let i=0;i<3;i++)P.base(()=>B.at(-e*(w-.02),1.2+i*.9,e*PI/2,()=>1.4+i*.9<bz&&P.frame('pic',r.v+i*2,0,1.72,0,.5,'#7a5a34')))};
 /* ---- offices, clinics, travel, printers, halls ---- */
 F.office=(r,pl,g)=>{const W=r.W,D=r.D,w=W/2-.05,H=r.H,e=pl.flip,md=r.s.ty==='doctors',rc=Math.min(2.1,D-1.6);r.back=D-1;P.counter(e*W*.14,rc,0,Math.min(2.2,W*.45),.6,1.05,{lay:md?255:21,c:md?'#eef1f1':pl.wd,top:255,tc:pl.ac,led:pl.h>.4});P.till(e*W*.14,1.05,rc+.3,0);who(r,{x:e*W*.14,z:rc+.95,fx:0,fz:-1,role:'staff',c:'i1'});const q=r.dx>0?-1:1;for(let i=0;i<Math.min(4,W/2|0);i++){const x=-e*(w-.42);P.chair(pl.ch==='arm'&&!md?'arm':'sch',x,.9+i*.62,e>0?PI/2:-PI/2);if((r.i*3+i)%4===1)who(r,{x:x+e*.02,z:.9+i*.62,fx:e,fz:0,sit:1,c:i&1?'st':'s1'})}
  for(let z=rc+2.0,j=0;z<D-.9;z+=1.9,j++)for(let i=0;i<Math.max(1,Math.floor(W/2.4));i++){const n=Math.max(1,Math.floor(W/2.4)),x=(i-(n-1)/2)*W/n;P.desk(x,z,0,1.4,{c:pl.wd});P.office(x,z+1.05,PI);if((i+j+r.i)%3!==1)who(r,{x,z:z+1.0,fx:0,fz:-1,sit:1,role:'staff',c:'sb'})}
  P.shelf(-e*W*.24,D-.36,0,Math.min(1.9,W*.4),1.9,.32,5,['book'],{c:'#e6e5e0',bc:'#d6d5d0'});P.base(()=>{for(let i=0;i<3;i++)B.at(e*(w-.02),1.5+i*1.0,-e*PI/2,()=>2+i<D&&P.frame(i&1?'pic':'poster',r.v+i,0,1.65,0,i&1?.6:.48))});P.palm(e*(w-.4),.6,1.8,'#d9d6cf');P.nearly(()=>{const x=-e*(w-1.2);B.m(3,'#ffffff',.2).rect(P.art('poster',r.v).r);for(let i=0;i<4;i++){B.at(-e*(w-.03),3.0+i*.24,e*PI/2,()=>{B.m(3,'#ffffff',.2).rect(P.art('poster',r.v+i).r);B.quad([[-.09,1.0,-.03],[.09,1.0,-.03],[.09,1.27,0],[-.09,1.27,0]],0,.1,-1)})}});light(r,{...pl,la:'panel'},.8,D-.7,1.1)};
 F.hotel=(r,pl,g)=>{const W=r.W,D=r.D,w=W/2-.05,H=r.H,e=pl.flip;r.back=D-1.6;P.counter(e*W*.12,D-1.7,0,Math.min(3.2,W*.45),.65,1.10,{lay:22,c:pl.wd,top:19,tc:'#e4ddd0',led:1});for(const u of[-.7,.7])P.till(e*W*.12+u,1.10,D-1.4,0);who(r,{x:e*W*.12-.6,z:D-.75,fx:0,fz:-1,role:'suit',c:'i1'});who(r,{x:e*W*.12+.7,z:D-.75,fx:0,fz:-1,role:'suit',c:'i2'});who(r,{x:e*W*.12-.5,z:D-2.35,fx:0,fz:1,c:'i1'});for(let i=0;i<Math.max(1,W/3.2|0);i++){const x=(i-((W/3.2|0)-1)/2)*3.0;if(Math.abs(x-r.dx)<1.7)continue;P.table(x,1.9,.7,.7,.42,{round:1,lay:19,c:'#ddd6c8'});for(const a of[0,2.1,4.2]){P.chair('lng',x+Math.sin(a)*1.0,1.9-Math.cos(a)*1.0,-a+PI);if((i*3+a|0)%4===1)who(r,{x:x+Math.sin(a)*.98,z:1.9-Math.cos(a)*.98,fx:-Math.sin(a),fz:Math.cos(a),sit:1,c:'st'})}P.pend('globe',x,1.9,Math.min(H-.5,2.6),H,'#fff',1.4)}P.frame('pic',r.v,e*W*.12,Math.min(H-.7,2.3),D-.03,1.3,'#8a6a34');for(const s of[-1,1])P.palm(s*(w-.45),.8,2.2,'#2f3132');light(r,{...pl,la:'globe'},2.6,D-.8,1)};
 /* ---- put a room together ---- */
 RO.furnish=(r,k)=>{const pl=r.plan;P.begin(r,!!k);P.lamps=[];r.folk=[];const g=P.dice();if(!k)shell(r,pl);else shell(r,pl);(F[pl.k]||F.office)(r,pl,g);
  if(!k){// lamps into the table: the strongest ten, together as bright as the floor needs
   let L=P.lamps.map(q=>q.slice());while(L.length>10){let a=0,b=1,m=1e9;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const d=Math.hypot(L[i][0]-L[j][0],L[i][1]-L[j][1],L[i][2]-L[j][2]);if(d<m){m=d;a=i;b=j}}const p=L[a],q=L[b],s=p[3]+q[3];L[a]=[0,1,2].map(i=>(p[i]*p[3]+q[i]*q[3])/s).concat(s);L.splice(b,1)}
   let S=0;for(const q of L)S+=q[3];const T_=(1.5+r.W*r.D*.30)*(r.H>3.4?1.35:1);for(let i=0;i<10;i++){const q=L[i];q?RO.tx(r.i,6+i,q[0],q[1],q[2],q[3]/S*T_):RO.tx(r.i,6+i,0,0,0,0)}const c=lampCol[pl.la]||lampCol.track;RO.tx(r.i,4,...c,(.92+pl.h*.24)*(GAIN[pl.k]||1)*(DIM[r.s.nm]||(r.s.glassProfile===-1 ? .48 : 1)));RO.touch()}
  else{// the near floor: a finer sheet that darkens under everything that stands on it
   const w=r.W/2-.05,z0=-r.dg+.03,D=Math.min(r.D,8.5),s=r.W*D>70?.42:.28,nx=Math.ceil(r.W/s),nz=Math.ceil((D-z0)/s),F_=P.feet,A=new Float32Array((nx+1)*(nz+1));for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const x=lerp(-w,w,i/nx),z=lerp(z0,D,j/nz);let a=1;for(const f of F_){const dx=Math.max(0,Math.abs(x-f[0])-f[2]),dz=Math.max(0,Math.abs(z-f[1])-f[3]),d=dx*dx+dz*dz;if(d<.36)a*=1-f[4]*.75*Math.exp(-d*22)}A[j*(nx+1)+i]=Math.max(.2,a)}
   if(B.fits((nx+1)*(nz+1),nx*nz*6)){B.fl=1;B.m(pl.fl,pl.ft,pl.fl===20?.05:pl.fl===24||pl.fl===19?.72:.50);const i0=B.nv,f=1/B.rep;for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const x=lerp(-w,w,i/nx),z=lerp(z0,D,j/nz);B.v(x,.004,z,0,1,0,x*f,z*f,A[j*(nx+1)+i])}for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const a=i0+j*(nx+1)+i;B.tri(a,a+nx+2,a+1);B.tri(a,a+nx+1,a+nx+2)}}}};
})();
if(RO.L.length)await RO.load();
