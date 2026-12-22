/* ---------- the shopping parades: Wembley Triangle, High Road, Harrow Road, Bridge Road, Empire Parade ----------
   Plots, house numbers and storeys: OpenStreetMap (ODbL), December 2026. Who trades there: the newest dated of OpenStreetMap, the Food
   Standards Agency register for Brent (ratings.food.gov.uk, Open Government Licence) and a look at the street in September and October 2026.
   Where the map had an older name: 350-352 High Road is Royal Karahi (was Shawarma Grill, 2021), 348 Elias Sousa (was Triangle Cars), 346 Lips & Cheeks and
   The Sugar Shack (was Liberty Clothing, 2019), 332 Taco Bell (was Dhoom), 328-330 Skills Training UK, 326 Stadium Cafe (was Doppio, 2019),
   4 Neeld Parade Brother's Superstore, 5 Aunty Jenny's Kitchen, 8 shut (Fayrouz Lounge, 2013), 316-320 Harrow Road ATS Carpets (320 was Wembley Motor Parts, 2013),
   322 shut (Pat's Off Licence, 2015). Units whose sign could not be read keep a blank fascia of the right colour.
   Upper floors: drawn from what stands there, with Brent Archives' photographs of the Triangle (2019, 1963) and Bridge Road (2017) for the detail.
   The laser heights had read most of these as bungalows with a tall roof; each plot is now a front range of the mapped storeys and a low back addition. */
const PAR=[];
{const RD=re=>D.lines.filter(l=>re.test(l.nm||'')&&!/^(foot|path|cycle|ped|steps)/.test(l.c)),R_={H:RD(/^Harrow Road/),W:RD(/^Wembley Hill Road/),G:RD(/^High Road/),B:RD(/^Bridge Road/),E:RD(/^Empire Way/)},
 gap=(L,x,n)=>{let b=1e9;for(const l of L)b=Math.min(b,segD(l.p,x,n)-l.w/2);return b},
 // map id, street, look of the building, storeys, shops from left to right [name, trade, share of the front], options
 T=[
 // Neeld Parade, Wembley Hill Road, numbers 8 down to 1
 [247941657,'W','neeld',3,[['#shut','',1]],{tile:0}],[247941666,'W','neeld',3,[['William Hill','bookmaker',.5],['William Hill','bookmaker',.5]],{tile:1,ped:1}],[247941670,'W','neeld',3,[["Aunty Jenny's Kitchen",'fast_food',1]],{tile:0}],
 [247941660,'W','neeld',3,[["Brother's Superstore",'convenience',1]],{tile:0}],[247941669,'W','neeld',3,[['Copper Kadai','restaurant',1]],{tile:1}],[247941659,'W','neeld',3,[['Chicken Cottage','fast_food',1]],{tile:0}],[247941664,'W','neeld',3,[['Triangle Food & Wine','convenience',1]],{tile:0}],
 // Harrow Road, south side, 313 to 335
 [247987203,'H','edw',3,[['Mannions','pub',1]],{tile:1}],[248378677,'H','edw',3,[['Triangle Superette','convenience',1]],{tile:0}],[248378662,'H','edw',3,[['City Bites','fast_food',1]],{tile:1}],[248378664,'H','edw',3,[['#shut2','',1]],{tile:1,c:'#82503f'}],[248378675,'H','edw',3,[["Sammy's Kebab",'fast_food',.80]],{tile:0,door:.9}],
 [248378670,'H','edw',3,[['Rasons Pharmacy','pharmacy',.82]],{tile:1,c:'#8f5a45',door:.09,at:.59}],[248378681,'H','edw',3,[['Wembley Hill Post Office','post_office',1]],{tile:0,white:1}],[248378666,'H','edw',3,[['#shut','',1]],{tile:1,white:1}],[248378684,'H','edw',3,[["Young's Peking Restaurant",'restaurant',1]],{tile:1,white:1}],
 [248378687,'H','edw',3,[['Zong Communication','phone',1]],{tile:0}],[248378667,'H','edw',3,[['Orbit Cleaners','laundry',1]],{tile:1}],[248378672,'H','edw',3,[['Safe Deposit Centre','deposit',1]],{tile:1,ped:1}],
 // High Road, north side, 354 to 326, then 1 and 3 Wembley Hill Road and the block at 5 to 19
 [247929428,'G','frame',3,[['Winstaa Food & Wine','convenience',1]],{}],[247929400,'G','frame',3,[['Royal Karahi','restaurant',1]],{}],[247929419,'G','frame',3,[['Elias Sousa','hair',.5],['#blankG','beauty',.5]],{}],[247929394,'G','frame',3,[['Lips & Cheeks','beauty',.5],['The Sugar Shack','bakery',.5]],{}],[247929398,'G','frame',3,[['Liberty Supplements','nutrition',1]],{}],
 [247929432,'G','box',1,[['Dreams','bed',1]],{}],[247929409,'G','flat',2,[['Mayer Printers Co.','print',1]],{c:'#d8d6cf',shut:1}],[247929406,'G','flat',2,[['Taco Bell','fast_food',1]],{c:'#d8d6cf'}],[247929403,'G','mans',3,[['Skills Training UK','office',1]],{c:'#7d6150'}],[247929412,'G','mans',4,[['Stadium Cafe','cafe',1]],{c:'#dddcd8',white:1}],
 [247941656,'W','oriel',2,[['Wembley Triangle','massage',.80]],{tile:2,door:.88}],[247941655,'W','archr',2,[['American Charcoal','fast_food',.86]],{door:.07,at:.57}],
 [247941671,'W','new',4,[['Indian Temptation','restaurant',.5],['#blankW','cafe',.5]],{e:0}],[247941671,'W','new',4,[['Elect Tronex','phone',.36],['#blankR','fast_food',.32],['#blankC','cafe',.32]],{e:1}],[247941668,'W','new',4,[['#blankD','cafe',.22],['#blankG','restaurant',.22],["Jay's",'convenience',.28]],{e:0,at:.36}],
 // Harrow Road, north side, 324 down to 306
 [247983971,'H','pub',2,[['The Arch','pub',1]],{}],[247983962,'H','step',2,[['#shut','',1]],{}],[247983980,'H','step',2,[['ATS Flooring','carpet',1]],{ped:1}],[247983902,'H','step',2,[['ATS Carpets & Furniture','carpet',1]],{}],[247983932,'H','step',2,[['D.M. Raja Ltd','office',1]],{}],
 [247983937,'H','step',2,[['Eposdirect.co.uk','office',1]],{}],[247983965,'H','step',2,[['Star Tours','travel',1]],{ped:1}],[247983907,'H','step',2,[['Amey Kamp','office',1]],{}],[247983916,'H','step',2,[['Building Management Installations','office',1]],{}],[247983941,'H','step',2,[['Jeen Cash & Carry','convenience',1]],{}],
 // Harrow Road, 293 to 307
 [247983911,'H','edw',3,[['Meat Fellas','fast_food',1]],{tile:1}],[247983959,'H','edw',3,[['Papa Johns','fast_food',1]],{tile:0}],[247983944,'H','edw',3,[['Wembley Convenience Store','convenience',1]],{tile:0}],[247983976,'H','edw',3,[['Station 31','restaurant',1]],{tile:1,ped:1}],[247987200,'H','edw',3,[['Ipanema Restaurant and Bar','restaurant',1]],{tile:0}],[247987199,'H','edw',3,[['Arena','restaurant',1]],{tile:0}]],
 SH={neeld:3.35,edw:3.4,frame:3.35,step:3.3,mans:3.4,flat:3.3,oriel:3.3,archr:3.2,box:4.7,pub:3.4,new:3.3,bridge:3.45,tudor:3.05},TILE=['#4f443c','#7d4e41','#62463a'],
 WC={neeld:'#6a5343',edw:'#7a5242',frame:'#83604c',step:'#7c5a49',mans:'#7d6150',flat:'#d8d6cf',oriel:'#e4e2dc',archr:'#8d1f1c',pub:'#7d5646',box:'#c9c9c4',new:'#94704f'},EV={neeld:9.35,edw:9.5,frame:9.75,step:6.6,flat:6.7,oriel:6.55,archr:6.7};
 for(const[id,rd,kind,lv,sh,o]of T){const b=D.B.filter(q=>q.i===id).sort((a,c)=>c.t-a.t)[kind==='new'?1:0];if(!b)continue;let p=[];for(let i=0;i<b.p.length;i+=2)p.push([b.p[i],b.p[i+1]]);let ar=0;p.forEach((a,i)=>{const c=p[(i+1)%p.length];ar+=a[0]*c[1]-c[0]*a[1]});if(ar<0)p.reverse();
  // the front is the wall of shop width nearest that street
  let f=-1,fd=1e9;const FR=[];p.forEach((a,i)=>{const c=p[(i+1)%p.length],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<4.2)return;const nx=(c[1]-a[1])/L,nn=-(c[0]-a[0])/L,d=gap(R_[rd],(a[0]+c[0])/2+nx,(a[1]+c[1])/2+nn);if(kind==='new'?false:d<fd){fd=d;f=i}else if(kind==='new')FR.push([i,(a[1]+c[1])/2,(a[0]+c[0])/2,L])});if(kind==='new'){const t=id===247941671?(o.e?[-502.7,-270.5]:[-496.2,-256.2]):[-493,-238.5];FR.sort((a,c)=>Math.hypot(a[2]-t[0],a[1]-t[1])-Math.hypot(c[2]-t[0],c[1]-t[1]));f=FR[0]?.[0]??-1}if(f<0)continue;
  const N=p.length,A=p[f],B=p[(f+1)%N],L=Math.hypot(B[0]-A[0],B[1]-A[1]),ux=(B[0]-A[0])/L,un=(B[1]-A[1])/L,nx=un,nn=-ux,gy=hT((A[0]+B[0])/2+nx*.6,(A[1]+B[1])/2+nn*.6),Z=p[(f-1+N)%N],Y=p[(f+2)%N],
   dir=(a,z)=>{const l=Math.hypot(z[0]-a[0],z[1]-a[1])||1,x=(z[0]-a[0])/l,n=(z[1]-a[1])/l,k=-(x*nx+n*nn);return k>.35?[x/k,n/k,l*k]:[-nx,-nn,9]},dA=dir(A,Z),dB=dir(B,Y),own=kind==='box'||kind==='pub'||kind==='new';
  const H=own?b.t-gy:kind==='mans'?(lv===4?9.4:6.5):EV[kind],dep=own?0:Math.min(/flat|frame|step|mans/.test(kind)?14:9.4,Math.max(5,Math.min(dA[2],dB[2])));
  if(kind==='new')for(const q of D.B)if(q.i===id)q._s={...WS.HOUSE[0],t:0,x:0,c:WC.new,c2:'#4e3a30',bw:3.3,fh:2.95,ww:.42,wh:.5,gf:q.b-gy<2?3.4:0,wk:3,bal:null,pal:null,lg:0,fin:null};
  if(kind==='pub')b._s={...WS.HOUSE[0],t:0,x:0,c:WC.pub,c2:'#8f8a80',bw:3.1,fh:3.2,ww:.36,wh:.5,gf:3.7,wk:5,bal:null,pal:null};
  if(!own){const st={...WS.HOUSE[0],t:0,x:kind==='oriel'||kind==='flat'||o.white?3:0,c:o.c||(o.white?'#d3d0c8':WC[kind]),c2:'#c9c2b4',bw:2.9,fh:2.85,ww:.34,wh:.46,gf:0,wk:5,bal:null,pal:null,lg:0,fin:null};
   // cut the plot: keep the front range, drop the back to one storey
   const cut=(q,s)=>{const O=[];q.forEach((a,i)=>{const c=q[(i+1)%q.length],da=(-(a[0]-A[0])*nx-(a[1]-A[1])*nn-dep)*s,dc=(-(c[0]-A[0])*nx-(c[1]-A[1])*nn-dep)*s;if(da<=0)O.push(a);if(da*dc<0){const t=da/(da-dc);O.push([a[0]+(c[0]-a[0])*t,a[1]+(c[1]-a[1])*t])}});return O},ft=cut(p,1),bk=cut(p,-1),g0=Math.min(b.b,gy);
   delete b.rf;b.p=ft.flat();b.b=g0;b.t=gy+H;b._s=st;b._q=null;delete b._q;
   if(bk.length>2&&Math.abs(THREE.ShapeUtils.area(bk.map(a=>new THREE.Vector2(...a))))>9)D.B.push({p:bk.flat(),h:[],b:g0,t:gy+3.1+hash(id)*.5,n:'',k:'yes',a:b.a,r:0,i:id,_s:{...st,ww:.26,wh:.36,fh:3}})}
  let u=0;const at=o.at!==undefined?o.at*L-sh[0][2]*L/2:o.door>.5?.1:0,units=sh.map(([nm,ty,w])=>{const a=at+u*L;u+=w;return{nm,ty,u0:a+.04,u1:a+w*L-.04}});
  PAR.push({id,b,kind,lv,A,B,L,ux,un,nx,nn,gy,H,dep,dA,dB,sh:own&&kind==='box'?Math.min(4.7,H-.9):SH[kind],units,tile:TILE[o.tile??0],c:o.c||(o.white?'#d3d0c8':WC[kind]),o,endA:true,endB:true})}
 /* long terraces mapped as one outline: a point on the front, look, height, shops from left to right [name, trade, width in metres] */
 const REG=b=>{const q=pts(b.p);let a=1e9,c=1e9,d=-1e9,e=-1e9;for(const p of q){a=Math.min(a,p.x);d=Math.max(d,p.x);c=Math.min(c,p.y);e=Math.max(e,p.y)}for(let i=Math.floor(a/20);i<=Math.floor(d/20);i++)for(let j=Math.floor(c/20);j<=Math.floor(e/20);j++){const k=i*5000+j;(BGR.get(k)||BGR.set(k,[]).get(k)).push([b,q])}D.B.push(b)};
 const ROWS=[
 // Bridge Road 33 to 55
 [[58,868],'bridge',9.6,11,[['Paddy Power','bookmaker',13],['Wembley Park Food Center','convenience',10.5],['Subway','fast_food',5.2],['Slamburger','fast_food',5.2],['11 Hour Express','convenience',5.4],['Selekt Chicken','fast_food',5.4],['James Crook','funeral',5.4]]],
 // Bridge Road, the flat-roofed parade north of it: numbers from the food register, place along the row by number
 [[90,946],'step',6.9,10,[['Fireaway Pizza','fast_food',11],['#blankG','beauty',5.6],['Costa','cafe',6.5],['#blankC','beauty',5.6],['The Crock of Gold','pub',8],['Tasty Fried Chicken','fast_food',5.6],['Spud Me','fast_food',5.6],['#blankD','gift',5.6],['#blankW','beauty',0]]],
 // Empire Parade, 10 to 16 Empire Way
 [[-232,576],'step',6.4,9,[['Giuliano B Pasta','fast_food',5.6],['Massage Therapy','massage',5.2],['Rice & Curry','fast_food',5.4],['Blue Check','pub',10.8],['Coral','bookmaker',5.8],['M&S Consultants','office',0]]],
 // Wembley Park Drive, 121 to 145
 [[-190,667.6],'tudor',5.9,8.5,[['The Wembley Tavern','pub',5.4],['Wimpy','fast_food',5.4],['Sports Bar','pub',5.4],['#blankG','gift',5.4],['Exotic Convenience','convenience',5.4],['#blankW','beauty',5.4],['#blankR','fast_food',5.4],['#shut','',5.4],['#blankC','beauty',5.4],['#blankD','cafe',5.4],['#blankG','laundry',5.4],['#blankW','office',5.4],['K K Food & Wine','convenience',5.4],['Mezze Grill','restaurant',0]]],
 [[-137,680],'tudor',5.9,8.5,[['Wembley Tandoori','restaurant',5.6],['#blankC','beauty',5.6],['Moulin Cafe & Restaurant','cafe',5.6],['#shut','',5.6],['Lahore Flavours','restaurant',5.6],['Chicken World','fast_food',0]]]];
 for(const[pt,kind,H,dep,sh]of ROWS){let b=null,f=-1,bd=9,p;for(const q of D.B){if(q.rfp||q.k==='canopy')continue;const o=[];for(let i=0;i<q.p.length;i+=2)o.push([q.p[i],q.p[i+1]]);let ar=0;o.forEach((a,i)=>{const c=o[(i+1)%o.length];ar+=a[0]*c[1]-c[0]*a[1]});if(ar<0)o.reverse();o.forEach((a,i)=>{const c=o[(i+1)%o.length],dx=c[0]-a[0],dn=c[1]-a[1],L=Math.hypot(dx,dn);if(L<24)return;const u=clamp(((pt[0]-a[0])*dx+(pt[1]-a[1])*dn)/L/L,0,1),d=Math.hypot(pt[0]-a[0]-dx*u,pt[1]-a[1]-dn*u)-(q.t-q.b)*.05;if(d<bd){bd=d;b=q;f=i;p=o}})}if(!b)continue;
  const A=p[f],B=p[(f+1)%p.length],L=Math.hypot(B[0]-A[0],B[1]-A[1]),ux=(B[0]-A[0])/L,un=(B[1]-A[1])/L,nx=un,nn=-ux,sum=sh.reduce((q,e)=>q+e[2],0),free_=sh.filter(e=>!e[2]).length||0,rest=free_?(L-sum)/free_:0,k=free_?1:L/sum,at=(u,o)=>[A[0]+ux*u-nx*o,A[1]+un*u-nn*o],g0=hT(...at(L/2,-1));
  // whatever was mapped behind drops to one storey, pulled in from the new front
  for(const q of D.B){if(q!==b&&!(b.i&&q.i===b.i)||q.low)continue;q.low=1;delete q.rf;delete q._q;q.t=Math.min(q.t,Math.max(q.b,g0)+3.3);if(q.b>g0+1)q.b=g0;for(let i=0;i<q.p.length;i+=2){const d=-(q.p[i]-A[0])*nx-(q.p[i+1]-A[1])*nn;if(d<1.2&&d>-1.2){q.p[i]-=nx*(1.2-d);q.p[i+1]-=nn*(1.2-d)}}q._s={...WS.HOUSE[0],t:0,x:0,c:'#8a6555',c2:'#c9c2b4',bw:3,fh:3,ww:.26,wh:.36,gf:0,wk:5,bal:null,pal:null,lg:0,fin:null}}
  let u=0;sh.forEach(([nm,ty,w],i)=>{w=w?w*k:rest;if(w<3)return;const a=at(u,0),e=at(u+w,0),gy=hT(...at(u+w/2,-.7)),x=kind==='tudor'?3:0,c=kind==='bridge'?'#79483a':kind==='tudor'?'#dcd8cc':'#7f5a48',id=Math.round(pt[0]*7+i*131),nb={p:[...a,...e,...at(u+w,dep),...at(u,dep)],h:[],b:g0-.5,t:gy+H,n:'',k:'yes',a:b.a||0,r:0,i:0,rfp:1,_s:{...WS.HOUSE[0],t:0,x,c,c2:'#c9c2b4',bw:2.7,fh:2.8,ww:.34,wh:.46,gf:0,wk:5,bal:null,pal:null,lg:0,fin:null}};REG(nb);
   PAR.push({id,b:nb,kind,lv:kind==='bridge'?3:2,A:a,B:e,L:w,ux,un,nx,nn,gy,H,dep,dA:[-nx,-nn,dep],dB:[-nx,-nn,dep],sh:SH[kind],units:[{nm,ty,u0:.04,u1:w-.04}],tile:kind==='bridge'?'#5b3d33':TILE[(i*7+3)%5?0:1],c,o:{ped:kind==='bridge'?i===0:i%4===1},endA:true,endB:true});u+=w})}
 for(const a of PAR)for(const b of PAR)if(a!==b){if(Math.hypot(a.A[0]-b.B[0],a.A[1]-b.B[1])<.7&&Math.abs(a.H-b.H+a.gy-b.gy)<1.4)a.endA=false;if(Math.hypot(a.B[0]-b.A[0],a.B[1]-b.A[1])<.7&&Math.abs(a.H-b.H+a.gy-b.gy)<1.4)a.endB=false}
 // these names now stand in a parade: take them out of the loose list, with the two the sources say have gone
 D.shops=D.shops.filter(q=>!PAR.some(p=>p.units.some(u=>u.nm===q[2])&&Math.hypot(p.A[0]-q[0],p.A[1]-q[1])<45)&&
  // gone from the map and from the food register; Sam's Chicken, the music shop and the pharmacy at 29 Bridge Road
  !["Sam's Chicken",'Wembley Music Centre','Optipharm Pharmacy & Opticians','Station 31'].includes(q[2]))}
