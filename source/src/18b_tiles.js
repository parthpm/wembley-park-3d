/* ---------- batching: one draw call per kind of object, holding only the cells that are in view and near enough to matter ---------- */
const POOLS=[],CF=new THREE.Frustum(),CM=new THREE.Matrix4(),CS=new THREE.Sphere();
function pool(m,cell,maxD=0,minD=0,shD=1){// cells are stored back to back, so showing one is a single block copy
 const e=m.instanceMatrix.array,ic=m.instanceColor&&m.instanceColor!==WHITEI&&m.instanceColor.array,ky=new Map(),n=m.count,of=new Int32Array(n),cells=[];
 if(!m.geometry.boundingSphere)m.geometry.computeBoundingSphere();const bs=m.geometry.boundingSphere,gr=bs.radius+bs.center.length(),M=new Float32Array(n*16),Cc=ic?new Float32Array(n*3):null;
 for(let i=0;i<n;i++){const k=Math.floor(e[i*16+12]/cell)*65536+Math.floor(e[i*16+14]/cell);let c=ky.get(k);if(c===undefined){ky.set(k,c=cells.length);cells.push({st:0,n:0,x:0,y:0,z:0,r:0,b:[1e9,-1e9,1e9,-1e9,1e9,-1e9,0]})}of[i]=c;cells[c].n++}
 let o=0;for(const c of cells){c.st=o;o+=c.n;c.n=0}
 for(let i=0;i<n;i++){const c=cells[of[i]],b=c.b,p=i*16,q=(c.st+c.n)*16;for(let k=0;k<16;k++)M[q+k]=e[p+k];if(ic){const a=(c.st+c.n)*3;Cc[a]=ic[i*3];Cc[a+1]=ic[i*3+1];Cc[a+2]=ic[i*3+2]}c.n++;
  const x=e[p+12],y=e[p+13],z=e[p+14];if(x<b[0])b[0]=x;if(x>b[1])b[1]=x;if(y<b[2])b[2]=y;if(y>b[3])b[3]=y;if(z<b[4])b[4]=z;if(z>b[5])b[5]=z;for(let k=0;k<12;k+=4){const s=e[p+k]*e[p+k]+e[p+k+1]*e[p+k+1]+e[p+k+2]*e[p+k+2];if(s>b[6])b[6]=s}}
 for(const c of cells){const b=c.b;c.x=(b[0]+b[1])/2;c.y=(b[2]+b[3])/2;c.z=(b[4]+b[5])/2;c.r=Math.sqrt((b[1]-b[0])**2+(b[3]-b[2])**2+(b[5]-b[4])**2)/2+gr*Math.sqrt(b[6]);c.b=null/* not delete: see visible in 00_imports.js */}
 const mk=cast=>{const q=new THREE.InstancedMesh(m.geometry,m.material,n);if(ic)q.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(n*3),3);q.instanceMatrix.setUsage(THREE.DynamicDrawUsage);q.customDepthMaterial=m.customDepthMaterial;q.castShadow=cast&&m.castShadow;q.receiveShadow=m.receiveShadow;q.renderOrder=m.renderOrder;q.userData={...m.userData,tile:0};q.frustumCulled=false;q.count=0;scene.add(q);return q};
 m.geometry.userData.many=n>300;/* 01f_fewer_corners.js */
 POOLS.push({M,Cc,cells,maxD:maxD||1e9,minD,near:mk(true),far:m.castShadow&&(maxD===0||maxD>140)?mk(false):null,h:-1});scene.remove(m);m.dispose()}
function poolAll(){if(!Q.has('notile'))for(const m of scene.children.slice()){if(!m.isInstancedMesh||!m.count||m.frustumCulled===false&&!m.userData.tile||Array.isArray(m.material))continue;const x=m.userData.x||'';if(x==='ppl'||m===sigHead||m.lit||m.userData.live)continue;
 if(m===railMesh)continue;const R=x==='tube'?[45,0]:x==='farL'?[260,0,900]:x==='far'?[200,900]:x==='tuft'?[14,85]:x==='shrub'?[28,380]:x==='leafN'?[20,42]:x==='leafF'?[20,0,42]:x==='carN'?[10,34]:x==='carF'?[10,420,34]:x==='bike'?[20,70]:x==='bal0'?[30,190]:x==='bal1'||x==='bal2'?[60,620]:x==='leaf'?[40,0]:x==='trunk'?[40,300]:x==='sleep'?[60,380]:x==='slab'?[80,800]:m.count>60?[60,900]:null;if(R)pool(m,...R)}
scene.traverse(m=>{if(m.isMesh&&!m.userData.live&&!m.parent?.userData.live&&m.matrixAutoUpdate&&m.isInstancedMesh){m.updateMatrix();m.matrixAutoUpdate=false}})}
poolAll();
/* Asked some ten thousand times a second (trees, people, cars): the six planes of the view stand in one flat list, CF spelled out, and nothing has to be looked up on the way */
const camSees=(x,y,z,r)=>{const F=_poolF,m=-r;return!(F[0]*x+F[1]*y+F[2]*z+F[3]<m||F[4]*x+F[5]*y+F[6]*z+F[7]<m||F[8]*x+F[9]*y+F[10]*z+F[11]<m||F[12]*x+F[13]*y+F[14]*z+F[15]<m||F[16]*x+F[17]*y+F[18]*z+F[19]<m||F[20]*x+F[21]*y+F[22]*z+F[23]<m)&&!(OCC.n&&OCC.hid(x,y,z,r))};
/* Every frame, for each pool: which cells are in reach and in view? The cells' numbers stand in flat arrays and the test is spelled out, so asking a few thousand cells makes no litter. */
const _poolF=new Float64Array(24).map((v,i)=>i%4?0:1),poolFlat=P=>{const n=P.cells.length,a=P.f=new Float64Array(n*4);P.cells.forEach((c,i)=>{a[i*4]=c.x;a[i*4+1]=c.y;a[i*4+2]=c.z;a[i*4+3]=c.r});P.vis=new Int32Array(n*2);return a},
 poolFill=(P,q,t,nv)=>{const A=q.instanceMatrix.array,B=P.Cc&&q.instanceColor?.array,V=P.vis;let o=0;for(let i=0;i<nv;i+=2)if(V[i+1]===t){const c=P.cells[V[i]];let e=i+2,m=c.n;/* neighbours in the store go over as one block */while(e<nv&&V[e+1]===t&&P.cells[V[e]].st===c.st+m){m+=P.cells[V[e]].n;e+=2}A.set(P.M.subarray(c.st*16,(c.st+m)*16),o*16);if(B)B.set(P.Cc.subarray(c.st*3,(c.st+m)*3),o*3);o+=m;i=e-2}q.count=o;q.visible=o>0;if(o){q.instanceMatrix.clearUpdateRanges();q.instanceMatrix.addUpdateRange(0,o*16);q.instanceMatrix.needsUpdate=true;if(B){q.instanceColor.clearUpdateRanges();q.instanceColor.addUpdateRange(0,o*3);q.instanceColor.needsUpdate=true}}},
 poolSee=(P,SR,px,py,pz)=>{const a=P.f||poolFlat(P),n=a.length>>2,V=P.vis,F=_poolF,maxD=P.maxD,minD=P.minD,cast=P.near.castShadow,far=!!P.far;let h=17,nv=0;
  for(let i=0;i<n;i++){const j=i*4,x=a[j],y=a[j+1],z=a[j+2],r=a[j+3],dx=x-px,dy=y-py,dz=z-pz,d=Math.sqrt(dx*dx+dy*dy+dz*dz)-r;if(d>maxD||minD&&d<minD)continue;const near=d<SR&&cast&&(!far||shSees(x,y,z,r)),lim=-(r+(near?9:3));
   if(F[0]*x+F[1]*y+F[2]*z+F[3]<lim||F[4]*x+F[5]*y+F[6]*z+F[7]<lim||F[8]*x+F[9]*y+F[10]*z+F[11]<lim||F[12]*x+F[13]*y+F[14]*z+F[15]<lim||F[16]*x+F[17]*y+F[18]*z+F[19]<lim||F[20]*x+F[21]*y+F[22]*z+F[23]<lim)continue;
   if(OCC.n&&OCC.hid(x,y,z,r))continue;const t=near||!far?0:1;V[nv]=i;V[nv+1]=t;nv+=2;h=Math.imul(h,31)+i*2+t|0}
  if(h===P.h)return;P.h=h;poolFill(P,P.near,0,nv);if(far)poolFill(P,P.far,1,nv)};
let _tl=0;function cullTiles(){cam.updateMatrixWorld();CF.setFromProjectionMatrix(CM.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));const p=cam.position;OCC.set(p,p.distanceToSquared(OCC.e)>400);const SR=Math.max(125,(sun.shadow.camera.right||80)*1.65);_tl++;
 for(let i=0;i<6;i++){const q=CF.planes[i];_poolF[i*4]=q.normal.x;_poolF[i*4+1]=q.normal.y;_poolF[i*4+2]=q.normal.z;_poolF[i*4+3]=q.constant}
 for(let pi=0;pi<POOLS.length;pi++)if((pi+_tl)%2===0||_tl<=4)poolSee(POOLS[pi],SR,p.x,p.y,p.z);stillSee()}
