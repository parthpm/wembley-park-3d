// node source/tests/people_gestures.mjs
// Turn the same walking pair and put the listener on either side.
import fs from 'node:fs';
import assert from 'node:assert/strict';
const source=fs.readFileSync('source/src/17a_crowd.js','utf8');
function part(a,b){
 const i=source.indexOf(a),j=source.indexOf(b,i+1);
 assert(i>=0&&j>i,a);return source.slice(i,j)
}
const F=851;
const people=[],A={hg:{S:1},cl:{tx:{f0:418},i1:{f0:196}}};
const step=Function('people','A','F',[
 'let T;const PST={},PB={FK:F},AV=[A],HOLD={on:false},SUNNY={on:false},MV={wet:false},CROWD={shirt:new Set()};',
 "const mode='ride',cam={position:{x:20,z:20}},bk={on:false},clamp=(x,a,b)=>Math.min(b,Math.max(a,x));",
 part('const PR_=','\n'),
 part('function armAt(','/* From the height of a pair'),
 part('const eyeHeight=','/* --- how people share'),
 'return (p,t,dt,pr=0)=>{T=t;const k=p.c,yaw=p.yaw,project=true,d2=1024;let aL=0,aR=0;',
 'glance(p,p.gx,p.gn,yaw,dt,T,0,0);PST.L=PST.R=PST.W=0;arms(p,A,k,pr,dt,false);',
 part('  if(project){','  if(linked>0)'),
 '}return {L:ARMS[0],R:ARMS[1],w:PST.W,aL,aR}}'
].join('\n'))(people,A,F);
function pair(side,yaw){
 const p=people[0]={a:0,k:0,ls:2.384,fol:1,yaw,gx:0,gn:0,gy:0,hy:0,nd:0,c:'w2',
  eg:0,em:0,hW:0,hL:0,hR:0,cv:0,tip:0,re:0};
 people[1]={...p,ld:p,fol:0,sd:1,ls:14.6,gx:-side*Math.sin(yaw)*.82,gn:side*Math.cos(yaw)*.82};
 return p
}
for(const hz of [30,60,120])for(const yaw of [0,1.57,-2.4]){
 let reference;
 for(const s of [-1,1]){
  const p=pair(s,yaw);
  let active=0,settled=0,speaking=0,lo=1,hi=-1,turns=0,last=false,t=0;
  for(let j=0;j<42*hz;j++){
   const {L,R,w,aL,aR}=step(p,j/hz,1/hz);
   if(p.chat<0){assert(p.eg<0);speaking++}
   const gesture=L===F+7||R===F+7;
   if(gesture){
    assert(p.chat<0);assert.equal(s>0?L:R,F+7);assert.equal(s>0?R:L,0);
    active++;t=j/hz;if(!last)turns++
   }
   if(w===1){
    settled++;
    assert.equal(s>0?aR:aL,0);
    const v=s>0?aL:aR;lo=Math.min(lo,v);hi=Math.max(hi,v)
   }
   last=gesture
  }
  assert(settled>.45*active&&turns>=3&&active>.48*speaking&&active<.88*speaking&&hi-lo>.11);
  if(reference)assert.deepEqual([active,speaking,turns],reference);
  reference=[active,speaking,turns];
  // At a time when the hand would rise, a grip or a reaction takes priority.
  for(const [pr,props] of [[-1],[2],[4],[8],[32],[64],[0,{sit:1}],[0,{cv:.4}],
    [0,{bug:1}],[0,{rk:1}],[0,{handPair:{child:{kd:1}}}]]){
   const {L,R}=step(Object.assign(pair(s,yaw),props),t,1/hz,pr);
   assert(L!==F+7&&R!==F+7)
  }
 }
 if(!yaw)console.log({hz,eachSide:reference})
}
