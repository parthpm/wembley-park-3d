/* ---------- far shapes without the corners nobody can see ----------
   A car of 4000 triangles a kilometre away is four points long: the card works through every corner, sorts every triangle into its tiles and paints most of them several times over, for nothing. Half of all
   triangles of a picture were smaller than one of its points. So a shape gets coarser lists of the same corners: corners that lie closer together than THIN.pt of a point of the picture, at the distance a list is
   for, are drawn as one, and what has no width left falls away. Nothing new is stored but the lists. The nearest copy decides which list a kind is drawn with, so an outline never moves by more than half a point,
   and no change can be seen. A list in which a shape would lose of its area (poles, wires, railings) is not used. The lists are worked out beside the page. ?nothin: everything in full */
const THIN={on:!PHONE&&!Q.has('nothin'),pt:.6,at:[12,25,50,100,200,400,800],px:1.3/1215/* how large a point of the picture is, for each metre of distance: the widest view by bike, at the sharpest picture usual */,min:400/* triangles: below that a shape is not worth a list */,G:new WeakMap(),st:{asked:0,shapes:0,lists:0}};
/* a helper gets this as text. X: the corners, I: the list, N: which way they look, K: which part of the shape they belong to; r: how large it is */
const thinLists=(X,I,N,K,r,at,px,pt,car=false)=>{const n=X.length/3,C=new Uint8Array(n),out=[];if(!I)I=Uint32Array.from({length:n},(_,i)=>i);
 for(let i=0;i<n;i++){let c=0;if(N){const x=N[i*3],y=N[i*3+1],z=N[i*3+2],a=Math.abs(x),b=Math.abs(y),d=Math.abs(z);c=a>b&&a>d?(x<0?0:1):b>d?(y<0?2:3):z<0?4:5}if(K){
  // aK.xyz is a linear colour on the imported cars. aK.w tells
  // glass, paint and light lenses apart. Keep separate keys for them.
  if(car)c=6*K[i]+(K[i]===1||K[i]===2||K[i]===7?c:0);
  else c+=6*(Math.abs(Math.round(K[i]*7))%10);
 }C[i]=c}
 const area=I=>{let s=0;for(let i=0;i<I.length;i+=3){const a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3,ux=X[b]-X[a],uy=X[b+1]-X[a+1],uz=X[b+2]-X[a+2],vx=X[c]-X[a],vy=X[c+1]-X[a+1],vz=X[c+2]-X[a+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;s+=Math.sqrt(x*x+y*y+z*z)}return s},
  melt=z=>{const M=new Map(),of=new Int32Array(n).fill(-1),S=[];for(let i=0;i<I.length;i++){const v=I[i];if(of[v]>=0)continue;
   // Do not collapse a lamp into a pinprick at the first transition.
   // At long range lamps need smaller cells than the surrounding panels.
   const t=car?K[v]:0,lamp=t===3||t===4||t===6||t===8,
    h=lamp?(z>.35?.19:.057):car&&z>=.055&&z<.35?z*.94:z,
    x=Math.floor(X[v*3]/h)+(car?0:32768),y=Math.floor(X[v*3+1]/h)+32768,w=Math.floor(X[v*3+2]/h)+32768;
   // The centred first coordinate keeps the packed car key below 2^53.
   const k=((x*65536+y)*65536+w)*64+(car&&z>=.055?6*t:C[v]);
   let c=lamp&&z<.16?undefined:M.get(k);
   if(c===undefined){M.set(k,c=S.length/5);S.push(0,0,0,0,-1)}of[v]=c;S[c*5]+=X[v*3];S[c*5+1]+=X[v*3+1];S[c*5+2]+=X[v*3+2];S[c*5+3]++}
   /* the corner nearest to the middle of its cell stands for all in it */const D=new Float64Array(S.length/5).fill(1e18);for(let v=0;v<n;v++){const c=of[v];if(c<0)continue;const q=c*5,m=S[q+3],d=(X[v*3]-S[q]/m)**2+(X[v*3+1]-S[q+1]/m)**2+(X[v*3+2]-S[q+2]/m)**2;if(d<D[c]){D[c]=d;S[q+4]=v}}
   const out=[],had=new Set();for(let i=0;i<I.length;i+=3){let a=S[of[I[i]]*5+4],b=S[of[I[i+1]]*5+4],c=S[of[I[i+2]]*5+4];if(a===b||b===c||a===c)continue;if(b<a&&b<c){const t=a;a=b;b=c;c=t}else if(c<a&&c<b){const t=a;a=c;c=b;b=t}const k=(a*n+b)*n+c;if(had.has(k))continue;had.add(k);out.push(a,b,c)}return out};
 const A0=area(I);let was=I.length;for(const d of at){const z=d*px*pt;if(z>r*.5||was<150)break;const L=melt(z);if(L.length>was*.8||area(L)<A0*.83)continue;out.push([d,n<65536?Uint16Array.from(L):Uint32Array.from(L)]);was=L.length}return out};
if(THIN.on){const none=null,J=new Map();let w=null,no=0,end=0;
 /* the helpers of the start (00i_beside.js) have gone home by now: this one has its own, and it goes when nobody has asked for half a minute */
 const ask=q=>new Promise((r,x)=>{if(!w){const u=URL.createObjectURL(new Blob(['const f='+thinLists+';onmessage=e=>{const[i,a]=e.data;let r=[];try{r=f(...a)}catch{}postMessage([i,r],r.map(q=>q[1].buffer))}'],{type:'text/javascript'}));w=new Worker(u);URL.revokeObjectURL(u);w.onmessage=e=>{const[i,r]=e.data;J.get(i)?.(r);J.delete(i);clearTimeout(end);if(!J.size)end=setTimeout(()=>{w?.terminate();w=null},3e4)};w.onerror=e=>{e.preventDefault?.();for(const f of J.values())f([]);J.clear()}}clearTimeout(end);J.set(++no,r);try{w.postMessage([no,q],q.filter(a=>a?.buffer).map(a=>a.buffer))}catch(e){J.delete(no);x(e)}});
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
