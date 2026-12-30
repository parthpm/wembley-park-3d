/* Shop interiors are drawn through a rectangular opening. In the pixel
   shader (16d_rooms) a ray is clipped against the front at z = -.20 m in
   shop space. Test that same opening before submitting furniture. Keep a
   generous border, ignore the near plane (a rider may lean into a window)
   and leave every room furnished, even while the rider looks away. */
CUT.windows=(mesh,slots,paged=false)=>{
 const F=new THREE.Frustum(),M=new THREE.Matrix4();
 const ranges={n:0,k:0,S:new Int32Array(slots),N:new Int32Array(slots),O:new Int32Array(slots)};
 const list=[];
 const visible=(s,p,panels)=>{
  const r=s.r,dx=p.x-r.x,dn=-p.z-r.n,f=dx*r.ox+dn*r.on;
  if(f<.19)return false;
  // Outside the blend, every fine vertex is sent to one point in 16d_rooms.
  if(s.detail&&dx*dx+dn*dn>(RO.NEAR-.98)**2)return false;
  if(f<.5||s.protrudes)return true;
  const a=r.pane,mid=(a[0]+a[1])*.5,w=(a[1]-a[0])*.5+.24,h=a[3]*.5;
  const x=r.x+mid*r.rx+.2*r.ox,y=r.y+h,z=-r.n-mid*r.rn-.2*r.on;
  for(let i=0;i<4;i++){
   const q=F.planes[i],n=q.normal;
   const l=w*Math.abs(n.x*r.rx-n.z*r.rn)+(h+.24)*Math.abs(n.y);
   if(x*n.x+y*n.y+z*n.z+q.constant < -l-.06)return false
  }
  // Behind the pane, every ray through the furniture also passes this
  // rectangle. An opaque wall hiding its entire width and height hides
  // the room too. Keep protruding stock and all close-ups unconditionally.
  if(panels&&panels.hidden(x,y,z,Math.abs(r.rx)*w+.24,h+.24,Math.abs(r.rn)*w+.24,true))return false;
  return true
 };
 mesh.onBeforeRender=(_r,_s,c)=>{
  if(!list.length)return;
  // The packed export path is in draw order already. Paged rooms must
  // still use the range table when a camera asks to see every room.
  const select=!CUT.off&&c.isPerspectiveCamera;
  const panels=select&&CUT.screen&&c===cam&&OCC.n>0&&!Q.has('allrooms')?CUT.screen(c):null;
  if(!select&&!paged)return;
  if(select)F.setFromProjectionMatrix(M.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse));
  let end=0,k=0,m=0;
  const {S,N}=ranges;
  for(const s of list){
   if(!select||visible(s,c.position,panels)){
    const start=paged?s.i:end;
    if(k&&S[k-1]+N[k-1]===start)N[k-1]+=s.n;
    else{S[k]=start;N[k++]=s.n}
    m+=s.n
   }
   end+=s.n
  }
  RO.submitted=m/3;
  if(m===end&&(!paged||k===1&&S[0]===0))return;
  ranges.k=k;ranges.n=end;CUT.now=ranges
 };
 mesh.onAfterRender=()=>{CUT.now=null};
 return list
};
