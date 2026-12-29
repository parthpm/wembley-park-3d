/* The tops of buildings form a skyline. A long run of paving, roofs or
   tree crowns can lie behind several adjacent buildings without fitting
   behind any one of them. Cover the whole angular interval, including its
   two ends, before skipping such a run. Work in the four cardinal views.
   Their margins overlap, so an object on a diagonal need not be split.
   No readback, additional render target or occlusion query.

   A ray has coordinates (depth, slope * depth). Along a straight wall
   inverse depth is linear in slope. This gives *bounds* over an interval
   from the two endpoints, even for a very slanted wall. For each distance
   store the lowest slope guaranteed obscured up to the roof across that
   entire interval. An empty sector never hides anything. */
function streetHorizon(){
 const bins=192,step=1/64,offset=bins>>1,stride=4*bins;
 const top=new Float32Array(5*stride);
 let x,y,z,any=false;
 function reset(p){
  x=p.x;y=p.y;z=p.z;top.fill(-Infinity);any=false
 }
 // In front of the origin: d. To the side: u. Only include sectors
 // strictly inside both ends of a segment. Edges stay in the picture.
 function project(face,d0,u0,d1,u1,h){
  if(d0<=0&&d1<=0)return;
  const start=d0<=0?0:Math.max(0,Math.ceil(offset+64*u0/d0+.00001));
  const end=d1<=0?bins:Math.min(bins,Math.floor(offset+64*u1/d1-.00001));
  if(end<=start)return;
  const area=d0*u1-u0*d1;
  if(area<1)return;
  const a=(u1-u0)/area,b=(d0-d1)/area;
  let q=a+b*(start-offset)*step;
  for(let i=start,j=face*bins+start;i<end;i++,j++){
   const v=q;q+=b*step;
   const near=Math.max(q,v),far=Math.min(q,v);
   if(far<1/480||near>1/2)continue;
   // Guard the horizon against roundoff and leave a thin rim visible.
   const r=h*(h>=0?far:near)-.0002;
   let k=far>=1/48?0:far>=1/88?1:far>=1/160?2:far>=1/280?3:4;
   for(let s=j+k*stride;s<top.length;s+=stride)if(r>top[s])top[s]=r;
   any=true
  }
 }
 function insert(ax,az,bx,bz,height){
  const h=height-y;
  project(0,ax,az,bx,bz,h);
  project(1,az,-ax,bz,-bx,h);
  project(2,-ax,-az,-bx,-bz,h);
  project(3,-az,ax,-bz,bx,h)
 }
 function hidden(px,py,pz,rx,ry,rz){
  if(!any)return false;
  const dx=px-x,dz=pz-z;
  let d,r,u,w,face;
  if(Math.abs(dx)>Math.abs(dz)){
   d=Math.abs(dx);r=rx;w=rz;face=dx>=0?0:2;u=dx>=0?dz:-dz
  }else{
   d=Math.abs(dz);r=rz;w=rx;face=dz>=0?1:3;u=dz>=0?-dx:dx
  }
  const close=d-r,away=d+r;
  if(close<=48)return false;
  const a=offset+64*(u-w)/(u<w?close:away),b=offset+64*(u+w)/(u>-w?close:away);
  if(a<0||b>=bins)return false;
  const h=py+ry-y,roof=h/(h>=0?close:away);
  const k=close>480?4:close>280?3:close>160?2:close>88?1:0;
  const m=k*stride+face*bins,last=m+Math.floor(b);
  for(let i=m+Math.floor(a);i<=last;i++)if(top[i]<=roof)return false;
  return true
 }
 return {insert,reset,hidden}
}
