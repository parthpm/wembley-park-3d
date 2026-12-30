/* ---------- far shapes without the corners nobody can see ----------
   A car of 4000 triangles a kilometre away is four points long: the card works through every corner, sorts every triangle into its tiles and paints most of them several times over, for nothing. Half of all
   triangles of a picture were smaller than one of its points. So a shape gets coarser lists of the same corners: corners that lie closer together than THIN.pt of a point of the picture, at the distance a list is
   for, are drawn as one, and what has no width left falls away. Nothing new is stored but the lists. The nearest copy decides which list a kind is drawn with, so an outline never moves by more than half a point,
   and no change can be seen. A list in which a shape would lose of its area (poles, wires, railings) is not used. The lists are worked out beside the page. ?nothin: everything in full */
const THIN={on:!PHONE&&!Q.has('nothin'),pt:.6,at:[12,25,50,100,200,400,800],px:1.3/1215/* how large a point of the picture is, for each metre of distance: the widest view by bike, at the sharpest picture usual */,min:400/* triangles: below that a shape is not worth a list */,G:new WeakMap(),st:{asked:0,shapes:0,lists:0}};
/* a helper gets this as text. X: the corners, I: the list, N: which way they look, K: which part of the shape they belong to; r: how large it is */
const thinLists=(X,I,N,K,r,at,px,pt,car=false)=>{
 const n=X.length/3,m=I?I.length:n,out=[];
 if(!n||m<150||!at.length||at[0]*px*pt>r*.5)return out;
 // At most one cell per referenced corner, then one key per triangle
 // that fits in the first budget. Later budgets can only be smaller.
 // Reuse the same table for all distances. Keys retain the original
 // double precision, even where large world coordinates round together.
 const ratio=.8,faces=Math.floor(m*ratio/3),Index=n<65536?Uint16Array:Uint32Array,
  cells=Math.min(n,m),keys=Math.max(cells,faces),
  words=Math.max(4*cells,Math.ceil(faces*3*Index.BYTES_PER_ELEMENT/8));
 let slots=1;
 while(slots<keys*1.5)slots*=2;
 const mask=slots-1,store=new ArrayBuffer((keys+words)*8+(slots+n+cells+(I?0:m))*4+n);
 let offset=0;
 const take=(T,k)=>{
  const a=new T(store,offset,k);
  offset+=a.byteLength;return a
 };
 const key=take(Float64Array,keys),sum=take(Float64Array,words),
  table=take(Uint32Array,slots),of=take(Uint32Array,n),best=take(Int32Array,cells);
 if(!I){I=take(Uint32Array,m);for(let i=0;i<m;i++)I[i]=i}
 const C=take(Uint8Array,n);
 // The centroid sums are dead by the time we write triangles.
 // Only the levels we keep need their own storage.
 const tris=new Index(store,sum.byteOffset,faces*3);
 const slot=k=>{
  let h=(k|0)^Math.imul(k/4294967296,0x9e3779b1);
  h=Math.imul(h^h>>>16,0x7feb352d);
  h=(h^h>>>15)&mask;
  while(table[h]){
   const v=key[table[h]-1];
   if(v===k||v!==v&&k!==k)break;
   h=(h+1)&mask
  }
  return h
 };
 for(let i=0;i<n;i++){let c=0;if(N){const x=N[i*3],y=N[i*3+1],z=N[i*3+2],a=Math.abs(x),b=Math.abs(y),d=Math.abs(z);c=a>b&&a>d?(x<0?0:1):b>d?(y<0?2:3):z<0?4:5}if(K){
  // aK.xyz is a linear colour on the imported cars. aK.w tells
  // glass, paint and light lenses apart. Keep separate keys for them.
  if(car)c=6*K[i]+(K[i]===1||K[i]===2||K[i]===7?c:0);
  else c+=6*(Math.abs(Math.round(K[i]*7))%10);
 }C[i]=c}
 let separate=false;
 const area=(I,m)=>{let s=0;for(let i=0;i<m;i+=3){const a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3,ux=X[b]-X[a],uy=X[b+1]-X[a+1],uz=X[b+2]-X[a+2],vx=X[c]-X[a],vy=X[c+1]-X[a+1],vz=X[c+2]-X[a+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;s+=Math.sqrt(x*x+y*y+z*z)}return s},
  melt=(z,limit)=>{
   let count=0;
   table.fill(0);of.fill(0);
   // First encounter order matters for sums. Each table entry holds
   // the cell number plus one so that zero is always an empty slot.
   for(let i=0;i<m;i++){
    const v=I[i];if(of[v])continue;
    // Do not collapse a lamp into a pinprick at the first transition.
    // At long range lamps need smaller cells than the surrounding panels.
    const t=car?K[v]:0,lamp=t===3||t===4||t===6||t===8,
     h=lamp?(z>.35?.19:.057):car&&z>=.055&&z<.35?z*.94:z,
     x=Math.floor(X[v*3]/h)+(car?0:32768),y=Math.floor(X[v*3+1]/h)+32768,w=Math.floor(X[v*3+2]/h)+32768;
    // The centred first coordinate keeps the packed car key below 2^53.
    const k=((x*65536+y)*65536+w)*64+(car&&z>=.055?6*t:C[v]);
    const j=slot(k);
    let c=table[j];
    if(!c||lamp&&z<.16){
     c=++count;table[j]=c;key[c-1]=k;
     const p=(c-1)*4;
     sum[p]=sum[p+1]=sum[p+2]=sum[p+3]=0;
    }
    of[v]=c;
    const p=(c-1)*4;
    sum[p]+=X[v*3];sum[p+1]+=X[v*3+1];sum[p+2]+=X[v*3+2];sum[p+3]++
   }
   // If all corners are separate the list is identical to the first
   // such list. The budget can only decrease and the area test is fixed.
   if(count===n){if(separate)return -1;separate=true}
   // With every cell assigned, reuse its key for the best distance.
   // Ascending corner order breaks equal-distance ties as before.
   key.fill(1e18,0,count);best.fill(-1,0,count);
   for(let v=0;v<n;v++){
    const c=of[v]-1;if(c<0)continue;
    const p=c*4,q=sum[p+3],d=(X[v*3]-sum[p]/q)**2+(X[v*3+1]-sum[p+1]/q)**2+(X[v*3+2]-sum[p+2]/q)**2;
    if(d<key[c]){key[c]=d;best[c]=v}
   }
   table.fill(0);
   let len=0;
   for(let i=0;i<m;i+=3){
    let a=best[of[I[i]]-1],b=best[of[I[i+1]]-1],c=best[of[I[i+2]]-1];
    if(a===b||b===c||a===c)continue;
    if(b<a&&b<c){const t=a;a=b;b=c;c=t}
    else if(c<a&&c<b){const t=a;a=c;c=b;b=t}
    const k=(a*n+b)*n+c,j=slot(k);
    if(table[j])continue;
    // Adding more triangles cannot bring this level back under budget.
    if(len+3>limit)return -1;
    table[j]=len/3+1;key[len/3]=k;
    tris[len++]=a;tris[len++]=b;tris[len++]=c
   }
   return len
  };
 let base,was=m;
 for(const d of at){
  const z=d*px*pt;if(z>r*.5||was<150)break;
  const len=melt(z,was*ratio);
  if(len<0)continue;
  if(base===undefined)base=area(I,m);
  if(area(tris,len)<base*.83)continue;
  out.push([d,tris.slice(0,len)]);was=len
 }
 store.transfer?.(0);
 return out
};
if(THIN.on){const none=null,J=new Map();let w=null,no=0,end=0;
 /* the helpers of the start (00i_beside.js) have gone home by now: this one has its own, and it goes when nobody has asked for half a minute */
 // The buffers sent into the worker are private copies. Release them as
 // each job ends, while its returned index lists keep their own buffers.
 const ask=q=>new Promise((r,x)=>{if(!w){const u=URL.createObjectURL(new Blob(['const f='+thinLists+';onmessage=e=>{const[i,a]=e.data;let r=[];try{r=f(...a)}catch{}for(const v of a)if(v?.buffer)v.buffer.transfer?.(0);postMessage([i,r],r.map(q=>q[1].buffer))}'],{type:'text/javascript'}));w=new Worker(u);URL.revokeObjectURL(u);w.onmessage=e=>{const[i,r]=e.data;J.get(i)?.(r);J.delete(i);clearTimeout(end);if(!J.size)end=setTimeout(()=>{w?.terminate();w=null},3e4)};w.onerror=e=>{e.preventDefault?.();for(const f of J.values())f([]);J.clear()}}clearTimeout(end);J.set(++no,r);try{w.postMessage([no,q],q.filter(a=>a?.buffer).map(a=>a.buffer))}catch(e){J.delete(no);x(e)}});
 const flat=a=>{if(!a||a.isInstancedBufferAttribute||!a.array?.length)return null;if(a.array instanceof Float32Array&&!a.isInterleavedBufferAttribute)return a.itemSize===3?a.array.slice():null;const o=new Float32Array(a.count*3);for(let i=0;i<a.count;i++){o[i*3]=a.getX(i);o[i*3+1]=a.getY(i);o[i*3+2]=a.getZ(i)}return o},
 one=(a,car)=>{if(!a||a.isInstancedBufferAttribute||!a.array?.length)return null;const o=new Float32Array(a.count);for(let i=0;i<a.count;i++)o[i]=car?a.getW(i):a.getX(i);return o},
 /* asked for at the first draw, while the corners are still in memory (00c_memory.js) */
 take=g=>{let R=THIN.G.get(g);if(R!==undefined)return R;THIN.G.set(g,none);const A=g.attributes,P=A.position;if(!P||(g.index?g.index.count:P.count)/3<(g.userData.many?40:THIN.min)||g.userData.thin||g.groups.length||g.drawRange.start||g.drawRange.count!==Infinity||g.morphAttributes.position||P.usage!==THREE.StaticDrawUsage||P.isInstancedBufferAttribute)return none;
  const X=flat(P);if(!X||g.index&&!g.index.array?.length)return none;if(!g.boundingSphere)g.computeBoundingSphere();const s=g.boundingSphere;if(!(s.radius>0))return none;THIN.st.asked++;
  const car=!!g.userData.carLod&&A.aK?.itemSize===4;
  ask([X,g.index?g.index.array.slice():null,flat(A.normal),one(A.aK,car),s.radius,THIN.at,THIN.px,THIN.pt,car]).then(L=>{if(!L.length)return;THIN.st.shapes++;THIN.st.lists+=L.length;THIN.G.set(g,{r:s.radius,x:s.center.x,y:s.center.y,z:s.center.z,lv:L.map(([d,I])=>{const h=new THREE.BufferGeometry();h.attributes=A;h.setIndex(new THREE.BufferAttribute(I,1));h.boundingSphere=s;h.userData.thin=1;return[d,h]})})}).catch(()=>{});return none},
 /* how far the nearest copy is, for a copy as large as the shape itself; asked again every eighth picture, or when there are more or fewer copies */
 near=(o,R,eye=true)=>{
  // The traffic renderer can compact a second time after the usual
  // distance filter. An occluded instance may still determine the detail
  // of a visible vehicle. Keep that original set for this calculation.
  // The shadow pass temporarily uses only the leading casters. Its
  // count still participates in the eight-frame cache refresh.
  const full=eye?o._detailCount:undefined;
  const count=full??o.count,q=o._thin||(o._thin={t:-99,c:-1,d:0}),t=renderer.info.render.frame;if(t-q.t<8&&q.c===count)return q.d;const W=o.matrixWorld.elements,p=cam.position;q.t=t;q.c=count;
  if(!o.isInstancedMesh){const s=Math.sqrt(W[0]*W[0]+W[1]*W[1]+W[2]*W[2])||1;return q.d=(Math.hypot(W[0]*R.x+W[4]*R.y+W[8]*R.z+W[12]-p.x,W[1]*R.x+W[5]*R.y+W[9]*R.z+W[13]-p.y,W[2]*R.x+W[6]*R.y+W[10]*R.z+W[14]-p.z)-4)/s-R.r}
  if(Math.abs(W[0]-1)+Math.abs(W[5]-1)+Math.abs(W[10]-1)>1e-3)return q.d=0;const A=full===undefined?o.instanceMatrix.array:o._detailRows,x0=p.x-W[12],y0=p.y-W[13],z0=p.z-W[14];let m=1e9;
  for(let i=0,k=0;i<count;i++,k+=16){const s=Math.sqrt(Math.max(A[k]*A[k]+A[k+1]*A[k+1]+A[k+2]*A[k+2],A[k+4]*A[k+4]+A[k+5]*A[k+5]+A[k+6]*A[k+6],A[k+8]*A[k+8]+A[k+9]*A[k+9]+A[k+10]*A[k+10]));if(s<1e-6)continue;const x=A[k]*R.x+A[k+4]*R.y+A[k+8]*R.z+A[k+12]-x0,y=A[k+1]*R.x+A[k+5]*R.y+A[k+9]*R.z+A[k+13]-y0,z=A[k+2]*R.x+A[k+6]*R.y+A[k+10]*R.z+A[k+14]-z0,d=(Math.sqrt(x*x+y*y+z*z)-4)/s-R.r;if(d<m)m=d}return q.d=m},
 skip=new Set(['ppl','grove','leaf','ground'])/* people and trees have their own coarser shapes; their corners are moved by their programs */,rb=renderer.renderBufferDirect;
 renderer.renderBufferDirect=function(c,s,g,m,o,gr){if((c===cam||c.isOrthographicCamera&&window.RIDE&&o.parent/* what moves; the kept shadow (20h_kept_shadow.js) is drawn once and in full, from stand-ins outside the town */)&&!THIN.off&&!gr&&o.isMesh&&!o.isBatchedMesh&&!o.isSkinnedMesh&&!skip.has(o.userData.x)){const R=take(g);if(R){/* a long lens makes things larger than their distance says, a fine screen too */const d=near(o,R,c===cam)*Math.tan(cam.fov*.00873)/.65/Math.max(1,TOWNR.high()/1215);let h=null;if(c!==cam){/* the shadow picture: its points are 4 cm */for(const q of R.lv)if(q[0]<=50)h=q[1];else break}else for(const q of R.lv)if(d>=q[0])h=q[1];else break;if(h)g=h}}rb.call(this,c,s,g,m,o,gr)}}
