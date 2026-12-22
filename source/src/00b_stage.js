/* ---------- a start in two parts ----------
   The ground, the buildings, the bike and the controls come first and the ride begins. Everything after 21_loop.js in the build order
   (see source/stage.cjs) is then made while you ride: the build puts a pause point between its statements, and at each one the work
   stops if this frame has used its share. What it makes stays out of sight until its shaders and pictures are on the graphics card.
   ?full (or ?shot) builds everything in one go, as before. */
const SLO={on:false,full:Q.has('shot')||Q.has('full'),end:1e18,go:null,q:[],swap:new Map(),slow:[],t0:0,k:0,need:{},
 file(f){return this.need[f]||(this.need[f]=new Promise(r=>{const s=document.createElement('script');s.src=f;s.onload=s.onerror=r;document.head.append(s)}))},
 // called at the end of every frame: carry on building until this frame's share is used up
 pump(ms){const g=this.go;if(!g)return;this.go=null;this.t0=performance.now();this.end=this.t0+ms;g()}};
const breathe=async at=>{const s=_s,d=performance.now()-SLO.t0;if(d>45)SLO.slow.push([at,Math.round(d)]);await new Promise(r=>SLO.go=r);_s=s;SLO.at=at};
addEventListener('visibilitychange',()=>{const f=()=>{if(document.hidden&&SLO.on){SLO.pump(120);setTimeout(f,0)}};f()});
// a surface already on show that later work repaints: change a twin, and swap it in once it is compiled
const lateMat=o=>{const m=o.material;if(!SLO.on)return m;let c=SLO.swap.get(m);if(!c){const u=m.userData;m.userData={};c=m.clone();m.userData=c.userData=u;c.onBeforeCompile=m.onBeforeCompile;c.customProgramCacheKey=m.customProgramCacheKey;SLO.swap.set(m,c)}return c};
/* shared by both parts: empty until the second part fills them */
let match=true,sigHead=null,SEATS=null;const _a=new V3(),_b=new V3(),WST=window.WSTREET,trains=[],VT=[],nodes=new Map(),edges=[],AV=[],people=[],STILL=[],SIG=[],LIFE={cy:[],pg:[],m:{},t:0},PITEMS=[],PROTO=new Map(),
 PPL_GR={t:0,H:new Int32Array(16384).fill(-1),P:[],N:new Int32Array(9000),n:0,dt:.016},PNR=[0,0,0],gcell=(x,n)=>((x>>1)&127)|(((n>>1)&127)<<7),
 avatar={on:false,ph:0,yaw:0,sp:0,w:(()=>{const w=new Float32Array(14);w.set([.03,.045,.10,1,-1,0,0,.4]);return w})()};
SLO.begin=()=>{if(SLO.full)return;SLO.on=true;SLO.t1=performance.now();SLO.end=0;const add=scene.add;SLO.add=add;
 scene.add=function(...o){for(const q of o){add.call(scene,q);if(SLO.on&&!q.userData.shown&&!q.isLight)SLO.hide(q)}return scene}};
// built but not ready to be drawn: reads as invisible whatever its owner sets, and gets its own setting back later
SLO.hide=q=>{if(Object.getOwnPropertyDescriptor(q,'visible')?.get)return;let v=q.visible;SLO.q.push(q);Object.defineProperty(q,'visible',{configurable:true,enumerable:true,get:()=>false,set:x=>{v=x}});q.userData.show=()=>{delete q.userData.show;Object.defineProperty(q,'visible',{configurable:true,enumerable:true,writable:true,value:v})}};
// compile, send pictures to the card, then show: nearest things first
SLO.show=async()=>{if(!SLO.on)return;const L=SLO.q.splice(0).filter(q=>q.parent===scene),P=async()=>{if(SLO.end<performance.now())await breathe(1)};
 const cs=q=>{const g=q.geometry;if(!g||q.isInstancedMesh)return q.userData.at||q.position;if(!g.boundingSphere)g.computeBoundingSphere();return g.boundingSphere.center},far=new Map(L.map(q=>[q,cs(q).distanceTo(cam.position)]));L.sort((a,b)=>far.get(a)-far.get(b));
 const mats=new Set(),run=q=>{const o=renderer.getRenderTarget();renderer.setRenderTarget(gRT);renderer.compile(q,cam,scene);renderer.setRenderTarget(o)};
 for(const q of L){let nw=false;q.traverse(o=>{for(const m of[].concat(o.material||[]))if(!mats.has(m)){mats.add(m);nw=true}});if(nw){run(q);await P()}}
 const TW=[];for(const[m,c]of SLO.swap){const u=[];scene.traverse(o=>{if(o.material===m)u.push(o)});if(!u.length)continue;const d=new THREE.Mesh(u[0].geometry,c);d.receiveShadow=u[0].receiveShadow;d.castShadow=u[0].castShadow;run(d);mats.add(c);TW.push([u,c]);await P()}SLO.swap.clear();
 const seen=new Set();for(const m of mats){const pr=renderer.properties.get(m),U_=pr.uniforms||{};for(const k in U_){const t=U_[k]?.value;if(t?.isTexture&&!t.isRenderTargetTexture&&t.version>0&&!seen.has(t)){seen.add(t);renderer.initTexture(t);await P()}}}
 for(const m of mats){const p=renderer.properties.get(m).currentProgram;while(p&&!p.isReady())await breathe(2);if(p){p.getUniforms();p.getAttributes();await P()}}
 for(const[u,c]of TW)u.forEach(o=>o.material=c);
 for(const q of L){q.userData.show?.();await breathe(3)}};
