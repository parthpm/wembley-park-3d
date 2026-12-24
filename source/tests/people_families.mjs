// node source/tests/people_families.mjs
import fs from 'node:fs';import assert from 'node:assert/strict';
import {inflateSync} from 'node:zlib';
const crowd=fs.readFileSync('source/src/17a_crowd.js','utf8'),w={};
Function('window',fs.readFileSync('data/people.js','utf8'))(w);
const rest=inflateSync(Buffer.from(w.WPPL.z,'base64'));
const WF=w.WPPL.face,AV=w.WPPL.av.map(a=>({...a,sc:rest.readFloatLE(a.h[0]+4)/w.WPPL.an[a.g].hip,cl:Object.fromEntries(w.WPPL.an[a.g].c.map(([k,f0,n,dur,st])=>[k,{f0,n,dur,st}]))}));

// Generate both crowds on a simple path. Only the outfit ids and scales are used.
for(const mobile of [true,false]){
 const pop=Function('AV','WF','mobile',`
 let seed=999;const people=[],rnd=()=> (seed=seed*16807%2147483647)/2147483647,lerp=(a,b,t)=>a+t*(b-a),K=h=>({r:0,g:0,b:0}),C=class{constructor(h){this.v=parseInt(h.slice(1),16)}getHex(){return this.v}},THREE={},buriedLine=()=>false,D={lines:[{c:'footway',p:[0,101,0,200],w:4}]};
 ${crowd.slice(0,crowd.indexOf(' const still='))}}
 return people;`)(AV,WF,mobile);
 const kids=pop.filter(p=>p.kd===1);
 assert(kids.length>0);
 for(const p of kids){
  assert(p.ld&&p.ld.kd!==1&&p.ld.keep===p.keep&&p.ld.nom===p.nom);
  assert(p.am===p.a&&AV[p.a].n.includes('_Child_')&&!p.ax&&!p.axm);
  assert(p.st>.65&&p.st<1.11);
  assert(p.c==='w1'||p.c==='ws');
  for(const w of [p.w,p.wm])assert(w[6]<4&&Math.floor(w[14]/16)===63&&w[3]>0&&w[3]<4);
 }
 // A child still in view prevents a switch for the entire family.
 const change=Function('AV','people','mobile',`
  let match=false,T=0;
  const DAY={m:null,w:null},MV={wet:false},WK={S:[],D:[]},LFD={cut:false},NP=people.length,STILL=[],SHOT_=false,mode='ride';
  ${crowd.slice(crowd.indexOf('function dressed('),crowd.indexOf('function mayChange('))}
  const mayChange=p=>!p.visible;
  ${crowd.slice(crowd.indexOf('function newDay('),crowd.indexOf('function crowdHead('))}
  return m=>{match=m;T+=.1;newDay(T)}
 `)(AV,pop,mobile);
 change(false);
 const kid=kids[0];
 kid.visible=true;
 for(let i=0;i<100;i++)change(true);
 assert.equal(kid.mf,false);assert.equal(kid.ld.mf,false);
 kid.visible=false;
 for(let i=0;i<100;i++)change(true);
 for(const p of kids){assert.equal(p.mf,true);assert.equal(p.ld.mf,true)}
 console.log(mobile?'phone':'desktop',kids.length,'children',Math.min(...kids.map(p=>p.st)),Math.max(...kids.map(p=>p.st)));
}
// A child left behind closes the gap without teleporting. Check a turn and the match-day wrap.
const walk=crowd.slice(crowd.indexOf('function walker('),crowd.indexOf('function standing('));
for(const hz of [30,60,120]){
 const advance=Function(`
 const MV={dt:1/${hz}},WK={o:[0]},PPL_GR={t:1},clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),
       walkClear=()=>{},walkDraw=()=>{},walkTurn=()=>{},walkWay=(p,d,dt)=>{p.n+=p.va*d*dt;if(p.mf&&p.n<157)p.n=788};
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
 console.log(hz,'fps, gap, turn and wrap ok');
}
