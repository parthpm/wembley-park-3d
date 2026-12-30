/* ---------- the crowd: who they are, what they wear and carry, where they walk, stand and sit ---------- */
/* a phone has fewer people. The opening film for phones is recorded on a computer and says so (source/pipeline/intro/rig.mjs): its people are those of the ride it leads into */const FEW=globalThis.FEW??mobile;
let NP=FEW?1500:3400;const AX={};AV.forEach((a,i)=>AX[a.n]=i);
const PR_={PACK:1,BAG:2,PHONE:4,CUP:8,SCARF:16,TOTE:32,DOG:64};
const PPL_KN={n:0},MOVED=[],QUEUES=[];let prs=48271;const prn=()=>(prs=prs*48271%2147483647)/2147483647;// a stream of its own: nobody who was placed before has moved
/* Everybody on foot, walking or standing, is made here and has the same fields in the same order, each with one kind of value from the beginning (a fraction where fractions come: NaN stands for "not known").
   A browser writes its fast code for one shape of object; with the first of another shape, or the first fraction where only whole numbers were, that code is thrown away in the middle of a ride. */
/* With so many fields it has to be a class that names every one of them in its constructor: only then does Chrome keep them inside the object. An object written as {...} with more than 128 of them
   becomes a table in which every single p.x is looked up by name, and every fraction written makes a new object to be cleared away. All of them were such tables. A new field belongs in here; 250 is the limit.
   mf: dressed for the match; null: not dressed yet. aw: gone in from the rain */
class PERSON{constructor(){
 // Keep the position and contact fields used by the grid together.
 this.gx=.5;this.gn=.5;this.gy=.5;this.vx=.5;this.vn=.5;this.ld=null;this.sit=0;this.mo=0;this.bug=0;this.k=0;this.halt=false;this.sc=.5;this.re=0;this.yaw=.5;
 this.vis=0;this.d0=.5;this.l=null;this.mf=null;this.lane=null;this.v=.5;this.ls=.5;this.n=.5;this.o=.5;this.s=.5;this.pa=.5;this.va=.5;this.vl=.5;this.a=0;this.st=.5;this.ph=.5;
 this.ev=0;this.ad=0;this.am=0;this.bk=0;this.tw=null;this.yd=null;this.ym=.5;this.w=null;this.wm=null;this.team=undefined;this.c='';this.cm='';this.lk='';this.ck='';this.pr=0;this.pm=0;this.ax=0;this.axm=0;
  this.bd=.5;this.le=.5;this.sw=.5;this.ag=.5;this.ao=.5;this.v0=.5;this.wp=.5;this.r=.5;this.hs=.5;this.ll=null;this.L=.5;this.hw=.5;this.d=0;
  this.b=false;this.handPair=null;this.sinceWeave=.5;this.strideRate=.5;this.carry=0;this.go=.5;this.sd=.5;this.wi=0;this.od=.5;this.om=.5;this.nom=0;this.keep=false;this.fol=0;this.chat=0;this.jog=0;this.dog=null;this.gr=null;this.gi=0;this.cx=undefined;this.cn=undefined;
  this.kr=.5;this.hv=0;this.out=0;this.inside=0;this.yy=undefined;this.y0=undefined;this.tb=null;this.fx=null;this.of=undefined;this.cam=0;this.cv=.5;this.ct=undefined;this.up=undefined;this.way=null;
  this.x=.5;this.y_=.5;this.gt=0;this.ex=.5;this.en=.5;this.hy=.5;this.rd=.5;
  this.rt=.5;this.rx=.5;this.rn=.5;this.rs=0;this.rv=.5;this.ww=.5;this.ws=.5;this.sS=0;this.sT=.5;this.stk=.5;this.nx=.5;this.hu=.5;this.look=.5;this.bt=.5;this.bs=0;this.rtk=0;this.rto=.5;this.rtd=.5;this.rtt=-99.5;
  this.rts=-99.5;this.rsv=0;this.rnr=0;this.rnw=0;this.rcl=0;this.lm=.5;this.sl=0;this.lj=.5;this.lq=.5;this.lqS=.5;this.lqT=.5;this.lv=0;this.lf=.5;this.lo_=0;this.vf=0;this.nq=1;this.pz=0;this.tt=.5;this.fo=0;
  this.fl=0;this.sg=null;this.sf=null;this.sm=false;this.smn=false;this.sHair=null;this.winterCut=null;this.bad=0;this.wp0=.5;this.foot0=.5;this.mvd=0;this.rk=0;this.kd=0;this.ht=.5;this.tip=.5;this.an=0;this.as=0;this.aE=.5;this.aN=.5;this.ofx=.5;this.ofn=.5;this.wo=0;this.nw=0;
  this.wt=0;this.wd=0;this.nr=0;this.wk=undefined;this.rp=0;this.hm=false;this.ho=false;this.counter=false;this.aw=false;this.wv=undefined;this.asd=.5;this.fu=0;this.fist=false;this.wh=0;this.esc=undefined;this.vt=undefined;this.mvx=.001;this.mvn=.001;
  this.o0=.001;this.gT=undefined;this.gX=.001;this.gN=.001;this.gR=.001;this.gS=1;this.gQ=undefined;this.gK=0;this.sk=0;this.th=0;this.hid=0;this.nq2=undefined;this.qm=0;this.sv=0;this.qx=.001;this.qn=.001;this.qw=.001;this.bT=undefined;this.bS=1;this.bH=undefined;
  this.nT=undefined;this.nX=undefined;this.nN=undefined;this.eT=-.5;this.eS=1;this.eM=.5;this.ey=0;this.hR=0;this.hL=0;this.hW=.001;this.nd=.001;this.cw=.001;this.em=.001;this.eg=.001;this.se=0;this.dl=0;this.av=0;this.dk=0;this.mn=false;this.wn=null;
  this.we=null;this.du=0;this.yon=undefined;this.qu=undefined;this.sP=undefined;this.M=null;this.at=undefined;this.in_=undefined;
}}
const PSN=o=>{const p=new PERSON();
 // These times, distances and turn timers all start at zero but can
 // take fractional values on the very first walk. Set the defaults
 // after their storage type has been established in the constructor.
 p.sinceWeave=p.vt=p.asd=p.nT=p.nX=p.nN=p.gT=p.gQ=p.bT=p.bH=p.esc=p.nq2=0;
 p.L=p.hw=p.s=p.n=p.go=p.yaw=p.ww=p.kr=NaN;p.x=p.cv=p.ofx=p.ofn=p.hs=p.tip=0;p.ht=-9;return Object.assign(p,o)};
/* What hangs from a hand: [kind, colour, size, a second one and its colour]. Of plain paper, cloth and leather, nothing written on them. A deck for women and one for men, dealt in turn (bags), so the next one along carries something else */
const BAGS=[[6,0,1],[6,0,1,6,2],[3,1,.92],[2,3,.78],[6,2,.95],[3,4,.95],[2,5,.74],[6,6,.9],[3,7,.9],[7,5,1],[5,5,1],[5,8,1.02],[7,3,1],[6,2,1.02,3,1],[3,9,.88]],BAGW=[0,2,3,4,5,1,8,6,7,14,13],BAGM=[4,10,0,9,11,13,7,14],BAGO=[9,12];
/* who has a bag in their hand: about one in twelve, women rather than men, and nobody next to a friend with one. By their own numbers, no dice are thrown: nobody stands or goes anywhere else for it */
function bags(L){let w=0,m=0,o=0;const by=new Set(),B=PR_.BAG|PR_.TOTE;for(const p of L){if(!(p.pr&B)||p.act)continue;const A=AV[p.a],f=A.g==='f',g=p.ld||(p.gr?p.gr[0]:p),off=CROWD.suit.has(p.a);if(by.has(g)||p.ls*.4142136%1>(f?.62:off?.6:.34)){p.pr&=~B;p.bk=-1;if(!p.k){if(p.c==='wb'){const k=['w1','w2','w3','wq'][p.ls*17.3%4|0],c=A.cl[k];p.c=k;p.st=c.st*A.sc*p.sc}}continue}by.add(g);p.bk=off&&!f?BAGO[o++%2]:f?BAGW[w++%BAGW.length]:BAGM[m++%BAGM.length]}}
/* Who is out on an ordinary day. Counted on photographs of Olympic Way (45 people near the camera): one in nine is a child, one in eight clearly old, one in three has a bag on the back or across the shoulder. So some parties are
   parents with a child, half-grown friends, or an old couple who take their time. By their own numbers and no dice; and only by day: tw holds [what they are at the final, what they are by day], dressed() hangs the one or the other on them */
const DAYF=['sc','v','kd','le','bd','pr','c','st'];
function ages(L){const AX_=n=>AX[n],KID=['Female_Child_01','Male_Child_01','Male_Child_02'].map(AX_),TB=['Male_Adult_10','Male_Adult_16','Male_Adult_01','Male_Adult_06'].map(AX_),TG=['Female_Adult_12','Female_Adult_17','Female_Adult_08'].map(AX_),OM=['Male_Adult_03','Male_Adult_07','Business_Male_05'].map(AX_),OW_=['Female_Adult_05','Female_Adult_09','Female_Adult_14'].map(AX_);let k=0;
 const be=(p,o,a,v)=>{k++;const q=p.ls,u=q*.7071068%1,was=DAYF.map(f=>p[f]),n=DAYF.map(f=>p[f]),A=AV[a];CROWD.aside(q*83+k,()=>{p.w=CROWD.wear(a);if(!p.wm)p.wm=p.w});if(p.ad===p.a&&p.am===p.a&&p.a!==a)p.am=p.a;p.ad=a;p.ax=0;const wear_=!(p.pr&~1);
  if(o==='kid'){n[0]=.76+u*.24;n[2]=1;n[3]=0;n[4]=(u-.5)*.3;n[5]=0;if(!p.k)n[6]=u<.5&&A.g==='m'?'w1':'ws'}
  else if(o==='teen'){n[0]=.875+u*.085;n[2]=0;n[4]=-.25+u*.2;n[5]=u<.45?1:u<.62?PR_.CUP:u<.8?PR_.PHONE:0;if(!p.k)n[6]=n[5]===PR_.CUP?'wd':n[5]===PR_.PHONE?'wt':['w1','w3','wq'][u*37%3|0];else if(n[5]===PR_.CUP)n[6]='dr';else if(n[5]===PR_.PHONE)n[6]='tx'}
  else{n[0]=.925+u*.055;n[2]=2;n[3]=.045+u*.04;n[4]=.1+u*.4;n[5]=p.pr&(PR_.BAG|PR_.TOTE);if(!p.k)n[6]=n[5]?'wb':'ws';p.ax=u<.55?32:0;p.w[6]=4;if(A.g==='m'&&u>.6&&A.hg.zz<.108)p.ax|=4}
  if(!p.k&&v)n[1]=v;const c=A.cl[n[6]];if(!c)n[6]=p.k?'i1':'w1';n[7]=A.cl[p.k?'w1':n[6]].st*A.sc*n[0];p.tw=[was,n]};
 for(let i=0;i<L.length;i++){const p=L[i];if(p.ld||p.gr&&p.gr[0]!==p)continue;const g=p.gr?p.gr.slice():[p];if(!p.gr)while(i+1<L.length&&L[i+1].ld===p)g.push(L[++i]);
  if(g.length>3||g.some(q=>q.act||q.jog||q.dog||q.bug||q.hv||q.sit||q.mo||q.qu||q.ev||q.fx||q.cam||q.kd===1||q.yy!==undefined||q.a===CROWD.veil||q.pr<0))continue;
  const h=p.ls*.3819660%1,n=g.length,t=p.ls*13|0,old=(q,j)=>be(q,'old',(j%2?OW_:OM)[(t+j)%3],.68+h*.2),teen=(q,j)=>be(q,'teen',((t>>j&1)?TG:TB)[(t+j)%3],.98+p.ls*.27%.25);
  if(n<2){if(h<.075)old(p,t);else if(h<.12)teen(p,0)}
  else if(n<3){if(h<.15)be(g[1],'kid',KID[t%3]);else if(h<.25)g.forEach(old);else if(h<.35)g.forEach(teen);if(h<.15)for(const q of g)if(!q.k&&!q.tw)q.tw=[DAYF.map(f=>q[f]),DAYF.map(f=>q[f])]}
  else if(h<.30)be(g[1+t%2],'kid',KID[t%3]);else if(h<.45)g.forEach(teen);else if(h<.52){old(g[0],0);old(g[1],1)}
  /* they all go at the pace of the slowest */if(!p.k&&g.some(q=>q.tw)){const v=Math.min(...g.map(q=>q.tw?.[1][2]===1?.88+h*.6:q.tw?q.tw[1][1]:q.v));for(const q of g){if(!q.tw)q.tw=[DAYF.map(f=>q[f]),DAYF.map(f=>q[f])];q.tw[1][1]=v}}}
 /* whoever waits alone has a wall behind them, or looks over to where people walk; they stood any way round */
 for(const p of L)if(p.k===1&&(!p.gr||p.gr.length<2)&&!p.act&&!p.hv&&!p.sit&&!p.mo&&!p.qu&&!p.ev&&!p.fx&&!p.cam&&p.yy===undefined&&p.y0===undefined&&!p.dl&&!p.av&&!p.th){let x=0,n=0;for(let k=0;k<8;k++){const c=Math.cos(k*.7854),s=Math.sin(k*.7854);for(let r=.5;r<3;r+=.5)if(bldTop(p.gx+c*r,p.gn+s*r)>-90){x-=c/r;n-=s/r;break}}
  const u=p.ls*.5773503%1-.5;if(Math.hypot(x,n)<.2){const o=p.gx-owX(p.gn);if(p.gn<240||p.gn>765||Math.abs(o)>26)continue;x=-Math.sign(o);n=u*2.4}p.yd=Math.atan2(n,x)+u*.7;p.ym=p.yaw}
 for(const p of L)if(!p.tw&&!p.act&&!p.hv&&!p.sit&&!p.pr&&p.kd!==1&&!(p.ax&16)&&p.a!==CROWD.veil&&p.ls*.2360680%1<.15)p.ax|=16}
const CROWD=(()=>{const L=s=>s.split(' ').map(n=>AX[n]),lin=a=>a.map(h=>{const c=K(h);return[c.r,c.g,c.b]}),pk=h=>{const c=new C(h);return c.getHex(THREE.SRGBColorSpace)};
 const kids=L('Female_Child_01 Male_Child_01 Male_Child_02'),sport=L('Sports_Male_04 Sports_Female_02'),run_=[...sport,...sport,AX.Male_Adult_10,AX.Female_Adult_12],suit=new Set(L('Business_Male_05 Business_Female_01 Business_Male_06')),shirt=new Set(L('Male_Adult_01 Male_Adult_06 Male_Adult_09 Male_Adult_16 Male_Adult_20 Female_Adult_08 Female_Adult_17')),fair=new Set(L('Male_Adult_16 Female_Adult_17 Female_Child_01 Male_Adult_03')),dark=new Set(L('Male_Adult_12 Male_Adult_18 Male_Adult_04 Male_Child_02 Female_Party_02 Business_Female_01')),veil=AX.Female_Adult_06,old_=new Set(L('Male_Adult_03 Male_Adult_07 Business_Male_05')),
 adults=AV.map((_,i)=>i).filter(i=>!kids.includes(i)&&!sport.includes(i)),bagW=[];for(const i of adults){let k=AV[i].g==='f'?5:3;if(suit.has(i))k-=2;/* most wear a coat, a jacket or a hood */else k+=shirt.has(i)?-1:2;if(AV[i].n==='Female_Party_02')k-=1;if(i===veil)k=1;for(let j=0;j<k;j++)bagW.push(i)}
 /* Counted on photographs of Olympic Way (March 2025, April 2024, October): of 72 people 56 wear a black, charcoal or navy top, 4 grey, 4 beige, 3 blue, 2 red, 3 something else; six in seven have dark trousers.
    Here 19 of 24 are black, charcoal or navy. Children keep livelier ones; what the two sides wear to the final is TKIT */
 const TOPS=lin(['#17181a','#1a2236','#1b1c1f','#2a2d32','#2b4468','#202124','#1c2640','#141518','#6f7377','#303338','#1d1d22','#1e2737','#74201f','#232427','#262b26','#a89b83','#161d2e','#28292c','#18191b','#c4c2bb','#19191c','#333438','#202b40','#1a1b1e']),KTOP=lin(['#1b1c1f','#33363b','#1e2a44','#74787d','#aeb0b0','#d6d3ca','#c6b99d','#4a4f37','#5a222a','#5e3a2c','#44597a','#86a0bb','#27402f','#7d6b48','#8d6f70','#742a2c','#2b565a','#6d5a78','#e0ddd6','#5c4632']),SUIT=lin(['#17181b','#1d2435','#34373c','#4a4540']),ABA=lin(['#141416','#2a2338','#3d4348','#5a4a3e','#23384a']),
 BOT=['#141518','#1c2433','#18191c','#25272b','#3c4858','#111214','#222a38','#1c1d20','#33353a','#263042','#202226','#7a6c54','#2a3547'].map(pk),BSU=['#141518','#1a2030','#303338'].map(pk),TEAM=lin(['#24457d','#7fb0d6']),TKIT=[// what supporters of either side turn up in: [pattern, cloth, trim, how many of them]
   [[1,'#25467f','#e9e7e0',5],[2,'#203f76','#dcdad3',3],[3,'#2c5290','#10214c',3],[4,'#1b2334','#375f9e',3],[5,'#e4e2da','#264a84',2],[6,'#22427a','#141c30',2],[7,'#22262d','#3c66a4',2],[8,'#3a5a8c','#e2e0d8',4]],
   [[1,'#84b2d5','#eeede6',5],[2,'#8fbcdb','#f0efe8',3],[3,'#78aad0','#3c6d9b',3],[4,'#232c3d','#84b2d5',3],[5,'#e6e4dc','#6fa3cc',2],[6,'#7dadd2','#1f2b45',2],[7,'#2b2e34','#8dbada',2],[8,'#9fc2da','#eceae2',4]]].map(L=>L.flatMap(k=>Array(k[3]).fill([k[0],lin([k[1]])[0],pk(k[2])]))),HV=lin(['#c6e80a','#f0640c']);
 const pick=a=>a[rnd()*a.length|0],bags=new Map();
 // [top r,g,b,mode, bottom, skin, hair, seed]
 const uT=a=>suit.has(a)?SUIT:a===veil?ABA:TOPS,uB=a=>suit.has(a)?BSU:BOT;let turn=new Map(),T0=0;
 const combo=a=>{const k=turn.get(a)??(a*7%13+T0);turn.set(a,k+1);const t=uT(a),b=uB(a),nt=t.length+1,nb=b.length+1;return[(k*8+a)%nt,(k*3+(k/nt|0)*2+a)%nb]};
 /* garments: [kind, cloth, second colour]. Kinds as numbered in 17_people: 1 stripes 2 checks 3 open shirt over a T-shirt 4 print 5 hoodie 6 padded gilet 7 two-tone 8 drawing on the chest 9 dots 10 fine stripe */
 const GM={1:['#d9d6cc #1d2a48','#1f2b49 #d8d5cb','#d8d4c8 #7c2a2c','#cfd0cd #2b2d30','#2d4a3c #d0cbbd'],2:['#6d2c2a #1d2026','#2a3444 #8b9094','#24352a #15191c','#3a3c40 #17181b','#4d5f78 #c8c9c6','#2b2e33 #6a6c6e'],3:['#2b3547 #dddbd4','#30352a #d8d6cf','#1d1e22 #8d9194','#2a2d33 #dedcd6','#17181b #cfcdc6','#4d5a68 #1c1d20'],4:['#23283a #c98f86','#e0dacb #9b4a48','#2d4a44 #d7b98a','#1c1d20 #b9b3a6','#8fa3b5 #e8e4da','#96564f #ecdcc8'],5:['#1d1e21','#17181b','#222c42','#2a2d31','#7b7e80','#1b2130','#2c332c','#5a2a30','#202226'],6:['#1b1d22 #8d9092','#1d2740 #9a9b98','#33382b #2a2c30','#17181b #2c2f36','#2b2d30 #b9b6ae'],7:['#20242b #5a5f63','#1f2a44 #d5d3cc','#2c3129 #3c4038','#17181b #7c7f82'],8:['#dcdad3 #30343c','#1c1d20 #cfcabc','#2a3852 #d49a4e','#8d9498 #20242c','#5c6b57 #e0d8c2','#d9d4c6 #a2483c'],9:['#1f2740 #d8d5cc','#e3dfd4 #2b2d33','#7a3a3e #e6dccb'],10:['#dfe0de #6b86a8','#c8d3de #46617f','#e4e2dc #8a4a4a']},GL={};
 for(const k in GM)GM[k]=GM[k].map(q=>{const[c,d]=q.split(' ');return[+k,lin([c])[0],pk(d||'#777777')]});
 for(const[n,k]of Object.entries({Male_Adult_04:'06',Male_Adult_06:'1382243',Male_Adult_09:'183832',Male_Adult_10:'070',Male_Adult_12:'06',Male_Adult_16:'813823',Male_Adult_18:'556',Male_Adult_20:'556',Business_Male_06:'2a2a0',Female_Adult_02:'10d',Female_Adult_05:'02',Female_Adult_08:'184913',Female_Adult_12:'057',Female_Adult_14:'01',Female_Adult_17:'148914',Female_Party_02:'d4d0',Male_Child_01:'180',Male_Child_02:'810',Female_Child_01:'149'}))GL[AX[n]]=k;
 const SHORTY=new Set(L('Male_Adult_04 Male_Adult_06 Male_Adult_07 Male_Adult_09 Male_Adult_10 Male_Adult_12 Male_Adult_16 Male_Adult_17 Male_Adult_18 Male_Adult_20 Female_Adult_08 Female_Adult_17 Male_Child_01')),TEAMY=new Set(L('Male_Adult_01 Male_Adult_06 Male_Adult_09 Male_Adult_10 Male_Adult_16 Male_Adult_18 Male_Adult_20 Female_Adult_08 Female_Adult_12 Female_Adult_17 Male_Child_01 Male_Child_02 Female_Child_01')),FANS=[['Male_Adult_06',6],['Male_Adult_09',6],['Male_Adult_16',5],['Male_Adult_01',5],['Male_Adult_20',3],['Male_Adult_18',3],['Male_Adult_10',2],['Male_Adult_12',3],['Male_Adult_04',2],['Female_Adult_08',5],['Female_Adult_17',5],['Female_Adult_12',3]].flatMap(([n,k])=>Array(k).fill(AX[n])),FORMAL=new Set(L('Business_Male_05 Business_Male_06 Business_Female_01 Male_Adult_03 Male_Adult_07 Female_Party_02 Female_Adult_02 Female_Adult_09 Female_Adult_14 Female_Adult_05 Male_Adult_17'));
  /* whose face and which skin. Kinds as in data/faces.js: e European, s South Asian or Middle Eastern, a East Asian, b Black. Dealt like cards, so a face comes back only after all the others */
 let frs=77411;const frn=()=>(frs=frs*48271%2147483647)/2147483647,FCS={},DK=new Set(L('Male_Adult_12 Male_Adult_18 Female_Party_02 Male_Child_02')),SA=new Set(L('Male_Adult_04 Business_Female_01 Male_Adult_17 Female_Adult_06'));let dealt=new Map();WF.meta.forEach((m,i)=>(FCS[m[1]+m[0]]||(FCS[m[1]+m[0]]=[])).push(i));
 const draw=k=>{let b=dealt.get(k);if(!b||!b.length){b=(FCS[k]||[]).slice();for(let i=b.length-1;i>0;i--){const j=frn()*(i+1)|0;[b[i],b[j]]=[b[j],b[i]]}dealt.set(k,b)}return b.length?b.pop():63};
 const face=(a,w)=>{const kid=kids.includes(a),fr=fair.has(a),u=frn(),k=DK.has(a)?(u<.8?'b':'s'):SA.has(a)?'s':fr||a===AX.Female_Adult_12?'e':w[5]>.4?(u<.6?'s':'b'):u<.60?'e':u<.78?'s':u<.92?'a':'b',v=frn(),tn=k==='e'?.5+v*2.1:k==='a'?1.1+v*1.7:k==='s'?2.5+v*2.7:5.4+v*3.6;let f=63;if(!kid&&a!==veil){const g=AV[a].g+k;f=draw(g);for(let i=0;i<4&&f<63&&fr&&WF.meta[f][3]<2&&!WF.meta[f][4];i++)f=draw(g)}
  const m=WF.meta[f];if(a!==AX.Female_Adult_12&&a!==veil&&!fr){const h=frn();if(k!=='e')w[6]=k==='a'&&h<.18?2:m&&m[3]>1?4:1;else if(m){if(m[3]>1)w[6]=4;else if(m[4])w[6]=h<.6?3:2;else if(m[2]>1)w[6]=h<.7?1:2;else if(w[6]===4)w[6]=2}}if(a===AX.Female_Adult_12)w[6]=v<.33?1:v<.68?2:v<.89?0:3;w[14]=f*16+tn};
 let rr=rnd;const garb=(a,w,m)=>{let L=GL[a];if(m&&L)L=L.replace(/[1ad]/g,prn()<.04?'1':'8');if(!L||w[3]>1||prn()<(kids.includes(a)?.16:m?.54:.72))return;let k=L[prn()*L.length|0],dr=0;if(k==='0')return;if(k==='d'){dr=.25;k=prn()<.7?4:9}k=k==='a'?10:+k;const G=GM[k],q=G[prn()*G.length|0];w.set(q[1],0);w[3]=1;w[8]=k+dr;w[9]=q[2];{const m=[0,.38,.45,.12,.30,0,.22,.45,.10,.21,.16][k];for(let j=0;j<3;j++){const v=(q[2]>>(16-j*8)&255)/255;w[10+j]=q[1][j]*(1-m)+v*v*m}}if(dr)w[4]=-1};
 const wear=(a,o={})=>{const w=new Float32Array(16),kid=kids.includes(a);w[7]=rr();w[4]=-1;if(o.team!=null){const D_=TKIT[o.team],k_=D_[frn()*D_.length|0],fd_=.80+frn()*.34;for(let j=0;j<3;j++){w[j]=k_[1][j]*fd_;w[10+j]=w[j]}w[3]=2+o.team;w[8]=k_[0];w[9]=k_[2];w[4]=BOT[rr()*BOT.length|0]}
  else if(o.hv){w.set(HV[o.hv-1],0);w[3]=4;w[4]=BSU[0]}
  else{const[i,j]=combo(a);if(i){w.set(uT(a)[i-1],0);w[3]=1}else if(kid){w.set(KTOP[(j*5+a)%KTOP.length],0);w[3]=1}if(j||!kid&&(shirt.has(a)||AV[a].g==='m'))w[4]=uB(a)[Math.max(0,j-1)];/* never the ones of their own picture, some of which are turquoise */if(a===veil&&w[3])w[4]=pk('#1c1c20')}
  if(!fair.has(a)){if(!dark.has(a))w[5]=rr()<.34?.45+rr()*.55:rr()*.22;else w[5]=rr()*.35;const h=rr();if((w[5]>.4||dark.has(a))&&a!==AX.Female_Adult_12)w[6]=1;else w[6]=a===AX.Female_Adult_12||h<.45?0:h<.68?1:h<.85?2:h<.95?3:4}face(a,w);if(kid&&w[6]===4)w[6]=2;if(w[6]===3&&dark.has(a))w[6]=1;if(o.team==null&&!o.hv)garb(a,w,o.m);if(SHORTY.has(a)&&!o.hv){const h=prn()<(o.m||o.team!=null?.24:.06);if(h)w[13]=AV[a].g==='f'?3:prn()<.6?1:2}if(a===AX.Male_Adult_17&&!w[3]){/* never the rider's own three colours */const k=w[7]*7%1<.5?.045:.16;w[0]=w[10]=k;w[1]=w[11]=k*1.03;w[2]=w[12]=k*1.10;w[3]=1}return w};
 // height, build, posture and how loosely the arms swing
 const body=(p,keep)=>{/* also what only some get later: one shape for all */p.mf=p.mf;p.sit=p.sit;p.wv=p.wv;p.lv=-1;p.lf=1;p.lo_=0;p.nx=0;p.hu=0;p.bug=p.bug||0;p.fol=0;p.chat=0;p.lk='';p.sf=null;p.nq=1;p.wo=0;p.nw=0;p.wt=0;p.wd=0;p.nr=0;p.wk=undefined;p.y_=0;p.ww=NaN;p.asd=0;p.fu=0;p.fist=false;p.wh=0;p.hs=null;p.ws=1;p.vf=0;p.sS=0;p.sT=0;p.stk=0;p.esc=0;p.vt=0;p.mvx=.001;p.mvn=.001;p.o0=.001;p.gT=0;p.gX=.001;p.gN=.001;p.gR=.001;p.gS=1;p.gQ=0;p.gK=0;p.sk=0;p.th=0;p.hid=0;p.nq2=0;p.qm=0;p.sv=0;p.qx=.001;p.qn=.001;p.qw=.001;p.bT=0;p.bS=1;p.bH=0;p.nT=0;p.nX=0;p.nN=0;p.rd=0;p.look=0;p.bt=0;p.bs=0;p.wp0=0;p.foot0=0;p.gt=0;p.vis=0;p.lane=null;p.lm=0;p.sl=-1;p.lj=0;/* the way round solid things (routeLook) and the step aside on the stairs */p.rtk=-1;p.rto=.5;p.rtd=.5;p.rtt=p.rts=-99.5;p.rnr=0;p.rnw=0;p.rcl=0;p.lq=.001;p.lqS=.5;p.lqT=-.5;p.ex=0;p.en=0;p.pa=0;p.d0=0;p.x=p.x||0;p.gy=0;p.pz=-1;p.ck='';p.tt=1;p.fo=0;p.fl=0;p.sg=null;p.sm=false;p.halt=false;p.eT=-.5;p.eS=1;p.eM=.5;p.ey=0;p.hL=p.hR=0;p.hW=.001;p.nd=.001;p.cw=p.k?1:.001;p.em=.001;p.eg=.001;p.se=p.se||0;p.dl=p.dl||0;p.av=p.av||0;p.dk=p.dk||0;p.mn=false;p.we=p.wn=null;p.du=p.du||0;p.ad=p.am=p.a;p.mo=p.mo||0;p.nom=0;p.od=0;p.om=0;p.bad=0;p.axm=0;const kid=kids.includes(p.a);p.rk=0;p.tip=0;p.ht=-9;p.kd=kid?1:old_.has(p.a)?2:0;const g=(prn()+prn()+prn())/1.5-1;p.bd=kid?g*.35:sport.includes(p.a)?-.25+g*.4:AV[p.a].n.startsWith('Female')?g*1.15+.10:g*1.35+.28;if(!keep)p.sc*=1+(prn()-.5)*(kid?.06:.115);p.le=(prn()-.35)*.075+Math.max(0,p.bd)*-.012;p.sw=(prn()-.5)*.03;p.ag=.45+prn()*.95;p.ao=(prn()-.5)*.10;p.ax=0;if(!kid){const m=AV[p.a].g==='m',q=prn();if(prn()<.15)p.ax|=1;if(m&&!suit.has(p.a)&&AV[p.a].hg.zz<.108&&AV[p.a].n!=='Male_Adult_09'&&AV[p.a].n!=='Male_Adult_18'&&AV[p.a].n!=='Male_Adult_20'){if(q<.11)p.ax|=4;else if(q<.14)p.ax|=64;else if(q<.20)p.ax|=2}else if(q<.05&&a_hair(p.a))p.ax|=2;if(suit.has(p.a)&&prn()<.35)p.ax|=8;if(prn()<.13&&p.a!==veil)p.ax|=16;if(!(p.ax&1)&&frn()<.17)p.ax|=32;if(p.a===veil)p.ax&=~27;if(suit.has(p.a))p.bd=Math.min(p.bd,.25)}p.axm=p.ax},
 // what the same person would wear to the final: six in ten in club colours, nobody dressed for the office
 fan=p=>{rr=prn;const kid=kids.includes(p.a),a0=p.a;let t=p.ld&&p.ld.team!=null&&prn()<.93?p.ld.team:p.team;if(t==null&&prn()<.86)t=prn()<.5?0:1;p.team=t??undefined;if(!kid&&p.a!==veil&&!sport.includes(p.a)&&(suit.has(p.a)||FORMAL.has(p.a)&&prn()<.62||!FORMAL.has(p.a)&&!TEAMY.has(p.a)&&prn()<.55))p.am=FANS[prn()*FANS.length|0];else p.am=p.a;const top=t!=null&&TEAMY.has(p.am)&&prn()<.60;p.wm=wear(p.am,top?{team:t}:{m:1});if(p.am===p.a&&p.w){p.wm[5]=p.w[5];p.wm[6]=p.w[6];p.wm[7]=p.w[7];p.wm[14]=p.w[14]}p.pm=(p.pr&1&&prn()<.5?1:0)|(t!=null&&!kid&&p.am!==veil&&!(p.pr&1)&&prn()<(top?.12:.26)?PR_.SCARF:0);
  const h=AV[p.am].hg,m=AV[p.am].g==='m';p.axm=p.ax&49;if(!kid&&p.am!==veil&&m&&h.zz<.108&&p.am!==AX.Male_Adult_09&&p.am!==AX.Male_Adult_18&&p.am!==AX.Male_Adult_20&&prn()<.30)p.axm|=prn()<.86?4:64;if(p.pm)p.axm&=~16;rr=rnd},a_hair=a=>a!==veil&&AV[a].hg.zz<.12;
 // what someone looks like, as one number: body, top, trousers, hair
 const look_=(a,w)=>{let h=a+1;h=Math.imul(h,31)+(w[3]?((w[0]*997|0)^(w[1]*7919|0)^(w[2]*31337|0)):0)|0;h=Math.imul(h,31)+(w[4]<0?7:w[4]|0)|0;h=Math.imul(h,31)+w[6]|0;return Math.imul(h,31)+(w[3]*4|0)|0};
 const near=AV.map(()=>[]);let sequence=0;
 // The same 900 recent choices, indexed by silhouette. The order of the
 // draw stays unchanged and each comparison is with a possible twin.
 const choose=(x,n,from=bagW,r=9)=>{
  let a=pick(from);
  for(let t=0;t<9;t++){
   const L=near[a];let ok=true;
   for(let i=L.length-1;i>=0;i--){
    const q=L[i];if(q[2]<=sequence-900)break;
    if(Math.abs(q[0]-x)<r&&Math.abs(q[1]-n)<r){ok=false;break}
   }
   if(ok)break;
   a=pick(from)
  }
  near[a].push([x,n,sequence++]);return a
 };
 const COATS=L('Male_Adult_18 Male_Adult_20 Male_Adult_12 Male_Adult_04 Male_Adult_10 Male_Adult_17 Male_Adult_03 Male_Adult_07 Female_Adult_02 Female_Adult_14 Female_Adult_05 Female_Adult_09'),/* bare below the knee: by day only */bare=new Set(L('Female_Adult_02 Female_Adult_12 Female_Party_02')),COAT=[[.028,.027,.032],[.012,.016,.036],[.041,.046,.054],[.043,.046,.036],[.011,.011,.012],[.056,.046,.039],
   [.013,.013,.019],[.022,.025,.032],[.014,.018,.025],[.017,.027,.058],[.093,.030,.045],[.074,.124,.193],[.182,.188,.185]],
  // Choose from cuts that can take the same walking cycle, with full
  // trousers and sleeves. Searching forward from a random index in COATS
  // gave one woman ten chances in twelve, including the replacement for a skirt.
  // Some of the short sleeve models can wear a fleece or quilted
  // jacket too. Keep their own shoulders, face and silhouette.
  extend=new Set(L('Male_Adult_01 Male_Adult_09 Male_Adult_16 Female_Adult_08 Female_Adult_17')),
  layers={m:COATS.filter(a=>AV[a].g==='m'&&a!==AX.Male_Adult_18).concat(L('Male_Adult_06 Male_Adult_09 Male_Adult_16')),
   f:COATS.filter(a=>AV[a].g==='f'&&!bare.has(a)).concat(L('Business_Female_01 Female_Adult_08 Female_Adult_17'))},
  coat=a=>{
   const w=wear(a,{m:1});w[13]=0;w[15]=extend.has(a)?1:0;
   if(prn()<.84||w[15]){
    const q=COAT[prn()*COAT.length|0],f=.8+prn()*.5;
    w[3]=1;for(let j=0;j<3;j++)w[j]=w[10+j]=q[j]*f;
    // Some lined, some zip-through, some with a darker shoulder panel.
    const h=w[7]*733%1;
    w[8]=h<.25?6:h<.42?5:h<.52?7:0;
    if(w[8]===5)w[9]=0x918e82;
    if(w[8]===6||w[8]===7){
     const scale=w[8]===7?.38:1;
     w[9]=[0,1,2].reduce((h,j)=>h*256+Math.min(255,Math.round(Math.sqrt(w[j]*scale)*255)),0);
     if(scale<1)for(let j=0;j<3;j++)w[10+j]*=.82
    }
   }
   return w
  },
  /* whoever comes out with bare legs after dark is somebody else in long trousers; in the same coat, and no dice are thrown for it */late=a=>bare.has(a)?AX.Female_Adult_14:a;
 /* Whoever is dressed while the page runs, in whatever order they come into sight, throws dice of their own (k: any number of theirs) and leaves everybody else's as they lay. With one row of dice for all, a shop window that
    filled a moment sooner dressed fifty people in the street differently from one visit to the next, and not as the opening film shows them */
 const mix_=q=>{q=Math.imul(q^q>>>16,0x45d9f3b);q=Math.imul(q^q>>>16,0x45d9f3b);return 1+((q^q>>>16)>>>0)%2147483645},aside=(k,f)=>{const a=_s,b=prs,c=frs,d=dealt,u=turn,t=T0,r=rr;k=Math.round(k*1e4)|0;_s=mix_(k+1);prs=mix_(k+7919);frs=mix_(k+104729);T0=prs%1009;dealt=new Map();turn=new Map();rr=rnd;try{return f()}finally{_s=a;prs=b;frs=c;dealt=d;turn=u;T0=t;rr=r}};
 return{aside,COATS,bare,layers,SHORTY,coat,late,body,fan,veil,FANS,kids,run_,shirt,suit,adults,bagW,shirts:[...shirt],wear,choose,pick,look_,pk}})();
{const{kids,run_,shirt,suit,bagW,shirts,wear,choose,pick,body,fan,veil}=CROWD,cl=(a,k)=>AV[a].cl[k];
 const gait=(p,k)=>{p.c=p.cm=k;const c=cl(p.a,k),A=AV[p.a];p.st=c.st*A.sc*p.sc;p.v0=p.st/c.dur};
 const dress=(p,team)=>{p.w=wear(p.a);p.wm=p.w;p.pr=0;p.pm=0;const r=rnd(),kid=kids.includes(p.a);if(!kid){if(r<.20)p.pr=PR_.PACK;else if(r<.30)p.pr=PR_.BAG;else if(r<.37)p.pr=PR_.TOTE}if(p.a===veil&&p.pr&1)p.pr=0;p.pm=p.pr&PR_.PACK;if(team!=null){if(shirt.has(p.a)&&rnd()<.74){p.wm=wear(p.a,{team});p.wm[5]=p.w[5];p.wm[6]=p.w[6];p.wm[14]=p.w[14]}p.team=team;if(!kid&&rnd()<.34)p.pm=PR_.SCARF}};
 const foot=D.lines.filter(l=>['footway','pedestrian'].includes(l.c)&&l.p.length>=4&&l.p[0]>-330&&l.p[0]<330&&l.p[1]>100&&l.p[1]<900&&!buriedLine(l));
 let gl=0,ld=null,gi=0,fam=0;for(let i=0;i<NP;i++){if(gl<=0){gl=[1,1,1,1,1,2,2,2,2,3,3][rnd()*11|0];gi=0;ld=null;fam=gl>1&&rnd()<.16?1:0}const jog=!ld&&gl===1&&rnd()<.035,wander=ld?!!ld.l:rnd()<.17;let p;
  if(ld){const row=gi<3?0:1,sd=gi===1?1:gi===2?-1:.4;p=PSN(wander?{hw:ld.hw,l:ld.l,L:ld.L,s:ld.s-row*1.2+(row?-.2:gi===1?.45:-.45)*(.65+rnd()*.7),o:ld.o+sd*(.76+rnd()*.16),d:ld.d}:{n:ld.n+row*1.25+(row?.2:gi===1?.62:-.80)*(.35+rnd()*.95),o:ld.o+sd*(.66+rnd()*.22),b:ld.b});p.ld=ld;p.go=wander?p.s-ld.s:p.n-ld.n;p.wi=ld.wi;p.sd=sd}
  else if(wander){const l=foot[rnd()*foot.length|0];let L=0;for(let j=2;j<l.p.length;j+=2)L+=Math.hypot(l.p[j]-l.p[j-2],l.p[j+1]-l.p[j-1]);p=PSN({hw:l.w/2+.5,l:l.p,L,s:rnd()*L,o:(rnd()-.5)*l.w*.8,d:rnd()>.5?1:-1,wi:i,sd:-1})}else p=PSN({n:(n=>n<192?n+20:n)(lerp(172,790,rnd()))/* in the hall, or in front of it */,o:(o=>Math.abs(o)>10.4&&Math.abs(o)<14.6?Math.sign(o)*(Math.abs(o)<12.2?8.2+rnd()*2:15+rnd()):o)((rnd()+rnd()+rnd()-1.5)*14),b:rnd()>.5,wi:i,sd:-1});
  const px=p.l?p.l[0]+p.s*.7:p.o,pn=p.l?p.l[1]+p.s*.7:p.n,team=ld?ld.team??null:!wander&&!jog&&rnd()<.80?(rnd()<(p.o<0?.22:.76)/* City gather in Arena Square and come up the west side, Chelsea up the east: the plan of the day */?0:1):null;
  p.a=jog?pick(run_):fam&&gi?choose(px,pn,kids,6):choose(px,pn,team!=null&&rnd()<.26?shirts:bagW);p.sc=kids.includes(p.a)?.85+rnd()*.15:.95+rnd()*.11;body(p);dress(p,team);if(p.pr&(PR_.PACK|PR_.BAG|PR_.TOTE))p.ax&=~16;
  if(jog){gait(p,'rn');p.jog=1;p.pr=p.pm=0;p.w=p.wm=wear(p.a)}
  else{const q=rnd(),grp=gl>1||ld;let k;if(fam)k=gi&&rnd()<.5&&AV[p.a].g==='m'?'w1':'ws';else if(grp)k=pick(['ws','ws','w1','w2','w3','wq']);else k=q<.09?'wt':q<.15?'wp':q<.24?'wf':pick(['w1','wq','w2','w3','ws']);if(ld&&!fam&&k===ld.c)k=['w1','w2','w3','wq','ws'].filter(z=>z!==ld.c)[prn()*4|0];if(!grp&&p.pr&(PR_.BAG|PR_.TOTE)&&k!=='wt')k='wb';if(p.pr&(PR_.BAG|PR_.TOTE))k='wb';if(!p.pr&&k!=='wt'&&k!=='wp'&&!fam&&rnd()<.05){k='wd';p.pr=p.pm=PR_.CUP}if(k==='wt'||k==='wp')p.pr=p.pm=(p.pr&1)|PR_.PHONE;if(k==='wb'&&!(p.pr&(PR_.BAG|PR_.TOTE)))p.pr|=PR_.TOTE;gait(p,k);p.cm=k==='wb'?'w1':k}
  p.v=ld?ld.v:p.v0*(jog?1:grpV(gl,fam))*(.93+rnd()*.17)*(ld?1:gl>1?1+(prn()-.5)*.22:1+(prn()-.45)*.52);p.ph=rnd();p.yaw=NaN;p.va=p.v;p.vl=0;p.re=0;p.gx=p.gn=0;p.vx=p.vn=0;p.hy=0;p.keep=ld?ld.keep:i%7===0;if(ld)ld.fol=1;p.ls=rnd()*99;if(!ld)ld=p;gi++;gl--;people.push(p)}
 function grpV(g,f){return f?.82:g>2?.88:g>1?.95:1}
 /* A pace of their own for everybody, by their own number (ls), so nobody stands anywhere else for it: 1.15 to 1.65 m/s alone, 1.1 to 1.4 in company, slower with children, a pushchair, in old age or with the eyes on a telephone. They were all given the speed of the recording, near 1 m/s: a crowd in step */
 for(let i=0;i<people.length;i++){
  const p=people[i];if(p.jog||p.ld)continue;
  const h=p.ls*.6180340%1,g=p.fol;let kid=false;
  // The rest of a party follows its leader in adjacent slots.
  if(g)for(let j=i+1;j<people.length&&people[j].ld===p;j++)if(people[j].kd===1){kid=true;break}
  p.v=kid?.85+h*.25:p.kd===2?.85+h*.3:p.c==='wt'||p.c==='wp'?.85+h*.35:g?1.08+h*.34:1.15+h*h*.2+h*.3}for(const p of people)if(p.ld)p.v=p.ld.v;
 /* Wembley Park Boulevard under Royal Route: the mapped line starts south of the area above, so nobody was given it. A few of those strolling furthest from the start walk there instead, group by group */
 {const far=people.filter(p=>p.l&&!p.ld&&!p.jog).map(p=>[Math.hypot(p.l[0]+13,p.l[1]-596),p]).sort((a,b)=>b[0]-a[0]).map(q=>q[1]),
  send=(P,N,hw,from)=>{/* along the whole of it, not all at its beginning */let L=0,n=0;for(let j=2;j<P.length;j+=2)L+=Math.hypot(P[j]-P[j-2],P[j+1]-P[j-1]);while(n<N&&far.length){const p=far.shift(),s=8+(n+(from||0))*Math.max(19.7,(L-16)/N)%(L-16),o=(prn()-.5)*(hw-.1);for(const q of people)if(q.ld===p){q.s+=s-p.s;q.o+=o-p.o;q.l=P;q.L=L;q.hw=hw;n++}p.s=s;p.o=o;p.l=P;p.L=L;p.hw=hw;n++}};
  if(D.lines.some(q=>q.c==='pedestrian'&&q.p.some((v,i)=>i%2===0&&Math.hypot(v+285.1,q.p[i+1]-2.5)<.1)))send([-289.2,-80,-290.6,-14,-287.7,-6.6,-285.1,2.5,-281.4,9.4,-268.8,26.9,-255.1,44.3,-249.9,51.5],FEW?4:11,2.5);
  /* Fifth Way: its pavements are not mapped as ways of their own, so nobody was given them either. Somebody every fifty metres or so, on the match day too */
  for(const l of D.lines)if(l.nm==='Fifth Way')for(const z of[1,-1]){const p=l.p,e=(l.w/2+1.3)*z,P=[];let L=0;for(let i=0;i<p.length;i+=2){const a=Math.max(0,i-2),b=Math.min(p.length-2,i+2),x=p[b]-p[a],n=p[b+1]-p[a+1],m=Math.hypot(x,n)||1;P.push(p[i]-n/m*e,p[i+1]+x/m*e);if(i)L+=Math.hypot(p[i]-p[i-2],p[i+1]-p[i-1])}if(L>45)send(P,FEW?1:Math.max(1,Math.round(L/110)),.8,z>0?.2:.6)}}
 // pushchairs: both hands on the bar, everyone else walks round
 {let k=0;for(const p of people){if(k>=(FEW?4:16))break;if(p.l||p.jog||p.ld||p.pr&~PR_.PACK||kids.includes(p.a)||Math.abs(p.o)>9.5||(k<9?!p.keep||prn()<.45:prn()<.9))continue;p.bug=1;p.pr&=1;p.pm&=1;p.ax&=~16;gait(p,'w1');p.cm='w1';p.v=p.v0*(.86+prn()*.16);k++}}
 // a few people out with a dog
 {let k=0;for(const p of people){if(k>=(FEW?3:7))break;if(p.l&&!p.jog&&p.sd===-1&&p.L>50&&p.L<400&&!p.bug&&!p.fol&&AV[p.a].g&&!kids.includes(p.a)){p.pr=p.pm=PR_.DOG;p.dog={x:0,n:0,ph:rnd(),k:k%3,yw:null};gait(p,'w1');p.v=p.v0*.9;k++}}
  // and some of them where you start
  for(let j=0;j<2;j++){const p=people.find(q=>!q.l&&!q.ld&&!q.jog&&!q.dog&&!q.bug&&q.keep&&Math.abs(q.n-[520,420][j])<60&&!kids.includes(q.a)&&!q.fol);if(p){p.pr=p.pm=PR_.DOG;p.dog={x:0,n:0,ph:0,k:j+1,yw:null};p.o=j?-6.5:7.5;gait(p,'w1');p.v=p.v0*.9}}}
 for(const p of people)fan(p);
 /* more of them carry something, or read as they walk, as counted (habit): told by their own number, so that nobody else in town changes */
 for(const p of people){if(kids.includes(p.a)||p.jog||p.dog||p.bug||p.pr&~PR_.PACK)continue;const h=p.ls*.7548777%1;if(h<.16){p.pr|=PR_.PHONE;if(!(p.pm&~(PR_.PACK|PR_.SCARF)))p.pm|=PR_.PHONE}else if(h<.29&&!p.pr&&p.a!==veil){p.pr=h<.23?PR_.BAG:PR_.TOTE;gait(p,'wb');p.cm='w1'}}
 for(const p of people){p.od=p.o;p.om=p.l?p.o:p.ld?p.ld.om+(p.o-p.ld.o):p.o*.60;p.nom=p.l?0:p.ld?p.ld.nom:prn()<.44&&!p.dog?1:0}
 const still=(o)=>{const s=PSN({sc:.95+rnd()*.10,ph:rnd(),r:.85+rnd()*.3,wp:rnd(),re:0,vl:0,vx:0,vn:0,k:1,hy:0,ls:rnd()*99,pr:0,pm:0,...o});if(kids.includes(s.a))s.sc=.85+rnd()*.15;if(!s.w)dress(s,o.team);body(s,s.sit);if(s.pr&PR_.PACK||s.sit)s.ax&=~16;if(s.hv)s.axm=s.ax=s.ax&5|8;const A=AV[s.a];s.st=A.cl.w1.st*A.sc*s.sc;s.gx=s.x;s.gn=s.n;if(s.gr)s.gr.push(s);STILL.push(s);return s};
 // stewards: a few every day, a line of them on match days
 for(const[x,n,a,hv]of[[-29,279,1.5,2],[17,279,1.6,1],[-24,268,1.4,1],[-14,266,1.5,1],[-3,266,1.6,1],[8,267,1.7,1],[-34,298,.4,1],[24,298,2.8,1],[-22,712,-1.5,2],[-34,716,-1.2,1],[-14,718,-1.8,1],[-40,752,-1.5,1],[-24,756,-1.6,2],[-26,430,0,1],[4,470,3.1,1],[-28,560,.2,1],[-2,610,3,1]]){const q=choose(x,n,[AX.Male_Adult_18,AX.Male_Adult_20,AX.Male_Adult_12,AX.Male_Adult_04,AX.Female_Adult_12,AX.Business_Male_06,AX.Male_Adult_06],22),w=wear(q,{hv:hv===2&&n>700?2:1});still({x,n,yaw:a,a:q,c:['i1','i2','ls'][rnd()*3|0],hv,w,wm:w})}
 // behind the counters of the kiosk and the food trailer on the Way, and who is being served there (14b_c_walks.js). Their own row of numbers, so nobody else in town changes
 {const keep=_s,kp=prs;_s=4711;for(const[x,n,yaw,h,c,staff]of[[-3.67,460.6,Math.PI,.18,'i2',1],[-2.97,449.85,Math.PI,.48,'ls',1],[-5.3,460.9,0,0,'t2',0],[-6.2,461.4,-.2,0,'i1',0],[-4.65,449.5,.05,0,'ls',0]]){const q=choose(x,n,staff?[AX.Male_Adult_12,AX.Female_Adult_12,AX.Male_Adult_06]:bagW,9),w=wear(q);still({x,n,yaw,yy:h?hP(x,n)+h:undefined,a:q,c,cm:c,w,wm:w})}_s=keep;prs=kp}
 // people who are not going anywhere: chatting in twos and threes, waiting, reading a message
 const RL=D.lines.filter(l=>MAIN.has(l.c)||l.c==='service'),onRoad=onLines(RL,.9);
 const PG={n:0,m:new Map()},clearOf=(x,n,r)=>{for(;PG.n<PLOB.length;PG.n++){const q=PLOB[PG.n],k=Math.floor(q[0]/3)*8192+Math.floor(q[1]/3);PG.m.has(k)?PG.m.get(k).push(q):PG.m.set(k,[q])}const I=Math.floor(x/3),J=Math.floor(n/3);for(let i=I-1;i<=I+1;i++)for(let j=J-1;j<=J+1;j++){const L=PG.m.get(i*8192+j);if(L)for(const q of L){const a=q[0]-x,b=q[1]-n;if(a>-3&&a<3&&b>-3&&b<3&&Math.hypot(a,b)<q[2]+r)return false}}return true};
 for(let c=0;c<(FEW?110:330);c++){const k=rnd()<.62?(rnd()<.6?2:3):1;let x,n;if(c%2&&PLP.length){const q=PLP[rnd()*PLP.length|0];x=q[0]+(rnd()-.5)*3;n=q[1]+(rnd()-.5)*3;if(inWater(x,n,.8)||bldTop(x,n)>-90)continue}else if(c%3){n=lerp(250,755,rnd());if(n<SN0+7&&n>SN1-7)continue;x=owX(n)+(rnd()>.5?1:-1)*lerp(8.5,15.5,rnd())}else{const l=foot[rnd()*foot.length|0],j=2*(rnd()*(l.p.length/2-1)|0),t=rnd(),dx=l.p[j+2]-l.p[j],dn=l.p[j+3]-l.p[j+1],L=Math.hypot(dx,dn)||1,sd=(rnd()>.5?1:-1)*(l.w*.5+.1);x=l.p[j]+dx*t-dn/L*sd;n=l.p[j+1]+dn*t+dx/L*sd}
  const r=k===1?0:k===2?.46:.56;if(onRoad(x,n)||!clearOf(x,n,r+.25)||decks.some(d=>inPoly(d.o,x,n))||D.B.some(b=>b.k!=='canopy'&&Math.abs(b.p[0]-x)<140&&Math.abs(b.p[1]-n)<140&&inPoly(b.q||(b.q=pts(b.p)),x,n))||STILL.some(q=>Math.hypot(q.x-x,q.n-n)<3))continue;const gr=[],t0=rnd()*6.28,lead=rnd()*k|0,team=Math.abs(x-owX(n))<30&&rnd()<.7?(x<owX(n)?1:0):null,sing=team!=null&&k===3&&rnd()<.7,fam=k===3&&rnd()<.25;for(let i=0;i<k;i++){const a=t0+i*6.283/k+(rnd()-.5)*.35,X=x+Math.cos(a)*r,N=n+Math.sin(a)*r,q=choose(X,N,fam&&i!==lead&&rnd()<.6?kids:team!=null&&rnd()<.26?shirts:bagW,14),w=rnd();
   const s=still({x:X,n:N,yaw:k===1?rnd()*6.28:a+Math.PI+(rnd()-.5)*.4,a:q,team,k,gi:i,gr,cx:x,cn:n,c:k===1?(w<.42?'tx':w<.55?'ph':w<.68?'dr':w<.84?'i2':'i1'):i===lead?(w<.5?'t1':'t2'):w<.55?'ls':w<.72?'i1':w<.84?'dr':'t1'});if(s.c==='tx'||s.c==='ph'){s.pr=s.pm=(s.pr&1)|PR_.PHONE}else if(s.c==='dr')s.pr=s.pm=(s.pr&1)|PR_.CUP;s.cm=sing?(rnd()<.6?'c1':'cl'):s.c;if(sing)s.pm&=~(PR_.CUP|PR_.PHONE)}}
 /* seats: park benches, the long timber ones along Olympic Way, cafe tables */
 const ST=[],openTo=(x,n,h)=>{let d=0;for(let k=1;k<=6;k++){const X=x+Math.cos(h)*k*.8,N=n+Math.sin(h)*k*.8;if(bldTop(X,N)>-90||!clearOf(X,N,.05))break;d=k}return d};
 // only real seats, straight from the list of things that were set down: a bench has its back at its own -w side, a plain beam is sat on from the open side
 for(const q of PITEMS){if(q[0]!=='bench'&&q[0]!=='beam')continue;const[k,x,n,a,y]=q,c=Math.cos(a),e=Math.sin(a);let h=a+Math.PI/2;if(bldTop(x,n)>y+.6)continue;const f=openTo(x+Math.cos(h)*.3,n+Math.sin(h)*.3,h),g=openTo(x-Math.cos(h)*.3,n-Math.sin(h)*.3,h+Math.PI);if(k==='beam'){if(g>f||g===f&&hash(x+'s'+n)<.5)h+=Math.PI}else if(f<1)continue;const w=k==='beam'?0:-.06;ST.push({k:1,S:[-.55,.02,.58].map(u=>[x+u*c+w*Math.cos(h),n+u*e+w*Math.sin(h),h,y])})}
 if(typeof WAY_SEATS!=='undefined'){for(const w of WAY_SEATS)ST.push({k:1,S:[[w[0],w[1],w[2],hP(w[0],w[1])]]})}else for(let n=322;n<700;n+=27)for(const s of[-1,1]){const x=owX(n)+s*12;ST.push({k:0,S:[-.95,-.28,.42,1].map(u=>[x+(rnd()<.8?-s:s)*.05,n+u,s>0?Math.PI:0,hT(x,n)])})}
 const CH_=PITEMS.filter(q=>q[0]==='chair'||q[0]==='slimChair'||q[0]==='picnic'),TS=window.SEAT_||[];for(let i=0;i<TS.length;){const m=TS[i][4]?4:2;/* the seat may have been cleared away since */if(!TS.slice(i,i+m).every(t=>CH_.some(q=>(m>2?q[0]==='picnic':q[0]!=='picnic')&&Math.abs(q[1]-t[0])<1.1&&Math.abs(q[2]-t[1])<1.1&&Math.hypot(q[1]-t[0],q[2]-t[1])<(m>2?.95:.14)))){i+=m;continue}ST.push({k:2,S:TS.slice(i,i+m).map(q=>[q[0]-Math.cos(q[2])*(m>2?0:.02),q[1]-Math.sin(q[2])*(m>2?0:.02),q[2],q[3],m>2]),t:m});i+=m}
 for(const b of ST){const busy=b.k===2?.62:b.k?.55:.72;if(rnd()>busy)continue;const nS=b.S.length,cnt=b.k===2?(rnd()<.36?1:rnd()<.8?2:nS):1+(rnd()<.55?1:0)+(nS>3&&rnd()<.3?1:0),of=rnd()*nS|0,duo=cnt>1;let tk=0;for(let i=0;i<Math.min(cnt,nS);i++){const q=b.S[(of+i)%nS],a=choose(q[0],q[1],bagW,24),w=rnd();let c;
   if(b.k===2)c=!duo?(w<.42?'st':w<.7?'sd':w<.85?'sp':'sl'):i&&w<.3?'sl':w<.5?'sr':w<.68?'sd':w<.84?'sb':'s2';else c=!duo?(w<.42?'st':w<.55?'sp':w<.65?'sd':w<.82?'s1':'s2'):w<.24?'st':w<.36?'sd':w<.66?'s1':'s2';
   const pr=c==='st'||c==='sp'?PR_.PHONE:c==='sd'?PR_.CUP:0,ty=q[4]?.765:.745;still({x:q[0],n:q[1],yaw:q[2]+(rnd()-.5)*(b.k===2?.42:.2),yy:q[3],a,c,cm:c,sit:1,out:1,r:.7+rnd()*.6,sc:.97+rnd()*.05,pr,pm:pr,w:wear(a),wm:null,hs:duo?(i?-1:1):0,// cups and phones left on the table in front of them
    tb:b.k===2&&c!=='sb'?[q[0]+Math.cos(q[2])*(.38+rnd()*.1)-Math.sin(q[2])*(rnd()*.34-.17),q[1]+Math.sin(q[2])*(.38+rnd()*.1)+Math.cos(q[2])*(rnd()*.34-.17),q[3]+ty,rnd()<.7?1:0,rnd()*6.28]:null})}}
  /* the final: knots of friends beside the stream of people, talking, singing, waiting for the rest */
 {const box=(x,n,r)=>decks.some(d=>inPoly(d.o,x,n))||D.B.some(b=>b.k!=='canopy'&&Math.abs(b.p[0]-x)<140&&Math.abs(b.p[1]-n)<140&&inPoly(b.q||(b.q=pts(b.p)),x,n));let made=0;for(let t=0;t<4200&&made<(FEW?260:1080);t++){let x,n;if(t%5===0&&PLP.length){const q=PLP[prn()*PLP.length|0];x=q[0]+(prn()-.5)*7;n=q[1]+(prn()-.5)*7;if(inWater(x,n,1.2)||bldTop(x,n)>-90)continue}else{n=lerp(286,742,prn());x=owX(n)+(prn()>.5?1:-1)*lerp(8.9,17.5,Math.pow(prn(),1.25))}
  const u=prn(),k=u<.30?3:u<.55?4:u<.74?5:u<.87?6:u<.95?7:8,r=.36/Math.sin(Math.PI/k)+.05;if(onRoad(x,n)||!clearOf(x,n,r+.30)||STILL.some(q=>Math.abs(q.x-x)<4&&Math.abs(q.n-n)<4&&Math.hypot(q.x-x,q.n-n)<r+.95)||box(x,n))continue;const t0=prn()*6.28,team=prn()<.92?(prn()<(x<owX(n)?.28:.72)?0:1):null,sing=team!=null&&k>3&&prn()<.22;
  const gr=[];for(let i=0;i<k;i++){const a=t0+i*6.283/k+(prn()-.5)*.10,R_=r*(.96+prn()*.22),q=CROWD.FANS[prn()*CROWD.FANS.length|0],w=prn(),c=i===0?(w<.5?'t1':'t2'):w<.36?'ls':w<.56?'i1':w<.68?'i2':w<.86?'dr':w<.93?'t1':'tx',s=still({x:x+Math.cos(a)*R_,n:n+Math.sin(a)*R_,yaw:a+Math.PI+(prn()-.5)*.5,a:q,team,k,gi:i,gr,cx:x,cn:n,c,mo:1,kr:r*1.12,sc:.95+prn()*.1,ph:prn(),r:.85+prn()*.3,wp:prn(),ls:prn()*99,w:wear(q,{m:1})});s.cm=sing&&prn()<.7?(prn()<.6?'c1':'cl'):c;fan(s);if(s.cm==='dr')s.pm=PR_.CUP;else if(s.cm==='tx')s.pm=PR_.PHONE;made++}}
  if(Q.has('shot'))PPL_KN.n=made}
 // the line at the foot of the Olympic Steps on a match day, one at a rail end, facing up the Way (2023 cup final from the stair head; the steps in summer 2022). The town's dice are put back afterwards, so nobody else moves
 {const keep=_s,A=[AX.Male_Adult_18,AX.Male_Adult_12,AX.Business_Male_06,AX.Male_Adult_04,AX.Female_Adult_12,AX.Male_Adult_06,AX.Male_Adult_20];[[-20.9,267.4,1.4],[-16.3,267.1,1.7],[-11.4,267.5,1.5],[1.5,267.2,1.8],[-7.0,267.6,1.2],[11.0,267.3,1.6],[-12.6,286,1.5],[3.4,287,1.4],[-28.5,288,1.0]].forEach(([x,n,yaw],i)=>{if(STILL.some(q=>Math.hypot(q.x-x,q.n-n)<1.2))return;const a=A[i%A.length],w=wear(a,{hv:1});still({x,n,yaw,a,c:['i1','ls','i2'][i%3],hv:1,w,wm:w})});_s=keep}
 /* in the yard before the Pixar hall (14b_l_fulton.js; photographs of 18 October 2026): two at the blue table, two at the red one, one at the van, a few on their way or looking round. Dice of their own */
 {const s0=_s,at=(x,n,a,u,sd)=>[x+u*Math.cos(a)+sd*.7*Math.sin(a),n+u*Math.sin(a)-sd*.7*Math.cos(a),a+sd*1.5708];
  [['Male_Adult_12',...at(209.4,403,.5,-.4,1),'st'],['Female_Adult_06',...at(209.4,403,.5,-.35,-1),'sd'],['Female_Adult_09',...at(206.8,404.9,.2,.4,-1),'s1'],['Male_Adult_16',...at(206.8,404.9,.2,.4,1),'s2']].forEach(([m,x,n,yaw,c])=>{const a=AX[m];if(a===undefined)return;const w=wear(a);still({x,n,yaw,yy:hP(x,n),a,c,cm:c,sit:1,out:1,sc:.98,pr:0,pm:0,w,wm:null,hs:0,tb:null})});
  [['Male_Adult_09',201.7,399.7,-2.3,'i1'],['Female_Adult_14',189.5,414.6,.1,'i2'],['Male_Adult_03',201,413,.3,'tx'],['Female_Adult_02',214.6,415.2,.4,'ls'],['Male_Adult_17',215.3,414.6,1.9,'i1'],['Female_Adult_14',200.2,397.6,.8,'i2']/* behind the hatch of the coffee van */].forEach(([m,x,n,yaw,c])=>{const a=AX[m];if(a===undefined)return;const w=wear(a);still({x,n,yaw,a,c,cm:c,w,wm:w})});_s=s0}
 /* at the doors behind Bobby Moore: two stewards at the security gates, and a few who wait at the belts or look round (4d). Dice of their own */
 {const s0=_s;[['Male_Adult_18',-1.1,150.7,1.4,'i1',2],['Female_Adult_12',-4.4,145.3,1.7,'i2',1],['Male_Adult_06',.7,147.6,-1.5,'i2'],['Female_Adult_03',1.4,147.9,-2.1,'ls'],['Male_Adult_12',-3.6,148.1,-1.6,'tx'],['Male_Adult_04',-6.0,147.8,-1.3,'i1'],['Female_Adult_05',-6.6,152.0,-.9,'ls'],['Male_Adult_20',-5.8,152.3,-2.3,'t1']].forEach(([m,x,n,yaw,c,hv])=>{const a=AX[m];if(a===undefined)return;const w=wear(a,hv?{hv:1}:{});still({x,n,yy:POD+.012,dk:1,yaw,a,c,cm:c,w,wm:w,...(hv?{hv}:{})})});_s=s0}
  /* the first people you meet: friends taking a picture of themselves with the ground behind them, two who photograph the arch, three who have found each other. Dice of their own, so nothing else moves */
 {const s0=_s,A_=n=>AX[n],knot=(cx,cn,kr,team,L)=>{if(!clearOf(cx,cn,kr))return;for(const q of STILL)if(q.mo&&Math.hypot(q.cx-cx,q.cn-cn)<kr+(q.kr||0)+.75)q.bad=1;else if(!q.mo&&!q.sit&&Math.hypot(q.x-cx,q.n-cn)<kr+.8)q.bad=1;const gr=[],S=L.map(([a,dx,dn,yaw,c,o],i)=>{const s=still({x:cx+dx,n:cn+dn,yaw,a:A_(a),team,k:L.length,gi:i,gr,cx,cn,c,mo:1,kr,sc:.96+i*.03,ph:.3*i,r:.9+.07*i,wp:.31*i,ls:3.7+i*2.9+Math.abs(cx),w:wear(A_(a),{m:1}),...o});s.cm=c;fan(s);s.pm&=PR_.SCARF;if(c==='dr')s.pm=PR_.CUP;if(s.cam)s.pm|=PR_.PHONE;return s});for(const s of S)if(s.of!==undefined)s.fx=S[s.of]};
  const N_=Math.PI/2;knot(-16.9,588.9,.78,0,[['Male_Adult_16',.10,.42,N_-.10,'i1',{cam:2}],['Female_Adult_08',-.42,.02,N_-.42,'i2',{of:0}],['Male_Adult_09',.50,-.06,N_+.30,'ls',{of:0}]]);
  knot(-9.9,586.9,.70,1,[['Female_Adult_17',-.34,-.05,-N_-.05,'i1',{cam:1}],['Male_Adult_20',.36,.12,-N_-.30,'i2',{}]]);
  knot(-7.0,590.2,.72,1,[['Male_Adult_01',-.42,-.30,.62,'t1',{}],['Male_Adult_18',.46,-.22,2.70,'ls',{}],['Female_Adult_12',.02,.46,-N_+.10,'dr',{}]]);_s=s0}
 /* the terrace above the steps on the day of the final: short queues at the turnstiles, friends who wait for the last one, some who photograph the arch over the doors, stewards at the gates and at the head of the stairs.
    The middle stays open, for those who walk in and for the bike. Dice of their own, so nobody else moves */
 {const s0=_s,r0=prs;_s=9137;prs=60413;const Y=ST1+.012,N_=Math.PI/2,free=(x,n,r)=>clearOf(x,n,r)&&!STILL.some(q=>!q.bad&&Math.abs(q.x-x)<5&&Math.abs(q.n-n)<5&&Math.hypot(q.x-x,q.n-n)<r+.5),
   one=(x,n,yaw,team,c,o)=>{const a=CROWD.FANS[prn()*CROWD.FANS.length|0],s=still({x,n,yy:Y,yaw,a,team,k:1,c,mo:1,cx:x,cn:n,kr:.3,sc:.95+prn()*.1,ph:prn(),r:.85+prn()*.3,wp:prn(),ls:prn()*99,w:wear(a,{m:1}),...o});s.qu=1;s.cm=c;fan(s);if(c==='tx')s.pm=PR_.PHONE;else if(c==='dr')s.pm=PR_.CUP;return s};
  // queues: whoever is first stands at the turnstile, the rest a good half metre behind each other and never quite in line
  for(const[x,L]of[[-17.4,8],[-15.4,6],[-7.6,9],[-1.6,5],[.2,8],[6.2,7]]){const Q_=[];let n=HALL[2]+1.6;const team=x<-5?1:0;for(let i=0;i<(FEW?L>>1:L);i++){const X=x+(prn()-.5)*.34,w=prn();if(free(X,n,.05))Q_.push(one(X,n,-N_+(prn()-.5)*.5,prn()<.9?team:null,w<.34?'i1':w<.62?'i2':w<.8?'ls':w<.93?'tx':'dr',{kr:.25}));n+=.74+prn()*.42}if(Q_.length>1)QUEUES.push({L:Q_,S:Q_.map(p=>[p.x,p.n]),W:[],t:0,k:0})}
  // friends, on both sides
  let k_=0;for(let t=0;t<260&&k_<(FEW?6:22);t++){const u=prn(),x=u<.46?lerp(-21.6,-13.5,prn()):u<.86?lerp(1.2,10.6,prn()):lerp(-11,-1.5,prn()),n=u<.86?lerp(189,228,prn()):lerp(192,221,prn()),v=prn(),k=v<.34?3:v<.64?4:v<.84?5:6,r=.36/Math.sin(Math.PI/k)+.05;
   if(!free(x,n,r+1.0)||x>4.2&&n<227/* the bag check, and the way to it */||x>-7&&x<1.5&&n>211/* a family with Bobby Moore behind them */)continue;k_++;const t0=prn()*6.28,team=x<-5?1:0,gr=[],sing=prn()<.35;for(let i=0;i<k;i++){const a=t0+i*6.283/k+(prn()-.5)*.1,R_=r*(.96+prn()*.22),w=prn(),c=i===0?'t1':w<.34?'ls':w<.54?'i1':w<.70?'i2':w<.88?'dr':'t2',s=one(x+Math.cos(a)*R_,n+Math.sin(a)*R_,a+Math.PI+(prn()-.5)*.5,team,c,{k,gi:i,gr,cx:x,cn:n,kr:r*1.12,dl:n>194?1:0});if(sing&&prn()<.7){s.cm=prn()<.6?'c1':'cl';s.pm&=PR_.SCARF}}}
  // photographs: one holds the telephone up, the others stand for it or look on. south: of the arch; north: of friends with the ground behind them
  for(const[x,n,south,team]of[[-17.6,214,1,1],[4.8,219,0,0],[-10.4,226,1,0],[2.4,206,1,1],[-14.6,196,0,1]].slice(0,FEW?2:5)){if(!free(x,n,.9))continue;const gr=[],y=south?-N_:N_,S=[[0,south?.1:.42,y,'i1',{cam:south?1:2}],[-.46,-.02,y+(south?.2:-.4),'i2',{}],[.48,.04,y-(south?.25:-.3),'ls',{}]].map(([dx,dn,yaw,c,o],i)=>one(x+dx,n+dn,yaw,team,c,{k:3,gi:i,gr,cx:x,cn:n,kr:.75,...o}));S[0].pm=S[0].pm&PR_.SCARF|PR_.PHONE;for(const q of S.slice(1)){q.pm&=PR_.SCARF;if(!south)q.fx=S[0]}}
  /* the landing on the stairs (n 239 to 242), after a photograph of a final (3c): three take a picture of themselves with the Way behind them, two over one telephone, one alone with his message */
  {const kn=(cx,cn,kr,team,L)=>{const gr=[],S=L.map(([a,dx,dn,yaw,c,o],i)=>{const s=still({x:cx+dx,n:cn+dn,yy:owY(cn+dn)+.01,yaw,a:AX[a],team,k:L.length,gi:i,gr,cx,cn,c,mo:1,kr,sc:.97+i*.02,ph:.3*i,r:.9+.07*i,wp:.31*i,ls:2.9+i*3.1+Math.abs(cx),w:wear(AX[a],{m:1}),...o});s.qu=1;s.cm=c;fan(s);s.pm&=PR_.SCARF;if(s.cam||c==='tx')s.pm|=PR_.PHONE;s.du=o.du||0;return s});for(const s of S)if(s.of!==undefined)s.fx=S[s.of]};
   /* each party at another depth, some down on the steps, so that the stairs and the crowd show between them */kn(-4.44,245.6,.39,1,[['Male_Adult_01',-.36,-.10,-N_+.14,'i1',{cam:2,du:2}],['Male_Adult_07',.02,.10,-N_-.16,'i1',{of:0,du:2}],['Male_Adult_20',.40,-.04,-N_-.42,'i2',{of:0,du:2}]]);
   kn(-2.83,241.95,.42,0,[['Female_Adult_12',-.20,0,-N_+.30,'tx',{du:1}],['Male_Adult_06',.24,-.07,-N_-.25,'i1',{du:1}]]);
   kn(-2.78,249.2,.28,1,[['Male_Adult_10',0,0,-N_-.35,'i1',{cam:1}]]);kn(-4.33,252.4,.45,0,[['Male_Adult_12',-.36,0,.25,'t1',{}],['Female_Adult_02',.36,.06,Math.PI-.3,'ls',{}]])}
  /* and on any day, where one first sees the arch from the station: one photographs it, the other waits (1b) */
  for(const[cx,cn,A_,B_,e]of[[-17.2,680.4,'Female_Adult_17','Male_Adult_20',1],[-9.6,566.5,'Male_Adult_16','Female_Adult_08',-1]]){if(!clearOf(cx,cn,.7)||STILL.some(q=>!q.bad&&Math.hypot(q.x-cx,q.n-cn)<1.5))continue;const gr=[];
   for(const[i,[a,dx,dn,yaw,c,o]]of[[A_,0,0,-N_-.03*e,'i1',{cam:1,du:2}],[B_,.72*e,.22,-N_-1.15*e,'i2',{}]].entries()){const s=still({x:cx+dx,n:cn+dn,yaw,a:AX[a],k:2,gi:i,gr,cx,cn,c,cm:c,kr:.6,sc:.97+i*.03,ph:.3*i,r:.9+.07*i,wp:.31*i,ls:43.1+i*3.7+cn%1,pr:i?0:PR_.PHONE,pm:i?0:PR_.PHONE,w:wear(AX[a]),...o})}}
  // stewards
  const A=[AX.Male_Adult_18,AX.Female_Adult_12,AX.Male_Adult_06,AX.Male_Adult_12,AX.Male_Adult_20];[[-17.6,179.6,N_-.2],[-10.9,179.6,N_+.15],[-.9,180.2,N_],[4.6,179.4,N_-.1],[-22.2,228.6,.5],[10.6,228.2,2.5],[-12.2,190.5,N_]].forEach(([x,n,yaw],i)=>{if(!free(x,n,.1))return;const a=A[i%A.length],w=wear(a,{hv:1});still({x,n,yy:Y,yaw,a,c:['i1','ls','i2'][i%3],hv:1,w,wm:w})});
  /* after dark on the day of the match (p.ev) people fill the plaza before they go home: dark coats close together, most of them looking at the stadium, a scarf here and there, stewards in yellow between them. By day they are not there at all.
     They stand thickest at the head of the stairs, close up to whoever comes up there (4c), singly and in twos to fours, half of them turned to each other; few behind, whom nobody sees. A way through stays open for the bike and the walkers: up the bike's strip of the stairs, straight on through the crowd and over to the middle behind it */
  {const C=CROWD.COATS,B_=STRIP+16.95/* the middle of the bike's strip */,way=n=>lerp(B_,.3,sst(215,203,n)),ok=(x,n,r)=>Math.abs(x-way(n))>r+1.25&&x<4.2/* the bag check */&&clearOf(x,n,r+.02)&&!STILL.some(q=>!q.bad&&!q.dl&&Math.abs(q.x-x)<4&&Math.abs(q.n-n)<4&&Math.hypot(q.x-x,q.n-n)<r+.46);
   [[-10.7,222.4],[-4.9,218.6],[-.6,221.6],[-12.9,217.9]].slice(0,FEW?3:4).forEach(([x,n],i)=>{if(!ok(x,n,.05))return;const a=A[[0,2,3,4][i]]/* long trousers at night */,w=wear(a,{hv:1});still({x,n,yy:Y,yaw:i%2?-N_+.2:N_-.3,a,c:['i2','i1','ls'][i%3],hv:1,w,wm:w,ev:1})});
   const one_=(x,n,yaw,team,c,o)=>{const a_=C[prn()*C.length|0],w=CROWD.coat(a_),a=CROWD.late(a_),s=still({x,n,yy:Y,yaw,a,team,k:1,c,mo:1,cx:x,cn:n,kr:.25,w,wm:w,ev:1,ph:prn(),r:.85+prn()*.3,wp:prn(),ls:prn()*99,...o});s.cm=c;s.pm=(c==='tx'||s.cam?PR_.PHONE:0)|(prn()<.42?PR_.SCARF:0);return s};
   for(const[M_,x0,x1,n0,n1,e]of[[FEW?15:66,-13.6,-2.4,217.2,225.4,.8],[FEW?4:16,-15,3.4,205,217,.7]])for(let t=0,k=0;t<1400&&k<M_;t++){const n=n0+(n1-n0)*Math.pow(prn(),e),x=lerp(x0,x1,prn()),u=prn(),K=u<.34?1:u<.70?2:u<.91?3:4,r=K<2?.02:.33/Math.sin(Math.PI/K);if(!ok(x,n,r))continue;const team=x<-5?1:0,v=prn();
    if(K<2){one_(x,n,v<.74?-N_+(prn()-.5)*.9:prn()*6.28,team,v<.36?'i1':v<.60?'i2':v<.82?'ls':'tx',v>.54&&v<.60?{cam:1}:{});k++;continue}
    const gr=[],t0=prn()*6.28;for(let i=0;i<K;i++){const a=t0+i*6.283/K+(prn()-.5)*.16,R_=r*(.98+prn()*.2);one_(x+Math.cos(a)*R_,n+Math.sin(a)*R_,a+Math.PI+(prn()-.5)*.5,team,i?(prn()<.5?'ls':prn()<.5?'i1':'i2'):'t1',{k:K,gi:i,gr,cx:x,cn:n,kr:r*1.1})}k+=K}
   /* and up on the terrace they stand along the rail, by twos and threes, and look down on all this. They are there by day as well, so their numbers begin where they always began, however the crowd below them is placed */
   _s=FEW?91692331:1797935485;prs=FEW?1967808955:211898198;
   for(let x=FEW?-26:-58,k=0;x<(FEW?16:50);){const K=1+(prn()*3.4|0);for(let i=0;i<K&&x<50;i++){if(x>8.6&&x<12.8){/* the corner beside the hall */x=12.8;continue}const E_=x=>x>GATE[0]-.3&&x<GATE[1]+.6?HALL[3]:alongX(TERN,x),a=E_(x-.4),b=E_(x+.4),n=Math.min(a,b,E_(x)),h=Math.atan2(.8,-(b-a)||1e-6),v=prn(),s=one(x-Math.cos(h)*.74,n-Math.sin(h)*.74,h+(prn()-.5)*.7,x<-5?1:0,v<.4?'i1':v<.62?'i2':v<.9?'ls':'tx',{yy:POD+.012,dk:1,cam:v>.36&&v<.43?1:0});if(s.cam)s.pm=s.pm&PR_.SCARF|PR_.PHONE;k++;x+=.56+prn()*.22}x+=1+Math.pow(prn(),1.4)*(FEW?12:8)}}
  /* a concert at the arena, on any evening that is not a match (p.av): two by two along the front from the doors (n 231.2) to the south, a loose tail, two at the doors who let them in, and friends on the square who still wait for somebody.
     Dark coats before the lit front (5b). The bronze plaques in the paving and the way up to them stay free. Placed last and by the numbers of this row, so nobody else in town changes */
  {const C=CROWD.COATS,ok=(x,n,r)=>clearOf(x,n,r+.02)&&!inWater(x,n,r+.4)&&bldTop(x,n)<-90&&!STILL.some(q=>!q.bad&&!q.mo&&Math.abs(q.x-x)<4&&Math.abs(q.n-n)<4&&Math.hypot(q.x-x,q.n-n)<r+.40),
    go_=(x,n,yaw,c,o)=>{const a_=C[prn()*C.length|0],w=CROWD.coat(a_),a=CROWD.late(a_),s=still({x,n,yaw,a,k:1,c,cx:x,cn:n,kr:.25,w,wm:w,av:1,ph:prn(),r:.85+prn()*.3,wp:prn(),ls:prn()*99,...o});s.cm=c;s.pr=s.pm=c==='tx'?PR_.PHONE:c==='dr'?PR_.CUP:0;return s};
   for(const[n,h]of[[232.9,.25],[229.5,-.2]]){const a=AX[n>231?'Male_Adult_18':'Male_Adult_12'],w=wear(a,{hv:1});if(ok(-160.9,n,.05))still({x:-160.9,n,yaw:h,a,c:n>231?'i2':'ls',hv:2,w,wm:w,av:1})}
   for(let n=228.3,i=0;n>204.5&&i<(FEW?14:34);i++){const two=prn()<.86,tail=sst(214,205,n),x=-160.75+Math.sin(n*.31)*.16+tail*(prn()-.3)*1.1,t=prn(),gr=[],talk=two&&t<.62,L=two?[-.31,.31]:[0];
    L.forEach((d,j)=>{const X=x+d+(prn()-.5)*.1,N=n+(prn()-.5)*.24,v=prn(),in_=j?1:-1;if(!ok(X,N,.03))return;go_(X,N,N_+(talk?in_*(.55+prn()*.5):(prn()-.5)*.6)+(prn()<.06?Math.PI:0),talk?(j===(t<.31?1:0)?'t1':'ls'):v<.34?'tx':v<.62?'i1':v<.84?'i2':'ls',two?{k:2,gi:gr.length,gr,cx:x,cn:n,kr:.4}:{})});n-=.72+prn()*.34+tail*prn()*.7}
   for(let t=0,k=0;t<1200&&k<(FEW?11:46);t++){/* a few by the arena, most where the square opens towards the station's side and they are seen dark against the front */const near=k>=(FEW?3:7),u=prn(),v_=prn(),x=near?lerp(-137,-97,v_):lerp(-155.5,-128,v_*Math.sqrt(v_)),n=near?lerp(243,281,u):lerp(208,252,u),K=2+(prn()*2.6|0),r=.34/Math.sin(Math.PI/K);if(!ok(x,n,r+.5)||onRoad(x,n)||Math.hypot(x+156.5,n-221)<4.5||Math.hypot(x+147,n-235.6)<4)continue;const gr=[],t0=prn()*6.28;
    for(let i=0;i<K;i++){const a=t0+i*6.283/K+(prn()-.5)*.2,R_=r*(1+prn()*.2),v=prn();go_(x+Math.cos(a)*R_,n+Math.sin(a)*R_,a+Math.PI+(prn()-.5)*.5,i?(v<.5?'ls':v<.7?'i1':v<.86?'i2':'tx'):'t1',{k:K,gi:i,gr,cx:x,cn:n,kr:r*1.1})}k+=K}}
  _s=s0;prs=r0}
 for(const s of STILL){if(!s.mo&&!s.hv&&!s.av){const pm=s.pm;fan(s);if(pm&(PR_.PHONE|PR_.CUP|PR_.DOG))s.pm=pm}if(!s.wm)s.wm=s.w;if(!s.cm)s.cm=s.c}
 bags(people);bags(STILL);ages(people);ages(STILL);
 /* people who stand together have something to do with each other: in three knots out of ten two bend over one telephone, in one of ten they take a picture of themselves (3c: of eleven parties on the landing, three). By their own numbers, so that nobody else moves */
 for(const s of STILL){const g=s.gr;if(!g||g[0]!==s||g.length<2||s.cam||s.hv||s.sit||s.qu&&g.length<3||g.some(q=>q.hv||q.bad||q.cam||q.fx)||s.kd===1||g[1].kd===1)continue;const u=s.ls*.7548777%1,selfie=u>=.32&&u<.42&&g.length<4;if(u>=.32&&!selfie)continue;
  const at=(q,sd,f,turn)=>{q.yaw=s.yaw+turn;q.x=q.gx=s.x+Math.cos(s.yaw)*f-Math.sin(s.yaw)*sd;q.n=q.gn=s.n+Math.sin(s.yaw)*f+Math.cos(s.yaw)*sd},e=u*50%1<.5?1:-1;at(g[1],e*.56,selfie?-.04:.05,selfie?e*-.22:e*-.42);if(selfie&&g[2])at(g[2],-e*.56,-.08,e*.24);
  for(const q of g){q.du=selfie?2:1;if(selfie){q.c=q.cm='i1';q.pm&=PR_.SCARF|PR_.PACK;q.pr&=PR_.PACK;if(q!==s)q.fx=s}}if(selfie){s.cam=2;s.pm|=PR_.PHONE;s.pr|=PR_.PHONE}}
 for(const s of STILL)if(s.fx&&s.fx.cam===2&&!s.sit){/* heads together: half a step behind the one with the telephone, shoulder against shoulder */const q=s.fx,c=Math.cos(q.yaw),i=Math.sin(q.yaw),l=(s.n-q.n)*c-(s.x-q.x)*i,e=l>0?1:-1,r=s.gr?s.gr.filter(o=>o.fx===q&&o.gi<s.gi&&o.se===e).length:0,f=.15+r*.03,w=.51+r*.47;s.se=e;s.yaw=q.yaw-e*(.16+r*.12);s.x=s.gx=q.x-c*f-i*e*w;s.n=s.gn=q.n-i*f+c*e*w}
 /* The day of the final: who stands about in the side streets, where nobody looks then, stands at the foot of the stairs instead (3c). The same people, by the same numbers of their own; where they stand on match day lies in p.M and is changed
    for where they stand now (swapPlaces), a round of friends together. The bike's way from Olympic Way to its strip of the stairs stays open */
 {const s0=prs;prs=90533;const P_=[];for(const p of STILL){if(p.mo||p.hv||p.sit||p.act||p.av||p.ev||p.qu||p.dl||p.bad||p.gr&&p.gr[0]!==p||(p.gr||[p]).some(q=>q.hv||q.sit))continue;if(Math.abs(p.x-owX(p.n))<70&&p.n>120&&p.n<830)continue;const g=p.gr||[p],cx=g.reduce((a,q)=>a+q.x,0)/g.length,cn=g.reduce((a,q)=>a+q.n,0)/g.length,r=Math.max(.05,...g.map(q=>Math.hypot(q.x-cx,q.n-cn)));
  for(let t=0;t<60;t++){const n=282.5+Math.pow(prn(),1.25)*40/* not where people come together for the strips of the stairs */,x=-7.2+(prn()-.5)*54;if(Math.abs(x-lerp(STRIP+16.95,owX(n),sst(268,300,n)))<r+2.3||onRoad(x,n)||!clearOf(x,n,r+.3)||bldTop(x,n)>-90||inWater(x,n,r+.3)||STILL.some(q=>!q.bad&&Math.abs(q.x-x)<5&&Math.abs(q.n-n)<5&&Math.hypot(q.x-x,q.n-n)<r+.8)||P_.some(q=>Math.hypot(q[0]-x,q[1]-n)<r+q[2]+.9))continue;
   P_.push([x,n,r]);for(const q of g){q.M=[x+q.x-cx,n+q.n-cn,q.cx===undefined?undefined:q.cx+x-cx,q.cn===undefined?undefined:q.cn+n-cn,undefined];q.at=false}MOVED.push(g);break}}prs=s0}
 /* a steward and a round of friends in whose reach a played scene comes by (moore and scarves, 17f_l8_match): a step aside, now that everybody is dressed */
 for(const[x,n,dx,dn]of[[-.9,180.2,.4,0],[5.42,396.85,.4,0]]){const p=STILL.find(q=>!q.bad&&(q.gx-x)**2+(q.gn-n)**2<.06);if(p)for(const o of p.gr||[p]){o.x=o.gx+=dx;o.n=o.gn+=dn;if(o.cx!==undefined){o.cx+=dx;o.cn+=dn}}}
 /* Slightly fewer (the owner, 24 December): whole parties, told by their own number, so that everybody else stays who and where they are. th 1: not there on a match day. Two in ten of the match crowd; ordinary days are quiet enough;
    never those at work, those who sit, queue or came out for the evening, and nobody in the side streets and squares, which are quiet enough and cost nothing. Those on Olympic Way walk on unseen instead, where it is widest and fullest, THIN below */
 {const nr=(x,n)=>Math.hypot(x+13,n-596)<132,u_=p=>(p.ls*.6180340+.37)%1,A_=[];
  for(const p of STILL){const g=p.gr||[p];if(g[0]!==p||g.some(q=>q.hv||q.act||q.sit||q.qu||q.ev||q.dk||q.dl||q.fx&&!g.includes(q.fx)||nr(q.x,q.n)||q.M||Math.abs(q.x-owX(q.n))>60))continue;const u=u_(p),t=u<.2?1:0;for(const q of g)q.th=t;if(!t)continue;
   /* and on a match day most of these stand in Arena Square instead, which was all but empty then */const s0=prs;prs=u*1e6|0;const cx=g.reduce((a,q)=>a+q.x,0)/g.length,cn=g.reduce((a,q)=>a+q.n,0)/g.length,r=Math.max(.05,...g.map(q=>Math.hypot(q.x-cx,q.n-cn)));
   for(let k=0;k<40;k++){const x=lerp(-134,-80,prn()),n=lerp(205,264,prn());if(onRoad(x,n)||!clearOf(x,n,r+.35)||bldTop(x,n)>-90||inWater(x,n,r+.3)||A_.some(q=>Math.hypot(q[0]-x,q[1]-n)<r+q[2]+1.1)||STILL.some(q=>!q.bad&&!q.av&&Math.abs(q.x-x)<5&&Math.abs(q.n-n)<5&&Math.hypot(q.x-x,q.n-n)<r+.8))continue;A_.push([x,n,r]);for(const q of g){q.th=0;q.M=[x+q.x-cx,n+q.n-cn,q.cx===undefined?undefined:q.cx+x-cx,q.cn===undefined?undefined:q.cn+n-cn,undefined];q.at=false}MOVED.push(g);break}prs=s0}
  /* and where the ride begins about one in seven less, only on a match day as well; but the first groups one meets stay as they were set there */
  for(const p of STILL){const g=p.gr||[p];if(g[0]!==p||g.some(q=>q.hv||q.act||q.sit||q.qu||q.ev||q.dk||q.dl||q.th||q.fx&&!g.includes(q.fx)||!nr(q.x,q.n)||q.M||Math.abs(q.x-owX(q.n))>60||Math.hypot(q.x+13,q.n-596)<15))continue;if(u_(p)<.15)for(const q of g)q.th=1}
  for(const p of people){const L=p.ld||p;if(L.dog||p.dog||p.l&&!p.rp)continue;const u=u_(L);if(u<.15)p.nom=1;else p.th=u<.2||p.jog?4:0}}
 // The crowd fans out as the Way opens onto the plaza. Draw from parties already
 // generated for the station, keeping their order, companions and pace. They take
 // the wider lines on both sides, leaving the route ahead of a bicycle clear.
 for(const p of people){
  const L=p.ld||p;
  if(p.ld){
   if(L.th===3){
    p.nom=0;p.th=3;p.om=L.om+p.o-L.o;
    if(!L.keep)p.n=L.n+p.go
   }
  }else if(p.nom&&!p.l&&!p.dog&&!p.bug&&!p.jog&&p.ls*.487398%1<(FEW?.61:.86)){
   p.nom=0;p.th=3;
   const side=p.o<0?-1:1;
   p.om=side*(1.09+8.23*(p.ls*.324717957%1)+Math.min(Math.abs(p.o)*.095,1.4));
   // A trainful arriving together. Concentrate the extra groups in the open
   // stretch before the steps. Only move people who never appear on a normal day.
   // Keep the people who already walk this section and all family spacings.
   if(!p.keep&&(p.n<270||p.n>463))p.n=282+175*(p.ls*.73175%1)
  }
 }
}
// Match-only parties. Sample the length of the procession separately from its
// width. More walkers fit on the steps, since the climb takes twice as long.
// Use a private random sequence to preserve every existing party and outfit.
function arrivals(){
 const count=FEW?650:1840,first=NP;
 CROWD.aside(1923,()=>{
  const gait=['w1','w2','w3','wq','ws'],fans=CROWD.FANS;
  while(people.length<first+count){
   const j=people.length-first,u=prn(),v=prn();
   // Arrivals slow to find their stair lane in front of the banks of
   // railings. Farther back, two sides of the crowd leave a broader gap.
   const base=u<.14?233+v*32:u<.31?265+v*28:u<.47?293+v*60:u<.53?353+v*103:
    u<.85?456+v*179:635+v*109;
   const side=(prn()-.5)*2*(base<265?11.8:base<300?10.1:base<360?9.2:9.4);
   const size=Math.min(first+count-people.length,prn()<.45?1:prn()<.78?2:3);
   const team=prn()<(side<0?.27:.69)?0:1,pace=.94+prn()*.53;
   // Some singles and pairs double back to the station, mostly by the
   // outside of the Way. Use the same homeward route as after the match.
   const back=size<3&&(j+51)*.754877666%1<(Math.abs(side)>3?.24:.055)*(base<286?.34:1);
   let leader=null;
   for(let g=0;g<size;g++){
    const sd=g===1?1:g===2?-1:0,go=sd*(.13+prn()*.49),o=side+sd*(.71+prn()*.15);
    const p=PSN({n:base+go,o,b:false,wi:first+j,sd,go,ld:leader,a:fans[prn()*fans.length|0],team,sc:.95+prn()*.10});
    CROWD.body(p);p.pr=prn()<.17?PR_.PACK:0;CROWD.fan(p);
    p.w=p.wm;p.ad=p.am;p.od=p.om=o;p.th=2;p.hm=p.ho=p.counter=back;
    p.c=p.cm=gait[prn()*gait.length|0];
    const A=AV[p.am],c=A.cl[p.c];
    p.st=c.st*A.sc*p.sc;p.v0=p.st/c.dur;
    p.v=p.va=pace;p.vl=p.gx=p.gn=p.vx=p.vn=p.hy=0;p.ph=prn();p.ls=prn()*99;
    if(!leader){leader=p;p.fol=size>1?1:0}
    people.push(p)
   }
  }
 });
 NP=people.length
}
arrivals();
// Supporters arrive from several routes. Their original neighbours are
// often miles apart by the time fans and their companions have been placed
// on the Way. Distribute the cuts of the match kits *after* this placement,
// before anyone is seen. Never change a head while someone is passing.
function neighbours(){
 const sets={
  m:[AX.Male_Adult_01,AX.Male_Adult_06,AX.Male_Adult_09,AX.Male_Adult_10,AX.Male_Adult_16,
   AX.Male_Adult_18,AX.Male_Adult_20,AX.Male_Adult_12,AX.Male_Adult_04],
  f:[AX.Female_Adult_08,AX.Female_Adult_12,AX.Female_Adult_17,AX.Female_Adult_05,AX.Female_Adult_14]
 };
 const H=new Int32Array(4096).fill(-1),N=new Int32Array(NP),clear=new Float32Array(AV.length);
 const X=new Float32Array(NP),shade=new Uint8Array(AV.length),coats=new Float32Array(AV.length);
 for(let i=0;i<NP;i++){
  const p=people[i];
  if(p.nom||p.l||p.jog||p.dog||p.bug||p.hv||p.act||p.kd||p.tw||p.am===CROWD.veil||!p.wm)continue;
  const w=p.wm,x=X[i]=p.om+Math.sin(p.wi)*.6,n=p.n,j0=Math.floor(x*.25),k0=Math.floor(n*.25);
  clear.fill(16);coats.fill(16);
  for(let j=j0-1;j<=j0+1;j++)for(let k=k0-1;k<=k0+1;k++)
   for(let l=H[(j&63)|((k&63)<<6)];l>=0;l=N[l]){
    const q=people[l],a=q.am,d=(X[l]-x)**2+(q.n-n)**2;
    if(d<clear[a]){clear[a]=d;shade[a]=q.wm[6]}
    const b=q.winterCut??a;
    if(d<coats[b])coats[b]=d
   }
  let a=p.am;
  if(clear[a]<10){
   const cuts=sets[AV[a].g],start=(p.ls*49%1)*cuts.length|0;
   for(let j=0;j<cuts.length;j++){
    const choice=cuts[(start+j)%cuts.length];
    if(clear[choice]>clear[a]&&(!w[13]||CROWD.SHORTY.has(choice)))a=choice;
    if(clear[a]>=15.99)break
   }
   if(a!==p.am){
    p.am=a;
    // Preserve face, complexion and colours of the team. Only retain
    // headwear if it fits the hair of the new cut.
    if(AV[a].hg.zz>=.108||a===AX.Male_Adult_09||a===AX.Male_Adult_18||a===AX.Male_Adult_20)p.axm&=~68
   }
  }
  if(clear[a]<10&&shade[a]===w[6]){
   if(p.wm===p.w)p.wm=w.slice();
   p.wm[6]=w[6]===1?2:w[6]===2&&w[14]%16<3?3:1
  }
  // Choose the second outfit in this neighbourhood too. Under an
  // overcoat a t-shirt and a skirt can both need a different silhouette.
  if(CROWD.bare.has(a)||CROWD.shirt.has(a)&&(w[13]||p.ls*3.7%1<=.84)){
   const L=CROWD.layers[AV[a].g],start=(p.ls*37%1)*L.length|0;
   let b=L[start];
   for(let j=1;j<L.length&&coats[b]<15.99;j++){
    const c=L[(start+j)%L.length];
    if(coats[c]>coats[b])b=c
   }
   p.winterCut=b
  }
  const cell=(j0&63)|((k0&63)<<6);
  N[i]=H[cell];H[cell]=i
 }
}
neighbours();
// London Designer Outlet. The arcade sits just south of the imported
// outdoor walking routes. Both shopfronts have a clear band between the
// middle of the covered walkway and the windows, including at the ends.
function shoppers(){
 const l=[-339.8,31.81,-279.2,33.68],L=Math.hypot(l[2]-l[0],l[3]-l[1]);l.covered=true;
 // Distance from west, shop side, direction, gait and body. Some have
 // picked up a second paper bag, one is on the phone, two stroll together.
 const rows=[[3,1.7,1,'wb',16],[10,-2.3,-1,'ws',6],[10.4,-1.47,-1,'w2',22],
  [16,1.94,-1,'wt',12],[26,-1.65,1,'wb',19],[36,1.6,-1,'wb',8],
  [42,-2,1,'ws',21],[47,2.18,1,'w1',1],[47.3,1.34,1,'wq',15],
  [55,-1.73,-1,'wb',24]];
 CROWD.aside(772,()=>{
  let previous;
  for(let i=0;i<rows.length;i++){
   const [s,o,d,k,a]=rows[i],ld=i===2||i===8?previous:null;
   const p=PSN({l,L,hw:2.55,s,o,d,a,sc:.94+prn()*.13,wi:NP+i,ls:prn()*99});
   CROWD.body(p);p.ad=p.am=p.a;p.w=p.wm=CROWD.wear(a);p.c=p.cm=k;p.od=p.om=o;
   p.keep=true;p.pm=p.pr=k==='wb'?PR_.BAG:k==='wt'?PR_.PHONE:0;
   p.bk=i===0?2:i===4?7:i===5?8:i===9?13:-1;
   if(p.pr){p.ax&=~16;p.axm=p.ax}
   const A=AV[a],c=A.cl[k];p.st=c.st*A.sc*p.sc;p.v0=p.st/c.dur;
   p.v=p.va=ld?ld.v:k==='wt'?.85:1.04+prn()*.23;
   p.vl=p.gx=p.gn=p.vx=p.vn=p.hy=0;p.ph=prn();
   if(ld){p.ld=ld;p.go=s-ld.s;p.sd=Math.sign(o-ld.o);ld.fol=1}
   people.push(previous=p)
  }
 });
 NP=people.length
}
shoppers();
/* things people carry, and the soft dark under their feet */
/* A rucksack, drawn on two plain rounded shapes: q runs along its length, side and depth. A zip over the top, piping where the panels meet, a pocket with its own zip, net pockets and a strap at the sides,
   and the creases of something half full. packH: how high the cloth stands, in metres */
const PACKGL=`float packH(vec3 p){float s=step(.105,abs(p.z)),y=p.y+.095,f=vn(vec2(p.z*13.+p.x*9.,y*24.+p.z*6.)),g=vn(vec2(p.z*7.-y*5.,y*11.+p.x*17.)+3.);float h=(1.-abs(2.*f-1.))*(1.-abs(2.*f-1.))*.0030*(.35+.65*smoothstep(.02,.16,abs(y-.02)))+g*.0045;h-=.0016*(1.-smoothstep(.001,.006,abs(p.x+.235-.02*sin(y*6.))))*step(-.27,p.x);h+=.0012*(1.-smoothstep(.010,.013,abs(y-.075)))*s;return h;}
void packC(inout vec3 c,float px){vec3 p=vL;float y=p.y+.095,az=abs(p.z),s=smoothstep(.104,.112,az),fz=(1.-smoothstep(.0015,.006,px)),e=px+.0006;float zp=abs(p.x+.235-.02*sin(y*6.));float pk=step(p.x,-.262)*step(y,.008);
 c*=.90+.16*vn(vec2(p.z*9.,y*13.)+p.x*8.);c*=1.-.34*(1.-smoothstep(-.215,-.10,y))*.8;/* grubby at the foot */
 if(pk<.5){c*=1.-.55*(1.-smoothstep(.0030-e*.5,.0045+e,zp))*step(-.16,y);c=mix(c,vec3(.30),fz*(1.-smoothstep(.0006,.0014+e,zp))*step(.5,fract((y+p.z)*230.))*.7*step(-.16,y));/* zip */c*=1.-.28*(1.-smoothstep(.001,.003+e,abs(p.x+.165)))*s;
  float net=s*step(y,-.055-.25*(p.x+.205));c=mix(c,c*.45+.012*step(.5,fract((p.x+y)*210.))*fz,net*.8);c*=1.-.6*(1.-smoothstep(.004,.006+e,abs(y+.055+.25*(p.x+.205))))*s;
  float st=s*(1.-smoothstep(.0115-e,.0125+e,abs(y-.075)));c=mix(c,vec3(.022),st);c=mix(c,vec3(.05),st*(1.-smoothstep(.014,.016,abs(p.x+.200))));}
 else{float ed=max(abs(p.z)/.098,abs(y+.100)/.092);c*=1.-.35*(1.-smoothstep(.0,.035,abs(ed-.97)));float z2=abs(y+.022+p.z*p.z*1.6);c*=1.-.6*(1.-smoothstep(.0028,.0042+e,z2))*step(az,.088);c=mix(c,vec3(.32),fz*(1.-smoothstep(.0006,.0013+e,z2))*step(.5,fract(p.z*230.))*step(az,.086)*.7);}
 c*=1.-.25*(1.-smoothstep(.0,.02,abs(y-.008)))*step(p.x,-.255);/* the shade above the pocket */}
`;
const KIT=(()=>{
 // A rounded box comes as one separate vertex per triangle corner, mainly for
 // texture seams. Bags use their rest position for texture coordinates. Weld
 // coincident corners after shaping the cloth so it bends smoothly into the seams.
 function weld(g){
  if(g.index)return;
  const p=g.attributes.position.array,N=p.length/3,I=new Uint16Array(N),M=new Map();
  let n=0;
  for(let j=0;j<N;j++){
   const i=j*3,key=(Math.round(p[i]*20000)*65536+Math.round(p[i+1]*20000))*65536+Math.round(p[i+2]*20000),q=M.get(key);
   if(q!==undefined)I[j]=q;
   else{
    M.set(key,n);I[j]=n;
    p[3*n]=p[i];p[3*n+1]=p[i+1];p[3*n+2]=p[i+2];n++
   }
  }
  g.setAttribute('position',new THREE.BufferAttribute(p.slice(0,n*3),3));
  g.deleteAttribute('normal');g.setIndex(new THREE.BufferAttribute(I,1));g.computeVertexNormals()
 }
 const G=Array.from({length:9},()=>[]),add=(m,k,g,x=0,y=0,z=0,c=.5,t=0)=>{
  weld(g);g.translate(x,y,z);
  const n=g.attributes.position.count,q=new Float32Array(n*3);
 for(let i=0;i<n;i++){q[i*3]=k;q[i*3+1]=typeof c==='function'?c(g.attributes.position.array,i*3):c;q[i*3+2]=t}g.setAttribute('aK',new THREE.BufferAttribute(q,3));for(const a of Object.keys(g.attributes))if(!['position','normal','aK'].includes(a))g.deleteAttribute(a);G[m].push(g)},bx=(a,b,c)=>new THREE.BoxGeometry(a,b,c),rb=(a,b,c,r)=>new RoundedBoxGeometry(a,b,c,2,r);
 // aK: kind, shade (0-1 of the instance colour, >1 white, <0 black), glow
 add(0,0,new RoundedBoxGeometry(.010,.152,.074,1,.004),0,0,0,-1);add(0,0,bx(.002,.138,.066),.0055,0,0,-1,1);
 add(0,1,new THREE.CylinderGeometry(.041,.030,.115,12),0,.01,0,2);add(0,1,new THREE.CylinderGeometry(.0385,.0365,.045,12,1,true),0,.012,0,.9);add(0,1,new THREE.CylinderGeometry(.043,.043,.012,12),0,.072,0,-.6);
 /* bags hang and give: narrow above, full below, creased, no two corners alike. 2 paper, 3 cloth, 5 a holdall */
  const sag=(g,f)=>{const p=g.attributes.position.array;for(let i=0;i<p.length;i+=3)f(p,i);if(g.index)g.computeVertexNormals();return g};
  {const b=sag(new RoundedBoxGeometry(.11,.27,.23,3,.018),(p,i)=>{const h=p[i+1]/.27+.5,z=p[i+2],y=p[i+1];p[i]*=1.12-h*.42+.10*Math.sin(z*31+h*5);p[i+2]*=1.02-h*.10;p[i]+=.007*Math.sin(y*37+z*19);p[i+1]+=(h>.8?-.016*Math.cos(z*20):0)+(h<.2?.008*Math.cos(z*26+1):0)});add(0,2,b,0,-.30,0,(p,i)=>p[i+1]>-.19?.78:1);for(const s of[-1,1])add(0,2,new THREE.TorusGeometry(.062,.0035,4,10,Math.PI).rotateY(Math.PI/2).scale(1,2.6,1),s*.026,-.165,0,.35)}
  {const b=sag(new RoundedBoxGeometry(.17,.17,.36,3,.07),(p,i)=>{const z=p[i+2]/.18;p[i+1]+=.022*z*z*(p[i+1]>0?1:.6)-.004*Math.sin(p[i+2]*60);p[i]*=1-.18*z*z+.05*Math.sin(p[i+2]*44)});add(0,5,b,0,-.265,0,1);for(const s of[-1,1])add(0,5,new THREE.TorusGeometry(.085,.007,4,10,Math.PI).rotateY(Math.PI/2).scale(1,2.1,1),s*.04,-.185,0,.55)}
 {const b=sag(new RoundedBoxGeometry(.10,.29,.30,3,.028),(p,i)=>{const h=p[i+1]/.29+.5,z=p[i+2]/.15;p[i]*=1.45-h*1.15+.12*Math.sin(z*6+h*4);p[i+2]*=1-.16*h*h-.05*Math.sin(h*6);p[i]+=.010*Math.sin(h*7+z*3);p[i+1]-=(1-z*z)*.030*h-(1-h)*z*z*.030});add(0,3,b,0,-.375,0,.95);for(const s of[-1,1])add(0,3,new THREE.TorusGeometry(.085,.006,4,10,Math.PI).rotateY(Math.PI/2).scale(1,2.6,1),s*.010,-.222,0,.8)}
  /* 6 a paper bag from a shop: crisp, folded in at the narrow sides, one sees into it from above; 7 a flat case for papers or a computer */
  {const b=sag(new THREE.BoxGeometry(.115,.33,.27,4,6,4),(p,i)=>{const h=p[i+1]/.33+.5,e=Math.abs(p[i+2])>.134?1-Math.abs(p[i])/.0575:0;p[i+2]-=Math.sign(p[i+2])*e*.020*h;p[i]*=1-.10*h+.05*Math.sin(p[i+2]*23+h*4)*h;p[i+1]+=h>.99?.003*Math.sin(p[i+2]*31):0});add(0,6,b,0,-.335,0,(p,i)=>p[i+1]>-.172?.22:.95+.05*Math.sin(p[i+2]*40));for(const e of[-1,1])add(0,6,new THREE.TorusGeometry(.050,.0028,4,10,Math.PI).rotateY(Math.PI/2).scale(1,3.1,1),e*.030,-.172,0,.62)}
  {add(0,7,sag(new RoundedBoxGeometry(.070,.285,.385,3,.022),(p,i)=>{p[i]*=1-.12*Math.cos(p[i+2]*8)*(p[i]>0?1:.4)}),0,-.225,0,1);add(0,7,new RoundedBoxGeometry(.020,.17,.31,2,.009),.036,-.262,0,.86);for(const e of[-1,1])add(0,7,new THREE.TorusGeometry(.055,.0065,5,10,Math.PI).rotateY(Math.PI/2).scale(1,1.45,1),e*.016,-.084,0,.7)}
  /* 8 something to eat, half out of its paper */
  add(0,8,sag(new THREE.CylinderGeometry(.031,.022,.095,10,3),(p,i)=>{const a=Math.atan2(p[i+2],p[i]);if(p[i+1]>.04)p[i+1]+=.008*Math.sin(a*3+1);p[i]*=1+.06*Math.sin(a*5+p[i+1]*60)}),0,-.012,0,2);add(0,8,sag(new THREE.SphereGeometry(.029,10,6),(p,i)=>{p[i+1]=p[i+1]*1.25-Math.max(0,p[i+1]-.012)*.9*(1+Math.sin(p[i]*160)*.35)}),0,.042,0,(p,i)=>p[i+1]>.058?.62:1.02);
 if(!mobile){
  // A folded knit between the two palms, with short ends hanging
  // freely. Each gathered grip lies at z = +/- .5 in this frame.
  const g=new THREE.PlaneGeometry(1.6,.126,32,5),q=g.attributes.position.array;
  add(0,9,g,0,0,0,1,-7);
  const k=g.attributes.aK.array;
  for(let i=0;i<q.length;i+=3){
   const u=q[i],a=Math.abs(u),v=q[i+1],edge=v/.063;
   const end=Math.max(0,a-.5),middle=Math.max(0,1-4*a*a);
   const width=.34+.66*Math.min(1,Math.abs(a-.5)*8);
   const fold=Math.sin(2.7*edge+u*8)*.008+.004*Math.sin(edge*6-u*11);
   q[i]=width*fold+.011*middle*Math.cos(19*u)+end*.11;
   q[i+1]=width*v*(end?.23:1)-middle*.085-end*.75;
   q[i+2]=end?Math.sign(u)*(.5+.077*(1-Math.exp(-end*17))+width*v*.72):u;
   k[i+1]=.92+.08*edge;k[i+2]=-7+u
  }
  g.computeVertexNormals()
 }
 // Most of these pieces used to have two or three times as many
 // triangles as the person wearing them. Keep their construction, colours
 // and animation at both resolutions. Beyond an arm's reach fewer edges
 // describe the curvature and the metal fastenings are subpixel.
 for(let low=0;low<2;low++){
   // scarf: a folded strip wound once round the neck, two ends down the chest. Bars, ribs and fringe are drawn by the shader (glow slot -2 along the loop, -3 down an end)
  {const P=[],ix=[],N=low?12:mobile?20:26,M_=low?5:8;for(let i=0;i<=N;i++)for(let j=0;j<M_;j++){const a=i/N*6.2832,b=j/M_*6.2832,cb=Math.cos(b),sb=Math.sin(b),wr=Math.sin(a*7+b)*.0035+Math.sin(a*3+1)*.003,rx=.013+wr*.6+(j%2)*.0015,ry=.036+Math.sin(a*2)*.004;P.push(Math.cos(a)*(.078+cb*rx+Math.max(0,-sb)*.012)+.004,.052+sb*ry-Math.cos(a)*.052+Math.sin(a*3)*.004+wr,Math.sin(a)*(.082+cb*rx+Math.max(0,-sb)*.012))}for(let i=0;i<N;i++)for(let j=0;j<M_;j++){const a=i*M_+j,b=i*M_+(j+1)%M_;ix.push(a,b,a+M_,b,b+M_,a+M_)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(ix);g.computeVertexNormals();add(low?4:0,4,g,0,0,0,1,-2);
   // Two tapered folds pressed together at the neck and falling away as
   // the cloth clears the collar. Work from the top so the fringes can
   // swing freely. A distinct ridge continues down each fold to the hem.
   for(const s of[-1,1]){
    const L=s>0?.352:.444,e=new THREE.BoxGeometry(.014,L,.107,1,low?4:mobile?7:11,low?3:mobile?4:6),q=e.attributes.position.array;
    for(let i=0;i<q.length;i+=3){
     const t=(L/2-q[i+1])/L,z=q[i+2],u=z/.0535,h=Math.min(1,2.9*t),n=h*h*(3-2*h);
     // Let the folds open at the centre as each end widens.
     // The inside edges otherwise cut through each other as they swing.
     const center=s*(.034+t*(s>0?.022:.031)+.015*n)+.007*Math.sin(t*5+s*1.3);
     const loose=.44+.43*n+.055*Math.sin(t*9+s);
     const drape=.087+.054*Math.sin(Math.min(1,2.21*t)*1.57)+.013*Math.max(t-.62,0);
     const ridge=.009*Math.sin((u*1.3+s*t)*3.5)+.003*Math.sin(u*9-t*5);
     q[i]=q[i]*(1-.42*Math.pow(Math.abs(u),4))+drape+ridge*(1.45-.6*n)+s*.006+u*.009*Math.sin(t*5+s*1.6);
     q[i+2]=center+z*loose;
     q[i+1]=.018-L*t+u*(.008*s+.013*Math.sin(7*t+s))-.010*Math.pow(Math.abs(u),2)
    }
    e.computeVertexNormals();add(low?4:0,4,e,0,0,0,(p,i)=>.72+.27*Math.min(1,Math.max(0,-p[i+1]*4.3)),-3-L)
   }}
{add(low?5:1,0,sag(new RoundedBoxGeometry(.17,.43,.285,low?1:PHONE?2:3,.075),(p,i)=>{const h=p[i+1]/.215;p[i]=p[i]*(1-.16*h)-(p[i]<0?(1-h*h)*.012:0);p[i+2]*=1-.10*Math.max(0,h)+Math.sin(p[i+1]*31)*.012;p[i+1]-=Math.abs(p[i+2])*.05+Math.max(0,h)*(p[i]<0?.022:0)+(h>.6?p[i+2]*p[i+2]*.9:0);/* heavy below, slack above */if(p[i]<0&&h<.1)p[i]-=.012*(1-Math.abs(h+.45)*1.4);/* the side that lies on the back is soft: it fills the hollow between the shoulder blades */if(p[i]>.02)p[i]+=.05*Math.min(1,(p[i]-.02)/.04)}),-.205,-.095,0,1,-9);add(low?5:1,0,sag(new RoundedBoxGeometry(.065,.20,.215,low?1:PHONE?2:3,.030),(p,i)=>{p[i+2]*=1-.10*p[i+1]/.1;p[i]-=(p[i]<0?.010*(1-p[i+1]/.1):0)}),-.288,-.195,0,.9,-9);if(!low)add(low?5:1,0,new THREE.TorusGeometry(.028,.006,4,8,Math.PI).rotateY(Math.PI/2),-.16,.115,0,.5);}
 // The canopy bows between eight ribs. Rain stress pulls each tip out and down.
 {
  const N=low||mobile?16:32,M_=low?3:5,g=new THREE.BufferGeometry(),P=[0,.856,0],ix=[];
  for(let j=1;j<=M_;j++)for(let i=0;i<N;i++){
   const a=i/N*Math.PI*2,t=j/M_,rib=Math.pow(Math.cos(a*4),4),r=.495*t*(1-.093*t*(1-rib));
   const y=.856-.194*t*t-.047*rib*t-.030*t*t*t*t+.006*t*Math.sin(a*3);
   P.push(r*Math.cos(a),y,r*Math.sin(a));
   const b=(j-1)*N+i+1,c=b-i+(i+1)%N;
   if(j===1)ix.push(0,c,b);else ix.push(b-N,c-N,c,b-N,c,b)
  }
  g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(ix);g.computeVertexNormals();
  add(low?6:1,1,g,0,0,0,1,-12);
  add(low?6:1,1,new THREE.CylinderGeometry(.0064,.0079,.91,6,1,true),0,.414,0,-.6);
  if(!low)add(low?6:1,1,new THREE.CylinderGeometry(.014,.012,.10,8),0,-.01,0,-.7);
  if(!low)add(low?6:1,1,new THREE.CylinderGeometry(.010,.021,.044,8),0,.868,0,-.6);
  if(!low&&!mobile)for(let i=0;i<8;i++){
   const a=i*.785398;
   add(low?6:1,1,new THREE.CylinderGeometry(.0028,.0022,.295,4,1,true).rotateZ(-.920).rotateY(-a),.117*Math.cos(a),.696,.117*Math.sin(a),-.56)
  }
 }
 }
 add(1,2,new THREE.CylinderGeometry(.0055,.0055,1,5),0,.5,0,1);
 /* worn things, set 2, in the frame of the head or chest at rest: 0 sunglasses 1 headphones 2 cap 3 lanyard 4 bag across the body 6 bucket hat. Hats and headphones are unit size and stretched to fit each head */
 {const rib=(pts,w,up)=>{const cv=new THREE.CatmullRomCurve3(pts.map(q=>new V3(...q))),N=16,P=[],ix=[],t=new V3(),u=new V3();for(let i=0;i<=N;i++){const c=cv.getPoint(i/N);cv.getTangent(i/N,t);u.set(...up).cross(t).normalize().multiplyScalar(w);P.push(c.x-u.x,c.y-u.y,c.z-u.z,c.x+u.x,c.y+u.y,c.z+u.z);if(i<N){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(ix);g.computeVertexNormals();return g};
  // From the hinge round the temple, then down behind the ear. A
  // straight arm used to end in mid-air several cm short of the helix.
  const temple=(e,z,y,h)=>{
   const Q=[[-.016,z,y,1],[-.024,.062,y,1.04],[-.062,.068,y-.0005,.72],
    [-.112,.071,y-.003,.77],[-.128,.071,y-.008,.75],[-.140,.069,y-.022,.67]],P=[],I=[];
   for(let i=0;i<Q.length;i++){
    const [x,r,t,m]=Q[i];
    for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1]])P.push(x,t+u*h*m,r*e+v*.0013);
    const j=i*4;
    if(i>0)for(let k=0;k<4;k++){
     const a=j+k,b=j+(k+1)%4;I.push(a-4,a,b-4,b-4,a,b)
    }
    if(!i)I.push(0,1,2,0,2,3);
    if(i===Q.length-1)I.push(j,j+2,j+1,j,j+3,j+2)
   }
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g
  };
  for(const e of[-1,1]){const sq=(g,m)=>{const p=g.attributes.position.array;for(let i=0;i<p.length;i+=3){const a=Math.atan2(p[i+1],p[i]*1),k=1/Math.pow(Math.pow(Math.abs(Math.cos(a)),3.2)+Math.pow(Math.abs(Math.sin(a)),3.2),1/3.2),up=p[i+1]/.02;p[i]*=k*1.16*m*(1+.07*up);p[i+1]*=k*.86*m;p[i+2]-=p[i]*p[i]*5}g.computeVertexNormals();return g.rotateY(Math.PI/2).rotateY(-e*.14)};add(2,0,sq(new THREE.CircleGeometry(.0215,20),1),-.0155,-.001,e*.0335,1,-15);add(2,0,sq(new THREE.TorusGeometry(.0222,.0019,4,22),1),-.0145,-.001,e*.0335,-1);add(2,0,temple(e,.056,.008,.0034),0,0,0,-1)}add(2,0,bx(.004,.0045,.018),-.0115,.008,0,-1);
  // 5 and 7: spectacles, round or squarer. Thin rims, so they cost a few triangles and read as wire
   for(const[k,n,sq]of[[5,14,0],[7,14,1]]){for(const e of[-1,1]){const g=new THREE.TorusGeometry(.0215,k===5?.0011:.0019,4,n*2),p=g.attributes.position.array;for(let i=0;i<p.length;i+=3)if(sq){const r=Math.hypot(p[i],p[i+1]),a=Math.atan2(p[i+1],p[i]),m=1/Math.pow(Math.pow(Math.abs(Math.cos(a)),4)+Math.pow(Math.abs(Math.sin(a)),4),.25);p[i]*=m*1.08;p[i+1]*=m*.80}g.rotateY(Math.PI/2).rotateY(-e*.12);add(2,k,g,-.014,.001,e*.0325,1);add(2,k,temple(e,sq?.052:.051,.006,sq?.002:.0012),0,0,0,1)}add(2,k,bx(.0022,.0022,.020),-.0105,.006,0,1)}
   add(2,1,new THREE.TorusGeometry(1,.055,5,18,Math.PI).rotateY(Math.PI/2),0,0,0,.9);for(const e of[-1,1]){add(2,1,new THREE.CylinderGeometry(.34,.40,.22,12).rotateX(1.5708),0,-.02,e*.98,1);add(2,1,new THREE.CylinderGeometry(.38,.38,.12,12).rotateX(1.5708),0,-.02,e*.86,-.6)}
  const cap_=(g,f)=>{const p=g.attributes.position.array;for(let i=0;i<p.length;i+=3)f(p,i);g.computeVertexNormals();return g},dome=(a)=>new THREE.SphereGeometry(1,18,7,0,6.2832,0,a);add(2,2,cap_(new THREE.SphereGeometry(1,24,10,0,6.2832,0,1.60),(p,i)=>{const h=p[i+1],r=Math.hypot(p[i],p[i+2])||1e-6,k=Math.pow(Math.max(0,1-Math.pow(Math.max(0,h),2.6)),.46)/Math.max(r,1e-6)*(r>1e-4?1:0);p[i]*=k;p[i+2]*=k;const fr=Math.max(0,p[i]/1);p[i+1]=h*.90+fr*fr*.05*(h>.1?1:0);if(p[i]<-.7&&h<.3)p[i+1]+=.10*(-p[i]-.7)}),0,0,0,1,-1);add(2,2,new THREE.SphereGeometry(.055,8,4),0,.905,0,.8,-1);
  {const P=[],ix=[],edge=[],N=12;
   // Roll the visor up against the inside wall of the cap, aligning its
   // first two rows with the curved lower seam. A bound edge follows the lip.
   for(let i=0;i<=N;i++){
    const a=(i/N-.5)*1.94,f=Math.cos(a),s=Math.sin(a);
    for(const t of[0,.18,.58,1]){
     const r=.94+t*(.68-.36*s*s),x=f*r,y=.062-.128*t-.32*s*s*t-.078*Math.min(1,t*6),z=s*r;
     P.push(x,y,z);
     if(t===1)edge.push(new V3(x,y,z))
    }
   }
   for(let i=0;i<N;i++)for(let j=0;j<3;j++){const a=i*4+j;ix.push(a,a+4,a+1,a+1,a+4,a+5)}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(ix);g.computeVertexNormals();
   add(2,2,g,0,0,0,.9,-1);add(2,2,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(edge),14,.018,4),0,0,0,.78,-1)
  }
  {const P=[],ix=[],N=26,pr=[[0,.80],[.45,.80],[.76,.77],[.84,.70],[.90,.42],[1.0,.02],[1.03,-.02],[1.24,-.17],[1.40,-.29],[1.40,-.32],[1.35,-.30]];for(let i=0;i<=N;i++)for(const[r,y]of pr){const a=i/N*6.2832,w=r>1.1?Math.sin(a*3+1)*.078*(r-1):0;P.push(Math.cos(a)*r,y+w,Math.sin(a)*r)}const M_=pr.length;for(let i=0;i<N;i++)for(let j=0;j<M_-1;j++){const a=i*M_+j;ix.push(a,a+M_,a+1,a+1,a+M_,a+M_+1)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(ix);g.computeVertexNormals();add(2,6,g,0,0,0,1,-1.25)}
  // x is a share of the chest's depth for these two
  add(2,3,bx(.03,.092,.062),1.12,1.13,0,2);add(2,3,bx(.032,.022,.05),1.12,1.155,0,.8);
  {const b=new RoundedBoxGeometry(1.55,.17,.07,3,.028);add(2,4,b,.05,.90,.222,1);add(2,4,bx(1.56,.07,.008),.05,.945,.260,.82)}}
 // Rib-knit hats. A turned cuff sits over the gathered panels, fitted to
 // the head measurements. The crown falls slightly towards the back.
 for(let low=0;low<2;low++){
  const N=low?12:22,section=low?[[.98,-.05],[1.05,.01],[1.05,.26],[.95,.57],[.72,.89],[.01,1.11]]:
   [[.85,.018],[.93,-.052],[1.01,-.054],[1.06,-.014],[1.058,.23],[1.037,.26],[.981,.273],
    [.992,.28],[1.005,.364],[.958,.50],[.92,.69],[.77,.88],[.55,.99],[.27,1.07],[.015,1.09]];
  const p=[],ix=[],m=section.length;
  for(let i=0;i<N;i++){
   const a=i/N*6.283185,c=Math.cos(a),s=Math.sin(a);
   for(const [r,y] of section){
    const k=sst(.5,1.08,y),rs=r*(1.-k*(.043+.034*Math.cos(a*5.))+.025*Math.cos(4.*a+5.*y)*sst(.25,.41,y));
    p.push(c*rs-.108*k,y+.07*c*(1.-k)+.016*Math.sin(a*3.+y*4.),s*rs-.052*k);
   }
   for(let j=1;j<m;j++){
    const u=i*m+j,v=(i+1)%N*m+j;
    ix.push(u-1,u,v-1,u,v,v-1)
   }
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();
  add(low?8:2,9,g,0,0,0,1,-14)
 }
 // A hood down on the back. From the nape through the dark lining, around the turned
 // lip, down the outer panel and under the hem. Gather both ends into the shoulder seams.
 for(let low=0;low<2;low++){
  const G_=new THREE.BufferGeometry(),P=[],tones=[],I=[],N=low?8:mobile?10:16;
  const section=[
    [.092,.012,.51],[.051,.050,.95],[.015,.029,.72],[-.004,-.045,.44],[-.036,-.064,.34],
    [-.056,-.025,.57],[-.064,-.010,.99],[-.073,-.016,1.14],[-.074,-.027,.82],
    [-.064,-.043,.73],[-.078,-.065,1],[-.074,-.091,.96],[-.060,-.124,.92],
    [-.042,-.155,.84],[-.019,-.176,.72],[.018,-.162,.55],[.042,-.085,.4]
  ];
  if(low)for(const j of [16,14,12,9,6,4,2])section.splice(j,1);
  const M_=section.length;
  for(let i=0;i<=N;i++){
   const u=i*2/N-1,side=u**4,h=Math.sqrt(1-u*u),roll=Math.sqrt(1-side);
   for(let j=0;j<M_;j++){
    const [x,y,c]=section[j],sag=(.033+.012*Math.sin(4*u)+.007*Math.cos(8*u))*roll;
    const fold=.008*Math.sin(u*13+j*.39)+.004*Math.sin(6*u-j*.93);
    // A soft U, rolled into the neck. A linear taper clipped both sides
    // into the padded panel and left a rigid triangular flap.
    P.push((x+fold)*roll+side*.044,y*h-sag+fold*.62*h-.028*side,
      u*(.16+.10*Math.min(y,0))+h*.008*Math.cos(j*.41));
    tones.push(c*(.93+.13*h-.11*Math.cos(12*u+j*.39)));
    if(i<N){const a=i*M_+j,b=i*M_+(j+1)%M_;I.push(a,b,a+M_,b,b+M_,a+M_)}
   }
  }
  G_.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G_.setIndex(I);G_.computeVertexNormals();
  add(low?7:2,8,G_,0,0,0,(p,i)=>tones[i/3],-10)
 }
 /* set 3, a pushchair: the bar at the origin, 1.02 m up */
 {const tu=(a,b,r=.011)=>new THREE.TubeGeometry(new THREE.LineCurve3(new V3(...a),new V3(...b)),1,r,6);for(const e of[-1,1]){const z=e*.235;add(3,0,tu([0,1.02,z],[.60,.10,z]),0,0,0,-.5);add(3,0,tu([.42,.62,z],[.12,.12,z]),0,0,0,-.5);for(const x of[.12,.64]){add(3,0,new THREE.TorusGeometry(.085,.018,6,14),x,.105,z+e*.03,-1);add(3,0,new THREE.CylinderGeometry(.06,.06,.012,10).rotateX(1.5708),x,.105,z+e*.03,.45)}}add(3,0,tu([0,1.02,-.245],[0,1.02,.245],.015),0,0,0,-1);add(3,0,tu([.12,.12,-.235],[.12,.12,.235],.008),0,0,0,-.5);
     const f3=(g,f)=>{const p=g.attributes.position.array;for(let i=0;i<p.length;i+=3)f(p,i);if(g.index)g.computeVertexNormals();return g};
   const sh=new RoundedBoxGeometry(.10,.50,.37,3,.045);sh.rotateZ(.42);add(3,0,sh,.31,.64,0,.8);add(3,0,new RoundedBoxGeometry(.36,.09,.36,3,.04),.50,.42,0,.7);
   // the hood: three hoops of cloth from the back of the seat to low over the front
   add(3,0,f3(new THREE.SphereGeometry(1,22,12,0,6.2832,0,1.5708),(p,i)=>{const a=Math.atan2(p[i+1],p[i]),rb=1-.035*Math.pow(Math.abs(Math.sin(a*2.0)),8);p[i]*=.265*rb;p[i+1]*=.285*rb;p[i+2]*=.195}).rotateZ(-.42),.375,.715,0,(p,i)=>p[i]>.60?.82:1);
   add(3,0,f3(new THREE.SphereGeometry(1,16,8,0,6.2832,0,1.5708),(p,i)=>{p[i]*=.215;p[i+1]*=.13;p[i+2]*=.160}).rotateZ(-2.05),.45,.665,0,.10);
   for(const th of[.30,1.05,1.85]){const c=Math.cos(th),d=Math.sin(th);add(3,0,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({length:9},(_,i)=>{const f=i/8*Math.PI,m=Math.sin(f);return new V3(c*m*.268,d*m*.288,Math.cos(f)*.198)})),14,.0045,5).rotateZ(-.42),.375,.715,0,.45)}
   // blanket tucked round the legs, its top edge turned back
   {const b=f3(new RoundedBoxGeometry(.40,.13,.33,4,.055),(p,i)=>{const u=p[i]/.2,v=p[i+2]/.165;p[i+1]+=(1-v*v)*.035*(p[i+1]>0?1:.3)*(1.1-.5*u)+Math.sin(u*9+v*2)*.004;p[i+2]*=1-.16*Math.max(0,u)}).rotateZ(-.52);add(3,0,b,.545,.505,0,1.5);const e=f3(new RoundedBoxGeometry(.075,.06,.325,4,.028),(p,i)=>{p[i+1]+=(1-Math.pow(p[i+2]/.165,2))*.035}).rotateZ(-.52);add(3,0,e,.425,.625,0,2)}
   add(3,0,new RoundedBoxGeometry(.30,.12,.33,2,.04),.32,.22,0,.45);add(3,0,new RoundedBoxGeometry(.10,.02,.26,2,.008),.70,.20,0,-.5)}
// Keep aK.y for the lining and local occlusion. aQ now carries the person's seed.
// A scarf swings at its free end. The lower lip of a hood moves less and lies against the coat.
const KIT_V=`vec3 transformed=position;vK=vec3(aQ,aK.yz);vL=position;
 if(aK.z<-9.5&&aK.z>-11.){
  float h=(1.-smoothstep(-.23,-.035,position.y));
  transformed.y+=h*(.21*position.z*(fract(aQ*31.)-.5)+.018*sin(position.z*22.+aQ*17.));
  transformed+=h*vec3(.005*sin(uTime*2.6+aQ*34.),.003*cos(uTime*2.7+aQ*42.),.006*sin(uTime*3.7+aQ*64.));
 }${mobile?'':`else if(aK.z<-6.&&aK.z>-8.){
  float u=aK.z+7.,s=uTime*3.2+aQ*11.;
  float a=max(0.,1.-4.*u*u),b=max(0.,abs(u)-.5);
  transformed.x+=a*.008*sin(7.*u-s)+b*.105*sin(4.*u+s);
  transformed.y+=a*(.014*sin(11.*u+s)-.049*max(0.,.72-length(instanceMatrix[2].xyz)));
 }`}else if(aK.z<-2.5&&aK.z>-8.){
  float h=clamp((.018-position.y)/(-aK.z-3.),0.,1.),t=uTime*(3.5+fract(aQ*7.1))+aQ*32.+h*2.;
  float side=aK.z< -3.40?-1.:1.,k=fract(aQ*87.);
  transformed+=h*h*vec3(.011*(1.+sin(t)),.005*cos(t),.010*sin(t+2.+position.z*3.));
  transformed.y+=h*(.006+.201*(k-.39)*side+.119*(fract(aQ*43.)-.5))+.008*sin(h*7.+side+24.*aQ);
  // Below the loop the ends differ in length. Let their common sway
  // depend on distance below the loop, keeping the tips independent.
  float swing=clamp((.018-transformed.y)*2.34,0.,1.);
  transformed.z+=swing*(.054*(fract(aQ*23.)-.5)+side*.015*(fract(aQ*67.)-.46));
  transformed.z+=.005*side*sin(h*4.+aQ*15.)*h;
  transformed.x+=.013*h*cos(h*5.+aQ*34.+side);
 }
 vPw=(instanceMatrix*vec4(transformed,1.)).xyz;`;
const KIT_COLOUR=`#include <color_fragment>
 if(vK.y>1.5)diffuseColor.rgb=vec3(.74,.73,.70);
 else if(vK.y<0.)diffuseColor.rgb=vec3(.02);
 else diffuseColor.rgb*=vK.y*(.86+.24*vn(vL.yz*vec2(14.,11.)+vL.x*9.))*(.90+.20*vn(vL.yz*260.));
 if(vK.z<-14.5)diffuseColor.rgb=vec3(.007,.009,.010);
 else if(vK.z<-.5){
  float px=max(length(dFdx(vL)),length(dFdy(vL))),sd=vK.x;
  if(vK.z>-1.5){
   // The six panels of a baseball cap meet at taped seams. Eyelets and two
   // rows of stitching along the visor remain visible only at arm's length.
   float a=atan(vL.z,vL.x)/1.0472+.5,sm=min(abs(fract(a)-.5)*2.,1.);
   float d=(1.-sm)*1.0472*.5*length(vL.xz),fine=(1.-smoothstep(.009,.042,px));
   diffuseColor.rgb*=1.-.31*(1.-smoothstep(.010,.033+px,d))*step(.05,vL.y);
   float vent=abs(length(vec2(fract(a)-.5,vL.y-.58))-.033);
   diffuseColor.rgb*=1.-.72*fine*(1.-smoothstep(.004,.022+px,vent));
   if(vK.z< -1.15){
    float h=vL.y;
    diffuseColor.rgb*=1.-.24*(1.-smoothstep(.003,.014+px,abs(h-.145)));
    if(h<.0)diffuseColor.rgb*=1.-.26*fine*step(.53,fract(a*53.))*(1.-smoothstep(.07,.31,abs(fract(h*13.)-.5)));
   }else if(vL.y<-.04){
    float r=length(vL.xz),z_=vL.z/max(.01,r),ed=1.62-.36*z_*z_-r;
    float seam=min(abs(ed-.061),abs(ed-.136));
    diffuseColor.rgb*=1.-.35*fine*(1.-smoothstep(.006,.018+px,seam))*step(.42,fract(a*41.));
   }
   if(vL.x>.71&&fract(sd*31.)<.43){
    vec2 q=vec2(vL.z,vL.y-.28);
    float badge=(1.-smoothstep(.012,.038+px,abs(q.y-abs(q.x)*.66)))*(1.-smoothstep(.105,.124+px,abs(q.x)));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.32,.29),.77*badge);
   }
   diffuseColor.rgb*=.93+.10*step(.5,fract((vL.x+vL.y)*46.))*fine;
  }${mobile?'':`else if(vK.z<-6.&&vK.z>-8.){
   float u=abs(vK.z+7.),edge=(vK.y-.92)*12.5,bar=abs(fract(u*5.6)-.5),w=px*6.;
   vec3 pale=vec3(.65,.64,.61),navy=vec3(.008,.013,.027);
   diffuseColor.rgb=mix(diffuseColor.rgb,navy,smoothstep(.80-w,.84+w,abs(edge)));
   diffuseColor.rgb=mix(diffuseColor.rgb,pale,1.-smoothstep(.125-w,.125+w,bar));
   diffuseColor.rgb*=.85+.15*step(0.,sin(edge*44.));
   if(u>.761){diffuseColor.rgb=pale;if(px<.004&&fract(edge*8.)>.68)discard;}
  }`}else if(vK.z>-8.){
   float v=vK.z>-2.5?atan(vL.z,vL.x)*.080:.018-vL.y,u=vK.z>-2.5?vL.y:vL.z;
   v+=.12*u+.006*sin(v*21.+sd*37.+u*36.);
   float e=px*1.2+.0004,style=fract(sd*73.),period=style<.24?.064:style<.48?.098:.083;
   float b=abs(fract(v/period)-.5)*period;
   vec3 wt=vec3(.62,.61,.58)*(.90+.10*vn(vL.yz*260.)),ink=vec3(.008,.012,.032);
   // Wide two-colour bars, narrow trim, navy with double club stripes,
   // reverse stripe on oatmeal, or a block of club colour with dark ends.
   float bar=smoothstep(-e,e,b-(style<.24?.0155:.043));
   float seam=1.-smoothstep(.003-e,.003+e,abs(b-.024));
   vec3 team=diffuseColor.rgb;
   if(style<.48)diffuseColor.rgb=mix(team,wt,.94*bar);
   else if(style<.67){
    diffuseColor.rgb=mix(ink,team,1.-smoothstep(.013-e,.013+e,b));
    diffuseColor.rgb=mix(diffuseColor.rgb,wt,seam);
   }else if(style<.81){
    diffuseColor.rgb=mix(wt,team,1.-smoothstep(.014-e,.014+e,b));
    diffuseColor.rgb=mix(diffuseColor.rgb,ink,seam);
   }else if(vK.z<-2.5){
    float end=-vK.z-3.-(.018-vL.y);
    diffuseColor.rgb=mix(team,ink,1.-smoothstep(.086-e,.086+e,end));
    diffuseColor.rgb=mix(diffuseColor.rgb,wt,1.-smoothstep(.004-e,.004+e,abs(end-.100)));
   }
   if(vK.z<-2.5){
    float en=-vK.z-3.-(.018-vL.y)-.0035*vn(vL.yz*240.);
    diffuseColor.rgb*=.94+.09*vn(vL.yz*vec2(65.,2.))-.29*smoothstep(-.056,.01,vL.y);
    if(en<.039){
     diffuseColor.rgb=style>.81?ink:style>.48&&style<.67?team:wt*.95;
     if(en<.03&&px<.004&&fract(vL.z*150.+sin(v*90.)*.25)>.62)discard;
    }
   }
   float rb=(1.-smoothstep(.0011,.0033,px));
   diffuseColor.rgb*=1.-rb*.38*pow(abs(sin(u*510.+v*9.)),3.);
   diffuseColor.rgb*=1.-rb*.16*step(.5,fract(v*330.+step(0.,sin(u*640.))*.5));
  }else if(vK.z<-13.){
   float a=atan(vL.z,vL.x),h=vL.y-.07*cos(a)-.016*sin(a*3.+vL.y*4.);
   float fold=smoothstep(.25,.29,h),ridge=.5+.5*cos(a*96.+1.2*fold+h*3.);
   float rib=mix(.68+.60*ridge,1.,smoothstep(.011,.070,px));
   rib*=1.+(vn(vec2(a*17.,h*70.)+sd*8.)-.5)*.27;
   diffuseColor.rgb*=rib*(1.-.24*(1.-smoothstep(.0,.09+px,abs(h-.286))));
   float f=fract(sd*71.);
   if(f<.31){
    float edge=abs(h-.155);
    diffuseColor.rgb*=1.-.29*(1.-smoothstep(.042-px,.05+px,edge));
    diffuseColor.rgb+=vec3(.25,.23,.20)*(1.-smoothstep(.009-px,.015+px,abs(edge-.05)));
   }else if(f>.69){
    float badge=max(abs(a+.32)-.088,abs(h-.092)-.088);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.15,.082,.044),(1.-smoothstep(-px,px,badge))*.83);
   }
  }else if(vK.z<-11.){
   // Stitching along the ribs and a narrow folded hem. A few canopies have
   // alternating navy and grey panels.
   float a=atan(vL.z,vL.x)*1.27324,r=length(vL.xz),edge=pow(abs(cos(a*3.14159)),4.);
   float seam=(.5-abs(fract(a)-.5))*.7854*r,e=.0008+px;
   float hem=.495*(1.-.093*(1.-edge))-r;
   float trim=max((1.-smoothstep(.002-e,.002+e,seam)),(1.-smoothstep(.006-e,.006+e,hem)));
   float f=fract(sd*53.);
   diffuseColor.rgb*=1.+.16*(1.-smoothstep(.0,.07,seam))-.36*trim;
   if(f<.23)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.089,.111,.148),.49*mod(floor(a),2.)*(1.-trim));
   if(f>.7)diffuseColor.rgb+=vec3(.056,.061,.066)*(1.-smoothstep(.002-e,.002+e,abs(hem-.018)));
  }else if(vK.z<-9.5){
   float seam=abs(vL.z+vL.y*.034),e=.0007+px*.7;
   diffuseColor.rgb*=1.-.26*(1.-smoothstep(.003-e,.003+e,seam));
   diffuseColor.rgb*=1.+.14*(1.-smoothstep(0.,e,abs(seam-.005)))*step(.36,fract(vL.y*230.));
  }else packC(diffuseColor.rgb,px);
 }`;
/* one mesh for each kind of thing: only what somebody holds is sent */
// Dark glass. The horizon travels across each convex lens as the head turns.
// A lens transmits little light through the frame, even in bright sunshine.
const KIT_LENS=`if(vK.z<-14.5){
 vec3 V=normalize(vViewPosition),R=reflect(-V,normal);
 float above=dot(R,viewMatrix[1].xyz),f=1.-clamp(dot(V,normal),0.,1.);
 float sky=smoothstep(-.072,.16,above*.40+vL.y*9.3);
 vec3 tint=mix(vec3(.043,.064,.087),vec3(.067,.053,.041),fract(vK.x*47.2));
 vec3 lens=(mix(vec3(.004,.003,.003),tint,sky)+f*f*f*f*.065)*(1.-.91*uNight);
 ${Q.has('plainportrait')?'':`if(gl_FragCoord.w>.17){
  // The wrap is baked into the rim. The twenty triangles of the glass
  // meet in one flat fan. Reconstruct the crown at each point (about
  // 82 mm radius vertically) before reflecting the street and sky.
  vec2 glass=vec2(abs(vL.z)-.0335,vL.y+.001);
  vec3 across=cross(normal,viewMatrix[1].xyz)*sign(vL.z);
  vec3 curve=normalize(normal+viewMatrix[1].xyz*(glass.y*12.2)+across*(glass.x*6.8));
  vec3 ray=(vec4(reflect(-V,curve),0.)*viewMatrix).xyz;
  ${SOFTWARE&&ECO&&!(PHONE&&PHONE.mirror)?`
  // In the software path a sunglass can be just six pixels across.
  // Walk a few distances in the same city atlas to pick up building
  // colours, tree silhouettes and the moving horizon. Keep the full
  // wall intersection on hardware and the shared panorama on phones.
  vec3 reflected=skyCol(ray)+uSunC*smoothstep(.9993,.9999,dot(ray,uSunD))*13.;
  float reach=2.;
  for(int step_=0;step_<6;step_++){
   vec3 q=vPw+ray*reach;
   vec2 mapUv=gUV(q.xz);
   if(q.y<hAt(q.xz)){
    vec3 ground=textureLod(uHC,mapUv,0.).rgb;
    reflected=ground*ground*(uAmb*.85+uSunC*.08);
    break;
   }
   reach*=2.;
  }`:'vec3 reflected=envRay(vPw,ray,.5);'}
  float edge=1.-max(0.,dot(V,curve));
  float F=.075+.24*edge*edge*edge;
  vec3 film=mix(vec3(.80,.94,1.09),vec3(1.06,.94,.77),fract(vK.x*47.2));
  vec3 glint=min(vec3(.46),max(vec3(0.),reflected)*F*film);
  // Light passing back from the face falls away towards the brow.
  // The bevel catches a thin strip of sky along the polished lower lip.
  float lip=1.-smoothstep(.0003,.0013,abs(glass.y+.0173+glass.x*glass.x*8.5));
  float rim=lip*(1.-smoothstep(.012,.022,abs(glass.x)));
  vec3 base=mix(vec3(.0015),tint*.13,1.-smoothstep(-.019,.009,glass.y));
  lens=mix(lens,(base+lens*.33+rim*tint*.75)*(1.-.88*uNight)+glint,smoothstep(.17,.45,gl_FragCoord.w));
 }`}
 totalEmissiveRadiance+=lens;
}`;
const mk=(L,cap)=>{const by=[];for(const g of L){const k=g.attributes.aK.array[0];(by[k]||(by[k]=[])).push(g)}let M_=null;return by.map((l,k)=>M_=mk1(l,cap,M_?.m))},mk1=(L,cap,like)=>{const g=mergeGeometries(L);g.setAttribute('aQ',new THREE.InstancedBufferAttribute(new Float32Array(cap),1).setUsage(THREE.DynamicDrawUsage));const vs=s=>{s.uniforms.uTime=U.uTime;s.vertexShader='uniform float uTime;attribute vec3 aK;attribute float aQ;varying vec3 vK,vL;varying vec3 vPw;\n'+s.vertexShader.replace('#include <begin_vertex>',KIT_V)},m=like?like.material:M(0xffffff,.8,0,{side:2});if(!like){m.customProgramCacheKey=()=>'kit8';m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);vs(s);s.fragmentShader='varying vec3 vK,vPw,vL;\n'+LMG+PACKGL+s.fragmentShader.replace('#include <color_fragment>',KIT_COLOUR).replace('#include <normal_fragment_maps>','if(vK.z<-8.5&&vK.z>-9.5){vec3 a_=dFdx(-vViewPosition),b_=dFdy(-vViewPosition),r1=cross(b_,normal),r2=cross(normal,a_);float h0=packH(vL),dt_=dot(a_,r1);vec2 dh=vec2(packH(vL+dFdx(vL))-h0,packH(vL+dFdy(vL))-h0);vec3 g_=sign(dt_)*(dh.x*r1+dh.y*r2);normal=normalize(abs(dt_)*normal-g_);}').replace('#include <roughnessmap_fragment>','float roughnessFactor=vK.z<-14.5?.128:vK.z<-13.?.94:vK.z<-11.?.455:vK.y<0.?.35:vK.y<.25?.09:.85;').replace('#include <aomap_fragment>','float gvis=skyAt(vPw,0.);'+VIS).replace('#include <emissivemap_fragment>','float up_=.5+.5*dot(normal,normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz));totalEmissiveRadiance+=diffuseColor.rgb*(lampAt(vPw.xz)*mix(.16,1.05,up_*up_)+.012)*uNight+max(vK.z,0.)*vec3(.10,.13,.17)*(.25+uNight*.9);'+KIT_LENS)}}
  const d=like?like.customDepthMaterial:new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,side:2});if(!like){d.onBeforeCompile=vs;d.customProgramCacheKey=()=>'kitD4'}const q=new THREE.InstancedMesh(g,m,cap);q.customDepthMaterial=d;q.frustumCulled=false;q.castShadow=q.receiveShadow=true;q.userData.live=1;q.count=0;q.setColorAt(0,new C(1,1,1));q.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(q);const a=g.attributes.aQ;return{m:shMesh(q,[a]),n:0,cap,q:a.array,A:[q.instanceColor,a]}};
 const at=[mk(G[0],mobile?40:150),mk(G[1],mobile?40:150),mk(G[2],mobile?24:72),mk(G[3],mobile?4:8)],S=at.flat();
 for(const [slot,set,id] of [[4,0,4],[5,1,0],[6,1,1],[7,2,8],[8,2,9]]){
  const fine=at[set][id];fine.low=mk1(G[slot],fine.cap,fine.m);S.push(fine.low)
 }
 // contact shade
 const cap=mobile?450:1024,[c,g2]=canv(64,64),gr=g2.createRadialGradient(32,32,2,32,32,31);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(.45,'rgba(0,0,0,.62)');gr.addColorStop(1,'rgba(0,0,0,0)');g2.fillStyle=gr;g2.fillRect(0,0,64,64);const bt=new THREE.CanvasTexture(c),bm=new THREE.MeshBasicMaterial({color:0,map:bt,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6,opacity:.88,fog:false});const bg=new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2);bg.setAttribute('aO',new THREE.InstancedBufferAttribute(new Float32Array(cap),1).setUsage(THREE.DynamicDrawUsage));bm.onBeforeCompile=s=>{s.vertexShader='attribute float aO;varying float vO;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvO=aO;');s.fragmentShader='varying float vO;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.a*=vO;')};const bl=new THREE.InstancedMesh(bg,bm,cap);bl.frustumCulled=false;bl.castShadow=false;bl.userData.live=1;bl.count=0;bl.renderOrder=1;scene.add(bl);
 const hx=['#1b1c1f','#d8d1c2','#1d2a40','#6d2626','#23262b','#17181b','#a98b52','#3c424b'].map(K),pc=PACKC.map(K),hc=['#15161a','#1d2740','#b7ab91','#3b4636','#6e6f70','#7a2a2a','#d8d5cc','#15161a','#54483c'].map(K),um=['#141518','#141518','#1b2236','#4a1f28','#2c4a42','#c9c4b6'].map(K),tm=['#22407a','#7fb0d6'].map(K),bc=['#1d2126','#23324a','#3a4038','#4a4d52','#5b2a30','#2c4a4c'].map(K);
 // where the hands are, for each body
 for(const a of AV){a.hb=[9,13].map((h,s)=>{const f=22+s*15,p=i=>new V3(a.hd[i*3],a.hd[i*3+1],a.hd[i*3+2]),H=p(h),d=p(f+6).sub(H).normalize(),ac=p(f+3).sub(p(f+12)).normalize(),n=new V3().crossVectors(d,ac).normalize();if(n.dot(new V3(0,-.5,s?-1:1))<0)n.negate();return{d,n,ac:ac.crossVectors(n,d).normalize().multiplyScalar(ac.dot(p(f+3).sub(p(f+12)))<0?-1:1)}})}
 return{S,at,bg:['#e8e4da','#d3c8b2','#b48f62','#8a5b38','#232c40','#17181a','#3f5a4c','#7b2f33','#3b414a','#c9ced1'].map(K),gc:['#0d0d0f','#0d0d0f','#3a2416','#77706a','#8d7440'].map(K),bl,nb:0,capB:cap,hx,pc,um,tm,hc,bc}})();
const FLATX=new THREE.Quaternion().setFromAxisAngle(new V3(1,0,0),Math.PI/2),FLAT=new THREE.Quaternion().setFromAxisAngle(new V3(0,0,1),Math.PI/2);const _km=new THREE.Matrix4(),_kq=new THREE.Quaternion(),_kr=new THREE.Quaternion(),_kv=new V3(),_kp=new V3(),_ks=new V3(1,1,1),_kb=new THREE.Matrix4(),_ky=new V3(0,1,0);
// joint k (index in PB.KB) of body A in pose row f
const joint=(A,f,k,p,q)=>{const o=(f*7+k)*7,b=A.bp;q.set(b[o],b[o+1],b[o+2],b[o+3]);p.set(b[o+4],b[o+5],b[o+6])};
function kit(s,k,c,sx=1,sy=sx,sz=sx,seed=.5){
 const fine=KIT.at[s][k];
 const S=fine.low&&((MV.cx-_kp.x)**2+(MV.cz-_kp.z)**2>(mobile?36:72)||fine.n>=fine.cap)?fine.low:fine;
 if(S.n>=S.cap)return;const i=S.n++;_ks.set(sx,sy,sz);_km.compose(_kp,_kq,_ks);S.m.setMatrixAt(i,_km);S.m.setColorAt(i,c);S.q[i]=seed;if(shSees(_kp.x,_kp.y,_kp.z,1.5))shFirst(S.m,i)}
// posture of whoever is being drawn, as in the vertex shader
const PST={l:0,S:1,h:0,gx:0,gn:0,grade:0,I:0,tw:0,sz:0,g:0,A:0,L:0,R:0,W:0,hat:0,N:0/* head down, in radians */};
// the right hand of somebody who holds a telephone up: turned about the shoulder like the arm in the shader
function handUp(A,f){if(PST.A<.01)return;const s=Math.sin(PST.A),c=Math.cos(PST.A),x0=A.bs[f*4+2],y0=A.bs[f*4+3],x=_kp.x-x0,y=_kp.y-y0;_kp.x=x0+x*c-y*s;_kp.y=y0+x*s+y*c;_kq.premultiply(_jr0.set(0,0,Math.sin(PST.A/2),Math.cos(PST.A/2)))}
// weight on one leg, then the other, and shoulders that are never quite square: a slow drift of each person's own
// Moving clips already have hip motion. Pack the extra sway in the spare fraction of the next pose row.
const swayAmount=p=>!p||p.act||p.sit||p.bug?0:.35+.47*(p.cw||0)+(p.sw||0)*12;
function sway(p,w){if(p){const u=(p.k?!(p.an||p.re||p.mvd):p.halt&&!p.re&&!p.cv)?1:0;p.cw+=(u-p.cw)*Math.min(1,PPL_GR.dt*2.2)}const h=w[7],f=x=>x-Math.floor(x),m=swayAmount(p);if(!m){PST.tw=PST.sz=PST.g=0;return}const a=Math.sin(T*(.19+f(h*5.9)*.2)+h*23),b=Math.sin(T*(.27+f(h*3.7)*.22)+h*57);PST.tw=m*a*(1.55-.55*a*a)*.15;const c=sst(.54,.66,m);let g=clamp(b*1.9,-1,1);PST.sz=m*b*(1.55-.55*b*b)*.043*(1-c);PST.g=g*(1.5-.5*g*g)*c*(.6+.4*f(h*7.7))/* the weight on one leg: 17_people.js */}
// the right hand after the arm has been brought in to the side
function handIn(A,f){const angle=PST.I>.5?PST.I-1:PST.I,I=PST.R?angle*(1-PST.W):angle;if(Math.abs(I)<=.003)return;const s=Math.sin(I),c=Math.cos(I),y0=A.bs[f*4+3],z0=.21*PST.S,y=_kp.y-y0,z=_kp.z-z0;_kp.y=y0+y*c-z*s;_kp.z=z0+z*c+y*s;_kq.premultiply(_jr0.set(s*.5,0,0,1).normalize())}const _jr0=new THREE.Quaternion();
function toWorld(x,y,n,c,s,sc){{const h=_kp.y/PST.S,k=sst(.80,1.60,h);_kp.x+=PST.l*k*k;if(PST.tw||PST.sz){const a=PST.tw*sst(.95,1.35,h),C=Math.cos(a),D_=Math.sin(a),X=_kp.x,Z=_kp.z;_kp.x=X*C+Z*D_;_kp.z=Z*C-X*D_+PST.sz*sst(.15,1,h)}if(PST.g){_kp.y-=PST.g*.10*PST.S*clamp(_kp.z/PST.S,-.2,.2);_kp.z+=PST.g*.012*PST.S}}const X=_kp.x*sc,Z=_kp.z*sc;_kp.set(x+X*c+Z*s,y+_kp.y*sc,-n-X*s+Z*c)}
// Open the elbow to hold the umbrella outside the line of sight. Angles
// below zero, encoded in [0.5,1), apply to the carrying arm alone.
function umbrellaArm(f,h){
 if(f>.02)PST.I=1.-(.20+.091*(h*39%1))*f;
 return PST.A=.445*f
}
// -1 denotes a raised umbrella. It must not also turn on every shoulder prop.
const shoulderGear=(p,pr)=>pr<0?p?Math.max(0,p.mf?p.pm:p.pr):0:pr;
const _grip=new V3();
function heldScarf(A,p,x,y,n,c,s,sc,h){
 // Use the same sampled hands and pose interpolation as the body.
 for(let side=0;side<2;side++){
  jointL(A,3+side);
  const H=A.hb[side];
  _kp.add(_kv.copy(H.d).multiplyScalar(.083*A.lv.k).addScaledVector(H.n0,.024).applyQuaternion(_kq));
  toWorld(x,y,n,c,s,sc);
  if(!side)_grip.copy(_kp)
 }
 _kv.subVectors(_kp,_grip);
 const width=_kv.length();
 if(width<.09)return;
 _kv.multiplyScalar(1/width);
 _kp.add(_grip).multiplyScalar(.5);
 _grip.crossVectors(_ky,_kv).normalize();
 _ks.crossVectors(_kv,_grip);
 _kq.setFromRotationMatrix(_kb.makeBasis(_grip,_ks,_kv));
 kit(0,9,KIT.tm[p.team||0],sc,sc,width,h)
}
function carry(A,f,pr,x,y,n,yaw,sc,w,p){const c=Math.cos(yaw),s=Math.sin(yaw),h=w[7],gear=shoulderGear(p,pr);_kr.setFromAxisAngle(_ky,yaw+PST.tw);
 /* what is carried follows the hand and the back as they are drawn, also while one pose turns into another */if(gear&PR_.PACK){jointL(A,0);_kv.set(A.hg.bx*(1+.07*(p&&p.bd||0))-.002-A.hd[9]+(A.g==='f'&&A!==AV[AX.Female_Adult_06]?.148/* a back that curves more: measured over every clip, no air left between it and the sack */:.118),0,0).applyQuaternion(_kq);_kp.add(_kv);toWorld(x,y,n,c,s,sc);_kq.premultiply(_kr);kit(1,0,KIT.pc[h*997%8|0],sc)}
 if(!mobile&&p&&(p.cm==='xr'||p.cm==='xk')&&gear&PR_.SCARF)heldScarf(A,p,x,y,n,c,s,sc,h);
 else if(gear&PR_.SCARF){
  jointL(A,1);_ks.copy(_kp);jointL(A,0);_kp.copy(_ks);
  // Pin the back of the loop to the collar. Its leading edge falls
  // across the clavicles, with more give when the chin dips. Keep
  // the long ends on the chest as the wearer turns to look around.
  const sx=1+(CHEST[A.n]??30)/209,dip=Math.min(.46,Math.max(0,PST.N||0));
  _kv.set(.078*(sx-1)+.006,-.043-.058*dip,0).applyQuaternion(_kq);
  _kp.add(_kv);toWorld(x,y,n,c,s,sc);
  _kq.multiply(_jr.setFromAxisAngle(_jz,.05+.13*Math.max(0,p.bd||0)));
  _kq.premultiply(_kr);kit(0,4,KIT.tm[p.team||0],sc*sx,sc,sc,h)
 }
 if(pr&(PR_.PHONE|PR_.CUP|PR_.BAG|PR_.TOTE)||pr<0){const H=A.hb[1];jointL(A,4);handUp(A,f);handIn(A,f);_kp.z+=PST.h;_kv.copy(H.d).multiplyScalar(.085).addScaledVector(H.n,pr&PR_.PHONE?.028:.034).applyQuaternion(_kq);_kp.add(_kv);const fw=_kp.x;toWorld(x,y,n,c,s,sc);
  if(pr<0){
   // Point the shaft from the actual grip to a spot slightly forward of
   // the ear on the carrying side. A fixed angle put it across the eyes
   // of short people. Wind and the rise and fall of a step nudge the tip.
   const g=p&&!p.act&&p.v&&p.ph?Math.sin(p.ph*12.566+h*6):Math.sin(T*1.1+h*40);
   const dx=_kp.x-x,dz=_kp.z+n;
   const b=clamp((dx*c-dz*s-.104)*1.20+.052*(h*117%1-.5)+.020*g,.09,.34);
   const o=clamp((dx*s+dz*c-.148)*1.23+.045*(h*69%1-.5)+.016*Math.sin(T*.8+h*50),-.115,.155);
   _ks.set(-c*b-s*o+.023+.011*Math.sin(T*1.7+h*9),1,s*b-c*o).normalize();
   _kq.setFromUnitVectors(_ky,_ks).multiply(_kr);
   const r=.91+.18*(h*313%1);
   const len=clamp((y+sc*A.hg.top-_kp.y+.17+.064*(h*65%1)+.015*g)/(.856*_ks.y),.94,1.105);
   kit(1,1,KIT.um[h*991%KIT.um.length|0],r,len,r,h)
  }
  else if(pr&PR_.PHONE&&PST.A>.5){/* upright, or on its side, the picture towards its owner */_kq.setFromAxisAngle(_ky,yaw+Math.PI);if(h*571%1<.55)_kq.multiply(FLATX);kit(0,0,KIT.pc[0])}
  else if(pr&PR_.PHONE){_kv.copy(H.ac).addScaledVector(H.d,.55).normalize();_kb.makeBasis(H.n,_kv,_ks.crossVectors(H.n,_kv));_kq.premultiply(_kr);const Q=_kr.setFromRotationMatrix(_kb);_kq.multiply(Q);kit(0,0,KIT.pc[0])}
  else if(pr&PR_.CUP){_kq.copy(_kr);if(p&&!p.mf&&!p.act&&h*577%1<.42)kit(0,8,KIT.bg[2]);else kit(0,1,KIT.hx[h*983%8|0])}
  else{/* it swings a little behind the hand. A handle runs from front to back, so the broad side of a bag lies along the leg: they hung across it, like boxes */const u=h*571%1,B=BAGS[p&&p.bk||0]||BAGS[0],g=B[2]*(.94+h*337%1*.12);_kq.copy(_kr).multiply(_jr0.setFromAxisAngle(_ky,(h*419%1-.5)*.4)).multiply(_jr.setFromAxisAngle(_jz,clamp(-.50*(fw-.03),-.24,.24))).multiply(_jr0.setFromAxisAngle(_ky,1.5708));kit(0,B[0],KIT.bg[B[1]],sc*g,sc*g*(u<.3?.93:1),sc*g);
   if(B[3]){/* two from the same trip round the shops, in one hand */_kp.x+=s*.055;_kp.z+=c*.055;_kq.multiply(_jr0.setFromAxisAngle(_ky,.25));kit(0,B[3],KIT.bg[B[4]],sc*g*.72)}}}}
// between two poses, for things that sit on a face
/* how much further out than a flat chest each body is, in mm, where the ends of a scarf hang */
const CHEST={Male_Adult_01:18,Male_Adult_03:25,Male_Adult_04:22,Male_Adult_06:10,Male_Adult_07:25,Male_Adult_09:7,Male_Adult_10:13,Male_Adult_12:31,Male_Adult_16:10,Male_Adult_17:27,Male_Adult_18:18,Male_Adult_20:26,Business_Male_05:22,Business_Male_06:10,Sports_Male_04:18,Female_Adult_02:33,Female_Adult_05:40,Female_Adult_08:42,Female_Adult_09:37,Female_Adult_12:35,Female_Adult_14:64,Female_Adult_17:32,Female_Party_02:35,Business_Female_01:43,Sports_Female_02:27,Female_Child_01:0,Male_Child_01:0,Male_Child_02:0},_jp=new V3(),_jq=new THREE.Quaternion(),_jz=new V3(0,0,1),_jr=new THREE.Quaternion();function jointL(A,k){joint(A,PZ.b,k,_jp,_jq);joint(A,PZ.a,k,_kp,_kq);_kp.lerp(_jp,PZ.f);_kq.slerp(_jq,PZ.f);
 if(k===4&&PST.R){/* the arm has a row of its own (arms) */const r=PST.R,a=PZ.a,b=PZ.b,f=PZ.f,B=A.bs,Z=A.bz;joint(A,r,4,_jp,_jq);_jp.x+=B[a*4+2]*(1-f)+B[b*4+2]*f-B[r*4+2];_jp.y+=B[a*4+3]*(1-f)+B[b*4+3]*f-B[r*4+3];_jp.z+=Z[a]*(1-f)+Z[b]*f-Z[r];_kp.lerp(_jp,PST.W);_kq.slerp(_jq,PST.W)}}
/* how much further back than the tip of the nose glasses sit, in mm: on its root, clear of the lids and the brow. Measured on every face; they hovered before the tip, a finger's breadth from the eyes, and from the side one saw it */
// Lens clearance in millimetres is measured over the superelliptic
// frame up to 21 mm above the eye. Account for the brow as well as the bridge.
const NOSE={Male_Adult_01:10,Male_Adult_03:4,Male_Adult_04:6,Male_Adult_06:6,Male_Adult_07:6,Male_Adult_09:2,Male_Adult_10:1,Male_Adult_12:7,Male_Adult_16:5,Male_Adult_17:5,Male_Adult_18:9,Male_Adult_20:7,
 Business_Male_05:6,Business_Male_06:9,Sports_Male_04:5,Female_Adult_02:3,Female_Adult_05:4,Female_Adult_06:5,Female_Adult_08:5,Female_Adult_09:7,Female_Adult_12:4,Female_Adult_14:5,Female_Adult_17:2,
 Female_Party_02:3,Sports_Female_02:0,Female_Child_01:3,Male_Child_01:4,Male_Child_02:5};
function worn(A,p,x,y,n,yaw,sc,w,hy,d2){const a=(p.mf?p.axm:p.ax)&(A===AV[AX.Male_Adult_17]?~70:~0)/* he has his own cap */,c=Math.cos(yaw),s=Math.sin(yaw),g=A.hg,h=w[7];
 if(a&198||a&33&&d2<260){jointL(A,2);const sd=h*17.3;_kr.setFromAxisAngle(_jz,Math.sin(T*.31+h*41)*.07+(sd-Math.floor(sd)-.45)*.16-.11*Math.max(0,Math.sin(T*7.2))*sst(.80,.92,Math.sin(T*.37+h*61))-.012*Math.round(PST.N/.012));_kq.premultiply(_kr);_kr.setFromAxisAngle(_ky,hy);_kq.premultiply(_kr);const px=_kp.x,py=_kp.y,pz=_kp.z;_jr.copy(_kq);
  const at=(X,Y)=>{_kp.set(X-A.hd[15],Y-A.hd[16],0).applyQuaternion(_jr);_kp.x+=px;_kp.y+=py;_kp.z+=pz;toWorld(x,y,n,c,s,sc);_kq.copy(_jr).premultiply(_kr.setFromAxisAngle(_ky,yaw+PST.tw))};
  if(a&1&&d2<260&&SUNNY.on){at(g.nx-(NOSE[A.n]??8)*.001,g.ny+.038*g.S);kit(2,0,KIT.pc[0],sc*g.S,sc*g.S*(.84+.18*(h*97%1)),sc*g.S*clamp(g.ze/.074,.9,1.2),h)}
  else if(a&32&&d2<200){at(g.nx+.003-(NOSE[A.n]??8)*.001,g.ny+.040*g.S);kit(2,h*613%1<.4?5:7,KIT.gc[h*617%5|0],sc*g.S,sc*g.S,sc*g.S*clamp(g.ze/.074,.9,1.2))}
   if(a&2){at((g.x0+g.x1)/2-.004,g.ny+.018*g.S);kit(2,1,KIT.pc[h*887%8|0],sc*.115,sc*(g.top-g.ny-.012),sc*(g.zz+.004))}
  else if(a&196){
   const knit=a&128,peak=a&4,y_=knit?.071:peak?.072:.084;
   at((g.x0+g.x1)*.5-.002,g.ny+y_*g.S);
   // The lower edge of a bucket brim clears the eyes, including in a nod.
   _kq.multiply(_kr.setFromAxisAngle(_jz,(knit?-.022:peak?.074:.040)+h*331%1*(peak?.056:.032)));
   kit(2,knit?9:peak?2:6,KIT.hc[h*877%KIT.hc.length|0],sc*((g.x1-g.x0)/2+.006),
    sc*(g.top-g.ny-y_*g.S+.013),sc*(g.zz+.005),h)
  }}
 if(a&24&&d2<620){const f=PZ.a;joint(A,f,0,_kp,_kq);_kv.set(-A.hd[9],-A.hd[10],-A.hd[11]).applyQuaternion(_kq);_kp.add(_kv);const b=Math.max(-.3,p.bd||0);_kq.premultiply(_kr.setFromAxisAngle(_ky,yaw+PST.tw));/* the frame of the chest, brought to the feet */{const k=sst(.80,1.60,1.25);const C=Math.cos(PST.tw),D_=Math.sin(PST.tw),x_=_kp.x+PST.l*k*k,z_=_kp.z,X=(x_*C+z_*D_)*sc,Z=(z_*C-x_*D_+PST.sz+PST.g*.027)*sc;_kp.set(x+X*c+Z*s,y+_kp.y*sc,-n-X*s+Z*c)}
  if(a&8)kit(2,3,KIT.pc[h*881%8|0],sc*g.fx*(1+b*.09),sc*g.S,sc*g.S);if(a&16)kit(2,4,KIT.pc[h*869%8|0],sc*g.fx*(1+b*.09),sc*g.S,sc*g.S*(1+b*.08))}}
const HOOD_CUT=new Set(['Male_Adult_03','Male_Adult_04','Male_Adult_06','Male_Adult_07','Male_Adult_10',
 'Male_Adult_12','Female_Adult_02','Female_Adult_05','Female_Adult_14','Male_Child_01']),_hoodTint=new C();
function coatHood(A,p,x,y,n,yaw,sc,w,d2){
 const h=w[7],g=A.hg,S=g.S,b=clamp(p.bd||0,-.6,1.1),fade=sst(14,22,Math.sqrt(d2));
 jointL(A,0);
 _kv.set(g.bx*(1+b*.067)+S*(.005+.13*fade)-A.hd[9],1.508*S-A.hd[10],-A.hd[11]);
 _kp.add(_kv.applyQuaternion(_kq));toWorld(x,y,n,Math.cos(yaw),Math.sin(yaw),sc);
 _kq.premultiply(_kr.setFromAxisAngle(_ky,yaw+PST.tw));
 const k=sc*S;
 kit(2,8,_hoodTint.setRGB(w[0],w[1],w[2]),k*(.9+h*47%1*.25),k*(.94+h*37%1*.28),k*(.96+b*.06),h)
}
// On the Way a child and the adult beside them can reach for one another. Solve
// the two arms in the plane of the shoulder, wrist and elbow pole. Keep the
// recorded stride in every other bone. Only near, visible pairs occupy live
// rows at the bottom of the shared half-float pose texture.
const JOIN=(()=>{
 const {W,TB,top}=PB.links,rows=BONEK.links,used=new Uint8Array(8);
 const texels=new Uint16Array(W*rows*4),hf=THREE.DataUtils.toHalfFloat;
 const P=Array.from({length:52},()=>new V3()),Q=Array.from({length:52},()=>new THREE.Quaternion());
 const upper=new V3(),fore=new V3(),pole=new V3(),d=new V3(),palm=new V3(),axis=new V3(),turn=new THREE.Quaternion(),bend=new THREE.Quaternion();
 const begin=()=>used.fill(0);
 function flush(){
  let n=0;for(let j=0;j<8;j++)n=Math.max(n,used[j]);if(!n)return;
  const obj=renderer.properties.get(PB.motion.value).__webglTexture;if(!obj)return;
  const gl=renderer.getContext();
  renderer.state.activeTexture(gl.TEXTURE0);renderer.state.bindTexture(gl.TEXTURE_2D,obj);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT,8);
  gl.texSubImage2D(gl.TEXTURE_2D,0,0,top,W,n,gl.RGBA,gl.HALF_FLOAT,texels,0)
 }
 function attach(p){
  if(!(p.kd===1||p.tw?.[1][2]===1)||!p.ld||p.ld.handPair)return;
  p.handPair=p.ld.handPair={adult:p.ld,child:p,x:0,n:0,y:0,w:0,side:1,t:-1,left:0,right:0}
 }
 for(const p of people)attach(p);
 // Invert the same lean, shoulder rotation and weight shift as the vertex shader.
 function local(o,p,x,y,n,c,s,sc){
  const X=(p.x-x)/sc,N=(p.n-n)/sc,Y=(p.y-y)/sc,S=PST.S;
  let u=X*c+N*s,v=X*s-N*c;
  v-=PST.g*.012*S;
  const h=Y+PST.g*.10*S*clamp(v/S,-.2,.2),r=h/S,t=PST.tw*sst(.95,1.35,r);
  const C=Math.cos(t),D=Math.sin(t),k=sst(.80,1.60,r);
  v-=PST.sz*sst(.15,1,r);
  return o.set(u*C-v*D-PST.l*k*k,h,v*C+u*D)
 }
 // Use this frame's actual animated shoulder as the origin of the replacement row.
 function shoulder(A,s,o){
  const f=PZ.f,z=s?0:PB.ROW,B=A.bs,Z=A.bz,a=PZ.a*4+2*s,b=PZ.b*4+2*s;
  return o.set(lerp(B[a],B[b],f),lerp(B[a+1],B[b+1],f),lerp(Z[PZ.a+z],Z[PZ.b+z],f))
 }
 function save(off,b){
  const q=Q[b],p=P[b],k=off+b*8;
  texels[k]=hf(q.x);texels[k+1]=hf(q.y);texels[k+2]=hf(q.z);texels[k+3]=hf(q.w);
  texels[k+4]=hf(p.x);texels[k+5]=hf(p.y-.9);texels[k+6]=hf(p.z)
 }
 function solve(J,A,av,adult,e,x,y,n,yaw,sc,row){
  const slot=av%8,off=(W*row+slot*TB*2)*4,s=e>0?1:0,b=7+4*s,f=22+15*s;
  const H=A.hb[s],h=A.hd,S=A.hg.S,el=b+1,w=b+2;
  const O=shoulder(A,s,P[b]),E=P[el],T=P[w],U=Q[b],F=Q[el],G=Q[w];
  local(T,J,x,y,n,Math.cos(yaw),Math.sin(yaw),sc);T.z-=e*PST.h;
  // Palms meet, fingers hang down from the adult's wrist and curl round the child's.
  d.set(.12,adult?-.90:.48,e*(adult?.42:.86)).normalize();
  palm.set(adult?-.6:.6,-.1,-e).addScaledVector(d,-palm.dot(d)).normalize();
  T.addScaledVector(d,-.083*S).addScaledVector(palm,-.022*S);
  upper.set(h[el*3]-h[b*3],h[el*3+1]-h[b*3+1],h[el*3+2]-h[b*3+2]);
  fore.set(h[w*3]-h[el*3],h[w*3+1]-h[el*3+1],h[w*3+2]-h[el*3+2]);
  const l=upper.length(),m=fore.length(),r=clamp(O.distanceTo(T),Math.abs(l-m)+.001,(l+m)*.999);
  axis.copy(T).sub(O).normalize();T.copy(O).addScaledVector(axis,r);
  pole.set(-.68,-1,.20*e).addScaledVector(axis,-pole.dot(axis)).normalize();
  const a=(l*l-m*m+r*r)/(2*r);
  E.copy(O).addScaledVector(axis,a).addScaledVector(pole,Math.sqrt(Math.max(0,l*l-a*a)));
  U.setFromUnitVectors(upper.normalize(),axis.copy(E).sub(O).normalize());
  axis.copy(T).sub(E).normalize();
  F.setFromUnitVectors(fore.normalize().applyQuaternion(U),axis).multiply(U);
  // Take up the twist between the elbow and palm along the forearm.
  G.setFromUnitVectors(H.d,d);
  upper.copy(H.n).applyQuaternion(G);
  turn.setFromAxisAngle(d,Math.atan2(pole.crossVectors(upper,palm).dot(d),upper.dot(palm)));G.premultiply(turn);
  upper.copy(H.n).applyQuaternion(F);upper.addScaledVector(axis,-upper.dot(axis)).normalize();
  fore.copy(palm).addScaledVector(axis,-palm.dot(axis)).normalize();
  turn.setFromAxisAngle(axis,.5*Math.atan2(pole.crossVectors(upper,fore).dot(axis),upper.dot(fore)));
  F.premultiply(turn);
  save(off,b);save(off,el);save(off,w);
  if(LITE)texels[off+w*8+7]=hf(A.grip);
  else for(let j=f;j<f+15;j++){
   const parent=PD.par[j];
   Q[j].copy(G).multiply(bend.fromArray(A.grip,4*(j-22)));
   P[j].set(h[j*3]-h[parent*3],h[j*3+1]-h[parent*3+1],h[j*3+2]-h[parent*3+2]).applyQuaternion(Q[parent]).add(P[parent]);
   save(off,j)
  }
  return top+row-(av>>3)*PB.ROW
 }
 function arm(p,A,av,pr,x,y,n,yaw,sc,d2){
  const J=p.handPair,a=J.adult,k=J.child,adult=p===a;
  // Neither hand may be holding a prop or cupping a phone during this gesture.
  if(pr&~(PR_.SCARF|PR_.PACK)||MV.wet||p.cv>.01||p.fu>.01||p.act||p.bug||p.dog){
   J.t=-1;J.w=0;return 0
  }
  if(adult){
   if(J.t!==PPL_GR.t-1)J.w=0;
   if(d2>180||k.kd!==1||!k.vis||k.l!==a.l||k.mf!==a.mf||k.bug||k.dog||k.hid||k.cv>.01||((k.mf?k.pm:k.pr)&~(PR_.SCARF|PR_.PACK))||!Number.isFinite(k.yaw))return 0;
   const i=av%8,j=k.a%8;
   if(used[i]+(i===j?1:0)>=rows||used[j]>=rows)return 0;
   const dt=Math.min(.067,PPL_GR.dt),dx=k.gx+(k.vx||0)*dt-x,dn=k.gn+(k.vn||0)*dt-n;
   const c=Math.cos(yaw),s=Math.sin(yaw),l=dx*s-dn*c,along=dx*c+dn*s,e=l>0?1:-1;
   const S=sc*A.hg.S,K=k.sc*AV[k.a].hg.S;
   // Estimate the two reach spheres from the shoulder locations. Blend
   // their centres in proportion to the arm lengths, then allow the linked
   // hands to hang as low as their overlapping volume permits.
   const ax=.20*S,bx=.22*K,sy=y+1.36*S,ky=k.gy+1.48*K;
   const v=Math.abs(l)-ax-bx,dS=sy-ky;
   const gap2=v*v+along*along+dS*dS,total=.515*(S+K);
   const ok=gap2<total*total&&d2<120&&!a.re&&!k.re&&!a.rk&&!k.rk&&a.cv<.02&&Math.cos(yaw-k.yaw)>.69&&
    Math.abs(l)>.42&&Math.abs(l)<1.00&&Math.abs(along)<.58&&Math.abs(y-k.gy)<.20;
   if(!J.w)J.side=e;
   J.w=clamp(J.w+(ok&&e===J.side?dt*3.15:-dt*5),0,1);if(J.w===0)return 0;
   J.t=PPL_GR.t;J.left=used[i]++;J.right=used[j]++;
   const t=S/(S+K),out=(1-t)*ax-t*bx;
   const hanging=clamp(1-gap2/(total*total),0,1);
   const reach=.012+.055*hanging*Math.sin(a.ph*6.283);
   J.x=x+t*dx+reach*c+out*s*J.side;
   J.n=n+t*dn+reach*s-out*c*J.side;
   J.y=lerp(sy,ky,t)-.19*hanging
  }else if(J.t!==PPL_GR.t)return 0;
  const e=adult?J.side:-J.side,row=solve(J,A,av,adult,e,x,y,n,yaw,sc,adult?J.left:J.right);
  PST.L=e<0?row:0;PST.R=e>0?row:0;PST.W=Math.round(32*J.w*J.w*(3-2*J.w))/32;
  return e
 }
 return{attach,begin,flush,arm}
})();
const SUNNY={on:true};
// Sample the plane under the closer walkers. The Way is a continuous slope
// with smaller falls from one side to the other. A horizontal shadow on that
// plane was sometimes swallowed by the ground on one side of the walker.
// Bridges, treads, raised decks and the pitch have their own heights.
function soleGrade(p,x,y,n,yaw,d2){
 PST.gx=PST.gn=PST.grade=0;
 if(d2>=324||!p||p.act||p.sit||p.lane!=null||p.lw>=0||Math.abs(y-hT(x,n))>.15)return;
 const k=sst(18,12,Math.sqrt(d2))/.52;
 const xg=(hT(x+.26,n)-hT(x-.26,n))*k,ng=(hT(x,n+.26)-hT(x,n-.26))*k;
 if(Math.abs(xg)+Math.abs(ng)<.002||xg*xg+ng*ng>.024)return;
 const c=Math.cos(yaw),s=Math.sin(yaw);
 PST.gx=xg;PST.gn=ng;
 // 6 bits for each gradient, in the fraction below the strap and shorts ids.
 PST.grade=((32+Math.round(200*(xg*c+ng*s)))*64+32+Math.round(200*(xg*s-ng*c)))/8192
}
// The two sole landmarks are the ones plant() locks against the pavement. As the
// foot rolls forward the contact narrows to the toe. The foot in swing casts only
// a weak, spread shadow. Further out the two footprints merge into the body shadow.
function shade(A,x,y,n,yaw,sc,k){
 const c=Math.cos(yaw),s=Math.sin(yaw),B=KIT.bl,e=B.instanceMatrix.array,O=B.geometry.attributes.aO.array;
 const night=U.uNight.value,t=1+.14*night,S=A.hg.S,foot=sst(.15,.7,k),K=k*lerp(.96,1,night);
 for(let j=0;j<(foot?3:1);j++){
  if(KIT.nb>=KIT.capB)return;
  let X=0,Z=0,C=c,D=s,l=.92*S*t,w=.8*S*t,o=K*(.52+.08*night+.15*(1-foot));
  if(j){
   jointL(A,4+j);
   const h=A.hd,r=j===1?48:60;
   _jp.set(-.055*S,-h[r+1],0).applyQuaternion(_kq).add(_kp);
   _kv.set(h[r+3]-h[r],-h[r+1],h[r+5]-h[r+2]).applyQuaternion(_kq).add(_kp);
   const u=clamp(Math.min(_jp.y,_kv.y)/S,0,.18),q=(_jp.y-_kv.y)/S;
   o=1.09*K*foot*(1-sst(.003,.17,u));
   if(o<.035)continue;
   const dx=_kv.x-_jp.x,dz=_kv.z-_jp.z,L=Math.sqrt(dx*dx+dz*dz),a=.61+clamp(q*4,-.44,.36);
   X=_jp.x+a*dx;Z=_jp.z+a*dz;
   if(L>.001){C=(c*dx+s*dz)/L;D=(s*dx-c*dz)/L}
   l=(L+.19*S)*(1-.44*sst(.01,.114,Math.abs(q)))+.2*u;
   w=.196*S+.48*u
  }
  const i=KIT.nb++,p=i*16;
  X*=sc;Z*=sc;l*=sc;w*=sc;
  const dx=X*c+Z*s,dn=X*s-Z*c,a=PST.gx,b=PST.gn;
  e[p]=C*l;e[p+1]=(C*a+D*b)*l;e[p+2]=-D*l;e[p+4]=0;e[p+5]=1;e[p+6]=0;
  e[p+8]=D*w;e[p+9]=(D*a-C*b)*w;e[p+10]=C*w;
  e[p+12]=x+dx;e[p+13]=y+dx*a+dn*b+.004+j*.001;e[p+14]=-n-dn;
  e[p+3]=e[p+7]=e[p+11]=0;e[p+15]=1;O[i]=o
 }
}
/* one person, this frame: pick a level of detail, write the pose and the outfit */
const LODR={r:6.5,m:17,n0:0,n1:0,h0:15,h1:15,vx:.1,vn:.1,f:1,/* metres, squared, up to which a body has 400 triangles, and from which the coarsest will do */b:PHONE?PHONE.folk[1]**2:3364,c:PHONE?PHONE.folk[2]**2:7400,/* On a computer what counts is how tall somebody stands in the picture, not how many metres away: in a picture of 1440 points in height or more the bodies change at the distances written here, in a smaller one the two
   finest nearer (f), down to half: a body of 2500 triangles stood there 77 points tall, a triangle to a point. 400 triangles serve down to 34 points, against bright glass one sees the difference, and the coarsest body whoever is less than 26 points tall */
 size(){const P=TOWNR.high()*.5/Math.tan(cam.fov*.00873);LODR.f=mode==='cine'?1:clamp(P/1476,.5,1);LODR.b=Math.min(3364,(P*1.75/34)**2);LODR.c=(P*1.75/26)**2}},FARL=4;/* the coarsest body, the one of the far list */
// Avoid the same face in one group and the same outfit on another
// person of the same build. Club shirts may repeat in the next group.
// Four bits per colour channel and 24 for the trousers keep each positive
// outfit key below 48 bits. Negative keys describe faces and hair.
const PPL_SIG=new Map();
const swatch=v=>Math.round(Math.sqrt(Math.max(0,v))*7),
 lookOf=(a,w)=>{
  const md=w[3],kind=(a*8+md)*16+(w[8]|0);
  if(!md||md===2||md===3)return kind;
  const h=kind*4096+swatch(w[0])*256+swatch(w[1])*16+swatch(w[2]);
  return w[0]+w[1]+w[2]<.13?h*16777218+(w[4]+2):h
 },
 // People in a scene or behind a window can arrive at any moment.
 // Nobody walking in the street changes clothes for them.
 rank_=p=>p.inside?2:p.act?1:0,
 twin=(p,h,r2=484)=>{
  const L=PPL_SIG.get(h);
  if(L)for(const q of L)if(q!==p&&rank_(q)<=rank_(p)&&!((q.gx-p.gx)**2+(q.gn-p.gn)**2>r2))return true;
  return false
 };
function claim(p,on){
 // One face can fit several meshes. Check this second key at close range.
 const portrait=f=>-8192-((-1-f)&63);
 if(!on){
  if(p.sg!=null){
   const drop=k=>{const L=PPL_SIG.get(k);if(L){L.delete(p);if(!L.size)PPL_SIG.delete(k)}};
   drop(p.sg);p.sg=null;
   if(p.sf!=null){drop(p.sf);drop(portrait(p.sf));p.sf=null}
   if(p.sHair!=null){drop(p.sHair);p.sHair=null}
  }
  return
 }
 let w=p.mf?p.wm:p.w,h=lookOf(p.a,w);
 const fk=()=>-1-p.a*64-(w[14]/16&63),face=()=>w[14]&&(w[14]/16&63)<63;
 const alike=()=>twin(p,fk())||twin(p,portrait(fk()),16);
 const sameKit=()=>twin(p,h,w[3]>=2&&w[3]<4?64:484);
 if(sameKit()||face()&&alike())CROWD.aside(p.ls*100+p.a,()=>{
  for(let i=0;i<14&&sameKit();i++){
   const f=w[3]>=2&&w[3]<4;
   // Keep the team. If already wearing a coat, leave the shorts at home.
   const z=f&&i<9?CROWD.wear(p.a,{team:w[3]-2}):
    p.mn&&p.we&&!p.sit?CROWD.coat(p.a):CROWD.wear(p.a,p.mf?{m:1}:{});
   if(p.mn)z[13]=0;
   if(p.hv)break;
   z[5]=w[5];z[6]=w[6];z[14]=w[14];
   const same=p.w===p.wm;
   if(p.mf)p.wm=z;else p.w=z;
   if(same&&!f)p.w=p.wm=z;
   w=z;h=lookOf(p.a,w)
  }
  if(face())for(let i=0;i<8&&alike();i++){
   const z=CROWD.wear(p.a,{});
   for(const v of p.am===p.ad||p.act?[p.w,p.wm]:[w])if(v)for(const j of[5,6,14])v[j]=z[j]
  }
 });
 p.sg=h;p.sm=p.mf;p.smn=p.mn;
 const put_=k=>{const L=PPL_SIG.get(k);L?L.add(p):PPL_SIG.set(k,new Set([p]))};
 put_(h);
 if(face()){
  put_(p.sf=fk());put_(portrait(p.sf));
  // A party can still have the same haircut, especially in winter.
  // Keep grey, headwear and the complexion selected for this face.
  if(p.mf&&!p.kd&&!p.act&&!p.hv&&p.a!==CROWD.veil&&!(p.axm&196)&&w[6]>=0&&w[6]<4){
   const key=-9216-p.a*8;
   if(twin(p,key-w[6],14)){
    const count=w[14]%16>3.5?2:3,start=p.ls*17%1*count|0;
    for(let i=0;i<count;i++){
     const dye=(start+i)%count+1;
     if(!twin(p,key-dye,14)){w[6]=dye;break}
    }
   }
   put_(p.sHair=key-w[6])
  }
 }
}
const PZ={a:0,b:0,f:0},PIA=m=>(PB.far.indexOf(m)>0?['aI','aT','aB']:['aI','aT','aB','aX','aY']).map(k=>m.geometry.attributes[k]);
function pose(p,c,k,t,d2){t-=Math.floor(t);const F=t*c.n,i=Math.min(c.n-1,F|0);let fa=c.f0+i,fb=c.f0+(i+1)%c.n,fr=F-i;
 // a change of what someone is doing is eased in over a quarter of a second
 if(p&&d2<3600){if(p.ck!==k){if(p.ck){p.fo=p.fl;p.tt=0}p.ck=k;if(HOLD.on)p.tt=1}if(p.tt<1){p.tt+=PPL_GR.dt/(p.an?.42:p.k&&!p.re?.65:.28);fb=fr>.5?fb:fa;fa=p.fo;fr=Math.min(1,p.tt);fr=fr*fr*(3-2*fr);if(p.tt>=1)p.fl=fb}else p.fl=fr>.5?fb:fa}else if(p){p.ck=k;p.tt=1}PZ.a=fa;PZ.b=fb;PZ.f=fr}
// where an ankle is right now, in the body's own frame: [forward, up, side]
const ANK=[0,0,0];function ankle(A,s,sc){const a=(PZ.a*7+5+s)*7+4,b=(PZ.b*7+5+s)*7+4,B=A.bp,f=PZ.f;for(let i=0;i<3;i++)ANK[i]=(B[a+i]*(1-f)+B[b+i]*f)*sc;return ANK}
/* Seen from behind or beside the bike: the strip from the lens to the rider belongs to the ride. Walkers go round it (weave), the camera comes in when somebody stands in it (rideCam),
   and only who touches the lens itself is left out for as long as that lasts: whole, with hat, bag and shadow, never half. The lens is set by rideCam; T says when. Other cyclists do the same sum on the card (17c_life.js) */
const LENS={T:-9,x:0,n:0,y:0,c:1,s:0,L:4,vx:0,vn:0};U.uCut={value:new THREE.Vector4(0,0,0,-99)};
const atLens=(p,x,y,n)=>{if(T-LENS.T>.3)return false;const dx=x-LENS.x,dn=n-LENS.n,h=LENS.y-y;return dx*dx+dn*dn<(p&&!p.nq?.64:.30)&&h>0&&h<3};
const LENSGL=`uniform vec4 uCut;varying float vCq;float cutQ(vec2 p){return uTime-uCut.w<.3&&distance(p,uCut.xy)<.95?0.:1.;}
`,LENSFR='if(vCq<.5)discard;\n';
/* Beyond 66 m a walker moves a fifth of a point from one frame to the next. So whoever is that far, and not just changing from one level of detail to another, stands in a list of its own (PB.far[2])
   that is written, and sent, every second frame; at once if you jump, turn fast or match day begins. In between nothing has to be worked out for them. */
const VF={go:true,on:0,p:new V3(1e9,0,0),q:new THREE.Quaternion(),m:null,tick(){const a=cam.position.distanceToSquared(VF.p),b=Math.abs(cam.quaternion.dot(VF.q));VF.go=VF.off||!VF.go||a>4||b<.99985||VF.m!==match;if(VF.go){VF.p.copy(cam.position);VF.q.copy(cam.quaternion);VF.m=match;PB.n[2]=PB.far[2].ns=0}},
 far:(p,d2)=>d2>(PHONE?LODR.c:Math.max(4300,LODR.c))&&(p.lv===undefined||p.lv<0||p.lv===FARL&&!(p.lf<1)),
 put(av,x,y,n,yaw,sc,k,ph,w,d2,hy,pr,p,seen){if(!VF.far(p,d2)){p.vf=0;put(av,x,y,n,yaw,sc,k,ph,w,d2,hy,pr,p)}else if(VF.go){p.vf=1;VF.on=1;put(av,x,y,n,yaw,sc,k,ph,w,d2,hy,pr,p,seen);VF.on=0}else if(!p.vf)put(av,x,y,n,yaw,sc,k,ph,w,d2,hy,pr,p)}};
/* In the film nobody changes while you look: how finely somebody is drawn is chosen once, when they come into the shot, for the nearest they will be to the lens before it ends, and it counts for more the longer the lens */
const FILM={z:1,i:-1,r0:49,r1:282,/* as many fine bodies as on a ride and no more: the nearest of those in front of the lens when the shot begins */plan(){FILM.i=cs.i;cam.updateMatrixWorld();const D=[],e=cam.matrixWorld.elements,cx=cam.position.x,cz=cam.position.z,q=v=>D.length>v?D[v]:1e9;for(const L of[people,STILL])for(const p of L){if(p.gx===undefined||p.act||p.bad)continue;const x=p.gx-cx,z=-p.gn-cz,d=x*x+z*z;if(d<8100&&-(x*e[8]+z*e[10])>.8*Math.sqrt(d))D.push(FILM.near(p,p.gx,p.gn,d+(cam.position.y-1-(p.gy||0))**2))}D.sort((a,b)=>a-b);FILM.r0=Math.min(49,q(mobile?4:12));FILM.r1=Math.min(282,q(mobile?18:52))},near(p,x,n,d2){const s=SHOTS[cs.i];if(!s||s.bus)return d2/(FILM.z*FILM.z);let b=d2;const k0=Math.min(1,cs.t/s.d);for(let i=1;i<=4;i++){const k=k0+(1-k0)*i*.25,c=s.pos(k),t=(k-k0)*s.d,X=x+(p.vx||0)*t-c[0],N=n+(p.vn||0)*t-c[2];b=Math.min(b,X*X+N*N+(c.length>3?0:(c[1]-(p.gy||0)-1)**2))}return b/(FILM.z*FILM.z)}};
const LFD={t:.15,cut:false};// how long one level of detail takes to dissolve into the next; none after a cut
let STP=0;// strap drawn on the cloth: kind + 4 x colour
// Live and baked gestures share rows across all bodies in a column. Their
// CPU frames follow the clips immediately. Arm overrides already use texture rows.
const poseSkip=(A,f)=>f>=PB.ROW?A.lv.skip:0;
function emit(A,av,l,fd,x,y,n,yaw,sc,w,hy,p,aL,aR,shadow=false){let m,q;if(l<2){if(A.ct[l]>=A.M[l].instanceMatrix.count){if(fd<0)return;l=2}else{m=A.M[l];q=A.ct[l]++;if(l)LODR.n1++;else LODR.n0++}}if(l>1){let z=l===4?VF.on?2:3:l===3&&VF.on?2:l-2;if(z===3&&PB.n[3]>=PB.far[3].instanceMatrix.count)z=1;m=PB.far[z];if(PB.n[z]>=m.instanceMatrix.count)return;q=PB.n[z]++}
 // Keep near counts for hysteresis but only pack attributes for pictures
 // that can be presented. The staggered far batch survives the next tick.
 if(ROAD_TIME.intermediate&&!VF.on)return;
 // Beyond one strand per pixel the shader already removes every hair shell. Skip their vertices as
 // well when all instances are far enough. Include leaning bodies, turns, telephotos and the edge of the lens.
 if(!l&&m.userData.hairBase&&(!q||m.geometry.drawRange.count!==Infinity)){
  const e=cam.matrixWorld.elements,S=A.hg.S*sc;
  const depth=e[8]*(e[12]-x)+e[9]*(e[13]-y-1.57*S)+e[10]*(e[14]+n);
  const near=depth<S*(.82+.0012*TOWNR.high()*cam.projectionMatrix.elements[5]);
  m.geometry.setDrawRange(0,near?Infinity:m.userData.hairBase)
 }
 const e=m.instanceMatrix.array,o=q*16,C_=Math.cos(yaw)*sc,s=Math.sin(yaw)*sc;e[o]=C_;e[o+1]=0;e[o+2]=-s;e[o+3]=0;e[o+4]=0;e[o+5]=sc;e[o+6]=0;e[o+7]=0;e[o+8]=s;e[o+9]=0;e[o+10]=C_;e[o+11]=0;e[o+12]=x;e[o+13]=y;e[o+14]=-n;e[o+15]=1;
 const g=m.geometry.attributes,a=g.aI.array,T_=g.aT.array,B=g.aB.array,X=g.aX.array,Y=g.aY.array,j=q*4;a[j]=PZ.a+PZ.f*.9999+poseSkip(A,PZ.a);a[j+1]=PZ.b+(1-swayAmount(p))*.5+poseSkip(A,PZ.b);a[j+2]=hy+8*Math.round(PST.N/.012);a[j+3]=av+(l<2&&p&&p.em*p.em>4e-4?p.em:0);B[j]=w[4];B[j+1]=w.length>14&&w[14]?w[14]:1008+Math.min(9.4,AV[av].tn+w[5]*3);if(PST.hat)B[j+1]+=1024;B[j+2]=w[6];B[j+3]=w[7];{const o=l>2&&w[8]?10:0;T_[j]=w[o];T_[j+1]=w[o+1];T_[j+2]=w[o+2];T_[j+3]=w[3]+(w[15]?4:0)+(fd===1?0:fd>0?fd<.012?.4998:fd*.49:.5-fd*.49)}const sh=shSees(x,y+.9,-n,1.6);if(l>2){if(w[13])B[j+1]+=w[13]*2048;if(sh)shFirst(m,q);return}X[j]=w[8];X[j+1]=p?p.bd:0;X[j+2]=aL+PST.L*10;X[j+3]=aR+PST.R*10;Y[j]=w[9];Y[j+1]=w[13]*32+STP+PST.grade;Y[j+2]=PST.l;Y[j+3]=PST.I+PST.W*32;if(shadow){
  // Use a slot in the street batch as scratch space, then release it. The depth pass
  // owns its copy. At capacity KEPT.crowd leaves it in the street batch instead.
  const last=KEPT.cn;KEPT.crowd(m,q);if(KEPT.cn!==last)PB.n[0]--
 }else if(sh)l===1&&KEPT.on?fd>0&&KEPT.crowd(m,q):shFirst(m,q)}
// how far forward an arm hangs, from shoulder to hand
function armAt(A,s){const a=PZ.a,b=PZ.b,f=PZ.f,j=s*2,B=A.bp,S=A.bs,o=3+s,p=(a*7+o)*7+4,q=(b*7+o)*7+4,hx=B[p]*(1-f)+B[q]*f,hy=B[p+1]*(1-f)+B[q+1]*f,x=S[a*4+j]*(1-f)+S[b*4+j]*f,y=S[a*4+j+1]*(1-f)+S[b*4+j+1]*f;return Math.atan2(hx-x,y-hy)}
/* What people do with their hands. Counted in photographs of Olympic Way (43 walkers whose hands can be seen): a quarter let both hang, two in ten have a telephone out, a quarter have their hands in their pockets or in front of them,
   three in ten carry something. Those who stand fold their arms or put their hands away. Everybody has a habit of their own (p.ls) and keeps it. Gives the row for the left and the right arm in ARMS, 0 for the arm of the recording */
const ARMS=[0,0],ARMK=new Set(['w1','w2','w3','ws','wq','wb','i1','i2','ls','wt','tx']);
function habit(p,A,k,pr){ARMS[0]=ARMS[1]=0;if(p.act||p.sit||p.bug||p.dog||p.jog||p.rk||p.tip>.01||p.cv>.01||pr<0||pr&(PR_.CUP|PR_.DOG)||!ARMK.has(k))return;
 const F=PB.FK,h=p.ls*.6180339%1,g=p.ls*.3713907%1,walk=k[0]==='w',kid=p.kd===1,tx=A.cl.tx.f0,J=CROWD.shirt.has(p.mf?p.am:p.ad)?F+1:h<.7?F:F+1;let L=0,R=0;
 if(k==='wt'||k==='tx')L=g<.62?J:A.cl.i1.f0;/* the recorded left arm holds nothing, a fist beside the hip */
 else if(kid){if(h<.16)L=R=F;}
 else if(pr&PR_.PHONE){R=tx;L=g<.55?J:g<.75?A.cl.i1.f0:0}
 else if(pr&(PR_.BAG|PR_.TOTE)){L=g<.44?J:g<.54?F+6:0}
 else if(p.hv){if(h<.30)L=R=F+5;else if(h<.55)L=R=F+4;else if(h<.72)L=R=F+3}
 else if(walk){if(pr&PR_.PACK&&h<.40){R=F+2;L=g<.45?F+2:g<.7?F:0}else if(g<.38)L=R=J;else if(g<.50)L=J;else if(g<.60)R=F+1;else if(g<.68)L=R=F+4;else if(g<.71)L=R=F+5}
 else if(p.fx&&p.fx.cam===2){/* an arm round whoever stands next, on the side of the telephone */if(p.se<0){L=F+8;R=J}else{R=F+8;L=J}}
 else if(h<.30)L=R=F+3;else if(h<.60)L=R=J;else if(h<.72)L=R=F+1;else if(h<.80)L=F+1;else if(h<.90)L=R=F+4;else if(h<.95)L=R=F+5;
 // A listener may smile back. Only a free hand joins in the conversation.
 if(walk&&(p.ld||p.fol)&&!p.dog){
  p.eg=p.chat<0?-.30:p.chat>0&&(p.ls*3.1+T*.06)%1<.38?.18:0;
  if(p.chat<0&&!kid&&R<=F+1&&!(pr&~(PR_.PACK|PR_.SCARF))){
   // In the speaker's turn a hand comes up for part of the sentence.
   // Leave time to lower it before the next person answers.
   const turn=T/3.7+(p.ld||p).ls*5.3,i=turn|0,t=turn-i;
   const seed=p.ls*.414214+i*.618034,h=seed-Math.floor(seed);
   if(t>.15*h&&t<.48+.19*h){
    if(p.chat===-2&&L<=F+1)L=F+7;else R=F+7
   }
  }
 }else if(!p.k)p.eg=0;
 // The bottom of the rucksack reaches the small of the back.
 if(R===F+5&&pr&PR_.PACK)L=R=F+4;
 // Uncross the arms over a scarf. Only reach for a strap if there is one.
 if(pr&PR_.SCARF&&R===F+3){L=J;R=pr&PR_.PACK?F+2:0}
 // A hand to the brow for a few steps when walking into the sun. The hand
 // comes down again on turning a corner, talking or taking out a telephone.
 if(walk&&!kid&&!p.hv&&!p.chat&&!(pr&~(PR_.PACK|PR_.SCARF))&&
    !((p.mf?p.axm:p.ax)&69)&&SUNNY.on&&k!=='wt'&&Math.abs(p.hy)<.38&&
    (p.ls*3.174+T*.059)%1<.235){
  const d=U.uSunD.value;
  if(d.y>.06&&d.y<.81&&Math.cos(p.yaw)*d.x-Math.sin(p.yaw)*d.z>.57*Math.sqrt(1-d.y*d.y)){
   R=F+9;if(L>=F+3)L=0
  }
 }
 // Leave the reaching hand free while the two walkers are beside one another.
 if(p.handPair&&p.handPair.child.kd===1&&!(pr&~(PR_.PACK|PR_.SCARF))&&!p.re&&!MV.wet)return;
 // A football shirt, shorts and the thin jeans have no opening for a
 // hand. Leave the swing in the recording on that side. The slow shuffle
 // and weight shifts in the two idle takes move the shoulder too far from
 // the hip for a pocket. On the steps the rising knee meets the palm.
 if(L===F||L===F+1||R===F||R===F+1){
  const w=p.mf?p.wm:p.w,a=p.mf?p.am:p.ad;
  const coat=!w||!kid&&!w[13]&&w[3]<2&&(w[15]||w[8]===5||w[8]===6||
   !CROWD.shirt.has(a)&&!CROWD.bare.has(a)&&(CROWD.suit.has(a)||CROWD.COATS.includes(a)));
  if(!coat||k==='ws'||k==='i1'||k==='i2'||!p.k&&!p.l&&p.gn>760&&p.gn<784&&Math.abs(STN.s(p.gx,p.gn))<10.75){
   if(L===F||L===F+1)L=0;
   if(R===F||R===F+1)R=0
  }
 }
 ARMS[0]=L;ARMS[1]=R}
const telling=p=>{const L=p.ld||p,u=T/3.7+L.ls*5.3,i=u|0,h=Math.sin(i*12.9898+L.ls)*43758.5453,v=h-Math.floor(h);return u-i<.72&&(p.ld?v>.5&&(v>.75?1:-1)===(p.sd>0?1:-1):v<.42)};
// A listener sometimes dips their head and lifts it again part way through
// the other person's turn. Vary the delay between turns and between listeners.
const replyNod=(p,t)=>{
 const turn=t/3.7+(p.ld||p).ls*5.3,i=Math.floor(turn),seed=p.ls*.618034+i*.381966;
 const a=seed-Math.floor(seed);
 if(a<.22)return 0;
 const q=(turn-i-.21-.27*a)/(.17+.04*(p.ls%1));
 if(q<=0||q>=1)return 0;
 return .13*Math.sin(q*6.2831853)*4*q*(1-q)*(1.18-.72*q)
};
const clasped=(L,R)=>L===R&&(L===PB.FK+4||L===PB.FK+5);
// The two arms are attached to separate, moving shoulders. Project the
// difference in shoulder travel onto the wrist motion from equal, opposite
// rotations. A little sliding up the hand is easier than through the palm.
function claspTurn(A,r){
 const S=A.bs,B=A.bp,a=PZ.a*4,b=PZ.b*4,f=PZ.f,h=r*4,w=(r*7+3)*7+4;
 const x=lerp(S[a+2]-S[a],S[b+2]-S[b],f)-(S[h+2]-S[h]);
 const y=lerp(S[a+3]-S[a+1],S[b+3]-S[b+1],f)-(S[h+3]-S[h+1]);
 const u=S[h+1]+S[h+3]-B[w+1]-B[w+8],v=B[w]+B[w+7]-S[h]-S[h+2];
 return clamp((2*u*x+v*y)/(2*u*u+v*v),-.17,.17)
}
/* they move there in a third of a second: first out of what they did, then into the next thing */
function arms(p,A,k,pr,dt,cut){cut=cut||HOLD.on/* behind the opening film no time passes: an arm that is up is up at once, as in the film */;habit(p,A,k,pr);
 // In the second idle take the torso turns almost sideways. Let go
 // before the turn and take up the clasp again when both shoulders return.
 if(k==='i2'&&!p.handPair&&clasped(ARMS[0],ARMS[1])){
  const S=A.bs,c=A.cl.i2,a=PZ.a*4,b=PZ.b*4,j=PZ.b+1<c.f0+c.n?b+4:c.f0*4,d=.13*A.hg.S;
  if(Math.abs(S[a+2]-S[a])>d||Math.abs(S[b+2]-S[b])>d||Math.abs(S[j+2]-S[j])>d)ARMS[0]=ARMS[1]=0
 }
 p.em+=(p.eg-p.em)*(cut?1:Math.min(1,dt*4.5));const same=p.hL===ARMS[0]&&p.hR===ARMS[1];if(cut||p.hW<.01&&!same){p.hL=ARMS[0];p.hR=ARMS[1];p.hW=cut?1:.011}else p.hW=clamp(p.hW+(same&&(p.hL||p.hR)?dt:-dt)*3.2,.001,1);
 if(p.hW>.02&&(p.hL||p.hR)){
  const w=p.hW,L=PST.L=p.hL,R=PST.R=p.hR;
  // Residual motion from the walk would shorten the forearm.
  const held=(same||cut)&&!p.handPair&&(clasped(L,R)||!L&&R===PB.FK+7||!R&&L===PB.FK+7);
  PST.W=Math.min(held?32:31,Math.round(w*w*(3-2*w)*32))/32
 }
 PST.N=p.nd<-.02?p.nd:Math.max(p.nd>.02?p.nd:0,PST.R===A.cl.tx.f0?.36*PST.W:0)}
const q_=d2=>clamp((31.6-Math.sqrt(d2))/8,0,1);
/* From the height of a pair of eyes a crowd hides itself: beyond a hundred metres one sees the first rows and their heads, the rest stands behind them. Up to half of those far off are left out, always the same ones;
   whoever looks down on them, from the stairs or the air, gets them all */
const behind=(p,y,d2)=>{
 if(mode==='cine')return false;
 const extra=(p.th===3||p.th===2)&&p.mf;
 if(d2<(extra?3969:1e4))return false;
 const d=Math.sqrt(d2),rate=extra?.89*sst(63,119,d):.55*sst(100,190,d);
 return p.ls*.7236068%1<rate*(1-sst(.022,.062,(MV.cy-y)/d))
};
/* both fists in the air, for a goal, on phones (17g_match_stage.js): how far the arms are lifted, and they pump, each in a beat of their own */
const leftCheer=(p,f)=>f*(p.salute===2?.32:p.salute===3?.91:.94);
const fistUp=p=>{const u=p.fu||0;return u>.01?u*u*(3-2*u)*((p.salute===3?1.94:2.72)+.15*Math.sin(T*(8+p.sd*3)+p.sd*40)):0};
// An unseen walker can still cast a shadow onto the scene. Bound the projected
// shadow by a sphere extending from the shoes to the tip of a raised umbrella.
// Low sun and steps allow extra length. The cinematic camera plans its own cuts.
function castsInView(x,y,n){
 if(!shSees(x,y+.9,-n,1.6))return false;
 const d=U.uSunD.value;
 if(d.y<.32)return true;
 const t=1.45/d.y;
 return camSees(x-d.x*t,y,-n-d.z*t,1.55+t)
}
// The station has three flights of fourteen treads. Look out for the next
// nosing before the feet arrive, lift the eyes on each flat return, and
// lean further into the climb than the descent. Use the same neck and
// spine controls as the glasses, hats and carried objects.
function stationPose(p,x,n,d2,ph,k,pr,hy){
 if(p.k||p.l||p.sit||p.act||p.rk||p.re||p.tip>.01||p.cv>.01||p.look>T||
    p.lw>=0||Math.abs(STN.s(x,n))>10.75)return hy;
 // On Olympic Way p.d is zero. Follow the same direction as walker().
 const t=STN.t(x,n),h=p.ls%1,v=p.ls*.7361%1,down=!(p.mf?p.hm:p.b);
 const w=sst(-1.45,-.05,t)*sst(STN.L+1.55,STN.L+.06,t)*sst(1521,729,d2);
 if(!w)return hy;
 // Each looks a slightly different distance ahead. The eyes come up
 // between checks, independently of the alternating weight transfer.
 const z=t+(down?-1:1)*(.35+.48*h),R=STN.run,L=R+STN.LAND;
 const q=z-L*clamp(Math.floor((z+.5*STN.LAND)/L),0,2);
 const flight=sst(-.78,.30,q)*sst(R+.78,R-.30,q);
 const beat=Math.sin(ph*12.56637+p.ls*.53),scan=sst(.45,.99,Math.sin(T*(.97+h*.73)+p.ls*4.2));
 const weight=w*(.52+.48*flight);
 // A linked arm was solved against a fixed point before this adjustment.
 if(!p.handPair&&!p.bug&&!p.dog)PST.l+=weight*PST.S*((down?.027:.067)+.041*v+.013*beat);
 if(k!=='wt'&&k!=='tx'&&k!=='wp'&&!(pr>=0&&pr&PR_.PHONE)){
  const check=w*(.53+.47*flight)*(1.-.56*scan)*(p.chat?.55:1);
  const pitch=(down?.26+.23*h:.081+.145*h)+.033*beat;
  PST.N=lerp(PST.N,pitch,check);
  hy=lerp(hy,(v-.5)*.33,check*.83)
 }
 // A loose hand can swing past the outside of the raised thigh. Keep
 // grips, the independent umbrella control and linked hands unchanged.
 if(pr>=0&&!p.bug&&!p.dog&&!p.handPair&&PST.I<=.5)PST.I*=1.-.95*w;
 return hy
}
function put(av,x,y,n,yaw,sc,k,ph,w,d2,hy=0,pr=0,p=null,seen=false){if(p)p.foot0=y;if(p&&d2>3969&&behind(p,y,d2)){p.lv=-1;return}if(d2<16){if(atLens(p,x,y,n)){if(p){p.nq=0;p.lv=-1}return}if(p)p.nq=1}if(PHONE&&d2>GOV.crowd*GOV.crowd||!seen&&d2>16&&!camSees(x,y+.9,-n,d2<3600||VF.on?5:1.4)){if(p)p.lv=-1;return}
 const shadow=d2<3600&&KEPT.on&&mode!=='cine'&&p&&!p.act&&!p.tb&&!(p.lw>=0)&&
  !camSees(x,y+.9,-n,pr<0||p.bug||p.fu>.01?2.1:1.6);
 if(shadow&&!castsInView(x,y,n)){p.lv=-1;return}
 const A=AV[av],c=A.cl[k];if(p&&p.pz===PPL_GR.t){}else pose(p,c,k,ph,d2);
 const old=p?p.lv??-1:-1,h0=old===0?1.21:1,h1=old>=0&&old<2?1.21:1,h2=old>=0&&old<3?1.12:1,gf=PHONE?GOV.folk*GOV.folk:LODR.f*LODR.f,fz=mode==='cine'&&p,d_=fz&&(old<0||LFD.cut)?FILM.near(p,x,n,d2):d2,l_=p&&p.lw>=0&&!fz?/* in the stands: by turn, not by distance (17g STG.fans) */(p.lw>1?p.lw:!p.lw&&A.fine?0:A.mid?1:2):fz&&old>=0&&!LFD.cut?old:A.fine&&d_<(fz?FILM.r0:LODR.r*LODR.r*h0*(PHONE?1:gf))?0:A.mid&&d_<(fz?FILM.r1:LODR.m*LODR.m*h1*gf)?1:d_<LODR.b*h2*(PHONE?gf:1)?2:d_<LODR.c*(old>=0&&old<4?1.07:1)?3:4,l=!PHONE&&!fz&&p&&old>=0&&old<2&&l_>old&&d2<(old?LODR.h1*LODR.h1:LODR.h0*LODR.h0)&&(x-MV.cx)*LODR.vx+(n+MV.cz)*LODR.vn>0&&!(p.lw>=0)?old:l_;
 // The two smallest bodies consume only pose and colour. Send them
 // directly once any transition has finished. Gestures, props, shadows
 // and the two-level dissolve below still run at their normal distances.
 if(d2>=3600&&l>2&&p&&(old===l&&!(p.lf<1)||old<0||LFD.cut||d2>14400)){
  if(old<0||LFD.cut||d2>14400){p.lv=l;p.lf=1}
  PST.L=PST.R=PST.W=PST.N=PST.A=PST.grade=PST.hat=0;
  emit(A,av,l,1,x,y,n,yaw,sc,w,hy,p,0,0);
  return
 }
 // On intermediate steps the near buffers will be replaced before
 // rendering. Still advance sway, gesture and linked-hand state, and
 // keep the exact counts and fades below. VF can retain its next frame.
 const project=!ROAD_TIME.intermediate||VF.on;
 let aL=0,aR=0,linked=0;PST.L=PST.R=PST.W=PST.N=0;if(d2<900)sway(p,w);if(p){if(d2<3600)arms(p,A,k,pr,PPL_GR.dt,old<0||LFD.cut);const st=p.sit?0:1;if(d2<5700){PST.l=(p.le+p.tip)*st;PST.I=0;PST.S=A.hg.S;PST.h=Math.max(p.bd,-.2)*.03}
  if(p.handPair&&d2<220&&!shadow)linked=JOIN.arm(p,A,av,pr,x,y,n,yaw,sc,d2);
  if(project){
  const clasp=PST.L&&clasped(PST.L,PST.R)&&!p.handPair&&!(pr&~(PR_.PACK|PR_.SCARF));
  // Neither swing nor inward tilt contributes once both hands are held.
  if(d2<1000&&(!clasp||PST.W<1)){const q=clamp((31.6-Math.sqrt(d2))/8,0,1);if(st){const B=A.bp,a=(PZ.a*7+3)*7+5,b=a+7,sy=A.bs[PZ.a*4+1],zz=.21*A.hg.S,ab=Math.min(Math.atan2(-B[a+1]-zz,sy-B[a]),Math.atan2(B[b+1]-zz,sy-B[b]));PST.I=clamp(ab+.015-.05*Math.max(p.bd,0),0,.27)*q}if(p.bug&&k[0]==='w'){aL=(.70-armAt(A,0))*q;aR=(.70-armAt(A,1))*q}else if(k[0]==='w'&&k!=='wt'&&k!=='wp'&&k!=='wd'){const hold=pr&(PR_.BAG|PR_.TOTE|PR_.DOG|PR_.CUP|PR_.PHONE);aL=((p.ag-1)*(armAt(A,0)-.1)+p.ao)*q;if(!hold)aR=((p.ag*(.8+(p.ls%1)*.4)-1)*(armAt(A,1)-.1)-p.ao*.6)*q}
   // As the path turns ahead of the shoulders, the outside arm comes forward. Leave both hands on a buggy and the carrying hand on its prop.
   if(p.k===0&&!p.bug&&!p.act&&pr>=0&&(k[0]==='w'||k==='rn')&&k!=='wp'&&k!=='wt'&&k!=='wd'){
    const turn=clamp((Math.cos(yaw)*p.vn-Math.sin(yaw)*p.vx)*.24,-.17,.17)*q;
    aL-=turn;if(!(pr&~(PR_.PACK|PR_.SCARF)))aR+=turn
   }
   /* hands come up */if(p.tip>.01&&!p.bug){aL+=p.tip*5.5*q;if(!(pr&~PR_.PACK&~PR_.SCARF)&&pr>=0)aR+=p.tip*4*q}}
  if(clasp){
   const w=PST.W,t=claspTurn(A,PST.L),s=.028*Math.sin(T*(.67+.24*p.ag)+p.ls);
   aL=aL*(1-w)+w*(s+t);aR=aR*(1-w)+w*(s-t)
  }else{const u=1-PST.W;if(PST.L)aL=aL*u+.035*PST.W*Math.sin(T*.9+p.ls);if(PST.R)aR=aR*u+.03*PST.W*Math.sin(T*.8+p.ls*3);
   if(PST.R===PB.FK+7||PST.L===PB.FK+7){
    const beat=PST.W*(.06+.13*Math.sin(T*(4.6+1.65*(p.ls%1))+p.ls*9)*(.58+.42*Math.sin(T*(2+.85*(p.ls*.7361%1))+p.ls)));
    if(PST.L===PB.FK+7)aL+=beat;else aR+=beat
   }}
  if(linked>0)aR=0;else if(linked<0)aL=0;
  PST.A=0;if(p.fu>.01){aR=fistUp(p);aL=leftCheer(p,aR)}else if(p.cv>.01&&d2<1000&&!p.sit){const e=p.cv*p.cv*(3-2*p.cv)*q_(d2);PST.A=aR=(p.cam===2?1.86:1.50)*e;aL=p.cam===2?.12*e:1.40*e}else if(pr<0&&!p.act&&!p.sit&&d2<1000){
   aR=umbrellaArm(q_(d2),w[7])
  }}
 }else PST.l=PST.I=PST.h=PST.A=0;
 let hood=false;
 if(project){
 if(p&&n>761&&n<783&&d2<1521)hy=stationPose(p,x,n,d2,ph,k,pr,hy);
 // A relaxed thumb still sits a palm's width inside the wrist. For a free
 // swing keep a few more centimetres of the recorded clearance at the hip.
 else if(d2<1000&&!PST.L&&!PST.R&&p&&!p.inside&&!p.sit&&!p.act&&!p.bug&&!p.dog&&!p.handPair&&
   !p.rk&&p.tip<=.01&&p.cv<=.01&&p.fu<=.01&&!(pr&~(PR_.PACK|PR_.SCARF))&&
   ARMK.has(k)&&k!=='wt'&&k!=='tx'&&k!=='wb'){
  // No separate arm rows are in use here. A negative aY.w marks a
  // free arm. Measure its angle from -1 so a narrow stance can open
  // out as well as in, by at most two degrees.
  const f=q_(d2);
  PST.I=Math.max(-.034*f,PST.I-(A.g==='m'?.078:.050)*f)-1
 }
 if(d2<729&&!shadow)soleGrade(p,x,y,n,yaw,d2);else PST.grade=0;
 const gear=shoulderGear(p,pr);hood=d2<484&&p&&!p.act&&!p.sit&&w[3]===1&&!(gear&PR_.PACK)&&HOOD_CUT.has(A.n)&&
  (w[8]===5&&w[7]*59%1<.64||(w[8]===6||w[8]===7)&&w[7]*73%1<.24||
   !w[8]&&w[7]*73%1<.14&&w[0]+w[1]+w[2]<.68);
 {const h=w[7],x=p?(p.mf?p.axm:p.ax):0;PST.hat=pr>=0&&d2<900&&(x&196);STP=gear&PR_.PACK?1+4*(h*997%8|0):x&16?2+4*(h*869%8|0):x&8?3+4*(h*881%8|0):hood?4:0}
 }
 /* One body goes over into the next in dots, and nobody sees it as long as both stand alike. So not while somebody changes what they do: the finer body takes its feet along softly, the coarser one has put them down already, and one saw two pairs of legs in dots. And if there is no room any more for the body that goes, the one that comes is there at once, not half */
 let fd=1;if(shadow){p.lv=-1;p.lf=1}else if(p){if(old<0||LFD.cut||d2>14400){p.lv=l;p.lf=1}else if(l!==old&&!(p.lf<1)&&!(p.tt<1&&d2<3600)){p.lo_=old;p.lv=l;p.lf=0}if(p.lf<1&&p.lo_<2&&A.ct[p.lo_]>=A.M[p.lo_].instanceMatrix.count)p.lf=1;if(p.lf<1){p.lf+=PPL_GR.dt<.003?1/* time stands still: nobody stays half changed */:PPL_GR.dt/LFD.t;if(p.lf<1){fd=Math.max(.02,p.lf);emit(A,av,p.lo_,-Math.max(.02,p.lf),x,y,n,yaw,sc,w,hy,p,aL,aR)}}}
 emit(A,av,shadow?2:p?p.lv:l,fd,x,y,n,yaw,sc,w,hy,p,aL,aR,shadow);
 if(ROAD_TIME.intermediate||shadow&&pr>=0&&!p.bug)return;
 const fa=PZ.a;
 if(d2<900){if(p&&p.tb&&d2<620){_kp.set(p.tb[0],p.tb[2]+(p.tb[3]?.055:.006),-p.tb[1]);if(p.tb[3])_kq.setFromAxisAngle(_ky,p.tb[4]);else{_kq.setFromAxisAngle(_ky,p.tb[4]);_kq.multiply(FLAT)}kit(0,p.tb[3]?1:0,p.tb[3]?KIT.hx[(p.tb[4]*8|0)%8]:KIT.pc[0])}if(hood&&!shadow)coatHood(A,p,x,y,n,yaw,sc,w,d2);if(pr)carry(A,fa,pr,x,y,n,yaw,sc,w,p);if(!shadow&&p&&(p.mf?p.axm:p.ax)&&pr>=0)worn(A,p,x,y,n,yaw,sc,w,hy,d2);if(!shadow&&d2<729&&!(p&&p.sit&&!p.A/* those who work by the pitch have theirs */))shade(A,x,y,n,yaw,sc,clamp(2-Math.sqrt(d2)/13.5,0,1))}
 if(p&&p.bug&&d2<2000){const c=Math.cos(yaw),s=Math.sin(yaw);_kp.set(x+c*.36*sc,y,-(n+s*.36*sc));_kq.setFromAxisAngle(_ky,yaw);kit(3,0,KIT.bc[w[7]*863%KIT.bc.length|0],1,sc,1)}}
// Both dog models start from these same vertices. Positions are differences along each axis. A small step between indices takes one byte, a larger step two.
const DOGM=(()=>{const p=new Float32Array(595*3),i=new Uint16Array(3558),v=PK.bin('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'),u=PK.bin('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');
 for(let k=0;k<3;k++)PK.un(v,k*1190,595,p,k,3,1e-4);
 for(let k=0,j=0,h=0;k<i.length;k++){let a=u[j++];if(a>=128)a=(a-128)*256+u[j++];i[k]=h+=(a>>1)^-(a&1)}
 return{p,i,m:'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'}})();
const DOGS=(()=>{const cap=10,P=[],add=(g,part,sh)=>{const n=g.index?g.toNonIndexed():g,p=n.attributes.position.array,q=new Float32Array(p.length);for(let i=0;i<q.length;i+=3){q[i]=part;q[i+1]=sh;q[i+2]=p[i+1]}n.setAttribute('aD',new THREE.BufferAttribute(q,3));n.deleteAttribute('uv');P.push(n)};
 {const p=DOGM.p,n=Float32Array.from(new Int8Array(PK.bin(DOGM.m).buffer),v=>v/127),g=new THREE.BufferGeometry(),q=new Float32Array(p.length);for(let i=0;i<p.length;i+=3){const x=p[i],y=p[i+1],z=p[i+2];q[i]=y<.345&&Math.abs(z)>.012?(x>0?(z>0?2:1):(z>0?4:3)):x<-.275?5:0;q[i+1]=x>.525&&y<.60?.10:x>.33&&x<.40&&Math.abs(z)>.052?.72:1;q[i+2]=y}g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(n,3));g.setAttribute('aD',new THREE.BufferAttribute(q,3));g.setIndex(new THREE.BufferAttribute(DOGM.i,1));P.push(g.toNonIndexed())}
 for(const s of[-1,1])add(new THREE.SphereGeometry(.0095,7,5).translate(.440,.622,s*.034),0,.03);add(new THREE.SphereGeometry(.015,7,5).translate(.537,.580,0),0,.05);
 add(new THREE.TorusGeometry(.066,.009,6,16).rotateY(Math.PI/2).rotateZ(-.72).translate(.292,.535,0),0,-1);
 const g=mergeGeometries(P);g.setAttribute('aG',new THREE.InstancedBufferAttribute(new Float32Array(cap*2),2));const vs=s=>{s.vertexShader='attribute vec3 aD;attribute vec2 aG;varying vec3 vD,vO;varying float vG;\n'+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position;vD=aD;vO=position;vG=aG.y;if(aD.x>.5&&aD.x<4.5){float hp=aD.x>2.5?1.:0.,sd=mod(aD.x,2.);float a=sin(aG.x*6.2832+(hp+sd)*3.1416+hp*.5)*.42;vec2 pv=vec2(hp>.5?-.20:.18,.36);vec2 q=transformed.xy-pv;float k=(1.-smoothstep(-.12,.0,q.y));a*=k;transformed.xy=pv+vec2(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a));}else if(aD.x>4.5){float w=(-.275-position.x)*sin(aG.x*14.)*.9;transformed.z+=w;}transformed.y+=abs(sin(aG.x*6.2832))*.012;')},m=M(0xffffff,.92);m.customProgramCacheKey=()=>'dog';m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);vs(s);s.fragmentShader='varying vec3 vD,vO;varying float vG;\n'+LMG+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n{float f=vn(vO.xz*vec2(90.,160.)+vO.y*70.)*.35+.8;vec3 c=vG<.5?vec3(.42,.25,.11):vG<1.5?vec3(.035,.03,.028):vec3(.62,.56,.46);float pt=vG<.5?0.:smoothstep(.52,.6,vn(vO.xy*7.+vG*3.));if(vG>.5)c=mix(c,vec3(.78,.75,.70),max(pt*.8,(1.-smoothstep(.06,.12,vD.z))));else c=mix(c,vec3(.68,.52,.34),(1.-smoothstep(.16,.36,vO.y))*.35);diffuseColor.rgb=vD.y<0.?vec3(.35,.03,.03):c*f*vD.y;}').replace('#include <aomap_fragment>','float gvis=.8;'+VIS)};const d=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking});d.onBeforeCompile=vs;d.customProgramCacheKey=()=>'dogD';const q=new THREE.InstancedMesh(g,m,cap);q.customDepthMaterial=d;q.castShadow=q.receiveShadow=true;q.frustumCulled=false;q.userData.live=1;q.count=0;scene.add(q);return{m:q,n:0,cap,a:g.attributes.aG}})();
const LEAD=K('#7c1d22');
function walkDog(p,x,y,n,yaw,f,dt,sc){sway(p,p.mf?p.wm:p.w);PST.l=p.le;PST.I=0;PST.S=AV[p.a].hg.S;const d=p.dog,c=Math.cos(yaw),s=Math.sin(yaw),tx=x+c*1.05+s*.42,tn=n+s*1.05-c*.42;if(d.yw==null||hyp2(tx-d.x,tn-d.n)>4){d.x=tx;d.n=tn;d.yw=yaw}const wob=Math.sin(T*.7+d.k*2)*.3,ax=tx-s*wob-d.x,an=tn+c*wob-d.n,L=hyp2(ax,an),sp=Math.min(L*2.4,3);if(L>.02){d.x+=ax/L*sp*dt;d.n+=an/L*sp*dt;let q=(L>.12?Math.atan2(an,ax):yaw)-d.yw;q=Math.atan2(Math.sin(q),Math.cos(q));d.yw+=q*Math.min(1,dt*4)}d.ph+=(sp+.15)*dt/.62;if(DOGS.n>=DOGS.cap)return;const i=DOGS.n++,g=hP(d.x,d.n),k=[.92,.82,.70][d.k%3];_kp.set(d.x,g,-d.n);_kq.setFromAxisAngle(_ky,d.yw);_ks.setScalar(k);_km.compose(_kp,_kq,_ks);DOGS.m.setMatrixAt(i,_km);DOGS.a.array[i*2]=d.ph;DOGS.a.array[i*2+1]=d.k%3;
 // the lead, from hand to collar
 const A=AV[p.a];joint(A,f,4,_kp,_kq);_kv.copy(A.hb[1].d).multiplyScalar(.08).applyQuaternion(_kq);_kp.add(_kv);toWorld(x,y,n,c,s,sc);_kv.set(d.x+Math.cos(d.yw)*.26*k,g+.59*k,-(d.n+Math.sin(d.yw)*.26*k)).sub(_kp);const l=_kv.length();_kq.setFromUnitVectors(_ky,_kv.multiplyScalar(1/l));const S=KIT.at[1][2];if(S.n<S.cap){const j=S.n++;_ks.set(1,l,1);_km.compose(_kp,_kq,_ks);S.m.setMatrixAt(j,_km);S.m.setColorAt(j,LEAD);S.q[j]=2;if(shSees(_kp.x,_kp.y,_kp.z,2))shFirst(S.m,j)}}
const ball={x:0,n:0,vx:0,vn:0},ballM=new THREE.Mesh(new THREE.SphereGeometry(.115,16,12),M(0xffffff,.4));scene.add(ballM);
// for checking only (?shot): eight people side by side at one place, picked by the third decimal of the hour
const LINE={k:'',L:[]};function lineUp(pg,dt,T){const key=pg+(match?'m':'d');if(LINE.k!==key){LINE.k=key;LINE.L=[];CROWD.aside(pg*7919+11,()=>{for(let i=0;i<8;i++){const L=match?CROWD.FANS:CROWD.bagW,p={a:L[prn()*L.length|0],sc:.95+prn()*.1,ls:prn()*99,pr:0,pm:0};if(LINE.L.some(q=>q.a===p.a)){i--;continue}CROWD.body(p);p.w=CROWD.wear(p.a);p.team=i%2;CROWD.fan(p);p.mf=match;if(match){p.a=p.am}p.pr=p.pm&=~1;LINE.L.push(p)}})}
 LINE.L.forEach((p,i)=>{const x=-16+i*.60,n=540+(i%2)*.12,dq=(x-cam.position.x)**2+(n+cam.position.z)**2,fl=pg>6,k=pg>4&&!fl?['w1','w2','w3','ws','wq'][i%5]:['i1','i2','ls','t1'][i%4];p.st=1.3;put(p.a,x,hP(x,n)+.01,n,(fl?-1:1)*Math.PI/2+(i-3.5)*-.05,p.sc,k,p.ls+T/AV[p.a].cl[k].dur,match?p.wm:p.w,dq,0,match?p.pm:0,p)})}
const GRD=new Map();
// heads turn: to a friend while walking together, to a bike going by, or just around
const eyeHeight=p=>(p.gy??p.yy??p.y??0)+AV[p.a].hg.S*(p.sc||1)*1.68;
function glance(p,x,n,yaw,dt,T,mate,i){
 let g=0,pitch=0;
 const t=T*(.082+.06*(p.ls%1))+p.ls,u=t-Math.floor(t);
 if(u<.30)g=Math.sin(p.ls*7+Math.floor(t)*2.4)*.75;
 if(p.k){
  if(mate&&(p.gr?u>.16:u>.26&&u<.90))g=mate*.85
 }else{
  p.chat=0;
  if((p.fol||p.ld)&&!p.re&&!p.rk&&!p.dog){
   // A group stays in consecutive slots. Face whoever is talking, or check the child
   // beside you. Measure the bearing again after every corner or evasive step.
   let q=p.ld||people[i+1];
   const r=p.fol?people[i+2]:null;
   if(r&&r.ld===p&&(telling(r)||q&&!telling(q)&&Math.floor(T/3.7+p.ls*5.3)%2))q=r;
   if(q&&!q.hid&&(q===p.ld||q.ld===p)){
    const x1=q.gx-x,n1=q.gn-n,d2=x1*x1+n1*n1;
    if(d2>.08&&d2<8){
     const a=Math.atan2(n1,x1)-yaw,angle=Math.atan2(Math.sin(a),Math.cos(a));
     const speak=telling(p),listen=telling(q),family=p.kd===1||q.kd===1;
     const phone=p.ld&&p.ls*3.3%1<.7&&u>.12&&(q.mf?q.pm:q.pr)&PR_.PHONE&&!q.halt;
     const attend=phone||listen&&u>.12||speak&&u<.7||u>(family?.44:.63)&&u<.92;
     // Positive bearings put the companion on the left (-2). Prefer the
     // right (-1) if they are walking directly ahead or behind.
     p.chat=speak?(angle>.18&&angle<2.96?-2:-1):listen?1:0;
     if(attend&&Math.abs(angle)<2.55){
      const nod=listen&&!phone?replyNod(p,T):0;
      g=clamp(angle*.72,-1.02,1.02);
      pitch=clamp(.78*Math.atan2(eyeHeight(p)-eyeHeight(q)+(phone?.46:0),Math.sqrt(d2))+nod,-.44,.47)
     }
    }
   }
  }
 }
 if(p.c==='wt'||p.c==='tx'||p.c==='st'){g*=.12;pitch=0;p.chat=0}
 if(p.cam){if(p.cv>.05){g=p.cam===2?-.38:0;pitch=0}}else if(p.fx&&mate)g=mate*.85;
 const dr=mode==='drone',ox=dr?DRN.x:bk.on?bk.x:cam.position.x,on=dr?DRN.n:bk.on?bk.n:-cam.position.z;
 const dx=ox-x,dn=on-n,d=dx*dx+dn*dn;
 if(d<(p.look>T?200:30)&&d>.6&&(p.look>T||bk.on&&BW.mv&&(p.ls*13|0)%3!==0)){
  let q=Math.atan2(dn,dx)-yaw;q=Math.atan2(Math.sin(q),Math.cos(q));
  if(Math.abs(q)<(p.look>T?bk.on&&BW.v<4?2.85:3.15:q*p.hy>.36?2.05:1.35)){
   g=clamp(q,-1.05,1.05)*.9;p.chat=0;
   const h=dr?DRN.y:bk.on?(p.gy??p.yy??0)+1.53:cam.position.y;
   pitch=clamp(.72*Math.atan2(eyeHeight(p)-h,Math.sqrt(d)),-.52,.44)
  }
 }
 const alpha=1-Math.exp(-dt*(p.look>T?6.5:3.5+p.ls%1));
 if(!p.k)p.nd+=(pitch-p.nd)*alpha;
 p.hy+=(g-p.hy)*alpha;
 return p.hy
}
/* --- how people share the ground. A light hash grid finds neighbours; the bike's path is predicted from its steering --- */
const BW={a:0,w:0,mv:false,x:new Float32Array(11),n:new Float32Array(11),a_:new Float32Array(11),
 C:new Float64Array(11),S:new Float64Array(11),lookAhead2:0},THR={t:0,l:0,h:0,d:9},ME_={gx:0,gn:0,vx:0,vn:0},/* the drone as people see it: ahead of the camera when one flies it from behind */DRN={x:0,n:0,y:0};
const spaceReach=new Uint32Array(16384);
const gput=p=>{if(PPL_GR.n>=9000)return;
 if(p.bug||p.mo||p.sit)for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)
  spaceReach[gcell(p.gx+i*2,p.gn+j*2)]=PPL_GR.t;
 const k=gcell(p.gx,p.gn),i=PPL_GR.n++;PPL_GR.P[i]=p;PPL_GR.N[i]=PPL_GR.H[k];PPL_GR.H[k]=i};
/* nearest person to (x,n) within r metres: [dx, dn, distance] towards them, or null. The array is reused */
function personNear(x,n,r){let b=r*r,q=null;const m=Math.ceil(r/2);for(let i=-m;i<=m;i++)for(let j=-m;j<=m;j++)for(let k=PPL_GR.H[gcell(x+i*2,n+j*2)];k>=0;k=PPL_GR.N[k]){const p=PPL_GR.P[k];if(p.sit)continue;let d=(p.gx-x)**2+(p.gn-n)**2,X=p.gx,N=p.gn;if(p.bug&&p.yaw===p.yaw){const fx=p.gx+Math.cos(p.yaw)*.74,fn=p.gn+Math.sin(p.yaw)*.74,e=(fx-x)**2+(fn-n)**2;if(e<d){d=e;X=fx;N=fn}}if(d<b){b=d;q=p;PNR[0]=X-x;PNR[1]=N-n}}if(!q)return null;PNR[2]=Math.sqrt(b);PNR.p=q;return PNR}
// will this person and the bike meet within a second and a half?
function threat(x,n,vx,vn){if((x-bk.x)**2+(n-bk.n)**2>BW.lookAhead2)return false;THR.d=9;for(let i=0;i<=10;i++){const t=i*.15,dx=x+vx*t-BW.x[i],dn=n+vn*t-BW.n[i],h=BW.a_[i],c=BW.C[i],s=BW.S[i],f=dx*c+dn*s,l=-dx*s+dn*c;if(Math.abs(f)<1.05&&Math.abs(l)<THR.d){THR.d=Math.abs(l);THR.l=l;THR.t=t;THR.h=h}}return THR.d<.62}
// sideways room next to someone, in the direction (ux,un)
function roomy(p,ux,un,r=.75,q2=.3){const X=p.gx+ux*r,N=p.gn+un*r,R=Math.sqrt(q2);
 for(let i=X-R>>1;i<=X+R>>1;i++)for(let j=N-R>>1;j<=N+R>>1;j++)for(let k=PPL_GR.H[(i&127)|((j&127)<<7)];k>=0;k=PPL_GR.N[k]){
  const q=PPL_GR.P[k];if(q!==p&&(q.gx-X)**2+(q.gn-N)**2<q2&&Math.abs(q.gy-p.gy)<1.55)return false
 }return true}
// is there clear pavement that way: no wall, tree, bench, rail, water or person
/* tight: enough for a leap or a stumble, shoulder to shoulder; 2: only walls and things count, people are pressed aside (apart) */function sideOK(p,ux,un,tight){for(let d=.42;d<(tight===2?.6:tight?.8:1.35);d+=.3){const X=p.gx+ux*d,N=p.gn+un*d;if(hit(X,N)||nearObst(X,N,.27)||inWater(X,N,.2)){if(d>.9)break;return false}const g=Math.abs(hP(X,N)-hP(p.gx,p.gn));if(g>.35)return false}// The occupied seats on this deck are already in the grid. A clear
 // stretch of path never has to scan every chair and cafe in the borough.
 if(spaceReach[gcell(p.gx,p.gn)]===PPL_GR.t){
  const X=p.gx+ux*.9,N=p.gn+un*.9;
  for(let i=X-.71>>1;i<=X+.71>>1;i++)for(let j=N-.71>>1;j<=N+.71>>1;j++)for(let k=PPL_GR.H[(i&127)|((j&127)<<7)];k>=0;k=PPL_GR.N[k]){
   const q=PPL_GR.P[k];if(q.sit&&Math.abs(q.gy-p.gy)<1.55&&(q.gx-X)**2+(q.gn-N)**2<.5)return false
  }
 }
 return tight===2||(tight?roomy(p,ux,un,.55,.13):roomy(p,ux,un))}
// decide once what to do about the bike, then stick to it. 1 step clear, 2 stop and let it by, 3 hurry on
/* On the steps there is a handrail either side: whoever has a bike coming up or down behind them stands close to one rail and leaves the other half of the strip free */
function aside(p,T){if(p.lqT>T+.5)return;const w=bk.x-p.lm;/* all to one side, and the rider keeps to the other (bk.sd, bk.lm: rideSense). Who steers by hand gets the side away from them, and it is not changed for a hand's breadth */if(T-bk.lt<.4&&Math.abs(p.lm-bk.lm)<.5)p.lqS=-bk.sd;else if(!(p.lqT>T&&Math.abs(w)<.35))p.lqS=w>0?-1:1;p.lqT=T+2.2;p.look=T+1.4}
function react(p,vx,vn,T){if(p.lane!=null){aside(p,T);return}/* a rider who waits right behind you wants to pass: standing still is no answer */const press=bk.push&&Math.abs(bk.v)<1.3;const u=p.ls*17%1,sn=-Math.sin(THR.h),cn=Math.cos(THR.h),dx=p.gx-bk.x,dn=p.gn-bk.n,now=dx*sn+dn*cn,vp=vx*sn+vn*cn;let s=Math.abs(THR.l)<.12?(u<.5?1:-1):Math.sign(THR.l);
 if(Math.abs(vp)>.55&&!press){if(Math.abs(now)>.95&&now*vp<0){p.re=2;p.rt=T+2.6;return}if(THR.t>.35||now*vp>0){p.re=3;p.rt=T+1.5;return}s=Math.sign(vp)}
 else if(!press&&(!p.ld&&!p.l&&p.cx===undefined&&u>.90||p.k&&u>.86)){p.re=2;p.rt=T+1.6;return}
 if(!sideOK(p,sn*s,cn*s)){if((press||Math.abs(THR.l)<.5)&&sideOK(p,-sn*s,-cn*s))s=-s;else{if(press)/* nothing to either side: on ahead, at a slant */for(const k of[.8,-.8,.3,-.3,0]){const c=Math.cos(THR.h+k*s),e=Math.sin(THR.h+k*s);if(sideOK(p,c,e)){p.re=1;p.rt=T+1.5;p.rx=c;p.rn=e;p.rs=k*s<0?-1:1;p.rv=1.3;return}}p.re=2;p.rt=T+1.6;return}}p.re=1;p.rt=T+1.5;p.rx=sn*s;p.rn=cn*s;p.rs=s;p.rv=1+u*.4}
/* How a bike is met, in stages (p.rk). 0 a step aside in good time (react). 1 a leap: it is nearly there. 2 struck: stumbling the way they were pushed (struck, in 20c0_solids.js). 3 standing for a moment and looking after it.
   Everybody in their own way: 0 grown up, 1 child, 2 older, 3 with a pram. From how far it is noticed; how long before it arrives they leap, and how fast: a child late and light, older people and prams early, and without any leap */
const HEED={see:[6,4.2,8,8],hot:[.58,.40,.85,.95],go:[2.8,2.4,1.5,1.4]},kindOf=p=>p.bug?3:p.kd|0;
/* Did we cross this person's turn to look? Period and offset are in sixtieths of a second, independent of how often the picture is drawn. */
function crowdDue(t,dt,offset,period){const now=t*60+offset+1e-6;return Math.floor(now/period)!==Math.floor((now-60*dt)/period)}
/* bikeLine has just been asked about this person */
function heed(p,T){const v=BW.v,f=PPL_BL.f,l=PPL_BL.l,al=Math.abs(l);if(v<1||f<-.3||al>(v>4?3.4:2.8)||f>8+v*2.6)return;const k=kindOf(p);
 /* A bicycle that comes up fast is heard: the tyres, the chain, the wind. Nearly everybody looks round, each at a moment of their own between one and two seconds before it is there, and after it as it goes; and whoever it will pass at arm's length gives it another half a metre */
 if(v>4&&mode==='ride'){const u=p.ls*5.3%1;if(T>p.look+.6&&p.ls*23%1<.88&&f<v*(1+u)&&f>v*.12)p.look=T+f/v+.7+u*.9;if(p.lane==null&&!p.re&&!p.rk&&al>.6&&al<1.7&&f<v*(.75+.45*u)&&f>v*.2){if(!p.k){if(!(p.bt>T)){p.bs=l>=0?1:-1;p.bt=T+f/v+.25}}else if(al<1.25&&!p.sit&&!p.hv&&T>p.nq2){const s=l>=0?1:-1,x=-Math.sin(bk.a)*s,n=Math.cos(bk.a)*s;p.nq2=T+4;if(sideOK(p,x,n,true)){p.re=1;p.rs=s;p.rx=x;p.rn=n;p.rv=.8;p.rt=T+.55;p.mvd=1}}}}
 if(T>p.look+2.6&&f<HEED.see[k]+v*.3&&(al<1.1||p.ls*23%1<.45))p.look=T+.9+p.ls*3%1*.9;
 if(p.lane!=null||p.rk)return;
 // On match days there is often another shoulder where a late sidestep
 // would go. Listen for the rider before they are on top of us, and make
 // room gradually in the stream of people going the same way. Keep the
 // old immediate reaction for turns, crossings and surprises.
 if(p.mf&&!p.k&&!p.l&&!p.bug&&v>2.15&&f>.15&&al<1.32&&mode==='ride'&&
    Math.abs(BW.w)<.45&&Math.abs(bk.y-p.gy)<1.4&&(!p.re||p.re===2)){
  const u=p.ls*43.107%1,
   gain=Math.max(1,v-p.vx*PPL_BL.c-p.vn*PPL_BL.s),
   time=(f-1.08)/gain,early=1.38+.46*u+(MV.bell?.36:0);
  if(time<early){
   p.look=Math.max(p.look,T+time+.52);
   if(al<.68&&time>-.05){
    makeWay(p,T,k);
    if(p.re===1){p.rd=0;return}
   }else if(al<.98+.22*u&&!p.re){p.bs=l>=0?1:-1;p.bt=T+.43}
  }
 }
 /* a bike at a walk that wants to get on: the crowd opens before it gets there. Each looks a few times a second, so they do not all move at once */
 if(v<3.6&&bk.push){if(!p.re&&al<wide()-.12&&f<(MV.bell?9:4.6)&&crowdDue(T,PPL_GR.dt,p.ls*8|0,8))makeWay(p,T,k);return}
 if(al>.74||v<2.2)return;
 if(k===3&&!p.re&&f<v*2.6&&f>v*.9){THR.l=l;THR.h=bk.a;THR.t=f/v;react(p,p.vx,p.vn,T);return}
 if(f<Math.max(2,v*HEED.hot[k])&&!(p.re===1&&al+p.rv*f/v*.8>.7))leap(p,T,k)}
/* how far from the bike's line one stands to be out of the way: further when the bell has rung */
const wide=()=>MV.bell?1.4:1;
/* a few steps to the side one is on, and there one stays until it has passed; shoulder to shoulder if need be. In a throng they press in between the others, who give way in turn; who cannot even do that walks on ahead, faster */
function makeWay(p,T,k){const c=Math.cos(bk.a),e=Math.sin(bk.a),l=PPL_BL.l,s0=Math.abs(l)<.1?(p.ls*17%1<.5?1:-1):Math.sign(l);for(let i=0;i<(p.k?4:6);i++){const s=i<2||i===4?s0:-s0,w=i&1?.8:0;if((i===2||i===3||i===5)&&Math.abs(l)>.35)continue;const x=-e*s*Math.cos(w)+c*Math.sin(w),n=c*s*Math.cos(w)+e*Math.sin(w);if(!sideOK(p,x,n,i>3?2:true))continue;p.re=1;p.rs=s;p.rx=x;p.rn=n;p.rv=[1.3,1.4,.85,.9][k]*(.9+p.ls*7%1*.2);p.rt=T+1.7;p.mvd=1;return}if(!p.k&&p.vx*c+p.vn*e>.3){p.re=3;p.rt=T+.8}}
function leap(p,T,k){const c=Math.cos(bk.a),e=Math.sin(bk.a),l=PPL_BL.l,s0=p.re===1&&p.rs?p.rs:Math.abs(l)<.1?(p.ls*17%1<.5?1:-1):Math.sign(l);p.look=T+1.8;p.rk=1;p.mvd=1;
 /* straight to the side, or to the side and on; to the other side only from the middle */for(let i=0;i<4;i++){const s=i<2?s0:-s0,w=i&1?.75:0;if(i>1&&Math.abs(l)>.3)break;const x=-e*s*Math.cos(w)+c*Math.sin(w),n=c*s*Math.cos(w)+e*Math.sin(w);if(!sideOK(p,x,n,true))continue;p.re=1;p.rs=s;p.rx=x;p.rn=n;p.rv=HEED.go[k]*(.9+p.ls*7%1*.2);p.rt=T+(p.act?.5:.75);if(bk.v>3.5&&p.ls*29%1<.35)cry(p,.45);return}
 /* nowhere to go: they stand fast */p.re=2;p.rk=3;p.rt=T+.8}
/* What else one turns round for. A crash: heads go up all round, one after the other (bk.hT when, bk.hK how hard). And a drone that hovers at head height a few steps away: one looks at it, looks away and looks again, and whoever has it in
   their face takes a step or two back from it (rk 4) */
function notices(p,T,d){if(bk.hT>T-1&&bk.hK>.2&&d<150&&!(p.look>T)&&T-bk.hT>.08+p.ls*3.7%1*.5)p.look=T+1.3+p.ls*2.3%1;
 if(mode!=='drone')return;d=(p.gx-DRN.x)**2+(p.gn-DRN.n)**2;if(d>40)return;const h=DRN.y-(p.k?p.yy??hP(p.gx,p.gn)+.01:p.gy);if(h<.5||h>3.6||EYE.v>3)return;if((T/(5+p.ls%3)+p.ls)%1<.72)p.look=T+.25;
 /* they look, and walk round it (eyeRoom); stepping back and coming again looked like a machine */}
/* and then: a look after it, or straight on */
function calmed(p,T){const k=p.rk;/* not if they would stand in its way */if((k===2||k===1&&p.ls*41%1<.55)&&!(PPL_BL.f>-.5&&PPL_BL.f<3&&Math.abs(PPL_BL.l)<.8)){p.re=2;p.rk=3;p.rt=T+(k===2?1.3:.6)+p.ls*7%1*.6;p.look=p.rt+.4}else p.re=p.rk=0}
/* the body leans the way it goes, further when it was pushed, and comes upright again */
const lean_=(p,dt)=>{const w=p.rk===2?.17:p.rk===1?.08:0;p.tip+=(w-p.tip)*Math.min(1,dt*(w>p.tip?15:4.5));if(!w&&p.tip<.002)p.tip=0};
// how far to one side of the bike's line someone now is; negative ahead means it has gone past
const PPL_BL={f:0,l:0,a:NaN,c:1,s:0};function bikeLine(x,n){
 if(PPL_BL.a!==bk.a){PPL_BL.a=bk.a;PPL_BL.c=Math.cos(bk.a);PPL_BL.s=Math.sin(bk.a)}
 const dx=x-bk.x,dn=n-bk.n,c=PPL_BL.c,s=PPL_BL.s;PPL_BL.f=dx*c+dn*s;PPL_BL.l=-dx*s+dn*c;const v=Math.max(1,Math.abs(bk.v)),f=clamp(PPL_BL.f,0,12);PPL_BL.l-=.5*BW.w/v*f*f}
// walking among others: choose a side once, keep to it, and ease off if there is nowhere to go
const AV_={w:0,s:1},WV={p:null,vx:0,vn:0,ca:1,sa:0,t:9,l:0,r:0,s:1};
function hitting(q,rad){
 const W=WV,dx=q.gx-W.p.gx,dn=q.gn-W.p.gn;
 intercept(dx,dn,dx*W.ca+dn*W.sa,q.vx,q.vn,rad)
}
// Reuse the same projection for a predicted collision, following pace
// and the choice of who walks ahead. Nothing is copied out of the grid.
function intercept(dx,dn,f,vx,vn,rad){
 if(f<-.25||f>6)return;
 const W=WV,wx=vx-W.vx,wn=vn-W.vn,ww=wx*wx+wn*wn;
 const t=ww>.01?clamp(-(dx*wx+dn*wn)/ww,0,2.4):0;
 if(t>=2.4)return;
 const ex=dx+wx*t,en=dn+wn*t;
 if(ex*ex+en*en>rad*rad)return;
 const l0=-dx*W.sa+dn*W.ca;
 if(t<W.t){
  const l=-ex*W.sa+en*W.ca;
  W.t=t;W.l=Math.abs(l)>.06?l:l0;W.r=rad
 }
 if(f>0&&f<1.25&&Math.abs(l0)<.5){
  const same=vx*W.ca+vn*W.sa;
  W.s=Math.min(W.s,same>.3?clamp(same/Math.max(.4,W.p.v)*(.55+f*.4),.2,1):clamp(f-.35,.15,1))
 }
}
/* Room round the eye. Somebody who stands and looks, or rides slowly, is a person too: walkers see them from far off and pass four metres to the side, two on the day of the match.
   Everybody who walks together takes the same side, and keeps to it. EYE: where the eye is, how fast it goes, k how much of that room it gets */
const EYE={x:0,n:0,y:0,v:0,k:1,c:0,/* a long lens cuts people off further away: nobody nearer than it can show from the knee up */R:4.5,r0:4.5,lens(){const b=cam.fov*.00873+Math.asin(clamp(cam.matrixWorld.elements[9],-1,1));EYE.r0=EYE.R;EYE.R=clamp((EYE.y-eyeFoot(EYE.x,EYE.n)-.6)/Math.tan(Math.max(.06,b)),4.5,9.5);return EYE.R>EYE.r0+1}},eyeFoot=(x,n)=>n<SN1&&n>167&&x>-23.3&&x<13?ST1:hP(x,n);/* the terrace is a deck, the land runs on below it */
function eyeRoom(p,ca,sa,T){const h=EYE.y-p.gy;if(EYE.k<.1||h<-1.5||h>4.5)return;const dx=EYE.x-p.gx,dn=EYE.n-p.gn;if(dx*dx+dn*dn>420)return;if(p.lane!=null){/* between two handrails: past on the other half of the strip */if(Math.abs(p.lm-EYE.x)<1.3&&dx*ca+dn*sa>-1&&!(p.lqT>T+.5)){p.lqS=EYE.x>p.lm?-1:1;p.lqT=T+2.2}return}if(h<.2||h>3.8||p.rtk>0||T-p.rts<6/* a post or a wall has just said which side to pass on: two wishes against each other hold one on the spot */)return;
 /* in the crowd of the final nobody keeps clear of anybody; only through the lens itself they do not walk */const R=Math.min((p.mf?p.gn<SN1?1.9:.95:EYE.R)*EYE.k,p.l?p.hw+1.2:9.5),f=dx*ca+dn*sa,l=-dx*sa+dn*ca,a=Math.abs(l);if(a>=R||f<-R*.6)return;const L=p.ld||p;if(!(L.eT>T))L.eS=l>0?-1:1;L.eT=T+3;
 const w=clamp((L.eS*l<=0?R-a:R+a)/Math.max(1.3,(f-R*.3)/Math.max(.6,p.v)),.05,.62);if(Math.abs(AV_.w)<w||AV_.w*L.eS<0&&AV_.s>.8)AV_.w=L.eS*w;if(f>0&&f<R+1&&a<1.2)AV_.s=Math.min(AV_.s,.55)}
/* the eye has just come here from somewhere else: whoever would be standing in front of it is somewhere else too. Nobody has seen them yet */
// Where groups take photographs leave one file of walkers against
// the opposite rail. Pairs and families take the wider lanes on either side.
function eyeLane(x,ls,single){const q=stepLane(x);if(match&&!single&&q>-5.4&&q<-1.8)return[-.20,2.06,-9.24,-11.5][ls*5.13%1*4|0];/* between those two rails friends stand; the bike's strip gets nobody more */if(EYE.k<.5||Math.abs(q-EYE.x)>(match&&!bk.on?.84:1.5)||EYE.n>SN0+20||EYE.n<SN1-26||EYE.y>eyeFoot(EYE.x,EYE.n)+3.8)return x;/* to either side, one strip or two, so that nobody queues for the next one */const h=ls*7.31%1,s=h<.5?1:-1,m=q+s*2.26*(h*4%1<.55?1:2);return m>10.2||m<-23.9?q-s*2.26:m}
function eyeClear(){
 EYE.c++;
 const R=match?1.08:EYE.R-.5,radius2=R*R+(match&&!bk.on?0:4);
 // After the jump, newDay may have given the arriving supporters a different
 // route. The spatial index still has their positions from the previous view.
 // Work from the path that will actually be drawn, including the whole family.
 for(let i=0;i<NP;){
  const leader=people[i];let end=i+1;
  while(end<NP&&people[end].ld===leader)end++;
  let shift=0;
  for(let k=i;k<end;k++){
   const p=people[k];
   if(p.lane!=null){
    if(Math.abs(p.lane-EYE.x)<(match&&!bk.on?.96:1.6)&&Math.abs(p.gn-EYE.n)<30){p.lane=null;p.lq=0;p.vis=0}
    continue
   }
   if((!p.l||p.rp)&&(p.mf?p.nom:!p.keep))continue;
   const n=p.l?p.gn:p.n,dn=n-EYE.n;
   if(dn*dn>radius2)continue;
   const dx=(p.l?p.gx:owX(n)+p.o+Math.sin(T*.05+p.wi)*.6)-EYE.x;
   if(dx*dx+dn*dn>radius2)continue;
   if(p.l)shift=(p.d>0?-1:1)*(2*R+2);
   else{
    const side=dx>0?1:-1,q=R+1.1+leader.ls*3.17%1*5.4;
    shift=(Math.abs(p.o+side*q)<14?side:-side)*q
   }
   break
  }
  if(shift){
   leader.eT=T+3;leader.eS=shift>0?1:-1;
   const along=(leader.ls*5.71%1-.5)*5;
   for(let k=i;k<end;k++){
    const p=people[k];
    if(p.l)p.s=clamp(p.s+shift,0,p.L);
    else{p.o=clamp(p.o+shift,-15,15);p.n+=along}
    p.vis=0
   }
  }
  i=end
 }
 for(const p of STILL)if(!p.hv||match){const dx=p.gx-EYE.x,dn=p.gn-EYE.n;if(dx*dx+dn*dn<(match?.9:EYE.R-1.1)**2&&Math.abs(EYE.y-1.6-(p.yy??EYE.y-1.6))<2.2)for(const q of p.gr||[p])q.ey=EYE.c}}
/* where the ride begins they walk as in the film before it, until somebody rides */
const ownWay=p=>PPL_GR.rode||(p.gx+13)**2+(p.gn-596)**2>17900;
function weave(p,ca,sa,T,m){const W=WV,L=p.ld||p,X=p.gx,N=p.gn,Y=p.gy;W.p=p;W.vx=p.vx;W.vn=p.vn;W.ca=ca;W.sa=sa;W.t=9;W.s=1;const lo=ownWay(p);let ab=0,sq=0;
 const halt=p.halt,stagger=(m>1||lo)&&p.lane==null,rad=p.mf?.62:.76;
 const vx=p.vx,vn=p.vn,{H,N:next,P}=PPL_GR;
 for(let i=-m;i<=m;i++)for(let j=-m;j<=m;j++){
  if(m>1&&i*ca+j*sa<-1.1)continue;
  for(let k=H[gcell(X+i*2,N+j*2)];k>=0;k=next[k]){
   const q=P[k];
   if(q===p||q.ld===L||q===L||Math.abs(q.gy-Y)>1.55)continue;
   if(q.sit){ // feet extend beyond the seat
    BUGO.gx=q.gx+Math.cos(q.yaw)*.55;BUGO.gn=q.gn+Math.sin(q.yaw)*.55;
    BUGO.vx=BUGO.vn=0;hitting(BUGO,.66);continue
   }
   if(q.mo){BUGO.gx=q.cx;BUGO.gn=q.cn;BUGO.vx=BUGO.vn=0;hitting(BUGO,q.kr+.62);continue}
   const dx=q.gx-X,dn=q.gn-N,f=dx*ca+dn*sa;
   if(!(f<-.25||f>6))intercept(dx,dn,f,q.vx,q.vn,rad);
   if(halt&&dx*dx+dn*dn<1.2)sq+=-dx*sa+dn*ca;
   // Strangers level with each other at one pace would march in
   // rows. One goes ahead and the other falls back half a step.
   if(stagger&&f>-1&&f<1&&!q.halt&&!q.k){
    const s=Math.abs(-dx*sa+dn*ca),v=Math.abs(q.vx-vx)+Math.abs(q.vn-vn);
    if(!lo){if(f>-.8&&f<.8&&v<.35&&s<3.2)ab+=L.ls<(q.ld||q).ls?-1:1}
    else if(v<.7&&s<2.6){
     const Q=q.ld||q,e=L.v-Q.v;
     ab+=(f>.5?-1:f<-.5?1:e>.05?1:e<-.05?-1:f>.12?-1:f<-.12?1:L.ls<Q.ls?-1:1)*(1.25-Math.abs(f)*.5)
    }
   }
   if(q.bug&&q.yaw===q.yaw){
    BUGO.gx=q.gx+Math.cos(q.yaw)*.74;BUGO.gn=q.gn+Math.sin(q.yaw)*.74;
    BUGO.vx=q.vx;BUGO.vn=q.vn;hitting(BUGO,.70)
   }
  }
 }
 if(m>1&&FX.H&&!p.lane){const D_=FX.d;for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let k=FX.H[gcell(X+ca*1.6+i*2,N+sa*1.6+j*2)];k>=0;k=FX.N[k]){const o=k*3;if(Math.abs(D_[o]-X)+Math.abs(D_[o+1]-N)>7)continue;BKO.gx=D_[o];BKO.gn=D_[o+1];hitting(BKO,D_[o+2]+.30)}}
 if(p.d0<90&&T-LENS.T<.3&&LENS.L>1.5){/* the strip between the lens and the rider: three rounds that ride along. They turn away who comes from outside; whoever is in the strip already walks out of it, and round a stopped bike as round any other */BKO.vx=LENS.vx;BKO.vn=LENS.vn;for(let k=0;k<3;k++){const q=LENS.L*k*.36;BKO.gx=LENS.x+LENS.c*q;BKO.gn=LENS.n+LENS.s*q;const r=k?.74:.95;if((X-BKO.gx)**2+(N-BKO.gn)**2>r*r&&(k<2||bk.v>.5))hitting(BKO,r)}BKO.vx=BKO.vn=0}
 /* and other cyclists as well */for(const q of CYC.near){const dx=q.x-X,dn=q.n-N;if(dx>6||dx<-6||dn>6||dn<-6)continue;BKO.gx=q.x;BKO.gn=q.n;BKO.vx=Math.cos(q.a)*q.v;BKO.vn=Math.sin(q.a)*q.v;hitting(BKO,q.v<.4?.80+Math.abs(Math.cos(q.a)*sa-Math.sin(q.a)*ca)*.62:.95);BKO.vx=BKO.vn=0}
 if(mode==='walk'||mode==='cine')hitting(ME_,mode==='cine'?1.5:.75);
 if((bk.on||mode==='walk')&&!BW.mv){// a stopped bike is furniture: curve round whichever end is nearer
  const q=Math.abs(Math.cos(bk.a)*sa-Math.sin(bk.a)*ca),R=.80+q*.62;BKO.gx=bk.x;BKO.gn=bk.n;hitting(BKO,R);const dx=bk.x-X,dn=bk.n-N,f=dx*ca+dn*sa-(1-q)*.75,l=-dx*sa+dn*ca;if(f>-.3&&f<1.7&&Math.abs(l)<R-.08){W.s=Math.min(W.s,clamp((f-.75)/.9,0,1));if(T>(p.look||0)+5)p.look=T+1.3;/* and whoever has to stop for it steps out to the side: nobody queues behind a bicycle */if(W.t>1.2){W.t=1.2;W.l=l;W.r=R}}}
 if(ab)W.s*=1+clamp(ab,-2,2)*.15;
 if(T-p.rts<6){p.sS=p.rsv;p.sT=T+.5}
 if(W.t<9){if(!(p.sT>T))p.sS=W.l>0?-1:W.l<0?1:p.ls*31%1<.5?1:-1;p.sT=T+1.4;const good=p.sS*W.l<=0,need=good?W.r-Math.abs(W.l)+.05:W.r+Math.abs(W.l);AV_.w=p.sS*clamp(need/Math.max(.9,W.t),.08,.46)}else AV_.w=0;AV_.s=W.s;if(p.d0<420&&mode!=='cine'&&!(p.bT>T))eyeRoom(p,ca,sa,T);/* stuck against something: try the other way. Stuck is who gets nowhere, however fast they would like to go: held off by somebody who stands beside them, people pressed against that person for ever */if((p.va<.12||p.halt)&&p.v>.5&&!p.re&&!(T<p.hu)){p.stk=(p.stk||0)+Math.min(.32,Math.max(PPL_GR.dt,T-(p.sinceWeave||T)));if(p.stk>1.3){/* and give that a fair try before the next */p.stk=-2.5;p.sS=p.esc>T-6||!sq?-(p.sS||1):sq>0?-1:1;p.sT=T+3;p.esc=T+2.2}}else if(!(p.esc>T))p.stk=0;/* wedged in between two who stand: no more pushing, but out to the side where there is more room, and only then on */if(p.esc>T){AV_.w=p.sS*.55;AV_.s=.15}if(p.lane==null&&p.d0<2500&&(p.gT>T||ownWay(p)))roundGroup(p,ca,sa,T);if((bk.on||mode==='walk')&&!BW.mv&&p.d0<90&&p.lane==null&&Math.abs(p.gy-bk.y)<1.2)roundBike(p,ca,sa,T)}
/* A bike that stands in the way. The post beside it, the room round the eye and the bike itself each used to say another side, and people danced to and fro before the front wheel for ever. Here one side is chosen, the nearer
   one that is open, and kept until they are past: first to the side, then on. Three seconds without getting anywhere: the other one */
/* Held up by people who stand, or by them and a post together: a push to the side does not lead round a whole group. So after a second they look at all that stands there side by side without a gap to walk through, take the end that is nearer and
   open, and keep to it until they are past; whoever walks with them comes along the same way. Three seconds without getting on: the other end */
function roundGroup(p,ca,sa,T){const L=p.ld;if(L&&L.gT>T&&!(p.gT>T)&&(L.gX-p.gx)*ca+(L.gN-p.gn)*sa>.2){p.gX=L.gX;p.gN=L.gN;p.gR=L.gR;p.gS=L.gS;p.gT=L.gT;p.gQ=T;p.gK=1}
 if(!(p.gT>T)){if(!(p.stk>1)||p.re||T<p.hu)return;let a=9,b=-9,far=0,n_=0;const S=GRP_;S.length=0;for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){const c=gcell(p.gx+i*2,p.gn+j*2);for(let k=PPL_GR.H[c];k>=0;k=PPL_GR.N[k]){const q=PPL_GR.P[k];if(q===p||!q.k&&!q.halt||q.ld===p||q===L||L&&q.ld===L||Math.abs((q.gy??p.gy)-p.gy)>1.2)continue;const m=q.mo&&!q.re,dx=(m?q.cx:q.gx)-p.gx,dn=(m?q.cn:q.gn)-p.gn,r=m?q.kr+.5:q.sit?.85:.56,f=dx*ca+dn*sa;if(f<-.1||f>3.6)continue;S.push(f,-dx*sa+dn*ca,r)}
   if(FX.H)for(let k=FX.H[c];k>=0;k=FX.N[k]){const o=k*3,dx=FX.d[o]-p.gx,dn=FX.d[o+1]-p.gn,f=dx*ca+dn*sa;if(f>-.1&&f<3.6&&Math.abs(dx)+Math.abs(dn)<7)S.push(f,-dx*sa+dn*ca,FX.d[o+2]+.3)}}
  /* what is right before them, and then whatever joins on to it */for(let i=0;i<S.length;i+=3)if(Math.abs(S[i+1])<S[i+2]&&S[i]-S[i+2]<.5){a=Math.min(a,S[i+1]-S[i+2]);b=Math.max(b,S[i+1]+S[i+2]);far=Math.max(far,S[i]);n_++}if(!n_)return;for(let t=0;t<4;t++){const a0=a,b0=b;for(let i=0;i<S.length;i+=3){const l0=S[i+1]-S[i+2],l1=S[i+1]+S[i+2];if(S[i]<far+1.3&&l1>a-.12&&l0<b+.12&&b-a<7){if(l0<a)a=l0;if(l1>b)b=l1;if(S[i]>far&&S[i]<2.6)far=S[i]}}if(a===a0&&b===b0)break}
  const shut=l=>{for(const f of[.2,far*.6,far+.6]){const x=p.gx+ca*f-sa*l,n=p.gn+sa*f+ca*l;if(solidPush(x,n,.24,p.gy+.3)||wallPush(x,n,.24,p.gy))return 1}return 0},qa=-a+shut(a-.1)*9,qb=b+shut(b+.1)*9;p.gS=qa<qb?-1:1;const l=(a+b)/2;p.gR=(b-a)/2;p.gX=p.gx+ca*far-sa*l;p.gN=p.gn+sa*far+ca*l;p.gT=T+4+p.gR*2;p.gQ=T;p.gK=0;p.stk=0}
 const dx=p.gX-p.gx,dn=p.gN-p.gn,f=dx*ca+dn*sa,l=-dx*sa+dn*ca;if(f<-.5){p.gT=0;return}if(p.halt||p.va<.1){if(T-p.gQ>3){p.gQ=T;if(p.gK++){p.gT=0;p.stk=-2;return}p.gS=-p.gS;p.gT=T+4+p.gR*2}}else if(T-p.gQ>1.5)p.gQ=T-1.5;
 p.esc=0;p.stk=0;const go=p.gR+.06+p.gS*l;if(go>0){AV_.w=p.gS*clamp(go*1.6,.42,.8);AV_.s=Math.min(AV_.s,go<.25?.7:.12)}else{AV_.w=0;AV_.s=Math.max(AV_.s,.75)}}
const GRP_=[];
function roundBike(p,ca,sa,T){const dx=bk.x-p.gx,dn=bk.n-p.gn,c=Math.cos(bk.a),s=Math.sin(bk.a),f=dx*ca+dn*sa,l=-dx*sa+dn*ca,q=Math.abs(c*sa-s*ca),h=Math.abs(c*ca+s*sa),need=.74+q*.62,front=.72+h*.62;if(f<-.7*h-.35||f>3.4||Math.abs(l)>=need&&!(p.bT>T)||Math.abs(l)>=need+.1)return;
 if(!(p.bT>T)){const shut=e=>{const t=l+e*(need+.05);for(const g of[f-front*.6,f,f+.5]){const x=p.gx+ca*g-sa*t,n=p.gn+sa*g+ca*t;if(solidPush(x,n,.24,p.gy+.3)||wallPush(x,n,.24,p.gy))return true}return false};let e=p.rtk===1?((p.rto-(p.l?p.o:p.gx-owX(p.gn)))*(p.l?p.d:Math.sin(p.pa)>0?-1:1)>0?1:-1)/* where their own way goes on */:Math.abs(l)<.08?(p.ls*31%1<.5?1:-1):l>0?-1:1;if(shut(e)&&!shut(-e))e=-e;p.bS=e;p.bH=0}
 p.bT=T+1.2;p.bH=p.halt?p.bH+PPL_GR.dt:0;if(p.bH>3){p.bS=-p.bS;p.bH=-2;p.bT=T+4}const go=need+.04+p.bS*l;if(go<=0)return;AV_.w=p.bS*clamp(go*1.6,.3,.85);/* whoever is clear of the handlebars already walks on past it, and does not creep until the last hand's breadth is reached */AV_.s=Math.max(f>front?clamp((f-front)/1.4,.05,1):.05,.9*clamp((Math.abs(l)-need+.32)/.2,0,1));if(T>(p.look||0)+5)p.look=T+1.3}
const FX={H:null,N:null,d:null};
// everything solid (20c0_solids), as rounds half a metre apart, for walkers choosing a way past
/* every standing person against every wall, whoever built it: moved to the open side at arm's length, or left out */
function clearWalls(){const G=new Map(),kk=(a,b)=>a*4096+b;for(const p of STILL)if(!p.sit){const k=kk(Math.floor(p.gx/8),Math.floor(p.gn/8));(G.get(k)||G.set(k,[]).get(k)).push(p)}const near=new Map();
 for(const w of WALLS){const x0=Math.min(w[0],w[2])-1,x1=Math.max(w[0],w[2])+1,n0=Math.min(w[1],w[3])-1,n1=Math.max(w[1],w[3])+1;for(let i=Math.floor(x0/8);i<=Math.floor(x1/8);i++)for(let j=Math.floor(n0/8);j<=Math.floor(n1/8);j++){const L=G.get(kk(i,j));if(L)for(const p of L)if(p.gx>x0&&p.gx<x1&&p.gn>n0&&p.gn<n1)(near.get(p)||near.set(p,[]).get(p)).push(w)}}
 const gap=(x,n,y,L)=>{let b=9,q=null;for(const w of L){if(w[4]>y+1.7||w[5]<y+.35)continue;const dx=w[2]-w[0],dn=w[3]-w[1],u=clamp(((x-w[0])*dx+(n-w[1])*dn)/(dx*dx+dn*dn||1),0,1),d=Math.hypot(x-w[0]-dx*u,n-w[1]-dn*u);if(d<b){b=d;q=w}}return[b,q]};
 for(const[p,L]of near){const y=p.mo&&p.yy||hP(p.gx,p.gn),[d,w]=gap(p.gx,p.gn,y,L);if(d>.36)continue;const dx=w[2]-w[0],dn=w[3]-w[1],l=Math.hypot(dx,dn)||1,ux=-dn/l,un=dx/l,s0=(p.gx-w[0])*ux+(p.gn-w[1])*un;let ok=false;for(const s of s0>=0?[1,-1]:[-1,1]){const x=p.gx+ux*(s*.46-s0),n=p.gn+un*(s*.46-s0);if(gap(x,n,y,L)[0]>.40&&!(bldTop(x,n)>y+.5)&&!solidPush(x,n,.2,y+.3)&&!STILL.some(q=>q!==p&&Math.hypot(q.gx-x,q.gn-n)<.5)){p.x=p.gx=x;p.n=p.gn=n;ok=true;break}}if(!ok)p.bad=1;PPL_KN.w=(PPL_KN.w||0)+1}}
function fixed(){const C_=[];for(const w of SOL.rods()){const k=Math.max(0,Math.ceil(Math.sqrt(w[4])/.5));for(let i=0;i<=k;i++)C_.push(w[0]+w[2]*(k?i/k:0),w[1]+w[3]*(k?i/k:0),w[5])}const n=C_.length/3;FX.H=new Int32Array(16384).fill(-1);FX.N=new Int32Array(n);FX.d=new Float32Array(C_);for(let i=0;i<n;i++){const k=gcell(C_[i*3],C_[i*3+1]);FX.N[i]=FX.H[k];FX.H[k]=i}}
const BUGO={gx:0,gn:0,vx:0,vn:0};const BKO={gx:0,gn:0,vx:0,vn:0};
// the clear strips between the handrails on the Olympic Steps
/* the middle of the strip between two rails: 85 cm of clear way to either side of it */const stepMid=x=>STRIP+1.13+2.26*Math.round(clamp((x-STRIP-1.13)/2.26,0,15));
const stepLane=x=>laneX(clamp(x,STRIP+1.13,STRIP+35.03));
const TURN=(p,a,dt,k,mx)=>{if(p.yaw!==p.yaw||p.yaw===null)p.yaw=a;let d=a-p.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));const s=clamp(d*Math.min(1,dt*k),-mx*dt,mx*dt);p.yaw+=s;return Math.abs(d)};
/* two people can never be in one place. Whoever is about to step into somebody is held off at arm's width: moved aside if there is room, held back if not */
const CPU_=[0,0];function apart(p,x,n,a,first,dt){let ox=0,on=0,sx=0,sn=0;const R=p.sc<.93?.44:.56,forward=Math.cos(a),side=Math.sin(a);for(let it=0;it<3;it++){let hit_=false;const X=x+ox,N=n+on,radius=spaceReach[gcell(X,N)]===PPL_GR.t?2:1;
  const i0=X-radius>>1,i1=X+radius>>1,j0=N-radius>>1,j1=N+radius>>1;
  for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++)for(let k=PPL_GR.H[(i&127)|((j&127)<<7)];k>=0;k=PPL_GR.N[k]){const q=PPL_GR.P[k];if(q===p)continue;let dx=x+ox-q.gx,dn=n+on-q.gn,d2=dx*dx+dn*dn;
  // Even the longest personal space ellipse fits inside one metre.
  // A seat, buggy or group may protrude beyond its owner's position.
  if(d2>1&&!q.sit&&!q.bug&&!q.mo)continue;
  if(q.bug&&q.yaw===q.yaw){const ex=dx-Math.cos(q.yaw)*.74,en=dn-Math.sin(q.yaw)*.74,e2=ex*ex+en*en;if(e2<d2){dx=ex;dn=en;d2=e2}}if(!it&&!first&&d2<.4225&&d2>.01&&p.lane==null&&!q.sit){const l=-dx*side+dn*forward,e=(.65-Math.sqrt(d2))*.9*dt*(l<0?-1:1);sx-=side*e;sn+=forward*e}let r=q.sit?.52:!p.mf&&q.k?R+.09:R;if(q.sit){const ex=dx-Math.cos(q.yaw)*.55,en=dn-Math.sin(q.yaw)*.55,e2=ex*ex+en*en;if(e2<d2){dx=ex;dn=en;d2=e2}}if(q.mo&&!q.re){/* a knot of friends is one round thing: nobody walks through the middle of it */const ex=x+ox-q.cx,en=n+on-q.cn,e2=ex*ex+en*en,k=q.kr+.47;if(e2<k*k){dx=ex;dn=en;d2=e2;r=k}}if(!q.sit&&!q.bug&&!(q.mo&&!q.re)&&p.lane==null){const f=(dx*forward+dn*side)*.68,l=-dx*side+dn*forward;d2=f*f+l*l}if(d2>=r*r||Math.abs((q.gy??p.gy??0)-(p.gy??0))>1.2)continue;let d=Math.sqrt(d2);if(d<.02){const w=p.ls*6.28;dx=Math.cos(w)*.02;dn=Math.sin(w)*.02;d=.02}
   // straight behind or in front: lean the way out to one side, always the same side for the same person
   const ca=forward,sa=side;let f=(dx*ca+dn*sa)/d,l=(-dx*sa+dn*ca)/d;if(Math.abs(l)<.35)l+=(p.ls*13%1<.5?-1:1)*.45;const m=hyp2(f,l)||1,e=r-d;f/=m;l/=m;ox+=(ca*f-sa*l)*e;on+=(sa*f+ca*l)*e;hit_=true}if(!hit_)break}ox+=sx;on+=sn;
 // A stationary observer has shoulders too. In a dense crowd another
 // walker's correction can push the one in front back towards the lens.
 // Resolve that contact with the same speed limit as other pedestrians.
 if(p.d0<4&&!bk.on&&EYE.k>.15&&p.lane==null&&mode!=='cine'){
  const h=EYE.y-p.gy,dx=x+ox-EYE.x,dn=n+on-EYE.n,d2=dx*dx+dn*dn,r=.78*EYE.k;
  if(h>.12&&h<2.3&&d2<r*r&&d2>.0001){
   const s=r/Math.sqrt(d2)-1;ox+=dx*s;on+=dn*s
  }
 }
 /* and nobody is pressed into the bike */if((bk.on||mode==='walk')&&p.lane==null&&!first){const bx=x+ox-bk.x,bn=n+on-bk.n;if(bx*bx+bn*bn<2&&Math.abs(p.gy-bk.y)<1.2){const c=Math.cos(bk.a),s=Math.sin(bk.a),f=bx*c+bn*s,l=-bx*s+bn*c,e=f-clamp(f,-.5,.84),d=hyp2(e,l);if(d<.42&&d>.001){/* on the way past its end to the other side they are held off straight ahead only, or they would never get across */if(!BW.mv&&Math.abs(e)>.02&&Math.abs(p.vl)>.1&&(side*s+forward*c)*p.vl*l<0){const k=Math.sign(e)*(Math.sqrt(.1764-l*l)-Math.abs(e));ox+=c*k;on+=s*k}else{const k=(.42-d)/d;ox+=(c*e-s*l)*k;on+=(s*e+c*l)*k}}}}
 /* nor into another cyclist */if(p.lane==null&&!first)for(const q of CYC.near){const bx=x+ox-q.x,bn=n+on-q.n;if(bx*bx+bn*bn>2||Math.abs(p.gy-(q.y??p.gy))>1.2)continue;const c=Math.cos(q.a),s=Math.sin(q.a),f=bx*c+bn*s,l=-bx*s+bn*c,e=f-clamp(f,-.6,.84),d=hyp2(e,l);if(d<.46&&d>.001){const k=(.46-d)/d;ox+=(c*e-s*l)*k;on+=(s*e+c*l)*k}}
 const L=hyp2(ox,on),mx=first?9:Math.max(.02,dt*2.6);if(L>mx){ox*=mx/L;on*=mx/L}CPU_[0]=ox;CPU_[1]=on;return L>.0002}
const LSTN=['ls','i1','i2'],TALK={t1:1,t2:1,ls:1,i1:1,i2:1};
/* Where can one walk? Every route is looked at metre by metre, half a metre at a time to either side of its line, and remembered: a wall, a ramp's end, a planter or a railing in the way is seen some metres
   ahead and passed, and nobody ever steps into one. A route is a mapped path (p.l) or Olympic Way itself. */
const WALKW={sol:null,m:new Map()},WKO=[0,0];
function walkCells(l){
 if(WALKW.sol!==SOL){WALKW.sol=SOL;WALKW.m.clear()}
 const k=l||0;let g=WALKW.m.get(k);
 if(!g){
  const lengths=l&&segLen(l);let L=640;
  if(l){L=0;for(let i=1;i<lengths.length;i++)L+=lengths[i]}
  const n=Math.ceil(L)+2;
  // Each half-metre square needs only two bits. 0 = unknown,
  // 1 = clear and 2 = blocked. A quarter of the bytes for long paths.
  WALKW.m.set(k,g={l,lengths,n,b:new Uint8Array((n*81+3)>>2),y:null,f:null});
  if(l)walkLevel(g)
 }
 return g
}
// Walk from both ends, so a bridge route climbs to the deck and the route
// underneath stays on the ground. Keep the metre samples in flat arrays.
function walkLevel(g){
 const {n,l,lengths}=g,X=new Float64Array(n),N=new Float64Array(n);
 let j=1,at=0;
 for(let i=0;i<n;i++){
  while(j<lengths.length-1&&i-at>lengths[j])at+=lengths[j++];
  const k=j*2,t=clamp((i-at)/(lengths[j]||1),0,1);
  X[i]=lerp(l[k-2],l[k],t);N[i]=lerp(l[k-1],l[k+1],t)
 }
 const Y=g.y=new Float32Array(n);
 for(const d of [1,-1]){
  let y=null;
  for(let q=0;q<n;q++){
   const i=d>0?q:n-1-q,x=X[i],m=N[i];
   y=y===null?l.up?groundAt(x,m,30):hP(x,m):groundAt(x,m,y-.1);
   Y[i]=d>0?y:Math.max(Y[i],y)
  }
 }
 g.f=new Uint8Array(n)
}
// Test the nine surrounding heights only when a walker first reaches a
// metre of the route. 1 = ordinary ground, 2 = check bridges and decks.
const walkY=(l,s,x,n)=>{
 const g=walkCells(l),i=clamp(Math.round(s),0,g.n-1);
 let f=g.f[i];
 if(!f){
  // Locate just this metre again. The two arrays of X and N from
  // walkLevel can go as soon as both ends have been sampled.
  const L=g.lengths;let j=1,at=0;
  while(j<L.length-1&&i-at>L[j])at+=L[j++];
  const k=j*2,t=clamp((i-at)/(L[j]||1),0,1),ax=lerp(l[k-2],l[k],t),an=lerp(l[k-1],l[k+1],t);
  f=1;
  for(let u=-4;u<=4&&f===1;u+=4)for(let v=-4;v<=4;v+=4){
   const X=ax+u,N=an+v;
   if(Math.abs(groundAt(X,N,g.y[i]+.6)-hP(X,N))>.02){f=2;break}
  }
  g.f[i]=f
 }
 return f===1?hP(x,n):groundAt(x,n,g.y[i]+.1)
};
function walkFree(g,s,o){const i=Math.round(s),j=Math.round(o*2)+40;if(i<0||i>=g.n||j<0||j>80)return false;const q=i*81+j,b=q>>2,h=(q&3)*2;let v=(g.b[b]>>h)&3;if(v===0){let x,n;const l=g.l,of=(j-40)/2;if(l){let r=i,k=2,L=0;for(;k<l.length;k+=2){L=g.lengths[k>>1];if(r<=L||k===l.length-2)break;r-=L}const ux=(l[k]-l[k-2])/(L||1),un=(l[k+1]-l[k-1])/(L||1);x=l[k-2]+ux*r-un*of;n=l[k-1]+un*r+ux*of}else{n=i+150;x=owX(n)+of}
  const y=l?groundAt(x,n,g.y[i]+.1):n<SN0+.1?owY(n)/* the steps and the forecourt are a deck: the passage below it was looked at, found to be indoors, and everybody on Olympic Way was set down thirty metres further on */:hP(x,n);v=Math.abs(y-(l?g.y[i]:y))>.7||solidPush(x,n,.26,y+.3)||wallPush(x,n,.26,y)||!l?.covered&&indoors(x,n,y)||inWater(x,n,.3)?2:1;g.b[b]|=v<<h}return v===1}
/* how far to either side of its middle people walk on Olympic Way */const wayL=n=>n>690?lerp(17,8.6,clamp((n-690)/26,0,1)):17;
/* how to go on from s, o in direction d: 0 straight ahead, otherwise WKO = [the offset to go to, metres until it is blocked]; false if there is no way */
function walkOn(g,s,o,d,side){
 let first=9;
 for(let k=0;k<6;k++)if(!walkFree(g,s+d*k,o)){first=k;break}
 if(first===9)return 0;
 const turn=(side||-o)>0?.5:-.5,limit=g.l?14:40;
 for(let reach=6;reach>=3;reach-=3){
  for(let j=1;j<limit;j++)for(let side=1;side>=-1;side-=2){
   const O=o+turn*j*side;let k=0;
   while(k<reach&&walkFree(g,s+d*k,O)&&(g.l||Math.abs(O)<wayL(s+150+d*k)-.5))k++;
   if(k===reach){WKO[0]=O;WKO[1]=first;return 1}
  }
 }
 return false
}
/* whoever comes into sight is standing in the open: from s, o to the nearest free place along the route */
function walkPut(p,g,s,o){for(let k=0;k<90;k++)for(let j=0;j<9;j++){const O=o+(j&1?-1:1)*Math.ceil(j/2)*.5,q=s+(k&1?-1:1)*Math.ceil(k/2);if((g.l||Math.abs(O)<wayL(q+150)-.5)&&walkFree(g,q,O)){if(k)p.l?p.s=q:p.n=q+150;if(k||j)p.o+=O-o;return}}}
/* something solid ahead on the route: to the free side in time, slower the nearer it is; no way through at all: turn round. p.rtk: -1 not looked yet, 0 the way is free, 1 go round, 2 closed */
/* Some mapped paths run into something on both sides, with a few metres in between. Whoever is set down there can only go to and fro. How far can one go from here, both ways together, up to a dozen metres? */
function shutIn(g,s,o){let sum=0;for(const d of[1,-1]){let O=o;for(let k=1;k<13;k++){let ok=false;for(const e of[0,.5,-.5,1,-1])if(Math.abs(O+e)<6&&walkFree(g,s+d*k,O+e)){O+=e;ok=true;break}if(!ok)break;sum++}if(sum>11)return false}return true}
/* before they come into sight they are set down in another part of their way, and those they walk with as well */
function moveOn(p,g){const L=p.ld||p,x=p.l[0],n=p.l[1],sets=[[p.l,p.L,p.hw]];if(p.l!==L.l)return;
 /* many mapped paths are a metre or three long, a kerb or a step: whoever was given one turns round every other second. The nearest longer ones that somebody walks already */
 // Keep the first four closest distinct paths, in encounter order on
 // a tie. A discarded distance cannot return as the cutoff only falls.
 const far=[];
 for(const q of people){
  const l=q.l;if(!l||l.covered||q.rp||!(q.L>24)||l===p.l)continue;
  const d=(l[0]-x)**2+(l[1]-n)**2;
  if(far.length===4&&d>=far[3].d)continue;
  let i=0;while(i<far.length&&far[i].d<=d&&far[i].q.l!==l)i++;
  if(i<far.length&&far[i].q.l===l)continue;
  far.splice(i,0,{d,q});if(far.length>4)far.pop()
 }
 for(const {q}of far)sets.push([q.l,q.L,q.hw]);
 for(const[l,len,hw]of sets){if(len<12)continue;const c=walkCells(l),o=clamp(L.o,-hw+.3,hw-.3),s0=l===p.l?L.s:L.ls/99*len;for(let t=1;t<9;t++){const s=(s0+len*(t*.6180340%1))%len;if(!walkFree(c,s,o)||shutIn(c,s,o))continue;const e=s-L.s,eo=o-L.o;for(const q of people)if(q===L||q.ld===L&&q.l){if(q.l!==l){q.l=l;q.ll=null;q.L=len;q.hw=hw}q.s=clamp(q.s+e,0,len);q.o+=eo;q.rnw=0;q.vis=0;q.rtk=-1}return}}}
function routeLook(p,i,d,dt_){const og=p.l?p.o:p.gx-owX(p.gn);
 if(p.rnw||crowdDue(T,dt_,i,p.d0<900?4:9)||p.rtk<0){const g=walkCells(p.l),s=p.l?p.s:p.gn-150;if(p.rnw&&p.gt){if(!walkFree(g,s,og))walkPut(p,g,s,og);p.rnw=0;if(p.l&&!p.l.covered&&!p.rp&&(!p.vis||T-p.vt<.4)&&shutIn(g,p.s,p.o)){moveOn(p,g);return}}
  /* a side once chosen is kept while it is open: chosen anew at every look, the nearer one changes with every sway and nobody gets past. Four seconds without getting there: then the other */
  let w=0,keep=p.rtk===1&&T-p.rts<4&&Math.abs(p.rto-og)>.1;if(keep){for(let k=0;k<3&&keep;k++)keep=walkFree(g,s+d*k,p.rto);if(keep){WKO[1]=9;for(let k=5;k>=0;k--)if(!walkFree(g,s+d*k,og))WKO[1]=k;WKO[0]=p.rto;w=WKO[1]<9||T-p.rts<1.5?1:0}}
  if(!keep){w=walkOn(g,s,og,d,p.rtk===1&&T-p.rts>=4?og-p.rto:0);if(w===1){p.rts=T;p.rsv=WKO[0]>og===((p.l?d:-d)>0)?1:-1}}p.rtk=w===false?2:w;
  /* open all round: nothing to look out for until the next look */p.rcl=1;for(let k=-1;k<2&&p.rcl;k++)for(let e=-.5;e<1;e+=.5)if(!walkFree(g,s+k,og+e)){p.rcl=0;break}
  if(w===1){p.rto=WKO[0];p.rtd=WKO[1]}/* right inside a building, where nobody sees them: out of it at the next look */if(w!==0&&p.vis){const q=wallPush(p.gx,p.gn,.1,p.gy);if(q&&q[2]>.5)p.rnw=1}}
 /* shut on both sides, and to and fro in between: after ten seconds without getting anywhere they stand still and take out the telephone, and as soon as nobody looks they walk on somewhere else along their way */
 if(p.vis&&p.gt&&T-p.nT>10){if(p.nT&&T-p.nT<14&&p.rtk>0&&!(T<p.hu)&&hyp2(p.gx-p.nX,p.gn-p.nN)<3.5){p.hu=T+22;if(p.l&&!p.ld&&!p.fol&&!p.rp&&!camSees(p.gx,p.gy+.9,-p.gn,1.5)){p.s=(p.s+p.L*(.3+p.ls*.37%1*.4))%p.L;p.vis=0;p.hu=0}}p.nT=T;p.nX=p.gx;p.nN=p.gn}
 if(p.rtk===1&&p.gt&&!(T<p.hu)&&!(p.bT>T)&&!(p.gT>T)){const e=p.rto-og;if(!p.vis)p.o+=e;else{p.o+=clamp(e*1.6,-1,1)*dt_;const back=p.rtd?1-clamp((p.rtd-.4)/2.2,0,1):0;p.va*=1-back*Math.min(1,dt_*9)}}
 else if(p.rtk===2){/* back once; if that way is shut as well they stand and wait until one opens, and out of sight they are set down where it is free */if(p.l&&!(T-p.rtt<25)&&(!p.ld||p.d!==p.ld.d)/* with whoever they walk with, never alone */){p.d*=-1;p.rtt=T;p.rtk=-1}else{p.va*=Math.exp(-dt_*6);if(p.gt&&crowdDue(T,dt_,i,60)&&!camSees(p.gx,p.gy+.9,-p.gn,1.5)){p.vis=0;walkPut(p,walkCells(p.l),p.l?p.s:p.gn-150,og)}}}}
/* would this step end in something solid? Then HB_ is where to stay instead */
const HB_={x:0,n:0},inSolid=(X,N,y)=>{const q=solidPush(X,N,.15,y+.3);if(q&&q[2]>.04)return true;const w=wallPush(X,N,.15,y);return!!w&&w[2]>.04};
function heldBack(p,x,n,y,a){if(!inSolid(x,n,y)||inSolid(p.gx,p.gn,y))return false;const c=Math.cos(a),e=Math.sin(a),l=-(x-p.gx)*e+(n-p.gn)*c,X=p.gx-e*l,N=p.gn+c*l,ok=!inSolid(X,N,y);HB_.x=ok?X:p.gx;HB_.n=ok?N:p.gn;return true}
const STK=STN.ux/STN.un,STL=Array.from({length:9},(_,i)=>STN.a[0]+(i*2.151-8.604)/STN.un+STK*(766-STN.a[1]));/* between the ten handrails, at n 766; they lean by STK a metre */
// not here today
const STAWAY=p=>p.bad||p.sv||p.th===1&&match||p.ey===EYE.c&&EYE.c||p.ev&&!(match&&U.uNight.value>.45)||p.av&&(match||!(U.uNight.value>.45))||p.dl&&match&&U.uNight.value>.45||p.aw||p.in_||!p.mf&&(p.mo||p.hv&&p.hv<2);
/* The crowd's frame is cut into short functions on purpose: browsers translate a function of moderate length into fast machine code, and give up on one as long as the whole of this
   (Safari sooner than the others), after which every number in it is a small object of its own, to be made and cleared away again. MV: what holds for the whole frame. WS_: where the walker now in hand has got to */
const FARSTEP=8,SHOT_=Q.has('shot'),MV={cx:.1,cz:.1,cy:.1,dt:.016,wet:false,eve:false,nt:false,cool:false,bell:false,lp:0},WS_={x:.1,n:.1,y:.1,a:.1},segLen=l=>{
 let S=pathLengths.get(l);
 if(!S){
  S=new Float64Array(l.length>>1);
  for(let j=2;j<l.length;j+=2)S[j>>1]=Math.hypot(l[j]-l[j-2],l[j+1]-l[j-1]);
  pathLengths.set(l,S)
 }
 return S
},pathLengths=new WeakMap();
/* Another day, another light: nobody turns into somebody else in front of you. Each has a wardrobe of two (day, match) and a mark of their own, mf, that says which is on. When the day changes, whoever is
   within fifteen metres or in the picture stays who they are; those out of view change, and those far off while the old picture still melts away, a share in every frame. A round of friends changes together.
   After a cut (a jump, a shot of the film) everything is new anyway, and all change at once */
/* and a third wardrobe, for the evening of a final (mn): who came in a shirt or in shorts wears a dark coat and long trousers after dark, on another body where the shirt belongs to the body */
const DAY={m:null,w:null,e:false,/* after dark or in cold weather, match or not */c:false,on:false,i:0,left:0,t:0},away=(p,m,w)=>w&&p.out&&(p.ls*7|0)%6?true:false;
function dressed(p,i,m,w){if(p.yd!=null&&p.mf!==m)p.yaw=m?p.ym:p.yd;if(p.tw&&p.mf!==m){const q=p.tw[m?0:1];for(let j=0;j<7;j++)p[DAYF[j]]=q[j]}warm(p,DAY.c?m?2:1:0);if(i>=0){p.mf=m;p.a=m?p.am:p.ad;if(!p.l)p.o=m?p.om:p.od;const A=AV[p.a];p.st=A.cl[m?p.cm:p.c].st*A.sc*p.sc;p.lv=-1;if(i<NP){WK.S[i]=0;WK.D[i]=0}}else{if(p.mf!==m||p.a!==(m?p.am:p.ad)){p.mf=m;p.a=m?p.am:p.ad;p.st=AV[p.a].cl.w1.st*AV[p.a].sc*p.sc;p.ck=''}p.aw=away(p,m,w);p.lv=-1}}
/* e: 0 by day, 1 on an ordinary evening, 2 on the evening of a match. What is worn over the wardrobe of the day or of the match lies in wd or wn, what it hides in we */
function warm(p,e){if(e===(p.mn|0))return;p.mn=e;if(p.we){const q=p.we;if(q[3]){p.am=q[0];p.wm=q[1];p.axm=q[2]}else{p.ad=q[0];p.w=q[1];p.ax=q[2]}p.we=null}if(!e)return;const m=e>1;if(!m){if(!p.w)return;const a=p.am,w=p.wm,x=p.axm,n=p.wn;p.am=p.ad;p.wm=p.w;p.axm=p.ax;p.wn=p.wd;warmer(p);p.wd=p.wn;p.ad=p.am;p.w=p.wm;p.ax=p.axm;p.am=a;p.wm=w;p.axm=x;p.wn=n;if(p.we)p.we[3]=0}else{warmer(p);if(p.we)p.we[3]=1}}
function warmer(p){
 if((p.sit||p.kd===1)&&p.wm&&p.wm[13]&&!p.hv&&!p.act){/* whoever sits, and every child, keeps their place and their body, in long trousers */if(!p.wn){p.wn=[p.am,p.wm.slice()];p.wn[1][13]=0}p.we=[p.am,p.wm,p.axm];p.wm=p.wn[1];return}
 if(p.hv||p.act||p.sit||p.jog||p.bug||p.kd===1||!p.wm||!(p.wm[13]||CROWD.bare?.has(p.am))&&
  (p.ls*3.7%1>.84||!(CROWD.shirt.has(p.am)||p.wm[3]>=2)))return;
 if(!p.wn)CROWD.aside(p.ls*79,()=>{
  let a=p.am;
  if(CROWD.shirt.has(a)||CROWD.bare?.has(a)){
   const L=CROWD.layers[AV[a].g];
   let j=prn()*L.length|0;
   if(p.ld&&L[j]===p.ld.am)j=(j+1)%L.length;
   a=p.mn===2&&p.winterCut!=null?p.winterCut:L[j]
  }
  const w=CROWD.coat(a);
  w[5]=p.wm[5];w[6]=p.wm[6];w[7]=p.wm[7];w[14]=p.wm[14];
  p.wn=[CROWD.late?CROWD.late(a):a,w]
 });
 p.we=[p.am,p.wm,p.axm];
 if(p.am!==p.wn[0])p.axm&=~70;
 const b=p.wn[0];
 if(AV[b].hg.zz<.108&&b!==AX.Male_Adult_17&&b!==CROWD.veil&&p.ls*37.9%1<.18)
  p.axm=(p.axm&~70)|128;
 p.am=p.wn[0];p.wm=p.wn[1]}
// Walkers arrive in contiguous parties headed by an adult. A party of three
// can have the child last, or have a child only on an ordinary day. Decide
// for all companions together before anybody changes age.
function familyEnd(i,p){let j=i+1;while(j<NP&&people[j].ld===p)j++;return j}
function mayChange(p,walks){const out=walks&&(!p.l||p.rp)&&(p.mf?p.nom:!p.keep)||!walks&&STAWAY(p),n=out&&walks?p.n:p.gn,x=out&&walks?owX(n)+p.o:p.gx,dx=x-MV.cx,dn=n+MV.cz,d=dx*dx+dn*dn,melt=T-DAY.t<.6;if(d<(out?64:225))return false;return d>(melt?out?144:2025:22500)||!camSees(x,hP(x,n)+.9,-n,2.5)}
/* each round of friends when neither the place they leave nor the one they come to can be seen, or the picture has just jumped */
function swapPlaces(){let left=0;const see=(x,n)=>(x-MV.cx)**2+(n+MV.cz)**2<225||camSees(x,hP(x,n)+.9,-n,2.5)&&(x-MV.cx)**2+(n+MV.cz)**2<4e4;for(const g of MOVED){if(g[0].at===match)continue;if(!(LFD.cut||SHOT_)&&(see(g[0].gx,g[0].gn)||see(g[0].M[0],g[0].M[1]))){left++;continue}for(const p of g){const q=p.M;p.M=[p.x,p.n,p.cx,p.cn,p.yy];p.x=p.gx=q[0];p.n=p.gn=q[1];p.cx=q[2];p.cn=q[3];p.yy=q[4];p.at=match;p.lv=-1}}SD.R.length=0;if(!left)PPL_KN.at=match}
/* Cup final: they come from Wembley Stadium station as well, over the White Horse Bridge and its square to the ground, and go home that way afterwards. Nobody is added: when the eye is near the bridge, half of the
   parties from Olympic Way and from the side streets, 300 m off and more, walk here instead, and those whom the full plaza there hides anyway (thinned). They come and go where nobody looks. Five lines, wide apart on the deck, close on the pavements: x, n, metres from the middle to the outer ones */
const WHB={at:[-395,-195],k:0,n:0,L:[-1,-.5,0,.5,1].map(k=>{const c=[-452,-301,.8,-463,-292,.8,-467,-289,.8,-475,-276,.8,-479,-263,.8,-476,-251,1.2,-466,-241,2.5,-434,-216.8,2.5,-424,-211,3.4,-387.5,-185.5,3.9,-374,-158,4.6,-364,-134,4.2,-349,-122,3,-328,-113.8,2.8,-312,-109,2.4,-296,-104,1.8,-283,-96.5,.9,-275,-94,.8,-257,-94,.8,-242,-97,.8,-227,-103,.8,-197,-122,.8],l=[];for(let i=0;i<c.length;i+=3){const a=Math.max(0,i-3),b=Math.min(c.length-3,i+3),x=c[b]-c[a],n=c[b+1]-c[a+1],m=hyp2(x,n);l.push(c[i]-n/m*k*c[i+2],c[i+1]+x/m*k*c[i+2])}return{l,L:segLen(l).reduce((a,b)=>a+b,0)}})};
function overBridge(){const d=hyp2(MV.cx-WHB.at[0],-MV.cz-WHB.at[1]),want=match&&mode!=='cine'&&d<(WHB.n?330:260);if(!want&&!WHB.n)return;
 const cut=LFD.cut||SHOT_,unseen=(x,n)=>{const q=(x-MV.cx)**2+(n+MV.cz)**2;return cut||q>14400||q>400&&!camSees(x,hP(x,n)+5,-n,8)},/* from high up Olympic Way lies in view as well and must not look half empty: fewer are lent then */high=MV.cy>45,cap=(FEW?270:700)*(high?.33:1),part=high?.2:.52;
 for(let i=0;i<NP;){const p=people[i];let e=i+1;while(e<NP&&people[e].ld===p)e++;if(want?!p.wh&&!p.l?.covered&&WHB.n<cap&&p.mf&&!p.jog&&!p.dog&&!p.bug&&!p.act&&p.d0>9e4&&(p.hid||p.ls*.5698403%1<part)&&(p.l?!p.rp:!p.nom&&p.n<745&&p.n>215):p.wh){
   const h=p.ls*.7548777%1,r=WHB.L[p.ls*.4142136*3%1*WHB.L.length|0],s=p.wh?p.s:2+h*(r.L-4);let ok=true;if(p.wh)for(let j=i;j<e;j++)ok=ok&&unseen(people[j].gx,people[j].gn);else{const q=along(r,s);ok=unseen(q[0],q[1])}
   if(ok)for(let j=i;j<e;j++){const q=people[j];if(p===q?q.wh:q.wh){/* back to where they were taken from */const b=q.hs;if(b.l){q.l=b.l;q.ll=null;q.L=b.L;q.hw=b.hw;q.s=b.s;q.o=b.o;q.d=b.d;q.rtk=-1;q.rcl=1}else{offRamp(q,b.n,q.mf?q.om:q.od);q.hw=b.hw}q.rp=b.rp;q.hs=null;q.wh=0;WHB.n--}else{q.hs={l:q.l,L:q.L,hw:q.hw,s:q.s,o:q.o,d:q.d,n:q.n,rp:q.rp};q.rp=0;q.wh=1;q.l=r.l;q.ll=null;q.L=r.L;q.hw=1.3;q.s=clamp(s+(q===p?0:clamp(q.go,-2,2)),0,r.L);q.o=q===p?(p.ls*3.1%1-.5)*1.6:people[i].o+q.sd*.8;q.d=tod>16.6?-1:1;q.rtk=-1;q.rcl=1;q.lane=null;q.hid=0;WK.H[j]=0;WHB.n++}q.vis=0;q.lv=-1;q.gt=-9;WK.S[j]=2;WK.o[j]=0}}
  i=e}}
/* where a walker will stand in the next picture, whatever has just been done to s, n and o (eyeClear) */
const willBe=(p,s)=>{if(!p.l)return[owX(p.n)+p.o,p.n];const a=along(p,clamp(s,0,p.L)),b=along(p,clamp(s+.5,.5,p.L)),x=b[0]-a[0],n=b[1]-a[1],m=hyp2(x,n)||1;return[a[0]-n/m*p.o,a[1]+x/m*p.o]};
const along=(r,s)=>{const S=segLen(r.l);let j=1;while(j<S.length-1&&s>S[j])s-=S[j++];const u=s/(S[j]||1),k=j*2;return[lerp(r.l[k-2],r.l[k],u),lerp(r.l[k-1],r.l[k+1],u)]};
function newDay(T){const w=MV.wet,D_=DAY,np=people.length,all=np+STILL.length;const ev=!!MV.eve,nt=!!(MV.nt||MV.cool),ew=nt?match?2:1:0;if(D_.m!==match||D_.w!==w||D_.e!==ev||D_.c!==nt){D_.c=nt;D_.now=D_.m===null||SHOT_||mode==='cine';D_.m=match;D_.w=w;D_.e=ev;D_.on=true;D_.i=D_.left=0;D_.t=T}if(!D_.on)return;const cut=D_.now||LFD.cut;D_.now=false;
 for(let k=cut?all:T-D_.t<.6?mobile?90:180:40;k>0;k--){if(D_.i>=all){D_.i=0;if(!D_.left){D_.on=false;return}D_.left=0;if(!cut)return}const i=D_.i++;if(i<np){const p=people[i];if(p.act||p.mf===match&&(p.mn|0)===ew||i<NP&&p.ld)continue;const j=familyEnd(i,p);
   let ok=cut||mayChange(p,true);if(!cut)for(let u=i+1;ok&&u<j;u++)ok=mayChange(people[u],true);
   if(ok)for(let u=i;u<j;u++)dressed(people[u],u,match,w);else D_.left++}
  else{const p=STILL[i-np];if(!p||p.mf===match&&(p.mn|0)===ew&&p.aw===away(p,match,w))continue;if(cut||(p.gr?p.gr.every(q=>mayChange(q,false)):mayChange(p,false))){for(const q of p.gr||[p])dressed(q,-1,match,w);SD.R.length=0}else D_.left++}}
 if(cut&&D_.i>=all)D_.on=false}
/* The queues at the turnstiles are served: every six to eleven seconds whoever is first goes through, and the others move up, one after the other, as each sees the gap before them. Those who have gone in stand at the end again as soon as nobody looks
   there, so a queue one watches gets shorter, and others have grown meanwhile */
/* the glass there has no gate that opens: from near one would see them go up in air. So nobody goes in while the camera has the front of the queue in its picture from less than 25 m, and whoever is just there waits until it looks away */
const queueSeen=(x,n)=>(x-MV.cx)**2+(n+MV.cz)**2+(ST1+1-MV.cy)**2<625&&camSees(x,ST1+1,-n,1.2);
/* the match is over: nobody waits to get in any more */
const noQueue=cut=>{for(const q of QUEUES)if(q.L.length&&(cut||!queueSeen(q.S[0][0],q.S[0][1])))for(const p of q.L.splice(0)){p.sv=1;p.qm=0;p.qw=T;p.lv=-1;q.W.push(p)}};
function queues(T){if(!match)return;if(OVER.on){noQueue(false);return}for(const q of QUEUES){if(T<q.t)continue;const d=(q.S[0][0]-MV.cx)**2+(q.S[0][1]+MV.cz)**2;q.k++;const u=Math.sin(q.k*7.13+q.S[0][0])*4375.85;q.t=T+6+(u-Math.floor(u))*5;
  while(q.W.length&&q.L.length<q.S.length){const p=q.W[0],s=q.S[q.L.length];if(T-p.qw<4)break;if(!(LFD.cut||SHOT_&&d>1e4)&&(s[0]-MV.cx)**2+(s[1]+MV.cz)**2<14400&&camSees(s[0],ST1+1,-s[1],1.5))break;q.W.shift();p.x=p.gx=p.cx=s[0];p.n=p.gn=p.cn=s[1];p.yaw=p.y0??p.yaw;p.sv=p.qm=p.mvd=p.an=0;p.lv=-1;q.L.push(p)}
  if(d>4900||q.L.length<2||q.L[0].in_||q.L.some(p=>p.qm||p.re)||q.W.some(p=>!p.sv)||queueSeen(q.S[0][0],q.S[0][1]))continue;const f=q.L.shift();f.qx=f.gx;f.qn=HALL[2]+.35;f.qw=T;f.qm=2;q.W.push(f);
  q.L.forEach((p,i)=>{p.qx=q.S[i][0];p.qn=q.S[i][1];p.cx=p.qx;p.cn=p.qn;p.qw=T+.9+i*.45+p.ls%1*.35;p.qm=1})}
 for(const q of QUEUES)for(const p of q.W)if(!p.sv&&!p.qm&&!queueSeen(p.gx,p.gn)){p.sv=1;p.lv=-1}}
/* once, when all that is solid is known: whoever stands stands beside a post and not in it, here and where they stand on a match day, and nobody in anybody else */
function settle(){const out=(x,n)=>{const q=solidPush(x,n,.24,hP(x,n)+.3);return q&&q[2]<1.6?[q[0]*(q[2]+.03),q[1]*(q[2]+.03)]:null};
/* the stewards at the foot of the Olympic Steps: before the end of a handrail, not in the middle of the strip between two, where people go up. Moved here and not where they are placed, so that no dice fall differently */
 for(const p of STILL)if(p.hv&&p.gn>265.5&&p.gn<270&&p.gx>-26&&p.gx<14){p.x=p.gx=STRIP+2.26*Math.round((p.gx-STRIP)/2.26);p.n=p.gn=Math.max(p.gn,267.75)}
 /* a round of friends first of all: two who bent over one telephone may have come to stand in a third */
 for(const p of STILL){const g=p.gr;if(!g||g[0]!==p||g.length<3)continue;for(let k=0;k<4;k++){let any=false;for(let j=2;j<g.length;j++)for(let i=0;i<j;i++){const a=g[i],b=g[j];if(a.fx===b||b.fx===a||a.fx&&a.fx===b.fx)continue;const dx=b.gx-a.gx,dn=b.gn-a.gn,d=Math.hypot(dx,dn);if(d>.5||d<.01)continue;any=true;const s=(.53-d)/d;for(const[q,w]of i<2?[[b,s]]:[[b,s/2],[a,-s/2]]){q.x=q.gx+=dx*w;q.n=q.gn+=dn*w;if(q.M){q.M[0]+=dx*w;q.M[1]+=dn*w}}}if(!any)break}}
 for(let m=MOVED.length-1;m>=0;m--){const g=MOVED[m];let ok=false;for(let k=0;k<7&&!ok;k++){let w=0,b=null;for(const q of g){const s=out(q.M[0],q.M[1]),l=s?Math.hypot(s[0],s[1]):0;if(l>w){w=l;b=s}else if(!s&&solidPush(q.M[0],q.M[1],.2,hP(q.M[0],q.M[1])+.3)){w=99;b=null}}if(!w){ok=true;break}if(!b)break;for(const o of g){o.M[0]+=b[0];o.M[1]+=b[1];if(o.M[2]!==undefined){o.M[2]+=b[0];o.M[3]+=b[1]}}}/* no room there: they stay where they are on other days */if(!ok&&!g[0].at){MOVED.splice(m,1);for(const q of g)q.M=null}}
 /* friends who talk have nothing between them: a grey box of the electricity works stood in the middle of two, who looked at each other across it. The whole knot goes aside, to where all of them are clear of it */
 const onRoad=onLines(D.lines.filter(l=>MAIN.has(l.c)||l.c==='service'),.9);
 for(const p of STILL){const g=p.gr;if(!g||g[0]!==p||g.length<2||g.length>3||p.M||g.some(q=>q.act||q.sit||q.mo||q.hv||q.qu||q.bad||q.ev||q.yy!==undefined))continue;let x=0,n=0;for(const q of g){x+=q.gx/g.length;n+=q.gn/g.length}const y=hP(x,n)+.3;if(hyp2(x+13,n-596)<95/* where the film begins everybody stays */||!solidPush(x,n,.12,y))continue;
  let b=null;for(let k=0;k<16&&!b;k++){const a=(k+p.ls*8%8|0)*.7854,r=k<8?1.1:1.5,X=Math.cos(a)*r,N=Math.sin(a)*r;if(!solidPush(x+X,n+N,.3,y)&&!g.some(q=>solidPush(q.gx+X,q.gn+N,.3,y)||bldTop(q.gx+X,q.gn+N)>-90||onRoad(q.gx+X,q.gn+N)))b=[X,N]}if(b)for(const q of g){q.x=q.gx+=b[0];q.n=q.gn+=b[1];if(q.cx!==undefined){q.cx+=b[0];q.cn+=b[1]}}}
 const H=new Map();for(const p of STILL){if(p.sit||p.bad||p.act||p.mo)continue;if(p.yy===undefined&&!p.hv)for(let k=0;k<3;k++){const s=out(p.gx,p.gn);if(!s)break;p.x=p.gx+=s[0];p.n=p.gn+=s[1]}}
 for(const p of STILL){if(p.sit||p.bad||p.act)continue;const i=Math.floor(p.gx),j=Math.floor(p.gn);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(const q of H.get((i+a)*4096+j+b)||[]){if(q.gr&&q.gr===p.gr||p.fx===q||q.fx===p||p.av!==q.av||p.ev!==q.ev)continue;const dx=p.gx-q.gx,dn=p.gn-q.gn,d=Math.hypot(dx,dn);if(d>.5||d<.01)continue;const k=(.52-d)/d;for(const o of p.gr||[p]){o.x=o.gx+=dx*k;o.n=o.gn+=dn*k;if(o.cx!==undefined){o.cx+=dx*k;o.cn+=dn*k}}}const k=Math.floor(p.gx)*4096+Math.floor(p.gn);(H.get(k)||H.set(k,[]).get(k)).push(p)}}
/* After the last whistle everybody goes home: out of the hall, down the steps and away along Olympic Way to the station; one party in twenty has forgotten something and goes the other way. Only four in ten did, those of the ramps, and
   whoever stood on the top step in the evening had the rest coming up towards them. Each party turns where nobody sees it, or all at once when the picture jumps. The opening film keeps the crowd it has */
const OVER={on:false,left:false};function homeward(){const on=match&&tod>18.3&&mode!=='cine';if(on!==OVER.on){OVER.on=on;OVER.left=true}else if(!OVER.left||PPL_GR.t&15)return;OVER.left=false;const cut=LFD.cut||SHOT_;if(on&&cut)noQueue(true);
 for(let i=0;i<NP;){const p=people[i];let e=i+1;while(e<NP&&people[e].ld===p)e++;if(!p.counter&&!p.jog&&!p.wh&&!(p.l&&!p.rp)&&(on?p.ls*.6457513%1>.05:p.ho)){let seen=false;if(!cut)for(let j=i;!seen&&j<e;j++){const q=people[j];seen=!q.ho===on&&!!q.vis&&q.d0<19600&&camSees(q.gx,q.gy+.9,-q.gn,2)}
   if(seen)OVER.left=true;
   else for(let j=i;j<e;j++){
    const q=people[j];if(!!q.ho===on)continue;
    q.ho=on;if(q.l)continue;
    q.hm=on;
    // A cut or an unseen party. Send their heading and the filtered
    // velocity round with their route. Otherwise a whole crowd walks
    // backwards, then pivots in unison over the next second.
    if(q.mf){
     const dir=on?1:-1;
     q.yaw=q.pa=dir*Math.PI/2;
     q.mvx=q.vx=0;q.mvn=q.vn=q.va*dir;
     q.ww=NaN;q.asd=q.vl=0
    }
   }
  }
  i=e
 }
}
function crowdHead(dt,T){queues(T);{const q=mode==='drone'&&dChase?DRONE.position:cam.position;DRN.x=q.x;DRN.n=-q.z;DRN.y=q.y}if(!PHONE)LODR.size();if(PB.faces&&FINE.value<1)FINE.value=SLO.full?1:Math.min(1,FINE.value+dt/1.4);FILM.z=mode==='cine'?clamp(.649/Math.tan(cam.fov*.00873),1,mobile?1.3:2):1;const cx=MV.cx=cam.position.x,cz=MV.cz=cam.position.z,cy=MV.cy=cam.position.y;MV.wet=wx==='rain';MV.cool=MV.wet||wx==='cloud';MV.nt=U.uNight.value>.45;MV.eve=match&&MV.nt;MV.dt=dt;PPL_GR.dt=dt;/* nearer while there are too many, further only when there is room to spare: in between it stays, or those at the edge would change to and fro for ever */{const a=mobile?6:DAY.e?8:15,b=mobile?26:DAY.e?30:58;LODR.r+=((LODR.n0>a?LODR.r*.86:LODR.n0>a*.7?LODR.r:7)-LODR.r)*.2;LODR.m+=((LODR.n1>b?LODR.m*.9:LODR.n1>b*.75?LODR.m:PHONE?PHONE.folk[0]:16.8)-LODR.m)*.12}/* whoever is near and in the picture stays the body they are until H metres away (h0 the finest, h1 the next): nobody changes under the visitor's eyes. Too many: those furthest off go over first, one after another */if(!PHONE){const a=DAY.e?8:15,b=DAY.e?30:58,e=cam.matrixWorld.elements;LODR.h0+=((LODR.n0>a*1.15?LODR.h0*.9:LODR.n0>a?LODR.h0:15)-LODR.h0)*.12;LODR.h1+=((LODR.n1>b*1.15?LODR.h1*.9:LODR.n1>b?LODR.h1:15)-LODR.h1)*.12;LODR.vx=-e[8];LODR.vn=e[10]}LODR.n0=LODR.n1=0;for(const A of AV){A.ct[0]=A.ct[1]=0;A.M[0].ns=A.M[1].ns=0}PB.n[0]=PB.n[1]=PB.far[0].ns=PB.far[1].ns=0;PB.n[3]=PB.far[3].ns=0;VF.tick();for(const S of KIT.S)S.n=S.m.ns=0;KEPT.cn=0;KIT.nb=DOGS.n=0;
 {const k=dt>0?Math.min(1,dt*7):0;let d=bk.a-BW.a;d=Math.atan2(Math.sin(d),Math.cos(d));BW.a=bk.a;if(Math.abs(d)>.5)d=0;if(dt>0)BW.w+=(d/dt-BW.w)*k;/* a rider with the pedals turning wants to get on, even when standing behind somebody */const bv=BW.v=bk.on&&bk.push&&mode==='ride'&&Math.abs(bk.v)<1.3?1.3:bk.v;BW.mv=bk.on&&Math.abs(bv)>(BW.mv?.8:1);if(BW.mv)PPL_GR.rode=true;let x=bk.x,n=bk.n,h=bk.a;BW.lookAhead2=(Math.abs(bv)*1.5+1.6)**2;
 // Everyone predicts against the same ten sections of the bike trajectory.
 for(let i=0;i<=10;i++){BW.x[i]=x;BW.n[i]=n;BW.a_[i]=h;BW.C[i]=Math.cos(BW.a_[i]);BW.S[i]=Math.sin(BW.a_[i]);h+=BW.w*.15*Math.max(0,1-i*.06);x+=Math.cos(h)*bv*.15;n+=Math.sin(h)*bv*.15}
  const mx_=mode==='cine'?cx:me.x,mn_=mode==='cine'?-cz:me.n;ME_.vx=dt>0?clamp((mx_-ME_.gx)/dt,-4,4):0;ME_.vn=dt>0?clamp((mn_-ME_.gn)/dt,-4,4):0;ME_.gx=mx_;ME_.gn=mn_}
 const lp_=MV.lp=SHOT_?Math.round(tod*1000)%10:0;if(lp_)lineUp(lp_,dt,T);
 if(FX.H&&!PPL_KN.cw){PPL_KN.cw=1;clearWalls();for(const p of STILL)if(p.kd===1&&p.gr&&!p.gr.some(q=>q.kd!==1&&!q.bad))p.bad=1;SD.R.length=0}
 if(!FX.H){fixed();settle();for(const p of STILL)if(!p.sit&&p.yy===undefined&&p.gn>80&&p.gn<235&&Math.abs(p.gx)<150){/* the new ramps and the terrace lie a little above the land here: up on them, not in them */const y=hP(p.gx,p.gn),g=groundAt(p.gx,p.gn,y+.6);if(g>y+.15)p.yy=g+.01}for(const p of STILL)if(p.mo){const y=p.yy??hP(p.gx,p.gn),q=solidPush(p.gx,p.gn,.24,y+.3);if(q){if(q[2]<.35){p.x=p.gx+=q[0]*(q[2]+.02);p.n=p.gn+=q[1]*(q[2]+.02);if(solidPush(p.gx,p.gn,.2,y+.3))p.bad=1}else p.bad=1}if(!p.bad&&p.yy===undefined&&Math.abs(y-hP(p.cx,p.cn))>.22)p.bad=1}}
  let clearView=false;SUNNY.on=wx==='clear'&&U.uNight.value<.3;{const q=PPL_GR.cp||(PPL_GR.cp=[cx,cy,cz]);LFD.cut=(cx-q[0])**2+(cy-q[1])**2+(cz-q[2])**2>9;if(dt>0){const v=Math.min(9,Math.hypot(cx-q[0],cz-q[2])/dt);EYE.v+=((LFD.cut?0:v)-EYE.v)*(LFD.cut?1:Math.min(1,dt*3));EYE.k=1-sst(2.2,4.6,EYE.v)}EYE.x=cx;EYE.n=-cz;EYE.y=cy;q[0]=cx;q[1]=cy;q[2]=cz;{const z=EYE.lens();clearView=(LFD.cut||z)&&mode!=='cine'&&cy-eyeFoot(cx,-cz)<3.8}}
 if(PPL_KN.cw&&PPL_KN.at!==match)swapPlaces();if(LFD.cut||SHOT_||(PPL_GR.t&15)===0)overBridge();newDay(T);if(clearView)eyeClear();{/* the match is over: whoever is still on a ramp turns round, where nobody sees it or the picture has just jumped */const w=match&&tod>16.6?-1:1;if(RMW!==w){RMW=w;for(const p of people)if(p.rp&&p.l&&p.d===-w&&(match||w>0)&&(LFD.cut||SHOT_||!p.vis))p.d=w}}homeward();if(mode!=='cine')FILM.i=-1;else if(FILM.i!==cs.i||LFD.cut)FILM.plan();
 // room to start: nobody stands or walks within twelve metres of where the ride begins
 {const at=bk.on&&(bk.x+13.2)**2+(bk.n-596)**2<4;if(at&&!PPL_GR.at)for(let i=0;i<people.length;){
   const p=people[i],L=p.ld||p,j=familyEnd(i,p),d=p.l?p.d:p.mf?p.hm?1:-1:p.b?1:-1;
   let move=(L.gx+13.2)**2+(L.gn-596)**2<=210;
   for(let u=i;!move&&u<j;u++)move=(people[u].gx+13.2)**2+(people[u].gn-596)**2<=156;
   for(;i<j;i++)if(move){const q=people[i];if(q.l)q.s=clamp(q.s+d*31,0,q.L);else q.n+=d*31}
  }PPL_GR.at=at}
 /* and whoever comes back from a seat finds their place free: those who are just crossing it walk on five metres ahead, while the eye is still over at the stadium (leaveSeat, 20e_seat.js) */
 {const r=PPL_GR.room;PPL_GR.room=r&&r[3]&&(r[4]=(r[4]||0)+1)<4/* the eye arrives a step after the bike, and then eyeClear moves people about once more */?r:null;if(r)for(let i=0;i<people.length;){const p=people[i],j=familyEnd(i,p),d=p.l?p.d:p.mf?p.hm?1:-1:p.b?1:-1;let hit_=false;for(let u=i;!hit_&&u<j;u++){const q=people[u],z=r[3]?willBe(q,q.s):[q.gx,q.gn];hit_=(z[0]-r[0])**2+(z[1]-r[1])**2<(r[2]||6.3)}const w=r[3]?7:5;
  for(;i<j;i++)if(hit_&&!people[i].act){const q=people[i];if(q.l){let v=d*w;if(r[3])/* a path that winds comes back to the same place, or ends: the first distance, ahead or behind, that is clear of it */for(const e of[7,-7,11,-11,16,-16,24,-24]){const s=q.s+d*e;if(s<0||s>q.L)continue;const z=willBe(q,s);if(hyp2(z[0]-r[0],z[1]-r[1])>Math.sqrt(r[2])+.3){v=d*e;break}}q.s=clamp(q.s+v,0,q.L)}else q.n+=d*w;if(r[3])q.vis=0}}
  /* gone there by the map (roomAhead): friends who stand there are away until the next such jump, all of the round, but nobody who sits or plays a part in a scene; and a cyclist is a little further on his way */
  if(r&&r[3]){EYE.c=EYE.c||1;for(const p of STILL)if(!p.sit&&!p.act&&!p.inside&&(p.gx-r[0])**2+(p.gn-r[1])**2<r[2]&&Math.abs((p.yy??p.gy)-r[3])<2.2)for(const q of p.gr||[p])if(!q.act)q.ey=EYE.c;for(const c of LIFE.cy)if((c.x-r[0])**2+(c.n-r[1])**2<r[2]+3)cyOn(c,9)}}
 MV.bell=bk.on&&T-(bk.bell||-9)<2.6;}
/* South of the crossing of Fulton Road a row of bollards stands across Olympic Way, with three wide gaps and some a shoulder wide (14b_c_walks.js), and behind it a kiosk close to BOXPARK's wall. Those going south and those coming north
   used to meet in one and the same gap, and in the alley behind the kiosk, where nobody gets past anybody: they stood there back to the carriageway. On an ordinary day everybody picks a gap from far off; each belongs to one way, the eastern one to those going south, who see it from
   far off, the middle one to those who come north past the kiosk; only in the western one, five metres wide, both go, each on their own side. So they do on the crossing itself: two crowds that set off at each other from both kerbs would stand in the middle of the road, breast to breast. Whoever walks together goes through one gap, one after the other where it is narrow, and nobody goes behind the kiosk.
   GAPS: from x to x for those going south, then for those coming north, the wide ones first; and how far to the side of that the way leads between the posts on the northern kerb. The answer: the x to make for, or 99 */
const GAPS=[[[-28.6,-27.9],[-7.6,-6.2],[-21.9,-21.9,-.45],[-19.1,-19.1],[-9.35,-9.35]],[[-26,-25.3,-.5],[-12.1,-10.9],[-23.3,-23.3,-.7],[-15.05,-15.05]]],WIDE=[[-29.3,-24.5],[-13.6,-10.6],[-8.1,-4.6]];
function wayGap(p,d){const n=p.gn,x=p.gx;if(n>552||n<488){p.sk=0;return 99}const e=(527.7-n)*d,G=GAPS[d<0?0:1];/* metres before the posts */
 if(e>(d<0?-1.5:-16)&&e<(d<0?22:12)){/* between the posts already, or as good as: through where they are, on their side of it */if(e<1.8&&e>-1.5){for(let i=0;i<3;i++)if(x>WIDE[i][0]&&x<WIDE[i][1]){const g=i?null:G[0];return g?clamp(x,g[0],g[1]):99}return 99}
  /* the number of the gap, below nought for those going south: whoever turns round chooses anew */if(!(p.sk*d>0)){const L=p.ld;if(L&&L.sk*d>0)p.sk=L.sk;else{let b=99;for(let i=0;i<G.length;i++){const q=Math.abs(clamp(x,G[i][0],G[i][1])-x);if(q<b){b=q;p.sk=(i+1)*d}}}}const g=G[Math.abs(p.sk)-1],o=n>533&&g[2]||0,k=clamp(x,g[0]+o,g[1]+o);/* first past the corner of the kiosk */return d>0&&n<521&&x<-8.2&&k>-8.9?-8.9:k}
 p.sk=0;/* whoever finds the way behind the kiosk shut turns round, and whoever walks with them */if(d<0&&n<524&&n>510&&x>-5.8&&x<-3.3){const L=p.ld||p;if(p.halt&&T>(p.hu||0))L.b=true;if(L.b)p.b=true}return n<523.5&&n>(d<0?506:492)&&x>-8.8?-8.9-p.ls*2.7%1*1.5:99}
// A ring is a single event. Some people are too far away or involved in
// a conversation to turn. Give each listener their own delay and glance,
// anchored to the ring so the alert window cannot prolong it every tick.
// Steering, emergency reactions and the corridor for passing never wait.
function bellGlance(p,now,d2,inLane){
 const age=now-bk.bell;
 if(!(age>=.12&&age<=1.15))return;
 const seed=p.ls;
 if(!inLane){
  const chance=(.92-.78*Math.min(1,d2/160))*(p.chat>0?.56:1);
  if((seed*17.3+bk.bell*.431)%1>=chance)return
 }
 const delay=.12+(seed*9.61%1)*(inLane?.29:.52)+Math.sqrt(d2)*.012;
 if(age<delay||age>delay+.30)return;
 const end=bk.bell+delay+.53+(seed*3.767%1)*1.06;
 if(end>p.look)p.look=end
}
function walkHeed(p,i,d,va,dt_){const bell=MV.bell;let vl=0;if(p.d0<150)notices(p,T,p.d0);// close enough to be watched
   const ca=Math.cos(p.pa),sa=Math.sin(p.pa),near=p.d0<1600;let rate=4;
   if(p.lane!=null&&BW.mv&&p.d0<900&&Math.abs(p.lm-bk.x)<1.25&&Math.abs(p.gy-bk.y)<1.4){bikeLine(p.gx,p.gn);if(PPL_BL.f>-.8&&PPL_BL.f<(MV.bell?9:4.5+BW.v*.8))aside(p,T)}
   if(BW.mv&&p.d0<1600){bikeLine(p.gx,p.gn);heed(p,T);if(!p.re){if(threat(p.gx,p.gn,p.vx,p.vn)){if(!p.rd)p.rd=T+.05+(p.ls*5%1)*.2;else if(T>=p.rd){react(p,p.vx,p.vn,T);p.rd=0}}else p.rd=0}
    if(!p.re&&bell&&PPL_BL.f>1&&PPL_BL.f<14&&Math.abs(PPL_BL.l)<1.15){bellGlance(p,T,p.d0,true);if(!p.bs)p.bs=PPL_BL.l>=0?1:-1;p.bt=T+1.1}}
   else{p.rd=0;if(bell&&p.d0<200)bellGlance(p,T,p.d0,false)}
   if(p.re){bikeLine(p.gx,p.gn);const past=PPL_BL.f<-.7||!BW.mv;if(p.re===1){const l=PPL_BL.l*p.rs,J=p.rk;if(J===2||J===4?T>p.rt:past||l>wide()||T>p.rt)calmed(p,T);else{if(J===2)p.rv*=Math.exp(-dt_*2.4);rate=J===2?40:J===4?6:J?15:7;const f=J?0:va*.55,k_=Math.min(1,(J?3.1:1.4)/hyp2(f+(p.rx*ca+p.rn*sa)*p.rv,(-p.rx*sa+p.rn*ca)*p.rv));va=Math.max(J?-3:-.2,(f+(p.rx*ca+p.rn*sa)*p.rv)*k_);vl=(-p.rx*sa+p.rn*ca)*p.rv*k_}}
    else if(p.re===2){if(past&&p.rk!==3||T>p.rt)p.re=p.rk=0;else{va=0;rate=6;p.look=T+.4}}
    else{if(past||T>p.rt)p.re=0;else{va=Math.min(1.95,p.v*1.45);rate=5}}}
   // someone alone stops now and then to read a message or find their way, then walks on
   if(!p.ld&&!p.fol&&!p.jog&&!p.dog&&!p.bug&&p.lane==null&&!p.re&&p.bk>=0&&(!p.pr||p.pr===1)){if(!p.nx)p.nx=T+4+p.ls*17%70;if(T>p.nx){p.hu=T+3.5+p.ls*3%6;p.nx=T+45+p.ls*7%60}}if(T<p.hu&&!p.re){va=0;rate=2.2}
   if(!p.re){
    // Reconsider where to go in staggered batches. Foot placement, avoiding a
    // bicycle, and collision resolution still run on every close step.
    const urgent=p.d0<36||p.ww!==p.ww||p.esc>T||p.gT>T||p.rd||p.bt>T||!ownWay(p)&&p.d0<500;
    if(urgent||crowdDue(T,dt_,i,p.d0<81?3:p.d0<196?5:p.d0<500?8:p.d0<1500?12:18)){weave(p,ca,sa,T,p.d0<500?2:1);p.ww=AV_.w;p.ws=AV_.s;p.sinceWeave=T}else{AV_.w=p.ww;AV_.s=p.ws}va*=AV_.s;vl=AV_.w;if(p.bt>T){// the bell: drift out of the way, without any fuss
      const b=p.bs*(Math.cos(bk.a)*ca+Math.sin(bk.a)*sa>=0?1:-1);if(Math.abs(vl)<.1)vl=b*.45}else p.bs=0;
     if(p.ld&&p.l===p.ld.l&&p.d===p.ld.d&&(!vl||p.kd===1&&Math.abs(vl)<.15)){// friends drift back together
      const o=(p.o-p.ld.o)-p.sd*.82,q=(p.l?d:-d)*-Math.sign(o);if(Math.abs(o)>.35)vl=q*(p.kd===1?Math.min(.62,Math.abs(o)*.72):Math.min(.22,Math.abs(o)*.2))}
     /* nobody walks a ruled line: a hand's breadth a second to one side, then to the other, each party in its own time. So they are not all square to the way */if(!vl&&ownWay(p)&&p.lane==null&&va>.6){const h=(p.ld||p).ls;vl=.14*Math.sin(T*(.16+h*.37%1*.16)+h*6.1)}
     if(p.l?.covered&&!p.ld&&!p.rtk&&!(p.gT>T))vl+=d*clamp((p.od-p.o)*.67,-.36,.36);
     const lim=p.wh&&p.s>78&&p.s<285/* on the deck and the square there is room */?3.4:p.l?p.hw:16;const os=p.l?d:-d;if(Math.abs(p.o)>lim&&vl*os*p.o>0){vl=0;va*=.6}if(p.lane!=null)vl=0;/* the way round something solid comes first */if(p.rtk===1&&!(p.bT>T)&&!(p.gT>T)&&(p.rto-(p.l?p.o:p.gx-owX(p.gn)))*(p.l?d:-d)*vl<0)vl=0}
   if(!p.l&&!p.mf&&!p.re&&p.lane==null&&p.gn<552&&p.gn>488&&PPL_GR.rode){const k=wayGap(p,d);if(k<90){const e=k-p.gx,w=-d*clamp(e*.9,-.75,.75);if(Math.abs(e)>.1)vl=vl?vl*.55+w*.6:w;/* not into a bollard beside it */const q=(527.7-p.gn)*d;if(p.sk&&q>0&&q<3&&Math.abs(e)>.3)va*=clamp((q-.4)/2.6,.12,1)}}
   if(CNR.n&&p.lane==null&&!p.re&&carHeed(p,ca,sa,va,vl)){va=CNR.va;vl=CNR.vl;rate=CNR.r}
   /* to go off to the side one turns first and then walks */if(!p.re&&p.lane==null&&va<.4&&Math.abs(vl)>.3&&ownWay(p)){let e=p.pa+Math.atan2(vl,Math.max(va,.05))-p.yaw;e=Math.abs(Math.atan2(Math.sin(e),Math.cos(e)));vl=Math.sign(vl)*Math.max(Math.min(Math.abs(vl),.4)/* slower would count as standing, and who stands does not turn */,Math.abs(vl)*lerp(1,.5,sst(.35,1,e)))}
   const s0=va<p.va?rate*1.3:rate*.7;p.va+=(va-p.va)*(1-Math.exp(-dt_*s0));p.vl+=(vl-p.vl)*(1-Math.exp(-dt_*(p.rk===1||p.rk===2?rate:p.re?7:3.2)));p.o+=(p.l?d:-d)*p.vl*dt_}
/* where a walker on a mapped path, and one on Olympic Way, has come to: WS_ */
/* The two ramps from the plaza up to the terrace, which half of a full ground comes in by. Nobody was added for them: four in ten of those on Olympic Way, children and their parents apart, turns off on the plaza (p.rp 1 west, 2 east), climbs
   the ramp and goes in at the glass of the bowl; after the match they come out there, down the ramp and home along Olympic Way (p.hm). On other days a few go up, and down again. The first metres of each line run due
   south like Olympic Way, so that an offset to the side means the same on both. */
let RMW=1;const RMP=[null,...[[-9,217,-9,211,-13,204,-20,194.8,-34.5,184.3,-45.3,179,-54.5,173.7,-63.7,167.5,-82.2,154.4,-94,144.9,-111.9,129.5,-122,119.6,-130,111,-135.5,102.5,-133,96,-119.5,84.5],
  [-3,217,-3,211,3,203.5,12.8,192.7,27,189.5,43.7,184.4,61.6,176.9,77.6,168.6,92.3,159.7,106.4,149.6,121.1,138.3,133.1,127.8,139,121,139.5,116,134,108,118,87]].map(l=>{/* each corner of the line as a bend of its own, or whoever walks far out would be thrown round it in one step */const r=l.slice(0,2);for(let i=2;i<l.length-2;i+=2){const x=l[i],n=l[i+1],ax=l[i-2]-x,an=l[i-1]-n,bx=l[i+2]-x,bn=l[i+3]-n,A=Math.hypot(ax,an),B=Math.hypot(bx,bn),t=Math.min(4,A*.45,B*.45),K=Math.ceil((Math.PI-Math.acos(clamp((ax*bx+an*bn)/(A*B),-1,1)))/.07);for(let k=0;k<=K;k++){const u=k/K,a=(1-u)*(1-u)*t/A,b=u*u*t/B;r.push(x+ax*a+bx*b,n+an*a+bn*b)}}r.push(l[l.length-2],l[l.length-1]);return r}).map(l=>(l.up=1,{l,L:segLen(l).reduce((a,b)=>a+b,0)}))],
  RMN=217,rampWay=p=>p.mf?tod<15.6?1:tod>16.6?-1:0:p.ls*.8191%1<.6?1:0,
 onRamp=(p,s,o,d)=>{const r=RMP[p.rp];p.l=r.l;p.ll=null;p.L=r.L;p.hw=3.3;p.s=s;p.o=o;p.d=d;p.rtk=-1;p.rcl=1},offRamp=(p,n,o)=>{p.l=p.ll=null;p.n=n;p.o=o;p.d=0;p.s=p.L=NaN;p.rtk=-1;p.rcl=1;p.lane=null;p.lq=0};
// Check both wardrobes before allocating a route. Ramp coordinates (s) and
// Way coordinates (n) have separate origins. A parent coming off the ramp
// first would leave a following child with no distance to compare against.
{const kid=new Set();for(const p of people)if(p.ld&&(p.kd===1||p.tw?.[1][2]===1||p.bug||p.dog))kid.add(p.ld);for(const p of people){if(p.l&&!p.rp||p.jog)continue;const L=p.ld||p;if(L.counter||kid.has(L)||L.l&&!L.rp||L.jog||L.dog||L.bug||p.bug||p.dog)continue;const u=L.ls*.4142136%1;if(u<.40)p.rp=u<.20?1:2}
 /* so many are on the ramps at any time; they are there from the beginning */for(const p of people){const L=p.ld||p;if(!p.rp||p.th===2)continue;const u=L.ls*.7320508%1;if(u<.24){const s=p.ld?(L.l?L.s:NaN)-p.go:u/.24*RMP[p.rp].L;if(s>=0&&s<=RMP[p.rp].L)onRamp(p,s,clamp(p.ld?L.o+p.sd*.8:(p.ls*3.1%1-.5)*5,-3.2,3.2),1)}}}
function walkPath(p,d,dt_){const v=p.va;let x=0,n=0,y=0,a=0;p.s+=v*d*dt_;if(p.l.covered)p.o=clamp(p.o,-2.8,2.8);if(p.rp){/* in between the walls of the ramp in good time */if(Math.abs(p.o)>p.hw)p.o-=Math.sign(p.o)*Math.min(Math.abs(p.o)-p.hw,.62*v*dt_);if(p.s<(p.d<0?3.5:0)){/* down on the plaza again: on along Olympic Way, a few steps before the end, where the ramp runs in line with it: there they go round what stands at its foot, and do not turn back up */const x=RMP[p.rp].l[0]+p.o,n=RMN-p.s;p.b=true;p.hm=!!p.mf;offRamp(p,n,(x-owX(n)-Math.sin(T*.05+p.wi)*.6)/1.2);walkWay(p,1,0);return}if(p.s>p.L&&p.mf){/* in */offRamp(p,788,p.om);p.b=p.hm=false;walkWay(p,-1,0);return}}if(p.wh&&p.ld)p.d=p.ld.d;else if(p.s<0||p.s>p.L){/* the stream over the bridge goes on from the other end, unless somebody would see it */if(p.wh&&!(p.d0<14400&&camSees(p.gx,p.gy+.9,-p.gn,3))){const w=p.d>0?-p.L:p.L;for(let j=people.indexOf(p),q=p;q&&(q===p||q.ld===p);q=people[++j]){q.s+=w;q.vis=0;q.gt=-9}}else p.d*=-1;p.s=clamp(p.s,0,p.L)}const S=p.ll||(p.ll=segLen(p.l));let r=p.s,j=2,L=0;for(;j<p.l.length;j+=2){L=S[j>>1];if(r<=L||j===p.l.length-2)break;r-=L}const ux=(p.l[j]-p.l[j-2])/(L||1),un=(p.l[j+1]-p.l[j-1])/(L||1);x=p.l[j-2]+ux*r-un*p.o;n=p.l[j-1]+un*r+ux*p.o;y=p.d0<6400||p.rp?walkY(p.l,p.s,x,n):hP(x,n);a=Math.atan2(un*p.d,ux*p.d);WS_.x=x;WS_.n=n;WS_.y=y;WS_.a=a}
function walkWay(p,d,dt_){const v=p.va;let x=0,n=0,y=0,a=0;const st=(p.n<SN0+1&&p.n>SN1)||p.n>764;p.n+=v*(st?.55:1)*d*dt_;if(p.rp){const w=d<0?rampWay(p):0;if(w>0&&p.n<RMN&&p.n>RMN-4&&p.gt){const x=p.gx,r=RMP[p.rp];onRamp(p,RMN-p.n,x-r.l[0],1);walkPath(p,1,0);return}if(w<0&&p.n<HALL[2]+1.4){/* out of the bowl, up on the terrace */onRamp(p,RMP[p.rp].L,clamp(p.o,-3,3),-1);walkPath(p,-1,0);return}if(p.n>789&&!p.ho)p.hm=false}/* on match days they go in at the turnstiles, and others come out of the station */if(p.n<(p.mf?HALL[2]+1.4:192)){if(!p.mf){p.n=193;p.b=true}else p.n=788}if(p.n>789){if(p.ho&&p.hm){/* in the station: the next out of the ground */if(p.rp&&(p.ld||p).ls*.8660254%1<.4){onRamp(p,RMP[p.rp].L,clamp(p.o,-3,3),-1);p.hm=false;walkPath(p,-1,0);return}p.n=HALL[2]+1.5}else p.n=788;p.b=false}n=p.n;const kk=n>690?lerp(1,.62,clamp((n-690)/26,0,1)):n<SN0+16?lerp(1,1.2,clamp((SN0+16-n)/10,0,1)):1,w=T*.05+p.wi,L=wayL(n);if(Math.abs(p.o*kk)>L)p.o=Math.sign(p.o)*L/kk;x=owX(n)+clamp(p.o*kk,-L,L)+Math.sin(w)*.6;if(p.mf&&n<206)/* in between the side walls of the hall in good time */x=lerp(x,clamp(x,HALL[0]+.9,HALL[1]-.9),sst(206,192,n));if(n>441&&n<470&&x>-8.5)/* round the kiosk and the trailer (14b_c_walks.js), in good time */x=lerp(x,Math.min(x,-7-p.ls%1*1.4),sst(441,446,n)*sst(470,466,n));if(n<SN0+15&&n>SN1-15){if(p.lane==null){const X_=eyeLane(x,(p.ld||p).ls,p.th===2&&!p.ld&&!p.fol);p.lane=stepLane(X_);p.lm=stepMid(X_);p.lj=clamp(p.ld?p.sd*.34:(p.ls%1-.5)*.7,-.42,.42)}const nearRail=match&&p.lm>-5.4&&p.lm<-1.8,
   lead=match&&p.th===2&&!bk.on?9+(p.ld||p).ls%1*5:15,
   t=n>SN0+1.5?sst(SN0+lead,SN0+2.5,n):n<SN1-1.5?sst(SN1-15,SN1-2.5,n):1,
   lane=nearRail?lerp(p.lane+p.lj,p.lm+(p.lm<-3.5?-.58:.52),sst(261,254,n)*sst(236,240,n)):p.lane+p.lj;
  const b_=lerp(x,lane,t),w_=p.lqT>T?p.lm+p.lqS*.58-b_:0;p.lq=p.lq+clamp(w_-p.lq,-dt_*1.3,dt_*1.3);/* aside counts in full before the first step too, where the crowd is thickest */x=b_+p.lq;/* a shoulder's breadth from the rail on either side */x=lerp(x,clamp(x,p.lm-.58,p.lm+.58),t)}else{/* the step aside is taken along */if(p.lq){p.o+=p.lq/kk;x+=p.lq;p.lq=0}p.lane=null}if(n>750){/* the station steps: down the middle of the strips between handrails, never along one */const u=x-STK*(n-766);if(p.sl==null||p.sl<0){let b=9;for(let i=0;i<STL.length;i++){const d=Math.abs(u-STL[i]);if(d<b){b=d;p.sl=i}}}x=lerp(x,STL[p.sl]+clamp(u-STL[p.sl],-.5,.5)+STK*(n-766),sst(750,762,n));/* round what stands at the foot of them */if(n<768){const q=solidPush(x,n,.3,hT(x,n)+.3);if(q)x+=q[0]*q[2]}}else p.sl=-1;y=n<SN0+.1?owY(n):n>760.5?STN.y(x,n):hT(x,n)+.01;a=d<0?-Math.PI/2:Math.PI/2;WS_.x=x;WS_.n=n;WS_.y=y;WS_.a=a}
/* the last word on where they stand: nothing solid, nobody else, no corner jumped */
/* The law of it: two bodies are never in one place. Whatever a step was asked for by, wish, push, bike or bend of the way, it may not end nearer to another body than their trunks are wide, unless it leads out from there. What is
   left of the step goes along that body, and if there is another one there as well, they stay where they are. ENT_: where the step may end */
const ENT_={x:0,n:0};function entry(p,x,n,y){const x0=p.gx,n0=p.gn,own=p.sc<.93?.35:.41;let X=x,N=n,hit_=false;for(let it=0;it<3;it++){let bad=false;const i0=X-.55>>1,i1=X+.55>>1,j0=N-.55>>1,j1=N+.55>>1;for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++)for(let k=PPL_GR.H[(i&127)|((j&127)<<7)];k>=0;k=PPL_GR.N[k]){const q=PPL_GR.P[k];if(q===p)continue;
   const dx=X-q.gx,dn=N-q.gn,d2=dx*dx+dn*dn,r=q.sc<.93?own-.05:own;if(d2>=r*r||Math.abs((q.gy??y)-y)>1.2)continue;const ex=x0-q.gx,en=n0-q.gn,e=Math.sqrt(ex*ex+en*en),d=Math.sqrt(d2);if(d>=e-1e-4)continue;const w=Math.min(r,e);if(d<.01){X=x0;N=n0}else{X=q.gx+dx/d*w;N=q.gn+dn/d*w}bad=hit_=true}if(!bad)break;if(it===2){X=x0;N=n0}}ENT_.x=X;ENT_.n=N;return hit_}
/* is anybody nearer than that already */
function inside(p,x,n,y){const r=(p.sc<.93?.31:.37)**2;for(let i=x-.4>>1;i<=x+.4>>1;i++)for(let j=n-.4>>1;j<=n+.4>>1;j++)for(let k=PPL_GR.H[(i&127)|((j&127)<<7)];k>=0;k=PPL_GR.N[k]){const q=PPL_GR.P[k];if(q!==p&&(x-q.gx)**2+(n-q.gn)**2<r&&Math.abs((q.gy??y)-y)<1.2)return true}return false}
function walkClear(p,d,dt_,s_0,n_0,l_0){const cx=MV.cx,cz=MV.cz,a=WS_.a;let x=WS_.x,n=WS_.n,y=WS_.y;
  if(p.vis&&p.d0<1600&&p.lane==null&&p.rtk!==1&&!p.rcl){const q=solidPush(x,n,.22,y+.3);if(q){const l=-q[0]*Math.sin(a)+q[1]*Math.cos(a),e=Math.min(q[2],dt_*.6)*(l<0?-1:1);p.o+=(p.l?p.d:-d)*e;x-=Math.sin(a)*e;n+=Math.cos(a)*e}}
  const x_=x,n_=n;
  // corners of a path are rounded off, never jumped
  if(p.vis&&p.l){p.ex=(p.ex||0);p.en=(p.en||0);const jx=p.gx+p.vx*dt_-x-p.ex,jn=p.gn+p.vn*dt_-n-p.en;if(jx*jx+jn*jn>.004&&jx*jx+jn*jn<9){p.ex+=jx;p.en+=jn}const q=Math.exp(-dt_*1.1);p.ex*=q;p.en*=q;x+=p.ex;n+=p.en}else p.ex=p.en=0;
  if((x-cx)**2+(n+cz)**2<3600&&apart(p,x,n,a,!p.vis,dt_)){const ox=CPU_[0],on=CPU_[1];x+=ox;n+=on;if(p.l){const cu=Math.cos(a)*p.d,su=Math.sin(a)*p.d;p.s=clamp(p.s+cu*ox+su*on,0,p.L);p.o+=-su*ox+cu*on}else if(p.lane!=null){/* between two rails there is 85 cm to either side of the middle; before and behind them as much as it takes */const st=n<SN0+.8&&n>SN1-.8,X=x-ox,q=st?clamp(x,Math.min(X,p.lm-.58),Math.max(X,p.lm+.58)):x;p.lj+=q-X;x=q;p.n+=on}else{p.o+=ox;p.n+=on}y=p.l?walkY(p.l,p.s,x,n):n<SN0+.1?owY(n):n>760.5?STN.y(x,n):hT(x,n)+.01}
  if(CNR.n&&p.vis&&p.lane==null&&carOut(x,n,y,dt_)){const ox=CNR.x,on=CNR.o;x+=ox;n+=on;if(p.l){const cu=Math.cos(a)*p.d,su=Math.sin(a)*p.d;p.s=clamp(p.s+cu*ox+su*on,0,p.L);p.o+=-su*ox+cu*on}else{p.o+=ox;p.n+=on}}
  // and whatever happens, no step into anything solid: held back along the way, the step aside still counts
  if(p.vis&&p.d0<1600&&p.lane==null&&!p.rcl&&(p.rtk>0||Math.abs(x-x_)+Math.abs(n-n_)>.03)&&heldBack(p,x,n,y,a)){p.s=s_0;p.n=n_0;x=HB_.x;n=HB_.n;p.va=0;p.ex=p.en=0;y=p.l?walkY(p.l,p.s,x,n):n<SN0+.1?owY(n):n>760.5?STN.y(x,n):hT(x,n)+.01}
  /* Legs go by the way really made, not by the pace of the moment: who is pushed to and fro between two others would step and step and get nowhere. The step each picture asks for is taken together over a third of a second,
     where to and fro cancel out; below a fifth of a metre a second they stand, with their feet where they are, until it leads somewhere again */
  if(p.vis&&p.gt&&dt_>0){const vx=(x-p.gx)/dt_,vn=(n-p.gn)/dt_;if(vx*vx+vn*vn<25){const k=1-Math.exp(-dt_/(p.re?.05:.33));p.mvx+=(vx-p.mvx)*k;p.mvn+=(vn-p.mvn)*k;if(p.halt&&!p.re&&p.l===l_0&&hyp2(p.mvx,p.mvn)<.32&&!inside(p,p.gx,p.gn,p.gy)/* but never back into somebody */){p.s=s_0;p.n=n_0;p.o=p.o0;x=p.gx;n=p.gn;y=p.gy}}
   if(p.vis&&p.d0<2500&&dt_>0&&(x-p.gx)**2+(n-p.gn)**2<1&&entry(p,x,n,y)){const ox=ENT_.x-x,on=ENT_.n-n;x=ENT_.x;n=ENT_.n;if(p.l){const cu=Math.cos(a)*p.d,su=Math.sin(a)*p.d;p.s=clamp(p.s+cu*ox+su*on,0,p.L);p.o+=-su*ox+cu*on}else{if(p.lane!=null)p.lj+=ox;else p.o+=ox;p.n+=on}}}
  WS_.x=x;WS_.n=n;WS_.y=y}
function walkTurn(p,dt_){const cx=MV.cx,cz=MV.cz,x=WS_.x,n=WS_.n,y=WS_.y,a=WS_.a;
  const d0=(x-cx)**2+(n+cz)**2,was=p.vis;p.d0=d0;p.vis=d0<3600&&!p.hid?1:0;if(p.vis&&!was)p.vt=T;if((d0<4900?1:0)!==p.rnr){p.rnr=d0<4900?1:0;if(p.rnr)p.rnw=1}p.pa=a;let sp=p.v;
  if(was&&dt_>0){let vx=(x-p.gx)/dt_,vn=(n-p.gn)/dt_;sp=hyp2(vx,vn);if(sp>5){vx=Math.cos(a)*p.v;vn=Math.sin(a)*p.v;sp=p.v}p.vx=vx;p.vn=vn;if(!p.re&&sp<4){vx=p.mvx;vn=p.mvn;sp=Math.min(sp,hyp2(vx,vn))}if(sp>.14&&(p.va>.3||p.re||Math.abs(p.vl)>.18&&ownWay(p)/* who wants to go to the side */)/* whoever stands and is only pushed about does not turn round and round with it */){/* one walks the way one looks; a slow step aside or back is taken with the face still to where one is going */let q=Math.atan2(vn,vx)-a;q=Math.atan2(Math.sin(q),Math.cos(q));p.asd=clamp(p.asd+(Math.abs(q)>.7&&sp>.16?dt_:-2*dt_),0,.6);/* but whoever goes on to the side, round a group, turns and walks there */const sk=ownWay(p)?sst(.2,.4,p.asd):0,m=Math.max(3.15*sk,lerp(.55,3.15,sst(.45,.95,sp)));if(Math.abs(q)>m)q=Math.abs(q)>2.4&&m<2?0:Math.sign(q)*m;TURN(p,a+q,dt_,lerp(3,9,Math.max(sk*.45,sst(.35,.9,sp))),ownWay(p)?lerp(1.7,5,sst(1,1.8,sp)):5)}else p.asd=0;p.halt=(p.re?sp:hyp2(p.mvx,p.mvn))<(p.halt?.32:.2)}else{p.mvx=p.vx=Math.cos(a)*p.v;p.mvn=p.vn=Math.sin(a)*p.v;p.halt=false;if(d0>5000)p.yaw=a;else TURN(p,a,dt_||1,4,9)}p.gx=p.x=x;p.gn=p.y_=n;p.gy=y;
  // Check neighbours at the new coordinates. Newly placed supporters
  // otherwise all search at the placeholder origin.
  if(p.vis!==(p.sg!=null?1:0)||p.vis&&(p.sm!==p.mf||p.smn!==p.mn)){
   claim(p,0);if(p.vis)claim(p,1)
  }
  return sp}
function walkDraw(p,i,d,dt_,sp){const x=WS_.x,n=WS_.n,y=WS_.y,d0=p.d0;if(p.hid){p.lv=-1;p.vf=1;p.ph+=sp*dt_/p.st;return}
  const wu=MV.wet&&!p.l?.covered&&!p.jog&&!p.bug&&!p.dog&&p.kd!==1&&(p.ls*7|0)%9<5&&p.sc>.94&&
   !(p.ld&&(p.ld.ls*7|0)%9<5&&p.ld.sc>.94);let k=wu?'wd':p.mf?p.cm:p.c,ph;if((p.re===3||p.rk)&&k!=='rn'&&!wu)k=(p.va>1.7||p.rk&&sp>1.3)&&k[0]==='w'&&k!=='wt'?'wf':k;if(p.rk||p.tip)lean_(p,dt_);const c=AV[p.a].cl[k],dq=d0+(y-MV.cy)**2;{const b=p.rk===4&&p.vx*Math.cos(p.yaw)+p.vn*Math.sin(p.yaw)<0;if(b&&p.ph<4)p.ph+=64;p.strideRate=(b?-sp:sp)/(c.st*AV[p.a].sc*p.sc);p.ph+=p.strideRate*dt_}if(p.halt){k=wu?'dr':k==='wt'?'tx':k==='wp'?'ph':k==='wd'?'dr':T<p.hu+.6&&(p.ls*11|0)%3?'tx':'i1';ph=p.wp0=(p.wp0||p.ls%1)+dt_/AV[p.a].cl[k].dur}else ph=p.ph;
  /* some who stop on the way hold the telephone up to the ground ahead */{const c_=p.mf&&!wu&&p.halt&&!p.l&&!p.ld&&!p.pr&&p.bk>=0/* nor who used to have a bag: they stop as long as ever */&&T<p.hu-.6&&(p.ls*11|0)%3===0;if(c_||p.cv>0){p.cam=1;p.cv=clamp((p.cv||0)+(c_?dt_*1.7:-dt_*2.4),0,1)}}
  p.lk=k;if(p.dog&&dq<8000){const f=p.ph-Math.floor(p.ph);walkDog(p,x,y,n,p.yaw,c.f0+Math.min(c.n-1,f*c.n|0),dt_,p.sc)}
  if(mode==='cine'&&d0<1.1)return;
  // The match wardrobe replaces the day bag with a scarf or rucksack.
  // A recording made with a phone or cup still needs it in the same hand.
  const rd_=k==='wt'||k==='wp'||k==='tx'||k==='ph'||p.cv>.02?PR_.PHONE:k==='wd'||k==='dr'?PR_.CUP:0,hy=dq<900?glance(p,x,n,p.yaw,dt_,T,0,i):0;p.carry=wu?-1:(p.mf?p.pm:p.pr)|rd_;VF.put(p.a,x,y,n,p.yaw,p.sc,k,ph,p.mf?p.wm:p.w,dq,hy,p.carry,p)}
/* on the plaza and the ramps, south of n 455, a share of those on Olympic Way is not to be seen (th 4), on match days. They go and come only where nobody looks, or so far off that nobody can tell */
function thinned(p,i){if(p.ld)return;/* whoever leads a party decides for all of it, and only when none of them is to be seen: nobody walks on without their child */
 const w=p.mf&&(p.l?p.rp:p.n<455)?1:0;if(w===p.hid)return;let e=i+1;while(e<NP&&people[e].ld===p)e++;
 if(!(p.gt<0||LFD.cut||SHOT_))for(let j=i;j<e;j++){const q=people[j];if(q.d0<22500&&camSees(q.gx,q.gy+.9,-q.gn,3))return}for(let j=i;j<e;j++){const q=people[j];q.hid=WK.H[j]=w;q.lv=-1}}
function walker(p,i){if(p.th>3)thinned(p,i);
  let dt_=MV.dt;if(WK.o[i]>0){dt_+=WK.o[i];WK.o[i]=0}p.gt=PPL_GR.t;const adult=p.kd===1&&p.l===p.ld?.l?p.ld:null;
  if(adult){if(p.l)p.d=adult.d;else p.b=adult.b}
  const d=p.l?p.d:p.mf?p.hm?1:-1:p.b?1:-1;let va=p.v;
  if(adult){
   // Compare positions along the path, including the match-day wrap at the turnstiles.
   let e=(p.l?p.s-adult.s:p.n-adult.n)-p.go;
   if(!p.l&&p.mf)e-=631*Math.round(e/631);
   va=clamp(adult.va-e*d*.94,0,Math.min(1.55,p.st*1.7));
   if(!p.vis)p.o+=clamp(adult.o+p.sd*.82-p.o,-1,1)*dt_
  }else if(p.ld){const e=p.l!==p.ld.l?0:p.rp&&p.l?(p.d===p.ld.d?(p.s-p.ld.s+p.go)*p.d:0):p.l?(p.d===p.ld.d?(p.s-p.ld.s-p.go)*p.d:0):(p.n-p.ld.n-p.go)*d;va*=clamp(1-(Math.abs(e)>5?0:e)*.22,.75,1.3)}else if(!p.jog)va*=1+.07*Math.sin(T*.23+p.ls*6);
  // Slow down when a child trails after going round someone. Keep moving through a blockage.
  /* but not beside a bike that stands there: whoever waits in front of its handlebars has the child behind them blocked as well, and stands in the rider's view */
  if(p.fol&&p.vis&&!(p.d0<5&&(bk.on||mode==='walk')&&!BW.mv&&ownWay(p)))for(let j=i+1;j<NP&&people[j].ld===p;j++){
   const q=people[j];if(q.kd!==1||p.l!==q.l)continue;
   const gap=((p.l?p.s-q.s:p.n-q.n)+q.go)*d;
   if(gap>1&&gap<50)va=Math.min(va,p.v*Math.max(.35,1-(gap-1)*.5))
  }
  p.o0=p.o;if(p.vis)walkHeed(p,i,d,va,dt_);else{p.va=va;p.vl=0;p.re=p.rk=0;p.tip=0}
  if(p.lane==null&&p.d0<4900&&(p.l||p.n<748&&(p.n>SN0+3||p.n<SN1-3)&&!(p.mf&&!p.hm&&p.n<HALL[2]+9)/* on the way in the glass front is where they want to go, not a wall to be passed */))routeLook(p,i,d,dt_);else{p.rtk=-1;p.rcl=0}
  const s_0=p.s,n_0=p.n,l_0=p.l;if(p.l)walkPath(p,d,dt_);else walkWay(p,d,dt_);walkClear(p,d,dt_,s_0,n_0,l_0);walkDraw(p,i,d,dt_,walkTurn(p,dt_))}
function standing(p,dq,i){const dt=MV.dt,wet=MV.wet,bell=MV.bell;if(dq<150&&!p.hv){notices(p,T,dq);if(bell&&!BW.mv&&!p.re)bellGlance(p,T,dq,false)}let k=p.mf?p.cm:p.c,pr=p.mf?p.pm:p.pr,mt=0;p.eg=0;if(dq<3600&&!p.sit&&!p.re){const g=p.gr;if(g&&g.length>1){/* one speaks, the others listen and look; then it is somebody else's turn */const u=T/5.5+Math.abs(p.cx*3.7),i=u|0,h=Math.sin(i*12.9898+p.cn)*43758.5453,who=(h-Math.floor(h))*g.length|0,w=T*.12+p.ls*1.7,/* now and then to somebody else in the round, each at a moment of their own */j=who===p.gi?(who+1+i%(g.length-1))%g.length:g.length>2&&w%1<.24?(p.gi+1+(w|0)%(g.length-1))%g.length:who,q=g[j];/* and one sees it in their faces: who tells moves the mouth, one listener in three smiles, and now and then they all laugh */{const l_=h*7.31-Math.floor(h*7.31)<.24&&u-i>.45;p.eg=l_?.30+.10*(p.ls%1):who===p.gi?-.30:(p.ls*3.1+i*.37)%1<.34?.17:0}if(TALK[k])k=who===p.gi?(i&1?'t1':'t2'):LSTN[(T/(8+p.ls%4)+p.ls*7.3|0)%3];/* and another way of standing */if(q){mt=Math.atan2(q.gn-p.gn,q.gx-p.gx)-p.yaw;mt=clamp(Math.atan2(Math.sin(mt),Math.cos(mt)),-1,1)}}else if(p.k===1&&(k==='i1'||k==='i2'||k==='tx')&&!p.hv){const h=Math.sin((T/16+p.ls|0)*7.13+p.ls)*4375.85,v=h-Math.floor(h);k=v<.45?'tx':v<.75?'i1':'i2';pr=k==='tx'?pr|PR_.PHONE:pr&~PR_.PHONE}}if(p.du===1&&!p.re&&!wet&&dq<3600){/* two look into one telephone; now and then the one who was called over looks up */const q=p.gr[0],v=(T/(9+p.ls%4)+p.ls)%1;let nd=0;if(p.gi===0){k='tx';pr|=PR_.PHONE;mt=0}else{const up=p.gi>1||v<.2,X=q.gx+(up?0:Math.cos(q.yaw)*.42),N=q.gn+(up?0:Math.sin(q.yaw)*.42);k=p.gi>1?'ls':'i1';pr&=~PR_.PHONE;mt=Math.atan2(N-p.gn,X-p.gx)-p.yaw;mt=clamp(Math.atan2(Math.sin(mt),Math.cos(mt)),-1,1);nd=up?0:.30}p.eg=(T/(7+p.gr[0].ls%5)+p.gr[0].ls)%1<.35?.24+.12*(p.ls%1):0;p.nd+=(nd-p.nd)*Math.min(1,dt*4)}else if(p.k){const c=p.cam===2?p:p.fx&&p.fx.cam===2?p.fx:null,w=c&&c.cv>.3?-.15:0;if(c)p.eg=c.cv>.3?.33+.07*(p.ls*7%1):.18;/* who takes a selfie looks into it and laughs */if(w||p.nd*p.nd>4e-6)p.nd+=(w-p.nd)*Math.min(1,dt*5)}
  if(p.cam&&(p.mf||p.du)&&!wet){/* up to frame it, and down again to see how it came out */p.ct??=T-1.5;const u=(T-p.ct)%(p.cam===2?17:13);p.cv=clamp((p.cv||0)+(u<(p.cam===2?11:6.5)&&!p.re?1:-1)*(HOLD.on?1/* no time passes behind the opening film: up at once, as its last picture shows it */:u<(p.cam===2?11:6.5)&&!p.re?dt*1.7:dt*2.2),0,1);k=p.cv>.04?'i1':'tx';pr|=PR_.PHONE;mt=0}
  else if(p.fx&&p.fx.cv>.3&&!p.re){const q=p.fx,a_=q.yaw-.30,x=q.gx+Math.cos(a_)*.68,n=q.gn+Math.sin(a_)*.68;k='i1';mt=clamp(Math.atan2(Math.sin(Math.atan2(n-p.gn,x-p.gx)-p.yaw),Math.cos(Math.atan2(n-p.gn,x-p.gx)-p.yaw)),-1.1,1.1)}
  if(p.sit){
   // The voice follows the delayed reaction of the person, including
   // the breath between shouts. Let arms() ease the expression in and out.
   if(p.kl&&dq<144&&!p.A){
    if(p.kl==='G'||p.kl==='H')p.eg=.305+.069*p.ph+.061*Math.sin(T*(4.1+p.sd*2.7)+p.wp*5);
    else if(p.kl==='J')p.eg=p.sd<.47?-.31:.22+.11*p.ph;
    else if(p.kl==='U'&&p.sd<.43)p.eg=-.28
   }
   const A=AV[p.a].cl[k];VF.put(p.a,p.x,p.yy,p.n,p.yaw,p.sc,k,p.wp+T/A.dur*p.r,p.mf?p.wm:p.w,dq,dq<900?glance(p,p.x,p.n,p.yaw,dt,T,p.hs)*.55/* seated, the recording turns the head by itself as well */:0,pr,p);return}
  if(wet&&p.kd!==1&&(p.ls*7|0)%9<(p.gi?3:5)){k='dr';pr=-1}p.y0??=p.yaw;let ph=p.wp+T/AV[p.a].cl[k].dur*p.r,go=0;
  if(BW.mv&&dq<1600){bikeLine(p.gx,p.gn);heed(p,T);if(!p.re){if(threat(p.gx,p.gn,0,0)){if(!p.rd)p.rd=T+.05+(p.ls*5%1)*.22;else if(T>=p.rd){react(p,0,0,T);p.rd=0}}else p.rd=0;
    if(!p.re&&bell){bikeLine(p.gx,p.gn);if(PPL_BL.f>1&&PPL_BL.f<14&&Math.abs(PPL_BL.l)<1.15){bellGlance(p,T,dq,true);const w=T-bk.bell;if(w>.35+(p.ls*3%1)*.8&&Math.abs(PPL_BL.l)<.95){const s=PPL_BL.l>=0?1:-1;p.re=1;p.rs=s;p.rx=-Math.sin(bk.a)*s;p.rn=Math.cos(bk.a)*s;p.rv=.8;p.rt=T+1.5}}}}}
  if(p.re){bikeLine(p.gx,p.gn);if(p.rk>1?T>p.rt:PPL_BL.f<-.7||!BW.mv||T>p.rt||p.re===1&&PPL_BL.l*p.rs>wide())calmed(p,T);else if(p.re===1){go=p.rv;if(p.rk===2)p.rv*=Math.exp(-dt*2.4)}else p.look=T+.5}if(p.rk||p.tip)lean_(p,dt);
  const sn_=dq<3600;if(sn_!==(p.sg!=null)||sn_&&(p.sm!==p.mf||p.smn!==p.mn)){claim(p,0);if(sn_)claim(p,1)}
  // one or two proper steps, driven from the planted foot: the body moves over it, and it does not move until the other foot is down
  if(go||p.an||p.mvd||p.qm){const A=AV[p.a],home=p.cx!==undefined&&p.k>1?Math.atan2(p.cn-p.gn,p.cx-p.gx):p.y0;let want=p.yaw,sp=0;
   let back=1;if(go){want=Math.atan2(p.rn,p.rx);sp=go;p.mvd=1;if(p.rk===4){/* away from a drone one steps backwards, with one's face to it */const q=Math.atan2(Math.sin(want-p.yaw),Math.cos(want-p.yaw));if(Math.abs(q)>1.4){want+=Math.PI;back=-1;if(p.ph<4)p.ph+=64}}}else if(p.qm&&T>p.qw){/* a place further up the queue */const x=p.qx-p.gx,n=p.qn-p.gn,d=hyp2(x,n);if(d<.12||T>p.qw+6)p.qm=0;else{want=Math.atan2(n,x);sp=Math.min(.95,.3+d*1.2);p.mvd=1}}else if(p.mvd){let q=home-p.yaw;q=Math.atan2(Math.sin(q),Math.cos(q));if(Math.abs(q)>.55&&p.k>1&&!p.re){want=home;sp=.55}else p.mvd=0}
   p.vl+=(sp-p.vl)*(1-Math.exp(-dt*(p.rk===1||p.rk===2?22:9)));const wk=sp>0||p.vl>.22;
   if(wk){let q=want-p.yaw;q=Math.atan2(Math.sin(q),Math.cos(q));if((p.ck||'i')[0]!=='w'){// start on the far foot, with the near one already swinging
     const s=Math.sin(q)>0?1:0;pose(p,A.cl[k],k,ph,dq);const a=ankle(A,s,p.sc),cw=A.cl.w1;let bv=9;for(let i=0;i<cw.n;i++){const o=((cw.f0+i)*7+5+s)*7,o2=((cw.f0+(i+1)%cw.n)*7+5+s)*7,v=Math.abs(A.bp[o+4]*p.sc-a[0])+(A.bp[o2+4]>A.bp[o+4]?5:0);if(v<bv){bv=v;p.ph=i/cw.n}}p.an=1;const c=Math.cos(p.yaw),z=Math.sin(p.yaw);p.as=s;p.aE=p.gx+a[0]*c+a[2]*z;p.aN=p.gn+a[0]*z-a[2]*c}
    p.yaw+=clamp(q*Math.min(1,dt*9),-6*dt,6*dt);p.ph+=back*Math.max(.3,p.vl*clamp(1.6-Math.abs(q),.35,1)*(p.tt<1?.45+.55*p.tt:1))*dt/p.st;k='w1';ph=p.ph}
   else{p.vl=0;if(p.ck===k&&p.tt>=1)p.an=0}
   if(p.an){const ck=p.ck;pose(p,A.cl[k],k,ph,dq);p.pz=PPL_GR.t;/* pushed or leaping, the feet leave the ground they stood on */if(go&&(p.rk===1||p.rk===2)){const q=go*(p.rk===2?.8:.55)*dt,X=p.gx+p.rx*(q+.1),N=p.gn+p.rn*(q+.1);if(!inSolid(X,N,p.yy??hP(X,N))){p.aE+=p.rx*q;p.aN+=p.rn*q}}const c=Math.cos(p.yaw),z=Math.sin(p.yaw);let a=ankle(A,p.as,p.sc);const h0=a[1],ox=p.gx,on=p.gn;p.gx=p.aE-(a[0]*c+a[2]*z);p.gn=p.aN-(a[0]*z-a[2]*c);if(ck!==k){p.ofx=ox-p.gx;p.ofn=on-p.gn}else{const e=Math.exp(-dt*9);p.ofx=(p.ofx||0)*e;p.ofn=(p.ofn||0)*e}p.gx+=p.ofx;p.gn+=p.ofn;p.vx=(p.gx-ox)/(dt||1);p.vn=(p.gn-on)/(dt||1);
    a=ankle(A,1-p.as,p.sc);if(p.tt>=1&&k==='w1'&&a[1]<h0-.006){p.as=1-p.as;p.aE=p.gx-p.ofx+a[0]*c+a[2]*z;p.aN=p.gn-p.ofn+a[0]*z-a[2]*c}}else p.vx=p.vn=0}
  else p.vx=p.vn=0;
  // Most people in this list haven't moved since entering the grid.
  const y=p.yy??(SD.x[i]===p.gx&&SD.n[i]===p.gn?SD.y[i]:hP(p.gx,p.gn)+.01);
  VF.put(p.a,p.gx,y,p.gn,p.yaw,p.sc,k,ph,p.mf?p.wm:p.w,dq,dq<900?glance(p,p.gx,p.gn,p.yaw,dt,T,mt?mt/.85+1e-3:0):0,pr,p)}
function crowdUp(m,n,A){m.count=n;m.visible=n>0;if(m.shA)shShut(m);if(!n)return;sendNew(m.instanceMatrix,n*16);for(let i=0;i<A.length;i++)sendNew(A[i],n*A[i].itemSize)}
/* What the loops over everybody need to know of each stands in flat lists, side by side in memory; an object of a hundred fields is only opened for whoever really does something this picture.
   WK, the walkers: S 0 to be looked at, 1 far away, resting between two thoughts, 2 thinks every picture, 3 not out today; D what is known of the drawing: 0 nothing, 1 out of view, 2 stands in the far list (VF);
   v the numbers of those in sight (within 60 m). SD, those who stand: R who that is, D as above */
const WK={S:new Uint8Array(NP),/* walks on unseen (thinned) */H:new Uint8Array(NP),D:new Uint8Array(NP),x:new Float64Array(NP),n:new Float64Array(NP),y:new Float64Array(NP),vx:new Float64Array(NP),vn:new Float64Array(NP),o:new Float64Array(NP),v:new Int32Array(NP),nv:0,m:null},
 SD={R:[],x:new Float64Array(0),n:new Float64Array(0),y:new Float64Array(0),
  D:new Uint8Array(0),d:new Float64Array(0),v:new Int32Array(0),nv:0},
 farSeen=p=>p.vf&&(p.lv<0||p.lv===FARL&&!(p.lf<1))?p.lv<0?1:2:0,farHid=(x,y,n,dq)=>PHONE&&dq>GOV.crowd*GOV.crowd||!camSees(x,y+.9,-n,5);
function crowdGrid(cx,cz,lp_){carNear(cx,cz);PPL_GR.H.fill(-1);PPL_GR.n=0;PPL_GR.t++;if(!lp_){for(let j=0;j<WK.nv;j++)gput(people[WK.v[j]]);for(let i=NP;i<people.length;i++){const p=people[i];if(p.vis)gput(p)}}
 // Build the list for standing() here. Distances and attendance for
 // people in the collision grid no longer need a second lookup. Keep
 // the order, including the cases where a group swaps in or leaves.
 const n=STILL.length;
 if(SD.x.length<n){
  const m=n+64;
  SD.x=new Float64Array(m);SD.n=new Float64Array(m);SD.y=new Float64Array(m);
  SD.D=new Uint8Array(m);SD.d=new Float64Array(m);SD.v=new Int32Array(m);SD.R.length=0
 }
 const {R,x:X,n:N,D,d,v}=SD;let nv=0;if(R.length>n)R.length=n;
 for(let i=0;i<n;i++){
  const p=STILL[i];
  if(R[i]!==p){
   R[i]=p;if(p.mf==null)dressed(p,-1,DAY.m,DAY.w);
   X[i]=p.gx;N[i]=p.gn;p.gy=SD.y[i]=p.yy??hP(p.gx,p.gn)+.01;D[i]=0
  }
  const dx=X[i]-cx,dn=N[i]+cz;let dq=dx*dx+dn*dn;
  if(dq<=4900){
   if(X[i]!==p.gx||N[i]!==p.gn){
    p.gy=SD.y[i]=p.yy??hP(p.gx,p.gn)+.01;X[i]=p.gx;N[i]=p.gn;
    dq=(X[i]-cx)**2+(N[i]+cz)**2
   }
   if(dq<4200){
    if(STAWAY(p))continue;
    if(!(p.dk&&EYE.y<POD-1))gput(p) // people on the roof stay clear of the hall
   }
  }
  if(dq>48000)continue;
  v[nv]=i;d[nv++]=dq
 }
 SD.nv=nv
}
// Further along the path decisions can be taken less often. Interpolate the
// same stride used by walkDraw. Props and weather are held until the next
// decision. Each walker remains in the collision grid every frame.
function coastStep(i,p,d2,dt){
 if(p.re||p.rk||p.rd||p.dog||p.bug||p.cv||p.halt||p.tip||p.hid||!p.lk||p.bt>T||
    p.lane!=null&&d2<625||p.kd===1&&d2<484)return false;
 // Keep the complete trajectory prediction for cyclists approaching at
 // speed, including when viewed from a chase camera.
 if(BW.mv&&(p.gx-bk.x)**2+(p.gn-bk.n)**2<BW.lookAhead2+30)return false;
 const o=WK.o[i]+dt;
 if(o>.133)return false;
 WK.o[i]=o;
 const x=p.gx+p.vx*o,n=p.gn+p.vn*o,y=p.lane!=null&&n<SN0+.1?owY(n):p.gy;
 VF.put(p.a,x,y,n,p.yaw,p.sc,p.lk,p.ph+p.strideRate*o,p.mf?p.wm:p.w,d2,0,p.carry,p);
 return true
}
function walkers(dt,cx,cy,cz,lp_){const W=WK,{S,D,x:X,n:N,y:Y,vx:VX,vn:VN,o:O,v:V}=W,t=PPL_GR.t,go=VF.go,/* A slow computer takes long steps. Below 25 pictures a second nobody used to rest any more: everybody thought in every picture, which made the pictures slower still. Now they rest there too, for fewer pictures, so that between two thoughts goes by no more time than at 25 */nap=dt<.04?FARSTEP:Math.max(2,FARSTEP*.04/dt|0);if(W.m===null||lp_){W.m=match;D.fill(0);for(let i=0;i<NP;i++){const p=people[i];if(lp_||S[i]===3||(!p.l||p.rp)&&(p.mf?p.nom:!p.keep))S[i]=0}}let nv=0;
 for(let i=0;i<NP;i++){const s=S[i];if(s===3)continue;
  if(s===2&&!LFD.cut&&mode!=='cine'){
   const x=X[i]-cx,n=N[i]+cz,d=x*x+n*n;
   if(d>(bk.on?289:196)&&d<3600&&!crowdDue(T,dt,i,d<625?4:d<1600?6:8)&&
      coastStep(i,people[i],d+(Y[i]-cy)**2,dt)){
    V[nv++]=i;continue
   }
  }
  if(s===1&&(t+i)%nap){// far away: they think every eighth frame, and in between are drawn where their walk has brought them
   const dx=X[i]-cx,dn=N[i]+cz,dy=Y[i]-cy,dq=dx*dx+dn*dn+dy*dy,o=O[i]+=dt;if(dq>4300){if(W.H[i]){D[i]=1;continue}if(!go&&D[i])continue;const x=X[i]+VX[i]*o,n=N[i]+VN[i]*o;if(go&&farHid(x,Y[i],n,dq)){if(D[i]!==1){const p=people[i];p.lv=-1;p.vf=1;D[i]=1}continue}
     const p=people[i];VF.put(p.a,x,Y[i],n,p.yaw,p.sc,p.lk||'w1',p.ph+p.v*o/p.st,p.mf?p.wm:p.w,dq,0,0,p,go);D[i]=farSeen(p);continue}}
  const p=people[i];if(lp_||p.yon||(!p.l||p.rp)&&(p.mf?p.nom:!p.keep)){p.vis=0;p.gt=-9;if(p.sg!=null)claim(p,0);if(!lp_)S[i]=3;continue}
  walker(p,i);if(p.vis)V[nv++]=i;S[i]=p.vis||p.dog?2:1;X[i]=p.gx;N[i]=p.gn;Y[i]=p.gy;VX[i]=p.vx;VN[i]=p.vn;D[i]=farSeen(p)}W.nv=nv}
function standers(lp_){
 if(lp_)return;
 const {x:X,n:N,y:Y,D,d,v,nv}=SD,go=VF.go;
 for(let j=0;j<nv;j++){
  const i=v[j],dq=d[j];
  if(dq>4300&&D[i]){
   if(!go)continue;
   if(farHid(X[i],Y[i],N[i],dq)){if(D[i]!==1){STILL[i].lv=-1;D[i]=1}continue}
  }
  const p=STILL[i];
  if(dq>=4200&&STAWAY(p))continue;
  if(!go&&p.vf&&dq>4300&&!p.re&&!p.an&&!p.mvd)continue;
  standing(p,dq,i);D[i]=dq>4300&&!p.cam&&!p.re&&!p.an&&!p.mvd?farSeen(p):0
 }
}
function movePeople(dt,T){JOIN.begin();crowdHead(dt,T);const cx=MV.cx,cz=MV.cz,cy=MV.cy,lp_=MV.lp;crowdGrid(cx,cz,lp_);walkers(dt,cx,cy,cz,lp_);standers(lp_);if(!ROAD_TIME.intermediate)JOIN.flush();
 ballM.visible=match;
 if(avatar.on){const c=AV[9].cl,s=avatar.sp;if(s<.15)put(9,avatar.x,avatar.y,avatar.n,avatar.yaw,1,'i1',T/c.i1.dur,avatar.w,0);else put(9,avatar.x,avatar.y,avatar.n,avatar.yaw,1,s>2.4?'rn':'w1',avatar.ph,avatar.w,0)}
 if(ROAD_TIME.intermediate){
  if(VF.go){const m=PB.far[2];crowdUp(m,PB.n[2],m.userData.A||(m.userData.A=PIA(m)))}
  return
 }
 for(const A of AV)for(let l=0;l<2;l++){const m=A.M[l];crowdUp(m,A.ct[l],m.userData.A||(m.userData.A=PIA(m)))}for(let l=0;l<PB.far.length;l++){if(l===2&&!VF.go)continue;const m=PB.far[l];crowdUp(m,PB.n[l],m.userData.A||(m.userData.A=PIA(m)))}
 for(const S of KIT.S)crowdUp(S.m,S.n,S.A);crowdUp(KIT.bl,KIT.nb,KIT.A||(KIT.A=[KIT.bl.geometry.attributes.aO]));crowdUp(DOGS.m,DOGS.n,DOGS.A||(DOGS.A=[DOGS.a]))}
if(Q.has('shot'))window.PPL={AV,AX,CROWD,people,STILL,KIT,PB,LODR,put,PR_,FX,PPL_KN};
