/* ---------- surface programs, started early ----------
   The graphics driver can build programs beside us while the town is being made, but only once it has been told about them. So after every file the new
   surfaces are handed over at once (PRE.go, put there by stage.cjs) instead of all together at the end. What a program looks like depends on the lights,
   the sky reflection and the kind of target, so a stand-in scene has the same ones as the finished town. */
const PRE={s:new THREE.Scene(),q:[],seen:new Set(),n:0,t:0,miss:[],rt:new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType}),add:scene.add};
PRE.s.fog=scene.fog;{const l=new THREE.DirectionalLight();l.castShadow=true;PRE.s.add(l,new THREE.SpotLight(0xffffff,0),new THREE.PointLight(0xffffff,0));const e=new THREE.Texture({width:768,height:1024});e.mapping=THREE.CubeUVReflectionMapping;PRE.s.environment=e}
scene.add=function(...o){PRE.q.push(...o);return PRE.add.apply(scene,o)};
PRE.go=()=>{if(!PRE.q.length)return;const t0=performance.now(),old=renderer.getRenderTarget();renderer.setRenderTarget(PRE.rt);
 for(const r of PRE.q.splice(0))r.traverse(o=>{if(!o.material||!o.geometry||o.isLight)return;const kind=(o.isInstancedMesh?1:0)+(o.instanceColor?2:0)+(o.isBatchedMesh?4:0)+(o.receiveShadow?8:0)+(o.isSkinnedMesh?16:0);let nw=false;for(const m of[].concat(o.material)){const k=m.uuid+kind;if(!PRE.seen.has(k)){PRE.seen.add(k);nw=true}}if(!nw)return;
  const c=o.children;o.children=[];try{renderer.compile(o,cam,PRE.s);PRE.n++}catch(e){PRE.miss.push(o.userData.x||o.material.type)}o.children=c});
 renderer.setRenderTarget(old);renderer.getContext().flush();PRE.t+=performance.now()-t0};
PRE.end=()=>{PRE.go();delete scene.add;if(scene.add!==PRE.add)scene.add=PRE.add;PRE.seen.clear();PRE.keys=new Map(renderer.info.programs.map(p=>[p.cacheKey,p.name]))};

