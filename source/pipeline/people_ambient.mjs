// node source/pipeline/people_ambient.mjs
// Run after people_split.py. A view-independent measure of how much room light has
// to reach the surface under a chin, a collar, a sleeve, or a lock of hair.
// The pair for each body follows the loading order of people1 and people2.
import fs from 'node:fs';
import zlib from 'node:zlib';
import assert from 'node:assert/strict';

const source=fs.readFileSync('source/src/17_people.js','utf8');
const PK=Function(source.slice(source.indexOf('const PK={'),source.indexOf('const PD='))+'return PK')();
const game={};
function load(name){Function('window',fs.readFileSync('data/'+name+'.js','utf8'))(game)}
load('people');
function mesh(lod,i){
 load('people'+lod+'-'+i);
 const {m,z}=game['WPPL'+lod][i];
 return PK.mesh(zlib.inflateSync(Buffer.from(z,'base64').subarray(0,m[0])),m[1],m[2])
}

// Median-split triangle hierarchy. Trace the nearest hit through cloth and skin,
// with a separate, less opaque hit for all the layers of a hair card.
function scene({i,p,c,uv}){
 const triangles=[];
 for(let j=0;j<i.length;j+=3){
  const a=3*i[j],b=3*i[j+1],d=3*i[j+2],A=p[a],B=p[a+1],C=p[a+2];
  triangles.push({
   x:(A+p[b]+p[d])/3,y:(B+p[b+1]+p[d+1])/3,z:(C+p[b+2]+p[d+2])/3,
   a:A,b:B,c:C,ux:p[b]-A,uy:p[b+1]-B,uz:p[b+2]-C,vx:p[d]-A,vy:p[d+1]-B,vz:p[d+2]-C,
   card:c[a/3]===4||c[a/3]===3&&uv[2*a/3]>.667&&uv[2*a/3+1]>.5
  })
 }
 const nodes=[];
 function build(lo,hi){
  let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity,z0=Infinity,z1=-Infinity;
  for(let j=lo;j<hi;j++){
   const {a,b,c,ux,uy,uz,vx,vy,vz}=triangles[j];
   x0=Math.min(x0,a,a+ux,a+vx);x1=Math.max(x1,a,a+ux,a+vx);
   y0=Math.min(y0,b,b+uy,b+vy);y1=Math.max(y1,b,b+uy,b+vy);
   z0=Math.min(z0,c,c+uz,c+vz);z1=Math.max(z1,c,c+uz,c+vz)
  }
  const n={x0,x1,y0,y1,z0,z1,lo,hi,skip:-1};
  nodes.push(n);
  if(hi-lo>6){
   const k=x1-x0>Math.max(y1-y0,z1-z0)?'x':y1-y0>z1-z0?'y':'z';
   const sorted=triangles.slice(lo,hi).sort((a,b)=>a[k]-b[k]);
   for(let i=0;i<sorted.length;i++)triangles[i+lo]=sorted[i];
   n.lo=n.hi=-1;
   const mid=(lo+hi)>>1;
   build(lo,mid);build(mid,hi)
  }
  n.skip=nodes.length
 }
 build(0,triangles.length);
 return (x,y,z,dx,dy,dz,r)=>{
  const ix=1/(dx||1e-16),iy=1/(dy||1e-16),iz=1/(dz||1e-16);
  let hit=r,card=r;
  for(let t=0;t<nodes.length;){
   const n=nodes[t++],x0=(n.x0-x)*ix,x1=(n.x1-x)*ix,y0=(n.y0-y)*iy,y1=(n.y1-y)*iy,z0=(n.z0-z)*iz,z1=(n.z1-z)*iz;
   if(Math.max(0,Math.min(x0,x1),Math.min(y0,y1),Math.min(z0,z1))>
      Math.min(hit,Math.max(x0,x1),Math.max(y0,y1),Math.max(z0,z1))){t=n.skip;continue}
   for(let j=n.lo;j<n.hi;j++){
    const f=triangles[j],ax=dy*f.vz-dz*f.vy,ay=dz*f.vx-dx*f.vz,az=dx*f.vy-dy*f.vx;
    const d=ax*f.ux+ay*f.uy+az*f.uz;
    if(Math.abs(d)<1e-10)continue;
    const bx=x-f.a,by=y-f.b,bz=z-f.c,u=(ax*bx+ay*by+az*bz)/d;
    if(u<0||u>1)continue;
    const cx=by*f.uz-bz*f.uy,cy=bz*f.ux-bx*f.uz,cz=bx*f.uy-by*f.ux;
    const v=(cx*dx+cy*dy+cz*dz)/d;
    if(v<0||u+v>1)continue;
    const h=(cx*f.vx+cy*f.vy+cz*f.vz)/d;
    if(h<.0005||h>=hit)continue;
    if(f.card)card=Math.min(h,card);else hit=h
   }
  }
  const solid=(1-hit/r)**2;
  return solid+.56*Math.max(0,(1-card/r)**2-solid)
 }
}

// Equal projected areas on the normal's hemisphere. Place the surface a fraction
// of a millimetre above the body to avoid intersecting its own triangles.
const count=96;
const dirs=Array.from({length:count},(_,i)=>{
 const v=(i+.5)/count,a=i*Math.PI*(3-Math.sqrt(5));
 return [Math.sqrt(v)*Math.cos(a),Math.sqrt(v)*Math.sin(a),Math.sqrt(1-v)]
});
function bake(m,trace,rScale){
 const {n,p,nr,c,i}=m,raw=new Float32Array(n),out=Buffer.alloc(n);
 for(let j=0;j<n;j++){
  const k=j*3,X=nr[k],Y=nr[k+1],Z=nr[k+2],len=Math.hypot(X,Z);
  const ax=len>1e-5?Z/len:1,az=len>1e-5?-X/len:0,bx=az*Y,by=Z*ax-X*az,bz=-ax*Y;
  const x=p[k]+X*.001,y=p[k+1]+Y*.001,z=p[k+2]+Z*.001;
  const r=(c[j]>2?.158:.31)*rScale;
  let total=0;
  for(let t=0;t<count;t++){
   const [a,b,d]=dirs[t];
   total+=trace(x,y,z,a*ax+b*bx+d*X,b*by+d*Y,a*az+b*bz+d*Z,r)
  }
  raw[j]=total/count
 }
 // A single narrow crease can put a vertex in the lining. Soften isolated
 // samples only along the cloth or skin that holds them.
 const blends=new Float32Array(n),weights=new Float32Array(n);
 for(let t=0;t<i.length;t+=3)for(let j=0;j<3;j++){
  const a=i[t+j],b=i[t+(j+1)%3],u=a*3,v=b*3;
  const w=.32+Math.max(0,nr[u]*nr[v]+nr[u+1]*nr[v+1]+nr[u+2]*nr[v+2]);
  blends[a]+=raw[b]*w;blends[b]+=raw[a]*w;weights[a]+=w;weights[b]+=w
 }
 for(let j=0;j<n;j++){
  const mx=weights[j]>0?blends[j]/weights[j]:raw[j];
  const k=c[j]===4?.55:.32;
  out[j]=Math.round(5*((1-k)*raw[j]+k*mx)**(2/3));
  assert(out[j]<=5)
 }
 return out
}
// The upper five bits have room for a second measurement. Find the neck boundary
// where a head vertex and shirt vertex coincide. Dyeing a fixed ellipse left a
// detached piece of collar on some shirts and none at the sides.
function neckline(m,data,S){
 const {p,i,c}=m,skin=new Set(),joint=new Uint8Array(c.length),edge=[];
 const key=j=>(p[j]*16000+4000)*8192*8192+(p[j+1]*16000-16000)*8192+p[j+2]*16000;
 for(let k=0;k<c.length;k++)if(c[k]===3&&p[3*k+1]>1.23*S&&p[3*k+1]<1.60*S)skin.add(key(k*3));
 for(let k=0;k<c.length;k++){
  if(c[k]===1&&skin.has(key(k*3)))joint[k]=1
 }
 for(let t=0;t<i.length;t+=3)for(let j=0;j<3;j++){
  const a=i[t+j],b=i[t+(j+1)%3];
  if(joint[a]&&joint[b])edge.push(a*3,b*3)
 }
 assert(edge.length>=12);
 for(let j=0;j<c.length;j++){
  const k=j*3,x=p[k],y=p[k+1],z=p[k+2];
  if(!(c[j]===1||c[j]===3)||y<1.24*S||y>1.66*S||Math.abs(z)>.24*S)continue;
  let d2=(.125*S)**2;
  for(let t=0;t<edge.length;t+=2){
   const a=edge[t],b=edge[t+1],X=x-p[a],Y=y-p[a+1],Z=z-p[a+2],u=p[b]-p[a],v=p[b+1]-p[a+1],w=p[b+2]-p[a+2];
   const r=Math.max(0,Math.min(1,(u*X+v*Y+w*Z)/(u*u+v*v+w*w+1e-14)));
   d2=Math.min(d2,(X-u*r)**2+(Y-v*r)**2+(Z-w*r)**2)
  }
  const n=Math.round(31*Math.sqrt(Math.sqrt(d2)/(.125*S)));
  data[j]|=(31-n)<<3
 }
 // Only triangles which cross the binding can display it. Preserve the distance
 // at all three vertices of those triangles so interpolation remains continuous.
 const close=new Uint8Array(data.length);
 for(let t=0;t<i.length;t+=3){
  const a=i[t],b=i[t+1],d=i[t+2];
  if(Math.max(data[a],data[b],data[d])>=17*8)close[a]=close[b]=close[d]=1
 }
 for(let j=0;j<data.length;j++)if(!close[j])data[j]&=7
}
const counts=[],bakes=[];
for(let i=0;i<game.WPPL.av.length;i++){
 const {n,fc}=game.WPPL.av[i];
 const fine=mesh(2,i),middle=mesh(1,i);
 for(const m of [middle,fine]){
  // Both meshes have their own silhouette. Intersect each in its own rest pose.
  const data=bake(m,scene(m),fc[3]);
  if(n!=='Female_Adult_06')neckline(m,data,fc[3]);
  counts.push(data.length);bakes.push(data)
 }
 console.log(n,middle.n,fine.n)
}
const raw=Buffer.concat(bakes),z=zlib.deflateSync(raw,{level:9}).toString('base64');
const file='data/peopleAO.js';
fs.writeFileSync(file,'// Ambient occlusion on the Rocketbox bodies. Generated by source/pipeline/people_ambient.mjs\nwindow.WPPLAO='+JSON.stringify({counts,z})+';\n');
console.log(file,raw.length,'vertices,',z.length,'encoded bytes')
