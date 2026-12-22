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
 SH={neeld:3.35,edw:3.4,frame:3.35,step:3.3,mans:3.4,flat:3.3,oriel:3.3,archr:3.2,box:4.7,pub:3.4,new:3.3},TILE=['#4f443c','#7d4e41','#62463a'],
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
 for(const a of PAR)for(const b of PAR)if(a!==b){if(Math.hypot(a.A[0]-b.B[0],a.A[1]-b.B[1])<.7&&Math.abs(a.H-b.H+a.gy-b.gy)<1.4)a.endA=false;if(Math.hypot(a.B[0]-b.A[0],a.B[1]-b.A[1])<.7&&Math.abs(a.H-b.H+a.gy-b.gy)<1.4)a.endB=false}
 // these names now stand in a parade: take them out of the loose list, with the two the sources say have gone
 const inP=new Set(PAR.flatMap(p=>p.units.map(u=>u.nm)));D.shops=D.shops.filter(q=>!(inP.has(q[2])&&q[1]<-200))}
