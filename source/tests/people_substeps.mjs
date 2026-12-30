// node source/tests/people_substeps.mjs
// With a retained batch, even an intermediate step has to write a pose.
// Without one, verify the same phase, gestures, arm link and fade counts.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const src=readFileSync(new URL('../src/17a_crowd.js',import.meta.url),'utf8');
const part=(a,b)=>{
 const i=src.indexOf(a),j=src.indexOf(b,i+1);
 assert(i>=0&&j>i,a);
 return src.slice(i,j)
};
const trial=Function('retain',`
 const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
 const ROAD_TIME={intermediate:true},VF={on:retain},HOLD={on:false},PPL_GR={dt:1/30,t:1};
 const LFD={cut:false,t:.15},LODR={r:6,m:16,f:1,b:900,c:2200,h0:4,h1:9,vx:0,vn:1};
 const PHONE=false,KEPT={on:false},MV={cx:0,cz:0},mode='ride',camSees=()=>true;
 const PST={},PB={FK:100},HOOD_CUT=new Set(),PR_={PACK:1,SCARF:16},ARMK=new Set(['w1','w2']);
 const M={instanceMatrix:{count:42}},AV=[{a:0,cl:{w1:{f0:0,n:9},w2:{f0:9,n:9}},
  fine:true,mid:true,M:[M,M],ct:[0,0],hg:{S:1},bp:new Float32Array(1024),bs:new Float32Array(100)}];
 const w=[1,1,1,0,0,0,0,.1,0,0];
 let T=1,links=0,gestures=0,weights=0,measure=0,angles=0;
 const sway=p=>{p.cw+=.005;weights++};
 const arms=p=>{p.em+=.05;gestures++};
 const JOIN={arm:p=>{p.handPair.w+=.03;links++;return 1}};
 const armAt=()=>{angles++;return .05};
 const soleGrade=()=>{measure++;PST.grade=.25};
 const shoulderGear=()=>0;
 const rows=[],states=[];
 function emit(A,av,l,fd){rows.push([av,l,fd,PZ.a,PZ.b,PZ.f])}
 ${part('class PERSON{','/* What hangs')}
 ${part('const PZ=','// where an ankle')}
 ${part('function put(av,x,y,n,yaw,sc,k,ph,w,d2','// Both dog models')}
 const p=PSN({lv:-1,handPair:{w:0},bug:1,k:0,pz:-1,tip:0,cv:0,tt:1,hy:0});
 for(let i=0;i<60;i++){
  T+=PPL_GR.dt;PPL_GR.t++;
  const d2=[25,100,400,1600,100][i/12|0];
  put(0,0,0,500,0,1,i<28?'w1':'w2',i/18,w,d2,0,0,p);
  states.push([p.cw,p.em,p.handPair.w,p.lv,p.lo_,p.lf,p.ck,p.tt,p.fo,p.fl,p.foot0])
 }
 return {rows,states,links,gestures,weights,measure,angles}
`);
const {angles,measure,...visible}=trial(1);
const {angles:unused,measure:slopes,...intermediate}=trial(0);
assert(angles>0&&measure>0);
assert.equal(unused,0);assert.equal(slopes,0);
assert.deepEqual(intermediate,visible);
assert(visible.rows.length>60&&visible.links>0&&visible.gestures===60&&visible.weights>0);
console.log('60 steps matched, including',visible.rows.length,'pose rows and',visible.links,'hand links.');
