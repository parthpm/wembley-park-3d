// The town's local plane should have the same attributes as the Three
// transforms. Check its four index lists independently by splitting in
// breadth-first order, with one error value per shared survey point.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const part=(s,a,b)=>{
 const i=s.indexOf(a),j=s.indexOf(b,i);
 assert(i>=0&&j>i,'need '+a+' to '+b);return s.slice(i,j)
};
const THREE=Function(read('../../data/renderer.js')+';return WPRenderer')();
const make=Function('TR','th','THREE','PHONE',`
 const CUT={off:true},Q=new URLSearchParams();
 ${part(read('../src/00b_stage.js'),'class Grow','\n\n')}
 ${part(read('../src/03_textures_ground.js'),'function terrainSheet','{ // terrain mesh')}
 return {terrainSurface,groundTiles,GTILE}
`);
const nx=86,nz=69,TR={nx,nz,s:4,x0:-52,n0:163};
let checks=0;
for(const PHONE of [null,{fine:[60,140,280],bump:[1,7,21],over:1.25}]){
 const th=Int16Array.from({length:nx*nz},(_,k)=>{
  const i=k%nx,j=k/nx|0;
  return i<16?302:Math.round(87*Math.sin(i*.7)+105*Math.cos(j*.42)+i*.25)
 });
 const {terrainSurface,groundTiles,GTILE}=make(TR,th,THREE,PHONE);
 const g=terrainSurface(TR,th),w=(nx-1)*TR.s,h=(nz-1)*TR.s;
 const plane=new THREE.PlaneGeometry(w,h,nx-1,nz-1);
 plane.rotateX(-Math.PI/2);plane.translate(TR.x0+w/2,0,h/2-TR.n0);
 for(let k=0;k<th.length;k++)plane.attributes.position.setY(k,th[k]/100);
 plane.computeVertexNormals();
 for(const k of ['normal','position','uv'])assert.deepEqual(g.attributes[k].array,plane.attributes[k].array,k);
 assert.deepEqual(g.index.array,plane.index.array);
 const hole=(i,j)=>i===27&&j>10&&j<24||i>=48&&i<64&&j>=32&&j<48;
 const I=g.index.array;
 let n=0;
 for(let k=0;k<I.length;k+=6){
  const a=I[k];
  if(!hole(a%nx,a/nx|0))for(let r=0;r<6;r++)I[n++]=I[k+r]
 }
 g.setIndex(new THREE.BufferAttribute(I.subarray(0,n),1));
 groundTiles(g,GTILE.fine);
 assert.equal(g.drawRange.count,n);
 const {T}=g.userData.lod;
 let t=0;
 for(let y=0;y<nz-1;y+=16)for(let x=0;x<nx-1;x+=16){
  const endX=Math.min(nx-1,x+16),endY=Math.min(nz-1,y+16),detailed=[];
  for(let j=y;j<endY;j++)for(let i=x;i<endX;i++)if(!hole(i,j)){
   const a=j*nx+i,b=a+nx;detailed.push(a,b,a+1,b,b+1,a+1)
  }
  if(!detailed.length)continue;
  const tile=T[t++],test=(l,want)=>{
   const [start,len]=tile.r[l];
   assert.deepEqual(g.index.array.subarray(start,start+len),new Uint32Array(want));
   checks++
  };
  test(0,detailed);
  if(detailed.length<16*16*6){
   for(let l=1;l<4;l++)test(l,detailed);
   continue
  }
  const p=y*nx+x,q=p+16*(nx+1),tree=[[p,q,p+16],[q,p,p+16*nx]];
  // Two roots and 512 leaves give 510 internal nodes.
  for(let k=0;k<510;k++){
   const [a,b,c]=tree[k],m=(a+b)/2;
   tree.push([c,a,m],[b,c,m])
  }
  const error=new Map();
  for(let k=509;k>=0;k--){
   const [a,b,c]=tree[k],m=(a+b)/2,dx=m%nx-x,dy=(m/nx|0)-y;
   const z=(th[a]+th[b])/2-th[m];
   error.set(m,!dx||dx===16||!dy||dy===16?1e6:Math.max(error.get(m)||0,
    z*GTILE.over,-z,k<254?error.get((a+c)/2):0,k<254?error.get((b+c)/2):0))
  }
  for(let l=1;l<4;l++){
   const want=[],visit=k=>{
    const [a,b,c]=tree[k];
    if(k<510&&error.get((a+b)/2)>GTILE.bump[l-1]){
     visit(k*2+2);visit(k*2+3)
    }else want.push(a,b,c)
   };
   visit(0);visit(1);test(l,want)
  }
 }
 assert.equal(T.length,t)
}
console.log('Local plane attributes and',checks,'terrain index ranges match.');
