/* ---------- phones: the ground as a picture that travels with you ----------
   The ground's own program (03_textures_ground.js) works out every slab, joint, stain and tyre mark anew for each point of every picture, although none of it ever changes. Here that program paints
   into a store instead, once, looking straight down, and what is drawn each frame only reads the store: a few reads in place of some three hundred lines.
   The store has PHONE.floor[2] layers of the same size round the rider, each twice as coarse and twice as wide as the one before: the first is sharp at the wheel, the last covers the whole town. A layer
   is a loop in both directions: moving on, only the strip that comes into it is painted, over the strip that left it. So nothing that is already there ever changes, and a metre ridden costs a few rows.
   Which layer a point reads follows from how much ground the point covers, and from the finest layer that reaches there (one formula for all of them: every layer is the same box, twice as large).
   In the rain the ground mirrors the town and needs its full program: then, and until the store is painted for the first time, everything is as before. */
const FLOOR={on:!!(PHONE&&PHONE.floor),st:{px:0,rects:0,full:0},ok:false,min:0};
if(FLOOR.on){const[N,MM,L]=PHONE.floor,T0=MM/1000,G=64,K=.46,LEAD=.32,mod=a=>((a%N)+N)%N,
 rt=new THREE.WebGLArrayRenderTarget(N,N,L,{depthBuffer:false}),
 F={uFl:{value:rt.texture},uFc:{value:new THREE.Vector4()},uFn:{value:0}},
 R={uR:{value:new THREE.Vector4()},uTx:{value:T0},uFar:{value:6},uHole:{value:0},uDeck:{value:0},uCore:{value:tCore},uBig:{value:tBig}},
 // the painter: the ground's program without light, one point of the store at a time
 paint=new THREE.ShaderMaterial({uniforms:{...U,...R},depthTest:false,depthWrite:false,blending:THREE.NoBlending,
  vertexShader:'uniform vec4 uR;uniform float uTx;varying vec3 vW;void main(){vec2 p=(uR.xy+uv*uR.zw)*uTx;vW=vec3(p.x,0.,p.y);gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:'const float uPv=-1.;const vec4 vK=vec4(0.);uniform float uHole,uTx,uFar;varying vec3 vW;\n'+LMG+GSH+`void main(){vec2 w=vW.xz;
 if(uHole>.5){vec2 cu=vec2((w.x-(${CR[0]}.))/${CR[2]-CR[0]}.,(-w.y-${CR[1]}.)/${CR[3]-CR[1]}.);bool co=cu.x>0.&&cu.x<1.&&cu.y>0.&&cu.y<1.;vec3 hc=co?textureLod(uCls2,cu,0.).rgb:textureLod(uCls,vec2((w.x-(${TR.x0}.))/${GW}.,1.-(w.y+${TR.n0}.)/${GH}.),0.).rgb;if(hc.r>.6&&hc.b>.6&&hc.g<.4){gl_FragColor=vec4(.1,.1,.1,0.);return;}}
 gT=vec2(0.);gJ=0.;/* a little sharper than its own points: reading it softens it again */float fw=uTx*.7;gX=gX2=vec2(fw,0.);gY=gY2=vec2(0.,fw);gFw=vec2(fw);gD=uFar;gL=log2(512.*fw);
 pave(0,w,vec3(1.),vec3(0.,1.,0.));gl_FragColor=vec4(max(gC,0.),.4+.6*clamp(gR,0.,1.));}`}),
 quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),paint),sc=new THREE.Scene(),cm=new THREE.Camera(),
 at=[...Array(L)].map(()=>null);/* this kind of target takes no options for its picture */Object.assign(rt.texture,{colorSpace:THREE.SRGBColorSpace,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,wrapS:THREE.RepeatWrapping,wrapT:THREE.RepeatWrapping,generateMipmaps:false});quad.frustumCulled=false;sc.add(quad);sc.matrixWorldAutoUpdate=false;
 // what is drawn: the same light on the stored colour
 const read=`uniform highp sampler2DArray uFl;uniform vec4 uFc;uniform float uFn;varying vec3 vW;\n`,mat=patch(M(0xffffff,.92,0),'varying vec3 vW;','vW=(modelMatrix*vec4(transformed,1.)).xyz;',read+LMG,{
  color_fragment:`vec4 fs=vec4(0.);{vec2 p=vW.xz,q=p-uFc.xy,dx=dFdx(p),dy=dFdy(p),e2=max(q/(${K}+uFc.zw),-q/(${K}-uFc.zw));float a=dot(dx,dx),b=dot(dy,dy);vec2 mj=a>b?dx:dy;float bg=sqrt(max(a,b))+1e-6,sm=abs(dx.x*dy.y-dx.y*dy.x)/bg,
  /* lp: the finest layer that reaches here, running over into the next one along its rim; lf: the one whose points are as large as this one */ lp=log2(max(max(e2.x,e2.y),1e-3)/${(N*T0).toFixed(4)}),c=max(ceil(lp),uFn),l=max(c+clamp(1.-4.*(c-lp),0.,1.),log2(max(sm,bg*.25)/${T0}));l=min(l,${L-1}.);
  /* four reads along the longer side of the point, their layers a quarter apart: from layer to layer there is no line */ for(int i=0;i<4;i++){float k=float(i)*.25+.125,y=min(floor(l+k),${L-1}.);fs+=texture(uFl,vec3((p+mj*(k-.5))*exp2(-y)*${(1/(N*T0)).toFixed(8)},y));}fs*=.25;}
 if(fs.a<.42)discard;diffuseColor.rgb=fs.rgb;float gvis=texture2D(uVis,gUV(vW.xz)).r;`,
  roughnessmap_fragment:'float roughnessFactor=(fs.a-.4)/.6;',aomap_fragment:VIS,emissivemap_fragment:'if(uNight>0.)totalEmissiveRadiance+=diffuseColor.rgb*lampAt(vW.xz)*uNight*1.05;'});
 mat.userData.k='floor';mat.userData.u=F;
 let own=null,sig=-1,prog=0,fast=0;const was=new THREE.Vector3(1e9,0,0);const fw=new THREE.Vector3(),lead=new THREE.Vector2(),hole=()=>own&&own.find(o=>!o.m.userData.yard).old.userData.u.uHole.value;
 // one box of a layer, in its own points; where it runs over the rim of the loop it goes on at the other side
 const put=(l,x0,y0,w,h)=>{const r=renderer,c=r.autoClear;r.autoClear=false;R.uTx.value=T0*2**l;R.uFar.value=Math.max(3,R.uTx.value*750);for(let y=y0;y<y0+h;){const b=mod(y),hh=Math.min(N-b,y0+h-y);for(let x=x0;x<x0+w;){const a=mod(x),ww=Math.min(N-a,x0+w-x);R.uR.value.set(x,y,ww,hh);rt.viewport.set(a,b,ww,hh);rt.scissor.set(a,b,ww,hh);r.setRenderTarget(rt,l);r.render(sc,cm);FLOOR.st.rects++;FLOOR.st.px+=ww*hh;x+=ww}y+=hh}r.setRenderTarget(null);r.autoClear=c};
 const want=l=>{const e=N*T0*2**l,t=T0*2**l,p=cam.position;return[Math.round((p.x+lead.x*e)/t/G)*G-N/2,Math.round((p.z+lead.y*e)/t/G)*G-N/2]};
 FLOOR.look=dt=>{if(!own&&(!window.READY||SLO.on))return;
  if(!own){own=scene.children.filter(o=>o.isMesh&&o.userData.x==='ground').map(m=>({m,old:m.material}));if(!own.length){own=null;return}
   /* a program belongs to the kind of target it draws into */const r=renderer,o=r.getRenderTarget();r.setRenderTarget(rt,0);r.compile(sc,cm);r.setRenderTarget(gRT);{const q=new THREE.Mesh(own[0].m.geometry,mat);q.receiveShadow=true;r.compile(q,cam,scene)};r.setRenderTarget(o)}
  if(!prog){if(![paint,mat].every(m=>renderer.properties.get(m).currentProgram?.isReady()))return;prog=1}
  // painted anew when what it is painted from has changed
  const v=U.uCls.value.version+U.uCls2.value.version+tCore.version+tBig.version+hole()*1e6;if(v!==sig){sig=v;R.uHole.value=hole();at.fill(null)}
  const wet=U.uWet.value>0;if(!wet){
   cam.getWorldDirection(fw);const q=Math.hypot(fw.x,fw.z)||1,k=1-Math.exp(-dt*3);lead.x+=(fw.x/q*LEAD-lead.x)*k;lead.y+=(fw.z/q*LEAD-lead.y)*k;
   // from high up the finest layers would not be read: they are left out
   const h=Math.max(1,cam.position.y-groundAt(cam.position.x,-cam.position.z,cam.position.y)),far=clamp(Math.floor(Math.log2(h*.0007/T0)),0,L-3),v=dt>0?Math.hypot(cam.position.x-was.x,cam.position.z-was.z)/dt:0;was.copy(cam.position);
   /* nor at speed: the finest layer would be painted all the time, and nobody sees single grains rush by. It goes and comes gradually */fast=clamp(fast+(v>7.5?1:v<6?-1:0)*dt*1.5,0,1);const low=Math.max(far,fast===1?1:0);let room=N*N/2;
   for(let l=L-1;l>=low;l--){const[x,y]=want(l),a=at[l];if(a&&!a.todo){const dx=x-a.x,dy=y-a.y;if(!dx&&!dy)continue;if(Math.abs(dx)<N*.6&&Math.abs(dy)<N*.6){if(dx)put(l,dx>0?a.x+N:x,y,Math.abs(dx),N);if(dy)put(l,dx>0?x:x+(-dx),dy>0?a.y+N:y,N-Math.abs(dx),Math.abs(dy));a.x=x;a.y=y;room-=(Math.abs(dx)+Math.abs(dy))*N;continue}}
    // empty, or far away from where it was: painted whole, a piece a frame, the coarse ones first
    if(!a||a.x!==x&&Math.abs(x-a.x)>N*.3||Math.abs(y-a.y)>N*.3)at[l]={x,y,todo:N};const b=at[l];while(b.todo&&room>0){const r=Math.min(b.todo,N/4);put(l,b.x,b.y+N-b.todo,N,r);b.todo-=r;room-=r*N}if(b.todo)break;FLOOR.st.full++}
   for(let l=0;l<low;l++)at[l]=null;let m=L;while(m>0&&at[m-1]&&!at[m-1].todo)m--;FLOOR.min=m;const f=Math.max(m,m<2?fast:0);
   /* it takes over only when the finest layer is there; one that comes later melts in */F.uFn.value=FLOOR.ok?Math.max(F.uFn.value-dt*4,f):f;FLOOR.ok=m<=low||FLOOR.ok&&m<=low+2;F.uFc.value.set(cam.position.x,cam.position.z,lead.x,lead.y)}
  const use=!wet&&FLOOR.ok;for(const o of own){const n=use?mat:o.old;if(o.m.material!==n)o.m.material=n}};
 renderer.domElement.addEventListener('webglcontextrestored',()=>{sig=-1})}
