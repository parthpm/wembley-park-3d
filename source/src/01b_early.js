/* ---------- surface programs, started early ----------
   The graphics driver can build programs beside us while the town is being made, but only once it has been told about them. So after every file the new
   surfaces are handed over at once (PRE.go, put there by stage.cjs) instead of all together at the end. What a program looks like depends on the lights,
   the sky reflection and the kind of target, so a stand-in scene has the same ones as the finished town. */
renderer.debug.checkShaderErrors=Q.has('log')||Q.has('shot');/* reading the log makes the page wait for the card */
/* Now and then a card never says that a program is ready, or that its last draws are done, though the work is finished; whoever waits for the word waits for ever. All the waits in these files ask through here
   (three.js's isReady too), so here is their end: when for eight seconds of asking nothing at all has become ready, what is there counts as ready; whatever comes after that has three seconds, then one, until the card speaks again. Programs and draws are counted apart: word of the one says nothing about the other. At worst the page
   stands still for a moment when it first draws with it. Only time spent asking counts, not a page that was busy or hidden. PRE.stuck tells what it was */
const DUMB={known:new WeakSet(),prog:{quiet:0,last:0,kick:0,n:0},draws:{quiet:0,last:0,kick:0,n:0},
 ask(c,yes){const t=performance.now(),d=Math.min(t-c.last,250);c.last=t;if(yes){c.quiet=c.kick=c.n=0;return true}c.quiet+=d;if(c.quiet>1000*(c.kick+1)){c.kick++;renderer.getContext().flush()}if(c.quiet<[8000,3000,1000][Math.min(c.n,2)])return false;c.n++;c.quiet=c.kick=0;return true},
 say(k){(PRE.stuck||(PRE.stuck=[])).push(k);PRE.mark('no word: '+k);console.warn('the card does not say when it is done, going on without:',k)}};
/* Three r170 asks again only after false. A null answer must also go through
   the timer or it would be remembered forever. */
{const gl=renderer.getContext(),x=gl.getExtension('KHR_parallel_shader_compile'),ask=gl.getProgramParameter;if(x)gl.getProgramParameter=function(p,k){const r=ask.call(gl,p,k);if(k!==x.COMPLETION_STATUS_KHR)return r;if(!p||DUMB.known.has(p))return true;if(!DUMB.ask(DUMB.prog,r))return false;if(!r){const L=renderer.info.programs.filter(q=>q.program&&!ask.call(gl,q.program,k));for(const q of L)DUMB.known.add(q.program);DUMB.known.add(p);DUMB.say(L.length+' programs, '+L.slice(0,4).map(q=>q.id+' '+q.name).join(', '))}return true}}
const PRE={s:new THREE.Scene(),q:[],seen:new Set(),n:0,t:0,miss:[],rt:Object.assign(thin32(new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:mobile||ECO?0:4})),{depthTexture:new THREE.DepthTexture(4,4,THREE.UnsignedIntType)})/* the same kind as gRT in 19_post.js */,add:scene.add};
PRE.s.fog=scene.fog;{const l=new THREE.DirectionalLight();l.castShadow=true;PRE.s.add(l,new THREE.SpotLight(0xffffff,0),...(LITE?[]:[new THREE.PointLight(0xffffff,0)]));/* the size must be that of the finished reflection (pmrem, 18_sky): it is written into every program, and a wrong one means building them all twice */const e=SKY_PROBE?.texture||new THREE.Texture(LITE?{width:384,height:512}:{width:768,height:1024});e.mapping=THREE.CubeUVReflectionMapping;PRE.s.environment=e}
scene.add=function(...o){PRE.q.push(...o);return PRE.add.apply(scene,o)};
/* Built from nothing, the programs of the whole town take 10 to 25 s on a fast computer, far longer on a phone. The browser remembers them for the next visit.
   So a first visit waits only for the kinds that make up the first picture (00e_first.js, measured, for computers and phones apart). The others stay out of the picture and
   come in the way everything late does (SLO.show): SOON, the specks far off, first of all, behind the opening film; UNSEEN after them. Who has been here before gets them all at once. */
const SEEN=()=>{try{return localStorage.getItem('wpu-seen')===KEEP.ver}catch{return false}};
Object.assign(PRE,{warm:SEEN()||SLO.full||Q.has('allfirst'),A:[],out:[],job:new Map(),kept:0,sent:Q.has('allfirst')?[]:null,tm:[],mark(k){PRE.tm.push(k+' '+Math.round(performance.now())+' ('+renderer.info.programs.length+')')},
 /* the name of a kind of surface: the file it comes from, its switches and which parts of the program it writes itself. Not the text of the program: a changed word there must not make it a stranger */
 sig(o,m){const s=[PRE.f,m.userData.k||m.userData.pk||'',m._own||'',m.type[4]+m.type[5],o.isInstancedMesh?1:0,o.instanceColor?1:0,m.map&&m.map!==WHITE1?1:0,m.vertexColors?1:0,m.transparent?1:0,m.alphaTest>0?1:0,m.side,o.userData.x||''].join();let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))|0;return(h>>>0).toString(36)},
 kind:o=>(o.isInstancedMesh?1:0)+(o.instanceColor?2:0)+(o.isBatchedMesh?4:0)+(o.receiveShadow?8:0)+(o.isSkinnedMesh?16:0),
 send(j){const old=renderer.getRenderTarget(),o=j.o,c=o.children,w=o.material;renderer.setRenderTarget(PRE.rt);o.children=[];o.material=j.m;try{renderer.compile(o,cam,PRE.s);j.p=renderer.properties.get(j.m).currentProgram}catch(e){j.p=null}o.children=c;o.material=w;renderer.setRenderTarget(old)}});
/* What the ride needs is what stands in the scene at one moment, when the first part is built ('built' in 21_loop.js), and is written down in one go. The second part puts its things into the same scene from then on:
   whatever is not on the list orders nothing (source/tests/first_programs.mjs counts) */
PRE.take=()=>{PRE.only=new Set();scene.traverse(o=>PRE.only.add(o))};
PRE.go=(f='end')=>{PRE.f=f;if(!PRE.lamps){PRE.lamps=1;/* the shadow pass counts the lamps of the picture before: let there have been one */const o=renderer.getRenderTarget();renderer.setRenderTarget(PRE.rt);renderer.compile(new THREE.Object3D(),cam,PRE.s);renderer.setRenderTarget(o)}let n=0;for(const r of PRE.q.splice(0))r.traverse(o=>{if(!o.material||!o.geometry||o.isLight||PRE.last&&!PRE.only.has(o))return;if(/^(ground|tube)$/.test(o.userData.x)&&!PRE.last){PRE.q.push(o);return}/* later files still change these: holes for tree pits, light on the arch */
  const kind=PRE.kind(o);for(const m of[].concat(o.material)){const k=m.uuid+kind;if(PRE.job.has(k))continue;const j={o,m,p:undefined};if(!PRE.warm){const s=PRE.sig(o,m),l=SOON.has(s)?LITE||window.DOOR&&/^(shops|bal\d)$/.test(o.userData.x)/* the picture in front shows them */?0:1:UNSEEN.has(s)?2:0;/* on a phone every program made during the ride is a stop of 50 to 130 ms: there also the specks are made before it, a second longer behind the opening film for five stops fewer in the ride */if(l){PRE.job.set(k,l);PRE.kept++;continue}}SLO.depth(o);PRE.job.set(k,j);PRE.send(j);if(PRE.sent)PRE.sent.push([PRE.sig(o,m),m,kind,o.userData.x||'',f]);n++;if(j.p){PRE.out.push(j.p);PRE.want(o,m,j.p)}}});if(n)renderer.getContext().flush();if(!PRE.asked&&!PRE.last&&!LITE&&!SLO.full){if(PRE.todo.length)PRE.draw(3)}};
/* A compiled program is only half of the work: the card turns it into its final form when it first draws with it, for these settings (blending, kind of target, layout of the
   corners), 50 to 500 ms each and one after another. Left to the first picture that is one wait of four seconds in which the page stands still. So once all are compiled each
   draws one empty triangle into a target of four by four points, with the settings it will be used with, a few at a time, and the page breathes in between.
   (Doing it while the town is being made was no gain as long as 125 programs were made before the ride: the card's compiler was busy all along. Now it is done after every file (PRE.go) on computers, three at a time and only when the card is through with the last ones: with 48 programs the wait at the end went from a second to a fifth of one. Not for who comes back: the browser knows the programs, and the draws held up its word that they are ready.)
   Sending the shapes ahead in this wait, and dropping their copies at once, was tried too: neither the time nor the peak of memory changed. */
PRE.todo=[];PRE.drawn=0;PRE.had=new Set();
/* On a software rasteriser the empty triangle uses a different
   pipeline from the textured picture. Both get built. Let the real
   pictures behind the film do that work once. Keep program compilation,
   all uploads, and the checks before handing over the controls. */
PRE.want=(o,m,p,dep)=>{if(!p||PRE.warm&&!SLO.on||SOFTWARE&&!window.READY)return;const g=o.geometry.attributes,e=[p.id,dep?1:0,m.blending,m.transparent,m.premultipliedAlpha,m.blendSrc,m.blendDst,m.alphaToCoverage,m.colorWrite,o.isPoints?2:o.isLine?1:0];for(const k in g)e.push(k,g[k].array?.constructor.name||'i',g[k].itemSize,g[k].normalized);const k=e.join();if(PRE.had.has(k))return;PRE.had.add(k);PRE.todo.push({o,m,p,dep})};
PRE.shadow=new THREE.WebGLRenderTarget(4,4);
/* has the card done the last draws? */
PRE.passed=()=>{if(!PRE.fence)return true;const gl=renderer.getContext(),y=gl.getSyncParameter(PRE.fence,gl.SYNC_STATUS)===gl.SIGNALED;if(!DUMB.ask(DUMB.draws,y))return false;if(!y){PRE.nofence=true;/* no other mark is set: the draws are made all the same, only without a pause between them */DUMB.say('first draws')}gl.deleteSync(PRE.fence);PRE.fence=null;return true};
/* what the card itself tells apart: the corners the program really reads, each with its kind of number, and how it is mixed in. The order in which a shape lists them, and numbers no line of the
   program asks for, make no difference: such a pair was given a first draw, and a wait, for nothing */
PRE.did=new Set();PRE.twice=0;PRE.same=({o,m,p,dep})=>{const a=p.getAttributes(),g=o.geometry,L=[];for(const k in a){const e=packed(g,k)||(k==='instanceMatrix'?o.instanceMatrix:k==='instanceColor'?o.instanceColor:null),q=e&&(e.isInterleavedBufferAttribute?e.data:e);L.push(e?[a[k].location,q.array.constructor.name,e.isFloat16BufferAttribute?1:0,e.itemSize,q.stride||0,e.offset||0,e.normalized?1:0,e.gpuType||0,e.isInstancedBufferAttribute||q.isInstancedInterleavedBuffer?1:0].join(':'):a[k].location+':no')}
 return[p.id,dep?1:0,m.transparent||m.blending!==THREE.NormalBlending?[m.blending,m.premultipliedAlpha,m.blendEquation,m.blendSrc,m.blendDst,m.blendSrcAlpha,m.blendDstAlpha].join('/'):'solid',m.alphaToCoverage?1:0,m.colorWrite?1:0,o.isPoints?2:o.isLine?1:0,...L.sort()].join()};
PRE.draw=(most=6)=>{const gl=renderer.getContext();if(!PRE.passed())return false;
 const now=[];for(let i=0;i<PRE.todo.length&&now.length<most;)if(!PRE.todo[i].p.program)PRE.todo.splice(i,1);else if(PRE.todo[i].p.isReady()){const j=PRE.todo.splice(i,1)[0],k=PRE.same(j);if(PRE.did.has(k))PRE.twice++;else{j.key=k;PRE.did.add(k);now.push(j)}}else i++;if(!now.length)return!PRE.todo.length;
 for(const j of now){j.u=j.p.getUniforms();j.a=j.p.getAttributes()}/* these ask the card, so all of them first */
 const old=renderer.getRenderTarget();if(!PRE.vb){PRE.vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,PRE.vb);gl.bufferData(gl.ARRAY_BUFFER,4096,gl.STATIC_DRAW)}
 const t0=performance.now();for(const j of now){const{o,m,p,u,a,dep}=j;if(SLO.on&&performance.now()-t0>100){PRE.did.delete(j.key);PRE.todo.unshift(j);continue}/* queued again, so the next batch must not count it as drawn */renderer.setRenderTarget(dep?PRE.shadow:PRE.rt);renderer.state.setMaterial(m,false);renderer.state.useProgram(p.program);const v=gl.createVertexArray(),g=o.geometry;gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,PRE.vb);
  for(const k in a){const e=packed(g,k)/* as it will lie on the card: phones shorten some */||(k==='instanceMatrix'?o.instanceMatrix:k==='instanceColor'?o.instanceColor:null),{location:l,locationSize:n,type:t}=a[k];if(!e)continue;const q=e.isInterleavedBufferAttribute?e.data:e,A=q.array,B=A.BYTES_PER_ELEMENT,
    T=e.isFloat16BufferAttribute?gl.HALF_FLOAT:{Float32Array:gl.FLOAT,Uint8Array:gl.UNSIGNED_BYTE,Uint8ClampedArray:gl.UNSIGNED_BYTE,Int8Array:gl.BYTE,Uint16Array:gl.UNSIGNED_SHORT,Int16Array:gl.SHORT,Uint32Array:gl.UNSIGNED_INT,Int32Array:gl.INT}[A.constructor.name],st=(q.stride||e.itemSize)*B,c=e.itemSize/n;
    for(let i=0;i<n;i++){gl.enableVertexAttribArray(l+i);if(e.isInstancedBufferAttribute||q.isInstancedInterleavedBuffer)gl.vertexAttribDivisor(l+i,q.meshPerAttribute||e.meshPerAttribute||1);if(t===gl.INT||t===gl.UNSIGNED_INT||e.gpuType===THREE.IntType)gl.vertexAttribIPointer(l+i,c,T,st,i*c*B);else gl.vertexAttribPointer(l+i,c,T,!!e.normalized,st,(e.offset||0)*B+i*c*B)}}
  // A previous draw may have left any texture in these slots.
  // In particular the integer ID sheet of a BatchedMesh is not
  // interchangeable with a regular colour map, even when this
  // triangle covers no pixels. Clear once per type in this batch.
  const target=[gl.TEXTURE_2D,gl.TEXTURE_2D_ARRAY,gl.TEXTURE_3D,gl.TEXTURE_CUBE_MAP];
  let bound=0;
  for(const e of u.seq){
   const w=({[gl.SAMPLER_2D]:0,[gl.SAMPLER_2D_ARRAY]:1,[gl.SAMPLER_3D]:2,[gl.SAMPLER_CUBE]:3,[gl.SAMPLER_2D_SHADOW]:4,[gl.UNSIGNED_INT_SAMPLER_2D]:5,[gl.INT_SAMPLER_2D]:6})[e.type];
   if(w===undefined||!e.addr)continue;
   const unit=8+w;
   if(!(bound&(1<<w))){
    renderer.state.activeTexture(gl.TEXTURE0+unit);
    gl.bindTexture(target[w]||gl.TEXTURE_2D,null);
    bound|=1<<w
   }
   if(e.size)gl.uniform1iv(e.addr,new Int32Array(e.size).fill(unit));
   else gl.uniform1i(e.addr,unit);
   // Invalidate the uniform cache. The next real draw sets its units.
   if(e.cache)e.cache.length=0
  }
  gl.drawArraysInstanced(o.isPoints?gl.POINTS:o.isLine||o.isLineSegments?gl.LINES:gl.TRIANGLES,0,3,1);gl.bindVertexArray(null);gl.deleteVertexArray(v);PRE.drawn++}
 if(PRE.err)console.log('warm',gl.getError());renderer.resetState();renderer.setRenderTarget(old);if(!PRE.nofence)PRE.fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);gl.flush();return false};
/* The card is at work for four or five seconds here and the page has nothing to do. So the second part of the town (SLO) is begun now, a few milliseconds at a time between two looks at
   the card, instead of taking its time from the pictures of the ride */
PRE.idle=ms=>{if(window.STOPPED)return new Promise(()=>{});if(!SLO.go.length)return new Promise(r=>setTimeout(r,ms));SLO.pump(9);return new Promise(r=>setTimeout(r,0))};
PRE.end=()=>{
 PRE.go();
 /* Direct views skip PRE.wait. Seed the real scene's light count here
    too. With no previous frame the first shadow pass otherwise creates
    a second set of depth programs for a scene with no lights. */
 if(SLO.full)renderer.compile(new THREE.Object3D(),cam,scene);
 delete scene.add;if(scene.add!==PRE.add)scene.add=PRE.add;PRE.ended=true;if(PRE.asked||SLO.full)PRE.forget()
};
/* Keep the first view until PRE.wait has read it. Then let go of
   objects replaced by later, more detailed versions. */
PRE.forget=()=>{PRE.only?.clear();PRE.job.clear();PRE.out=[]};
// Three normally asks for attributes and uniforms the first time a
// linked program is drawn. A synchronous query halfway through a frame
// can drain the software driver's whole command queue, including its
// expensive earlier draws. Prime only live, completed programs together
// before drawing. Static browser caches still belong to Three.
PRE.layouts=()=>{
 if(!SOFTWARE||SLO.full||Q.has('lazyuniforms'))return;
 for(const p of renderer.info.programs){
  if(!p.program||SLO.asked.has(p)||!p.isReady())continue;
  p.getUniforms();p.getAttributes();SLO.asked.add(p)
 }
};
// the last ones, shadows and picture effects too; then wait until the card has them all
PRE.wait=async()=>{if(!PRE.only)PRE.take();PRE.last=true;PRE.q.push(...scene.children);/* also what was put into a group later */PRE.go();PRE.asked=true;PRE.mark('asked');renderer.setRenderTarget(PRE.rt);/* the shadow pass counts the lamps of the frame before: let there have been one */renderer.compile(new THREE.Object3D(),cam,scene);
 if(PRE.kept){const L=[];scene.traverse(o=>{if(!(o.isMesh||o.isPoints||o.isLine)/* dust and drops too: left out here, theirs was made in the middle of a frame at full speed */||!o.material||o.children.length)return;let l=9;for(const m of[].concat(o.material)){const j=PRE.job.get(m.uuid+PRE.kind(o));l=Math.min(l,typeof j==='number'?j:0)}if(l){if(l===1)o.userData.soon=/^(shops|bal\d)$/.test(o.userData.x)?2:1;L.push(o)}});L.forEach(SLO.hide);PRE.hid=L.length;PRE.late=L.filter(o=>o.userData.soon===2)}
 PRE.only.forEach(o=>{if(!Object.getOwnPropertyDescriptor(o,'visible')?.get)SLO.depth(o)});renderer.setRenderTarget(null);PRE.mark('shadows');if(PRE.ended)PRE.forget();const n0=renderer.info.programs.length;
 for(const P=renderer.info.programs.slice();P.length;){if(P[0].isReady()){P.shift();if(!(P.length%4))window.LP?.(.45+.2*(1-P.length/n0))}else{P.push(P.shift());/* all of them are asked in turn: one that takes long is no silence while others get ready */if(P.length<4)/* the last ones take longest: the others have their first draw meanwhile */PRE.draw(9);await PRE.idle(6)}}
 while(!PRE.draw(9)&&PRE.todo.length){window.LP?.(.65+.1*PRE.drawn/(PRE.drawn+PRE.todo.length));await PRE.idle(4)}PRE.layouts();PRE.mark('ready');if(PRE.env){PRE.env=false;setSky(true)}PRE.mark('sky')};

