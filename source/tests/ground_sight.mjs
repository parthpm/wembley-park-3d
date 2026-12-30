// Check the projected terrain bounds against segment/triangle intersections
// on the actual four index lists. Vary the detail distance and leave both
// missing survey cells and a painted opening in the surface.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=file=>readFileSync(new URL(file,import.meta.url),'utf8');
const THREE=Function(read('../../data/renderer.js')+';return WPRenderer')();
const ground=read('../src/03_textures_ground.js'),stage=read('../src/00b_stage.js');
const make=Function('THREE','TR','th','PHONE',`
 const CUT={},Q=new URLSearchParams();
 ${stage.slice(stage.indexOf('class Grow'),stage.indexOf('\n\n',stage.indexOf('class Grow')))}
 ${read('../src/01e_panels.js')}
 ${ground.slice(ground.indexOf('function terrainSheet'),ground.indexOf('{ // terrain mesh'))}
 return {CUT,groundTiles,terrainSheet,streetPanels,GTILE,groundSight}
`);
const TR={nx:148,nz:149,s:4,x0:-281,n0:295}, {nx,nz,s,x0,n0}=TR;
const th=new Int16Array(nx*nz),ww=(nx-1)*s,hh=(nz-1)*s;
const height=(x,z)=>3+Math.sin(x*.025)*5+Math.sin(z*.018)*4+Math.cos(x*.2+z*.155)*.083;
let seed=419;
const rand=()=>(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
let hidden=0,rays=0,deep=0,levels=new Set();
for(let j=0;j<nz;j++)for(let i=0;i<nx;i++)th[j*nx+i]=Math.round(height(x0+i*s,j*s-n0)*100);
const patch=(x,z)=>x>58&&x<82&&z>-112&&z<48;
// At the same camera position the late mask must invalidate a cached
// span that crossed a newly opened hole in the ground.
{
 const {streetPanels,groundSight}=make(THREE,TR,th,null);
 const panels=streetPanels([]),terrain=groundSight(TR,new Int16Array(nx*nz),
  new Uint8Array((nx-1)*(nz-1)).fill(1),16,130);
 const eye=new THREE.Vector3(0,3,0),cam={position:eye,quaternion:new THREE.Quaternion()};
 const lens=new THREE.PerspectiveCamera(66,16/9,.12,9000);
 lens.position.set(28,2,0);
 assert(terrain.buried(lens,1)>10);
 lens.near=2;assert.equal(terrain.buried(lens,1),0);lens.near=.12;
 const CUT={screen(){panels.reset(eye,terrain,1);return panels}};
 const source=read('../src/14_trees.js');
 const Grove=Function('CUT','cam',`
  const SHB={d:1,b:0,r:1},OCC={n:1},KEPT={on:true},camSees=()=>true;
  ${source.match(/const crownRadius=[^;]+;/)[0]}
  ${source.slice(source.indexOf('class Grove'),source.indexOf('{const NO=mobile?'))}
  return Grove`)(CUT,cam);
 // One tree just beyond the ground. Only the row writer is stubbed.
 const m={},trees=Object.assign(Object.create(Grove.prototype),{
  trees:true,L:[{ms:[m],d0:0,b0:0,d1:500,b1:0}],
  M:new THREE.Matrix4().makeTranslation(181,-15.5,0).elements,
  lp:new THREE.Vector3(1000,0,0),lq:new THREE.Quaternion(),
  cells:[{g:[0]}],bounds:[181,-15,0,2,1e6],
  it:[{x:181,n:0,y:-15.5,w:1,h:1,v:0}],put(l){l.c++},fill(){}
 });
 const count=()=>{trees.update(eye,cam.quaternion);return m.count};
 const hidden=()=>{panels.reset(eye,terrain,1);return panels.hidden(181,-15,0,1,1,1)};
 assert(hidden());
 assert.equal(count(),0);
 terrain.opening([[[24,6],[38,6],[38,-6],[24,-6]]]);
 assert.equal(terrain.buried(lens,1),0);
 assert(!hidden());
 assert.equal(count(),1);
 assert.equal(count(),1)
}
for(const phone of [null,{fine:[60,140,280],bump:[7,18,45],over:2.5}]){
 const {CUT,groundTiles,terrainSheet,streetPanels,GTILE}=make(THREE,TR,th,phone);
 const g=terrainSheet(ww,hh,nx-1,nz-1),P=g.attributes.position.array,F=g.index.array;
 let o=0;
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
  const k=i+j*nx;P[k*3]=x0+i*s;P[k*3+1]=th[k]/100;P[k*3+2]=j*s-n0
 }
 for(let k=0;k<F.length;k+=6){
  const i=F[k]%nx,j=(F[k]/nx)|0;
  if(i===47&&j>68&&j<99||i>72&&i<=74&&j===93)continue;
  for(let h=0;h<6;h++)F[o++]=F[k+h]
 }
 g.setIndex(new THREE.BufferAttribute(F.slice(0,o),1));
 groundTiles(g,GTILE.fine);
 const {T,at}=g.userData.lod,I=g.index.array,panels=streetPanels([]);
 CUT.ridges.opening([[[58,112],[82,112],[82,-48],[58,-48]]]);
 for(const scale of [1,1.75,4.3])for(let view=0;view<5;view++){
  const x=-100+rand()*200,z=-100+rand()*200,y=height(x,z)+.4+rand()*10;
  panels.reset({x,y,z},CUT.ridges,scale);
  const tiles=T.map(({b,r,size})=>{
   const d=(Math.hypot(x-b[0],y-b[1],z-b[2])-b[3])*scale;
   let l=0;while(l<at.length&&d>at[l])l++;levels.add(l);
   return {lo:b[0]-size[0],hi:b[0]+size[0],low:b[2]-size[2],high:b[2]+size[2],indices:r[l]}
  });
  const hit=(u,v,w)=>{
   const dx=u-x,dy=v-y,dz=w-z;
   for(const tile of tiles){
    const tx0=(tile.lo-x)/dx,tx1=(tile.hi-x)/dx,tz0=(tile.low-z)/dz,tz1=(tile.high-z)/dz;
    if(Math.max(0,Math.min(tx0,tx1),Math.min(tz0,tz1))>Math.min(1,Math.max(tx0,tx1),Math.max(tz0,tz1)))continue;
    const [start,count]=tile.indices;
    for(let k=start;k<start+count;k+=3){
     const a=I[k]*3,b=I[k+1]*3,c=I[k+2]*3;
     const ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2];
     const det=ux*vz-vx*uz,gx=(uy*vz-vy*uz)/det,gz=(ux*vy-vx*uy)/det;
     const t=(P[a+1]-y+gx*(x-P[a])+gz*(z-P[a+2]))/(dy-gx*dx-gz*dz);
     if(!(t>0&&t<1))continue;
     const X=x+dx*t,Z=z+dz*t,m=((X-P[a])*vz-(Z-P[a+2])*vx)/det,n=(ux*(Z-P[a+2])-uz*(X-P[a]))/det;
     if(m>=0&&n>=0&&m+n<=1&&!patch(X,Z))return true
    }
   }
   return false
  };
  // The distant relief sheets run under the town at -30 and -60 m.
  // Probe the boundary of the square that the local ground hides.
  const eye=new THREE.PerspectiveCamera(70,phone?.55:16/9,.12,9000);
  eye.position.set(x,y,z);
  const slope=CUT.ridges.buried(eye,scale);
  if(slope)for(const v of [-30,-60])for(let side=0;side<4;side++)for(let j=0;j<=16;j++){
   const r=slope*(y-v)*.999,a=side>1?-r:r,b=r*(j/8-1),u=x+(side&1?a:b),w=z+(side&1?b:a);
   assert(hit(u,v,w),JSON.stringify({x,y,z,u,v,w,scale,phone}));deep++
  }
  for(let i=0;i<180;i++){
   const a=rand()*Math.PI*2,d=34+rand()*700;
   const u=x+d*Math.cos(a),v=y+rand()*28-23,w=z+d*Math.sin(a),r=.01+rand()*7,h=rand()*6;
   if(!panels.hidden(u,v,w,r,h,r))continue;
   hidden++;
   for(let j=0;j<9;j++){
    const X=u+(j===8?0:j&1?r:-r),Y=v+(j===8?0:j&2?h:-h),Z=w+(j===8?0:j&4?r:-r);
    assert(hit(X,Y,Z),JSON.stringify({x,y,z,X,Y,Z,scale,phone}));rays++
   }
  }
 }
}
assert.equal(levels.size,4);assert(hidden>850);assert(deep>900);
console.log(deep,'buried relief rays,',hidden,'hidden boxes,',rays,'sightlines through opaque ground across all four detail levels.');
