/* ---------- a corner that several triangles share is sent, and worked out, once ----------
   Much of the town is made of loose triangles: three corners each, though most of them are the very same corner as their neighbour's, down to the last bit. The card works through every one of them.
   SHARE.go(shape) keeps one of each and writes a list of which triangle uses which. Nothing is rounded and the triangles keep their order, so the picture is the same to the last point, and so are the
   runs of 01e_cut.js. It happens when three.js meets a shape for the first time, just before it sends the numbers; on phones after they have been made smaller (00c_memory.js).
   Left alone: whatever changes later, small things, and shapes whose program counts the corners itself (gl_VertexID): userData.byId, or all corners alike. ?noshare switches it off. */
const SHARE={on:!Q.has('noshare'),min:2000,n:0,was:0,now:0,ms:0,seen:new WeakMap(),
 words(a){/* the bits of every corner, as whole numbers */const d=a.isInterleavedBufferAttribute?a.data:a,s=d.array,w=(a.isInterleavedBufferAttribute?d.stride:a.itemSize)*s.BYTES_PER_ELEMENT;if(w%4===0&&s.byteOffset%4===0)return[new Uint32Array(s.buffer,s.byteOffset,s.byteLength>>2),w>>2];
  if(w%2===0&&s.byteOffset%2===0)return[new Uint16Array(s.buffer,s.byteOffset,s.byteLength>>1),w>>1];
  return[new Uint8Array(s.buffer,s.byteOffset,s.byteLength),w]},
 go(g){if(!SHARE.on||g.index||g.userData.byId||g.isInstancedBufferGeometry||g.morphAttributes.position||g.groups.length>1)return;const P=g.attributes.position,n=P?.count;if(!(n>=SHARE.min)||n%3)return;
  const K=Object.keys(g.attributes).filter(k=>!g.attributes[k].isInstancedBufferAttribute),A=K.map(k=>g.attributes[k]);for(const a of A){const d=a.isInterleavedBufferAttribute?a.data:a;if(!d.array||a.count<n||d.array.length<n*(a.isInterleavedBufferAttribute?d.stride:a.itemSize)||d.usage!==THREE.StaticDrawUsage||a.live||d.live||d.updateRanges?.length||a.isInterleavedBufferAttribute&&A.some(b=>b!==a&&b.data===d))return}
  const t=performance.now(),old=SHARE.seen.get(P);let R=old&&old.A.length===A.length&&old.A.every((a,i)=>a===A[i])?old:null;
  if(!R){
   const W=A.map(SHARE.words),m=W.length,V=W[K.indexOf('position')];if(!V)return;
   const v=V[0],stride=V[1];
   const same=(i,k)=>{
    for(let q=0;q<m;q++){
     const u=W[q][0],w=W[q][1];
     for(let a=i*w,b=k*w,e=a+w;a<e;a++,b++)if(u[a]!==u[b])return false
    }
    return true
   };
   // A position leads to a short list of candidates. Every word still
   // has to match, including the bit patterns of all other attributes.
   // For many distinct corners at the same place use the full key instead.
   const all=i=>{
    let h=0;
    for(let q=0;q<m;q++){
     const u=W[q][0],w=W[q][1];
     for(let j=i*w,e=j+w;j<e;j++){h=Math.imul(h^u[j],0x9e3779b1);h^=h>>>15}
    }
    return h
   };
   const fill=(N,sample=false)=>{
    let z=1024;while(z<N*1.25)z*=2;
    const mask=z-1,Type=N<=65535?Uint16Array:Uint32Array,limit=sample?5000:Math.floor(N*.8),
     T=new Type(z),I=sample?null:new Type(N),F=sample?null:new Type(limit);
    let c=0,crowded=stride!==3;
    for(let i=0;i<N;i++){
     const j=i*stride;
     let h;
     if(crowded)h=all(i);
     else{
      h=Math.imul(v[j],0x9e3779b1);
      h=Math.imul(h^v[j+1],0x9e3779b1);
      h=Math.imul(h^v[j+2],0x9e3779b1);
      h^=h>>>16
     }
     h&=mask;
     let probes=0;
     for(;;){
      const k=T[h]-1;
      if(k<0){
       if(c>=limit){gone(T);if(I){gone(I);gone(F)}return null}
       T[h]=i+1;
       if(I){F[c]=i;I[i]=c}
       c++;break
      }
      if(same(i,k)){if(I)I[i]=I[k];break}
      if(++probes>64&&!crowded){T.fill(0);c=0;crowded=true;i=-1;break}
      h=h+1&mask
     }
    }
    gone(T);
    if(c<=2){if(I){gone(I);gone(F)}return null}
    return {I,F,c}
   };
   // A sample needs only the table, not an index or a list of source corners.
   if(n>9000&&!fill(6000,true))return;
   const pick=fill(n);if(!pick)return;
   const {I,F,c}=pick;
   R={A,B:A.map(a=>{const il=a.isInterleavedBufferAttribute,d=il?a.data:a,w=il?d.stride:a.itemSize,s=d.array,o=new s.constructor(c*w);for(let i=0;i<c;i++){const f=F[i]*w;for(let j=0;j<w;j++)o[i*w+j]=s[f+j]}let b;if(il){const D=new THREE.InterleavedBuffer(o,d.stride);D.onUploadCallback=d.onUploadCallback;if(d.park)D.park=1;b=new THREE.InterleavedBufferAttribute(D,a.itemSize,a.offset,a.normalized)}else{b=new a.constructor(o,a.itemSize,a.normalized);if(a.gpuType!==undefined)b.gpuType=a.gpuType;b.name=a.name;if(a.isFloat16BufferAttribute)b.isFloat16BufferAttribute=true}if(a.park)b.park=1;return b}),
    I:new THREE.BufferAttribute(c<65536&&I.BYTES_PER_ELEMENT===4?new Uint16Array(I):I,1)};
   gone(F);if(R.I.array!==I)gone(I);
   SHARE.seen.set(P,R);SHARE.n++;SHARE.was+=n;SHARE.now+=c}
  K.forEach((k,i)=>{g.attributes[k]=R.B[i]});g.index=R.I;if(g.userData.park){R.I.park=1;R.I.isIx=true}SHARE.ms+=performance.now()-t}};
{const on=THREE.BufferGeometry.prototype.addEventListener;THREE.BufferGeometry.prototype.addEventListener=function(t,f){if(t==='dispose'){on.call(this,t,f);/* on phones this has made the numbers smaller */SHARE.go(this);return}return on.call(this,t,f)}}
