/* ---------- shopfronts: every mapped shop gets a real unit with its own sign, window, door and lit interior ---------- */
await tick('Opening the shops…');
{const SH=window.WSHOPS,ICO=SH.icons;
await Promise.all(SH.fonts.map(async([n,w,d])=>{try{const f=new FontFace(n,`url(data:font/woff2;base64,${d})`,{weight:String(w)});await f.load();document.fonts.add(f)}catch(e){}}));
/* --- signs, drawn here: rows of lettering, vector marks and shapes. Each brand has a wide sign (w) and a square mark (q) --- */
const FN={anton:'400 $px Anton',jost:'500 $px WJost',jostb:'700 $px WJost',serif:'700 $px WPlayfair',script:'400 $px WPacifico',round:'600 $px WFredoka',mark:'400 $px WMarker',osw:'600 $px WOswald',black:'400 $px WArchivo',mont:'600 $px WMontserrat',montb:'800 $px WMontserrat',didot:'500 $px WBodoni',slab:'400 $px WAlfa',brush:'400 $px WKaushan',hel:'700 $px Helvetica Neue,Helvetica,Arial',helr:'500 $px Helvetica Neue,Helvetica,Arial'};
const T=(t,f,c,o={})=>({t,f,c,...o}),I=(p,c,o={})=>({p,c,...o}),X=(w,d)=>({d,w}),SP=w=>({w,d(){}});
const p2={};const ic=(g,n,x,y,s,c)=>{g.save();g.translate(x,y);g.scale(s/24,s/24);g.fillStyle=c;g.fill(p2[n]||(p2[n]=new Path2D(ICO[n])));g.restore()};
const mg=canv(8,8)[1];
// each item: k = height share, y = vertical shift, sk = slant, ls = letter spacing
const fit=(it,h)=>{if(it.d)return it.w*h;if(it.p)return h*(it.k||1);const s=h*(it.k||.86);mg.font=FN[it.f].replace('$',s);mg.letterSpacing=(it.ls||0)*s+'px';return mg.measureText(it.t).width+(it.sk?s*.16:0)};
function row(g,L,x,y,h){for(const it of L){const w=fit(it,h);if(it.d){g.save();g.translate(x,y);it.d(g,h,w);g.restore()}else if(it.p)ic(g,it.p,x,y+h*(.5-(it.k||1)/2)+(it.y||0)*h,h*(it.k||1),it.c);else{const s=h*(it.k||.86);g.save();g.font=FN[it.f].replace('$',s);g.letterSpacing=(it.ls||0)*s+'px';g.textBaseline='alphabetic';g.textAlign='left';const m=g.measureText('H'),cap=m.actualBoundingBoxAscent;g.translate(x,y+h/2+cap/2+(it.y||0)*h);if(it.sk)g.transform(1,0,-.2,1,s*.05,0);if(it.st){g.lineJoin='round';g.lineWidth=s*it.sw;g.strokeStyle=it.st;g.strokeText(it.t,0,0)}g.fillStyle=it.c;g.fillText(it.t,0,0);g.restore()}x+=w}}
const wid=(L,h)=>L.reduce((s,i)=>s+fit(i,h),0);
const ell=(g,x,y,a,b,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()},box=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},pl=(g,c,...p)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<p.length;i+=2)g[i?'lineTo':'moveTo'](p[i],p[i+1]);g.fill()},rr=(g,x,y,w,h,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()},star=(g,x,y,r,c,k=.4,n=5,a=-1.5708)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<n*2;i++){const q=i&1?r*k:r,t=a+i*Math.PI/n;g.lineTo(x+Math.cos(t)*q,y+Math.sin(t)*q)}g.fill()};
const txt=(g,t,f,s,x,y,c,al='center',mx)=>{g.font=FN[f].replace('$',s);g.textAlign=al;g.textBaseline='middle';g.fillStyle=c;g.fillText(t,x,y,mx)};
// marks that are drawn as shapes
const mk={
 lidl:(g,h)=>{rr(g,0,0,h,h,h*.02,'#0050aa');ell(g,h/2,h/2,h*.45,h*.45,'#e60a14');ell(g,h/2,h/2,h*.405,h*.405,'#fff000');g.save();g.translate(h/2,h*.54);g.rotate(-.05);txt(g,'L',"black",h*.36,-h*.23,0,'#0050aa');txt(g,'i',"black",h*.36,-h*.06,-h*.02,'#e60a14');txt(g,'dl',"black",h*.36,h*.13,0,'#0050aa');g.restore()},
 greggs:(g,h)=>{for(const[i,j]of[[0,0],[1,0],[0,1],[1,1]])rr(g,h*(.08+i*.44),h*(.08+j*.44),h*.38,h*.38,h*.02,'#f7a600')},
 coop:(g,h,c='#00b1e7')=>{g.strokeStyle=c;g.lineWidth=h*.125;const r=h*.145;for(const[a,b]of[[.27,.29],[.68,.29],[.27,.70],[.68,.70]]){g.beginPath();if(a<.5&&b<.5)g.arc(h*a,h*b,r,.9,5.4);else g.arc(h*a,h*b,r,0,7);g.stroke()}box(g,h*.475,h*.70,h*.125,h*.29,c);g.lineWidth=h*.10;g.beginPath();g.moveTo(h*.27,h*.43);g.lineTo(h*.27,h*.56);g.moveTo(h*.68,h*.43);g.lineTo(h*.68,h*.56);g.moveTo(h*.41,h*.29);g.lineTo(h*.55,h*.29);g.moveTo(h*.41,h*.70);g.lineTo(h*.55,h*.70);g.stroke()},
 swoosh:(g,h,w,c='#fff')=>ic(g,'nike',0,h*-.0,h,c),
 bean:(g,h,c='#fff')=>{for(let i=0;i<3;i++){g.save();g.translate(h*.5,h*.52);g.rotate(i*2.094+.3);g.translate(0,-h*.2);ell(g,0,0,h*.13,h*.19,c);g.strokeStyle='#6c1c34';g.lineWidth=h*.03;g.beginPath();g.moveTo(-h*.03,-h*.18);g.quadraticCurveTo(h*.06,0,-h*.03,h*.18);g.stroke();g.restore()}g.strokeStyle=c;g.lineWidth=h*.045;g.beginPath();g.arc(h/2,h/2,h*.46,0,7);g.stroke()},
 rooster:(g,h,c='#fff')=>{g.save();g.scale(h/100,h/100);g.fillStyle=c;g.beginPath();g.moveTo(30,30);g.quadraticCurveTo(26,20,36,16);g.quadraticCurveTo(46,12,50,24);g.quadraticCurveTo(52,44,64,44);g.quadraticCurveTo(80,42,82,18);g.quadraticCurveTo(98,34,90,54);g.quadraticCurveTo(82,74,58,76);g.lineTo(58,90);g.lineTo(66,94);g.lineTo(50,94);g.lineTo(52,76);g.quadraticCurveTo(32,70,33,40);g.lineTo(20,35);g.closePath();g.fill();ell(g,34,10,5,7,'#e2231a');ell(g,42,8,5,7,'#e2231a');ell(g,30,44,4,7,'#e2231a');ell(g,60,56,8,7,'#e2231a');ell(g,38,23,2.4,2.4,'#111');g.restore()},
 pizza:(g,h,c='#fff')=>{g.strokeStyle=c;g.lineWidth=h*.03;for(const r of[.47,.36]){g.beginPath();g.arc(h/2,h/2,h*r,0,7);g.stroke()}for(let i=0;i<20;i++){const a=i*.3142;g.beginPath();g.moveTo(h/2+Math.cos(a)*h*.36,h/2+Math.sin(a)*h*.36);g.lineTo(h/2+Math.cos(a+.16)*h*.47,h/2+Math.sin(a+.16)*h*.47);g.stroke()}txt(g,'Pizza','brush',h*.24,h/2,h*.40,c);txt(g,'Express','brush',h*.20,h/2,h*.60,c)},
 pretstar:(g,h,c='#fff')=>star(g,h*.4,h*.52,h*.34,c),
 lev:(g,h)=>{g.fillStyle='#c41230';g.beginPath();g.moveTo(0,h*.04);g.lineTo(h*2.3,h*.04);g.lineTo(h*2.3,h*.60);g.quadraticCurveTo(h*1.75,h*.62,h*1.15,h*.98);g.quadraticCurveTo(h*.55,h*.62,0,h*.60);g.fill();txt(g,"Levi's",'slab',h*.5,h*1.15,h*.37,'#fff')},
 tnf:(g,h,c='#fff')=>{g.strokeStyle=c;g.lineWidth=h*.17;for(let i=0;i<3;i++){g.beginPath();g.arc(h*.08,h*.94,h*(.80-i*.27),-Math.PI/2,0);g.stroke()}},
 tommy:(g,h)=>{box(g,0,h*.18,h*1.1,h*.64,'#0a2a5c');box(g,0,h*.30,h*.55,h*.40,'#fff');box(g,h*.55,h*.30,h*.55,h*.40,'#d2122e')},
 guess:(g,h)=>{pl(g,'#e4002b',0,h*.08,h*1.05,h*.08,h*.525,h*.98);txt(g,'GUESS','jostb',h*.2,h*.525,h*.27,'#fff');txt(g,'?','jostb',h*.3,h*.525,h*.56,'#fff')},
 spec:(g,h)=>{ell(g,h*.56,h*.5,h*.54,h*.36,'#00853f');ell(g,h*1.34,h*.5,h*.54,h*.36,'#00853f');txt(g,'Spec','hel',h*.36,h*.60,h*.52,'#fff');txt(g,'savers','hel',h*.31,h*1.40,h*.53,'#fff')},
 conv:(g,h,c='#fff')=>{pl(g,c,h*.02,h*.12,h*.27,h*.12,h*.62,h*.5,h*.27,h*.88,h*.02,h*.88,h*.36,h*.5);star(g,h*.78,h*.5,h*.22,c)},
 vans:(g,h,c='#fff')=>{pl(g,c,0,h*.12,h*.26,h*.12,h*.50,h*.70,h*.62,h*.30,h*2.5,h*.30,h*2.5,h*.12,h*.47,h*.12,h*.47,h*.12,h*.40,h*.30,h*.40,h*.30);pl(g,c,0,h*.12,h*.24,h*.12,h*.50,h*.70,h*.68,h*.26,h*.90,h*.26,h*.58,h*.98,h*.38,h*.98);txt(g,'ANS','black',h*.62,h*1.68,h*.68,c)},
 skech:(g,h,c='#fff')=>{g.save();g.transform(1,0,-.2,1,h*.2,0);g.strokeStyle=c;g.lineWidth=h*.16;g.beginPath();g.moveTo(h*.75,h*.16);g.lineTo(h*.32,h*.16);g.quadraticCurveTo(h*.1,h*.33,h*.32,h*.49);g.lineTo(h*.55,h*.49);g.quadraticCurveTo(h*.82,h*.66,h*.55,h*.84);g.lineTo(h*.08,h*.84);g.stroke();g.restore()},
 asics:(g,h,c='#fff')=>{g.strokeStyle=c;g.lineWidth=h*.1;g.beginPath();for(let t=0;t<9.6;t+=.2){const r=h*(.08+t*.041);g.lineTo(h*.52+Math.cos(t+1.1)*r,h*.5+Math.sin(t+1.1)*r*.78)}g.stroke()},
 croc:(g,h,c='#fff')=>{ell(g,h*.5,h*.56,h*.42,h*.34,c);ell(g,h*.32,h*.24,h*.14,h*.16,c);ell(g,h*.68,h*.24,h*.14,h*.16,c);ell(g,h*.32,h*.24,h*.05,h*.07,'#0a7a3f');ell(g,h*.68,h*.24,h*.05,h*.07,'#0a7a3f');for(let i=0;i<4;i++)ell(g,h*(.29+i*.14),h*.58,h*.035,h*.05,'#0a7a3f')},
 sub:(g,h)=>{g.save();g.transform(1,0,-.16,1,h*.16,0);txt(g,'SUB','black',h*.86,h*.12,h*.54,'#ffc600','left');g.font=FN.black.replace('$',h*.86);const w=g.measureText('SUB').width;txt(g,'WAY','black',h*.86,h*.12+w,h*.54,'#fff','left');const w2=g.measureText('WAY').width;pl(g,'#ffc600',h*.15,h*.17,h*.15,h*.33,-h*.10,h*.25);pl(g,'#fff',h*.10+w+w2,h*.17,h*.10+w+w2,h*.33,h*.36+w+w2,h*.25);g.restore()},
 subq:(g,h)=>{g.save();g.transform(1,0,-.16,1,h*.08,0);txt(g,'S','black',h*.95,h*.48,h*.54,'#ffc600');g.restore();pl(g,'#fff',h*.62,h*.10,h*.62,h*.34,h*.98,h*.22);pl(g,'#ffc600',h*.36,h*.72,h*.36,h*.96,h*.02,h*.84)},
 wimpy:(g,h)=>{g.fillStyle='#fff';g.beginPath();g.ellipse(h*1.1,h*.34,h*1.02,h*.30,0,Math.PI,0);g.lineTo(h*2.12,h*.68);g.quadraticCurveTo(h*2.1,h*.95,h*1.7,h*.95);g.lineTo(h*.5,h*.95);g.quadraticCurveTo(h*.1,h*.95,h*.08,h*.68);g.fill();txt(g,'Wimpy','round',h*.60,h*1.1,h*.55,'#d8121c')},
 five:(g,h,w)=>{const s=h*.86;g.save();g.transform(1,0,-.12,1,h*.1,0);txt(g,'FIVE GUYS','black',s,0,h*.54,'#d5202c','left');g.restore()},
 itsu:(g,h,c='#fff')=>{txt(g,"[itsu]",'round',h*.72,h*.02,h*.48,c,'left')},
 cine:(g,h)=>star(g,h*.5,h*.54,h*.48,'#e2171f',.42),
 mcd:(g,h)=>ic(g,'mcdonalds',0,0,h,'#ffbc0d'),
 clover:(g,h,c)=>{for(let i=0;i<4;i++)ell(g,h*(.5+.19*Math.cos(i*1.571+.785)),h*(.5+.19*Math.sin(i*1.571+.785)),h*.18,h*.18,c)},
 leaf:(g,h,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(h*.5,h*.05);g.quadraticCurveTo(h*.95,h*.4,h*.5,h*.95);g.quadraticCurveTo(h*.05,h*.4,h*.5,h*.05);g.fill()},
 moon:(g,h,c='#ffd200')=>{ell(g,h*.5,h*.5,h*.44,h*.44,c);ell(g,h*.66,h*.40,h*.36,h*.36,'#50217a');star(g,h*.70,h*.40,h*.12,'#fff');star(g,h*.86,h*.62,h*.07,'#fff')},
 bsc:(g,h,c='#fff')=>{ell(g,h*.55,h*.42,h*.36,h*.27,c);ell(g,h*.22,h*.5,h*.15,h*.18,c);box(g,h*.34,h*.6,h*.07,h*.3,c);box(g,h*.68,h*.6,h*.07,h*.3,c)},
 horse:(g,h,c='#fff')=>{g.save();g.scale(h/100,h/100);g.fillStyle=c;g.beginPath();g.moveTo(10,30);g.quadraticCurveTo(14,12,30,12);g.quadraticCurveTo(42,14,44,34);g.quadraticCurveTo(60,40,78,34);g.quadraticCurveTo(94,36,92,60);g.quadraticCurveTo(88,48,84,50);g.lineTo(82,92);g.lineTo(75,92);g.lineTo(72,62);g.quadraticCurveTo(56,66,44,62);g.lineTo(38,92);g.lineTo(31,92);g.lineTo(32,60);g.quadraticCurveTo(26,46,24,34);g.lineTo(12,38);g.closePath();g.fill();g.restore()}};
const SQ=(fn,w=1)=>X(w,(g,h)=>fn(g,h)),Wt='#ffffff';
// bg fascia panel, fr window frame, k interior kind, w wide sign, q square mark (qb its ground), ex built-up letters
const CAT={clothes:0,sports:1,shoes:2,jewelry:3,cosmetics:4,optician:4,beauty:4,cafe:5,restaurant:6,fast_food:7,pub:6,supermarket:8,convenience:8,grocery:8,bakery:9,pharmacy:10,electronics:11,houseware:12,kitchen:12,gift:12,department_store:0,chocolate:9,outdoor:0,alcohol:8,bookmaker:11,kiosk:9,gym:13};
const B={
'Lidl':{bg:'#0050aa',w:[SQ(mk.lidl)],q:[SQ(mk.lidl)],qb:'#0050aa',one:1,s:1.35},
'JD Sports':{bg:'#0c0c0d',ac:'#ffe500',w:[T('JD','montb',Wt,{sk:1}),SP(.25),T('SPORTS','montb',Wt,{sk:1,k:.62})],q:[T('JD','montb',Wt,{sk:1,k:.7})]},
'Tesco Express':{bg:'#f7f7f5',w:[X(3.05,(g,h)=>{txt(g,'TESCO','serif',h*.76,h*1.5,h*.38,'#e51c23');for(let i=0;i<5;i++)pl(g,'#00539f',h*(.12+i*.56),h*.80,h*(.52+i*.56),h*.80,h*(.44+i*.56),h*.98,h*(.02+i*.56),h*.98)}),SP(.25),T('express','hel','#00539f',{k:.62,y:.04})],q:[X(1,(g,h)=>{txt(g,'TESCO','serif',h*.29,h*.5,h*.42,'#e51c23');for(let i=0;i<5;i++)pl(g,'#00539f',h*(.06+i*.18),h*.62,h*(.20+i*.18),h*.62,h*(.17+i*.18),h*.70,h*(.02+i*.18),h*.70)})],qb:'#f7f7f5'},
"Sainsbury's Local":{bg:'#ee6b00',w:[T("Sainsbury's",'hel',Wt),SP(.22),T('Local','helr',Wt)],q:[T('S','hel',Wt,{k:.95})]},
'Co-op Food':{bg:'#14323c',w:[SQ(mk.coop),SP(.3),T('food','round',Wt,{k:.7})],q:[SQ(mk.coop)],qb:'#ffffff'},
'Costa':{bg:'#6c1c34',w:[SQ((g,h)=>mk.bean(g,h)),SP(.22),T('COSTA','mont',Wt,{ls:.06}),SP(.2),T('COFFEE','mont',Wt,{ls:.06,k:.5})],q:[SQ((g,h)=>mk.bean(g,h))]},
'Starbucks':{bg:'#1b1d1c',w:[I('starbucks',Wt),SP(.25),T('STARBUCKS','montb',Wt,{ls:.05,k:.7})],q:[I('starbucks',Wt,{k:.98})],qb:'#00704a'},
'Greggs':{bg:'#00558f',w:[SQ(mk.greggs),SP(.2),T('GREGGS','montb',Wt,{ls:.02})],q:[SQ(mk.greggs)],qb:'#00558f'},
'Five Guys':{bg:'#ffffff',ck:'#d5202c',fr:'#d5202c',w:[X(5.3,mk.five)],q:[X(1,(g,h)=>{txt(g,'FIVE','black',h*.36,h*.5,h*.33,'#d5202c');txt(g,'GUYS','black',h*.36,h*.5,h*.69,'#d5202c')})],qb:'#ffffff'},
"Nando's":{bg:'#141312',w:[SQ((g,h)=>mk.rooster(g,h)),SP(.12),T("Nando's",'mark',Wt)],q:[SQ((g,h)=>mk.rooster(g,h))],aw:'#8c1d18'},
'Wagamama':{bg:'#17181a',w:[T('wagamama','hel',Wt,{ls:-.02}),X(.5,(g,h)=>star(g,h*.24,h*.3,h*.2,'#e4002b'))],q:[X(1,(g,h)=>{txt(g,'w','hel',h*.9,h*.45,h*.5,Wt);star(g,h*.85,h*.22,h*.15,'#e4002b')})]},
'Zizzi':{bg:'#efe8dc',w:[T('Zizzi','jostb','#1d1b1a',{ls:.06})],q:[T('Z','jostb','#1d1b1a')],qb:'#efe8dc',aw:'#c9452f'},
'Pret A Manger':{bg:'#8c1c3a',w:[SQ((g,h)=>mk.pretstar(g,h)),SP(.05),T('PRET','didot',Wt,{ls:.08}),SP(.25),T('A MANGER','didot',Wt,{ls:.08})],q:[X(1,(g,h)=>{star(g,h*.5,h*.34,h*.26,Wt);txt(g,'PRET','didot',h*.32,h*.5,h*.78,Wt)})]},
'Subway':{bg:'#00843d',w:[X(4.2,mk.sub)],q:[SQ(mk.subq)]},
'TGI Fridays':{bg:'#c8102e',str:1,w:[T('TGI','black',Wt,{k:.62}),SP(.18),T('FRIDAYS','black',Wt)],q:[T('TGIF','black',Wt,{k:.38})]},
'PizzaExpress':{bg:'#17324d',w:[SQ((g,h)=>mk.pizza(g,h)),SP(.28),T('PizzaExpress','brush',Wt,{k:.8})],q:[SQ((g,h)=>mk.pizza(g,h))]},
'Las Iguanas':{bg:'#231a19',w:[T('LAS','anton','#f2a900',{k:.62}),SP(.15),T('IGUANAS','anton','#f2a900',{ls:.03})],q:[T('LI','anton','#f2a900')],aw:'#d14b1f'},
"Frankie & Benny's":{bg:'#1f1d1e',w:[T("Frankie & Benny's",'script','#e8c37a',{k:.72,y:-.05})],q:[T('F&B','serif','#e8c37a',{k:.42})],aw:'#a3202a'},
"Big Moe's Diner":{bg:'#121417',w:[T("Big Moe's",'script','#ff3f4a',{k:.76,y:-.05}),SP(.3),T('DINER','anton','#6fd7e8',{k:.6,ls:.08})],q:[T("BM",'anton','#ff3f4a',{k:.7})],nb:1},
'JRC Global Buffet':{bg:'#701419',w:[T('JRC','serif','#f1d08a'),SP(.25),T('GLOBAL BUFFET','jostb','#f1d08a',{k:.56,ls:.08})],q:[T('JRC','serif','#f1d08a',{k:.45})]},
'Wimpy':{bg:'#d8121c',w:[X(2.2,mk.wimpy)],q:[X(1,(g,h)=>{g.save();g.translate(0,h*.27);g.scale(.45,.45);mk.wimpy(g,h);g.restore()})]},
'itsu':{bg:'#17181a',w:[X(2.1,(g,h)=>mk.itsu(g,h))],q:[X(1,(g,h)=>txt(g,'[itsu]','round',h*.36,h*.5,h*.5,Wt))],qb:'#e5007e'},
"Wenzel's":{bg:'#1f2a44',w:[T("Wenzel's",'script','#f3e3c3',{k:.74,y:-.05}),SP(.3),T('THE BAKERS','jostb','#f3e3c3',{k:.36,ls:.12})],q:[T('W','script','#f3e3c3',{k:.75})]},
'Bread Ahead':{bg:'#0f1012',w:[T('BREAD AHEAD','osw',Wt,{ls:.04})],q:[X(1,(g,h)=>{txt(g,'BREAD','osw',h*.3,h*.5,h*.36,Wt);txt(g,'AHEAD','osw',h*.3,h*.5,h*.68,Wt)})]},
'Slim Chickens':{bg:'#f4f0e6',w:[T('SLIM CHICKENS','anton','#c8202d',{ls:.02})],q:[X(1,(g,h)=>{txt(g,'SLIM','anton',h*.36,h*.5,h*.34,'#c8202d');txt(g,'CHICKENS','anton',h*.22,h*.5,h*.70,'#1c1a19')})],qb:'#f4f0e6'},
'Butlers Fine Foods & Provisions':{bg:'#1e3a34',w:[T('Butlers','serif','#e6d5a6'),SP(.3),T('FINE FOODS & PROVISIONS','jost','#e6d5a6',{k:.42,ls:.1})],q:[T('B','serif','#e6d5a6')]},
'Masalchi by Atul Kochhar':{bg:'#2b1b22',w:[T('MASALCHI','didot','#eab65e',{ls:.1}),SP(.3),T('by Atul Kochhar','jost','#eab65e',{k:.4})],q:[T('M','didot','#eab65e')],aw:'#b8541f'},
'Estadio Lounge':{bg:'#16211f',w:[T('ESTADIO','osw','#e9b44c',{ls:.06}),SP(.22),T('LOUNGE','jost','#e9b44c',{k:.55,ls:.2})],q:[T('E','osw','#e9b44c')]},
'Meat & Social':{bg:'#1a1817',w:[T('MEAT & SOCIAL','slab','#f1ebe0',{k:.68})],q:[T('M','slab','#f1ebe0')]},
'Mooboo':{bg:'#ffffff',w:[T('mooboo','round','#2a2a2a')],q:[T('moo','round','#2a2a2a',{k:.5})],qb:'#ffffff'},
'Bake + Brew':{bg:'#27231f',w:[T('BAKE + BREW','jostb','#f2ead9',{ls:.08})],q:[T('B+B','jostb','#f2ead9',{k:.45})]},
'Tian Tian Market':{bg:'#c8161d',w:[T('天天','hel',Wt),SP(.2),T('TIAN TIAN MARKET','jostb',Wt,{k:.6})],q:[T('天','hel',Wt)]},
'Specsavers':{bg:'#f7f8f6',w:[X(1.92,mk.spec)],q:[X(1,(g,h)=>{g.save();g.translate(0,h*.24);g.scale(.52,.52);mk.spec(g,h);g.restore()})],qb:'#f7f8f6',s:1.2},
'Urban Rose Beauty':{bg:'#f3e6e4',w:[T('URBAN ROSE','didot','#7b3b4a',{ls:.12}),SP(.25),T('BEAUTY','jost','#7b3b4a',{k:.42,ls:.25})],q:[T('UR','didot','#7b3b4a',{k:.55})],qb:'#f3e6e4'},
'Mileto Caffè':{bg:'#20313a',w:[T('Mileto','serif','#f1e7d3'),SP(.2),T('CAFFÈ','jost','#f1e7d3',{k:.5,ls:.2})],q:[T('M','serif','#f1e7d3')],aw:'#2f5a4f'},
'The White Horse':{bg:'#1b1e24',w:[SQ((g,h)=>mk.horse(g,h)),SP(.2),T('THE WHITE HORSE','didot','#efe6cf',{ls:.06,k:.74})],q:[SQ((g,h)=>mk.horse(g,h))]},
'Union Park Grocers':{bg:'#2d4a3a',w:[T('UNION PARK','jostb','#f3ecdc',{ls:.06}),SP(.22),T('GROCERS','jost','#f3ecdc',{k:.6,ls:.18})],q:[T('UP','jostb','#f3ecdc',{k:.6})],aw:'#3f6a52'},
'Nike':{bg:'#111111',w:[X(1.05,(g,h)=>mk.swoosh(g,h*1.05))],q:[I('nike',Wt)],s:1.4},
'Adidas':{bg:'#ffffff',w:[I('adidas','#000'),SP(.15),T('adidas','round','#000',{k:.84})],q:[I('adidas','#000')],qb:'#ffffff'},
'ASICS':{bg:'#001e62',w:[SQ((g,h)=>mk.asics(g,h)),SP(.08),T('asics','montb',Wt,{sk:1,k:.92})],q:[SQ((g,h)=>mk.asics(g,h))]},
'Skechers':{bg:'#1d1f22',w:[SQ((g,h)=>mk.skech(g,h)),SP(.1),T('SKECHERS','black',Wt,{sk:1,k:.78})],q:[SQ((g,h)=>mk.skech(g,h))],qb:'#0a57a4'},
'New Balance':{bg:'#f6f6f4',w:[I('newbalance','#cf0a2c',{k:1.2}),SP(.2),T('new balance','hel','#1b1b1b',{k:.66})],q:[I('newbalance','#cf0a2c')],qb:'#f6f6f4'},
'Vans':{bg:'#c8102e',w:[X(2.55,(g,h)=>mk.vans(g,h))],q:[X(1,(g,h)=>{g.save();g.translate(h*.02,h*.3);g.scale(.38,.38);mk.vans(g,h);g.restore()})]},
'Crocs':{bg:'#0a7a3f',w:[SQ((g,h)=>mk.croc(g,h)),SP(.18),T('crocs','round',Wt,{ls:.02})],q:[SQ((g,h)=>mk.croc(g,h))]},
'Guess':{bg:'#101011',w:[X(1.1,mk.guess),SP(.2),T('GUESS','didot',Wt,{ls:.1})],q:[X(1.05,mk.guess)],qb:'#ffffff'},
'Superdry':{bg:'#1c1c1c',w:[T('Superdry','hel',Wt),T('.','hel','#ff5a00'),SP(.15),T('極度乾燥(しなさい)','hel','#ff5a00',{k:.44})],q:[T('S.','hel','#ff5a00')]},
'Clarks':{bg:'#232323',w:[T('Clarks','brush',Wt)],q:[T('C','brush',Wt)]},
'Lindt':{bg:'#10141f',w:[T('Lindt','script','#d9b24c',{k:.78,y:-.04})],q:[T('L','script','#d9b24c',{k:.8})]},
'The Cosmetics Company Store':{bg:'#1a1a1c',w:[T('THE COSMETICS COMPANY STORE','jost',Wt,{k:.52,ls:.14})],q:[T('CCS','jost',Wt,{k:.42})]},
'M&S Outlet':{bg:'#101110',w:[T('M&S','jostb',Wt),SP(.2),T('OUTLET','jost',Wt,{k:.6,ls:.16})],q:[T('M&S','jostb',Wt,{k:.46})]},
'Sunglass Hut':{bg:'#f4f4f2',w:[T('Sunglass Hut','hel','#111')],q:[X(1,(g,h)=>{ell(g,h*.29,h*.5,h*.2,h*.16,'#111');ell(g,h*.71,h*.5,h*.2,h*.16,'#111');box(g,h*.42,h*.44,h*.16,h*.05,'#111')})],qb:'#f4f4f2'},
'The Body Shop':{bg:'#004236',w:[SQ((g,h)=>mk.clover(g,h,Wt)),SP(.18),T('THE BODY SHOP','mont',Wt,{k:.72,ls:.04})],q:[SQ((g,h)=>mk.clover(g,h,Wt))]},
'Police Lifestyle Outlet':{bg:'#0d0e10',w:[T('POLICE','black',Wt,{ls:.12}),SP(.25),T('LIFESTYLE OUTLET','jost',Wt,{k:.4,ls:.14})],q:[T('P','black',Wt)]},
'Trespass':{bg:'#1d2023',w:[T('TRESPASS','black','#f58220',{ls:.02})],q:[T('T','black','#f58220')]},
'Villeroy & Boch':{bg:'#11244a',w:[T('Villeroy & Boch','didot',Wt),SP(.2),T('1748','didot',Wt,{k:.42})],q:[T('V&B','didot',Wt,{k:.42})]},
'Sony':{bg:'#0b0b0c',w:[I('sony',Wt,{k:3.2})],wa:1,q:[I('sony',Wt)]},
'Tommy Hilfiger':{bg:'#0a1f3f',w:[T('TOMMY','jostb',Wt,{ls:.1,k:.72}),SP(.12),X(1.1,mk.tommy),SP(.12),T('HILFIGER','jostb',Wt,{ls:.1,k:.72})],q:[X(1.1,mk.tommy)],qb:'#ffffff'},
'Chapelle Jewellery':{bg:'#3a2340',w:[T('CHAPELLE','didot','#eadfc9',{ls:.16}),SP(.2),T('JEWELLERY','jost','#eadfc9',{k:.36,ls:.3})],q:[T('C','didot','#eadfc9')]},
'The Label Yard':{bg:'#202326',w:[T('THE LABEL YARD','osw',Wt,{ls:.08,k:.76})],q:[T('LY','osw',Wt,{k:.65})]},
'Le Creuset':{bg:'#e4572e',w:[T('LE CREUSET','jostb',Wt,{ls:.12})],q:[X(1,(g,h)=>{g.strokeStyle=Wt;g.lineWidth=h*.05;for(let i=0;i<3;i++){g.beginPath();g.arc(h/2,h/2,h*(.44-i*.12),0,7);g.stroke()}})]},
'ProCook':{bg:'#1a2b33',w:[T('ProCook','mont',Wt)],q:[T('PC','mont',Wt,{k:.6})]},
'Wembley Beauty Clinic':{bg:'#f1ece6',w:[T('WEMBLEY BEAUTY CLINIC','jost','#5a4038',{k:.6,ls:.12})],q:[SQ((g,h)=>mk.leaf(g,h,'#b98b73'))],qb:'#f1ece6'},
'Chaboba':{bg:'#f6d6df',w:[T('CHABOBA','round','#d0326b',{ls:.04}),SP(.2),T('BUBBLE TEA','round','#d0326b',{k:.42})],q:[X(1,(g,h)=>{pl(g,'#d0326b',h*.24,h*.24,h*.76,h*.24,h*.68,h*.92,h*.32,h*.92);box(g,h*.52,h*.02,h*.06,h*.24,'#d0326b');for(let i=0;i<5;i++)ell(g,h*(.37+i%3*.13),h*(.82-(i>2)*.12),h*.05,h*.05,'#4a1c2a')})],qb:'#f6d6df'},
'Treatz Dessert Parlour':{bg:'#2b1640',w:[T('Treatz','script','#ff86c8',{k:.76,y:-.04}),SP(.25),T('DESSERT PARLOUR','jostb',Wt,{k:.4,ls:.1})],q:[T('T','script','#ff86c8',{k:.8})],nb:1},
'Churros Buenos':{bg:'#f2b632',w:[T('CHURROS BUENOS','anton','#6b1f14',{ls:.04})],q:[T('CB','anton','#6b1f14',{k:.7})],aw:'#c23b22'},
"Sara's Kitchen":{bg:'#35502f',w:[T("Sara's Kitchen",'serif','#f4ecd6',{k:.72})],q:[T('S','serif','#f4ecd6')],aw:'#35502f'},
'Sports Bar':{bg:'#182b4a',w:[T('SPORTS BAR','anton','#f0c84b',{ls:.06})],q:[T('SB','anton','#f0c84b',{k:.7})]},
'The Wembley Tavern':{bg:'#1d2b25',w:[T('THE WEMBLEY TAVERN','didot','#e3c578',{k:.72,ls:.05})],q:[T('WT','didot','#e3c578',{k:.55})]},
'Wembley Tandoori':{bg:'#7a1420',w:[T('Wembley Tandoori','serif','#f3d58a',{k:.76})],q:[T('WT','serif','#f3d58a',{k:.5})]},
'Mezze Grill':{bg:'#1a1a1a',w:[T('MEZZE GRILL','slab','#e8a33a',{k:.72})],q:[T('M','slab','#e8a33a')],aw:'#7d1f1a'},
"Ecco'la":{bg:'#6d2a22',w:[T("Ecco'la",'script','#fff3dc',{k:.76,y:-.04})],q:[T('E','script','#fff3dc',{k:.8})],aw:'#2f5b3c'},
'Exotic Convenience':{bg:'#0f7a3c',w:[T('EXOTIC CONVENIENCE','hel',Wt,{k:.72})],q:[T('E','hel',Wt)],aw:'#0f7a3c'},
'Capital':{bg:'#a5141c',w:[T('CAPITAL','hel',Wt,{ls:.05})],q:[T('C','hel',Wt)]},
'Arena Express':{bg:'#1d3f8f',w:[T('ARENA EXPRESS','hel',Wt,{k:.76})],q:[T('AE','hel',Wt,{k:.55})]},
'Optipharm Pharmacy & Opticians':{bg:'#0b6b57',w:[T('OPTIPHARM','mont',Wt,{ls:.02}),SP(.2),T('PHARMACY & OPTICIANS','mont',Wt,{k:.42})],q:[X(1,(g,h)=>{box(g,h*.36,h*.08,h*.28,h*.84,Wt);box(g,h*.08,h*.36,h*.84,h*.28,Wt)})],qb:'#0a9a4a'},
'Blue Check':{bg:'#143a86',w:[T('BLUE CHECK','jostb',Wt,{ls:.06})],q:[T('BC','jostb',Wt,{k:.6})]},
'Coral':{bg:'#003b7d',w:[T('Coral','round',Wt)],q:[T('C','round',Wt)]},
'Rice & Curry':{bg:'#c9471c',w:[T('RICE & CURRY','hel','#ffe9b0',{k:.76})],q:[T('R&C','hel','#ffe9b0',{k:.4})],aw:'#f0b22d'},
'Massage Therapy':{bg:'#e9e2d5',w:[T('MASSAGE THERAPY','jost','#40524a',{k:.66,ls:.12})],q:[SQ((g,h)=>mk.leaf(g,h,'#40705c'))],qb:'#e9e2d5'},
'Giuliano B Pasta':{bg:'#15402b',w:[T('Giuliano B Pasta','serif',Wt,{k:.72})],q:[T('G','serif',Wt)],aw:'#15402b'},
'Paddy Power':{bg:'#004833',w:[T('PADDY POWER','montb',Wt,{sk:1,k:.76})],q:[I('paddypower',Wt)]},
'Wembley Park Food Center':{bg:'#1b7f3b',w:[T('WEMBLEY PARK FOOD CENTER','hel','#ffe600',{k:.6})],q:[T('W','hel','#ffe600')],aw:'#1b7f3b'},
'Slamburger':{bg:'#151515',w:[T('SLAMBURGER','anton','#ffb300',{ls:.03})],q:[T('SB','anton','#ffb300',{k:.7})]},
'11 Hour Express':{bg:'#c21b1b',w:[T('11 HOUR EXPRESS','hel',Wt,{k:.72})],q:[T('11','hel',Wt)]},
'Selekt Chicken':{bg:'#d62718',w:[T('SELEKT CHICKEN','anton',Wt,{ls:.03})],q:[T('SC','anton',Wt,{k:.7})]},
'James Crook':{bg:'#22262e',w:[T('James Crook','didot','#e9e4d8'),SP(.25),T('FUNERAL DIRECTORS','jost','#e9e4d8',{k:.38,ls:.14})],q:[T('JC','didot','#e9e4d8',{k:.55})]},
"McDonald's":{bg:'#264f36',w:[SQ(mk.mcd),SP(.2),T("McDonald's",'hel',Wt,{k:.7})],q:[SQ(mk.mcd)],s:1.2},
'Londis':{bg:'#0e8a3e',w:[T('Londis','hel',Wt)],q:[T('L','hel',Wt)]},
'El Estudio':{bg:'#26211f',w:[T('EL ESTUDIO','jost',Wt,{ls:.2})],q:[T('EE','jost',Wt,{k:.6})]},
'More Yoga':{bg:'#f2f0ec',w:[T('MoreYoga','jostb','#17181a')],q:[T('MY','jostb','#17181a',{k:.55})],qb:'#f2f0ec'},
'Puma':{bg:'#141415',w:[T('PUMA','montb',Wt,{k:.8}),SP(.1),I('puma',Wt,{k:1.05})],q:[I('puma',Wt)]},
'The North Face':{bg:'#0f1011',w:[X(.95,(g,h)=>mk.tnf(g,h)),SP(.18),T('THE NORTH FACE','hel',Wt,{k:.62})],q:[X(1,(g,h)=>mk.tnf(g,h))],qb:'#e21b23'},
"Levi's":{bg:'#f4f2ee',w:[X(2.3,mk.lev)],q:[X(1,(g,h)=>{g.save();g.translate(0,h*.26);g.scale(.435,.435);mk.lev(g,h);g.restore()})],qb:'#f4f2ee'},
'GAP':{bg:'#0b1f44',w:[T('GAP','didot',Wt,{ls:.16})],q:[T('GAP','didot',Wt,{k:.42,ls:.06})]},
'Calvin Klein':{bg:'#f3f2ef',w:[T('Calvin Klein','jost','#111',{ls:.03})],q:[T('CK','jost','#111',{k:.6})],qb:'#f3f2ef'},
'Converse':{bg:'#121213',w:[X(1.02,(g,h)=>mk.conv(g,h)),SP(.18),T('CONVERSE','jostb',Wt,{ls:.1,k:.76})],q:[X(1,(g,h)=>mk.conv(g,h))]},
'Timberland':{bg:'#2a2119',w:[T('Timberland','slab','#e4b04a',{k:.7})],q:[T('T','slab','#e4b04a')]},
'BOSS':{bg:'#0e0e0f',w:[T('BOSS','black',Wt,{ls:.12})],q:[T('BOSS','black',Wt,{k:.3})]},
'Novotel':{bg:'#101215',w:[T('NOVOTEL','mont',Wt,{ls:.04})],q:[T('N','mont',Wt)]},
'Hilton':{bg:'#15202e',w:[T('Hilton','serif',Wt,{k:.9})],q:[T('H','serif',Wt)]},
'Premier Inn':{bg:'#50217a',w:[SQ(mk.moon),SP(.1),T('Premier Inn','round',Wt,{k:.8})],q:[SQ(mk.moon)]},
'Holiday Inn':{bg:'#0a7a4b',w:[T('H','brush',Wt,{k:1}),SP(.2),T('Holiday Inn','hel',Wt,{k:.74})],q:[T('H','brush',Wt,{k:1})]},
'ibis':{bg:'#c8102e',w:[T('ibis','round',Wt)],q:[T('ibis','round',Wt,{k:.5})]},
'Wembley International Hotel':{bg:'#1c2430',w:[T('WEMBLEY INTERNATIONAL HOTEL','jost',Wt,{k:.6,ls:.08})],q:[T('W','jost',Wt)]},
'BOXPARK':{bg:'#121315',w:[T('BOXPARK','anton',Wt,{ls:.01})],q:[T('BOX','anton',Wt,{k:.6})]},
'New Era':{bg:'#101112',w:[T('NEW ERA','montb',Wt,{ls:.02})],q:[T('NE','montb',Wt,{k:.6})]},
'Columbia':{bg:'#0b2f5b',w:[T('Columbia','mont',Wt)],q:[T('C','mont',Wt)]},
'Mowchi':{bg:'#f6d9dc',w:[T('Mowchi','round','#3b2a2c')],q:[T('M','round','#3b2a2c')],qb:'#f6d9dc'},
'Opa! Greek Bakery':{bg:'#f4f2ec',w:[T('OPA!','jostb','#1c5fa8'),SP(.25),T('GREEK BAKERY','jostb','#1c5fa8',{k:.46,ls:.08})],q:[T('OPA!','jostb','#1c5fa8',{k:.42})],qb:'#f4f2ec'},
'DumDums':{bg:'#18181a',w:[T('DumDums','round',Wt)],q:[T('DD','round',Wt,{k:.6})]},
'You Me Sushi':{bg:'#17181a',w:[T('YOU ME SUSHI','jost',Wt,{ls:.08,k:.8})],q:[T('YMS','jost',Wt,{k:.45})]},
'Tandoori Fusion':{bg:'#2a1613',w:[T('TANDOORI FUSION','jostb','#f0b45a',{ls:.04,k:.74})],q:[T('TF','jostb','#f0b45a',{k:.6})]},
'Beirut Wonders':{bg:'#1d2a22',w:[T('BEIRUT WONDERS','jostb','#efe3c4',{ls:.05,k:.74})],q:[T('BW','jostb','#efe3c4',{k:.55})]},
'Hair Focus':{bg:'#1f1f22',w:[T('HAIR FOCUS','jost',Wt,{ls:.1})],q:[T('HF','jost',Wt,{k:.6})]},
'The Fragrance Shop':{bg:'#141416',w:[T('the fragrance shop','jost',Wt,{ls:.02})],q:[T('tfs','jost',Wt,{k:.6})]},
'Beauty Outlet':{bg:'#1a1a1c',w:[T('BEAUTY OUTLET','jostb',Wt,{ls:.08,k:.8})],q:[T('BO','jostb',Wt,{k:.6})]},
'Rituals':{bg:'#1b1a18',w:[T('RITUALS','didot','#f2ece0',{ls:.12})],q:[T('R','didot','#f2ece0')]},
'Kate Spade':{bg:'#f3f1ec',w:[T('kate spade','didot','#141414'),SP(.18),T('NEW YORK','jost','#141414',{k:.4,ls:.12})],q:[T('ks','didot','#141414',{k:.7})],qb:'#f3f1ec'},
'Dune London':{bg:'#151517',w:[T('DUNE','didot',Wt,{ls:.1}),SP(.2),T('LONDON','jost',Wt,{k:.48,ls:.12})],q:[T('D','didot',Wt)]},
'Kurt Geiger':{bg:'#121214',w:[T('KURT GEIGER','jostb',Wt,{ls:.06}),SP(.2),T('LONDON','jost',Wt,{k:.48,ls:.12})],q:[T('KG','jostb',Wt,{k:.6})]},
'Carvela':{bg:'#efece6',w:[T('CARVELA','didot','#19191a',{ls:.14})],q:[T('C','didot','#19191a')],qb:'#efece6'},
'French Connection':{bg:'#f2f0ec',w:[T('FRENCH CONNECTION','hel','#141414',{k:.72,ls:.02})],q:[T('FC','hel','#141414',{k:.6})],qb:'#f2f0ec'},
'Amorino':{bg:'#2b1a14',w:[T('amorino','serif','#e9c98a')],q:[T('a','serif','#e9c98a')]},
'Holland & Barrett':{bg:'#0b5b3a',w:[T('Holland & Barrett','jostb',Wt,{k:.76})],q:[T('H&B','jostb',Wt,{k:.45})]}};
/* the parades and the newer openings. Colours and lettering follow the real fascia where it could be seen; a plain sans on a plain board where it could not */
const PL=(t,bg,c=Wt,q=t[0],o={})=>({bg,w:[T(t,'hel',c,{k:.72})],q:[T(q,'hel',c,{k:q.length>1?.55:.8})],...o});
mk.bell=(g,h,c='#8a3fd1')=>{g.fillStyle=c;g.beginPath();g.moveTo(h*.5,h*.06);g.quadraticCurveTo(h*.86,h*.10,h*.84,h*.55);g.lineTo(h*.98,h*.78);g.lineTo(h*.02,h*.78);g.lineTo(h*.16,h*.55);g.quadraticCurveTo(h*.14,h*.10,h*.5,h*.06);g.fill();ell(g,h*.5,h*.86,h*.10,h*.08,c)};
mk.sciss=(g,h,c='#1a1a1a')=>{g.strokeStyle=c;g.lineWidth=h*.05;for(const e of[-1,1]){g.beginPath();g.moveTo(h*(.5+e*.34),h*.04);g.lineTo(h*(.5-e*.2),h*.72);g.stroke();g.beginPath();g.arc(h*(.5-e*.24),h*.84,h*.11,0,7);g.stroke()}};
mk.cross=(g,h,c=Wt)=>{box(g,h*.36,h*.08,h*.28,h*.84,c);box(g,h*.08,h*.36,h*.84,h*.28,c)};
Object.assign(B,{
'William Hill':{bg:'#14234f',fr:'#14234f',w:[T('William','brush','#dcbb67'),SP(.06),T('HILL','jostb',Wt,{k:.92})],q:[X(1,(g,h)=>{txt(g,'William','brush',h*.30,h*.5,h*.34,'#dcbb67');txt(g,'HILL','jostb',h*.36,h*.5,h*.68,Wt)})]},
"Aunty Jenny's Kitchen":{bg:'#f0b323',w:[T("AUNTY JENNY'S",'osw','#1b1a17'),SP(.25),T('KITCHEN','osw','#1b1a17',{k:.42})],q:[T('AJ','osw','#1b1a17',{k:.6})]},
"Brother's Superstore":{bg:'#1d2528',w:[T("Brother's Superstore",'brush',Wt,{k:.8})],q:[T('B','brush',Wt)],aw:'#cfcec8'},
'Copper Kadai':{bg:'#12100f',w:[T('COPPER KADAI','serif','#d9ab4e',{k:.8,ls:.05})],q:[T('CK','serif','#d9ab4e',{k:.55})],aw:'#b8323a'},
'Chicken Cottage':{bg:'#17256d',w:[T('Chicken','hel',Wt,{sk:1}),SP(.12),T('Cottage','hel','#ee2e3a',{sk:1})],q:[T('CC','hel','#ee2e3a',{k:.6})],qb:'#ffffff'},
'Triangle Food & Wine':{bg:'#2b63b8',w:[T('TRIANGLE','hel',Wt,{k:.72}),SP(.2),T('FOOD & WINE','hel',Wt,{k:.72})],q:[T('T','hel',Wt)],aw:'#3a6fc0'},
'Mannions':{bg:'#1c3527',w:[T('Mannions','serif','#e6cf93')],q:[T('M','serif','#e6cf93')]},
'Triangle Superette':PL('Triangle Superette','#1f6b3c',Wt,'T',{aw:'#1f6b3c'}),'City Bites':PL('CITY BITES','#b7202a',Wt,'CB'),"Sammy's Kebab":PL("SAMMY'S KEBAB",'#a01c20','#ffd23a','SK'),
'Rasons Pharmacy':{bg:'#1d3f9b',fr:'#1d3f9b',w:[T('RASONS PHARMACY','didot',Wt,{k:.84,ls:.02})],q:[SQ((g,h)=>mk.cross(g,h,'#1ea64a'))],qb:'#ffffff'},
'Wembley Hill Post Office':{bg:'#d5232c',w:[T('Post Office','hel','#ffe04a'),SP(.35),T('WEMBLEY HILL','hel',Wt,{k:.46})],q:[X(1,(g,h)=>{ell(g,h*.5,h*.5,h*.5,h*.34,'#d5232c');txt(g,'Post','hel',h*.26,h*.5,h*.40,'#ffe04a');txt(g,'Office','hel',h*.26,h*.5,h*.62,'#ffe04a')})],qb:'#ffffff'},
"Young's Peking Restaurant":{bg:'#5b1316',w:[T("YOUNG'S PEKING RESTAURANT",'jostb','#f0d79a',{k:.66,ls:.03})],q:[T('Y','jostb','#f0d79a')]},'Zong Communication':PL('ZONG COMMUNICATION','#20408c',Wt,'Z'),'Orbit Cleaners':PL('ORBIT CLEANERS','#11709a',Wt,'O'),'Safe Deposit Centre':PL('SAFE DEPOSIT CENTRE','#2b2f34',Wt,'S'),
'Winstaa Food & Wine':{bg:'#2358ae',w:[T('WINSTAA FOOD & WINE','hel',Wt,{k:.7})],q:[T('W','hel',Wt)]},
'Royal Karahi':{bg:'#151413',w:[T('حلال','hel','#d9ba79',{k:.7}),SP(.4),T('Royal Karahi','brush','#e3c583'),SP(.35),T('Premium Taste','brush','#e3c583',{k:.42,y:.12})],q:[T('RK','serif','#e3c583',{k:.55})],shut:1},
'Elias Sousa':{bg:'#f1f0ec',w:[T('ELIAS','jost','#1a1a1a',{k:.7,ls:.06}),SP(.12),SQ(mk.sciss),SP(.12),T('SOUSA','jost','#1a1a1a',{k:.7,ls:.06})],q:[SQ(mk.sciss)],qb:'#f1f0ec'},
'Lips & Cheeks':{bg:'#17131a',w:[T('LIPS & CHEEKS','osw','#ee3f8e',{ls:.03})],q:[T('L&C','osw','#ee3f8e',{k:.5})]},'The Sugar Shack':{bg:'#e58fbd',w:[T('The Sugar Shack','script',Wt,{k:.72,y:-.04})],q:[T('S','script',Wt,{k:.8})]},
'Liberty Supplements':{bg:'#10171b',w:[T('LIBERTY','black','#38cf4c',{ls:.04}),SP(.2),T('SUPPLEMENTS','black',Wt,{k:.58,ls:.04})],q:[T('L','black','#38cf4c')],aw:'#1a2226'},'Liberty Clothing':PL('LIBERTY CLOTHING','#202326'),
'Dreams':{bg:'#25276a',w:[T('Dreams','round',Wt)],q:[T('D','round',Wt)],s:1.1},'Mayer Printers Co.':{bg:'#a9a59b',w:[T('Mayer Printers Co.','slab','#6e2a24',{k:.7})],q:[T('M','slab','#6e2a24')],shut:1},
'Taco Bell':{bg:'#2a292c',w:[T('TACO','jostb',Wt,{ls:.04}),SP(.1),SQ(mk.bell),SP(.1),T('BELL','jostb',Wt,{ls:.04})],q:[SQ(mk.bell)],qb:'#2a292c'},
'Skills Training UK':{bg:'#f0efeb',w:[X(1,(g,h)=>{rr(g,h*.02,h*.30,h*.42,h*.42,h*.08,'#7a4fa3');rr(g,h*.30,h*.08,h*.42,h*.42,h*.08,'#e6397f');rr(g,h*.52,h*.36,h*.40,h*.40,h*.08,'#46b978')}),SP(.12),T('Skills Training','hel','#26282a',{k:.62}),SP(.1),T('UK','helr','#77797c',{k:.62})],q:[T('ST','hel','#26282a',{k:.55})],qb:'#f0efeb'},
'Stadium Cafe':{bg:'#22262a',w:[T('Stadium','jost','#a6d8ee'),T('Café','jost',Wt)],q:[T('SC','jost',Wt,{k:.6})],aw:'#8f9295'},'Wembley Triangle':{bg:'#5fb52b',fr:'#5fb52b',w:[T('WEMBLEY','helr',Wt,{k:.7}),SP(.2),X(.8,(g,h)=>{pl(g,'#13462a',h*.4,h*.04,h*.8,h*.96,0,h*.96);pl(g,'#9fd4ee',h*.4,h*.34,h*.62,h*.86,h*.18,h*.86)}),SP(.2),T('TRIANGLE','helr',Wt,{k:.7})],q:[X(.8,(g,h)=>pl(g,Wt,h*.4,h*.04,h*.8,h*.96,0,h*.96))]},
'American Charcoal':{bg:'#b4191e',fr:'#7c1416',w:[T('Charcoal Grill','brush','#ffd034')],q:[T('CG','brush','#ffd034',{k:.6})],aw:'#a81a20'},
'Indian Temptation':{bg:'#f3efe8',w:[T('INDIAN TEMPTATION','slab','#c22a20',{k:.62,ls:.02})],q:[T('IT','slab','#c22a20',{k:.6})],qb:'#f3efe8'},'Elect Tronex':{bg:'#121315',w:[T('Elect Tronex','hel',Wt)],q:[T('ET','hel',Wt,{k:.6})],aw:'#dcc6bf'},"Jay's":{bg:'#17181a',w:[T("JAY'S",'hel',Wt,{ls:.04})],q:[T('J','hel',Wt)],aw:'#2a2c2f'},
'The Arch':{bg:'#16191c',w:[T('THE ARCH','jostb',Wt,{ls:.1})],q:[X(1,(g,h)=>{g.strokeStyle=Wt;g.lineWidth=h*.06;g.beginPath();g.arc(h/2,h*.78,h*.4,Math.PI,0);g.stroke()})]},
'ATS Flooring':{bg:'#8b9097',fr:'#1d55b4',w:[T('FLOORING OUTLET','hel',Wt,{k:.8,ls:.04})],q:[T('ATS','hel',Wt,{k:.45})]},'ATS Carpets & Furniture':{bg:'#8b9097',fr:'#1d55b4',w:[T('ATS CARPETS & FURNITURE','hel',Wt,{k:.8,ls:.03})],q:[T('ATS','hel',Wt,{k:.45})]},
'D.M. Raja Ltd':PL('D.M. RAJA LTD','#23407c',Wt,'R'),'Eposdirect.co.uk':PL('Eposdirect.co.uk','#e9e9e6','#1d4f91','E'),'Star Tours':{bg:'#1c58b8',fr:'#1c58b8',w:[T('Star','hel',Wt),SP(.1),X(.9,(g,h)=>{ell(g,h*.45,h*.5,h*.44,h*.44,Wt);star(g,h*.45,h*.52,h*.36,'#1c58b8')}),SP(.1),T('Tours','hel',Wt)],q:[X(1,(g,h)=>{ell(g,h*.5,h*.5,h*.44,h*.44,Wt);star(g,h*.5,h*.52,h*.36,'#1c58b8')})]},
'Amey Kamp':PL('AMEY KAMP','#2d3138',Wt,'AK'),'Building Management Installations':PL('BUILDING MANAGEMENT INSTALLATIONS','#e3e2de','#2b2e33','B'),'Jeen Cash & Carry':PL('JEEN CASH & CARRY','#b3222b','#ffe25a','J',{aw:'#b3222b'}),
'Meat Fellas':PL('MEAT FELLAS','#1b1a1a','#e8a13a','MF'),'Papa Johns':{bg:'#0b5a3c',w:[T('PAPA JOHNS','hel',Wt)],q:[T('PJ','hel',Wt,{k:.6})],ac:'#d0232c'},'Wembley Convenience Store':PL('WEMBLEY CONVENIENCE STORE','#23703a',Wt,'W',{aw:'#23703a'}),'Station 31':{bg:'#1c1f22',w:[T('STATION 31','osw','#f0c56b',{ls:.06})],q:[T('31','osw','#f0c56b',{k:.7})]},'Ipanema Restaurant and Bar':PL('IPANEMA RESTAURANT AND BAR','#1a5a48',Wt,'I'),'Arena':PL('ARENA','#202429',Wt,'A'),
'#shut':{bg:'#2b2d30',none:1,shut:1},'#shut2':{bg:'#d9d3c1',fr:'#d9d3c1',none:1,shut:1},'#blankG':{bg:'#8c8f91',none:1},'#blankW':{bg:'#e6e4df',none:1},'#blankR':{bg:'#8c2320',none:1},'#blankC':{bg:'#e8d9bd',none:1,fr:'#5f8a5c'},'#blankD':{bg:'#1f2123',none:1,fr:'#5f8a5c'}});
const KD={},PAIR={clothes:'fashion',fashion:'clothes',mens:'mens2',mens2:'mens',sports:'trainers',trainers:'sports',shoes:'trainers',cosmetics:'beauty',beauty:'cosmetics',cafe:'cafe2',cafe2:'chiller',restaurant:'bistro',bistro:'restaurant',fast_food:'fast_food',supermarket:'chiller',convenience:'chiller',bakery:'cafe2',pharmacy:'beauty',gift:'beauty'};SH.photos.forEach((p,i)=>KD[p.k]=i);KD.bakery=KD.chiller;
const TK={sports:'sports',optician:'gift',pub:'bistro',grocery:'convenience',electronics:'gift',houseware:'gift',kitchen:'gift',department_store:'fashion',chocolate:'bakery',outdoor:'mens2',alcohol:'convenience',bookmaker:'gift',kiosk:'bakery',fitness:'gym',massage:'cosmetics',funeral:'gift',hotel:'bistro',caps:'mens2',hair:'beauty',nutrition:'pharmacy',print:'gift',office:'gift',travel:'gift',phone:'gift',laundry:'gift',deposit:'gift',post_office:'convenience',car_parts:'gift',carpet:'gift',bed:'gift'};
const BK={'JD Sports':'trainers','Nike':'sports','Adidas':'trainers','Puma':'sports','Superdry':'mens','Tommy Hilfiger':'mens','The Label Yard':'fashion','Guess':'fashion','Police Lifestyle Outlet':'mens','GAP':'mens2',"Levi's":'mens2','BOSS':'mens2','Timberland':'mens','Clarks':'shoes','Wagamama':'bistro','Masalchi by Atul Kochhar':'bistro','Estadio Lounge':'bistro','Meat & Social':'bistro','Specsavers':'gift','Sunglass Hut':'gift','Churros Buenos':'bakery','Starbucks':'cafe'};
// only wording confirmed as in use (Tesco: retailtimes.co.uk); everything else stays blank
const TAG={'Tesco Express':'Every little helps'};
const EXTRA=[["McDonald's",-143,622,'fast_food'],['Londis',-181,641,'convenience'],['Blue Check',-229,582,'pub'],['Coral',-224,587.5,'bookmaker'],['Rice & Curry',-233.4,576.3,'fast_food'],['Massage Therapy',-237.5,571.5,'massage'],['Giuliano B Pasta',-242,565.5,'fast_food'],['Paddy Power',73,888.7,'bookmaker'],['Wembley Park Food Center',71,876,'convenience'],['Subway',69.4,868.9,'fast_food'],['Slamburger',60.6,865.1,'fast_food'],['11 Hour Express',58,859,'convenience'],['Selekt Chicken',55.9,853.7,'fast_food'],['James Crook',45.5,847,'funeral'],['El Estudio',-92,436,'fitness'],['More Yoga',-74.5,412,'fitness'],
 ['Novotel',11,561.5,'hotel'],['Hilton',-190,151,'hotel'],['Premier Inn',-119,739,'hotel'],['Wembley International Hotel',-266,419,'hotel'],['Holiday Inn',-375,-58,'hotel'],['ibis',-378,-103,'hotel']];
const WD={'Lidl':16,'JD Sports':18,'Nike':15,'M&S Outlet':15,'Adidas':11,"Sainsbury's Local":13,'Co-op Food':13,'Tesco Express':10,'TGI Fridays':13,'Five Guys':10,"McDonald's":11,'Tommy Hilfiger':10,'Vans':8.5,'The White Horse':14,'Masalchi by Atul Kochhar':10,'Estadio Lounge':10,'Starbucks':8.5,'Greggs':7,'Tian Tian Market':9,'Superdry':9,'Puma':9,'The North Face':8,'Union Park Grocers':9,'Butlers Fine Foods & Provisions':8,'JRC Global Buffet':11,'Pret A Manger':9,'Meat & Social':10,'Bread Ahead':9,'Churros Buenos':4.2,'Londis':7,'Massage Therapy':4.6,'Rice & Curry':4.8,'Coral':5.5,'Sports Bar':6,'Wimpy':6,'Exotic Convenience':6.5,'Capital':5.5,'Blue Check':6.2,'Giuliano B Pasta':6};
const AT_={"Ecco'la":[-286,657],'Tesco Express@-414.6':[-414,101],'Lidl':[-111,599],'JD Sports':[-70,599],'Mezze Grill':[-160,671],'Wembley Tandoori':[-150,674],'Wimpy':[-218,665],'Sports Bar':[-211,666],'The Wembley Tavern':[-225,664],'Exotic Convenience':[-202,667],'Masalchi by Atul Kochhar':[-59,270]};
/* --- atlas --- */
const AW=4096,AH=4096,sc0=mobile?.6:1,[ac,ag]=canv(AW*sc0,AH*sc0);ag.scale(sc0,sc0);let ax=2,ay=2,ah=0;const cell=(w,h,f)=>{w=Math.ceil(w);h=Math.ceil(h);if(ax+w+4>AW){ax=2;ay+=ah+6;ah=0}const x=ax,y=ay;ag.save();ag.beginPath();ag.rect(x-1,y-1,w+2,h+2);ag.clip();ag.translate(x,y);f(ag,w,h);ag.restore();ax+=w+6;ah=Math.max(ah,h);return[x/AW,1-(y+h)/AH,(x+w)/AW,1-y/AH,w/h]};
const rowCell=(L,h=100,pad=10)=>{const w=wid(L,h),k=Math.min(1,1000/w);return cell(w*k+pad*2,h*k+pad*2,g=>{g.translate(pad,pad);g.scale(k,k);row(g,L,0,0,h)})};
const ART={},art=n=>{if(ART[n])return ART[n];const b=B[n]||{bg:'#1c1d1f',w:[T(n,'jostb',Wt,{k:.7})],q:[T(n[0],'jostb',Wt)]};return ART[n]={b,w:b.none?null:rowCell(b.w),q:b.none?null:cell(132,132,(g,w)=>{g.fillStyle=b.qb||b.bg;g.fillRect(0,0,w,w);const a=wid(b.q,96),k=Math.min(1,110/a);g.translate(w/2-a*k/2,w/2-48*k);g.scale(k,k);row(g,b.q,0,0,96)}),t:TAG[n]?rowCell([T(TAG[n],'jostb',Wt,{k:.8})],72,8):null}};
const stick=cell(200,120,g=>{g.fillStyle='#fff';g.beginPath();g.roundRect(4,4,192,112,10);g.fill();ic(g,'contactlesspayment',14,14,46,'#111');ic(g,'visa',68,6,60,'#1a1f71');ic(g,'mastercard',138,14,46,'#eb001b')});
const pullC=cell(90,34,g=>{g.fillStyle='#d9dcdd';g.fillRect(0,0,90,34);txt(g,'PULL','hel',20,45,18,'#222')});
/* --- what stands in the window of trades the photographs do not cover: painted here, laid just inside the glass --- */
const DRESS={bed:cell(560,150,(g,w,h)=>{for(let i=0;i<3;i++){const x=12+i*186,c=['#6d7480','#b7a48c','#4d5a63'][i];rr(g,x,16,164,78,8,c);for(let k=0;k<4;k++)for(let j=0;j<2;j++)ell(g,x+22+k*40,36+j*24,2.5,2.5,'rgba(0,0,0,.35)');rr(g,x-2,74,168,46,10,'#ece8df');box(g,x-2,96,168,10,'#d7d1c5');rr(g,x+10,60,62,26,10,'#ffffff');rr(g,x+88,60,62,26,10,'#f7f5f0');rr(g,x-2,104,168,22,6,['#5c6b78','#8a4f4a','#a9977c'][i]);box(g,x+6,126,8,18,'#2d2622');box(g,x+150,126,8,18,'#2d2622')}}),
 laundry:cell(420,190,(g,w,h)=>{box(g,0,8,w,5,'#c9cccd');for(let i=0;i<17;i++){const x=10+i*24,c=['#23262b','#e9e6de','#5a6d86','#7a2f33','#c9b79a','#3e4a3b'][i*5%6],l=108+((i*37)%50);g.strokeStyle='#d5d8d9';g.lineWidth=2;g.beginPath();g.arc(x+10,14,5,3.1,6.6);g.stroke();pl(g,c,x+10,20,x+21,30,x+20,20+l,x,20+l,x-1,30);g.fillStyle='rgba(255,255,255,.20)';g.fillRect(x,28,6,l-8)}}),
 phone:cell(420,190,(g,w,h)=>{box(g,0,0,w,h,'rgba(236,238,240,.92)');for(let j=0;j<4;j++)for(let i=0;i<15;i++){const x=8+i*27.5,y=8+j*46,c=['#1c1d20','#d23a5e','#3a74c4','#e9e5dd','#2b8d72','#e2b23a','#8a5fb0'][(i*3+j*5)%7];rr(g,x,y,19,36,4,c);rr(g,x+3,y+3,7,9,3,'rgba(0,0,0,.45)');box(g,x+8,y-5,3,5,'#9aa0a3')}}),
 carpet:cell(420,190,(g,w,h)=>{for(let i=0;i<14;i++){const x=4+i*30,c=['#b9a58a','#8f9296','#6f3438','#cdbfa6','#5c6d7c','#a98a6a','#4c4f45'][i*3%7],y=16+((i*29)%34);rr(g,x,y,27,h-y,4,c);box(g,x+18,y,7,h-y,'rgba(0,0,0,.22)');ell(g,x+13.5,y+4,13,6,'#d9d2c2');ell(g,x+13.5,y+4,5,2.4,'#6a6156')}}),
 bookmaker:cell(420,190,(g,w,h)=>{for(let i=0;i<4;i++){const x=10+i*104;rr(g,x,10,84,170,4,'#14234f');rr(g,x+6,18,72,92,3,['#2a6a3c','#20407f','#7a2330','#2a6a3c'][i]);ell(g,x+42,64,20,20,'rgba(255,255,255,.75)');box(g,x+14,124,56,8,'#dcbb67');box(g,x+22,140,40,6,'rgba(255,255,255,.6)');box(g,x+22,152,40,6,'rgba(255,255,255,.6)')}}),
 film:cell(60,60,(g,w,h)=>{box(g,0,0,w,h,'rgba(226,232,234,.86)');box(g,0,0,w,2,'rgba(255,255,255,.95)')}),
 parts:cell(420,190,(g,w,h)=>{for(let j=0;j<3;j++){box(g,0,60+j*62,w,5,'#7f8487');for(let i=0;i<13;i++){const x=6+i*32,q=(i*7+j*3)%4;if(q===0){g.strokeStyle='#1b1c1e';g.lineWidth=9;g.beginPath();g.arc(x+13,60+j*62-19,13,0,7);g.stroke()}else rr(g,x,60+j*62-[0,38,26,46][q],24,[0,38,26,46][q],2,['','#c33129','#2d5fa8','#e3b32c'][q])}}})};
const DRK_={bed:'bed',laundry:'laundry',phone:'phone',carpet:'carpet',bookmaker:'bookmaker',office:'film',travel:'film',deposit:'film',print:'film',car_parts:'parts',doctors:'film',cab:'film'};
/* --- geometry --- */
const fp=[],fn=[],fc=[],fe=[],gp=[],gn=[],gq=[],gr=[],gs=[],dp=[],dn=[],du=[],dc=[],de=[];
const P3=(s,u,h,d)=>[s.x+s.rx*u+s.ox*d,s.y+h,-(s.n+s.rn*u+s.on*d)];
const face=(a,b,c,d,n,col,e=0)=>{for(const p of[a,b,c,a,c,d]){fp.push(...p);fn.push(...n);fc.push(col.r,col.g,col.b);fe.push(e)}};
const lampK=K('#fff3dc'),bx=(s,u0,u1,h0,h1,d0,d1,col,e=0,ue)=>{const P=(u,h,d)=>P3(s,u,h,d),N=[s.ox,0,-s.on],R=[s.rx,0,-s.rn];face(P(u0,h0,d1),P(u1,h0,d1),P(u1,h1,d1),P(u0,h1,d1),N,col,e);face(P(u1,h0,d1),P(u1,h0,d0),P(u1,h1,d0),P(u1,h1,d1),R,col,e);face(P(u0,h0,d0),P(u0,h0,d1),P(u0,h1,d1),P(u0,h1,d0),[-R[0],0,-R[2]],col,e);face(P(u0,h1,d1),P(u1,h1,d1),P(u1,h1,d0),P(u0,h1,d0),[0,1,0],col,e);face(P(u0,h0,d0),P(u1,h0,d0),P(u1,h0,d1),P(u0,h0,d1),[0,-1,0],ue===undefined?col:lampK,ue??e)};
const slope=(s,u0,u1,h0,d0,h1,d1,col)=>{const a=P3(s,u0,h1,d1),b=P3(s,u1,h1,d1),c=P3(s,u1,h0,d0),d=P3(s,u0,h0,d0),q=Math.hypot(h0-h1,d1-d0),k=(h0-h1)/q,m=(d1-d0)/q;face(a,b,c,d,[s.ox*k,m,-s.on*k],col)};
// decal: lower-left, lower-right, upper-right, upper-left as the reader sees them
const dec=(a,b,c,d,n,r,col=[1,1,1],e=0)=>{const uv=[[r[0],r[1]],[r[2],r[1]],[r[2],r[3]],[r[0],r[3]]],q=[a,b,c,d];for(const i of[0,1,2,0,2,3]){dp.push(...q[i]);dn.push(...n);du.push(...uv[i]);dc.push(...col);de.push(e)}};
const dfront=(s,u,h,w,hh,d,r,col,e)=>dec(P3(s,u-w/2,h-hh/2,d),P3(s,u+w/2,h-hh/2,d),P3(s,u+w/2,h+hh/2,d),P3(s,u-w/2,h+hh/2,d),[s.ox,0,-s.on],r,col,e);
const dside=(s,u,h,w,hh,d,r,sg,e)=>{const a=sg>0?w/2:-w/2;dec(P3(s,u,h-hh/2,d+a),P3(s,u,h-hh/2,d-a),P3(s,u,h+hh/2,d-a),P3(s,u,h+hh/2,d+a),[s.rx*sg,0,-s.rn*sg],r,[1,1,1],e)};
const fruit=(s,u,h,d,r,col)=>{const c=P3(s,u,h,d),q=(i,k)=>{const a=i*1.0472+k*.5;return k?[Math.cos(a)*.74,.67,Math.sin(a)*.74]:[Math.cos(a),0,Math.sin(a)]},t=(...T_)=>{for(const p of T_){fp.push(c[0]+p[0]*r,c[1]+p[1]*r,c[2]+p[2]*r);fn.push(...p);const k=.62+.38*p[1];fc.push(col.r*k,col.g*k,col.b*k);fe.push(0)}};for(let i=0;i<6;i++){const a=q(i,0),b=q(i+1,0),e=q(i,1),f=q(i+1,1);t(b,a,e);t(b,e,f);t(f,e,[0,1,0])}};
const ball=(s,u,h,d,r,col)=>{// clipped box: a dark core under a coat of small leaves
 const c=P3(s,u,h,d),leaf=(dir,w,cc,up)=>{const n=new V3(...dir),a=new V3(rnd()-.5,rnd()-.5,rnd()-.5).cross(n).normalize(),b=new V3().crossVectors(n,a),o=n.clone().multiplyScalar(up).add(new V3(...c)),Q=(x,y)=>[o.x+a.x*x+b.x*y,o.y+a.y*x+b.y*y,o.z+a.z*x+b.z*y];face(Q(-w,-w*.6),Q(w,-w*.6),Q(w,w*.6),Q(-w,w*.6),dir,cc)};
 for(let i=0;i<230;i++){const y=1-2*(i+.5)/230,a=i*2.39996,q=Math.sqrt(1-y*y),dir=[Math.cos(a)*q,y,Math.sin(a)*q],t=(.45+.35*(y+1)*.5)*(.7+rnd()*.6);leaf(dir,i%3?.036+rnd()*.012:.06,col.clone().multiplyScalar(i%3?t*1.25:t*.55),r*(i%3?.94+rnd()*.1:.88))}};
const glass=(s,u0,u1,h0,h1,d,W,Hr,ph,dep,spr,seed,ph2)=>{const f=[[u0,h0],[u1,h0],[u1,h1],[u0,h1]];for(const i of[0,1,2,0,2,3]){const[u,h]=f[i];gp.push(...P3(s,u,h,d));gn.push(s.ox,0,-s.on);gq.push(u+W/2,h);gr.push(W,Hr,ph,seed);gs.push(ph2,dep,spr)}};
/* --- find the wall for each shop --- */
const placed=[],CW=WALLS.filter(w=>{const[a,b,c,d,y0,y1,st]=w,L=Math.hypot(c-a,d-b);if(L<4||!NEARBY(a,b))return false;const x=(a+c)/2,n=(b+d)/2,g=hP(x,n);return y0<g+1&&y1>g+2.2&&st.t!==6});
function site(x,n,W,lv=0){let best=null,bd=24;for(const w of CW){const[a,b,c,d]=w,L=Math.hypot(c-a,d-b),tx=(c-a)/L,tn=(d-b)/L;if(L<W*.75)continue;const Wd=Math.min(W,L-.3),ox=tn,on=-tx,u0=clamp((x-a)*tx+(n-b)*tn,Wd/2+.15,L-Wd/2-.15);if(Math.hypot(a+tx*u0-x,b+tn*u0-n)>bd)continue;for(let k=0;k<60;k++){const u=u0+(k&1?-1:1)*Math.ceil(k/2)*.5;if(u<Wd/2+.1||u>L-Wd/2-.1)continue;const px=a+tx*u,pn=b+tn*u,lg5=lineGap(px+ox*5,pn+on*5,false),back=lg5>=9?1.5:lg5>lineGap(px,pn,false)-1&&lineGap(px+ox,pn+on,false)>0?5:0,q=Math.hypot(px-x,pn-n)+back;if(q>=bd)continue;if(placed.some(s=>s.lv===lv&&s.ox*ox+s.on*on>.9&&Math.abs((s.x-px)*ox+(s.n-pn)*on)<2&&Math.abs((s.x-px)*tx+(s.n-pn)*tn)<(s.W+Wd)/2+.12))continue;const g=hP(px+ox,pn+on);if([.7,2].some(e=>[-.4,0,.4].some(f=>bldTop(px+ox*e+tx*Wd*f,pn+on*e+tn*Wd*f)>g+2)))continue;bd=q;best={x:px,n:pn,ox,on,rx:-on,rn:ox,W:Wd,w}}}return best}
const LIST=[...OUTLET.map(q=>[q[0],q[1],q[2],q[3],q[4],q[5],q[6]]),...D.shops.filter(q=>!OUTLET.some(o=>o[1]===q[0]&&o[2]===q[1])).map(q=>[q[2],...(AT_[q[2]+'@'+q[0]]||AT_[q[2]]||[q[0],q[1]]),q[3]]),...EXTRA].filter(q=>NEARBY(q[1],q[2]));
/* the parades (02f_parades.js) say exactly where each unit is; they go first so nothing else takes the wall */
const PARL=PAR.flatMap(p=>p.units.map(q=>{const W=q.u1-q.u0,u=(q.u0+q.u1)/2,x=p.A[0]+p.ux*u,n=p.A[1]+p.un*u;return[q.nm,x,n,q.ty,W,0,0,{x,n,ox:p.nx,on:p.nn,rx:p.ux,rn:p.un,W,w:[...p.A,...p.B,p.gy-2.5,p.gy+p.H,{t:0,gf:0},-2.5,p.H,W,1],par:p}]}));
LIST.unshift(...PARL);
const miss=[],lc=U.uLight.value.image,lg=lc.getContext('2d');lg.globalCompositeOperation='lighter';
LIST.forEach(([nm,x,n,ty,W0,lv=0,und,fix],li)=>{const s=fix||site(x,n,W0||WD[nm]||6.6,lv);if(!s){miss.push(nm);return}s.lv=lv;placed.push(s);const lo_=lv?0:-.8;s.nm=nm;const sd=hash(nm+li),A=art(nm),b=A.b,W=s.W,h2=W/2,w=s.w,st=w[6],gy=[-.45,0,.45].map(t=>hP(s.x+s.rx*W*t+s.ox*.7,s.n+s.rn*W*t+s.on*.7));s.y=lv?OUT_Y[lv]:Math.max(gy[1],(gy[0]+gy[2])/2);
 let clr=99;for(const r of D.ribs)for(let i=0;i<r.r.length;i+=3){const dx=r.r[i]-s.x,dn=r.r[i+1]-s.n;if(Math.abs(dx*s.rx+dn*s.rn)<h2+5&&Math.abs(dx*s.ox+dn*s.on)<4.5&&r.r[i+2]>s.y+2.4)clr=Math.min(clr,r.r[i+2]-1.05-s.y)}
 if(und)clr=Math.min(clr,OUT_Y[1]-.45-s.y);if(lv)clr=4.35;
 const wt=w[5]-s.y,base=w[4]-w[7],gt=st.gf>2.8?base+st.gf-s.y:wt-.35,Ht=s.par?s.par.sh:lv?4.35:Math.max(2.72,Math.min(5.2,clr,Math.max(2.9,Math.min(gt,wt-.12)))),hf=Ht>4.2?.92:Ht>3.5?.78:.62,Hg=Ht-hf,ty2=BK[nm]||TK[ty]||ty,ph=KD[ty2]??11,food=/cafe|rest|fast|bak|bistro/.test(ty2),shop=/clothes|fashion|mens/.test(ty2),grocer=/superm|conven/.test(ty2),ph2=KD[PAIR[ty2]]??ph;
 const fr=K(b.fr||(sd>.72?'#8f9496':'#1b1d1f')),bg=K(b.bg),steel_=K('#b9bdbf'),dk=K('#26282a'),riser=food||grocer?.42:.14,pw=.2,G=.2;
 // carcass: side pilasters, plinth, fascia box with a trim line
 bx(s,-h2,-h2+pw,lo_,Ht,0,.36,fr);bx(s,h2-pw,h2,lo_,Ht,0,.36,fr);bx(s,-h2+pw,h2-pw,lo_,riser,0,.27,grocer?dk:fr.clone().multiplyScalar(.8));
 bx(s,-h2,h2,Hg,Ht,0,.44,bg,0,.75);bx(s,-h2-.03,h2+.03,Ht,Ht+.07,0,.5,fr);bx(s,-h2,h2,Hg-.05,Hg,0,.46,b.ac?K(b.ac):fr);
 if(b.ck)for(let i=0;i<W/.16-1;i++)for(let j=0;j<2;j++)if((i+j)&1)bx(s,-h2+i*.16,-h2+i*.16+.16,Hg+.02+j*.1,Hg+.12+j*.1,.44,.446,K(b.ck));
 if(b.str)for(let i=0;i<W/.25-1;i+=2)bx(s,-h2+i*.25,-h2+i*.25+.25,Hg-.34,Hg-.05,.38,.44,K('#f4f1ea'));
 // glazing and doors
 const dw=W>8?2.0:W>5.6?1.7:1.0,ds=(sd*7%1)<.4?-1:(sd*7%1)<.6?0:1,du0=clamp(ds*(h2-pw-dw/2-(W>9?1.4:.12)),-h2+pw+dw/2,h2-pw-dw/2),dt=2.3,seed=sd*37;
 const g0=-h2+pw,g1=h2-pw;glass(s,g0,g1,riser,Hg-.05,G,W,Math.max(3,Hg),ph,SH.photos[ph].d,shop?(ty2==='mens'||ty2==='mens2'?2:1):0,seed,ph2);glass(s,du0-dw/2,du0+dw/2,.03,riser+.001,G+.075,W,Math.max(3,Hg),ph,SH.photos[ph].d,0,seed,ph2);
 const post=(u,h0,h1,wd=.06,d=.29)=>bx(s,u-wd/2,u+wd/2,h0,h1,G-.02,d,fr),rail=(u0,u1,h,ht=.06,d=.29)=>bx(s,u0,u1,h-ht/2,h+ht/2,G-.02,d,fr);
 for(const[a,e]of[[g0,du0-dw/2],[du0+dw/2,g1]]){if(e-a<.25)continue;const k=Math.max(1,Math.round((e-a)/1.75));for(let i=1;i<k;i++)post(lerp(a,e,i/k),riser,Hg-.05)}
 if(Hg>3)rail(g0,g1,dt+.05);rail(g0,g1,riser+.02,.05,.31);
 post(du0-dw/2,-.1,Hg-.05,.1,.33);post(du0+dw/2,-.1,Hg-.05,.1,.33);if(dw>1.2)post(du0,0,dt,.09,.32);rail(du0-dw/2,du0+dw/2,dt+.05,.12,.33);bx(s,du0-dw/2,du0+dw/2,-.2,.16,G-.05,.31,fr);bx(s,du0-dw/2,du0+dw/2,-.3,.025,.2,.62,K('#6d6e6c'));
 const SHUT=b.shut||s.par?.o.shut;if(!SHUT)for(const e of dw>1.2?[-1,1]:[1]){const u=dw>1.2?du0+e*.13:du0+dw/2-.16;bx(s,u-.018,u+.018,.82,1.55,.36,.396,steel_);for(const h of[.88,1.49])bx(s,u-.014,u+.014,h-.014,h+.014,.3,.37,steel_)}
 if(dw>1.2&&!SHUT)dfront(s,du0+.34,1.2,.16,.06,G+.008,pullC,[1,1,1],0);
 if(!SHUT)dfront(s,du0+(dw>1.2?.55:-.1),1.42,.2,.12,G+.008,stick,[1,1,1],.1);
 // extract grille over food shops, shutter housing on the older parades
 if(food&&Hg>3&&W>5){const a=du0>0?g0+.1:g1-1.5;bx(s,a,a+1.4,dt+.14,Hg-.1,G,.25,K('#0c0d0e'));for(let h=dt+.2;h<Hg-.14;h+=.075)slope(s,a,a+1.4,h+.05,.25,h,.31,K('#6a6e70'))}
 if((grocer||st.t===5)&&Hg>2.2&&Hg<3.1)bx(s,g0,g1,Hg-.28,Hg-.05,.2,.4,K('#8a8d8e'));
 // name: built-up letters, a few layers deep so the edge catches the light
 if(!b.none){let hh=(b.s||1)*hf*.70*(W>11&&A.w[4]<8?1.18:1);const mx=W*.86;if(hh*A.w[4]>mx)hh=mx/A.w[4];hh=Math.min(hh,hf);const ww=hh*A.w[4],y=Hg+hf*.5,L=hh>.3?4:2;for(let i=0;i<L;i++){const t=i===L-1?1:.55;dfront(s,0,y,ww,hh,.449+i*.009,A.w,[t,t,t],i===L-1?1:.12)}
  if(st.t===5||wt<4.4)for(let i=0,k=Math.max(2,W/2.2|0);i<k;i++){const u=lerp(-h2+.7,h2-.7,i/(k-1));bx(s,u-.015,u+.015,Ht+.09,Ht+.14,.1,.72,dk);bx(s,u-.1,u+.1,Ht+.08,Ht+.17,.62,.82,dk,0,1.4)}}
 if(SHUT){const c=K(b.none?(sd>.5?'#8f908c':'#3c3f42'):'#6f7170'),st_=.105;bx(s,g0,g1,Hg-.34,Hg-.05,.2,.42,fr);for(let h=.02;h<Hg-.34;h+=st_){slope(s,g0+.05,g1-.05,h+st_*.55,.30,h,.335,c);slope(s,g0+.05,g1-.05,h+st_,.335,h+st_*.55,.30,c.clone().multiplyScalar(.72))}bx(s,g0+.03,g1-.03,-.05,.07,.27,.36,dk)}
 if(b.one){const q=1.9;bx(s,-q/2,q/2,Hg-.2,Hg-.2+q,.3,.56,bg);dfront(s,0,Hg-.2+q/2,q*1.0,q*1.0,.566,A.q,[1,1,1],1)}
 // projecting sign
 if(!b.none&&!(s.par&&W<4)){const u=(ds<=0?1:-1)*(h2-.14),y=clamp(Hg-.42,2.55,3.4),q=.62,D0=.46+q/2+.08;bx(s,u-.05,u+.05,y-q/2,y+q/2,D0-q/2,D0+q/2,fr);bx(s,u-.02,u+.02,y+q/2,y+q/2+.04,.2,D0+q/2,dk);dside(s,u+.054,y,q*.96,q*.96,D0,A.q,1,.8);dside(s,u-.054,y,q*.96,q*.96,D0,A.q,-1,.8)}
 // vinyl on the glass
 const lft=du0>0,ba=lft?g0:du0+dw/2,be=lft?du0-dw/2:g1,bk_=Math.max(1,Math.round((be-ba)/1.75)),bw_=(be-ba)/bk_,big=ba+bw_*((bk_>>1)+.5);if(A.t&&W>5.5){const room=bw_*.86,hh=Math.min(.34,room/A.t[4]);dfront(s,big,Math.min(Hg-.45,dt-.28),hh*A.t[4],hh,G+.006,A.t,[1,1,1],.25)}
 {const k=DRK_[ty];if(k&&!SHUT){const D_=DRESS[k],top=k==='film'?1.35:k==='bed'?riser+1.45:Math.min(dt-.15,riser+1.55),seg=(a,e)=>{const w=e-a-.12;if(w<.5)return;const hh=top-riser-.04,n=k==='film'?1:Math.max(1,Math.round(w/(hh*D_[4])));for(let i=0;i<n;i++)dfront(s,a+.06+w*(i+.5)/n,riser+.03+hh/2,w/n-.03,hh,G+.004,D_,k==='film'?[1,1,1]:[.62,.62,.62],k==='film'?.12:.55)};seg(g0,du0-dw/2);seg(du0+dw/2,g1)}}
 if(!shop&&!b.none&&!SHUT&&sd>.35)dfront(s,lft?g0+.55:g1-.55,1.05,.42,.42,G+.006,A.q,[1,1,1],.3);
 if(b.aw&&Hg>2.4){const c=K(b.aw),h1=Math.max(2.25,Hg-.75),a=-h2+.12,e=h2-.12,k=Math.round((e-a)/.42);for(let i=0;i<k;i++)slope(s,lerp(a,e,i/k),lerp(a,e,(i+1)/k),Hg-.02,.44,h1,1.75,i&1&&sd>.4?K('#ece7db'):c);bx(s,a,e,h1-.2,h1,1.72,1.75,c);for(const u of[a,e])bx(s,u-.02,u+.02,h1+.02,h1+.06,.3,1.7,steel_)}
 if(lv)return;
 // life on the pavement
 const out=(u,d)=>{const x=s.x+s.rx*u+s.ox*d,n=s.n+s.rn*u+s.on*d;return bldTop(x,n)<s.y+1&&lineGap(x,n,true)>.6},gyAt=(u,d)=>hP(s.x+s.rx*u+s.ox*d,s.n+s.rn*u+s.on*d)-s.y,solid=(u,d,r)=>PLOB.push([s.x+s.rx*u+s.ox*d,s.n+s.rn*u+s.on*d,r]);
 if(/cafe|rest|bistro/.test(ty2)&&!SHUT&&!b.none)for(const e of[-1,1]){const u=du0+e*(dw/2+.42);if(Math.abs(u)>h2-.1||!out(u,.75))continue;const g=gyAt(u,.75);bx(s,u-.24,u+.24,g-.1,g+.52,.5,.98,sd>.5?K('#34383a'):K('#8b8f8c'));bx(s,u-.21,u+.21,g+.5,g+.53,.53,.95,K('#2c2119'));ball(s,u,g+.80,.74,.31,K('#4a6a2c'));solid(u,.74,.3)}
 if((food||ty==='pub')&&sd>.12&&W>4.5&&!b.none&&!SHUT){const u=lft?-h2+1.1:h2-1.1,d=1.9;if(out(u,d)){const g=gyAt(u,d),bk=K('#17181a'),P=(uu,h,dd)=>P3(s,uu,h,dd);for(const e of[-1,1]){const a=P(u-.3,g,d+e*.28),b_=P(u+.3,g,d+e*.28),c=P(u+.3,g+1.0,d+e*.03),dd=P(u-.3,g+1.0,d+e*.03),nn=[s.ox*e,.24,-s.on*e],z=(uu,t)=>P(uu,g+t,d+e*(.289-.25*t));if(e>0){face(a,b_,c,dd,nn,bk);dec(z(u-.24,.36),z(u+.24,.36),z(u+.24,.84),z(u-.24,.84),nn,A.q)}else{face(b_,a,dd,c,nn,bk);dec(z(u+.24,.36),z(u-.24,.36),z(u-.24,.84),z(u+.24,.84),nn,A.q)}}solid(u,d,.34)}}
 if(grocer&&W<8&&/conv|groc/.test(ty)&&!b.shut){// crates of fruit and veg on a stepped stand
  const u0=lft?-h2+.3:du0+dw/2+.25,u1=lft?du0-dw/2-.25:h2-.3,pc=['#c8451f','#d99a1e','#5d8a2f','#b2282b','#d8c13a','#7c9c3c','#8a4a7a'].map(K);if(u1-u0>1&&out((u0+u1)/2,1.1))for(let u=u0,i=0;u+.56<=u1;u+=.58,i++)for(let r=0;r<2;r++){const h=.72-r*.34,d=.5+r*.42,g=gyAt(u,.9),c=pc[(i*3+r*2+(sd*7|0))%7];bx(s,u,u+.54,g+h-.34,g+h-.18,d,d+.4,K('#2f6b3a'));for(let k=0;k<12;k++){const a=u+.07+(k%4)*.133,q=d+.07+(k/4|0)*.13,z=h-.2+rnd()*.03;fruit(s,a+(rnd()-.5)*.02,g+z+.05,q,.066,c.clone().multiplyScalar(.75+rnd()*.5))}solid(u+.3,.9,.4)}}
 if(ty==='carpet'&&out(0,1.2)){// rolls leaning by the door and lying along the front
  const CC=['#b9a58a','#8f9296','#6f3438','#cdbfa6','#5c6d7c','#a98a6a'].map(K);const cs_=lft?-h2+.4:Math.min(h2-2.2,du0+dw/2+.35);for(let i=0;i<7;i++){const u=cs_+i*.27,a=.10+.05*Math.sin(i*2.1),g=gyAt(u,.8);for(let k=0;k<6;k++){const p=q=>[u+Math.cos(q)*.115,.58+Math.sin(q)*.115],q0=k*1.047,q1=q0+1.047,[x0,y0]=p(q0),[x1,y1]=p(q1),n_=[s.rx*Math.cos(q0+.52)+s.ox*Math.sin(q0+.52),0,-(s.rn*Math.cos(q0+.52)+s.on*Math.sin(q0+.52))],hh=1.7+.25*Math.sin(i*1.7);face(P3(s,x1,g,y1+.32),P3(s,x0,g,y0+.32),P3(s,x0+a,g+hh,y0-.12),P3(s,x1+a,g+hh,y1-.12),n_,CC[i%6]);face(P3(s,u+a,g+hh,.46),P3(s,u+a,g+hh,.46),P3(s,x0+a,g+hh,y0-.12),P3(s,x1+a,g+hh,y1-.12),[0,1,0],K('#d9d2c2'))}solid(u,.85,.22)}
  for(let i=0;i<3;i++){const g=gyAt(h2-1.6,1.3),y=g+.13+(i===2?.21:0),d=i===2?1.32:1.2+i*.25,c=CC[(i+2)%6],u0=lft?-h2+.3:h2-2.6,u1=u0+2.3;for(let k=0;k<7;k++){const q0=k*.898,q1=q0+.898;face(P3(s,u0,y+Math.sin(q0)*.125,d+Math.cos(q0)*.125),P3(s,u1,y+Math.sin(q0)*.125,d+Math.cos(q0)*.125),P3(s,u1,y+Math.sin(q1)*.125,d+Math.cos(q1)*.125),P3(s,u0,y+Math.sin(q1)*.125,d+Math.cos(q1)*.125),[s.ox*Math.cos(q0+.45),Math.sin(q0+.45),-s.on*Math.cos(q0+.45)],c)}}for(let u=.2;u<2.3;u+=.4)solid((lft?-h2+.3:h2-2.6)+u,1.32,.3)}
 if(nm==='The Arch'){// tables on the forecourt behind a railing
  const an=Math.atan2(s.rn,s.rx),at=(a,d)=>[s.x+s.rx*a+s.ox*d,s.n+s.rn*a+s.on*d];for(const u of[-h2+1.6,h2-1.6])for(const d of[3.4,6.2]){const[x,n]=at(u,d);if(out(u,d)&&lineGap(x,n,true)>1.5)pStand('picnic',x,n,an+1.571,hP(x,n))}
  const rl=K('#1e2022'),D1=8.2;for(let u=-h2;u<h2-.05;u+=1.5){if(Math.abs(u+.75-du0)<1.6||!out(u+.75,D1)||lineGap(...at(u+.75,D1),true)<.8)continue;const g=gyAt(u+.75,D1);bx(s,u,u+1.5,g+.98,g+1.03,D1-.02,D1+.02,rl);bx(s,u,u+1.5,g+.10,g+.14,D1-.02,D1+.02,rl);for(let k=0;k<11;k++)bx(s,u+k*.136,u+k*.136+.018,g+.1,g+1.0,D1-.009,D1+.009,rl);bx(s,u-.03,u+.03,g-.1,g+1.12,D1-.03,D1+.03,rl);solid(u+.4,D1,.2);solid(u+1.1,D1,.2)}}
 if((nm==='Stadium Cafe'||nm==='Taco Bell')&&out(0,2)){// a black boarded enclosure with tables inside
  const bk=K('#1d1c1b'),D1=3.0,sd0=nm==='Taco Bell'?-h2+.2:-h2+.4,sd1=h2-.3,run=(u0,u1,d0,d1)=>{const al=Math.abs(u1-u0)>Math.abs(d1-d0),g=gyAt((u0+u1)/2,(d0+d1)/2);for(let k=0;k<5;k++)bx(s,u0,u1,g+.04+k*.185,g+.20+k*.185,d0,d1,bk);bx(s,u0-.03,u1+.03,g+.95,g+1.0,d0-.03,d1+.03,K('#2b2927'));const L_=al?u1-u0:d1-d0;for(let q=0;q<=L_;q+=.35)solid(al?u0+q:(u0+u1)/2,al?(d0+d1)/2:d0+q,.12)};
  run(sd0,du0-dw/2-.5,D1-.09,D1);run(sd0,sd0+.09,.7,D1);if(sd1-du0-dw/2>1.2){run(du0+dw/2+.5,sd1,D1-.09,D1);run(sd1-.09,sd1,.7,D1)}
  for(let u=sd0+.9;u<sd1-.6;u+=1.75){if(Math.abs(u-du0)<dw/2+.75)continue;const X=(a,d)=>[s.x+s.rx*a+s.ox*d,s.n+s.rn*a+s.on*d],[x,n]=X(u,1.85),an=Math.atan2(s.rn,s.rx);if(typeof pStand==='function'){pStand('table',x,n,an,hP(x,n));for(const e of[-1,1]){const[c,d]=X(u+e*.62,1.85);pStand('chair',c,d,an+e*1.571,hP(c,d))}}}}
 for(let u=-h2+.3;u<h2;u+=.75)PLOB.push([s.x+s.rx*u,s.n+s.rn*u,.5]);
 if(food||sd>.6)PLP.push([s.x+s.ox*2.6+s.rx*(sd-.5)*3,s.n+s.on*2.6+s.rn*(sd-.5)*3]);
 {// light spilling out over the pavement
  const S=lc.width/GW;for(let t=-h2+1.4;t<h2;t+=2.8){const X_=(s.x+s.rx*t+s.ox*1.6-TR.x0)*S,Y_=(TR.n0-(s.n+s.rn*t+s.on*1.6))*S,r=6.5*S,G_=lg.createRadialGradient(X_,Y_,0,X_,Y_,r);G_.addColorStop(0,'rgba(255,214,158,.95)');G_.addColorStop(.45,'rgba(255,205,145,.42)');G_.addColorStop(1,'rgba(0,0,0,0)');lg.fillStyle=G_;lg.fillRect(X_-r,Y_-r,r*2,r*2)}}});
/* --- the outlet's upper walkways: slab, steel edge, glass balustrade, columns, downlights, two bridges and a stair --- */
{const con=K('#a9a69f'),edge=K('#2a2d30'),pst=K('#8f9496'),GLS=cell(40,40,g=>{g.fillStyle='rgba(205,226,224,.20)';g.fillRect(-2,-2,44,44);g.fillStyle='rgba(255,255,255,.10)';g.beginPath();g.moveTo(8,40);g.lineTo(24,0);g.lineTo(32,0);g.lineTo(16,40);g.fill()}),
 fr_=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),ox=(b[1]-a[1])/L,on=-(b[0]-a[0])/L;return{x:(a[0]+b[0])/2,n:(a[1]+b[1])/2,ox,on,rx:-on,rn:ox,L,y:0}},
 rail=(s,u0,u1,d,back)=>{const n=Math.max(1,Math.round((u1-u0)/1.6));for(let i=0;i<=n;i++){const u=lerp(u0,u1,i/n);bx(s,u-.022,u+.022,-.1,1.08,d-.03,d+.03,pst)}bx(s,u0,u1,1.08,1.13,d-.035,d+.035,pst);for(let i=0;i<n;i++){const u=lerp(u0,u1,(i+.5)/n),w=(u1-u0)/n-.10;dfront(s,u,.58,w,.90,d,GLS,[1,1,1],0)}if(back){const q={...s,ox:-s.ox,on:-s.on,rx:-s.rx,rn:-s.rn};for(let i=0;i<n;i++)dfront(q,-lerp(u0,u1,(i+.5)/n),.58,(u1-u0)/n-.10,.90,-d+.002,GLS,[1,1,1],0)}},
 // a strip along a wall; holes are stretches of the outer edge left open for a bridge or a stair
 strip=(a,b,y,dp,o={})=>{const s=fr_(a,b);s.y=y;const h=s.L/2;bx(s,-h,h,-.30,0,o.d0||0,dp,con);bx(s,-h,h,-.36,.06,dp,dp+.07,edge);const cut=(o.open||[]).slice().sort((p,q)=>p[0]-q[0]);let u=-h;for(const[p,q]of[...cut,[h,h]]){if(p-u>.4)rail(s,u,p,dp-.04,1);u=q}
  for(let u=-h+1.6;u<h-1;u+=3.2)bx(s,u-.07,u+.07,-.325,-.30,dp*.55-.07,dp*.55+.07,K('#d8d4c8'),0,1.6);
  if(o.post){const k=Math.max(1,Math.round(s.L/8.2));for(let i=0;i<=k;i++){const u=lerp(-h+.5,h-.5,i/k),x=s.x+s.rx*u+s.ox*(dp-.22),n=s.n+s.rn*u+s.on*(dp-.22),g=hP(x,n)-y;if((o.skip||[]).some(([p,q])=>u>p&&u<q)||bldTop(x,n)>-90)continue;bx(s,u-.13,u+.13,g-.3,-.3,dp-.35,dp-.09,pst);bx(s,u-.17,u+.17,g-.3,g+.12,dp-.39,dp-.05,edge);PLOB.push([x,n,.22])}}
  ribs.push({q:[s.x-s.rx*h+s.ox*dp/2,s.n-s.rn*h+s.on*dp/2,y-.07,s.x+s.rx*h+s.ox*dp/2,s.n+s.rn*h+s.on*dp/2,y-.07],w:dp-.4});return s};
 const Y1=OUT_Y[1],Y2=OUT_Y[2];
 // south side (its frame runs east to west), north side (west to east)
 const S_=strip([-234.8,93.05],[-337.4,91.35],Y1,2.7,{post:1,open:[[-51.2,-48.2],[4.6,6.3],[41.6,44.6]]}),N_=strip([-326,107.05],[-221.6,109.7],Y1,2.7,{post:1,open:[[-52.1,-49.1],[36.6,39.6]]});
 for(const x of[-233.3-.0,-326]){}
 const br=(x,w)=>{const s=fr_([x+w/2,95.7],[x+w/2,105.0]);s.y=Y1;const h=s.L/2,x0=x-w/2;bx(s,-h-.4,h+.4,-.34,0,-w,0,con);for(const d of[0,-w-.07])bx(s,-h,h,-.42,.06,d,d+.07,edge);const q={...s};rail(q,-h,h,-.05,1);rail(q,-h,h,-w+.05,1);ribs.push({q:[x,95.2,Y1-.07,x,105.5,Y1-.07],w:w-.3})};
 const at=(s,u)=>[s.x+s.rx*u,s.n+s.rn*u];br(at(S_,-49.7)[0],2.8);br(at(S_,43.1)[0],2.8);
 // over M&S: the two arms of the terrace, and the link across the side street
 strip([-358.3,121.6],[-342.8,122.2],Y1,3,{post:1,open:[[4,7.7]]});strip([-358.1,102.5],[-358.45,118.6],Y1,2.7,{post:1,open:[[-8.05,-2.6]]});
 {const s=fr_([-355.6,104.9],[-326.4,105.7]);s.y=Y1;const h=s.L/2;bx(s,-h,h,-.34,0,-1.5,1.3,con);for(const d of[-1.57,1.3])bx(s,-h,h,-.42,.06,d,d+.07,edge);rail(s,-h+.4,h-.6,1.24,1);rail(s,-h+.4,h-.6,-1.44,1);for(const u of[-4,8]){const x=at(s,u)[0],n=at(s,u)[1],g=hP(x,n)-Y1;bx(s,u-.2,u+.2,g-.3,-.34,-.3,.1,pst);PLOB.push([x,n,.32])}ribs.push({q:[-355.6,104.9,Y1-.07,-326.4,105.7,Y1-.07],w:2.5})}
 // stair down to the street, along the south gallery
 {const s={...S_,y:Y1},d0=2.75,d1=4.55,u0=6.3,g=hP(s.x+s.rx*(u0+9.4)+s.ox*3.6,s.n+s.rn*(u0+9.4)+s.on*3.6)-Y1,n=Math.ceil(-g/.168),rs=-g/n,go=.29;bx(s,4.5,6.3,-.30,0,2.7,d1,con);bx(s,4.5,6.3,-.36,.06,d1,d1+.07,edge);bx(s,4.43,4.5,-.36,.06,2.7,d1+.07,edge);rail(s,4.55,6.2,d1-.03,1);
  for(let i=1;i<n;i++){const y=-rs*i;bx(s,u0+(i-1)*go,u0+i*go+.03,y-.16,y,d0,d1,con);bx(s,u0+i*go-.03,u0+i*go+.032,y-.004,y+.003,d0,d1,edge)}
  for(const d of[d0-.05,d1])for(let i=0;i<n-1;i++){const y=-rs*(i+1);bx(s,u0+i*go,u0+(i+1)*go,y-.30,y+.03,d,d+.05,edge);bx(s,u0+i*go,u0+(i+1)*go,y+.90,y+.95,d,d+.05,pst);if(i%4===0)bx(s,u0+i*go+.1,u0+i*go+.14,y,y+.92,d+.005,d+.045,pst)}
  for(let i=0;i<(n-1)*go;i+=.7){const u=u0+i;if(-rs*(i/go)-g<2.3)PLOB.push([s.x+s.rx*u+s.ox*3.65,s.n+s.rn*u+s.on*3.65,.95])}}
 // Level 2: terraces in front of the restaurants
 for(const nm of["Frankie & Benny's","Nando's",'Zizzi','PizzaExpress','Wagamama','JRC Global Buffet',"Big Moe's Diner"]){const q=placed.find(s=>s.nm===nm&&s.lv===2);if(!q)continue;const h=q.W/2+.35,P=u=>[q.x+q.rx*u,q.n+q.rn*u];strip(P(-h),P(h),Y2,1.9)}
 for(const s of placed)if(s.lv)s.y=OUT_Y[s.lv];
 // Churros Buenos, unit 3: a kiosk on the west walkway
 {const s={x:-343.2,n:42,ox:1,on:0,rx:0,rn:1,y:hP(-342,42)},A=art('Churros Buenos'),c=K(A.b.bg),dk=K('#3a2218');bx(s,-1.5,1.5,-.4,1.02,-2.2,0,dk);bx(s,-1.62,1.62,1.02,1.08,-2.3,.22,K('#c9b591'));for(const u of[-1.46,1.40])for(const d of[-2.16,-.06])bx(s,u,u+.06,1.08,2.35,d,d+.06,edge);bx(s,-1.6,1.6,2.35,2.95,-2.3,.1,c,0,.9);bx(s,-1.4,1.4,1.08,2.35,-2.14,-2.08,K('#7a5a3c'),.12);dfront(s,0,2.65,Math.min(2.8,.40*A.w[4]),Math.min(.40,2.8/A.w[4]),.115,A.w,[1,1,1],.8);PLOB.push([-344.2,42,1.7],[-344.2,41,1.4],[-344.2,43,1.4])}}
/* --- the big signs: BOXPARK, the outlet centre, the arena and the hotels --- */
const near=(x,n,flt=()=>1)=>{let b=null,bd=30;for(const w of WALLS){const[a,c,d,e,y0,y1]=w,L=Math.hypot(d-a,e-c);if(L<4||!flt(w))continue;const u=clamp(((x-a)*(d-a)+(n-c)*(e-c))/L/L,0,1),px=a+(d-a)*u,pn=c+(e-c)*u,q=Math.hypot(px-x,pn-n);if(q<bd){bd=q;const ox=(e-c)/L,on=-(d-a)/L;b={x:px,n:pn,ox,on,rx:-on,rn:ox,w,y:0,L}}}return b};
const BXA=cell(620,330,(g,w,h)=>{// the corner chevrons: slashes running up to the corner, nested Vs behind them (from photographs of the building)
 g.fillStyle='#141517';g.fillRect(0,0,w,h);const c='#f1f0ec',B_=100,t=52;g.save();g.beginPath();g.rect(318,0,w,h);g.clip();for(let u=318-h;u<w+h;u+=B_)pl(g,c,u,h,u+t,h,u+t+h,0,u+h,0);g.restore();g.save();g.beginPath();g.rect(4,0,304,h);g.clip();for(let u=-340;u<330;u+=B_){const m=156;pl(g,c,m,h-u,m+400,h-u-400,m+400,h-u-400-t*1.1,m,h-u-t*1.1);if(u>-150)pl(g,c,m-10,h-u-60,m-410,h-u-460,m-410,h-u-460-t*1.1,m-10,h-u-60-t*1.1)}g.restore()});
const EDP=cell(200,220,(g,w,h)=>['EAT.','DRINK.','PLAY.'].forEach((t,i)=>{txt(g,t,'anton',66,6,38+i*72,'#f1f0ec','left');g.fillStyle='#f1f0ec';g.fillRect(6,69+i*72,g.measureText(t).width,5)}));
const TRD=cell(300,330,(g,w,h)=>{g.fillStyle='#121315';g.fillRect(0,0,w,h);["NANNY BILL'S",'SMOKY BOYS','SPICE SHACK','THAI EXPRESS','UDDERLICIOUS',"MAMA JACQ'S",'SPOON & RICE','HOLA GUACAMOLE','ZIA LUCIA','VIVA FALAFEL'].forEach((t,i)=>txt(g,t,'anton',25,150,20+i*32,i&1?'#f1f0ec':'#f3c53a'))});
{const s=near(-29.6,480,w=>w[4]<4&&w[5]>8&&Math.abs(w[0]-w[2])<3),q=near(-40,461,w=>w[4]<4&&w[5]>8&&Math.abs(w[1]-w[3])<3),bk=K('#121315'),bk2=K('#1b1c1f'),wh=K('#e9e8e4');for(const[f,sg]of[[s,1],[q,-1]]){// corner at the south end of the east face / east end of the south face
  const c={...f},cn_=sg>0?(-(f.L/2)):0;const e=[[f.w[0],f.w[1]],[f.w[2],f.w[3]]].sort((a,b)=>Math.hypot(a[0]+29,a[1]-461)-Math.hypot(b[0]+29,b[1]-461))[0];c.x=e[0];c.n=e[1];c.y=hP(c.x+c.ox,c.n+c.on);const top=f.w[5]-c.y;/* u grows away from the corner on one face and towards it on the other */
  const U=(a,b)=>sg>0?[a,b]:[-b,-a],L=13;let[a,b]=U(0,L);bx(c,a,b,-.6,top+.02,0,.16,bk);for(let k=0;k<L/.3;k++){const[u0,u1]=U(k*.3,k*.3+.15);bx(c,u0,u1,-.4,3.25,.16,.22,bk2)}bx(c,a,b,3.25,3.33,.16,.24,K('#2a2b2e'));for(let k=1;k<6;k++){const[u0,u1]=U(k*L/6-.012,k*L/6+.012);bx(c,u0,u1,3.33,top,.155,.166,K('#050506'))}
  const h0=3.6,h1=Math.min(top-1.2,3.6+4.5),m=(h1-h0)*1.88,[p0,p1]=U(.05,m),R_=sg>0?[BXA[2],BXA[1],BXA[0],BXA[3]]:BXA;dfront(c,(p0+p1)/2,(h0+h1)/2,m-.05,h1-h0,.172,R_,[1,1,1],.35);
  if(sg>0){dfront(c,m+1.7,(h0+h1)/2-.1,2.1,2.3,.174,EDP,[1,1,1],.5);
   bx(c,L,f.L-.1,top-2.9,top+.02,0,.3,bk);for(let i=0;i<5;i++){const t=i===4?1:.42;dfront(c,L+8.2,top-1.45,2.5*art('BOXPARK').w[4],2.5,.32+i*.03,ART['BOXPARK'].w,[t,t,t],i===4?.9:.1)}
   // glazed food hall front under the name, warm inside, with the traders' names by the doors
   const W=26,g_={...c};g_.x=c.x+c.rx*(L+W/2);g_.n=c.n+c.rn*(L+W/2);g_.y=hP(g_.x+c.ox,g_.n+c.on);const Hg=f.w[5]-g_.y-2.9;glass(g_,-W/2,W/2,.1,Hg,.2,W,Math.max(3.4,Hg),KD.bistro,5,0,3.2,KD.restaurant);bx(g_,-W/2,W/2,-.8,.12,0,.34,bk);for(let k=0;k<=13;k++)bx(g_,-W/2+k*2-.05,-W/2+k*2+.05,0,Hg,.18,k%3?.32:.42,bk2);for(const h of[2.45,Hg-.03])bx(g_,-W/2,W/2,h-.05,h+.05,.18,.34,bk2);for(const u of[-5,1,7])for(const e of[-.13,.13])bx(g_,u+e-.02,u+e+.02,.8,1.6,.4,.44,K('#c9ccce'));for(const u of[-8,4])dfront(g_,u,1.35,1.35,1.49,.21,TRD,[1,1,1],.35);bx(g_,-W/2,W/2,Hg,Hg+.06,.3,1.5,bk,0,.9);
   for(const u of[-10,-4,8])PLP.push([g_.x+c.rx*u+c.ox*3,g_.n+c.rn*u+c.on*3])}
  // light rail round the parapet
  for(let k=0;k<f.L/3.5;k++){const[u0,u1]=U(k*3.5,k*3.5+.06);bx(c,u0,u1,top,top+.95,.02,.08,bk2)}{const[u0,u1]=U(0,f.L);bx(c,u0,u1,top+.92,top+.98,.02,.08,bk2)}}}
const BRD=cell(560,380,(g,w,h)=>{g.fillStyle='#17181b';g.fillRect(0,0,w,h);mk.cine&&(g.save(),g.translate(60,20),mk.cine(g,120),g.restore());txt(g,'cineworld','round',86,190,92,'#fff','left',350);const t=['M&S Outlet','Nike','GAP','Adidas','Clarks',"Levi's"];t.forEach((n,i)=>{const b=B[n],x=20+(i%3)*178,y=180+(i/3|0)*98;g.fillStyle=b.bg;g.fillRect(x,y,166,86);const a=wid(b.w,60),k=Math.min(1,146/a);g.save();g.translate(x+83-a*k/2,y+43-30*k);g.scale(k,k);row(g,b.w,0,0,60);g.restore()})});
const WEL=cell(700,420,(g,w,h)=>{g.fillStyle='#5b2d86';g.fillRect(0,0,w,h);pl(g,'#e02a63',0,0,w*.42,0,w*.18,h*.5,0,h*.42);pl(g,'#1fa7d8',w*.05,h*.52,w*.3,h*.05,w*.72,h*.03,w*.96,h*.45,w*.7,h,w*.3,h);g.strokeStyle='rgba(20,20,40,.35)';g.lineWidth=3;for(let i=0;i<26;i++){g.beginPath();g.moveTo(w*.5,h*.62);g.lineTo(w*.5+Math.cos(i*.2417)*w,h*.62+Math.sin(i*.2417)*w);g.stroke()}g.save();g.translate(w/2,h*.40);const L='WELCOME';g.font=FN.slab.replace('$',132);let W=[...L].map(c=>g.measureText(c).width),T_=W.reduce((a,b)=>a+b),x=-T_/2;[...L].forEach((c,i)=>{const m=x+W[i]/2,y=(m/T_)*(m/T_)*110;for(let k=9;k>=0;k-=3)txt(g,c,'slab',132*(1+.0*k),m-k,y+k,k?'#1c1530':'#ffd21f');x+=W[i]});g.restore();pl(g,'#f7f4ec',w*.22,h*.66,w*.78,h*.62,w*.79,h*.74,w*.23,h*.78);g.save();g.translate(w*.505,h*.70);g.rotate(-.03);txt(g,"LET'S EXPERIENCE TOGETHER",'jostb',34,0,2,'#1c1530','center',370);g.restore()});
const LDO=rowCell([T('LONDON DESIGNER OUTLET','jostb','#ffffff',{ls:.08})],96,8),OVO=rowCell([T('OVO','black','#00a84f',{k:1}),SP(.25),T('ARENA','montb','#14213d',{k:.8,ls:.02}),SP(.2),T('WEMBLEY','montb','#14213d',{k:.8,ls:.02})],96,8),OVW=rowCell([T('OVO','black','#35d07f',{k:1}),SP(.25),T('ARENA','montb','#fff',{k:.85}),SP(.2),T('WEMBLEY','montb','#fff',{k:.85})],96,8);
{const up=(x,n)=>{const f=near(x,n,w=>w[4]<9&&w[5]>20&&w[5]<27);if(f)f.y=0;return f},big=(f,y,hh,A,e=.8,d=.35,col=[1,1,1])=>{for(let i=0;i<4;i++){const t=i===3?1:.45;dfront(f,0,y,hh*A[4],hh,d+i*.03,A,col.map(c=>c*t),i===3?e:.1)}};
 for(const[x,n]of[[-338,83],[-322,93],[-300,8],[-243,83]]){const f=up(x,n);if(!f)continue;const y=f.w[5]-1.35;bx(f,-9.6,9.6,y-.75,y+.75,0,.3,K('#1b1d20'));big(f,y,1.25,LDO,.9,.32)}
 {const f=up(-338,79);if(f){const y=f.w[5]-8.6;bx(f,-5.2,5.2,y-1.6,y+5.5,0,.28,K('#1a1b1e'));dfront(f,0,y+2,9.6,6.5,.29,BRD,[1,1,1],.7)}}
 {const f=up(-243,80);if(f){const y=f.w[5]-7.4;bx(f,-5.7,5.7,y-3.4,y+3.4,0,.18,K('#1a1b1e'));dfront(f,0,y,11,6.6,.19,WEL,[1,1,1],.25)}}
 // arena name: small at the gable's peak, lit over the doors
 {const f={x:-176.9,n:229.8,ox:1,on:0,rx:0,rn:1,y:0};big(f,29.75,.8,OVO,.6,.12);const g_={x:-163.4,n:240,ox:1,on:0,rx:0,rn:1,y:hP(-160,240)};bx(g_,-9.5,9.5,3.7,4.9,-1.5,1.9,K('#16181b'),0,.8);big(g_,4.3,.82,OVW,1,1.92)}
 // hotels: name at the top of the facade
 const hot=(x,n,nm,hh,dy,flt)=>{const f=near(x,n,flt);if(!f)return;f.y=0;const A=art(nm).w,w=hh*A[4];bx(f,-w/2+.2,w/2-.2,f.w[5]-dy-.06,f.w[5]-dy+.06,0,.72,K('#33363a'));big(f,f.w[5]-dy,hh,A,1,.74)};
 hot(11,566,'Novotel',2.1,2.0,w=>w[5]>30&&w[5]<40);hot(-190,152,'Hilton',2.6,2.4,w=>w[5]>35);hot(-207,111,'Hilton',2.6,2.4,w=>w[5]>35);
 {const f=near(-119,740,w=>w[5]>30&&w[5]<36);if(f){f.y=0;const y=f.w[5]-5;bx(f,-1.1,1.1,y-3.6,y+3.6,0,.4,K('#50217a'));const A=art('Premier Inn').w,h=1.5,l=6.2;/* turned a quarter: reads upwards */const P=(a,b)=>P3(f,b,y+a,.42);dec(P(-l/2,h/2),P(l/2,h/2),P(l/2,-h/2),P(-l/2,-h/2),[f.ox,0,-f.on],A,[1,1,1],1)}}}
{const f=$('#credits');if(f){f.append('Shop interior photographs (cropped): ');SH.photos.forEach((p,i)=>{const a=document.createElement('a');a.href=p.cr[3];a.target='_blank';a.rel='noopener';a.textContent=p.cr[1]+' ('+p.cr[2]+')';f.append(i?', ':'',a)});f.append('. Mannequins: Haldane Martin (CC BY 2.0), Merja Wesander (CC BY 4.0). Shop signs are drawn for this project; the names and marks belong to their owners. ')}}
U.uLight.value.needsUpdate=true;window.SHOPDBG={placed,miss,atlas:[ay+ah,AH],canvas:ac,ay:()=>ay+ah};
/* --- meshes: one for the joinery, one for the glass, one for the signs --- */
const mk3=(o,m)=>{const g=new THREE.BufferGeometry();for(const k in o)g.setAttribute(k,new THREE.Float32BufferAttribute(o[k][0],o[k][1]));const q=new THREE.Mesh(g,m);scene.add(q);return q};
{const vx='attribute float aE;varying float vE;varying vec3 vW,vNw;',vb='vE=aE;vW=transformed;vNw=normal;',fh='varying float vE;varying vec3 vW,vNw;'+LMG;
 const m=mk3({position:[fp,3],normal:[fn,3],color:[fc,3],aE:[fe,1]},patch(M(0xffffff,.42,.08,{vertexColors:true}),vx,vb,fh,{'color_fragment':'#include <color_fragment>\n float gvis=texture2D(uVis,gUV(vW.xz+vNw.xz*1.3)).r;diffuseColor.rgb*=.90+.16*fbm(vW.xz*1.3+vW.y*1.7);','aomap_fragment':VIS,'emissivemap_fragment':'totalEmissiveRadiance+=diffuseColor.rgb*lampAt(vW.xz+vNw.xz)*uNight*.10+vec3(1.,.86,.64)*vE*(uNight*.62+.05);'}));m.castShadow=m.receiveShadow=true;m.userData.x='shopf';
 const t=tex(ac),d=mk3({position:[dp,3],normal:[dn,3],uv:[du,2],color:[dc,3],aE:[de,1]},patch(M(0xffffff,.45,0,{map:t,vertexColors:true,transparent:true,depthWrite:false}),vx,vb,fh,{'aomap_fragment':'float gvis=texture2D(uVis,gUV(vW.xz+vNw.xz*1.3)).r;'+VIS,'emissivemap_fragment':'totalEmissiveRadiance+=diffuseColor.rgb*(vE*(uNight*.40+.05)+lampAt(vW.xz+vNw.xz)*uNight*.10);'}));d.receiveShadow=true;d.renderOrder=2;d.userData.x='shops'}
{const n=SH.photos.length+1,tw=768,thh=384,[c,g]=canv(tw,thh),da=new Uint8Array(tw*thh*4*n),im=await Promise.all([...SH.photos.map(p=>loadImg(p.i)),loadImg(SH.spr)]);im.forEach((m,i)=>{g.clearRect(0,0,tw,thh);g.drawImage(m,0,0,tw,thh);da.set(g.getImageData(0,0,tw,thh).data,i*tw*thh*4)});
 const ta=new THREE.DataArrayTexture(da,tw,thh,n);ta.format=THREE.RGBAFormat;ta.type=THREE.UnsignedByteType;ta.minFilter=THREE.LinearMipmapLinearFilter;ta.magFilter=THREE.LinearFilter;ta.generateMipmaps=true;ta.anisotropy=8;ta.needsUpdate=true;
 const m=new THREE.MeshBasicMaterial({color:0xffffff});m.userData.u={uPh:{value:ta}};const vd='varying vec2 vP;varying vec4 vR;varying vec3 vS,vW,vNw;',fd=vd+'uniform highp sampler2DArray uPh;'+LMG;
 patch(m,'attribute vec2 aP;attribute vec4 aR;attribute vec3 aG;'+vd,'vP=aP;vR=aR;vS=aG;vW=transformed;vNw=normal;',fd,{'opaque_fragment':`{
  vec3 N=normalize(vNw),rd=vW-cameraPosition;float dist=length(rd);rd/=dist;vec3 Tg=vec3(N.z,0.,-N.x);vec3 td=vec3(dot(rd,Tg),rd.y,max(-dot(rd,N),.07));float W=vR.x,Hr=vR.y,D=vS.y,TW=Hr*1.72;vec3 p0=vec3(vP,0.);
  float tb=D/td.z;vec2 qb=p0.xy+td.xy*tb;float uu=qb.x/TW+floor(vR.w)*.37,ti=floor(uu);vec2 pu=vec2(fract(uu),clamp(1.-qb.y/Hr,.004,.996));float pi=mod(ti+floor(vR.w),2.)<.5?vR.z:vS.x;vec2 gx=vec2(fwidth(vP.x)/TW,0.)*(1.+D/max(dist,1.)),gy=vec2(0.,fwidth(vP.y)/Hr)*(1.+D/max(dist,1.));vec3 col=textureGrad(uPh,vec3(pu,pi),gx,gy).rgb;float z=D;float cj=min(pu.x,1.-pu.x)*TW;if(W>TW*.8)col=mix(vec3(.74,.73,.70)*(.82+.18*smoothstep(0.,.14,cj)),col,smoothstep(.15,.16,cj));
  float tf=td.y<0.?-p0.y/td.y:1e5,tc=td.y>0.?(Hr-p0.y)/td.y:1e5,tw=td.x>0.?(W-p0.x)/td.x:-p0.x/min(td.x,-1e-4);float tm=min(tf,min(tc,tw));vec3 glow=vec3(0.);
  if(tm<tb){vec3 q=p0+td*tm;z=q.z;float mu=1.-abs(mod(q.x/TW,2.)-1.);if(tm==tf){col=textureLod(uPh,vec3(mu,.96,vR.z),3.5).rgb*(.8+.2*step(.03,fract(q.x*1.6))*step(.03,fract(q.z*1.6)));}else if(tm==tc){col=mix(textureLod(uPh,vec3(mu,.05,vR.z),5.).rgb,vec3(.8),.5);vec2 sp=vec2(fract(q.x/1.3)-.5,fract(q.z/1.1)-.5)*vec2(1.3,1.1);glow=vec3(1.,.9,.74)*smoothstep(.11,.07,length(sp));}else col=textureLod(uPh,vec3(fract(q.z/TW+.31),clamp(1.-q.y/Hr,.02,.98),vR.z),clamp(log2(dist*.16)+1.5,1.5,6.)).rgb*.85;}
  col*=col;float lit=1.05-.13*z;
  if(vS.z>.5){ // window dressing: a plinth with mannequins standing on it
   if(p0.y<.42)col=vec3(.42,.40,.38)*(.7+.6*p0.y);else if(td.y<0.){float tp=(.42-p0.y)/td.y;if(tp<min(tm,tb)&&tp*td.z<1.05){vec3 q=p0+td*tp;col=vec3(.55,.53,.50)*(1.-.35*exp(-12.*abs(q.z-.55)));lit=1.;glow=vec3(0.);}}
   vec2 ps=p0.xy+td.xy/td.z*.55;float cw=1.12,ci=floor(ps.x/cw),h=h21(vec2(ci,floor(vR.w*7.)));vec2 l=vec2((fract(ps.x/cw)-.5)*cw,(ps.y-.42)/1.83);if(h>(vS.z>1.5?.58:.18)&&abs(l.x)<.355&&l.y>0.&&l.y<1.&&ps.x>0.&&ps.x<W){float k=vS.z>1.5?4.:floor(fract(h*17.3)*5.);vec4 sp=textureGrad(uPh,vec3((k*153.+76.5+l.x/.71*150.)/768.,1.-(l.y*380.+1.)/384.,${n-1}.),vec2(fwidth(vP.x)*.27,0.),vec2(0.,fwidth(vP.y)*.55));col=mix(col,sp.rgb*sp.rgb*.95,sp.a);lit=mix(lit,1.12,sp.a);glow*=1.-sp.a;}}
  vec3 lamp=mix(vec3(1.,.93,.84),vec3(1.,.80,.56),uNight);float gvis=texture2D(uVis,gUV(vW.xz+N.xz*1.4)).r;
  vec3 ins=col*lit*(uAmb*.30*gvis+uSunC*.022*max(dot(N,uSunD),0.)+lamp*mix(.36,.21,uNight)*mix(1.,.55,uWet*(1.-uNight)))+glow*mix(.6,.55,uNight);
  float sm=vn(vP*vec2(1.7,.9)+vR.w);vec3 Ng=normalize(N+Tg*(vn(vP*.9+vR.w*3.)-.5)*.012+vec3(0.,(vn(vP.yx*.8)-.5)*.010,0.)),R=reflect(rd,Ng);float nv=max(-dot(rd,Ng),0.),F=.065+.935*pow(1.-nv,5.);F*=mix(1.,.55,uNight);vec3 rf=dist<260.?envRay(vW+N*1.2,R,.5):skyCol(R)*.7;
  outgoingLight=mix(ins*vec3(.93,.97,.95),rf,F)+uAmb*.012*sm;}
 #include <opaque_fragment>`});
 const q=mk3({position:[gp,3],normal:[gn,3],aP:[gq,2],aR:[gr,4],aG:[gs,3]},m);q.userData.x='shopg'}
}
