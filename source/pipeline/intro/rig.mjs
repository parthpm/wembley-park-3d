/* Offline camera rig for the opening film: opens the page with everything built, stops its own clock, and draws one frame at a time.
   Each frame is the average (in linear light) of several draws with the camera at slightly different moments (motion blur) and a fraction of a pixel apart (smooth edges). */
import {createRequire} from 'module';const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
export const SHAPE={wide:{css:[1440,810]},tall:{css:[390,844]}};
export async function open(dir,{css,out,q='full',ready,teams=true,few=false,looks=process.env.LOOKS}){
 const b=await chromium.launch({args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist']});ready?.(b);const p=await b.newPage({viewport:{width:css[0],height:css[1]},deviceScaleFactor:out[0]/css[0]});
 p.on('pageerror',e=>console.log('PAGE ERROR',e.message));p.on('console',m=>{if(m.type()==='error'||/^teams|^people/.test(m.text()))console.log('CONSOLE',m.text().slice(0,300))});
 await p.addInitScript(()=>{let s=4711;Math.random=()=>(s=(s*48271)%2147483647)/2147483647});// the same town every time, so that a film can be made in pieces
 await p.addInitScript(()=>{const r=requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>window.HALT?0:r(f);let P;Object.defineProperty(window,'PLAY',{get:()=>P,set(v){P=v;window.HALT=true}})});// the ride has begun: its picture stands still from here
 if(few)await p.addInitScript(()=>{window.FEW=true});// the crowd of a phone
 await p.addInitScript(()=>{window.STAY=(x,n)=>Math.hypot(x+13,n-575)<90});// whoever stands where the ride begins does not make room for a street scene behind the camera's back: a visitor sees them there
 await p.goto('file://'+dir+'/index.html?'+q);await p.waitForFunction(()=>window.READY,null,{timeout:70000});
 await p.evaluate(([w,h])=>{
  const X=APP.x,R=X.renderer,cv=R.domElement,cam=X.cam;document.querySelectorAll('body>*').forEach(e=>{if(e!==cv)e.style.visibility='hidden'});
  /* exact picture size */const setRes=()=>{R.setPixelRatio(w/innerWidth);APP.size();X.grade.uniforms.res.value.set(w,h);X.dof.uniforms.res.value.set(w,h)};setRes();
  const ac=document.createElement('canvas');ac.width=w;ac.height=h;const g=ac.getContext('webgl2',{preserveDrawingBuffer:true,antialias:false});g.getExtension('EXT_color_buffer_float');g.getExtension('EXT_float_blend');
  const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw g.getShaderInfoLog(o);return o},pr=f=>{const o=g.createProgram();g.attachShader(o,sh(g.VERTEX_SHADER,'#version 300 es\nout vec2 v;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=p;gl_Position=vec4(p*2.-1.,0.,1.);}'));g.attachShader(o,sh(g.FRAGMENT_SHADER,'#version 300 es\nprecision highp float;in vec2 v;out vec4 o;uniform sampler2D t;uniform float k;'+f));g.linkProgram(o);return o};
  const A=pr('void main(){o=vec4(pow(texture(t,v).rgb,vec3(2.2))*k,1.);}'),B=pr('float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}void main(){o=vec4(pow(max(texelFetch(t,ivec2(gl_FragCoord.xy),0).rgb,0.),vec3(1./2.2))+(h(gl_FragCoord.xy)-.5)/255.,1.);}');
  const tx=g.createTexture();g.bindTexture(g.TEXTURE_2D,tx);for(const[k,v]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v);g.texStorage2D(g.TEXTURE_2D,1,g.RGBA8,cv.width,cv.height);/* one for all draws, as large as the page's canvas: that has 1558 rows on the phone, the film 1560, so it is stretched (copied as it is, two rows stay black) */
  const at=g.createTexture();g.bindTexture(g.TEXTURE_2D,at);g.texStorage2D(g.TEXTURE_2D,1,g.RGBA32F,w,h);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.NEAREST);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.NEAREST);const fb=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,at,0);
  g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,true);g.viewport(0,0,w,h);
  const hal=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=i/b|0}return r};
  const G=R.getContext(),one=new Uint8Array(4),onef=new Float32Array(4),all=new Uint8Array(w*h*4);
  window.RIG={w,h,setRes,ac,
   /* the card has done everything asked for so far, on both canvases, and has given back what it needed for it. Reading one point is the only sure way. Without it the work of a whole piece piled up: 14 GB */
   wait(){const o=R.getRenderTarget();R.setRenderTarget(null);G.readPixels(0,0,1,1,G.RGBA,G.UNSIGNED_BYTE,one);R.setRenderTarget(o);const f=!!g.getParameter(g.FRAMEBUFFER_BINDING);g.readPixels(0,0,1,1,g.RGBA,f?g.FLOAT:g.UNSIGNED_BYTE,f?onef:one)},
   /* the finished picture, always through the same store: read() once, then row by row from above, as text */
   read(){g.bindFramebuffer(g.FRAMEBUFFER,null);g.readPixels(0,0,w,h,g.RGBA,g.UNSIGNED_BYTE,all)},
   rows(y,n){let s='';for(let i=y;i<Math.min(h,y+n);i++){const o=(h-1-i)*w*4;for(let k=0;k<w*4;k+=8192)s+=String.fromCharCode.apply(null,all.subarray(o+k,o+Math.min(w*4,k+8192)))}return btoa(s)},
   // c: {p:[x,y,z] three.js place, q:[..] direction, f: field of view}
   pose(c){cam.position.set(...c.p);cam.quaternion.set(...c.q);cam.fov=c.f;cam.updateProjectionMatrix();cam.updateMatrixWorld(true)},
   // back to the first moment of the film: two seconds of warming up, then the clock runs into the live page's own
   async start(C,runs=3){window.C=C;const WU=2,run=async(sim)=>{APP.T(LIVE.T-C.end-WU-APP.dbg().T);RIG.now=C(0);for(let i=0;i<WU*60;i++)APP.step(1/60);if(sim)for(let i=1;i<=Math.round(C.end*60);i++){RIG.now=C(i/60);APP.step(1/60)}};await PEOPLE.fit(C.end+WU,()=>run(true),runs);await run(false);RIG.frame([C(0)],0)},
   // the average of the average of the draws for the moments in L
   frame(L,jit=1){g.bindFramebuffer(g.FRAMEBUFFER,fb);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);
    L.forEach((c,i)=>{this.pose(c);const P=cam.projectionMatrix.elements;if(jit){P[8]+=(hal(i+1,2)-.5)*2*jit/w;P[9]+=(hal(i+1,3)-.5)*2*jit/h;cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()}APP.render();
     g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,tx);g.texSubImage2D(g.TEXTURE_2D,0,0,0,g.RGBA,g.UNSIGNED_BYTE,cv);g.bindFramebuffer(g.FRAMEBUFFER,fb);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);g.useProgram(A);g.uniform1f(g.getUniformLocation(A,'k'),1/L.length);g.drawArrays(g.TRIANGLES,0,3);this.wait()});
    g.disable(g.BLEND);g.bindFramebuffer(g.FRAMEBUFFER,null);g.bindTexture(g.TEXTURE_2D,at);g.useProgram(B);g.drawArrays(g.TRIANGLES,0,3)},
   // how near is the nearest thing in the picture just drawn, and where: [metres, across, up]
   near(){if(!this.nq){const SM=X.grade.material.constructor,Qd=(X.grade.fsQuad||X.grade._fsQuad).constructor,RT=X.bloom.meter[0].constructor;this.nq=new Qd(new SM({uniforms:{z:X.grade.uniforms.tZ},depthTest:false,depthWrite:false,toneMapped:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;uniform sampler2D z;void main(){float m=1.;for(int i=0;i<12;i++)for(int j=0;j<12;j++)m=min(m,texture2D(z,v+(vec2(i,j)/12.-.46)/vec2(96.,54.)).r);float d=.12/(1.-m+1e-7);d=clamp(d,0.,255.);gl_FragColor=vec4(floor(d)/255.,fract(d),0.,1.);}'}));this.nt=new RT(96,54)}
    R.setRenderTarget(this.nt);this.nq.render(R);const b=new Uint8Array(96*54*4);R.readRenderTargetPixels(this.nt,0,0,96,54,b);R.setRenderTarget(null);let m=1e9,k=0;for(let i=0;i<96*54;i++){const d=b[i*4]+b[i*4+1]/255;if(d<m){m=d;k=i}}return[+m.toFixed(1),+((k%96)/96).toFixed(2),+((k/96|0)/54).toFixed(2)]},
   };
  /* the camera where the ride begins, as the page itself left it */
  window.LIVE={p:cam.position.toArray(),q:cam.quaternion.toArray(),f:cam.fov,T:APP.dbg().T};
 },out);
 /* the people near the start as they are when the ride begins (looks.mjs): who stands there is taken over whole, who walks wears the same. The game gives new clothes to whoever comes into view beside somebody dressed
    alike, and seen from the air they come in another order: so these keep theirs, whatever is written to them */
 if(looks){console.log('people as in the ride:',await p.evaluate(K=>{const get=v=>v===null||typeof v!=='object'?v:v.n?Number(v.n):v.f?Float32Array.from(v.f):v.a?JSON.parse(JSON.stringify(v.a)):v,near=q=>q.gx!==undefined&&Math.hypot(q.gx+13,q.gn-575)<170,L=APP.STILL,
   lock=(p,w,wm)=>{for(const[k,q]of[['w',w],['wm',wm]]){if(!q)continue;const v=Float32Array.from(q);Object.defineProperty(p,k,{configurable:true,enumerable:true,get(){for(const i of[5,6,14])v[i]=q[i];return v},set(){}})}p.lv=-1};
   let o=0,n=0;for(const q of L)if(!near(q)||q.inside)L[o++]=q;const was=L.length-o;L.length=o;const S=K.still.map(q=>{const p={...L[0]};for(const k in p)if(!(k in q))p[k]=undefined;for(const k in q)p[k]=get(q[k]);p.sg=p.sf=null;return p});
   S.forEach((p,i)=>{const q=K.still[i];for(const k in q){const v=q[k];if(v?.g)p[k]=v.g.map(j=>S[j]);else if(v&&v.s!==undefined)p[k]=S[v.s]}lock(p,q.w?.f,q.wm?.f);L.push(p)});APP.life?.bareMap?.();
   for(const q of K.walk){const p=APP.people[q.i];if(p&&p.a===q.a){lock(p,q.w,q.wm);n++}}return S.length+' standing in place of '+was+', '+n+' of '+K.walk.length+' walking'},JSON.parse(fs.readFileSync(looks,'utf8'))))}
 await p.addScriptTag({path:new URL('path.js',import.meta.url).pathname});
 await p.addScriptTag({path:new URL('people.js',import.meta.url).pathname});
 /* the teams and their crowd are made only when somebody comes near the ground: do so now, all of it */
 await p.evaluate(async teams=>{const X=APP.x;Object.defineProperty(X.grade.uniforms.mb,'value',{get:()=>0,set(){}});/* the page's own streaks off: ours are real */
  APP.SLO.film=()=>{PEOPLE.hold();if(RIG.now)RIG.pose(RIG.now)};RIG.now={p:[0,60,-150],q:LIVE.q,f:60};if(!teams){APP.teams.st=9;return}/* from outside, over Olympic Way, nobody sees into the ground: without the teams it takes less memory */const t=performance.now();while(APP.teams.st<2&&performance.now()-t<40000){APP.step(1e-4);APP.SLO.pump(200);await new Promise(r=>setTimeout(r,0))}console.log('teams',APP.teams.st)},teams);
 return{b,p}}

/* A picture as a PNG file, written here and not in the page. The store and the lines are the same for all pictures */
import zlib from 'zlib';import fs from 'fs';import {execFile} from 'child_process';
const CRC=new Uint32Array(256).map((_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^n>>>1:n>>>1;return n}),crc=b=>{let c=~0;for(const x of b)c=CRC[(c^x)&255]^c>>>8;return~c>>>0};let raw=null;
export async function save(p,w,h,file){const L=w*3+1,STEP=135;if(!raw||raw.length!==L*h)raw=Buffer.alloc(L*h);await p.evaluate(()=>RIG.read());
 for(let y=0;y<h;y+=STEP){const b=Buffer.from(await p.evaluate(([y,n])=>RIG.rows(y,n),[y,STEP]),'base64');for(let j=0,k=0;k<b.length;j++){let o=(y+j)*L;raw[o++]=1;/* each point as its difference to the one on its left */for(let x=0,a=0,c=0,d=0;x<w;x++,k+=4){raw[o++]=b[k]-a;raw[o++]=b[k+1]-c;raw[o++]=b[k+2]-d;a=b[k];c=b[k+1];d=b[k+2]}}}
 const box=(t,d)=>{const o=Buffer.alloc(12+d.length);o.writeUInt32BE(d.length,0);o.write(t,4,'latin1');d.copy(o,8);o.writeUInt32BE(crc(o.subarray(4,8+d.length)),8+d.length);return o},H=Buffer.alloc(13);H.writeUInt32BE(w,0);H.writeUInt32BE(h,4);H[8]=8;H[9]=2;
 fs.writeFileSync(file+'.part',Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),box('IHDR',H),box('IDAT',zlib.deflateSync(raw,{level:3})),box('IEND',Buffer.alloc(0))]));fs.renameSync(file+'.part',file)}
/* What this browser holds, all its processes together, as the Mac itself counts it (top's MEM, the card's memory included), looked at all the time. More than MAX MB, more than CARD MB in the process that drives the card, or less than
   FREE % of the laptop's memory free: over(…) is called and the piece ends there */
export const MEM={now:0,most:0,card:0,free:100,least:100};
export function watch(over,MAX=6500,CARD=4500,FREE=35){let on=true;const run=(c,a)=>new Promise(r=>execFile(c,a,{maxBuffer:1e7},(e,o)=>r(o||'')));const mb=s=>parseFloat(s)*({K:1/1024,M:1,G:1024,B:0}[(s.match(/[KMGB]/)||['M'])[0]]);
 (async()=>{while(on){const P=(await run('ps',['-axo','pid=,ppid=,command='])).trim().split('\n').map(l=>{const m=l.trim().split(/\s+/,2).map(Number);m.push(l.includes('--type=gpu-process'));return m}),mine=new Set([process.pid]),card=new Set(P.filter(q=>q[2]).map(q=>q[0]));for(let k=0;k<6;k++)for(const[a,b]of P)if(mine.has(b))mine.add(a);mine.delete(process.pid);
  const T=(await run('top',['-l','1','-stats','pid,mem'])).split('\n');let s=0,cd=0;const each=[];for(const l of T){const m=l.trim().match(/^(\d+)\s+(\S+)/);if(m&&mine.has(+m[1])){s+=mb(m[2]);if(card.has(+m[1]))cd+=mb(m[2]);each.push(Math.round(mb(m[2])))}}if(process.env.SHOW)console.log('  held',((performance.now())/1000).toFixed(1)+' s',Math.round(s)+' MB, card '+Math.round(cd)+', of',each.sort((a,b)=>b-a).slice(0,4).join(' + '),'| free',MEM.free+'%');const f=(await run('memory_pressure',['-Q'])).match(/(\d+)%/);MEM.free=f?+f[1]:100;MEM.now=s;MEM.cardNow=cd;MEM.n=(MEM.n||0)+1;MEM.most=Math.max(MEM.most,s);MEM.card=Math.max(MEM.card,cd);MEM.least=Math.min(MEM.least,MEM.free);
  if(on&&(s>MAX||cd>CARD||MEM.free<FREE)){on=false;over(Math.round(s)+' MB held, card '+Math.round(cd)+' MB, '+MEM.free+'% of the memory free');return}await new Promise(r=>setTimeout(r,300))}})();return()=>{on=false}}
