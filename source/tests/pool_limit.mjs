// A pile of visible cells must fit even if the camera is between
// streets, at a radius boundary, or looking straight down from above.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const src=readFileSync(new URL('../src/18b_tiles.js',import.meta.url),'utf8');
const limit=Function(src.slice(src.indexOf('function poolLimit('),src.indexOf('function pool(m,'))+';return poolLimit')();
let seed=97,samples=0,reduced=0;
const rnd=()=>(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
for(let trial=0;trial<12;trial++){
 const cells=[];
 for(let i=0;i<400;i++){
  const x=(rnd()-.5)*6200,z=(rnd()-.5)*6500;
  cells.push({x,z,r:10+130*rnd(),n:1+Math.floor(rnd()*65)})
 }
 const n=cells.reduce((a,c)=>a+c.n,0);
 assert.equal(limit(cells,0,n),n);
 for(const d of [40,350,900,4000]){
  const cap=limit(cells,d,n);if(cap<n)reduced++;
  for(const origin of cells)for(const mode of [0,1]){
   const x=origin.x+(mode?origin.r+d:0),z=origin.z;
   let count=0;
   for(const c of cells){
    if((x-c.x)**2+(z-c.z)**2<=(d+c.r)**2)count+=c.n
   }
   assert(count<=cap&&cap<=n);
   samples++
  }
 }
}
assert(reduced>=24);
console.log(samples,'pool capacities cover all cells in range.');
