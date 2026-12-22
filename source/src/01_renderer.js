/* ---------- renderer ---------- */
const renderer=new THREE.WebGLRenderer({canvas:$('#c'),antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:Q.has('shot')});
renderer.setPixelRatio(Math.min(devicePixelRatio,mobile?1.25:1.5));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.toneMapping=THREE.AgXToneMapping;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(52,1,.12,9000);
scene.fog=new THREE.FogExp2(0xbfd0de,.00025);
const TR=D.ter,GW=(TR.nx-1)*TR.s,GH=(TR.nz-1)*TR.s;
const U={uTime:{value:0},uNight:{value:0},uWet:{value:0},uLight:{value:null},uMatch:{value:1},tA:{value:null},tN:{value:null},uH:{value:null},uHC:{value:null},uVis:{value:null},
 uS0:{value:null},uS1:{value:null},uSK:{value:new THREE.Vector4(0,0,0,1)},uE0:{value:new C(1,1,1)},uE1:{value:new C(1,1,1)},uSunD:{value:new V3(0,1,0)},uSunC:{value:new C(1,1,1)},uAmb:{value:new C(.3,.3,.3)},uFog:{value:new C()},uRefl:{value:1}};
let farH,pitchMat,railGlow,bannerMats,lampMat,railMat,railMesh,leafHide;let TREES;const ledRib=[],screens=[],players=[],tunnelLED=[],glowSigns=[],trainGlow=[];
/* scanned surfaces -> texture arrays; layers: */
const LY={brick:0,conc:1,metal:2,plaster:3,asphalt:4,sett:5,pave:6,grass:7,granite:8,tile:9,roof:10,worn:11};
const loadImg=src=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=src});
async function arrTex(list,sz){const c=document.createElement('canvas');c.width=c.height=sz;const g=c.getContext('2d',{willReadFrequently:true}),im=await Promise.all(list.map(loadImg)),d=new Uint8Array(sz*sz*4*list.length);im.forEach((m,i)=>{g.drawImage(m,0,0,sz,sz);d.set(g.getImageData(0,0,sz,sz).data,i*sz*sz*4)});const t=new THREE.DataArrayTexture(d,sz,sz,list.length);t.format=THREE.RGBAFormat;t.type=THREE.UnsignedByteType;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t}
await tick('Loading scanned brick, stone and paving…');
[U.tA.value,U.tN.value]=await Promise.all([arrTex(WTEX.A,mobile?512:1024),arrTex(WTEX.N,mobile?512:1024)]);
const skyTex={};for(const s of WTEX.sky){const t=new THREE.Texture(await loadImg(s.img));t.colorSpace=THREE.NoColorSpace;t.wrapS=THREE.RepeatWrapping;t.generateMipmaps=false;t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;skyTex[s.k]={t,az:s.az,frac:s.frac,el:s.el}}
/* shared GLSL: city height map lets glass, water and shade know what stands around them */
const HMAX=175;
const LMG=`uniform sampler2D uLight,uH,uHC,uVis,uS0,uS1;uniform highp sampler2DArray tA,tN;uniform vec4 uSK;uniform vec3 uE0,uE1,uSunD,uSunC,uAmb,uFog;uniform float uNight,uTime,uWet,uRefl;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.;a*=.5;}return s;}
vec2 gUV(vec2 xz){return vec2((xz.x-(${TR.x0}.))/${GW}.,1.-(xz.y+${TR.n0}.)/${GH}.);}
vec3 lampAt(vec2 xz){return texture2D(uLight,gUV(xz)).rgb;}
float hAt(vec2 xz){return textureLod(uH,gUV(xz),0.).r*${HMAX}.-10.;}
vec3 deT(vec3 t){return (exp2(t*5.83289)-1.)*.25;}
vec3 skyCol(vec3 d){float u=atan(d.x,-d.z)*.1591549,v=acos(clamp(d.y,-1.,1.))*.3183099/.519531;v=1.-clamp(v,.002,.995);vec3 c=mix(deT(textureLod(uS0,vec2(u+uSK.x,v),0.).rgb)*uE0,deT(textureLod(uS1,vec2(u+uSK.y,v),0.).rgb)*uE1,uSK.z);return mix(c,uFog,smoothstep(.10,-.01,d.y)*.85);}
/* ray against the 1 m city height field */
vec4 cityRay(vec3 p,vec3 d,float j){float t=2.5+j*3.,st=3.;for(int i=0;i<26;i++){vec3 q=p+d*t;if(q.y>150.&&d.y>0.)break;float h=hAt(q.xz);if(h>q.y){float a=t-st,b=t;for(int k=0;k<5;k++){float m=(a+b)*.5;vec3 r=p+d*m;if(hAt(r.xz)>r.y)b=m;else a=m;}q=p+d*b;
  vec2 g=vec2(hAt(q.xz+vec2(2.5,0.))-hAt(q.xz-vec2(2.5,0.)),hAt(q.xz+vec2(0.,2.5))-hAt(q.xz-vec2(0.,2.5)));float top=step(length(g),4.);vec3 n=top>.5?vec3(0.,1.,0.):normalize(vec3(-g.x,.001,-g.y));vec3 c=textureLod(uHC,gUV(q.xz-n.xz*1.5),0.).rgb;c*=c;
  float s=max(dot(n,uSunD),0.);float an=floor(atan(n.z,n.x)/.3927+.5)*.3927;vec2 w=vec2(dot(q.xz,vec2(-sin(an),cos(an)))/3.1,q.y/3.1);vec2 f=abs(fract(w)-.5);float win=(1.-top)*step(f.x,.27)*step(f.y,.36);vec3 l=c*(uSunC*s*.31831+uAmb);l=mix(l,uAmb*.35+uSunC*.01,win*.62);l+=win*uNight*step(.62,h21(floor(w)))*vec3(1.,.68,.38)*.55;return vec4(l,b);}t+=st;st*=1.16;}return vec4(0.,0.,0.,-1.);}
vec3 envRay(vec3 p,vec3 d,float j){vec4 c=uRefl>.5?cityRay(p,d,j):vec4(-1.);vec3 s=skyCol(d);return c.w>0.?mix(c.rgb,uFog,1.-exp(-c.w*.0006)):s+uSunC*smoothstep(.99955,.99985,dot(d,uSunD))*28.;}
/* how much sky a wall point sees */
float wallVis(vec3 p,vec3 n){vec3 t=vec3(-n.z,0.,n.x);float o=0.;for(int k=-1;k<=1;k++){vec3 d=normalize(n+t*float(k)*.9);float m=0.;for(int i=0;i<4;i++){float r=6.+float(i*i)*11.;m=max(m,(hAt((p+d*r).xz)-p.y)/r);}o+=1./sqrt(1.+m*m*step(0.,m));}return o/3.;}
vec3 surfA(float l,vec2 uv){vec3 a=pow(texture(tA,vec3(uv,l)).rgb,vec3(2.2))*4.;vec3 b=pow(texture(tA,vec3(uv*.137+.37,l)).rgb,vec3(2.2))*4.;return a*mix(vec3(1.),vec3(dot(b,vec3(.333))),.45);}
`;
