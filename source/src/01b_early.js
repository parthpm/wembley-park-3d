/* ---------- surface programs, started early ----------
   The graphics driver can build programs beside us while the town is being made, but only once it has been told about them. So after every file the new
   surfaces are handed over at once (PRE.go, put there by stage.cjs) instead of all together at the end. What a program looks like depends on the lights,
   the sky reflection and the kind of target, so a stand-in scene has the same ones as the finished town. */
const PRE={s:new THREE.Scene(),q:[],seen:new Set(),n:0,t:0,miss:[],rt:new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType}),add:scene.add};
PRE.s.fog=scene.fog;{const l=new THREE.DirectionalLight();l.castShadow=true;PRE.s.add(l,new THREE.SpotLight(0xffffff,0),new THREE.PointLight(0xffffff,0));const e=new THREE.Texture({width:768,height:1024});e.mapping=THREE.CubeUVReflectionMapping;PRE.s.environment=e}
scene.add=function(...o){PRE.q.push(...o);return PRE.add.apply(scene,o)};
/* Built is not yet ready to draw: at the first draw the card still prepares a program for the kind of target and the layout of the corners, a few milliseconds for most, a fifth of a second for people seen close to.
   So those (PRE.w) draw one empty triangle on a stamp-sized target as soon as they are built, while the town is still being worked out. The triangle has the layout of the real thing but none of its data, and
   pictures count as absent meanwhile: what is painted or filled in later must not go to the card too early. */
Object.assign(PRE,{w:[],k:new Set(),g:[],wt:new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:mobile?0:4})});PRE.wt.depthTexture=new THREE.DepthTexture(4,4,THREE.UnsignedIntType);PRE.s.children[0].shadow.mapSize.set(4,4);
PRE.warm=()=>{if(SLO.full||!PRE.w.length)return;const D=[],V=[],off=t=>{if(t?.isTexture&&t.version>0){V.push([t,t.version]);t.version=0}},P=m=>renderer.properties.get(m);
 PRE.w=PRE.w.filter(o=>{if(D.length>9)return true;const g=o.geometry,M=[].concat(o.material);if(o.isBatchedMesh||o.isSkinnedMesh||!o.isMesh||!g.attributes.position||Object.values(g.attributes).some(a=>a.isInterleavedBufferAttribute||!a.array))return false;
  if(!M.every(m=>P(m).currentProgram?.isReady()))return true;const lay=Object.keys(g.attributes).sort().map(k=>{const a=g.attributes[k];return k+a.itemSize+a.array.constructor.name+a.normalized}).join();
  for(const m of M){const key=[P(m).currentProgram.id,m.transparent,m.side,m.blending,m.depthWrite,o.castShadow,lay].join('|');if(PRE.k.has(key))continue;PRE.k.add(key);
   const q=new THREE.BufferGeometry();for(const k in g.attributes){const a=g.attributes[k],A=a.array.constructor,b=a.isInstancedBufferAttribute?new THREE.InstancedBufferAttribute(new A(a.itemSize),a.itemSize,a.normalized,a.meshPerAttribute):new THREE.BufferAttribute(new A(a.itemSize*3),a.itemSize,a.normalized);b.gpuType=a.gpuType;q.setAttribute(k,b)}
   const e=o.isInstancedMesh?new THREE.InstancedMesh(q,m,1):new THREE.Mesh(q,m);if(o.instanceColor)e.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(3),3);e.frustumCulled=false;e.castShadow=o.castShadow;e.receiveShadow=o.receiveShadow;if(o.customDepthMaterial)e.customDepthMaterial=o.customDepthMaterial;D.push(e);PRE.g.push(e)}return false});
 if(!D.length||![...SLO.dk.values()].every(p=>!p||p.isReady())){for(const e of D)PRE.w.push(e);return}
 for(const e of D){for(const m of[e.material,e.customDepthMaterial||{}]){for(const k in m)off(m[k]);const u=m.isMaterial&&P(m).uniforms;if(u)for(const k in u)off(u[k]?.value)}}
 const was=PRE.s.children,old=renderer.getRenderTarget(),L=renderer.info.autoReset;PRE.s.children=was.concat(D);renderer.setRenderTarget(PRE.wt);try{renderer.render(PRE.s,cam)}catch(e){PRE.miss.push(e.message)}renderer.setRenderTarget(old);PRE.s.children=was;for(const[t,v]of V)t.version=v;renderer.getContext().flush()};
PRE.go=()=>{if(!PRE.q.length){PRE.warm();return}const t0=performance.now(),old=renderer.getRenderTarget();renderer.setRenderTarget(PRE.rt);
 for(const r of PRE.q.splice(0))r.traverse(o=>{if(!o.material||!o.geometry||o.isLight)return;const kind=(o.isInstancedMesh?1:0)+(o.instanceColor?2:0)+(o.isBatchedMesh?4:0)+(o.receiveShadow?8:0)+(o.isSkinnedMesh?16:0);SLO.depth(o);let nw=false;for(const m of[].concat(o.material)){const k=m.uuid+kind;if(!PRE.seen.has(k)){PRE.seen.add(k);nw=true}}if(!nw)return;
  const c=o.children;o.children=[];try{renderer.compile(o,cam,PRE.s);PRE.n++;if(o.isInstancedMesh&&!o.count&&o.userData.x==='ppl')PRE.w.push(o)}catch(e){PRE.miss.push(o.userData.x||o.material.type)}o.children=c});
 renderer.setRenderTarget(old);renderer.getContext().flush();PRE.warm();PRE.t+=performance.now()-t0};
PRE.end=()=>{PRE.go();delete scene.add;if(scene.add!==PRE.add)scene.add=PRE.add;PRE.seen.clear();PRE.keys=new Map(renderer.info.programs.map(p=>[p.cacheKey,p.name]))};

