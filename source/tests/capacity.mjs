// Compare the exact number of instances needed by every kind of street
// geometry with the old all-pairs search. Times cover just this calculation.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const capacityOf=Function(readFileSync(new URL('../src/18b_z_capacity.js',import.meta.url),'utf8')+';return capacityOf')();
function allPairs(cells,size,reach){
 let cap=0;const r2=(reach+size*2.2)**2;
 for(const a of cells){
  let n=0;
  for(const b of cells)if((a.x-b.x)**2+(a.z-b.z)**2<r2)n+=b.n;
  cap=Math.max(cap,n)
 }
 return cap
}
let prng=42;
const random=()=>((prng=Math.imul(prng,1664525)+1013904223>>>0)/2**32);
const profiles=[[150,700],[120,340],[150,480],[120,640],[150,520],[120,220],[150,300]];
let n=0;
function city(size,fill){
 const cells=[];
 for(let x=-3000;x<=3000;x+=size)for(let z=-3000;z<=3000;z+=size){
  if(random()<fill)cells.push({x:x+size*.5,z:z+size*.5,n:1+Math.floor(200*random())})
 }
 return cells
}
for(const [size,reach] of profiles)for(const f of [0,.005,.15,.41,1]){
 const cells=city(size,f);
 assert.equal(capacityOf(cells,size,reach),allPairs(cells,size,reach));
 n++
}
console.log('Matched all pairs in',n,'district fixtures');
if(process.env.TIMING){
 const district=profiles.slice(0,5).map(([size,r])=>[city(size,.73),size,r]);
 for(const fn of [allPairs,capacityOf]){
  const ms=[];
  for(let k=0;k<12;k++){
   const start=performance.now();
   for(const [cells,size,r] of district)fn(cells,size,r);
   ms.push(performance.now()-start)
  }
  console.log(fn.name,'median ms',ms.sort((a,b)=>a-b)[6].toFixed(3))
 }
}
