/* ---------- phones: the ground as a picture that travels with you ----------
   The ground's own program (03_textures_ground.js) works out every slab, joint, stain and tyre mark anew for each point of every picture, although none of it ever changes. Here that program paints
   into a store instead, once, looking straight down, and what is drawn each frame only reads the store: a few reads in place of some three hundred lines.
   The store has PHONE.floor[2] layers of the same size round the rider, each twice as coarse and twice as wide as the one before: the first is sharp at the wheel, the last covers the whole town. A layer
   is a loop in both directions: moving on, only the strip that comes into it is painted, over the strip that left it. So nothing that is already there ever changes, and a metre ridden costs a few rows.
   Which layer a point reads follows from how much ground the point covers, and from the finest layer that reaches there (one formula for all of them: every layer is the same box, twice as large).
   The eye sees brightness finely and colour coarsely. So brightness is kept at full size, one byte a point, and colour, roughness and holes in a second store of a quarter of the points each way:
   13 MB together instead of 40, and nobody can tell.
   In the rain the ground mirrors the town and needs its full program: then, and until the store is painted for the first time, everything is as before. */
/* Computers have it as well, with finer and more points: on a fine screen the ground alone took 4 of 27 ms */
 // The full paving shader is already available in the first frame.
 // CPU rasterisers can spend over a minute compiling the second copy
 // for an array target. The browser can lose its GL context before it
 // draws one pixel. Keep the full material for those devices.
const FLOOR={on:(!SOFTWARE||Q.has('floor'))&&(PHONE?!!PHONE.floor:!Q.has('nofloor')),st:{px:0,rects:0,full:0},ok:false,min:0};
if(FLOOR.on){const[N,MM,L]=PHONE?PHONE.floor:ECO?[1024,3,10]:[2048,2,11],T0=MM/1000,G=64,K=.46,LEAD=.32,
 Q4=4,rl=new THREE.WebGLArrayRenderTarget(N,N,L,{depthBuffer:false}),rc=new THREE.WebGLArrayRenderTarget(N/Q4,N/Q4,L,{depthBuffer:false}),
 F={uFl:{value:rl.texture},uFr:{value:rc.texture},uFc:{value:new THREE.Vector4()},uFn:{value:0}},
 R={uR:{value:new THREE.Vector4()},uTx:{value:T0},uFar:{value:6},uHole:{value:0},uDeck:{value:0},uPart:{value:0},uCore:{value:tCore},uBig:{value:tBig}},
 // the painter: the ground's program without light, one point of the store at a time
 paint=new THREE.ShaderMaterial({uniforms:{...U,...R},depthTest:false,depthWrite:false,blending:THREE.NoBlending,
  vertexShader:'uniform vec4 uR;uniform float uTx;varying vec3 vW;void main(){vec2 p=(uR.xy+uv*uR.zw)*uTx;vW=vec3(p.x,0.,p.y);gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:'const float uPv=-1.;const vec4 vK=vec4(0.);uniform float uHole,uTx,uFar,uPart;varying vec3 vW;\n'+LMG+GSH+`void main(){vec2 w=vW.xz;
 if(uHole>.5){vec2 cu=vec2((w.x-(${CR[0]}.))/${CR[2]-CR[0]}.,(-w.y-${CR[1]}.)/${CR[3]-CR[1]}.);bool co=cu.x>0.&&cu.x<1.&&cu.y>0.&&cu.y<1.;vec3 hc=co?textureLod(uCls2,cu,0.).rgb:textureLod(uCls,vec2((w.x-(${TR.x0}.))/${GW}.,1.-(w.y+${TR.n0}.)/${GH}.),0.).rgb;if(hc.r>.6&&hc.b>.6&&hc.g<.4){gl_FragColor=uPart>.5?vec4(.33,.33,.33,0.):vec4(.3);return;}}
 gT=vec2(0.);gJ=0.;${/* a little sharper than its own points, for reading it softens it again: more so near the wheel, where a point of the store is larger than one of the screen and nothing can crawl */''}float fw=uTx*(uTx<.01?.5:.8);gX=gX2=vec2(fw,0.);gY=gY2=vec2(0.,fw);gFw=vec2(fw);gD=uFar;gL=log2(512.*fw);
 pave(0,w,vec3(1.),vec3(0.,1.,0.));vec3 c=max(gC,1e-4);float s=c.r+c.g+c.b;gl_FragColor=uPart>.5?vec4(c/s,.4+.6*clamp(gR,0.,1.)):vec4(sqrt(min(s*.3333,1.)));}`}),
 quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),paint),sc=new THREE.Scene(),cm=new THREE.Camera(),
 at=[...Array(L)].map(()=>null);/* this kind of target takes no options for its picture */rl.texture.format=THREE.RedFormat;for(const t of[rl,rc])Object.assign(t.texture,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,wrapS:THREE.RepeatWrapping,wrapT:THREE.RepeatWrapping,generateMipmaps:false});quad.frustumCulled=false;sc.add(quad);sc.matrixWorldAutoUpdate=false;
 // what is drawn: the same light on the stored colour
 const read=`uniform highp sampler2DArray uFl,uFr;uniform vec4 uFc;uniform float uFn;varying vec3 vW;\n`,mat=patch(M(0xffffff,.92,0),'varying vec3 vW;','vW=(modelMatrix*vec4(transformed,1.)).xyz;',read+LMG,{
  color_fragment:`vec4 fs=vec4(0.);{float m=0.;vec2 p=vW.xz,q=p-uFc.xy,dx=dFdx(p),dy=dFdy(p),e2=max(q/(${K}+uFc.zw),-q/(${K}-uFc.zw));float a=dot(dx,dx),b=dot(dy,dy);vec2 mj=a>b?dx:dy;float bg=sqrt(max(a,b))+1e-6,sm=abs(dx.x*dy.y-dx.y*dy.x)/bg,
  ${/* lp: the finest layer that reaches here, running over into the next one along its rim; lf: the one whose points are as large as this one */''} lp=log2(max(max(e2.x,e2.y),1e-3)/${(N*T0).toFixed(4)}),c=max(ceil(lp),uFn),l=max(c+clamp(1.-4.*(c-lp),0.,1.),log2(max(sm,bg*.25)/${T0})+.4${/* finer than this, distant joints crawl */''});l=min(l,${L-1}.);
  ${/* four reads along the longer side of the point, their layers a quarter apart: from layer to layer there is no line */''} for(int i=0;i<4;i++){float k=float(i)*.25+.125,y=min(floor(l+k),${L-1}.);float b=texture(uFl,vec3((p+mj*(k-.5))*exp2(-y)*${(1/(N*T0)).toFixed(8)},y)).r;m+=b*b;}
  for(int i=0;i<2;i++){float k=float(i)*.5+.25,y=min(floor(l+k),${L-1}.);fs+=texture(uFr,vec3((p+mj*(k-.5))*exp2(-y)*${(1/(N*T0)).toFixed(8)},y));}fs*=.5;fs.rgb*=m*.75;}
 if(fs.a<.42)discard;diffuseColor.rgb=fs.rgb;float gvis=skyAt(vW,0.);`,
  roughnessmap_fragment:'float roughnessFactor=(fs.a-.4)/.6;',aomap_fragment:VIS+(PHONE?GREYSHINE('reflectedLight.indirectSpecular'):''),emissivemap_fragment:'if(uNight>0.)totalEmissiveRadiance+=diffuseColor.rgb*lampAt(vW.xz)*uNight*1.05;'});
 mat.userData.k='floor';mat.userData.u=F;
 let own=null,sig=-1,prog=0,fast=0;const was=new THREE.Vector3(1e9,0,0);const fw=new THREE.Vector3(),lead=new THREE.Vector2(),hole=()=>own&&own.find(o=>!o.m.userData.yard).old.userData.u.uHole.value;
 // one box of a layer, in its own points; where it runs over the rim of the loop it goes on at the other side
 const lay_=(rt,l,x0,y0,w,h,N)=>{for(let y=y0;y<y0+h;){const b=((y%N)+N)%N,hh=Math.min(N-b,y0+h-y);for(let x=x0;x<x0+w;){const a=((x%N)+N)%N,ww=Math.min(N-a,x0+w-x);R.uR.value.set(x,y,ww,hh);rt.viewport.set(a,b,ww,hh);rt.scissor.set(a,b,ww,hh);renderer.setRenderTarget(rt,l);renderer.render(sc,cm);FLOOR.st.rects++;FLOOR.st.px+=ww*hh;x+=ww}y+=hh}},
  put=(l,x,y,w,h)=>{const r=renderer,c=r.autoClear,t=T0*2**l;r.autoClear=false;R.uFar.value=Math.max(3,t*750);R.uPart.value=0;R.uTx.value=t;lay_(rl,l,x,y,w,h,N);R.uPart.value=1;R.uTx.value=t*Q4;lay_(rc,l,x/Q4,y/Q4,w/Q4,h/Q4,N/Q4);r.setRenderTarget(null);r.autoClear=c};
 Object.assign(FLOOR,{at,T0,N,K,lead});/* for the tests */
 const make=()=>{const r=renderer,o=r.getRenderTarget();/* a program belongs to the kind of target it draws into */r.setRenderTarget(rl,0);r.compile(sc,cm);r.setRenderTarget(gRT);const q=new THREE.Mesh(own_()[0].geometry,mat);q.receiveShadow=true;r.compile(q,cam,scene.environment?scene:PRE.s/* the stand-in of 01b: without a sky it would be another program */);r.setRenderTarget(o);FLOOR.made=q},
  own_=()=>scene.children.filter(o=>o.isMesh&&o.userData.x==='ground'),there=()=>[paint,mat].every(m=>renderer.properties.get(m).currentProgram?.isReady());
 /* The painter's first draw keeps the card for 200 ms, and once more 120 for the second store, which is another kind of target. Left to the first picture after the town was done, that was one stop of a third of
    a second under the thumb. So both are made and drawn once, one point each, while the film is still in front. Whoever rides already sees the same ground, it only costs the card more: for them it waits until they stand, or 20 s */
 FLOOR.first=async()=>{if(!own_().length)return;/* not among the programs the ride waits for: that would put it off */while(!window.PLAY)await frames(1);const t0=performance.now(),may=()=>HOLD.on||SLO.win||SLO.rested()||performance.now()-t0>2e4&&SLO.may();make();while(!there())await frames(1);for(const k of[0,1]){while(!may())await frames(1);SLO.wt=performance.now();const r=renderer,c=r.autoClear;r.autoClear=false;R.uFar.value=3;R.uPart.value=k;R.uTx.value=T0;lay_(k?rc:rl,0,0,0,1,1,k?N/Q4:N);r.setRenderTarget(null);r.autoClear=c;await frames(2)}
  PRE.want(FLOOR.made,mat,renderer.properties.get(mat).currentProgram);/* it stands in the common queue; only when nobody works on that any more is it drawn from here */while(PRE.todo.some(e=>e.m===mat)){if(!SLO.on&&PRE.passed()&&may())PRE.draw(1);await frames(1)}prog=1};
 FLOOR.look=dt=>{if(!own&&(!window.READY||SLO.on))return;
  if(!own){own=own_().map(m=>({m,old:m.material}));if(!own.length){own=null;return}if(!FLOOR.made)make()}
  if(!prog){if(FLOOR.busy||!there())return;prog=1}
  // painted anew when what it is painted from has changed
  const v=U.uCls.value.version+U.uCls2.value.version+tCore.version+tBig.version+hole()*1e6;if(v!==sig){sig=v;R.uHole.value=hole();at.fill(null)}
  const wet=U.uWet.value>0||!PHONE&&U.uSK.value.w>.5&&U.uNight.value<.5/* computers: worn stone mirrors a grey sky too, and only the full program does that */;if(!wet){
   cam.getWorldDirection(fw);const q=Math.hypot(fw.x,fw.z)||1,k=1-Math.exp(-dt*3);lead.x+=(fw.x/q*LEAD-lead.x)*k;lead.y+=(fw.z/q*LEAD-lead.y)*k;
   // from high up the finest layers would not be read: they are left out
   const h=Math.max(1,cam.position.y-groundAt(cam.position.x,-cam.position.z,cam.position.y)),far=clamp(Math.floor(Math.log2(h*.0007/T0)),0,L-3),v=dt>0?Math.hypot(cam.position.x-was.x,cam.position.z-was.z)/dt:0;was.copy(cam.position);
   /* nor faster than any bike goes (the drone, a film): the finest layer would be painted all the time. It goes and comes gradually */fast=clamp(fast+(v>16?1:v<14?-1:0)*dt*1.5,0,1);const low=Math.max(far,fast===1?1:0);let room=PHONE?N*N/2:N*N/8/* the store of a computer has four times the points: painted in small pieces, or the first seconds stop */;
   for(let l=L-1;l>=low;l--){const e=N*T0*2**l,t=T0*2**l,p=cam.position,x=Math.round((p.x+lead.x*e)/t/G)*G-N/2,y=Math.round((p.z+lead.y*e)/t/G)*G-N/2;let a=at[l];
    // empty, or far away from where it was: painted whole, a piece a frame, the coarse ones first
    if(!a||Math.abs(x-a.x)>N*.4||Math.abs(y-a.y)>N*.4)a=at[l]={x,y,todo:N};while(a.todo&&room>0){const r=Math.min(a.todo,PHONE?N/4:N/16);put(l,a.x,a.y+N-a.todo,N,r);a.todo-=r;room-=r*N;if(!a.todo)FLOOR.st.full++}if(a.todo)break;
    {const dx=x-a.x,dy=y-a.y;if(!dx&&!dy)continue;if(dx)put(l,dx>0?a.x+N:x,y,Math.abs(dx),N);if(dy)put(l,dx>0?x:x+(-dx),dy>0?a.y+N:y,N-Math.abs(dx),Math.abs(dy));a.x=x;a.y=y;room-=(Math.abs(dx)+Math.abs(dy))*N}}
   for(let l=0;l<low;l++)at[l]=null;let m=L;while(m>0&&at[m-1]&&!at[m-1].todo)m--;FLOOR.min=m;const f=Math.max(m,m<2?fast:0);
   /* it takes over only when the finest layer is there; one that comes later melts in */F.uFn.value=FLOOR.ok?Math.max(F.uFn.value-dt*4,f):f;FLOOR.ok=m<=low||FLOOR.ok&&m<=low+2;F.uFc.value.set(cam.position.x,cam.position.z,lead.x,lead.y)}
  const use=!wet&&FLOOR.ok;for(const o of own){const n=use?mat:o.old;if(o.m.material!==n)o.m.material=n}};
 renderer.domElement.addEventListener('webglcontextrestored',()=>{sig=-1});
 /* as soon as the town can be ridden, before everything else that is still to come: nothing else keeps the card as long */if(!SLO.full){FLOOR.busy=true;FLOOR.first().catch(e=>console.error('floor',e)).finally(()=>{FLOOR.busy=false})}}
