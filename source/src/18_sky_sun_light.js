/* ---------- sky, sun, light ---------- */
await TEXP;
/* One clockwise triangle for the whole sky, submitted after the opaque
   geometry. Reconstruct the world direction with the camera projection,
   including asymmetric frusta. A world-space sphere could be simplified
   as a distant object near the origin even though it filled the view.
   At Bridge Road that left holes between its triangles. */
const skyScreen=new THREE.BufferGeometry();
skyScreen.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,-1,3,0,3,-1,0],3));
const skyVertex=`varying vec3 vD;
void main(){
 vec2 focal=vec2(projectionMatrix[0].x,projectionMatrix[1].y);
 vec2 xy=(position.xy+projectionMatrix[2].xy)/focal;
 vD=vec3(xy,-1.)*mat3(viewMatrix);
 gl_Position=vec4(position.xy,1.,1.);
}`;
const U_HR={value:12},sunT={value:new THREE.Vector4(0,1,0,0)};const envGround={value:new C(.2,.2,.2)},cityGlow={value:new C(0,0,0)};
// The distant sky and the lighting probe read the same live textures.
// Material.clone would copy every entry, dropping any texture
// backed by a render target. Share the uniforms from the outset.
const skyOptions={side:THREE.BackSide,depthWrite:false,fog:false,toneMapped:false,uniforms:{...U,uGr:envGround,uCg:cityGlow,uGl:{value:GL.glow},uSz:sunT,uHr:U_HR},vertexShader:skyVertex,
fragmentShader:'const float SV=1.;/* 1: the sky one sees; 0: the one that lights the town, which stays the photograph */varying vec3 vD;uniform vec4 uGl,uSz;uniform float uHr;'+LMG+`
/* Fine strata under the photographic sky at dusk. */
float vq(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x),mix(h21(i+vec2(0.,1.)),h21(i+vec2(1.,1.)),f.x),f.y);}
float fb(vec2 p){return .5*vq(p)+.25*vq(p*2.03+17.)+.125*vq(p*4.1209+51.51);}
/* Keep the edges and silver linings from the HDR photographs. A slow
   shear at different heights carries them across the street. It dies off
   around the solar disk, where any displacement would make a second sun.
   The same field lights the buildings and is reflected in their glazing. */
vec3 drift(vec3 d){
 float h=max(d.y,0.);
 float k=smoothstep(.00,.16,h)*(1.-smoothstep(.82,.995,dot(d,uSunD)));
 vec2 w=vec2(sin(.017*uTime+.7*h),sin(.011*uTime-2.9*h));
 return normalize(d+vec3(.043*w.x,0.,.026*w.y)*k*(.42+.58*h));
}
void main(){
 float dk=0.;
 vec3 d=normalize(vD);
 float fair=(1.-uSK.w)*smoothstep(.44,.60,uSunD.y)*(1.-smoothstep(0.,.1,uNight));
 vec3 c=skyCol(drift(d));
 {float al=dot(uAmb,vec3(.3,.55,.15)),l=dot(c,vec3(.3,.55,.15))/al;c*=1./(1.+max(l-mix(1.3,2.3,smoothstep(.2,.7,uSunD.y)),0.)*.5);c*=1.+.45*smoothstep(.95,2.3,l)*(1.-uSK.w)*smoothstep(.30,.62,uSunD.y);/* sunlit heads of cloud are brighter than anything on the ground */float lo=(1.-smoothstep(.36,.62,uSz.y))*(1.-uSz.w)*(1.-uSK.w)*(1.-uNight*.6),r=dot(c,vec3(.3,.55,.15))/al,mu=max(dot(d,uSunD),0.),h=max(d.y,0.);c*=mix(1.,(.55+.62*r)/(1.+.34*r*r*.6),lo*.8);float w=exp(-h*4.2)*(.30+.70*mu*mu);c*=mix(vec3(1.),vec3(1.14,.84,.55),lo*w);c*=mix(vec3(1.),vec3(.80,.90,1.04),lo*(1.-exp(-h*2.2))*(1.-mu*mu*.6));c+=uSunC*lo*(pow(mu,14.)*.040+pow(mu,4.)*.012)*mix(vec3(1.,.60,.55),vec3(1.,.86,.66),smoothstep(.06,.22,uSz.y));
  mu*=mu;c.g=mix(c.g,min(c.g,c.r*.84),lo*mu*mu*smoothstep(1.,1.35,c.r/(c.b+1e-4)));c=mix(c,uFog+uGl.rgb*(mu*.25+mu*mu*mu*mu),exp(-h*22.)*.95*lo);
  // twilight: deep blue overhead, paler down the sky, embers where the sun went
  if(uSz.w>.001){vec2 z=normalize(d.xz+1e-5);float a=dot(z,uSz.xz)*.5+.5,L=dot(c,vec3(.3,.55,.15)),e=exp(-h*5.);vec3 g=mix(mix(vec3(.50,.80,1.22),vec3(.17,.50,1.30),1.-exp(-h*3.2)),mix(vec3(.30,.70,1.25),vec3(.07,.42,1.30),1.-exp(-h*3.6)),SV*(1.-smoothstep(.8,1.,uNight)));g=mix(g,vec3(1.35,.86,.58),pow(a,3.)*exp(-h*7.)*.85);g=mix(g,vec3(.86,.80,.92),(1.-a)*exp(-h*9.)*.45);c=mix(c,g*mix(al,L,.55)*(1.05+.85*e*a*a),uSz.w*.88);
   if(SV>.5&&d.y>-.17${PHONE?'&&uNight<1.':''}){${/* a little below level too, down to where the haze has taken over: from the air one sees the sky go on beneath the level of the eye, and it ended there in a line */''}${/* the blue hour as in photograph 2a: a pure blue, paler low down and towards the west, combed through by fine bands of grey blue cloud. Only the sky one sees; what lights the town stays as it is */''}float w=uSz.w*(1.-smoothstep(.8,1.,uNight));vec2 q=d.xz/(max(d.y,-.09)+.16)*.8+uTime*vec2(.0012,.0004);float A=q.x*.95+q.y*.3,Q=q.y*.95-q.x*.3,n=fb(vec2(A*.9+5.,Q*2.2+3.)),m=fb(vec2(A*2.2+n*2.4,Q*7.5+n*3.+7.)),k=smoothstep(.36,.54,n*.52+m*.48)*smoothstep(.0,.07,h),lw=exp(-h*3.4)*(.45+.55*a);
    float dn=smoothstep(.3,.8,uNight),em=pow(a,5.)*(1.-dn*.75);vec3 b=mix(vec3(.24-.24*dn,.50-.06*dn,1.34),vec3(.46-.34*dn,.80-.04*dn,1.50+.12*dn),lw)*L*mix(1.15,2.6,dn);b*=mix(vec3(1.),mix(vec3(.66,.60,.62),vec3(.56,.44,.42),dn),k);b*=1.+.45*smoothstep(.46,.28,m)*lw;b+=L*em*(vec3(1.9,.72,.22)*exp(-h*8.)*1.5+vec3(.95,.40,.28)*k*exp(-h*3.));c=mix(c,b,w);dk=k;}}
  /* The continuous bank of low cloud in the match-night guide has a
     narrow range of tones even above the arch. Keep the shape from the
     overcast panorama, including its brighter southern side. */
  if(uSK.w>.5){
   float v=dot(c,vec3(.3,.55,.15));
   // The sky above the crown of the arch in the late overcast guide
   // measures 195/199/206. Use a lower radiance for the background
   // under this exposure. The probe still integrates the full sky.
   vec3 grey=vec3(.88,.97,1.14)*(v*.36+al*.135)*mix(1.,1.14,uWet);
   c=mix(c,grey,SV*(1.-uNight));
  }
  if(fair>.0){
   /* Blue light scatters towards the horizon. The bright droplets
      themselves return nearly white light, with a cool lower edge. */
   float blue=smoothstep(.01,.52,(c.b-c.r)/max(.001,c.b));
   vec3 cloud=mix(c,vec3(.982,1.00,1.025)*dot(c,vec3(.27,.63,.10)),.60*(1.-blue));
   c=mix(c,cloud*(1.+.075*smoothstep(.82,1.65,l)),fair);
  }}
  float s=max(dot(d,uSunD),0.);float clr=1.-smoothstep(.25,.9,uWet+uSK.w);c+=uSunC*clr*(smoothstep(.999965,.99999,s)*900.+pow(s,1400.)*.30+pow(s,220.)*.03+pow(s,60.)*.022);
 /* over London no star is seen */if(SV>.5&&uNight>.8){float L=dot(c,vec3(.3,.55,.15)),h=max(d.y,0.);/* right before the lit front of the stadium the camera closes down and it is black; elsewhere a dark blue grey, paler over the lights */c=mix(c,mix(L*vec3(.62,.58,.62)+L*vec3(1.25,1.05,.95)*exp(-h*5.),min(L,.02)*(vec3(.62,1.05,2.6)+vec3(2.9,3.6,4.9)*exp(-h*8.)),max(uSz.w,smoothstep(232.,280.,length(cameraPosition.xz-vec2(-6.,-10.))))),smoothstep(.8,1.,uNight)*(1.-uSK.w));float n1=smoothstep(.8,1.,uNight)*(1.-uSK.w),w2=max(dot(normalize(d.xz+1e-5),uSz.xz)*.5+.5,0.);c+=n1*uSz.w*w2*w2*exp(-h*4.5)*vec3(.010,.026,.040)*(1.-.45*dk);c+=n1*uSz.w*vec3(.0052,.0044,.0040)*dk*(.4+.6*exp(-h*3.));}if(d.y<0.)c=mix(c,uFog*.6,clamp(-d.y*6.,0.,1.));gl_FragColor=vec4(c+(h21(gl_FragCoord.xy)-${THIN32?'.15)*vec3(.017,.017,.034)':'.5)*.004'}*c,1.);}`};
const skyMat=new THREE.ShaderMaterial(skyOptions);
const sky=new THREE.Mesh(skyScreen,skyMat);sky.frustumCulled=false;sky.renderOrder=50;/* after everything solid: it is worked out only where nothing stands before it */scene.add(sky);
const envScene=new THREE.Scene(),eMat=new THREE.ShaderMaterial(skyOptions);eMat.fragmentShader='uniform vec3 uGr,uCg;'+eMat.fragmentShader.replace('gl_FragColor=vec4(c+','c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,mix(.62,.26,smoothstep(.30,.62,uSunD.y)*(1.-uSK.w)))+uCg;gl_FragColor=vec4(c+').replace('SV=1.','SV=0.').replace('uFog*.6','uGr').replace('-d.y*6.','-d.y*4.').replace('*900.','*0.').replace('pow(s,1400.)*.30','0.');const esky=new THREE.Mesh(sky.geometry,eMat);esky.frustumCulled=false;envScene.add(esky);const pmrem=SKY_PROBE?null:new THREE.PMREMGenerator(renderer);if(SKY_PROBE){SKY_PROBE.build(eMat);PRE.env=!SLO.full}else if(LITE){/* a reflected sky needs no more than 128 a side on a phone */const f=pmrem._setSize;pmrem._setSize=()=>f.call(pmrem,128)}let envRT=null;
/* The reflection of the sky needs three programs of its own. Asking the card to draw it at once would wait for everything else in its queue, so for the start they are only ordered here, and it is drawn when all is ready (PRE.wait). */
if(!SLO.full&&!SKY_PROBE){const o=renderer.getRenderTarget(),t=renderer.toneMapping;renderer.toneMapping=THREE.NoToneMapping;renderer.setRenderTarget(PRE.rt);pmrem._setSize(256);const q=pmrem._allocateTargets();pmrem._compileMaterial(pmrem._blurMaterial);q.dispose();renderer.compile(envScene,new THREE.PerspectiveCamera());renderer.compile(new THREE.Mesh(new THREE.BoxGeometry(),new THREE.MeshBasicMaterial({name:'PMREM.Background',side:THREE.BackSide,depthWrite:false,depthTest:false})),new THREE.PerspectiveCamera(),envScene);renderer.toneMapping=t;renderer.setRenderTarget(o);PRE.env=true}
const sun=new THREE.DirectionalLight(0xffffff,3);sun.castShadow=true;sun.shadow.mapSize.setScalar(mobile||ECO?1536:3072);sun.shadow.bias=-.0004;sun.shadow.normalBias=.35;sun.shadow.radius=2.2;scene.add(sun,sun.target);
let tod=Q.has('shot')?16:14.2,wx='clear',envKey='';const sunDir=new V3(0,1,0);
// sky photograph by sun elevation, with a luminance for each
const SK=[[-12,'dusk',.0045,'#8496b0'],[-6,'dusk',.015,'#8fb8dc'],[-1.5,'dusk',.046,'#dce9ff'],[1,'dusk',.13,'#ffffff'],[4,'sunset',.32,'#ffffff'],[14,'late',.36,'#ffffff'],[30,'day',.54,'#ffffff'],[90,'day',.58,'#ffffff']];
const _fc=new C(),_wb=new V3();let gradeOn=false;
/* On the way through nightfall the sun would stand elsewhere in every picture, and with it every shadow of the town would be drawn anew, fifty times in a second. It is dark in between: so the shadows of the day keep their direction while they fade, or have the new one from the start (hold: set by lightTo, 20f_scenes.js; live: is that change still going on?) */
const SKYD={hold:null,live:()=>false,/* where the sun stands at that hour, as in setSky; null when it is down */at(t){const {el:e,az:z}=LONDON.sun(t,LONDON.active());if(e*180/Math.PI<-1.2)return null;const d=new V3(Math.sin(z)*Math.cos(e),Math.sin(e),-Math.cos(z)*Math.cos(e));if(d.y<.04){d.y=.04;d.normalize()}return d}};
function setSky(force){// real solar position for 51.556 N on Saturday 16 May 2026, FA Cup Final day, British Summer Time: sunset 20:48. At 16:00 the sun truly stands 42 degrees up in the south-west, to the right of the arch as you ride towards it
 const {el,az}=LONDON.sun(tod,LONDON.active()),ed=el*180/Math.PI;
 const dir=new V3(Math.sin(az)*Math.cos(el),Math.sin(el),-Math.cos(az)*Math.cos(el)),ov=wx!=='clear';let i=0;while(i<SK.length-2&&ed>SK[i+1][0])i++;const a=SK[i],b=SK[i+1],t=clamp((ed-a[0])/(b[0]-a[0]),0,1),lum=Math.exp(lerp(Math.log(a[2]),Math.log(b[2]),t));
 const blue=!ov&&skyTex.blue?LONDON.blue(ed,match,LONDON.active()):0;
 const A=skyTex[ov?'over':a[1]],B=blue?skyTex.blue:skyTex[ov?'over':b[1]],off=s=>s.az-az/6.28319;U.uS0.value=A.t;U.uS1.value=B.t;U.uSK.value.set(off(A),off(B),blue||t,ov?1:0);
 /* daysky.py adjusted the elevation of the day capture when encoding
    the panorama. Invert that curve once for each change of the sun. */
 const tilt=s=>{
  if(ov||s===skyTex.dusk||ed<=0)return 1;
  let h=s.el/90;
  if(s===skyTex.day){const y=h;for(let i=0;i<4;i++)h-=(.70*h+.30*h*h*h-y)/(.70+.90*h*h)}
  return clamp(h/(1-h)*(90-ed)/ed,.46,2.5)
 };
 U.uSkyTilt.value.set(tilt(A),tilt(B));
 const dim=ov?(wx==='rain'?.62:.85):1-.28*sst(0,7,ed)*(1-sst(23,40,ed));/* a low sun: less sky light against it, long shadows stay deep */U.uE0.value.set(a[3]).multiplyScalar(lum*dim);U.uE1.value.set(b[3]).multiplyScalar(lum*dim);if(ov&&ed<0){U.uE0.value.multiply(new C('#b8b8be'));U.uE1.value.multiply(new C('#b8b8be'))}
 let N=1-sst(-6,3,ed);if(ov)N=Math.max(N,(1-sst(2,13,ed))*.85);U_HR.value=tod;U.uNight.value=N;U.uWet.value=wx==='rain'?1:0;
 const T1=sst(1,38,ed);const hi=sst(18,40,ed);/* measured on photograph p000: open paving gets five to six times as much light in the sun as beside it in the shade */let I=lerp(0,ov?6.2:lerp(6.2,11.6,hi),Math.pow(sst(-1.2,34,ed),.62))*(ov?(wx==='rain'?.015:.05):1);/* a camera set for daylight: sunlit paving comes out neutral, the warmth is left to the low sun */sun.color.setRGB(1,lerp(.50,lerp(.92,.965,hi),Math.pow(T1,.85)),lerp(.17,lerp(.80,.905,hi),Math.pow(T1,1.15)),THREE.LinearSRGBColorSpace);const gold=ov?0:sst(0,7,ed)*(1-sst(23,40,ed));I*=1+1.15*gold;
 sunT.value.set(Math.sin(az),Math.sin(el),-Math.cos(az),ov?0:(1-sst(-1,5,ed))*sst(-13,-8,ed)); if(ed<-1.2){dir.set(-.45,.62,.55).normalize();sun.color.set('#9db4ff');I=.022*(ov?.3:1)}sun.intensity=I;sunDir.copy(dir);if(sunDir.y<.04){sunDir.y=.04;sunDir.normalize()}if(SKYD.hold&&ed>=-1.2&&SKYD.live())sunDir.copy(SKYD.hold);U.uSunD.value.copy(dir);U.uSunC.value.copy(sun.color).multiplyScalar(I);
 // average sky for ambient terms, from the photograph's own colour
 const amb={dusk:[1.12,1.14,1.5],sunset:[1.2,1.4,1.75],late:[1.2,1.5,1.9],day:[.93,1.05,1.30]/* under white clouds the shade is grey, hardly blue: on the photographs of Olympic Way (1a, 1b, 7a) paving in shade has 1.02 to 1.13 parts of blue to one of green; it had 1.2 to 1.4 here */,over:[1.04,1.08,1.14]},m=ov?amb.over:amb[a[1]].map((q,k)=>lerp(q,amb[b[1]][k],t));U.uAmb.value.setRGB(...m).multiply(U.uE0.value.clone().lerp(U.uE1.value,t)).multiplyScalar(ov?1:1.22);
 // haze: pale and a little blue by day, takes the sun's colour when the sun is low, city glow at night
 const am=U.uAmb.value,al=am.r*.3+am.g*.55+am.b*.15,sc=U.uSunC.value,low=1-sst(9,38,ed);
 if(ov)U.uFog.value.copy(am).multiplyScalar(1.02);else{U.uFog.value.setRGB(al*lerp(.98,.92,low),al*lerp(1.22,1.02,low),al*lerp(1.50,1.14,low));_fc.setRGB(sc.r,sc.g*.93,sc.b*.86).multiplyScalar(lerp(.022,.050,low));U.uFog.value.add(_fc);const f=U.uFog.value;f.r*=1+.20*gold;f.g*=1+.02*gold;f.b*=1-.24*gold}
 const cg=sst(2,-8,-ed)*0+1-sst(-9,-1,ed);_fc.setRGB(.0165,.0180,.0245).multiplyScalar(cg*(ov?1.5:1));U.uFog.value.add(_fc);_fc.setRGB(.021,.0190,.0195).multiplyScalar(cg*(ov?1.5:1));am.add(_fc);cityGlow.value.setRGB(.034,.0305,.030).multiplyScalar(cg*(ov?.36:.85));
 // Looking along the Way, the shaded ribs under the roof are seen
 // through another half kilometre of air. Lift those distant darks
 // without filling the joints in the foreground or changing dusk.
 const clearAir=Q.has('clearair');
 scene.fog.color.copy(U.uFog.value);scene.fog.density=wx==='rain'?.00085:ov?.00030:lerp(clearAir?.000105:.000175,.00030,low)+gold*.00062;GL.haze.set(wx==='rain'?[.95,1,1.05]:ov?[.8,1,1.3]:[lerp(clearAir?.55:lerp(.71,.55,low),.80,gold),1,lerp(clearAir?1.95:lerp(1.56,1.95,low),1.40,gold)]);
 GL.sun.set([dir.x,dir.y,dir.z,ov||ed<3?0:.80*sst(3,14,ed)*(1-blue)]);const gk=ov?.0:lerp(.03,.12,low)+gold*.30;GL.glow.set([sc.r*gk,sc.g*gk,sc.b*gk]);
 // light thrown back: sunlit fronts into the shade opposite, sunlit paving up from below
 {const k=lerp(lerp(.075,.050,hi),.09,low);GL.bnc.set([sc.r*k*1.05,sc.g*k*.98,sc.b*k*.86,1-N]);const g=envGround.value;g.copy(am).multiplyScalar(.30);const q=Math.max(dir.y,.05)*lerp(.060,.036,hi)/* half of a town's ground lies in shade: undersides of roofs stay dark */;g.r+=sc.r*q*1.06;g.g+=sc.g*q;g.b+=sc.b*q*.88}
 const L=U.uAmb.value.g*.9+I*lerp(.20,.155,hi)+N*.10;expo=clamp(1.02/Math.pow(L,.80)*(1+.15*gold),.32,5.2);renderer.toneMappingExposure=expo*look.ev;_wb.set(1+.085*gold,1+.01*gold,1-.115*gold);if(gradeOn)grade.uniforms.wb.value.copy(_wb);
 archMat.emissiveIntensity=N*.42;const on=Math.min(N*2.2,1);lampMat.emissiveIntensity=on*(17+14*(1-N));pitchMat.emissiveIntensity=N*.30*(match?1:.1);bannerMats.forEach(m=>m.emissiveIntensity=on*.62);glowSigns.forEach(m=>m.emissiveIntensity=.12+N*.55);trainGlow.forEach(m=>m.emissiveIntensity=.12+N*.8);railMesh.visible=N>.2;railMat.color.setRGB(1,.59,.24).multiplyScalar(N*.62);
 const led=lerp(1.35,.62,N)*(ov?.8:1);ledFac.material.color.setScalar(led*.55);ledExtra.forEach(m=>m.material.color.setScalar(led*(m.night?lerp(.42,.84,N):.42)));RIBBON(N);tunnelLED.forEach(m=>m.material.color.setScalar(led*.6));ledRib.forEach(m=>m.material.color.setScalar(match?led*.6:.04));screens.forEach(m=>m.material.color.setScalar(match?led*.7:.04));if(bloom)bloom.strength=lerp(.022,.085,N);
 STEPBAGS.visible=match;rain.visible=wx==='rain';
 LONDON.breeze(U.uBreeze.value,LONDON.active(),rain.visible);
 if(rain.visible){
  const w=LONDON.active(),n=rain.geometry.getAttribute('position').count;
  rain.geometry.setDrawRange(0,w?Math.floor(n*w.amount*.5)*2:n);
  rain.material.uniforms.wind.value.set(w?w.dx:-.587,w?w.dz:0)
 }
 const key=(tod*8|0)+wx+(blue*20|0);if(PRE.env)scene.environment=PRE.s.environment;else if(force===true||force!=='light'&&key!==envKey){envKey=key;if(SKY_PROBE)scene.environment=SKY_PROBE.update();else{const o=envRT;envRT=pmrem.fromScene(envScene,0,.1,100);if(LITE)pmrem._pingPongRenderTarget?.dispose();/* its work sheet is as large as the result; made again at the next change of light */scene.environment=envRT.texture;o&&o.dispose()}}scene.environmentIntensity=ov?1:1.05;}
let expo=1;
/* A falling drop is drawn from its present position to where it was at
   the start of the exposure. Its two vertices share speed and wind.
   The height survey includes the station roof, bridge, stands, buildings
   and crowns. Their shelter is evaluated at the head of each streak. */
const rain=(()=>{
 const n=mobile?2500:9000,p=new Float32Array(n*6),e=new Float32Array(n*2);
 for(let i=0;i<n;i++){
  const x=(rnd()-.5)*50,y=rnd()*24,z=(rnd()-.5)*50;
  p.set([x,y,z,x,y,z],i*6);e[i*2+1]=1
 }
 const g=new THREE.BufferGeometry();
 g.setAttribute('position',new THREE.BufferAttribute(p,3));
 g.setAttribute('aE',new THREE.BufferAttribute(e,1));
 const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,
  uniforms:{wind:{value:new THREE.Vector2()},uTime:U.uTime,uC:{value:new V3()},uAmb:U.uAmb,uN:U.uNight,uLight:U.uLight,uH:U.uH},
  vertexShader:`
   attribute float aE;
   uniform vec2 wind;
   uniform float uTime,uN;
   uniform vec3 uC;
   varying float vE;
   varying vec3 vL;
   uniform sampler2D uLight,uH;
   void main(){
    float size=fract(dot(position,vec3(.7548777,.5698403,.215)));
    float speed=5.7+3.45*size;
    vec2 gust=wind*(.85+.15*size)+vec2(.29,-.16)*sin(.92*uTime+position.z*.14);
    vec3 p=position;
    p.xz+=wind*uTime*(.85+.15*size)-vec2(.29,-.16)*cos(.92*uTime+position.z*.14)/.92;
    p.y-=uTime*speed;
    p=mod(p-uC+vec3(25.,12.,25.),vec3(50.,24.,50.))-vec3(25.,12.,25.)+uC;
    vec2 uv=vec2((p.x-(${TR.x0}.))/${GW}.,1.-(p.z+${TR.n0}.)/${GH}.);
    float roof=textureLod(uH,uv,0.).r*${HMAX}.-10.;
    // Royal Route's road slab projects over the underpass.
    if(p.x<-264.&&p.x>-311.&&p.z<8.&&p.z> -4.6)roof=max(roof,14.4);
    if(p.y<roof-.15){gl_Position=vec4(0.,0.,2.,1.);vE=0.;vL=vec3(0.);return;}
    float shutter=mix(.018,.037,uN);
    p+=aE*shutter*vec3(-gust.x,speed,-gust.y);
    float d=length(p-uC);
    vE=(1.-aE*.73)*(.57+.59*size)*smoothstep(.18,1.4,d)*(1.-smoothstep(18.,27.,d));
    vL=textureLod(uLight,uv,0.).rgb;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,
   fragmentShader:`
    varying float vE;
    varying vec3 vL;
    uniform vec3 uAmb;
    uniform float uN;
    void main(){gl_FragColor=vec4(uAmb*1.52+vL*uN*.36,.158*vE);}`
 });
 const l=new THREE.LineSegments(g,m);l.frustumCulled=false;l.visible=false;scene.add(l);return l
})();
