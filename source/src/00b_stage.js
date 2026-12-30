/* ---------- a start in two parts ----------
   The ground, the buildings, the bike and the controls come first and the ride begins. Everything after 21_loop.js in the build order
   (see source/stage.cjs) is then made while you ride: the build puts a pause point between its statements, and at each one the work
   stops if this frame has used its share. What it makes stays out of sight until its shaders and pictures are on the graphics card.
   ?full (or ?shot) builds everything in one go, as before. */
/* on: the opening film is in front. Here and not in the loop: whatever starts something in the second part asks for it */const HOLD={on:false,n:0};
const SLO={/* files of the second part, and how many of them are built */sum:1,made:0,on:false,full:Q.has('shot')||Q.has('full'),end:1e18,go:[],q:[],swap:new Map(),slow:[],t0:0,k:0,need:{},mats:new Set(),
 /* Whichever comes first releases the other as well. */
 retry(ms){return new Promise(r=>{const done=()=>{clearTimeout(t);removeEventListener('online',done);r()},t=setTimeout(done,ms);addEventListener('online',done)})},
 /* a file of data/, run once: true when it is there (its window.W... is set), false when it could not be had after three tries: then the ride goes on without that part, and whoever asks again gets a new try.
    Before the ride allow half a minute for retries, counting the time spent downloading. KEEP already tries three times, up to twenty seconds of silence each: never begin eight such rounds. A download in progress can finish */
 rooms:LITE<2&&!Q.has('norooms'),
 skip(f){if(f==='data/rooms.js')return !this.rooms;return KEEP.lean&&!this.full&&/^data\/(tex2|relief|nature2|seats|faces|people2)/.test(f)},
 file(f,part,required=true){if(this.skip(f))return Promise.resolve(false);/* somebody asked the browser to save data: what stands in for these stays */f=KEEP.pick(f,part);return this.need[f]||(this.need[f]=(async()=>{const until=performance.now()+30000;let ok=await KEEP.run(f);for(let i=0;!ok&&required&&!window.PLAY&&i<7&&performance.now()<until;i++){await SLO.retry(4000);ok=await KEEP.run(f)}if(!ok)delete this.need[f];return ok})())},
 /* a file somebody cannot do without */async must(f,part){if(!await this.file(f,part))throw Error(f+' is not to be had now')},
 // called at the end of every frame: carry on building until this frame's share is used up
 pump(ms){const g=this.go;if(!g.length||SLO.stopped())return;this.go=[];this.t0=performance.now();this.end=this.t0+ms;for(const f of g)f()}};
/* Timers can wake the queue after the browser has restored an empty
   context, even though the animation loop is already stopped. HAND
   exists by the first frame. An earlier loss sets STOPPED in page.html. */
SLO.stopped=()=>window.STOPPED||(window.PLAY||window.RIDE)&&HAND.lost;
/* how long a frame may build on: what is left of it once the page has done its own work, and little when the last one came late. A place you are about to reach may ask for more */
SLO.share=(used,frame,late)=>{if(SLO.rush)return 26;
 // The emergency handover can precede a completed build. Do not pin
 // several seconds of queued work to a few milliseconds per frame on
 // a software renderer, especially during the first stationary view.
 if(SOFTWARE&&!window.READY&&window.PLAY&&late)return SLO.calm()?38:15;
 if(SLO.win)return LITE?clamp(24-used,3,16):clamp(14-used,3,10);/* a transition is on the screen: 30 pictures a second are enough for it on a phone; a computer keeps its 60, or the way stutters */const left=frame-used-3,least=window.READY?1.5+6*ZONE.hurry():4;return Math.max(least,Math.min(12,late?left*.4:left))};
// stage.cjs uses this before work which may have to pause a build.
// The guard is shared by about 2,000 sites. Keep it synchronous so
// reaching a site without a deadline never adds a microtask.
SLO.due=()=>SLO.end<9e15&&SLO.end<performance.now();
const breathe=async at=>{const s=_s,d=performance.now()-SLO.t0;if(d>45)SLO.slow.push([at,Math.round(d)]);await new Promise(r=>SLO.go.push(r));_s=s;SLO.at=at};
/* After play starts the next visible frame resumes the queue. A phone put away
   mid-build need not keep making shapes or polling the card on a timer. */
addEventListener('visibilitychange',()=>{const f=()=>{if(document.hidden&&SLO.on&&!SLO.stopped()&&!(PHONE&&window.PLAY)){SLO.beat();SLO.pump(120);setTimeout(f,0)}};f()});
// a surface already on show that later work repaints: change a twin, and swap it in once it is compiled
const lateMat=o=>{const m=o.material;if(!SLO.on)return m;let c=SLO.swap.get(m);if(!c){const u=m.userData;m.userData={};c=m.clone();m.userData=c.userData=u;if(Object.prototype.hasOwnProperty.call(m,'onBeforeCompile')){c.onBeforeCompile=m.onBeforeCompile;c.customProgramCacheKey=m.customProgramCacheKey;}SLO.swap.set(m,c)}return c};
/* shared by both parts: empty until the second part fills them */
let match=true,sigHead=null,SEATS=null;const _a=new V3(),_b=new V3(),WST=window.WSTREET,trains=[],VT=[],nodes=new Map(),edges=[],AV=[],people=[],STILL=[],SIG=[],LIFE={cy:[],pg:[],m:{},t:0},PITEMS=[],OWCOV=[],PROTO=new Map(),
 PPL_GR={t:0,H:new Int32Array(16384).fill(-1),P:[],N:new Int32Array(9000),n:0,dt:.016},PNR=[0,0,0],gcell=(x,n)=>((x>>1)&127)|(((n>>1)&127)<<7),
 avatar={on:false,ph:0,yaw:0,sp:0,w:(()=>{const w=new Float32Array(14);w.set([.03,.045,.10,1,-1,0,0,.4]);return w})()};
SLO.begin=()=>{if(SLO.full)return;SLO.on=true;SLO.t1=performance.now();SLO.end=0;SLO.hook(scene,BOWL)};
SLO.hook=(...R)=>{const was=R.map(r=>{const add=r.add;r.add=function(...o){for(const q of o){add.call(r,q);if(SLO.on&&!q.userData.shown&&!q.isLight)SLO.hide(q)}return r};return()=>{r.add=add}});SLO.add=()=>was.forEach(f=>f())};
// a part of the world that is made only when it is wanted, after all the rest is done: the same slices, the same hiding until it is ready
/* A file can arrive while a transition is building a place. Only one part at a time owns the hooks, hidden objects and frame budget. */
SLO.parts=Promise.resolve();
SLO.part=(fn,...R)=>{const run=async()=>{SLO.on=true;SLO.end=0;SLO.hook(...R);
 try{await breathe(0);await fn();await SLO.show()}finally{SLO.add();SLO.on=false;SLO.end=1e18}};
 return SLO.parts=SLO.parts.then(run,run)};
/* a part that hangs on one file. Is it not to be had, the rest is built without waiting for it, and the part follows, in slices like everything late, once the file has come after all */
SLO.with=async(f,fn,...R)=>{if(SLO.skip(f))return;/* nor may one that is merely slow hold up the stands and all that comes after it: four seconds, then it counts as late */const come=SLO.file(f,undefined,false);if(await(SLO.full?come:Promise.race([come,new Promise(r=>setTimeout(r,4000))])))return fn();(async()=>{if(!await come)for(;;){await SLO.retry(20000);if(await SLO.file(f))break}while(SLO.on||ZONE.busy||!window.READY)await new Promise(r=>setTimeout(r,500));if(SLO.full)await fn();else await SLO.part(fn,...R)})().catch(e=>console.error('late',f,e))};
/* how far off a thing should be asked for that is wanted near you: r metres, and sec seconds of the way at your speed, more of both on a slow line. The opening flight and a jump are no riding: they count as standing */
SLO.reach=(r,sec)=>{const k=KEEP.far();return r*(1+.25*(k-1))+sec*k*(!window.RIDE||SLO.win?0:mode==='ride'?Math.abs(bk.v):Math.min(25,mode==='drone'?vel.length():PIC.v))};
/* Above 25 m/s look along the flight path instead of widening the circle to
   cover half the town. A high pass need not fetch the street underneath. */
SLO.flight=()=>{if(mode!=='drone'||SLO.win||!window.RIDE)return null;
 const v=vel.length(),end=v>25?3*KEEP.far()*(1-25/v):0,p=cam.position;
 return(x,y,z)=>{x-=p.x;y-=p.y;z-=p.z;const t=end?clamp((x*vel.x+y*vel.y+z*vel.z)/(v*v),0,end):0;
  return (x-t*vel.x)**2+(y-t*vel.y)**2+(z-t*vel.z)**2}};
/* what nobody needs behind the opening film: when the ride has begun */
SLO.ridden=async()=>{while(!SLO.full&&(!window.RIDE||document.hidden))await new Promise(r=>setTimeout(r,300))};
// built but not ready to be drawn: reads as invisible whatever its owner sets, and gets its own setting back later
SLO.hide=q=>{if(Object.getOwnPropertyDescriptor(q,'visible')?.get)return;let v=q.visible;SLO.q.push(q);ZONE.cur?.push(q);Object.defineProperty(q,'visible',{configurable:true,enumerable:true,get:()=>false,set:x=>{v=x}});q.userData.show=()=>{delete q.userData.show;Object.defineProperty(q,'visible',{configurable:true,enumerable:true,writable:true,value:v})}};
/* The library makes the programs for shadows and for the picture effects at the first draw, one after another, and waits for each. Here they are asked for ahead of time.
   depth: the shadow program of a mesh, as WebGLShadowMap will want it. effects: runs the chain of effects with nothing drawn, only its programs asked for. ready: all built? */
SLO.dk=new Map();SLO.asked=new WeakSet();
SLO.depth=o=>{if(!o.castShadow&&!o.userData.kept||!o.isMesh||!o.geometry)return;/* one copy of many whose shadow is drawn as a single thing (05_tube_lattice_helper.js) */const one=o.userData.oneShadow;if(one)o.isInstancedMesh=false;try{SLO.depth_(o)}finally{if(one)o.isInstancedMesh=true}};
SLO.depth_=o=>{const c=o.customDepthMaterial,kind=(o.isInstancedMesh?1:0)+(o.instanceColor?2:0)+(o.isBatchedMesh?4:0)+(o._colorsTexture?8:0)+(o.isSkinnedMesh?16:0);
 for(const m of[].concat(o.material||[])){const side=m.shadowSide??[1,0,2][m.side],k=(c?c.uuid:'')+[side,kind,m.map?m.map.channel:'-',m.alphaTest>0?(m.alphaMap?2:1):0];if(SLO.dk.has(k))continue;SLO.dk.set(k,null);
  const d=c||new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking});d.side=side;d.map=m.map||null;d.alphaMap=m.alphaMap||null;d.alphaTest=m.alphaTest;const w=o.material,q=o.children,fog=PRE.s.fog;o.material=d;o.children=[];PRE.s.fog=null;/* the shadow pass knows no fog, and it draws into a target: asked for without one, the program would get the screen's colours built in */const rt=renderer.getRenderTarget();renderer.setRenderTarget(PRE.shadow);try{renderer.compile(o,cam,PRE.s);const p=renderer.properties.get(d).currentProgram;SLO.dk.set(k,p);PRE.want(o,d,p,1)}catch{}renderer.setRenderTarget(rt);PRE.s.fog=fog;o.material=w;o.children=q}};
SLO.effects=()=>{const r=renderer.render,e=new THREE.Scene();renderer.render=(s,c)=>{if(!s.isScene)renderer.compile(s,c,e)};try{comp.render()}finally{renderer.render=r;renderer.setRenderTarget(null)}};
// every picture that is wanted and not on the card yet
SLO.pictures=()=>{PIC.first();const S=new Set(),at=t=>{if(t?.isTexture&&!t.isRenderTargetTexture&&t.version>0&&!S.has(t)){S.add(t);if(renderer.properties.get(t).__version!==t.version)renderer.initTexture(t);/* on the card: the drawing it came from goes at once, not when all is built */if(LITE&&!LEAN.keep&&!SLO.full)leanTex(t)}};scene.traverse(o=>{for(const m of[].concat(o.material||[])){for(const k in m)at(m[k]);const u=renderer.properties.get(m).uniforms;if(u)for(const k in u)at(u[k]?.value)}})};
SLO.ready=()=>renderer.info.programs.every(p=>p.isReady());
// compile, send pictures to the card, then show: nearest things first. Runs beside the build, one after another
/* Phones: the inside of the stadium is drawn only within 138 m of its middle, and a bike is stopped 146 m from it (blocked, 20_navigation.js): whoever rides never sees it. Its programs do not fit behind the
   opening flight, so they wait (inner) until the bike has stood still for a while, or somebody takes the drone or jumps there. Not one of them is made while riding. */
SLO.inner=[];/* one of them is wanted now: it alone is made, beside whatever goes on */SLO.now=q=>{const i=SLO.inner.indexOf(q);if(i<0)return;SLO.inner.splice(i,1);SLO.part(async()=>{SLO.q.push(q)}).catch(e=>console.error('now',e))};/* in portions of n surfaces: whoever rides off is not followed by the rest of it, and the places ahead do not wait behind it */SLO.indoor=async(n=99)=>{const M=new Set(),I=[];SLO.inner=SLO.inner.filter(q=>{const u=[];q.traverse(o=>{if(o.material)u.push(...[].concat(o.material))});if(u.some(m=>!M.has(m))&&M.size>=n)return true;u.forEach(m=>M.add(m));I.push(q);return false});SLO.inn=true;try{await SLO.part(async()=>{SLO.q.push(...I)},BOWL)}finally{SLO.inn=false}};
/* nobody has moved or steered for a good second: a stop now is hardly noticed */
SLO.moved=0;SLO.rested=(ms=1500)=>performance.now()-SLO.moved>ms;
/* may a new program have its first draw now? The picture waits for it, 50 to 130 ms. Behind the film or a transition, and while the bike stands: yes. While riding one at a time, a second apart, not while turning
   or braking, unless it has waited long */
SLO.may=()=>{if(!window.PLAY||HOLD.on||SLO.win||SLO.rush||document.hidden||SLO.rested())return true;const t=performance.now()-(SLO.wt||0);return t>1000&&(mode!=='ride'||t>5000||!rin.brake&&Math.abs(rin.s)<.15&&Math.abs(bk.lean)<.06)};
SLO.show=()=>{if(!SLO.on)return;let L=SLO.q.splice(0).filter(q=>q.parent);if(LITE&&!window.READY){/* inside also: the grass and the screens, which stand in the scene by themselves; first, for a drone looks down on them. And rain, on a dry day: a program for what nobody sees */const w=o=>{if(o===rain)return wx!=='rain';for(;o;o=o.parent)if(o===BOWL||o.userData.inside)return true;return false};SLO.inner.push(...L.filter(w).sort((a,b)=>(b.userData.inside|0)-(a.userData.inside|0)));L=L.filter(q=>!w(q))}const W=new Map(SLO.swap);SLO.swap.clear();/* the shop signs and the balconies by themselves and first: three small programs. Among the others they came when the last of all was ready, just before the ride or half a second into it, and the fronts beside you stood there without a name */const F=L.filter(q=>q.userData.soon===2);if(F.length)L=L.filter(q=>q.userData.soon!==2);
 // Release both the priority shopfronts and the rest if preparation
 // failed. Objects already on show no longer have a show callback.
 const recover=e=>{console.error('show',e);for(const q of [...F,...L])q.userData.show?.()};
 /* the match somebody waits for (TEAM_.first) does not queue: what is being shown stands still meanwhile */
 if(SLO.ahead)return SLO.show_([...F,...L],W).catch(recover);
 return SLO.last=(SLO.last||Promise.resolve()).then(()=>F.length?SLO.show_(F,new Map()):0)
  .then(()=>SLO.show_(L,W)).catch(recover)
};
const rest=()=>new Promise(r=>SLO.go.unshift(r));
// frames(n): when n more pictures have been drawn. fill: the card is busy with a program and no picture can come, but the page is free: build on until the card is done
SLO.bt=[];SLO.beat=()=>{if(window.PLAY&&(HOLD.on||!window.RIDE||!SLO.calm()||mode==='ride'&&(rin.f||rin.s)))SLO.moved=performance.now();const L=SLO.bt;if(!L.length)return;SLO.bt=[];for(const f of L)f()};const frames=async n=>{while(n-->0)await new Promise(r=>SLO.bt.push(r))};
// A seat request can arrive before the bowl has finished streaming.
// On a software renderer one picture of the street can take longer
// than dozens of short upload batches. Give just the loading queues
// turns in those gaps. The display clock still owns every frame of
// physics, camera motion and match time.
SLO.seatLoad=(()=>{
 let timer=0,after=0;
 const active=()=>SOFTWARE&&!SLO.full&&window.READY&&SLO.on&&SLO.rush&&
   !document.hidden&&!SLO.stopped()&&SEAT.wait!=null&&!SEAT.ok;
 function run(){
  timer=0;
  if(!active())return;
  if(performance.now()>=after){
   SLO.beat();
   SLO.pump(6)
  }
  timer=setTimeout(run,14)
 }
 return ()=>{
  if(!active())return;
  after=performance.now()+38;
  if(!timer)timer=setTimeout(run,40)
 }
})();
SLO.fill=()=>{const t0=performance.now(),gl=renderer.getContext();let go=true;SLO.bt.push(()=>{go=false});const f=()=>{if(!go||!PRE.fence||SLO.stopped()||performance.now()-t0>600||PHONE&&document.hidden&&window.PLAY)return;SLO.pump(7);setTimeout(f,0)};setTimeout(f,0)};
const slog=Q.has('log')?(k,q)=>{(SLO.log||(SLO.log=[])).push([Math.round(performance.now()),k,q?.userData?.x||q?.type||q?.name||'',q?.geometry?.attributes.position?.count||q?.image?.width||0,q?.count||0])}:()=>{};
SLO.show_=async(L,W)=>{const pri=SLO.ahead,P=async()=>{while(SLO.ahead&&!pri)await frames(1);if(SLO.stopped()||SLO.end<performance.now())await rest()};
 const at=q=>{const g=q.geometry;if(!g||q.isInstancedMesh||q.isBatchedMesh)return q.position;if(!g.boundingSphere)g.computeBoundingSphere();return g.boundingSphere.center},far=new Map();for(const q of L){far.set(q,at(q).distanceTo(cam.position));await P()}L.sort((a,b)=>(b.userData.soon|0)-(a.userData.soon|0)||far.get(a)-far.get(b));
 /* Only a few programs are ordered at a time: seventy at once took every core for two seconds, and the browser, which has programs of its own to build for the page round the picture, stood still as long.
turn(): the first draw of what is ready (PRE.draw, one empty triangle each: the card makes a program final then, and the picture waits for it, 50 to 130 ms). Only when nothing is being
    built any more: beside others in the making the same draw took up to four times as long. One at a time, with two smooth frames after it (five made the whole last four seconds longer); where the page itself has to wait for the
    card (Safari), small ones together, up to a tenth of a second or so. group(): a handful is ordered: wait for it, frame by frame, then give each its first draw */
 const FL=[],/* nobody rides behind the film: more at a time there, but eight and not twelve: ten made in one go kept Safari's card busy for up to half a second in one piece, and no picture came. Nor fewer: a fast phone has some two seconds of film left when the town is ready, and what is not done by then goes on at the pace of the ride and takes two seconds longer (4 at a time, 3 first draws: measured) */film=()=>HOLD.on,busy=()=>{for(let i=FL.length-1;i>=0;i--)if(FL[i].isReady())FL.splice(i,1);return FL.length},want=(o,m)=>{const p=renderer.properties.get(m).currentProgram;if(p){FL.push(p);PRE.want(o,m,p)}},turn=async()=>{if(SLO.ahead&&!pri)return frames(1);if(PRE.fence){if(!PRE.passed())return frames(1);if(Math.abs(bk.v)>.2)await frames(1)}if(busy())return frames(1);if(PRE.todo.length&&SLO.may()){const n=PRE.drawn,t0=SLO.wt=performance.now();PRE.draw(PRE.waits&&(HOLD.on||SLO.win||SLO.rush)?8:1);if(performance.now()-t0>30)PRE.waits=true;if(PRE.drawn>n)SLO.fill()}await frames(1)},
  group=async()=>{if(busy()<(film()?8:4))return;while(busy())await frames(1);while(PRE.todo.length)await turn()};
 /* one material on a single shape and on a row of copies makes two programs: each kind counts for itself (the second was built in the middle of the ride) */
 const kind=(o,m)=>{const a=o.geometry?.attributes||{};return m.id+(o.isInstancedMesh?'i'+(o.instanceColor?'c':''):o.isBatchedMesh?'b'+(o._colorsTexture?'c':''):'')+(m.vertexColors&&a.color?'v'+a.color.itemSize:'')+(a.tangent?'t':'')},KP=SLO.kinds||(SLO.kinds=new Map());
 const mats=new Set(),run=q=>{const o=renderer.getRenderTarget();renderer.setRenderTarget(gRT);renderer.compile(q,cam,scene);renderer.setRenderTarget(o)};
 for(const q of L){const nw=[];q.traverse(o=>{for(const m of[].concat(o.material||[])){const k=kind(o,m);if(!KP.has(k)){KP.set(k,null);mats.add(m);SLO.mats.add(m);nw.push(o)}}});for(const o of nw){slog('compile',o);run(o.children.length?Object.assign(o.clone(false),{}):o);for(const m of[].concat(o.material)){want(o,m);KP.set(kind(o,m),renderer.properties.get(m).currentProgram)}SLO.depth(o);await P();await group()}}
 const TW=[];for(const[m,c]of W){const u=[];scene.traverse(o=>{if(o.material===m)u.push(o)});if(!u.length)continue;const d=u[0].isInstancedMesh?new THREE.InstancedMesh(u[0].geometry,c,1):new THREE.Mesh(u[0].geometry,c);d.receiveShadow=u[0].receiveShadow;d.castShadow=u[0].castShadow;run(d);want(u[0],c);mats.add(c);TW.push([u,c]);await P();await group()}
 /* a place far ahead starts with small pictures; PIC.look fetches the full ones in good time */if(window.READY)for(const q of L){PIC.scan(q);await P()}else{PIC.scan(...L);PIC.now()}
 for(const m of mats){const U_=renderer.properties.get(m).uniforms||{};for(const k in U_){const t=U_[k]?.value;if(t?.isTexture&&!t.isRenderTargetTexture&&t.version>0&&!SLO.mats.has(t)){SLO.mats.add(t);slog('tex',t);await SLO.send(t);await P()}}}
 while(!SLO.ready()||PRE.fence)await turn();
 for(const m of mats){const R_=renderer.properties.get(m),p=R_.currentProgram;while(p&&!(p.isReady()&&[...R_.programs?.values()||[]].every(q=>q.isReady()))){for(let i=0;i<6;i++)await rest()}if(p){slog('ready',m);for(const q of R_.programs?.values()||[p]){if(SLO.asked.has(q))continue;SLO.asked.add(q);q.getUniforms();q.getAttributes();/* the page waits for the answer: one a frame */await(film()?P():frames(1))}}}
 /* the same program in other clothes (another layout of its corners) counts as new to the card */
 for(const q of L)q.traverse(o=>{if(!o.isMesh&&!o.isPoints&&!o.isLine||!o.geometry||!o.material)return;for(const m of[].concat(o.material)){const p=KP.get(kind(o,m))||renderer.properties.get(m).currentProgram;if(p)PRE.want(o,m,p)}SLO.depth(o)});while(PRE.todo.length)await turn();
 for(const[u,c]of TW)u.forEach(o=>o.material=c);
 // first sight of a thing is when its shape goes to the card, so no more than a megabyte or two a frame
 let b=0;for(const q of L){slog('show',q);SLO.sent=(SLO.sent||0)+1;CUT.all(q);q.userData.show?.();if(window.READY)LEAN.q.push({q,t:performance.now()});q.traverse(o=>{const g=o.geometry;if(g)for(const k in g.attributes)b+=g.attributes[k].array?.byteLength||0;if(o.isInstancedMesh)b+=o.instanceMatrix.array.byteLength});if(b>(window.READY?5e5:film()?6e6:1.5e6)){if(!window.READY)SLO.shownBytes=(SLO.shownBytes||0)+b;b=0;await frames(1)}}
 // what stands in a group that is out of sight would go to the card all in one lump when it is first looked at: send it now, piece by piece, shadows too
 for(const q of L)if(q.parent&&q.parent!==scene){await SLO.warm(q);await P()}};
/* A large picture goes to the card in strips, one a frame: unpacked beside the page (createImageBitmap), so that sending a strip is only a copy. In one piece it stopped the page for up to 50 ms.
   The library makes the room for it (dataReady false) and keeps its books; phones have smaller pictures and their own way (PIC) */
SLO.send=async t=>{
 const i=t.image,w=i?.width,h=i?.height,lost=SLO.stopped,
  direct=()=>{if(!lost())renderer.initTexture(t)};
 if(lost())return;
 if(!SLO.on||LITE||!t.isTexture||t.isDataTexture||t.isCubeTexture||t.isData3DTexture||t.isDataArrayTexture||t.isCompressedTexture||t.mipmaps?.length||!(w*h>5e5)||t.format!==THREE.RGBAFormat||t.type!==THREE.UnsignedByteType||w>renderer.capabilities.maxTextureSize||h>renderer.capabilities.maxTextureSize||i.data||typeof createImageBitmap==='undefined')return direct();
 const p=renderer.properties.get(t);if(p.__webglInit)return direct();
 const bit=typeof ImageBitmap!=='undefined'&&i instanceof ImageBitmap,img=i instanceof HTMLImageElement,
  up=t.onUpdate,gl=renderer.getContext(),S=Math.ceil(h/Math.ceil(w*h/6e5)),
  plain={premultiplyAlpha:t.premultiplyAlpha?'premultiply':'none',colorSpaceConversion:'none'},
  opt=t.flipY&&!bit?{...plain,imageOrientation:'flipY'}:plain,turned=bit||img;
 let all=i,allocated=false,retry=false;
 if(img)try{all=await createImageBitmap(await SLO.imageBlob(i.src),opt)}catch{return direct()}
 try{
  for(let y=0;y<h;y+=S){
   if(lost())return;
   const k=Math.min(S,h-y);let b;
   try{b=await createImageBitmap(all,0,y,w,k,turned?plain:opt)}
   catch{retry=true;break}
   try{
    if(lost())return;
    if(!y){
     t.onUpdate=null;t.source.dataReady=false;
     try{renderer.initTexture(t);allocated=true}finally{t.source.dataReady=true}
    }
    renderer.state.bindTexture(gl.TEXTURE_2D,p.__webglTexture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
    gl.texSubImage2D(gl.TEXTURE_2D,0,0,t.flipY&&!turned?h-y-k:y,gl.RGBA,gl.UNSIGNED_BYTE,b)
   }finally{b.close()}
   if(y+S<h)await frames(1)
  }
  if(!retry&&!lost()&&t.generateMipmaps){
   renderer.state.bindTexture(gl.TEXTURE_2D,p.__webglTexture);gl.generateMipmap(gl.TEXTURE_2D)
  }
 }finally{
  t.onUpdate=up;
  if(all!==i)all.close();
  if(allocated&&!lost())renderer.state.unbindTexture()
 }
 if(lost())return;
 /* A browser under memory pressure can decode the first strip and
    reject the next. The library has already marked the texture current.
    Force a complete upload from the original before it goes on show. */
 if(retry){if(allocated)t.needsUpdate=true;return direct()}
 up?.(t)
};

// Encoded layers are already in memory. Sending every data URL to
// fetch builds another copy of the URL, parses a response and then
// reads the whole body just to get back the bytes we already had.
// The native decoder is fast enough to feed createImageBitmap directly.
// Preserve the regular URL path on older engines and other data formats.
SLO.imageBlob=async src=>{
 if(Uint8Array.fromBase64&&typeof src==='string'){
  const m=/^data:(image\/(?:webp|jpeg|png));base64,/i.exec(src);
  if(m){
   const bytes=Uint8Array.fromBase64(src.slice(m[0].length));
   const b=new Blob([bytes],{type:m[1]});
   bytes.buffer.transfer?.(0);
   return b
  }
 }
 return (await fetch(src)).blob()
};

/* ---------- where a wait is allowed ----------
   SLO.window(ms,need): something with a meaning moves on the screen for about ms (a jump, bike to drone, another hour or weather, into the stadium), and heavy work is welcome meanwhile.
   need, all of it optional: {x,n} the place you will arrive at (metres east and north, as everywhere), r how far round it must be complete (150). Programs still in the making are always waited for.
   It answers {ready,ms} as soon as all that stands, and after 2.5 s whatever has come of it: `const w=await SLO.window(900,{x,n})`, then end the transition. Call it when the transition starts; change
   the light, the weather or match day before calling or in the same step. Two at once: the later goal counts, both are answered. While it is open no frame gets longer than 33 ms (SLO.share). */
/* nobody is on the move, or a transition is on the screen: the moment for work that makes the card stop */
SLO.calm=()=>!!SLO.win||(mode==='ride'?Math.abs(bk.v)<.2:mode==='drone'?vel.lengthSq()<.2:true);
SLO.eye=()=>SLO.win?.at||cam.position;
SLO.window=async(ms=900,need={})=>{const t0=performance.now(),w={at:need.x===undefined?null:new V3(need.x,cam.position.y,-need.n),r:need.r||150},open=()=>performance.now()-t0<2500;if(SLO.full)return{ready:true,ms:0};SLO.win=w;
 const place=()=>!w.at||!ZONE.lack(w.at,w.r)&&!PARK.lack(w.at,w.r),rest_=()=>new Promise(r=>{const t=setTimeout(r,120);SLO.bt.push(()=>{clearTimeout(t);r()})});let ready=false;await rest_();
 while(open()){if(SLO.stopped())await rest();if(SLO.win===w){if(w.at&&!SLO.on&&!ZONE.busy&&ZONE.lack(w.at,w.r))ZONE.go();if(w.at)PARK.look();if(SLO.inner.length&&w.at&&!SLO.on&&!ZONE.busy&&Math.hypot(w.at.x,w.at.z)<330)SLO.indoor()}if(place()&&!SLO.inn&&!ZONE.busy&&!PRE.todo.length&&SLO.ready()){ready=true;break}await rest_()}
 const took=performance.now()-t0;/* until ms is over the rest of the town may use it too */setTimeout(()=>{if(SLO.win===w)SLO.win=null},Math.max(0,ms-took));return{ready,ms:Math.round(took)}};
SLO.warm=async q=>{const w=SLO.w||(SLO.w=(()=>{const s=new THREE.Scene(),l=new THREE.DirectionalLight(),c=new THREE.PerspectiveCamera(),t=new THREE.WebGLRenderTarget(4,4);l.castShadow=true;l.shadow.mapSize.set(4,4);s.add(l,l.target,new THREE.SpotLight(0xffffff,0),...(LITE?[]:[new THREE.PointLight(0xffffff,0)]));/* the lamps of the town, and no other: on a phone it has no point lamp (01b_early.js), and one here made a program of its own that no picture ever drew */s.fog=scene.fog;return{s,c,t,m:new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false})}})());const L=[];q.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&o.geometry.attributes.position){const m=new THREE.Mesh(o.geometry,w.m);m.frustumCulled=false;m.castShadow=o.castShadow&&!o.customDepthMaterial;L.push(m)}});/* a megabyte or two in one go, not the whole group */while(L.length){const S_=[];for(let b=0;L.length&&b<(window.READY?5e5:1.5e6);){const m=L.pop(),g=m.geometry;S_.push(m);for(const a of[...Object.values(g.attributes),g.index])b+=a?.array?.byteLength||0}w.s.add(...S_);const o=renderer.getRenderTarget();/* r170 uploads vertex and index buffers before issuing the draw.
    These temporary meshes need the buffers only. Avoid processing
    every triangle twice (shadow and colour) for an invisible picture.
    A geometry can be shared, so save its range only once. */
 const ranges=new Map();
 try{
  for(const m of S_){
   const r=m.geometry.drawRange;
   if(!ranges.has(r)){ranges.set(r,[r.start,r.count]);r.start=r.count=0}
  }
  renderer.setRenderTarget(w.t);renderer.render(w.s,w.c)
 }finally{
  for(const [r,[start,count]] of ranges){r.start=start;r.count=count}
  w.s.remove(...S_);renderer.setRenderTarget(o)
 }
 if(L.length)await frames(1)
}};
for(const k of['keydown','pointermove','pointerdown','wheel'])addEventListener(k,()=>{SLO.wake=performance.now()+1200},{passive:true,capture:true});
/* while the opening film flies over the full stadium one hears the crowd: one recording, straight to the ear, for the street with all its places is not put together yet. It gives way as the ride begins (handover in 21_loop.js) */
SLO.hall=async()=>{const q=window.WSND?.roar,a=window.EAR||SLO.device();if(!q||!a||window.PLAY&&!HOLD.on)return;try{const t=atob(q.b),u=new Uint8Array(t.length);for(let i=0;i<u.length;i++)u[i]=t.charCodeAt(i);const b=await a.decodeAudioData(u.buffer);if(window.RIDE||window.PLAY&&!HOLD.on)return;const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=b;s.loop=true;s.loopStart=.3;s.loopEnd=b.duration-.3;f.type='lowpass';f.frequency.value=5200;g.gain.value=0;s.connect(f).connect(g).connect(a.destination);s.start(0,.3+Math.random()*(b.duration-1));
 /* swells once the device runs, not before: the touch is answered by the crowd */const up=()=>{if(a.state==='running'&&!SLO.crowd.gone)g.gain.setTargetAtTime(.34,a.currentTime,.45)};SLO.crowd={gone:0,end(){if(this.gone)return;this.gone=1;a.removeEventListener('statechange',up);const t=a.currentTime;g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(0,t,.55);setTimeout(()=>{try{s.stop();g.disconnect()}catch{}},4000)}};up();a.addEventListener('statechange',up)}catch(e){console.warn('sound of the hall',e.message)}};
SLO.device=()=>{if(!SLO.full)try{return SLO.sound=window.EAR||(window.EAR=new(window.AudioContext||webkitAudioContext)({latencyHint:'interactive'}))}catch{}return null};
// needed before the ride: keep them coming while the ground and the walls are made
// Full vehicle bodies have their own visibility queue and must
// never hold up the entrance or its sound.
Promise.all(KEEP.first.map(f=>f.startsWith('car-')?null:SLO.file('data/'+f+'.js'))).then(async()=>{
 window.ENT?.start('files are here');/* on a slow line the opening film waits for these */
 if(!SLO.full){
  await SLO.file('data/sound.js');
  if(!window.DOOR||LITE)SLO.hall()
 }
 /* Four desktop files used to travel one after another, each after the
    preceding job had finished. Use the time spent making the streets
    once the sound for the flight is here.
    KEEP holds the bytes until each job runs, including its usual retries
    and time limit. Leave the phone and data-saving paths alone. */
 if(KEEP.on&&!mobile&&!KEEP.lean&&!window.STOPPED)
  for(const f of ['data/life.js','data/relief.js','data/tex2.js','data/far.js'])KEEP.ahead(f)
});
/* opening the sound device blocks the page for 0.1 s, unless the browser's sound service is awake already: asking for the list of devices wakes it without waiting */
if(!SLO.full)try{navigator.mediaDevices.enumerateDevices().then(()=>window.DOOR&&!LITE/* no film, no hall: the page has better things to do now. It is opened while the card makes the last programs (audioPrep) */||SLO.sound||SLO.device(),()=>{})}catch{}
/* ---------- a list of numbers that grows without litter ----------
   Shapes used to be gathered in plain lists with push(...a,...b) and then copied into typed arrays; clearing up after that took seconds. This one writes straight into a typed array and doubles it when full.
   add1 to add4, vec3([x,y,z]); length; at(i); out(): a trimmed copy; attr(3): the same as a three.js attribute. push(a,b,...) works too, but makes litter. */
class Grow{constructor(n=1024,T=Float32Array){this.a=new T(n);this.n=0}
 get length(){return this.n}
 set length(v){this.n=v}
 room(k){const o=this.a,m=this.n+k;if(m>o.length){this.a=new o.constructor(Math.max(o.length*2,m));this.a.set(o)}}
 add1(x){const n=this.n;if(n+1>this.a.length)this.room(1);this.a[n]=x;this.n=n+1}
 add2(x,y){const n=this.n;if(n+2>this.a.length)this.room(2);const a=this.a;a[n]=x;a[n+1]=y;this.n=n+2}
 add3(x,y,z){const n=this.n;if(n+3>this.a.length)this.room(3);const a=this.a;a[n]=x;a[n+1]=y;a[n+2]=z;this.n=n+3}
 add4(x,y,z,w){const n=this.n;if(n+4>this.a.length)this.room(4);const a=this.a;a[n]=x;a[n+1]=y;a[n+2]=z;a[n+3]=w;this.n=n+4}
 vec3(p){this.add3(p[0],p[1],p[2])}
 push(...v){this.room(v.length);for(let i=0;i<v.length;i++)this.a[this.n++]=v[i];return this.n}
 at(i){return this.a[i]}
 out(){return this.a.slice(0,this.n)}
 attr(k,norm=false){return new THREE.BufferAttribute(this.out(),k,norm)}
 // corner numbers for setIndex: 16 bit while they fit
 index(corners){return new THREE.BufferAttribute(corners<=65535?Uint16Array.from(this.a.subarray(0,this.n)):this.out(),1)}
 [Symbol.iterator](){return this.a.subarray(0,this.n)[Symbol.iterator]()}}

/* Indexed terrain and stands use the same area-weighted normals.
   Accumulate into Float32 in triangle order, like computeVertexNormals. */
const sheetNormals=g=>{const p=g.attributes.position.array,x=g.index.array,m=new Float32Array(p.length);for(let i=0;i<x.length;i+=3){const a=x[i]*3,b=x[i+1]*3,c=x[i+2]*3,X=p[c]-p[b],Y=p[c+1]-p[b+1],Z=p[c+2]-p[b+2],U=p[a]-p[b],V=p[a+1]-p[b+1],W=p[a+2]-p[b+2],nx=Y*W-Z*V,ny=Z*U-X*W,nz=X*V-Y*U;m[a]+=nx;m[a+1]+=ny;m[a+2]+=nz;m[b]+=nx;m[b+1]+=ny;m[b+2]+=nz;m[c]+=nx;m[c+1]+=ny;m[c+2]+=nz}
  for(let i=0;i<m.length;i+=3){const k=1/(Math.sqrt(m[i]*m[i]+m[i+1]*m[i+1]+m[i+2]*m[i+2])||1);m[i]*=k;m[i+1]*=k;m[i+2]*=k}g.setAttribute('normal',new THREE.BufferAttribute(m,3))};
