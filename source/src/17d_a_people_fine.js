/* ---------- people, finer: the near bodies with loose hair, the full pictures, the fine normals and 59 faces.
   All of it comes once the ride has begun, for the people nearest to you first, and takes the place of what was there without anyone vanishing ---------- */
/* how near is the nearest with each body? */
const pD2=new Float64Array(AV.length),pRest=ms=>new Promise(r=>setTimeout(r,ms)),pDist=()=>{const eye=SLO.eye(),flight=SLO.flight();pD2.fill(1e12);for(const L of[people,STILL])for(const p of L)if(p.gx!==undefined){const x=p.gx-eye.x,n=p.gn+eye.z,d=flight?flight(p.gx,p.gy??p.yy??p.y??0,-p.gn):x*x+n*n;if(d<pD2[p.a])pD2[p.a]=d}};
/* the middle shape of a body shows from 17 m on: its file is asked for at 45 m, or three seconds before. Until it is there the coarse one stands in */
const pMid=async()=>{const L=new Set(AV.keys()),retry=[],busy=new Set();
 while(L.size){if(!SLO.full&&(!window.PLAY||document.hidden||busy.size>=2)){await pRest(300);continue}
  pDist();let b=-1;const now=performance.now();for(const i of L)if(!busy.has(i)&&!(retry[i]>now)&&(b<0||pD2[i]<pD2[b]))b=i;
  if(b<0||!SLO.full&&pD2[b]>SLO.reach(mode==='cine'?90:45,3)**2){await pRest(400);continue}
  /* Retry the missing body, without keeping the others waiting behind it. */
  busy.add(b);const job=PB.come(b).then(ok=>{busy.delete(b);if(ok||SLO.full)L.delete(b);else retry[b]=performance.now()+20000});
  if(SLO.full)await job}}
if(SLO.full)await pMid();else pMid().catch(e=>console.error('people',e));
if(LITE<2&&(!KEEP.lean||SLO.full)){
 // hair that stands off the head: three more layers of the same triangles, grown out by the shader
 const capX=PD.av.find(a=>a.n==='Male_Adult_17').fc[1];/* he wears a cap: no loose hair */
 const shells=(q,f)=>{/* a few triangles of the eyelids are marked as hair as well: nothing grows there */const T=f[1]===capX?[]:q.T.filter((_,k)=>{const j=k-k%3,g=o=>(q.p[q.T[j]*3+o]+q.p[q.T[j+1]*3+o]+q.p[q.T[j+2]*3+o])/3/f[3],y=g(1)-f[0],z=Math.abs(g(2));return!(g(0)>f[1]-.10&&z<.062&&y>-.03&&y<.062||/* the shadow between the collar bones */y<-.15&&g(0)>f[1]-.085&&z<.04)});if(mobile||T.length<27/* a handful is a mark on the skin, no head of hair */)return q;const id=new Map();for(const i of T)if(!id.has(i))id.set(i,id.size);const L=3,m=id.size,N=q.n+m*L,K_=[...id.keys()],g=(A,k)=>{const B=new A.constructor(N*k);B.set(A);for(let l=0;l<L;l++)for(let j=0;j<m;j++){const i=K_[j]*k,o=(q.n+m*l+j)*k;for(let z=0;z<k;z++)B[o+z]=A[i+z]}return B};if(N>65535)return q;const o={n:N,p:g(q.p,3),nr:g(q.nr,3),uv:g(q.uv,2),si:g(q.si,4),sw:g(q.sw,4),c:g(q.c,1),i:new Uint16Array(q.i.length+T.length*L)};o.i.set(q.i);for(let l=0;l<L;l++){for(let j=0;j<m;j++)o.c[q.n+m*l+j]=5+l;for(let k=0;k<T.length;k++)o.i[q.i.length+T.length*l+k]=q.n+m*l+id.get(T[k])}return o};
 // pictures go to the card once and are then let go of; what they replace is thrown away
 const once=t=>{t.onUpdate=()=>{t.image.close?.();t.onUpdate=null}},W=mobile?288:576,H=mobile?192:384,[,G]=canv(W,H),read=im=>{G.clearRect(0,0,W,H);G.drawImage(im,0,0,W,H);im.close?.();return G.getImageData(0,0,W,H).data};
 // Decode a few layers at a time. All layers are tightly packed, without a
 // source rectangle. The general Three texture-copy path asks WebGL for
 // five unpack parameters per batch. On drivers with a long draw queue
 // that can block steering until the preceding frame has finished.
 const faceLayers=(t,d,start,count,ch)=>TA_(t,(gl,target)=>{
  gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
  gl.texSubImage3D(target,0,0,0,start,t.image.width,t.image.height,count,ch===4?gl.RGBA:gl.RED,gl.UNSIGNED_BYTE,d);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT,4)
 });
 const copyFace=(g,im,d,w,h,ch,i)=>{
  const edge=ch===4?faceBorder:0;
  g.clearRect(0,0,w,h);g.drawImage(im,-edge,0,w+edge*2,h);im.close?.();
  const p=g.getImageData(0,0,w,h).data;
  if(ch>1)d.set(p,i*w*h*4);else for(let k=0,o=i*w*h;k<w*h;k++)d[o+k]=p[k*4];
  gone(p)
 };
 // Packed visibility from source/pipeline/people_ambient.mjs, requested only once the
 // faces are in reach. Shapes and their visibility may arrive in either order.
 const applyAO=(d,counts)=>{
  if(counts.length!==2*AV.length||counts.reduce((n,m)=>n+m,0)!==d.length)return;
  let offset=0;
  for(let i=0;i<AV.length;i++){
   const A=AV[i];A.ambient=[];
   for(const l of [1,0]){
    const n=counts[2*i+1-l];
    if(!mobile||l===1){
     A.ambient[l]=d.subarray(offset,offset+n);
     if(l?A.mid:A.fine)pplAmbient(A,A.M[l].geometry,l)
    }
    offset+=n
   }
  }
 };
 const ambient=async()=>{
  await SLO.file('data/peopleAO.js');
  const a=window.WPPLAO;if(!a)return;
  const d=await PK.inflate(PK.bin(a.z));window.WPPLAO=null;
  applyAO(d,a.counts)
 };
 let ambientLoad=null;
 const faces=async()=>{ambientLoad??=ambient().catch(e=>console.warn('people light',e));if(SLO.full)await ambientLoad;await SLO.file('data/faces.js');const F=window.WFACE;if(!F)return 0;
  for(const[u,L,w,h,ch]of[[TFA,F.face,F.x-2*faceBorder,F.y,4],[THM,Object.values(F.hair),F.hw,F.hw,1]]){
   const n=L.length,batch=Math.min(5,n),d=new Uint8Array(w*h*ch*batch),t=new THREE.DataArrayTexture(null,w,h,n),g=canv(w,h,true)[1];
   t.format=ch>1?THREE.RGBAFormat:THREE.RedFormat;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=4;t.generateMipmaps=true;
   try{
    t.source.dataReady=false;t.needsUpdate=true;renderer.initTexture(t);SQUEEZE?.filling(t,true);
    for(let start=0;start<n;start+=batch){
     const count=Math.min(batch,n-start);
     for(let i=0;i<count;i++){
      const pic=L[start+i],im=await PK.pic(PK.bin(pic.slice(pic.indexOf(',')+1)),false);
      copyFace(g,im,d,w,h,ch,i)
     }
     faceLayers(t,d,start,count,ch);
     if(SLO.on)await frames(1)
    }
    arrMip(t);SQUEEZE?.filling(t,false)
   }catch(e){t.dispose();throw e}
   finally{gone(d);g.canvas.width=g.canvas.height=0}
   const old=u.value;u.value=t;old.dispose()
  }
  window.WFACE=null;PB.faces=true;return 1};
 /* A face can be wanted after the last fine body, and the phone wants faces only.
    A full build has no rider to bring them into reach. Try once there. */
 const faceRun=async()=>{for(;;){if(!SLO.full){if(!(window.RIDE||SOFTWARE&&window.PLAY&&HOLD.on&&!Q.has('latefaces'))||document.hidden){await pRest(250);continue}
   pDist();const reach=SLO.reach(40,3);if(!pD2.some(d=>d<reach*reach)){await pRest(500);continue}}
  try{if(await faces())return}catch(e){console.warn('faces',e)}
  if(SLO.full)return;await pRest(20000)}};
 if(SLO.full)await faceRun();else faceRun();
 /* a function of its own, not in slices: the builder (stage.cjs) puts a look at the clock before every step of a loop in an async one, and here that is a million looks, 80 ms in one piece for each body */
 const both=(N,M_)=>{const d=new Uint8Array(W*H*4);for(let k=0;k<d.length;k+=4){d[k]=N[k];d[k+1]=N[k+1];d[k+2]=M_[k];d[k+3]=M_[k+1]}return d};
 const finer=async ai=>{if(!await SLO.file('data/people2-'+ai+'.js',undefined,false))return false;
  const A=AV[ai],q=window.WPPL2?.[ai];if(!q)return false;
  const z=PK.bin(q.z);let at=q.m[0];const cut_=i=>z.subarray(at,at+=q.i[i]),cuts=[cut_(0),cut_(1),cut_(2)];
  const [im,n_,m_,u8]=await Promise.all([...cuts.map(u=>PK.pic(u)),PK.inflate(z.subarray(0,q.m[0]))]);
  await calm();const body=PK.mesh(u8,q.m[1],q.m[2],true,true);await calm();
  if(PD.av[ai].n==='Female_Party_02')PK.shut(body,PD.av[ai].fc);const full=shells(body,PD.av[ai].fc);await calm();
  {const m=A.M[0],g=PK.geo(full,PD.av[ai]);g.userData.surfaceCount=body.n;pplAmbient(A,g,0);PB.replace(m,g,true);if(full!==body)m.userData.hairBase=body.i.length}

  await calm();const N=read(n_);await calm();
  const M_=read(m_);await calm();
  const d=both(N,M_);gone(N);gone(M_);
  const nm=new THREE.DataTexture(d,W,H);nm.generateMipmaps=true;nm.minFilter=THREE.LinearMipmapLinearFilter;nm.magFilter=THREE.LinearFilter;nm.anisotropy=4;nm.needsUpdate=true;PB.upload(nm);if(!nm.image.data)gone(d);
  {A.u.tM.value=nm;A.nm.dispose();A.nm=nm}
  if(im){const t=PK.tex(im,{anisotropy:8});once(t);renderer.initTexture(t);PB.dress(A,t)}
  A.fine=true;delete WPPL2[ai];return true};
 const go_=async()=>{const left=new Set(AV.keys()),retry=[];
  while(left.size){if(!SLO.full&&(!window.RIDE||document.hidden)){await pRest(500);continue}
   pDist();const now=performance.now();let ai=-1;
   for(const i of left)if(AV[i].mid&&!(retry[i]>now)&&(ai<0||pD2[i]<pD2[ai]))ai=i;
   /* Only the middle loader asks for a middle body, even after failure. */
   if(ai<0||!SLO.full&&pD2[ai]>SLO.reach(mode==='cine'?40:20,3)**2){if(SLO.full)break;await pRest(500);continue}
   try{if(await finer(ai)){left.delete(ai);continue}}catch(e){console.warn('person',ai,e)}
   if(SLO.full)left.delete(ai);else retry[ai]=performance.now()+20000}};
 if(!mobile){if(SLO.full)await go_();else go_().catch(e=>console.error('people, finer',e))}
}
