/* ---------- less work for the page in every frame ---------- */
/* A slip in the library (r170): it looks for a batch's colours under the wrong name, takes them for new every time, and works out the whole surface program again,
   for the eye and for the shadow picture, 116 times a frame. */
Object.defineProperty(THREE.BatchedMesh.prototype,'colorTexture',{configurable:true,get(){return this._colorsTexture}});
/* Where a thing stands is only worked out again when it has moved, turned or changed size. Whatever is out of sight waits until it is seen */
{THREE.Object3D.prototype.updateMatrixWorld=function(force){
  if(this.matrixAutoUpdate){const p=this.position,q=this.quaternion,s=this.scale,k=this._at;if(k===undefined||k.on!==this.parent||k.a!==p.x||k.b!==p.y||k.c!==p.z||k.d!==q._x||k.e!==q._y||k.f!==q._z||k.g!==q._w||k.h!==s.x||k.i!==s.y||k.j!==s.z){this._at={on:this.parent,a:p.x,b:p.y,c:p.z,d:q._x,e:q._y,f:q._z,g:q._w,h:s.x,i:s.y,j:s.z};this.updateMatrix()}}
  if(this.matrixWorldNeedsUpdate||force){if(this.matrixWorldAutoUpdate===true){if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)}this.matrixWorldNeedsUpdate=false;force=true}
  const c=this.children;for(let i=0,l=c.length;i<l;i++)c[i].updateMatrixWorld(force)};
 /* Of some 1400 things that stand directly in the town only a handful ever move, and those are groups or marked live. A thing without parts that has not stirred for sixty pictures is asked again only
    every eighth one; whatever has moved once after that is asked every time from then on. E: the others, asked every time */
 let E=[],S_=[],L=-1,tk=0,dirty=true;scene.addEventListener('childadded',()=>{dirty=true});scene.addEventListener('childremoved',()=>{dirty=true});
 const lone=o=>(o.isInstancedMesh||o.isBatchedMesh||(o.isMesh||o.isPoints||o.isLine)&&!o.userData.live)&&!o.children.length&&!o._mv,
  ask=o=>{const a=o._at;o.updateMatrixWorld(false);if(o._at!==a&&a!==undefined&&(o._cm|0)>8)o._mv=true;o._cm=(o._cm|0)+1};
 scene.updateMatrixWorld=function(force){const c=this.children;tk++;if(force){for(let i=0;i<c.length;i++)c[i].updateMatrixWorld(true);return}
  if(dirty||c.length!==L||tk%8===0){dirty=false;L=c.length;E.length=0;for(let i=0;i<c.length;i++){const o=c[i];if(!lone(o)){E.push(o);continue}ask(o);if(o._mv||o._cm<8)E.push(o)}return void E.forEach(o=>{if(o.visible&&!lone(o))o.updateMatrixWorld(false)})}
  for(let i=0;i<E.length;i++){const o=E[i];if(o.visible)o.updateMatrixWorld(false)}}}
/* One surface worn by single things and by things in many copies: the library has one place to remember its program, and at every change from one to the other works out the name of the program again,
   a text of some thousand letters. So the second kind gets a stand-in, with everything of the surface itself (it looks through to it) and a memory of its own. No new programs */
{let no=-1;const twin=(m,k)=>{const t=Object.create(m,{id:{value:no--},uuid:{value:THREE.MathUtils.generateUUID()},version:{value:m.version,writable:true}});(m._tw||(m._tw=new Map())).set(k,t);return t},rb=renderer.renderBufferDirect;
 renderer.renderBufferDirect=function(c,s,g,m,o,gr){const k=o.isInstancedMesh?o.instanceColor===null?1:2:o.isBatchedMesh?o._colorsTexture===null?3:4:0;if(m._kd===undefined)m._kd=k;else if(m._kd!==k){const b=m;m=b._tw?.get(k)||twin(b,k);if(m._bv!==b.version){m._bv=b.version;m.version++}}rb.call(this,c,s,g,m,o,gr);}}
/* Apple's chips sort all corners of a picture before they draw the first point of it, and keep as much room for that as the largest picture ever took: 340 MB for the three million triangles of the Way, and the same again for the
   picture after it, for as long as one rides. Told to begin every half million triangles they need a third of it. The points come out the same, and in the same time (M4: 6.5 ms before, 6.2 after). Other cards draw as they
   go and gain nothing; phones have fewer corners, and for them each beginning costs more than it gives */
// Reuse the check made before uploads began. A second synchronous
// renderer query here can drain the entire texture queue.
if(!LITE&&CHIP.apple&&!Q.has('oneorder')){const gl=renderer.getContext(),rb=renderer.renderBufferDirect,I=renderer.info.render;let from=0;renderer.renderBufferDirect=function(c,s,g,m,o,gr){rb.call(this,c,s,g,m,o,gr);const n=I.triangles;if(n<from)from=0;if(n-from>5e5){from=n;gl.flush()}}}
/* Street furniture (14a_kit.js) stands still: what of a batch is in view is worked out once a frame from a flat list, and handed to the card only when it changes.
   First come those that stand in the sun's shadow box; the shadow picture takes only these. */
const STILLB=[],_bs=new THREE.Sphere(),stillBatch=B=>{B.perObjectFrustumCulled=false;const n=B._maxInstanceCount;B.fl={s:new Float32Array(n*4),v:new Int32Array(n),L:new Int32Array(n),n:0,h:-1,ns:0,up:0};/* it goes to the card the first time round even if nothing of it is in view: not later, when you turn */B.onBeforeRender=()=>{B.fl.up=1};
  B.onBeforeShadow=()=>{B._mc=B._multiDrawCount;B._multiDrawCount=B.fl.ns;if(B.fl.depth)B._multiDrawCounts=B.fl.depth};B.onAfterShadow=()=>{B._multiDrawCount=B._mc;if(B.fl.depth)B._multiDrawCounts=B.fl.main};
  const set=B.setMatrixAt;B.setMatrixAt=function(i,m){set.call(this,i,m);const s=this.getBoundingSphereAt(this._instanceInfo[i].geometryIndex,_bs).applyMatrix4(m),f=this.fl.s;f[i*4]=s.center.x;f[i*4+1]=s.center.y;f[i*4+2]=s.center.z;f[i*4+3]=s.radius;return this};STILLB.push(B);return B},
 stillSee=()=>{const F=_poolF,parts=KIT_RUNS&&KEPT.on&&!CUT.off,panels=parts&&OCC.n&&CUT.screen(cam);for(let b=STILLB.length-1;b>=0;b--){const B=STILLB[b];if(!B.parent){STILLB.splice(b,1);continue}if(!B.visible||B.userData.off/* off the card (PARK, 00d_zone.js): the layers are its business */)continue;const f=B.fl,I=B._instanceInfo;
   if(B._visibilityChanged){B._visibilityChanged=false;let n=0;for(let i=0;i<I.length;i++)if(I[i].visible&&I[i].active)f.v[n++]=i;f.n=n;f.h=-1}
   const s=f.s,L=f.L;let a=0,z=f.L.length,h=17;for(let j=0;j<f.n;j++){const i=f.v[j],k=i*4,x=s[k],y=s[k+1],w=s[k+2],r=s[k+3],m=-r-2;
    if(!KEPT.on&&shSees(x,y,w,r)){L[a++]=i;h=Math.imul(h,31)+i*2+1|0;continue}
    if(F[0]*x+F[1]*y+F[2]*w+F[3]<m||F[4]*x+F[5]*y+F[6]*w+F[7]<m||F[8]*x+F[9]*y+F[10]*w+F[11]<m||F[12]*x+F[13]*y+F[14]*w+F[15]<m||F[16]*x+F[17]*y+F[18]*w+F[19]<m||F[20]*x+F[21]*y+F[22]*w+F[23]<m||OCC.n&&OCC.hid(x,y,w,r))continue;L[--z]=i;h=Math.imul(h,31)+i*2|0}
   if(parts){kitVisible(B,z,panels);continue}
   const n_=a+L.length-z;B.layers.mask=n_||!f.up?1:0;B.castShadow=!KEPT.on&&(a>0||!f.up);if(h===f.h)continue;f.h=h;f.ns=a;const G=B._geometryInfo,S=B._multiDrawStarts,C=B._multiDrawCounts,D=B._indirectTexture.image.data;let n=0;const put=i=>{const g=G[I[i].geometryIndex];S[n]=g.byteStart;C[n]=g.count;if(f.depth)f.depth[n]=g.noShadow?0:g.count;D[n++]=i};for(let i=0;i<a;i++)put(L[i]);for(let i=z;i<L.length;i++)put(L[i]);
   B._multiDrawCount=n;if(n)B._indirectTexture.needsUpdate=true}};
