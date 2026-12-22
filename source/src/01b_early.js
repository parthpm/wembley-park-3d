/* ---------- surface programs, started early ----------
   The graphics driver can build programs beside us while the town is being made, but only once it has been told about them. So after every file the new
   surfaces are handed over at once (PRE.go, put there by stage.cjs) instead of all together at the end. What a program looks like depends on the lights,
   the sky reflection and the kind of target, so a stand-in scene has the same ones as the finished town. */
renderer.debug.checkShaderErrors=Q.has('log')||Q.has('shot');/* reading the log makes the page wait for the card */
const PRE={s:new THREE.Scene(),q:[],seen:new Set(),n:0,t:0,miss:[],rt:new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType}),add:scene.add};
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
PRE.go=()=>{let n=0;for(const r of PRE.q.splice(0))r.traverse(o=>{if(!o.material||!o.geometry||o.isLight)return;if(/^(ground|tube)$/.test(o.userData.x)&&!PRE.last){PRE.q.push(o);return}/* later files still change these: holes for tree pits, light on the arch */
  const kind=PRE.kind(o);for(const m of[].concat(o.material)){const k=m.uuid+kind;if(PRE.job.has(k))continue;const j={o,m,p:undefined};if(!PRE.warm&&UNSEEN.has(PRE.sig(o,m))){PRE.job.set(k,null);PRE.kept++;continue}PRE.job.set(k,j);PRE.send(j);if(PRE.sent)PRE.sent.push([PRE.sig(o,m),m,kind,o.userData.x||'']);n++;if(j.p)PRE.out.push(j.p)}});if(n)renderer.getContext().flush()};
PRE.end=()=>{PRE.go();delete scene.add;if(scene.add!==PRE.add)scene.add=PRE.add;PRE.job.clear();PRE.out=[]};
// the last ones, shadows and picture effects too; then wait until the card has them all
PRE.wait=async()=>{PRE.last=true;PRE.q.push(...scene.children);/* also what was put into a group later */PRE.go();PRE.mark('asked');renderer.setRenderTarget(PRE.rt);/* the shadow pass counts the lamps of the frame before: let there have been one */renderer.compile(new THREE.Object3D(),cam,scene);
 if(PRE.kept){const L=[];scene.traverse(o=>{if(o.isMesh&&o.material&&!o.children.length&&[].concat(o.material).every(m=>PRE.job.get(m.uuid+PRE.kind(o))===null))L.push(o)});L.forEach(SLO.hide);PRE.hid=L.length}
 scene.traverse(o=>{if(!Object.getOwnPropertyDescriptor(o,'visible')?.get)SLO.depth(o)});renderer.setRenderTarget(null);PRE.mark('shadows');for(const P=renderer.info.programs.slice(),t0=performance.now();P.length&&performance.now()-t0<60e3;){if(P[0].isReady())P.shift();else await new Promise(r=>setTimeout(r,6))}PRE.mark('ready')};

