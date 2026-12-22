/* ---------- trees: grown branch by branch, dressed with sprays of scanned leaves ----------
   Every species and variant lives in one float texture, and one instanced draw per level of detail reads its vertices from there:
   sixteen different trees cost the same number of draw calls as one. */
tick('Planting trees where the laser found them…');
await SLO.file('wembley-nature.js');
// packed data: base64 to bytes, then inflated. Many at once, and the loops that unpack them are plain functions, so the engine compiles them once
const unB64=Uint8Array.fromBase64?s=>Uint8Array.fromBase64(s):s=>{const t=atob(s),n=t.length,u=new Uint8Array(n);for(let i=0;i<n;i++)u[i]=t.charCodeAt(i);return u},inflate=async s=>new Uint8Array(await new Response(new Blob([unB64(s)]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer()),
/* finer versions of things that already stand there: fetched once the ride has begun, one after another (?full: before it), and put in place of the first ones between two frames */
LATER=[],
/* work that draws n numbers from the town's random stream but may be done later: the stream moves on now as if it had been done, and the work gets the numbers it would have had */
drawn=(n,fn)=>{const s=_s;for(let i=0;i<n;i++)rnd();const after=_s;return()=>{const k=_s;_s=s;fn();if(_s!==after){let q=s,c=0;while(q!==_s&&c<1e6){q=(q*16807)%2147483647;c++}console.warn('drawn: wrong count',n,'is',c)};_s=k}},
calm=()=>SLO.full?null:new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0))),laterGo=async()=>{while(!SLO.full&&!window.PLAY)await calm();for(const f of LATER)try{await f()}catch(e){console.error('later',e)}},
unzig=v=>v>>>1^-(v&1),
// numbers stored as low bytes then high bytes, sign folded into the lowest bit
unz16=(b,o,n,i)=>unzig(b[o+i]|b[o+n+i]<<8);
const NAT=window.WNAT,natT={},GROVES=[],NATF=[];
{const im=async(s,srgb)=>{const t=new THREE.Texture(await loadImg(s));t.colorSpace=srgb?THREE.SRGBColorSpace:THREE.NoColorSpace;t.anisotropy=4;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.needsUpdate=true;return t};[natT.leaf,natT.leafN,natT.plant,natT.plantN]=await Promise.all([im(NAT.leaf,true),im(NAT.leafN),im(NAT.plant,true),im(NAT.plantN)]);natT.bark=await arrTex(NAT.bark,mobile?256:512);
 if(!LITE)LATER.push(async()=>{await SLO.file('wembley-nature2.js');for(const k of['plantN','leafN','plant','leaf']){const m=await loadImg(WNAT2[k]);await m.decode();await calm();const t=natT[k];t.dispose();t.source=new THREE.Source(m);t.needsUpdate=true;renderer.initTexture(t);await calm()}window.WNAT2=null})}
// own random stream, so planting never shifts the rest of the town
// (x*16807)%(2^31-1) without the slow remainder: the product is exact in a double, so one rounded division and a correction give the same number
/* the number a stream stands at lives in a typed array: kept in a plain variable, every draw would make a new number object */
const NS=new Float64Array([4242]);Object.defineProperty(globalThis,'_ns',{configurable:true,get:()=>NS[0],set:v=>{NS[0]=v}});const lehm=s=>{const p=s*16807,r=p-Math.floor(p*4.656612875245797e-10)*2147483647;return r<0?r+2147483647:r>=2147483647?r-2147483647:r},lehmer=s=>{const S=new Float64Array([s]);return()=>(S[0]=lehm(S[0]))/2147483647},nr=()=>(NS[0]=lehm(NS[0]))/2147483647,nu=(a,b)=>a+(b-a)*nr();
const LEAFN=(w='vT.xyz',k='.72')=>`vec3 faceDirection=vec3(0.,0.,1.);vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;vec3 leafN;{vec3 q0=dFdx(${w}),q1=dFdy(${w});vec2 s0=dFdx(vMapUv),s1=dFdy(vMapUv);vec3 gn=normalize(cross(q0,q1));vec3 VV0=normalize(cameraPosition-${w});if(dot(gn,VV0)<0.)gn=-gn;float dt=s0.x*s1.y-s1.x*s0.y;vec3 tt=normalize((q0*s1.y-q1*s0.y)*sign(dt)+1e-7),bb=normalize((q1*s0.x-q0*s1.x)*sign(dt)+1e-7);vec3 mn=texture2D(tNrm,vMapUv).xyz*2.-1.;leafN=normalize(tt*mn.x+bb*mn.y+gn*max(mn.z,.25));float nk=clamp(1.15-length(cameraPosition-${w})*.012,.22,${k});normal=normalize(mix(normal,normalize((viewMatrix*vec4(leafN,0.)).xyz),nk));}`,
VTW=1024,
/* geometry packed as three texels a vertex: [x y z flex] [nx ny nz shade] [u v phase flutter] */
packVT=list=>{const vn=Math.max(...list.map(a=>a.length/12)),n=list.length,h=Math.ceil(vn*3*n/VTW),d=new Float32Array(VTW*h*4);list.forEach((a,i)=>d.set(a,i*vn*12));const t=new THREE.DataTexture(d,VTW,h,THREE.RGBAFormat,THREE.FloatType);t.minFilter=t.magFilter=THREE.NearestFilter;t.generateMipmaps=false;t.needsUpdate=true;return{t,vn}},
VTV=`uniform highp sampler2D tV;uniform float uVN,uTime;attribute vec4 iV;varying vec4 vI;varying vec4 vT;varying float vSh;
void vtx(out vec4 a,out vec4 b,out vec4 c){int k=(int(iV.x+.5)*int(uVN+.5)+gl_VertexID)*3;a=texelFetch(tV,ivec2(k%${VTW},k/${VTW}),0);b=texelFetch(tV,ivec2((k+1)%${VTW},(k+1)/${VTW}),0);c=texelFetch(tV,ivec2((k+2)%${VTW},(k+2)/${VTW}),0);}
/* boughs swing slowly and together, twigs quiver on their own; both follow gusts that cross the park */
vec3 windy(vec3 p,float flex,float ph,float fl,vec3 o,float H){float g=.55+.45*sin(uTime*.31+o.x*.021-o.z*.017)+.25*sin(uTime*.83+o.x*.05);float s=iV.y*6.28;
 float a=sin(uTime*1.05+s+ph*6.28)*.6+sin(uTime*1.9+ph*17.+s)*.28;p.x+=g*(.0042*p.y*p.y*(1.2+sin(uTime*.9+s))+a*flex*.014);p.z+=g*(.0030*p.y*p.y*sin(uTime*.7+s*2.)+a*flex*.009);p.y+=g*flex*.010*sin(uTime*1.3+ph*11.+s);
 float q=fl*g*.0035*min(1.,9./H);p+=q*vec3(sin(uTime*6.1+ph*61.),sin(uTime*7.3+ph*37.+fl*2.),cos(uTime*5.3+ph*47.));return p;}
`,vtPatch=(m,vt,frag,rep,extra='',lift='')=>{m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,{tV:{value:vt.t},uVN:{value:vt.vn},tNrm:{value:m.userData.nrm||null},tBk:{value:natT.bark},uLf:{value:(m.userData.k||'')[0]==='B'?1:.96}});
 const uvs=s.vertexShader.includes('#include <uv_vertex>');s.vertexShader=VTV+s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\nvec4 a0,a1,a2;vtx(a0,a1,a2);vI=iV;vSh=a1.w;'+(extra||'')).replace('#include <beginnormal_vertex>','vec3 objectNormal=a1.xyz;').replace('#include <begin_vertex>','vec3 transformed=windy(a0.xyz,a0.w,a2.z,a2.w,instanceMatrix[3].xyz,length(instanceMatrix[1].xyz));\nvT=vec4((instanceMatrix*vec4(transformed,1.)).xyz,a1.w);');
 s.fragmentShader='varying vec4 vI,vT;varying float vSh;uniform sampler2D tNrm;'+frag+'\n'+s.fragmentShader;for(const k in rep)s.fragmentShader=s.fragmentShader.replace(`#include <${k}>`,rep[k])};m.customProgramCacheKey=()=>'vt'+frag.length+'_'+extra.length+'_'+Object.values(rep).join('').length;return m},
FADE='float dq=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));if(vI.z>=0.?dq>vI.z:dq<=-vI.z)discard;',
/* leaves: scanned colour, leaf-level normals, light coming through from behind */
leafMat=(vt,k='')=>{const m=M(0xffffff,.55,0,{map:natT.leaf,alphaTest:.42,side:2});m.alphaToCoverage=true;m.userData.nrm=natT.leafN;m.userData.k=k;
 vtPatch(m,vt,'uniform float uLf;'+LMG,{'map_fragment':'diffuseColor*=texture2D(map,vMapUv,.8);','clipping_planes_fragment':'#include <clipping_planes_fragment>\n'+FADE,
  'alphatest_fragment':'{vec2 tz=vMapUv*2048.;float lod=max(0.,.5*log2(max(dot(dFdx(tz),dFdx(tz)),dot(dFdy(tz),dFdy(tz)))));diffuseColor.a*=1.+lod*.17;}\n#include <alphatest_fragment>',
  'color_fragment':'#include <color_fragment>\n float ls=vn(vT.xz*.9+vT.y*vec2(.7,-.6)+vI.y*37.);diffuseColor.rgb*=mix(vec3(.84,.88,.90),vec3(1.14,1.10,.92),ls);{float lg=dot(diffuseColor.rgb,vec3(.3,.6,.1));diffuseColor.rgb=mix(vec3(lg),diffuseColor.rgb,.95)*vec3(1.24,1.18,.98)*uLf;}',
  'normal_fragment_begin':LEAFN(),
  'normal_fragment_maps':'','aomap_fragment':`float gvis=texture2D(uVis,gUV(vT.xz)).r;float cao=mix(.60,1.15,vSh);reflectedLight.indirectDiffuse*=mix(.45,1.,gvis)*cao;reflectedLight.directDiffuse*=mix(.64,1.,vSh);reflectedLight.indirectSpecular*=.55*cao;
   {vec3 VV=normalize(cameraPosition-vT.xyz);float back=max(-dot(leafN,uSunD),0.);float thr=.35+.65*pow(max(dot(-VV,uSunD),0.),3.);vec3 tc=pow(diffuseColor.rgb,vec3(.82))*mix(vec3(.75,.55,.45),vec3(1.02,1.10,.52),smoothstep(-.02,.03,diffuseColor.g-diffuseColor.r));
   #if NUM_DIR_LIGHTS > 0
   reflectedLight.directDiffuse+=tc*directLight.color*back*thr*.85*mix(.5,1.,vSh);
   #endif
   reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.95,1.05,.7)*uAmb*.42*(.4+.6*vSh);}`,
  'roughnessmap_fragment':'float roughnessFactor=mix(.56,.30,uWet);','emissivemap_fragment':'totalEmissiveRadiance+=mix(vec3(dot(diffuseColor.rgb,vec3(.33))),diffuseColor.rgb,.7)*lampAt(vT.xz)*uNight*.16*mix(.25,1.,vSh)*smoothstep(12.,1.,vT.y-vI.w);'},'vMapUv=a2.xy;');return m},
leafDepth=vt=>{const m=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:natT.leaf,alphaTest:.42,side:2});return vtPatch(m,vt,'',{},'vMapUv=a2.xy;')},
barkMat=vt=>vtPatch(M(0xffffff,.92,0),vt,'varying vec4 vB;varying vec2 vB2;uniform highp sampler2DArray tBk;'+LMG,{'clipping_planes_fragment':'#include <clipping_planes_fragment>\n'+FADE,
 'color_fragment':`#include <color_fragment>
 float ly=floor(vB.w+.5);vec3 bk=pow(texture(tBk,vec3(vB.xy,min(ly,3.))).rgb,vec3(2.2));float bl=dot(bk,vec3(.33));
 if(ly>3.5){float ln=vn(vec2(vB.x*2.3,vB.y*13.)),bl2=smoothstep(.62,.80,ln*.7+vn(vec2(vB.x*5.,vB.y*30.))*.45);bk=mix(vec3(.52,.49,.44)*(.8+.35*vn(vB.xy*vec2(3.,9.))),vec3(.055,.048,.045),bl2);bk=mix(bk,vec3(.10,.085,.07),smoothstep(.9,.0,vT.y-vI.w)*.55*vn(vB.xy*6.));}
 else if(ly<.5){vec2 q=vB.xy*vec2(5.2,9.4)+vI.y*vec2(9.,31.);q+=vec2(vn(q*1.7+3.),vn(q*1.9+17.))*.9;float a_=vn(q),b_=vn(q*1.45+21.),c_=vn(q*2.3+47.),lo=smoothstep(2.6,.3,vT.y-vI.w),tx=dot(bk,vec3(.33))/.16;vec3 sk=mix(vec3(.225,.215,.160),vec3(.165,.160,.130),b_);
  sk=mix(sk,vec3(.310,.292,.215),smoothstep(.58,.63,a_-.10*lo)*.8);sk=mix(sk,vec3(.250,.245,.175),smoothstep(.60,.66,b_-.05*lo)*.7);sk=mix(sk,vec3(.140,.120,.094),smoothstep(.60,.66,c_+.10*lo)*.75);bk=sk*(.80+.30*clamp(tx,.3,1.6));bk*=1.-.13*smoothstep(.030,.0,abs(a_-.10*lo-.60));bk*=.82+.36*vn(vB.xy*vec2(30.,17.));}
 float gr=smoothstep(.55,.0,vT.y-vI.w);bk*=mix(vec3(1.),vec3(.62,.66,.50),gr*.6);bk=mix(bk,vec3(.055,.075,.03),.55*smoothstep(.55,.75,vn(vB.xy*vec2(1.7,1.1)+11.))*smoothstep(-.2,.7,normalize(vNormal).y*.3+vn(vB.xy*3.))*step(.5,ly));
 /* city bark is grey-brown and dusty: never orange */{float g=dot(bk,vec3(.30,.55,.15));bk=mix(vec3(g)*vec3(1.05,1.,.92),bk,.36);bk=min(bk,vec3(.42,.40,.36))*(ly<.5?1.:.85);}
 diffuseColor.rgb*=bk*mix(.45,1.,vSh)*(1.-.35*uWet);`,
 'normal_fragment_maps':`{float hh=dot(texture(tBk,vec3(vB.xy,min(ly,3.))).rgb,vec3(.33))*step(ly,3.5)*(ly<.5?.010:.030);vec3 vp=-vViewPosition;vec3 sx=dFdx(vp),sy=dFdy(vp);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec3 gg=sign(dt)*(dFdx(hh)*r1+dFdy(hh)*r2);normal=normalize(mix(normal,normalize(abs(dt)*normal-gg),clamp(1.3-length(vViewPosition)*.05,0.,1.)));}`,
 'aomap_fragment':'float gvis=texture2D(uVis,gUV(vT.xz)).r;'+VIS,'emissivemap_fragment':'totalEmissiveRadiance+=diffuseColor.rgb*lampAt(vT.xz)*uNight*.30*smoothstep(12.,0.,vT.y-vI.w);'},'float iH=length(instanceMatrix[1].xyz);vB=vec4(a2.x*iH*1.1,a2.y*iH*.42,0.,0.);vB.w=floor(iV.x*.5)<.5?0.:floor(iV.x*.5)<1.5?4.:floor(iV.x*.5)<4.5&&floor(iV.x*.5)>3.5?3.:floor(iV.x*.5)<5.5&&floor(iV.x*.5)>4.5?2.:1.;');
const barkFix=m=>{const f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);s.vertexShader='varying vec4 vB;varying vec2 vB2;'+s.vertexShader};return m};
/* species: [clear stem, limbs, limb length, steep at base, steep at top, crown shape, droop, spray cell, far cell, spray size, sprays bend down, trunk radius] */
const SPEC=[
 {n:'plane',cl:.25,nl:25,R:.375,e0:.42,e1:1.2,sh:t=>Math.sin(Math.PI*(.24+t*.70))**.62,dr:.05,c:0,f:10,s:.098,hg:.35,tr:.0162},
 {n:'birch',cl:.20,nl:24,R:.215,e0:.55,e1:1.2,sh:t=>Math.sin(Math.PI*(.16+t*.80))**.8,dr:-.30,c:1,f:11,s:.092,hg:.95,tr:.0105},
 {n:'hornbeam',cl:.20,nl:24,R:.235,e0:.85,e1:1.3,sh:t=>Math.sin(Math.PI*(.24+t*.72))**.6,dr:.16,c:2,f:10,s:.088,hg:.1,tr:.0130},
 {n:'maple',cl:.22,nl:23,R:.34,e0:.40,e1:1.1,sh:t=>Math.sin(Math.PI*(.24+t*.70))**.55,dr:.08,c:3,f:10,s:.094,hg:.2,tr:.0145},
 {n:'cherry',cl:.24,nl:22,R:.36,e0:.45,e1:.95,sh:t=>Math.sin(Math.PI*(.26+t*.64))**.6,dr:.02,c:4,f:10,s:.094,hg:.3,tr:.0150},
 {n:'pine',cl:.42,nl:17,R:.255,e0:.15,e1:.9,sh:t=>Math.sin(Math.PI*(.20+t*.74))**.6,dr:.10,c:5,f:12,s:.105,hg:-.7,tr:.0170},
 {n:'willow',cl:.20,nl:16,R:.36,e0:.6,e1:1.1,sh:t=>Math.sin(Math.PI*(.28+t*.62))**.6,dr:-.55,c:6,f:11,s:.13,hg:1.7,tr:.0190},
 {n:'plum',cl:.22,nl:14,R:.30,e0:.55,e1:1.1,sh:t=>Math.sin(Math.PI*(.24+t*.68))**.6,dr:.05,c:9,f:9,s:.095,hg:.15,tr:.0140}],
 V_=(x,y,z)=>new V3(x,y,z),cellUV=c=>[(c%4)/4,1-(Math.floor(c/4)+1)/4];
// one foliage card: stem at the twig, folded along its midrib
function card(A,p,d,nn,size,cell,cn,sh,flex,ph,fold){const y=d.clone().normalize(),x=new V3().crossVectors(y,nn);if(x.lengthSq()<1e-4)x.set(1,0,0);x.normalize();const z=new V3().crossVectors(x,y),[u0,v0]=cellUV(cell),e=.004,put=(a,b,l)=>{const q=p.clone().addScaledVector(x,(a-.5)*size).addScaledVector(y,(b-.02)*size).addScaledVector(z,l*size),n=cn.clone().addScaledVector(x,(a-.5)*.7).addScaledVector(y,(b-.4)*.4).normalize();A.push(q.x,q.y,q.z,flex*(1+b*.4),n.x,n.y,n.z,sh,u0+e+(.25-2*e)*a,v0+.25-e-(.25-2*e)*(1-b),ph,.3+b*.7+Math.abs(a-.5))};
 // v runs from the stem (bottom of the picture) upward
 if(fold){for(const[a,b,l]of[[0,0,-fold],[.5,0,0],[1,0,-fold],[0,1,-fold*1.6],[.5,1,-fold*.6],[1,1,-fold*1.6]])put(a,b,l)}else for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]])put(a,b,0)}
function limbTube(A,P,r0,r1,k,ph,fx,v0=0){let L=v0;const M_=P.length,o=A.length/12;for(let i=0;i<M_;i++){const d=P[Math.min(i+1,M_-1)].clone().sub(P[Math.max(i-1,0)]).normalize(),a=(Math.abs(d.y)>.93?V_(1,0,0):V_(0,1,0)).cross(d).normalize(),b=new V3().crossVectors(d,a),t=i/(M_-1),r=lerp(r0,r1,t);if(i)L+=P[i].distanceTo(P[i-1]);for(let j=0;j<=k;j++){const g=j/k*6.28319,cx=Math.cos(g),sx=Math.sin(g),nx=a.x*cx+b.x*sx,ny=a.y*cx+b.y*sx,nz=a.z*cx+b.z*sx;A.push(P[i].x+nx*r,P[i].y+ny*r,P[i].z+nz*r,fx*t*t,nx,ny,nz,1,Math.round(Math.max(1,r0*6.283*1.1*9/1.1*4))/4*j/k*.12*1,L,ph,0)}}
 const I=[];for(let i=0;i<M_-1;i++)for(let j=0;j<k;j++){const q=o+i*(k+1)+j;I.push(q,q+1,q+k+2,q,q+k+2,q+k+1)}return I}
function growTree(S_,sd,lod){_ns=1000+sd*777;const Wd=[],WI=[],tw=[],tr=S_.tr,wob=[nu(-1,1),nu(-1,1),nu(0,6),nu(0,6)],top=.965,ax=t=>V_(Math.sin(t*4.2+wob[2])*.012*wob[0]*t*3+wob[1]*.03*t*t,t*top,Math.sin(t*3.6+wob[3])*.012*t*3);
 const TP=[];for(let i=0;i<=(lod?5:11);i++){const t=i/(lod?5:11);TP.push(ax(t))}TP[0].y=-.02;
 {// root flare, then a steady taper into the leader
  const k=lod?(lod>1?4:5):9,P=lod?TP:[V_(0,-.02,0),V_(0,.012,0),V_(0,.045,0),...TP.slice(1)];const o=Wd.length/12;let L=0;P.forEach((p,i)=>{if(i)L+=p.distanceTo(P[i-1]);const t=clamp(p.y/top,0,1),r=Math.max(.0016,tr*(1-t)**.85*(1+(lod?0:.75*Math.exp(-p.y*34))));for(let j=0;j<=k;j++){const g=j/k*6.28319,fl=1+(lod?0:.16*Math.sin(g*4+sd)*Math.exp(-p.y*30));Wd.push(p.x+Math.cos(g)*r*fl,p.y,p.z+Math.sin(g)*r*fl,0,Math.cos(g),.05,Math.sin(g),1,j/k*Math.max(1,Math.round(tr*6.28*8*1.1))/8*1,L,0,0)}});for(let i=0;i<P.length-1;i++)for(let j=0;j<k;j++){const q=o+i*(k+1)+j;WI.push(q,q+k+2,q+1,q,q+k+1,q+k+2)}}
 const az0=nu(0,6.28),lop=nu(0,6.28);
 for(let i=0;i<(lod>1?0:S_.nl);i++){const t=(i+.5)/S_.nl,y=S_.cl+(1-S_.cl)*Math.pow(t,.92)*.93,p0=ax(y/top),az=az0+i*2.39996+nu(-.35,.35),len=S_.R*S_.sh(t)*nu(.74,1.14)*(1+.16*Math.cos(az-lop)),ph=nr();if(len<.03)continue;let el=lerp(S_.e0,S_.e1,t)+nu(-.12,.12);const P=[p0],a2={v:az},n=6;let q=p0.clone();
  for(let s=0;s<n;s++){el+=S_.dr*(s/n)*.9+nu(-.10,.10);a2.v+=nu(-.16,.16);q=q.clone().add(V_(Math.cos(a2.v)*Math.cos(el),Math.sin(el),Math.sin(a2.v)*Math.cos(el)).multiplyScalar(len/n));P.push(q)}
  const r0=Math.max(.0022,tr*(1-y)**.8*.52);WI.push(...limbTube(Wd,lod?[P[0],P[3],P[6]]:P,r0,.0012,lod?3:5,ph,len));
  const ns=lod?3:5;for(let s=0;s<ns;s++){const u=.30+.62*(s+.4)/ns,f=u*n,z=Math.min(n-1,f|0),b0=P[z].clone().lerp(P[z+1],f-z),d=P[z+1].clone().sub(P[z]).normalize(),sd_=s%2?1:-1,side=new V3().crossVectors(d,V_(0,1,0)).normalize().multiplyScalar(sd_*nu(.7,1.2)),l2=len*nu(.34,.52)*(1.15-u*.5);const Q_=[b0];let c=b0.clone(),dd=d.clone().multiplyScalar(.7).add(side).add(V_(0,nu(-.1,.55),0)).normalize();for(let k=0;k<3;k++){dd.y+=S_.dr*.35+nu(-.08,.08);dd.normalize();c=c.clone().addScaledVector(dd,l2/3);Q_.push(c)}
   if(!lod)WI.push(...limbTube(Wd,Q_,Math.max(.0013,r0*.42),.0008,3,ph,len*.8));tw.push([Q_,ph,len*(.5+u*.5),l2])}
  tw.push([P.slice(3),ph,len,len*.5])}
 tw.push([[ax(.90),ax(.95),ax(.995)],.5,.05,.09]);return{Wd,WI,tw}}
// a skeleton is grown once and shared by its wood and every level of its leaves
const GROWN=new Map(),grown=(S_,sd,l)=>{const k=sd*4+l;let t=GROWN.get(k);if(!t)GROWN.set(k,t=growTree(S_,sd,l));return t};
function leafSet(S_,sd,lod,N){const{tw}=grown(S_,sd,0),A=[],tot=tw.reduce((a,t)=>a+t[3],0),cy=(S_.cl+1)/2+.02,hy=(1-S_.cl)/2+.03,mk=[1,1.75,2.75,4.1][lod];_ns=555+sd*31;let n=0;const L=[];for(const t of tw)for(let i=0,c=Math.max(1,Math.round(N*1.25*t[3]/tot));i<c;i++)L.push([t,(i+nr()*.7)/c]);
 // keep an even subset when fewer cards are wanted
 while(L.length>N)L.splice(nr()*L.length|0,1);
 /* leaf standing over a point: near and above, thinning out sideways */const at=([[P],u])=>{const g=(.12+.86*u)*(P.length-1),z=Math.min(P.length-2,g|0);return P[z].clone().lerp(P[z+1],g-z)},pn=Math.min(170,L.length),pt=new Float32Array(pn*3);for(let i=0;i<pn;i++){const q=at(L[i*L.length/pn|0]);pt[i*3]=q.x;pt[i*3+1]=q.y;pt[i*3+2]=q.z}const OCC=p=>{let o=0;const x=p.x,y=p.y,z=p.z;for(let i=0;i<pn*3;i+=3){const dy=pt[i+1]-y;if(dy<.015||dy>.30)continue;const a=pt[i]-x,b=pt[i+2]-z,r=.05+dy*.55,w=(a*a+b*b)/(r*r);if(w<1)o+=1-w}return .50+.62*Math.exp(-o*220/pn*.17)};
 for(const[[P,ph,fx],u]of L){const f=.12+.86*u,g=f*(P.length-1),z=Math.min(P.length-2,g|0),p=P[z].clone().lerp(P[z+1],g-z),d=P[z+1].clone().sub(P[z]).normalize(),o=V_(p.x*2.4,(p.y-cy)*1.1,p.z*2.4),rr=Math.hypot(p.x,p.z)/(S_.R*1.02),hh=(p.y-cy)/hy,env=clamp(Math.hypot(rr,hh*.9),0,1.15);const dir=d.multiplyScalar(.9).add(V_(nu(-.6,.6),nu(-.35,.45)-S_.hg,nu(-.6,.6))).add(o.clone().normalize().multiplyScalar(.5)),nn=o.clone().normalize().add(V_(nu(-.7,.7),nu(.1,1.0),nu(-.7,.7))),sh=clamp((.06+.90*env**2.2+.16*hh)*OCC(p),.03,1),cn=o.clone().normalize().multiplyScalar(.85).add(V_(0,.35,0)).normalize();
  let pos=p;if(lod)pos=p.clone().addScaledVector(dir.clone().normalize(),-S_.s*mk*.42);
  card(A,pos,dir,nn,S_.s*mk*nu(.78,1.2),lod?(lod===1&&nr()<.5?S_.c:S_.f):S_.c,cn,sh,fx,ph+nr()*.12,lod?0:nu(.05,.16));n++}return A}
const CI=[[0,1,4,0,4,3,1,2,5,1,5,4],[0,1,3,0,3,2]],
 vtGeo=(vn,idx)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(vn*3),3));g.setIndex(idx);g.boundingSphere=new THREE.Sphere(new V3(),1e5);return g},
 cardIdx=(n,fold)=>{const I=[],q=CI[fold?0:1],k=fold?6:4;for(let i=0;i<n;i++)for(const j of q)I.push(i*k+j);return I};
/* a grove: items sorted into cells, each frame spread over the levels of detail with a dithered cross-fade */
class Grove{constructor(items,levels,cell=24){this.L=levels;this.it=items;this.n=items.length;this.cells=[];const G=new Map(),o=new THREE.Object3D();this.M=new Float32Array(this.n*16);this.C=new Float32Array(this.n*3);items.forEach((t,i)=>{o.position.set(t.x,t.y,-t.n);o.rotation.set(t.lx||0,t.r,t.lz||0);o.scale.set(t.w,t.h,t.w);o.updateMatrix();this.M.set(o.matrix.elements,i*16);this.C.set(t.c,i*3);const k=Math.floor(t.x/cell)*9999+Math.floor(t.n/cell);let g=G.get(k);if(!g)G.set(k,g=[]);g.push(i)});
  for(const g of G.values()){let a=[1e9,1e9,1e9],b=[-1e9,-1e9,-1e9];for(const i of g){const t=items[i],r=t.w*.5;a=[Math.min(a[0],t.x-r),Math.min(a[1],t.y),Math.min(a[2],-t.n-r)];b=[Math.max(b[0],t.x+r),Math.max(b[1],t.y+t.h),Math.max(b[2],-t.n+r)]}this.cells.push({g,x:(a[0]+b[0])/2,y:(a[1]+b[1])/2,z:(a[2]+b[2])/2,r:Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])/2})}
  for(const l of levels){l.v=new THREE.InstancedBufferAttribute(new Float32Array(this.n*4),4);l.v.setUsage(THREE.DynamicDrawUsage);l.ms=l.parts.map(([g,m,dm])=>{g.setAttribute('iV',l.v);const q=new THREE.InstancedMesh(g,m,this.n);q.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(this.n*3),3);q.instanceMatrix.setUsage(THREE.DynamicDrawUsage);q.instanceColor.setUsage(THREE.DynamicDrawUsage);if(dm)q.customDepthMaterial=dm;q.castShadow=l.sh!==false;q.receiveShadow=true;q.frustumCulled=false;q.userData={live:1,x:'grove'};q.count=0;scene.add(q);return q});for(const q of l.ms.slice(1)){q.instanceMatrix=l.ms[0].instanceMatrix;q.instanceColor=l.ms[0].instanceColor}}
  this.lp=new V3(1e9,0,0);this.lq=new THREE.Quaternion();GROVES.push(this)}
 put(l,i,f){const k=l.c++,A=l.ms[0].instanceMatrix.array,B=l.ms[0].instanceColor.array,V=l.v.array,M_=this.M,t=this.it[i];for(let j=0,a=k*16,b=i*16;j<16;j++)A[a+j]=M_[b+j];B[k*3]=this.C[i*3];B[k*3+1]=this.C[i*3+1];B[k*3+2]=this.C[i*3+2];V[k*4]=t.v;V[k*4+1]=t.s;V[k*4+2]=f;V[k*4+3]=t.y}
 update(p,q){if(p.distanceToSquared(this.lp)<.0025&&Math.abs(q.dot(this.lq))>.9999995)return;this.lp.copy(p);this.lq.copy(q);const L=this.L,only=L[0].only??1e9;for(const l of L)l.c=0;
  for(const c of this.cells){const dx=c.x-p.x,dy=c.y-p.y,dz=c.z-p.z,dc=Math.sqrt(dx*dx+dy*dy+dz*dz)-c.r,last=L[L.length-1];if(dc>last.d1||!camSees(c.x,c.y,c.z,c.r+(dc<70?16:dc<170?6:1)))continue;
   for(const i of c.g){const t=this.it[i],x=t.x-p.x,y=t.y+t.h*.5-p.y,z=-t.n-p.z,d=Math.sqrt(x*x+y*y+z*z);if(!camSees(t.x,t.y+t.h*.5,-t.n,t.h*.62+(d<60?14:d<150?5:1)))continue;
    for(let k=t.v>only?1:0;k<L.length;k++){const l=L[k],d0=k===1&&t.v>only?0:l.d0;if(d<d0-l.b0||d>=l.d1)continue;let f=1;if(d<d0)f=-(d0-d)/l.b0;else if(d>l.d1-l.b1)f=(l.d1-d)/l.b1;if(f===0)f=1e-3;this.put(l,i,f)}}}
  for(const l of L){const n=l.c;for(const m of l.ms){m.count=n;m.visible=n>0}if(!n)continue;for(const[a,s]of[[l.ms[0].instanceMatrix,16],[l.ms[0].instanceColor,3],[l.v,4]]){a.clearUpdateRanges();a.addUpdateRange(0,n*s);a.needsUpdate=true}}}}
{const N=mobile?[260,96,30,16]:[840,290,78,26],kinds=[];SPEC.forEach((s,i)=>{for(const v of[0,1])kinds.push([s,i*2+v])});
 const HAS=SLO.full?99:1/* the last variant that has its close-up leaves from the start: planes, which line Olympic Way */,lv=[0,1,2,3].map(l=>packVT(kinds.map(([s,sd],i)=>!l&&i>HAS?[]:leafSet(s,sd,l,N[l])))),wd=[0,1,2].map(l=>{const T=kinds.map(([s,sd])=>grown(s,sd,l)),mx=Math.max(...T.map(t=>t.WI.length));/* every variant shares one index pattern, so expand to plain triangles */const vt=packVT(T.map(t=>{const o=new Array(t.WI.length*12);t.WI.forEach((q,k)=>{for(let j=0;j<12;j++)o[k*12+j]=t.Wd[q*12+j]});return o}));vt.idx=Array.from({length:mx},(_,i)=>i);return vt});
 const leafP=l=>[vtGeo(lv[l].vn,cardIdx(N[l],l===0)),leafMat(lv[l],'L'+l),leafDepth(lv[l])],woodP=l=>[vtGeo(wd[l].vn,wd[l].idx),barkFix(barkMat(wd[l])),vtPatch(new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking}),wd[l],'',{},' ')];
 const noTree=[BQ,...D.station.hall.map(pts),...D.station.can.map(c=>pts(c.p)),pts([-55,762,-15,762,-5,790,-60,790])];const RD=D.lines.filter(l=>['primary','secondary','tertiary','unclassified','residential','primary_link','tertiary_link'].includes(l.c)),RBB=RD.map(l=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(let i=0;i<l.p.length;i+=2){a=Math.min(a,l.p[i]);c=Math.max(c,l.p[i]);b=Math.min(b,l.p[i+1]);d=Math.max(d,l.p[i+1])}const w=l.w/2+1;return[a-w,b-w,c+w,d+w]}),offRoad=t=>{for(let k=0;k<3;k++)for(let li=0;li<RD.length;li++){const B=RBB[li];if(t[0]<B[0]||t[1]<B[1]||t[0]>B[2]||t[1]>B[3])continue;const l=RD[li];for(let i=2;i<l.p.length;i+=2){const ax=l.p[i-2],an=l.p[i-1],dx=l.p[i]-ax,dn=l.p[i+1]-an,L2=dx*dx+dn*dn||1,u=clamp(((t[0]-ax)*dx+(t[1]-an)*dn)/L2,0,1),ex=t[0]-ax-dx*u,en=t[1]-an-dn*u,d=Math.hypot(ex,en),w=l.w/2+.95;if(d<w){if(d<.05)return false;t[0]+=ex/d*(w-d+.02);t[1]+=en/d*(w-d+.02)}}}return roadD(t[0],t[1])>=0};const near=[],mid=[];for(const t of NEWT)if(t[3]!==undefined)near.push(t);for(let i=0;i<D.T.length;i+=3){const t=[D.T[i],D.T[i+1],D.T[i+2]];if(t[0]>-29&&t[0]<17&&t[1]>228&&t[1]<268||noTree.some(q=>inPoly(q,t[0],t[1]))||!offRoad(t))continue;(Math.abs(t[0]+20)<260&&t[1]>120&&t[1]<900?near:mid).push(t)}
 TREES=[...near,...mid];
 const woods=PLK('wood').concat(PLK('scrub')).filter(o=>o.p.length>4).map(ringOf),parks=PLK('park').filter(o=>/Union|Elvin|Samovar|Daisley/.test(o.n)).map(ringOf),
 kind=(x,n,h,yy)=>{const r=hash(x+','+n),g=hash(Math.floor(x/26)+'g'+Math.floor(n/26));/* groups of one kind, as planted */
  if(yy!==undefined)return r<.45?1:r<.75?4:3;if(n>270&&n<760&&Math.abs(x-owX(n))<26)return 0;
  if(PONDS.some(o=>!o.basin&&Math.abs(o.p[0]-x)<70&&segD(o.p,x,n,true)<7))return r<.4?6:r<.75?1:2;
  if(parks.some(q=>inPoly(q,x,n))){const q=(g*.75+r*.25);return q<.26?1:q<.46?3:q<.62?2:q<.78?4:q<.9?5:7}
  if(woods.some(q=>inPoly(q,x,n)))return r<.3?1:r<.62?3:r<.85?2:5;if(h>12)return r<.55?0:r<.8?3:r<.93?2:6;const q=g*.6+r*.4;return q<.2?0:q<.42?3:q<.6?4:q<.76?1:q<.9?2:7},
 HU=[[.96,1.0,.86],[1.10,1.08,.88],[.94,1.0,.92],[1.0,1.02,.86],[1.0,.98,.86],[1,1,1],[.80,.98,.95],[.82,.80,.95]];
 const items=TREES.map(([x,n,h,yy])=>{const k=kind(x,n,h,yy),b=nu(.80,1.14),w=nu(-.09,.09),q=HU[k];return{x,n,h,y:(yy===undefined?hT(x,n):yy)-.04,w:h*(k===5?1:.92)*nu(.86,1.12)*(h<5?.95:1),r:nr()*6.283,v:k*2+(nr()<.5?1:0),s:nr(),lx:nu(-.03,.03),lz:nu(-.03,.03),k,c:k<5&&nr()<.13?[1.12*b,1.08*b,.80*b]:[q[0]*b*(1+w),q[1]*b,q[2]*b*(1-w)]}});TREES.forEach((t,i)=>t.k=items[i].k);
 const LV0={only:HAS<99?HAS:undefined,d0:0,b0:0,d1:mobile?18:30,b1:4,parts:[leafP(0),woodP(0)]},GV=new Grove(items,[LV0,{d0:mobile?18:30,b0:4,d1:mobile?60:92,b1:9,parts:[leafP(1),woodP(1)]},{d0:mobile?60:92,b0:9,d1:260,b1:20,parts:[leafP(2),woodP(2)]},{d0:260,b0:20,d1:4000,b1:1,parts:[leafP(3),woodP(2)]}]);
 if(HAS<99){const t=lv[0].t,D_=t.image.data;t.userData.live=1;LATER.push(async()=>{for(let i=HAS+1;i<kinds.length;i++){const k=NS[0];D_.set(leafSet(kinds[i][0],kinds[i][1],0,N[0]),i*lv[0].vn*12);NS[0]=k;await calm()}t.needsUpdate=true;renderer.initTexture(t);delete t.userData.live;LV0.only=undefined;GV.lp.set(1e9,0,0);GROWN.clear()})}else GROWN.clear();
}
