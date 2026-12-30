/* ---------- batching: one draw call per kind of object, holding only the cells that are in view and near enough to matter ---------- */
const POOLS=[],CF=new THREE.Frustum(),CM=new THREE.Matrix4(),CS=new THREE.Sphere();
/* Preserve a cell's original range, detail choice and shadow membership.
   Within that cell, reject smaller groups of rigid instances for the eye
   only. Rows are still in their original order. A group's bounds cover
   the transformed sphere of every member, including off-centre shapes,
   non-uniform scales and rotations. */
function poolParts(cells,M,sphere,span){
 const first=new Int32Array(cells.length+1);
 let n=0;
 for(let i=0;i<cells.length;i++){
  first[i]=n;n+=Math.ceil(cells[i].n/span)
 }
 first[cells.length]=n;
 const st=new Int32Array(n+1),b=new Float32Array(n*6),{x,y,z}=sphere.center,r=sphere.radius;
 let j=0;
 for(const c of cells){
  const end=c.st+c.n;
  for(let i=c.st;i<end;i+=span,j++){
   st[j]=i;
   const to=Math.min(end,i+span)*16;
   for(let k=0;k<3;k++){
    let lo=1e10,hi=-1e10;
    for(let p=i*16+k;p<to;p+=16){
     const a=M[p],d=M[p+4],e=M[p+8];
     const v=a*x+d*y+e*z+M[p+12],s=Math.sqrt(a*a+d*d+e*e)*r;
     if(v-s<lo)lo=v-s;if(v+s>hi)hi=v+s
    }
    b[j*6+k]=(lo+hi)*.5;b[j*6+k+3]=(hi-lo)*.5+.25
   }
  }
 }
 st[j]=M.length/16;
 return {first,st,b,turn:null}
}
// Bound the staging buffers independently of the direction of view.
// Every eligible cell centre is at most reach + radius from the eye.
// That interval spans at most nine grid columns and nine rows. Take
// the largest sum over all such windows, including empty camera cells.
function poolLimit(cells,reach,n){
 if(!(reach>0)||n<1024||cells.length<10)return n;
 let x0=Infinity,z0=Infinity,x1=-Infinity,z1=-Infinity,r=0;
 for(const c of cells){
  x0=Math.min(x0,c.x);z0=Math.min(z0,c.z);
  x1=Math.max(x1,c.x);z1=Math.max(z1,c.z);r=Math.max(r,c.r)
 }
 const scale=4/(reach+r+1),w=Math.floor((x1-x0)*scale)+2,h=Math.floor((z1-z0)*scale)+2;
 if(!(w*h<=131072)||w<=10&&h<=10)return n;
 const sums=new Uint32Array(w*h);
 for(const c of cells){
  const i=Math.floor((c.x-x0)*scale)+1,j=Math.floor((c.z-z0)*scale)+1;
  sums[j*w+i]+=c.n
 }
 let limit=0;
 for(let z=1;z<h;z++)for(let x=1;x<w;x++){
  const i=z*w+x,X=Math.max(0,x-9),Z=Math.max(0,z-9)*w;
  sums[i]+=sums[i-1]+sums[i-w]-sums[i-w-1];
  limit=Math.max(limit,sums[i]-sums[z*w+X]-sums[Z+x]+sums[Z+X])
 }
 return limit
}
function pool(m,cell,maxD=0,minD=0,shD=1){// cells are stored back to back, so showing one is a single block copy
 const e=m.instanceMatrix.array,ic=m.instanceColor&&m.instanceColor!==WHITEI&&m.instanceColor.array,ky=new Map(),n=m.count,of=new Int32Array(n),cells=[];
 if(!m.geometry.boundingSphere)m.geometry.computeBoundingSphere();const bs=m.geometry.boundingSphere,gr=bs.radius+bs.center.length(),M=new Float32Array(n*16),Cc=ic?new Float32Array(n*3):null;
 for(let i=0;i<n;i++){const k=Math.floor(e[i*16+12]/cell)*65536+Math.floor(e[i*16+14]/cell);let c=ky.get(k);if(c===undefined){ky.set(k,c=cells.length);cells.push({st:0,n:0,x:0,y:0,z:0,r:0,b:[1e9,-1e9,1e9,-1e9,1e9,-1e9,0,0,0,0]})}of[i]=c;cells[c].n++}
 let o=0;for(const c of cells){c.st=o;o+=c.n;c.n=0}
 for(let i=0;i<n;i++){const c=cells[of[i]],b=c.b,p=i*16,q=(c.st+c.n)*16;for(let k=0;k<16;k++)M[q+k]=e[p+k];if(ic){const a=(c.st+c.n)*3;Cc[a]=ic[i*3];Cc[a+1]=ic[i*3+1];Cc[a+2]=ic[i*3+2]}c.n++;
  const x=e[p+12],y=e[p+13],z=e[p+14];if(x<b[0])b[0]=x;if(x>b[1])b[1]=x;if(y<b[2])b[2]=y;if(y>b[3])b[3]=y;if(z<b[4])b[4]=z;if(z>b[5])b[5]=z;for(let k=0;k<12;k+=4){const s=e[p+k]*e[p+k]+e[p+k+1]*e[p+k+1]+e[p+k+2]*e[p+k+2];if(s>b[6])b[6]=s}
  // Extents in world coordinates. The length of a row of the linear
  // transform gives the exact support of a unit ball on that axis.
  for(let k=0;k<3;k++){const u=p+k,s=e[u]*e[u]+e[u+4]*e[u+4]+e[u+8]*e[u+8];if(s>b[7+k])b[7+k]=s}
 }
 // Preserve the old sphere for range, detail changes and shadows.
 // The second test is for rigid instances with no vertex displacement.
 const kind=m.userData.x;
 const tight=!m.material.isShaderMaterial&&['far','farL','slab','tube','bal0','bal1','bal2','tint'].includes(kind)?new Float32Array(3*cells.length):null;
 let j=0;
 for(const c of cells){const b=c.b;c.x=(b[0]+b[1])/2;c.y=(b[2]+b[3])/2;c.z=(b[4]+b[5])/2;c.r=Math.sqrt((b[1]-b[0])**2+(b[3]-b[2])**2+(b[5]-b[4])**2)/2+gr*Math.sqrt(b[6]);if(tight){for(let k=0;k<3;k++)tight[j++]=(b[2*k+1]-b[2*k])*.5+gr*Math.sqrt(b[7+k])}
  c.b=null/* not delete: see visible in 00_imports.js */}
 const cap=m.castShadow?n:poolLimit(cells,maxD,n);
 const mk=cast=>{const q=new THREE.InstancedMesh(m.geometry,m.material,cap);if(ic)q.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(cap*3),3);q.instanceMatrix.setUsage(THREE.DynamicDrawUsage);q.customDepthMaterial=m.customDepthMaterial;q.castShadow=cast&&m.castShadow;q.receiveShadow=m.receiveShadow;q.renderOrder=m.renderOrder;q.userData={...m.userData,tile:0};q.frustumCulled=false;q.count=0;scene.add(q);return q};
 m.geometry.userData.many=n>300;/* 01f_fewer_corners.js */
 const parts=tight?poolParts(cells,M,bs,kind==='far'||kind==='farL'?8:5):null;
 POOLS.push({M,Cc,cells,tight,parts,maxD:maxD||1e9,minD,near:mk(true),far:m.castShadow&&(maxD===0||maxD>140)?mk(false):null,h:-1});scene.remove(m);m.dispose()}
function poolAll(){if(!Q.has('notile'))for(const m of scene.children.slice()){if(!m.isInstancedMesh||!m.count||m.frustumCulled===false&&!m.userData.tile||Array.isArray(m.material))continue;const x=m.userData.x||'';if(x==='ppl'||m===sigHead||m.lit||m.userData.live)continue;
 if(m===railMesh)continue;const R=x==='tube'?[45,0]:x==='farL'?[260,0,900]:x==='far'?[200,900]:x==='tuft'?[14,85]:x==='shrub'?[28,380]:x==='leafN'?[20,42]:x==='leafF'?[20,0,42]:x==='carN'?[10,34]:x==='carF'?[10,420,34]:x==='bike'?[20,70]:x==='balKit'?[24,96]:x==='bal0'?[30,190]:x==='bal1'||x==='bal2'?[60,620]:x==='leaf'?[40,0]:x==='trunk'?[40,300]:x==='sleep'?[60,380]:x==='slab'?[80,800]:m.count>60?[60,900]:null;if(R)pool(m,...R)}
scene.traverse(m=>{if(m.isMesh&&!m.userData.live&&!m.parent?.userData.live&&m.matrixAutoUpdate&&m.isInstancedMesh){m.updateMatrix();m.matrixAutoUpdate=false}})}
poolAll();
/* Asked some ten thousand times a second (trees, people, cars): the six planes of the view stand in one flat list, CF spelled out, and nothing has to be looked up on the way */
const camSees=(x,y,z,r)=>{const F=_poolF,m=-r;return!(F[0]*x+F[1]*y+F[2]*z+F[3]<m||F[4]*x+F[5]*y+F[6]*z+F[7]<m||F[8]*x+F[9]*y+F[10]*z+F[11]<m||F[12]*x+F[13]*y+F[14]*z+F[15]<m||F[16]*x+F[17]*y+F[18]*z+F[19]<m||F[20]*x+F[21]*y+F[22]*z+F[23]<m)&&!(OCC.n&&OCC.hid(x,y,z,r))};
/* A far object has no roll or pitch. Nine terms specify its affine
   transform exactly (including a kerb's slope). Hundreds of thousands
   of instances use the same handful of paint colours. Expand only the
   runs about to be sent to the card, in their original order. */
function farRows(store,A,B,start,end,offset){
 const {pose,colours,tint}=store;
 for(let i=start,j=offset;i<end;i++,j++){
  const p=i*9,k=j*16;
  A[k]=pose[p];A[k+1]=pose[p+1];A[k+2]=pose[p+2];A[k+3]=0;
  A[k+4]=0;A[k+5]=pose[p+3];A[k+6]=A[k+7]=0;
  A[k+8]=pose[p+4];A[k+9]=0;A[k+10]=pose[p+5];A[k+11]=0;
  A[k+12]=pose[p+6];A[k+13]=pose[p+7];A[k+14]=pose[p+8];A[k+15]=1;
  const c=tint[i]*3,b=j*3;
  B[b]=colours[c];B[b+1]=colours[c+1];B[b+2]=colours[c+2]
 }
}
// APP.lab() and the route survey can ask for all the original rows.
function farTable(P){
 const open=()=>{
  const n=P.packed.tint.length,M=new Float32Array(n*16),Cc=new Float32Array(n*3);
  farRows(P.packed,M,Cc,0,n,0);
  Object.defineProperties(P,{M:{value:M,writable:true},Cc:{value:Cc,writable:true}});
  P.packed=null
 };
 return Object.defineProperties(P,{
  M:{configurable:true,enumerable:true,get(){open();return this.M}},
  Cc:{configurable:true,enumerable:true,get(){open();return this.Cc}}
 })
}
/* Every frame, for each pool: which cells are in reach and in view? The cells' numbers stand in flat arrays and the test is spelled out, so asking a few thousand cells makes no litter. */
// For a short stretch of the ride, most of the district is still
// behind the camera or too far away. Keep a generous list, in the
// original order. All final range, detail and shadow tests still run.
let poolJump=false,poolTurns=0,poolEye=0;
function cellWindow(owner,a,stride,px,py,pz,maxD,minD){
 const F=_poolF;
 let w=owner.window;
 if(!w||w.source!==a)owner.window=w={source:a,rows:new Uint32Array(a.length/stride),planes:new Float64Array(24),eye:0,n:0,x:0,y:0,z:0,maxD:undefined,minD:undefined};
 // A sustained turn about a fixed eye changes only the frustum.
 // Reuse the same storage for a list valid in every direction.
 // Keep room for the largest possible plant shadow margin. The
 // exact frustum, plant and moving shadow tests still run below.
 if(poolTurns>=2&&px===_poolPos.x&&py===_poolPos.y&&pz===_poolPos.z){
  if(w.eye===poolEye&&w.maxD===maxD&&w.minD===minD)return w;
  const pad=stride===5?16:0;
  let n=0;
  for(let j=0,k=0;j<a.length;j+=stride,k++){
   const x=a[j],y=a[j+1],z=a[j+2],r=a[j+3],dx=x-px,dy=y-py,dz=z-pz;
   const d=Math.sqrt(dx*dx+dy*dy+dz*dz)-r;
   if(d>maxD+.01||minD&&d<minD-.01||OCC.n&&OCC.hid(x,y,z,r+pad))continue;
   w.rows[n++]=k
  }
  w.eye=poolEye;w.n=n;w.maxD=maxD;w.minD=minD;return w
 }
 if(w.eye){w.eye=0;w.maxD=undefined}
 const G=w.planes,step=12,slope=.12;
 if(w.maxD===maxD&&w.minD===minD&&
   (w.x-px)**2+(w.y-py)**2+(w.z-pz)**2<=step*step){
  let j=0;
  for(;j<24;j+=4){
   const x=F[j]-G[j],y=F[j+1]-G[j+1],z=F[j+2]-G[j+2];
   // At the reference eye, this plane moves at most 'step'.
   // A point d away can gain at most a further d times the
   // change in plane normal, by Cauchy-Schwarz.
   if(!(x*x+y*y+z*z<=slope*slope&&x*w.x+y*w.y+z*w.z+F[j+3]-G[j+3]<=step))break
  }
  if(j===24)return w
 }
 // During a fast turn the list would need rebuilding almost at once.
 if(poolJump)return null;
 w.x=px;w.y=py;w.z=pz;w.maxD=maxD;w.minD=minD;G.set(F);
 let n=0;
 for(let i=0,k=0;i<a.length;i+=stride,k++){
  const x=a[i],y=a[i+1],z=a[i+2],r=a[i+3];
  const dx=x-px,dy=y-py,dz=z-pz,d=Math.sqrt(dx*dx+dy*dy+dz*dz);
  if(d-r>maxD+step+.01||minD&&d-r<minD-step-.01)continue;
  // 16 m covers the largest extra shadow margin in Grove.update.
  const limit=-(r+16.01+step+slope*d);
  let j=0;
  for(;j<24;j+=4)if(F[j]*x+F[j+1]*y+F[j+2]*z+F[j+3]<limit)break;
  if(j===24)w.rows[n++]=k
 }
 w.n=n;return w
}
// Walls, terrain and skyline at a fixed eye do not rotate with
// the lens. Remember a group's result only after a frustum hit.
// Zero is unknown, one is clear, two is hidden.
function turnBlocks(P,panels,sky){
 if(!panels&&!sky||panels&&panels.version===undefined)return null;
 const parts=P.parts,m=parts.turn??={rows:new Uint8Array(parts.st.length-1)};
 const version=panels&&panels.version;
 if(m.eye!==poolEye||m.source!==P.f||m.panels!==panels||m.version!==version||m.sky!==sky){
  m.eye=poolEye;m.source=P.f;m.panels=panels;m.version=version;m.sky=sky;
  m.rows.fill(0)
 }
 return m.rows
}
const _poolF=new Float64Array(24).map((v,i)=>i%4?0:1),poolFlat=P=>{const n=P.cells.length,a=P.f=new Float64Array(n*4);P.cells.forEach((c,i)=>{a[i*4]=c.x;a[i*4+1]=c.y;a[i*4+2]=c.z;a[i*4+3]=c.r});P.lastView=0;P.vis=new Int32Array((P.parts?P.parts.st.length:n)*2);return a},
 poolFill=(P,q,t,nv,same=0)=>{
  const A=q.instanceMatrix.array,B=(P.packed||P.Cc)&&q.instanceColor?.array,V=P.vis,st=P.tight&&P.parts?.st;
  let o=0,from=0;
  for(let i=0;i<nv;i+=2)if(V[i+1]===t){
   const j=V[i],start=st?st[j]:P.cells[j].st;
   let e=i+2;
   // Group adjacent records. Keep any matching prefix in place.
   while(e<nv&&V[e+1]===t&&V[e]===V[e-2]+1)e+=2;
   const k=V[e-2],end=st?st[k+1]:P.cells[k].st+P.cells[k].n,m=end-start;
   if(e<=same)from=o+m;
   else if(P.packed)farRows(P.packed,A,B,start,end,o);
   else{
    A.set(P.M.subarray(start*16,end*16),o*16);
    if(B)B.set(P.Cc.subarray(start*3,end*3),o*3)
   }
   o+=m;i=e-2
  }
  q.count=o;q.visible=o>0;
  if(o>from){
   poolSend(q.instanceMatrix,from*16,o*16);
   if(B)poolSend(q.instanceColor,from*3,o*3)
  }
 },
 poolSend=(a,start,end)=>{
  // The camera may change twice before a draw. A pending range
  // could cover earlier rows, so refresh the whole prefix then.
  if(a.updateRanges.length){a.clearUpdateRanges();start=0}
  a.addUpdateRange(start,end-start);a.needsUpdate=true
 },
 _poolAbs=new Float64Array(24),
 poolOutside=(x,y,z,w,h,l)=>{
  const f=_poolF,a=_poolAbs;
  for(let j=0;j<24;j+=4){
   if(f[j]*x+f[j+1]*y+f[j+2]*z+f[j+3]<-a[j]*w-a[j+1]*h-a[j+2]*l)return true
  }
  return false
 },
 poolSee=(P,SR,px,py,pz,refresh=true,view=0)=>{const a=P.f||poolFlat(P),n=a.length>>2,V=P.vis,F=_poolF,maxD=P.maxD,minD=P.minD,cast=P.near.castShadow,far=!!P.far;
  const box=P.tight,sky=OCC.n&&OCC.sky,parts=box&&P.parts;
  const panels=parts&&OCC.n&&CUT.screen(cam);
  // Reuse only a fully refreshed list in exactly the same view.
  // Newly measured buildings and late openings in the ground have
  // independent versions. Ordinary moving shadows stay on the full path.
  if(view&&!cast&&(!panels||panels.version!==undefined)){
   if(P.lastView===view&&P.lastD===maxD&&P.lastMin===minD&&
      P.lastPanels===panels&&P.lastVersion===(panels&&panels.version))return;
   P.lastD=maxD;P.lastMin=minD;P.lastPanels=panels;P.lastVersion=panels&&panels.version;
   P.lastView=refresh?view:0
  }else P.lastView=0;
  // Preserve the schedule for distance, detail and shadow decisions.
  // Only the finer test, with tighter margins, needs this frame's eye.
  const coarse=parts&&(parts.coarse??=new Uint32Array(n));
  let same=Math.max(0,P.h),nv=0;
  if(refresh||!coarse||parts.total===undefined){
   let total=0;
   const list=n<128?null:cellWindow(P,a,4,px,py,pz,maxD,minD),end=list?list.n:n,fixed=!!list?.eye;
   for(let u=0;u<end;u++){const i=list?list.rows[u]:u,j=i*4,x=a[j],y=a[j+1],z=a[j+2],r=a[j+3],dx=x-px,dy=y-py,dz=z-pz,d=Math.sqrt(dx*dx+dy*dy+dz*dz)-r;if(d>maxD||minD&&d<minD)continue;const near=d<SR&&cast&&(!far||shSees(x,y,z,r)),lim=-(r+(near?9:3));
    if(F[0]*x+F[1]*y+F[2]*z+F[3]<lim||F[4]*x+F[5]*y+F[6]*z+F[7]<lim||F[8]*x+F[9]*y+F[10]*z+F[11]<lim||F[12]*x+F[13]*y+F[14]*z+F[15]<lim||F[16]*x+F[17]*y+F[18]*z+F[19]<lim||F[20]*x+F[21]*y+F[22]*z+F[23]<lim)continue;
    if(!fixed&&OCC.n&&OCC.hid(x,y,z,r))continue;
    if(box&&!near){
     const w=box[i*3]+3,h=box[i*3+1]+3,l=box[i*3+2]+3;
     if(poolOutside(x,y,z,w,h,l)||d>150&&sky&&sky.hidden(x,y,z,w,h,l))continue
    }
    if(coarse){
     coarse[total++]=(i<<2)|(near?1:0)|(d>150?2:0);
     continue
    }
    const t=near||!far?0:1;
    if(V[nv]!==i||V[nv+1]!==t){if(nv<same)same=nv;V[nv]=i;V[nv+1]=t}
    nv+=2
   }
   if(coarse)parts.total=total
  }
  const remembered=parts&&view&&refresh&&!cast&&poolTurns>=2?turnBlocks(P,panels,sky):null;
  if(parts)for(let a=0;a<parts.total;a++){
   const packed=coarse[a],i=packed>>2,near=packed&1,t=near||!far?0:1;
   const end=parts.first[i+1];
   for(let k=parts.first[i];k<end;k++){
    if(!near){
     const b=parts.b,j=k*6,x=b[j],y=b[j+1],z=b[j+2],w=b[j+3],h=b[j+4],l=b[j+5];
     if(remembered&&remembered[k]===2||poolOutside(x,y,z,w,h,l))continue;
     if(!remembered||!remembered[k]){
      const hidden=panels&&panels.hidden(x,y,z,w,h,l)||sky&&(packed&2)&&sky.hidden(x,y,z,w,h,l);
      if(remembered)remembered[k]=hidden?2:1;
      if(hidden)continue
     }
    }
    if(V[nv]!==k||V[nv+1]!==t){if(nv<same)same=nv;V[nv]=k;V[nv+1]=t}
    nv+=2
   }
  }
  if(same===nv&&nv===P.h)return;
  if(P.near.userData.x==='farlife')same=0; // 18d_shop_clear may still edit these rows.
  P.h=nv;poolFill(P,P.near,0,nv,same);if(far)poolFill(P,P.far,1,nv,same)};
// Stagger small changes. On a camera cut or fast turn the old
// list no longer describes either half of the view.
const _poolPos=new THREE.Vector3(),_poolRot=new THREE.Quaternion();
let _tl=0,_poolView=0,_poolSeen=-1;function cullTiles(){cam.updateMatrixWorld();CF.setFromProjectionMatrix(CM.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));const p=cam.position;const fast=p.distanceToSquared(_poolPos)>1||Math.abs(cam.quaternion.dot(_poolRot))<.99996;
 poolJump=fast;const moved=!p.equals(_poolPos);let changed=moved;_poolPos.copy(p);_poolRot.copy(cam.quaternion);OCC.set(p,p.distanceToSquared(OCC.e)>400);const SR=Math.max(125,(sun.shadow.camera.right||80)*1.65);_tl++;
 for(let i=0;i<6;i++){
  const q=CF.planes[i],j=i*4,f=_poolF;
  if(!changed&&(f[j]!==q.normal.x||f[j+1]!==q.normal.y||f[j+2]!==q.normal.z||f[j+3]!==q.constant))changed=true;
  f[j]=q.normal.x;f[j+1]=q.normal.y;f[j+2]=q.normal.z;f[j+3]=q.constant
 }
 if(moved||_poolSeen!==OCC.version||OCC.version===undefined){poolTurns=0;poolEye++}
 else poolTurns=fast?poolTurns+1:0;
 if(changed||_poolSeen!==OCC.version){_poolView++;_poolSeen=OCC.version}
 for(let i=0;i<24;i++)_poolAbs[i]=Math.abs(_poolF[i]);
 for(let pi=0;pi<POOLS.length;pi++){
  const refresh=(pi+_tl)%2===0||_tl<=4||fast;
  if(refresh||POOLS[pi].parts)poolSee(POOLS[pi],SR,p.x,p.y,p.z,refresh,_poolSeen===undefined?0:_poolView)
 }
 stillSee()}
