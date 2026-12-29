/* ---------- shopfronts: every mapped shop gets a real unit with its own sign, window, door and lit interior ---------- */
await SLO.file('data/shops.js');await tick('Opening the shops…');
{const SH=window.WSHOPS,ICO=SH.icons;
await Promise.all(SH.fonts.map(async q=>{try{document.fonts.add(await(taken(q[2])||fontOf(q)))}catch(e){}}));
/* --- signs, drawn here: rows of lettering, vector marks and shapes. Each brand has a wide sign (w) and a square mark (q) --- */
const FN={anton:'400 $px Anton',jost:'500 $px WJost',jostb:'700 $px WJost',serif:'700 $px WPlayfair',script:'400 $px WPacifico',round:'600 $px WFredoka',mark:'400 $px WMarker',osw:'600 $px WOswald',black:'400 $px WArchivo',mont:'600 $px WMontserrat',montb:'800 $px WMontserrat',didot:'500 $px WBodoni',slab:'400 $px WAlfa',brush:'400 $px WKaushan',hel:'700 $px Helvetica Neue,Helvetica,Arial',helr:'500 $px Helvetica Neue,Helvetica,Arial'};
const T=(t,f,c,o={})=>({t,f,c,...o}),I=(p,c,o={})=>({p,c,...o}),X=(w,d)=>({d,w}),SP=w=>({w,d(){}});
const p2={};const ic=(g,n,x,y,s,c)=>{g.save();g.translate(x,y);g.scale(s/24,s/24);g.fillStyle=c;g.fill(p2[n]||(p2[n]=new Path2D(ICO[n])));g.restore()};
const mg=canv(8,8)[1];
// each item: k = height share, y = vertical shift, sk = slant, ls = letter spacing
const fit=(it,h)=>{if(it.d)return it.w*h;if(it.p)return h*(it.k||1);/* asked twice for each word, once for the board's width and once to write it */if(it.h_===h)return it.w_;const s=h*(it.k||.86);mg.font=FN[it.f].replace('$',s);mg.letterSpacing=(it.ls||0)*s+'px';it.h_=h;return it.w_=mg.measureText(it.t).width+(it.sk?s*.16:0)};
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
 /* the round sign: the name in a ring, a sheep's head in dark glasses (p009) */
 bscR:(g,h)=>{ell(g,h*.5,h*.5,h*.5,h*.5,'#0e0f10');g.save();g.translate(h*.5,h*.5);g.font=FN.jostb.replace('$',h*.165);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';const ring=(t,a0,st,q)=>[...t].forEach((c,i)=>{g.save();g.rotate(a0+(i-(t.length-1)/2)*st);g.translate(0,q*h*.395);g.fillText(c,0,0);g.restore()});ring('BLACK SHEEP',0,.25,-1);ring('COFFEE',0,-.25,1);g.restore();ell(g,h*.5,h*.47,h*.17,h*.13,'#fff');ell(g,h*.5,h*.56,h*.11,h*.15,'#fff');ell(g,h*.32,h*.47,h*.07,h*.035,'#fff');ell(g,h*.68,h*.47,h*.07,h*.035,'#fff');ell(g,h*.44,h*.49,h*.05,h*.035,'#0e0f10');ell(g,h*.56,h*.49,h*.05,h*.035,'#0e0f10');box(g,h*.44,h*.475,h*.12,h*.018,'#0e0f10')},
 horse:(g,h,c='#fff')=>{g.save();g.scale(h/100,h/100);g.fillStyle=c;g.beginPath();g.moveTo(10,30);g.quadraticCurveTo(14,12,30,12);g.quadraticCurveTo(42,14,44,34);g.quadraticCurveTo(60,40,78,34);g.quadraticCurveTo(94,36,92,60);g.quadraticCurveTo(88,48,84,50);g.lineTo(82,92);g.lineTo(75,92);g.lineTo(72,62);g.quadraticCurveTo(56,66,44,62);g.lineTo(38,92);g.lineTo(31,92);g.lineTo(32,60);g.quadraticCurveTo(26,46,24,34);g.lineTo(12,38);g.closePath();g.fill();g.restore()}};
const SQ=(fn,w=1)=>X(w,(g,h)=>fn(g,h)),Wt='#ffffff';
// bg fascia panel, fr window frame, k interior kind, w wide sign, q square mark (qb its ground), ex built-up letters

const B={
'Lidl':{bg:'#0050aa',w:[SQ(mk.lidl)],q:[SQ(mk.lidl)],qb:'#0050aa',one:1,s:1.35},
'JD Sports':{bg:'#0c0c0d',ac:'#ffe500',w:[T('JD','montb',Wt,{sk:1}),SP(.25),T('SPORTS','montb',Wt,{sk:1,k:.62})],q:[T('JD','montb',Wt,{sk:1,k:.7})]},
'Tesco Express':{bg:'#f7f7f5',w:[X(3.05,(g,h)=>{txt(g,'TESCO','serif',h*.76,h*1.5,h*.38,'#e51c23');for(let i=0;i<5;i++)pl(g,'#00539f',h*(.12+i*.56),h*.80,h*(.52+i*.56),h*.80,h*(.44+i*.56),h*.98,h*(.02+i*.56),h*.98)}),SP(.25),T('express','hel','#00539f',{k:.62,y:.04})],q:[X(1,(g,h)=>{txt(g,'TESCO','serif',h*.29,h*.5,h*.42,'#e51c23');for(let i=0;i<5;i++)pl(g,'#00539f',h*(.06+i*.18),h*.62,h*(.20+i*.18),h*.62,h*(.17+i*.18),h*.70,h*(.02+i*.18),h*.70)})],qb:'#f7f7f5'},
// Sign panels above the door and the adjoining pane at the Civic Centre
// (wembleypark.com/shops-markets/sainsburys-local-wembley-park).
'Civic Local':{lines:2,bg:'#5d5560',fr:'#303032',np:1,w:[X(2.14,(g,h,w)=>{
 txt(g,"Sainsbury’s",'hel',h*.42,w*.024,h*.265,'#ffac24','left',w*.955);
 txt(g,'Local','helr',h*.426,w*.024,h*.704,'#faf9f6','left');
})],q:[T('S','hel',Wt)]},
"Sainsbury's Local":{bg:'#ee6b00',w:[T("Sainsbury's",'hel',Wt),SP(.22),T('Local','helr',Wt)],q:[T('S','hel',Wt,{k:.95})]},
'Co-op Food':{bg:'#14323c',w:[SQ(mk.coop),SP(.3),T('food','round',Wt,{k:.7})],q:[SQ(mk.coop)],qb:'#ffffff'},
'Costa':{bg:'#6c1c34',w:[SQ((g,h)=>mk.bean(g,h)),SP(.22),T('COSTA','mont',Wt,{ls:.06}),SP(.2),T('COFFEE','mont',Wt,{ls:.06,k:.5})],q:[SQ((g,h)=>mk.bean(g,h))]},
'Starbucks':{bg:'#1b1d1c',w:[I('starbucks',Wt),SP(.25),T('STARBUCKS','montb',Wt,{ls:.05,k:.7})],q:[I('starbucks',Wt,{k:.98})],qb:'#00704a'},
'SpaMedica':{bg:'#1f3142',w:[T('SpaMedica','jost','#eef3f3')],q:[T('SpaMedica','jost','#f5f6f7')],qb:'#1f3142'},
'Greggs':{bg:'#00558f',w:[SQ(mk.greggs),SP(.2),T('GREGGS','montb',Wt,{ls:.02})],q:[SQ(mk.greggs)],qb:'#00558f'},
'Five Guys':{bg:'#10110f',fr:'#1b1f1e',np:1,w:[T('FIVE GUYS','black',Wt,{ls:.01})],q:[X(1,(g,h)=>{txt(g,'FIVE','black',h*.36,h*.5,h*.33,'#d5202c');txt(g,'GUYS','black',h*.36,h*.5,h*.69,'#d5202c')})],qb:'#ffffff'},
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
// The two white lines are fastened to the glass. The blade has just
// the outline B (Wembley Park’s 2026 FA Cup final guide, 'Where to eat').
'Bread Ahead':{lines:2,bg:'#131519',fr:'#222429',w:[X(1.55,(g,h,w)=>{
 g.fillStyle=Wt;g.font=FN.helr.replace('$',h*.53);g.letterSpacing=h*.025+'px';
 g.textAlign='left';g.textBaseline='alphabetic';
 for(const [i,t]of ['BREAD','AHEAD'].entries()){
  const a=g.measureText(t);g.save();g.translate(0,h*(.46+i*.50));
  g.scale(w/a.width,h*.418/a.actualBoundingBoxAscent);g.fillText(t,0,0);g.restore();
 }
})],q:[X(.72,(g,h,w)=>{
 g.font=FN.hel.replace('$',h*1.14);g.textAlign='center';g.textBaseline='middle';
 g.lineWidth=h*.029;g.strokeStyle='#fff2dd';g.strokeText('B',w*.5,h*.55,w);
})]},
'Slim Chickens':{bg:'#bf1128',fr:'#222327',np:1,w:[T('SLIM CHICKENS','anton','#fff8e7',{ls:.02})],q:[X(1,(g,h)=>{txt(g,'SLIM','anton',h*.36,h*.5,h*.34,'#c8202d');txt(g,'CHICKENS','anton',h*.22,h*.5,h*.70,'#1c1a19')})],qb:'#f4f0e6'},
'Butlers Fine Foods & Provisions':{bg:'#1e3a34',w:[T('Butlers','serif','#e6d5a6'),SP(.3),T('FINE FOODS & PROVISIONS','jost','#e6d5a6',{k:.42,ls:.1})],q:[T('B','serif','#e6d5a6')]},
'Masalchi by Atul Kochhar':{bg:'#1f3d33',fr:'#1b2f29',np:1,w:[T('MASALCHI','jostb','#efece2',{ls:.06})],q:[T('M','jostb','#efece2')]},
/* white, two lines, letters of .5 and .3 m (Geograph 8289986, 8 April 2026, CC BY-SA 2.0) */'Estadio Lounge':{bg:'#1b2a27',fr:'#1b2623',np:1,w:[X(4.9,(g,h)=>{const g_=(t,z,y,x0,w)=>{g.save();g.font=FN.jostb.replace('$',z);g.textAlign='left';g.textBaseline='middle';g.fillStyle=Wt;g.translate(x0,y);g.scale(w/g.measureText(t).width,1);g.fillText(t,0,0);g.restore()};g_('ESTADIO LOUNGE',h*.60,h*.24,h*.05,h*4.8);g_('CAFÉ BAR',h*.38,h*.80,h*1.72,h*1.46)})],q:[T('E','jostb',Wt)]},
'Meat & Social':{bg:'#1a1817',w:[T('MEAT & SOCIAL','slab','#f1ebe0',{k:.68})],q:[T('M','slab','#f1ebe0')]},
'Mooboo':{bg:'#ffffff',w:[T('mooboo','round','#2a2a2a')],q:[T('moo','round','#2a2a2a',{k:.5})],qb:'#ffffff'},
'Bake + Brew':{bg:'#27231f',w:[T('BAKE + BREW','jostb','#f2ead9',{ls:.08})],q:[T('B+B','jostb','#f2ead9',{k:.45})]},
'Tian Tian Market':{bg:'#c8161d',w:[T('天天','hel',Wt),SP(.2),T('TIAN TIAN MARKET','jostb',Wt,{k:.6})],q:[T('天','hel',Wt)]},
'Specsavers':{bg:'#f7f8f6',w:[X(1.92,mk.spec)],q:[X(1,(g,h)=>{g.save();g.translate(0,h*.24);g.scale(.52,.52);mk.spec(g,h);g.restore()})],qb:'#f7f8f6',s:1.2},
'Urban Rose Beauty':{bg:'#f3e6e4',w:[T('URBAN ROSE','didot','#7b3b4a',{ls:.12}),SP(.25),T('BEAUTY','jost','#7b3b4a',{k:.42,ls:.25})],q:[T('UR','didot','#7b3b4a',{k:.55})],qb:'#f3e6e4'},
'Mileto Caffè':{bg:'#20313a',w:[T('Mileto','serif','#f1e7d3'),SP(.2),T('CAFFÈ','jost','#f1e7d3',{k:.5,ls:.2})],q:[T('M','serif','#f1e7d3')],aw:'#2f5a4f'},
'The White Horse':{bg:'#15201c',fr:'#1b2623',np:1,w:[X(7.2,(g,h)=>{const g_=(t,f,z,y,x0,w,c)=>{g.save();g.font=FN[f].replace('$',z);g.textAlign='left';g.textBaseline='middle';g.fillStyle=c;g.translate(x0,y);g.scale(w/g.measureText(t).width,1);g.fillText(t,0,0);g.restore()};g_('THE','jost',h*.22,h*.09,h*3.4,h*.40,Wt);g_('WHITE HORSE','jost',h*.82,h*.71,h*.05,h*7.1,Wt)})],q:[T('WH','jost',Wt,{k:.5})]},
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
'Moss':{q:[T('M','jost',Wt)],bg:'#222324',np:1,w:[T('MOSS','jost',Wt,{ls:.11})]},
'Lovisa':{q:[T('l','serif','#101012')],bg:'#fff9ef',w:[T('lovisa','serif','#101012')]},
'Holland & Barrett':{q:[T('H&B','jost',Wt)],bg:'#143e30',np:1,w:[T('Holland & Barrett','jost',Wt,{ls:.02})]},
'Skopes':{q:[T('S','mont',Wt)],bg:'#191916',w:[T('SKOPES','mont',Wt,{ls:.11})]},
'Amorino':{bg:'#2b1a14',fr:'#272626',np:1,w:[X(3.86,(g,h)=>{txt(g,'Amorino','serif',h*.84,h*1.93,h*.40,'#fffcf7');txt(g,'GELATO AL NATURALE','mont',h*.25,h*1.93,h*.90,'#fffcf7')})],q:[T('a','serif','#e9c98a')]},
};
/* the parades and the newer openings. Colours and lettering follow the real fascia where it could be seen; a plain sans on a plain board where it could not */
const PL=(t,bg,c=Wt,q=t[0],o={})=>({bg,w:[T(t,'hel',c,{k:.72})],q:[T(q,'hel',c,{k:q.length>1?.55:.8})],...o});
mk.bell=(g,h,c='#8a3fd1')=>{g.fillStyle=c;g.beginPath();g.moveTo(h*.5,h*.06);g.quadraticCurveTo(h*.86,h*.10,h*.84,h*.55);g.lineTo(h*.98,h*.78);g.lineTo(h*.02,h*.78);g.lineTo(h*.16,h*.55);g.quadraticCurveTo(h*.14,h*.10,h*.5,h*.06);g.fill();ell(g,h*.5,h*.86,h*.10,h*.08,c)};
mk.sciss=(g,h,c='#1a1a1a')=>{g.strokeStyle=c;g.lineWidth=h*.05;for(const e of[-1,1]){g.beginPath();g.moveTo(h*(.5+e*.34),h*.04);g.lineTo(h*(.5-e*.2),h*.72);g.stroke();g.beginPath();g.arc(h*(.5-e*.24),h*.84,h*.11,0,7);g.stroke()}};
mk.cross=(g,h,c=Wt)=>{box(g,h*.36,h*.08,h*.28,h*.84,c);box(g,h*.08,h*.36,h*.84,h*.28,c)};
Object.assign(B,{
'Black Sheep Coffee':{bg:'#2a1d15',fr:'#232527',w:[X(6.0,(g,h)=>{g.save();g.font=FN.osw.replace('$',h*1.17);g.textAlign='left';g.textBaseline='alphabetic';g.fillStyle='#f3eee2';g.translate(0,h*.97);g.scale(h*6/g.measureText('BLACK SHEEP COFFEE').width,1);g.fillText('BLACK SHEEP COFFEE',0,0);g.restore()})],q:[X(1,(g,h)=>{mk.bscR(g,h)})],qb:'#0f1011'},'Wembley Stadium Store':{bg:'#0f7f78',fr:'#d9dcdd',w:[T('WEMBLEY STADIUM STORE','jostb',Wt,{ls:.05,k:.78})],q:[X(1,(g,h)=>{g.strokeStyle=Wt;g.lineWidth=h*.06;g.beginPath();g.arc(h/2,h*.8,h*.4,Math.PI,0);g.stroke()})]},
'Currys':{bg:'#4a1a8c',none:1,np:1,w:[T('Currys','round',Wt)],q:[T('C','round',Wt)],s:1.2},'Haute Dolci':{bg:'#15201c',fr:'#1b2623',np:1,w:[X(1.9,(g,h)=>{txt(g,'HD','didot',h*.72,h*.95,h*.36,'#f0eadf');g.letterSpacing=h*.05+'px';txt(g,'HAUTE DOLCI','jost',h*.19,h*.97,h*.86,'#f0eadf');g.letterSpacing='0px'})],q:[T('HD','didot','#f0eadf',{k:.55})]},'Choppaluna':{bg:'#2c6a45',w:[T('Choppaluna','round',Wt)],q:[T('C','round',Wt)]},'Heavenly Desserts':{bg:'#201c22',w:[T('Heavenly Desserts','didot','#f0e4cf')],q:[T('HD','didot','#f0e4cf',{k:.55})]},'Remoli':{bg:'#f1ece0',w:[T('PASTA REMOLI','jostb','#1f3f33',{ls:.06})],q:[T('R','jostb','#1f3f33')],qb:'#f1ece0'},'Thermomix':{bg:'#f2f2f0',w:[T('thermomix','jostb','#1f8a4c')],q:[T('t','jostb','#1f8a4c')],qb:'#f2f2f0'},'Chop Chop':PL('CHOP CHOP','#1c1d1f'),'The Cuddle Club':{bg:'#f0dfe0',w:[T('The Cuddle Club','round','#5a3a4a')],q:[T('CC','round','#5a3a4a',{k:.6})],qb:'#f0dfe0'},'Banning Dental & Skin Practice':{bg:'#eef0ef',w:[T('BANNING','jost','#27454b',{ls:.12}),SP(.2),T('DENTAL & SKIN','jost','#27454b',{k:.5,ls:.1})],q:[T('B','jost','#27454b')],qb:'#eef0ef'},'Macaroni Penguin':{bg:'#f5c93c',w:[T('Macaroni Penguin','round','#1d2a44')],q:[T('MP','round','#1d2a44',{k:.6})],qb:'#f5c93c'},
'Wembley Park Medical Centre':{bg:'#f2f4f6',w:[T('Wembley Park Medical Centre','hel','#1a4fa0',{k:.62}),SP(.3),X(1.5,(g,h)=>{box(g,0,h*.18,h*1.45,h*.62,'#1a5eb8');g.save();g.transform(1,0,-.2,1,h*.1,0);txt(g,'NHS','hel',h*.55,h*.72,h*.51,Wt);g.restore()})],q:[SQ((g,h)=>mk.cross(g,h,'#1a5eb8'))],qb:'#f2f4f6'},'Fresh Arts':PL('FRESH ARTS','#1d1e21',Wt,'FA'),'Quintain Living':{bg:'#1d1f22',w:[T('quintain living','jost',Wt)],q:[T('ql','jost',Wt,{k:.6})]},'Royal Philharmonic Orchestra':{bg:'#17191d',w:[T('ROYAL PHILHARMONIC ORCHESTRA','didot',Wt,{k:.6,ls:.06})],q:[T('RPO','didot',Wt,{k:.42})]},"Canopy Children's Nursery":{bg:'#1b1c1e',w:[T('CANOPY','serif',Wt)],q:[T('C','serif',Wt)]},'Wembley Grill':PL('WEMBLEY GRILL','#201d1c','#f0b23c','WG'),'The Early Bird':PL('THE EARLY BIRD','#274a3c',Wt,'EB'),"St George's Hotel":{bg:'#22304c',w:[T("ST GEORGE'S HOTEL",'didot',Wt,{k:.76,ls:.06})],q:[T('SG','didot',Wt,{k:.55})]},
'Fireaway Pizza':{bg:'#17181a',w:[T('FIREAWAY','osw','#ef5a28',{ls:.03}),SP(.2),T('PIZZA','osw',Wt)],q:[T('F','osw','#ef5a28')]},'The Crock of Gold':{bg:'#1e3b2a',w:[T('The Crock of Gold','serif','#e2c46c')],q:[T('CG','serif','#e2c46c',{k:.55})]},'Tasty Fried Chicken':PL('TASTY FRIED CHICKEN','#c8202a',Wt,'TFC'),'Spud Me':PL('SPUD ME','#f0c23a','#2a2320','SM'),'M&S Consultants':PL('M&S CONSULTANTS','#e6e4de','#27303f','M'),'K K Food & Wine':PL('K K FOOD & WINE','#1f5fa8',Wt,'KK',{aw:'#1f5fa8'}),'Moulin Cafe & Restaurant':PL('MOULIN CAFE & RESTAURANT','#5a2a22','#f1dfb6','M'),'Lahore Flavours':PL('LAHORE FLAVOURS','#16422f','#f0cf6a','LF'),'Chicken World':PL('CHICKEN WORLD','#c3222a',Wt,'CW'),
'Afrikana':{bg:'#141312',w:[T('AFRIKANA','anton','#f0a92c',{ls:.06})],q:[T('A','anton','#f0a92c')]},'Guest Services':{bg:'#1b1c1e',w:[T('GUEST SERVICES','osw',Wt,{ls:.05})],q:[X(1,(g,h)=>{g.strokeStyle=Wt;g.lineWidth=h*.05;g.beginPath();g.arc(h/2,h/2,h*.4,0,7);g.stroke();txt(g,'i','serif',h*.6,h*.5,h*.53,Wt)})]},'Phone Outlet':{bg:'#1c2a4a',w:[T('PHONE OUTLET','osw',Wt,{ls:.04})],q:[T('PO','osw',Wt)]},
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
Object.assign(B,{
'Paddy Power':{...B['Paddy Power'],bg:'#0b5a3c'},'Wembley Park Food Center':{bg:'#e2551f',fr:'#d9501d',w:[T('WEMBLEY PARK FOOD CENTER','hel','#2a1a14',{k:.66})],q:[T('W','hel','#2a1a14')],aw:'#e0662f'},
'Slamburger':{bg:'#1a1b1d',w:[T('SLAM','anton',Wt),X(.62,(g,h)=>{box(g,h*.04,-h*.02,h*.54,h*1.04,'#cf2027');txt(g,'B','anton',h*.86,h*.31,h*.52,Wt)}),T('URGER','anton',Wt)],q:[T('SB','anton',Wt,{k:.7})]},
'11 Hour Express':{bg:'#2f8f45',fr:'#3f9a4a',ac:'#d0262c',w:[X(7.2,(g,h)=>{box(g,0,h*-.05,h*7.2,h*.14,'#d0262c');box(g,0,h*.09,h*7.2,h*.05,'#fff');box(g,h*2.5,0,h*2.2,h,'#fff');txt(g,'11','black',h*.62,h*3.6,h*.38,'#d0262c');txt(g,'EXPRESS','hel',h*.26,h*3.6,h*.82,'#2f7f3d')})],q:[T('11','hel','#d0262c')],qb:'#ffffff',aw:'#d9d3b4'},
'Selekt Chicken':{bg:'#cf2027',w:[T('SELEKT CHICKEN','hel',Wt,{ls:.02})],q:[T('SC','hel',Wt,{k:.6})]},'James Crook':{bg:'#4d1420',fr:'#3b1019',w:[T('JAMES CROOK','serif','#d9bd86',{k:.8}),SP(.25),T('FUNERAL DIRECTORS','serif','#d9bd86',{k:.40})],q:[T('JC','serif','#d9bd86',{k:.55})]},
'Beauty Source':{bg:'#ece7e0',w:[T('BEAUTY SOURCE','jost','#6b5a52',{ls:.08,k:.8})],q:[T('B','jost','#6b5a52')],qb:'#ece7e0'},'Love Food':{bg:'#23302f',fr:'#23302f',w:[T('LOVE','jostb',Wt,{k:.8,ls:.06}),SP(.2),T('FOOD','jostb',Wt,{k:.8,ls:.06})],q:[T('LF','jostb',Wt,{k:.6})]},'A Touch of Class':{bg:'#23409a',fr:'#23409a',w:[T('A Touch of Class','hel',Wt,{k:.72})],q:[T('A','hel',Wt)]},
'Angus Burgers':{bg:'#171717',w:[T('Angus Burgers','brush','#dcaa3c')],q:[T('AB','brush','#dcaa3c',{k:.6})]},'Off Licence & Grocery':{bg:'#1d8a48',fr:'#1d8a48',w:[T('OFF LICENCE & GROCERY','hel',Wt,{k:.72})],q:[T('OL','hel',Wt,{k:.6})],aw:'#1d8a48'},'#blankB':{bg:'#1f86c4',fr:'#1f86c4',none:1},/* 27 Bridge Road, right-hand side (food hygiene register, July 2025): the name is sure, its lettering is not, so plain */'Spud Me':PL('SPUD ME','#1f8f8c',Wt,'SM'),'The Grand Saffron':{bg:'#1f3a2c',w:[T('THE GRAND SAFFRON','didot','#e6c987',{k:.72,ls:.06})],q:[T('GS','didot','#e6c987',{k:.55})]},
'Beauty Squared':{bg:'#2c2d30',w:[T('BEAUTY SQUARED','jost','#d9b56c',{k:.78,ls:.12})],q:[T('B','jost','#d9b56c'),T('2','jost','#d9b56c',{k:.45,y:-.2})]},'CXI Love Food':{bg:'#303236',w:[T('CXI','jostb',Wt,{ls:.08}),SP(.3),T('LOVE FOOD','jost',Wt,{k:.7,ls:.12})],q:[T('CXI','jostb',Wt,{k:.5})]},
'Kaito Sushi':{bg:'#17181a',w:[T('KAITO SUSHI','jostb',Wt,{k:.82,ls:.1})],q:[T('K','jostb',Wt)]},"Grandma's":{bg:'#efe9dc',w:[T("Grandma's",'script','#5a2d23',{y:-.04})],q:[T('G','script','#5a2d23',{k:.8})],qb:'#efe9dc'},'Lakomka':{bg:'#f0eee8',w:[T('LAKOMKA','hel','#1f5fae',{ls:.05})],q:[T('L','hel','#1f5fae')],qb:'#f0eee8',aw:'#2267b0'},
'Health First Pharmacy':{bg:'#58aac9',w:[T('HEALTH FIRST PHARMACY','hel',Wt,{k:.66})],q:[X(1,(g,h)=>{box(g,h*.38,h*.14,h*.24,h*.72,'#1f9a4c');box(g,h*.14,h*.38,h*.72,h*.24,'#1f9a4c')})],qb:'#ffffff'},'Ni Hao':{bg:'#8a1a1c',w:[T('NI HAO','jostb','#f3d58a',{ls:.12})],q:[T('NH','jostb','#f3d58a',{k:.55})]},'Capital Food & Wine':{bg:'#1f6b3a',fr:'#1f6b3a',w:[T('CAPITAL FOOD & WINE','hel',Wt,{k:.72})],q:[T('C','hel',Wt)]},
"Baker's Haven":PL("BAKER'S HAVEN",'#3a2a22','#f1e3c8','BH'),'B Smart':PL('B SMART','#16181b','#8fd14a','BS'),'DrKSuya':PL('DrKSuya','#17181a','#f2a93a','DK'),"JAV'S":PL("JAV'S",'#1c1d1f',Wt,'J'),
'Lyca Off Licence':{bg:'#1f5fd0',fr:'#1f5fd0',w:[T('OFF LICENCE','hel',Wt,{k:.72}),SP(.5),T('Lyca','round',Wt)],q:[T('L','round',Wt)]},'Arena Express':{bg:'#f4f5f6',w:[T('ARENA EXPRESS','hel','#1f4fb0',{k:.76}),SP(.4),T('Lyca','round','#1f5fd0')],q:[T('AE','hel','#1f4fb0',{k:.55})],qb:'#ffffff'},'The Early Bird':{bg:'#f0c22b',w:[T('THE EARLY BIRD','jostb','#1b1b1b',{k:.76,ls:.04})],q:[T('EB','jostb','#1b1b1b',{k:.6})]},
'Desi Firangi Tadka':PL('DESI FIRANGI TADKA','#33363b','#e8dcc2','DF'),'CoLaz':{bg:'#f3f2f0',w:[T('CoLaz','jostb','#c2257a')],q:[T('C','jostb','#c2257a')],qb:'#f3f2f0'},'Original Biryaniwala':PL('ORIGINAL BIRYANIWALA','#7d1c1c','#f3d58a','OB'),
'The Corner House':{bg:'#1e2a33',w:[T('THE CORNER HOUSE','didot','#e7d4a0',{k:.76,ls:.06})],q:[T('CH','didot','#e7d4a0',{k:.55})]},'Jena':PL('JENA','#202124',Wt,'J'),'PST Perfect Chicken':PL('PST PERFECT CHICKEN','#c4201f',Wt,'PC'),'NGM Property':PL('NGM PROPERTY','#23364f',Wt,'N'),
"Felicia's":{bg:'#d4508a',w:[T("Felicia's",'script',Wt,{k:.8,y:-.04})],q:[T('F','script',Wt,{k:.8})]},'Triangle Nails':{bg:'#6b1a2c',w:[T('Triangle Nails','serif',Wt,{k:.76})],q:[T('TN','serif',Wt,{k:.55})]},'Bank House':{bg:'#eceae4',fr:'#eceae4',w:[T('BANK HOUSE','jost','#2a2c2f',{k:.6,ls:.16})],q:[T('B','jost','#2a2c2f')],qb:'#eceae4'},
'Station 31':{bg:'#efe6d0',w:[T('STATION 31','jostb','#2b2622',{k:.8,ls:.08})],q:[T('31','jostb','#2b2622',{k:.7})],qb:'#efe6d0'},'Ipanema Restaurant and Bar':{bg:'#f3f3f1',w:[X(3.2,(g,h)=>{g.fillStyle='#151515';for(let i=0;i<3;i++){g.beginPath();g.moveTo(0,h*(.18+i*.3));for(let x=0;x<=3.2;x+=.1)g.lineTo(x*h,h*(.18+i*.3+.09*Math.sin(x*3.9)));for(let x=3.2;x>=0;x-=.1)g.lineTo(x*h,h*(.32+i*.3+.09*Math.sin(x*3.9)));g.fill()}}),SP(.3),T('IPANEMA','jostb','#151515',{ls:.1})],q:[T('I','jostb','#151515')],qb:'#f3f3f1'},
'Peaceful Solutions':PL('PEACEFUL SOLUTIONS','#3c4a57',Wt,'PS'),"Andy's Barber":PL("ANDY'S BARBER",'#1d1e20',Wt,'A'),'Fone Us':PL('FONE US','#1d57a8',Wt,'FU'),
'The Wembley Tavern':{bg:'#1b1c1e',w:[T('THE WEMBLEY TAVERN','jostb','#e9e4d8',{k:.74,ls:.04})],q:[T('WT','jostb','#e9e4d8',{k:.55})]},'Wimpy':{bg:'#f4f3ef',fr:'#c8161d',w:[T('WIMPY','black','#d8121c',{ls:.03})],q:[X(1,(g,h)=>{g.save();g.translate(0,h*.27);g.scale(.45,.45);mk.wimpy(g,h);g.restore()})],qb:'#d8121c'},
'Stadium Sports Bar':PL('STADIUM SPORTS BAR','#161718',Wt,'SB'),'Stadium Kebab & Grill':PL('STADIUM KEBAB & GRILL','#161718',Wt,'SK'),'K K Food & Wine':PL('K K FOOD & WINE','#c41f27',Wt,'KK',{aw:'#c41f27'}),
'Wembley Tandoori':{bg:'#221e1d',w:[T('WEMBLEY TANDOORI','jostb','#efe9df',{ls:.06,k:.86}),SP(.2),X(.9,(g,h)=>{for(let i=0;i<3;i++)ell(g,h*(.15+i*.3),h*.5,h*.11,h*.11,'#e2562a')})],q:[T('WT','jostb','#efe9df',{k:.55})]},'Tak Barber Shop':{bg:'#1a1b1d',w:[T('TAK','jostb',Wt,{ls:.06}),SP(.25),T('BARBER SHOP','jostb',Wt,{ls:.03})],q:[SQ((g,h)=>mk.sciss(g,h,Wt))]},
'Clean Scene':{bg:'#e6cf7a',w:[T('CLEAN SCENE','slab','#b4261f',{k:.86}),SP(.25),T('DRY CLEANERS','slab','#b4261f',{k:.40})],q:[T('CS','slab','#b4261f',{k:.6})]},'Moulin Cafe & Restaurant':{bg:'#6f7476',w:[T('MOULIN','serif','#ece9e0',{ls:.14})],q:[T('M','serif','#ece9e0')],aw:'#4b4038'},'Foster Games':{bg:'#36696b',w:[T('FOSTER GAMES','slab','#a8402c',{k:.8})],q:[T('FG','slab','#a8402c',{k:.6})]},'Betfred':{bg:'#1c3f94',fr:'#1c3f94',w:[T('BET','hel',Wt,{sk:1}),T('FRED','hel','#e5252c',{sk:1})],q:[T('BF','hel',Wt,{k:.6})]},
'Home Store':{bg:'#cc1f26',w:[T('HOME STORE','hel',Wt,{ls:.04})],q:[T('HS','hel',Wt,{k:.6})],s:1.1},'Sangit Express':{bg:'#e6541d',w:[T('Sangit','serif',Wt),SP(.12),T('express','serif',Wt,{k:.62,y:.08})],q:[T('S','serif',Wt)],aw:'#2a2b2d'},"Young's Peking Restaurant":{bg:'#f1f0ec',w:[T("Young's",'brush','#17171a',{k:1}),SP(.35),T('Peking Restaurant','brush','#17171a',{k:.42})],q:[T('Y','brush','#17171a')],qb:'#f1f0ec'},
'Goan Spice':{bg:'#eee7d6',w:[T('Goan Spice','brush','#c5232b')],q:[X(1,(g,h)=>{g.strokeStyle='#c5232b';g.lineWidth=h*.06;g.beginPath();g.arc(h/2,h/2,h*.42,0,7);g.stroke();txt(g,'GOAN','hel',h*.22,h*.5,h*.42,'#c5232b');txt(g,'Spice','brush',h*.24,h*.5,h*.64,'#1c1c1c')})],qb:'#ffffff'},'Felicia':{bg:'#c93a62',w:[T('Felicia','script',Wt,{k:.8,y:-.04}),SP(.9),T('Triangle','script',Wt,{k:.8,y:-.04})],q:[T('F','script',Wt,{k:.8})]},'Orbit Cleaners':PL('ORBIT CLEANERS','#c3252b',Wt,'O'),
'Aesthetics & Laser Clinic':{bg:'#85898c',w:[T('AESTHETICS & LASER CLINIC','jostb','#1c1d1f',{k:.7,ls:.03})],q:[X(1,(g,h)=>pl(g,'#1c1d1f',h*.2,h*.38,h*.35,h*.2,h*.65,h*.2,h*.8,h*.38,h*.5,h*.82))],qb:'#d9dbdc'},'Wembley Dental Centre':{bg:'#1f62b0',w:[T('Wembley Dental Centre','hel',Wt,{k:.72})],q:[T('W','hel',Wt)]},'Blue Check':{bg:'#f0efeb',w:[T('BLUE CHECK','jostb','#1d459c',{ls:.06})],q:[T('BC','jostb','#1d459c',{k:.6})],qb:'#f0efeb'},
'Feed the Yak':PL('FEED THE YAK','#1d1c1b','#f0e8d8','FY'),'The Grocery Store':PL('THE GROCERY STORE','#24493a',Wt,'GS')});
Object.assign(B,{'Foster Games':{bg:'#b3261e',w:[T('FOSTER GAMES','slab','#f1e3cf',{k:.8})],q:[T('FG','slab','#f1e3cf',{k:.6})]},'The Crock of Gold':{bg:'#141414',w:[T('THE CROCK OF GOLD','serif','#d8b25a',{k:.72,ls:.03})],q:[T('CG','serif','#d8b25a',{k:.5})]},'Wembley Dental Centre':{bg:'#1b2c52',w:[T('Wembley Dental Centre','hel',Wt,{k:.72})],q:[T('W','hel',Wt)]},
'Blue Check':{bg:'#f0efeb',w:[T('BLUE CHECK','jostb','#161616',{ls:.06})],q:[T('BC','jostb','#161616',{k:.6})],qb:'#f0efeb'},'Rice & Curry':{bg:'#38251b',w:[T('RICE & CURRY','jostb','#f2e4c6',{k:.8,ls:.04})],q:[T('RC','jostb','#f2e4c6',{k:.6})]}});
const TK={sports:'sports',optician:'gift',pub:'bistro',grocery:'convenience',electronics:'gift',houseware:'gift',kitchen:'gift',department_store:'fashion',chocolate:'bakery',outdoor:'mens2',alcohol:'convenience',bookmaker:'gift',kiosk:'bakery',fitness:'gym',massage:'cosmetics',funeral:'gift',hotel:'bistro',caps:'mens2',hair:'beauty',bicycle:'gift',nutrition:'pharmacy',print:'gift',office:'gift',doctors:'gift',cab:'gift',travel:'gift',phone:'gift',laundry:'gift',deposit:'gift',post_office:'convenience',car_parts:'gift',carpet:'gift',bed:'gift',home:'gift'};
const BK={'JD Sports':'trainers','Nike':'sports','Adidas':'trainers','Puma':'sports','Superdry':'mens','Tommy Hilfiger':'mens','The Label Yard':'fashion','Guess':'fashion','Police Lifestyle Outlet':'mens','GAP':'mens2',"Levi's":'mens2','BOSS':'mens2','Timberland':'mens','Clarks':'shoes','Wagamama':'bistro','Masalchi by Atul Kochhar':'bistro','Estadio Lounge':'bistro','Meat & Social':'bistro','Specsavers':'gift','Sunglass Hut':'gift','Churros Buenos':'bakery','Starbucks':'cafe'};
// only wording confirmed as in use (Tesco: retailtimes.co.uk); everything else stays blank
const TAG={'Tesco Express':'Every little helps'};
const EXTRA=[["McDonald's",-143,622,'fast_food'],['Londis',-181,641,'convenience'],['El Estudio',-92,436,'fitness'],['More Yoga',-74.5,412,'fitness'],
 // newer openings: own page on wembleypark.com and, for food, the Brent register with its street number; the place in the row follows the number
['Haute Dolci',-93,231,'cafe',8],['Choppaluna',-138,176,'fast_food',7],['Heavenly Desserts',-172,128,'cafe',8],['Remoli',-112,369,'restaurant',7],['Thermomix',-93,357,'kitchen',6.5],['Chop Chop',-93.4,371.5,'hair',5.6],['The Cuddle Club',205,222,'gift',7],['Banning Dental & Skin Practice',-95.5,459,'doctors',7],['Macaroni Penguin',-95.5,450,'gift',7],
 ['Wembley Park Medical Centre',-175.5,466.7,'doctors',9],['Fresh Arts',-211,445.1,'gift',8],['Quintain Living',-35.5,441.8,'office',9],['Royal Philharmonic Orchestra',81.8,456,'office',9],['Wembley Grill',13.7,563,'fast_food',5],['The Early Bird',-283,512,'cafe',5.6],['Feed the Yak',38,216,'pub',8],['The Grocery Store',-310.1,-144.9,'convenience',8.5],['Black Sheep Coffee',-318,-150.5,'cafe',7],
 ['Novotel',11,561.5,'hotel'],['Hilton',-190,151,'hotel'],['Premier Inn',-119,739,'hotel'],['Wembley International Hotel',-271,426.7,'hotel'],['Holiday Inn',-380,-37,'hotel'],['ibis',-375,-94.5,'hotel'],['Premier Inn',-309.8,-37,'hotel'],["St George's Hotel",-477.9,-79.8,'hotel']];
const WD={'Lidl':16,'JD Sports':18,'Nike':15,'M&S Outlet':15,'Adidas':11,"Sainsbury's Local":13,'Co-op Food':13,'Tesco Express':10,'TGI Fridays':13,'Five Guys':10,"McDonald's":11,'Tommy Hilfiger':10,'Vans':8.5,'The White Horse':14,'Masalchi by Atul Kochhar':10,'Estadio Lounge':10,'Starbucks':8.5,'Greggs':7,'Tian Tian Market':9,'Superdry':9,'Puma':9,'The North Face':8,'Union Park Grocers':9,'Butlers Fine Foods & Provisions':8,'JRC Global Buffet':11,'Pret A Manger':9,'Meat & Social':10,'Bread Ahead':9,'Churros Buenos':4.2,'Londis':7,'Massage Therapy':4.6,'Rice & Curry':4.8,'Coral':5.5,'Sports Bar':6,'Wimpy':6,'Exotic Convenience':6.5,'Capital':5.5,'Blue Check':6.2,'Giuliano B Pasta':6};
const AT_={"Ecco'la":[-286,657],'Tesco Express@-414.6':[-414,101],'Lidl':[-111,599],'Currys':[-52.5,599],'JD Sports':[-70,599],'Mezze Grill':[-160,671],'Wembley Tandoori':[-150,674],'Wimpy':[-218,665],'Sports Bar':[-211,666],'The Wembley Tavern':[-225,664],'Exotic Convenience':[-202,667],'Masalchi by Atul Kochhar':[-59,270]};
/* --- place by place ---
   Every shopfront and sign is a unit(x,n,fn). Near the start it is drawn at once. Anywhere else fn first runs dry: it only tells the town what it must know from the beginning
   (what you can bump into, where the windows and their rooms are, the light on the pavement); the shapes and the lettering follow when ZONE makes that place. fn may therefore run twice.
   Each place has its own two meshes and its own sheet of signs, just as large as it needs. */
let DRY=false,RE=false,BUF=null;const PLACES=new Map(),PSZ=120,ZR=60,AW=2048,sc0=mobile?.42:1,
 newBuf=()=>({fp:new Grow(4096),fn:new Grow(4096),fc:new Grow(4096),fe:new Grow(),dp:new Grow(),dn:new Grow(),du:new Grow(),dc:new Grow(),de:new Grow(),m:new Map(),cells:[],ax:2,ay:2,ah:0}),
 /* own: a small piece one would miss at once, a stair: on computers it stands by itself and from the first picture, wherever it is. Phones make it with its place, when somebody comes near */unit=(x,n,fn,own)=>{const i=Math.floor(x/PSZ),j=Math.floor(n/PSZ),o=own&&!LITE,k=o?own:i+','+j;let p=PLACES.get(k);if(!p)PLACES.set(k,p={x:(i+.5)*PSZ,n:(j+.5)*PSZ,f:[]}),p.now=SLO.full||o||ZONE.seen(p.x,p.n,ZR);if(p.now){BUF=p.b||(p.b=newBuf());fn();BUF=null}else{DRY=true;fn();DRY=false;p.f.push(fn)}},
 lists=[PLOB,SOLQ,PLP,ribs,SHOPL],
 again=(p,fn)=>{const L=lists.map(a=>a.length),s=_s;RE=true;BUF=p.b;try{fn()}finally{RE=false;BUF=null;lists.forEach((a,i)=>{a.length=L[i]});_s=s}},
 // something drawn once for each sheet that uses it
 once=(k,f)=>{if(DRY)return f();let c=BUF.m.get(k);if(!c)BUF.m.set(k,c=f());return c};
// a picture on the sheet of this place: its corner numbers are in pixels until the sheet is finished
const cell=(w,h,f)=>{w=Math.ceil(w);h=Math.ceil(h);if(DRY)return[0,0,1,1,w/h];const b=BUF;if(b.ax+w+4>AW){b.ax=2;b.ay+=b.ah+6;b.ah=0}const x=b.ax,y=b.ay;b.cells.push([x,y,w,h,f]);b.ax+=w+6;b.ah=Math.max(b.ah,h);return[x,-(y+h),x+w,-y,w/h]};
const rowCell=(L,h=70,pad=6)=>{const w=wid(L,h),k=Math.min(1,760/w);return cell(w*k+pad*2,h*k+pad*2,g=>{g.translate(pad,pad);g.scale(k,k);row(g,L,0,0,h)})};
const art=n=>once('a '+n,()=>{const b=B[n]||{bg:'#1c1d1f',w:[T(n,'jostb',Wt,{k:.7})],q:[T(n[0],'jostb',Wt)]};if(DRY)return{b,w:[0,0,1,1,6],q:[0,0,1,1,1],t:null};return{b,w:b.none?null:rowCell(b.w,b.lines===2?124:70),q:b.none?null:cell(98,98,(g,w)=>{g.fillStyle=b.qb||b.bg;g.fillRect(0,0,w,w);const a=wid(b.q,71),k=Math.min(1,82/a);g.translate(w/2-a*k/2,w/2-35.5*k);g.scale(k,k);row(g,b.q,0,0,71)}),t:TAG[n]?rowCell([T(TAG[n],'jostb',Wt,{k:.8})],72,8):null}});
const stick=()=>once('stick',()=>cell(200,120,g=>{g.fillStyle='#fff';g.beginPath();g.roundRect(4,4,192,112,10);g.fill();ic(g,'contactlesspayment',14,14,46,'#111');ic(g,'visa',68,6,60,'#1a1f71');ic(g,'mastercard',138,14,46,'#eb001b')}));
/* opening hours by the door, as each shop's own page on wembleypark.com gives them (read 25 December 2026; Bread Ahead: breadahead.com). A name in LDO_H stands in the Outlet: a branch of the same house elsewhere gets none. Whoever is not in here has no hours on the glass */
const HOURS={BOXPARK:"Mon – Sat;11am – 11pm|Sunday;11am – 10pm","Black Sheep Coffee":"Mon – Fri;6am – 9pm|Sat – Sun;6.30am – 9pm","Bread Ahead":"Mon – Sat;7am – 8pm|Sunday;9am – 6pm","Meat & Social":"Sun – Thu;12pm – 10.30pm|Fri – Sat;12pm – 11pm","Butlers Fine Foods & Provisions":"Mon – Fri;7am – 11pm|Sat – Sun;8am – 11pm","Co-op Food":"Daily;7am – 11pm","Five Guys":"Sun – Thu;11am – 10pm|Fri – Sat;11am – 11pm","Haute Dolci":"Daily;10am – 12am","Masalchi by Atul Kochhar":"Mon – Thu;11am – 10pm|Fri – Sat;11am – 10.30pm|Sunday;11.30am – 9.30pm","The White Horse":"Mon – Sat;12pm – 11pm|Sunday;12pm – 10.30pm","Estadio Lounge":"Sun – Thu;9am – 11pm|Fri – Sat;9am – 12am","Choppaluna":"Daily;11am – 9pm","itsu":"Daily;11am – 9pm","Tesco Express":"Daily;7am – 11pm","Sainsbury's Local":"Monday;6am – 11pm|Tue – Sat;6am – 12am|Sunday;12pm – 6pm","Mooboo":"Mon – Sat;11am – 6.30pm|Sunday;11am – 5pm","Remoli":"Sun – Thu;11am – 10pm|Fri – Sat;11am – 11pm","Chop Chop":"Mon – Fri;10am – 8pm|Saturday;9am – 7pm|Sunday;11am – 6pm","Specsavers":"Mon – Sat;9am – 6pm|Sunday;11am – 5pm","Urban Rose Beauty":"Mon – Fri;10am – 8pm|Saturday;10am – 6pm|Sunday;11am – 5pm","The Cuddle Club":"Sun – Mon;10am – 5pm|Tuesday;10am – 6pm|Wed – Sat;9am – 6pm","The Grocery Store":"Daily;8am – 8pm","Thermomix":"Tue – Sat;9am – 5pm","Tian Tian Market":"Sun – Thu;10am – 9pm|Fri – Sat;10am – 9.30pm"},LDO_H={"Big Moe's Diner":"Mon – Thu;11.30am – 9.30pm|Friday;11.30am – 10.30pm|Saturday;9am – 10.30pm|Sunday;9am – 9.30pm","Afrikana":"Daily;10am – 8pm","Amorino":"Daily;10am – 12am","Beirut Wonders":"Mon – Thu;10am – 8pm|Fri – Sat;9am – 9pm|Sunday;11am – 6pm","Chaboba":"Mon – Sat;10.15am – 7.45pm|Sunday;10am – 6.45pm","DumDums":"Daily;10am – 8pm","Frankie & Benny's":"Mon – Thu;12pm – 10pm|Friday;12pm – 11pm|Saturday;9am – 11pm|Sunday;9am – 10pm","JRC Global Buffet":"Mon – Thu;1pm – 9.30pm|Friday;1pm – 10pm|Saturday;12pm – 10.30pm|Sunday;12pm – 9.30pm","Las Iguanas":"Sun – Thu;12pm – 10pm|Fri – Sat;11am – 11.30pm","Mowchi":"Mon – Fri;8am – 8pm|Sat – Sun;10am – 8pm","Nando's":"Daily;11.30am – 10pm","Opa! Greek Bakery":"Mon – Sat;6.30am – 8pm|Sunday;7.30am – 6pm","PizzaExpress":"Sun – Thu;11.30am – 10pm|Fri – Sat;11.30am – 11pm","Zizzi":"Sun – Thu;11.30am – 10pm|Fri – Sat;11.30am – 11pm","Subway":"Mon – Sat;6am – 9pm|Sunday;6am – 8pm","Tandoori Fusion":"Mon – Sat;11am – 9pm|Sunday;11am – 8pm","TGI Fridays":"Sun – Thu;10am – 10pm|Fri – Sat;10am – 10.30pm","Wagamama":"Sun – Thu;11am – 10pm|Fri – Sat;11am – 11pm","Wenzel's":"Daily;7.30am – 6pm","You Me Sushi":"Mon – Wed;11am – 10pm|Thursday;11am – 10.30pm|Fri – Sat;11am – 11pm|Sunday;11am – 10.30pm","Adidas":"Mon – Wed;10am – 8pm|Thu – Sat;10am – 9pm|Sunday;12pm – 6pm","Crocs":"Mon – Wed;10am – 8pm|Thu – Sat;10am – 9pm|Sunday;11am – 7pm","ASICS":"Mon – Wed;10am – 8pm|Thu – Sat;10am – 9pm|Sunday;11am – 7pm","Columbia":"Mon – Wed;10am – 8pm|Thu – Sat;10am – 9pm|Sunday;11am – 7pm","Timberland":"Mon – Wed;10am – 8pm|Thu – Sat;10am – 9pm|Sunday;11am – 7pm","Moss":"Mon – Wed;10am – 8pm|Thu – Sat;10am – 9pm|Sunday;11am – 7pm","M&S Outlet":"Mon – Wed;10am – 8pm|Thu – Sat;10am – 9pm|Sunday;11am – 5pm","The North Face":"Mon – Wed;10am – 8pm|Thu – Sat;10am – 9pm|Sunday;11am – 5pm","Converse":"Mon – Wed;10am – 8pm|Thu – Sat;10am – 9pm|Sunday;10am – 7pm","GAP":"Mon – Sat;10am – 7pm|Sunday;10am – 5pm","Clarks":"Mon – Sat;10am – 8pm|Sunday;11am – 5pm","Nike":"Mon – Sat;10am – 8pm|Sunday;11am – 5pm","Skechers":"Mon – Sat;10am – 8pm|Sunday;11am – 5pm","The Cosmetics Company Store":"Mon – Sat;10am – 8pm|Sunday;10am – 6pm","BOSS":"Daily;10am – 8pm","Calvin Klein":"Daily;10am – 8pm","Tommy Hilfiger":"Daily;10am – 8pm","Carvela":"Daily;10am – 8pm","French Connection":"Daily;10am – 8pm","Rituals":"Daily;10am – 8pm","Hair Focus":"Daily;10am – 7pm","Kate Spade":"Daily;10am – 7pm","The Label Yard":"Daily;10am – 7pm","Le Creuset":"Daily;10am – 7pm","Lovisa":"Daily;10am – 7pm","Skopes":"Daily;10am – 7pm","Wembley Beauty Clinic":"Daily;10am – 7pm","Beauty Outlet":"Mon – Sat;10am – 8pm|Sunday;10am – 7pm","Chapelle Jewellery":"Mon – Sat;10am – 8pm|Sunday;10am – 7pm","Lindt":"Mon – Sat;10am – 8pm|Sunday;10am – 7pm","Dune London":"Mon – Sat;10am – 8pm|Sunday;10am – 7pm","Holland & Barrett":"Mon – Sat;10am – 8pm|Sunday;10am – 7pm","Kurt Geiger":"Mon – Sat;10am – 8pm|Sunday;10am – 7pm","Levi's":"Mon – Sat;10am – 8pm|Sunday;10am – 7pm","New Balance":"Mon – Sat;10am – 8pm|Sunday;10am – 7pm","New Era":"Mon – Sat;10am – 8pm|Sunday;10am – 7pm","Puma":"Mon – Sat;10am – 8pm|Sunday;10am – 7pm","Vans":"Mon – Sat;10am – 8pm|Sunday;10am – 7pm","Police Lifestyle Outlet":"Mon – Sat;10am – 8pm|Sunday;10am – 7pm","ProCook":"Mon – Sat;10am – 8pm|Sunday;10am – 7pm","Sony":"Mon – Sat;10am – 8pm|Sunday;10am – 7pm","Sunglass Hut":"Mon – Sat;10am – 8pm|Sunday;10am – 7pm","Superdry":"Mon – Sat;10am – 8pm|Sunday;10am – 7pm","The Body Shop":"Mon – Sat;10am – 8pm|Sunday;10am – 7pm","The Fragrance Shop":"Mon – Sat;10am – 8pm|Sunday;10am – 7pm","Trespass":"Mon – Sat;10am – 8pm|Sunday;10am – 7pm","Villeroy & Boch":"Mon – Sat;10am – 8pm|Sunday;10am – 7pm"},
 hours=(nm,x,n)=>{const t=HOURS[nm]||(x<-215&&x>-370&&n>-25&&n<135?LDO_H[nm]:0);if(!t)return null;const L=t.split('|').map(q=>q.split(';'));return once('h '+nm,()=>cell(206,46+L.length*23,(g,w,h)=>{rr(g,0,0,w,h,5,'rgba(20,22,24,.80)');g.translate(8,6);txt(g,'Opening hours','jostb',18,4,13,'#f4f4f1','left');box(g,4,25,182,1.5,'rgba(244,244,241,.8)');L.forEach(([d,h],i)=>{txt(g,d,'jost',16.5,4,42+i*23,'#f4f4f1','left');txt(g,h,'jost',16.5,186,42+i*23,'#f4f4f1','right')})}))};
const PLATE=K('#5e6163'),pullC=()=>once('pull',()=>cell(90,34,g=>{g.fillStyle='#d9dcdd';g.fillRect(0,0,90,34);txt(g,'PULL','hel',20,45,18,'#222')}));
/* --- frosted film on the lower glass of offices and clinics --- */
const DRESS={phone:()=>once('phone',()=>cell(420,190,(g,w,h)=>{box(g,0,0,w,h,'rgba(236,238,240,.92)');for(let j=0;j<4;j++)for(let i=0;i<15;i++){const x=8+i*27.5,y=8+j*46,c=['#1c1d20','#d23a5e','#3a74c4','#e9e5dd','#2b8d72','#e2b23a','#8a5fb0'][(i*3+j*5)%7];rr(g,x,y,19,36,4,c);rr(g,x+3,y+3,7,9,3,'rgba(0,0,0,.45)');box(g,x+8,y-5,3,5,'#9aa0a3')}})),
 film:()=>once('film',()=>cell(60,60,(g,w,h)=>{box(g,0,0,w,h,'rgba(226,232,234,.86)');box(g,0,0,w,2,'rgba(255,255,255,.95)')}))};
const DRK_={office:'film',travel:'film',deposit:'film',print:'film',doctors:'film',cab:'film'};
/* --- geometry --- */
const P3=(s,u,h,d)=>[s.x+s.rx*u+s.ox*d,s.y+h,-(s.n+s.rn*u+s.on*d)];
const face=(a,b,c,d,n,col,e=0)=>{if(DRY)return;const{fp,fn,fc,fe}=BUF,r=col.r,g=col.g,q=col.b,x=n[0],y=n[1],z=n[2];fp.vec3(a);fp.vec3(b);fp.vec3(c);fp.vec3(a);fp.vec3(c);fp.vec3(d);for(let i=0;i<6;i++){fn.add3(x,y,z);fc.add3(r,g,q);fe.add1(e)}};
const lampK=K('#fff3dc'),bx=(s,u0,u1,h0,h1,d0,d1,col,e=0,ue,capped=true)=>{
 if(!RE)stands(s.x,s.n,s.rx,s.rn,s.ox,s.on,u0,u1,d0,d1,s.y+h0,s.y+h1,true);
 if(DRY)return;
 const P=(u,h,d)=>P3(s,u,h,d),N=[s.ox,0,-s.on],R=[s.rx,0,-s.rn];
 face(P(u0,h0,d1),P(u1,h0,d1),P(u1,h1,d1),P(u0,h1,d1),N,col,e);
 face(P(u1,h0,d1),P(u1,h0,d0),P(u1,h1,d0),P(u1,h1,d1),R,col,e);
 face(P(u0,h0,d0),P(u0,h0,d1),P(u0,h1,d1),P(u0,h1,d0),[-R[0],0,-R[2]],col,e);
 if(!capped)return;
 face(P(u0,h1,d1),P(u1,h1,d1),P(u1,h1,d0),P(u0,h1,d0),[0,1,0],col,e);
 face(P(u0,h0,d0),P(u1,h0,d0),P(u1,h0,d1),P(u0,h0,d1),[0,-1,0],ue===undefined?col:lampK,ue??e);
};
// A vertical member which joins horizontal rails has no exposed ends.
// The rolled face and both sides can be seen from the pavement.
const upright=(s,u,y0,y1,w,d0,d1,col)=>bx(s,u-w*.5,u+w*.5,y0,y1,d0,d1,col,0,undefined,false);
const slope=(s,u0,u1,h0,d0,h1,d1,col,e=0)=>{if(DRY)return;const a=P3(s,u0,h1,d1),b=P3(s,u1,h1,d1),c=P3(s,u1,h0,d0),d=P3(s,u0,h0,d0),q=Math.hypot(h0-h1,d1-d0),k=(h0-h1)/q,m=(d1-d0)/q;face(a,b,c,d,[s.ox*k,m,-s.on*k],col,e)};
// decal: lower-left, lower-right, upper-right, upper-left as the reader sees them
const dec=(a,b,c,d,n,r,col=[1,1,1],e=0)=>{if(DRY)return;const{dp,dn,du,dc,de}=BUF;const uv=[[r[0],r[1]],[r[2],r[1]],[r[2],r[3]],[r[0],r[3]]],q=[a,b,c,d];for(const i of[0,1,2,0,2,3]){dp.vec3(q[i]);dn.vec3(n);du.add2(uv[i][0],uv[i][1]);dc.vec3(col);de.add1(e)}};
const dfront=(s,u,h,w,hh,d,r,col,e)=>dec(P3(s,u-w/2,h-hh/2,d),P3(s,u+w/2,h-hh/2,d),P3(s,u+w/2,h+hh/2,d),P3(s,u-w/2,h+hh/2,d),[s.ox,0,-s.on],r,col,e);
const dside=(s,u,h,w,hh,d,r,sg,e)=>{const a=sg>0?w/2:-w/2;dec(P3(s,u,h-hh/2,d+a),P3(s,u,h-hh/2,d-a),P3(s,u,h+hh/2,d-a),P3(s,u,h+hh/2,d+a),[s.rx*sg,0,-s.rn*sg],r,[1,1,1],e)};
const TT=K('#b39a78'),TM=K('#2a2c2e'),TS_=K('#a9763f'),
 // a round-cornered cafe table and two chairs, u along the front, d out from it, on ground g
 cafeSet=(s,u,d,g,TT_=TT,TS=TS_)=>{if(TT_===TT)bx(s,u-.34,u+.34,g+.715,g+.745,d-.34,d+.34,TT);else{const O=k=>{const a=k*.7854+.3927;return P3(s,u+Math.cos(a)*.36,g+.745,d-Math.sin(a)*.36)};for(const k of[0,2,4])face(P3(s,u,g+.745,d),O(k),O(k+1),O(k+2),[0,1,0],TT_);face(P3(s,u,g+.745,d),O(6),O(7),O(0),[0,1,0],TT_);for(let k=0;k<8;k++){const a=O(k),b=O(k+1),n=k*.7854+.7854;face([a[0],a[1]-.03,a[2]],[b[0],b[1]-.03,b[2]],b,a,[s.rx*Math.cos(n)-s.ox*Math.sin(n),0,-(s.rn*Math.cos(n)-s.on*Math.sin(n))],TT_)}}bx(s,u-.025,u+.025,g,g+.715,d-.025,d+.025,TM);bx(s,u-.22,u+.22,g,g+.025,d-.03,d+.03,TM);bx(s,u-.03,u+.03,g,g+.025,d-.22,d+.22,TM);for(const e of[-1,1]){const c=u+e*.66;bx(s,c-.19,c+.19,g+.43,g+.455,d-.19,d+.19,TS);for(const a of[-.17,.15])for(const b of[-.17,.15])bx(s,c+a,c+a+.02,g,g+.43,d+b,d+b+.02,TM);const k=c+e*.18;for(const b of[-.17,.15])bx(s,k-.01,k+.01,g+.43,g+.86,d+b,d+b+.02,TM);for(const h of[.60,.74])bx(s,k-.009,k+.009,g+h,g+h+.075,d-.18,d+.18,TS)}for(const e of[-.6,0,.6])PLOB.push([s.x+s.rx*(u+e)+s.ox*d,s.n+s.rn*(u+e)+s.on*d,.3])},
 picnicSet=(s,u,d,g,TS=TS_)=>{for(let i=0;i<5;i++)bx(s,u-.375+i*.15,u-.24+i*.15,g+.72,g+.758,d-.9,d+.9,TS);for(const e of[-1,1]){for(let i=0;i<2;i++)bx(s,u+e*.72-.14+i*.15,u+e*.72-.01+i*.15,g+.43,g+.468,d-.9,d+.9,TS);for(const b of[-.6,.6])bx(s,u+e*.30-.04,u+e*.30+.04,g,g+.72,d+b-.04,d+b+.04,TS)}for(const b of[-.6,.6])bx(s,u-.78,u+.78,g+.36,g+.43,d+b-.03,d+b+.03,TS);for(const e of[-.6,0,.6])PLOB.push([s.x+s.rx*u+s.ox*(d+e),s.n+s.rn*u+s.on*(d+e),.7])};
// light spilling out over the pavement. W: how wide the front is, at: where its middle is
const spill=(s,W,at=0)=>{if(RE)return;const S=lc.width/GW;for(let t=at-W/2+1.4;t<at+W/2;t+=2.8){const X_=(s.x+s.rx*t+s.ox*1.6-TR.x0)*S,Y_=(TR.n0-(s.n+s.rn*t+s.on*1.6))*S,r=6.5*S,G_=lg.createRadialGradient(X_,Y_,0,X_,Y_,r);G_.addColorStop(0,'rgba(255,234,208,.72)');G_.addColorStop(.45,'rgba(255,228,198,.27)');G_.addColorStop(1,'rgba(0,0,0,0)');lg.fillStyle=G_;lg.fillRect(X_-r,Y_-r,r*2,r*2)}};
// a small plant: a few dozen leaves standing out of a pot
const tuft=(s,u,h,d,r,col,n=30)=>{if(DRY)return;for(let i=0;i<n;i++){const a=i*2.39996,t=(i+.5)/n,q=Math.sqrt(t)*r,x=Math.cos(a),z=Math.sin(a),w=r*.21,y=h+r*(.72-.6*t),c=col.clone().multiplyScalar(.65+.7*((i*7%11)/11)),A=(k,o,e)=>P3(s,u+x*(q+o)-z*k,y+e,d+z*(q+o)+x*k),N=P3(s,x*.5,.8,z*.5).map((v,j)=>v-[s.x,s.y,-s.n][j]);face(A(-w*.6,-w,-w*.4),A(w*.6,-w,-w*.4),A(w*.5,w,w*.5-t*w*.8),A(-w*.5,w,w*.5-t*w*.8),N,c,-1)}};
const fruit=(s,u,h,d,r,col)=>{if(DRY)return;const{fp,fn,fc,fe}=BUF;const c=P3(s,u,h,d),q=(i,k)=>{const a=i*1.0472+k*.5;return k?[Math.cos(a)*.74,.67,Math.sin(a)*.74]:[Math.cos(a),0,Math.sin(a)]},t=(...T_)=>{for(const p of T_){fp.add3(c[0]+p[0]*r,c[1]+p[1]*r,c[2]+p[2]*r);fn.vec3(p);const k=.62+.38*p[1];fc.add3(col.r*k,col.g*k,col.b*k);fe.add1(0)}};for(let i=0;i<6;i++){const a=q(i,0),b=q(i+1,0),e=q(i,1),f=q(i+1,1);t(b,a,e);t(b,e,f);t(f,e,[0,1,0])}};
const noBush=()=>{if(!RE)_s=Number(BigInt(_s)*BigInt(JMP)%2147483647n)};// one bush less: the town's row of numbers goes on as if it stood there
let JMP=1;for(let i=0;i<1226;i++)JMP=JMP*16807%2147483647;// a bush draws 1226 numbers: the town's own row of numbers moves on by as many, drawn or not
const ball=(s,u,h,d,r,col)=>{if(!RE)_s=Number(BigInt(_s)*BigInt(JMP)%2147483647n);if(DRY)return;let q_=1+Math.floor(hash('bush'+s.x.toFixed(2)+u.toFixed(2))*2147483645);const rnd=()=>(q_=q_*16807%2147483647)/2147483647;// clipped box: a dark core under a coat of small leaves
 const c=P3(s,u,h,d),leaf=(dir,w,cc,up)=>{const n=new V3(...dir),a=new V3(rnd()-.5,rnd()-.5,rnd()-.5).cross(n).normalize(),b=new V3().crossVectors(n,a),o=n.clone().multiplyScalar(up).add(new V3(...c)),Q=(x,y)=>[o.x+a.x*x+b.x*y,o.y+a.y*x+b.y*y,o.z+a.z*x+b.z*y];face(Q(-w,-w*.6),Q(w,-w*.6),Q(w,w*.6),Q(-w,w*.6),dir,cc)};
 for(let i=0;i<230;i++){const y=1-2*(i+.5)/230,a=i*2.39996,q=Math.sqrt(1-y*y),dir=[Math.cos(a)*q,y,Math.sin(a)*q],t=(.45+.35*(y+1)*.5)*(.7+rnd()*.6);leaf(dir,i%3?.036+rnd()*.012:.06,col.clone().multiplyScalar(i%3?t*1.25:t*.55),r*(i%3?.94+rnd()*.1:.88))}};
const glass=(s,u0,u1,h0,h1,d,o)=>{if(!RE&&d<=.47)stands(s.x,s.n,s.rx,s.rn,s.ox,s.on,u0,u1,0,d,s.y+h0,s.y+h1);if(!RE)ROOM_(s,u0,u1,h0,h1,d,o)};// the pane and the room behind it: 16d_rooms.js
/* --- find the wall for each shop --- */
const placed=SHOPL,CW=WALLS.filter(w=>{const[a,b,c,d,y0,y1,st]=w,L=Math.hypot(c-a,d-b);if(L<4||!(NEARBY(a,b)||a>-660&&a<560&&b>-420&&b<1000))return false;const x=(a+c)/2,n=(b+d)/2,g=hP(x,n);return y0<g+1&&y1>g+2.2&&st.t!==6});
function site(x,n,W,lv=0){let best=null,bd=24;for(const w of CW){const[a,b,c,d]=w;/* too far off, whatever the rest says */if(Math.min(a,c)-x>bd||x-Math.max(a,c)>bd||Math.min(b,d)-n>bd||n-Math.max(b,d)>bd)continue;const L=Math.hypot(c-a,d-b),tx=(c-a)/L,tn=(d-b)/L;if(L<W*.75)continue;const Wd=Math.min(W,L-.3),ox=tn,on=-tx,u0=clamp((x-a)*tx+(n-b)*tn,Wd/2+.15,L-Wd/2-.15);if(Math.hypot(a+tx*u0-x,b+tn*u0-n)>bd)continue;for(let k=0;k<60;k++){const u=u0+(k&1?-1:1)*Math.ceil(k/2)*.5;if(u<Wd/2+.1||u>L-Wd/2-.1)continue;const px=a+tx*u,pn=b+tn*u,lg5=lineGap(px+ox*5,pn+on*5,false),back=lg5>=9?1.5:lg5>lineGap(px,pn,false)-1&&lineGap(px+ox,pn+on,false)>0?5:0,q=Math.hypot(px-x,pn-n)+back;if(q>=bd)continue;if(placed.some(s=>s.lv===lv&&s.ox*ox+s.on*on>.9&&Math.abs((s.x-px)*ox+(s.n-pn)*on)<2&&Math.abs((s.x-px)*tx+(s.n-pn)*tn)<(s.W+Wd)/2+.12))continue;const g=hP(px+ox,pn+on);if([.7,2].some(e=>[-.4,0,.4].some(f=>bldTop(px+ox*e+tx*Wd*f,pn+on*e+tn*Wd*f)>g+2)))continue;bd=q;best={x:px,n:pn,ox,on,rx:-on,rn:ox,W:Wd,w}}}return best}
const LIST=[...OUTLET.map(q=>[q[0],q[1],q[2],q[3],q[4],q[5],q[6]]),...D.shops.filter(q=>!q[4]&&!OUTLET.some(o=>o[1]===q[0]&&o[2]===q[1])).map(q=>[q[2],...(AT_[q[2]+'@'+q[0]]||AT_[q[2]]||[q[0],q[1]]),q[3]]),...EXTRA].filter(q=>NEARBY(q[1],q[2])||PAR.some(p=>Math.hypot(p.A[0]-q[1],p.A[1]-q[2])<60)||/hotel/.test(q[3]));
/* the parades (02f_parades.js) say exactly where each unit is; they go first so nothing else takes the wall */
const PARL=PAR.flatMap(p=>p.units.map(q=>{const W=q.u1-q.u0,u=(q.u0+q.u1)/2,x=p.A[0]+p.ux*u,n=p.A[1]+p.un*u;return[q.nm,x,n,q.ty,W,0,0,{x,n,ox:p.nx,on:p.nn,rx:p.ux,rn:p.un,W,w:[...p.A,...p.B,p.gy-2.5,p.gy+p.H,{t:0,gf:0},-2.5,p.H,W,1],par:p}]}));
/* fronts that stand on something other than a mapped wall. fy: floor height of the raised concourse
   Stadium store and ticket offices: help.wembleystadium.com and visitlondon.com (East office left, West office right at the head of the Olympic Steps, store beside the East office) */
LIST.unshift(...PARL,['Wembley Stadium Store',-4.1,168.4,'sports',9,0,0,{x:-4.1,n:168.4,ox:0,on:1,rx:-1,rn:0,W:9,fy:ST1,ht:3.5,w:[.4,168.4,-8.6,168.4,ST1-1,ST1+5,{t:0,gf:0},-1,6,9,1]}],
 ['Black Sheep Coffee',-30.81,687,'cafe',16,0,0,{x:-31.02,n:691.7,ox:.9988,on:.0489,rx:-.0489,rn:.9988,W:22.4,bs:1,w:[-30,670.8,-31.6,703.5,hT(-27,687)-2.5,hT(-27,687)+3.2,{t:0,gf:0},-2.5,3.2,16,1]}]);
/* the nursery at 1 Walters Walk: the base between Madison and Lexington, its whole side towards Union Park */
LIST.push(["Canopy Children's Nursery",121.24,226.81,'office',20,0,0,{x:121.24,n:226.81,ox:.6954,on:.7187,rx:-.7187,rn:.6954,W:20.1,bs:2,w:[113.7,234.1,129.1,219.2,3.5,10.2,{t:0,gf:0},-2.5,4.2,21.4,1]}]);
/* Arena Square, measured in p141 (8 April 2026): where along the front of Alameda each one stands, how wide, the top of its dark glazed band and the middle and width of its lettering (heights above the sea).
   The front runs from the bend at (-82.7,250.7) to (-124.2,197.5); Masalchi is on the west face of the pale tower */
const FX={/* measured along the same front in Geograph 8289986 (8 April 2026), between Haute Dolci, Five Guys and the building's end */'Estadio Lounge':[[-82.7,250.7],[-124.2,197.5],42.2,9.6,13.3,10.0,11.1,5.5],'Five Guys':[[-82.7,250.7],[-124.2,197.5],29.1,11,13.3,10.0,11.05,6.2],'Haute Dolci':[[-82.7,250.7],[-124.2,197.5],14.85,9.4,13.3,10.0,11.35,2.6],'The White Horse':[[-82.7,250.7],[-124.2,197.5],5.05,9.6,13.3,10.0,11.4,5.6],'Masalchi by Atul Kochhar':[[-68.5,269.7],[-68.1,251.5],7.5,8.6,10.6,9.0,9.85,2.7]},
 FXs=nm=>{const f=FX[nm];if(!f)return null;const[a,b,u,W,top,hb,ly,lw]=f,L=Math.hypot(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])/L,tn=(b[1]-a[1])/L,ox=tn,on=-tx;return{x:a[0]+tx*u,n:a[1]+tn*u,ox,on,rx:-on,rn:ox,W,w:[...a,...b,hT(a[0],a[1])-2,40,{t:0,gf:0},-2,30,L,1],top,hb,ly,lw,few:4}};
// the paving people walk on: a raised square or podium counts when it lies up to 1.6 m over the ground
const onDeck=(x,n)=>{let g=hP(x,n);const g0=g;for(const d of decks){if(!inPoly(d.o,x,n)||d.h&&d.h.some(h=>inPoly(h,x,n)))continue;const q=d.y(x,n);if(q<g0+1.6&&q>g)g=q}return g};
/* Black Sheep Coffee, measured in p000 (15 April 2024) and checked in p009 (3 October 2025) and p015 (12 November 2025): a long low box. A deep band of weathered upright boards all round, dark slate boards
   between the windows, black frames, a sliding door under a grey beam, a green roof; the name in tall narrow letters over the door, a round sign at the far corner. In front small black tables, and
   four planters of old boards on wheels with a pavement sign between them. u runs north along the front from the middle of the glazed part (n 691.7) */
const BSC=(s,A,sd,ty)=>{const U0=-20.9,U1=11.8,B0=2.45,B1=3.62,G=.12,b=A.b,fr=K('#232527'),slate=K('#393b3d'),dk=K('#191512'),y0=-.8,
  bd=once('boards',()=>cell(1180,168,(g,w,h)=>{let q=7;const R=()=>(q=q*16807%2147483647)/2147483647;box(g,0,0,w,h,'#17100c');for(let x=0;x<w;){const p=9+R()*9,t=R(),c=t<.10?[104,88,74]:t<.42?[74,57,46]:t<.80?[55,42,34]:[39,31,27];for(let y=0;y<h;){const l=t<.6?h:h*(.35+R()*.6),k=.85+R()*.3;box(g,x,y,p-1.3,Math.min(l,h-y)-1,`rgb(${c.map(v=>v*k|0)})`);for(let i=0;i<7;i++){g.fillStyle=`rgba(${R()<.6?'12,9,7':'158,140,122'},${.06+R()*.2})`;g.fillRect(x+R()*(p-2),y+R()*l*.5,.8+R(),l*(.2+R()*.5))}y+=l}x+=p}})),
  sl=once('slate',()=>cell(240,230,(g,w,h)=>{box(g,0,0,w,h,'#3a3c3e');let q=5;const R=()=>(q=q*16807%2147483647)/2147483647;for(let y=0;y<h;y+=14.4){box(g,0,y,w,13.2,`rgb(${(k=>[56,58,60].map(v=>v*k|0))(.86+R()*.26)})`);box(g,0,y+13.2,w,1.2,'#191a1b')}})),
  pl_=once('oldboard',()=>cell(120,120,(g,w,h)=>{let q=11;const R=()=>(q=q*16807%2147483647)/2147483647;box(g,0,0,w,h,'#2b211a');for(let x=0;x<w;x+=15){const k=.75+R()*.5;box(g,x,0,13.8,h,`rgb(${[122,103,84].map(v=>v*k|0)})`);for(let i=0;i<6;i++){g.fillStyle=`rgba(40,28,20,${.08+R()*.2})`;g.fillRect(x+R()*12,R()*h*.4,1,h*(.3+R()*.6))}}box(g,0,0,w,7,'#33261d')})),
  band=(f,a,e,d)=>{const n=Math.max(1,Math.round((e-a)/8.2));for(let i=0;i<n;i++){const u=lerp(a,e,(i+.5)/n),w=(e-a)/n,q=i&1?[bd[2],bd[1],bd[0],bd[3]]:bd,c=clamp(w/8.2,.2,1);dfront(f,u,(B0+B1)/2,w,B1-B0,d,[q[0],q[1],q[0]+(q[2]-q[0])*c,q[3]],[1,1,1],-1)}},
  wall=(f,a,e,d)=>{bx(f,a,e,y0,B0,d-.12,d,slate);dfront(f,(a+e)/2,B0/2,e-a,B0,d+.004,[sl[0],sl[1],sl[0]+(sl[2]-sl[0])*clamp((e-a)/2.5,.1,1),sl[3]],[1,1,1],-1)};
 // the two ends seen from the Way: s looks at the stadium end, n at the station end
 const at=(u,d)=>[s.x+s.rx*u+s.ox*d,s.n+s.rn*u+s.on*d],e_=(u,sg)=>{const[x,n]=at(u,-3.1);return{x,n,y:s.y,ox:s.rx*sg,on:s.rn*sg,rx:-s.rn*sg,rn:s.rx*sg}},S_=e_(U0,-1),N_=e_(U1,1);
 bx(s,U0-.3,U1+.3,B0,B1,-.05,.5,dk);band(s,U0-.3,U1+.3,.505);
 for(const[f,q]of[[S_,1],[N_,-1]]){const a=q>0?-3.3:-3.6,e=q>0?3.6:3.3;bx(f,a,e,B0,B1,-.05,.3,dk);band(f,a,e,.305);wall(f,-3.1,3.1,.06)}
 if(!DRY){const p=(u,d)=>P3(s,u,B1-.02,d);face(p(U0-.3,.5),p(U1+.3,.5),p(U1+.3,-6.6),p(U0-.3,-6.6),[0,1,0],K('#6f8a7c'),-1);for(const u of[-7.5,-1.5])bx(s,u-.14,u+.14,B1,B1+.3,-2.2,-1.92,K('#c9cccd'))}
 bx(s,U0-.3,U1+.3,B1,B1+.05,.38,.53,fr);
 // walls between the windows, the pale panel, frames
 for(const[a,e]of[[U0,-14.64],[-12.25,-11.2],[-6.15,-5.22],[.3,1.3],[10.8,U1]])wall(s,a,e,.16);
 bx(s,-14.64,-12.25,y0,B0,0,.08,fr);bx(s,-14.5,-13.5,.1,2.15,.08,.10,K('#d6d3cc'));bx(s,-13.4,-12.4,.1,2.15,.08,.10,K('#d6d3cc'));
 const P=[[-11.2,-6.15,4],[-5.22,.3,0],[1.3,10.8,6]];Object.assign(s,{ty,ty2:'cafe',Hg:B0,Ht:B1,riser:.08,b,sd,g0:-11.2,g1:10.8,du0:-2.1,dw:2,dt:2.05,ds:0,food:true,shop:false,grocer:false,few:4});
 for(const[a,e,n]of P){glass(s,a,e,.08,B0-.03,G);bx(s,a,e,y0,.08,0,.18,fr);bx(s,a,e,B0-.06,B0,.06,.2,fr);if(n){bx(s,a,e,2.02,2.08,G-.02,.2,fr);for(let i=0;i<=n;i++){const u=lerp(a+.03,e-.03,i/n);bx(s,u-.03,u+.03,.08,B0-.05,G-.02,.2,fr)}}}
 for(const u of[-5.19,-3.95,-3.13,-1.07,-.3,.27])bx(s,u-.03,u+.03,.03,B0-.05,G-.02,.21,fr);bx(s,-2.13,-2.07,.03,2.03,G-.02,.19,fr);bx(s,-5.22,.3,2.03,2.2,G-.02,.24,K('#8d9193'));bx(s,-2.22,-1.98,2.06,2.13,.24,.29,fr);bx(s,-3.1,-1.1,-.3,.025,.15,.7,K('#6d6e6c'));
 for(const e of[-1,1])bx(s,-2.1+e*.12-.015,-2.1+e*.12+.015,.8,1.5,.2,.23,K('#b9bdbf'));dfront(s,-2.8,1.42,.2,.12,G+.008,stick(),[1,1,1],.1);{const H_=hours(s.nm,s.x,s.n);dfront(s,-3.54,1.56,.46,.46/H_[4],G+.0065,H_,[1,1,1],.12)}
 // the name: 4.6 m wide, letters 0.77 m high
 for(let i=0;i<4;i++){const t=i===3?1:.5;dfront(s,-4.8,3.08,4.75,4.75/A.w[4],.515+i*.012,A.w,[t,t,t],i===3?1:.12)}
 {const f={...S_,x:-29.45,n:670.0,y:s.y},q=.42,c=[];for(const g of[f,{...f,ox:-f.ox,on:-f.on,rx:-f.rx,rn:-f.rn}]){for(let i=0;i<3;i++){const h=[-.92,0,.92][i]*.5}dfront(g,0,2.93,.84,.84,.05,once('ring',()=>cell(150,150,(g,w)=>mk.bscR(g,w))),[1,1,1],.55)}for(let i=0;i<12;i++){const a=i*.5236,e=a+.5236,Q=(t,d)=>P3(f,Math.cos(t)*q,2.93+Math.sin(t)*q,d);face(Q(a,-.05),Q(a,.05),Q(e,.05),Q(e,-.05),[f.rx*Math.cos(a),Math.sin(a),-f.rn*Math.cos(a)],dk)}bx(f,-.72,-.40,2.9,2.96,-.02,.02,dk)}
 // tables along the glass, planters, pavement sign
 const gy=(u,d)=>onDeck(...at(u,d))-s.y,ok=(u,d,r)=>{const[x,n]=at(u,d);return free(x,n,.3)&&!MASTS.some(m=>Math.hypot(m[0]-x,m[1]-n)<r)},BK=K('#26292b'),solid=(u,d,r)=>PLOB.push([...at(u,d),r]);
 for(const u of[-10.2,-7.9,.8,3.2,5.6,8.0])if(ok(u,1.35,1.35))cafeSet(s,u,1.35,gy(u,1.35),BK,BK);
 for(const u0 of[-7.2,-5.7,-2.0,1.1]){let u=u0;const d=2.35;for(let k=0;k<6&&!ok(u,d,.85);k++)u+=.35;const g=gy(u,d),r=.39,z=K('#4a3a2e'),y1=g+.90;bx(s,u-r+.02,u+r-.02,g+.12,y1,d-r+.02,d+r-.02,z);bx(s,u-r-.02,u+r+.02,y1-.03,y1+.02,d-r-.02,d+r+.02,dk);for(const a of[-1,1])for(const e of[-1,1])bx(s,u+a*.3-.03,u+a*.3+.03,g,g+.12,d+e*.3-.03,d+e*.3+.03,dk);
  dfront(s,u,(g+.12+y1)/2,r*2,y1-g-.12,d+r,pl_,[1,1,1],-1);for(const e of[-1,1])dside(s,u+e*r,(g+.12+y1)/2,r*2,y1-g-.12,d,pl_,e,-1);tuft(s,u,y1,d,.33,K('#3f6b3a'),40);solid(u,d,.5)}
 {const u=-3.7,d=2.4,g=gy(u,d),Q=(a,h,e)=>P3(s,u+e*(.30-.27*h),g+h,d+a);for(const e of[-1,1]){const n=[s.rx*e*.96,.27,-s.rn*e*.96],a=e>0?.3:-.3;face(Q(a,0,e),Q(-a,0,e),Q(-a,1.05,e),Q(a,1.05,e),n,dk);const R=(a,h)=>P3(s,u+e*(.306-.27*h),g+h,d+a);dec(R(a*.85,.3),R(-a*.85,.3),R(-a*.85,.81),R(a*.85,.81),n,A.q)}solid(u,d,.34)}
 noBush();noBush();for(let u=U0+.3;u<U1;u+=.75)PLOB.push([...at(u,0),.5]);PLP.push([...at(-3,2.6)]);spill(s,17.5,-2.2)};
/* Canopy Children's Nursery, after the picture on wembleypark.com (read 2026): three bays of dark glass down to the pavement between piers of pale brick, a band of black upright ribs above them, the name in white over the two outer bays.
   Heights from the picture, with the length of the wall as its ruler. The leaves on the glass are our own drawing in those colours. u runs to the right as one looks at it */
const CNP=(s,A,sd,ty)=>{const H0=3.35,H1=4.75,G=.1,fr=K('#1d1e20'),blk=K('#17181a'),rib=K('#2b2c2f'),br=K('#c9b698'),b=A.b,P=[-10.05,-3.35,3.35,10.05],
  leaf=(g,x,y,l,a,c,w=.42)=>{g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*.5,-l*w,l,0);g.quadraticCurveTo(l*.5,l*w,0,0);if(c){g.fillStyle=c;g.fill()}g.stroke();g.beginPath();g.moveTo(0,0);g.lineTo(l*.9,0);for(let i=1;i<5;i++)for(const e of[-1,1]){g.moveTo(l*i*.18,0);g.lineTo(l*(i*.18+.13),e*l*w*.32)}g.stroke();g.restore()},
  sub_=once('cnp1',()=>rowCell([T("children's nurseries",'round',Wt,{k:.8})])),
  lv=once('cnp2',()=>cell(170,300,g=>{g.lineWidth=2;g.strokeStyle='rgba(20,24,24,.75)';[[14,26,66,.2,'#e2b23a'],[70,18,58,.9,'#3f8f86'],[150,20,60,2.4,'#b9568f'],[24,88,60,.5,'#efeae0'],[96,92,56,1.5,'#d9803a'],[20,280,74,-.7,'#3f8f86'],[70,290,66,-1.2,'#e2b23a'],[112,286,60,-.5,'#8a5fb0'],[30,218,48,-.2,'#efeae0']].forEach(q=>leaf(g,...q))})),
  wv=once('cnp3',()=>cell(620,190,(g,w,h)=>{g.beginPath();g.moveTo(0,34);g.bezierCurveTo(w*.2,-16,w*.36,54,w*.55,40);g.bezierCurveTo(w*.75,26,w*.86,18,w,46);g.lineTo(w,h);g.lineTo(0,h);g.fillStyle='rgba(222,223,221,.95)';g.fill();g.lineWidth=1.6;g.strokeStyle='rgba(70,72,72,.8)';for(const[x,y,l,a]of[[30,176,62,-1.2],[52,178,70,-.7],[70,182,60,-.25],[w-26,176,64,-1.9],[w-48,180,72,-2.4],[w-70,182,60,-2.85],[w-120,184,50,-2.2]])leaf(g,x,y,l,a,null)}));
 Object.assign(s,{ty,ty2:'office',Hg:H0,Ht:H1,riser:.05,b,sd,g0:-9.7,g1:9.7,du0:8.2,dw:1.9,dt:2.45,ds:1,food:false,shop:false,grocer:false,few:4});
 /* the piers in their pale brick: fifteen courses to a picture, six pictures to a pier, on the face and on both flanks */
 const bk=once('cnp4',()=>cell(108,168,(g,w,h)=>{g.fillStyle='#b9ab95';g.fillRect(-2,-2,w+4,h+4);const c=h/15;for(let j=0;j<15;j++)for(let i=-1;i<4;i++){const t=hash('cn'+i+'b'+j);g.fillStyle=['#c9b594','#bfa985','#d3c2a4','#b59d7a','#cdb893'][t*5|0];g.fillRect(i*32+(j&1?16:0)+1,j*c+1,30,c-2)}}));
 for(const u of P){bx(s,u-.36,u+.36,-.6,6.3,-.05,.42,br);for(let j=0;j<6;j++){const h=.05+(j+.5)*1.04;dfront(s,u,h,.72,1.04,.424,bk,[1,1,1],-1);for(const e of[-1,1])dside(s,u+e*.364,h,.47,1.04,.185,bk,e,-1)}}
 for(let i=0;i<3;i++){const a=P[i]+.36,e=P[i+1]-.36,m=(a+e)/2,door=i===0?a+1.35:i===2?e-1.35:null;
  bx(s,a,e,H0,H1,0,.2,blk);for(let u=a+.07;u<e-.05;u+=.155)bx(s,u-.028,u+.028,H0+.03,H1-.05,.2,.25,rib);bx(s,a,e,H1-.05,H1+.05,0,.3,fr);bx(s,a,e,H0-.05,H0+.03,.05,.28,fr);
  glass(s,a,e,.05,H0-.05,G);bx(s,a,e,-.6,.06,0,.2,fr);
  for(const t of[0,.25,.5,.75,1]){const u=lerp(a+.03,e-.03,t);if(door===null||Math.abs(u-door)>.98)bx(s,u-.03,u+.03,.05,H0-.05,G-.02,.19,fr)}
  if(door!==null){for(const u of[door-.95,door,door+.95])bx(s,u-.045,u+.045,.03,2.5,G-.02,.22,fr);bx(s,door-.95,door+.95,2.42,2.54,G-.02,.22,fr);for(const e_ of[-1,1])bx(s,door+e_*.14-.015,door+e_*.14+.015,.75,1.55,.2,.24,K('#b9bdbf'));
   for(let k=0;k<3;k++){const t=k===2?1:.5;dfront(s,m,H0+.92,.62*A.w[4],.62,.262+k*.01,A.w,[t,t,t],k===2?1:.12)}dfront(s,m,H0+.38,.34*sub_[4],.34,.262,sub_,[1,1,1],1);
   const w=i?a+.75:e-.75;dfront(s,w,1.72,1.3,2.9,G+.006,i?lv:[lv[2],lv[1],lv[0],lv[3]],[1,1,1],-1)}
  else{dfront(s,m,.98,e-a-.1,1.78,G+.006,wv,[1,1,1],-1);for(const q of[0,1])dfront(s,q?e-.55:a+.55,2.5,.8,1.4,G+.008,q?[lv[2],lv[1],lv[0],lv[3]]:lv,[1,1,1],-1)}}
 spill(s,19);for(let u=-10;u<10.2;u+=.75)PLOB.push([s.x+s.rx*u+s.ox*.1,s.n+s.rn*u+s.on*.1,.45])};
const miss=[],lc=U.uLight.value.image,lg=lc.getContext('2d');lg.globalCompositeOperation='lighter';
/* The ground-floor faces flanking the mall and the two food outlets by
   the play park. The 50A–56/91–92 order follows LDO's November 2026
   centre map. Interior widths are fitted to the two surveyed portals. */
if(OUT_PASS){
 const frame=(a,b,x,W,ht)=>{
  const [ax,an]=a,[bx,bn]=b,L=Math.hypot(bx-ax,bn-an),rx=(bx-ax)/L,rn=(bn-an)/L;
  return{x:ax+x*rx,n:an+x*rn,ox:rn,on:-rx,rx,rn,W,ht,w:[ax,an,bx,bn,6,26.2,{t:0,gf:0},-2.5,20,L,1]};
 };
 const foodA=[-202.2,92.3],foodB=[-210.5,81.2];
 for(const q of LIST){
  if(q[0]==='Greggs'&&Math.abs(q[1]+203)<2||q[0]==='Slim Chickens'&&Math.abs(q[1]+209.6)<2){
   const chicken=q[0]==='Slim Chickens';
   const f=frame(foodA,foodB,chicken?10.41:3.49,6.76,4.42);
   f.lw=chicken?3.95:3.63;
   f.ly=chicken?11.98:12.07;f.top=12.78;f.hb=chicken?11.34:11.50;
   f.letterX=chicken?-.47:0;
   f.playPark=chicken?2:1;f.glassProfile=chicken?3:2;q[7]=f;
  }
  if(q[0]==='Amorino'){
   const f=frame(OUT_PASS.east[1],[-234.6,93],3.56,6.0,5.68);
   f.lw=3.12;f.ly=14.65;f.top=15.52;f.hb=13.82;
   f.gelato=1;q[7]=f;
  }
 }
 // Last window under The Hive's dark brick corner, beyond a 1.25 m
 // pier. On the reference photograph the little blade also reads SpaMedica.
 const eye=frame([-174.8,129.5],[-202.5,92.5],Math.hypot(27.7,37)-4.35,6.2,4.46);
 Object.assign(eye,{lw:3.29,ly:11.67,top:12.62,hb:10.61,playPark:3});
 LIST.push(['SpaMedica',eye.x,eye.n,'doctors',eye.W,0,0,eye]);
 const mall=(ends,units)=>{
  const [a,b]=ends,L=Math.hypot(b[0]-a[0],b[1]-a[1]);
  for(const[nm,k,x0,x1]of units){
   const u=(x0+x1)*L*.5,f=frame(a,b,u,(x1-x0)*L-.18,3.76);
   f.mall=1;LIST.push([nm,f.x,f.n,k,f.W,0,0,f]);
  }
 };
 mall(OUT_PASS.north,[
  ['Chapelle Jewellery','jewelry',.009,.134],
  ['Lovisa','jewelry',.137,.258],['The Body Shop','cosmetics',.261,.368],
  ['Trespass','outdoor',.371,.478],['ProCook','kitchen',.481,.6],
  ['Holland & Barrett','nutrition',.604,.736],['Moss','clothes',.74,.894]
 ]);
 mall([OUT_PASS.south[1],OUT_PASS.south[0]],[
  // Units 93–94 are unlabelled on the guide. Keep the display
  // windows free of retailer branding.
  ['#blankG','shoes',.109,.58],['Skopes','clothes',.586,.817],['Lindt','chocolate',.822,.988]
 ]);
}
/* Bread Ahead's outdoor bakery. The Wembley Park photos 08-bread-ahead-bake
   and living-in-wembley-park-bread-ahead show a rack and a gingham-covered
   trestle to the left of the doors. Heights estimated from the tray spacing.
   Keep the strip in front of the doors and the cycle stands open. */
const breadStall=(s,ground)=>{
 const X=(u,d)=>s.x+s.rx*u+s.ox*d,N=(u,d)=>s.n+s.rn*u+s.on*d;
 const u=-4.405,d=1.66,g=ground(u,d);
 if(!RE){
  // Hard edges and the feet of the planters. Clear below the canopy.
  for(const[a,b,r,h]of[[-5.62,1.17,.405,1.14],[-4.98,1.17,.405,1.14],[u,d,.16,2.79],
   [-4.13,1.14,.415,1.86],[-3.74,1.14,.415,1.86],[-4.01,1.89,.304,.94],
   [-3.264,1.50,.31,1.27],[-2.578,1.01,.36,1.97],[-1.82,.80,.333,1.65]])
   PLOB.push([X(a,b),N(a,b),r,h]);
  const y=s.y+g;
  SOLQ.push([X(u-.54,d),N(u-.54,d),X(u+.54,d),N(u+.54,d),1.10,y+2.16,y+2.79,y+2.79]);
 }
 if(DRY)return;
 // All the fittings use the same shopfront geometry and sign sheet as
 // the fascia. A quad specified in the window's local frame, outwards +d.
 const panel=(a,b,c,t,col,back)=>{
  const p=b[0]-a[0],q=b[1]-a[1],r=b[2]-a[2],l=c[0]-a[0],m=c[1]-a[1],k=c[2]-a[2],
   x=q*k-r*m,y=r*l-p*k,z=p*m-q*l,h=1/Math.hypot(x,y,z),n=[(x*s.rx+z*s.ox)*h,y*h,-(x*s.rn+z*s.on)*h],
   A=P3(s,...a),B=P3(s,...b),C=P3(s,...c),D=P3(s,...t);
  if(col.r!==undefined)face(A,B,C,D,n,col);else dec(A,B,C,D,n,col);
  if(back)face(D,C,B,A,n.map(v=>-v),back);
 };
 const iron=K('#242527'),al=K('#a8abac'),dark=K('#56585b'),rail=K('#77787b'),pipe=K('#363637');
 const pole=(x,b,y,h,w,c)=>bx(s,x-w,x+w,y,h,b-w,b+w,c,0,0,false);
 const fold=(x,y,w,h,b,c)=>panel([x,y,b],[x+w,y,b],[x+w,y+h,b],[x,y+h,b],c);
 // Eight umbrella ribs. Split each panel at the low fold of the fabric,
 // with a scalloped valance, darker lining and slim steel braces.
 const lining=K('#151418'),edge=K('#25242b'),cloth=['#2d2a32','#282731','#37343d','#2a2931'].map(K);
 const fringe=cell(168,36,(g,w,h)=>{
  g.beginPath();g.moveTo(0,0);g.lineTo(w,0);g.lineTo(w,20);
  for(let j=4;j>0;j--)g.quadraticCurveTo(42*j-21,48,42*j-42,20);
  g.closePath();g.fillStyle='#292631';g.fill();
  g.strokeStyle='#4b474f';g.lineWidth=1.3;g.stroke();
  box(g,0,3,w,1,'#46424a');
  for(let j=0;j<w;j+=4)box(g,j,4,2,1,'#73676a');
 });
 const rim=(i,t,r,y)=>{
  const a=(i-.5)*Math.PI/4,b=a+Math.PI/4;
  return[u+1.66*r*lerp(Math.cos(a),Math.cos(b),t),g+y,d+1.23*r*lerp(Math.sin(a),Math.sin(b),t)];
 };
 pole(u,d,g-.024,g+2.793,.024,iron);
 bx(s,u-.05,u+.05,g+2.74,g+2.766,d-.04,d+.04,edge);
 bx(s,u-.125,u+.125,g-.025,g+.061,d-.122,d+.122,dark);
 for(let i=0;i<8;i++){
  const bend=(t,r)=>rim(i,t,r,2.756-.40*r-.034*Math.sin(Math.PI*t)*r);
  for(const t of[0,.5]){
   panel(bend(t,.024),bend(t+.5,.024),bend(t+.5,1),bend(t,1),cloth[(i*3+t*2)%4],lining);
  }
  // Double-sided, stitched edge. The two halves follow the fold.
  const skirt=t=>rim(i,t,1,2.176-.034*Math.sin(Math.PI*t));
  for(const t of[0,.5]){
   const a=skirt(t),b=skirt(t+.5),c=bend(t,1),e=bend(t+.5,1);
   const q=fringe.slice();q[0]+=168*t;q[2]=q[0]+84;
   panel(b,a,c,e,q);panel(a,b,e,c,q);
  }
  panel(rim(i,0,.026,2.59),rim(i,0,.99,2.326),rim(i,0,.99,2.345),rim(i,0,.026,2.61),rail,pipe);
 }
 // A trestle under a checked cloth. The checker follows the folds.
 const check=cell(172,74,(g,w,h)=>{
  box(g,0,0,w,h,'#eee8d9');
  for(let i=0;i<w;i+=12)box(g,i,0,6,h,'rgba(15,16,22,.71)');
  for(let j=0;j<h;j+=12)box(g,0,j,w,6,'rgba(21,23,28,.72)');
 });
 const tg=ground(-5.26,1.17),th=tg+.804;
 for(const x of[-5.77,-4.75])for(const b of[.93,1.413])pole(x,b,ground(x,b)-.024,th,.017,rail);
 bx(s,-5.93,-4.59,th-.041,th,.84,1.50,K('#d8d4c5'));
 for(let i=0;i<6;i++){
  const flap=j=>{
   const a=j/6,l=-5.93+a*1.34;
   return [l+(a-.5)*.036,th-.367-.049*(j%2),1.52+.039*(j%2)];
  },a=flap(i),b=flap(i+1),q=check.slice();
  q[0]=lerp(check[0],check[2],i/6);q[2]=lerp(check[0],check[2],(i+1)/6);
  panel(a,b,[-5.93+(i+1)*1.34/6,th,1.505],[-5.93+i*1.34/6,th,1.505],q);
 }
 for(const a of[-5.93,-4.59]){
  const e=a< -5?-1:1;
  dside(s,a+e*.004,th-.17,.66,.34,1.17,check,e,0);
 }
 // Bread under two clear covers. The fine green edges are visible
 // against the dark fabric, while the pastries stay visible from either side.
 const gleam=K('#acbfbd'),tray=K('#d8c2a1');
 const roll=(x,y,b,w,h,c,index)=>{
  const first=index===0,last=index===2;
  const a=x-w,e=x+w,k=y+h,l=b-.098,t=b-.035;
  panel([a,y,b],[e,y,b],[e-.024,k,t],[a+.024,k,t],c);
  panel([a+.024,k,t],[e-.024,k,t],[e-.012,k-.012,l],[a+.018,k-.012,l],c);
  if(first)panel([a,y,b],[a+.024,k,t],[a+.018,k-.012,l],[a,y,l],c);
  if(last)panel([e,y,l],[e-.012,k-.012,l],[e-.024,k,t],[e,y,b],c);
 };
 const crust=['#b97335','#d6924b','#9b4e23','#d9a463','#bc773d'].map(K);
 for(const x of[-5.565,-4.967]){
  bx(s,x-.28,x+.28,th,th+.023,.967,1.417,tray);
  for(let j=0;j<3;j++)for(let k=0;k<3;k++){
   const i=j*3+k;
   roll(x+.164*(k-1),th+.023,1.135+j*.123,.074,.084+.009*((j+k)%3),crust[(i+2)%5],k);
  }
  for(const a of[x-.278,x+.278]){
   pole(a,1.415,th,th+.192,.005,gleam);
   pole(a,.97,th,th+.323,.005,gleam);
   bx(s,a-.005,a+.005,th+.316,th+.325,.97,1.296,gleam);
   panel([a-.006,th+.19,1.417],[a+.006,th+.19,1.417],[a+.006,th+.325,1.296],[a-.006,th+.325,1.296],gleam,gleam);
  }
  fold(x-.28,th+.181,.56,.011,1.42,gleam);
  fold(x-.28,th+.315,.56,.011,1.301,gleam);
 }
 // The tall rack is open right through. Some bread trays are out and
 // some are in. The trolley has paired rails, not a solid silver front.
 const rg=ground(-3.904,1.14),l=-4.281,r=-3.52;
 for(const x of[l,r])for(const a of[.807,1.443]){
  pole(x,a,rg+.062,rg+1.817,.014,al);
  bx(s,x-.026,x+.026,ground(x,a)-.025,rg+.079,a-.041,a+.041,iron);
 }
 for(const a of[.807,1.443])for(const y of[rg+.097,rg+1.806])
  bx(s,l-.014,r+.014,y,y+.026,a-.015,a+.015,al);
 const shelves=[1,4,7,9,10,12,14,16];
 for(let j=0;j<18;j++){
  const y=rg+.164+.091*j;
  // The upright lips of the channels.
  for(const x of[l,r]){
   const a=x===l?.81:1.444,b=x===l?1.444:.81;
   panel([x,y,a],[x,y,b],[x,y+.018,b],[x,y+.018,a],rail);
  }
  if(!shelves.includes(j))continue;
  const depth=1.444+(j===4?.088:j===14?.046:0);
  fold(l+.008,y,r-l-.016,.029,depth,j%3?al:dark);
  panel([l,y+.029,depth],[r,y+.029,depth],[r,y+.029,.824],[l,y+.029,.824],j%2?tray:rail,pipe);
  if(j%3===0)continue;
  for(let i=0;i<3;i++){
   const x=l+.147+i*.226;
   roll(x,y+.029,depth-.024,.102,.045+.014*(j===16),crust[(i+j)%5],i);
  }
 }
 // Two hand-written boards. Keep the words legible at reading height.
 const slate=(tall)=>cell(tall?83:105,134,(g,w,h)=>{
  box(g,0,0,w,h,tall?'#444449':'#252529');
  const chalk='#f0ecdc',M='#d0d3c8';
  for(let j=0;j<190;j++){
   const x=(j*71.2)%w,y=(j*23.08)%h;
   box(g,x,y,2+j%10,.7,'rgba(235,224,208,.06)');
  }
  if(tall){
   txt(g,'BAKERY','mark',14,w*.5,15,chalk,'center',w-9);
   box(g,6,26,w-12,1,M);
   for(const[i,t]of['Sourdough','Focaccia','Croissants','Brioche','Cinnamon buns','Doughnuts'].entries())
    txt(g,t,'brush',10,6,37+i*16,i%2?M:chalk,'left',w-10);
  }else{
   for(const[i,t]of['FRESH','DOUGHNUTS','PASTRIES','BREADS','EVERY DAY'].entries())
    txt(g,t,'mark',i===0?22:17,w*.5,17.5+i*22.3,chalk,'center',w-13);
   g.strokeStyle=M;g.lineWidth=1.6;
   g.strokeRect(5,4,w-10,25);g.strokeRect(5,95,w-10,21);
   txt(g,'BREADAHEAD.COM','osw',10,w*.5,125,chalk,'center',w-10);
  }
 });
 const ag=ground(-4.01,1.89),ochre=K('#e79c2e');
 for(const e of[-1,1]){
  const y0=ag+.105,y1=ag+.936,a=1.89+.17*e,b=1.89+.016*e;
  panel([-4.30,y0,a],[-3.72,y0,a],[-3.72,y1,b],[-4.30,y1,b],ochre,iron);
  for(const x of[-4.285,-3.735])
   panel([x-.017,ag-.026,a+e*.03],[x+.017,ag-.026,a+e*.03],[x+.017,y0,a],[x-.017,y0,a],ochre,ochre);
 }
 const small=slate(false),hi=slate(true);
 panel([-4.268,ag+.137,2.06],[-3.752,ag+.137,2.06],[-3.752,ag+.90,1.92],[-4.268,ag+.90,1.92],small);
 const sg=ground(-3.253,1.53);
 bx(s,-3.56,-2.946,sg-.043,sg+1.24,1.48,1.535,pipe);
 dfront(s,-3.253,sg+.616,.591,1.207,1.543,hi,[1,1,1],0);
 // Painted steel tubs, forked stems and narrow silver-green leaves.
 // A local seed avoids consuming the street or crowd random sequence.
 const spray=cell(162,134,(g,w,h)=>{
  let seed=251;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  const leaf=['#2b3924','#465536','#637243','#838c54','#b1b273'];
  for(let i=0;i<39;i++){
   const a=rand()*6.283,r=.56*Math.sqrt(rand()),x=w*(.5+r*.81*Math.cos(a)),y=h*(.50+r*.72*Math.sin(a));
   g.beginPath();g.moveTo(78,111);g.quadraticCurveTo(65+(x-65)*.66,105,x,y);
   g.lineWidth=.7+rand()*.72;g.strokeStyle='#5b5440';g.stroke();
   for(let j=0;j<21;j++){
    const k=j*2.4,s=16*rand(),l=x+s*Math.cos(k),b=y+s*Math.sin(k);
    g.beginPath();g.ellipse(l,b,1+rand()*.86,2.4+rand()*3.1,k+1.3,0,6.284);
    g.fillStyle=leaf[clamp(Math.floor((1-b/h)*2+rand()*3),0,4)];g.fill();
   }
  }
 });
 const pot=(a,b,w,h,k)=>{
  const f=ground(a,b),half=w*.5,y=f+h;
  bx(s,a-half,a+half,f-.05,y,b-half,b+half,pipe);
  bx(s,a-half+.032,a+half-.032,y,y+.018,b-half+.032,b+half-.032,K('#382d22'));
  const stem=K('#645640');
  pole(a,b,y,y+.75*k,.031,stem);
  for(const e of[-1,1])
   panel([a-.017,y+.32*k,b+.04],[a+.017,y+.32*k,b+.04],[a+e*.186+.01,y+.69*k,b+.04],[a+e*.186-.01,y+.69*k,b+.04],stem);
  for(let j=0;j<6;j++){
   const p=2.42*j+(k<.9?.7:0),dx=.153*k*Math.sin(p),q=b+.084*k*(j-2.5),
    c=a+dx,t=(.92+.1*Math.sin(j*7.1))*k,l=t*.57,m=y+(.27+.073*(j%4))*k;
   const sn=Math.sin(p)*.87,cs=Math.sqrt(1-sn*sn);
   panel([c-l*cs,m,q+l*sn],[c+l*cs,m,q-l*sn],[c+l*cs,m+t,q-l*sn],[c-l*cs,m+t,q+l*sn],spray);
  }
 };
 pot(-2.578,1.01,.56,.615,.925);
 pot(-1.82,.80,.52,.56,.811);
};
for(const[li,[nm,x,n,ty,W0,lv=0,und,fix]]of LIST.entries()){if(nm==='Mileto Caffè'){_s=69946560;continue}/* stands inside the front of Canada Gardens (09i, 14b_i); the dice as if it had been drawn here */const s=fix||x>-125&&FXs(nm)||site(x,n,W0||WD[nm]||6.6,lv);if(!s){miss.push(nm);continue}s.lv=lv;placed.push(s);s.nm=nm;unit(s.x,s.n,()=>{const lo_=lv?0:-.8;const bread=nm==='Bread Ahead',civic=nm==="Sainsbury's Local"&&Math.abs(x+93)<3&&Math.abs(n-341)<3;
 const sd=hash(nm+li),A=art(civic?'Civic Local':nm),b=A.b,W=s.W,h2=W/2,w=s.w,st=w[6],gy=[-.45,0,.45].map(t=>onDeck(s.x+s.rx*W*t+s.ox*.7,s.n+s.rn*W*t+s.on*.7));s.y=s.fy!==undefined?s.fy:lv?OUT_Y[lv]:Math.max(gy[1],(gy[0]+gy[2])/2);if(s.top)s.ht=s.top-s.y;if(s.bs){(s.bs>1?CNP:BSC)(s,A,sd,ty);return}
 let clr=s.clr??99;if(s.clr===undefined)for(const r of D.ribs)for(let i=0;i<r.r.length;i+=3){const dx=r.r[i]-s.x,dn=r.r[i+1]-s.n;if(Math.abs(dx*s.rx+dn*s.rn)<h2+5&&Math.abs(dx*s.ox+dn*s.on)<4.5&&r.r[i+2]>s.y+2.4)clr=Math.min(clr,r.r[i+2]-1.05-s.y)}
 s.clr=clr;if(und)clr=Math.min(clr,OUT_Y[1]-.45-s.y);if(lv)clr=4.35;
 const wt=w[5]-s.y,base=w[4]-w[7],gt=st.gf>2.8?base+st.gf-s.y:wt-.35,Ht=bread?Math.min(clr,wt-.24,6.30):civic?3.50:/^(Arena Express|The Early Bird)$/.test(nm)?3.1:s.ht||s.par?s.ht||s.par.sh:lv?4.35:Math.max(2.72,Math.min(5.2,clr,Math.max(2.9,Math.min(gt,wt-.12)))),hf=civic?1.13:s.top?s.top-s.hb:Ht>4.2?.92:Ht>3.5?.78:.62,Hg=Ht-hf,ty2=BK[nm]||TK[ty]||ty,food=/cafe|rest|fast|bak|bistro/.test(ty2),shop=/clothes|fashion|mens/.test(ty2),grocer=/superm|conven/.test(ty2);
 const fr=K(s.playPark?'#242527':b.fr||(sd>.72?'#8f9496':'#1b1d1f')),bg=K(b.bg),steel_=K('#b9bdbf'),dk=K('#26282a'),riser=bread||civic?.09:food||grocer?.42:.14,pw=.2,G=.2;
 // carcass: side pilasters, plinth, fascia box with a trim line
 bx(s,-h2,-h2+pw,lo_,Ht,0,.36,fr);bx(s,h2-pw,h2,lo_,Ht,0,.36,fr);bx(s,-h2+pw,h2-pw,lo_,riser,0,.27,grocer?dk:fr.clone().multiplyScalar(.8));
 if(bread){
  bx(s,-h2,h2,Ht-.085,Ht,0,.33,fr);
  // Two narrow leaf stops behind the raised letters.
  for(const u of[-.67,.67])bx(s,u-.016,u+.016,Ht-2.68,Ht-.08,.197,.304,fr);
 }else if(s.playPark||s.gelato){
  // Letters fixed to the glass, and Slim Chickens' projecting red
  // light box. The black louvre above spans the pair of shop doors.
  const panel=s.playPark===2,span=s.lw*.5+.16;
  if(s.playPark===1){
   // The two coloured lines continue down the display glass.
   for(const [u,col] of [[-2.53,'#b31c22'],[-1.17,'#1639b4'],[1.97,'#183ba6'],[2.23,'#aa1726']]){
    bx(s,u-.025,u+.025,riser+.04,Ht-.075,.204,.218,K(col),0,1.65);
   }
  }
  if(s.playPark===3){
   const slats=cell(144,64,(g,w,h)=>{
    g.fillStyle='#211f22';g.fillRect(0,0,w,h);g.fillStyle='#37373a';
    for(let i=0;i<10;i++)g.fillRect(0,i*6.3,w,2.2);
   });
   bx(s,-h2,h2,Ht,Ht+.91,0,.32,fr);
   dfront(s,0,Ht+.445,W-.07,.86,.323,slats,[1,1,1]);
   const film=cell(96,72,(g,w,h)=>{g.fillStyle='rgba(51,105,102,.72)';g.fillRect(0,0,w,h)});
   dfront(s,0,Hg+(Ht-Hg)*.5,W-.44,Ht-Hg-.08,.214,film,[1,1,1]);
  }
  if(panel)bx(s,s.letterX-span,s.letterX+span,Hg+.06,Ht-.14,.23,.44,K('#990826'),0,.45);
  for(let i=-1;i<2;i++){
   const u=i*W/3;
   bx(s,u-.024,u+.024,Hg-.05,Ht,.17,.28,fr);
  }
  bx(s,-h2,h2,Ht-.06,Ht,.12,.30,fr);
 }else{
 bx(s,-h2,h2,Hg,Ht,0,.44,bg,0,.75);bx(s,-h2-.03,h2+.03,Ht,Ht+.07,0,.5,fr);if(s.top&&Ht-Hg>2){const n=Math.round(W/1.9);for(let i=0;i<=n;i++){const u=clamp(-h2+i*W/n,-h2+.03,h2-.03);bx(s,u-.03,u+.03,Hg,Ht,.44,.475,K('#2c3331'))}bx(s,-h2,h2,Hg+.62,Hg+.67,.44,.47,K('#2c3331'))}bx(s,-h2,h2,Hg-.05,Hg,0,.46,b.ac?K(b.ac):fr);
 }
 if(b.ck)for(let i=0;i<W/.16-1;i++)for(let j=0;j<2;j++)if((i+j)&1)bx(s,-h2+i*.16,-h2+i*.16+.16,Hg+.02+j*.1,Hg+.12+j*.1,.44,.446,K(b.ck));
 if(b.str)for(let i=0;i<W/.25-1;i+=2)bx(s,-h2+i*.25,-h2+i*.25+.25,Hg-.34,Hg-.05,.38,.44,K('#f4f1ea'));
 // glazing and doors
 const dw=W>8?2.0:W>5.6?1.7:1.0,ds=(sd*7%1)<.4?-1:(sd*7%1)<.6?0:1,du0=bread||civic||s.mall||s.playPark===1?0:s.playPark===2?-1.74:clamp(ds*(h2-pw-dw/2-(W>9?1.4:.12)),-h2+pw+dw/2,h2-pw-dw/2),dt=2.3,seed=sd*37;
 const g0=-h2+pw,g1=h2-pw;Object.assign(s,{ty,ty2,Hg,Ht,riser,b,sd,g0,g1,du0,dw,dt,ds,food,shop,grocer});if(civic||bread)s.glassProfile=civic?-1:-2;if(!(b.shut||s.par?.o.shut)){glass(s,g0,g1,riser,bread||s.playPark||s.gelato?Ht-.04:Hg-.05,G);glass(s,du0-dw/2,du0+dw/2,.03,riser+.001,G+.075)}
 const post=(u,h0,h1,wd=.06,d=.29)=>bx(s,u-wd/2,u+wd/2,h0,bread&&h1>3?Ht-.07:h1,G-.02,d,fr),rail=(u0,u1,h,ht=.06,d=.29)=>bx(s,u0,u1,h-ht/2,h+ht/2,G-.02,d,fr);
 for(const[a,e]of[[g0,du0-dw/2],[du0+dw/2,g1]]){if(e-a<.25)continue;const k=Math.max(1,Math.round((e-a)/1.75));for(let i=1;i<k;i++)post(lerp(a,e,i/k),riser,Hg-.05)}
 if(Hg>3)rail(g0,g1,dt+.05);rail(g0,g1,riser+.02,.05,.31);
 post(du0-dw/2,-.1,Hg-.05,.1,.33);post(du0+dw/2,-.1,Hg-.05,.1,.33);if(dw>1.2)post(du0,0,dt,.09,.32);rail(du0-dw/2,du0+dw/2,dt+.05,.12,.33);bx(s,du0-dw/2,du0+dw/2,-.2,.16,G-.05,.31,fr);bx(s,du0-dw/2,du0+dw/2,-.3,.025,.2,.62,K('#6d6e6c'));
 const SHUT=b.shut||s.par?.o.shut;if(!SHUT&&!civic)for(const e of dw>1.2?[-1,1]:[1]){const u=dw>1.2?du0+e*.13:du0+dw/2-.16;bx(s,u-.018,u+.018,.82,1.55,.36,.396,steel_);for(const h of[.88,1.49])bx(s,u-.014,u+.014,h-.014,h+.014,.3,.37,steel_)}
 if(dw>1.2&&!SHUT&&!civic)dfront(s,du0+.34,1.2,.16,.06,G+.008,pullC(),[1,1,1],0);
 if(!SHUT&&!civic)dfront(s,du0+(dw>1.2?.55:-.1),1.42,.2,.12,G+.008,stick(),[1,1,1],.1);
 /* the hours at reading height beside the door, on its longer side; the leaves of the door stand on a rail, with a plate where feet push */
 if(!SHUT){const H_=hours(nm,s.x,s.n),e=du0>.01?-1:1;if(H_)dfront(s,du0+e*(dw/2+.36),1.56,.46,.46/H_[4],G+.0065,H_,[1,1,1],.12);
  for(const q of dw>1.2?[-1,1]:[0]){const w=dw>1.2?dw/2:dw,u=du0+q*w/2;bx(s,u-w/2+.05,u+w/2-.05,.035,.15,G+.03,.318,fr);bx(s,u-w/2+.09,u+w/2-.09,.17,.30,G+.078,.292,PLATE)}}
 // extract grille over food shops, shutter housing on the older parades
 if(!bread&&food&&Hg>3&&W>5&&!s.top){const a=du0>0?g0+.1:g1-1.5;bx(s,a,a+1.4,dt+.14,Hg-.1,G,.25,K('#0c0d0e'));for(let h=dt+.2;h<Hg-.14;h+=.075)slope(s,a,a+1.4,h+.05,.25,h,.31,K('#6a6e70'))}
 if(!civic&&(grocer||st.t===5)&&Hg>2.2&&Hg<3.1)bx(s,g0,g1,Hg-.28,Hg-.05,.2,.4,K('#8a8d8e'));
 // name: built-up letters, a few layers deep so the edge catches the light
 if(bread){
  const y=Ht*.743,h=Math.min(1.75,Ht*.318),w=h*A.w[4];
  for(let i=0;i<4;i++){
   const t=i===3?1:.135+.1*i;
   dfront(s,0,y,w,h,.305+i*.017,A.w,[t,t,t],i===3?3.0:0);
  }
 }else if(civic){
  // Three adjacent bays: the cash point, entrance, and Argos collection.
  for(const u of[-2.70,-1.04,1.04,2.96])bx(s,u-.019,u+.019,Hg,Ht,.427,.457,dk);
  // Both are lit cabinets even in daylight under the library eaves.
  // Use the same daylight and night response as the large displays.
  dfront(s,0,Hg+.59,1.997,.955,.464,A.w,[1,1,1],10.10);
  const panel=cell(176,76,(g,w,h)=>{
   box(g,0,0,w,h,'#ed382c');g.save();g.transform(1,0,-.21,1,6,0);
   txt(g,'Argos','hel',36,w*.5,h*.36,'#fff','center',w*.86);g.restore();
   g.fillStyle=Wt;g.beginPath();g.moveTo(42,48);g.bezierCurveTo(65,60,104,60,132,48);
   g.bezierCurveTo(110,66,69,69,42,48);g.fill();
  });
  bx(s,1.14,2.84,Hg+.265,Ht-.096,.44,.474,fr);
  dfront(s,1.99,Hg+.657,1.662,.733,.477,panel,[1,1,1],9.69);
  // Automatic doors with a high sensor and a white entrance arrow on
  // the right hand gate. This store has no vertical pull handles.
  bx(s,-.112,.112,2.291,2.359,.321,.406,dk);
  const entry=cell(112,43,(g,w,h)=>{
   box(g,0,0,w,h,'#edf0ed');txt(g,'ENTRY','hel',17,8,h*.51,'#313532','left',58);
   box(g,82,13,7,23,'#167052');
   g.fillStyle='#167052';g.beginPath();g.moveTo(70,20);g.lineTo(85.5,4);g.lineTo(101,20);g.fill();
  });
  // Stainless entry gate and card on the right of the centre stile.
  for(const h of[.606,.876])bx(s,.02,.79,h,h+.016,G+.043,G+.068,steel_);
  for(const u of[.045,.78])bx(s,u-.011,u+.011,.606,.88,G+.043,G+.068,steel_);
  bx(s,.398,.419,.05,.607,G+.043,G+.068,steel_);
  dfront(s,.394,.75,.372,.143,G+.071,entry,[1,1,1],.34);
  const u=-1.87,orange=K('#ffb436');
  bx(s,-2.695,-1.05,-.16,Hg-.01,.19,.40,orange);
  const bank=cell(138,94,(g,w,h)=>{
   for(const[i,t]of["Sainsbury’s",'Bank','Free cash withdrawals'].entries())
    txt(g,t,'hel',i===2?11.5:18,4,[15,34,69][i],Wt,'left',w-8);
  });
  dfront(s,u+.12,1.93,1.14,.78,.405,bank,[1,1,1],1.22);
  // A jamb and sun hood around the recessed display and inclined keypad.
  const shadow=K('#303337'),metal=K('#868b91');
  bx(s,u-.295,u+.295,.70,1.477,.39,.462,metal);
  bx(s,u-.269,u+.269,.80,1.41,.46,.476,shadow);
  bx(s,u-.27,u+.27,1.39,1.444,.46,.548,dk);
  bx(s,u-.242,u+.242,1.253,1.365,.47,.482,K('#eda852'),.7);
  bx(s,u-.137,u+.137,.982,1.203,.459,.484,K('#8ba5b1'),.58);
  const bezel=cell(112,112,(g,w,h)=>{
   box(g,0,0,w,h,'#424853');
   box(g,8,2,96,65,'#657a8f');box(g,10,4,92,61,'#8999a7');
   for(const x of[1,105])for(let i=0;i<4;i++)box(g,x,10+i*13,6,6,'#cacaca');
   box(g,19,72,73,21,'#212227');box(g,23,79,65,6,'#0c0e10');
   box(g,85,65,19,7,'#71b05d');
  });
  dfront(s,u,1.063,.35,.353,.487,bezel,[1,1,1],.44);
  bx(s,u-.218,u+.218,.853,.89,.474,.491,metal);
  for(const e of[-1,1])bx(s,u+e*.229-.036,u+e*.229+.036,.803,1.348,.461,.525,shadow);
  slope(s,u-.189,u+.189,.818,.487,.752,.553,metal);
  for(const side of[-1,1])bx(s,u+side*.241-.031,u+side*.241+.031,.732,.814,.459,.554,metal);
  const buttons=cell(76,32,(g,w,h)=>{
   for(let i=0;i<4;i++)for(let j=0;j<3;j++){
    const x=i*19,y=j*11;
    rr(g,x,y,16,9,1.5,'#131821');rr(g,x+.5,y+.5,15,7,1.3,i===3?['#cb4345','#ecc165','#369b5f'][j]:'#c5c9cb');
   }
  });
  const key=(x,h,d)=>P3(s,u+x,h,d);
  dec(key(-.091,.759,.551),key(.091,.759,.551),key(.091,.817,.493),key(-.091,.817,.493),
   [s.ox*.707,.707,-s.on*.707],buttons);
  bx(s,u+.39,u+.54,.944,1.208,.40,.407,K('#f4cd8c'));
 }else if(!b.none){let hh=(b.s||1)*hf*.70*(W>11&&A.w[4]<8?1.18:1);const mx=W*.86;if(hh*A.w[4]>mx)hh=mx/A.w[4];hh=Math.min(hh,hf);if(s.lw)hh=s.lw/A.w[4];const off=s.letterX||0,ww=hh*A.w[4],y=s.lw?s.ly-s.y:Hg+hf*.5,L=hh>.3?4:2;{/* the shadow of the letters on their board: on a pale board faint and close, or the name reads twice */const v=clamp(bg.r*.3+bg.g*.6+bg.b*.1,0,1),q=.34+.46*Math.sqrt(v),o=1-.5*v;dfront(s,off+hh*.05*o,y-hh*.10*o,ww,hh,.4455,A.w,[bg.r*q,bg.g*q,bg.b*q],-1)}for(let i=0;i<L;i++){const t=i===L-1?1:.55;dfront(s,off,y,ww,hh,.452+i*.012,A.w,[t,t,t],i===L-1?1:.12)}
  if(st.t===5||wt<4.4)for(let i=0,k=Math.max(2,W/2.2|0);i<k;i++){const u=lerp(-h2+.7,h2-.7,i/(k-1));bx(s,u-.015,u+.015,Ht+.09,Ht+.14,.1,.72,dk);bx(s,u-.1,u+.1,Ht+.08,Ht+.17,.62,.82,dk,0,1.4)}}
 if(SHUT){const c=typeof s.par?.o.shut==='string'?K(s.par.o.shut):K(b.none?(sd>.5?'#8f908c':'#3c3f42'):'#6f7170'),st_=.105;bx(s,g0,g1,Hg-.34,Hg-.05,.2,.42,fr);for(let h=.02;h<Hg-.34;h+=st_){slope(s,g0+.05,g1-.05,h+st_*.55,.30,h,.335,c);slope(s,g0+.05,g1-.05,h+st_,.335,h+st_*.55,.30,c.clone().multiplyScalar(.72))}bx(s,g0+.03,g1-.03,-.05,.07,.27,.36,dk)}
 if(b.one){const q=1.9;bx(s,-q/2,q/2,Hg-.2,Hg-.2+q,.3,.56,bg);dfront(s,0,Hg-.2+q/2,q*1.0,q*1.0,.566,A.q,[1,1,1],1)}
 // projecting sign
 if(!b.none&&!b.np&&!s.mall&&!(s.par&&W<4)){const u=bread?1.12:(s.playPark||ds<=0?1:-1)*(h2-.14),y=bread?3.14:clamp(Hg-.42,2.55,3.4),q=bread?.78:.62,D0=.46+q/2+.08;bx(s,u-.05,u+.05,y-q/2,y+q/2,D0-q/2,D0+q/2,fr);bx(s,u-.02,u+.02,y+q/2,y+q/2+.04,.2,D0+q/2,dk);dside(s,u+.054,y,q*.96,q*.96,D0,A.q,1,.8);dside(s,u-.054,y,q*.96,q*.96,D0,A.q,-1,.8)}
 // vinyl on the glass
 const lft=du0>0,ba=lft?g0:du0+dw/2,be=lft?du0-dw/2:g1,bk_=Math.max(1,Math.round((be-ba)/1.75)),bw_=(be-ba)/bk_,big=ba+bw_*((bk_>>1)+.5);if(A.t&&W>5.5){const room=bw_*.86,hh=Math.min(.34,room/A.t[4]);dfront(s,big,Math.min(Hg-.45,dt-.28),hh*A.t[4],hh,G+.006,A.t,[1,1,1],.25)}
 {const k=DRK_[ty];if(k&&!SHUT){const D_=DRESS[k](),top=k==='film'?(ty==='doctors'?2.0:1.35):k==='bed'?riser+1.45:Math.min(dt-.15,riser+1.55),seg=(a,e)=>{const w=e-a-.12;if(w<.5)return;const hh=top-riser-.04,n=k==='film'?1:Math.max(1,Math.round(w/(hh*D_[4])));for(let i=0;i<n;i++)dfront(s,a+.06+w*(i+.5)/n,riser+.03+hh/2,w/n-.03,hh,G+.004,D_,k==='film'?[1,1,1]:[.62,.62,.62],k==='film'?.12:.55)};seg(g0,du0-dw/2);seg(du0+dw/2,g1)}}
 if(!bread&&!shop&&!b.none&&!SHUT&&sd>.35)!b.np&&dfront(s,lft?g0+.55:g1-.55,1.05,.42,.42,G+.006,A.q,[1,1,1],.3);
 if(b.aw&&Hg>2.4){const c=K(b.aw),h1=Math.max(2.25,Hg-.75),a=-h2+.12,e=h2-.12,k=Math.round((e-a)/.42);for(let i=0;i<k;i++)slope(s,lerp(a,e,i/k),lerp(a,e,(i+1)/k),Hg-.02,.44,h1,1.75,i&1&&sd>.4?K('#ece7db'):c);bx(s,a,e,h1-.2,h1,1.72,1.75,c);for(const u of[a,e])bx(s,u-.02,u+.02,h1+.02,h1+.06,.3,1.7,steel_)}
 if(s.fy!==undefined){SOLQ.push([s.x-s.rx*h2,s.n-s.rn*h2,s.x+s.rx*h2,s.n+s.rn*h2,.4,s.y-.5,s.y+Ht]);return}
 if(lv)return;
 // life on the pavement
 const out=(u,d)=>{const x=s.x+s.rx*u+s.ox*d,n=s.n+s.rn*u+s.on*d;return bldTop(x,n)<s.y+1&&lineGap(x,n,true)>.6},gyAt=(u,d)=>onDeck(s.x+s.rx*u+s.ox*d,s.n+s.rn*u+s.on*d)-s.y,solid=(u,d,r)=>PLOB.push([s.x+s.rx*u+s.ox*d,s.n+s.rn*u+s.on*d,r]);
 if(/cafe|rest|bistro/.test(ty2)&&!SHUT&&!b.none)for(const e of[-1,1]){const u=du0+e*(dw/2+.42);if(Math.abs(u)>h2-.1||!out(u,.75))continue;const g=gyAt(u,.75);bx(s,u-.24,u+.24,g-.1,g+.52,.5,.98,sd>.5?K('#34383a'):K('#8b8f8c'));bx(s,u-.21,u+.21,g+.5,g+.53,.53,.95,K('#2c2119'));ball(s,u,g+.80,.74,.31,K('#4a6a2c'));solid(u,.74,.3)}
 if(!s.playPark&&(food||ty==='pub')&&sd>.12&&W>4.5&&!b.none&&!SHUT){const u=lft?-h2+1.1:h2-1.1,d=1.9;if(out(u,d)){const g=gyAt(u,d),bk=K('#17181a'),P=(uu,h,dd)=>P3(s,uu,h,dd);
  if(bread){
   // Hinge and stays at the sides of the folding forecourt board.
   bx(s,u-.307,u+.307,g+.98,g+1.018,d-.047,d+.047,fr);
   for(const e of[-1,1]){
    const j=u+.277*e;
    bx(s,j-.015,j+.015,g+.22,g+.238,d-.225,d+.225,steel_);
    for(const q of[-1,1]){
     const o=d+q*.27;bx(s,j-.02,j+.02,g-.035,g+.062,o-.026,o+.026,bk);
    }
   }
  }
  for(const e of[-1,1]){const a=P(u-.3,g,d+e*.28),b_=P(u+.3,g,d+e*.28),c=P(u+.3,g+1.0,d+e*.03),dd=P(u-.3,g+1.0,d+e*.03),nn=[s.ox*e,.24,-s.on*e],z=(uu,t)=>P(uu,g+t,d+e*(.289-.25*t));if(e>0){face(a,b_,c,dd,nn,bk);dec(z(u-.24,.36),z(u+.24,.36),z(u+.24,.84),z(u-.24,.84),nn,A.q)}else{face(b_,a,dd,c,nn,bk);dec(z(u+.24,.36),z(u-.24,.36),z(u-.24,.84),z(u+.24,.84),nn,A.q)}}solid(u,d,.34)}}
 if(bread&&!SHUT&&s.W>8.6&&Math.abs(s.n-402)<2)breadStall(s,gyAt);
 if(grocer&&W<8&&/conv|groc/.test(ty)&&!b.shut){// crates of fruit and veg on a stepped stand
  const u0=lft?-h2+.3:du0+dw/2+.25,u1=lft?du0-dw/2-.25:h2-.3,pc=['#c8451f','#d99a1e','#5d8a2f','#b2282b','#d8c13a','#7c9c3c','#8a4a7a'].map(K);if(u1-u0>1&&out((u0+u1)/2,1.1))for(let u=u0,i=0;u+.56<=u1;u+=.58,i++)for(let r=0;r<2;r++){const h=.72-r*.34,d=.5+r*.42,g=gyAt(u,.9),c=pc[(i*3+r*2+(sd*7|0))%7];bx(s,u,u+.54,g+h-.34,g+h-.18,d,d+.4,K('#2f6b3a'));for(let k=0;k<12;k++){const a=u+.07+(k%4)*.133,q=d+.07+(k/4|0)*.13,z=h-.2+rnd()*.03;fruit(s,a+(rnd()-.5)*.02,g+z+.05,q,.066,c.clone().multiplyScalar(.75+rnd()*.5))}solid(u+.3,.9,.4)}}
 if(ty==='carpet'&&out(0,1.2)){// rolls leaning by the door and lying along the front
  const CC=['#b9a58a','#8f9296','#6f3438','#cdbfa6','#5c6d7c','#a98a6a'].map(K);const cs_=lft?-h2+.4:Math.min(h2-2.2,du0+dw/2+.35);for(let i=0;i<7;i++){const u=cs_+i*.27,a=.10+.05*Math.sin(i*2.1),g=gyAt(u,.8);for(let k=0;k<6;k++){const p=q=>[u+Math.cos(q)*.115,.58+Math.sin(q)*.115],q0=k*1.047,q1=q0+1.047,[x0,y0]=p(q0),[x1,y1]=p(q1),n_=[s.rx*Math.cos(q0+.52)+s.ox*Math.sin(q0+.52),0,-(s.rn*Math.cos(q0+.52)+s.on*Math.sin(q0+.52))],hh=1.7+.25*Math.sin(i*1.7);face(P3(s,x1,g,y1+.32),P3(s,x0,g,y0+.32),P3(s,x0+a,g+hh,y0-.12),P3(s,x1+a,g+hh,y1-.12),n_,CC[i%6]);face(P3(s,u+a,g+hh,.46),P3(s,u+a,g+hh,.46),P3(s,x0+a,g+hh,y0-.12),P3(s,x1+a,g+hh,y1-.12),[0,1,0],K('#d9d2c2'))}solid(u,.85,.22)}
  for(let i=0;i<3;i++){const g=gyAt(h2-1.6,1.3),y=g+.13+(i===2?.21:0),d=i===2?1.32:1.2+i*.25,c=CC[(i+2)%6],u0=lft?-h2+.3:h2-2.6,u1=u0+2.3;for(let k=0;k<7;k++){const q0=k*.898,q1=q0+.898;face(P3(s,u0,y+Math.sin(q0)*.125,d+Math.cos(q0)*.125),P3(s,u1,y+Math.sin(q0)*.125,d+Math.cos(q0)*.125),P3(s,u1,y+Math.sin(q1)*.125,d+Math.cos(q1)*.125),P3(s,u0,y+Math.sin(q1)*.125,d+Math.cos(q1)*.125),[s.ox*Math.cos(q0+.45),Math.sin(q0+.45),-s.on*Math.cos(q0+.45)],c)}}for(let u=.2;u<2.3;u+=.4)solid((lft?-h2+.3:h2-2.6)+u,1.32,.3)}
 if(ty==='home'&&out(-3,1.2)){// storage boxes, bins, mats and folded chairs set out along the glass
  const CC=['#3f7fb5','#d9dcdd','#c43f3a','#5d8f5a','#d8a13a','#8a8d90','#e6e2d8'].map(K);for(let u=-h2+.7,i=0;u<h2-.7;u+=.62,i++){if(Math.abs(u-du0)<dw/2+.6)continue;const g=gyAt(u,1),q=(i*5+2)%4,c=CC[i*3%7];if(q<2)for(let k=0;k<2+q;k++){bx(s,u-.27+k*.01,u+.25,g+k*.27,g+.23+k*.27,.62,1.06,CC[(i+k)*3%7]);bx(s,u-.29+k*.01,u+.27,g+.23+k*.27,g+.255+k*.27,.60,1.08,K('#eceae4'))}else if(q===2){bx(s,u-.2,u+.2,g,g+.62,.66,1.04,c);bx(s,u-.22,u+.22,g+.62,g+.68,.64,1.06,CC[(i+4)%7])}else for(let k=0;k<4;k++)bx(s,u-.24+k*.11,u-.16+k*.11,g,g+.95-k*.05,.66,.98,CC[(i+k)%7]);solid(u,.85,.36)}
  const SALE=rowCell([T('CLOSING DOWN SALE','hel','#ffe14a')]);for(const u of[-h2*.55,h2*.55]){const w=3.6;bx(s,u-w/2,u+w/2,riser+1.3,riser+1.95,G+.002,G+.02,K('#cc1f26'));dfront(s,u,riser+1.62,w*.9,w*.9/SALE[4],G+.026,SALE,[1,1,1],.4)}}
 if(nm==='The Arch'){// tables on the forecourt behind a railing
  const an=Math.atan2(s.rn,s.rx),at=(a,d)=>[s.x+s.rx*a+s.ox*d,s.n+s.rn*a+s.on*d];for(const u of[-h2+1.6,h2-1.6])for(const d of[3.4,6.2]){const[x,n]=at(u,d);if(out(u,d)&&lineGap(x,n,true)>1.5)picnicSet(s,u,d,gyAt(u,d))}
  const rl=K('#1e2022'),D1=8.2,BKF=K('#6f4c3e');for(let u=-h2;u<h2-.05;u+=1.5){if(Math.abs(u+.75-du0)<1.6||!out(u+.75,D1)||lineGap(...at(u+.75,D1),true)<.8)continue;const g=gyAt(u+.75,D1);bx(s,u,u+1.5,g-.3,g+.62,D1-.11,D1+.11,BKF);bx(s,u,u+1.5,g+.62,g+.68,D1-.14,D1+.14,K('#b9ae9c'));bx(s,u+.2,u+1.5,g+.68,g+1.62,D1-.03,D1+.03,rl);bx(s,u-.02,u+.22,g-.3,g+1.75,D1-.15,D1+.15,BKF);bx(s,u-.05,u+.25,g+1.75,g+1.82,D1-.18,D1+.18,K('#b9ae9c'));solid(u+.4,D1,.25);solid(u+1.1,D1,.25)}
  if(0)for(let u=-h2;u<h2-.05;u+=1.5){if(Math.abs(u+.75-du0)<1.6||!out(u+.75,D1)||lineGap(...at(u+.75,D1),true)<.8)continue;const g=gyAt(u+.75,D1);bx(s,u,u+1.5,g+.98,g+1.03,D1-.02,D1+.02,rl);bx(s,u,u+1.5,g+.10,g+.14,D1-.02,D1+.02,rl);for(let k=0;k<11;k++)bx(s,u+k*.136,u+k*.136+.018,g+.1,g+1.0,D1-.009,D1+.009,rl);bx(s,u-.03,u+.03,g-.1,g+1.12,D1-.03,D1+.03,rl);solid(u+.4,D1,.2);solid(u+1.1,D1,.2)}}
 if((nm==='Stadium Cafe'||nm==='Taco Bell')&&out(0,2)){// a black boarded enclosure with tables inside
  const bk=K('#1d1c1b'),D1=3.0,sd0=nm==='Taco Bell'?-h2+.2:-h2+.4,sd1=h2-.3,run=(u0,u1,d0,d1)=>{const al=Math.abs(u1-u0)>Math.abs(d1-d0),g=gyAt((u0+u1)/2,(d0+d1)/2);for(let k=0;k<5;k++)bx(s,u0,u1,g+.04+k*.185,g+.20+k*.185,d0,d1,bk);bx(s,u0-.03,u1+.03,g+.95,g+1.0,d0-.03,d1+.03,K('#2b2927'));const L_=al?u1-u0:d1-d0;for(let q=0;q<=L_;q+=.35)solid(al?u0+q:(u0+u1)/2,al?(d0+d1)/2:d0+q,.12)};
  run(sd0,du0-dw/2-.5,D1-.09,D1);run(sd0,sd0+.09,.7,D1);if(sd1-du0-dw/2>1.2){run(du0+dw/2+.5,sd1,D1-.09,D1);run(sd1-.09,sd1,.7,D1)}
  for(let u=sd0+.9;u<sd1-.6;u+=1.75){if(Math.abs(u-du0)<dw/2+.75)continue;cafeSet(s,u,1.85,gyAt(u,1.85))}}
 for(let u=-h2+.3;u<h2;u+=.75)PLOB.push([s.x+s.rx*u,s.n+s.rn*u,.5]);
 if(s.par?sd>.80&&!b.none&&!SHUT:food||sd>.6)PLP.push([s.x+s.ox*2.6+s.rx*(sd-.5)*3,s.n+s.on*2.6+s.rn*(sd-.5)*3]);
 spill(s,W)})}
/* --- the outlet's upper walkways: slab, steel edge, glass balustrade, columns, downlights, two bridges and a stair --- */
unit(-285,95,()=>{const con=K('#a9a69f'),edge=K('#2a2d30'),pst=K('#8f9496'),GLS=cell(40,40,g=>{g.fillStyle='rgba(205,226,224,.20)';g.fillRect(-2,-2,44,44);g.fillStyle='rgba(255,255,255,.10)';g.beginPath();g.moveTo(8,40);g.lineTo(24,0);g.lineTo(32,0);g.lineTo(16,40);g.fill()}),
 fr_=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),ox=(b[1]-a[1])/L,on=-(b[0]-a[0])/L;return{x:(a[0]+b[0])/2,n:(a[1]+b[1])/2,ox,on,rx:-on,rn:ox,L,y:0}},
 rail=(s,u0,u1,d,back)=>{SOLQ.push([s.x+s.rx*u0+s.ox*d,s.n+s.rn*u0+s.on*d,s.x+s.rx*u1+s.ox*d,s.n+s.rn*u1+s.on*d,.06,s.y-.5,s.y+1.15]);const n=Math.max(1,Math.round((u1-u0)/1.6));for(let i=0;i<=n;i++){const u=lerp(u0,u1,i/n);bx(s,u-.022,u+.022,-.1,1.08,d-.03,d+.03,pst)}bx(s,u0,u1,1.08,1.13,d-.035,d+.035,pst);for(let i=0;i<n;i++){const u=lerp(u0,u1,(i+.5)/n),w=(u1-u0)/n-.10;dfront(s,u,.58,w,.90,d,GLS,[1,1,1],0)}if(back){const q={...s,ox:-s.ox,on:-s.on,rx:-s.rx,rn:-s.rn};for(let i=0;i<n;i++)dfront(q,-lerp(u0,u1,(i+.5)/n),.58,(u1-u0)/n-.10,.90,-d+.002,GLS,[1,1,1],0)}},
 // a strip along a wall; holes are stretches of the outer edge left open for a bridge or a stair
 strip=(a,b,y,dp,o={})=>{const s=fr_(a,b);s.y=y;const h=s.L/2;bx(s,-h,h,-.30,0,o.d0||0,dp,con);bx(s,-h,h,-.36,.06,dp,dp+.07,edge);const cut=(o.open||[]).slice().sort((p,q)=>p[0]-q[0]);let u=-h;for(const[p,q]of[...cut,[h,h]]){if(p-u>.4)rail(s,u,p,dp-.04,1);u=q}
  for(let u=-h+1.6;u<h-1;u+=3.2)bx(s,u-.07,u+.07,-.325,-.30,dp*.55-.07,dp*.55+.07,K('#d8d4c8'),0,1.6);
  if(o.post){const k=Math.max(1,Math.round(s.L/8.2));for(let i=0;i<=k;i++){const u=lerp(-h+.5,h-.5,i/k),x=s.x+s.rx*u+s.ox*(dp-.22),n=s.n+s.rn*u+s.on*(dp-.22),g=hP(x,n)-y;if((o.skip||[]).some(([p,q])=>u>p&&u<q)||bldTop(x,n)>-90)continue;bx(s,u-.13,u+.13,g-.3,-.3,dp-.35,dp-.09,pst);bx(s,u-.17,u+.17,g-.3,g+.12,dp-.39,dp-.05,edge);PLOB.push([x,n,.22,0,1])}}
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
 /* The arcade goes right through the podium. Keep the soffit above the
    shop heads all the way up the two metre rise to the western door. */
 if(OUT_PASS){
  const {north,south,east,west}=OUT_PASS;
  const light=K('#f9efdb'),soffit=K('#b5b4ae'),lip=K('#696763');
  const bay=(n,t)=>n[0].map((x,i)=>lerp(x,n[1][i],t));
  const p=(t,e,dh=0)=>{
   const a=bay(north,t),b=bay(south,t);
   return[lerp(a[0],b[0],e),17.38-1.60*t+dh,-lerp(a[1],b[1],e)];
  };
  const strip=(t0,t1,e0,e1,c,h=0,em=0)=>face(p(t0,e0,h),p(t1,e0,h),p(t1,e1,h),p(t0,e1,h),[0,-1,0],c,em);
  strip(0,1,0,1,soffit);
  for(let j=0;j<22;j++){
   const t=(j+.5)/22;
   strip(t-.00028,t+.00028,0,1,lip,-.024);
   for(const e of[.178,.822]){
    strip(t-.0021,t+.0021,e-.016,e+.016,edge,-.034);
    strip(t-.0016,t+.0016,e-.012,e+.012,light,-.046,2.25);
   }
  }
  for(const e of[.131,.869])strip(0,1,e-.004,e+.004,lip,-.025);
  const letters=rowCell([T('LONDON DESIGNER OUTLET','jostb','#f8f7f4',{ls:.04})],92,3);
  for(const ends of[east,west]){
   const g=fr_(...ends),hi=ends===east,h=g.L/2-.49,W=g.L*.794,H=W/letters[4];
   const y=hi?16.16:17.96;
   if(!hi)bx(g,-h-.53,h+.53,y-.7,y+.7,0,.5,K('#444648'),1);
   const d=hi?.543:.52;
   dfront(g,.04,y-.05,W,H,d+.007,letters,[.014,.014,.014],.05);
   dfront(g,0,y,W,H,d+.06,letters,[.89,.87,.82],.44);
   dfront(g,-.008,y+.017,W*.994,H*.91,d+.083,letters,[.026,.025,.024],.01);
   g.y=hi?17.52:18.68;rail(g,-h,h,.385,0);
   if(hi){
    const promotion=rowCell([T('AFRIKANA      •      TGI FRIDAYS      •      AND MANY MORE','serif','#ffffff',{ls:.04})],49,5);
    // The photograph at the Boulevard entrance shows a lime Clarks
    // campaign on the left. The November guide puts its actual entrance
    // at Unit 90 on the west side. The lettering here is our own.
    const u=-h-3.35,X=g.x+g.rx*u,N=g.n+g.rn*u;
    const poster={...g,x:X,n:N,y:hP(X+g.ox*.68,N+g.on*.68)};
    const notice=cell(304,244,(c,w,h)=>{
     c.fillStyle='#c4d629';c.fillRect(0,0,w,h);
     c.lineWidth=5;c.strokeStyle='#d8e74a';
     for(let i=0;i<6;i++){
      c.beginPath();c.ellipse(-30,202,74+i*17,155+i*14,-.30,0,7);c.stroke();
     }
     c.save();c.translate(176,107);c.rotate(-.097);
     c.fillStyle='#253576';c.fillRect(-100,-10,206,61);
     txt(c,'Clarks','brush',60,0,-37,'#163178','center',195);
     txt(c,'OUTLET','black',38,1,23,'#fbfaf7','center',189);
     txt(c,'LEVEL 1    UNIT 90','montb',14,0,83,'#20305e');
     c.restore();
    });
    bx(poster,-2.32,2.32,-.25,3.87,.025,.17,edge);
    dfront(poster,0,1.924,4.53,3.70,.184,notice,[1,1,1],.02);
    rail(g,h+.965,h+7.04,.448,0);
    bx(g,-h,h,.18,.82,.19,.24,K('#115262'));
    const steel=K('#abb1b0');
    for(let k=0;k<=6;k++){
     const u=lerp(-h,h,k/6);
     bx(g,u-.025,u+.025,-.33,1.12,.416,.472,edge);
     for(const y of [.27,.9])bx(g,u-.060,u+.060,y-.036,y+.036,.466,.492,steel);
    }
    dfront(g,0,.494,W,.31,.25,promotion,[1,1,1],.12);
   }
  }
 }
 for(const s of placed)if(s.lv)s.y=OUT_Y[s.lv]},'stair');
unit(-285,95,()=>{const edge=K('#2a2d30');
 // Churros Buenos, unit 3: a kiosk on the west walkway
 for(const[nm,kn]of[['Churros Buenos',33.6],['Phone Outlet',55.5]]){const s={x:-343.2,n:kn,ox:1,on:0,rx:0,rn:1,y:hP(-342,kn)},A=art(nm),c=K(A.b.bg),dk=K('#3a2218');bx(s,-1.5,1.5,-.4,1.02,-2.2,0,dk);bx(s,-1.62,1.62,1.02,1.08,-2.3,.22,K('#c9b591'));for(const u of[-1.46,1.40])for(const d of[-2.16,-.06])bx(s,u,u+.06,1.08,2.35,d,d+.06,edge);bx(s,-1.6,1.6,2.35,2.95,-2.3,.1,c,0,.9);bx(s,-1.4,1.4,1.08,2.35,-2.14,-2.08,K('#7a5a3c'),.12);dfront(s,0,2.65,Math.min(2.8,.40*A.w[4]),Math.min(.40,2.8/A.w[4]),.115,A.w,[1,1,1],.8);PLOB.push([-344.2,kn,1.7],[-344.2,kn-1,1.4],[-344.2,kn+1,1.4]);if(nm==='Phone Outlet')for(const k of[-.75,.75])dfront(s,k,1.62,1.3,.6,.03,DRESS.phone(),[.8,.8,.8],.6)}
 // the centre's store directory: names, unit numbers and headings as printed in its November 2026 guide
 {const G=[['FASHION',[[77,'BOSS'],[82,'CALVIN KLEIN'],[62,'FRENCH CONNECTION'],['68-70','GAP'],[58,'GUESS'],[75,'LEVI’S®'],[27,'M&S OUTLET'],['50A','MOSS'],[12,'NEW ERA'],[9,'POLICE'],[92,'SKOPES'],[84,'SUPERDRY'],[87,'THE LABEL YARD'],[79,'TOMMY HILFIGER']]],['FOOTWEAR',[[64,'CARVELA'],[90,'CLARKS OUTLET'],[15,'CONVERSE'],[13,'CROCS'],[73,'DUNE LONDON'],[72,'KURT GEIGER'],[7,'SKECHERS'],[41,'VANS']]],['GIFTS & ACCESSORIES',[[61,'BEAUTY OUTLET'],[56,'CHAPELLE'],[51,'HOLLAND & BARRETT'],[74,'KATE SPADE'],[91,'LINDT'],[55,'LOVISA'],[78,'RITUALS'],[11,'SUNGLASS HUT'],[54,'THE BODY SHOP'],[63,'THE COSMETICS COMPANY STORE'],[57,'THE FRAGRANCE SHOP']]],['HOMEWARE',[[88,'LE CREUSET'],[52,'PROCOOK'],[86,'VILLEROY & BOCH']]],['KIOSKS',[[3,'CHURROS BUENOS'],[2,'PHONE OUTLET']]],
   ['OUTDOORS & SPORTS',[[37,'ADIDAS OUTLET'],[6,'ASICS'],['5B','COLUMBIA'],[14,'NEW BALANCE'],[42,'NIKE FACTORY STORE'],['65-66','NIKE FACTORY STORE'],[10,'PUMA'],[16,'TIMBERLAND'],[39,'THE NORTH FACE'],[53,'TRESPASS']]],['RESTAURANTS & CAFÉS',[['50B','AMORINO'],[105,'AFRIKANA'],[23,'BEIRUT WONDERS'],[96,'BIG MOE’S'],[20,'CHABOBA'],[49,'COSTA'],[18,'DUMDUMS'],[100,'FRANKIE & BENNY’S'],[95,'JRC GLOBAL BUFFET'],[97,'LAS IGUANAS'],['5A','MOWCHI'],[101,'NANDO’S'],[17,'OPA! GREEK BAKERY'],[99,'PIZZA EXPRESS'],[46,'PRET A MANGER'],[26,'SUBWAY'],[22,'TANDOORI FUSION'],[1,'TGI FRIDAYS'],[104,'WAGAMAMA'],[24,'WENZEL’S THE BAKERS'],[21,'YOU ME SUSHI'],[102,'ZIZZI']]],['SERVICES/GENERAL',[[89,'GUEST SERVICES'],[25,'HAIR FOCUS'],[19,'WEMBLEY BEAUTY CLINIC']]],['TECHNOLOGY',[['26A','SONY CENTRE']]],['CINEMA',[[107,'CINEWORLD']]]],
   L1=new Set(['12','9','11']),col=n=>{const v=parseInt(n);return n==='50A'||n==='50B'||v>=46&&v<=94?'#35ad81':v>=107?'#a81650':v>=95?'#4b72b0':'#ff7a45'};
  const DIR=cell(520,900,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);txt(g,'STORE DIRECTORY','osw',44,w/2,42,'#141414');box(g,20,42,60,3,'#141414');box(g,w-80,42,60,3,'#141414');let x=24,y=88;const lh=13.6;for(const[t,L]of G){if(y+lh*(L.length+1.6)>h-96&&x<200){x=w/2+8;y=88}txt(g,t,'osw',16,x,y,'#141414','left');y+=lh+3;for(const[n,m]of L){rr(g,x,y-6,34,12,6,col(String(n)));txt(g,String(n),'hel',9.5,x+17,y+.5,'#fff');txt(g,m,'jostb',11.5,x+40,y+.5,'#222','left',196);y+=lh}y+=9}box(g,0,h-84,w,84,'#141414');txt(g,'LONDON','jostb',22,w/2-90,h-62,'#fff','left');txt(g,'DESIGNER','jostb',22,w/2-90,h-42,'#fff','left');txt(g,'OUTLET','jostb',22,w/2-90,h-22,'#fff','left');txt(g,'WEMBLEY PARK','jostb',14,w/2+30,h-22,'#fff','left')});
  for(const[x,n,a]of[[-229,101.6,0],[-342,100.8,0],[-338,64.5,1.571]]){if(!free(x,n,.8))continue;const c=Math.cos(a),q=Math.sin(a),s={x,n,ox:c,on:q,rx:-q,rn:c,y:hP(x,n)};bx(s,-.62,.62,-.2,2.52,-.11,.11,K('#141414'));bx(s,-.70,.70,-.2,.06,-.2,.2,K('#5a5d5f'));dfront(s,0,1.40,1.16,2.0,.116,DIR,[1,1,1],.4);const b_={...s,ox:-c,on:-q,rx:q,rn:-c};dfront(b_,0,1.40,1.16,2.0,.116,DIR,[1,1,1],.4);PLOB.push([x-q*.35,n+c*.35,.34],[x+q*.35,n-c*.35,.34])}}});
/* on the terrace (p141, 8 April 2026): Haute Dolci's pink parasol and pink arch, Five Guys' red barriers */
unit(-92,236,()=>{const s=FXs('Haute Dolci'),PK=K('#b52a66'),pst=K('#d9dadb');s.y=onDeck(s.x+s.ox*4,s.n+s.on*4);const at=(u,d)=>[s.x+s.rx*u+s.ox*d,s.n+s.rn*u+s.on*d],W=2.3;
 {const u=1.6,d=4.6,g=onDeck(...at(u,d))-s.y,T_=P3(s,u,g+3.15,d),c=(a,b)=>P3(s,u+a*W,g+2.5,d+b*W);if(free(...at(u,d),.4)){for(const[a,b,e,f]of[[-1,1,1,1],[1,1,1,-1],[1,-1,-1,-1],[-1,-1,-1,1]]){const n=[(a+e)/2,(b+f)/2],N=P3(s,n[0]*.27,.96,n[1]*.27).map((v,i)=>v-[s.x,s.y,-s.n][i]);face(c(a,b),c(e,f),T_,T_,N,PK,-1);const p=c(a,b),q=c(e,f);face([p[0],p[1]-.2,p[2]],[q[0],q[1]-.2,q[2]],q,p,N,PK,-1)}bx(s,u-.03,u+.03,g,g+3.1,d-.03,d+.03,pst);bx(s,u-.4,u+.4,g,g+.08,d-.4,d+.4,K('#4a4d50'));PLOB.push([...at(u,d),.4])}}
 {const u=7.6,d=1.5,g=onDeck(...at(u,d))-s.y,HD=cell(150,76,(g,w,h)=>{g.fillStyle='#c43a75';g.beginPath();g.ellipse(w/2,h,w/2,h,0,Math.PI,0);g.fill();txt(g,'HD','didot',h*.62,w/2,h*.62,'#fff6fa')});for(const e of[-1,1])bx(s,u+e*1.05-.05,u+e*1.05+.05,g,g+2.2,d-.05,d+.05,PK);bx(s,u-1.15,u+1.15,g+2.2,g+2.32,d-.6,d+.1,PK);dfront(s,u,g+2.32+.55,2.2,1.1,d+.06,HD,[1,1,1],.4);for(const e of[-1,1])PLOB.push([...at(u+e*1.05,d),.15])}
 {const q=FXs('Five Guys'),RD=K('#c01f30'),A=rowCell([T('FIVE GUYS','black',Wt)],40,4);for(const u of[-4.2,-1.9,.4,2.7]){const d=3.6,x=q.x+q.rx*u+q.ox*d,n=q.n+q.rn*u+q.on*d;if(!free(x,n,.8))continue;q.y=onDeck(x,n);bx(q,u-1.05,u+1.05,.14,.92,d-.015,d+.015,RD);for(const e of[-1.05,1.05]){bx(q,u+e-.02,u+e+.02,0,.98,d-.02,d+.02,pst);bx(q,u+e-.16,u+e+.16,0,.03,d-.16,d+.16,pst)}dfront(q,u,.55,.95,.95/A[4],d+.02,A);for(const e of[-.7,0,.7])PLOB.push([x+q.rx*e,n+q.rn*e,.3])}}});
/* --- the big signs: BOXPARK, the outlet centre, the arena and the hotels --- */
const near=(x,n,flt=()=>1)=>{let b=null,bd=30;for(const w of WALLS){const[a,c,d,e,y0,y1]=w,L=Math.hypot(d-a,e-c);if(L<4||!flt(w))continue;const u=clamp(((x-a)*(d-a)+(n-c)*(e-c))/L/L,0,1),px=a+(d-a)*u,pn=c+(e-c)*u,q=Math.hypot(px-x,pn-n);if(q<bd){bd=q;const ox=(e-c)/L,on=-(d-a)/L;b={x:px,n:pn,ox,on,rx:-on,rn:ox,w,y:0,L}}}return b};
/* BOXPARK, from two photographs. p016 looks at the corner by the Way from the forecourt on the south side: that face has, from the corner, the chevrons (5.6 m), EAT. DRINK. PLAY., then the glazed hall under the
   name, then chevrons again. On the side towards the Way (p016, 12 November 2025, measured there): the chevrons, the glazed hall, over it the lit name between n 488 and 498.5 with letters 1.75 m high, and from n 501 to the
   corner wide white stripes, 1.05 m in every 2.03 m, leaning north, 3.6 to 6.4 m over the ground, above open kitchens in black containers with lit counters. The wall towards Fulton Road
   begins with the screen, then come the chevrons. The screen round the corner is 6.58 m wide on the Way and 7.68 m on Fulton Road, 6.95 m high, from 4.2 m over the pavement to the edge of the wall (the maker's sheet; 2023 Challenge Cup Final Boxpark Wembley Hoardings, 12 August 2023) */
unit(-29.6,480,()=>{const bk=K('#121315'),bk2=K('#1b1c1f'),wh=K('#8b9092'),jt=K('#050506'),SL=2.5,PW=5.6;
/* the stripes are cut as shapes, so they stay sharp however close you stand. s runs away from the corner in metres, h is 0 to 1 up the painted band */
const cut=(P,A,B_,C_)=>{const o=[];P.forEach((p,i)=>{const q=P[(i+1)%P.length],a=A*p[0]+B_*p[1]+C_,b=A*q[0]+B_*q[1]+C_;if(a>=0)o.push(p);if(a*b<0){const t=a/(a-b);o.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])}});return o},
 slash=(a,b,k)=>[[a-k*SL*-.2,-.2],[b-k*SL*-.2,-.2],[b-k*SL*1.2,1.2],[a-k*SL*1.2,1.2]],// k 1: rising towards the corner, -1: away from it
 STR=[...[[-1,.95],[1.6,2.75],[3.55,4.5]].map(([a,b])=>cut(slash(a,b,1),-1,0,2.85)),...[[1.95,2.85],[.95,1.55],[.05,.6],[-.85,-.35]].map(([a,b])=>cut(slash(a,b,-1),1,0,-2.95))].map(P=>cut(cut(cut(cut(P,1,0,0),-1,0,PW),0,1,0),0,-1,1)).filter(P=>P.length>2);
const mural=(c,u0,dir,h0,H,flip)=>{const N=[c.ox,0,-c.on];for(const P of STR){const Q=P.map(([s,h])=>P3(c,u0+dir*(flip?PW-s:s),h0+h*H,.175));{let w=0;for(let i=0;i<Q.length;i++){const p=P[i],q=P[(i+1)%P.length];w+=p[0]*q[1]-q[0]*p[1]}if((w>0)!==(dir*(flip?-1:1)>0))Q.reverse()}/* seen from outside the corners run anticlockwise */for(let i=1;i+1<Q.length;i++)face(Q[0],Q[i],Q[i+1],Q[i+1],N,wh)}};
const EDP=cell(200,220,(g,w,h)=>['EAT.','DRINK.','PLAY.'].forEach((t,i)=>{txt(g,t,'anton',66,6,38+i*72,'#f1f0ec','left');g.fillStyle='#f1f0ec';g.fillRect(6,69+i*72,g.measureText(t).width,5)}));
const TRD=cell(300,330,(g,w,h)=>{
 box(g,0,0,w,h,'#181719');
 txt(g,'DIRECTORY','osw',26,14,19,'#faf4e9','left');
 const stalls=['BADBIRD','SMOKY BOYS','THE ATHENIAN','THAI EXPRESS','LOVE CHURROS','JOLLOF JUNCTION','TORTILLA','HOLA GUACAMOLE','ZIA LUCIA','VIVA FALAFEL'];
 for(let i=0;i<10;i++){
  const y=48+i*18;
  box(g,14,y-11,272,1,'#82766e');txt(g,stalls[i],'jostb',14,17,y,'#ece7de','left');
  txt(g,'›','osw',13,282,y,'#d7b695','right');
 }
 for(let i=0;i<3;i++){
  const x=19+i*90;
  g.strokeStyle='#97877f';g.lineWidth=2;g.strokeRect(x,230,78,63);
  txt(g,['EAT.','DRINK.','PLAY.'][i],'anton',19,x+39,263,'#e2dcd4');
 }
 txt(g,'BOXPARK    WEMBLEY','osw',18,150,313,'#faf4e9');
});
{/* the screen: words on one side, a pattern on the other, as in the photograph, but BOXPARK's own words from its banners; under it the small plate of the company that runs it */
 /* the screen shines by day too (strength over 9: see 'shopsign'; no more than the white needs, or the glow in the lens eats the letters' edges). By night it is dimmed. To Fulton Road BOXPARK's own words, to Olympic Way a picture of our own: its chevrons in strong colours, the arch, a crowd */
 let PIC=null;const led=(c,a,b,y0,y1,e)=>{const w=b-a,A=cell(e?394:460,417,(g,W,H)=>{if(!e){box(g,0,0,W,H,'#060607');g.font=FN.montb.replace('$',66);g.fillStyle='#fff';g.textBaseline='middle';['BOXPARK','WEMBLEY','STREET','FOOD,','BARS &','EVENTS'].forEach((t,i)=>g.fillText(t,W*.07,H*(.115+i*.156)));return}
   const q=g.createLinearGradient(0,0,0,H);['#1f1444','#4d1d5f','#852b52','#9d5331'].forEach((k,i)=>q.addColorStop(i/3,k));box(g,0,0,W,H,q);
   ['#3396a5','#c0a63e','#bc4673'].forEach((k,i)=>{g.fillStyle=k;for(const s of[0,1]){g.beginPath();const x=i*36-20;for(const[u,v]of[[x,0],[x+22,0],[x+112,H/2],[x+22,H],[x,H],[x+90,H/2]])g.lineTo(s?W-u:u,v);g.fill()}});
   g.strokeStyle='#ffffff';g.lineCap='round';const P=(t,r)=>[W/2-Math.cos(t)*W*(.40+r),H*.80-Math.sin(t)*H*(.58+r)],L=(a,b,w)=>{g.lineWidth=w;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke()};for(let i=0;i<40;i++){const t=i*Math.PI/40,u=t+Math.PI/40;for(const r of[0,.035])L(P(t,r),P(u,r),3.5);L(P(t,i%2*.035),P(u,.035-i%2*.035),1.6)}
   g.fillStyle=g.strokeStyle='#14061f';for(let j=0;j<3;j++)for(let i=0;i<13;i++){const x=(i+j*.5)*W/12,y=H*(.80+j*.07)+hash(i*7+j)*16,r=12+j*2;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillRect(x-r*1.5,y+r*1.1,r*3,H);if(hash(i*3+j*11)>.55)for(const s of[-1,1])L([x+s*r*1.2,y+r*1.6],[x+s*r*1.7,y-r*2.2],r*.62)}});
  if(e)PIC=A;bx(c,a,b,y0,y1+.03,0,.30,K('#0c0d0e'));dfront(c,(a+b)/2,(y0+y1)/2,w-.06,y1-y0-.06,.305,A,[1,1,1],e?9.33:9.62);dfront(c,a+w*(e?.5:.62),y0-.24,1.05,.36,.24,PLA,[1,1,1],.1)},PLA=cell(150,52,(g,w,h)=>{g.fillStyle='#f3f3f0';g.fillRect(0,0,w,h);txt(g,'openmedia','helr',27,w/2,h*.52,'#17181a','center',w-14)});
 const at_=(x,n,h)=>near(x,n,w=>w[4]<4&&w[5]>8&&(h?Math.abs(w[1]-w[3])<3:Math.abs(w[0]-w[2])<3));
for(const[f,k]of[[at_(-29.6,480,0),'E'],[at_(-40,461,1),'S'],[at_(-40,528,1),'N']]){// u runs to the reader's right on each face
  const c={...f};c.x=f.w[0];c.n=f.w[1];if((f.w[2]-f.w[0])*f.rx+(f.w[3]-f.w[1])*f.rn<0){c.x=f.w[2];c.n=f.w[3]}const L=f.L;c.y=Math.min(hP(c.x+c.ox,c.n+c.on),hP(c.x+c.rx*L+c.ox,c.n+c.rn*L+c.on));const top=f.w[5]-c.y,foot=5.5-c.y,HB=3.8;
  // the glazed stretch: from, to
  /* main opening 20.6 m; to Fulton Road glass from 13.5 to 31.7 m, taken through the vanishing point of the wall from the screen's known 7.68 m (destinationwembley.com, looked at only) */const G=k==='E'?[18.4,39]:k==='S'?[L-22.2,L-9.7]:[13.5,31.7],runs=G?[[0,G[0]],[G[1],L]]:[[0,L]],KI=k==='E'?[[40.4,45.1],[46.4,51.1]]:[];
  for(const[a,b]of runs){bx(c,a,b,-.8,top+.02,0,.16,bk);bx(c,a,b,foot,foot+.07,.16,.23,K('#2a2b2e'));bx(c,a,b,-.8,.10,.16,.22,jt);const n=Math.round((b-a)/.3);for(let i=0;i<n;i++){const u=a+(i+.25)*(b-a)/n;if(KI.some(q=>u>q[0]-.35&&u<q[1]+.2))continue;upright(c,u+.075,.10,foot,.15,.16,.215,bk2)}}
  for(const[a,b]of runs){const n=Math.max(1,Math.round((b-a)/3.2));for(let i=0;i<=n;i++){const u=clamp(a+i*(b-a)/n,a+.02,b-.02);bx(c,u-.012,u+.012,foot+.07,top,.155,.166,jt)}bx(c,a,b,top-1.24,top-1.22,.155,.166,jt)}
  const m0=foot+.12;if(k==='E'){mural(c,0,1,m0,HB);mural(c,PW,1,m0,HB,1);mural(c,2*PW,1,m0,HB);led(c,L-6.58,L,foot,top,1);
   const N=[c.ox,0,-c.on],h0=m0,h1=m0+HB,lo=39.3,hi=L-6.6;for(let i=-1;i<14;i++){const b0=40.2+i*2.03;let Q=[[b0,h0],[b0+1.05,h0],[b0+3.45,h1],[b0+2.40,h1]];Q=cut(cut(Q,1,0,-lo),-1,0,hi);if(Q.length<3)continue;Q=Q.map(p=>P3(c,p[0],p[1],.175));for(let j=1;j+1<Q.length;j+=2)face(Q[0],Q[j],Q[j+1],Q[Math.min(j+2,Q.length-1)],N,wh)}
   for(const[i,[a,e]]of KI.entries()){const W=e-a,mid=(a+e)/2,q={...c};q.x=c.x+c.rx*mid;q.n=c.n+c.rn*mid;q.y=hP(q.x+c.ox,q.n+c.on);const w=W/2,al=K('#2f3033');
    // a counter to hip height, the open hatch, the container's frame, a dark awning with the light under it
    Object.assign(q,{nm:'BOXPARK kitchen '+i,ty:'stall',ty2:'fast_food',W,b:{bg:i?'#b3261e':'#c79a2e'},du0:9,dw:0,g0:-w,g1:w,Hg:2.25,Ht:2.4,riser:.98,few:1,sd:.4+i*.3});glass(q,-w+.05,w-.05,.98,2.22,.24);
    bx(q,-w,w,-.6,.94,.1,.42,i?K('#7d1f1b'):K('#d0a02c'));if(!i)bx(q,-w+.1,w-.1,.05,.62,.42,.5,K('#2c4d20'));bx(q,-w-.02,w+.02,.94,.99,.1,.52,al);for(const u of[-w-.2,w])bx(q,u,u+.2,-.6,2.9,.1,.46,bk);bx(q,-w-.2,w+.2,2.24,2.9,.1,.46,bk);for(let u=-w;u<w;u+=.3)bx(q,u,u+.14,2.32,2.86,.46,.5,bk2);bx(q,-w+.2,w-.2,2.2,2.235,.3,.42,K('#fff3dc'),2.2);
    slope(q,-w-.1,w+.1,2.74,.5,2.2,1.75,K('#1a1b1e'),-1);slope({...q},-w-.1,w+.1,2.2,1.752,2.06,1.755,K('#222327'));{const F=rowCell([T(i?'04   FUNKY CHIPS':'03   JUNGLE BERRY','anton','#f1f0ec',{ls:.04})],48,4);dfront(q,0,2.13,.15*F[4],.15,1.765,F,[1,1,1],3)}
    PLP.push([q.x+c.ox*2.6,q.n+c.on*2.6]);spill(q,W);for(let u=-w;u<=w;u+=.7)PLOB.push([q.x+c.rx*u+c.ox*.3,q.n+c.rn*u+c.on*.3,.35])}
   // black benches and tables between the hall and the Way
   {const q={...c,y:0};for(const[x,n]of[[-27.3,498.4],[-27.3,500.9],[-27.3,503.4],[-25.0,499.4],[-25.0,501.9]]){if(!free(x,n,.8)||MASTS.some(m=>Math.hypot(m[0]-x,m[1]-n)<1.5)||TREES.some(t=>Math.hypot(t[0]-x,t[1]-n)<1.5))continue;const u=(x-c.x)*c.rx+(n-c.n)*c.rn,d=(x-c.x)*c.ox+(n-c.n)*c.on;picnicSet(q,u,d,hP(x,n),K('#1d1e20'))}}}else if(k==='N'){led(c,0,7.68,foot,top,0);mural(c,7.85,1,m0,HB);mural(c,32,1,m0,HB)}else if(k==='S'){mural(c,L,-1,m0,HB);dfront(c,L-8.3,m0+HB*.5,2.35,2.6,.176,EDP,[1,1,1],.5);mural(c,L-23.4-PW,1,m0,HB)}
  if(G){const W=G[1]-G[0],mid=(G[0]+G[1])/2,g_={...c};g_.x=c.x+c.rx*mid;g_.n=c.n+c.rn*mid;g_.y=hP(g_.x+c.ox,g_.n+c.on);const y1=f.w[5]-g_.y,Hg=y1-3.6;
   bx(c,G[0],G[1],top-3.6,top+.02,0,.3,bk);const E=k!=='S',O=k==='E',NM=E?once('bxl',()=>cell(760,140,(g,w,h)=>{g.save();g.font=FN.osw.replace('$',100);g.textBaseline='alphabetic';g.textAlign='left';g.fillStyle='#f4f7f2';const m=g.measureText('BOXPARK');g.translate(6,h-6);g.scale((w-12)/m.width,(h-12)/m.actualBoundingBoxAscent);g.fillText('BOXPARK',0,0);g.restore()})):art('BOXPARK').w,SW=E?12.88:2.35*NM[4],SH=E?2.42:2.35,su=O?493.2-c.n:k==='N'?22:G[0]+W*.5;for(let i=0;i<5;i++){const t=(i===4?1:.42)*(k==='N'?.62:1);dfront(c,su,top-1.8,SW,SH,(O?.385:.32)+i*.03,NM,[t,t,t],i===4&&k!=='N'?(O?9.47:2.6):.1)}
   if(O){
    // Six bays of seven panels. The last 40 px at the right of the 1000 px
    // East End photograph are masked by a pole and banner. The diamond
    // screen has its own light response behind the dark steel bars.
    g_.glassProfile=-3;g_.spandrel=[-W/2,W/2,Hg+.086,y1-.063,.321,-4];
    if(!DRY){
     for(let i=0;i<=42;i++)
      upright(g_,W*(i/42-.5),Hg+.07,y1-.05,i%7?.078:.164,.298,.366,bk);
     for(const y of[Hg+.41,Hg+1.07,Hg+2.23])
      bx(g_,-W/2,W/2,y,y+.093,.30,.374,bk);
     bx(g_,-W/2,W/2,Hg+.004,Hg+.125,.30,.383,bk2);
     bx(g_,-W/2,W/2,y1-.075,y1+.028,.26,.395,bk2);
    }
   }
   // glazed food hall front under the name, warm inside, with the traders' names by the doors
   Object.assign(g_,{nm:'BOXPARK hall'+(O?'':k==='S'?' south':' north'),ty:'hall',ty2:'hall',W,b:{bg:'#141414'},du0:O?su-mid:0,dw:3,...(k==='N'?{few:0}:{})/* nobody drawn behind the side front: the hall's people stand behind the main one */});glass(g_,-W/2,W/2,.1,Hg,.2);bx(g_,-W/2,W/2,-.8,.12,0,.34,bk);const nm=Math.round(W/2);for(let i=0;i<=nm;i++){const u=-W/2+i*W/nm;bx(g_,u-.05,u+.05,O?3.28:0,Hg,.18,i%3?.32:.42,bk2)}for(const h of O?[Hg-.03]:[2.45,Hg-.03])bx(g_,-W/2,W/2,h-.05,h+.05,.18,.34,bk2);
   /* every door, poster and picture box in a pane of its own, never behind a post. Opening times beside two of the doors: boxpark.co.uk, 25 December 2026, the usual week */
   const pane=u=>-W/2+(Math.floor((u+W/2)*nm/W)+.5)*W/nm,H_=hours('BOXPARK',0,0);
   if(!O)[-1,3].map(pane).forEach((u,i)=>{for(const e of[-.13,.13])bx(g_,u+e-.02,u+e+.02,.8,1.6,.4,.44,K('#c9ccce'));dfront(g_,u+.58,1.5,.62,.62/H_[4],.215,H_,[1,1,1],.35)});
   for(const u of k==='S'?[-4]:[])dfront(g_,pane(u),1.35,1.35,1.49,.21,TRD,[1,1,1],.35);
   /* The balcony and black fascia, illuminated posters either side of the doors (tagvenue and Wembley Park photographs). */
   if(k==='N'){const bk_=K('#0f1012');dfront(g_,0,2.62,3.0,.42,.45,cell(330,46,(g,w,h)=>txt(g,'NORTH END','osw',44,w/2,h*.54,'#f2f2ef','center',w-6)),[1,1,1],.6);bx(g_,-W/2,W/2,3.02,3.12,.18,.36,bk2);for(const u of[-W/2+.95,W/2-.95]){bx(g_,u-.85,u+.85,.1,2.95,.2,.3,bk_);dfront(g_,u,1.5,1.35,1.49,.305,EDP,[.9,.9,.9],.1)}}
   if(O){bx(g_,-W/2,W/2,2.72,3.3,.18,.5,bk);for(const h of[3.42,4.42])bx(g_,-W/2,W/2,h,h+(h>4?.06:.03),.44,.49,bk2);if(!DRY)for(let i=0;i<=130;i++){
     const post=i%10===0;
     upright(g_,-W/2+i*W/130,3.3,4.42,post?.044:.019,.438,post?.506:.47,bk2);
    }
    bx(g_,-W/2,W/2,Hg-1.34,Hg-1.25,.18,.355,bk2);
    // Above the centre pair, below the gallery beam. The East End
    // photograph on wembleypark.com puts the glass doors across 57% of
    // the 20.6 m frontage. Both the upper name and the illuminated head
    // refer to the same axis, 2.7 m to the right of the room's origin.
    const axis=su-mid,pull=K('#b0a49a'),strip=K('#624d40'),casing=K('#27262a');
    const jamb=(x,w,h=2.72,p=.339)=>upright(g_,x,.12,h,w,.183,p,casing);
    for(const e of[-1,1]){
     const at=u=>axis+e*u;
     const a=at(5.77),b=e<0?-W/2:11.37;
     // Return panels close off the dining tables from the street,
     // stopping short of the first kitchen on the Fulton Road side.
     bx(g_,Math.min(a,b),Math.max(a,b),.10,2.72,.170,.304,bk);
     for(const u of[5.88,6.18,7.54])upright(g_,at(u),.12,2.72,.023,.298,.315,jt);
     if(e<0)for(let u=9.8;at(u)>b;u+=.314)
      upright(g_,at(u),.12,2.72,.156,.297,.321,bk2);
     const dir=at(6.88),lamp=at(e<0?8.93:8.02);
     dfront(g_,dir,1.375,1.02,1.31,.322,TRD,[.91,.91,.89],.3);
     dfront(g_,at(6.015),1.68,.277,.277/H_[4],.325,H_,[1,1,1],.48);
     bx(g_,lamp-.591,lamp+.591,.52,2.335,.25,.355,jt);
     if(e<0){
      const q=(PIC[2]-PIC[0])*.17;
      dfront(g_,lamp,1.428,1.054,1.67,.365,[PIC[0]+q,PIC[1],PIC[2]-q,PIC[3]],[1,1,1],9.3);
     }else{
      bx(g_,lamp-.523,lamp+.523,.59,2.266,.346,.38,K('#e4d4cf'),1.45);
      dfront(g_,lamp,1.93,.856,.168,.394,NM,[.008,.008,.009],.2);
      dfront(g_,lamp,1.234,.85,.94,.394,EDP,[.008,.008,.009],.2);
     }
     // Fixed sidelights between the automatic doors and each pair of
     // swung leaves. The black flanks return into the opening.
     jamb(at(5.63),.29,2.72,.411);
     jamb(at(5.33),.095);
     jamb(at(3.16),.567,2.72,.353);
     jamb(at(1.495),.137);
     jamb(at(1.076),.081,2.248,.295);
     const x=at(4.386);
     jamb(x,.087,2.248,.294);
     for(const s of[-1,1]){
      const m=x+s*.126;
      upright(g_,m,.789,1.348,.038,.384,.429,pull);
      for(const h of[.789,1.316])
       bx(g_,m-.022,m+.022,h,h+.032,.193,.431,pull);
     }
     const side=at(2.193);
     dfront(g_,side,1.42,.571,.571/H_[4],.214,H_,[1,1,1],.4);
     for(const s of[-1,1])upright(g_,at(3.16+s*.238),.13,2.244,.016,.349,.362,strip);
    }
    jamb(axis,.054,2.248,.283);
    // Bronze nosings pick up the entrance downlights, at the existing
    // thresholds. These sit within the projection of the door pulls.
    for(const x of [axis-4.386,axis,axis+4.386]){
     const a=x-.901,b=x+.901;
     face(P3(g_,a,.061,.351),P3(g_,b,.061,.351),P3(g_,b,.112,.351),P3(g_,a,.112,.351),
      [g_.ox,0,-g_.on],K('#bc8354'),.34);
    }
    bx(g_,axis-5.51,axis+5.51,2.248,2.36,.182,.321,bk2);
    bx(g_,axis-5.65,axis+5.65,2.638,2.72,.196,.346,bk2);
    bx(g_,axis-1.465,axis+1.465,2.208,2.688,.22,.387,jt);
    bx(g_,axis-1.13,axis+1.13,2.674,2.711,.324,.405,K('#ffe2b0'),.98);
    dfront(g_,axis,2.454,1.831,.392,.407,cell(300,57,(g,w,h)=>{
     g.font=FN.osw.replace('$',54);g.textBaseline='alphabetic';g.textAlign='left';g.fillStyle='#fff7e5';
     const m=g.measureText('EAST END');
     g.translate(5,h-5);g.scale((w-10)/m.width,(h-10)/m.actualBoundingBoxAscent);
     g.fillText('EAST END',0,0);
    }),[1,1,1],10.12);
   }
   bx(g_,-W/2,W/2,Hg,Hg+.06,.3,1.5,bk);
   for(const u of O?[-9,-4,7]:[0])PLP.push([g_.x+c.rx*u+c.ox*3,g_.n+c.rn*u+c.on*3])}
  // steel doors for staff and deliveries: a joint all round, a bar, a kick plate, a small lamp over them
  for(const u of k==='E'?[44.5,58.5]:k==='S'?[L-3.2]:[2.2,40])for(const e of k==='S'?[0]:[-.52,.52]){bx(c,u+e-.5,u+e+.5,.06,2.2,.17,.235,bk);for(const q of[-.5,.5])bx(c,u+e+q-.012,u+e+q+.012,.06,2.2,.23,.242,jt);bx(c,u+e-.36,u+e+.36,.98,1.02,.235,.29,K('#8d9294'));bx(c,u+e-.46,u+e+.46,.08,.30,.235,.24,K('#6f7476'));if(e>=0)bx(c,u-.16,u+.16,2.42,2.5,.2,.34,K('#26282b'),0,.8)}
  // light rail round the parapet, held off the wall on short arms
  for(let i=0;i<=L/3.5;i++){const u=Math.min(i*3.5,L-.06);bx(c,u,u+.05,top-.05,top+.72,.30,.35,bk2);bx(c,u,u+.05,top-.05,top,.0,.35,bk2)}bx(c,0,L,top+.70,top+.76,.28,.36,bk2);bx(c,.05,L-.05,top+.655,top+.70,.30,.34,lampK,2.4,2.4)}}});
/* the hot dog stand (p016, 12 November 2025): a black six metre container on the east side, its long side with the shutter towards the Way, a door and a white panel in the end towards Fulton Road, the board on the roof. Its place through the camera of 2a (12 November 2025) */
unit(-6.7,515.6,()=>{const f={x:-7.92,n:515.6,ox:-1,on:0,rx:0,rn:-1},bk=K('#191a1c'),b2=K('#232427'),gr=K('#34363a'),D=2.44,h=3.03,H=2.6;f.y=Math.min(hP(-7.9,512.8),hP(-7.9,518.4),hP(-5.5,515.6));bx(f,-h,h,.12,H,-D,0,bk);bx(f,-h,h,-.3,.12,-D+.1,-.1,K('#0c0c0d'));
 for(const u of[-h,h-.14])for(const d of[-D,-.12])bx(f,u-.01,u+.15,.0,H+.02,d-.01,d+.13,b2);bx(f,-h,h,H-.36,H,.0,.02,b2);for(let u=-h+.2;u<h-.2;u+=.28)bx(f,u,u+.13,H-.34,H-.04,.02,.045,gr);for(let i=0;i<20;i++){const y=.2+i*.1;slope(f,-h+.2,h-.2,y+.05,.012,y,.03,gr);slope(f,-h+.2,h-.2,y+.1,.03,y+.05,.012,b2)}
 {const e={...f,x:-7.92+D/2,n:515.6+h,ox:0,on:1,rx:-1,rn:0};bx(e,.42,1.08,.1,H-.02,0,.05,K('#d9d8d3'));bx(e,.42,1.08,1.32,1.36,.05,.055,K('#6d6e6c'));bx(e,-.62,.30,.12,2.14,0,.04,b2);bx(e,-.56,.24,.18,2.08,.04,.05,K('#101113'));bx(e,.10,.16,1.0,1.14,.05,.1,K('#b9bdbf'));for(let u=-1.1;u<-.66;u+=.16)bx(e,u,u+.08,.2,H-.1,0,.03,b2)}
 const HD=cell(420,96,(g,w,h)=>{g.fillStyle='#1d1a19';g.fillRect(0,0,w,h);txt(g,'HOT DOGS','anton',h*.66,w/2,h*.63,'#eadfd2','center',w*.86);txt(g,'Gourmet','brush',h*.34,w/2,h*.2,'#d9b13a')});bx(f,-1.3,2.95,H+.06,H+1.12,-.10,-.04,b2);dfront(f,.825,H+.59,4.2,.96,-.03,HD,[1,1,1],.4);bx(f,-1.35,3.0,H+1.12,H+1.18,-.14,.1,gr);for(const u of[-1.2,.8,2.8])bx(f,u,u+.05,H,H+1.1,-.16,-.1,gr);
 SOLQ.push([-6.7,515.6-h,-6.7,515.6+h,D/2,f.y-.5,f.y+H]);PLP.push([-10.1,515.6])});
/* --- names on buildings that are not shops, and the ticket windows --- */
{const lets=(t,c,o={})=>rowCell([T(t,o.f||'jostb',c,{ls:o.ls??.04,k:o.k||.8})]),
 board=(t,x,n,h,hh,o={})=>unit(x,n,()=>{const f=near(x,n,w=>w[4]<hP(w[0],w[1])+1.2&&w[5]-hP(w[0],w[1])>h&&lineGap((w[0]+w[2])/2+(w[3]-w[1])/Math.hypot(w[2]-w[0],w[3]-w[1])*3,(w[1]+w[3])/2-(w[2]-w[0])/Math.hypot(w[2]-w[0],w[3]-w[1])*3)<14);if(!f){miss.push(t);return}f.y=hP(f.x+f.ox,f.n+f.on);const A=lets(t,o.c||'#ffffff',o),w=hh*A[4];if(w>f.L-.4)hh*=(f.L-.4)/w;const u=clamp(((x-f.w[0])*(f.w[2]-f.w[0])+(n-f.w[1])*(f.w[3]-f.w[1]))/f.L,hh*A[4]/2+.2,f.L-hh*A[4]/2-.2);f.x=f.w[0]+f.rx*u;f.n=f.w[1]+f.rn*u;const w2=hh*A[4]/2;if(o.bg)bx(f,-w2-.25,w2+.25,h-hh*.62,h+hh*.62,0,.12,K(o.bg));dfront(f,0,h,w2*2,hh,o.bg?.13:.10,A,[1,1,1],o.e??.35);placed.push({nm:t,x:f.x,n:f.n,W:w2*2,y:f.y})});
 board('Brent Civic Centre',-146,303,4.6,.75,{f:'hel',e:.5});board('Wembley Library',-112,303,3.6,.55,{f:'hel',e:.5});
 board('KINGDOM HALL',-428,-268,3.4,.34,{c:'#2b2b2c',bg:'#e4e0d6'});board("ST JOSEPH'S SOCIAL CLUB",-484,130,2.9,.40,{bg:'#23384e'});
 board('Wembley Leisure Centre',-238,488,4.2,.62,{bg:'#2b5f8e',f:'hel'});board('MICHAELA COMMUNITY SCHOOL',43,740,5.2,.8,{c:'#1c2b52',bg:'#eceae4'});board("St Christopher's School",-448,651,2.5,.34,{c:'#23315a',bg:'#eceae4',f:'didot'});
 board('Chalkhill Community Centre',208,872,3.6,.5,{f:'hel',bg:'#33566a'});board('Chalkhill Primary Care Centre',181,881,3.6,.5,{f:'hel',c:'#1a4fa0',bg:'#f2f4f6'});
 // ticket windows: a dark board, two or three lit hatches with a shelf
 const tick=(f0,t,W_,n_,dp=0,sf=0/* how far before the hatches the name board hangs */)=>unit(f0.x,f0.n,()=>{const f=f0,A=lets(t,'#ffffff');if(dp){bx(f,-W_/2,W_/2,-.4,2.45,-dp,0,K('#23272b'));bx(f,-W_/2-.1,W_/2+.1,3.05,3.13,-dp,.3,K('#17191c'));bx(f,-W_/2,W_/2,2.45,3.05,-dp,0,K('#17191c'));for(let u=-W_/2+.3;u<W_/2;u+=.6)PLOB.push([f.x+f.rx*u-f.ox*.4,f.n+f.rn*u-f.on*.4,.5])}bx(f,-W_/2,W_/2,2.45,3.05,sf,sf+.2,K('#17191c'),0,.8);dfront(f,0,2.75,Math.min(W_-.3,.40*A[4]),Math.min(.40,(W_-.3)/A[4]),sf+.21,A,[1,1,1],.9);for(let i=0;i<n_;i++){const u=(i-(n_-1)/2)*W_/n_,w=W_/n_-.5;bx(f,u-w/2-.08,u+w/2+.08,.95,2.2,0,.08,K('#c9cccd'));glass(f,u-w/2,u+w/2,1.03,2.15,.085,{W:W_,s:{ty:'office',ty2:'gift',nm:'Tickets',b:{bg:'#23272b'},du0:99,dw:1}});bx(f,u-.02,u+.02,1.05,2.12,.08,.11,K('#8f9496'));bx(f,u-w/2,u+w/2,.96,1.02,.05,.34,K('#b4b8ba'));bx(f,u-.10,u+.10,1.42,1.60,.095,.105,K('#33373a'))}});
 /* on the side walls of the entrance, left and right of the doors */for(const[x,s,t]of[[HALL[1],-1,'EAST TICKET OFFICE'],[HALL[0],1,'WEST TICKET OFFICE']])tick({x:x+s*.06,n:182.2,ox:s,on:0,rx:0,rn:s,y:ST1},t,4,2);
 // arena box office: right-hand side of the front (ovoarena.co.uk, accessibility)
 /* in a bay between two fins: nothing stands before the front (p006). Its name board lies across the edges of the two fins, or the left one hides the B */tick({x:-164.75,n:253.72,ox:1,on:0,rx:0,rn:1,y:hP(-161,253.7)},'BOX OFFICE',3.12,2,0,1.08);
 unit(-196,631,()=>{// Shell: the pole sign by the forecourt; price panels are left blank
  let x=-196,n=631;for(let k=0;k<40&&!(free(x,n,1.2)&&lineGap(x,n,true)>.9);k++){x+=.5*Math.cos(k*2.4)*(1+k*.12);n+=.5*Math.sin(k*2.4)*(1+k*.12)}const f={x,n,ox:.8,on:-.6,rx:.6,rn:.8,y:hP(x,n)},SHL=cell(150,150,(g,w)=>{g.fillStyle='#fbce07';g.beginPath();g.moveTo(w*.30,w*.90);for(let i=0;i<=16;i++){const a=Math.PI*(1.12-i*1.24/16),q=i&1?.40:.44;g.lineTo(w*(.5+Math.cos(a)*q),w*(.52-Math.sin(a)*q))}g.lineTo(w*.70,w*.90);g.closePath();g.fill();g.strokeStyle='#dd1d21';g.lineWidth=w*.045;g.stroke();for(const e of[-.30,-.15,0,.15,.30]){g.beginPath();g.moveTo(w*(.5+e*.45),w*.84);g.lineTo(w*(.5+e*1.02),w*(.20+Math.abs(e)*.42));g.stroke()}});
  for(const q of[f,{...f,ox:-f.ox,on:-f.on,rx:-f.rx,rn:-f.rn}]){if(q===f){bx(f,-.95,.95,-.2,5.2,-.16,.16,K('#f4f4f2'));bx(f,-.97,.97,3.15,3.3,-.17,.17,K('#dd1d21'));bx(f,-.97,.97,-.2,.5,-.17,.17,K('#8c9092'))}dfront(q,0,4.25,1.6,1.6,.165,SHL,[1,1,1],.8);for(let i=0;i<4;i++)bx(q,-.75,.75,.75+i*.58,1.2+i*.58,.16,.17,K(['#1f7a3c','#dd1d21','#1c1c1e','#1c1c1e'][i]))}PLOB.push([f.x+f.rx*.5,f.n+f.rn*.5,.45],[f.x-f.rx*.5,f.n-f.rn*.5,.45]);placed.push({nm:'Shell',x:f.x,n:f.n,W:2,y:f.y})});
 /* Bobby Moore Bridge: what its two screens show (10 October 2024 dark, 12 November 2025 BOXPARK and the outlet, words only), with the stair tiles in 14b_n_olympic. The adverts themselves are left out: to Olympic Way a dark picture of our own */
 unit(-23.7,730.4,()=>{for(const[S,C_,e]of[[MOOREB[0],cell(900,105,(g,w,h)=>{g.fillStyle='#07080c';g.fillRect(0,0,w,h);[['#c2303c',300],['#7b5fd0',455],['#b04a86',430],['#2f63c8',610],['#c2303c',690],['#3f8fd0',540],['#5a3fb0',360]].forEach(([k,x],i)=>{const y=h*(.3+.45*(i%3)/2),r=34+i%3*9,G=g.createRadialGradient(x,y,2,x,y,r);G.addColorStop(0,k+'c0');G.addColorStop(.6,k+'50');G.addColorStop(1,k+'00');g.fillStyle=G;g.fillRect(x-r,0,2*r,h)});g.strokeStyle='#cfd8ea';for(const d of[0,5]){g.lineWidth=1.6;g.beginPath();g.ellipse(w/2,h*1.02,250+d,h*.86+d,0,Math.PI,2*Math.PI);g.stroke()}g.lineWidth=.9;g.beginPath();for(let i=0;i<=60;i++){const a=Math.PI*(1+i/60),d=i%2*5;g.lineTo(w/2+Math.cos(a)*(250+d),h*1.02+Math.sin(a)*(h*.86+d))}g.stroke()}),9.5],
   [MOOREB[1],cell(900,90,(g,w,h)=>{g.fillStyle='#0b0c0e';g.fillRect(0,0,w,h);txt(g,'BOXPARK','montb',62,40,h*.53,'#5b6a6a','left');txt(g,'STREET FOOD,','montb',20,520,h*.36,'#5b6a6a','left');txt(g,'BARS & EVENTS','montb',20,520,h*.64,'#5b6a6a','left');['LONDON','DESIGNER','OUTLET'].forEach((t,i)=>txt(g,t,'jostb',17,770,h*(.28+i*.22),'#e8eaea','left'));g.strokeStyle='#fff';g.lineWidth=5;g.strokeRect(4,4,w-8,h-8)}),9.75]]){const p=(t,h)=>S.at(t,h,.45),n=6;for(let i=0;i<n;i++){const u=C_[2]-C_[0],a=S.t0+S.L*i/n,b=S.t0+S.L*(i+1)/n;dec(p(a,S.lo+.03),p(b,S.lo+.03),p(b,S.hi-.03),p(a,S.hi-.03),S.N,[C_[0]+u*i/n,C_[1],C_[0]+u*(i+1)/n,C_[3]],[1,1,1],e)}}});
 // The silver return, downlights and fine strip below the screen.
 // Geograph 7837500, looking back from the station forecourt.
 unit(-23.7,730.4,()=>{for(const S of MOOREB){
  const down=[0,-1,0],edge=K('#4b4d53'),trim=K('#bfc4c7'),diode=K('#e9f0f4');
  for(let j=0;j<6;j++){
   const a=S.t0+S.L*j/6,b=S.t0+S.L*(j+1)/6;
   const y=S.at(a,S.lo,0)[1],dy=(S.at(b,S.lo,0)[1]-y)/(b-a);
   const P=(u,z,h)=>{const q=S.at(u,0,z);q[1]=y+dy*(u-a)-h;return q};
   const strip=(l,r,d0,d1,h,c,e=0)=>face(P(l,d0,h),P(r,d0,h),P(r,d1,h),P(l,d1,h),down,c,e);
   strip(a,b,.07,.425,.008,trim,.11);
   strip(a,b,.07,.108,.014,edge);
   strip(a+.012,b-.012,.39,.418,.018,diode,1.45);
   const m=S.L>24?3:2;
   for(let i=0;i<m;i++){
    const t=lerp(a,b,(i+.5)/m),u=lerp(a,b,i/m);
    strip(u,u+.012,.11,.378,.015,edge);
    strip(t-.077,t+.077,.159,.313,.018,edge);
    strip(t-.052,t+.052,.184,.288,.026,diode,7.8);
   }
  }
 }});
 /* the posts in the middle of the Way: "Share with care, Pedestrian Priority", a grown-up and a child over a bicycle, a camera on top. The first stands where the photographs of 15 April and 10 October 2024 both put it; the two others
    follow from the size of their plates in one of 16 June 2023 and one of 6 March 2025, to about eight metres */
 for(const[X_,N_]of[[-21.7,696.5],[owX(558),558],[owX(485)+.3,485]])unit(X_,N_,()=>{
  const f={x:X_,n:N_,ox:0,on:1,rx:-1,rn:0,y:hP(X_,N_)},c=K('#7e8587'),bk=K('#101113'),SG=once('sharecare',()=>cell(200,195,(g,w,h)=>{g.fillStyle='#141a26';g.fillRect(0,0,w,h);txt(g,'Share with care','mont',w*.082,w*.5,h*.095,'#f2f2ee');txt(g,'Pedestrian Priority','mont',w*.082,w*.5,h*.185,'#f2f2ee');g.strokeStyle=g.fillStyle='#f2f2ee';g.lineWidth=3;g.beginPath();g.arc(w/2,h*.56,h*.30,0,7);g.stroke();ell(g,w*.47,h*.38,4,4,'#f2f2ee');ell(g,w*.57,h*.42,3,3,'#f2f2ee');g.lineWidth=4;for(const[x,y,k]of[[.47,.41,1],[.57,.45,.7]]){g.beginPath();g.moveTo(w*x,h*y);g.lineTo(w*x,h*(y+.09*k));g.lineTo(w*(x-.03),h*(y+.17*k));g.moveTo(w*x,h*(y+.09*k));g.lineTo(w*(x+.03),h*(y+.17*k));g.stroke()}g.lineWidth=3;for(const x of[.42,.58]){g.beginPath();g.arc(w*x,h*.72,h*.055,0,7);g.stroke()}g.beginPath();g.moveTo(w*.42,h*.72);g.lineTo(w*.47,h*.65);g.lineTo(w*.55,h*.65);g.lineTo(w*.58,h*.72);g.moveTo(w*.47,h*.65);g.lineTo(w*.5,h*.72);g.lineTo(w*.55,h*.65);g.stroke()}));
  /* sizes from the pillar photograph of 10 October 2024: a round post to 3.3 m, a box of four plates round it, the camera's head on top at 3.7 m */
  const cyl=(r,h0,h1,col,z=0)=>{for(let j=0;j<12;j++){const a=j*.5236,b_=a+.5236,A=[Math.sin(a),-Math.cos(a)],B_=[Math.sin(b_),-Math.cos(b_)],P=(q,h)=>[f.x+q[0]*r,f.y+h,-(f.n+q[1]*r+z)];face(P(A,h0),P(B_,h0),P(B_,h1),P(A,h1),[(A[0]+B_[0])/2,0,-(A[1]+B_[1])/2],col);face([f.x,f.y+h1,-f.n-z],P(A,h1),P(B_,h1),[f.x,f.y+h1,-f.n-z],[0,1,0],col)}};
  cyl(.088,-.2,3.28,c);cyl(.05,3.28,3.42,bk);cyl(.1,3.42,3.5,bk);for(const e of[-1,1])bx(f,e*.13-.02,e*.13+.02,3.46,3.66,-.03,.03,bk);cyl(.115,3.5,3.7,bk);
  for(const q of[f,{...f,on:-1,rx:1},{...f,ox:1,on:0,rx:0,rn:1},{...f,ox:-1,on:0,rx:0,rn:-1}]){bx(q,-.27,.27,2.47,3.02,.2,.27,K('#101a2e'));dfront(q,0,2.745,.53,.54,.275,SG,[1,1,1],.3);
   if(N_>600){/* "Off you Go": a four-sided pillar round the first post, 1.86 m high. The words are the real ones, the little map is drawn here */const w=q.ox?.25:.3,d=q.ox?.3:.25,OG=once('offyougo',()=>cell(190,590,(g,w,h)=>{g.fillStyle='#eef1f1';g.fillRect(0,0,w,h);g.fillStyle='#1b1f24';g.fillRect(0,0,w,h*.175);g.fillRect(0,h*.74,w,h);txt(g,'Off you Go','jostb',29,w-16,h*.062,'#fff','right');g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.moveTo(14,0);g.lineTo(14,h*.095);g.lineTo(w-14,h*.095);g.lineTo(w-14,h*.165);g.stroke();
     for(let i=0;i<3;i++){g.fillStyle='#dfe3e3';g.fillRect(50+i*8,h*(.118+i*.017),118-i*8,4)}
     txt(g,'Relax','jostb',15,12,h*.20,'#20262b','left');txt(g,'Art Trail','jostb',15,12,h*.375,'#20262b','left');for(let j=0;j<2;j++)for(let i=0;i<9;i++){g.fillStyle=j?'#8d979c':i<2?'#d2553f':'#8d979c';g.fillRect(12+j*88,h*(.222+i*.015),(j?72:66)-hash(i+j*9)*18,3)}['#6d8f5b','#b86f4a','#3b3f52'].forEach((k,i)=>{g.fillStyle=k;g.fillRect(12+i*57,h*.415,52,38);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(16+i*57,h*.43,20,14)});
     txt(g,'You are here','jostb',11,w-14,h*.515,'#20262b','right');g.strokeStyle='#d2553f';g.lineWidth=2.5;g.beginPath();g.moveTo(104,h*.515);g.quadraticCurveTo(30,h*.58,28,h*.725);g.moveTo(104,h*.515);g.lineTo(104,h*.67);g.moveTo(58,h*.575);g.lineTo(178,h*.575);g.moveTo(34,h*.645);g.lineTo(178,h*.645);g.moveTo(104,h*.515);g.lineTo(150,h*.555);g.stroke();g.fillStyle='#2a2e33';for(const[x,y,a,b]of[[62,.555,16,10],[44,.60,14,8],[34,.655,38,10],[70,.675,14,8]])g.fillRect(x,h*y,a,b);g.fillStyle='#7fc08a';g.fillRect(66,h*.622,14,8);g.fillRect(124,h*.652,22,10);g.fillStyle='#fff';g.beginPath();g.arc(108,h*.697,20,0,7);g.fill();g.stroke();g.fillStyle='#2a2e33';g.fillRect(98,h*.69,20,9);
     txt(g,'Wembley','jostb',22,12,h*.765,'#fff','left');txt(g,'Park','jostb',22,12,h*.80,'#fff','left');txt(g,'Continue your journey on','jostb',12,w-10,h*.885,'#fff','right');txt(g,'wembleypark.com','jostb',12,w-10,h*.91,'#fff','right')}));
    bx(q,-w,w,-.15,1.86,d-.04,d,K('#e6e9e9'));dfront(q,0,.925,w*2-.05,1.83,d+.005,OG,[1,1,1],.15);PLOB.push([f.x+q.ox*.2,f.n+q.on*.2,.2])}}PLOB.push([f.x,f.n,.16])});
 unit(-203,6.2,()=>{// Wembley Padel: a banner on the court fence
  const x=-203,n=6.2,f={x,n,ox:0,on:-1,rx:1,rn:0,y:hP(x,n)},A=lets('WEMBLEY PADEL','#ffffff');bx(f,-3,3,1.0,2.0,-.03,.03,K('#1d4a78'));dfront(f,0,1.5,Math.min(5.4,.6*A[4]),Math.min(.6,5.4/A[4]),.035,A,[1,1,1],.3);for(const u of[-2.9,2.9]){bx(f,u-.04,u+.04,-.2,2.2,-.05,.05,K('#2a2d30'));PLOB.push([x+u,n,.2])}for(let u=-2.5;u<2.8;u+=.5)PLOB.push([x+u,n,.25]);placed.push({nm:'Wembley Padel',x,n,W:6,y:f.y})})}
unit(-382,-346,()=>{// Harrow Road by the carpet shop: one solid black kiosk and a glazed pair back to back with it (as they stood in August 2024)
 const bk=K('#16181a'),al=K('#8b8f91'),gl=cell(40,40,g=>{g.fillStyle='rgba(150,170,174,.34)';g.fillRect(-2,-2,44,44)});for(const[x,n,k]of[[-386.5,-343.3,0],[-381.2,-347.1,1],[-379.8,-348.6,1]]){const f={x,n,ox:-.69,on:-.72,rx:.72,rn:-.69,y:hP(x,n)},c=k?al:bk;bx(f,-.45,.45,0,.12,-.45,.45,bk);bx(f,-.47,.47,2.12,2.38,-.47,.47,c);for(const a of[-.45,.39])for(const b of[-.45,.39])bx(f,a,a+.06,.12,2.12,b,b+.06,c);
  for(let q=0;q<4;q++){const t=q*Math.PI/2,C=Math.cos(t),S=Math.sin(t),e={...f,ox:f.ox*C-f.on*S,on:f.on*C+f.ox*S};e.rx=-e.on;e.rn=e.ox;if(k){dfront(e,0,1.12,.80,1.96,.44,gl,[1,1,1],0);bx(e,-.40,.40,1.08,1.12,.42,.45,c)}else{bx(e,-.40,.40,.12,.75,.38,.44,bk);dfront(e,0,1.42,.80,1.28,.43,gl,[.5,.5,.5],0);for(const h of[1.05,1.4,1.75])bx(e,-.40,.40,h-.015,h+.015,.41,.445,bk)}}
  bx(f,-.2,.2,.95,1.75,-.40,-.28,K('#3a3d40'));PLOB.push([x,n,.5])}});
const BRD=()=>cell(560,380,(g,w,h)=>{g.fillStyle='#17181b';g.fillRect(0,0,w,h);mk.cine&&(g.save(),g.translate(60,20),mk.cine(g,120),g.restore());txt(g,'cineworld','round',86,190,92,'#fff','left',350);/* as the west board stood on 18 October 2026; the sixth field was hidden there and stays empty */const t=['M&S Outlet','Nike',"Levi's",'Adidas','Tommy Hilfiger'];t.forEach((n,i)=>{const b=B[n],x=20+(i%3)*178,y=180+(i/3|0)*98;g.fillStyle=b.bg;g.fillRect(x,y,166,86);const a=wid(b.w,60),k=Math.min(1,146/a);g.save();g.translate(x+83-a*k/2,y+43-30*k);g.scale(k,k);row(g,b.w,0,0,60);g.restore()})});
const LDO=()=>rowCell([T('LONDON DESIGNER OUTLET','jostb','#ffffff',{ls:.08})],96,8),
 // the arena's mark: OVO cut out of a leaning tile, ARENA beside it, WEMBLEY smaller under its end (p006)
 OVO=(c,cut)=>cell(560,250,(g,w,h)=>{const A=(t,z,x,y,W)=>{g.save();g.font=FN.black.replace('$',z);g.textAlign='left';g.textBaseline='middle';g.translate(x,y);g.scale(W/g.measureText(t).width,1);g.fillText(t,0,0);g.restore()};g.fillStyle=c;pl(g,c,8,60,128,8,150,74,18,96);pl(g,c,30,170,160,150,172,196,50,244);A('OVO',84,4,122,168);A('ARENA',112,186,122,366);A('WEMBLEY',50,330,206,222);});
{const up=(x,n)=>{const f=near(x,n,w=>w[4]<9&&w[5]>20&&w[5]<27);if(f)f.y=0;return f},big=(f,y,hh,A,e=.8,d=.35,col=[1,1,1])=>{for(let i=0;i<4;i++){const t=i===3?1:.45;dfront(f,0,y,hh*A[4],hh,d+i*.03,A,col.map(c=>c*t),i===3?e:.1)}};
 for(const[x,n]of[[-300,8]])unit(x,n,()=>{const f=up(x,n);if(!f)return;const y=f.w[5]-1.35;bx(f,-9.6,9.6,y-.75,y+.75,0,.3,K('#1b1d20'));big(f,y,1.25,LDO(),.9,.32)});
 /* the Outlet's box: a board on the silver sheets and black letters standing on the edge of the roof, to the west and to the Boulevard */
 for(const[x,n,ox,on,u,l0,lw]of[[-336.9,87.7,-1,-.015,7,2,19],[-276.9,36.2,.802,-.597,41.6,29,30]])unit(x-on*u,n+ox*u,()=>{const f={x,n,ox,on,rx:-on,rn:ox,y:0},A=rowCell([T('LONDON DESIGNER OUTLET','jostb','#ffffff',{ls:.05})],96,4),h=lw/A[4],bk=K('#17191b');bx(f,u-5.8,u+5.8,27,34.5,.1,.38,bk);dfront(f,u,30.75,11.3,7.2,.4,BRD(),[1,1,1],.7);
  for(let i=0;i<4;i++)dfront(f,l0+lw/2,37.5+h/2,lw,h,-.05+i*.06,A,[.008,.008,.009],0);for(let q=l0+.5;q<l0+lw;q+=1.4)bx(f,q-.02,q+.02,37.3,37.55,.02,.06,bk)});
 /* red banners of the Outlet on the Boulevard's columns (12_olympic_way_furniture.js): its name only, the campaign of the day left out */
 for(const[,P]of BLVM)for(const[x,n,e]of P)unit(x,n,()=>{const A=once('ldored',()=>cell(120,384,(g,w,h)=>{g.fillStyle='#c0222c';g.fillRect(0,0,w,h);g.fillStyle='#d8343a';g.beginPath();g.moveTo(0,h*.20);g.lineTo(w,h*.02);g.lineTo(w,h*.34);g.lineTo(0,h*.52);g.fill();['LONDON','DESIGNER','OUTLET'].forEach((t,i)=>txt(g,t,'jostb',16,w*.25,h*(.81+i*.046),'#fff','left'));g.fillStyle='rgba(60,0,6,.35)';g.fillRect(0,0,w,5);g.fillRect(0,h-5,w,5)}));
  for(const k of[1,-1]){const f={x:x+.795*e*.62,n:n-.606*e*.62,ox:.606*k,on:.795*k,rx:-.795*k,rn:.606*k,y:hP(x,n)};dfront(f,0,5.87,.88,2.86,.012,A,[1,1,1],.5)}});
 /* the printed tower at the west end of the lane (18 October 2026): red running into violet, the words upwards */
 unit(-345.3,91.6,()=>{const y=hP(-345.3,91.6),A=cell(120,400,(g,w,h)=>{const G=g.createLinearGradient(0,0,0,h);G.addColorStop(0,'#d8484a');G.addColorStop(.45,'#a83a78');G.addColorStop(1,'#3a2480');g.fillStyle=G;g.fillRect(0,0,w,h);g.save();g.translate(w*.5,h*.52);g.rotate(-Math.PI/2);txt(g,'MORE ON EVERY FLOOR','jostb',30,0,0,'#fff','center',h*.72);g.restore()});for(const[ox,on]of[[1,0],[-1,0],[0,1],[0,-1]]){const f={x:-345.3,n:91.6,ox,on,rx:-on,rn:ox,y};bx(f,-1.2,1.2,0,7.8,1.1,1.2,K('#3a2470'));dfront(f,0,3.95,2.38,7.7,1.205,A,[1,1,1],.12)}PLOB.push([-345.3,91.6,1.5])});
 // arena: green on the gable right of the ridge, white in the recessed glass entrance, and the two side doors by the south end
 unit(-170,234,()=>{const f={x:-176.9,n:231.6,ox:1,on:0,rx:0,rn:1,y:0};big(f,28.95,2.1,OVO('#2f8f2b'),.35,.12);const e={x:-162.95,n:231.2,ox:1,on:0,rx:0,rn:1,y:0},O=OVO('#ffffff');for(const h of[9.95,9.1])bx(e,-3.2,3.2,h-.03,h+.03,-.02,.03,K('#e8e9e8'));big(e,9.4,2.55,O,.9,.05);
  const y=7.3,PV=WALLS.some(w=>w[0]===-163.6)/* true while the old pavilion stands there, whose pillar would cover the first letters */,D1=cell(330,72,(g,w,h)=>txt(g,'Door One','jostb',h*.90,w/2,h*.55,'#1d1b36','center',w-8)),SV=cell(250,80,(g,w,h)=>{txt(g,'sky','jostb',h*.72,w*.24,h*.5,'#1d1b36');txt(g,'vip','jostb',h*.66,w*.70,h*.5,'#1d1b36');g.strokeStyle='#1d1b36';g.lineWidth=5;g.strokeRect(w*.47,h*.12,w*.46,h*.76)});for(const[n,A,w]of[[212.14,D1,2.75],[215.6,SV,2.05]]){const q={x:-162.6,n:n+(PV?1.6:0),ox:1,on:0,rx:0,rn:1,y:0};bx(q,-1.56,1.56,y,y+.9,-.6,0,K('#f1f1ee'));bx(q,-1.56,1.56,y-.1,y,-.6,.1,K('#dcdbd5'));dfront(q,.05,y+.45,w,w/A[4],.03,A,[1,1,1],.3)}});
 // hotels: name at the top of the facade
 const hot=(x,n,nm,hh,dy,flt)=>unit(x,n,()=>{const f=near(x,n,flt);if(!f)return;f.y=0;const A=art(nm).w,w=hh*A[4];bx(f,-w/2+.2,w/2-.2,f.w[5]-dy-.06,f.w[5]-dy+.06,0,.72,K('#33363a'));big(f,f.w[5]-dy,hh,A,1,.74)});
 /* Novotel: the name with its tall first and last letter, white, on the falling edge of the tall wing (columns 23 to 29) and on the grey band by the north corner; a blue blade over that corner, read upwards; the bar's name
    in slim capitals on the glass (15 April 2024, 6 March 2025; places measured in the first) */
 unit(9.8,594,()=>{const nov=D.B.find(b=>b.n==='Novotel London');if(!nov)return;const f0=nov.f0??nov.b,a=[9.8,607.1],b=[11.4,542.3],L=Math.hypot(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])/L,tn=(b[1]-a[1])/L,f={x:a[0],n:a[1],ox:tn,on:-tx,rx:tx,rn:tn,y:f0},
   A=cell(760,150,(g,w,h)=>{g.fillStyle='#f6f6f3';g.textBaseline='alphabetic';g.textAlign='left';const F_='Optima,"Gill Sans","Gill Sans MT",Candara,"Trebuchet MS",sans-serif',P=[['N',150],['OVOTE',116],['L',150]];let W_=0;const m=P.map(([t,p])=>{g.font=`700 ${p}px ${F_}`;const q=g.measureText(t).width;W_+=q;return q});g.save();g.translate(6,h-10);g.scale((w-12)/W_,1.16);let x=0;P.forEach(([t,p],i)=>{g.font=`700 ${p}px ${F_}`;g.fillText(t,x,0);x+=m[i]});g.restore()}),k=A[4],N=[f.ox,0,-f.on];
  // roof letters, thick enough to read from the side
  {const u0=46.6,w=12.3,h=w/k,q=u=>37.7-(u-43.67)*.04-1.75;for(let i=0;i<4;i++){const t=i===3?1:.42,d=.30+i*.06;dec(P3(f,u0,q(u0)-h/2,d),P3(f,u0+w,q(u0+w)-h/2,d),P3(f,u0+w,q(u0+w)+h/2,d),P3(f,u0,q(u0)+h/2,d),N,A,[t,t,t],i===3?1:.1)}}
  for(let i=0;i<3;i++){const t=i===2?1:.45;dfront(f,9.04,5.76,7.55,7.55/k,.34+i*.05,A,[t,t,t],i===2?.75:.1)}
  const G=cell(900,110,(g,w,h)=>{g.fillStyle='#efeee9';g.textBaseline='alphabetic';g.textAlign='left';g.font='600 100px "DIN Condensed","Avenir Next Condensed","Oswald","Arial Narrow",sans-serif';const m=g.measureText('GOURMET BAR');g.save();g.translate(5,h-8);g.scale((w-10)/m.width,(h-16)/m.actualBoundingBoxAscent);g.fillText('GOURMET BAR',0,0);g.restore()});dfront(f,20.82,3.54,9.6,1.12,.17,G,[1,1,1],.55);
  const g={x:9.05,n:606.75,ox:0,on:1,rx:-1,rn:0,y:0};bx(g,-.46,.46,16.4,21.4,-.09,.09,K('#1c2f63'));for(const y of[17.1,20.6])bx(g,-.80,-.46,y,y+.1,-.04,.04,K('#6b6e70'));for(const q of[g,{...g,on:-1,rx:1}]){const l=4.3,e=l/k,P=(a,b)=>P3(q,b,18.9+a,.1);dec(P(-l/2,e/2),P(l/2,e/2),P(l/2,-e/2),P(-l/2,-e/2),[0,0,-q.on],A,[1,1,1],.8)}});
unit(16,634,()=>dfront({x:17.3,n:631.84,ox:-.035,on:1,rx:-1,rn:-.035,y:0},0,2.17,4,.5,.08,cell(560,70,(g,w,h)=>txt(g,'THE CHICKEN SHOP','anton',h*.8,w/2,h*.55,'#f2e21c','center',w-8)),[1,1,1],.7));
/* the board on the end wall of the student tower (Geograph 8003227, March 2025): pale blue, US and WEMBLEY in navy, the second reads upwards */
/* the same firm's white board near the top of the north end */unit(33,440,()=>dfront({x:32.2,n:438.47,ox:0,on:1,rx:-1,rn:0,y:0},0,(D.B.find(b=>b.i===542239027&&b.t>40)?.t||54)-3.6,3,3.2,.04,cell(120,128,(g,w,h)=>{g.fillStyle='#eef2f2';g.fillRect(0,0,w,h);txt(g,'US','jostb',84,w/2,h*.54,'#1d2440')}),[1,1,1],1));
unit(33,384,()=>dfront({x:30.4,n:384.75,ox:0,on:-1,rx:1,rn:0,y:0},3.3,49.8,2.8,8.9,.12,cell(150,476,(g,w,h)=>{g.fillStyle='#b3cbd3';g.fillRect(0,0,w,h);const c='#1d2440';txt(g,'US','jostb',96,w*.45,58,c);txt(g,'UNITE','jostb',28,w/2,150,'#5d7480');txt(g,'STUDENTS','jostb',28,w/2,178,'#5d7480','center',w-14);g.save();g.translate(w*.5,h*.70);g.rotate(-Math.PI/2);txt(g,'WEMBLEY','jostb',62,0,0,c,'center',262);g.restore()}),[1,1,1],.35));
hot(-190,152,'Hilton',2.6,2.4,w=>w[5]>35);hot(-207,111,'Hilton',2.6,2.4,w=>w[5]>35);
 unit(-119,740,()=>{const f=near(-119,740,w=>w[5]>30&&w[5]<36);if(f){f.y=0;const y=f.w[5]-5;bx(f,-1.1,1.1,y-3.6,y+3.6,0,.4,K('#50217a'));const A=art('Premier Inn').w,h=1.5,l=6.2;/* turned a quarter: reads upwards */const P=(a,b)=>P3(f,b,y+a,.42);dec(P(-l/2,h/2),P(l/2,h/2),P(l/2,-h/2),P(-l/2,-h/2),[f.ox,0,-f.on],A,[1,1,1],1)}});
 /* the tall purple board of the hotel at the end of Wembley Park Boulevard, reads downwards (photograph of June 2019) */
 {const b=D.B.find(q=>q.n==='Premier Inn London Wembley Stadium');if(b)unit(-307.5,-14.9,()=>{const f={x:-307.52,n:-14.95,ox:1,on:.027,rx:-.027,rn:1,y:b.f0??b.b},y=b.t-f.y-11.2,p=K('#4f2a76'),P=(a,c)=>P3(f,c,y+a,.34);bx(f,-1.65,1.65,y-8.7,y+8.7,0,.3,p);const A=art('Premier Inn').w,l=15.6,h=Math.min(2.6,l/A[4]);dec(P(l/2,-h/2),P(-l/2,-h/2),P(-l/2,h/2),P(l/2,h/2),[1,0,-.027],A,[1,1,1],.8)})}}
/* the hotel's ground floor towards Olympic Way: behind the grid of glass (09c_landmarks.js: 1.985 m by 3.06 m) stood nothing but painted panes. Now the restaurant and the bar its lettering names, six bays each up to the entrance, with uprights that stand out from the glass. Which furniture stands where inside is not known: plain rooms. Made after all the others, so that their numbers, and with them their furniture, stay as they were */
/* the name of the flats over their entrance beside Estadio Lounge, 48.3 m along the front, 1.1 m wide (Geograph 8289986, 8 April 2026) */
{const A=[-82.7,250.7],B_=[-124.2,197.5],L=Math.hypot(B_[0]-A[0],B_[1]-A[1]),tx=(B_[0]-A[0])/L,tn=(B_[1]-A[1])/L,u=48.3;unit(A[0]+tx*u,A[1]+tn*u,()=>dfront({x:A[0]+tx*u,n:A[1]+tn*u,ox:tn,on:-tx,rx:tx,rn:tn,y:0},0,11.6,1.1,.3,.10,cell(150,41,(g,w,h)=>txt(g,'Alameda','jost',h*.86,w/2,h*.54,'#e9ece9','center',w-4)),[1,1,1],.5))}
/* Bonbon Pottery, 12 Wembley Park Boulevard: still boarded in April 2026, open now (wembleypark.com, 25 December 2026). Its place, 51.3 to 61.7 m along the front, the bars, the door and the brown panel with the name over it: Geograph 8289986 (8 April 2026, CC BY-SA 2.0); full-height glass, terracotta, pale wood and yellow lamps inside: the page's own picture, looked at only */
{const A=[-82.7,250.7],B_=[-124.2,197.5],L=Math.hypot(B_[0]-A[0],B_[1]-A[1]),tx=(B_[0]-A[0])/L,tn=(B_[1]-A[1])/L,W=10.4,m=56.5,x=A[0]+tx*m,n=A[1]+tn*m;
 unit(x,n,()=>{const ox=tn,on=-tx,y=onDeck(x+ox*.9,n+on*.9),T=13.3-y,H=3.0,fr=K('#26292b'),D=-2.35,s={x,n,ox,on,rx:tx,rn:tn,y,nm:'Bonbon Pottery',ty:'houseware',ty2:'houseware',W,b:{bg:'#b5654a'},du0:D,dw:1.8,g0:-W/2,g1:W/2,Hg:T-.1,Ht:T,riser:.1,few:5,sd:.35},U=[-W/2,D-1.0,D+1.0,.55,2.45,4.0,W/2];
  for(let i=0;i<6;i++){glass(s,U[i]+.03,U[i+1]-.03,.1,H-.04,.06);if(i!==1)glass(s,U[i]+.03,U[i+1]-.03,H+.04,T-.12,.06)}
  for(const u of U)bx(s,u-.035,u+.035,-.4,T,.02,.16,fr);bx(s,-W/2,W/2,-.6,.1,0,.15,fr);bx(s,-W/2,W/2,H-.05,H+.05,.02,.16,fr);bx(s,-W/2,W/2,T-.13,T,0,.18,fr);
  bx(s,D-.02,D+.02,.1,H-.05,.05,.13,fr);for(const e of[-.12,.12])bx(s,D+e-.014,D+e+.014,.8,1.5,.14,.18,K('#b9bdbf'));
  bx(s,D-.97,D+.97,H+.05,T-.12,.04,.09,K('#3b2a28'));
  dfront(s,D,H+(T-H)*.48,1.8,.52,.095,cell(450,130,(g,w,h)=>{const P='#f28b86',N='#4a6f8c',Q='#4fd0b4',B=(x,c)=>txt(g,'B','jostb',132,x,h*.53,c),O=(x,c,d)=>{g.fillStyle=c;g.beginPath();g.arc(x,h*.30,31,0,7);g.arc(x,h*.30,11,0,7,true);g.fill();txt(g,'n','jostb',74,x,h*.70,d)};B(36,P);O(105,P,'#f6c0b4');B(172,N);O(241,Q,Q);txt(g,'pottery','jostb',47,284,h*.34,P,'left',160);txt(g,'cafe','jostb',47,284,h*.70,P,'left',120)}),[1,1,1],.8)})}
/* the chicken shop at the end of Olympic House (unit 1F Olympic Way in the food hygiene register, April 2025; its yellow name: photograph of March 2025): the four windows under the name, 1.55 m wide every 2.1 m as in 09c_landmarks.js, looked into flats with curtains */
unit(17,634,()=>{const x=17,n=631.86,y=hP(x,n+1.2),H=1.80-y,fr=K('#2b2d2f'),s={x,n,ox:-.035,on:1,rx:-1,rn:-.035,y,nm:'The Chicken Shop',ty:'fast_food',ty2:'fast_food',W:8.4,b:{bg:'#1b1c1e'},du0:-1.05,dw:1.5,g0:-4.2,g1:4.2,Hg:H,Ht:H,riser:.1,few:3,sd:.6};
 for(const u of[-3.15,-1.05,1.05,3.15]){glass(s,u-.80,u+.80,.1,H,.05);for(const e of[-.82,.82])bx(s,u+e-.03,u+e+.03,0,H+.05,.02,.12,fr);bx(s,u-.85,u+.85,0,.1,.02,.12,fr);bx(s,u-.85,u+.85,H,H+.06,.02,.12,fr)}
 for(const e of[-.1,.1])bx(s,-1.05+e-.012,-1.05+e+.012,.85,1.35,.12,.16,K('#b9bdbf'));bx(s,-1.065,-1.035,.1,H,.04,.11,fr)});
{const nov=D.B.find(b=>b.n==='Novotel London');if(nov)[['Novotel restaurant','hotel'],['Novotel bar','pub']].forEach(([nm,ty],i)=>{const a=[9.8,607.1],b=[11.4,542.3],L=Math.hypot(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])/L,tn=(b[1]-a[1])/L,CW=1.985,H=4.72,W=6*CW,m=W/2+i*W;
 unit(a[0]+tx*m,a[1]+tn*m,()=>{const fr=K('#3d4144'),s={x:a[0]+tx*m,n:a[1]+tn*m,ox:tn,on:-tx,rx:tx,rn:tn,y:nov.f0??nov.b,nm,ty,ty2:ty,W,b:{bg:'#ffffff'},du0:i?99:W*.25,dw:i?0:W*.25,g0:-W/2,g1:W/2,Hg:H,Ht:H,riser:.12,few:i===1?6:4,sd:.3+i*.2};
  // Two levels of uninterrupted lobby glass with an entrance drum set
  // into the fifth and sixth bays. The curved glass is clear over the
  // room, with stainless bars, a dark weather strip and safety markings.
  const cw=W/8,transom=2.46;
  for(let k=0;k<8;k++){
   const u=-W/2+k*cw;
   glass(s,u+.03,u+cw-.03,.08,H-.06,.05);
   bx(s,u-.028,u+.028,0,H,.02,.13,fr);
  }
  bx(s,-W/2,W/2,-.3,.09,0,.12,fr);
  bx(s,-W/2,W/2,H-.06,H+.03,0,.13,fr);
  bx(s,-W/2,W/2,transom-.038,transom+.038,.05,.145,fr);
  if(!i){
   const centre=2*cw,bright=K('#bfc3c5'),dark=K('#1f2830'),shade=K('#555b60');
   // Threshold and rubber entrance mat. The surveyed paving falls
   // away from the common lobby level at this corner.
   bx(s,centre-cw-.05,centre+cw+.05,-.50,.068,0,1.22,K('#666971'));
   bx(s,centre-.62,centre+.62,.069,.087,.07,1.13,K('#27272b'));
   bx(s,centre-cw,centre+cw,-.25,.01,1.215,1.48,K('#a9a9a4'));
   const film=cell(104,228,(g,w,h)=>{
    const a=g.createLinearGradient(0,0,w,h*.19);
    a.addColorStop(0,'rgba(155,182,209,.18)');
    a.addColorStop(.36,'rgba(97,146,179,.26)');
    a.addColorStop(1,'rgba(39,73,102,.12)');
    g.fillStyle=a;g.fillRect(0,0,w,h);
    g.fillStyle='#d6dedb';for(let j=0;j<5;j++)for(const y of[93,138])g.fillRect(j*21+7,y,6,2);
   });
   const out=[s.ox,0,-s.on],tangent=[s.rx,0,-s.rn];
   const point=(a,h,d)=>P3(s,centre+cw*Math.sin(a),h,.13+d*Math.cos(a));
   const arc=(a,b,h0,h1,r,c)=>{
    const A=point(a,h0,r),B=point(b,h0,r),C=point(b,h1,r),D=point(a,h1,r);
    const d=cw*(Math.sin(b)-Math.sin(a)),l=r*(Math.cos(a)-Math.cos(b)),q=Math.hypot(d,l);
    const n=out.map((v,j)=>(v*d+tangent[j]*l)/q);
    if(c)face(A,B,C,D,n,c);
    else dec(A,B,C,D,n,film);
   };
   for(let j=0;j<10;j++){
    const a=(j-5)*Math.PI/10,b=(j-4)*Math.PI/10;
    arc(a,b,2.34,2.515,1.04,shade);arc(a,b,2.445,2.496,1.055,bright);
    face(point(a,2.516,1.04),point(b,2.516,1.04),point(b,2.516,0),point(a,2.516,0),[0,1,0],shade);
    face(point(a,2.34,0),point(b,2.34,0),point(b,2.34,1.04),point(a,2.34,1.04),[0,-1,0],dark);
    if(j<4||j>5){
     arc(a,b,.12,2.34,1.01);
     const p=point(a,0,1.01),q=point(b,0,1.01);
     SOLQ.push([p[0],-p[2],q[0],-q[2],.051,s.y-.4,s.y+2.42]);
     arc(a,b,.05,.13,1.03,bright);
    }
   }
   for(const k of[-5,-3,-1,1,3,5]){
    const a=k*Math.PI/10,u=centre+cw*Math.sin(a),d=.13+1.01*Math.cos(a);
    bx(s,u-.035,u+.035,.05,2.35,d-.04,d+.04,dark);
    bx(s,u-.021,u+.021,.05,2.35,d+.04,d+.055,bright);
   }
   for(const h of[.82,1.61])bx(s,centre-.02,centre+.02,h,h+.016,.1,.85,bright);
   bx(s,centre-.027,centre+.027,.07,2.37,.13,.22,bright);
  }
 })})}
U.uLight.value.needsUpdate=true;window.SHOPDBG={dice:_s,placed,miss,places:PLACES};
/* --- a finished place: its sheet of signs, one mesh for the joinery and one for the signs --- */
{const mJ=finishM('shopfront',0xffffff,.42,.08,{side:0}),mS=map=>finishM('shopsign',0xffffff,.45,0,{map,side:0,transparent:true,depthWrite:false}),
  put=(o,m,each)=>{const g=new THREE.BufferGeometry();for(const k in o)g.setAttribute(k,o[k][0].attr(o[k][1]));g.computeBoundingSphere();const q=new THREE.Mesh(g,m),c=g.boundingSphere.center,l=new THREE.LOD();each(q);l.position.copy(c);q.position.copy(c).negate();l.addLevel(q,0);l.addLevel(new THREE.Object3D(),650);scene.add(l)},
  sheet=async b=>{const H=b.ay+b.ah+2,[c,g]=canv(AW*sc0,Math.ceil(H*sc0));g.scale(sc0,c.height/H);for(const[x,y,w,h,f]of b.cells){if(SLO.end<performance.now())await breathe(3);g.save();g.beginPath();g.rect(x-1,y-1,w+2,h+2);g.clip();g.translate(x,y);f(g,w,h);g.restore()}const u=b.du.a;for(let i=0;i<b.du.n;i+=2){u[i]/=AW;u[i+1]=1+u[i+1]/H}const t=tex(c);if(!LEAN.keep)t.onUpdate=()=>{t.onUpdate=null;c.width=c.height=1};return t},
  finish=async p=>{const b=p.b;p.b=null;p.f=[];if(b.fp.n)put({position:[b.fp,3],normal:[b.fn,3],color:[b.fc,3],aE:[b.fe,1]},mJ,q=>{q.castShadow=q.receiveShadow=true;q.userData.x='shopf'});if(b.dp.n)put({position:[b.dp,3],normal:[b.dn,3],uv:[b.du,2],color:[b.dc,3],aE:[b.de,1]},mS(await sheet(b)),q=>{q.receiveShadow=true;q.renderOrder=2;q.userData.x='shops'})};
 for(const p of PLACES.values()){if(p.now)await finish(p);else ZONE.at(p.x,p.n,async()=>{p.b=newBuf();for(const f of p.f){again(p,f);await ZONE.rest()}await finish(p)},ZR)}}
}
