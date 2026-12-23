/* ---------- people, finer: the near bodies with loose hair, the full pictures, the fine normals and 59 faces.
   All of it comes once the ride has begun, for the people nearest to you first, and takes the place of what was there without anyone vanishing ---------- */
if(LITE<2){const left=AV.map((_,i)=>i),D2=new Float64Array(AV.length),own=['aI','aT','aB','aX','aY'];
 // hair that stands off the head: four more layers of the same triangles, grown out by the shader
 const capX=PD.av.find(a=>a.n==='Male_Adult_17').fc[1];/* he wears a cap: no loose hair */
 const shells=(q,f)=>{/* a few triangles of the eyelids are marked as hair as well: nothing grows there */const T=f[1]===capX?[]:q.T.filter((_,k)=>{const j=k-k%3,g=o=>(q.p[q.T[j]*3+o]+q.p[q.T[j+1]*3+o]+q.p[q.T[j+2]*3+o])/3/f[3],y=g(1)-f[0];return!(g(0)>f[1]-.10&&Math.abs(g(2))<.062&&y>-.03&&y<.062)});if(mobile||!T.length)return q;const id=new Map();for(const i of T)if(!id.has(i))id.set(i,id.size);const L=4,m=id.size,N=q.n+m*L,K_=[...id.keys()],g=(A,k)=>{const B=new A.constructor(N*k);B.set(A);for(let l=0;l<L;l++)for(let j=0;j<m;j++){const i=K_[j]*k,o=(q.n+m*l+j)*k;for(let z=0;z<k;z++)B[o+z]=A[i+z]}return B};if(N>65535)return q;const o={n:N,p:g(q.p,3),nr:g(q.nr,3),uv:g(q.uv,2),si:g(q.si,4),sw:g(q.sw,4),c:g(q.c,1),i:new Uint16Array(q.i.length+T.length*L)};o.i.set(q.i);for(let l=0;l<L;l++){for(let j=0;j<m;j++)o.c[q.n+m*l+j]=5+l;for(let k=0;k<T.length;k++)o.i[q.i.length+T.length*l+k]=q.n+m*l+id.get(T[k])}return o};
 // pictures go to the card once and are then let go of; what they replace is thrown away
 const once=t=>{t.onUpdate=()=>{t.image.close?.();t.onUpdate=null}},W=mobile?288:576,H=mobile?192:384,[,G]=canv(W,H),read=im=>{G.clearRect(0,0,W,H);G.drawImage(im,0,0,W,H);im.close?.();return G.getImageData(0,0,W,H).data};
 const faces=async()=>{await SLO.file('data/faces.js');const F=window.WFACE;if(!F)return 0;
  for(const[u,L,w,h,ch]of[[TFA,F.face,F.x,F.y,4],[THM,Object.values(F.hair),F.hw,F.hw,1]]){const n=L.length,d=new Uint8Array(w*h*ch*n),t=new THREE.DataArrayTexture(d,w,h,n),g=canv(w,h,true)[1];t.format=ch>1?THREE.RGBAFormat:THREE.RedFormat;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=4;t.generateMipmaps=true;
   for(let i=0;i<n;i++){const im=await PK.pic(PK.bin(L[i].slice(L[i].indexOf(',')+1)),false);L[i]=null;g.clearRect(0,0,w,h);g.drawImage(im,0,0,w,h);im.close?.();const p=g.getImageData(0,0,w,h).data;if(ch>1)d.set(p,i*w*h*4);else for(let k=0,o=i*w*h;k<w*h;k++)d[o+k]=p[k*4];t.addLayerUpdate(i);if((i+1)%5&&i<n-1)continue;/* five at a time; generateMipmaps must never change between calls: three.js would start a new, empty texture */t.needsUpdate=true;renderer.initTexture(t);if(SLO.on)await frames(1)}
   t.image.data=null;const old=u.value;u.value=t;old.dispose()}
  window.WFACE=null;PB.faces=true;return 1};
 let F=null;while(left.length){D2.fill(1e12);for(const L of[people,STILL])for(const p of L)if(p.gx!==undefined){const x=p.gx-cam.position.x,n=p.gn+cam.position.z,d=x*x+n*n;if(d<D2[p.a])D2[p.a]=d}left.sort((a,b)=>D2[b]-D2[a]);const ai=left.pop();
  if(!F&&(D2[ai]>400||left.length<16))F=await faces();
  /* If either shape is missing, keep the one on show. SLO.with retries it after the rest of the town is ready. */
  await SLO.with('data/people1-'+ai+'.js',async()=>{if(!await PB.come(ai))return;
  /* phones: the middle body stays for whoever stands next to you too: on a small screen nobody can tell it from one of twice the corners. Its pictures are on the card only while near: PNEAR in 17_people.js */if(mobile)return;
  await SLO.with('data/people2-'+ai+'.js',async()=>{const A=AV[ai],q=window.WPPL2[ai];
  const z=PK.bin(q.z);delete WPPL2[ai];let at=q.m[0];const cut_=i=>z.subarray(at,at+=q.i[i]),cuts=[cut_(0),cut_(1),cut_(2)];
  const pics=cuts.map(u=>PK.pic(u)),u8=await PK.inflate(z.subarray(0,q.m[0]));
  const body=PK.mesh(u8,q.m[1],q.m[2],true,true);
  const full=shells(body,PD.av[ai].fc);
  {const m=A.M[0],g=PK.geo(full);for(const k of own)g.setAttribute(k,m.geometry.attributes[k]);m.geometry=g}
  const[im,n_,m_]=await Promise.all(pics);
  const N=read(n_);
  const M_=read(m_);
  const d=new Uint8Array(W*H*4);for(let k=0;k<d.length;k+=4){d[k]=N[k];d[k+1]=N[k+1];d[k+2]=M_[k];d[k+3]=M_[k+1]}
  const nm=new THREE.DataTexture(d,W,H);nm.generateMipmaps=true;nm.minFilter=THREE.LinearMipmapLinearFilter;nm.magFilter=THREE.LinearFilter;nm.anisotropy=4;nm.needsUpdate=true;renderer.initTexture(nm);
  {A.u.tM.value=nm;A.nm.dispose();A.nm=nm}
  if(im){const t=PK.tex(im,{anisotropy:8});once(t);renderer.initTexture(t);for(const l of[0,1])A.M[l].material.map=t;A.map.dispose();A.map=t}
  A.fine=true})})}
}else for(let i=0;i<AV.length;i++)await PB.come(i);
