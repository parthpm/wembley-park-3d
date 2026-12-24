/* ---------- phones: what glass mirrors, as one round picture ----------
   Every point of every window used to walk through the height map by itself, twenty steps, to find what it mirrors, and neighbours all found the same. Here that walk is made once for every direction,
   from where you are, into a picture of all directions (PHONE.mirror: width, height, strips). A window looks up the point its own ray would reach a good way off:
   so the picture still slides over the glass as you ride by. Two pictures take turns: one shows while the other is painted, a strip a frame,
   and then they melt into each other. Standing still, with a still sky, nothing is painted at all. */
/* in the shader: walk() is the walk the windows made (04_facade_shader.js), in finer steps, since it is made only once; from under a crown or a bridge it looks past it. main() takes four looks a point, or roofs against the sky are little stairs */
const MIRR={on:!!(PHONE&&PHONE.mirror),st:{strips:0,full:0}};
if(MIRR.on){const[W_,H_,S]=PHONE.mirror,/* both in one, side by side: the ground's program has a single place left for a picture (an iPhone allows 16) */rt=new THREE.WebGLRenderTarget(W_*2,H_,{type:THREE.HalfFloatType,depthBuffer:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter}),
 C2=[new THREE.Vector4(0,0,0,-1),new THREE.Vector4(0,0,0,-1)],R={uO:{value:new V3()},uB:{value:new THREE.Vector2()}},
 m=new THREE.ShaderMaterial({uniforms:{...U,...R},depthTest:false,depthWrite:false,blending:THREE.NoBlending,vertexShader:'uniform vec2 uB;varying vec2 v;void main(){v=vec2(uB.x+uv.x*uB.y,uv.y);gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:'varying vec2 v;uniform vec3 uO;'+LMGF+`
vec4 walk(vec3 p,vec3 d,vec3 sk){${STREET};float t=2.,st=1.,k=1.,tp=0.;bool under=true; for(int i=0;i<44;i++){vec3 q=p+d*t;if(q.y>140.&&d.y>0.)break;float cl=q.y-hAt(q.xz);if(under){if(cl<0.&&t<40.){tp=t;t+=st;st*=1.1;continue;}under=false;}
  if(cl<0.){float a=tp,b=t;for(int j=0;j<6;j++){float m=(a+b)*.5;vec3 r=p+d*m;if(hAt(r.xz)>r.y)b=m;else a=m;}q=p+d*b;
   vec2 g=vec2(hAt(q.xz+vec2(3.,0.))-hAt(q.xz-vec2(3.,0.)),hAt(q.xz+vec2(0.,3.))-hAt(q.xz-vec2(0.,3.)));float wl=smoothstep(3.,9.,length(g));vec3 n=normalize(vec3(-g.x,.001+6.*(1.-wl),-g.y));vec2 o=n.xz*2.;vec3 c=(textureLod(uHC,gUV(q.xz-o),0.).rgb+textureLod(uHC,gUV(q.xz-o*1.8+o.yx),0.).rgb+textureLod(uHC,gUV(q.xz-o*1.8-o.yx),0.).rgb)/3.;c*=c;
   vec3 l=c*(uSunC*max(dot(n,uSunD),0.)*.31831+uAmb*.8);float fl=smoothstep(.16,.30,abs(fract(q.y/3.1)-.5));l*=1.-.34*wl*(1.-fl)*smoothstep(160.,40.,b);l+=wl*(1.-fl)*uNight*vec3(1.,.68,.38)*.035;return vec4(mix(mix(S,mix(l,uFog,1.-exp(-b*.0012)),smoothstep(40.,110.,b)),S,smoothstep(.16,.0,k)),b);}
  k=min(k,cl/t+cl*.02);tp=t;t+=st;st*=1.1;}
 return vec4(mix(sk,S,.93*smoothstep(.16,.0,k)),900.);}
void main(){vec4 z=vec4(0.);for(int i=0;i<4;i++){vec2 o=(v-.5+(vec2(i&1,i>>1)-.5)*.5/${W_}.)/.498;float y=1.-abs(o.x)-abs(o.y);if(y<0.)o=(1.-abs(o.yx))*vec2(o.x<0.?-1.:1.,o.y<0.?-1.:1.);vec3 d=normalize(vec3(o.x,y,o.y)),sk=skyWhite(skyCol(d));vec4 c=uRefl>.5?walk(uO,d,sk):vec4(mix(sk,uAmb*.35+uSunC*.03,smoothstep(.22,.0,d.y)*.7),900.);z+=vec4(min(c.rgb,vec3(60.)),c.w);}gl_FragColor=z*.25;}`}),
 q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m),sc=new THREE.Scene(),cm=new THREE.Camera();q.frustumCulled=false;sc.add(q);sc.matrixWorldAutoUpdate=false;
 let now=0,k=1,strip=-1,asked=false,sig='',t=0;const sees=p=>bldTop(p.x,-p.z)<p.y-.5;
 MIRR.look=dt=>{const r=renderer,p=cam.position;if(!asked){asked=true;const o=r.getRenderTarget();r.setRenderTarget(rt);r.compile(sc,cm);r.setRenderTarget(o)}
  if(!r.properties.get(m).currentProgram?.isReady()&&C2[now].w<0)return;t+=dt;
  if(k<1)k=Math.min(1,k+dt*4);const c=C2[now],far=Math.hypot(p.x-c.x,p.y-c.y,p.z-c.z);
  if(k===1&&strip<0){const g=[wx,U.uNight.value.toFixed(2),U.uSunD.value.x.toFixed(2),U.uRefl.value,U.uH.value?.version].join();if((c.w<0||far>1.2||g!==sig||t>3&&uMove(c))&&sees(p)){sig=g;t=0;strip=0;C2[1-now].set(p.x,p.y,p.z,1);R.uO.value.copy(p)}}
  if(strip>=0){/* the first one at once, and after a jump: there is nothing to show meanwhile */const all=c.w<0||far>25,n=all?S-strip:1,w=W_/S,a=r.autoClear;r.autoClear=false;R.uB.value.set(strip/S,n/S);rt.viewport.set((1-now)*W_+strip*w,0,n*w,H_);m.uniformsNeedUpdate=true;r.setRenderTarget(rt);r.render(sc,cm);r.setRenderTarget(null);r.autoClear=a;strip+=n;MIRR.st.strips+=n;
   if(strip>=S){strip=-1;now=1-now;k=all?1:0;MIRR.st.full++}}
  const n=C2[now],o=C2[1-now],ok=n.w>0&&Math.hypot(p.x-n.x,p.z-n.z)<80,two=k<1&&o.w>0;U.uPa.value=rt.texture;U.uPd.value.copy(n);U.uPd.value.w=ok?now:-1;U.uPc.value.copy(two?o:n);U.uPc.value.w=two?k:1};
 const sk=new THREE.Vector4();function uMove(){if(sk.distanceTo?.(U.uSK.value)<.002)return false;const d=Math.abs(sk.x-U.uSK.value.x)+Math.abs(sk.y-U.uSK.value.y)+Math.abs(sk.z-U.uSK.value.z);if(d<.002)return false;sk.copy(U.uSK.value);return true}
 renderer.domElement.addEventListener('webglcontextrestored',()=>{C2[0].w=C2[1].w=-1;k=1;strip=-1})}
