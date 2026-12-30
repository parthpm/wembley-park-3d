// Exercise the actual far-object generator, cell copies, shop clearance
// and unpacked route-survey data, including coincident red paint values
// and positions that round across a boundary at GPU precision.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const src=f=>read('../src/'+f+'.js');
const THREE=Function(read('../../data/renderer.js')+';return WPRenderer')();
const tiles=src('18b_tiles'),far=src('04b_far'),life=src('18c_far_life'),clear=src('18d_shop_clear');
const n=12421,cell=120,scene=new THREE.Scene();
const {list,put,mk,POOLS,poolFlat,poolFill,remove}=Function('THREE','scene','capacityOf',`
 const Q=new URLSearchParams('notile');
 ${tiles}
 ${far.slice(far.indexOf('const nums='),far.indexOf('const FARU='))}
 ${life.slice(life.indexOf(' const list='),life.indexOf(' const box='))}
 const remove=(G,k_)=>{
  let c_=0;
  ${clear.slice(clear.indexOf(' for(const p of POOLS)'),clear.indexOf(' if(window.SHOPDBG)'))}
  return c_
 };
 return {list,put,mk,POOLS,poolFlat,poolFill,remove}
`)(THREE,scene,()=>n);
const L=list(cell),cells=new Map(),front=new Set();
const keyOf=(x,n)=>Math.floor(x/8)*4096+Math.floor(n/8),address=(x,z)=>keyOf(x,-z);
for(let i=0;i<n;i++){
 const x=Math.sin(i)*610,z=i%4?Math.cos(i)*530:120-1e-9,y=3+Math.sin(i/5),a=i*.007;
 const c={r:.7,g:i%17*.015,b:i%3*.13};
 const sx=2.3+i%4,sy=.08+i%7,sz=i%5+.14,tilt=i%11?.0:-.08;
 put(L,x,y,-z,a,sx,sy,sz,c,tilt);
 const key=[Math.floor(x/cell),Math.floor(z/cell)].join(',');
 if(!cells.has(key))cells.set(key,[]);
 const q=Math.cos(a),s=Math.sin(a),M=Float32Array.of(q*sx,tilt*sx,-s*sx,0,0,sy,0,0,s*sz,0,q*sz,0,x,y,z,1);
 cells.get(key).push([M,Float32Array.of(c.r,c.g,c.b)]);
 if(i%79===4)front.add(address(M[12],M[14]))
}
await mk(new THREE.BoxGeometry(),new THREE.MeshStandardMaterial(),L,700);
const p=POOLS[0],all=[...cells.values()].flat(),{pose,colours,tint}=p.packed;
const packed=pose.byteLength+colours.byteLength+tint.byteLength;
assert(packed<n*38);
assert.equal(p.cells.length,cells.size);
let removed=0;
for(const [M]of all)if(front.has(address(M[12],M[14]))){
 removed++;M.fill(0,0,11);M[13]=-50
}
assert(removed>0&&removed<n);assert.equal(remove(front,keyOf),removed);
poolFlat(p);
let count=0,groups=0;
for(let j=0;j<p.cells.length;j++)if(j%5!==1){
 p.vis[groups++]=j;p.vis[groups++]=0;count+=p.cells[j].n
}
poolFill(p,p.near,0,groups);
assert.equal(p.near.count,count);
assert(p.packed);
const check=(A,B,idx,[M,C])=>{
 for(let k=0;k<16;k++)assert.equal(A[idx*16+k],M[k]);
 for(let k=0;k<3;k++)assert.equal(B[idx*3+k],C[k])
};
let i=0;
for(let j=0;j<groups;j+=2){
 const c=p.cells[p.vis[j]];
 for(let k=0;k<c.n;k++)check(p.near.instanceMatrix.array,p.near.instanceColor.array,i++,all[c.st+k])
}
const A=p.M,B=p.Cc;
assert.equal(A.length,n*16);assert.equal(B.length,n*3);
for(let i=0;i<n;i++)check(A,B,i,all[i]);
console.log(n,'poses and colours reproduced exactly in',packed,'bytes,',removed,'shopfronts cleared.');
