/* ---------- ?fps only: what is on the graphics card ----------
   Safari tells nobody how much memory a page holds. But everything that goes to the card goes through a handful of calls, so they can be counted. Without ?fps none of this exists. */
const CARD=Q.has('fps')?{shape:0,pic:0,target:0,nb:0,nt:0,sent:0,top:0}:null;
if(CARD){const P=WebGL2RenderingContext.prototype,B=new WeakMap(),X=new WeakMap(),R=new WeakMap(),on={},at={};let unit=0,rb=null;
 const by=f=>({0x881A:8,0x8814:16,0x8229:1,0x822B:2,0x8C41:4,0x822D:2,0x8230:8,0x81A5:2,0x881B:6,0x8815:12,0x8CAD:8,0x1903:1,0x8227:2})[f]||4,w=(k,f)=>{const o=P[k];P[k]=function(...a){const r=o.apply(this,a);f(a,r);return r}},
 of=t=>X.get(at[unit+(t>=0x8515&&t<=0x851A?0x8513:t)]),put=(r,n)=>{if(!r)return;const k=r.t?'target':'pic';CARD[k]+=n-r.n;r.n=n},chain=(l,w,h,d,b)=>{let n=0;for(let i=0;i<l;i++)n+=Math.max(1,w>>i)*Math.max(1,h>>i)*d*b;return n};
 w('bindBuffer',a=>{on[a[0]]=a[1]});w('createBuffer',(a,b)=>{CARD.nb++;B.set(b,0)});w('deleteBuffer',a=>{const n=B.get(a[0]);if(n!==undefined){CARD.shape-=n;CARD.nb--;B.delete(a[0])}});
 w('bufferData',a=>{const b=on[a[0]],n=typeof a[1]==='number'?a[1]:a[4]?a[4]*a[1].BYTES_PER_ELEMENT:a[1]?.byteLength||0;CARD.sent+=n;if(b){CARD.shape+=n-(B.get(b)||0);B.set(b,n)}});w('bufferSubData',a=>{CARD.sent+=a[4]?a[4]*a[2].BYTES_PER_ELEMENT:a[2]?.byteLength||0});
 w('activeTexture',a=>{unit=a[0]});w('bindTexture',a=>{at[unit+a[0]]=a[1]});w('createTexture',(a,t)=>{CARD.nt++;X.set(t,{n:0})});w('deleteTexture',a=>{const r=X.get(a[0]);if(r){put(r,0);CARD.nt--;X.delete(a[0])}});
 w('texStorage2D',a=>put(of(a[0]),chain(a[1],a[3],a[4],a[0]===0x8513?6:1,by(a[2]))));w('texStorage3D',a=>put(of(a[0]),chain(a[1],a[3],a[4],a[5],by(a[2]))));
 w('texImage2D',a=>{const r=of(a[0]);if(!r)return;const i=a[5],n=a.length>=9?a[3]*a[4]*by(a[2]):(i?.width||0)*(i?.height||0)*by(a[2]);if(!a[1])put(r,n)});
 w('framebufferTexture2D',a=>{const r=X.get(a[3]);if(r&&!r.t){CARD.pic-=r.n;CARD.target+=r.n;r.t=1}});
 w('bindRenderbuffer',a=>{rb=a[1]});const st=(s,f,w,h)=>{if(!rb)return;const n=w*h*by(f)*Math.max(1,s);CARD.target+=n-(R.get(rb)||0);R.set(rb,n)};w('renderbufferStorage',a=>st(1,a[1],a[2],a[3]));w('renderbufferStorageMultisample',a=>st(a[1],a[2],a[3],a[4]));w('deleteRenderbuffer',a=>{const n=R.get(a[0]);if(n){CARD.target-=n;R.delete(a[0])}});
 /* and what the page keeps for itself, as far as it can be looked up: sounds, pictures waiting as files, folded places, and the numbers of shapes that move or are small */
 CARD.page=()=>{let snd=0,pic=0,park=0,num=0;const S=new Set(),add=a=>{const b=a?.buffer;if(b&&!S.has(b)){S.add(b);num+=b.byteLength}};for(const k in SN.b)snd+=SN.b[k].length*4*SN.b[k].numberOfChannels;for(const r of PIC.L.values())pic+=r.src.size||(r.src.width*r.src.height*4||0);for(const e of PARK.L)if(e.st)for(const a of PARK.parts(e.g))park+=a.zip?.u.byteLength||0;
  scene.traverse(m=>{const g=m.geometry;if(g){for(const k in g.attributes){const a=g.attributes[k];add(a.isInterleavedBufferAttribute?a.data.array:a.array)}add(g.index?.array)}add(m.instanceMatrix?.array);add(m.instanceColor?.array)});return{snd,pic,park,num}}}
