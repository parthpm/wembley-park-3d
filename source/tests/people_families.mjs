// node source/tests/people_families.mjs
import fs from 'node:fs';import assert from 'node:assert/strict';
import {inflateSync} from 'node:zlib';
const crowd=fs.readFileSync('source/src/17a_crowd.js','utf8'),w={};
Function('window',fs.readFileSync('data/people.js','utf8'))(w);
const rest=inflateSync(Buffer.from(w.WPPL.z,'base64'));
const WF=w.WPPL.face,AV=w.WPPL.av.map(a=>({...a,sc:rest.readFloatLE(a.h[0]+4)/w.WPPL.an[a.g].hip,cl:Object.fromEntries(w.WPPL.an[a.g].c.map(([k,f0,n,dur,st])=>[k,{f0,n,dur,st}]))}));

// Generate both crowds on a simple path. Only the outfit ids and scales are used.
for(const mobile of [true,false]){
 const {pop,warm,spread,prepare,claim,PPL_SIG}=Function('AV','WF','mobile',`
 let _s=999;const people=[],rnd=()=> (_s=_s*16807%2147483647)/2147483647,lerp=(a,b,t)=>a+t*(b-a),K=h=>({r:0,g:0,b:0}),C=class{constructor(h){this.v=parseInt(h.slice(1),16)}getHex(){return this.v}},THREE={},buriedLine=()=>false,D={lines:[{c:'footway',p:[0,101,0,200],w:4}]};
 ${crowd.slice(0,crowd.indexOf(' const still='))}}
 ${crowd.slice(crowd.indexOf('function warm('),crowd.indexOf('// Walkers arrive'))}
 const spread=()=>{
  ${crowd.slice(crowd.indexOf('// The crowd fans out'),crowd.indexOf('// Match-only parties'))}
 const prepare=()=>{
  bags(people);ages(people);
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  ${crowd.slice(crowd.indexOf('// Match-only parties'),crowd.indexOf('/* things people carry'))}
  const ${crowd.slice(crowd.indexOf('segLen=l=>'),crowd.indexOf('/* Another day'))}
  ${crowd.slice(crowd.indexOf('let RMW='),crowd.indexOf('function walkPath('))}
 };
 ${crowd.slice(crowd.indexOf('const PPL_SIG='),crowd.indexOf('const PZ='))}
 return {pop:people,warm,spread,prepare,claim,PPL_SIG};`)(AV,WF,mobile);
 const kids=pop.filter(p=>p.kd===1);
 assert(kids.length>0);
 for(const p of kids){
  assert(p.ld&&p.ld.kd!==1&&p.ld.keep===p.keep&&p.ld.nom===p.nom);
  assert(p.am===p.a&&AV[p.a].n.includes('_Child_')&&!p.ax&&!p.axm);
  assert(p.st>.65&&p.st<1.11);
  assert(p.c==='w1'||p.c==='ws');
  for(const w of [p.w,p.wm])assert(w[6]<4&&Math.floor(w[14]/16)===63&&w[3]>0&&w[3]<4);
 }
 // Returning parties keep their own spacing and use the sides of the broad approach.
 const before=pop.filter(p=>p.nom).length,where=pop.map(p=>p.n);
 spread();
 let returns=0,coats=0,wave=0;
 const cuts={m:new Map(),f:new Map()};
 for(const [i,p] of pop.entries()){
  if(!Object.is(where[i],p.n))assert(p.th===3&&!p.keep);
  if(p.th===3){
   if(!p.keep){
    if(p.ld)assert(Math.abs(p.n-p.ld.n-p.go)<1e-5);
    else assert(p.n>269&&p.n<464);
    wave++
   }
   returns++;
   assert(!p.nom&&!p.jog&&!p.dog&&!p.l);
   if(p.ld){
    assert(p.ld.th===3);
    assert(Math.abs((p.om-p.ld.om)-(p.o-p.ld.o))<1e-5)
   }else assert(Math.abs(p.om)>1&&Math.abs(p.om)<11);
  }
  const day=p.wm,body=p.am,hat=p.axm;
  warm(p,2);
  if(day!==p.wm){
   coats++;assert.equal(AV[p.am].g,AV[body].g);
   if(body!==p.am){
    const map=cuts[AV[body].g];
    map.set(p.am,(map.get(p.am)||0)+1)
   }
   for(const j of [5,6,7,14])assert.equal(day[j],p.wm[j]);
   assert.equal(p.wm[13],0)
  }
  warm(p,0);
  assert.equal(p.am,body);assert.equal(p.wm,day);assert.equal(p.axm,hat)
 }
 assert(returns>before*.36&&returns<before*.92&&wave>returns*.60&&coats>0);
 // A cyclic search of a mixed list of coats used to funnel most new
 // outfits onto one or two mesh silhouettes in cold weather.
 for(const [group,map] of Object.entries(cuts)){
  const n=[...map.values()].reduce((x,y)=>x+y,0);
  assert(n>50&&Math.max(...map.values())/n<(group==='m'?.26:.45),JSON.stringify([...map]));
 }
 console.log(returns,'additional walkers,',coats,'cold-weather outfits tested');
 // A household must stay on Olympic Way in both wardrobes. On the ramp a
 // parent's distance along their path can legitimately be NaN (offRamp).
 const count=pop.length;
 prepare();
 const allKids=pop.filter(p=>p.kd===1||p.tw?.[1][2]===1);
 const dayKids=allKids.filter(p=>p.kd!==1);
 assert(dayKids.length>0);
 assert(allKids.every(p=>p.ld&&!p.rp&&!p.ld.rp));
 assert(pop.some(p=>p.rp&&p.l));
 const train=pop.slice(count).filter(p=>p.th===2);
 const shoppers=pop.slice(count).filter(p=>p.l?.covered);
 assert.equal(shoppers.length,10);
 for(const p of shoppers){
  assert(p.keep&&!p.nom&&!p.rp&&Math.abs(p.o)>=1.2&&Math.abs(p.o)<=2.5);
  assert(p.s>0&&p.s<p.L&&Number.isFinite(p.st+p.va+p.o)&&AV[p.a].cl[p.c]);
  if(p.ld)assert(p.ld.l===p.l&&p.ld.d===p.d&&Math.abs(p.s-p.ld.s-p.go)<1e-6)
 }
 assert.equal(train.length,mobile?650:1840);
 for(const p of train){
  assert(!p.l&&!p.keep&&!p.nom&&p.th===2);
  assert(Number.isFinite(p.st+p.va+p.n+p.o)&&AV[p.am].cl[p.cm]);
  if(p.ld){
   assert(Math.abs(p.n-p.ld.n-p.go)<1e-6);
   assert.equal(p.counter,p.ld.counter)
  }
  if(p.counter)assert(p.hm&&p.ho&&!p.rp)
 }
 const north=train.filter(p=>p.counter);
 assert(north.length>train.length*.035&&north.length<train.length*.21);
 console.log(north.length,'arrivals walking against the main flow');
 // A child still in view prevents a switch for the entire family.
 const change=Function('AV','people','mobile',`
  let match=false,T=0;
  const DAY={m:null,w:null},MV={wet:false},WK={S:[],D:[]},LFD={cut:false},NP=people.length,STILL=[],SHOT_=false,mode='ride';
  ${crowd.slice(crowd.indexOf('const DAYF='),crowd.indexOf('function ages('))}
  ${crowd.slice(crowd.indexOf('function dressed('),crowd.indexOf('function mayChange('))}
  const mayChange=p=>!p.visible;
  ${crowd.slice(crowd.indexOf('function newDay('),crowd.indexOf('function crowdHead('))}
  return m=>{match=m;T+=.1;newDay(T)}
 `)(AV,pop,mobile);
 change(false);
 const kid=kids[0],last=dayKids.find(p=>pop[pop.indexOf(p)-1].ld===p.ld);
 assert(last&&last.kd===1);
 kid.visible=last.visible=true;
 for(let i=0;i<100;i++)change(true);
 assert.equal(kid.mf,false);assert.equal(kid.ld.mf,false);
 assert.equal(last.mf,false);assert.equal(last.ld.mf,false);
 assert.equal(pop[pop.indexOf(last)-1].mf,false);
 kid.visible=last.visible=false;
 for(let i=0;i<100;i++)change(true);
 for(const p of allKids){assert.equal(p.mf,true);assert.equal(p.ld.mf,true)}
 for(const p of dayKids)assert.notEqual(p.kd,1);
 // Check close pairs before people start to move, then in winter coats.
 // Leave the family and the party intact while trying another portrait.
 for(const weather of [0,2]){
  let close=0,copies=0,hair=0;
  for(const p of train){
   warm(p,weather);
   Object.assign(p,{a:p.am,mf:true,gx:p.om+.6*Math.sin(p.wi),gn:p.n});
   claim(p,1)
  }
  for(let i=0;i<train.length;i++){
   const p=train[i];
   for(let j=0;j<i;j++){
    const q=train[j];
    if((p.gx-q.gx)**2+(p.gn-q.gn)**2>6.25)continue;
    close++;
    if(p.a!==q.a)continue;
    if(p.wm[6]===q.wm[6])hair++;
    if((p.wm[14]>>4)===(q.wm[14]>>4))copies++
   }
   claim(p,0)
  }
  assert.equal(PPL_SIG.size,0);
  assert(close>100&&copies/close<.005&&hair/close<.035);
  console.log({weather,close,copies,hair})
 }
 console.log(dayKids.length,'day children,',train.length,'match arrivals, age switches together');
 console.log(mobile?'phone':'desktop',kids.length,'children',Math.min(...kids.map(p=>p.st)),Math.max(...kids.map(p=>p.st)));
}
// A child left behind closes the gap without teleporting. Check a turn and the match-day wrap.
const walk=crowd.slice(crowd.indexOf('function walker('),crowd.indexOf('function standing('));
for(const hz of [30,60,120]){
 const advance=Function(`
 const MV={dt:1/${hz}},WK={o:[0]},PPL_GR={t:1},clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),
       walkClear=()=>{},walkDraw=()=>{},walkTurn=()=>{},walkPath=(p,d,dt)=>{p.s+=d*p.va*dt},walkWay=(p,d,dt)=>{p.n+=p.va*d*dt;if(p.mf&&p.n<157)p.n=788};
 ${walk}
 return p=>walker(p,0)`)();
 const adult={n:202,b:true,va:.8,o:0},p={ld:adult,n:196,go:0,kd:1,o:3,sd:1,st:.8,lane:null,d0:1e4};
 for(let i=0;i<16*hz;i++){
  adult.n+=adult.va/hz;
  advance(p);
  assert(p.va>=0&&p.va<=1.36);
 }
 assert(Math.abs(p.n-adult.n)<.04&&Math.abs(p.o-.82)<.01);
 adult.b=false;advance(p);assert.equal(p.b,false);
 adult.n=788;p.n=157.1;p.mf=true;advance(p);
 assert(p.va>.8);
 // Simulate mixed path coordinates in both orders. The child's own pace
 // and heading continue while there is no common longitudinal distance.
 const path=[-9,217,-9,211];
 Object.assign(adult,{l:null,n:218,s:NaN,d:0});
 Object.assign(p,{l:path,s:3.6,n:NaN,d:-1,v:.9});
 advance(p);
 assert(Number.isFinite(p.s)&&p.s<3.6&&p.d===-1&&p.va===.9);
 Object.assign(adult,{l:path,n:NaN,s:3.6,d:-1});
 Object.assign(p,{l:null,s:NaN,n:218,b:false});
 advance(p);
 assert(Number.isFinite(p.n)&&p.n<218&&p.va===.9);
 console.log(hz,'fps, gap, turn, wrap and mixed routes ok');
}
// Responses happen during a turn and do not loop as long as the other person speaks.
// Two people listening to the same speaker make their own decisions.
{
 const nod=Function(crowd.slice(crowd.indexOf('const replyNod='),crowd.indexOf('/* they move there'))+';return replyNod')();
 const ld={ls:3.9},a={ld,ls:15.6},b={ld,ls:3.2};
 for(const hz of [30,60,120]){
  let quiet=0,different=0;
  for(let turn=21;turn<45;turn++){
   let first=0,second=0,phase=0;
   for(let f=0;f<3.7*hz;f++){
    const t=(turn-ld.ls*5.3)*3.7+f/hz,x=nod(a,t),y=nod(b,t);
    if(f/hz>=3.7*.72)assert.equal(x,0);
    if(x>0){assert(phase<=1);phase=1;if(!first)first=f}
    if(x<0){assert(phase>=1);phase=2}
    if(y>0&&!second)second=f;
   }
   if(!phase)quiet++;else assert.equal(phase,2);
   if(first&&second&&Math.abs(first-second)/hz>.1)different++;
  }
  assert(quiet>=3&&quiet<10&&different>=6);
 }
}
// The child can pass to the other side when the pair go round the bike. Their eyes have to
// meet there too, and the adult looks down while the child looks up. A bell takes precedence.
const look=Function('AV','people',`
 let T=0;
 const mode='ride',cam={position:{x:2,y:1.56,z:0}},bk={on:false},PR_={PHONE:4};
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 ${crowd.slice(crowd.indexOf('const telling='),crowd.indexOf('/* they move there'))}
 ${crowd.slice(crowd.indexOf('const eyeHeight='),crowd.indexOf('/* --- how people share'))}
 return (dt,t)=>{T=t;people.forEach((p,i)=>glance(p,p.gx,p.gn,0,dt,T,0,i))};
`);
for(const hz of [30,60,120]){
 const parent={a:0,fol:1,kd:0,k:0,ls:15.6,sc:1,hy:0,nd:0,gx:0,gy:0,gn:0,c:'ws'};
 const child={...parent,a:26,kd:1,ld:parent,fol:0,ls:3.2,sc:.93};
 const attend=look(AV,[parent,child]);
 for(const side of [1,-1]){
  child.gn=.84*side;
  let together=0;
  for(let frame=0;frame<16*hz;frame++){
   attend(1/hz,(side===1?0:16)+frame/hz);
   if(parent.hy*side>.45&&child.hy*side<-.45&&parent.nd>.15&&child.nd<-.15)together++;
  }
  assert(together>hz);
 }
 parent.look=child.look=34;
 for(let i=0;i<hz;i++)attend(1/hz,32+i/hz);
 assert(Math.abs(parent.hy)<.02&&child.hy>.25);
 assert(parent.chat===0&&child.chat===0);
 console.log(hz,'fps, reciprocal gaze on both sides and rider priority ok');
}
// When the clock jumps past full time, the walking direction reverses for
// whole groups. Motion filters must agree with the route on the first step.
// Keep an on-camera family together until all members are out of sight.
{
 const fan=(x,more={})=>({gx:x,gn:551,gy:1,d0:100,ls:1.1,mf:true,
  vis:1,ho:false,hm:false,yaw:-Math.PI/2,pa:-Math.PI/2,va:1.3,
  vn:-1.3,mvn:-1.3,vx:0,mvx:0,...more});
 const parent=fan(-11),child=fan(-12,{ld:parent,va:.92,vn:-.92,mvn:-.92});
 const other=fan(-13),counter=fan(-14,{hm:true,ho:true,counter:1,yaw:Math.PI/2,vn:1.3,mvn:1.3});
 const change=Function('people',`
  const NP=people.length,SHOT_=false,match=true,mode='orbit',PPL_GR={t:0},
   LFD={cut:false},camSees=x=>x===seen,noQueue=()=>{};
  let tod=17,seen;
  ${crowd.slice(crowd.indexOf('const OVER={'),crowd.indexOf('function crowdHead('))}
  return (hour,cut,x)=>{tod=hour;LFD.cut=cut;seen=x;PPL_GR.t+=16;homeward()}
 `)([parent,child,other,counter]);
 const directed=(p,north)=>{
  assert.equal(p.hm,north);
  assert.equal(p.ho,north);
  assert.equal(p.vn,north?p.va:-p.va);
  assert.equal(p.mvn,p.vn);
  assert(Math.sin(p.yaw)*p.vn>.8&&p.vx===0&&p.mvx===0)
 };
 change(21.15,false,child.gx);
 directed(parent,false);directed(child,false);directed(other,true);directed(counter,true);
 change(21.15,false);
 directed(parent,true);directed(child,true);
 change(14.2,true,parent.gx);
 directed(parent,false);directed(child,false);directed(other,false);directed(counter,true);
 change(21.15,true,parent.gx);
 directed(parent,true);directed(child,true);directed(other,true);directed(counter,true);
 console.log('Final whistle, whole parties turn out of view or at a cut');
}
