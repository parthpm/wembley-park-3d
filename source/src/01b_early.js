/* ---------- surface programs, started early ----------
   The graphics driver can build programs beside us while the town is being made, but only once it has been told about them. So after every file the new
   surfaces are handed over at once (PRE.go, put there by stage.cjs) instead of all together at the end. What a program looks like depends on the lights,
   the sky reflection and the kind of target, so a stand-in scene has the same ones as the finished town. */
renderer.debug.checkShaderErrors=Q.has('log')||Q.has('shot');/* reading the log makes the page wait for the card */
const PRE={s:new THREE.Scene(),q:[],seen:new Set(),n:0,t:0,miss:[],rt:Object.assign(new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:mobile?0:4}),{depthTexture:new THREE.DepthTexture(4,4,THREE.UnsignedIntType)})/* the same kind as gRT in 19_post.js */,add:scene.add};
PRE.s.fog=scene.fog;{const l=new THREE.DirectionalLight();l.castShadow=true;PRE.s.add(l,new THREE.SpotLight(0xffffff,0),new THREE.PointLight(0xffffff,0));const e=new THREE.Texture({width:768,height:1024});e.mapping=THREE.CubeUVReflectionMapping;PRE.s.environment=e}
scene.add=function(...o){PRE.q.push(...o);return PRE.add.apply(scene,o)};
/* Built from nothing, the programs of the whole town take 10 to 25 s on a fast computer, far longer on a phone. The browser remembers them for the next visit.
   So a first visit waits only for the kinds that can be seen in the first picture (FIRST in 00e_first.js, measured). The others stay out of the picture and
   come in while you ride, the way everything late does (SLO.show). Who has been here before gets them all at once. */
const SEEN=()=>{try{return localStorage.getItem('wpu-seen')===document.lastModified}catch{return false}};
Object.assign(PRE,{warm:SEEN()||SLO.full||Q.has('allfirst'),A:[],out:[],job:new Map(),kept:0,sent:Q.has('allfirst')?[]:null,tm:[],mark(k){PRE.tm.push(k+' '+Math.round(performance.now())+' ('+renderer.info.programs.length+')')},
 sig(o,m){let k='';try{k=m.customProgramCacheKey()}catch{}const s=[m.type[4]+m.type[5],o.isInstancedMesh?1:0,o.instanceColor?1:0,m.map&&m.map!==WHITE1?1:0,m.vertexColors?1:0,m.transparent?1:0,m.alphaTest>0?1:0,m.side,o.userData.x||'',k].join();let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))|0;return(h>>>0).toString(36)},
 kind:o=>(o.isInstancedMesh?1:0)+(o.instanceColor?2:0)+(o.isBatchedMesh?4:0)+(o.receiveShadow?8:0)+(o.isSkinnedMesh?16:0),
 send(j){const old=renderer.getRenderTarget(),o=j.o,c=o.children,w=o.material;renderer.setRenderTarget(PRE.rt);o.children=[];o.material=j.m;try{renderer.compile(o,cam,PRE.s);j.p=renderer.properties.get(j.m).currentProgram}catch(e){j.p=null}o.children=c;o.material=w;renderer.setRenderTarget(old)}});
PRE.go=()=>{if(!PRE.lamps){PRE.lamps=1;/* the shadow pass counts the lamps of the picture before: let there have been one */const o=renderer.getRenderTarget();renderer.setRenderTarget(PRE.rt);renderer.compile(new THREE.Object3D(),cam,PRE.s);renderer.setRenderTarget(o)}let n=0;for(const r of PRE.q.splice(0))r.traverse(o=>{if(!o.material||!o.geometry||o.isLight)return;if(/^(ground|tube)$/.test(o.userData.x)&&!PRE.last){PRE.q.push(o);return}/* later files still change these: holes for tree pits, light on the arch */
  const kind=PRE.kind(o);for(const m of[].concat(o.material)){const k=m.uuid+kind;if(PRE.job.has(k))continue;const j={o,m,p:undefined};if(!PRE.warm&&UNSEEN.has(PRE.sig(o,m))){PRE.job.set(k,null);PRE.kept++;continue}SLO.depth(o);PRE.job.set(k,j);PRE.send(j);if(PRE.sent)PRE.sent.push([PRE.sig(o,m),m,kind,o.userData.x||'']);n++;if(j.p){PRE.out.push(j.p);PRE.want(o,m,j.p)}}});if(n)renderer.getContext().flush();};
/* A compiled program is only half of the work: the card turns it into its final form when it first draws with it, for these settings (blending, kind of target, layout of the
   corners), 50 to 500 ms each and one after another. Left to the first picture that is one wait of four seconds in which the page stands still. So once all are compiled each
   draws one empty triangle into a target of four by four points, with the settings it will be used with, a few at a time, and the page breathes in between.
   (Doing it while the town is being made was tried: it ends at the same moment, because the card's compiler is busy all along.) */
PRE.todo=[];PRE.drawn=0;PRE.had=new Set();
PRE.want=(o,m,p,dep)=>{if(PRE.warm||!p)return;const g=o.geometry.attributes,e=[p.id,dep?1:0,m.blending,m.transparent,m.premultipliedAlpha,m.blendSrc,m.blendDst,m.alphaToCoverage,m.colorWrite,o.isLine?1:0];for(const k in g)e.push(k,g[k].array?.constructor.name||'i',g[k].itemSize,g[k].normalized);const k=e.join();if(PRE.had.has(k))return;PRE.had.add(k);PRE.todo.push({o,m,p,dep})};
PRE.shadow=new THREE.WebGLRenderTarget(4,4);
PRE.draw=(most=6)=>{const gl=renderer.getContext();if(PRE.fence){if(gl.getSyncParameter(PRE.fence,gl.SYNC_STATUS)!==gl.SIGNALED)return false;gl.deleteSync(PRE.fence);PRE.fence=null}
 const now=[];for(let i=0;i<PRE.todo.length&&now.length<most;)if(PRE.todo[i].p.isReady())now.push(PRE.todo.splice(i,1)[0]);else i++;if(!now.length)return!PRE.todo.length;
 for(const j of now){j.u=j.p.getUniforms();j.a=j.p.getAttributes()}/* these ask the card, so all of them first */
 const old=renderer.getRenderTarget();if(!PRE.vb){PRE.vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,PRE.vb);gl.bufferData(gl.ARRAY_BUFFER,4096,gl.STATIC_DRAW)}
 for(const{o,m,p,u,a,dep}of now){renderer.setRenderTarget(dep?PRE.shadow:PRE.rt);renderer.state.setMaterial(m,false);renderer.state.useProgram(p.program);const v=gl.createVertexArray(),g=o.geometry;gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,PRE.vb);
  for(const k in a){const e=g.attributes[k]||(k==='instanceMatrix'?o.instanceMatrix:k==='instanceColor'?o.instanceColor:null),{location:l,locationSize:n,type:t}=a[k];if(!e)continue;const q=e.isInterleavedBufferAttribute?e.data:e,A=q.array,B=A.BYTES_PER_ELEMENT,
    T=e.isFloat16BufferAttribute?gl.HALF_FLOAT:{Float32Array:gl.FLOAT,Uint8Array:gl.UNSIGNED_BYTE,Uint8ClampedArray:gl.UNSIGNED_BYTE,Int8Array:gl.BYTE,Uint16Array:gl.UNSIGNED_SHORT,Int16Array:gl.SHORT,Uint32Array:gl.UNSIGNED_INT,Int32Array:gl.INT}[A.constructor.name],st=(q.stride||e.itemSize)*B,c=e.itemSize/n;
    for(let i=0;i<n;i++){gl.enableVertexAttribArray(l+i);if(e.isInstancedBufferAttribute||q.isInstancedInterleavedBuffer)gl.vertexAttribDivisor(l+i,q.meshPerAttribute||e.meshPerAttribute||1);if(t===gl.INT||t===gl.UNSIGNED_INT||e.gpuType===THREE.IntType)gl.vertexAttribIPointer(l+i,c,T,st,i*c*B);else gl.vertexAttribPointer(l+i,c,T,!!e.normalized,st,(e.offset||0)*B+i*c*B)}}
  // pictures of different kinds may not share a place, even when there are none yet
  for(const e of u.seq){const w={[gl.SAMPLER_2D]:0,[gl.SAMPLER_2D_ARRAY]:1,[gl.SAMPLER_3D]:2,[gl.SAMPLER_CUBE]:3,[gl.SAMPLER_2D_SHADOW]:4,[gl.UNSIGNED_INT_SAMPLER_2D]:5,[gl.INT_SAMPLER_2D]:6}[e.type];if(w!==undefined&&e.addr)e.size?gl.uniform1iv(e.addr,new Int32Array(e.size).fill(8+w)):gl.uniform1i(e.addr,8+w)}
  gl.drawArraysInstanced(o.isLine||o.isLineSegments?gl.LINES:gl.TRIANGLES,0,3,1);gl.bindVertexArray(null);gl.deleteVertexArray(v);PRE.drawn++}
 if(PRE.err)console.log('warm',gl.getError());renderer.resetState();renderer.setRenderTarget(old);PRE.fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);gl.flush();return false};
PRE.end=()=>{PRE.go();delete scene.add;if(scene.add!==PRE.add)scene.add=PRE.add;PRE.job.clear();PRE.out=[]};
// the last ones, shadows and picture effects too; then wait until the card has them all
PRE.wait=async()=>{PRE.last=true;PRE.q.push(...scene.children);/* also what was put into a group later */PRE.go();PRE.mark('asked');renderer.setRenderTarget(PRE.rt);/* the shadow pass counts the lamps of the frame before: let there have been one */renderer.compile(new THREE.Object3D(),cam,scene);
 if(PRE.kept){const L=[];scene.traverse(o=>{if(o.isMesh&&o.material&&!o.children.length&&[].concat(o.material).every(m=>PRE.job.get(m.uuid+PRE.kind(o))===null))L.push(o)});L.forEach(SLO.hide);PRE.hid=L.length}
 scene.traverse(o=>{if(!Object.getOwnPropertyDescriptor(o,'visible')?.get)SLO.depth(o)});renderer.setRenderTarget(null);PRE.mark('shadows');for(const P=renderer.info.programs.slice(),t0=performance.now();P.length&&performance.now()-t0<60e3;){if(P[0].isReady())P.shift();else await new Promise(r=>setTimeout(r,6))}while(!PRE.draw(9)&&PRE.todo.length)await new Promise(r=>setTimeout(r,4));PRE.mark('ready')};

