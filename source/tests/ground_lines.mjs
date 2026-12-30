// Compare all surveyed 12 m neighbourhoods with the original set-based
// route. Both the order and the values matter at tied distances.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=f=>readFileSync(new URL('../src/'+f+'.js',import.meta.url),'utf8');
const part=(s,a,b)=>{
 const i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i,a);return s.slice(i,j)
};
const D=Function('window',read('../../data/data')+';return window.WEMBLEY')({});
await new Function('D','return (async()=>{'+read('00a_town')+'})()')(D);
Function('D',read('01a_streets').split('const RDM=')[0])(D);
const lerp=(a,b,t)=>a+(b-a)*t;
const code=part(read('02b_places_ground'),' LNG=(()=>',' lineGap=');
const build=Function('D','lerp','const '+code+'test={LNG,lineNear};return test');
const {lineNear,LNG}=build(D,lerp);
const reference=(a,c)=>{
 const edges=new Set(),roads=[],paths=[];
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
  for(const line of LNG.get((a+i)*5000+c+j)||[])edges.add(line)
 }
 for(const e of edges){
  const dx=e[2]-e[0],dn=e[3]-e[1],path=/^(foot|path|cycle|ped|steps)/.test(e[5]);
  (path?paths:roads).push(e[0],e[1],dx,dn,dx*dx+dn*dn||1,e[4],path?1:e[5]==='service'?2:0)
 }
 const v=new Float64Array([...roads,...paths]);v.cars=roads.length;
 return v
};
const {x0,n0,s,nx,nz}=D.ter;
let cells=0,segments=0;
for(let a=Math.floor(x0/12)-1;a<=Math.floor((x0+(nx-1)*s)/12)+1;a++){
 for(let c=Math.floor(n0/12)+1;c>=Math.floor((n0-(nz-1)*s)/12)-1;c--){
  const v=lineNear(a,c),r=reference(a,c);
  assert.equal(v,lineNear(a,c));assert.equal(v.length,r.length);
  assert.equal(v.cars,r.cars);
  assert(Buffer.from(v.buffer).equals(Buffer.from(r.buffer)));
  cells++;segments+=r.length/7
 }
}
assert(cells>17000&&segments>30000);
console.log(cells+' neighbourhoods and '+segments+' road and path entries match byte for byte.');
