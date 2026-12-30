/* ---------- renderer ---------- */
const renderer=new THREE.WebGLRenderer({canvas:$('#c'),antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:Q.has('shot'),depth:Q.has('keepall')/* the town has a depth of its own (gRT); on the canvas lies only the last pass */});const uploadBuffer=uploadBindings(renderer.getContext());capPics(renderer);
/* A desktop with a slow graphics chip is still a desktop. Keep the city,
   all the controls, camera positions and places to discover. Only the cost
   of drawing the same view changes. Inspect the renderer locally. Never
   store or transmit its name. ?eco and ?finegpu pin the two profiles. */
const CHIP=(()=>{try{
 const gl=renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info');
 const name=ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):'';
 return {apple:/apple/i.test(name),software:/swiftshader|llvmpipe|softpipe|software rasterizer|basic render driver/i.test(name),
   small:/intel.*(?:hd graphics|uhd graphics 6(?:0[05]|10))|adreno.*(?:[345]\d\d|61[02])\b|mali[- ](?:t|g[35][12])|powervr rogue/i.test(name)}
}catch{return {}}})();
const SOFTWARE=!!CHIP.software;
const ECO=Q.has('eco')||!Q.has('finegpu')&&!Q.has('shot')&&(SOFTWARE||!!CHIP.small);
const EDGE_AA=PHONE?!PHONE.msaa:ECO;
/* On llvmpipe anisotropic reads of a constant UV return non-finite colour
   along scanlines. This includes atlas swatches used as solid colours.
   Three applies this limit to all 2D and array textures at upload time.
   Leave the full anisotropic footprint on physical GPUs. */
if(SOFTWARE)renderer.capabilities.getMaxAnisotropy=()=>1;
/* Reserve the entire first stretch, including the station platforms in
   the other direction. Street furniture, front doors and shop interiors
   beyond it can join the existing spatial queue. Survey geometry, rails,
   building massing, paths and collision heights still exist from frame one.
   The queue follows both cameras and a pending map destination. The export
   and all-at-once modes continue to build at every distance. */
if(!mobile&&!SLO.full&&!Q.has('allzones'))ZONE.R=ECO?360:440;

/* What is only needed while a picture is being drawn stays in the card's own small memory if one says so in time; else it is carried out to the large one, for every picture, and nobody ever fetches it: the four
   samples of each point once they are one point, and how deep the shadow picture is. The library says so in one headset's browser only. ?keepall: as it was */
const noSpill=(rt,all)=>{if(!rt||Q.has('keepall'))return;const gl=renderer.getContext(),p=renderer.properties.get(rt),f=all?p.__webglMultisampledFramebuffer:p.__webglFramebuffer;if(!f||!gl.invalidateFramebuffer||f.length)return;const s=renderer.state,o=renderer.getRenderTarget();
 if(all){s.bindFramebuffer(gl.READ_FRAMEBUFFER,f);gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER,[gl.COLOR_ATTACHMENT0,gl.DEPTH_ATTACHMENT]);s.bindFramebuffer(gl.READ_FRAMEBUFFER,null)}else{renderer.setRenderTarget(rt);gl.invalidateFramebuffer(gl.FRAMEBUFFER,[gl.DEPTH_ATTACHMENT]);renderer.setRenderTarget(o)}};
/* the town's own picture on computers: 32 bits for a point where the card can smooth edges in that format (19_post.js). ?px64: as it was */
const THIN32=!PHONE&&!Q.has('px64')&&(()=>{try{const gl=renderer.getContext(),a=renderer.extensions.has('EXT_color_buffer_float')&&gl.getInternalformatParameter(gl.RENDERBUFFER,gl.R11F_G11F_B10F,gl.SAMPLES);return!!a&&a[0]>=4}catch{return false}})(),thin32=rt=>{if(THIN32){rt.texture.internalFormat='R11F_G11F_B10F';rt.texture.format=THREE.RGBFormat}return rt};
/* Everything that waits for programs asks each one whether the card has it ready. One that was thrown away meanwhile (a surface changed its kind) answers null, and three.js makes 'not yet' of that, for ever:
   whoever waits for it waits without end. It has nothing left to be waited for, so the answer is yes */
{const gl=renderer.getContext(),gone=new WeakSet(),del=gl.deleteProgram,ask=gl.getProgramParameter;gl.deleteProgram=p=>{if(p)gone.add(p);del.call(gl,p)};gl.getProgramParameter=(p,k)=>k===0x91B1&&(!p/* given up while it was still being waited for */||gone.has(p))?true:ask.call(gl,p,k)}
renderer.setPixelRatio(Math.min(devicePixelRatio,mobile?1.25:1.5));
if(!LITE){/* the sheet that sorts what is nearer to the sun, on computers too in two bytes a point: see partSend (00c_memory.js). Only the large square ones, which are shadows */const gl=renderer.getContext(),f=gl.renderbufferStorage;gl.renderbufferStorage=(t,k,w,h)=>f.call(gl,t,k===gl.DEPTH_COMPONENT24&&w===h&&w>=2048?gl.DEPTH_COMPONENT16:k,w,h)}
// On CPU rasterizers the extra programs took longer to compile than
// they saved during a ride. Keep the existing packed shadow variants
// there. The two switches allow each change to be measured separately.
const SUN_DEPTH=KEPT_ON&&(!SOFTWARE||Q.has('nativedepth'))&&!Q.has('packedshadow')&&!Q.has('keepall')?
 sunDepth(renderer,THREE,(mobile||ECO?1536:3072)*9/8):null;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.toneMapping=THREE.AgXToneMapping;
/* Nearest first. The library puts surfaces of one material together, which saves the page a few switches; but whatever is drawn and then covered costs the card its full price, and that is the larger part here.
   What stands in one piece with the town keeps its fixed order (same distance, then by number), so nothing that lies on the same plane can change places while you ride */
/* phones: the walls, and after them the ground, come when all else stands. Both are one shape for the whole town, so 'nearest' says nothing about them, and both are by far the dearest per point:
   whatever the bike, people, cars and pavements cover need not be worked out (up to a tenth of a frame) */
const LATEST=PHONE||ECO?{ground:2,walls:1,wallpart:1}:{};
/* To put things in order the library wants to know how large each group of copies is, and works through all of its corners and places at first sight. For what moves about or is always drawn that is work for nothing,
   it goes stale at once, and the corners may be gone from memory by then. Such groups count as near: drawn first, they also cover what lies behind them */
const NEAR_S=new THREE.Sphere(new V3(),1);{const P=THREE.InstancedMesh.prototype,f=P.computeBoundingSphere;P.computeBoundingSphere=function(){if(!this.frustumCulled&&!this.material.transparent)this.boundingSphere=NEAR_S;else f.call(this)}}
renderer.setOpaqueSort(PHONE||ECO?(a,b)=>a.groupOrder-b.groupOrder||a.renderOrder-b.renderOrder||(LATEST[a.object.userData.x]|0)-(LATEST[b.object.userData.x]|0)||a.z-b.z||a.id-b.id:(a,b)=>a.groupOrder-b.groupOrder||a.renderOrder-b.renderOrder||a.z-b.z||a.id-b.id);
/* daylight that every material shares, written into three.js's own shader pieces so cars, people, trees and walls all obey the same air:
   GL.sun  = sun direction, cloud shadow strength   GL.haze = how strongly the air scatters red, green, blue
   GL.glow = colour of haze towards the sun, cloud drift   GL.bnc = light thrown back by sunlit fronts, and how much it is day
   Plain Float32Arrays are passed on by reference when three.js copies a material's uniforms, so one write reaches everything. */
const GL={sun:new Float32Array(4),haze:new Float32Array([.6,1,1.8,0]),glow:new Float32Array(4),bnc:new Float32Array(4)};
{const K=THREE.ShaderChunk,rp=(k,a,b)=>{if(!K[k].includes(a))console.warn('shader piece changed: '+k);K[k]=K[k].replace(a,b)};
 K.common+=`
uniform vec4 gSun,gHaze,gGlow,gBnc;
float cloudSh(vec2 p){if(gSun.w<.01)return 1.;p=p*.0052+gGlow.w*vec2(.030,-.016)+vec2(3.3,4.5);vec2 q=p+vec2(sin(p.y*1.3+1.1),sin(p.x*1.1+.4))*.8;float c=sin(q.x)*sin(q.y*1.15+.6)+.32*sin(q.x*2.7+q.y*1.3)*sin(q.y*3.1-q.x*.9);return 1.-gSun.w*smoothstep(.24,.66,c);}
`;
 /* the edge of a shadow is sharp where it leaves the foot of a thing and wider the higher the thing that casts it: the sun is a disc, not a point. The library reads sixteen
    points of the shadow picture for one even blur; the same sixteen also tell how far up the caster is, so this costs nothing more. 1690 = far less near in 21_loop.js, metres */
 {const k='shadowmap_pars_fragment',i=K[k].indexOf('shadow = (',K[k].indexOf('SHADOWMAP_TYPE_PCF_SOFT')),j=K[k].indexOf('#elif defined( SHADOWMAP_TYPE_VSM )',i);if(i<0||j<0)console.warn('shader piece changed: '+k);else{const R=n=>/* one row of four */`vec4 d${n}=vec4(${[-1,0,1,2].map(x=>`unpackRGBAToDepth(texture2D(shadowMap,uv+texelSize*vec2(${x}.,${n-1}.)))`)});vec4 c${n}=step(shadowCoord.z,d${n});`;
  /* beyond SOFT_ metres a point of the shadow picture is smaller than one of the screen, and all that is left of the softness lies within a point or two: four reads there, sixteen before, and the softness goes gradually in between */
  const SOFT_=PHONE?PHONE.soft:ECO?24:60;K[k]=K[k].slice(0,i)+`float fw=smoothstep(${(1/SOFT_).toFixed(4)},${(1.6/SOFT_).toFixed(4)},gl_FragCoord.w);if(fw<=0.){vec4 q_=step(shadowCoord.z,vec4(unpackRGBAToDepth(texture2D(shadowMap,uv)),unpackRGBAToDepth(texture2D(shadowMap,uv+vec2(texelSize.x,0.))),unpackRGBAToDepth(texture2D(shadowMap,uv+vec2(0.,texelSize.y))),unpackRGBAToDepth(texture2D(shadowMap,uv+texelSize))));shadow=mix(mix(q_.x,q_.y,f.x),mix(q_.z,q_.w,f.x),f.y);}else{
`+(PHONE?`/* nearer: six points tell whether an edge is about at all; only there the sixteen are read */vec4 k_=step(shadowCoord.z,vec4(unpackRGBAToDepth(texture2D(shadowMap,uv+texelSize*vec2(-1.,-1.))),unpackRGBAToDepth(texture2D(shadowMap,uv+texelSize*vec2(2.,-1.))),unpackRGBAToDepth(texture2D(shadowMap,uv+texelSize*vec2(-1.,2.))),unpackRGBAToDepth(texture2D(shadowMap,uv+texelSize*2.))));vec2 h_=step(shadowCoord.z,vec2(unpackRGBAToDepth(texture2D(shadowMap,uv)),unpackRGBAToDepth(texture2D(shadowMap,uv+texelSize))));float n_=dot(k_,vec4(1.))+h_.x+h_.y;if(n_<.5)shadow=0.;else if(n_<5.5){
`:'')+[0,1,2,3].map(R).join('\n')+`
  float hid=16.-dot(c0+c1+c2+c3,vec4(1.));if(hid>.5){float up=(shadowCoord.z-(dot((1.-c0)*d0+(1.-c1)*d1+(1.-c2)*d2+(1.-c3)*d3,vec4(1.)))/hid)*1690.,wd=clamp(${PHONE?'.12+up*.09,.12':'.30+up*.07,.30'},1.)*fw;
  vec4 wx=mix(vec4(0.,1.-f.x,f.x,0.),vec4(1.-f.x,1.,1.,f.x)/3.,wd),wy=mix(vec4(0.,1.-f.y,f.y,0.),vec4(1.-f.y,1.,1.,f.y)/3.,wd);shadow=dot(vec4(dot(c0,wx),dot(c1,wx),dot(c2,wx),dot(c3,wx)),wy);}
${PHONE?'}':''}}
`+K[k].slice(j)}}
 // This town has one shadow-casting light. Other depth effects still
 // use the original Three packing functions.
 if(SUN_DEPTH)K.packing+='\nfloat sunDistance(vec4 d){return d.r;}\n';
 if(SUN_DEPTH)K.shadowmap_pars_fragment=K.shadowmap_pars_fragment.replaceAll('unpackRGBAToDepth(', 'sunDistance(');
 K.fog_pars_vertex='#ifdef USE_FOG\n varying vec3 vFogV;\n#endif';K.fog_vertex='#ifdef USE_FOG\n vFogV=mvPosition.xyz;\n#endif';
 K.fog_pars_fragment='#ifdef USE_FOG\n uniform vec3 fogColor;uniform float fogDensity;varying vec3 vFogV;\n#endif';
 // aerial perspective: blue light is scattered most, so near distance turns blue before it turns pale; brighter towards the sun; thinner with height
 K.fog_fragment=`#ifdef USE_FOG
 {float fl=length(vFogV)+1e-3,fd=fl*fl/(fl+650.);vec3 fD=(vec4(vFogV,0.)*viewMatrix).xyz/fl;vec3 fT=exp(-fogDensity*fd*exp(-max(cameraPosition.y+fD.y*fl*.5,0.)*.0120)*gHaze.rgb);float mu=max(dot(fD,gSun.xyz),0.);mu*=mu;gl_FragColor.rgb=gl_FragColor.rgb*fT+(fogColor+gGlow.rgb*(mu*.25+mu*mu*mu*mu))*(1.-fT);${THIN32?'gl_FragColor.rgb*=1.+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.15)*vec3(.017,.017,.034)*(1.-fT);':''}}
#endif`;
 // a cycle lamp: an oval carpet with a soft top edge, dimmer close to the wheel so the road is evenly lit
 {const k='lights_fragment_begin',a='getSpotLightInfo( spotLight, geometryPosition, directLight );';if(!K[k].includes(a))console.warn('shader piece changed: spot');K[k]=K[k].replace(a,a+'if(directLight.color.g>.0004){vec3 bv=(vec4(-directLight.direction,0.)*viewMatrix).xyz,bf=(vec4(-spotLight.direction,0.)*viewMatrix).xyz;vec2 bh=normalize(bf.xz+1e-5);float bz=max(dot(bv.xz,bh),.02),bx=clamp((bv.x*bh.y-bv.z*bh.x)/bz,-4.,4.),bs=clamp(-bv.y/bz,-1.,4.);directLight.color*=(.035+smoothstep(-.03,.07,bs)*pow(min(1.,.085/max(bs,.01)),1.55))*exp(-bx*bx*(7.5+9.*max(bs,0.)))*.85;}')}
 {const k='lights_fragment_begin',i=K[k].indexOf('i < NUM_DIR_LIGHTS'),j=K[k].indexOf('RE_Direct(',i);if(i<0||j<0)console.warn('shader piece changed: '+k);else K[k]=K[k].slice(0,j)+'directLight.color*=cloudSh((cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz).xz);\n '+K[k].slice(j)}
 K.lights_fragment_maps=`#if defined( STANDARD ) && defined( RE_Direct )
 reflectedLight.directSpecular*=mix(1.,.12,smoothstep(.34,.62,material.roughness)); // rough stone and leaves shade themselves at a low sun: no white glare off dry paving
#endif
`+K.lights_fragment_maps+`
#if defined( RE_IndirectDiffuse )
 {vec3 gN=(vec4(geometryNormal,0.)*viewMatrix).xyz;iblIrradiance*=mix(.42,.30,gBnc.w)+mix(.68,.80,gBnc.w)*smoothstep(-.7,1.,gN.y);/* what faces down sees the ground, not the sky */irradiance+=gBnc.rgb*(.14+.86*max(0.,-dot(gN.xz,normalize(gSun.xz+1e-4))))*(1.-.6*max(gN.y,0.));}
#endif`;
 /* and at a flat look brick, cloth and leaves hold no mirror of the sky either: black cloth would come out grey */
 K.lights_fragment_end+=`
#if defined( STANDARD ) && defined( RE_IndirectSpecular )
 reflectedLight.indirectSpecular*=1.-gBnc.w*.68*(1.-metalnessFactor)*smoothstep(.45,.62,material.roughness);
#endif
`;
 {/* work whose result is nought is left out */
  const b='lights_fragment_begin',w=K[b].indexOf('NUM_DIR_LIGHTS');K[b]=K[b].slice(0,w).replaceAll('RE_Direct( directLight','if(directLight.color.g>0.)RE_Direct( directLight')/* the cycle lamps and the drone's light are out by day */+K[b].slice(w);
  rp(b,'( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap','( directLight.visible && receiveShadow\n#ifndef USE_ALPHATEST\n&&dot(geometryNormal,directLight.direction)>0.\n#endif\n) ? getShadow( directionalShadowMap');/* what faces away from the sun gets none, whether something else stands in between or not */
  if(PHONE)rp('lights_fragment_maps','radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );','#if defined(STANDARD)&&defined(RE_IndirectDiffuse)\nif(material.roughness>.55)radiance+=iblIrradiance*RECIPROCAL_PI;else\n#endif\nradiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );')/* rough things mirror the same blurred sky that lights them */}
 if((!SOFTWARE||Q.has('lampwork'))&&!Q.has('fulllamps'))K.lights_fragment_begin=lightWork(K.lights_fragment_begin);
 for(const k in THREE.ShaderLib){const u=THREE.ShaderLib[k].uniforms;u.gSun={value:GL.sun};u.gHaze={value:GL.haze};u.gGlow={value:GL.glow};u.gBnc={value:GL.bnc}}}
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(52,1,.12,9000);
scene.fog=new THREE.FogExp2(0xbfd0de,.00025);
const TR=D.ter,GW=(TR.nx-1)*TR.s,GH=(TR.nz-1)*TR.s;
const U={uTime:{value:0},uBreeze:{value:new V3(1,0,1)},uNight:{value:0},uWet:{value:0},uLight:{value:null},uMatch:{value:1},tA:{value:null},tN:{value:null},uH:{value:null},uHC:{value:null},uVis:{value:null},
 uS0:{value:null},uS1:{value:null},uSkyTilt:{value:new THREE.Vector2(1,1)},uSK:{value:new THREE.Vector4(0,0,0,1)},uE0:{value:new C(1,1,1)},uE1:{value:new C(1,1,1)},uSunD:{value:new V3(0,1,0)},uSunC:{value:new C(1,1,1)},uAmb:{value:new C(.3,.3,.3)},uFog:{value:new C()},uRefl:{value:1},...(PHONE?{uPa:{value:null},uPc:{value:new THREE.Vector4()},uPd:{value:new THREE.Vector4(0,0,0,-1)}}:{})};
let farH,pitchMat,railGlow,STAIRM,bannerMats,lampMat,railMat,railMesh,leafHide;let TREES;const ledRib=[],screens=[],players=[],tunnelLED=[],glowSigns=[],trainGlow=[];
/* scanned surfaces -> texture arrays; layers: */
const LY={brick:0,conc:1,metal:2,plaster:3,asphalt:4,sett:5,pave:6,grass:7,granite:8,tile:9,roof:10,worn:11};
/* ---------- unpacked beside the page ----------
   The town is made in one row, and wherever that row came to a packed file it stood and waited: for pictures, lettering, meshes and bodies half a second in all, and the processor had nothing to do. So everything the row
   will ask for is begun as soon as its file is here (at the end of this file), and lies ready under its own packed text; whoever asks for it gets that. Whatever is not begun is unpacked when it is asked for, as before.
   Computers only: a phone has no memory to spare for things that wait */
const AH=new Map(),ahead=(k,p)=>{p.catch(()=>{})/* told to whoever asks for it */;AH.set(k,p)},taken=k=>{const p=AH.get(k);if(p)AH.delete(k);return p};
const unB64=Uint8Array.fromBase64?s=>Uint8Array.fromBase64(s):s=>{const t=atob(s),n=t.length,u=new Uint8Array(n);for(let i=0;i<n;i++)u[i]=t.charCodeAt(i);return u},inflate_=async s=>new Uint8Array(await new Response(new Blob([unB64(s)]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer()),inflate=s=>taken(s)||inflate_(s);
const loadImg=src=>taken(src)||new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=src});
/* an array of surfaces, each layer going straight from the decoded picture to the graphics card: no canvas, no copy in memory */
const TA_=(t,f)=>{const gl=renderer.getContext(),T=gl.TEXTURE_2D_ARRAY;renderer.state.bindTexture(T,renderer.properties.get(t).__webglTexture);return f(gl,T)},
 arrNew=(sz,n,rep=true)=>{const t=new THREE.DataArrayTexture(null,sz,sz,n);t.format=THREE.RGBAFormat;t.type=THREE.UnsignedByteType;if(rep)t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=PHONE?PHONE.aniso:8;t.source.dataReady=false;t.needsUpdate=true;renderer.initTexture(t);return t},
 arrPut=(t,i,im,lv=0)=>TA_(t,(gl,T)=>{gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.texSubImage3D(T,lv,0,0,i,im.width,im.height,1,gl.RGBA,gl.UNSIGNED_BYTE,im)}),
 // smaller copies are made from level lv down; lod: the sharpest level in use, where a fraction blends two
 /* a sheet drawn in ordinary memory goes up as plain numbers: handed over as a canvas it took three times as long */sheetNow=c=>c.getContext('2d').getImageData(0,0,c.width,c.height),
 arrMip=(t,lv=0)=>TA_(t,(gl,T)=>{gl.texParameteri(T,gl.TEXTURE_BASE_LEVEL,lv);gl.generateMipmap(T);gl.texParameteri(T,gl.TEXTURE_BASE_LEVEL,0)}),arrLod=(t,v)=>TA_(t,(gl,T)=>gl.texParameterf(T,gl.TEXTURE_MIN_LOD,v)),
 bmp=(src,sz)=>taken(src)||bmp_(src,sz),bmp_=async(src,sz)=>{const b=await SLO.imageBlob(src);return createImageBitmap(b,{colorSpaceConversion:'none',premultiplyAlpha:'none',...(sz?{resizeWidth:sz,resizeHeight:sz,resizeQuality:'high'}:{})})};
async function arrTex(list,sz){const im=await Promise.all(list.map(q=>bmp(q,sz))),t=arrNew(sz,list.length);for(const[i,m]of im.entries()){if(SLO.end<performance.now())await breathe(5);arrPut(t,i,m);m.close()}arrMip(t);return t}
/* Full-size surface layers arrive in order. Decode the next while the
   current one waits for its upload turn. There are at most two 1024²
   pictures in hand, and still only one upload per scheduler turn. */
async function sharpLayers(t,list,sz){
 // Relief is invisible until the whole array is ready. Give it the
 // remaining upload time in this turn. Sharpening the visible albedo
 // stays at one layer per turn.
 const yieldLayer=()=>SLO.on&&(!sz||SLO.end<performance.now());
 const jobs=[];
 const start=i=>{
  if(i<list.length)jobs[i%2]=bmp(list[i],sz).then(image=>({image}),error=>({error}))
 };
 try{
  if(SLO.stopped())return false;
  start(0);start(1);
  for(let i=0;i<list.length;i++){
   const {image,error}=await jobs[i%2];
   jobs[i%2]=null;
   if(!image)throw error;
   try{
    if(SLO.stopped())return false;
    if(yieldLayer())await breathe(sz?5:4);
    if(SLO.stopped())return false;
    arrPut(t,i,image)
   }finally{image.close()}
   start(i+2)
  }
  if(yieldLayer())await breathe(sz?5:4);
  if(SLO.stopped())return false;
  arrMip(t);
  return true
 }finally{
  // If a decode, upload or context failed, dispose of the other
  // picture too, even if it is still being decoded.
  for(const job of jobs)job?.then(({image})=>image?.close())
 }
}
await tick('Laying the streets…');
// half size at first, which is all the first picture can show; 04a_sharp.js adds the finest level. Three layers more for the dirt in 02d_wear.js
const TAS=mobile?512:1024,TA0=mobile?0:1,NA=12;U.tA.value=arrNew(TAS,NA+(PHONE?4:3));
// The scans and wear marks fill separate layers in the same array.
// Both jobs finish before the first surface draw. Filter all layers
// once when the last one arrives, whichever job finishes first.
let surfaceParts=2;
const surfacePartReady=()=>{
 if(--surfaceParts)return;
 const t=U.tA.value;
 arrMip(t,TA0);
 if(TA0)arrLod(t,TA0)
};
const WEARJ=mobile?Promise.reject():beside(wearSheets,[TAS,TA0],r=>r.map(e=>e[1].buffer),1);WEARJ.catch(()=>{});
// pictures of the shop rooms: decoded beside the build, from the moment the file is here
SLO.file('data/rooms.js').then(()=>{const D=window.WROOMS;if(D){D.im=[bmp(D.a),bmp(D.ph)];D.is=D.s.map(q=>bmp(q[0],mobile?256:512))}});
// the pictures land while the town is being made; 18_sky_sun_light.js waits for them
const skyTex={},TEXP=SLO.file('data/tex.js').then(async()=>{const[a]=await Promise.all([Promise.all(WTEX.A.map(q=>bmp(q))),
 ...WTEX.sky.map(async s=>{const t=new THREE.Texture(await loadImg(s.img));t.colorSpace=THREE.NoColorSpace;t.wrapS=THREE.RepeatWrapping;t.generateMipmaps=false;t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;skyTex[s.k]={t,az:s.az,frac:s.frac,el:s.el}})]);
 a.forEach((m,i)=>{arrPut(U.tA.value,i,m,TA0);m.close()});surfacePartReady()});
const fontOf=([n,w,d])=>new FontFace(n,`url(data:font/woff2;base64,${d})`,{weight:String(w)}).load();
if(!mobile){const on=(f,go)=>SLO.file(f).then(ok=>{if(ok)go()}),img=s=>ahead(s,loadImg(s)),z=s=>ahead(s,inflate_(s));
 on('data/nature.js',()=>{const N=window.WNAT;for(const k of['leaf','leafN','plant','plantN'])img(N[k]);for(const q of N.bark)ahead(q,bmp_(q,512))});
 on('data/wheels.js',()=>{for(const d of Object.values(WWHEEL.m))z(d.far.z);img(WWHEEL.atlas)});
 on('data/cars.js',()=>{for(const d of WCARS)z(d.lod.z);img(WSEAT)});
 on('data/shops.js',()=>{for(const q of WSHOPS.fonts)ahead(q[2],fontOf(q))});
 on('data/rider.js',()=>z(WRIDER.z));
 on('data/people.js',()=>{const P=WPPL;z(P.cn.z);const u=inflate_(P.z);ahead(P.z,u);ahead('bodies',u.then(u=>bodyJob(P,u)));ahead('faces',u.then(u=>createImageBitmap(new Blob([u.subarray(P.fc[0],P.fc[0]+P.fc[1])],{type:'image/webp'}),{imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'})))})}
// flat until the relief arrives (04a_relief.js)
{const d=new Uint8Array(4*NA).map((_,i)=>i%4===2||i%4===3?255:128),t=new THREE.DataArrayTexture(d,1,1,NA);t.needsUpdate=true;U.tN.value=t}
/* phones: a picture of noise as one more layer: R what vn() works out, G what fbm() does (three octaves), 128 cells a side, 4 points a cell */
const NOISE_=PHONE&&PHONE.noise?NA+3:0;if(NOISE_){const S=512,d=new Uint8ClampedArray(S*S*4),oct=(N,s)=>{const L=new Float32Array(N*N);for(let i=0;i<N*N;i++){s=(s*16807)%2147483647;L[i]=s/2147483647}const I=new Int32Array(S*2),W=new Float32Array(S);for(let i=0;i<S;i++){const u=(i+.5)/S*N,k=Math.floor(u),t=u-k;I[i*2]=k;I[i*2+1]=(k+1)%N;W[i]=t*t*(3-2*t)}return(x,y)=>{const a=I[y*2]*N,b=I[y*2+1]*N,i=I[x*2],j=I[x*2+1],w=W[x],p=L[a+i]+(L[a+j]-L[a+i])*w,q=L[b+i]+(L[b+j]-L[b+i])*w;return p+(q-p)*W[y]}},A=oct(128,11),B=oct(128,77),C_=oct(256,501),E=oct(512,9001);
 for(let y=0,o=0;y<S;y++)for(let x=0;x<S;x++,o+=4){d[o]=A(x,y)*255;d[o+1]=(B(x,y)*.5+C_(x,y)*.25+E(x,y)*.15+.019)*255;d[o+3]=255}arrPut(U.tA.value,NOISE_,new ImageData(d,S,S))}
/* shared GLSL: city height map lets glass, water and shade know what stands around them */
const HMAX=175;
/* noise worked out on the spot; for shaders that do not carry the surface pictures (03b_surfaces.js) also on phones */
const VNOWN=`float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.;a*=.5;}return s;}`;
const LMGF=`uniform sampler2D uLight,uH,uHC,uVis,uS0,uS1;uniform highp sampler2DArray tA,tN;uniform vec4 uSK;uniform vec2 uSkyTilt;uniform vec3 uE0,uE1,uSunD,uSunC,uAmb,uFog;uniform float uNight,uTime,uWet,uRefl;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
${NOISE_?`float vn(vec2 p){return textureLod(tA,vec3(p*.0078125,${NOISE_}.),0.).r;}
float fbm(vec2 p){return textureLod(tA,vec3(p*.0078125,${NOISE_}.),0.).g;}`:VNOWN}
vec2 gUV(vec2 xz){return vec2((xz.x-(${TR.x0}.))/${GW}.,1.-(xz.y+${TR.n0}.)/${GH}.);}
vec3 lampAt(vec2 xz){${PHONE?'if(uNight<=0.)return vec3(0.);/* no lamps by day */':''}vec3 l=texture2D(uLight,gUV(xz)).rgb;return l*(.38+.80*l)*vec3(1.07,.95,.75)*(min(uNight*2.2,1.)/max(uNight,.02)*(1.12-.12*uNight))/* whoever asks multiplies by uNight; but a lamp is on or off, it does not wait for the sky */;}
float hAt(vec2 xz){return textureLod(uH,gUV(xz),0.).r*${HMAX}.-10.;}
/* how much sky a point sees. The map was made from above, so beneath a roof or a bridge its first channel speaks of the roof; the second is the light that comes in from the sides there. dk: 1 on a deck, which stands clear */
float skyAt(vec3 p,float dk){if(dk>.99&&p.z>-700.)return 1.;/* of all decks only the station's have a roof */vec2 u=gUV(p.xz);vec4 v=texture2D(uVis,u),m=textureLod(uH,u,0.);float g=mix(mix(v.r,1.,dk),v.g,smoothstep(1.8,3.,m.r*${HMAX}.-10.-p.y)*step(-5.,m.g)*(1.-uNight));${/* light comes in from the sides and off the walls: by day a court or a covered yard lies in the shade, never in the dark. Only the hall under the stadium and the way under the station are as dark as they are */''}return g+.46*(1.-smoothstep(0.,.75,g))*(1.-uNight)*smoothstep(-725.,-690.,p.z)*smoothstep(195.,215.,length(p.xz-vec2(-6.,-10.)));}
vec3 deT(vec3 t){return (exp2(t*5.83289)-1.)*.25;}
vec3 skyCol(vec3 d){
 float u=atan(d.x,-d.z)*.159154943;
 float el=1.-acos(clamp(d.y,-1.,1.))*.636619772;
 /* The photographed sun travels with the astronomical one. A fractional
    linear map fixes both the zenith and horizon, including during a fade
    between two photographs with different solar elevations. */
 vec2 y=uSkyTilt*el/(1.+(uSkyTilt-1.)*max(el,0.));
 vec2 v=clamp(1.-(1.-y)*.962406,.005,.998);
 vec3 a=deT(textureLod(uS0,vec2(u+uSK.x,v.x),0.).rgb)*uE0;
 vec3 c=mix(a,deT(textureLod(uS1,vec2(u+uSK.y,v.y),0.).rgb)*uE1,uSK.z);
 float blue=clamp((c.b-c.r)/(c.b+1e-4)*1.6,0.,1.);
 c*=mix(vec3(1.),vec3(.84,.98,1.10),blue);
 if(uSK.w>.5)c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,.44);
 return mix(c,uFog,exp(-max(d.y,0.)*(uSK.w>.5?9.:13.))*.9);
}
/* what glass mirrors comes from a photograph of the sky with brownish clouds: by day they take the white of those one sees */
vec3 skyWhite(vec3 c){return mix(c,dot(c,vec3(.3,.55,.15))*vec3(.93,1.,1.10),smoothstep(.72,1.,c.r/(c.b+1e-4))*smoothstep(.30,.60,uSunD.y)*(1.-uNight)*(1.-uSK.w));}
/* a ray through the city map. uH after 18a_citymap.js: r height, a metres to the nearest tall thing (so open ground is crossed in a few strides),
   g and b the nearest wall as a real plane, which keeps reflected fronts dead straight although the map has 1 m cells */
vec4 cityRay(vec3 p,vec3 d,float j){float hl=max(length(d.xz),.03),t=1.6,pt=0.;
 for(int i=0;i<20;i++){vec3 q=p+d*t;if(q.y>150.&&d.y>0.||t>1100.)break;vec4 m=textureLod(uH,gUV(q.xz),0.);float h=m.r*${HMAX}.-10.;
  if(h>q.y){ivec2 sz=textureSize(uH,0);float cb=texelFetch(uH,clamp(ivec2(gUV(q.xz)*vec2(sz)),ivec2(0),sz-1),0).g;if(cb<-5.&&q.y<-cb-20.){pt=t;t+=(1.1+t*.03)/hl;continue;} // under a crown: look past the trunk
   float a=pt,b=t;for(int k=0;k<4;k++){float e=(a+b)*.5;vec3 r=p+d*e;if(hAt(r.xz)>r.y)b=e;else a=e;}q=p+d*b;
   ivec2 ic=clamp(ivec2(gUV(q.xz)*vec2(sz)),ivec2(0),sz-1);vec4 w=texelFetch(uH,ic,0);vec3 n=vec3(0.,1.,0.);bool wall=false,shop=false;
   if(w.g>=0.){shop=w.g>=10.;float an=shop?w.g-10.:w.g;vec2 wn=vec2(cos(an),sin(an));vec2 tc=(vec2(ic)+.5)/vec2(sz);tc=vec2(tc.x*${GW}.+(${TR.x0}.),(1.-tc.y)*${GH}.-(${TR.n0}.));float dn=dot(wn,d.xz),tp=(w.b-dot(wn,p.xz-tc))/dn;
    if(dn>0.&&t<9.){pt=t;t+=(1.2+t*.05)/hl;continue;}
    if(dn<0.&&tp>.2&&abs(tp-b)*hl<2.6+b*.05){wall=true;b=tp;q=p+d*b;n=vec3(wn.x,0.,wn.y);}}
   if(!wall){vec2 g=vec2(hAt(q.xz+vec2(2.5,0.))-hAt(q.xz-vec2(2.5,0.)),hAt(q.xz+vec2(0.,2.5))-hAt(q.xz-vec2(0.,2.5)));n=normalize(vec3(-g.x,2.5,-g.y));}
   vec3 c=textureLod(uHC,gUV(q.xz-n.xz*1.6),0.).rgb;c*=c;float gd=hAt(q.xz+n.xz*3.),vis=textureLod(uVis,gUV(q.xz+n.xz*3.),0.).r;
   if(!wall&&c.g>c.r*1.1){c*=.45+1.1*vn(q.xz*1.9+q.y*vec2(1.7,-1.3));}
   vec3 l=c*(uSunC*max(dot(n,uSunD),0.)*.31831*mix(.35,1.,vis)+uAmb*mix(.45,1.,vis)+lampAt(q.xz)*uNight*.6*exp(-max(q.y-gd,0.)*.16));
   if(wall){float px=.02+b*.0035;vec2 g=vec2(dot(q.xz,vec2(-n.z,n.x))/3.1,q.y/3.1),f=abs(fract(g)-.5);float win=smoothstep(px,-px,f.x-.27)*smoothstep(px,-px,f.y-.35);win=mix(win,.36,clamp(px*3.4-.3,0.,1.));vec3 gl=uAmb*vec3(1.1,1.,.86)*(.16+.30*h21(floor(g)+7.))+uSunC*.010;bool gf=shop&&q.y-gd<4.2;if(gf)win=max(win,step(.25,q.y-gd)*.9);
    float on=gf?.85:mix(step(.60,h21(floor(g))),.4,clamp(px*4.-.4,0.,1.));l=mix(l,gl,win*.75)+win*on*uNight*(gf?mix(vec3(1.,.82,.58),vec3(.80,.90,1.),step(.8,h21(vec2(floor(g.x/3.),3.))))*.60:vec3(1.,.68,.38)*.55);}
   return vec4(l,b);}
  pt=t;float st=max(m.a-1.,1.3+t*.055)/hl;if(d.y<0.)st=min(st,max((q.y-h)/-d.y,.4)+.25);t+=st;}
 return vec4(0.,0.,0.,-1.);}
vec3 envRay(vec3 p,vec3 d,float j){vec4 c=uRefl>.5?cityRay(p,d,j):vec4(-1.);if(c.w>0.)return mix(c.rgb,uFog,1.-exp(-c.w*.00028));return skyCol(d)+uSunC*smoothstep(.99955,.99985,dot(d,uSunD))*28.;}
/* how much sky a wall point sees */
float wallVis(vec3 p,vec3 n){${PHONE?'float m_=0.;for(int i=0;i<3;i++){float r=6.+float(i*i)*17.;m_=max(m_,(hAt((p+n*r).xz)-p.y)/r);}m_=1./sqrt(1.+m_*m_);return m_+.24*(1.-smoothstep(0.,.6,m_))*(1.-uNight);/* phones look straight ahead only, not to either side as well */':''}vec3 t=vec3(-n.z,0.,n.x);float o=0.;for(int k=-1;k<=1;k++){vec3 d=normalize(n+t*float(k)*.9);float m=0.;for(int i=0;i<3;i++){float r=6.+float(i*i)*17.;m=max(m,(hAt((p+d*r).xz)-p.y)/r);}o+=1./sqrt(1.+m*m);}o/=3.;return o+.24*(1.-smoothstep(0.,.6,o))*(1.-uNight);${/* the houses across a court throw light back */''}}
vec3 surfA(float l,vec2 uv){vec3 a=pow(texture(tA,vec3(uv,l)).rgb,vec3(2.2))*4.;vec3 b=pow(texture(tA,vec3(uv*.137+.37,l)).rgb,vec3(2.2))*4.;return a*mix(vec3(1.),vec3(dot(b,vec3(.333))),.45);}
`;
/* phones: the walk through the city is made once for all glass (20x_mirror.js), and everybody else reads its picture: in the direction where the ray would arrive if everything stood a good way off. (Correcting that by the true distance was tried: roofs against the sky got teeth.) */
const LMG=PHONE&&PHONE.mirror?LMGF.slice(0,LMGF.indexOf('/* a ray through the city map.'))+`uniform sampler2D uPa;uniform vec4 uPc,uPd;
/* the ball of directions folded onto a square: no angles to work out */
vec4 pan(vec3 d,float half_){d/=abs(d.x)+abs(d.y)+abs(d.z);vec2 o=d.y<0.?(1.-abs(d.zx))*vec2(d.x<0.?-1.:1.,d.z<0.?-1.:1.):d.xz;return textureLod(uPa,vec2(.5*(half_+.5+.498*o.x),.5+.498*o.y),0.);}
vec4 cityRay(vec3 p,vec3 d,float j){if(uPd.w<0.)return vec4(-1.);vec3 q=p-uPd.xyz,e=d*(30.+2.*length(q));vec4 c=pan(q+e,uPd.w);if(uPc.w<1.)c=mix(pan(p-uPc.xyz+e,1.-uPd.w),c,uPc.w);if(c.a>880.)c.a=-1.;return c;}
vec3 envRay(vec3 p,vec3 d,float j){vec4 c=cityRay(p,d,j);if(uPd.w<0.)c.rgb=skyCol(d);return c.w>0.?c.rgb:c.rgb+uSunC*smoothstep(.99955,.99985,dot(d,uSunD))*28.;}
`+LMGF.slice(LMGF.indexOf('/* how much sky a wall point sees */')):LMGF;
