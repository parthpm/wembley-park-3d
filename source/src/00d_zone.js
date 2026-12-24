/* ---------- the town, place by place ----------
   What can be seen from the start is made before the ride. Every other place follows once you are riding, the nearest to you first; on phones only
   when you come near it, so that a phone never holds the whole town. ZONE.at(x,n,fn): fn makes and adds everything of the place at (x,n). It may be
   async and should `await ZONE.rest()` every few milliseconds. Walls you can bump into, ground heights and paths are NOT for here: those are known from the start. */
const ZONE={q:[],R:mobile?250:1e9,done:0,busy:false,
 seen:(x,n,r=0)=>Math.hypot(x+13.2,n-596)<200+r||Math.abs(x+13)<60+r&&n>280-r&&n<620,
 at(x,n,fn,r=0){if(SLO.full||ZONE.seen(x,n,r))return fn();ZONE.q.push([x,n,fn,r])},
 rest:()=>SLO.on&&SLO.end<performance.now()?breathe(1):null,
 // the nearest first, and what lies ahead before what lies behind. A fifth number holds a place back by so many metres: long grass, a quarter of a second for one park, let stairs and shop fronts wait
 next(){let b=-1,bd=1e9;const E=SLO.eye(),x=E.x,n=-E.z,go=!SLO.win&&mode==='ride'&&bk.v>2,c=go?Math.cos(bk.a):0,s=go?Math.sin(bk.a):0;ZONE.q.forEach((e,i)=>{const dx=e[0]-x,dn=e[1]-n,h=Math.hypot(dx,dn),d=h-e[3];if(d>=ZONE.R)return;const w=d+(e[4]||0)-60*(dx*c+dn*s)/(h+1);if(SLO.win?.at&&d>=SLO.win.r)return;if(w<bd){bd=w;b=i}});return b<0?null:ZONE.now=ZONE.q.splice(b,1)[0]},
 // 0 while the place being made is still far off, 1 when you are nearly there
 hurry(){const e=ZONE.now;return e?clamp((150-Math.hypot(e[0]-cam.position.x,e[1]+cam.position.z)+e[3])/110,0,1):0},
 async run(){let e,t=performance.now();while(e=ZONE.next()){await ZONE.rest();if(PARK.on)ZONE.cur=[];try{await e[2]()}catch(x){console.error('place',e[0],e[1],x)}if(ZONE.cur)PARK.add(ZONE.cur,e);ZONE.cur=ZONE.now=null;ZONE.done++;if(performance.now()-t>400){t=performance.now();SLO.show()}}SLO.show()},
 // is anything within r metres of p still to be made?
 lack:(p,r)=>{const no=e=>e&&Math.hypot(e[0]-p.x,e[1]+p.z)-e[3]<Math.min(r,ZONE.R);return no(ZONE.now)||ZONE.q.some(no)},
 async go(){ZONE.busy=true;try{await SLO.part(ZONE.run,scene)}finally{ZONE.busy=false}},
 // after everything else is in: look once a second whether you have come near a place that is still to be made
 watch(){if(!ZONE.q.length)return;setInterval(()=>{if(!ZONE.busy&&!SLO.on&&ZONE.lack(SLO.eye(),1e9))ZONE.go()},1000)}};
/* Phones: a long ride must not fill the card. What a place put there is read back once you are well past the distance at which it was made, packed (about a third of the size) and taken off the card;
   it is unpacked and back before you come as near as that again. The same numbers go back, so nobody who builds a place has to know of this. */
const PARK={on:LITE>0&&typeof CompressionStream!=='undefined'&&!LEAN.keep,L:[],own:new WeakMap(),buf:new WeakMap(),busy:false,mb:0,
 parts:g=>[...new Set([...Object.values(g.attributes),g.index].filter(Boolean).map(a=>a.isInterleavedBufferAttribute?a.data:a))],
 /* lim: for things that are drawn only that near anyway */add(O,[X,N,,R_=0],lim=ZONE.R){for(const o of O)o.traverse(m=>{const g=m.geometry;if(!m.isMesh||m.isInstancedMesh||!g||!g.attributes.position||g.userData.park)return;const P=PARK.parts(g);let b=0,no=false;for(const a of P){b+=a.array?.byteLength||0;if(!a.array?.length||a.usage!==THREE.StaticDrawUsage||a.isInstancedBufferAttribute||PARK.own.has(a))no=true}for(const a of P)PARK.own.set(a,1);if(no||b<6e4)return;
  for(const a of P)a.park=1;if(g.index)g.index.isIx=true;g.userData.park=1;PARK.L.push({m,g,x:X,n:N,r:R_,b,lim,st:0,mask:1})})},
 zip:async a=>new Uint8Array(await PARK.press(a,1)),
 unzip:u=>PARK.press(u,0),
 /* packing (z 1) and unpacking (0) in a worker: Safari does it on the page itself, however much it looks like a stream beside it. The worker gets a copy, because the numbers may still be wanted meanwhile */
 press(a,z){const here=()=>new Response(new Blob([a]).stream().pipeThrough(z?new CompressionStream('deflate-raw'):new DecompressionStream('deflate-raw'))).arrayBuffer();
  if(PARK.J===undefined)try{const J=PARK.J=new Map(),w=PARK.W=new Worker(URL.createObjectURL(new Blob(["onmessage=async e=>{const{i,u,z}=e.data;try{const r=await new Response(new Blob([u]).stream().pipeThrough(z?new CompressionStream('deflate-raw'):new DecompressionStream('deflate-raw'))).arrayBuffer();postMessage({i,r},[r])}catch{postMessage({i})}}"])));PARK.k=0;w.onmessage=e=>{const f=J.get(e.data.i);J.delete(e.data.i);f?.(e.data.r)};w.onerror=w.onmessageerror=PARK.fail=()=>{w.terminate();PARK.W=null;for(const f of J.values())f();J.clear()}}catch{PARK.W=null}
  if(!PARK.W)return here();
  /* A worker lost while the phone sleeps must not keep every packed place hidden.
     The original array is still here. Give a sleeping worker time to wake up. */
  return new Promise(f=>{const i=++PARK.k,u=a.slice().buffer,w=PARK.W;
   const check=()=>{if(document.hidden)t=setTimeout(check,6000);else PARK.fail()};let t=setTimeout(check,6000);
   PARK.J.set(i,r=>{clearTimeout(t);f(r)});try{w.postMessage({i,u,z},[u])}catch{PARK.fail()}
  }).then(r=>r||here())},
 /* Reading straight from a buffer in use makes the page wait until the card has drawn everything it was given. So the card copies it aside, and it is read a few frames later */
 async fetch(gl,b,T,ix){const s=new T(b.n),c=gl.createBuffer();/* what holds corner numbers must be such a buffer from its first use, or the card refuses the copy */if(ix){const v=gl.getParameter(gl.VERTEX_ARRAY_BINDING);gl.bindVertexArray(null);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,c);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,null);gl.bindVertexArray(v)}gl.bindBuffer(gl.COPY_WRITE_BUFFER,c);gl.bufferData(gl.COPY_WRITE_BUFFER,s.byteLength,gl.STREAM_READ);gl.bindBuffer(gl.COPY_READ_BUFFER,b.b);gl.copyBufferSubData(gl.COPY_READ_BUFFER,gl.COPY_WRITE_BUFFER,0,0,s.byteLength);gl.bindBuffer(gl.COPY_READ_BUFFER,null);gl.bindBuffer(gl.COPY_WRITE_BUFFER,null);const f=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);gl.flush();
  for(let i=0;i<200;i++){await new Promise(r=>setTimeout(r,20));if(gl.getSyncParameter(f,gl.SYNC_STATUS)===gl.SIGNALED)break}gl.deleteSync(f);gl.bindBuffer(gl.COPY_READ_BUFFER,c);gl.getBufferSubData(gl.COPY_READ_BUFFER,0,s);gl.bindBuffer(gl.COPY_READ_BUFFER,null);gl.deleteBuffer(c);return s},
 async look(){if(PARK.busy||SLO.on||document.hidden)return;PARK.busy=true;try{for(let k=0,b=0;k<8&&b<(SLO.win?3e6:1e6)&&PARK.on;k++){const e=await PARK.one();if(!e)break;b+=e.b}}catch(x){console.warn('park',x);PARK.stop=true}
  finally{/* A failed pack stops new ones. Keep bringing back places already put away. */
   if(PARK.stop&&!PARK.L.some(e=>e.st))PARK.on=false;PARK.busy=false}},
 lack:(p,r)=>PARK.on&&PARK.L.some(e=>e.st&&Math.hypot(e.x-p.x,e.n+p.z)-e.r-e.lim<Math.min(0,r-e.lim)),
 async one(){const p=SLO.eye(),now_=performance.now(),back=15+Math.min(40,PIC.v)*4;let far=null,fd=back+35,near=null,nd=back;for(const e of PARK.L){const d=Math.hypot(e.x-p.x,e.n+p.z)-e.r-e.lim;if(!e.st){if(!PARK.stop&&d>fd){fd=d;far=e}}else if(d<nd&&!(e.retry>now_)){nd=d;near=e}}
  if(near){const e=near,ready=[];
   /* No draw may see half a shape: even a shadow upload can release its first
      array again while the worker is still unpacking the next one. */
   try{for(const a of PARK.parts(e.g))if(a.zip){const z=a.zip;ready.push([a,new z.T(await PARK.unzip(z.u))])}}
   catch(x){if(!e.retry)console.warn('unpack',x);e.retry=performance.now()+5000;return null}
   e.retry=0;
   e.g.dispose();for(const[a,d]of ready){a.array=d;a.zip=null}
   e.m.userData.off=0;e.m.layers.mask=e.mask;e.st=0;PARK.mb-=e.b/1e6;KEPT.back(e.m);return e}
  if(!far)return null;const e=far,gl=renderer.getContext(),P=PARK.parts(e.g),Z=[];if(!e.m.parent){PARK.L.splice(PARK.L.indexOf(e),1);return e}
  // made, but never sent: it has not been looked at yet. Its numbers are still here
  for(const a of P){let s=a.array;if(!s.length){const b=PARK.buf.get(a);if(!b)throw Error('no buffer');s=await PARK.fetch(gl,b,s.constructor,a.isIx)}Z.push({T:s.constructor,u:await PARK.zip(s)})}
  /* Its first draw may have shared corners or packed normals while the worker
     was busy. Leave the new buffers in place and pack those on the next pass. */
  const now=PARK.parts(e.g);if(now.length!==P.length||P.some((a,i)=>now[i]!==a))return e;
  e.mask=e.m.layers.mask;e.m.layers.mask=0;e.m.userData.off=1;e.g.dispose();P.forEach((a,i)=>{a.zip=Z[i];a.array=new Z[i].T(0)});e.st=1;PARK.mb+=e.b/1e6;return e}};
if(PARK.on){/* where a shape lies on the card: three.js keeps that to itself, but it is the buffer in hand while it reports the shape as sent */const f=THREE.BufferAttribute.prototype.onUploadCallback,g=function(){if(this.park){const gl=renderer.getContext();PARK.buf.set(this,{b:gl.getParameter(this.isIx?gl.ELEMENT_ARRAY_BUFFER_BINDING:gl.ARRAY_BUFFER_BINDING),n:this.array.length})}return f.call(this)};THREE.BufferAttribute.prototype.onUploadCallback=g;setInterval(()=>{if(PARK.on&&(window.PLAY||window.READY))PARK.look()},400)}
