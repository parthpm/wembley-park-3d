// Optional, deterministic image comparison for car_levels.mjs. Render
// material IDs with an orthographic camera, 15 headings and 3 elevations.
// Both meshes are the packed vehicle body. The reference is its full index
// list before the worker removes detail. These are coverage tests, so we
// keep both sides and omit lights, textures, wheels, fog and antialiasing.
export function project(X,K,full,level,counts){
 const scale=990/counts.m,size=Math.ceil(scale*12)+14;
 const points=new Float32Array(X.length),depth=new Float32Array(size*size);
 const A=new Uint8Array(size*size),B=new Uint8Array(size*size),empty=9;
 function draw(indices,picture){
  depth.fill(Infinity);picture.fill(empty);
  for(let i=0;i<indices.length;i+=3){
   const a=3*indices[i],b=3*indices[i+1],c=3*indices[i+2];
   const x=points[a],y=points[a+1],z=points[a+2];
   const u=points[b]-x,v=points[b+1]-y,r=points[c]-x,t=points[c+1]-y;
   const det=u*t-v*r;
   if(Math.abs(det)<1e-5)continue;
   const left=Math.max(0,Math.ceil(x+Math.min(0,u,r)));
   const right=Math.min(size-1,Math.floor(x+Math.max(0,u,r)));
   const bottom=Math.max(0,Math.ceil(y+Math.min(0,v,t)));
   const top=Math.min(size-1,Math.floor(y+Math.max(0,v,t)));
   for(let j=bottom;j<=top;j++)for(let k=left;k<=right;k++){
    const dx=k-x,dy=j-y,s=(t*dx-r*dy)/det,q=(u*dy-v*dx)/det;
    if(s<0||q<0||s+q>1)continue;
    const d=z+(points[b+2]-z)*s+(points[c+2]-z)*q,idx=j*size+k;
    if(d<depth[idx]){depth[idx]=d;picture[idx]=K[indices[i]]}
   }
  }
 }
 for(let n=0;n<15;n++)for(const elevation of [.048,.57,1.44]){
  const c=Math.cos(n*.4251),s=Math.sin(n*.4251),h=Math.sin(elevation),j=Math.cos(elevation);
  for(let i=0;i<X.length;i+=3){
   const d=c*X[i]+s*X[i+2];
   points[i]=(X[i]*s-X[i+2]*c)*scale+size*.5+.28;
   points[i+1]=(X[i+1]*j-d*h)*scale+size*.5-1.10*scale;
   points[i+2]=d*j+X[i+1]*h;
  }
  draw(full,A);draw(level,B);
  for(let i=0;i<A.length;i++){
   const k=A[i],l=B[i];
   if(k!==empty||l!==empty)counts.union++;
   if(k!==empty&&l!==empty){counts.overlap++;if(k!==l)counts.change++}
   if(k===3||k===4||k===6||k===8){counts.lit++;if(l===k)counts.retained++}
  }
 }
}
