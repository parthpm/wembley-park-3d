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
/* Phones: directions and colours go to the card in as many bits as the eye can tell apart, not in 32 each. three.js asks to be told of a shape's end ('dispose') when it first
   uses it, just before it sends the numbers: the last moment to change them. Colours keep three numbers but lie four apart, because the card wants every step to be a multiple of 4 bytes */
if(LITE){const seen=new WeakMap(),on=THREE.BufferGeometry.prototype.addEventListener,
 ok=a=>a&&!a.isInterleavedBufferAttribute&&!a.isInstancedBufferAttribute&&a.itemSize===3&&a.array instanceof Float32Array&&a.usage===THREE.StaticDrawUsage&&!a.live&&!a.updateRanges?.length&&a.array.byteLength>=24000,
 dir=(a,fine)=>{const n=a.count,s=a.array,d=fine?new Int16Array(n*4):new Int8Array(n*4),k=fine?32767:127;for(let i=0,j=0,o=0;i<n;i++,j+=3,o+=4){let x=s[j],y=s[j+1],z=s[j+2];const l=k/(Math.sqrt(x*x+y*y+z*z)||1);d[o]=Math.round(x*l);d[o+1]=Math.round(y*l);d[o+2]=Math.round(z*l)}return new THREE.BufferAttribute(d,4,true)},
 col=a=>{const n=a.count,s=a.array;for(let i=0;i<s.length;i++)if(!(s[i]>=0&&s[i]<=1))return a;const d=new Uint16Array(n*4);for(let i=0,j=0,o=0;i<n;i++,j+=3,o+=4){d[o]=s[j]*65535+.5;d[o+1]=s[j+1]*65535+.5;d[o+2]=s[j+2]*65535+.5}const b=new THREE.InterleavedBuffer(d,4);b.onUploadCallback=THREE.BufferAttribute.prototype.onUploadCallback;return new THREE.InterleavedBufferAttribute(b,3,0,true)};
 THREE.BufferGeometry.prototype.addEventListener=function(t,f){if(t==='dispose'&&!LEAN.keep&&!this.morphAttributes.position){const A=this.attributes;for(const k of['normal','color']){const a=A[k];if(!ok(a))continue;let b=seen.get(a);/* curved and shiny things (cars, small round shapes) keep 16 bits, the big flat ones 8 */if(!b)seen.set(a,b=k==='color'?col(a):dir(a,!!A.aB||a.count<6e4));A[k]=b}}return on.call(this,t,f)}}
