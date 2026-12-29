/* The survey order can put a pitched roof in Chalkhill and a block across
   the railway in the same short run. Gather the permanent opaque walls and
   roofs into neighbourhoods. Pieces that touch keep their original order:
   if two surfaces tie in the depth buffer the right colour still wins.

   Work out connected components in plan using a 4 m grid. A triangle
   joins everything its box meets with a small border. Grid coordinates
   wrap every 2048 m. A collision only joins two groups unnecessarily.
   Visit components on a Morton curve so nearby ones often draw together.
   No vertex moves. For visibility use the measured bounds of each run,
   never the limits of a grid cell. */
CUT.district=o=>{
 if(CUT.off||Q.has('nosquares'))return o;
 const g=o.geometry;
 if(!g.index)SHARE.go(g);
 const P=g.attributes.position,A=P.array,I=g.index?.array,n=I?I.length:P.count;
 if(n<9000||n%3||P.itemSize!==3||o.material.transparent)return o;
 if(o.userData.x==='walls'&&I&&o.material.side===2&&!Q.has('nohid')&&!Q.has('nohorizon')&&!Q.has('nopanels')){
  const walls=wallRuns(A,I);
  if(walls.length){
   g.userData.thin=1;
   CUT.wall=o;CUT.panels=streetPanels(walls)
  }
 }
 const lane=v=>{
  const x=(v+64)&127;
  const a=(x|x<<4)&3855,b=(a|a<<2)&13107;
  return (b|b<<1)&21845
 };
 const triangles=n/3,root=new Uint32Array(triangles+1),grid=new Uint32Array(512*512);
 const key=new Uint16Array(triangles+1),start=new Uint32Array(16384);
 const first=j=>{
  while(j!==root[j]){root[j]=root[root[j]];j=root[j]}
  return j
 };
 for(let i=0,j=1;i<n;i+=3,j++){
  const a=I?3*I[i]:3*i,b=I?3*I[i+1]:a+3,c=I?3*I[i+2]:a+6;
  const x=A[a],u=A[b],v=A[c],z=A[a+2],s=A[b+2],t=A[c+2];
  const lo=Math.floor((Math.min(x,u,v)-.1)*.25),hi=Math.floor((Math.max(x,u,v)+.1)*.25);
  const near=Math.floor((Math.min(z,s,t)-.1)*.25),far=Math.floor((Math.max(z,s,t)+.1)*.25);
  key[j]=lane(Math.floor((x+u+v)/96))|(lane(Math.floor((z+s+t)/96))<<1);
  root[j]=j;
  let r=j;
  for(let w=near;w<=far;w++){
   const row=(w&511)<<9;
   for(let l=lo;l<=hi;l++){
    const k=row+(l&511),p=grid[k];
    if(!p){grid[k]=r;continue}
    if(p===r)continue;
    const h=first(p);
    if(h<r){root[r]=h;r=h}else root[h]=r
   }
  }
 }
 for(let j=1;j<=triangles;j++){key[j]=key[first(j)];start[key[j]]+=3}
 let size=0,groups=0;
 for(let i=0;i<start.length;i++){
  const length=start[i];
  groups+=Math.ceil(length/768);
  start[i]=size;size+=length
 }
 const order=I?new I.constructor(n):new Uint32Array(n);
 for(let i=0,j=1;i<n;i+=3,j++){
  const k=key[j],t=start[k];start[k]+=3;
  order[t]=I?I[i]:i;order[t+1]=I?I[i+1]:i+1;order[t+2]=I?I[i+2]:i+2
 }
 const st=new Int32Array(groups+1),s=new Float32Array(4*groups),box=new Float32Array(3*groups);
 let at=0,h=0;
 for(let k=0;k<start.length;k++)while(at<start[k]){
  let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,z0=1e9,z1=-1e9;
  const stop=Math.min(at+768,start[k]);
  st[h]=at;
  for(;at<stop;at++){
   const i=order[at]*3,x=A[i],y=A[i+1],z=A[i+2];
   if(x<x0)x0=x;if(x>x1)x1=x;
   if(y<y0)y0=y;if(y>y1)y1=y;
   if(z<z0)z0=z;if(z>z1)z1=z
  }
  const u=(x1-x0)*.5,v=(y1-y0)*.5,w=(z1-z0)*.5;
  box[h*3]=u;box[h*3+1]=v;box[h*3+2]=w;
  s[h*4]=(x0+x1)*.5;s[h*4+1]=(y0+y1)*.5;s[h*4+2]=(z0+z1)*.5;
  s[h*4+3]=Math.sqrt(u*u+v*v+w*w);
  h++
 }
 st[h]=n;
 g.setIndex(new THREE.BufferAttribute(order,1));
 CUT.was.set(g,{m:h,n,st,s,box,gap:108});
 return o
};
