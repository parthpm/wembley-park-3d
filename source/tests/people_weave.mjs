// node source/tests/people_weave.mjs
// Exercise the actual contact grid, including a walker who has moved since
// insertion. The closest approach determines the side chosen for passing.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=readFileSync(new URL('../src/17a_crowd.js',import.meta.url),'utf8');
const part=(a,b)=>{
 const i=src.indexOf(a),j=src.indexOf(b,i+1);
 assert(i>=0&&j>i,a);
 return src.slice(i,j)
};
const {PSN,grid,gput,weave,AV_,WV}=Function(`
 const PPL_GR={t:0,n:0,H:new Int32Array(16384),N:new Int32Array(9000),P:[],rode:true};
 const gcell=(x,n)=>((x>>1)&127)|(((n>>1)&127)<<7),clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
 const BUGO={},BKO={},bk={on:false},BW={mv:true},FX={},CYC={near:[]},mode='ride',LENS={T:-100};
 ${part('class PERSON{','/* What hangs')}
 ${part('const spaceReach=','/* nearest person')}
 ${part('const AV_=','/* Room round the eye')}
 ${part('const ownWay=','/* A bike that stands')}
 return {PSN,grid:PPL_GR,gput,weave,AV_,WV}
`)();

const zero=PSN({});
for(const k of 'sinceWeave vt asd nT nX nN gT gQ bT bH esc nq2'.split(' ')){
 assert.equal(zero[k],0);
 assert.equal(PSN({[k]:.375})[k],.375)
}
const close=(x,y)=>assert(Math.abs(x-y)<1e-11,x+' vs '+y);
const predict=(others,angle=0)=>{
 grid.t++;grid.n=0;grid.H.fill(-1);
 const c=Math.cos(angle),s=Math.sin(angle);
 const p=PSN({gx:0,gn:0,gy:0,vx:c,vn:s,v:1,ls:1,d0:2600,mf:true});
 gput(p);
 for(const {follower,after,...o} of others){
  const q=PSN({gx:2*c-.4*s,gn:2*s+.4*c,gy:0,vx:-c,vn:-s,v:1,ls:2,...o,ld:follower?p:null});
  gput(q);
  if(after)Object.assign(q,after)
 }
 weave(p,c,s,10,2);
 return {t:WV.t,l:WV.l,r:WV.r,w:AV_.w,s:AV_.s}
};
for(let i=0;i<64;i++){
 const q=predict([{}],i*Math.PI/32);
 close(q.t,1);close(q.r,.62);close(q.l,.4);close(q.w,-.27);close(q.s,1)
}
// A companion and someone on another floor can never be in the way.
assert.equal(predict([{follower:true},{gy:1.56}]).t,9);
assert.equal(predict([{gx:4.8}]).t,9); // beyond the prediction interval
assert.equal(predict([{gx:-.26}]).t,9);
// Equal times of arrival. The most recent entry in the same cell wins.
assert.equal(predict([{gn:.4},{gn:-.4}]).l,-.4);
assert.equal(predict([{gn:-.4},{gn:.4}]).l,.4);
// An earlier walker has already taken a step. Read both its new position
// and its new velocity, including when a different cell now contains it.
close(predict([{after:{gx:1.2,vx:-.5}}]).t,.8);
close(predict([{gx:.8,gn:.1,vx:0,k:1}]).s,.45);
close(predict([{sit:1,yaw:Math.PI}]).t,2-.55);
close(predict([{mo:1,cx:1,cn:.15,kr:.5}]).r,1.12);
close(predict([{bug:1,yaw:Math.PI}]).t,(2-.74)/2);
// Side by side and walking at the same speed. The one ahead speeds up
// a little, even when the other is behind the collision cone.
close(predict([{gx:-.6,gn:1,vx:1}]).s,1+.95*.15);
close(predict([{gx:-.6,gn:1,vx:1,halt:true}]).s,1);
console.log('Passing, following and live neighbour order passed across 64 headings.');
