/* ---------- the lane to the Outlet: the painted walls, the yard gate, steel planters with ivy, bollards, the railing and benches at its far end ----------
   The mural of p008 in my own simple version: its colours, patterns and kinds of figure, newly arranged, without faces and without the painter's name. */
{const n0=_ns,s0=_s,{C,S,E,lv}=LANE,W_=KM('#ffffff','print'),Q_=(g,w,h)=>{const o={g,w,h};
  o.pg=(c,...p)=>{g.beginPath();for(let i=0;i<p.length;i+=2)g[i?'lineTo':'moveTo'](p[i],p[i+1]);g.closePath();g.fillStyle=c;g.fill()};
  // patterns: a small tile, repeated
  o.pt=(k,a,b,s=16)=>{const[c,q]=canv(s,s);q.fillStyle=a;q.fillRect(0,0,s,s);q.fillStyle=b;if(k==='dot'){q.beginPath();q.arc(s/2,s/2,s*.28,0,7);q.fill()}else if(k==='dia'){q.beginPath();q.moveTo(s/2,0);q.lineTo(s,s/2);q.lineTo(s/2,s);q.lineTo(0,s/2);q.fill()}else if(k==='h')q.fillRect(0,0,s,s*.45);else if(k==='v')q.fillRect(0,0,s*.45,s);else if(k==='chk'){q.fillRect(0,0,s/2,s/2);q.fillRect(s/2,s/2,s/2,s/2)}else if(k==='tri'){q.beginPath();q.moveTo(0,0);q.lineTo(s,0);q.lineTo(0,s);q.fill()}else if(k==='grid'){q.fillRect(0,0,s,1.4);q.fillRect(0,0,1.4,s)}return g.createPattern(c,'repeat')};
  o.box=(c,x,y,a,b)=>{g.fillStyle=c;g.fillRect(x,y,a,b)};
  o.ln=(c,l,...p)=>{g.strokeStyle=c;g.lineWidth=l;g.lineCap=g.lineJoin='round';g.beginPath();for(let i=0;i<p.length;i+=2)g[i?'lineTo':'moveTo'](p[i],p[i+1]);g.stroke()};
  o.limb=(c,l,...p)=>{o.ln('#16181c',l+3,...p);o.ln(c,l,...p)};
  o.oval=(c,x,y,a,b,r=0)=>{g.beginPath();g.ellipse(x,y,a,b,r,0,7);g.fillStyle=c;g.fill();g.strokeStyle='#16181c';g.lineWidth=2;g.stroke()};
  o.cloud=(x,y,s)=>{g.beginPath();for(const[a,b,r]of[[-1,.1,.5],[-.35,-.2,.6],[.4,-.05,.55],[1,.15,.42],[0,.3,.6]]){g.moveTo(x+a*s+r*s,y+b*s);g.arc(x+a*s,y+b*s,r*s,0,7)}g.strokeStyle='#17242c';g.lineWidth=3;g.stroke();g.fillStyle=o.pt('dot','#69b3b0','#d8efe9',Math.max(7,s*.36));g.fill()};
  o.star=(x,y,r,c='#c3cf3a')=>{g.beginPath();for(let i=0;i<24;i++){const a=i*Math.PI/12,q=i%2?r*.42:r*(i%4?.8:1);g[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath();g.fillStyle=c;g.fill()};
  o.bird=(x,y,s,a=0)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);o.pg('#15181d',-1,0,-.3,-.18,-.15,-.9,.25,-.2,.9,-.35,.5,.05,1.05,.5,.35,.3,-.1,.75,-.25,.22);g.restore()};
  return o},
 street=PRINT.add('ldoA',868,428,(g,w,h)=>{const o=Q_(g,w,h),{pg,pt,box,ln,limb,oval}=o;box('#2f8a2b',0,0,w,h);
  box(pt('dia','#1b2c5c','#2d6fb0',54),0,0,540,150);box('#93b23b',0,128,190,90);box(pt('dia','#8c1f6c','#5e2478',34),0,180,176,84);box(pt('v','#e9f1f6','#3f8fc6',9),0,263,172,105);box(pt('dia','#c99a2c','#e3bd4e',15),330,62,126,96);
  box(pt('h','#e9f1f6','#3f8fc6',10),330,263,198,100);box(pt('dot','#3f8ed0','#2463a8',15),446,70,92,193);pg('#c9542c',176,150,250,150,250,263,176,263);box('#4b9a3a',250,150,82,113);box(pt('dia','#33a0cf','#2f97c6',30),173,263,148,165);
  // the end: dark blue tiles, bare wall
  box(pt('grid','#1c2741','#485675',11),538,0,206,206);box('#cfcfcb',744,0,124,206);
  o.cloud(48,40,34);o.cloud(30,150,24);o.cloud(505,110,28);o.cloud(490,208,30);o.star(214,92,58);o.star(478,46,44);o.star(560,232,48);
  // a purple flag, one figure sitting, one leaning on the wall, a cat walking below
  pg(pt('dia','#4a2a80','#7a4aa8',16),60,150,120,96,164,82,178,150,122,176,96,168);ln('#1b1d22',5,164,76,196,190);
  limb(pt('chk','#6f7a2a','#4d5820',12),44,300,232,236,176,206,248);limb(pt('dia','#cf4a24','#e67a3c',16),30,214,128,250,160,312,150);limb('#e0b32a',13,214,122,208,74);oval('#5a3b8c',286,104,25,30);oval('#3f9a5a',290,118,17,25);limb('#e7edf2',15,196,252,164,264);
  limb(pt('dot','#5a2a86','#2f5fb4',13),58,388,140,392,214);limb(pt('dot','#5a2a86','#2f5fb4',13),20,366,130,346,232);limb('#c22c5e',14,410,128,436,66);oval('#7fd0d8',382,86,17,26);oval(pt('chk','#eef4f4','#58a7a6',7),380,68,20,15);limb(pt('dot','#1f3f9c','#3f6fd0',8),30,398,246,432,300,462,340);limb('#c22c5e',15,464,342,482,364);limb('#d8762c',14,480,372,506,376);
  limb(pt('dia','#a9713c','#7e4d25',9),30,74,324,128,320);limb('#a9713c',9,70,330,62,366);limb('#a9713c',9,88,334,92,366);limb('#a9713c',9,122,332,118,366);limb('#a9713c',9,134,326,146,364);limb('#a9713c',8,58,318,38,292,32,268);oval('#c22c5e',146,304,13,13);pg('#c22c5e',136,296,138,282,146,293);pg('#c22c5e',148,293,156,282,157,298);
  o.bird(96,96,30,-.3);o.bird(262,60,28,.2);o.bird(120,214,24,.5);o.bird(430,170,34,-1.1);o.bird(512,40,26);o.bird(560,232,30,.7);
  // foot of the wall and the second pair of doors
  box('#2f8a2b',538,263,330,165);box('#2f8a2b',0,368,172,60);box('#2f8a2b',330,364,210,64);box('#2b9fd0',173,264,148,122);box('#2f8a2b',173,386,148,42);ln('#14304a',2,247,264,247,428);ln('#1c5a1d',2,614,264,614,428);for(let i=0;i<30;i++)for(let j=0;j<4;j++){const x=12+i*29,y=378+j*14;if(!(x>168&&x<326))box('rgba(120,116,34,.35)',x+j%2*14,y,5,5)}box('#30363a',0,h-14,w,14)}),
 along=PRINT.add('ldoB',1320,363,(g,w,h)=>{const o=Q_(g,w,h),{pg,pt,box,ln,limb,oval}=o,P=[['h','#e9f1f6','#d2443c',10],['dia','#d8a52c','#2f9f97',26],['v','#efe6dc','#c13f72',9],['chk','#2f6fb4','#5fb0dc',18],['tri','#d9622c','#e9b23c',22],['dot','#4b9a3a','#b9cf3c',14],['dia','#7a2f86','#b04a9c',22],['h','#2f97c6','#e9f1f6',9],['tri','#c93a30','#d99a34',26],['v','#5fb6b4','#e6f2ee',10]];
  // tall leaning fields of pattern, warm above and cool below, then a row of striding figures in patterned clothes
  for(let i=0;i<14;i++){const x=i*98-20,q=P[i*7%10],r=P[(i*3+4)%10];pg(pt(...q),x,0,x+112,0,x+92,170,x-14,170);pg(pt(...r),x-14,160,x+92,160,x+104,300,x-4,300)}
  for(const[x,y,s]of[[90,40,24],[300,60,28],[520,34,26],[720,70,30],[940,44,30],[1140,64,34],[1280,150,26]])o.cloud(x,y,s);for(const[x,y,r]of[[200,120,44],[610,96,52],[860,220,40],[1240,226,56]])o.star(x,y,r);
  const SK=['#d9b02c','#63b9c4','#3f9a5a','#c22c5e','#8a5a34','#d8762c'];for(let i=0;i<11;i++){const x=70+i*112+(i%3)*9,y=74+(i%4)*9,a=pt(...P[(i*3+1)%10]),b=pt(...P[(i*7+5)%10]),s=SK[i%6],k=i%2?1:-1;limb(b,24,x,y+92,x+k*26,y+146,x+k*20,y+196);limb(b,24,x,y+92,x-k*22,y+142,x-k*40,y+190);limb(a,44,x,y+36,x,y+86);limb(a,15,x,y+32,x+k*42,y+54+(i%3)*8,x+k*(60+i%3*8),y+18);limb(a,15,x,y+32,x-k*34,y+66,x-k*22,y+96);oval(s,x+2*k,y,14,19);oval(['#1d1f26','#5a3b8c','#e9e4d6'][i%3],x,y-11,16,11);limb('#e7edf2',9,x+k*20,y+198,x+k*36,y+202);limb('#e7edf2',9,x-k*40,y+192,x-k*28,y+198)}
  // a white lattice arch sweeping down
  {const A=t=>[800+t*330,150+180*t*t],B=t=>[790+t*330,186+190*t*t];for(let i=0;i<12;i++){const a=A(i/12),b=B(i/12),c=A((i+1)/12),d=B((i+1)/12);for(const[p,q]of[[a,c],[b,d],[a,d],[b,c],[a,b]])ln('#f3f4f2',4,...p,...q)}}
  for(const[x,y,s,a]of[[160,60,24,.2],[430,120,26,-.5],[660,40,24,.4],[1010,54,30,-.2],[1180,130,24,.6]])o.bird(x,y,s,a);box('#2f8a2b',0,272,w,91)}),
 on=(a,b,off,y0,y1,uv,m)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L,un=(b[1]-a[1])/L,P=(t,y)=>[lerp(a[0],b[0],t)+un*off,y,-(lerp(a[1],b[1],t)-ux*off)];for(let i=0;i<m;i++)SP.quad(P(i/m,y0),P((i+1)/m,y0),P((i+1)/m,y1),P(i/m,y1),W_,[uv[0]+uv[2]*i/m,uv[1],uv[2]/m,uv[3]])};
 on(C,S,.025,13.1,18.45,street,2);on(E,C,.025,12.4,18.45,along,4);
 // the gate of the service yard: upright slats in a dark frame, two leaves
 {const a=[-373.6,78.3],b=[-376.2,68.3],L=Math.hypot(b[0]-a[0],b[1]-a[1]),f=kFrame((a[0]+b[0])/2,(a[1]+b[1])/2,Math.atan2(b[1]-a[1],b[0]-a[0]),13.2),DK_=KM('#23272a','paint'),SL=KM('#4a3a33','paint');for(const u of[-L/2,0,L/2])f.box(u,0,-.2,.16,.16,3.85,DK_);for(const h of[.12,1.8,3.5])f.box(0,0,h,L,.07,.12,DK_);const m=Math.round(L/.2);for(let i=0;i<m;i++)f.box(-L/2+(i+.5)*L/m,0,.12,.09,.03,3.4,SL);SOLQ.push([...a,...b,.12])}
 // brushed steel boxes with ivy hanging over the rim, bollards at the kerb
 {const ST=KM('#a4a8a9','steel'),SO=KM('#3d3126','soil');for(const[x,n,r]of[[-376.4,91,.06],[-377.2,93.3,.02]]){const y=hP(x,n),f=kFrame(x,n,r,y);f.bev(0,0,0,1.3,1.3,.92,ST,0,.02);f.box(0,0,.90,1.2,1.2,.05,SO);PLOB.push([x,n,.85]);for(let i=0;i<9;i++){const a=i*.7,q=i?.42:0;BUSH.push([x+Math.cos(a)*q,n+Math.sin(a)*q,.55,.26,y+.88,1])}for(let i=0;i<12;i++){const a=i*.5236;BUSH.push([x+Math.cos(a)*.64,n+Math.sin(a)*.64,.36,.42,y+.56-(i%3)*.09,1])}}
  for(const[x,n]of[[-377.7,90.1],[-377.9,89],[-377.9,87.7],[-377.6,86.3]])setDown('bollard',x,n,0,{p:-9,r:-9,any:1,g:.3})}
 // the far end of the lane: a glass railing over the street below, two dark benches in front of it; a white line in the paving
 {const DK_=KM('#2b2f31','paint'),GL=KM('#9fb4b4','glass'),P=[[-356.2,92.8],[-356.2,97.9]],y=lv(-356);for(const[a,b]of[[P[0],P[1]]]){const L=Math.hypot(b[0]-a[0],b[1]-a[1]),f=kFrame((a[0]+b[0])/2,(a[1]+b[1])/2,Math.atan2(b[1]-a[1],b[0]-a[0]),y);f.box(0,0,1.06,L,.07,.05,DK_);for(let i=0;i<=3;i++)f.box(-L/2+i*L/3,0,-.3,.05,.05,1.38,DK_);f.box(0,0,.1,L,.012,.92,GL);SOLQ.push([...a,...b,.08])}
  for(const n of[94.1,96.6]){const f=kFrame(-357,n,Math.PI/2,lv(-357));f.box(0,0,.40,2,.46,.07,DK_);for(const u of[-.8,.8])f.box(u,0,0,.08,.42,.40,DK_);PLOB.push([-357,n-.6,.32],[-357,n+.6,.32])}
  for(let x=-376;x<-357;x+=2)SP.quad([x,hP(x,95.6)+.02,-95.55],[x+2,hP(x+2,95.6)+.02,-95.55],[x+2,hP(x+2,95.6)+.02,-95.65],[x,hP(x,95.6)+.02,-95.65],KM('#d9d9d4','paint'))}
 _ns=n0;_s=s0}
