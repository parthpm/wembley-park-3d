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
 const floor=new Float32Array(5*stride),ridge=new Float32Array(5*stride);
 const wallLow=new Float32Array(5*stride),wallTop=new Float32Array(5*stride);
 const stop=new Float32Array(bins),groundStart=new Float32Array(bins);
 // Each of the four directions has its own bins. A street-level
 // view often asks for only one or two. Leave the others until their
 // first query, including a turn without a change of position.
 const eye={x:0,y:0,z:0};
 let x,y,z,ground,detail,holes,version=0,made=0;
 function write(j,k,l,r,ground=false){
   for(let t=j+k*stride;t<top.length;t+=stride){
    // A disconnected interval may replace the current one, never extend it.
    if(l>top[t]||r<low[t]){
     if(ground&&top[t]!==-Infinity){
      // A piece of road visible under a bridge separates two
      // intervals. Keep both, never fill the gap between them.
      if(r-l>ridge[t]-floor[t]){ridge[t]=r;floor[t]=l}
     }else if(r-l>top[t]-low[t]){top[t]=r;low[t]=l}
    }else{
     if(r>top[t])top[t]=r;
     if(l<low[t])low[t]=l
    }
   }
 }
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
   write(j,k,l,r)
  }
 }
 function reset(p,surface,lod){
  // The painted pond and play-pit masks can arrive while the camera
  // is stationary. Rebuild the spans when their openings are added.
  const count=surface?.holeCount;
  if(p.x===x&&p.y===y&&p.z===z&&ground===surface&&detail===lod&&holes===count)return;
  ground=surface;detail=lod;holes=count;version++;
  x=p.x;y=p.y;z=p.z;top.fill(-Infinity);low.fill(Infinity);
  if(surface){ridge.fill(-Infinity);floor.fill(Infinity)}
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
  if(surface){
   wallLow.set(low);wallTop.set(top);
   eye.x=x;eye.y=y;eye.z=z;made=0
  }
 }
 function hidden(px,py,pz,rx,ry,rz,wallsOnly=false){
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
  if(wallsOnly&&ground){
   for(let i=m+Math.floor(a);i<=end;i++)if(wallTop[i]<=roof||wallLow[i]>=base)return false;
   return true
  }
  if(ground&&!(made&1<<face)){
   made|=1<<face;
   ground.bounds(eye,detail,steps,stop,groundStart,write,face,face+1)
  }
  for(let i=m+Math.floor(a);i<=end;i++)if((top[i]<=roof||low[i]>=base)&&(!ground||ridge[i]<=roof||floor[i]>=base))return false;
  return true
 }
 return {hidden,reset,below:eye=>ground?.buried(eye,detail),get version(){return version}}
}
/* A terrain contour sampled on a tile edge survives all the ground's
   triangle lists. Two such contours can hide geometry between their
   projected heights. For a whole angular sector, bound the high point
   on the near contour and the low point on the far one. A ray passing
   above the former and below the latter has to hit opaque ground in
   between. Stop at the first missing cell or opening in the paving. */
function groundSight(T,h,has,edge,first){
 const {nx,nz,x0,n0,s}=T,holes=[];
 const cut=(a,b,c,d)=>holes.push((a+b)*.5,(c+d)*.5,(b-a)*.5+.15,(d-c)*.5+.15);
 for(let j=0;j<nz-1;j++)for(let i=0;i<nx-1;i++){
  if(has[j*(nx-1)+i])continue;
  let k=i;
  while(i+1<nx-1&&!has[j*(nx-1)+i+1])i++;
  cut(x0+k*s,x0+(i+1)*s,j*s-n0,(j+1)*s-n0)
 }
 const opening=list=>{
  for(const poly of list){
   let a=1e9,b=-1e9,c=1e9,d=-1e9;
   for(const [x,n]of poly){
    a=Math.min(a,x);b=Math.max(b,x);c=Math.min(c,-n);d=Math.max(d,-n)
   }
   // Include the soft edge of the mask and its bilinear footprint.
   cut(a-6,b+6,c-6,d+6)
  }
 };
 const bounds=(p,far,steps,blocked,start,write,begin=0,endFace=4)=>{
  const count=3*steps,off=count*.5,horizon=352,level=first/far;
  const X=(p.x-x0)/s,Z=(p.z+n0)/s;
  if(X<=0||X>=nx-1||Z<=0||Z>=nz-1)return;
  for(let face=begin;face<endFace;face++){
   const isZ=face&1,sign=face>=2?-1:1,axis=isZ?Z:X,side=isZ?X:Z,
    ab=isZ?-sign:sign,end=isZ?nz:nx,limit=isZ?nx:nz,
    up=isZ?nx:1,left=isZ?1:nx,base=face*count;
   blocked.fill(horizon+1);
   for(let i=0;i<holes.length;i+=4){
    const dx=holes[i]-p.x,dz=holes[i+1]-p.z,d=sign*(isZ?dz:dx),r=holes[i+(isZ?3:2)];
    if(d+r<=0||d-r>horizon)continue;
    const u=ab*(isZ?dx:dz),w=holes[i+(isZ?2:3)],near=Math.max(.001,d-r);
    const a=Math.max(0,Math.floor(off+steps*(u-w)/(u<w?near:d+r)-.01));
    const b=Math.min(count,Math.ceil(off+steps*(u+w)/(u>-w?near:d+r)+.01));
    for(let j=a;j<b;j++)if(near<blocked[j])blocked[j]=near
   }
   start.fill(Infinity);
   const line=(row,fine)=>{
    if(row<0||row>=end)return;
    const d=(row-axis)*sign*s;
    if(d<2||d>horizon)return;
    const k=d<22?0:d<44?1:d<87?2:d<174?3:4;
    const delta=ab*d/(s*steps),offset=row*up;
    let a=side-off*delta;
    for(let j=0;j<count;j++){
     const b=a;a+=delta;
     if(d>=blocked[j])continue;
     const mn=Math.min(a,b)-.02,mx=Math.max(a,b)+.02;
     if(mn<0||mx>=limit-1)continue;
     // Most sectors span just two neighbouring samples.
     const first=offset+Math.floor(mn)*left,last=offset+Math.ceil(mx)*left;
     let lo=Math.min(h[first],h[last]),hi=Math.max(h[first],h[last]);
     for(let i=first+left;i<last;i+=left){
      const t=h[i];
      if(t<lo)lo=t;if(t>hi)hi=t
     }
     const bottom=(lo*.01-p.y-.05)/d-.0004,top=(hi*.01-p.y+.05)/d+.0004;
     // A contour off a tile boundary is exact only inside the first
     // level. Include both side margins and both height extremes.
     if(fine&&d*d+((d*1.5)+s+.2)**2+Math.max(top*top,bottom*bottom)*d*d>(level-.5)**2)continue;
     if(start[j]<bottom)write(base+j,k,start[j],bottom,true);
     if(top<start[j])start[j]=top
    }
   };
   const before=sign>0?Math.ceil(axis+2/s):Math.floor(axis-2/s);
   line(before,true);
   for(let row=(sign>0?Math.ceil(before/edge):Math.floor(before/edge))*edge;row>=0&&row<end&&(row-axis)*sign*s<=horizon;row+=sign*edge)line(row,false)
  }
 };
 // The two distant relief sheets continue beneath central Wembley at
 // -30 m and -60 m. A whole run is invisible if every ray to it has
 // to cross the real ground before leaving an unbroken square of it.
 // Find the shallowest such slope. The innermost square must be below
 // the entire near plane. A missing cell or painted opening limits the
 // square. Stay within the first detail level, so even the lowest point
 // of each triangle is bounded by the corners measured here.
 function buried(eye,far){
  const p=eye.position,E=eye.projectionMatrix.elements;
  if(!eye.isPerspectiveCamera||!E||!(far>0))return 0;
  const near=eye.near*Math.hypot(1,(1+Math.abs(E[8]))/E[0],(1+Math.abs(E[9]))/E[5])+.2;
  if(!(near<s)||p.y<-24)return 0;
  const i=Math.floor((p.x-x0)/s),j=Math.floor((p.z+n0)/s);
  let reach=Math.min(i,j,nx-2-i,nz-2-j,24)*s;
  if(reach<s)return 0;
  for(let k=0;k<holes.length;k+=4){
   const r=Math.max(Math.abs(p.x-holes[k])-holes[k+2],Math.abs(p.z-holes[k+1])-holes[k+3]);
   if(r<reach)reach=r
  }
  let lo=Infinity,hi=-Infinity,slope=0;
  const add=u=>{const y=h[u];if(y<lo)lo=y;if(y>hi)hi=y};
  for(let a=0;a*s<=reach;a++){
   const f=(j-a)*nx+i-a,l=(j+a+1)*nx+i-a,b=a*2+1;
   for(let k=0;k<=b;k++){add(f+k);add(l+k)}
   for(let k=f+nx;k<l;k+=nx){add(k);add(k+b)}
   if(a<1)continue;
   if(a===1&&!(p.y-near>hi*.01))return 0;
   const d=p.y-lo*.01+.25,r=a*s-.25,v=Math.max(d,hi*.01-p.y+.25);
   if(lo< -2600||2*r*r+v*v>=(first/far-.5)**2)break;
   slope=Math.max(slope,r/d)
  }
  return slope
 }
 return {bounds,opening,buried,get holeCount(){return holes.length/4}}
}
