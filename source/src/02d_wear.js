/* ---------- dirt, drawn once at load: stains, gum, tyre and sweeper tracks, rain streaks ----------
   Three extra layers on the scanned-surface array, so they cost no download, no extra sampler, and their mip levels fade them out instead of letting them shimmer.
   12 close (8 m a tile): R spills and drips, G dark gum, B pale gum, salts and scuffs
   13 broad (48 m a tile): R damp and dirt clouds, G tracks, B worn paler ground
   14 walls (8 m a tile, y up the wall): R rain streaks, G grime and repairs, B salts and pale runs */
const WEAR={near:12,far:13,wall:14};
{const canv0=z=>{const c=document.createElement('canvas');c.width=c.height=z;return[c,c.getContext('2d',{willReadFrequently:true})]},t=U.tA.value,S=t.image.width,n0=WTEX.A.length;let s=90210;const r=()=>{s=(s*16807)%2147483647;return s/2147483647},k=S/1024;
 const sheet=f=>{const c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d',{willReadFrequently:true});g.fillStyle='#000';g.fillRect(0,0,S,S);g.scale(k,k);g.globalCompositeOperation='lighter';g.lineCap=g.lineJoin='round';f(g);return c};
 const R=a=>`rgba(255,0,0,${a})`,G=a=>`rgba(0,255,0,${a})`,B=a=>`rgba(0,0,255,${a})`;
 // draw at every wrapped position that can touch the tile
 const wrap=(g,x,y,rad,f)=>{for(const i of[-1024,0,1024])for(const j of[-1024,0,1024]){const X=x+i,Y=y+j;if(X+rad<0||X-rad>1024||Y+rad<0||Y-rad>1024)continue;g.save();g.translate(X,Y);f(g);g.restore()}};
 const soft=(g,x,y,rad,col,a,sq=1,rot=0)=>wrap(g,x,y,rad,g=>{g.rotate(rot);g.scale(1,sq);const q=g.createRadialGradient(0,0,0,0,0,rad);q.addColorStop(0,col(a));q.addColorStop(.55,col(a*.55));q.addColorStop(1,col(0));g.fillStyle=q;g.fillRect(-rad,-rad,rad*2,rad*2)});
 const blob=(rad,rough)=>{const N=26,ph=[r()*6.3,r()*6.3,r()*6.3],P=[];for(let i=0;i<N;i++){const a=i/N*6.2832,q=rad*(1+rough*(.5*Math.sin(a*2+ph[0])+.32*Math.sin(a*3+ph[1])+.22*Math.sin(a*7+ph[2])));P.push([Math.cos(a)*q,Math.sin(a)*q])}return P};
 const path=(g,P,close=true)=>{g.beginPath();P.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0],p[1]));close&&g.closePath()};
 const near=sheet(g=>{
  for(let i=0;i<16;i++)soft(g,r()*1024,r()*1024,70+r()*150,R,.07+r()*.13,.5+r()*.5,r()*3);
  // dried spills: a filled shape with a darker tide mark, and the drops that jumped out of it
  for(let i=0;i<20;i++){const x=r()*1024,y=r()*1024,q=9+r()*r()*62,P=blob(q,.42),a=.08+r()*.22,m=[...Array(9)].map(()=>[r()*6.3,q*(1.05+r()*1.1),1+r()*3.4]);wrap(g,x,y,q*3,g=>{path(g,P);g.fillStyle=R(a);g.fill();g.lineWidth=1.6+r()*0;g.strokeStyle=R(a*.9);g.stroke();for(const[t,d,w]of m){g.fillStyle=R(a*1.3);g.beginPath();g.arc(Math.cos(t)*d,Math.sin(t)*d,w,0,7);g.fill()}})}
  // drips from a carried cup or bin bag, in a wandering line
  for(let i=0;i<9;i++){let x=r()*1024,y=r()*1024,a=r()*6.3;const L=16+r()*30;for(let j=0;j<L;j++){const w=1.1+r()*2.6;wrap(g,x,y,6,g=>{g.fillStyle=R(.34);g.beginPath();g.ellipse(0,0,w,w*(.7+r()*0),a,0,7);g.fill()});x+=Math.cos(a)*(10+r()*22);y+=Math.sin(a)*(10+r()*22);a+=(r()-.5)*.5}}
  // gum: trodden flat, mostly near black, some still pale. It gathers in clusters
  const cl=[...Array(9)].map(()=>[r()*1024,r()*1024]);for(let i=0;i<250;i++){const c=cl[i%9],u=r()<.55,x=(u?c[0]+(r()+r()-1)*230:r()*1024),y=(u?c[1]+(r()+r()-1)*230:r()*1024),w=1.2+r()*r()*2.4,e=.7+r()*.3,ro=r()*3,pale=r()<.24,a=.35+r()*.6;wrap(g,(x+1024)%1024,(y+1024)%1024,6,g=>{g.fillStyle=pale?B(a*.7):G(a);g.beginPath();g.ellipse(0,0,w,w*e,ro,0,7);g.fill()})}
  // salts and scuffs
  for(let i=0;i<22;i++)soft(g,r()*1024,r()*1024,14+r()*60,B,.05+r()*.12,.4+r()*.6,r()*3);
  for(let i=0;i<46;i++){const x=r()*1024,y=r()*1024,a=r()*6.3,L=8+r()*56,b=(r()-.5)*14,al=.10+r()*.22,w=.7+r()*1.5,dk=r()<.45;wrap(g,x,y,L+20,g=>{g.rotate(a);g.lineWidth=w;g.strokeStyle=dk?R(al):B(al);g.beginPath();g.moveTo(-L/2,0);g.quadraticCurveTo(0,b,L/2,0);g.stroke()})}});
 const far=sheet(g=>{
  for(let i=0;i<34;i++){const x=r()*1024,y=r()*1024,q=26+r()*r()*190;soft(g,x,y,q,R,.10+r()*.24,.35+r()*.6,r()*3)}
  // damp marks with a real edge, drying from the outside in
  for(let i=0;i<20;i++){const x=r()*1024,y=r()*1024,q=10+r()*54,P=blob(q,.6),P2=P.map(p=>[p[0]*.72,p[1]*.72]),a=.08+r()*.14;wrap(g,x,y,q*2.2,g=>{path(g,P);g.fillStyle=R(a);g.fill();path(g,P2);g.fillStyle=R(a*.8);g.fill()})}
  for(let i=0;i<26;i++)soft(g,r()*1024,r()*1024,30+r()*130,B,.10+r()*.22,.35+r()*.6,r()*3);
  // tracks: vans in pairs, trolleys and bikes in single lines, all bending a little
  const curve=(x,y,a,b,L,w,al)=>wrap(g,x,y,L+20,g=>{g.rotate(a);g.lineWidth=w;g.strokeStyle=G(al);g.beginPath();g.moveTo(-L,0);g.quadraticCurveTo(0,b,L,b*.1);g.stroke()});
  for(let i=0;i<13;i++){const x=r()*1024,y=r()*1024,a=r()*6.3,b=(r()-.5)*260,L=160+r()*330,al=.20+r()*.3;for(const o of[-17,17])for(const z of[-1.6,1.6])curve(x-Math.sin(a)*(o+z),y+Math.cos(a)*(o+z),a,b,L,2.2,al)}
  for(let i=0;i<24;i++)curve(r()*1024,r()*1024,r()*6.3,(r()-.5)*200,60+r()*200,.9,.25+r()*.4)});
 const wall=sheet(g=>{// canvas y runs down; the shader turns it over
  for(let i=0;i<170;i++){const x=r()*1024,y=r()*1024,L=60+r()*r()*620,w=1+r()*r()*16,a=.05+r()*.17,pale=r()<.2,C_=pale?B:R;wrap(g,x,y,L+20,g=>{const q=g.createLinearGradient(0,0,0,L);q.addColorStop(0,C_(a));q.addColorStop(.12,C_(a*1.1));q.addColorStop(1,C_(0));g.fillStyle=q;g.beginPath();g.moveTo(-w/2,0);g.lineTo(w/2,0);g.quadraticCurveTo(w*.5+3*Math.sin(i),L*.5,w*.16,L);g.lineTo(-w*.16,L);g.quadraticCurveTo(-w*.5+3*Math.sin(i),L*.5,-w/2,0);g.fill()})}
  for(let i=0;i<40;i++)soft(g,r()*1024,r()*1024,30+r()*170,G,.07+r()*.2,.3+r()*.7,r()*3);
  for(let i=0;i<14;i++)soft(g,r()*1024,r()*1024,12+r()*50,B,.10+r()*.25,.3+r()*.4,r()*.6);
  for(let i=0;i<60;i++){const x=r()*1024,y=r()*1024,q=1+r()*3;wrap(g,x,y,6,g=>{g.fillStyle=G(.3);g.beginPath();g.arc(0,0,q,0,7);g.fill()})}});
 for(const[i,c]of[near,far,wall].entries()){arrPut(t,n0+i,c);if(TA0){const[h,g]=canv0(S/2);g.drawImage(c,0,0,S/2,S/2);arrPut(t,n0+i,h,1)}}
 arrMip(t,TA0);if(TA0)arrLod(t,1);WEAR.near=n0;WEAR.far=n0+1;WEAR.wall=n0+2}
