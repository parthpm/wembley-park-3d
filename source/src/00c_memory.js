/* ---------- memory: once a shape or a picture is on the graphics card, the copy in ordinary memory goes ----------
   three.js keeps both for ever. For this town that is over two gigabytes nobody reads again, and Safari closes a page that large.
   Kept: anything instanced or marked dynamic, anything small, textures flagged userData.live, and everything with ?keep (scene export). */
/* Road heights repeat in square patches. The colour sheets have long
   runs separated by fine antialiased edges. A small directory points
   to the changes in each group of 256 pixels. Queries need only a few
   comparisons. Keep lookup closures separate to release the flat arrays. */
const thinAt=(I,tw)=>(i,j)=>I[(j>>4)*tw+(i>>4)]<<8|(j&15)<<4|i&15,
 runAt=(R,X,w)=>(i,j)=>{
  const p=j*w+i,t=p>>>8,x=p&255;
  let a=R[t],b=R[t+1];
  while(a+1<b){const m=a+b>>>1;if(X[m]<=x)a=m;else b=m}
  return a*4
 },flatAt=w=>(i,j)=>(j*w+i)*4;
const thinRuns=function*(A,w,h){
 const N=w*h,V=new Uint32Array(A.buffer,A.byteOffset,N),
  R=new Uint32Array(Math.ceil(N/256)+1);
 let n=0;
 for(let i=0;i<N;i+=256){
  if((i&131071)===0)yield;
  R[i>>>8]=n++;
  const e=Math.min(i+256,N);
  for(let j=i+1;j<e;j++)if(V[j]!==V[j-1])n++
 }
 R[R.length-1]=n;
 if(n*5+R.byteLength>=V.byteLength)return {d:A,at:flatAt(w)};
 const X=new Uint8Array(n),D=new Uint32Array(n);
 for(let i=0;i<N;i+=256){
  if((i&131071)===0)yield;
  const e=Math.min(i+256,N);let o=R[i>>>8];
  D[o++]=V[i];
  for(let j=i+1;j<e;j++)if(V[j]!==V[j-1]){X[o]=j-i;D[o++]=V[j]}
 }
 return {d:new Uint8Array(D.buffer),at:runAt(R,X,w)}
};
const thinGo=function*(A,w,h,c=1){
 if(c===4)return yield*thinRuns(A,w,h);
 const V=A,side=16,area=side*side,tw=Math.ceil(w/side),th=Math.ceil(h/side),
  I=tw*th>65536?new Uint32Array(tw*th):new Uint16Array(tw*th),one=new Map(),K=[];
 for(let t=0,b=0;b<h;b+=side,yield)for(let a=0;a<w;a+=side,t++){
  const x1=Math.min(w,a+side),y1=Math.min(h,b+side),v=V[b*w+a];let same=true;
  for(let y=b;y<y1&&same;y++)for(let k=y*w+a,e=y*w+x1;k<e;k++)if(V[k]!==v){same=false;break}
  let n=same?one.get(v):undefined;
  if(n===undefined){n=K.length;K.push(t);if(same)one.set(v,n)}
  I[t]=n
 }
 const D=new V.constructor(K.length*area);
 for(let n=0;n<K.length;n++){
  if(n%256===255)yield;
  const t=K[n],a=t%tw*side,b=(t/tw|0)*side,W=Math.min(side,w-a),H=Math.min(side,h-b);
  if(W<side||H<side)D.fill(V[b*w+a],n*area,n*area+area);
  for(let y=0;y<H;y++){
   const i=(b+y)*w+a,j=n*area+y*side;
   for(let k=0;k<W;k++)D[j+k]=V[i+k]
  }
 }
 return {d:D,at:thinAt(I,tw)}
},thin=(...a)=>{const g=thinGo(...a);for(;;){const r=g.next();if(r.done)return r.value}};
/* the numbers of a finished array go back at once. Safari clears old things away only every few seconds, and by then a few hundred MB have come together; moved into a buffer of length nothing they are free the same moment. Only for arrays nobody else reads */
const gone=o=>{const b=o.buffer;if(b.transfer&&o.byteLength===b.byteLength)b.transfer(0)};
/* A list that is written anew for every picture often comes out as it was: cars that stand, trees as you ride past, the colours of both. Sent all the same, that was 20 MB a second, and a phone gets warm from it.
   So each list remembers what it sent last, and only the stretch that differs goes to the card, or nothing. n: how many numbers count. A list out of sight is not sent before it is drawn again: until then
   the stretches add up. Whoever uses this for a list uses it every time. A list that has come out new from end to end four times running (people walking) goes as it is the next sixteen times:
   looking for what is the same in it is work as well. _h how often running, _k how many still go unlooked at */
const sendNew=(a,n)=>{const s=a.array,m=a._sn||0;let w=a._sw;if(n>s.length)n=s.length;if(a._k>0){a._k--;a._sn=0;sendPart(a,0,n);return}if(!w||w.length<n){const z=new s.constructor(Math.min(s.length,Math.ceil(n*1.4)));if(w)z.set(w);a._sw=w=z}
 const e=n<m?n:m;let i=0,j=n;while(i<e&&s[i]===w[i])i++;if(i===n){a._h=0;return}if(n<=m)while(s[j-1]===w[j-1])j--;if(j-i>400)w.set(s.subarray(i,j),i);else for(let k=i;k<j;k++)w[k]=s[k];if(n>m)a._sn=n;
 if(m)if(j-i>n*.8){if((a._h=(a._h|0)+1)>3)a._k=16}else a._h=0;sendPart(a,i,j)},
 sendPart=(a,i,j)=>{const R=a.updateRanges;for(let k=0;k<R.length;k++){const r=R[k];if(r.start<i)i=r.start;if(r.start+r.count>j)j=r.start+r.count}a.clearUpdateRanges();a.addUpdateRange(i,j-i);a.needsUpdate=true};
const LEAN={sealed:new WeakSet(),on:false,keep:Q.has('keep'),mb:0,up:new Set(),q:[]};
const leanAttr=a=>{if(a.isInstancedBufferAttribute||a.usage!==THREE.StaticDrawUsage||a.live||!a.array||a.array.byteLength<24000)return;LEAN.mb+=a.array.byteLength/1e6;const o=a.array;a.array=new o.constructor(0);
 // Most views still share storage. Only detach a shorter one when the
 // owner of the complete allocation marked that same buffer as sealed.
 if(LEAN.sealed.delete(o)){
  if(o.buffer.transfer)o.buffer.transfer(0)
 }else gone(o)
};
THREE.BufferAttribute.prototype.onUploadCallback=function(){if(LEAN.keep||this.usage!==THREE.StaticDrawUsage||this.isInstancedBufferAttribute)return;/* what changes in every picture stays in memory anyway: some 200 of these a picture */if(LEAN.on)queueMicrotask(()=>leanAttr(this));else LEAN.up.add(this)};
const leanTex=t=>{const i=t&&t.isTexture&&!t.isRenderTargetTexture&&!t.userData?.live&&t.image;if(!i||!i.width||i.width*i.height*(i.depth||1)<7e5||!i.data&&!i.nodeType&&!i.close/* emptied already: only its size is left */||renderer.properties.get(t).__version!==t.version)return;
 const o={width:i.width,height:i.height,depth:i.depth||1};LEAN.mb+=i.width*i.height*(i.depth||1)*4/1e6;if(i.tagName==='CANVAS'){if(i===cBig&&!AIR.s&&!_mi){/* the little map is drawn from it if the picture from the air never comes: until that is known it stays */if(!AIR.no)return;mapImg()}i.width=i.height=0}t.source.data=i.data?{...o,data:null}:o;window.SQZ?.(t)/* nobody else has this picture now: whoever can hold it smaller on the card may do so */};
/* Every large picture the card has taken, by name. Looking through what stands in the town does not find them all: a phone's ground is drawn from a store, so its two painted sheets hang on no shape and stayed for good */
LEAN.tx=[];if(typeof WeakRef!=='undefined')Object.defineProperty(THREE.Texture.prototype,'onUpdate',{configurable:true,get(){const f=this._ou;return t=>{const i=t.image;if(!t._lt&&i&&i.width*i.height*(i.depth||1)>=7e5){t._lt=1;LEAN.tx.push(new WeakRef(t)/* by name only: whoever is done with a picture must be able to forget it */)}f?.(t)}},set(f){this._ou=f}});
const leanRest=()=>{LEAN.tx=LEAN.tx.filter(r=>{const t=r.deref();if(!t)return false;leanTex(t);const i=t.image;return!!i&&!!(i.data||i.nodeType||i.close)})};
// at the end of the build, and again a little later for what was drawn for the first time meanwhile
const leanAll=()=>{CUT.all();/* 01e_cut.js: its last chance to see the corners */if(LEAN.keep)return;LEAN.on=true;for(const a of LEAN.up)leanAttr(a);LEAN.up.clear();const T=new Set(),at=t=>{if(t?.isTexture)T.add(t)};
 scene.traverse(m=>{for(const q of[].concat(m.material||[],m.customDepthMaterial||[])){for(const k in q)at(q[k]);const u=renderer.properties.get(q).uniforms;if(u)for(const k in u)at(u[k]?.value)}});for(const k in U)at(U[k].value);T.forEach(leanTex);leanRest()};
/* after a place has been made: only its own things are looked at, a few at a time, once they have been on show for a while. Going through the whole town after each place took a long frame */
/* and large drawings of which PIC has its own copy: whoever made them still holds them. When the whole town has been gone through (22_late.js puts END behind it) and nobody makes another picture from the same drawing, they are emptied */
const leanNew=()=>{const Q_=LEAN.q,t=performance.now();if(LEAN.keep||!LEAN.on)return;for(const a of LEAN.up)leanAttr(a);LEAN.up.clear();const I=LEAN.I||(LEAN.I=new Set()),at=t=>{if(t?.isTexture){if(t.image)I.add(t.image);leanTex(t)}},
 only=q=>q.traverse(m=>{for(const w of[].concat(m.material||[])){for(const k in w)if(w[k]?.isTexture&&w[k].image)I.add(w[k].image);const u=renderer.properties.get(w).uniforms;if(u)for(const k in u){const t=u[k]?.value;if(t?.isTexture&&t.image)I.add(t.image)}}});
 while(Q_.length&&t-Q_[0].t>3e3&&performance.now()-t<1.5){const{q}=Q_.shift();if(q==='END'){leanRest();if(LITE){for(const k in U){const t=U[k].value;if(t?.isTexture&&t.image)I.add(t.image)}for(const r of PIC.L.values()){const c=r.o?.deref();if(c&&c.width*c.height>=4e5&&!I.has(c))c.width=c.height=0}}I.clear();continue}if(q.userData.show){only(q);continue}/* not shown yet: it comes again */q.traverse(m=>{CUT.take(m);for(const w of[].concat(m.material||[])){for(const k in w)at(w[k]);const u=renderer.properties.get(w).uniforms;if(u)for(const k in u)at(u[k]?.value)}})}};
/* Phones: a small change in a large shape. While the card still draws from a buffer, Safari answers a change to a part of it with a copy of the whole, and keeps the copies: the 17 shop rooms of the start,
   a few KB each, left 80 MB behind. So the new part goes into a small buffer of its own, and the card itself carries it over in its turn. three.js hands over the whole array and says which part is new */
const partSend=r=>{const gl=r.getContext(),sub=gl.bufferSubData,EL=gl.ELEMENT_ARRAY_BUFFER,RD=gl.COPY_READ_BUFFER;
 gl.bufferSubData=function(to,at,d,from,n){const z=n*d?.BYTES_PER_ELEMENT;if(!(z>0)||d.byteLength<25e4||z*2>d.byteLength)return n===undefined?sub.call(gl,to,at,d):sub.call(gl,to,at,d,from,n);
  const s=gl.createBuffer(),b=to===EL?uploadBuffer(true):null;/* a list of corners may only be copied from another such list */if(b)gl.bindBuffer(EL,s);gl.bindBuffer(RD,s);gl.bufferData(RD,d,gl.STREAM_DRAW,from,n);if(b)gl.bindBuffer(EL,b);
  gl.copyBufferSubData(RD,to,0,at,z);gl.bindBuffer(RD,null);gl.deleteBuffer(s)};
 /* the sheet that sorts what is nearer to the sun while a shadow picture is drawn: two bytes a point, not four. They tell 3 cm apart, and a shadow leaves 7 cm of room anyway */
 const rb=gl.renderbufferStorage;gl.renderbufferStorage=(t,f,w,h)=>rb.call(gl,t,f===gl.DEPTH_COMPONENT24?gl.DEPTH_COMPONENT16:f,w,h);
 /* a picture to be drawn into, ordered the plain way: Safari sets a third more aside for smaller copies of it, unless it is told that there will be none. If they come after all, the door is opened again */
 const im=gl.texImage2D,mip=gl.generateMipmap,D2=gl.TEXTURE_2D,TOP=gl.TEXTURE_MAX_LEVEL;gl.texImage2D=function(...a){if(a[0]===D2&&a.length>8&&(a[1]||a[3]*a[4]>2e5))gl.texParameteri(D2,TOP,a[1]?1000:0);return im.apply(gl,a)};gl.generateMipmap=t=>{if(t===D2)gl.texParameteri(D2,TOP,1000);mip.call(gl,t)}};
/* Three r170 generates a full mip chain even for source.dataReady=false.
   These 2D and array textures are filled in strips, then filtered once
   after the final strip. Keep the normal allocation and cache key. Only
   skip the empty filter, before any onUpdate callback can start another
   upload. A failed or cancelled upload leaves the original method in place. */
const skipEmptyMips=r=>{
 const init=r.initTexture,gl=r.getContext();
 r.initTexture=function(t){
  if(!t?.generateMipmaps||t.source?.dataReady!==false||t.isCubeTexture||t.isData3DTexture)return init.call(this,t);
  const target=t.isDataArrayTexture?gl.TEXTURE_2D_ARRAY:gl.TEXTURE_2D,mip=gl.generateMipmap;
  gl.generateMipmap=function(k){
   if(k!==target)return mip.call(gl,k);
   gl.generateMipmap=mip
  };
  try{return init.call(this,t)}finally{gl.generateMipmap=mip}
 }
};
/* Phones: a picture larger than the screen can show goes to the card smaller. three.js reads the picture and right after it the card's size limit
   (uploadTexture), so the limit can be answered per picture. userData.cap: share of each side to keep; without it, half of anything over 0.9 million pixels. */
const capPics=r=>{skipEmptyMips(r);if(!LITE)return;partSend(r);const C=r.capabilities,max=C.maxTextureSize,P=THREE.Texture.prototype,D=Object.getOwnPropertyDescriptor(P,'image');let last=null;
 Object.defineProperty(P,'image',{configurable:true,get(){last=this;return this.source.data},set:D.set});
 Object.defineProperty(C,'maxTextureSize',{configurable:true,get(){const t=last,i=t&&t.source.data;last=null;if(!i||i.data||!(i.width>0)||t.isRenderTargetTexture||t.isCubeTexture)return max;const k=t.userData.cap||(t.generateMipmaps&&i.width*i.height>9e5?.5:1);return k<1?Math.min(max,Math.round(Math.max(i.width,i.height)*k)):max}});
 const w=console.warn;console.warn=(...a)=>/^THREE.WebGLRenderer: Texture has been resized/.test(a[0])||w.apply(console,a)};
/* Phones: directions and colours go to the card in as many bits as the eye can tell apart, not in 32 each. three.js asks to be told of a shape's end ('dispose') when it first
   uses it, just before it sends the numbers: the last moment to change them. Colours keep three numbers but lie four apart, because the card wants every step to be a multiple of 4 bytes */
let packed=(g,k)=>g.attributes[k];/* packed(g,k): what attribute k will look like on the card, for 01b_early, which gets the programs ready for exactly that */
if(LITE){const seen=new WeakMap(),on=THREE.BufferGeometry.prototype.addEventListener,
 ok=a=>a&&!a.isInterleavedBufferAttribute&&!a.isInstancedBufferAttribute&&a.itemSize===3&&a.array instanceof Float32Array&&a.usage===THREE.StaticDrawUsage&&!a.live&&!a.updateRanges?.length&&a.array.byteLength>=24000,
 dir=(a,fine)=>{const n=a.count,s=a.array,d=fine?new Int16Array(n*4):new Int8Array(n*4),k=fine?32767:127;for(let i=0,j=0,o=0;i<n;i++,j+=3,o+=4){let x=s[j],y=s[j+1],z=s[j+2];const l=k/(Math.sqrt(x*x+y*y+z*z)||1);d[o]=Math.round(x*l);d[o+1]=Math.round(y*l);d[o+2]=Math.round(z*l)}const b=new THREE.BufferAttribute(d,4,true);if(a.park)b.park=1;return b},
 col=a=>{const n=a.count,s=a.array;for(let i=0;i<s.length;i++)if(!(s[i]>=0&&s[i]<=1))return a;const d=new Uint16Array(n*4);for(let i=0,j=0,o=0;i<n;i++,j+=3,o+=4){d[o]=s[j]*65535+.5;d[o+1]=s[j+1]*65535+.5;d[o+2]=s[j+2]*65535+.5}const b=new THREE.InterleavedBuffer(d,4);b.onUploadCallback=function(){THREE.BufferAttribute.prototype.onUploadCallback.call(this)};if(a.park)b.park=1;return new THREE.InterleavedBufferAttribute(b,3,0,true)};
 const I8=new THREE.BufferAttribute(new Int8Array(4),4,true),I16=new THREE.BufferAttribute(new Int16Array(4),4,true),U16=new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(new Uint16Array(4),4),3,0,true),fine=(g,a)=>!!g.attributes.aB||a.count<6e4,wall=(g,a)=>a&&g.attributes.aF&&a.array instanceof Int16Array&&a.itemSize===4&&a.normalized&&!a.live&&a.array.length>6e3;
 packed=(g,k)=>{const a=g.attributes[k];if(LEAN.keep||g.morphAttributes.position)return a;if(k==='normal')return wall(g,a)?I8:ok(a)?fine(g,a)?I16:I8:a;return k==='color'&&ok(a)?U16:a};
 THREE.BufferGeometry.prototype.addEventListener=function(t,f){if(t==='dispose'&&!LEAN.keep&&!this.morphAttributes.position){const A=this.attributes;{/* walls come with 16 bits: flat things need 8 */const a=A.normal;if(wall(this,a)){let b=seen.get(a);if(!b){const s=a.array,d=new Int8Array(s.length);for(let i=0;i<s.length;i++)d[i]=Math.round(s[i]/258);b=new THREE.BufferAttribute(d,4,true);if(a.park)b.park=1;seen.set(a,b)}A.normal=b}}
  for(const k of['normal','color']){const a=A[k];if(!ok(a))continue;let b=seen.get(a);/* curved and shiny things (cars, small round shapes) keep 16 bits, the big flat ones 8 */if(!b)seen.set(a,b=k==='color'?col(a):dir(a,fine(this,a)));A[k]=b}}return on.call(this,t,f)}}
/* Phones: drawn pictures (signs, trains, buses, shop fronts) are on the card in full only while they can be told from a small copy. The small copy, 128 a side, is always there; the full
   picture waits in ordinary memory, packed as a file, and is fetched in good time: how near counts, how large it is printed, how fast you move, and twice that to be safe.
   take(t): from now on t belongs here. scan(things): who shows it, and where. look(): once a third of a second, one picture at a time. userData.full: never small */
const PIC={L:new Map(),on:LITE>0&&!LEAN.keep,busy:false,vx:new V3(1e9,0,0),v:0,t:0,
 take(t,k=1,wipe=true){const i=t.image;if(!PIC.on||PIC.L.has(t)||t.userData.full||t.userData.live||!i||i.data||!(i.width>0))return false;let w=i.width,h=i.height;if(k<1&&w*h>4e5){w*=k;h*=k}const c_=t.userData.cap||(w*h>9e5?.5:1);w=Math.max(1,w*c_|0);h=Math.max(1,h*c_|0);if(w*h<6e4)return false;
  const mk=(s,w,h,cpu)=>{const[c,g]=canv(w,h,cpu);g.imageSmoothingQuality='high';g.drawImage(s,0,0,w,h);return c},own=mk(i,w,h,true)/* a copy: the drawing itself may be wiped by whoever made it. Kept in ordinary memory: on the card Safari would hold it twice as soon as it is sent as a picture */,q=128/Math.sqrt(w*h),small=mk(own,Math.max(4,Math.round(w*q)),Math.max(4,Math.round(h*q)));if(wipe&&i.tagName==='CANVAS')i.width=i.height=0;
  const r={t,w,h,small,src:own,lv:0,U:[],n:0};PIC.L.set(t,r);if(!wipe&&typeof WeakRef!=='undefined'){/* somebody may still draw on it: then it is theirs again, as it was */r.o=new WeakRef(i);const o=r.o,up=Object.getOwnPropertyDescriptor(THREE.Texture.prototype,'needsUpdate').set;Object.defineProperty(t,'needsUpdate',{configurable:true,set(v){const c=!PIC.mine&&o.deref();if(c&&c.width>1){delete t.needsUpdate;PIC.L.delete(t);t.onUpdate=null;t.dispose();t.source=new THREE.Source(c)}up.call(t,v)}})}t.userData.live=1;t.userData.cap=1;PIC.put(r,small);return true},
 // canvas to file, beside the page where the browser can
 async pack(c){if(PIC.W===undefined)try{PIC.W=typeof OffscreenCanvas!=='undefined'?new Worker(URL.createObjectURL(new Blob(['onmessage=async e=>{try{const b=e.data,c=new OffscreenCanvas(b.width,b.height);c.getContext("2d").drawImage(b,0,0);b.close();postMessage(await c.convertToBlob())}catch{postMessage(0)}}']))):null}catch{PIC.W=null}
  if(PIC.W){const m=await createImageBitmap(c),b=await new Promise(f=>{const t=setTimeout(()=>f(0),6000);PIC.W.onmessage=e=>{clearTimeout(t);f(e.data)};PIC.W.onerror=()=>f(0);PIC.W.postMessage(m,[m])});if(b)return b;PIC.W.terminate();PIC.W=null}return new Promise(f=>c.toBlob(f))},
 // another picture under the same name: what was on the card goes, the new one follows at the next draw
 put(r,im){const t=r.t;t.dispose();t.source=new THREE.Source(im);PIC.mine=true;t.needsUpdate=true;PIC.mine=false},
 mark(m){const g=m.geometry,P=g?.attributes.position,V=g?.attributes.uv;if(!P?.array?.length||g.userData.pic)return g?.userData.pic;const I=g.index?.array,A=P.array,n=I?I.length:P.count,st=Math.max(3,Math.floor(n/9000)*3),S=new Set();let a=0,b=0;const X=(i,k)=>P.isInterleavedBufferAttribute?0:A[i*P.itemSize+k]||0;
  if(P.itemSize!==3)return null;for(let i=0;i<n-2;i+=st){const p=I?I[i]:i,q=I?I[i+1]:i+1,r=I?I[i+2]:i+2,x=X(p,0),y=X(p,1),z=X(p,2);S.add(Math.floor(x/10)+','+Math.floor(y/10)+','+Math.floor(z/10));if(V?.array?.length){const e0=X(q,0)-x,e1=X(q,1)-y,e2=X(q,2)-z,f0=X(r,0)-x,f1=X(r,1)-y,f2=X(r,2)-z,v=V.array,k=V.itemSize;a+=Math.hypot(e1*f2-e2*f1,e2*f0-e0*f2,e0*f1-e1*f0);b+=Math.abs((v[q*k]-v[p*k])*(v[r*k+1]-v[p*k+1])-(v[r*k]-v[p*k])*(v[q*k+1]-v[p*k+1]))}}
  const C=new Float32Array(S.size*3);let j=0;for(const s of S)for(const v of s.split(','))C[j++]=v*10+5;return g.userData.pic={C,rho:a>0?Math.sqrt(b/a):0}},
 scan(...R){if(!PIC.on)return;const see=(m,q,t,std)=>{let r=PIC.L.get(t);if(!r&&std&&t.image?.tagName==='CANVAS'&&t.image!==cBig&&t.image.width*t.image.height>=2e5&&t.generateMipmaps&&!Object.getOwnPropertyDescriptor(t,'needsUpdate')&&!t.userData.cap)r=PIC.take(t,1,false)/* another picture may share this drawing */&&PIC.L.get(t);if(!r||r.U.some(u=>u.m===m))return;const k=PIC.mark(m);if(k)r.U.push({m,C:k.C,rho:t.userData.rho||(std?k.rho:0)})};
  for(const o of R)o.traverse(m=>{if(!m.isMesh)return;for(const q of[].concat(m.material||[])){for(const k of['map','emissiveMap','roughnessMap','metalnessMap'])if(q[k])see(m,q,q[k],true);const u=renderer.properties.get(q).uniforms;if(u)for(const k in u){const t=u[k]?.value;if(t?.isTexture&&PIC.L.has(t))see(m,q,t,false)}}});for(const r of PIC.L.values())r.n++},
 // the share of a picture that covers a metre, against the pixels a metre has on the screen
 need(r,extra=0){if(!r.U.length)return r.n?1e9:0;const p=cam.position,f=renderer.domElement.height/2/Math.tan(cam.fov*Math.PI/360),M=_pm,s=_pv;let best=0;for(const u of r.U){const m=u.m;if(!m.parent)continue;/* what is hidden just now counts too: it must be ready before it appears */let d=1e9;
   if(m.isInstancedMesh){const A=m.instanceMatrix.array,n=Math.min(m.count,A.length/16),st=Math.max(1,n/300|0);if(!n)continue;const g=m.geometry.boundingSphere||(m.geometry.boundingSphere=new THREE.Sphere(s.set(0,0,0).clone(),8));for(let i=0;i<n;i+=st){s.set(A[i*16+12],A[i*16+13],A[i*16+14]).applyMatrix4(m.matrixWorld);d=Math.min(d,s.distanceTo(p))}d-=Math.min(12,g.radius)}
   else{M.copy(m.matrixWorld).invert();s.copy(p).applyMatrix4(M);const C=u.C;for(let i=0;i<C.length;i+=3){const e=Math.hypot(C[i]-s.x,C[i+1]-s.y,C[i+2]-s.z);if(e<d)d=e}d-=8}
   if(!u.rho)return 1e9;best=Math.max(best,f/Math.max(1,d-10-PIC.v*2.5+extra)/u.rho*2)}return best},
 // before the first picture: everything where it belongs, at once
 first(){if(PIC.did||!PIC.on)return;PIC.did=true;PIC.scan(scene);PIC.now()},now(){for(const r of PIC.L.values())if(r.n&&r.src.tagName==='CANVAS'){const l=PIC.level(r,PIC.need(r));if(l>r.lv)PIC.up(r,r.src,l)}},
 // 0 small, 1 and 2: 256 and 512 a side, 3 in full
 level(r,n){const s=Math.sqrt(r.w*r.h);let l=n<=100?0:n<=210?1:n<=430?2:3;while(l&&l<3&&s<128*2**l*1.25)l++;return Math.min(l,3)},
 up(r,im,l){r.lv=l;let i=im;if(l<3){const q=128*2**l/Math.sqrt(r.w*r.h),w=Math.round(r.w*q),h=Math.round(r.h*q),[c,g]=canv(w,h);g.imageSmoothingQuality='high';g.drawImage(im,0,0,w,h);i=c}PIC.put(r,i);r.t.onUpdate=()=>{r.t.onUpdate=null;r.t.source.data={width:i.width,height:i.height};if(l<3)i.width=i.height=0}},
 // This timer and its pending image decodes outlive the last frame.
 // The restored context belongs to a fresh page, never to these textures.
 async look(){if(HAND.lost||PIC.busy||document.hidden)return;PIC.busy=true;try{PIC.first();const p=cam.position,now=performance.now(),dt=(now-PIC.t)/1000;PIC.v=dt>0&&dt<3?Math.min(40,p.distanceTo(PIC.vx)/dt):0;PIC.vx.copy(p);PIC.t=now;let best=null,bn=0,bl=0,out=null,ol=0,pack=null;
   for(const r of PIC.L.values()){if(!r.n)continue;const n=PIC.need(r),l=PIC.level(r,n);if(l>r.lv){if(n/2**r.lv>bn){bn=n/2**r.lv;best=r;bl=l}}else if(l<r.lv){const o=PIC.level(r,PIC.need(r,-30)*1.2);if(o<r.lv){out=r;ol=o}}if(!pack&&r.src.tagName==='CANVAS'&&r.t.source.data!==r.src)pack=r}
   const r=best||out,l=best?bl:ol;
   if(r&&l===0){r.lv=0;PIC.put(r,r.small)}
   else if(r&&r.src.tagName==='CANVAS'){PIC.up(r,r.src,l);renderer.initTexture(r.t)}
   else if(r){/* unpacked beside the page, so that sending it takes no time */const fl=l===3&&r.t.flipY;let i;try{i=await createImageBitmap(r.src,{imageOrientation:fl?'flipY':'none',premultiplyAlpha:l===3&&!r.t.premultiplyAlpha?'none':'premultiply',colorSpaceConversion:'none'})}catch{const u=URL.createObjectURL(r.src);try{i=await loadImg(u);await i.decode()}finally{URL.revokeObjectURL(u)}}try{if(HAND.lost)return;PIC.up(r,i,l);renderer.initTexture(r.t)}finally{i.close?.()}}
   else if(pack){/* also while the town is still coming in: just then memory is shortest, and the packing is done beside the page */const c=pack.src,b=await PIC.pack(c);if(b&&pack.t.source.data!==c){pack.src=b;c.width=c.height=0}}}catch(e){console.warn('picture',e)}finally{PIC.busy=false}}};
const _pm=new THREE.Matrix4(),_pv=new V3();
if(PIC.on)setInterval(()=>{if(window.PLAY||window.READY)PIC.look()},300);
