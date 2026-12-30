/* ---------- the sun's shadow picture, kept ----------
   Buildings, trees, parked cars and furniture do not move, so their shadows are drawn once and kept. The picture as the sun sees it is divided into squares that lie fast in the world
   (KEPT.K by KEPT.K of them, a little more than the box round you). When the box moves on, the squares that come into it take the places of those that left it: only a strip is drawn,
   and nothing that is already there changes by a single point, so no edge crawls and nothing jumps. Every frame the kept picture is copied under the box and only what moves is drawn over it.
   Two things must hold for that: the box moves in whole points (shadows() in 21_loop.js), and the depths in it count from one fixed plane (KEPT.D).
   What is kept may not depend on where the eye is: trees, furniture and parked cars stand in it with one shape each, whatever level of detail the eye gets.
   A square is either right (1), out of date (2: still shown, drawn again when there is time, a strip a frame) or empty (0: drawn now). ?allshadow draws everything every frame, as before. */
const KEPT={on:KEPT_ON,K:9,T:8,S:0,D:1e9,st:{rects:0,full:0,frames:0}};
{const K=KEPT.K,own=new Int32Array(K*K*2),val=new Uint8Array(K*K),sr=new V3(),su=new V3(),sd=new V3(),tri=new THREE.BufferGeometry(),lay={test:()=>true},R0=renderer.shadowMap.render,shim=c=>({visible:true,layers:lay,children:c});
 tri.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));
 let rt=null,tx=0,r=0,X0=0,Y0=0,ox=0,oy=0,i0=0,j0=0,tick=0,look=true,wait=[],at0_=new V3(1e9,0,0),inn=null;const rects=[],moved=new WeakSet(),recs=[],SETS=[];
 // the copy: one triangle that writes the kept picture and its depth
 const cm=new THREE.ShaderMaterial({uniforms:{t:{value:null},o:{value:new THREE.Vector2()},n:{value:0}},vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'#include <packing>\nuniform highp sampler2D t;uniform vec2 o;uniform float n;void main(){vec2 p=floor(gl_FragCoord.xy)+o;p-=n*step(n,p);vec4 c=texelFetch(t,ivec2(p),0);gl_FragDepth=unpackRGBAToDepth(c);gl_FragColor=c;}'}),
  copy=new THREE.Mesh(tri,new THREE.MeshBasicMaterial({side:2}))/* two-sided: for shadows the library turns the sides round */;copy.customDepthMaterial=cm;copy.castShadow=true;copy.frustumCulled=false;
 /* Only what the eye can see reads this picture, and a phone held upright sees a narrow wedge of the box round you. So the kept picture is copied, and what moves drawn over it, only there: the view (its near
    corners and its far ones) as the sun sees it, with a metre and a half to spare, as a shape of a few corners. The rest stays empty and nobody asks for it */
 const wa=new THREE.BufferAttribute(new Float32Array(14*9),3).setUsage(THREE.DynamicDrawUsage),wg=new THREE.BufferGeometry(),wr=new THREE.Vector4(),we=new V3(),wn=new V3();wg.setAttribute('position',wa);
 // Five projected points with four corners each. A straight cut through the convex outline creates at most two new corners.
 const corners=Array.from({length:20},()=>[0,0]),cuts=Array.from({length:8},()=>[0,0]),outline=[],clipped=[],byCorner=(p,q)=>p[0]-q[0]||p[1]-q[1];
 const wedge=(camera,S)=>{if(!camera.isPerspectiveCamera||KEPT.whole)return false;we.setFromMatrixPosition(camera.matrixWorld);let used=0,cut=0;const P=corners,add=(x,y,z)=>{const a=((x*sr.x+y*sr.y+z*sr.z)/tx-X0)/S*2-1,b=((x*su.x+y*su.y+z*su.z)/tx-Y0)/S*2-1,m=3/(tx*S);for(let i=0;i<4;i++){const p=P[used++];p[0]=i&1?a+m:a-m;p[1]=i&2?b+m:b-m}},k=camera.far/camera.near;add(we.x,we.y,we.z);
  for(let i=0;i<4;i++){wn.set(i&1?1:-1,i&2?1:-1,-1).applyMatrix4(camera.projectionMatrixInverse).applyMatrix4(camera.matrixWorld);add(we.x+(wn.x-we.x)*k,we.y+(wn.y-we.y)*k,we.z+(wn.z-we.z)*k)}
  // the outline round all of them, corner by corner
  P.sort(byCorner);const H=outline;H.length=0;for(let d=0;d<2;d++){const n=H.length;for(const p of d?P.reverse():P){while(H.length>n+1){const a=H[H.length-2],b=H[H.length-1];if((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])>0)break;H.pop()}H.push(p)}H.pop()}
  if(!(H.length>2&&H.length<16))return false;/* cut off at the edge of the picture: far corners lie kilometres outside */let Q=H;for(let e=0;e<4;e++){const c=e>>1,g=e&1?1:-1,O=Q===H?clipped:H;O.length=0;for(let i=0;i<Q.length;i++){const a=Q[i],b=Q[(i+1)%Q.length],u=1-a[c]*g,v=1-b[c]*g;if(u>=0)O.push(a);if(u>=0!==v>=0){const t=u/(u-v),z=cuts[cut++]||[0,0];z[0]=a[0]+(b[0]-a[0])*t;z[1]=a[1]+(b[1]-a[1])*t;z[c]=g;O.push(z)}}Q=O}
  if(Q.length>15)return false;const A=wa.array;let n=0,x0=1,y0=1,x1=-1,y1=-1;for(const p of Q){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])}for(let i=2;i<Q.length;i++)for(let j=0;j<3;j++){const p=Q[j?i+j-2:0];A[n++]=p[0];A[n++]=p[1];A[n++]=0}
  wg.setDrawRange(0,n/3);if(n)sendNew(wa,n);const f=v=>Math.max(0,Math.floor((v+1)*S/2)-1),c=v=>Math.min(S,Math.ceil((v+1)*S/2)+1);wr.set(f(x0),f(y0),0,0);wr.z=Math.max(0,c(x1)-wr.x);wr.w=Math.max(0,c(y1)-wr.y);KEPT.st.share=wr.z*wr.w/S/S;return true};
 /* shadows() asks here for the middle of the box: whole points across, and along the light the plane that stays */
 const prep=[];/* programs are asked for between two frames: asked for in the middle of one, the library forgets the frame it was in */
 KEPT.place=(s,p,R_,U_,out)=>{while(prep.length)SLO.depth(prep.pop());const S=sun.shadow.mapSize.x,t=s.right*2/S,cx=Math.round(p.dot(R_)/t),cy=Math.round(p.dot(U_)/t),d=p.dot(sunDir);
  if(t!==tx||S!==KEPT.S||!sd.equals(sunDir)||Math.abs(d-KEPT.D)>(s.right>150?70:150)){KEPT.D=Math.round(d/8)*8;if(S!==KEPT.S&&rt){rt.dispose();rt=null}KEPT.S=S;tx=t;r=s.right;sd.copy(sunDir);sr.copy(R_);su.copy(U_);val.fill(0)}
  X0=cx-S/2;Y0=cy-S/2;out.set(0,0,0).addScaledVector(sr,cx*tx).addScaledVector(su,cy*tx).addScaledVector(sd,KEPT.D)};
 const mod=(a,n)=>((a%n)+n)%n,slot=(i,j)=>mod(j-oy,K)*K+mod(i-ox,K);
 // something still has come, gone or changed: the squares under it are out of date (v 2) or wrong at once (v 0)
 const touch=(x,y,z,q,v=2)=>{if(!tx)return;const t=tx*KEPT.S/KEPT.T,a=x*sr.x+y*sr.y+z*sr.z,b=x*su.x+y*su.y+z*su.z,e=q+.5;if(!(q<1e4)){for(let k=0;k<K*K;k++)if(val[k])val[k]=v;return}
  const a0=Math.max(i0,Math.floor((a-e)/t)),a1=Math.min(i0+K-1,Math.floor((a+e)/t)),b0=Math.max(j0,Math.floor((b-e)/t)),b1=Math.min(j0+K-1,Math.floor((b+e)/t));for(let j=b0;j<=b1;j++)for(let i=a0;i<=a1;i++){const k=slot(i,j);if(val[k])val[k]=v}};
 KEPT.touch=touch;
 // is a ball in one of the strips that are drawn now?
 let U0=0,U1=0,V0=0,V1=0;const hit=(x,y,z,q)=>{const a=x*sr.x+y*sr.y+z*sr.z,b=x*su.x+y*su.y+z*su.z;if(a+q<U0||a-q>U1||b+q<V0||b-q>V1)return false;for(const e of rects)if(a+q>e.a&&a-q<e.b&&b+q>e.c&&b-q<e.d)return true;return false};
 /* stand-ins: an object of its own that draws the same shape in the shadow pass. (Object.create(o) would be shorter, but then the browser's engine treats o as a pattern for others, and
    everything that touches the town's objects gets slower: 0.4 ms a frame.) alike() brings it up to date with the thing it stands for */
 const twin=(o,g)=>{const p=o.isInstancedMesh&&!o.userData.oneShadow?new THREE.InstancedMesh(g,o.material,0):new THREE.Mesh(g,o.material);p.castShadow=true;p.matrixAutoUpdate=false;p.matrixWorld=o.matrixWorld;return p},
  alike=(p,o)=>{p.material=o.material;p.customDepthMaterial=o.customDepthMaterial;p.frustumCulled=o.frustumCulled;p.matrixWorld=o.matrixWorld;if(o.isInstancedMesh){p.instanceMatrix=o.instanceMatrix;p.instanceColor=o._ic;p.boundingSphere=o.boundingSphere;p.count=o.shA?o.ns:o.count}return p};
 /* things of which there are many: a mesh for the shadow alone, holding those that stand in the strips drawn now. mk gives it the program the thing had for its shadow before */
 const mk=(g,m,n,src,dm)=>{const q=new THREE.InstancedMesh(g,m,0);q.instanceMatrix=new THREE.InstancedBufferAttribute(new Float32Array(Math.max(1,n)*16),16);if(src)q.instanceColor=src;if(dm)q.customDepthMaterial=dm;q.instanceMatrix.setUsage(THREE.DynamicDrawUsage);q.castShadow=true;q.frustumCulled=false;q.count=0;prep.push(q);return q},
  sent=(q,n)=>{q.count=n;q.visible=n>0;if(n){q.instanceMatrix.clearUpdateRanges();q.instanceMatrix.addUpdateRange(0,n*16);q.instanceMatrix.needsUpdate=true}};
 // cells of equal things (18b_tiles.js). A thing with two shapes stands here with the one for near
 const had=new Set(),pools=()=>{if(had.size===POOLS.length)return;for(const P of POOLS){if(had.has(P)||P.near.userData.show||P.far?.userData.show)continue;had.add(P);if(!P.near.castShadow)continue;P.near.castShadow=false;if(P.far)P.far.castShadow=false;P.near.userData.kept=1;if(P.minD>0)continue;let n=0;for(const c of P.cells){n+=c.n;touch(c.x,c.y,c.z,c.r)}
   const q=mk(P.near.geometry,P.near.material,n,P.near.instanceColor,P.near.customDepthMaterial),A=q.instanceMatrix.array;SETS.push({q:[q],fill(){let o=0;for(const c of P.cells)if(hit(c.x,c.y,c.z,c.r)){A.set(P.M.subarray(c.st*16,(c.st+c.n)*16),o*16);o+=c.n}sent(q,o)}})}};
 // trees: all with their near leaves, standing as in still air
 const groves=()=>{for(;KEPT.ng<GROVES.length;){const G=GROVES[KEPT.ng++],V=[0,1].map(l=>{const L=G.L[l],v=new THREE.InstancedBufferAttribute(new Float32Array(G.n*4),4);v.setUsage(THREE.DynamicDrawUsage);return{v,q:L.parts.map(([g,m,dm],i)=>{if(i&&!l)[g,m,dm]=G.L[1].parts[i];const h=new THREE.BufferGeometry();for(const k in g.attributes)if(k!=='iV')h.setAttribute(k,g.attributes[k]);h.setIndex(g.index);h.boundingSphere=g.boundingSphere;h.setAttribute('iV',v);return mk(h,m,G.n,L.ms[i].instanceColor,dm)})}});
   for(const l of G.L)for(const q of l.ms){q.shA=null;q.castShadow=false;q.userData.kept=1}for(const e of V)for(const q of e.q.slice(1))q.instanceMatrix=e.q[0].instanceMatrix;
   let only=G.L[0].only;const all=()=>{for(const t of G.it)touch(t.x,t.y+t.h*.5,-t.n,Math.hypot(t.h,t.w)*.6)};all();
   SETS.push({q:V.flatMap(e=>e.q),look(){if(G.L[0].only!==only){only=G.L[0].only;all()}},fill(){const c=[0,0];for(let i=0;i<G.n;i++){const t=G.it[i];if(!hit(t.x,t.y+t.h*.5,-t.n,Math.hypot(t.h,t.w)*.6))continue;const l=t.v>(only??1e9)?1:0,k=c[l]++,A=V[l].q[0].instanceMatrix.array,B=V[l].v.array;for(let j=0;j<16;j++)A[k*16+j]=G.M[i*16+j];B[k*4]=t.v;B[k*4+1]=t.s;B[k*4+2]=1;B[k*4+3]=t.y}
     V.forEach((e,l)=>{for(const q of e.q)sent(q,c[l]);if(c[l]){e.v.clearUpdateRanges();e.v.addUpdateRange(0,c[l]*4);e.v.needsUpdate=true}})}})}};KEPT.ng=0;
 // parked cars (16c_fleet_draw.js): the full body once it is there, with its wheels
 const cars=(()=>{const M=new Map(),on=new Set();let no=0;const put=c=>touch(c.x,c.y+1,c.z,c.mod.len*.5+1);
  return{look(){no++;for(const c of PKC){if(!on.has(c)){on.add(c);put(c)}c.kq=no}for(const c of on)if(c.kq!==no){on.delete(c);put(c)}
    for(const q of MOD){if(q.late||!q.mb||q.mb.userData.show||q.ml.userData.show)continue;const ok=q.ok===1,e=M.get(q);if(e&&e.ok===ok)continue;if(!e&&!PKC.some(c=>c.mod===q))continue;const n=PKC.length,src=ok?q.mb:q.ml,bare=g=>{const h=new THREE.BufferGeometry();for(const k in g.attributes)if(!g.attributes[k].isInstancedBufferAttribute)h.setAttribute(k,g.attributes[k]);h.setIndex(g.index);h.boundingSphere=g.boundingSphere;return h},b=mk(bare(src.geometry),src.material,240,src.instanceColor),w=ok&&q.mw?mk(bare(q.mw.geometry),q.mw.material,240*(q.nw||4),q.mw.instanceColor):null;M.set(q,{ok,b,w});this.q=[...M.values()].flatMap(e=>e.w?[e.b,e.w]:[e.b]);for(const c of on)if(c.mod===q)put(c)}},
   q:[],fill(){for(const e of M.values())e.n=e.m=0;for(const c of PKC){const e=M.get(c.mod);if(!e||e.n>=240||!hit(c.x,c.y+1,c.z,c.mod.len*.5+1))continue;e.b.setMatrixAt(e.n++,c.m);if(e.w)for(const w of c.W)if(e.m<e.w.instanceMatrix.count)e.w.setMatrixAt(e.m++,w)}for(const e of M.values()){sent(e.b,e.n);if(e.w)sent(e.w,e.m)}}}})();SETS.push(cars);
 /* street furniture (14a_kit.js): of the two shapes of a model the one for near, if it is on the card; the fine detail of the street itself (drawn within 60 m) not on phones */
 const kit=(()=>{const M=new Map();let no=0,sum=-1;return{q:[],look(){let s=KSEE.length;for(let i=0;i<KSEE.length;i++)s=Math.imul(s,31)+(KSEE[i].a<0?1:2)|0;const S_=new Set();for(const e of KSEE)S_.add(e.B);for(const B of S_)s=s*2+(B.userData.show?1:0)|0;for(const B of M.keys())if(!B.parent)s++;if(s===sum)return;sum=s;no++;
    for(const e of KSEE){const B=e.B;if(e.a>=0||LITE&&e.b===60||B.userData.show||B._geometryInfo[B._instanceInfo[e.i].geometryIndex].noShadow)continue;let m=M.get(B);if(!m){const n=B._maxInstanceCount,im=B._indirectTexture.image,t=new THREE.DataTexture(new Uint32Array(im.data.length),im.width,im.height,B._indirectTexture.format,B._indirectTexture.type);t.internalFormat=B._indirectTexture.internalFormat;t.needsUpdate=true;t.userData={live:1};
       const p=new THREE.BatchedMesh(1,3,0,B.material);p.geometry=B.geometry;p.castShadow=true;p.frustumCulled=false;p.matrixAutoUpdate=false;p.customDepthMaterial=B.customDepthMaterial;p._indirectTexture=t;p._multiDrawStarts=new Int32Array(n);p._multiDrawCounts=new Int32Array(n);p.onBeforeShadow=p.onAfterShadow=()=>{};M.set(B,m={p,on:new Map(),t});prep.push(B);B.userData.kept=1;B.castShadow=false}
      const f=B.fl.s,k=e.i*4;if(!m.on.has(e.i))touch(f[k],f[k+1],f[k+2],f[k+3]);m.on.set(e.i,no)}
    for(const[B,m]of M){const f=B.fl.s;for(const[i,z]of m.on)if(z!==no||!B.parent){touch(f[i*4],f[i*4+1],f[i*4+2],f[i*4+3]);m.on.delete(i)}if(!B.parent){m.t.dispose();M.delete(B)}}this.q=[...M.values()].map(m=>m.p)},
   fill(){for(const[B,{p,on,t}]of M){if(!B.parent||B.userData.off){/* removed or waiting for PARK to bring it back */p.visible=false;continue}const f=B.fl.s,I=B._instanceInfo,G=B._geometryInfo,D=t.image.data,S=p._multiDrawStarts,C=p._multiDrawCounts;let n=0;for(const i of on.keys()){const k=i*4;if(!hit(f[k],f[k+1],f[k+2],f[k+3]))continue;const g=G[I[i].geometryIndex];S[n]=g.byteStart;C[n]=g.count;D[n++]=i}p.matrixWorld=B.matrixWorld;p.geometry=B.geometry;p._matricesTexture=B._matricesTexture;p._colorsTexture=B._colorsTexture;p._multiDrawCount=n;p.visible=n>0;if(n)t.needsUpdate=true}}}})();SETS.push(kit);
 /* everything else that throws a shadow and stands still: walls, roofs, decks, railings. A thing counts as still when it has stood still from one look to the next; what moves later is given back to
    the things drawn every frame. Until its shadow is in the kept picture it is drawn as before, so there is never a gap */
 const ball=e=>{const o=e.o,g=o.geometry;let b=o.isInstancedMesh?(o.boundingSphere||(g.boundingSphere?(o.computeBoundingSphere(),o.boundingSphere):null)):(g.boundingSphere||(g.attributes.position?.array.length?(g.computeBoundingSphere(),g.boundingSphere):null));if(!b||!(b.radius>=0)){e.r=1e9;return}_bs.copy(b).applyMatrix4(o.matrixWorld);e.x=_bs.center.x;e.y=_bs.center.y;e.z=_bs.center.z;e.r=_bs.radius},
  same=e=>{const a=e.m,b=e.o.matrixWorld.elements;return a[12]===b[12]&&a[13]===b[13]&&a[14]===b[14]&&a[0]===b[0]&&a[2]===b[2]&&a[5]===b[5]&&a[6]===b[6]&&(!e.o.isInstancedMesh||e.v===e.o.instanceMatrix.version&&e.c===e.o.count)},
  note=e=>{e.m.set(e.o.matrixWorld.elements);if(e.o.isInstancedMesh){e.v=e.o.instanceMatrix.version;e.c=e.o.count}},seen=new Map(),
  walk=(o,vis,no)=>{const u=o.userData;if(u.live||o===bike||o===DRONE||o.isLight||moved.has(o))return;vis=vis&&o.visible;
   if(o.isMesh&&(o.castShadow||u.kept===2)&&u.x!=='ppl'&&!o.isBatchedMesh&&!o.isSkinnedMesh&&u.kept!==1&&o.geometry?.attributes.position){let e=seen.get(o);const v=vis&&o.layers.test(cam.layers);
    if(!e){e={o,m:new Float64Array(16),v:0,c:0,g:null,vis:false,no,p:null};note(e);seen.set(o,e)}
    else{e.no=no;if(!e.p){if(!same(e)){moved.add(o);seen.delete(o)}else if(v){e.p=twin(o,o.geometry);ball(e);e.g=o.geometry;e.vis=true;recs.push(e);touch(e.x,e.y,e.z,e.r);u.kept=2;wait.push(o)}}
     else if(v!==e.vis||e.g!==o.geometry){if(e.vis)touch(e.x,e.y,e.z,e.r);e.vis=v;e.g=o.geometry;ball(e);if(v)touch(e.x,e.y,e.z,e.r)}}}
   const c=o.children;for(let i=0;i<c.length;i++)walk(c[i],vis,no)};
 let no=0;const drop=e=>{seen.delete(e.o);const i=recs.indexOf(e);if(i>=0)recs.splice(i,1);e.o.userData.kept=0;e.o.castShadow=true;if(e.vis)touch(e.x,e.y,e.z,e.r,0)};
 /* who has come, gone or moved? Four questions, one every sixth frame: all at once would be a millisecond in one frame. After a jump all four at once */
 const ask=[()=>{pools();groves();cars.look();for(const q of SETS)if(q!==cars&&q!==kit)q.look?.()},()=>kit.look(),()=>{no++;walk(scene,true,no);for(const e of seen.values())if(e.no!==no){if(e.p)drop(e);else seen.delete(e.o)}},()=>movers()];
 const scan=k=>{const t0=performance.now();if(k===undefined)for(const f of ask)f();else ask[k]();KEPT.st.ms=(KEPT.st.ms||0)+performance.now()-t0};
 /* what moves is drawn every frame, but a point of the shadow picture is 4 to 8 cm wide: corners closer together than that say nothing. thin(shape): the same corners, but every small cube of space
    is left with one of them, and triangles that shrink to a line go. Only the list of triangles is new, so whatever bends or moves the shape on the card still does */
 const TH=new WeakMap(),thin=g=>{if(TH.has(g))return TH.get(g);const P=g.attributes.position;if(!P)return null;TH.set(g,null);const A=P.array,I=g.index?g.index.array:null,n=I?I.length:P.count,s=P.itemSize,c=1/(LITE?.034:.019);if(P.isInterleavedBufferAttribute||n<4500||A.length<P.count*s||I&&I.length<g.index.count||g.drawRange.start||g.groups.length>1)return null;
  /* corners of parts that move each in their own way (a wheel, the fork beside it) stay apart */const X=[];for(const k in g.attributes){const a=g.attributes[k];if(/^(position|normal|uv|color)$/.test(k)||a.isInstancedBufferAttribute)continue;if(a.isInterleavedBufferAttribute||a.array.length<P.count*a.itemSize)return null;X.push(a)}
  // a table of numbers, not of words: this runs once, over some 200,000 corners
  const N=P.count,R=new Int32Array(N),C=new Int32Array(N),W=X.reduce((a,b)=>a+b.itemSize,0),E=new Int32Array(N*W);let z=1;while(z<N*2)z*=2;const T_=new Int32Array(z).fill(-1);let own_=0;
  for(let i=0;i<N;i++){const j=i*s;C[i]=((Math.floor(A[j]*c)&1023)<<20)|((Math.floor(A[j+1]*c)&1023)<<10)|(Math.floor(A[j+2]*c)&1023);let q=i*W,H=Math.imul(C[i],0x9E3779B1);for(const a of X)for(let k=0;k<a.itemSize;k++){const v=Math.round(a.array[i*a.itemSize+k]*4);E[q++]=v;H=Math.imul(H^v,0x85EBCA6B)}
   let p=(H^H>>>15)&z-1;for(;;){const r=T_[p];if(r<0){T_[p]=i;R[i]=i;own_++;break}if(C[r]===C[i]){let ok=true;for(let k=0;k<W;k++)if(E[r*W+k]!==E[i*W+k]){ok=false;break}if(ok){R[i]=r;break}}p=p+1&z-1}}
  if(own_<12)return null;/* a shape that is only put together on the card */const O=new Uint32Array(n);let m=0;z=1;while(z<n)z*=2;const Q_=new Int32Array(z).fill(-1);
  for(let i=0;i<n;i+=3){let a=R[I?I[i]:i],b=R[I?I[i+1]:i+1],d=R[I?I[i+2]:i+2];if(a===b||b===d||a===d)continue;while(a>b||a>d){const t=a;a=b;b=d;d=t}let p=Math.imul(Math.imul(a,0x9E3779B1)^b,0x85EBCA6B)^d;p=(p^p>>>15)&z-1;let dup=false;for(;;){const r=Q_[p];if(r<0){Q_[p]=m;break}if(O[r]===a&&O[r+1]===b&&O[r+2]===d){dup=true;break}p=p+1&z-1}if(!dup){O[m]=a;O[m+1]=b;O[m+2]=d;m+=3}}
  if(m>n*.6)return null;if(!g.boundingSphere)g.computeBoundingSphere();const h=new THREE.BufferGeometry();for(const k in g.attributes)h.setAttribute(k,g.attributes[k]);h.setIndex(new THREE.BufferAttribute(N<65536?Uint16Array.from(O.subarray(0,m)):O.slice(0,m),1));h.boundingSphere=g.boundingSphere;h.boundingBox=g.boundingBox;TH.set(g,h);return h};
 // the short list of what may be drawn every frame, so that nobody has to go through the whole town for it
 let go=[];const GP=new WeakMap(),mine=new Set(),movers=()=>{go=[];mine.clear();bike.traverse(o=>mine.add(o));scene.traverse(o=>{if(!o.isMesh||o.userData.kept===1||!o.geometry||!(o.castShadow||o.shA||o.parent!==scene))return;const g=o===LIFE.r||o.shA&&!o.lit&&o.userData.x!=='ppl'||mine.has(o)&&o.castShadow&&o.userData.x!=='ppl'?thin(o.geometry):null;let p=o;if(g||o.children.length){p=GP.get(o);if(!p||p.geometry!==(g||o.geometry)){p=twin(o,g||o.geometry);GP.set(o,p)}}go.push({o,p})})},
  inBox=o=>{const n=o.count;if(!o.isInstancedMesh||o.shA||n>64||o.parent!==scene/* its places count from its parent */)return true;const g=o.geometry,e=o.instanceMatrix.array,r=g.boundingSphere&&g.boundingSphere.radius>=0?g.boundingSphere.radius+g.boundingSphere.center.length():14;for(let i=0;i<n;i++){const k=i*16;if(shSees(e[k+12],e[k+13],e[k+14],r*1.3))return true}return false},
  goes=(L,camera)=>{for(const e of go){const o=e.o;if(!o.castShadow||!o.visible||!o.layers.test(camera.layers))continue;let q=o.parent;while(q&&q.visible)q=q.parent;if(q||!inBox(o))continue;L.push(e.p===o?o:alike(e.p,o))}return L};
 /* A shadow strip may have been painted while this shape was off the card.
    The stand-ins have layers of their own, so draw and kit.fill also check off. */
 KEPT.back=o=>{if(!KEPT.on)return;const e=seen.get(o);if(e?.vis)touch(e.x,e.y,e.z,e.r);
  if(o.fl&&o.userData.kept===1){const f=o.fl.s;for(let i=0;i<o._instanceInfo.length*4;i+=4)touch(f[i],f[i+1],f[i+2],f[i+3])}};
 KEPT.scan=()=>{look=true};KEPT.recs=recs;KEPT.val=val;
 const rect=(i,j,w,h)=>{const t=tx*KEPT.S/KEPT.T;rects.push({i,j,w,h,a:i*t,b:(i+w)*t,c:j*t,d:(j+h)*t})},
  // whole blocks of squares that want drawing; a block may not run over the edge of the picture, where it begins again on the other side
  done=new Uint8Array(K*K),blocks=(want,most)=>{done.fill(0);let n=0;for(let j=0;j<K&&n<most;j++)for(let i=0;i<K&&n<most;i++){if(done[j*K+i]||!want(i0+i,j0+j))continue;let w=1,h=1;const fi=mod(i0+i-ox,K),fj=mod(j0+j-oy,K),ok=(a,b)=>!done[b*K+a]&&want(i0+a,j0+b);
    while(i+w<K&&fi+w<K&&ok(i+w,j))w++;if(most<99)w=Math.min(w,most);for(;j+h<K&&fj+h<K&&w*(h+1)<=most;h++){let all=true;for(let a=0;a<w;a++)if(!ok(i+a,j+h)){all=false;break}if(!all)break}
    for(let b=0;b<h;b++)for(let a=0;a<w;a++)done[(j+b)*K+i+a]=1;rect(i0+i,j0+j,w,h);n+=w*h}};
 // the light of the kept picture: as many views as there are strips
 /* a camera each: the library sends a camera's view to a program again only when the camera is another one */const cams=[],kf=new THREE.Frustum(),km=new THREE.Matrix4(),vp4=new THREE.Vector4(),one=new THREE.Vector2(1,1),size=new THREE.Vector2(1,1),tp=()=>KEPT.S/KEPT.T;
 const kl={shadow:{autoUpdate:true,needsUpdate:false,mapSize:size,map:null,camera:null,getFrameExtents:()=>one,getViewportCount:()=>rects.length,getFrustum:()=>kf,
  getViewport:i=>{const e=rects[i],t=tp();return vp4.set(mod(e.i-ox,K)*t,mod(e.j-oy,K)*t,e.w*t,e.h*t)},
  updateMatrices:(l,i)=>{const e=rects[i],c=kl.shadow.camera=cams[i]||(cams[i]=new THREE.OrthographicCamera());c.left=-(e.b-e.a)/2;c.right=-c.left;c.bottom=-(e.d-e.c)/2;c.top=-c.bottom;c.near=sun.shadow.camera.near;c.far=sun.shadow.camera.far;c.updateProjectionMatrix();c.position.set(0,0,0).addScaledVector(sr,(e.a+e.b)/2).addScaledVector(su,(e.c+e.d)/2).addScaledVector(sd,KEPT.D+900);
   km.makeBasis(sr,su,sd);c.quaternion.setFromRotationMatrix(km);c.updateMatrixWorld();kf.setFromProjectionMatrix(km.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse))}}};
 const draw=camera=>{const L=[];for(const s of SETS){s.fill();for(const q of s.q)if(q.visible)L.push(q)}for(const e of recs)if(e.vis&&!e.o.userData.off&&(e.r>1e8||hit(e.x,e.y,e.z,e.r))){const p=alike(e.p,e.o);p.geometry=e.o.geometry;p.userData=e.o.userData;p.onBeforeShadow=e.o.onBeforeShadow;p.onAfterShadow=e.o.onAfterShadow;if(e.r>1e8)p.frustumCulled=false;L.push(p)}
  const clear=renderer.clear,st=renderer.state,t=tp(),time=U.uTime.value;U.uTime.value=3;renderer.clear=function(){st.setScissorTest(true);for(let i=0;i<rects.length;i++){st.scissor(kl.shadow.getViewport(i));clear.call(renderer)}st.setScissorTest(false)};
  try{R0.call(renderer.shadowMap,[kl],shim(L),camera)}finally{renderer.clear=clear;U.uTime.value=time}if(!SUN_DEPTH)noSpill(rt)};
 /* somebody 7 to 17 m away is drawn with 1300 triangles, but his shadow is 4 cm a point: for it the shape of 400 is enough, and one order serves all 29 bodies */
 const CN=['aI','aT','aB','aX','aY'],cg=new THREE.BufferGeometry(),cq=(()=>{const f=PB.far[0],n=LITE?160:500;for(const k of['position','normal'])cg.setAttribute(k,f.geometry.attributes[k]);cg.setIndex(f.geometry.index);cg.boundingSphere=new THREE.Sphere(new V3(),1e5);for(const k of CN)cg.setAttribute(k,new THREE.InstancedBufferAttribute(new Float32Array(n*4),4).setUsage(THREE.DynamicDrawUsage));return mk(cg,f.material,n,f.instanceColor,f.customDepthMaterial)})();
 KEPT.cn=0;KEPT.crowd=(m,q)=>{const k=KEPT.cn,A=cq.instanceMatrix.array;if(k*16>=A.length){shFirst(m,q);return}KEPT.cn++;const B=m.instanceMatrix.array,g=m.geometry.attributes;for(let i=0;i<16;i++)A[k*16+i]=B[q*16+i];for(const c of CN){const a=cg.attributes[c].array,b=g[c].array;for(let i=0;i<4;i++)a[k*4+i]=b[q*4+i]}};
 const folk=()=>{const n=KEPT.cn;sent(cq,n);if(n)for(const c of CN){const a=cg.attributes[c];a.clearUpdateRanges();a.addUpdateRange(0,n*4);a.needsUpdate=true}};
 const live=shim([]);
 if(KEPT.on){
  if(!SUN_DEPTH)SLO.depth(copy);
  let receiving=null;
  const castDepth=(M,lights,camera)=>{
   const light=sun.shadow,S=KEPT.S;
   if(!receiving||receiving.width!==S){
    light.map?.dispose();
    receiving=light.map=SUN_DEPTH.target(S);
    light.camera.updateProjectionMatrix()
   }
   const bounded=wedge(camera,S),clear=renderer.clear,st=renderer.state,o=cm.uniforms.o.value;
   // Copy before drawing cyclists, trains and the crowd, which then
   // compete with buildings in the very same depth buffer.
   renderer.clear=function(){
    if(bounded)clear.call(renderer,false,true,false);
    SUN_DEPTH.copy(rt,receiving,o.x,o.y,bounded?wr:null);
    if(bounded){st.setScissorTest(true);st.scissor(wr)}
   };
   try{R0.call(M,lights,live,camera)}
   finally{renderer.clear=clear}
  };
  renderer.shadowMap.render=function(lights,s,camera){const M=renderer.shadowMap;if(s!==scene||!lights.includes(sun)||!tx)return R0.call(M,lights,s,camera);if(M.autoUpdate===false&&M.needsUpdate===false)return;
   KEPT.st.frames++;if(!rt){const n=KEPT.S/KEPT.T*K;rt=SUN_DEPTH?SUN_DEPTH.target(n):new THREE.WebGLRenderTarget(n,n,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter});rt.texture.name='kept shadow';kl.shadow.map=rt;cm.uniforms.t.value=rt.texture;cm.uniforms.n.value=n;val.fill(0)}
   for(let i=recs.length-1;i>=0;i--)if(!same(recs[i])){const e=recs[i];moved.add(e.o);drop(e);look=true}
   const T_=tp();i0=Math.floor(X0/T_);j0=Math.floor(Y0/T_);const a1=Math.floor((X0+KEPT.S-1)/T_)-i0,b1=Math.floor((Y0+KEPT.S-1)/T_)-j0;
   tick++;if(look||inn!==cam.layers.mask||cam.position.distanceToSquared(at0_)>100){look=false;inn=cam.layers.mask;scan()}else if(tick%6===0)scan(tick/6&3);at0_.copy(cam.position);
   const empty=(i,j)=>{const k=slot(i,j);return!val[k]||own[k*2]!==i||own[k*2+1]!==j};let n=0,old=0;for(let j=0;j<=b1;j++)for(let i=0;i<=a1;i++)if(empty(i0+i,j0+j))n++;rects.length=0;
   if(n>K*K*.55){ox=i0;oy=j0;val.fill(0);rect(i0,j0,a1+1,b1+1);KEPT.st.full++}
   else if(n)blocks((i,j)=>i<=i0+a1&&j<=j0+b1&&empty(i,j),99);
   else blocks((i,j)=>i<=i0+a1&&j<=j0+b1&&val[slot(i,j)]===2,K);
   if(rects.length){U0=V0=1e9;U1=V1=-1e9;for(const e of rects){U0=Math.min(U0,e.a);U1=Math.max(U1,e.b);V0=Math.min(V0,e.c);V1=Math.max(V1,e.d)}draw(camera);KEPT.st.rects++;for(const e of rects)for(let j=e.j;j<e.j+e.h;j++)for(let i=e.i;i<e.i+e.w;i++){const k=slot(i,j);val[k]=1;own[k*2]=i;own[k*2+1]=j}}
   else if(wait.length){/* all is in: from now on the kept picture speaks for them */let all=true;for(let j=0;j<=b1&&all;j++)for(let i=0;i<=a1;i++)if(val[slot(i0+i,j0+j)]!==1){all=false;break}if(all){for(const o of wait)if(o.userData.kept===2)o.castShadow=false;wait=[]}}
   cm.uniforms.o.value.set(mod(X0-ox*T_,K*T_),mod(Y0-oy*T_,K*T_));folk();const children=live.children;children.length=0;if(!SUN_DEPTH)children.push(copy);if(cq.visible)children.push(cq);goes(children,camera);
   if(SUN_DEPTH)return castDepth(M,lights,camera);
   if(!wedge(camera,KEPT.S)){copy.geometry=tri;R0.call(M,lights,live,camera);noSpill(sun.shadow.map);return}
   copy.geometry=wg;const clear=renderer.clear,st=renderer.state;renderer.clear=function(){clear.call(renderer);/* emptied as a whole, which costs a phone's card nothing */st.setScissorTest(true);st.scissor(wr)};try{R0.call(M,lights,live,camera)}finally{renderer.clear=clear}noSpill(sun.shadow.map)}}
}
