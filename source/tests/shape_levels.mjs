// node source/tests/shape_levels.mjs
// Exercise the same standalone function and message body as the worker.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const src=readFileSync(new URL('../src/01f_fewer_corners.js',import.meta.url),'utf8');
const body=src.slice(src.indexOf('const thinLists='),src.indexOf('if(THIN.on)'));
const scratch=[];
class Storage extends ArrayBuffer {
 constructor(bytes){super(bytes);scratch.push(this)}
}
const thin=Function('ArrayBuffer',body+';return thinLists')(Storage);
const checkReleased=a=>{if(ArrayBuffer.prototype.transfer)assert.equal(a.byteLength,0)};
const distances=[1,2,3];
const args=(X,I=null)=>[X,I,null,null,100,distances,.0625,1,false];
for(const a of [
 args(new Float32Array()),args(new Float32Array(3*149)),
 args(new Float32Array(3*300),new Uint16Array()),
 [new Float32Array(3*300),null,null,null,.01,distances,.0625,1],
 [new Float32Array(3*300),null,null,null,10,[],.0625,1]
])assert.deepEqual(thin(...a),[]);
assert.equal(scratch.length,0);

// A and D are endpoints. B and E lie between them, equally close to
// their centroid. E appears first, but B has the smaller vertex number.
// Keep opposite windings and discard repeated cyclic rotations.
function indexed(n,repeats=0,loseArea=false){
 const X=new Float32Array(n*3),I=[],out=[],T=n<65536?Uint16Array:Uint32Array;
 for(let i=0;i<24;i++){
  const a=n-120+i*5,b=a+1,c=a+2,d=a+3,e=a+4,x=i*4;
  X.set([x,0,0, x+1.125,0,0, x+1,1,0, x+2,0,0, x+1.126953125,0,0],a*3);
  I.push(d,a,c, a,d,c, a,e,d, b,d,a, d,e,b);
  for(let j=0;j<repeats;j++)I.push(a,b,d);
  if(loseArea)I.push(a,c,d);
  out.push(a,c,d, a,d,c, a,b,d)
 }
 return [args(X,T.from(I)),loseArea?[]:[[1,T.from(out)]]]
}
function plain(tiles){
 const X=new Float32Array(tiles*18),T=tiles*6<65536?Uint16Array:Uint32Array,out=[];
 for(let i=0;i<tiles;i++){
  const x=4*i;
  X.set([x,0,0, x+1,0,0, x,1,0, x,0,0, x,0,0, x,0,0],i*18);
  out.push(i*6,i*6+1,i*6+2)
 }
 return [args(X),[[1,T.from(out)]]]
}

// Exactly 40 of 50 faces meet the 80% budget. The remaining source
// triangles are all at the origin and have no area.
function budget(k){
 const X=new Float32Array(450);
 for(let i=0;i<k;i++){
  const x=i*4;X.set([x,0,0, x+1,0,0, x,1,0],i*9)
 }
 return [args(X),k===40?[[1,Uint16Array.from({length:120},(_,i)=>i)]]:[]]
}
// At a later distance B joins A, removing the collinear face. Both
// lists must survive further use of the triangle workspace.
const [multi,levels]=indexed(120),far=[];
for(let i=0;i<24;i++){
 const a=i*5,b=a+1,c=a+2,d=a+3,e=a+4;
 multi[0][b*3]-=1;multi[0][e*3]-=1;
 far.push(b,c,d,b,d,c)
}
multi[5]=[1,2,4];levels.push([4,Uint16Array.from(far)]);
const cases=[[multi,levels],[args(new Float32Array(3*150)),[[1,new Uint16Array()]]],
 indexed(120),indexed(120,128),indexed(120,0,true),
 indexed(65535),indexed(65536),indexed(65537),indexed(318267),
 plain(64),plain(10923),budget(40),budget(41)];
const lamps=indexed(120)[0];
lamps[2]=new Float32Array(lamps[0].length);
lamps[3]=new Float32Array(120).fill(3);
lamps[5]=[1,2];lamps[8]=true;
cases.push([lamps,[]]); // At close range each lamp vertex has its own cell.
for(const [a,want] of cases){
 const copy=structuredClone(a),got=thin(...a);
 assert.deepEqual(got,want);
 assert.deepEqual(a,copy);
 checkReleased(scratch.at(-1));
 for(const [,indices] of got)assert.equal(indices.byteLength,indices.buffer.byteLength)
}
assert.equal(scratch.length,cases.length);

// Run the actual worker message code repeatedly. Detaching the inputs
// and workspace must leave all previously returned levels intact.
const blob=src.slice(src.indexOf("['const f='+thinLists+"),src.indexOf("],{type:'text/javascript'}")+1);
const code=Function('thinLists','return '+blob)(thin).join('');
const received=[];
const run=Function('ArrayBuffer','postMessage','let onmessage;'+code+';return onmessage')(
 Storage,([id,levels],buffers)=>{
  assert.equal(id,received.length);
  assert.deepEqual(buffers,levels.map(([,I])=>I.buffer));
  received.push(structuredClone(levels,{transfer:buffers}))
 });
for(let i=0;i<3*cases.length;i++){
 const [job]=cases[i%cases.length],a=structuredClone(job);
 run({data:[i,a]});
 for(const x of a)if(x?.buffer)checkReleased(x.buffer);
 checkReleased(scratch.at(-1))
}
assert.equal(received.length,3*cases.length);
for(let i=0;i<received.length;i++)assert.deepEqual(received[i],cases[i%cases.length][1]);
console.log('Shape levels preserve winding, corner ties, area, lamps and index width across worker jobs.');
