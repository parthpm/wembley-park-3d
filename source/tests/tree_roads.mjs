// A road can move a tree into a neighbouring cell and into another
// road. Compare the coordinates, rejection and final ground query
// with a pass over the survey in its original order.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const D=Function('window',read('../../data/data.js')+';return window.WEMBLEY')({});
await Function('D','return (async()=>{'+read('../src/00a_town.js')+'})()')(D);
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
const src=read('../src/14_trees.js');
const make=Function('clamp','roadD',src.slice(src.indexOf('function treeRoads('),src.indexOf('{const NO=mobile?'))+';return treeRoads');
function reference(lines,roadD){
 const roads=[];
 for(const {p,c,w} of lines){
  if(!['primary','secondary','tertiary','unclassified','residential','primary_link','tertiary_link'].includes(c))continue;
  const xs=[],ns=[];
  for(let i=0;i<p.length;i+=2){xs.push(p[i]);ns.push(p[i+1])}
  const r=w/2+1;
  roads.push({p,r:w/2+.95,x0:Math.min(...xs)-r,x1:Math.max(...xs)+r,n0:Math.min(...ns)-r,n1:Math.max(...ns)+r})
 }
 return t=>{
  for(let pass=0;pass<3;pass++)for(const {p,r,x0,x1,n0,n1} of roads){
   if(t[0]<x0||t[0]>x1||t[1]<n0||t[1]>n1)continue;
   for(let k=2;k<p.length;k+=2){
    const dx=p[k]-p[k-2],dn=p[k+1]-p[k-1];
    const x=t[0]-p[k-2],n=t[1]-p[k-1];
    const u=clamp((x*dx+n*dn)/(dx*dx+dn*dn||1),0,1);
    const a=x-dx*u,b=n-dn*u,d=Math.hypot(a,b);
    if(d<r){
     if(d<.05)return false;
     t[0]+=a/d*(r-d+.02);t[1]+=b/d*(r-d+.02)
    }
   }
  }
  return roadD(t[0],t[1])>=0
 }
}
let count=0,moved=0,rejected=0,crossed=0;
function sample(lines){
 const calls=[[],[]],tap=i=>(x,n)=>{calls[i].push(x,n);return x-n};
 const full=reference(lines,tap(0)),fast=make(clamp,tap(1))(lines);
 return (x,n,h)=>{
  const a=[x,n,h],b=a.slice();
  assert.equal(fast(b),full(a));assert.deepEqual(b,a);
  if(a[0]!==x||a[1]!==n)moved++;
  if(Math.floor(a[0]/32)!==Math.floor(x/32)||Math.floor(a[1]/32)!==Math.floor(n/32))crossed++;
  if(!calls[1].length)rejected++;
  assert.deepEqual(calls[1],calls[0]);calls[0].length=calls[1].length=0;
  count++
 }
}
const town=sample(D.lines);
for(let i=0;i<D.T.length;i+=3)town(D.T[i],D.T[i+1],D.T[i+2]);
for(const sign of [-1,1]){
 const p=x=>[x*sign,-96,x*sign,0,x*sign,0,x*sign,96];
 const turn=sample([
  {c:'tertiary',w:6,p:p(38)},{c:'primary',w:14,p:p(30)},
  {c:'residential',w:8,p:p(37)},{c:'path',w:60,p:p(41)},
  {c:'primary_link',w:8,p:[-64,-1,64,-1,64,64]}
 ]);
 for(const x of [30,30.01,30.06,31,31.999999,32,32.000001,38,40]){
  for(const n of [0,1,30,32,64,94,96,96.01])turn(x*sign,n,10)
 }
}
assert(count>1000&&moved>10&&crossed>5&&rejected>5);
console.log(count,'tree positions matched,',moved,'moved,',crossed,'crossed cells,',rejected,'rejected before ground sampling');
