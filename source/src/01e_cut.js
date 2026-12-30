/* ---------- only the part of a large shape that is in the picture ----------
   Paving, roofs, walls and fittings are each one large shape, so that one order draws them all; but then the card also works through every corner of them that lies behind you, and for the
   shadow picture through everything outside its box. A shape is written building by building, so neighbours in the list are neighbours in the town: the list is divided into short runs,
   each with a ball round it, and one order sends only the runs whose ball touches the view. These cuts keep the order of the triangles in the mesh. The large town meshes arrive in street order (01e_district.js).
   CUT.take(mesh) measures a shape while its corners are still in memory (00c_memory.js lets them go afterwards); how it is drawn is decided at each draw, for the camera of that draw. */
const CUT={screen(eye){
  const w=CUT.wall;
  if(!w||!w.parent||!w.visible||!w.material.visible||!w.layers.test(eye.layers))return null;
  const t=CUT.surface,g=CUT.ridges;
  // The scrolling floor cache can change after the view is chosen.
  // Only use the full ground sheet when it stays in the same pass.
  const land=g&&!FLOOR.on&&t?.parent&&t.visible&&t.layers.test(eye.layers)&&t.material.visible&&t.material.depthWrite&&t.material.userData.k==='pave';
  if(land&&!g.masked&&t.material.userData.u?.uHole.value){
   g.opening(HOLES);
   g.masked=true
  }
  CUT.panels.reset(eye.position,land?g:null,CUT.far);
  return CUT.panels
 },L:[],now:null,off:Q.has('nocut'),was:new WeakMap(),PAD:.6,far:1/* over 1: the coarser versions begin nearer */};
{const gl=renderer.getContext(),X=!Q.has('single')&&renderer.extensions.get('WEBGL_multi_draw'),dA=gl.drawArrays,dE=gl.drawElements,M=new THREE.Matrix4(),F=new Float64Array(24),abs=new Float64Array(24),none=THREE.Object3D.prototype,
 // Keep pairs of triangles together, or a complete house when the
 // survey supplies its seed. End a run where the enclosing box grows
 // abruptly. For a terrain sheet, use the actual tile boundaries.
 runs=g=>{
  const P=g.attributes.position,A=P.array,s=P.itemSize,I=g.index?.array,n=I?I.length:P.count;
  const sheet=g.userData.sheet,seed=I&&g.attributes.aK?.array;
  const out=[],box=[];
  let st=0,a=1e9,b=1e9,c=1e9,d=-1e9,e=-1e9,f=-1e9;
  const end=at=>{
   out.push(st,at-st,(a+d)*.5,(b+e)*.5,(c+f)*.5,Math.sqrt((d-a)**2+(e-b)**2+(f-c)**2)*.5);
   box.push((d-a)*.5,(e-b)*.5,(f-c)*.5)
  };
  for(let i=0,t=0;i<n;){
   let z=Math.min(n,i+6);
   if(sheet)z=sheet[++t];
   else if(seed){
    const k=seed[2*I[i]+1];
    z=i+3;
    while(z<n&&z<i+96&&seed[2*I[z]+1]===k)z+=3
   }
   let p=1e9,q=1e9,r=1e9,u=-1e9,v=-1e9,w=-1e9;
   for(let j=i;j<z;j++){
    const k=(I?I[j]:j)*s,x=A[k],y=A[k+1],o=A[k+2];
    if(x<p)p=x;if(x>u)u=x;if(y<q)q=y;if(y>v)v=y;if(o<r)r=o;if(o>w)w=o
   }
   if(i>st){
    const D=(Math.max(d,u)-Math.min(a,p))**2+(Math.max(e,v)-Math.min(b,q))**2+(Math.max(f,w)-Math.min(c,r))**2;
    if(sheet||i-st>=384||D>14*14&&D>1.35*Math.max((d-a)**2+(e-b)**2+(f-c)**2,(u-p)**2+(v-q)**2+(w-r)**2)){
     end(i);st=i;a=p;b=q;c=r;d=u;e=v;f=w;i=z;continue
    }
   }
   a=Math.min(a,p);b=Math.min(b,q);c=Math.min(c,r);d=Math.max(d,u);e=Math.max(e,v);f=Math.max(f,w);i=z
  }
  end(n);
  const m=out.length/6,R={m,n,box:new Float32Array(box),st:new Int32Array(m+1),s:new Float32Array(m*4),gap:sheet?0:seed?72:42};
  for(let i=0;i<m;i++){R.st[i]=out[i*6];for(let k=0;k<4;k++)R.s[i*4+k]=out[i*6+2+k]}
  R.st[m]=n;
  g.userData.sheet=null;
  return R
 },
 // Thin roofs and strips of ground can occupy a tiny part of the
 // enclosing sphere. Project the three half extents on each plane.
 // These bounds are still local to the mesh, as are the planes.
 reject=(x,y,z,w,h,d)=>{
  for(let i=0;i<24;i+=4)if(F[i]*x+F[i+1]*y+F[i+2]*z+F[i+3]<-abs[i]*w-abs[i+1]*h-abs[i+2]*d)return true;
  return false
 },
 see=(o,cam_)=>{if(CUT.off)return;const R=o.userData.cut,E=M.multiplyMatrices(cam_.projectionMatrix,cam_.matrixWorldInverse).multiply(o.matrixWorld).elements,s=R.s,S=R.S,N=R.N,pad=CUT.PAD,G_=o.matrixWorld.elements,B=R.box,hd=cam_===cam&&OCC.n>0&&G_[0]===1&&G_[5]===1&&G_[10]===1/* what a building hides from the eye (18b_a_hidden.js) */,hx=G_[12],hy=G_[13],hz=G_[14];
  for(let k=0;k<6;k++){const a=k>>1,g=k&1?-1:1,x=E[3]+g*E[a],y=E[7]+g*E[4+a],z=E[11]+g*E[8+a],w=E[15]+g*E[12+a],l=1/Math.sqrt(x*x+y*y+z*z);F[k*4]=x*l;F[k*4+1]=y*l;F[k*4+2]=z*l;F[k*4+3]=w*l;
   abs[k*4]=Math.abs(x*l);abs[k*4+1]=Math.abs(y*l);abs[k*4+2]=Math.abs(z*l)
  }
  const sky=hd&&OCC.sky,panels=hd&&CUT.screen(cam_);
  if(R.lv){/* versions by distance (03_textures_ground.js, 01g_coarse.js): the near one, or a coarser list of the same corners */const L=R.lv,V=R.at,K=V.length+1,p=cam.position,X=p.x-o.matrixWorld.elements[12],Y=p.y-o.matrixWorld.elements[13],Z=p.z-o.matrixWorld.elements[14],kd=CUT.far;let n=0;
   for(let i=0,j=0;i<R.m;i++,j+=4){const x=s[j],y=s[j+1],z=s[j+2],r=-s[j+3]-pad;
    const u=B[i*3]+pad,v=B[i*3+1]+pad,w=B[i*3+2]+pad;
    if(reject(x,y,z,u,v,w)||sky&&sky.hidden(x+hx,y+hy,z+hz,u,v,w)||hd&&OCC.hid(x+hx,y+hy,z+hz,-r)||panels&&panels.hidden(x+hx,y+hy,z+hz,u,v,w))continue;
    const d=(Math.sqrt((x-X)*(x-X)+(y-Y)*(y-Y)+(z-Z)*(z-Z))-s[j+3])*kd;let l=0;while(l<K-1&&d>V[l])l++;const q=(i*K+l)*2,a=L[q],c=L[q+1];if(!c)continue;if(n&&S[n-1]+N[n-1]===a)N[n-1]+=c;else{S[n]=a;N[n++]=c}}
   R.k=n;CUT.now=R;return}
  const slope=o.userData.subgrade&&panels&&!Q.has('drawburied')&&panels.below(cam);
  const eye=cam.position;
  const gap=R.gap??288;let n=0,to=-1e9;for(let i=0,j=0;i<R.m;i++,j+=4){const x=s[j],y=s[j+1],z=s[j+2],r=-s[j+3]-pad;
   const u=B[i*3]+pad,v=B[i*3+1]+pad,w=B[i*3+2]+pad;
    if(slope&&y+hy+v< -28&&Math.max(Math.abs(x+hx-eye.x)+u,Math.abs(z+hz-eye.z)+w)<(eye.y-y-hy-v)*slope)continue;
    if(reject(x,y,z,u,v,w)||sky&&sky.hidden(x+hx,y+hy,z+hz,u,v,w)||hd&&OCC.hid(x+hx,y+hy,z+hz,-r)||panels&&panels.hidden(x+hx,y+hy,z+hz,u,v,w))continue;
   const a=R.st[i],b=R.st[i+1];/* a short gap costs less than another order */if(a-to<=gap)N[n-1]+=b-to;else{S[n]=a;N[n++]=b-a}to=b}
  R.k=n;CUT.now=R};
 CUT.take=o=>{if(CUT.off||!o.isMesh||o.userData.cut!==undefined||o.isInstancedMesh||o.isBatchedMesh||o.isSkinnedMesh)return;const g=o.geometry,P=g?.attributes.position,m=o.material;if(!P)return;const W=g.userData.lod,n=W?g.drawRange.count:g.index?g.index.count:P.count;
  if(n<(o.userData.x==='far'?1800:9000)||Array.isArray(m)||m.transparent||o.userData.live||o.frustumCulled===false||g.isInstancedBufferGeometry||P.isInterleavedBufferAttribute||P.usage!==THREE.StaticDrawUsage||g.morphAttributes.position||g.drawRange.start||g.drawRange.count<n||o.onBeforeRender!==none.onBeforeRender||o.onBeforeShadow!==none.onBeforeShadow)return;
  let R=CUT.was.get(g);if(!R&&W){const m=W.T.length,K=W.at.length+1;R={m,n,box:new Float32Array(m*3),lv:new Int32Array(m*K*2),at:W.at,s:new Float32Array(m*4)};W.T.forEach((t,i)=>{R.s.set(t.b,i*4);R.box.set(t.size,i*3);t.r.forEach((r,l)=>R.lv.set(r,(i*K+l)*2))});CUT.was.set(g,R);g.userData.lod=1}if(!R){if(!P.array?.length||g.index&&!g.index.array.length)return;R=runs(g);CUT.was.set(g,R)}if(R.m<4)return;
  const q=o.userData.cut={...R,S:new Int32Array(R.m),N:new Int32Array(R.m),O:new Int32Array(R.m),k:0};CUT.L.push(o);
  o.onBeforeRender=function(r,s,c){see(this,c)};o.onBeforeShadow=function(r,b,c,l){see(this,l)};o.onAfterRender=o.onAfterShadow=()=>{CUT.now=null}};
 CUT.all=(r=scene)=>{CUT.take(r);for(const c of r.children)if(!c.userData.show)CUT.all(c)};/* what is still being built is measured just before it is shown */
 gl.drawArrays=function(m,s,n){const R=CUT.now;if(!R||n!==R.n)return dA.call(gl,m,s,n);/* On older WebGL 2 drivers with no multi-draw, the same culled
    ranges can be submitted one by one. Keep their original order. */
   if(!X){for(let i=0;i<R.k;i++)dA.call(gl,m,R.S[i],R.N[i]);return}
   if(R.k===1)dA.call(gl,m,R.S[0],R.N[0]);else if(R.k)X.multiDrawArraysWEBGL(m,R.S,0,R.N,0,R.k)};
 gl.drawElements=function(m,n,t,s){const R=CUT.now;if(!R||n!==R.n)return dE.call(gl,m,n,t,s);const z=t===gl.UNSIGNED_INT?4:t===gl.UNSIGNED_SHORT?2:1;if(!X){for(let i=0;i<R.k;i++)dE.call(gl,m,R.N[i],t,R.S[i]*z);return}if(R.k===1)dE.call(gl,m,R.N[0],t,R.S[0]*z);else if(R.k){const O=R.O;for(let i=0;i<R.k;i++)O[i]=R.S[i]*z;X.multiDrawElementsWEBGL(m,R.N,0,t,O,0,R.k)}}}
