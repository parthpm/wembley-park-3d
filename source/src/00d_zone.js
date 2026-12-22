/* ---------- the town, place by place ----------
   What can be seen from the start is made before the ride. Every other place follows once you are riding, the nearest to you first; on phones only
   when you come near it, so that a phone never holds the whole town. ZONE.at(x,n,fn): fn makes and adds everything of the place at (x,n). It may be
   async and should `await ZONE.rest()` every few milliseconds. Walls you can bump into, ground heights and paths are NOT for here: those are known from the start. */
const ZONE={q:[],R:mobile?250:1e9,done:0,busy:false,
 seen:(x,n,r=0)=>Math.hypot(x+13.2,n-596)<200+r||Math.abs(x+13)<60+r&&n>280-r&&n<620,
 at(x,n,fn,r=0){if(SLO.full||ZONE.seen(x,n,r))return fn();ZONE.q.push([x,n,fn,r])},
 rest:()=>SLO.on&&SLO.end<performance.now()?breathe(1):null,
 next(){let b=-1,bd=ZONE.R;const x=cam.position.x,n=-cam.position.z;ZONE.q.forEach((e,i)=>{const d=Math.hypot(e[0]-x,e[1]-n)-e[3];if(d<bd){bd=d;b=i}});return b<0?null:ZONE.q.splice(b,1)[0]},
 async run(){let e,t=performance.now();while(e=ZONE.next()){await ZONE.rest();if(PARK.on)ZONE.cur=[];try{await e[2]()}catch(x){console.error('place',e[0],e[1],x)}if(ZONE.cur)PARK.add(ZONE.cur,e);ZONE.cur=null;ZONE.done++;if(performance.now()-t>400){t=performance.now();SLO.show()}}SLO.show()},
 // after everything else is in: look once a second whether you have come near a place that is still to be made
 watch(){if(!ZONE.q.length)return;setInterval(async()=>{if(ZONE.busy||SLO.on||!ZONE.q.some(e=>Math.hypot(e[0]-cam.position.x,e[1]+cam.position.z)-e[3]<ZONE.R))return;ZONE.busy=true;try{await SLO.part(ZONE.run,scene)}finally{ZONE.busy=false}leanAll()},1000)}};
/* Phones: a long ride must not fill the card. What a place put there is read back once you are well past the distance at which it was made, packed (about a third of the size) and taken off the card;
   it is unpacked and back before you come as near as that again. The same numbers go back, so nobody who builds a place has to know of this. */
const PARK={on:LITE>0&&typeof CompressionStream!=='undefined'&&!LEAN.keep,L:[],own:new WeakMap(),buf:new WeakMap(),busy:false,mb:0,
 parts:g=>[...new Set([...Object.values(g.attributes),g.index].filter(Boolean).map(a=>a.isInterleavedBufferAttribute?a.data:a))],
 /* lim: for things that are drawn only that near anyway */add(O,[X,N,,R_=0],lim=ZONE.R){for(const o of O)o.traverse(m=>{const g=m.geometry;if(!m.isMesh||m.isInstancedMesh||!g||!g.attributes.position||g.userData.park)return;const P=PARK.parts(g);let b=0,no=false;for(const a of P){b+=a.array?.byteLength||0;if(!a.array?.length||a.usage!==THREE.StaticDrawUsage||a.isInstancedBufferAttribute||PARK.own.has(a))no=true}for(const a of P)PARK.own.set(a,1);if(no||b<6e4)return;
  for(const a of P)a.park=1;if(g.index)g.index.isIx=true;g.userData.park=1;PARK.L.push({m,g,x:X,n:N,r:R_,b,lim,st:0,mask:1})})},
 zip:async a=>new Uint8Array(await new Response(new Blob([a]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer()),
 unzip:async u=>new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer(),
 async look(){if(PARK.busy||SLO.on||document.hidden)return;PARK.busy=true;try{for(let k=0,b=0;k<8&&b<3e6&&PARK.on;k++){const e=await PARK.one();if(!e)break;b+=e.b}}catch(x){console.warn('park',x);PARK.on=false}finally{PARK.busy=false}},
 async one(){const p=cam.position,back=15+Math.min(40,PIC.v)*4;let far=null,fd=back+35,near=null,nd=back;for(const e of PARK.L){const d=Math.hypot(e.x-p.x,e.n+p.z)-e.r-e.lim;if(!e.st){if(d>fd){fd=d;far=e}}else if(d<nd){nd=d;near=e}}
  if(near){const e=near;for(const a of PARK.parts(e.g))if(a.zip){const z=a.zip;a.array=new z.T(await PARK.unzip(z.u));a.zip=null}e.m.layers.mask=e.mask;e.st=0;PARK.mb-=e.b/1e6;return e}
  if(!far)return null;const e=far,gl=renderer.getContext(),P=PARK.parts(e.g),Z=[];if(!e.m.parent){PARK.L.splice(PARK.L.indexOf(e),1);return e}
  // made, but never sent: it has not been looked at yet. Its numbers are still here
  for(const a of P){let s=a.array;if(!s.length){const b=PARK.buf.get(a);if(!b)throw Error('no buffer');s=new s.constructor(b.n);gl.bindBuffer(gl.COPY_READ_BUFFER,b.b);gl.getBufferSubData(gl.COPY_READ_BUFFER,0,s);gl.bindBuffer(gl.COPY_READ_BUFFER,null)}Z.push({T:s.constructor,u:await PARK.zip(s)})}
  e.mask=e.m.layers.mask;e.m.layers.mask=0;e.g.dispose();P.forEach((a,i)=>{a.zip=Z[i];a.array=new Z[i].T(0)});e.st=1;PARK.mb+=e.b/1e6;return e}};
if(PARK.on){/* where a shape lies on the card: three.js keeps that to itself, but it is the buffer in hand while it reports the shape as sent */const f=THREE.BufferAttribute.prototype.onUploadCallback,g=function(){if(this.park){const gl=renderer.getContext();PARK.buf.set(this,{b:gl.getParameter(this.isIx?gl.ELEMENT_ARRAY_BUFFER_BINDING:gl.ARRAY_BUFFER_BINDING),n:this.array.length})}return f.call(this)};THREE.BufferAttribute.prototype.onUploadCallback=g;setInterval(()=>{if(PARK.on&&(window.PLAY||window.READY))PARK.look()},400)}
