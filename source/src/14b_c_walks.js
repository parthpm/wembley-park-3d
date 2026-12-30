/* ---------- filling the streets and squares people ride: first the tools, then Olympic Way and its side streets, the Arena, the Quintain Living blocks ----------
   Evidence: aerial picture of 15 August 2025 read through the corrected grid, photographs p002 to p143, and a look along Olympic Way East, Rutherford Way, First Way and South Way (autumn 2026).
   Positions in the lists are read off the aerial; between them the generators below repeat what that kind of street carries. */
const SHOPD=(D.shops||[]).map(s=>[s[0],s[1]]),shopG=gridUp(()=>SHOPD,s=>s[0],s=>s[1]),
 /* a group of things that belong together, set down at (x,n); a = direction of the street, the side looking to -w faces the road */
 GROUP={hoops:(p,k)=>{const m=3+(k%3);for(let i=0;i<m;i++)p('hoopb'+((i*3+k)%8),(i-m/2+.5)*.98,0,90,{g:.4});if(k%2)p('hoop',(m/2+.5)*.98,0,90,{g:.4})},
  hire:(p,k,f)=>{const m=4+k%3;let c=0;for(let i=0;i<m;i++)if(p('hire'+[0,0,2,0,1][(i+k)%5],(i-m/2+.5)*.62+nu(-.06,.06),nu(-.08,.08),88+nu(-7,7),{g:.35}))c++;if(c>1){const L=m*.62+.5,ln=KM('#e6e5de','paint');for(const[u0,w0,u1,w1]of[[-L/2,-1.05,L/2,-1.05],[-L/2,1.05,L/2,1.05],[-L/2,-1.05,-L/2,1.05],[L/2,-1.05,L/2,1.05]]){const P=(u,w)=>[f.X(u,w),f.N(u,w)],a=P(u0,w0),b=P(u1,w1),l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/l*.05,nn=(b[0]-a[0])/l*.05;layQuad([[a[0]-nx,a[1]-nn],[b[0]-nx,b[1]-nn],[b[0]+nx,b[1]+nn],[a[0]+nx,a[1]+nn]],ln,.012)}}},
  wheel:(p,k)=>{const m=2+k%4;for(let i=0;i<m;i++)p('wheelie'+((i*2+k)%5),(i-m/2)*.72,nu(-.1,.1),180+nu(-14,14),{g:.4})},
  euro:(p,k)=>{const m=1+k%3;for(let i=0;i<m;i++)p('euro'+((i+k)%4),(i-m/2)*1.62,nu(-.12,.12),nu(-6,6),{g:1})},
  seat:(p,k)=>{p(['bench','cbench','bench'][k%3],0,.1,180,{g:.9});if(k%2)p('bin',1.7,.1,0)},
  bolls:(p,k)=>{const m=4+k%4;for(let i=0;i<m;i++)p(k%3?'bollard':'bollardk',(i-m/2+.5)*1.55,0,0,{g:.5})},
  cabs:(p,k)=>{p(['pillar','cabinet','meter'][k%3],0,0,180,{g:.7});if(k%2)p(['meter','pillar'][(k>>1)%2],1.25,0,180,{g:.6})},
  covers:(p,k)=>{p('cover',0,0,(k%2)*90,{g:.1});if(k%3===0)p('cover',2.1,.3,0,{g:.1})},
  moped:(p,k)=>{for(let i=0;i<1+k%3;i++)p('moped'+((i+k)%3),i*.95,0,90+nu(-10,10),{g:.6})},
  bed:(p,k)=>{},plant:(p,k)=>p('trough',0,0,0,{g:1.2}),pot:(p,k)=>p('roundpot',0,0,0,{g:.9}),
  sign:(p,k)=>p(['ppost','wayfin','hydrant','ppost'][k%4],0,0,k%2?0:180,{g:.6}),hyd:(p,k)=>p('hydrant',0,0,180),box:(p,k)=>p('boxplant',0,0,0,{g:1.4})},
 group=(k,x,n,a,o={})=>{const f=kFrame(x,n,a,0),K_=Math.floor(hash(k+x.toFixed(1)+n.toFixed(1))*24),deg=a*57.2958,p=(m,u,w,d,q={})=>{const X=f.X(u,w),N=f.N(u,w);if(shopG(X,N,2.4,s=>Math.hypot(s[0]-X,s[1]-N)<2.4))return false;const ok=setDown(m,X,N,deg+d,{...q,...o});if(ok&&(m==='trough'||m==='boxplant'||m==='roundpot')){const b=m==='trough'?[2.1,.6,.42]:m==='boxplant'?[1.3,1.3,.78]:[.8,.8,.62];plantBed(X,N,deg+d,b[0],b[1],b[2],hP(X,N),{d:9,b:.9,z:.85})}return ok};GROUP[k]?GROUP[k](p,K_,f):p(k,0,0,o.turn||0)},
 /* walk along every mapped line whose name matches, in both or one side, and set the listed groups down at uneven steps */
 street=(re,seq,o={})=>{let q=0;for(const l of D.lines){if(!(l.nm&&re.test(l.nm))||l.c==='steps')continue;for(const s of o.side?[o.side]:[-1,1]){let need=2+hash(l.p[0]+'st'+s)*(o.st||9);for(let i=2;i<l.p.length;i+=2){const ax=l.p[i-2],an=l.p[i-1],L=Math.hypot(l.p[i]-ax,l.p[i+1]-an);if(L<.5)continue;const ux=(l.p[i]-ax)/L,un=(l.p[i+1]-an)/L;let t=need;for(;t<L;){const off=l.w/2+(o.off??1.05),x=ax+ux*t-un*s*off,n=an+un*t+ux*s*off;if((!o.in||o.in(x,n))&&!NER.in(x,n)){const k=seq[Math.floor(hash('q'+q+x.toFixed(1))*seq.length)];group(k,x,n,Math.atan2(un,ux)+(s>0?0:Math.PI),{r:.32,p:o.p??-9})}q++;t+=(o.st||9)*(.6+.8*hash('t'+q+n.toFixed(1)))}need=t-L}}}},
 /* against the foot of walls inside a window: the thing's back to the wall */
 WMID={n:0,a:null},atWalls=(x0,n0,x1,n1,seq,o={})=>{let q=0;const M_=WALLS.length;/* the middles of all walls side by side */if(WMID.n!==M_){const a=WMID.a=new Float64Array(M_*2);WMID.n=M_;for(let i=0;i<M_;i++){const w=WALLS[i];a[i*2]=(w[0]+w[2])/2;a[i*2+1]=(w[1]+w[3])/2}}
 for(let wi=0;wi<M_;wi++){const mx=WMID.a[wi*2],mn=WMID.a[wi*2+1];if(mx<x0||mx>x1||mn<n0||mn>n1)continue;const[ax,an,bx,bn,y0,y1,st]=WALLS[wi];if(o.ok&&!o.ok(st,mx,mn))continue;const L=Math.hypot(bx-ax,bn-an);if(L<(o.min||5))continue;const ux=(bx-ax)/L,un=(bn-an)/L,nx=un,nn=-ux,gy=hP(mx+nx*1.5,mn+nn*1.5);if(y0>gy+1.2||y1<gy+2)continue;const a=Math.atan2(nx,-nn);for(let t=1.6+hash('w'+ax+an)*3;t<L-1.4;t+=(o.st||7)*(.6+.9*hash('v'+t+bx))){const k=seq[Math.floor(hash('s'+q+ax.toFixed(1))*seq.length)],d=o.d??({euro:.75,wheel:.65,palletst:.8,stillage:.7,ibc:.7,skip:1.4,skipg:1.4,gascage:.6,locker:.35,shelterb:1.3,binstore:1.2,cont0:1.5,cont1:1.5,cont2:1.5,cont3:1.5,substn:1.9,vent:1.1}[k]??.5),x=ax+ux*t+nx*d,n=an+un*t+nn*d;q++;group(k,x,n,a,{f:.12,r:.8,p:o.p??.1,d:2.6})}}},
 /* a low planted bed held by a kerb, between two points */
 kerbBed=(x0,n0,x1,n1,w,o={})=>{const L=Math.hypot(x1-x0,n1-n0),m=Math.max(1,Math.round(L/2.4)),a=Math.atan2(n1-n0,x1-x0),KB=KM('#b8b1a2','conc');let c=0;for(let i=0;i<m;i++){const x=lerp(x0,x1,(i+.5)/m),n=lerp(n0,n1,(i+.5)/m);if(!free(x,n,w/2)||lineGap(x,n,true)<w/2+.2||lineGap(x,n)<w/2+.05||doorG(x,n,3,d=>Math.hypot(d[0]-x,d[1]-n)<3)||shopG(x,n,3.4,d=>Math.hypot(d[0]-x,d[1]-n)<3.4)||pNear(x,n,w/2+.4))continue;c++;const y=hP(x,n),f=kFrame(x,n,a,y),l=L/m;for(const e of[-1,1]){f.box(0,e*w/2,-.2,l+.02,.12,.34,KB);SOLQ.push([f.X(-l/2,e*w/2),f.N(-l/2,e*w/2),f.X(l/2,e*w/2),f.N(l/2,e*w/2),.07,y-.6,y+.5])}if(i===0||i===m-1||true)f.box(-l/2,0,-.2,.12,w,.33,KB);if(i===m-1)f.box(l/2,0,-.2,.12,w,.33,KB);f.box(0,0,-.2,l,w-.1,.28,SOIL);plantBed(x,n,a*57.2958,l,w,.08,y,{d:o.d??5,b:o.b??.5,z:o.z??.9});PLOB.push([x,n,Math.min(.5,w*.36)])}return c};
/* parked at the kerb along a named street */
const parkAlong=(re,side,st,ok,skip=.3)=>{for(const l of D.lines){if(!(l.nm&&re.test(l.nm))||/^(foot|path|ped|steps)/.test(l.c))continue;let need=4;for(let i=2;i<l.p.length;i+=2){const ax=l.p[i-2],an=l.p[i-1],L=Math.hypot(l.p[i]-ax,l.p[i+1]-an);if(L<.5)continue;const ux=(l.p[i]-ax)/L,un=(l.p[i+1]-an)/L;let t=need;for(;t<L-3;t+=st){const s=side*(un>=0?1:-1),off=Math.max(l.w/2-1.0,2.6),x=ax+ux*t+un*s*off,n=an+un*t-ux*s*off;if(ok&&!ok(x,n)||hash('pk'+x.toFixed(1)+n.toFixed(1))<skip)continue;{const fl=hash(n+'d')<.5;KXP.push([x,n,Math.atan2(un,ux)+(fl?Math.PI:0),l.w/2-1.0<2.8?(fl?1:-1)*s:0])}}need=t-L}}};
/* --- 1. Olympic Way East at the Madison corner, as it stood in September 2026 --- */
{for(const[x,n]of[[28.2,273.4],[28.5,272.2],[28.8,271.0],[20.9,273.2],[19.2,273.2],[17.5,273.4],[15.8,273.6]])setDown('bollardk',x,n,0,{p:-9,r:-9});
 for(let i=0;i<13;i++){const x=31+i*2.05;setDown('bollard',x,279.3-(i*.02),0,{p:-9,r:.25})}
 proto('seatlong',(f,hi)=>{(hi?f.bev:f.box)(0,0,.06,2.6,.62,.42,KM('#cdc7b8','conc'),0,.02);f.box(0,0,0,2.3,.42,.06,BLK)},150,26);for(const[x,n,d]of[[33.4,276.8,8],[36.6,277.1,3],[40.2,277.0,-4],[45.2,277.2,2],[49.6,276.9,0]])setDown('seatlong',x,n,d,{p:-9});
 // round no-vehicles sign over the street's name plate, on two posts
 {const f=kFrame(29.6,277.6,.2,hP(29.6,277.6)),nm=PRINT.add('owe',420,64,(g,w,h)=>{g.fillStyle='#f2f2ee';g.fillRect(0,0,w,h);g.strokeStyle='#151515';g.lineWidth=4;g.strokeRect(5,5,w-10,h-10);g.fillStyle='#151515';g.textAlign='center';g.font='700 36px "Gill Sans","Hammersmith One",Arial,sans-serif';g.fillText('OLYMPIC WAY EAST',w/2,45)}),rs=PRINT.add('noveh',96,96,(g,w,h)=>{g.fillStyle='#5b5f61';g.fillRect(0,0,w,h);g.fillStyle='#c21f26';g.beginPath();g.arc(48,48,46,0,7);g.fill();g.fillStyle='#f4f4f0';g.beginPath();g.arc(48,48,34,0,7);g.fill()});for(const u of[-.55,.55]){f.rod(u,0,0,u,0,u<0?2.75:1.05,.036,GRPH,9);f.ob(u,0,.08)}f.box(0,-.05,.62,1.55,.03,.26,WL_('#e9e9e4'));f.print(0,-.068,.62,1.55,.26,nm);f.rod(-.55,-.045,2.45,-.55,-.075,2.45,.30,GRPH,22);f.print(-.55,-.080,2.18,.54,.54,rs)}
 function WL_(c){return KM(c,'paint')}
 // its sister on the other side: name plate on two posts, behind it the guide post (Geograph 8166238, 3 October 2025); what stands small above and below the name cannot be read and is left out
 {const T_=[-39.2,278.0];setDown('totem',...T_,190,{p:-9,r:-9});const[px,pn,pa]=[-37.9,278.4,2.09],f=kFrame(px,pn,pa,hP(px,pn)),nm=PRINT.add('oww',420,150,(g,w,h)=>{g.fillStyle='#eef0ee';g.fillRect(0,0,w,h);g.fillStyle='#17191c';g.textAlign='center';g.font='700 44px "Gill Sans","Hammersmith One",Arial,sans-serif';const m=g.measureText('OLYMPIC WAY WEST').width;g.save();g.translate(w/2,h*.56);g.scale((w-26)/m,1);g.fillText('OLYMPIC WAY WEST',0,0);g.restore()});for(const u of[-.29,.29])f.rod(u,.02,0,u,.02,1.0,.03,GALV,9);f.box(0,-.01,.72,.86,.02,.31,WL_('#eef0ee'));f.print(0,-.023,.72,.86,.31,nm)}
 // and the two road signs there: no left turn except for access, no through road
 {const RED='#c21f26',nl=PRINT.add('nolt',120,188,(g,w,h)=>{g.fillStyle='#7d8386';g.fillRect(0,0,w,h);g.fillStyle=RED;g.beginPath();g.arc(60,60,56,0,7);g.fill();g.fillStyle='#f4f4f0';g.beginPath();g.arc(60,60,43,0,7);g.fill();g.fillStyle='#151515';g.fillRect(64,42,13,50);g.fillRect(42,42,34,13);g.beginPath();g.moveTo(24,48);g.lineTo(45,30);g.lineTo(45,67);g.fill();g.strokeStyle=RED;g.lineWidth=11;g.beginPath();g.moveTo(29,29);g.lineTo(91,91);g.stroke();g.fillStyle='#f4f4f0';g.fillRect(8,124,104,58);g.strokeStyle='#151515';g.lineWidth=3;g.strokeRect(11,127,98,52);g.fillStyle='#151515';g.textAlign='center';g.font='600 19px "Gill Sans",Arial,sans-serif';g.fillText('Except for',60,149);g.fillText('access',60,170)}),
  nt=PRINT.add('nothr',96,120,(g,w,h)=>{g.fillStyle='#f4f4f0';g.fillRect(0,0,w,h);g.fillStyle='#1d4f9c';g.fillRect(4,4,w-8,h-8);g.fillStyle='#f4f4f0';g.fillRect(41,40,14,68);g.fillStyle=RED;g.fillRect(24,20,48,22)});
  for(const[x,n,a,u,w,h,y,H]of[[-31.5,280.7,2.09,nl,.62,.97,2.15,3.2],[-46.3,275.9,2.09,nt,.44,.55,2.3,2.95]]){const f=kFrame(x,n,a,hP(x,n));f.rod(0,.03,0,0,.03,H,.038,GALV,9);f.box(0,-.012,y,w,.02,h,GALV);f.print(0,-.025,y,w,h,u);f.ob(0,.03,.08)}}
 // the event totems: teal "bag drop" and its blue neighbour
 const bag=PRINT.add('bagd',160,420,(g,w,h)=>{g.fillStyle='#10a39b';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.textAlign='center';g.font='800 44px "Avenir Next",Arial,sans-serif';g.fillText('BAG',w/2,150);g.fillText('DROP',w/2,200);g.lineWidth=9;g.strokeStyle='#fff';g.strokeRect(46,54,68,44);g.beginPath();g.arc(80,54,17,Math.PI,0);g.stroke();g.lineWidth=14;g.beginPath();g.moveTo(80,240);g.lineTo(80,330);g.moveTo(48,300);g.lineTo(80,336);g.lineTo(112,300);g.stroke()});
 proto('bagtot',(f,hi)=>{const c=KM('#0f9b93','paint');f.box(0,0,0,1.3,.75,.14,BLK);f.box(0,0,.14,1.05,.36,2.75,c);f.print(0,-.186,.16,1.04,2.7,bag);f.print(0,.186,.16,1.04,2.7,bag,true)},220,34);setDown('bagtot',13.4,276.6,190,{p:-9,r:-9});}
/* --- 2. Olympic Way: the middle stays open, as it does in life. What stands between the trees: litter bins, feeder pillars, covers, hire bikes at the ends, the two dark kiosks on the east side (aerial) --- */
for(let n=312;n<712;n+=13.5){const i=Math.round((n-312)/13.5),c=owX(n);for(const s of[-1,1]){const x=c+s*13.4,q=(i*2+(s>0?1:0))%9;if(q===0)setDown('bin',x,n+6.2,0,{p:-9,r:-9});if(q===3)setDown('pillar',x+s*1.6,n+5.4,s>0?90:-90,{p:-9,r:-9});if(q===5)setDown('cover',x+s*2.2,n+4,90,{p:-9,r:-9,g:.2});if(q===7)group('covers',c+s*11.6,n+3,1.57,{p:-9,r:-9});if((q===2||q===6)&&!(s<0&&n>314&&n<352)/* the hedge by the lawn is there */)bedDown('corten',x+s*2.4,n+6.7,90,{p:-9,r:-9});if(q===4)setDown('cbench',x+s*2.0,n+6.7,90*s,{p:-9,r:-9});if(q===8)setDown('hydrant',x+s*2.6,n+2,-s*90,{p:-9,r:-9})}}
setDown('totem',-27.45,671.6,0,{p:-9,r:-9,f:.2});// the pale map board by the coffee shop's far corner (p000, p009)
/* Novotel forecourt. The London Travel Geek photo shows
   paired Corten planters. Depth estimated from the paving and access road. */
{
 const box=PRINT.add('novotel-bed',296,218,(g,w,h)=>{
  const a=g.createLinearGradient(0,0,w,h);
  for(const[t,c]of[[0,'#71402c'],[.42,'#92492d'],[.66,'#9b5334'],[1,'#743921']])a.addColorStop(t,c);
  g.fillStyle=a;g.fillRect(0,0,w,h);
  for(let j=0;j<230;j++){
   g.fillStyle=j%2?'rgba(210,144,85,.09)':'rgba(46,30,21,.10)';
   g.fillRect(hash('nvx'+j)*w,-20,hash('nvw'+j)*4+1,hash('nvh'+j)*h*1.5);
  }
  g.fillStyle='#201818';
  g.beginPath();g.moveTo(118,48);g.bezierCurveTo(146,48,162,41,182,24);
  g.bezierCurveTo(174,36,151,56,118,48);g.fill();
  g.font='600 34px Montserrat, sans-serif';g.textAlign='center';
  if('letterSpacing'in g)g.letterSpacing='3px';g.fillText('NOVOTEL',w/2,97,w*.81);
 });
 const leaf=PRINT.add('novotel-hedge',256,48,(g,w,h)=>{
  g.fillStyle='#192817';g.fillRect(0,0,w,h);
  for(let j=0;j<950;j++){
   const x=hash('lhx'+j)*w,y=hash('lhy'+j)*h;
   const v=Math.round(24+hash('lhs'+j)*37+(1-y/h)*38);
   g.fillStyle='rgb('+Math.round(v*.69)+','+v+','+Math.round(v*.46)+')';
   g.fillRect(x,y,1+hash('lhp'+j)*4,1+hash('lhq'+j)*3);
  }
 });
 proto('novBed',(f,hi)=>{
  const steel=KM('#955438','corten'),green=KM('#34472a','soil');
  f.box(0,0,0,1.68,.69,.08,GRPH);
  (hi?f.bev:f.box)(0,0,.07,1.86,.84,1.27,steel,0,.014);
  f.print(0,-.424,.075,1.855,1.26,box);
  (hi?f.bev:f.box)(0,0,1.305,1.74,.74,.4,green,0,.047);
  f.print(0,-.373,1.342,1.66,.326,leaf);
  if(hi)for(let j=0;j<30;j++){
   const u=1.62*hash('lh'+j)-.81,v=.58*hash('lv'+j)-.29;
   f.box(u,v,1.68,.085,.06,.026*hash('lhh'+j)+.012,green,j*.72);
  }
 },104,18);
 for(const[x,n]of[[-3.1,601.43],[-3.17,595.85]])setDown('novBed',x,n,-88.6,{p:-9,r:.15,g:1.14,d:1.3});
}
/* BOXPARK's corner at Fulton Road (12 August 2023 and 12 November 2025, two Commons pictures): a tall map board, a low post with the yellow push box, and a row of wrapped bollards on both kerbs, 1.4 m apart, .27 wide, 1.03 m high (the southern row read at its feet through the camera of the second picture; the northern one stands behind that camera).
   The patterns are ours, only their colours are after the pictures. Of the row's middle two stand here, on black cone feet; the two before them (x -11.4 and -12.8) are left out: whoever rides straight on from the start passes at x -11.8. The way through is 3.9 m wide. At the west end the signal already stands where the last one would */
{const PT=KM('#ffffff','print'),W_=[['#efe0d4','#d9a08f','#a99ab8'],['#c9bf22','#d3215e','#b5184c'],['#dcdad6','#bfc3bd','#cbd8bd'],['#3f9c98','#dcc95c','#c8553c'],['#e6e4d4','#7fa858','#a9b89a'],['#2f7d3e','#ece6b4','#1d5a2d'],['#ecd6d4','#3f8a5a','#2b6a46']].map((c,i)=>PRINT.add('wrap'+i,160,160,(g,w,h)=>{g.fillStyle=c[0];g.fillRect(0,0,w,h);for(let a=0;a<8;a++)for(let b=0;b<7;b++){g.fillStyle=c[1+(a+b*(i&1))%2];g.beginPath();g.ellipse((a+b%2*.5)*20,30+b*21,i===5?6:9,i===5?6:5,(i*.7+b)*(a%2?1:-1),0,7);g.fill()}g.fillStyle='#dfe0de';g.fillRect(0,0,w,26);g.fillStyle='#8b9094';for(const x of[20,100]){g.fillRect(x,12,28,3);g.fillRect(x,18,20,2)}}));
 W_.forEach((uv,i)=>proto('wrap'+i,(f,hi)=>{const k=hi?16:8,P=(j,h)=>[Math.cos(j/k*6.2832)*.133,Math.sin(j/k*6.2832)*.133,h];for(let j=0;j<k;j++)f.quad(P(j,0),P(j+1,0),P(j+1,.94),P(j,.94),PT,[uv[0]+uv[2]*j/k,uv[1],uv[2]/k,uv[3]]);f.lathe(0,0,[[.137,.94],[.137,1.01],[.12,1.03],[0,1.03]],BLK,k)},90,26));
 const o={p:-9,r:-9,f:.2,g:.2,any:1,d:0,t:.3};[[-8.69,5],[-10.03,6],[-18.43,0],[-19.82,1],[-21.2,2],[-22.6,3],[-24,4]].forEach(([x,i])=>setDown('wrap'+i,x,527.9,0,o));[4,3,1,5].forEach((v,i)=>setDown('wrap'+v,-20-i*1.6,541.2,0,o));for(const[k,x]of[['wrap2',-14.2],['bollardk',-14.2],['bollardk',-15.7]])setDown(k,x,527.9,0,k==='wrap2'?o:{...o,g:0,f:0});
 /* south of the coffee shop: the black boarded gate of its yard, then a hedge (photograph of spring 2025) */
 proto('yardgate',(f,hi)=>{f.box(0,0,0,2.9,.08,2.05,KM('#1d1e1f','wood'));for(const u of[-1.4,0,1.4])f.box(u,-.05,.06,.07,.03,1.9,BLK);f.box(-1.41,1.6,0,.08,3.2,2.05,KM('#1d1e1f','wood'))},90,26);setDown('yardgate',-30,669.3,90,{...o,t:0,f:0});SOLQ.push([-30.05,663.6,-30,670.8,.12],[-33.5,663.6,-30.1,663.6,.12]);
 for(let i=0;i<4;i++)for(let j=0;j<3;j++)BUSH.push([-30.75-j*1.1,664.15+i*1.02,2.25+.35*hash('ch'+i+j),1.5,hP(-31,664+i),0,undefined,[.15,.12,.25]]);
 proto('pushpost',(f,hi)=>{f.rod(0,0,0,0,0,1.5,.057,BLK,hi?12:6);f.box(0,-.09,.98,.12,.09,.24,KM('#e8b90c','paint'))},90,26);setDown('pushpost',-18.65,529.3,180,o);
 proto('mapboard',(f,hi)=>{f.box(0,0,0,.86,.24,.45,CONC);f.box(0,0,.45,.86,.17,2.75,KM('#e6e7e4','paint'));f.box(.437,0,.45,.02,.175,2.75,KM('#c5202e','paint'));const uv=mapArt();for(const b of[0,1])f.print(0,b?.089:-.089,.95,.78,1.45,uv,!!b)},200,34);setDown('mapboard',-26.7,521.7,0,o)}
/* the coffee kiosk: Boki Coffee, "artisanal coffee kiosk ... right on Olympic Way" (wembleypark.com). Beside it a street food trailer with its hatch up and coloured panels either side of the opening, after p010.
   The aerial picture has two dark roofs here, within a few metres of these marks, clear of the trees and the mast; which is which is our reading */
{const sign=PRINT.add('boki',384,72,(g,w,h)=>{g.fillStyle='#17191a';g.fillRect(0,0,w,h);g.fillStyle='#f3efe6';g.textAlign='center';g.textBaseline='middle';g.font='600 46px "Avenir Next","Gill Sans",Arial';g.fillText('BOKI COFFEE',w/2,h/2+2)}),
 menu=PRINT.add('bokim',256,128,(g,w,h)=>{g.fillStyle='#1c1e1f';g.fillRect(0,0,w,h);g.fillStyle='#f0e9da';g.textBaseline='middle';g.font='600 17px "Avenir Next","Gill Sans",Arial';[['ESPRESSO','LATTE'],['FLAT WHITE','MOCHA'],['CAPPUCCINO','TEA'],['AMERICANO','ICED COFFEE']].forEach((r,i)=>r.forEach((t,k)=>g.fillText(t,14+k*122,24+i*27)));g.fillStyle='#b98a4e';g.fillRect(14,118,228,2)}),
 pan=PRINT.add('truckp',64,160,(g,w,h)=>{const G=g.createLinearGradient(0,0,w,h);[['#d8503a',0],['#c23f55',.45],['#5a4a9a',.7],['#34428c',1]].forEach(([c,t])=>G.addColorStop(t,c));g.fillStyle=G;g.fillRect(0,0,w,h);g.fillStyle='rgba(255,190,120,.35)';g.beginPath();g.moveTo(0,h*.2);g.lineTo(w,h*.02);g.lineTo(w,h*.34);g.lineTo(0,h*.62);g.fill();g.fillStyle='rgba(60,70,160,.45)';g.beginPath();g.moveTo(0,h*.72);g.lineTo(w,h*.46);g.lineTo(w,h*.7);g.lineTo(0,h);g.fill()});
 const WARM=KM('#ffe2b4','lit'),CREAM=KM('#e9e3d6','paint'),LP=KM('#ffffff','litpic'),cup=(f,u,w,h,c,hi)=>{f.lathe(u,w,[[.027,h],[.040,h+.11]],c,hi?9:5);f.lathe(u,w,[[.043,h+.11],[.040,h+.122],[0,h+.124]],BLK,hi?9:5)};
 // the shell of a hut with an opening in its front (the side towards -w): u0 to u1 along, h0 to h1 up; d half its depth, t wall
 const shell=(f,L,d,b,H,u0,u1,h0,h1,c,inn)=>{const t=.05,l=L/2,F_=(a,e,y0,y1)=>f.box((a+e)/2,-d+t/2,y0,e-a,t,y1-y0,c);F_(-l,u0,b,H);F_(u1,l,b,H);F_(u0,u1,b,h0);F_(u0,u1,h1,H);f.box(0,d-t/2,b,L,t,H-b,c);for(const e of[-1,1])f.box(e*(l-t/2),0,b,t,2*d-2*t,H-b,c);
  const q=(A,B,C_,D_,m)=>f.quad(A,B,C_,D_,m),x0=u0-.35,x1=u1+.35,w0=-d+t+.005,w1=d-t-.01;q([x0,w1,b],[x1,w1,b],[x1,w1,H-.04],[x0,w1,H-.04],inn);q([x0,w0,b],[x0,w1,b],[x0,w1,H-.04],[x0,w0,H-.04],inn);q([x1,w1,b],[x1,w0,b],[x1,w0,H-.04],[x1,w1,H-.04],inn);q([x0,w0,H-.04],[x0,w1,H-.04],[x1,w1,H-.04],[x1,w0,H-.04],inn);q([x0,w0,b+.02],[x1,w0,b+.02],[x1,w1,b+.02],[x0,w1,b+.02],GRPH)};
 const kiosk=proto('kiosk',(f,hi)=>{const c=KM('#1c1f20','plastic'),BAT=KM('#2f2822','wood'),L=6.2,d=1.18,u0=-2.65,u1=1.25;f.box(0,0,0,L+.05,2.46,.16,CONC);shell(f,L,d,.16,2.66,u0,u1,1.04,2.22,c,KM('#7a6450','glow'));f.box(0,-.06,2.66,L+.3,2.74,.09,KM('#25292a','plastic'));f.box(0,-.06,2.75,L+.18,2.62,.03,KM('#33393b','rubber'));
  // dark timber battens round the outside
  if(hi){for(let u=-L/2+.05;u<L/2;u+=.115){if(u>u0-.05&&u<u1+.05){f.box(u,-d-.015,.18,.065,.03,.82,BAT);continue}if(u>1.86&&u<2.84)continue;f.box(u,-d-.015,.18,.065,.03,2.44,BAT)}for(const e of[-1,1])for(let w=-d+.05;w<d;w+=.115)f.box(e*(L/2+.015),w,.18,.03,.065,2.44,BAT)}else{f.box(-.7,-d-.012,.18,3.9,.02,.82,BAT);for(const e of[-1,1])f.box(e*(L/2+.012),0,.18,.02,2*d,2.44,BAT)}
  f.box(2.35,-d-.02,.18,.86,.04,2.08,KM('#15181a','plastic'));f.box(2.35,-d-.045,.22,.76,.02,2.0,KM('#24292b','plastic'));if(hi){f.rod(2.06,-d-.10,.95,2.06,-d-.10,1.35,.014,INOX,8);for(const h of[.97,1.33])f.rod(2.06,-d-.10,h,2.06,-d-.05,h,.010,INOX,6)}
  // counter shelf, frame round the opening, awning
  f.box(-.7,-d-.17,1.02,4.02,.46,.04,KM('#a9794c','wood'));for(const u of[-2.5,-.7,1.1])f.quad([u,-d,.82],[u,-d-.30,1.02],[u,-d-.28,1.02],[u,-d,.80],INOX);for(const u of[u0,u1])f.box(u,-d-.02,1.04,.05,.05,1.2,INOX);f.box(-.7,-d-.02,2.2,3.95,.05,.05,INOX);
  const AW=KM('#262b2d','cloth'),a0=[u0-.1,-d-.03,2.56],a1=[u1+.1,-d-.03,2.56],b1=[u1+.1,-d-1.15,2.26],b0=[u0-.1,-d-1.15,2.26];f.quad(b0,b1,a1,a0,AW);f.quad([b0[0],b0[1],2.10],[b1[0],b1[1],2.10],b1,b0,AW);f.rod(...b0,...b1,.014,INOX,6);for(const u of[u0-.08,u1+.08])f.rod(u,-d-.05,1.95,u,-d-1.13,2.25,.012,INOX,6);
  // the name on the edge of the roof, seen from both directions of the street
  f.box(-.7,-d-.16,2.78,2.62,.06,.50,KM('#17191a','plastic'));f.quad([-1.98,-d-.193,2.79],[.58,-d-.193,2.79],[.58,-d-.193,3.27],[-1.98,-d-.193,3.27],LP,sign);f.quad([.58,-d-.127,2.79],[-1.98,-d-.127,2.79],[-1.98,-d-.127,3.27],[.58,-d-.127,3.27],LP,sign);
  // inside: a strip of warm light, the menu, a back counter with the machine, cups and bags
  f.box(-.7,-.55,2.56,3.6,.07,.035,WARM);f.box(-.7,.75,2.56,3.6,.07,.035,WARM);{const u=-1.95;f.box(u+.02,1.09,1.60,1.26,.03,.66,BLK);f.quad([u-.59,1.07,1.62],[u+.63,1.07,1.62],[u+.63,1.07,2.24],[u-.59,1.07,2.24],LP,menu)}
  // beside the menu two timber shelves with cups, bags of beans and a trailing plant
  for(const h of[1.62,1.98])f.box(.18,1.0,h,2.1,.22,.03,KM('#a9794c','wood'));for(let i=0;i<(hi?7:3);i++)f.box(-.70+i*(hi?.15:.34),1.02,1.65,hi?.12:.30,.09,.23,KM(['#c7a274','#22282a','#c7a274','#8c3b2a','#efe8da'][i%5],'cloth'));if(hi)for(let i=0;i<6;i++)for(let k=0;k<2+i%3;k++)f.lathe(.50+i*.115,1.0,[[.030,1.65+k*.055],[.046,1.70+k*.055],[.040,1.70+k*.055]],CREAM,9);for(let i=0;i<(hi?5:2);i++)f.lathe(-.62+i*.17,1.0,[[.05,2.01],[.055,2.13],[.045,2.16],[0,2.165]],KM(['#6b4a30','#c7b48e','#4a3524'][i%3],'glass'),hi?12:6);{f.lathe(.86,1.0,[[.055,2.01],[.075,2.12],[0,2.115]],KM('#c4beb0','conc'),hi?12:6);const G_=[KM('#3f6a34','cloth'),KM('#5a8a44','cloth')];for(let i=0;i<(hi?22:7);i++){const a=i*2.4,q=.05+.10*((i*7%11)/11),x=.86+Math.cos(a)*q,w=1.0+Math.sin(a)*q*.7,h=2.17-q*(i%4)*.7;f.quad([x-.035,w,h],[x+.02,w-.03,h-.03],[x+.04,w,h+.03],[x-.01,w+.03,h+.045],G_[i&1])}}
  f.box(-.7,.84,.18,3.95,.55,.84,KM('#2a2521','wood'));f.box(-.7,.82,1.02,3.99,.60,.035,CREAM);f.box(-1.75,.84,1.14,.86,.46,.34,INOX);f.box(-1.75,.84,1.06,.80,.42,.08,BLK);f.box(-1.75,.60,1.30,.84,.06,.16,INOX);if(hi){for(const u of[-1.98,-1.72,-1.50]){f.lathe(u,.56,[[.036,1.22],[.036,1.29]],BLK,10);f.rod(u,.54,1.24,u,.36,1.22,.013,BLK,6)}f.rod(-2.12,.56,1.36,-2.14,.50,1.12,.006,INOX,5);for(let i=0;i<9;i++)f.lathe(-2.08+(i%5)*.16,.76+(i/5|0)*.15,[[.022,1.48],[.036,1.545],[.030,1.545],[.020,1.49]],CREAM,9)}
  f.box(-1.08,.86,1.055,.17,.26,.30,BLK);f.lathe(-1.08,.86,[[.055,1.355],[.095,1.52],[.095,1.55],[0,1.56]],KM('#4a3524','glass'),hi?14:6);for(let i=0;i<(hi?6:3);i++)f.box(-.62+i*(hi?.15:.30),.94,1.055,hi?.12:.26,.09,.24,KM(['#b08a5c','#22282a','#b08a5c','#8c3b2a'][i%4],'cloth'));if(hi)for(let i=0;i<4;i++)for(let k=0;k<5;k++)f.lathe(.45+i*.10,.86,[[.038,1.055+k*.028],[.042,1.083+k*.028]],CREAM,9);
  // on the shelf in front: till, takeaway cups waiting, a jar, a tray of pastries under a cover
  f.box(.75,-.98,1.06,.26,.20,.03,BLK);f.quad([.60,-.96,1.10],[.90,-.96,1.10],[.90,-.86,1.34],[.60,-.86,1.34],KM('#1b2124','glass'));for(const[u,w]of[[.18,-1.16],[.30,-1.22],[-.02,-1.26]])cup(f,u,w,1.06,KM('#dcd2bf','cloth'),hi);if(hi){f.lathe(-.42,-1.14,[[.05,1.06],[.052,1.17],[.045,1.19],[0,1.195]],KM('#c7b48e','glass'),12);for(let i=0;i<8;i++){const u=-1.75+(i%4)*.19,w=-1.20+(i/4|0)*.15;for(const[a,r]of[[-.045,.024],[0,.034],[.045,.024]])f.rod(u+a-.02,w-.01*a,1.092,u+a+.02,w,1.096,r,KM(['#b9793a','#a9662c'][i&1],'cloth'),7)}}f.box(-1.47,-1.12,1.06,.80,.36,.012,KM('#c79a63','wood'));},260,34);
 const truck=proto('ftrailer',(f,hi)=>{const W_=KM('#dfe0dc','plastic'),L=4.5,d=1.04,b=.46,H=2.74,u0=-1.25,u1=1.15;shell(f,L,d,b,H,u0,u1,1.18,2.36,W_,KM('#8b8e8f','glow'));f.box(0,0,H,L+.04,2*d+.04,.05,W_);f.box(0,0,.36,L-.1,1.7,.10,GRPH);for(const e of[-1,1])for(const s of[-1,1])f.box(e*(L/2-.02),s*(d-.02),b,.06,.06,H-b,INOX);
  // panels either side of the hatch, on both long sides one
  for(const[a,z]of[[-2.0,-1.36],[1.26,1.9]]){f.quad([a,-d-.006,.72],[z,-d-.006,.72],[z,-d-.006,2.40],[a,-d-.006,2.40],KM('#ffffff','print'),pan);f.quad([-a,d+.006,.72],[-z,d+.006,.72],[-z,d+.006,2.40],[-a,d+.006,2.40],KM('#ffffff','print'),pan)}
  // the hatch held up on two struts, its light on, the serving shelf under it
  const h0=[u0-.03,-d-.02,2.42],h1=[u1+.03,-d-.02,2.42],k1=[u1+.03,-d-1.16,2.62],k0=[u0-.03,-d-1.16,2.62],up_=p=>[p[0],p[1],p[2]+.045];f.quad(k0,k1,h1,h0,KM('#e6e3da','plastic'));f.quad(up_(h0),up_(h1),up_(k1),up_(k0),W_);f.quad(k0,up_(k0),up_(k1),k1,W_);for(const[p,q]of[[h0,k0],[h1,k1]])f.quad(p,q,up_(q),up_(p),W_);for(const u of[u0+.06,u1-.06])f.rod(u,-d-.03,1.62,u,-d-.96,2.58,.014,INOX,7);f.box(-.05,-d-.5,2.485,2.0,.05,.02,WARM);
  f.box(-.05,-d-.16,1.13,2.52,.36,.035,INOX);for(const u of[-1.05,.95])f.rod(u,-d-.28,1.12,u,-d,.86,.012,INOX,6);for(const e of[u0,u1])f.box(e,-d-.012,1.18,.045,.035,1.20,INOX);
  // the cooking line under its hood
  f.box(-.05,.62,b,2.6,.66,.92-.0,INOX);f.box(-.35,.62,1.44,1.0,.56,.05,BLK);f.box(-.05,.70,2.06,2.4,.54,.36,INOX);f.box(-.05,.05,2.66,2.2,.07,.03,WARM);f.box(-.05,.46,2.035,1.9,.05,.02,WARM);if(hi){for(let i=0;i<4;i++){f.lathe(.42+i*.13,.52,[[.032,1.44],[.034,1.58],[.012,1.64],[.010,1.68],[0,1.68]],KM(['#b3261e','#e0b32a','#5a3a22','#e9e4d6'][i],'plastic'),10)}for(let i=0;i<3;i++)f.lathe(-.75+i*.36,.60,[[.11,1.49],[.13,1.56],[.125,1.56],[.10,1.50],[0,1.50]],INOX,14);for(let i=0;i<5;i++)f.rod(-1.05+i*.2,.93,1.92,-1.05+i*.2,.93,1.66,.008,INOX,5)}
  f.box(.72,-d-.12,1.165,.16,.12,.13,BLK);for(let i=0;i<3;i++)f.lathe(-.95+i*.10,-d-.16,[[.030,1.165],[.032,1.30],[.012,1.35],[0,1.36]],KM(['#b3261e','#e0b32a','#7a2f1e'][i],'plastic'),hi?10:5);
  // two wheels close together, legs down, drawbar and jockey wheel, lamps
  for(const u of[-.38,.38])for(const s of[-1,1]){f.rod(u,s*.80,.33,u,s*1.0,.33,.33,RUBB,hi?20:10);f.rod(u,s*.985,.33,u,s*1.012,.33,.19,INOX,hi?16:8);f.rod(u,s*1.0,.33,u,s*1.03,.33,.055,GALV,8);if(hi)for(let k=0;k<6;k++){const a=k*1.047,c=Math.cos(a),q=Math.sin(a);f.rod(u+c*.125,s*1.008,.33+q*.125,u+c*.125,s*1.016,.33+q*.125,.030,BLK,7);f.rod(u+c*.075,s*1.008,.33+q*.075,u+c*.075,s*1.022,.33+q*.075,.009,GALV,5)}}for(const s of[-1,1]){f.box(0,s*.93,.68,1.62,.24,.03,BLK);for(const e of[-1,1])f.box(e*.80,s*.93,.44,.03,.24,.25,BLK);for(const e of[-1,1]){f.rod(e*1.95,s*.72,.46,e*1.95,s*.72,.03,.028,GALV,7);f.box(e*1.95,s*.72,0,.16,.16,.025,GALV)}f.rod(L/2-.1,s*.62,.46,L/2+1.15,0,.46,.035,GALV,7);f.box(-L/2-.012,s*.86,.80,.03,.10,.26,KM('#a5231d','gloss'))}
  f.rod(L/2+.75,.14,.75,L/2+.75,.14,.12,.026,GALV,7);f.rod(L/2+.75,.10,.10,L/2+.75,.18,.10,.10,RUBB,12);f.box(L/2+1.22,0,.42,.26,.09,.09,GALV);},240,34);
 /* they stand just outside the college's hoarding now */setDown(kiosk,-3.25,461,-91,{p:-9,r:-9,f:.2,t:1.2});setDown(truck,-2.75,449.9,-89,{p:-9,r:-9,f:.2,t:1.2});for(const e of[-2,0,2])PLOB.push([-3.25,461+e,1.35],[-2.75,449.9+e*.75,1.2]);/* tables where nobody walks: between the trees north of the kiosk */for(const[k,x,n,d]of[['picnic',-4.7,471.4,92],['picnic',-4.8,477.8,86],['bin',-5.2,466.3,0],['gascage',-1.9,453.3,-90]])setDown(k,x,n,d,{p:-9,r:-9})}
/* the banner masts close up: a flange bolted to the paving, a door for the cables, clamps for the arms, a cap */
{const mf=proto('mastfit',(f,hi)=>{
 const R=MAST_R,c=KM('#c6cacc','paint');
 f.lathe(0,0,[[R+.133,0],[R+.133,.028],[R+.04,.034],[R+.018,.075],[R-.003,.08]],GALV,hi?28:12);
 if(hi){
  for(let i=0;i<8;i++){
   const a=i*.7854+.39,u=Math.cos(a)*(R+.085),w=Math.sin(a)*(R+.085);
   f.lathe(u,w,[[.026,.028],[.026,.034],[.018,.036],[.018,.052],[0,.054]],INOX,6);
  }
  f.box(0,.002-R,.58,.115,.02,.44,c);
  f.box(0,-R-.006,.60,.095,.012,.40,KM('#b4b9bb','paint'));
  for(const h of[.63,.97])f.rod(0,-R-.010,h,0,-R-.018,h,.009,BLK,6);
  // At the ends of both hems the retaining wire passes through
  // galvanized eyes. Four caps above the arm take the feed for the bank.
  for(const d of [.318,2.162]){
   f.rod(0,-d,5.31,0,-d,12.30,.011,INOX,5);
   for(const h of [5.27,12.34]){
    f.box(0,-d,h-.065,.123,.047,.13,GALV);
    f.rod(-.076,-d,h,.076,-d,h,.026,BLK,6)
   }
  }
  for(let j=0;j<4;j++)f.box(0,-.31-.176*j,12.831,.084,.076,.108,BLK);
  f.rod(0,-4.58,12.79,0,-4.58,12.964,.014,INOX,5);
 }
 for(const h of[5.2,12.27,12.66]){
  const top=h===12.66,r=R+(top?.04:.024),t=top?.18:.14;
  f.lathe(0,0,[[R-.003,h],[r,h+.01],[r,h+t-.01],[R-.003,h+t]],c,hi?20:10);
 }
 f.lathe(0,0,[[R-.003,13.41],[R+.018,13.42],[R+.018,13.52],[R-.05,13.57],[0,13.59]],c,hi?20:10);
},260,34);
for(const[x,n,y,s]of MASTS)stand(mf,x,n,s>0?-Math.PI/2:Math.PI/2,y)}
/* the low wing of Wembley Park Gate along the Way is pierced brickwork: panels where every other brick is left out (seen from Engineers Way in 2026). How many panels there are is ours */
{const wg=D.B.find(b=>b.n==='Wembley Park Gate'&&b.t<8),st=wg&&styleOf(wg);if(st){const pc=KM('#'+new C(st.c).lerp(new C('#ffffff'),.06).getHexString(),'brick'),dk=KM('#1d1a17','rubber'),pr=proto('pierce',(f,hi)=>{const W=2.2,H=1.75,bw=hi?.232:.464,bh=hi?.0755:.227,nx=Math.round(W/bw),ny=Math.round(H/bh);f.quad([-W/2,-.012,0],[W/2,-.012,0],[W/2,-.012,H],[-W/2,-.012,H],dk);for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)if((i+j)&1)f.box(-W/2+(i+.5)*W/nx,-.045,j*H/ny+.003,W/nx+.03,.075,H/ny-.008,pc);for(const e of[-1,1])f.box(e*(W/2+.05),-.045,-.08,.10,.085,H+.16,pc);for(const h of[-.08,H])f.box(0,-.045,h,W,.085,.08,pc)},230,36);
 for(const[ax,an,bx_,bn]of WALLS.filter(w=>Math.abs(w[5]-wg.t)<.05&&Math.max(w[0],w[2])<16&&Math.min(w[0],w[2])>12&&Math.min(w[1],w[3])>299&&Math.max(w[1],w[3])<364)){const L=Math.hypot(bx_-ax,bn-an),m=Math.floor((L-1)/2.9),tx=(bx_-ax)/L,tn=(bn-an)/L;for(let i=0;i<m;i++){const u=(i+.5)*L/m,x=ax+tx*u,n=an+tn*u,y=hP(x+tn*.6,n-tx*.6);stand(pr,x+tn*.01,n-tx*.01,Math.atan2(tn,tx),y+.95)}}}}
// west edge by BOXPARK and the retail park: hire bays, vans loading, planters (aerial: white vans at x -25, n 562 to 588)
for(const[k,x,n,a]of[['hire',-33.6,447.6,1.57],['hire',-31.5,604,1.57],['hire',6.8,437,1.57],['hoops',-32.6,612.4,1.57],['hoops',8.6,500.6,1.57],['hoops',-34.2,398,1.57],['moped',-33.5,548.6,0],['moped',-28.7,549.4,.12],['hire',-20.6,716.6,.2],['hoops',-10,714.4,0]])group(k,x,n,a,{p:-9,r:.2});
for(const[x,n,a]of[[-29.9,562.4,1.55],[-29.7,575.4,1.6],[-29.9,587.2,1.57],[-88.9,518,1.57],[-60.5,560.5,.05]])KXP.push([x,n,a]);
// the lawn beside the college site, east of the trees: knee rail, seats, young planting (aerial x 8 to 24, n 455 to 530)
runOf('kneerail',[[7.6,532],[7.9,449]],2.7,{p:-9,r:.2,skip:.12});for(const[k,x,n,d]of[['cbench',10.4,524,90],['cbench',10.2,508,90],['logseat',14.6,515,30],['boulder',17,520,0],['logseat',13.5,488,70],['bin',9.6,498,0],['cbench',11.0,478,90],['boulder',14.8,466,40],['noticeb',9.8,532.6,90]])setDown(k,x,n,d,{p:-9});
/* The Wembley Park FA Cup guide shows orange seats under blossom, low
   timber rims outside Bread Ahead and a planted edge alongside the painted
   blocks. Individual offsets are estimates from the mapped tree positions.
   The central route through Wembley Splay stays open. */
{
 const amber=KM('#e77624','paint'),rust=KM('#c4501c','paint'),shadow=KM('#45312a','wood');
 const groups=[];
 const block=proto('groveSeat',(f,hi)=>{
  f.box(0,0,-.116,2.51,.477,.167,shadow);
  (hi?f.bev:f.box)(0,0,.031,2.74,.592,.419,amber,0,.012);
  if(hi){
   // Folded edges and the small dark information panels at the ends.
   for(const s of[-1,1]){
    f.box(s*1.228,0,.041,.008,.596,.392,rust);
    f.box(s*1.369,0,.102,.006,.383,.242,KM('#253452','paint'));
    for(let i=0;i<3;i++)f.box(s*1.373,(i-1)*.009,.188+i*.028,.004,[.16,.21,.184][i],.009,OAK_);
   }
  }
 },116,24);
 // Local u runs the length of each seat. Leave room between the trees
 // and the sitters, including the foot space on the open side.
 const place=(k,x,n,a,us,seat,half,r)=>{
  const f=kFrame(x,n,a,0),places=us.map(u=>[f.X(u,seat),f.N(u,seat),a+Math.PI/2]);
  const levels=places.map(([u,w])=>hP(u,w)),y=(Math.min(...levels)+Math.max(...levels))*.5;
  groups.push(places);
  stand(k,x,n,a,y);
  // Also feed the same occupied strip to the groups of people at rest.
  const m=Math.ceil(2*(half-r)/(r+.49));
  for(let i=0;i<=m;i++){
   const u=lerp(-half+r,half-r,i/m);
   PLOB.push([f.X(u,0),f.N(u,0),r,.45,0,y]);
  }
  return kFrame(x,n,a,y);
 };
 for(const[x,n,a]of[[-57.45,308.12,-.043],[-57.26,313.85,.067],[-57.55,326.18,-.115]])
  place(block,x,n,a,[-.44,.46],0,1.37,.28);
 const bed=(name,L)=>{
  const l=L/2;
  return proto(name,(f,hi)=>{
   f.box(0,0,-.275,L-.04,1.67,.619,SOIL);
   for(const s of[-1,1]){
    const w=s*.814;
    f.box(0,w,.016,L,.1,.39,shadow);
    f.box(s*(l-.049),0,.016,.098,1.56,.398,SOFT);
    if(hi){
     const m=Math.ceil(L/2.74);
     for(let i=0;i<3;i++)for(let j=0;j<m;j++){
      const u=-l+(j+.5)*L/m,c=[SOFT,GREYW,OAK_][(i+j)%3];
      f.box(u,w,.024+i*.123,L/m-.007,.12,.116,c);
     }
    }else f.box(0,w,.012,L,.114,.38,SOFT);
    (hi?f.bev:f.box)(0,s*.659,.382,L+.016,.448,.068,OAK_,0,.007);
   }
  },128,29);
 };
 const bedA=bed('splayBed',8.16),bedB=bed('bakeryBed',4.18);
 for(const[k,x,n,a,L,us]of[
  [bedA,-56.08,301.05,0,8.16,[-1.66,-.81,.06,.91]],
  [bedB,-22.9,393.5,-1.54,4.18,[-1.47,-.63,1.04]],
  [bedB,-23.7,405.5,-1.54,4.18,[-1.13,.54,1.44]]
 ]){
  const f=place(k,x,n,a,us,.669,L*.5,.818),m=Math.round(L*3.4);
  for(let i=0;i<m;i++){
   const u=((i+.16+.65*hash(x+'u'+i))/m-.5)*(L-.48),w=hash(n+'w'+i)*.58-.32;
   const X=f.X(u,w),N=f.N(u,w);
   if(treeG(X,N,.28,t=>hyp2(t[0]-X,t[1]-N)<.28))continue;
   TUFT.push([X,N,[4,9,3,0][i%4],.47+hash(i+'s'+n)*.32,f.y+.332]);
  }
 }
 // Take one place from each group in turn, leaving the crowd in control
 // of how many people stop here.
 for(let i=0;i<4;i++)for(const group of groups)if(group[i])WAY_SEATS.push(group[i]);
}
/* --- 3. Market Square, Exhibition Way, Weaver Walk, Wembley Park Boulevard --- */
for(const[k,x,n,d]of[['roundpot',-88.6,376,0],['roundpot',-84.2,376.2,0],['cbench',-86.4,378.8,0],['seatblock',-76,352.6,10],['seatblock',-74.4,353.8,40],['seatblock',-77.4,354.6,20],['wayfin',-79.6,346.4,20],['bin',-72.2,362.4,0],['cbench',-92.6,360,90],['roundpot',-93.8,353.4,0],['roundpot',-93.6,344.8,0],['cbench',-93.4,349,90],['roundpot',-93.4,331,0],['cbench',-93.2,326,90],['roundpot',-93,318,0],['aframe',-92.4,338.6,80],['bin',-91.8,311.6,0],['seatlong',-68.6,303.6,64],['seatlong',-72.4,303.2,60],['seatlong',-76.4,303.4,66],['seatlong',-80.6,303.6,61],['bollard',-90,300.2,0],['bollard',-87.8,300.2,0],['bollard',-85.6,300.3,0]])k==='roundpot'?bedDown(k,x,n,d,{p:-9}):setDown(k,x,n,d,{p:-9});
for(let i=0;i<13;i++){const n=468+i*4.9;(i%3===1?setDown('cbench',-92.4,n,90,{p:-9}):bedDown(i%3?'corten':'roundpot',-92.5,n,90,{p:-9}))}
street(/^(Exhibition Way|Weaver Walk|Humphry Repton Lane|Harbutt Road|Hudson Walk|Wellers Way)$/,['hoops','seat','pot','cabs','covers','wheel','bolls','plant','hire','moped','covers'],{st:10,off:.95});
atWalls(-150,440,-86,470,['wheel','cabs','hoops','pot'],{st:9});atWalls(-128,528,-88,548,['hoops','cabs','bin','wheel','covers'],{st:6});
/* --- 4. Rutherford Way: parking bays and trees on the west, planted strip and trees at the foot of the red-brown blocks on the east --- */
kerbBed(72.6,392,72.2,448,1.5);kerbBed(74.4,300,73.6,366,1.5);street(/^Rutherford Way$/,['seat','hoops','covers','cabs','bin','sign','hyd','bolls','covers','moped'],{st:8.5});
parkAlong(/^Rutherford Way$/,-1,6.1,(x,n)=>n>305&&n<452,.24);atWalls(24,366,62,384,['euro','cabs','hoops','wheel','cbench','pot','vent'],{st:5});atWalls(20,556,60,612,['euro','cabs','hoops','wheel','cbench','pot','vent'],{st:6});
for(const[k,x,n,d]of[['roundpot',30,373.6,0],['cbench',34,373.8,0],['roundpot',38,374,0],['hoopb1',43,374,90],['hoopb4',44,374,90],['hoopb6',45,374.1,90],['hoop',46,374,90],['seatplanter',50.5,373.4,0],['bin',26.8,373.6,0],['cbench',18.4,374,90],['wayfin',14.2,372.6,40],['seatplanter',24.2,415.2,90],['cbench',26.4,410.4,0],['cbench',26.4,420.2,180],['roundpot',23.4,404.4,0]])/planter|pot/.test(k)?bedDown(k,x,n,d,{p:.1}):setDown(k,x,n,d,{p:.1});
/* --- 5. Union Park north half and the walks round Quintain Living's eastern blocks: Marley Street, Allegro Walk, Tippatone Walk, Marshalls Walk --- */
street(/^(Marley Street|Allegro Walk|Tippatone Walk|Marshalls Walk|Alto Mews|Atlantic Crescent|Pacific Crescent)$/,['seat','hoops','pot','wheel','covers','bolls','cabs','bin','seat'],{st:9,off:.9});
for(const[k,x,n,d]of[['cbench',151,372.4,8],['cbench',172.6,384.4,-6],['cbench',196.4,372.6,50],['bin',163.6,383.8,0],['noticeb',148.4,392,90],['cbench',148.8,404.6,90],['cbench',149.0,425.4,90],['bin',148.6,414.8,0],['cbench',149.4,349.6,85],['cbench',156.4,330.6,55],['bin',152.6,338.4,0],['logseat',163,345,20],['logseat',188.4,360.6,70],['boulder',176.4,347.8,0],['logseat',177.4,349.6,100],['boulder',201.6,340.8,30],['cbench',213.4,333.6,-30],['noticeb',208.8,372.2,40],['logseat',171.6,361.4,130],['logseat',184.6,340.4,10],['boulder',190,350.8,60],['goal',178,356,20],['goal',170.2,372.6,200],['seatblock',160.2,318.4,0],['seatblock',161.8,317.2,30],['seatblock',158.6,316.8,60],['cbench',136.8,310.4,30],['cbench',122.6,313.6,30],['handrail',118.2,309.6,30],['sleeperbed',151.4,440.6,80],['sleeperbed',151.6,436.4,82],['sleeperbed',151.8,432.2,78],['wbutt',149.6,443.6,0],['wcan',150,438.4,40],['shed1',153.6,446.6,-50],['hosereel',149.4,430,90],['compost',153.6,429.2,0]])k==='sleeperbed'?bedDown(k,x,n,d,{p:.1}):setDown(k,x,n,d,{p:.1});
/* --- 6. Quintain Living south of Engineers Way: Landsby, Ferrum, Luna, Solar, Alto, Canada Gardens walks --- */
for(const[k,x,n,d]of[['cbench',44.6,286.2,0],['roundpot',49,285.8,0],['roundpot',58,286.4,0],['cbench',62.4,286.6,0],['handrail',66.4,283.4,-20],['handrail',69.0,282.4,-20],['roundpot',107.6,246.2,0],['cbench',156.6,182.6,55],['roundpot',153,190.4,0],['bin',160.2,178.8,0],['cbench',150.8,196.2,55],['cbench',131.4,224.8,50],['bin',128.4,228.6,0],['cbench',204.6,136.2,0],['roundpot',200,136.4,0],['roundpot',214.6,136,0],['cbench',245.6,136,0],['roundpot',251.4,136.2,0],['roundpot',257.6,136,0],['cbench',263.6,136.2,0],['bin',209.8,136.2,0],['hoopb0',221,136.4,90],['hoopb3',222,136.4,90],['hoopb5',223,136.5,90],['hoop',224,136.4,90]])k==='roundpot'?bedDown(k,x,n,d,{p:.1}):setDown(k,x,n,d,{p:.1});
atWalls(20,150,60,212,['pot','cbench','covers','cabs'],{st:7});atWalls(186,196,192,262,['cbench','pot','hoops'],{st:9});
/* --- 7. Arena Square and all four sides of OVO Arena --- */
{const E=[['barrier',-160.8],['barrier',-163.4]];// east front: a stack of queue barriers at the far end, the paving before the doors empty (p006)
 for(let i=0;i<5;i++)setDown('barrier',-156.4,250+i*2.35,90,{p:-9,r:-9,g:.4,f:.2});
 for(const[k,x,n,d]of[['wayfin',-148.6,246.6,30],['cbench',-118.6,206.8,50],['cbench',-114.6,212.4,50],['cbench',-109.8,218.8,50],['bin',-112.2,215.4,0],['wayfin',-104.4,232.2,-40],['cctv',-151.2,199.6,0],['cctv',-100.6,262.6,90],['pillar',-150.4,196.6,90],['roundpot',-128.8,200.8,0],['roundpot',-124.6,205.8,0],['cbench',-146.4,199.2,-52],['roundpot',-140.8,203.2,0],['bin',-144.4,196.8,0]])k==='roundpot'?bedDown(k,x,n,d,{p:-9,r:.2}):setDown(k,x,n,d,{p:-9,r:.2});
 /* the kerb of Engineers Way (p142, April 2026): between each two columns slatted concrete seats set square to the kerb and a steel bed of rosemary and ivy; south of it the square is bare */
 {const dice=_ns;for(const x of[-139,-125,-111,-97]){for(const u of[2.7,5.3,11.4])setDown('cbench',x+u,277.2,90,{p:-9,r:.3});bedDown('corten',x+8.4,277.2,0,{p:-9,r:.3,K:[12,15,4]})}_ns=dice}
 // service lane between the Arena and the low block with the roof garden: what stands under its canopy and at its mouths (aerial)
 for(const[k,x,n,d]of[['gascage',-296.4,252.4,90],['genset',-292.4,254.4,90],['euro0',-296.6,199.6,90],['euro1',-296.6,197.8,92],['euro3',-296.4,256.4,88],['barrier',-291.2,234.4,90],['barrier',-291.2,231.8,90],['cabledrum',-292.0,238.0,0],['forklift',-294.4,226.4,88],['barm',-293.6,190.4,0],['stillage',-292.2,216.4,90],['stillage',-292.2,218.2,90],['palletst',-292.4,212.2,0]])setDown(k,x,n,d,{p:-9,r:.1,f:.3,g:.5});
 atWalls(-290,184,-170,204,['cabs','euro','palletst','gascage','covers','bin','wheel'],{st:8,p:-9});atWalls(-290,262,-170,280,['cabs','hoops','pot','covers','bin','seat'],{st:9,p:-9});}
street(/^(Lakeside Way|Royal Route|Arena Mews)$/,['cabs','seat','covers','hoops','bin','bolls','sign','hyd','covers','pot'],{st:10,in:(x,n)=>n>92&&n<310});
kerbBed(-262,270.6,-206,271,1.4,{z:1.1});
// alley between the two blocks west of the boulevard (aerial x -272 to -260, n 100 to 172): bin store, plant, cycle shelter
for(const[k,x,n,d]of[['binstore',-266,166,90],['shelterb',-264.4,156.4,-90],['shelterb',-264.6,150.8,-90],['euro0',-269.6,160,-90],['euro2',-269.4,158.2,-90],['vent',-266.4,142.6,90],['substn',-266.6,134.6,90],['cowl',-269.2,128.8,0],['cowl',-268.0,128.6,0],['gascage',-263.6,126.4,90],['pillar',-270,122.8,-90],['wheelie0',-263.4,119.6,90],['wheelie2',-263.4,118.8,88],['palletst',-268,116.4,8],['bin',-262.8,112.4,0],['cbench',-268.4,109.6,0]])setDown(k,x,n,d,{p:-9,r:.4,f:.4});
const BLVN=n=>n>2&&n<108;street(/^Wembley Park Boulevard$/,['seat','hoops','pot','cabs','covers','bin','hire','plant','moped','covers'],{st:11,off:1.4,in:(x,n)=>!BLVN(n)});
/* along the Outlet everything stands outside the pale bands: the roadway between them is clear (photograph of June 2019) */
['seat','bin','hoops','seat','pot','cabs','plant','seat','bin','hoops','seat','hire','pot','seat','cabs','bin','seat','plant','hoops','seat'].forEach((k,i)=>{const s=7+i*5.6,e=i&1?1:-1,d=4.15*e,x=-281.97+.606*s+.795*d,n=6+.795*s-.606*d;if(BLVN(n)&&!NER.in(x,n))group(k,x,n,Math.atan2(.795,.606)+(e<0?0:Math.PI),{r:.32,p:-9})});
/* --- 8. Quintain Living west: The Robinson, Repton Gardens, Beton, Alameda and the Civic Centre's flanks (aerial x -300 to -130, n 290 to 470) --- */
// At Olympic Way, two measured rows in 12 replace generic kerb furniture.
street(/^(Palace Arts Way|Engineers Way)$/,['hoops','cabs','covers','bin','seat','sign','bolls','hyd','covers','hire','plant'],{st:11,in:(x,n)=>n<281||n>300||x< -31||x>12});
for(const[k,x,n,d]of[['seatplanter',-262.4,440.4,-40],['cbench',-258,436.4,-40],['roundpot',-255.6,441.4,0],['roundpot',-264.6,433.8,0],['cbench',-251.2,443.8,50],['bin',-259.8,444.6,0],['picnic',-257.4,431.2,20],['cbench',-267,390.8,2],['roundpot',-271.2,391,0],['roundpot',-263.2,391,0],['cbench',-259.6,391,0],['bin',-255.4,391.2,0],['hoopb1',-276,391,90],['hoopb3',-277,391,90],['hoopb7',-278,391,90],['hoop',-279,391,90],['seatplanter',-262.2,405.8,90],['cbench',-259.2,399.6,90],['roundpot',-261,412.6,0],['noticeb',-257.6,416.6,90],['cbench',-168.4,398.6,60],['cbench',-164.8,430.6,-35],['bin',-160.2,414.4,0],['logseat',-155.4,420.6,30],['boulder',-149.4,415,0],['cbench',-176.2,384.6,0],['cbench',-158.6,384.4,0],['cbench',-141.2,384.2,0],['roundpot',-168.6,384.6,0],['roundpot',-150.4,384.4,0],['roundpot',-133.6,384.2,0],['bin',-146.2,384.4,0],['hoopb2',-128,384.2,90],['hoopb6',-127,384.2,90],['cbench',-109.6,378.6,0],['roundpot',-104.8,378.8,0],['roundpot',-114.4,378.6,0]])/planter|pot/.test(k)?bedDown(k,x,n,d,{p:.1}):setDown(k,x,n,d,{p:.1});
// Paul Daisley Garden and the lawns west of it: benches on the path edges, bins, clipped hedging, stones (aerial)
for(const[k,x,n,d]of[['bench',-216.4,352,90],['bench',-216.4,342,90],['bench',-208.6,347,-90],['bench',-208.6,337,-90],['bench',-216.4,322,90],['bench',-208.6,312,-90],['bin',-216.2,332,0],['noticeb',-219.6,361.6,0],['bench',-292.6,352.6,160],['bench',-279.4,345.8,-120],['bench',-300.6,331.8,60],['bin',-287.4,354.6,0],['picnic',-291.4,336.6,20],['picnic',-284.6,331.4,70],['logseat',-296.4,323.4,20],['boulder',-303.6,340.6,0],['kidslide',-281.2,322.2,40],['goal',-307.4,318.6,80],['picnic',-315.6,325.2,130],['bench',-318.8,339.4,90],['noticeb',-277.4,358.8,0],['bin',-321.6,350.8,0],['hoopb0',-271.6,362.4,90],['hoopb4',-272.6,362.4,90],['binstore',-268.6,345.4,90],['euro3',-268.2,338.8,90],['euro0',-268.4,336.8,92],['shelterb',-267.6,328.8,90],['vent',-268.2,319.4,90],['wheelie1',-268.4,313.4,90],['wheelie0',-268.5,312.6,92],['cbench',-268.2,306.6,90]])setDown(k,x,n,d,{p:.1,f:.4});
/* grasses in the two planters at the foot of the Spanish Steps */
for(const[t,w]of SPAN.G)for(let i=0;i<22;i++){const p=SPAN.P(t-.55+(i%4)*.37,w-.65+(i*.618%1)*1.3);TUFT.push([p[0],p[1],i%3?1:0,.5+(i*.37%1)*.3,SPAN.Y(t-.55+(i%4)*.37)])}
