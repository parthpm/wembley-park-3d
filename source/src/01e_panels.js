/* Opaque facade quads in the town mesh. Use their real feet and tops:
   a walkway under an elevated block, or through a gap in a block, must
   remain visible. See Fac.wall and Fac.part in 04_facade_shader.js.
   Keep only complete pairs of upright triangles before sorting the index.
   Smaller pieces almost never fill a sector, so they do not participate. */
function wallRuns(P,I){
 const minW=12,minH=6;
 if(!I||P.length%12||I.length*2!==P.length)return new Float32Array(0);
 const out=[];
 for(let i=0;i<P.length;i+=12){
  const a=P[i],z=P[i+2],b=P[i+3],w=P[i+5];
  const d=(a-b)*(a-b)+(z-w)*(z-w);
  if(d<minW*minW||a!==P[i+9]||z!==P[i+11]||b!==P[i+6]||w!==P[i+8])continue;
  const lo=Math.max(P[i+1],P[i+4]),hi=Math.min(P[i+7],P[i+10]);
  if(hi-lo<minH)continue;
  const k=i/2,j=i/3;
  if(I[k]!==j||I[k+1]!==j+1||I[k+2]!==j+2||I[k+3]!==j||I[k+4]!==j+2||I[k+5]!==j+3)continue;
  const x=(a+b)*.5,v=(z+w)*.5,r=Math.sqrt(d)*.5+350;
  out.push(x,v,r*r,a,z,b,w,lo+.04,hi-.04)
 }
 return new Float32Array(out)
}
/* As in streetHorizon(), reciprocal depth varies linearly across a
   sector. Each cell keeps one contiguous vertical interval, entirely
   behind opaque surfaces. Merge intervals only where they overlap.
   Store them at five depths so a nearer object is never lost behind
   a farther wall. Only the main camera can use these bounds. */
function streetPanels(W){
 const steps=64;
 const bins=steps*3,off=bins>>1,stride=4*bins;
 const top=new Float32Array(5*stride),low=new Float32Array(5*stride);
 let x,y,z;
 function add(face,d0,u0,d1,u1,area,lo,hi){
  if(d0<=0&&d1<=0)return;
  const a=d0<=0?0:Math.max(0,Math.ceil(off+steps*u0/d0+.01)),b=d1<=0?bins:Math.min(bins,Math.floor(off+steps*u1/d1-.01));
  if(a>=b)return;
  const start=(u1-u0)/area,s=(d0-d1)/(steps*area);
  let q=start+(a-off)*s;
  for(let i=a,j=face*bins+a;i<b;i++,j++){
   const old=q;q+=s;
   const near=Math.max(q,old),far=Math.min(q,old);
   if(far<1/352||near>1/2)continue;
   // The least-covered ray on each edge limits the interval.
   const r=hi*(hi>=0?far:near)-.0003,l=lo*(lo>=0?near:far)+.0003;
   if(r<=l)continue;
   const k=far>=1/22?0:far>=1/44?1:far>=1/87?2:far>=1/174?3:4;
   for(let t=j+k*stride;t<top.length;t+=stride){
    // A disconnected interval may replace the current one, never extend it.
    if(l>top[t]||r<low[t]){
     if(r-l>top[t]-low[t]){top[t]=r;low[t]=l}
    }else{
     if(r>top[t])top[t]=r;
     if(l<low[t])low[t]=l
    }
   }
  }
 }
 function reset(p){
  if(p.x===x&&p.y===y&&p.z===z)return;
  x=p.x;y=p.y;z=p.z;top.fill(-Infinity);low.fill(Infinity);
  for(let i=0;i<W.length;i+=9){
   const dx=W[i]-x,dz=W[i+1]-z;
   if(dx*dx+dz*dz>W[i+2])continue;
   let a=W[i+3]-x,b=W[i+4]-z,c=W[i+5]-x,d=W[i+6]-z;
   let area=a*d-c*b;
   if(area<0){const u=a,v=b;a=c;b=d;c=u;d=v;area=-area}
   if(area<2)continue;
   const lo=W[i+7]-y,hi=W[i+8]-y;
   add(0,a,b,c,d,area,lo,hi);add(1,b,-a,d,-c,area,lo,hi);
   add(2,-a,-b,-c,-d,area,lo,hi);add(3,-b,a,-d,c,area,lo,hi)
  }
 }
 function hidden(px,py,pz,rx,ry,rz){
  if(x===undefined)return false;
  const dx=px-x,dz=pz-z;
  let d,r,u,w,face;
  if(Math.abs(dx)>Math.abs(dz)){
   d=Math.abs(dx);r=rx;w=rz;face=dx>=0?0:2;u=dx>=0?dz:-dz
  }else{
   d=Math.abs(dz);r=rz;w=rx;face=dz>=0?1:3;u=dz>=0?-dx:dx
  }
  const near=d-r,far=d+r;
  if(near<=22)return false;
  const a=off+steps*(u-w)/(u<w?near:far),b=off+steps*(u+w)/(u>-w?near:far);
  if(a<0||b>=bins)return false;
  const h=py+ry-y,l=py-ry-y,roof=h/(h>=0?near:far),base=l/(l>=0?far:near);
  const k=near>352?4:near>174?3:near>87?2:near>44?1:0;
  const m=k*stride+face*bins,end=m+Math.floor(b);
  for(let i=m+Math.floor(a);i<=end;i++)if(top[i]<=roof||low[i]>=base)return false;
  return true
 }
 return {hidden,reset}
}
