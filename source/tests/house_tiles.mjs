// Exercise corners shared by several roof triangles, including corners
// referred to from two squares. Check original order and both index sizes.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const THREE=Function(read('../../data/renderer.js')+';return WPRenderer')();
const file=read('../src/04b_far.js');
const houseTiles=Function('THREE',file.slice(file.indexOf('function houseTiles('),file.indexOf('const FARU=[]'))+
 ';return houseTiles')(THREE);
const V={a:new Float32Array(128*11),n:0},tiles=houseTiles(V),expected=new Map();
const number=(house,i,k)=>Math.fround(house*19+i*.287+(k%2?-1:1)*k*.181);
for(let house=0;house<990;house++){
 tiles.begin();
 assert.equal(V.n,0);
 if(house%30===1)continue;
 const n=house%9?76:121;
 for(let i=0;i<n;i++){
  for(let k=0;k<10;k++)V.a[V.n++]=number(house,i,k);
  V.a[V.n++]=i===1?0:i===2?-4097:4096
 }
 for(let i=2;i<n;i++){
  // Interleave squares. Corners 0, 1 and 2 have different home squares.
  const a=i%14===3?1:i%34===4?2:0;
  const key=V.a[a*11+10];
  if(!expected.has(key))expected.set(key,{index:[],at:new Map()});
  const {index,at}=expected.get(key);
  for(const v of [a,i-1,i]){
   const id=house*128+v;
   if(!at.has(id))at.set(id,at.size);
   index.push(at.get(id))
  }
  tiles.tri3(a,i-1,i)
 }
}
assert.deepEqual([...tiles.tiles.keys()],[...expected.keys()]);
let narrow=false,wide=false,corners=0;
for(const [key,t]of tiles.tiles){
 const {index,at}=expected.get(key),g=tiles.geometry(t),I=g.index.array;
 if(at.size>65535){assert(I instanceof Uint32Array);wide=true}
 else{assert(I instanceof Uint16Array);narrow=true}
 assert.equal(I.length,index.length);
 for(let i=0;i<I.length;i++)assert.equal(I[i],index[i]);
 for(const [id,i]of at){
  const h=Math.floor(id/128),v=id%128;
  let k=0;
  for(const a of ['position','normal','aW','aK']){
   const b=g.attributes[a];
   assert.equal(b.count,at.size);
   for(let j=0;j<b.itemSize;j++)assert.equal(b.array[i*b.itemSize+j],number(h,v,k++))
  }
  corners++
 }
}
assert(wide&&narrow);console.log('House tiles kept',corners,'distinct corners in exact order.');
