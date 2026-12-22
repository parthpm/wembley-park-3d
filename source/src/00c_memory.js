/* ---------- memory: once a shape or a picture is on the graphics card, the copy in ordinary memory goes ----------
   three.js keeps both for ever. For this town that is over two gigabytes nobody reads again, and Safari closes a page that large.
   Kept: anything instanced or marked dynamic, anything small, textures flagged userData.live, and everything with ?keep (scene export). */
const LEAN={on:false,keep:Q.has('keep'),mb:0,up:new Set()};
const leanAttr=a=>{if(a.isInstancedBufferAttribute||a.usage!==THREE.StaticDrawUsage||a.live||!a.array||a.array.byteLength<24000)return;LEAN.mb+=a.array.byteLength/1e6;a.array=new a.array.constructor(0)};
THREE.BufferAttribute.prototype.onUploadCallback=function(){if(LEAN.keep)return;if(LEAN.on)queueMicrotask(()=>leanAttr(this));else LEAN.up.add(this)};
const leanTex=t=>{const i=t&&t.isTexture&&!t.isRenderTargetTexture&&!t.userData?.live&&t.image;if(!i||!i.width||i.width*i.height*(i.depth||1)<7e5||renderer.properties.get(t).__version!==t.version)return;
 const o={width:i.width,height:i.height,depth:i.depth||1};LEAN.mb+=i.width*i.height*(i.depth||1)*4/1e6;if(i.tagName==='CANVAS'){if(i===cBig)return;/* the map is drawn from it */i.width=i.height=0}t.source.data=i.data?{...o,data:null}:o};
// at the end of the build, and again a little later for what was drawn for the first time meanwhile
const leanAll=()=>{if(LEAN.keep)return;LEAN.on=true;for(const a of LEAN.up)leanAttr(a);LEAN.up.clear();const T=new Set(),at=t=>{if(t?.isTexture)T.add(t)};
 scene.traverse(m=>{for(const q of[].concat(m.material||[],m.customDepthMaterial||[])){for(const k in q)at(q[k]);const u=renderer.properties.get(q).uniforms;if(u)for(const k in u)at(u[k]?.value)}});for(const k in U)at(U[k].value);T.forEach(leanTex)};
/* Phones: a picture larger than the screen can show goes to the card smaller. three.js reads the picture and right after it the card's size limit
   (uploadTexture), so the limit can be answered per picture. userData.cap: share of each side to keep; without it, half of anything over 0.9 million pixels. */
const capPics=r=>{if(!LITE)return;const C=r.capabilities,max=C.maxTextureSize,P=THREE.Texture.prototype,D=Object.getOwnPropertyDescriptor(P,'image');let last=null;
 Object.defineProperty(P,'image',{configurable:true,get(){last=this;return this.source.data},set:D.set});
 Object.defineProperty(C,'maxTextureSize',{configurable:true,get(){const t=last,i=t&&t.source.data;last=null;if(!i||i.data||!(i.width>0)||t.isRenderTargetTexture||t.isCubeTexture)return max;const k=t.userData.cap||(t.generateMipmaps&&i.width*i.height>9e5?.5:1);return k<1?Math.min(max,Math.round(Math.max(i.width,i.height)*k)):max}});
 const w=console.warn;console.warn=(...a)=>/^THREE.WebGLRenderer: Texture has been resized/.test(a[0])||w.apply(console,a)};
