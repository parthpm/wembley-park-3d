/* ---------- vehicles: packed models, one shader for paint, glass, lenses and people, plates and liveries ---------- */
await SLO.file('data/cars.js');tick('Filling the roads…');
const MOD=[];
/* data/cars.js holds indexed meshes: quantised, delta coded, deflated. aK = colour + kind of surface:
   0 matt, 1 paint (takes the instance colour), 2 window, 3 red lens, 4 head lamp, 5 bright metal, 6 amber lens, 7 gloss trim, 8 white marker light */
const unpackCar=async d=>carGeo(d,await inflate(d.z)),carGeo=(d,b)=>{const nv=d.v,ni=d.i,p=new Float32Array(nv*3),n=new Float32Array(nv*3),k=new Float32Array(nv*4),ix=new Uint16Array(ni),pal=[],c=new C();
 for(let i=0;i<d.c.length;i+=4){c.setRGB(d.c[i]/255,d.c[i+1]/255,d.c[i+2]/255,THREE.SRGBColorSpace);pal.push([c.r,c.g,c.b,d.c[i+3]])}
 let o=0;for(let a=0;a<3;a++){let v=0;for(let i=0;i<nv;i++){v=(v+(b[o+i]|b[o+nv+i]<<8))<<16>>16;p[i*3+a]=v/4000}o+=nv*2}
 let x=0,y=0,q=0;for(let i=0;i<nv;i++){x=(x+b[o+i])<<24>>24;y=(y+b[o+nv+i])<<24>>24;q=(q+b[o+nv*2+i])&255;let u=x/127,w=y/127,z=1-Math.abs(u)-Math.abs(w);if(z<0){const t=u;u=(1-Math.abs(w))*(t>=0?1:-1);w=(1-Math.abs(t))*(w>=0?1:-1)}const L=Math.hypot(u,w,z)||1;n[i*3]=u/L;n[i*3+1]=w/L;n[i*3+2]=z/L;k.set(pal[q],i*4)}o+=nv*3;
 let hi=-1;for(let i=0;i<ni;i++){const v=hi+1-(b[o+i]|b[o+ni+i]<<8);ix[i]=v;if(v>hi)hi=v}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(n,3));g.setAttribute('aK',new THREE.BufferAttribute(k,4));g.setIndex(new THREE.BufferAttribute(ix,1));return g},
/* bodies and wheels seen from less than 40 m come in a file per model. Until then the middle version stands in for the body, with the true bounds; carIn puts the real shape into the same geometry */
carBox=(g,b,s)=>{g.boundingBox=new THREE.Box3(new V3(b[0],b[1],b[2]),new V3(b[3],b[4],b[5]));g.boundingSphere=new THREE.Sphere(new V3(s[0],s[1],s[2]),s[3]);g.computeBoundingBox=g.computeBoundingSphere=()=>{};return g},
carIn=(to,from)=>{for(const a in from.attributes)to.setAttribute(a,from.attributes[a]);to.setIndex(from.index)},
CARF={},carFile=k=>CARF[k]??=(async()=>{if(!await SLO.file('data/car-'+k+'.js',undefined,false)){CARF[k]=undefined;throw Error('car '+k+' is not to be had now')}const d=WCARN[k],[b,w]=await Promise.all([inflate(d.body.z),inflate(d.wheel.z)]);if(SLO.t1)await calm();const B=carGeo(d.body,b);if(SLO.t1)await calm();const W=carGeo(d.wheel,w);WCARN[k]=null;return[B,W]})().catch(e=>{delete CARF[k];throw e}),
uSeat={value:null},uSl={value:1};
const seatOf=async s=>{const t=new THREE.Texture(await loadImg(s));t.colorSpace=THREE.SRGBColorSpace;t.flipY=false;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.needsUpdate=true;return t};uSeat.value=await seatOf(WSEAT);
if(!LITE&&(!KEEP.lean||SLO.full))AFTER.push(async()=>{await SLO.must('data/seats.js');const t=await seatOf(WSEAT2);await t.image.decode();await calm();renderer.initTexture(t);const o=uSeat.value;uSeat.value=t;uSl.value=0;o.dispose();window.WSEAT2=null});
/* hand-built parts, indexed so they merge with the packed ones */
const part=(q,k)=>{if(!q.index){const n=q.attributes.position.count,i=new Uint32Array(n);for(let a=0;a<n;a++)i[a]=a;q.setIndex(new THREE.BufferAttribute(i,1))}for(const a of Object.keys(q.attributes))if(a!=='position'&&a!=='normal')q.deleteAttribute(a);const n=q.attributes.position.count,a=new Float32Array(n*4);for(let i=0;i<n;i++)a.set(k,i*4);q.setAttribute('aK',new THREE.BufferAttribute(a,4));return q};
const pbox=(w,h,d,x,y,z,k,r=.02,f)=>{const g=r>0?new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/2.1,h/2.1,d/2.1)):new THREE.BoxGeometry(w,h,d);if(f)f(g);return part(g.translate(x,y,z),k)};
const pcyl=(r0,r1,h,x,y,z,ax,k,s=20)=>{const g=new THREE.CylinderGeometry(r0,r1,h,s);if(ax==='x')g.rotateZ(Math.PI/2);if(ax==='z')g.rotateX(Math.PI/2);return part(g.translate(x,y,z),k)};
const ptube=(P,r,k,s=14,c=8)=>part(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map(p=>new V3(...p))),s,r,c),k);
/* the shader. uD: cabin height, driver's hip line, half width, distance back to the last seats. uBus marches rows of seats on two decks instead */
function vehMat(o={}){const cm=new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:.5,clearcoat:1,clearcoatRoughness:.03,side:2});/* bus and car are one program: a second one was the longest stop of a first ride, .15 s when the first bus came */cm.customProgramCacheKey=()=>'veh2';
 cm.onBeforeCompile=q=>{Object.assign(q.uniforms,U,{uD:{value:new THREE.Vector4(...(o.dim||[1.4,.2,.8,1.75]))},uSeat,uSl,uNr:o.nr||(o.nr={value:0}),uSkn:{value:o.skin?1:0},uHc:{value:o.cab?1:0},uSk:{value:o.skin?.t||null},uSm:{value:o.skin?.m||null},uArch:{value:new THREE.Vector4(...(o.arch||[0,0,0,0]))},uAx:{value:o.ax||0},uBus:{value:o.bus?1:0}});
  q.vertexShader=`attribute vec4 aK;attribute vec3 aB;uniform float uNr;varying vec4 vK;varying vec3 vW,vB,vP,vL;varying float vFd;
attribute vec2 aS;varying vec2 vS;
`+q.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
vK=aK;vP=position;
vS=aS;
{mat4 im=modelMatrix*instanceMatrix;vec3 c=cameraPosition-im[3].xyz;vL=transpose(mat3(im))*c;vW=(im*vec4(transformed,1.)).xyz;float b=floor(aB.x/4.+.01);vB=vec3(aB.x-b*4.,aB.yz);float f=max(uNr,smoothstep(35.,40.5,length(c)));vFd=b<.5?0.:b<1.5?1.+f:-1.-f;}`);
  q.fragmentShader=`varying vec4 vK;varying vec3 vW,vB,vP,vL;varying float vFd;uniform vec4 uD,uArch;uniform float uAx,uSkn,uHc,uBus;uniform sampler2D uSeat;uniform float uSl;
varying vec2 vS;uniform sampler2D uSk,uSm;
`+LMG+`
float bx(vec3 o,vec3 d,vec3 c,vec3 h){vec3 m=1./(d+vec3(1e-5)),n=m*(o-c),k=abs(m)*h,a=-n-k,b=-n+k;float t0=max(max(a.x,a.y),a.z),t1=min(min(b.x,b.y),b.z);return t0>t1||t1<0.?-1.:t0;}
${/* a seated person as a card that turns to face you, drawn from eight sides */''}
vec4 sitter(vec3 at,vec3 o,vec3 d,float id,out float t){vec2 h=normalize(d.xz+vec2(1e-5));vec3 c=at+vec3(.12,0.,0.);t=dot(c.xz-o.xz,h)/max(length(d.xz),1e-3);vec3 p=o+d*t;float s=dot(p.xz-c.xz,vec2(-h.y,h.x))/.99+.5,y=(p.y-at.y)/1.44;if(t<.02||s<.01||s>.99||y<.005||y>.995)return vec4(0.);
 float a=mod(floor(atan(-h.y,-h.x)/.785398+.5)+8.,8.);return textureLod(uSeat,vec2((a+s)/8.,(id+1.-y)/8.),max(clamp(log2(length(vL)*.16),0.,3.)-uSl,0.));}
vec3 outside(vec3 d){return mix(uAmb*.30+uSunC*.014,skyCol(d),smoothstep(.06,.34,d.y))+uNight*vec3(.012,.010,.008);}
`+q.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
if(abs(vFd)>.5){float dz=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));if(vFd>0.?dz<vFd-1.:dz>=-vFd-1.)discard;}
float kd=vK.w,kp=step(.5,kd)*step(kd,1.5),kg=step(1.5,kd)*step(kd,2.5),kr=step(2.5,kd)*step(kd,3.5),kh=step(3.5,kd)*step(kd,4.5),km=step(4.5,kd)*step(kd,5.5),ka=step(5.5,kd)*step(kd,6.5),kt=step(6.5,kd)*step(kd,7.5),kw=step(7.5,kd),who=fract(dot(diffuseColor.rgb,vec3(37.,91.,53.))),brk=vB.x>1.5?vB.x-2.:vB.x,cdist=length(vL),sheen=0.;vec3 own=vK.rgb,pc=diffuseColor.rgb,inL=vec3(0.),wdir=normalize(vW-cameraPosition);
if(uSkn>.5&&vS.x>=0.){if(uArch.w>0.&&vP.y<uArch.y+uArch.z&&abs(vP.z)>uArch.w&&min(length(vP.xy-uArch.xy),length(vP.xy-vec2(uAx,uArch.y)))<uArch.z)discard;vec3 m=texture2D(uSm,vS).rgb;own=texture2D(uSk,vS).rgb;kp=smoothstep(.4,.6,m.g);kg=smoothstep(.4,.6,m.r);sheen=m.b;kt=max(kt,step(.5,m.b)*(1.-kp)*(1.-kg));}
vec3 body=mix(own,pc,kp);
if(uSkn>.5&&vS.x>=0.)body=mix(own,pc*own,kp);
if(kg>.01){vec3 d=normalize(vP-vL),c=vec3(0.),em=vec3(0.);float T0=1e9;
if(uBus>.5){
 bool up=vP.y>2.55;float fl=up?2.36:.36,ce=up?4.16:2.26;
 ${/* the far side: ceiling with its light strips, floor, windows opposite */''}
 float tz=((d.z>0.?1.19:-1.19)-vP.z)/(abs(d.z)<1e-3?1e-3:d.z),tx=((d.x>0.?5.1:-5.2)-vP.x)/(abs(d.x)<1e-3?1e-3:d.x),ty=((d.y>0.?ce:fl)-vP.y)/(abs(d.y)<1e-3?1e-3:d.y);tz=tz>.03?tz:1e8;tx=tx>.03?tx:1e8;ty=ty>.03?ty:1e8;T0=min(tz,min(tx,ty));vec3 e=vP+d*T0;
 if(T0==ty){c=d.y>0.?vec3(.62,.62,.60):vec3(.045,.05,.075)*(.8+.4*step(.5,h21(floor(e.xz*60.))));if(d.y>0.)em=vec3(1.,.95,.86)*smoothstep(.10,.07,abs(abs(e.z)-.42))*step(.06,abs(fract(e.x/1.36)-.5)*2.);}
 else if(T0==tz){bool win=up?(e.y>2.86&&e.y<3.72):(e.y>1.12&&e.y<2.2);bool pil=abs(fract(e.x/1.32+.30)-.5)>.465;if(win&&!pil&&(up||e.x>-3.1))inL=outside(wdir)*.72;else c=e.y<fl+.78?vec3(.20,.21,.24):vec3(.46,.46,.45);}
 else{bool win=up&&abs(e.z)<1.&&e.y>2.86&&e.y<3.72;if(win||(d.x>0.&&e.y>1.2))inL=outside(wdir)*.7;else c=vec3(.40,.05,.055);}
 float rowP=.80,X0=up?4.05:2.05,N=up?11.:6.;
 for(int i=0;i<5;i++){float t;vec3 h;float cz,rw;if(abs(d.z)>abs(d.x)*.42){if(i>3)break;float zi=float(i)-1.5;cz=(abs(zi)>1.?sign(zi)*.96:sign(zi)*.52)*sign(d.z);t=(cz-vP.z)/d.z;if(t<-.15)continue;h=vP+d*t;rw=floor((X0-h.x)/rowP+.62);}
  else{rw=d.x<0.?float(i)+ceil((X0-vP.x)/rowP-.3):floor((X0-vP.x)/rowP+.3)-float(i);t=(X0-rw*rowP-vP.x)/d.x;if(t<-.1)continue;h=vP+d*t;cz=abs(h.z)>.74?sign(h.z)*.96:sign(h.z)*.52;}
  if(rw<0.||rw>N)continue;vec3 s=vec3(X0-rw*rowP,fl+(up?.0:.10),cz);float id=h21(vec2(rw*3.1+cz*7.,(up?9.:2.)+floor(who*50.)));float tb=bx(vP,d,s+vec3(-.27,.74,0.),vec3(.035,.33,.215)),tq=bx(vP,d,s+vec3(-.05,.42,0.),vec3(.22,.05,.215));
  if(id>.60){float tp;vec4 q=sitter(s,vP,d,floor((id-.60)/.40*5.99),tp);if(q.a>.5&&tp<T0){T0=tp;c=q.rgb;em=vec3(0.);inL=vec3(0.);}}
  if(tb>0.&&tb<T0){T0=tb;vec3 z=vP+d*tb;float g=step(.5,fract(z.z*9.+floor(z.y*11.)*.5));c=d.x<0.?mix(vec3(.030,.045,.16),vec3(.25,.03,.05),g*step(.72,h21(floor(vec2(z.z*18.,z.y*22.)))))+.004:vec3(.04,.045,.06);if(z.y>s.y+1.035)c=vec3(.55,.36,.02);em=vec3(0.);inL=vec3(0.);}
  if(tq>0.&&tq<T0){T0=tq;c=vec3(.028,.042,.14);em=vec3(0.);inL=vec3(0.);}}
 for(int i=0;i<2;i++){float t=((float(i)-.5)*.62*sign(d.z)-vP.z)/(abs(d.z)<1e-3?1e-3:d.z);vec3 h=vP+d*t;if(t>.05&&t<T0&&abs(fract(h.x/1.6+.3)-.5)*1.6<.018&&h.y<ce&&h.x<3.9){T0=t;c=vec3(.62,.42,.02);em=vec3(0.);inL=vec3(0.);}}
 if(!up){float tp;vec4 q=sitter(vec3(4.02,.55,.70),vP,d,6.,tp);if(q.a>.5&&tp<T0){T0=tp;c=q.rgb*vec3(.55,.6,.8);em=vec3(0.);inL=vec3(0.);}float ts=bx(vP,d,vec3(4.86,1.10,.45),vec3(.16,.16,.72));if(ts>0.&&ts<T0){c=vec3(.018);em=vec3(0.);inL=vec3(0.);T0=ts;}}
 inL*=.62;inL+=c*(uAmb*.27+uSunC*.012+vec3(1.,.90,.74)*uNight*(up?.17:.20))+em*(uNight*.75+.03);
}else{
 float H=uD.x,X=uD.y,hw=uD.z,fy=H-1.40;
if(uHc>.5)fy=H-1.62;
 float tz=(sign(d.z)*hw-vP.z)/(abs(d.z)<1e-3?1e-3:d.z),tx=((d.x>0.?X+1.05:X-uD.w)-vP.x)/(abs(d.x)<1e-3?1e-3:d.x),ty=((d.y>0.?H-.05:fy+.05)-vP.y)/(abs(d.y)<1e-3?1e-3:d.y);tz=tz>.03?tz:1e8;tx=tx>.03?tx:1e8;ty=ty>.03?ty:1e8;T0=min(tz,min(tx,ty));vec3 e=vP+d*T0;
 bool solidBack=uD.w<1.2;bool win=T0!=ty&&e.y>.655*H&&e.y<.93*H;if(T0==tz&&(abs(e.x-X+.36)<.055||e.x<X-uD.w+.12))win=false;if(T0==tx&&d.x<0.&&solidBack)win=false;if(win)inL=outside(wdir)*.8;else c=T0==ty&&d.y>0.?vec3(.30,.29,.27):vec3(.020,.020,.022);
 float tw=bx(vP,d,vec3(X+.86,.60*H,0.),vec3(.30,.055*H,hw));if(tw>0.&&tw<T0){T0=tw;c=vec3(.016);inL=vec3(0.);}
 {vec3 wc=vec3(X+.47,fy+.83,.36),wn=normalize(vec3(-.90,.42,0.));float t=dot(wc-vP,wn)/dot(d,wn);float r=length(vP+d*t-wc);if(t>0.&&t<T0&&r<.185&&(r>.16||r<.055)){T0=t;c=vec3(.012);inL=vec3(0.);}}
 bool driven=vB.x>1.5;float pas=fract(who*7.31+.13);
 for(int i=0;i<4;i++){if(i>1&&solidBack)break;vec3 s=vec3(X-(i>1?.88:0.),fy,i==0||i==2?.36:-.36);float tb=bx(vP,d,s+vec3(-.24,.78,0.),vec3(.055,.32,.225)),th=bx(vP,d,s+vec3(-.26,1.17,0.),vec3(.045,.085,.125));if(tb<0.||th>0.&&th<tb)tb=th;
  if(driven&&(i==0||(i==1&&pas<.34)||(i==3&&pas<.12))){float tp;vec4 q=sitter(s,vP,d,i==0?(who<.5?6.:7.):mod(floor(pas*17.),6.),tp);if(q.a>.5&&tp<T0){T0=tp;c=q.rgb;inL=vec3(0.);}}
  if(tb>0.&&tb<T0){T0=tb;c=vec3(.026,.025,.026);inL=vec3(0.);}}
 inL*=.72;inL+=c*(uAmb*.34+uSunC*.022+uNight*vec3(.024,.021,.017));
}
 inL*=kg;}
if(kp>.5||kd<.5||kt>.5){float dirt=smoothstep(.60,.12,vP.y)*(.22+.55*vn(vP.xz*5.+vP.y*9.));body=mix(body,vec3(.085,.078,.068),dirt*mix(.50,.25,uWet));}
diffuseColor.rgb=body*(1.-kg);
if(kh>.5)diffuseColor.rgb=mix(own,vec3(.55),.35);
`).replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.72,.34,kp);roughnessFactor=mix(roughnessFactor,.16,max(km,kh));roughnessFactor=mix(roughnessFactor,.30,max(kt,max(kr,ka)));')
 .replace('#include <metalnessmap_fragment>','float metalnessFactor=max(km*.92,kh*.75);')
 .replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.clearcoat*=clamp(kp+kg+kr+kh+ka+kt+km*.4,0.,1.);')
 .replace('#include <lights_fragment_begin>','float gv0=skyAt(vW,0.);\n#include <lights_fragment_begin>')
 .replace('#include <lights_fragment_maps>',`#include <lights_fragment_maps>
{vec3 Nw=normalize((vec4(normal,0.)*viewMatrix).xyz),R=reflect(wdir,Nw);if(kp+kg+kr+kh+km+kt>.1){vec3 e;if(cdist<62.){vec4 ct=uRefl>.5?cityRay(vW+Nw*.25,R,.3):vec4(-1.);e=ct.w>0.?mix(ct.rgb,uFog,1.-exp(-ct.w*.0006)):skyCol(R);}else e=mix(uAmb*.24,skyCol(R),smoothstep(-.02,.22,R.y));
 e=mix(e,min(e,vec3(.055)),uNight);if(R.y<0.)e*=mix(.30,1.,smoothstep(.05,.75,vP.y));clearcoatRadiance=e;if(km+kh>.5)radiance=e;else radiance*=mix(.55,1.,gv0);}}`)
 .replace('#include <aomap_fragment>','float gvis=gv0*mix(.45,1.,smoothstep(.0,.55,vP.y+max(0.,normal.y)*.2));'+VIS.replace(/reflectedLight.indirectSpecular[^;]*;/,''))
 .replace('#include <emissivemap_fragment>',`totalEmissiveRadiance+=diffuseColor.rgb*lampAt(vW.xz)*uNight*.5+inL;
{float si=vP.z<0.?vB.y:vB.z,ou=step(.62*uD.z+.12,abs(vP.z)),live=step(1.5,vB.x);vec3 rl=vec3(1.,.030,.016);
 float cells=.62+.38*smoothstep(.30,.22,length(fract(vP.zy*vec2(26.))-.5));totalEmissiveRadiance+=kr*cells*rl*(brk*1.5+uNight*.40*live)*(1.-si*ou*.6)+ka*vec3(1.,.30,.01)*(si*3.2+.02);
 float core=smoothstep(.05,.22,max(own.r,own.g));totalEmissiveRadiance+=kh*(vec3(1.,.97,.92)*(.18*live+uNight*3.4*live)*core+vec3(1.,.30,.01)*si*ou*2.2)+kw*vec3(1.,.97,.90)*(.35+uNight*1.6);
 if(uSkn>.5&&vS.x>=0.)totalEmissiveRadiance+=own*max(0.,sheen-.72)*3.6*(.55+uNight*1.1);
}`)};return cm}
/* number plates: white in front, yellow behind; valid in form, with age marks (27, 77, 28) that had not been issued when this was made */
const PLTX=['LV27 KXD','BD77 WZA','GK27 OHU','YE77 TNF','LB28 VMC','KP27 RSO','HN28 EJY','DA77 FLT'];
function plateArt(g,x,y,w,h,t,back){g.fillStyle=back?'#e9bf14':'#efefe9';g.beginPath();g.roundRect(x+w*.004,y+h*.02,w*.992,h*.96,h*.12);g.fill();g.textAlign='center';g.fillStyle='#0d0d0d';g.font=`700 ${h*.80}px "Arial Narrow","Helvetica Neue",Arial`;g.fillText(t,x+w*.5,y+h*.79,w*.90);g.strokeStyle='rgba(20,20,20,.25)';g.lineWidth=h*.02;g.strokeRect(x+w*.01,y+h*.05,w*.98,h*.9)}
/* lettering picks its row of the sheet from aR (moving vehicles) or from the instance number (parked ones) */
const signMat=(map,o={})=>{const n=o.rows||8,m=M(0xffffff,o.r??.38,0,{map,side:2,polygonOffset:true,polygonOffsetFactor:-2,transparent:!!o.t,depthWrite:!o.t,alphaTest:.02});m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,{uRows:{value:n}});s.vertexShader='uniform int uRows;attribute float aR;attribute vec2 aG;varying float vGl;\n'+s.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>\nvMapUv.y-=(aR>0.?aR-1.:float((gl_InstanceID*5)%uRows))*aG.x;vGl=aG.y;`);s.fragmentShader='varying float vGl;uniform float uNight;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=diffuseColor.rgb*(vGl>.5?.55+uNight*1.5:uNight*.10);')};m.customProgramCacheKey=()=>'vsign';return m};
/* quads for lettering: corners as read (bottom left, bottom right, top right, top left); step = how far down the sheet the next row sits; glow = lit from behind */
class Quads{constructor(){this.P=[];this.U=[];this.X=[]}
 add(a,b,c,d,u0,v0,u1,v1,step=0,glow=0){for(const[p,u,w]of[[a,u0,v0],[b,u1,v0],[c,u1,v1],[a,u0,v0],[c,u1,v1],[d,u0,v1]]){this.P.push(...p);this.U.push(u,w);this.X.push(step,glow)}return this}
 geo(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(this.U,2));g.setAttribute('aG',new THREE.Float32BufferAttribute(this.X,2));g.computeVertexNormals();return g}}
/* S: where the front and rear plates of row 0 sit on the sheet, as [u0,v0,u1,v1] */
const plateQuads=(pl,q,S)=>{for(const[e,xa,xb,ya,yb]of pl){const w=.26,z=e>0?1:-1;q.add([xa,ya,w*z],[xa,ya,-w*z],[xb,yb,-w*z],[xb,yb,w*z],...S[e>0?0:1],.125)}return q};
const PLS=[[0,.883,.5,.992],[.5,.883,1,.992]],carSheet=(()=>{const[c,g]=canv(1024,1024);PLTX.forEach((t,i)=>{plateArt(g,0,i*128+8,512,112,t,false);plateArt(g,512,i*128+8,512,112,t,true)});return signMat(sent(tex(c)))})();
/* vans: a sheet of eight liveries. Names only, as drawn lettering in each firm's own colours */
const VANL=[['#ececea',null],['#d4131c',(g,w,h)=>{g.fillStyle='#fdd017';g.font=`italic 700 ${h*.36}px "Trebuchet MS",Arial`;g.fillText('Royal Mail',w*.5,h*.60)}],['#ececea',null],['#f1f1f0',(g,w,h)=>{g.fillStyle='#dc0032';g.beginPath();g.moveTo(w*.33,h*.28);g.lineTo(w*.39,h*.39);g.lineTo(w*.39,h*.61);g.lineTo(w*.33,h*.72);g.lineTo(w*.27,h*.61);g.lineTo(w*.27,h*.39);g.fill();g.fillStyle='#414042';g.font=`700 ${h*.42}px Arial`;g.fillText('dpd',w*.55,h*.64)}],['#5d6a74',(g,w,h)=>{g.fillStyle='#f4f6f7';g.font=`700 ${h*.40}px Arial`;g.fillText('prime',w*.5,h*.54);g.strokeStyle='#00a8e1';g.lineWidth=h*.045;g.lineCap='round';g.beginPath();g.moveTo(w*.36,h*.68);g.quadraticCurveTo(w*.5,h*.86,w*.64,h*.68);g.stroke()}],['#f3f4f4',(g,w,h)=>{g.fillStyle='#e8112d';g.font=`700 ${h*.42}px Georgia,"Times New Roman",serif`;g.fillText('TESCO',w*.5,h*.56);g.fillStyle='#00539f';for(let i=0;i<5;i++){const x=w*(.315+i*.0785);g.beginPath();g.moveTo(x,h*.72);g.lineTo(x+w*.055,h*.72);g.lineTo(x+w*.045,h*.64);g.lineTo(x+w*.012,h*.64);g.fill()}}],['#ffcc00',(g,w,h)=>{g.fillStyle='#d40511';g.font=`italic 900 ${h*.44}px "Arial Black",Arial`;g.fillText('DHL',w*.5,h*.64);for(const x of[.04,.72])for(const y of[.50,.555])g.fillRect(w*x,h*y,w*.24,h*.02)}],['#8d9296',null]];
const vanSheet=(()=>{const k=mobile?.5:1,[c,g]=canv(2048*k,2048*k);g.scale(k,k);g.textAlign='center';VANL.forEach(([,f],i)=>{g.save();g.translate(0,i*256);g.beginPath();g.rect(0,0,1500,256);g.clip();if(f){g.scale(1500/1180,256/354);f(g,1180,354)}g.restore();plateArt(g,1530,i*256+10,500,110,PLTX[i],false);plateArt(g,1530,i*256+134,500,110,PLTX[i],true)});return signMat(sent(tex(c),1),{t:1})})();
/* couriers' boxes: the name each firm prints on its own */
const BOXL=[['#00ccbc','deliveroo','#ffffff',(g)=>'700 92px "Trebuchet MS",Arial'],['#0d0d0e','Uber Eats','#06c167',()=>'500 92px "Helvetica Neue",Arial'],['#ff8000','JUST EAT','#ffffff',()=>'800 88px Arial']],boxSheet=(()=>{const[c,g]=canv(512,768);BOXL.forEach(([b,t,f,h],i)=>{g.fillStyle=f;g.font=h();g.textAlign='center';g.fillText(t,256,i*256+158,470)});return signMat(sent(tex(c)),{t:1,rows:3})})();
/* buses, cabs and lorries are drawn and shaped once the ride has begun: none is in the first picture. Until then the traffic knows them by their sizes */
const CARLATE=[],lateCar=(q,make)=>{if(SLO.full)return make();q.late=true;q.body=carBox(new THREE.BufferGeometry(),[q.x0,0,-q.w,q.x1,q.y1,q.w],[0,0,0,6]);CARLATE.push(()=>{Object.assign(q,make());q.late=false;fleetMesh(q)});return q};
const CLOD=await Promise.all(WCARS.map(d=>unpackCar(d.lod)));for(const d of WCARS)d.lod.z=null;window.WSEAT=null;
for(const[i,d]of WCARS.entries()){const lod=CLOD[i],body=carBox(new THREE.BufferGeometry(),d.b,d.s),wheel=carBox(new THREE.BufferGeometry(),[-.5,-.5,-.3,.5,.5,.3],[0,0,0,.6]),W=d.W,nr={value:0};carIn(body,lod);for(const[a,n]of[['position',3],['normal',3],['aK',4]])wheel.setAttribute(a,new THREE.BufferAttribute(new Float32Array(n*3),n));const bb=body.boundingBox,two=d.k==='moped',xf=two?W[0][0]:(W[0][0]+W[1][0])/2,xr=two?W[1][0]:(W[2][0]+W[3][0])/2,van_=d.k==='van',lor=d.k==='lorry';
 const roof={saloon:1.44,suv:1.62,electric:1.43,hatch:1.46,estate:1.70,van:2.02,octavia:1.44,fiat:1.48,mini:1.42,p2008:1.51,lorry:2.72,moped:1.4}[d.k],dim=[roof,lor?1.62:van_?xf-.92:xf-1.32-(roof>1.6?.06:0),van_||lor?.92:.74,van_||lor?.55:1.85];
 lod.boundingSphere=body.boundingSphere;
 const m={k:d.k,nr,near:async()=>{const[b,w]=await carFile(d.k);carIn(body,b);carIn(wheel,w)},mat:vehMat({dim,cab:van_||lor,nr}),body,lod,wheel,ff:xf,wb:xf-xr,tr:two?0:(Math.abs(W[0][1])+Math.abs(W[2][1]))/2,wr:W[0][3],side:two?1:W[d.wi][1]>0?-1:1,len:bb.max.x-bb.min.x,x0:bb.min.x,x1:bb.max.x,w:van_?1.0:two?.4:bb.max.z,y1:bb.max.y+.05,nw:two?2:4,d};
 const q=new Quads();if(van_){const V=(y0,y1)=>[1530/2048,1-y1/2048,2030/2048,1-y0/2048];plateQuads(d.pl,q,[V(10,120),V(134,244)]);
  const s=d.side,[x0,x1,nx]=s.x,[y0,y1,ny]=s.y;for(const e of[0,1]){const P=(i,j)=>[lerp(x0,x1,i/(nx-1)),lerp(y0,y1,j/(ny-1)),(e?1:-1)*s.w[e][j*nx+i]],Uu=i=>(e?i/(nx-1):1-i/(nx-1))*1500/2048,Vv=j=>1-256/2048*(1-j/(ny-1));for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const A=P(i,j),B=P(i+1,j),E=P(i+1,j+1),F=P(i,j+1);if(e)q.add(A,B,E,F,Uu(i),Vv(j),Uu(i+1),Vv(j+1),.125);else q.add(B,A,F,E,Uu(i+1),Vv(j),Uu(i),Vv(j+1),.125)}}
  m.sign=q.geo();m.signM=vanSheet}
 else if(two){for(const e of[-1,1]){const z=e*.2165;q.add([-.735-e*.17,1.02,z],[-.735+e*.17,1.02,z],[-.735+e*.17,1.22,z],[-.735-e*.17,1.22,z],0,.667,1,1,1/3)}q.add([-.9515,1.02,-.17],[-.9515,1.02,.17],[-.9515,1.22,.17],[-.9515,1.22,-.17],0,.667,1,1,1/3);m.sign=q.geo();m.signM=boxSheet}
 else if(d.pl.length){m.sign=plateQuads(d.pl,q,PLS).geo();m.signM=carSheet}
 MOD.push(m)}
