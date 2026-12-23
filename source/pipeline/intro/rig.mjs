/* Offline camera rig for the opening film: opens the page with everything built, stops its own clock, and draws one frame at a time.
   Each frame is the average (in linear light) of several draws with the camera at slightly different moments (motion blur) and a fraction of a pixel apart (smooth edges). */
import {createRequire} from 'module';const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
export const SHAPE={wide:{css:[1440,810]},tall:{css:[390,844]}};
export async function open(dir,{css,out,q='full'}){
 const b=await chromium.launch({args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist']}),p=await b.newPage({viewport:{width:css[0],height:css[1]},deviceScaleFactor:out[0]/css[0]});
 p.on('pageerror',e=>console.log('PAGE ERROR',e.message));p.on('console',m=>{if(m.type()==='error'||/^teams|^people/.test(m.text()))console.log('CONSOLE',m.text().slice(0,300))});
 await p.addInitScript(()=>{let s=4711;Math.random=()=>(s=(s*48271)%2147483647)/2147483647});// the same town every time, so that a film can be made in pieces
 await p.addInitScript(()=>{const r=requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>window.HALT?0:r(f);let P;Object.defineProperty(window,'PLAY',{get:()=>P,set(v){P=v;window.HALT=true}})});// the ride has begun: its picture stands still from here
 await p.goto('file://'+dir+'/index.html?'+q);await p.waitForFunction(()=>window.READY,null,{timeout:70000});
 await p.evaluate(([w,h])=>{
  const X=APP.x,R=X.renderer,cv=R.domElement,cam=X.cam;document.querySelectorAll('body>*').forEach(e=>{if(e!==cv)e.style.visibility='hidden'});
  /* exact picture size */const setRes=()=>{R.setPixelRatio(w/innerWidth);APP.size();X.grade.uniforms.res.value.set(w,h);X.dof.uniforms.res.value.set(w,h)};setRes();
  const ac=document.createElement('canvas');ac.width=w;ac.height=h;const g=ac.getContext('webgl2',{preserveDrawingBuffer:true,antialias:false});g.getExtension('EXT_color_buffer_float');g.getExtension('EXT_float_blend');
  const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw g.getShaderInfoLog(o);return o},pr=f=>{const o=g.createProgram();g.attachShader(o,sh(g.VERTEX_SHADER,'#version 300 es\nout vec2 v;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=p;gl_Position=vec4(p*2.-1.,0.,1.);}'));g.attachShader(o,sh(g.FRAGMENT_SHADER,'#version 300 es\nprecision highp float;in vec2 v;out vec4 o;uniform sampler2D t;uniform float k;'+f));g.linkProgram(o);return o};
  const A=pr('void main(){o=vec4(pow(texture(t,v).rgb,vec3(2.2))*k,1.);}'),B=pr('float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}void main(){o=vec4(pow(max(texelFetch(t,ivec2(gl_FragCoord.xy),0).rgb,0.),vec3(1./2.2))+(h(gl_FragCoord.xy)-.5)/255.,1.);}');
  const tx=g.createTexture();g.bindTexture(g.TEXTURE_2D,tx);for(const[k,v]of[[g.TEXTURE_MIN_FILTER,g.NEAREST],[g.TEXTURE_MAG_FILTER,g.NEAREST],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v);
  const at=g.createTexture();g.bindTexture(g.TEXTURE_2D,at);g.texStorage2D(g.TEXTURE_2D,1,g.RGBA32F,w,h);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.NEAREST);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.NEAREST);const fb=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,at,0);
  g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,true);g.viewport(0,0,w,h);
  const hal=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=i/b|0}return r};
  window.RIG={w,h,setRes,ac,
   // c: {p:[x,y,z] three.js place, q:[..] direction, f: field of view}
   pose(c){cam.position.set(...c.p);cam.quaternion.set(...c.q);cam.fov=c.f;cam.updateProjectionMatrix();cam.updateMatrixWorld(true)},
   // back to the first moment of the film: two seconds of warming up, then the clock runs into the live page's own
   async start(C,runs=3){window.C=C;const WU=2,run=async(sim)=>{APP.T(LIVE.T-C.end-WU-APP.dbg().T);RIG.now=C(0);for(let i=0;i<WU*60;i++)APP.step(1/60);if(sim)for(let i=1;i<=Math.round(C.end*60);i++){RIG.now=C(i/60);APP.step(1/60)}};await PEOPLE.fit(C.end+WU,()=>run(true),runs);await run(false);RIG.frame([C(0)],0)},
   // the average of the average of the draws for the moments in L
   frame(L,jit=1){g.bindFramebuffer(g.FRAMEBUFFER,fb);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);
    L.forEach((c,i)=>{this.pose(c);const P=cam.projectionMatrix.elements;if(jit){P[8]+=(hal(i+1,2)-.5)*2*jit/w;P[9]+=(hal(i+1,3)-.5)*2*jit/h;cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()}APP.render();
     g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,tx);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,g.RGBA,g.UNSIGNED_BYTE,cv);g.bindFramebuffer(g.FRAMEBUFFER,fb);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);g.useProgram(A);g.uniform1f(g.getUniformLocation(A,'k'),1/L.length);g.drawArrays(g.TRIANGLES,0,3)});
    g.disable(g.BLEND);g.bindFramebuffer(g.FRAMEBUFFER,null);g.bindTexture(g.TEXTURE_2D,at);g.useProgram(B);g.drawArrays(g.TRIANGLES,0,3)},
   // how near is the nearest thing in the picture just drawn, and where: [metres, across, up]
   near(){if(!this.nq){const SM=X.grade.material.constructor,Qd=(X.grade.fsQuad||X.grade._fsQuad).constructor,RT=X.bloom.meter[0].constructor;this.nq=new Qd(new SM({uniforms:{z:X.grade.uniforms.tZ},depthTest:false,depthWrite:false,toneMapped:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;uniform sampler2D z;void main(){float m=1.;for(int i=0;i<12;i++)for(int j=0;j<12;j++)m=min(m,texture2D(z,v+(vec2(i,j)/12.-.46)/vec2(96.,54.)).r);float d=.12/(1.-m+1e-7);d=clamp(d,0.,255.);gl_FragColor=vec4(floor(d)/255.,fract(d),0.,1.);}'}));this.nt=new RT(96,54)}
    R.setRenderTarget(this.nt);this.nq.render(R);const b=new Uint8Array(96*54*4);R.readRenderTargetPixels(this.nt,0,0,96,54,b);R.setRenderTarget(null);let m=1e9,k=0;for(let i=0;i<96*54;i++){const d=b[i*4]+b[i*4+1]/255;if(d<m){m=d;k=i}}return[+m.toFixed(1),+((k%96)/96).toFixed(2),+((k/96|0)/54).toFixed(2)]},
   async png(type='image/png',q){const b=await new Promise(r=>ac.toBlob(r,type,q));const u=new Uint8Array(await b.arrayBuffer());let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)}};
  /* the camera where the ride begins, as the page itself left it */
  window.LIVE={p:cam.position.toArray(),q:cam.quaternion.toArray(),f:cam.fov,T:APP.dbg().T};
 },out);
 await p.addScriptTag({path:new URL('path.js',import.meta.url).pathname});
 await p.addScriptTag({path:new URL('people.js',import.meta.url).pathname});
 /* the teams and their crowd are made only when somebody comes near the ground: do so now, all of it */
 await p.evaluate(async()=>{const X=APP.x;Object.defineProperty(X.grade.uniforms.mb,'value',{get:()=>0,set(){}});/* the page's own streaks off: ours are real */
  APP.SLO.film=()=>RIG.now&&RIG.pose(RIG.now);RIG.now={p:[0,60,-150],q:LIVE.q,f:60};const t=performance.now();while(APP.teams.st<2&&performance.now()-t<40000){APP.step(1e-4);APP.SLO.pump(200);await new Promise(r=>setTimeout(r,0))}console.log('teams',APP.teams.st)});
 return{b,p}}
