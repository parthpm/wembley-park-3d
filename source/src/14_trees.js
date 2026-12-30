/* ---------- trees: grown branch by branch, dressed with sprays of scanned leaves ----------
   Every species and variant lives in one float texture, and one instanced draw per level of detail reads its vertices from there:
   sixteen different trees cost the same number of draw calls as one. */
const inMarketSquare=(x,n)=>x>=-74&&x<=-54&&n>=300&&n<=335;
tick('Planting the trees…');
await SLO.file('data/nature.js');
// packed data: base64 to bytes, then inflated. Many at once, and the loops that unpack them are plain functions, so the engine compiles them once
const
/* finer versions of things that already stand there: fetched once the ride has begun, one after another (?full: before it), and put in place of the first ones between two frames */
LATER=[],/* and those that bring a file with them which nobody needs behind the opening film */AFTER=[],
/* work that draws n numbers from the town's random stream but may be done later: the stream moves on now as if it had been done, and the work gets the numbers it would have had */
drawn=(n,fn)=>{const s=_s;for(let i=0;i<n;i++)rnd();const after=_s;return()=>{const k=_s;_s=s;fn();if(_s!==after){let q=s,c=0;while(q!==_s&&c<1e6){q=(q*16807)%2147483647;c++}console.warn('drawn: wrong count',n,'is',c)};_s=k}},
calm=()=>SLO.full?null:new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0))),laterGo=async()=>{while(!SLO.full&&!window.PLAY&&!PRE.asked)await calm();for(const Q_ of[LATER,AFTER]){if(Q_===AFTER)await SLO.ridden();for(let L=Q_;L.length;){const no=[];for(const f of L)try{await f()}catch(e){console.warn('later',e.message);if((f.no=(f.no|0)+1)<6)no.push(f)}/* a file that would not come: once more in a while */if((L=no).length)await new Promise(r=>setTimeout(r,20000))}}SLO.all=true},
unzig=v=>v>>>1^-(v&1),
// numbers stored as low bytes then high bytes, sign folded into the lowest bit
unz16=(b,o,n,i)=>unzig(b[o+i]|b[o+n+i]<<8);
const NAT=window.WNAT,natT={},GROVES=[],NATF=[];
{const im=async(s,srgb)=>{const t=new THREE.Texture(await loadImg(s));t.colorSpace=srgb?THREE.SRGBColorSpace:THREE.NoColorSpace;t.anisotropy=4;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.needsUpdate=true;return t};[natT.leaf,natT.leafN,natT.plant,natT.plantN]=await Promise.all([im(NAT.leaf,true),im(NAT.leafN),im(NAT.plant,true),im(NAT.plantN)]);for(const t of[natT.leaf,natT.plant])t.userData.cap=1;/* cut-out leaves: a smaller sheet makes crowns thinner and darker */natT.bark=await arrTex(NAT.bark,mobile?256:512);
 if(!LITE&&(!KEEP.lean||SLO.full))AFTER.push(async()=>{await SLO.must('data/nature2.js');for(const k of['plantN','leafN','plant','leaf']){const m=await loadImg(WNAT2[k]);await calm();/* sent as a picture of its own, and taken over only when all of it is there: on a picture in use, the next draw fetched the whole sheet at once */const t=natT[k],n=t.clone();n.source=new THREE.Source(m);n.needsUpdate=true;await SLO.send(n);t.dispose();t.source=n.source;t.version++;await calm()}window.WNAT2=null})}
// own random stream, so planting never shifts the rest of the town
// (x*16807)%(2^31-1) without the slow remainder: the product is exact in a double, so one rounded division and a correction give the same number
/* the number a stream stands at lives in a typed array: kept in a plain variable, every draw would make a new number object */
const NS=new Float64Array([4242]);Object.defineProperty(globalThis,'_ns',{configurable:true,get:()=>NS[0],set:v=>{NS[0]=v}});const lehm=s=>{const p=s*16807,r=p-Math.floor(p*4.656612875245797e-10)*2147483647;return r<0?r+2147483647:r>=2147483647?r-2147483647:r},lehmer=s=>{const S=new Float64Array([s]);return()=>(S[0]=lehm(S[0]))/2147483647},nr=()=>(NS[0]=lehm(NS[0]))/2147483647,nu=(a,b)=>a+(b-a)*nr();
const LEAFN=(w='vT.xyz',k='.72',crown='false')=>`vec3 faceDirection=vec3(0.,0.,1.);vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;vec3 leafN;{vec3 q0=dFdx(${w}),q1=dFdy(${w});vec2 s0=dFdx(vMapUv),s1=dFdy(vMapUv);vec3 gn=normalize(cross(q0,q1));vec3 VV0=normalize(cameraPosition-${w});if(dot(gn,VV0)<0.)gn=-gn;float dt=s0.x*s1.y-s1.x*s0.y;vec3 tt=normalize((q0*s1.y-q1*s0.y)*sign(dt)+1e-7),bb=normalize((q1*s0.x-q0*s1.x)*sign(dt)+1e-7);vec3 mn=texture2D(tNrm,vMapUv).xyz*2.-1.;float nk=clamp(1.15-length(cameraPosition-${w})*.012,.22,${k});if(${crown}){/* a crown is lit as one round mass; its leaves only lean a little out of that */leafN=normalize((vec4(normal,0.)*viewMatrix).xyz+(tt*mn.x+bb*mn.y)*nk*2.6);normal=normalize((viewMatrix*vec4(leafN,0.)).xyz);}else{leafN=normalize(tt*mn.x+bb*mn.y+gn*max(mn.z,.25));normal=normalize(mix(normal,normalize((viewMatrix*vec4(leafN,0.)).xyz),nk));}}`,
VTW=1024,
/* geometry packed as three texels a vertex: [x y z flex] [nx ny nz shade] [u v phase flutter] */
// All foliage buffers, including close detail streamed in after the film,
// must encode halves. Assigning a float to a Uint16Array truncates it to
// an integer. Most normalised vertices in a tree then become zero.
storePlant=(dst,offset,points)=>{
 if(dst instanceof Float32Array){dst.set(points,offset);return}
 const half=THREE.DataUtils.toHalfFloat;
 for(let i=0;i<points.length;i++)dst[offset+i]=half(points[i])
},
packVT=list=>{
 const vn=Math.max(...list.map(a=>a.length/12)),h=Math.ceil(vn*3*list.length/VTW);
 const data=new (LITE?Uint16Array:Float32Array)(VTW*h*4);
 list.forEach((a,i)=>storePlant(data,i*vn*12,a));
 const t=new THREE.DataTexture(data,VTW,h,THREE.RGBAFormat,LITE?THREE.HalfFloatType:THREE.FloatType);
 t.minFilter=t.magFilter=THREE.NearestFilter;t.generateMipmaps=false;t.needsUpdate=true;
 return{t,vn,cv:0}
},
VTV=`uniform highp sampler2D tV;uniform float uVN,uTime,uCV,uFc;uniform vec3 uBreeze;attribute vec4 iV;varying vec4 vI;varying vec4 vT;varying float vSh;
void vtx(out vec4 a,out vec4 b,out vec4 c){int k=(int(iV.x+.5)*int(uVN+.5)+gl_VertexID)*3;a=texelFetch(tV,ivec2(k%${VTW},k/${VTW}),0);b=texelFetch(tV,ivec2((k+1)%${VTW},(k+1)/${VTW}),0);c=texelFetch(tV,ivec2((k+2)%${VTW},(k+2)/${VTW}),0);}
/* between two levels of detail the sprays of one draw back into their twigs, one after another, while those of the next grow out: no pattern of dots.
   iV.z: 1 all there, 1..0 leaving, -0..-1 arriving. Wood (uCV 0) changes over in one step, both have the same outline by then */
vec3 lodv(vec3 p){if(iV.z==1.)return p;float w=iV.z>=0.?iV.z:1.+iV.z;if(uCV<1.)return w<.5?vec3(0.):p;
 int n=int(uCV+.5),c=gl_VertexID/n,k=int(iV.x+.5)*int(uVN+.5)+c*n;float s=clamp((w*1.35-fract(float(c)*.618034+iV.y))/.35,0.,1.);if(s>=1.)return p;
 vec3 o=.5*(texelFetch(tV,ivec2((k*3)%1024,(k*3)/1024),0).xyz+texelFetch(tV,ivec2(((k+n/2-1)*3)%1024,((k+n/2-1)*3)/1024),0).xyz);return mix(o,p,s);}
/* a spray of a tree is a flat picture on its twig: seen from the side it was a smear. So it turns about its stem with whoever looks, each one stopping short of facing them by an angle of its own (up to 50 degrees),
   and it is never seen on edge. v: from the place to the eye. In the shadow picture the eye is the sun */
vec3 spray(mat4 im,vec3 eye,float par){int j=gl_VertexID&3,c=gl_VertexID/4,k0=(int(iV.x+.5)*int(uVN+.5)+gl_VertexID-j)*3;
 vec3 A=texelFetch(tV,ivec2(k0%1024,k0/1024),0).xyz,B=texelFetch(tV,ivec2((k0+3)%1024,(k0+3)/1024),0).xyz,y=texelFetch(tV,ivec2((k0+6)%1024,(k0+6)/1024),0).xyz-A,b=.5*(A+B);
 float w=distance(A,B),h=length(y),f=1.;if(w<1e-5)return b;if(iV.z!=1.){f=iV.z>=0.?iV.z:1.+iV.z;f=clamp((f*1.35-fract(float(c)*.618034+iV.y))/.35,0.,1.);if(f<=0.)return b;}
 vec3 v=normalize((par>.5?eye:eye-(im*vec4(b,1.)).xyz)*mat3(im));y/=h;y=normalize(y-v*dot(y,v)*.55);vec3 x=normalize(cross(y,v)+vec3(1e-4,0.,0.)),z=cross(x,y);float a=(fract(float(c)*.754878+iV.y)-.5)*1.75;
 return b+f*(y*h*float(j>>1)+(x*cos(a)+z*sin(a))*w*(float(j&1)-.5));}
/* boughs swing slowly and together, twigs quiver on their own; both follow gusts that cross the park */
vec3 windy(vec3 p,float flex,float ph,float fl,vec3 o,float H){// uBreeze.xy is downwind in the horizontal plane. All the branches
 // meet the same moving gust. Leaves and shoots yield by different amounts.
 vec2 axis=uBreeze.xy;
 float ahead=dot(o.xz,axis),across=dot(o.xz,vec2(-axis.y,axis.x));
 float g=.58+.35*sin(uTime*.31-ahead*.058+across*.017)+.21*sin(uTime*.83-ahead*.139);
 float T=iV.y*6.28,alpha=uTime*1.17+T-.043*ahead;
 float a=sin(alpha+ph*6.28)*.6+sin(uTime*1.9+ph*17.+T)*.28;
 float bend=p.y*p.y*.0056;
 vec2 swing=vec2(bend*(1.12+sin(alpha))+.018*a*flex,.54*bend*sin(uTime*.77+T*2.)+.01*a*flex);
 g*=uBreeze.z;
 p.xz+=g*mat2(axis,vec2(-axis.y,axis.x))*swing;p.y+=g*flex*.010*sin(uTime*1.3+ph*11.+T);
 float q=fl*g*.0039*min(1.,9./H);p+=q*vec3(sin(uTime*6.1+ph*61.),sin(uTime*7.3+ph*37.+fl*2.),cos(uTime*5.3+ph*47.));return p;}
`,vtPatch=(m,vt,frag,rep,extra='',lift='',pre='')=>{m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,{tV:{value:vt.t},uVN:{value:vt.vn},uCV:{value:vt.cv},uFc:{value:vt.fc|0},tNrm:{value:m.userData.nrm||null},tBk:{value:natT.bark},uLf:{value:(m.userData.k||'')[0]==='B'?1:.96}});
 const uvs=s.vertexShader.includes('#include <uv_vertex>');s.vertexShader=VTV+pre+s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\nvec4 a0,a1,a2;vtx(a0,a1,a2);vI=iV;vSh=a1.w;'+(extra||'')).replace('#include <beginnormal_vertex>','vec3 objectNormal=a1.xyz;').replace('#include <begin_vertex>','vec3 transformed=windy('+(vt.cv?'uFc>.5?spray(instanceMatrix,'+(lift?'cameraPosition,0.':'vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]),1.')+'):':'')+'lodv(a0.xyz),a0.w,a2.z,a2.w,instanceMatrix[3].xyz,length(instanceMatrix[1].xyz));\nvT=vec4((instanceMatrix*vec4(transformed,1.)).xyz,a1.w);').replace('#include <fog_vertex>','#include <fog_vertex>\n'+lift);
 s.fragmentShader='varying vec4 vI,vT;varying float vSh;uniform sampler2D tNrm;'+frag+'\n'+s.fragmentShader;for(const k in rep)s.fragmentShader=s.fragmentShader.replace(`#include <${k}>`,rep[k])};m.customProgramCacheKey=()=>'vt'+frag.length+'_'+extra.length+'_'+Object.values(rep).join('').length;return m},
/* what falls on a leaf changes slowly over a spray: sun or shade, sky seen, lamps and the drift of colour are worked out at its corners, not at every point of it. That is most of what a leaf cost, and pays for more of them */
LEAFP=`varying vec4 vLt;varying vec3 vLp;uniform sampler2D uVis,uLight;uniform float uNight;
`,
LEAFV=`{vec2 g=vec2((vT.x-(${TR.x0}.))/${GW}.,1.-(vT.z+${TR.n0}.)/${GH}.);vLt=vec4(step(15.5,iV.x),fract(float(gl_VertexID/4)*.618034+iV.y),textureLod(uVis,g,0.).r,0.);
vLp=vec3(0.);if(uNight>0.){${/* the map of lamps is read four metres further out from the trunk: the side towards a lamp is lit, the far side stays dark. Most light falls low in the crown, none above the lamps */''}vec2 o=vT.xz-instanceMatrix[3].xz;o*=4./max(length(o),1.);vec3 l=textureLod(uLight,g+o*vec2(${1/GW},${-1/GH}),0.).rgb;float y=vT.y-iV.w;vLp=l*1.5/(1.+l*2.6)*vec3(1.34,.80,.46)*uNight*.90*mix(.12,1.,vSh)*(1.15-.55*smoothstep(2.,9.,y))*smoothstep(15.,9.,y);}
}`,
/* sun or shade on a leaf: two looks (phones) or four, a leaf's width apart, in place of up to sixteen; in a crown nobody sees a soft edge. Read here and not at the corners: there the card would have to wait for the shadow picture
   before it could begin with the frame. What hangs less than 80 cm before it does not count: small sprays shaded each other far more than large ones, and the crown grew darker as one came near */
LEAFS=`
#if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
float leafSh(vec4 c,vec2 sz,float bias){vec3 q=c.xyz/c.w;if(q.x<=0.||q.x>=1.||q.y<=0.||q.y>=1.||q.z>=1.)return 1.;q.z+=bias-.8/1690.;vec2 t=vec2(1.2,.7)/sz;float h=step(q.z,unpackRGBAToDepth(texture2D(directionalShadowMap[0],q.xy+t)))+step(q.z,unpackRGBAToDepth(texture2D(directionalShadowMap[0],q.xy-t)));${PHONE?'return h*.5;':'t=vec2(-t.y,t.x);h+=step(q.z,unpackRGBAToDepth(texture2D(directionalShadowMap[0],q.xy+t)))+step(q.z,unpackRGBAToDepth(texture2D(directionalShadowMap[0],q.xy-t)));return h*.25;'}}
#endif
`.replaceAll('unpackRGBAToDepth(',SUN_DEPTH?'sunDistance(':'unpackRGBAToDepth('),
LEAFL=(()=>{const t=THREE.ShaderChunk.lights_fragment_begin,i=t.indexOf('getShadow( directionalShadowMap'),a=t.lastIndexOf('( directLight.visible',i),b=t.indexOf(': 1.0;',i);if(i<0||a<0||b<0){console.warn('leaves: shade from the library');return t}return t.slice(0,a)+'leafSh(vDirectionalShadowCoord[i],directionalLightShadow.shadowMapSize,directionalLightShadow.shadowBias);'+t.slice(b+6)})(),
/* leaves: scanned colour, leaf-level normals, light coming through from behind */
leafMat=(vt,k='')=>{const m=M(0xffffff,.55,0,{map:natT.leaf,alphaTest:.42,side:2});m.alphaToCoverage=PHONE?PHONE.msaa>0:!ECO;m.userData.nrm=natT.leafN;m.userData.k=k;
 vtPatch(m,vt,'uniform float uLf;varying vec4 vLt;varying vec3 vLp;'+LMG,{'map_fragment':'diffuseColor*=texture2D(map,vMapUv,uLf>.98?.8:.3);','alphatest_fragment':'{vec2 tz=vMapUv*2048.;float lod=max(0.,.5*log2(max(dot(dFdx(tz),dFdx(tz)),dot(dFdy(tz),dFdy(tz)))));diffuseColor.a*=1.+lod*(uLf>.98?.17:.012);}\n#include <alphatest_fragment>',
  'color_fragment':'#include <color_fragment>\n float ls=vLt.y;diffuseColor.rgb*=mix(vec3(.84,.88,.90),vec3(1.14,1.10,.92),ls);{float lg=dot(diffuseColor.rgb,vec3(.3,.6,.1));diffuseColor.rgb=uLf>.98?mix(vec3(lg),diffuseColor.rgb,.57)*vec3(1.23,1.18,.96):mix(vec3(lg),diffuseColor.rgb,.64)*vec3(1.10,1.24,1.08)*uLf;}',
  'shadowmap_pars_fragment':THREE.ShaderChunk.shadowmap_pars_fragment+LEAFS,'normal_fragment_begin':LEAFN('vT.xyz','.72','uLf<.98'),'lights_fragment_begin':LEAFL,
  'normal_fragment_maps':'','aomap_fragment':`float gvis=vLt.z;float cao=mix(uLf>.98?.60:.41,uLf>.98?1.15:.95,vSh);reflectedLight.indirectDiffuse*=mix(.45,1.,gvis)*cao;reflectedLight.directDiffuse*=mix(uLf>.98?.64:.25,1.,vSh);reflectedLight.indirectSpecular*=(uLf>.98?.55:.16)*cao;reflectedLight.directSpecular*=uLf>.98?1.:.6;
   {vec3 VV=normalize(cameraPosition-vT.xyz);float back=max(-dot(leafN,uSunD),0.);float thr=.35+.65*pow(max(dot(-VV,uSunD),0.),3.);vec3 tc=pow(diffuseColor.rgb,vec3(.82))*mix(vec3(.75,.55,.45),vec3(1.06,1.10,.46),smoothstep(-.02,.03,diffuseColor.g-diffuseColor.r));
   #if NUM_DIR_LIGHTS > 0
   reflectedLight.directDiffuse+=tc*directLight.color*back*thr*1.1*mix(uLf>.98?.5:.22,1.,vSh);
   #endif
   reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.97,1.04,.82)*uAmb*.42*(uLf>.98?.4+.6*vSh:vSh);${/* leaves are thin: deep in the shade they are a dark green with light coming through, most of it where the sun stands behind the crown, never black. What is lit already gets none of this */''}float dk=1.-smoothstep(.0,.13,dot(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse,vec3(.3,.6,.1))/(dot(uAmb,vec3(.3,.6,.1))+1e-4));reflectedLight.indirectDiffuse+=pow(diffuseColor.rgb,vec3(.82))*vec3(.95,1.06,.66)*(.35+1.75*ls*ls)*1.25*dk*mix(.5,1.,gvis)*(1.-uNight)*(uAmb*mix(.17,.065,uSK.w)+uSunC*.022*pow(max(dot(-VV,uSunD)*.5+.5,0.),3.));}`,
  'roughnessmap_fragment':'float roughnessFactor=mix(.56,.30,uWet);','emissivemap_fragment':'totalEmissiveRadiance+=mix(vec3(dot(diffuseColor.rgb,vec3(.33))),diffuseColor.rgb,.35)*vLp;'},'vMapUv=a2.xy;',LEAFV,LEAFP);return Q.has('leafold')?m:crownLight(m)},
leafDepth=vt=>{const m=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:natT.leaf,alphaTest:.42,side:2});return vtPatch(m,vt,'',{},'vMapUv=a2.xy;')},
barkMat=vt=>vtPatch(M(0xffffff,.92,0),vt,'varying vec4 vB;varying vec2 vB2;uniform highp sampler2DArray tBk;'+LMG,{'color_fragment':`#include <color_fragment>
 float ly=floor(vB.w+.5);bool cherry=ly>2.5&&ly<3.5;
 // Market Square's Prunus avium 'Plena'. The grain wraps across the stem.
 // Use whole turns at the seam. The second coordinate is length in metres.
 vec2 stem=vec2(vB.z,vB.y*(1./.42))+fract(vI.y*vec2(3.71,9.24));
 vec2 grain=cherry?stem.yx*vec2(1.88,1.):vB.xy;
 vec3 rawBark=texture(tBk,vec3(grain,min(ly,3.))).rgb;
 vec3 bk=pow(rawBark,vec3(2.2));float bl=dot(rawBark,vec3(.33));
 float bkH=0.;
 if(ly>3.5){/* birch: pale skin peeling in thin rings, short dark dashes across, a few scars, rough and dark at the foot */vec2 m=vec2(vB.x*.48,vB.y*2.38);float fa=clamp(1.5-fwidth(m.y)*90.,0.,1.),lo=smoothstep(.95,.05,vT.y-vI.w+.35*vn(m*vec2(14.,3.))),pe=vn(vec2(m.x*5.+vn(m*9.)*.8,m.y*42.)),pt=vn(m*vec2(7.,11.)+vI.y*31.);
  bk=mix(vec3(.50,.475,.43),vec3(.34,.315,.285),smoothstep(.45,.80,pt));bk=mix(bk,vec3(.44,.375,.32),smoothstep(.55,.8,vn(m*vec2(9.,26.)+7.))*.6);bk*=mix(.93,.80+.24*pe,fa);bkH=.0022*pe;
  vec2 q=m*vec2(15.,62.);q.x+=h21(vec2(floor(q.y),3.))*7.;q.y+=.5*vn(m*vec2(20.,8.));vec2 ic=floor(q),fr=fract(q)-.5;float r1=h21(ic+vI.y*13.),da=step(.52,r1)*smoothstep(.10+.36*fract(r1*7.),.04+.30*fract(r1*7.),abs(fr.x))*smoothstep(.34,.14,abs(fr.y));bk=mix(bk,vec3(.115,.095,.08),da*.72*fa);bkH-=.0016*da;
  q=m*vec2(3.2,2.3)+vec2(vI.y*19.,0.);ic=floor(q);fr=fract(q)-.5;r1=h21(ic+5.);float sc=step(.70,r1)*smoothstep(.0,-.030,abs(fr.x+(r1-.85)*1.6)*.62+abs(fr.y)*1.1-.085-.07*vn(m*48.));bk=mix(bk,vec3(.085,.074,.066),sc*.85);bkH-=.003*sc;
  float fi=vn(m*vec2(34.,9.)+3.);bk=mix(bk,mix(vec3(.075,.066,.056),vec3(.235,.215,.185),smoothstep(.30,.75,fi)),lo*smoothstep(.30,.55,vn(m*vec2(11.,5.))+lo*.45));bkH+=.006*fi*lo;}
 else if(ly<.5){/* plane: thin plates fall off and show younger skin, olive to cream, each a little deeper than the last */vec2 q=vB.xy*vec2(9.,17.)+vI.y*vec2(9.,31.);q+=vec2(vn(q*1.7+3.),vn(q*1.9+17.))*.9;float a_=vn(q),b_=vn(q*1.45+21.),c_=vn(q*2.3+47.),lo=smoothstep(2.6,.3,vT.y-vI.w),tx=dot(bk,vec3(.33))/.16,p1=smoothstep(.55,.60,a_-.10*lo),p2=smoothstep(.57,.62,b_-.05*lo),p3=smoothstep(.60,.65,c_+.10*lo);vec3 sk=mix(vec3(.225,.215,.160),vec3(.165,.160,.130),b_);
  sk=mix(sk,vec3(.305,.288,.212),p1*.8);sk=mix(sk,vec3(.235,.235,.165),p2*.7);sk=mix(sk,vec3(.150,.132,.106),p3*.7);bk=sk*(.80+.30*clamp(tx,.3,1.6));bk*=1.-.16*smoothstep(.035,.0,abs(a_-.10*lo-.565));bk*=.82+.36*vn(vB.xy*vec2(30.,17.));bkH=-.0035*p1-.0025*p2+.002*p3;}
 else if(cherry){
  // Smooth grey bloom over reddish layers. On young bark the lenticels
  // are short dark slits with pale ragged lips. They run in rings,
  // almost horizontal, typically a few millimetres high. Compare
  // https://www.treesandshrubsonline.org/articles/prunus/prunus-avium/
  float age=vn(vec2(stem.y*2.7,vI.y*23.))+bl-.44;
  bk=mix(vec3(.163,.093,.067),vec3(.268,.231,.202),smoothstep(.19,.79,age));
  bk*=.64+.82*bl;
  vec2 cell=stem*vec2(13.,61.);
  float filterWidth=max(.026,fwidth(cell.y)*.52);
  float resolved=1.-smoothstep(.32,1.22,filterWidth);
  if(resolved>.0){
   cell.y+=.76*(bl-.44)+.32*vn(vec2(stem.y*7.,vI.y*19.));
   cell.x+=h21(vec2(floor(cell.y),6.))*13.;
   vec2 c=floor(cell),p=fract(cell)-.5;
   c.x=mod(c.x,13.);
   float r=h21(c+4.),w=h21(c+19.);
   p.y+=(w-.5)*.37+(r-.5)*.17*p.x;
   float extent=.081+.34*w;
   float rim=.056+.104*r;
   float d=length(p*vec2(rim/extent,1.))-rim;
   float raised=step(.16,r)*(1.-smoothstep(-filterWidth,filterWidth,d))*resolved;
   float slit=1.-smoothstep(-filterWidth,filterWidth,d+rim*.41);
   vec3 edge=mix(vec3(.21,.126,.060),vec3(.45,.367,.235),smoothstep(.29,.61,bl));
   bk=mix(bk,mix(edge,vec3(.064,.039,.026),slit*.90),raised);
   bkH=raised*(.0026+.003*(bl-.44)-.0022*slit);
  }
 }
 float gr=1.-smoothstep(.0,.55,vT.y-vI.w);bk*=mix(vec3(1.),vec3(.62,.66,.50),gr*.6);
 vec2 mossUV=cherry?vec2(stem.y,dot(vT.xz,vec2(1.4,1.2))):vB.xy;
 bk=mix(bk,vec3(.055,.075,.03),.55*smoothstep(.55,.75,vn(mossUV*vec2(1.7,1.1)+11.))*smoothstep(-.2,.7,normalize(vNormal).y*.3+vn(mossUV*3.))*step(.5,ly));
 /* city bark is grey-brown and dusty: never orange */{float g=dot(bk,vec3(.30,.55,.15));bk=mix(vec3(g)*vec3(1.05,1.,.92),bk,cherry?.68:.36);bk=min(bk,vec3(.42,.40,.36))*(ly<.5?1.:.85);}
 diffuseColor.rgb*=bk*mix(.45,1.,vSh)*(1.-.35*uWet);`,
 'roughnessmap_fragment':'float roughnessFactor=cherry?mix(.65,.39,uWet):roughness;',
 'normal_fragment_maps':`{float hh=bl*step(ly,3.5)*(cherry?.0045:ly<.5?.010:.030)+bkH;vec3 vp=-vViewPosition;vec3 sx=dFdx(vp),sy=dFdy(vp);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec3 gg=sign(dt)*(dFdx(hh)*r1+dFdy(hh)*r2);normal=normalize(mix(normal,normalize(abs(dt)*normal-gg),clamp(1.3-length(vViewPosition)*.05,0.,1.)));}`,
 'aomap_fragment':'float gvis=texture2D(uVis,gUV(vT.xz)).r;'+VIS,'emissivemap_fragment':'totalEmissiveRadiance+=diffuseColor.rgb*lampAt(vT.xz)*uNight*.30*smoothstep(12.,0.,vT.y-vI.w);'},'float iH=length(instanceMatrix[1].xyz);vB=vec4(a2.x*iH*1.1,a2.y*iH*.42,a2.x*8.,0.);vB.w=floor(iV.x*.5)<.5?0.:floor(iV.x*.5)<1.5?4.:floor(iV.x*.5)<4.5&&floor(iV.x*.5)>3.5?3.:floor(iV.x*.5)<5.5&&floor(iV.x*.5)>4.5?2.:1.;');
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
 {n:'plum',cl:.22,nl:14,R:.30,e0:.55,e1:1.1,sh:t=>Math.sin(Math.PI*(.24+t*.68))**.6,dr:.05,c:9,f:9,s:.095,hg:.15,tr:.0140},
 /* the trees that line Olympic Way: feathered leaves, light grey boughs that climb steeply, an oval crown from 2 m up (photographs of July 2026 and October 2025; the kind is not written anywhere).
    q: its cell holds four twigs, close up a spray is one of them */
 {n:'feather',cl:.21,nl:37,R:.385,e0:.42,e1:1.2,sh:t=>Math.sin(Math.PI*(.17+t*.76))**.7,dr:.02,c:15,f:15,s:.0585,hg:.05,tr:.0135,q:1}],
 V_=(x,y,z)=>new V3(x,y,z),cellUV=c=>[(c%4)/4,1-(Math.floor(c/4)+1)/4];
// one foliage card: stem at the twig, folded along its midrib
function card(A,p,d,nn,size,cell,cn,sh,flex,ph,fold,cut=0,mir=false,q=-1,flat=false){const y=d.clone().normalize(),x=new V3().crossVectors(y,nn);if(x.lengthSq()<1e-4)x.set(1,0,0);x.normalize();const z=new V3().crossVectors(x,y),[u1,v1]=cellUV(cell),W_=q<0?.25:.125,u0=u1+(q>0?(q&1)*.125:0),v0=v1+(q>1?.125:0),e=q<0?.004:.002,put=(a,b,l)=>{const q=p.clone().addScaledVector(x,(a-.5)*size).addScaledVector(y,(b*(1-cut)-.02)*size).addScaledVector(z,l*size),n=flat?cn:cn.clone().addScaledVector(x,(a-.5)*.7).addScaledVector(y,(b-.4)*.4).normalize();A.push(q.x,q.y,q.z,flex*(1+b*.4),n.x,n.y,n.z,sh,u0+e+(W_-2*e)*(mir?1-a:a),v0+W_-e-(W_-2*e)*(1-b)*(1-cut),ph,.3+b*.7+Math.abs(a-.5))};
 // v runs from the stem (bottom of the picture) upward
 if(fold){for(const[a,b,l]of[[0,0,-fold],[.5,0,0],[1,0,-fold],[0,1,-fold*1.6],[.5,1,-fold*.6],[1,1,-fold*1.6]])put(a,b,l)}else for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]])put(a,b,0)}
function limbTube(A,P,r0,r1,k,ph,fx,v0=0){let L=v0;const M_=P.length,o=A.length/12;for(let i=0;i<M_;i++){const d=P[Math.min(i+1,M_-1)].clone().sub(P[Math.max(i-1,0)]).normalize(),a=(Math.abs(d.y)>.93?V_(1,0,0):V_(0,1,0)).cross(d).normalize(),b=new V3().crossVectors(d,a),t=i/(M_-1),r=lerp(r0,r1,t);if(i)L+=P[i].distanceTo(P[i-1]);for(let j=0;j<=k;j++){const g=j/k*6.28319,cx=Math.cos(g),sx=Math.sin(g),nx=a.x*cx+b.x*sx,ny=a.y*cx+b.y*sx,nz=a.z*cx+b.z*sx;A.push(P[i].x+nx*r,P[i].y+ny*r,P[i].z+nz*r,fx*t*t,nx,ny,nz,1,Math.round(Math.max(1,r0*6.283*1.1*9/1.1*4))/4*j/k*.12*1,L,ph,0)}}
 const I=[];for(let i=0;i<M_-1;i++)for(let j=0;j<k;j++){const q=o+i*(k+1)+j;I.push(q,q+1,q+k+2,q,q+k+2,q+k+1)}return I}
function growTree(S_,sd,lod){_ns=1000+sd*777;const Wd=[],WI=[],tw=[],tr=S_.tr,wob=[nu(-1,1),nu(-1,1),nu(0,6),nu(0,6)],top=.965,ax=t=>V_(Math.sin(t*4.2+wob[2])*.012*wob[0]*t*3+wob[1]*.03*t*t,t*top,Math.sin(t*3.6+wob[3])*.012*t*3);
 const TP=[];for(let i=0;i<=(lod?5:11);i++){const t=i/(lod?5:11);TP.push(ax(t))}TP[0].y=-.02;
 {// root flare, then a steady taper into the leader
  const k=lod?(lod>1?4:5):9,P=lod>1?TP:lod?[V_(0,-.02,0),V_(0,.030,0),...TP.slice(2)]:[V_(0,-.02,0),V_(0,.012,0),V_(0,.045,0),...TP.slice(1)];const o=Wd.length/12;let L=0;P.forEach((p,i)=>{if(i)L+=p.distanceTo(P[i-1]);const t=clamp(p.y/top,0,1),r=Math.max(.0016,tr*(1-t)**.85*(1+(lod>1?0:.75*Math.exp(-Math.max(0,p.y)*34))));for(let j=0;j<=k;j++){const g=j/k*6.28319,fl=1+(lod?0:.16*Math.sin(g*4+sd)*Math.exp(-Math.max(0,p.y)*30));Wd.push(p.x+Math.cos(g)*r*fl,p.y,p.z+Math.sin(g)*r*fl,0,Math.cos(g),.05,Math.sin(g),1,j/k*Math.max(1,Math.round(tr*6.28*8*1.1))/8*1,L,0,0)}});for(let i=0;i<P.length-1;i++)for(let j=0;j<k;j++){const q=o+i*(k+1)+j;WI.push(q,q+k+2,q+1,q,q+k+1,q+k+2)}}
 const az0=nu(0,6.28),lop=nu(0,6.28);
 for(let i=0;i<(lod>1?0:S_.nl);i++){const t=(i+.5)/S_.nl,y=S_.cl+(1-S_.cl)*Math.pow(t,S_.q?1.17:.92)*.93,p0=ax(y/top),az=az0+i*2.39996+nu(-.35,.35)+(S_.q?.23*Math.sin(i*1.1+az0):0),len=S_.R*S_.sh(t)*(S_.q?nu(.65,1.18):nu(.74,1.14))*(1+.16*Math.cos(az-lop)),ph=nr();if(len<.03)continue;let el=lerp(S_.e0,S_.e1,t)+(S_.q?nu(-.26,.21):nu(-.12,.12));const P=[p0],a2={v:az},n=6;let q=p0.clone();
  for(let s=0;s<n;s++){el+=S_.dr*(s/n)*.9+(S_.q?nu(-.20,.20)+.055*(s-2):nu(-.10,.10));a2.v+=S_.q?nu(-.29,.29):nu(-.16,.16);q=q.clone().add(V_(Math.cos(a2.v)*Math.cos(el),Math.sin(el),Math.sin(a2.v)*Math.cos(el)).multiplyScalar(len/n));P.push(q)}
  const r0=Math.max(.0022,tr*(1-y)**.8*.52);WI.push(...limbTube(Wd,lod?[P[0],P[2],P[4]]/* the tips stay inside the leaves: bare ones look like poles */:[P[0],P[1],P[2],P[4],P[6]],r0,.0012,lod?3:5,ph,len));
  // Draw identical buds for near and medium levels. Consuming three
  // random branches here in the coarser tree moved every subsequent
  // limb and could detach the foliage from its supports.
  const ns=5;for(let s=0;s<ns;s++){const u=S_.q?.16+.76*(s+.4)/ns:.30+.62*(s+.4)/ns,f=u*n,z=Math.min(n-1,f|0),b0=P[z].clone().lerp(P[z+1],f-z),d=P[z+1].clone().sub(P[z]).normalize(),sd_=s%2?1:-1,side=new V3().crossVectors(d,V_(0,1,0)).normalize().multiplyScalar(sd_*nu(.7,1.2)),l2=(S_.q?(S_.R*.16+len)*nu(.38,.69):len*nu(.34,.52))*(1.15-u*.5);const Q_=[b0];let c=b0.clone(),dd=d.clone().multiplyScalar(S_.q?.43:.7).add(side).add(V_(0,S_.q?nu(-.57,.81):nu(-.1,.55),0)).normalize();for(let k=0;k<3;k++){dd.y+=S_.dr*.35+(S_.q?nu(-.17,.30):nu(-.08,.08));dd.normalize();c=c.clone().addScaledVector(dd,l2/3);Q_.push(c)}
   if(!lod)WI.push(...limbTube(Wd,[Q_[0],Q_[2],Q_[3]],Math.max(.0013,r0*.42),.0008,3,ph,len*.8));tw.push([Q_,ph,len*(.5+u*.5),l2])}
  tw.push([P.slice(3),ph,len,len*.5])}
 tw.push([[ax(.90),ax(.95),ax(.995)],.5,.05,.09]);if(S_.q)for(let i=0;i<Wd.length;i+=12)Wd[i+7]=clamp(1-(Wd[i+1]-S_.cl-.03)*9,-.45,1);/* inside the crown the wood stands in deep shade */return{Wd,WI,tw}}
// a skeleton is grown once and shared by its wood and every level of its leaves
const GROWN=new Map(),grown=(S_,sd,l)=>{const k=sd*4+l;let t=GROWN.get(k);if(!t)GROWN.set(k,t=growTree(S_,sd,l));return t};
function leafSet(S_,sd,lod,N){const{tw}=grown(S_,sd,0),A=[],tot=tw.reduce((a,t)=>a+t[3],0),cy=(S_.cl+1)/2+.02,hy=(1-S_.cl)/2+.03,mk=(S_.q?[1.12,2.5,4.5,5.6]:[1,1.62,2.6,4.0])[lod];_ns=555+sd*31;let n=0;const L=[];for(const t of tw)for(let i=0,c=Math.max(1,Math.round(N*1.25*t[3]/tot));i<c;i++)L.push([t,(i+nr()*.7)/c]);
 // keep an even subset when fewer cards are wanted
 while(L.length>N)L.splice(nr()*L.length|0,1);
 /* leaf standing over a point: near and above, thinning out sideways */const at=([[P],u])=>{const g=(.12+.86*u)*(P.length-1),z=Math.min(P.length-2,g|0);return P[z].clone().lerp(P[z+1],g-z)},pn=Math.min(170,L.length),pt=new Float32Array(pn*3);for(let i=0;i<pn;i++){const q=at(L[i*L.length/pn|0]);pt[i*3]=q.x;pt[i*3+1]=q.y;pt[i*3+2]=q.z}const OCC=p=>{let o=0;const x=p.x,y=p.y,z=p.z;for(let i=0;i<pn*3;i+=3){const dy=pt[i+1]-y;if(dy<.015||dy>.30)continue;const a=pt[i]-x,b=pt[i+2]-z,r=.05+dy*.55,w=(a*a+b*b)/(r*r);if(w<1)o+=1-w}return .50+.62*Math.exp(-o*220/pn*.17)};
 for(const[[P,ph,fx],u]of L){const f=.12+.86*u,g=f*(P.length-1),z=Math.min(P.length-2,g|0),p=P[z].clone().lerp(P[z+1],g-z),d=P[z+1].clone().sub(P[z]).normalize(),o=V_(p.x*2.4,(p.y-cy)*1.1,p.z*2.4),rr=Math.hypot(p.x,p.z)/(S_.R*1.02),hh=(p.y-cy)/hy,env=clamp(Math.hypot(rr,hh*.9),0,1.15);const dir=d.multiplyScalar(.9).add(V_(nu(-.6,.6),nu(-.35,.45)-S_.hg,nu(-.6,.6))).add(o.clone().normalize().multiplyScalar(.5)),nn=o.clone().normalize().add(V_(nu(-.7,.7),nu(.1,1.0),nu(-.7,.7))),sh=S_.q?clamp((.10+.78*env**2.4+.05*hh)*(.45+.55*OCC(p)),.05,.9):clamp((.06+.90*env**2.2+.16*hh)*OCC(p),.03,1),cn=o.clone().normalize().multiplyScalar(S_.q?.62:.85).add(V_(0,S_.q?.62:.35,0)).normalize();
  let pos=p;if(S_.q&&lod){/* large sprays stand further in, or the crown would swell with the distance */const e=[1,.985,.89,.90][lod];p.x*=e;p.z*=e;p.y=cy+(p.y-cy)*(1+(e-1)*.6)}if(lod)pos=p.clone().addScaledVector(dir.clone().normalize(),-S_.s*mk*.42);
  // A wider spray fills the heart of the crown. Open twigs with a
  // visible leader break up the outline. The holes survive reduction
  // into the middle distance. No additional cards or texture fetches.
  const tip=lod<2&&nr()<.5&&!S_.q;
  let size=S_.s*mk*(lod?nu(.78,1.2):nu(.70,1.12)),cell=lod?(lod===1&&nr()<.5?S_.c:S_.f):S_.c;
  const phase=ph+nr()*.12,mirror=nr()<.5;
  let part=S_.q&&!lod?nr()*4|0:-1;
  if(S_.q&&lod<=1){
   const key=(phase*19.351+u*2.37)%1;
   if(key<.08+.40*u+.13*env){
    cell=key<.16?1:key<.32?2:sd%2?11:3;
    size*=lod?.92:1.06;part=-1
   }
  }
  card(A,pos,dir,nn,size,cell,cn,sh,fx,phase,0,tip?.36:0,mirror,part,true);n++}return A}
const CI=[[0,1,4,0,4,3,1,2,5,1,5,4],[0,1,3,0,3,2]],
 vtGeo=(vn,idx)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(vn*3),3));g.setIndex(idx);g.boundingSphere=new THREE.Sphere(new V3(),1e5);return g},
 cardIdx=(n,fold)=>{const I=[],q=CI[fold?0:1],k=fold?6:4;for(let i=0;i<n;i++)for(const j of q)I.push(i*k+j);return I};
/* a grove: items sorted into cells, each frame spread over the levels of detail with a dithered cross-fade */
const GROVE_SH={on:true};
const crownRadius=v=>v===12||v===13?1.85:1.45;
class Grove{constructor(items,levels,cell=24){this.L=levels;this.it=items;this.n=items.length;this.cells=[];const G=new Map(),o=new THREE.Object3D();this.M=new Float32Array(this.n*16);this.C=new Float32Array(this.n*3);items.forEach((t,i)=>{o.position.set(t.x,t.y,-t.n);o.rotation.set(t.lx||0,t.r,t.lz||0);o.scale.set(t.w,t.h,t.w);o.updateMatrix();this.M.set(o.matrix.elements,i*16);this.C.set(t.c,i*3);const k=Math.floor(t.x/cell)*9999+Math.floor(t.n/cell);let g=G.get(k);if(!g)G.set(k,g=[]);g.push(i)});
  for(const g of G.values()){
   let x0=1e9,y0=1e9,z0=1e9,x1=-1e9,y1=-1e9,z1=-1e9;
   for(const i of g){
    const t=items[i],r=t.w*.5;
    x0=Math.min(x0,t.x-r);y0=Math.min(y0,t.y);z0=Math.min(z0,-t.n-r);
    x1=Math.max(x1,t.x+r);y1=Math.max(y1,t.y+t.h);z1=Math.max(z1,-t.n+r)
   }
   this.cells.push({g,n:g.length,x:(x0+x1)/2,y:(y0+y1)/2,z:(z0+z1)/2,r:Math.hypot(x1-x0,y1-y0,z1-z0)/2})
  }
  // The same five values are touched for every patch in the district.
  // Keep them in a dense array and test distance without a square root.
  const bb=this.bounds=new Float64Array(5*this.cells.length),limit=levels[levels.length-1].d1;
  for(let j=0;j<this.cells.length;j++){
   const c=this.cells[j],k=j*5;
   bb[k]=c.x;bb[k+1]=c.y;bb[k+2]=c.z;bb[k+3]=c.r;bb[k+4]=(limit+c.r)**2
  }
  for(const l of levels){
   // Each plant centre is inside its cell's sphere. Even during a
   // cross-fade this level takes only plants closer than l.d1.
   const cap=poolLimit(this.cells,l.d1,this.n);
   l.row=new Int32Array(cap);
   l.fade=new Float32Array(cap);
   l.previous=new Int32Array(cap);
   l.v=new THREE.InstancedBufferAttribute(new Float32Array(cap*4),4);
   l.v.setUsage(THREE.DynamicDrawUsage);
   let first;
   l.ms=l.parts.map(([g,m,dm])=>{
    g.setAttribute('iV',l.v);
    const q=new THREE.InstancedMesh(g,m,first?0:cap);
    if(first){
     q.instanceMatrix=first.instanceMatrix;
     q.instanceColor=first.instanceColor
    }else{
     first=q;
     // Kept shadows share this attribute and have their own reach.
     q.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(this.n*3),3);
     q.instanceMatrix.setUsage(THREE.DynamicDrawUsage);q.instanceColor.setUsage(THREE.DynamicDrawUsage)
    }
    if(dm)q.customDepthMaterial=dm;
    q.castShadow=l.sh!==false;q.receiveShadow=true;q.frustumCulled=false;q.userData={live:1,x:'grove'};
    q.count=0;scene.add(q);return q
   });
   if(l.sh!==false)for(const q of l.ms)shMesh(q,[l.v])
  }
  this.lp=new V3(1e9,0,0);this.lq=new THREE.Quaternion();GROVES.push(this)}
 // Shadow casters occupy a prefix. Swap only the plant numbers and
 // fade amounts while forming that prefix. Their matrices and colour
 // channels can stay in GPU memory until the final order changes.
 put(l,i,f){
  const m=l.ms[0],t=this.it[i],k=l.c++;
  let j=k;
  if(m.shA&&(!GROVE_SH.on||shSees(t.x,t.y+t.h*.5,-t.n,hyp2(t.h,t.w)*.6+1.5))){
   j=m.ns++;
   if(j!==k){l.row[k]=l.row[j];l.fade[k]=l.fade[j]}
  }
  l.row[j]=i;l.fade[j]=f
 }
 fill(l){
  const n=l.c,first=l.ms[0],a=first.instanceMatrix,b=first.instanceColor,v=l.v,
   X=a.array,Y=b.array,V=v.array,M=this.M,C=this.C,last=l.previous;
  let lo=n,hi=0,fl=n,fh=0;
  for(let k=0;k<n;k++){
   const i=l.row[k],f=l.fade[k],q=k*4;
   if(last[k]!==i+1){
    const t=this.it[i];
    if(k<lo)lo=k;hi=k+1;
    for(let j=0,x=k*16,y=i*16;j<16;j++)X[x+j]=M[y+j];
    Y[k*3]=C[i*3];Y[k*3+1]=C[i*3+1];Y[k*3+2]=C[i*3+2];
    V[q]=t.v;V[q+1]=t.s;V[q+3]=t.y;
    last[k]=i+1
   }else if(f===V[q+2])continue;
   V[q+2]=f;
   if(k<fl)fl=k;fh=k+1
  }
  if(hi){sendPart(a,lo*16,hi*16);sendPart(b,lo*3,hi*3)}
  if(fh)sendPart(v,fl*4,fh*4)
 }
 update(p,q){
  const sd=SHB.d+SHB.b*7+SHB.r,kept=KEPT.on;
  const panels=this.trees&&kept&&OCC.n&&CUT.screen(cam);
  // A late hole in the terrain may reveal a tree before the camera moves.
  if((!this.hiddenAt||panels&&this.hiddenAt===panels.version)&&
   p.distanceToSquared(this.lp)<.0025&&Math.abs(q.dot(this.lq))>.9999995&&sd===this.sd)return;
  this.sd=sd;this.lp.copy(p);this.lq.copy(q);const L=this.L,only=L[0].only??-1;for(const l of L){l.c=0;l.ms[0].ns=0}
  const bb=this.bounds,sky=kept&&OCC.n&&OCC.sky;
  this.hiddenAt=0;
  const view=bb.length<640?null:cellWindow(this,bb,5,p.x,p.y,p.z,L[L.length-1].d1,0);
  const count=view?view.n:this.cells.length;
  for(let u=0;u<count;u++){
   const j=(view?view.rows[u]:u)*5;
   const x=bb[j],y=bb[j+1],z=bb[j+2],r=bb[j+3];
   const dx=x-p.x,dy=y-p.y,dz=z-p.z,d2=dx*dx+dy*dy+dz*dz;
   if(d2>bb[j+4]+1e-6)continue;
   if(!camSees(x,y,z,r+(kept?1:d2<(70+r)**2?16:d2<(170+r)**2?6:1)))continue;
   // Shadow maps kept in world space are filled independently of
   // these rows. Keep extra space for a leaning trunk and moving sprays.
   if(sky&&d2>(r+160)**2&&sky.hidden(x,y,z,r*1.5+3,r*1.5+3,r*1.5+3))continue;
   const c=this.cells[j/5];
   // A negative radius asks the reverse question. The whole cell
   // must be in front of all six planes, and for each building the
   // entire cell must miss at least one side of its hidden volume.
   // Every plant centre is then visible to camSees. Keep the tighter
   // tests against wall panels and terrain for each individual tree.
   const g=c.g,clear=g.length>=4&&camSees(x,y,z,-r-.01);
   for(let j=0;j<g.length;j++){
    const i=g[j],t=this.it[i],x=t.x-p.x,y=t.y+t.h*.5-p.y,z=-t.n-p.z,d=Math.sqrt(x*x+y*y+z*z);
    if(!clear&&!camSees(t.x,t.y+t.h*.5,-t.n,t.h*.62+(kept?1:d<60?14:d<150?5:1)))continue;
    if(panels&&d>40){
     // A sphere about the middle of the leaning trunk. Bound every
     // spray in any orientation plus its swing in the strongest wind.
     // The two tallest species need more room (tests/avenue.mjs).
     const k=i*16,A=this.M,r=crownRadius(t.v)*Math.max(t.w,t.h)+.75;
     if(panels.hidden(A[k+12]+A[k+4]*.5,A[k+13]+A[k+5]*.5,A[k+14]+A[k+6]*.5,r,r,r)){
      this.hiddenAt=panels.version;continue
     }
    }
    for(let k=t.v<only?1:0;k<L.length;k++){const l=L[k],d0=k===1&&t.v<only?0:l.d0;if(d<d0-l.b0||d>=l.d1)continue;let f=1;if(d<d0)f=-(d0-d)/l.b0;else if(d>l.d1-l.b1)f=(l.d1-d)/l.b1;if(f===0)f=1e-3;this.put(l,i,f)}}}
  for(const l of L){const n=l.c;if(n)this.fill(l);for(const m of l.ms){
   // Leaves and wood share rows. Trim collapsed wood from the end only, so no leaf
   // changes place. In lodv below half, a ring is a point even after wind.
   let count=n;
   if(m!==l.ms[0])while(count){const f=l.v.array[count*4-2];if((f<0?1+f:f)>=.49999)break;count--}
   m.count=count;m.visible=count>0;if(m.shA){m.ns=Math.min(count,l.ms[0].ns);shShut(m)}
  }
  }}}
// The same roads are tested in survey order on each of the three
// passes. A tree can move into another square during a pass. Finish
// the current road, then continue in that square after this road.
function treeRoads(lines){
 const grid=new Map(),kinds=new Set(['primary','secondary','tertiary','unclassified','residential','primary_link','tertiary_link']);
 const cell=x=>Math.floor(x/32),at=t=>grid.get(cell(t[0]))?.get(cell(t[1]));
 for(let i=0;i<lines.length;i++){
  const l=lines[i];if(!kinds.has(l.c))continue;
  const p=l.p,w=l.w/2+1;
  let a=1e9,b=1e9,c=-1e9,d=-1e9;
  for(let k=0;k<p.length;k+=2){
   a=Math.min(a,p[k]);c=Math.max(c,p[k]);
   b=Math.min(b,p[k+1]);d=Math.max(d,p[k+1])
  }
  const q={i,p,w:l.w/2+.95,a:a-w,b:b-w,c:c+w,d:d+w};
  for(let x=cell(q.a);x<=cell(q.c);x++){
   let row=grid.get(x);if(!row)grid.set(x,row=new Map());
   for(let n=cell(q.b);n<=cell(q.d);n++){
    let group=row.get(n);if(!group)row.set(n,group=[]);
    group.push(q)
   }
  }
 }
 return t=>{
  for(let k=0;k<3;k++){
   let group=at(t),moved=false;
   for(let j=0;group&&j<group.length;){
    const q=group[j++];
    if(t[0]<q.a||t[1]<q.b||t[0]>q.c||t[1]>q.d)continue;
    const p=q.p,w=q.w;
    for(let i=2;i<p.length;i+=2){
     const ax=p[i-2],an=p[i-1],dx=p[i]-ax,dn=p[i+1]-an,L2=dx*dx+dn*dn||1;
     const u=clamp(((t[0]-ax)*dx+(t[1]-an)*dn)/L2,0,1);
     const ex=t[0]-ax-dx*u,en=t[1]-an-dn*u,d=Math.hypot(ex,en);
     if(!(d<w))continue;
     if(d<.05)return false;
     t[0]+=ex/d*(w-d+.02);t[1]+=en/d*(w-d+.02);moved=true
    }
    const next=at(t);
    if(next!==group){
     group=next;j=0;
     while(group&&j<group.length&&group[j].i<=q.i)j++
    }
   }
   if(!moved)break
  }
  return roadD(t[0],t[1])>=0
 }
}
{const NO=mobile?[170,56,18,10]:[560,155,43,16]/* turned to the eye, two sprays cover what took three */,N=mobile?[620,108,27,10]:[760,124,31,14]/* the feathered ones; the rest of the row stays empty for the others */,kinds=[];SPEC.forEach((s,i)=>{for(const v of[0,1])kinds.push([s,i*2+v])});
 // Four more silhouettes, including high clear stems visible from the
 // bike, using the same twig atlas and the existing four draw ranges.
 // All levels of the same tree grow from a single skeleton and seed.
 const more=[
  {cl:.299,nl:26,R:.420,e0:.27,e1:.95,dr:.011,s:.047,tr:.0118,sh:t=>Math.sin(Math.PI*(.19+.76*t))**.75},
  {cl:.275,nl:29,R:.39,e0:.20,e1:1.09,dr:-.03,hg:.3,s:.046,tr:.012,sh:t=>Math.sin(Math.PI*(.285+.65*t))**.62},
  {cl:.24,nl:34,R:.36,e0:.62,e1:1.04,dr:.061,s:.053,tr:.0125,sh:t=>Math.sin(Math.PI*(.18+.73*t))**.48},
  {cl:.28,nl:27,R:.315,e0:.52,e1:1.3,dr:-.122,hg:.54,s:.051,tr:.0109,sh:t=>Math.sin(Math.PI*(.22+.73*t))**.62}
 ];
 for(const habit of more)kinds.push([{...SPEC[8],...habit},kinds.length]);
 const HAS=SLO.full?0:16/* the first variant that has its close-up leaves from the start: those along Olympic Way */,lv=[0,1,2,3].map(l=>packVT(kinds.map(([s,sd],i)=>!l&&i<HAS?[]:leafSet(s,sd,l,(s.q?N:NO)[l])))),wd=[0,1,2].map(l=>{const T=kinds.map(([s,sd])=>grown(s,sd,l));/* Every trunk has the same rings. Each limb adds the same tubes and begins on
   a fresh ring, so shorter trees use a prefix of the longest tree's index. The rest of
   their row in the texture is zero, just as when all triangles were written out. */
  const vt=packVT(T.map(t=>t.Wd));vt.idx=T.reduce((a,b)=>a.WI.length>b.WI.length?a:b).WI;return vt});growTree(SPEC[7],15,2);/* leaves the dice where they lay before the last kind was added: all other trees stay as they are */
 // Beyond 260 m the bole subtends less than a pixel in a typical
 // window. Retain the root, bend and tip of the actual trunk at the
 // same positions. Join those rings without fetching the three in
 // between. This shares the bark, depth and wind programs with LOD 2.
 const distantStem=[];
 for(const [a,b] of [[0,2],[2,5]])for(let j=0;j<4;j++){
  const k=a*5+j,e=b*5+j;distantStem.push(k,e+1,k+1,k,e,e+1)
 }
 for(const v of lv)v.cv=4,v.fc=1;const leafP=l=>[vtGeo(lv[l].vn,cardIdx(N[l])),leafMat(lv[l],'L'+l),leafDepth(lv[l])],woodP=(l,far=false)=>[vtGeo(wd[l].vn,far?distantStem:wd[l].idx),barkFix(barkMat(wd[l])),vtPatch(new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking}),wd[l],'',{},' ')];
 const noTree=[BQT,...D.station.hall.map(pts),...D.station.can.map(c=>pts(c.p)),pts([-55,762,-15,762,-5,790,-60,790])];
 const offRoad=treeRoads(D.lines);
 const near=[],mid=[];for(const t of NEWT)if(t[3]!==undefined)near.push(t);for(let i=0;i<LANE.T.length;i+=3){/* with the four of the Outlet's lane, which are left out below, so that all others keep their dice */const t=[LANE.T[i],LANE.T[i+1],LANE.T[i+2]];if(LANE.lost(t[0],t[1]))t.lost=1;if(t[0]>-29&&t[0]<17&&t[1]>228&&t[1]<268||noTree.some(q=>inPoly(q,t[0],t[1]))||!offRoad(t))continue;(Math.abs(t[0]+20)<260&&t[1]>120&&t[1]<900?near:mid).push(t)}
 TREES=[...near,...mid];
 const woods=PLK('wood').concat(PLK('scrub')).filter(o=>o.p.length>4).map(ringOf),parks=PLK('park').filter(o=>/Union|Elvin|Samovar|Daisley/.test(o.n)).map(ringOf),
 kind=(x,n,h,yy)=>{const r=hash(x+','+n),g=hash(Math.floor(x/26)+'g'+Math.floor(n/26));/* groups of one kind, as planted */
  if(yy!==undefined)return r<.45?1:r<.75?4:3;if(n>270&&n<760&&Math.abs(x-owX(n))<26)return 8;
  if(PONDS.some(o=>!o.basin&&Math.abs(o.p[0]-x)<70&&segD(o.p,x,n,true)<7))return r<.4?6:r<.75?1:2;
  if(parks.some(q=>inPoly(q,x,n))){const q=(g*.75+r*.25);return q<.26?1:q<.46?3:q<.62?2:q<.78?4:q<.9?5:7}
  if(woods.some(q=>inPoly(q,x,n)))return r<.3?1:r<.62?3:r<.85?2:5;if(h>12)return r<.55?0:r<.8?3:r<.93?2:6;const q=g*.6+r*.4;return q<.2?0:q<.42?3:q<.6?4:q<.76?1:q<.9?2:7},
 HU=[[.96,1.0,.86],[1.10,1.08,.88],[.94,1.0,.92],[1.0,1.02,.86],[1.0,.98,.86],[1,1,1],[.80,.98,.95],[.82,.80,.95],[1,1,.94]];
 /* the trees of Wembley Park Boulevard are planes (photographs of June 2019) */const BLV=D.lines.filter(l=>l.nm==='Wembley Park Boulevard').map(l=>l.p);
 // All 19 trees in Market Square are double-flowered wild cherries.
 // Blossom peaked in early April in 2025. For a mid-May final use the
 // cherry leaf scan and its spreading habit. Still draw the old dice for
 // colour so the planting beyond the square keeps its original seed.
 // https://wembleypark.greentalk.eco/story/countdown-to-market-square-cherry-blossom
 const items=TREES.map(([x,n,h,yy])=>{const k0=kind(x,n,h,yy),k=inMarketSquare(x,n)?4:n<190&&BLV.some(p=>segD(p,x,n)<16)?0:k0,b=nu(.80,1.14),w=nu(-.09,.09),q=HU[k];return{x,n,h,y:(yy===undefined?hT(x,n):yy)-.04,w:h*(k===5?1:.92)*nu(.86,1.12)*(h<5?.95:1),r:nr()*6.283,v:k*2+(nr()<.5?1:0),s:nr(),lx:nu(-.03,.03),lz:nu(-.03,.03),k,c:(k0<5||k0===8)&&nr()<.13?[1.12*b,1.08*b,.80*b]:[q[0]*b*(1+w),q[1]*b,q[2]*b*(1-w)]}});/* no two trees of a row are quite the same green: some stand warmer, some cooler, paler or darker (photographs 2b, 3a, 6b: from yellow-green to blue-green) */for(const t of items){const e=(t.s*7.31)%1-.5,f=1+.34*((t.s*13.7)%1-.5);t.c=[t.c[0]*f*(1.05+.56*e),t.c[1]*f*(1+.04*e),t.c[2]*f*(.95-.24*e)]}TREES.forEach((t,i)=>{t.k=items[i].k;items[i].lost=t.lost});TREES=TREES.filter(t=>!t.lost);
 for(const t of items)if(t.k===8)avenueTree(t);
 const LV0={only:HAS||undefined,d0:0,b0:0,d1:mobile?16:26,b1:4,parts:[leafP(0),woodP(0)]},GV=new Grove(items.filter(t=>!t.lost),[LV0,{d0:mobile?16:26,b0:4,d1:mobile?60:92,b1:9,parts:[leafP(1),woodP(1)]},{d0:mobile?60:92,b0:9,d1:260,b1:20,parts:[leafP(2),woodP(2)]},{d0:260,b0:20,d1:4000,b1:1,parts:[leafP(3),woodP(2,true)]}]);
 GV.trees=true;
 if(HAS){const t=lv[0].t,D_=t.image.data;t.userData.live=1;LATER.push(async()=>{for(let i=0;i<HAS;i++){const k=NS[0];storePlant(D_,i*lv[0].vn*12,leafSet(kinds[i][0],kinds[i][1],0,NO[0]));NS[0]=k;await calm()}t.needsUpdate=true;renderer.initTexture(t);delete t.userData.live;LV0.only=undefined;GV.lp.set(1e9,0,0);GROWN.clear()})}else GROWN.clear();
}
