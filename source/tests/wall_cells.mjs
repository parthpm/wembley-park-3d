// Use the entire bundled building survey to check the broad phase at
// cell corners, across doors and along the fronts. The reference looks
// at all nine bins, including duplicate segments in overlapping bins.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const file=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const NAV=file('../src/20_navigation.js'),cells=file('../src/19z_wall_cells.js');
const part=(a,b)=>{const i=NAV.indexOf(a),j=NAV.indexOf(b,i);assert.ok(i>=0&&j>i);return NAV.slice(i,j)};
const data={};Function('window',file('../../data/data.js'))(data);
const D=data.WEMBLEY;
const AsyncFunction=(async()=>{}).constructor;
await new AsyncFunction('D',file('../src/00a_town.js'))(D);
const BGR=new Map(),pts=p=>{
 const v=[];for(let i=0;i<p.length;i+=2)v.push({x:p[i],y:p[i+1]});return v
};
const ptsKey=p=>Math.floor(p[0]/20)*5000+Math.floor(p[1]/20);
let reused=0,checked=0;
for(const b of D.B){
 const k=ptsKey(b.p),group=BGR.get(k)||[];
 group.push([b,pts(b.p)]);BGR.set(k,group)
}
const {WSEG,wkey,wallRing,wallCells,push,reference}=Function('D','BGR','pts','POD','decks','SIDES',
 cells+part('const WSEG=','// how deep a circle')+`
 const nearbyWalls=wallCells(WSEG,wkey),hyp2=(x,n)=>Math.sqrt(x*x+n*n);
 function inRing(p,x,n){let c=false;
  for(let i=0,j=p.length-1;i<p.length;j=i++){
   const a=p[i],b=p[j];
   if((a.y>n)!=(b.y>n)&&x<(b.x-a.x)*(n-a.y)/(b.y-a.y)+a.x)c=!c
  }
  return c
 }
 function frontOf(w){w[12]=w[9]%5===2?new Float32Array(Math.ceil(4*w[4])).fill(.45):null;w[13]=2}
 `+part('const STR=146','/* b.foot:')+
 // Reuse the exact response calculation with the old nine unfiltered
 // bins so an order change at a corner cannot hide behind a total.
 'const reference=(()=>{const nearbyWalls=(i,j)=>{const out=[];'+
 'for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)'+
 'for(const w of WSEG.get(wkey(i+a,j+b))||[])out.push(w);return out};'+
 part('const STR=146','/* b.foot:')+
 'return wallPush})();return {WSEG,wkey,wallRing,wallCells,push:wallPush,reference}' )(D,BGR,pts,9,
 [{s:true,o:pts([-1,0,0,0,0,5,-1,5]),y:(x,n)=>n/2}],[[4,0,5,15,-1,2]]);
for(const b of D.B){
 const p=wallRing(b,b.p);
 if(BGR.get(ptsKey(b.p)).some(([o,q])=>o===b&&p===q))reused++;
 const q=b.p.slice();q[q.length-1]-=.01;
 assert.notEqual(wallRing(b,q),p)
}
assert.equal(reused,D.B.length);
const select=wallCells(WSEG,wkey);
function near(i,j){
 const walls=new Set();
 for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)
  for(const w of WSEG.get(wkey(i+a,j+b))||[])walls.add(w);
 return [...walls]
}
const relevant=(w,x,n,r)=>{
 const u=x-w[0],v=n-w[1],a=u*w[2]+v*w[3],b=u*w[5]+v*w[6];
 return b<r+.9&&b>=-1.6&&a>=-r-.9&&a<=w[4]+r+.9
};
let n=0,pass=0;
let responses=0;
for(const k of WSEG.keys()){
 const i=Math.floor(k/4000)-400,j=k%4000-400;
 const all=near(i,j);
 for(const r of [.26,1,1.01]){
  const set=select(i,j,r);
  assert.equal(set,select(i,j,r));
  let h=-1;for(const w of set){const s=all.indexOf(w);assert.ok(s>h);h=s}
  if(r>1)assert.equal(set.length,all.length);
  for(const [a,b] of [[0,0],[.00001,5.99999],[5.99999,.00001],[5.99999,5.99999],[2,3]]){
   const x=i*6+a,y=j*6+b;
   for(const w of all)if(relevant(w,x,y,r)){assert.ok(set.includes(w));checked++}
  }
  n+=all.length;pass+=set.length
 }
 const x=6*i+2.1,y=6*j+2.5;
 for(let h=0;h<32;h++){
  const a=x+Math.sin(h)*.51,b=y+Math.cos(h)*.51;
  const actual=push(a,b,.32,1,false),expected=reference(a,b,.32,1,false);
  assert.equal(!actual,!expected);
  if(expected){
   for(let j=0;j<3;j++)assert.equal(actual[j],expected[j])
  }
  responses++
 }
}
assert(checked>10000&&pass<n*.85);
console.log({buildings:reused,cells:WSEG.size,checked,passed:pass,full:n,responses});
