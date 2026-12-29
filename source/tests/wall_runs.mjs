// Compare the visible set with direct ray/triangle-plane intersections,
// including the view below raised blocks and through gaps at eye level.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const {wallRuns,streetPanels}=Function(readFileSync(new URL('../src/01e_panels.js',import.meta.url),'utf8')+';return {wallRuns,streetPanels}')();
function build(walls){
 const pos=[],idx=[];
 for(const [ax,az,bx,bz,lo,hi] of walls){
  const j=pos.length/3;
  pos.push(ax,lo,az,bx,lo,bz,bx,hi,bz,ax,hi,az);
  idx.push(j,j+1,j+2,j,j+2,j+3)
 }
 return [Float32Array.from(pos),Uint32Array.from(idx)]
}
const panel=walls=>streetPanels(wallRuns(...build(walls)));
const [p,i]=build([[20,-20,20,20,2,16]]);
assert.equal(wallRuns(p,i).length,9);
assert.equal(wallRuns(p,i.slice(0,3)).length,0);
i[3]=2;assert.equal(wallRuns(p,i).length,0);i[3]=0;
p[9]=19;assert.equal(wallRuns(p,i).length,0);
const O={x:0,y:0,z:0};
for(const sign of [-1,1]){
 const X=20*sign,to=(s,t,u,v)=>[X,s,X,t,u,v];
 const q=panel([to(-20,20,2,16)]);
 assert(!q.hidden(200*sign,60,0,2,1,1));
 q.reset(O);
 assert(q.hidden(200*sign,60,0,2,1,1));
 assert(!q.hidden(200*sign,5,0,2,1,1));
 assert(!q.hidden(200*sign,170,0,2,1,1));
 assert(!q.hidden(18*sign,5,0,1,1,1));
 const gap=panel([to(-20,20,-10,2),to(-20,20,2.001,23)]);
 gap.reset(O);
 assert(!gap.hidden(200*sign,20,0,5,1,1));
 const slit=panel([to(-20,-.01,0,10),to(.01,21,0,10)]);
 slit.reset(O);assert(!slit.hidden(200*sign,20,0,1,1,1))
}
let seed=60210;
const rand=()=> (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
let boxes=0,skips=0,rays=0;
for(let test=0;test<52;test++){
 const eye={x:rand()*1400-750,y:rand()**2*112,z:rand()*1260-760},walls=[];
 for(let i=0;i<35;i++){
  const a=rand()*Math.PI*2,b=a+rand()*Math.PI,d=rand()*190+4,l=8+rand()*40;
  const x=eye.x+d*Math.cos(a),z=eye.z+d*Math.sin(a),s=l*Math.sin(b),c=l*Math.cos(b);
  const base=rand()*24-6,top=base+7+rand()*80;
  walls.push([x-s,z-c,x+s,z+c,base,top].map(Math.fround))
 }
 const filter=panel(walls);
 filter.reset(O);
 filter.reset(eye);
 for(let j=0;j<850;j++){
  const a=rand()*Math.PI*2,d=rand()*1610,dx=d*Math.sin(a),dz=d*Math.cos(a),y=rand()*160-20;
  const w=rand()*51,l=rand()*66,h=rand()*20;
  boxes++;
  if(!filter.hidden(eye.x+dx,y,eye.z+dz,w,h,l))continue;
  skips++;
  for(let k=0;k<27;k++){
   const x=dx+(k%3-1)*w,z=dz+(Math.floor(k/3)%3-1)*l,u=y+(Math.floor(k/9)-1)*h;
   const ok=walls.some(([a,b,c,d,lo,hi])=>{
    const ex=c-a,ez=d-b;
    a-=eye.x;b-=eye.z;
    const det=x*ez-z*ex,t=(a*ez-b*ex)/det,beta=(a*z-b*x)/det;
    if(!(t>0&&t<1&&beta>=0&&beta<=1))return false;
    const v=eye.y+(u-eye.y)*t;
    return v>lo&&v<hi
   });
   rays++;
   if(!ok)assert.fail(JSON.stringify({eye,dx,dz,y,w,l,h,x,z,u}))
  }
 }
}
assert(rays>100000);
console.log('Of',boxes,'test boxes,',skips,'hidden. All',rays,'sightlines hit a real wall.');
