/* Shop interiors are drawn through a rectangular opening. In the pixel
   shader (16d_rooms) a ray is clipped against the front at z = -.20 m in
   shop space. Test that same opening before submitting furniture. Keep a
   generous border, ignore the near plane (a rider may lean into a window)
   and leave every room furnished, even while the rider looks away. */
CUT.windows=(mesh,slots)=>{
 const F=new THREE.Frustum(),M=new THREE.Matrix4();
 const ranges={n:0,k:0,S:new Int32Array(slots),N:new Int32Array(slots),O:new Int32Array(slots)};
 const list=[];
 const visible=(s,p)=>{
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
  return true
 };
 mesh.onBeforeRender=(_r,_s,c)=>{
  if(CUT.off||!c.isPerspectiveCamera||!list.length)return;
  F.setFromProjectionMatrix(M.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse));
  let end=0,k=0,m=0;
  const {S,N}=ranges;
  for(const s of list){
   if(visible(s,c.position)){
    if(k&&S[k-1]+N[k-1]===end)N[k-1]+=s.n;
    else{S[k]=end;N[k++]=s.n}
    m+=s.n
   }
   end+=s.n
  }
  RO.submitted=m/3;
  if(m===end)return;
  ranges.k=k;ranges.n=end;CUT.now=ranges
 };
 mesh.onAfterRender=()=>{CUT.now=null};
 return list
};
