/* Fine screens: the town is drawn with as many points as the card can manage in time (TOWNR.r for each point of the window, setPx in 21_loop.js), and only the last pass draws on all points of the screen: it reads
   the picture along a curve through four points each way instead of a straight line through two (cr), and sharpens after that. 1.2 ms, and near the full picture; left to the browser the same picture is soft.
   The canvas keeps its size when the town's changes, so it is never empty in between */
const TOWNR={on:!PHONE&&!Q.has('plain')&&devicePixelRatio>1.4,r:0,/* how many points high the town is drawn: on fine screens fewer than the canvas has. Whoever asks how large a thing stands in the picture means this */high:()=>TOWNR.on?gRT.height:renderer.domElement.height};
/* ---------- post: ambient occlusion, depth of field, bloom, film grade ---------- */
const comp=new EffectComposer(renderer,new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,depthBuffer:Q.has('keepall')}));
/* how many points an edge may be smoothed with in this format on this card; 0 if it will not say */const phoneMS=()=>{try{const gl=renderer.getContext(),a=gl.getInternalformatParameter(gl.RENDERBUFFER,gl.RGBA16F,gl.SAMPLES);return a&&a.length?a[0]:0}catch{return 0}};
// the scene gets its own multisampled buffer with a readable depth texture; everything after works on plain copies
const gRT=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:PHONE?Math.min(PHONE.msaa,phoneMS()):ECO?0:4/* fine screens too: the town is drawn there with fewer points than the screen has, and with two the arch's cables fell into dots that crawled */});
/* computers: 32 bits for a point and not 64, all four samples of it: a ninth of the card's time for a picture was carrying the other half to memory and back. No picture reads how solid a point of the town is, and
   nothing in it is darker than black. The steps are coarser, a 64th of the brightness and a 32nd in blue: the sky and the haze, the only things smooth enough to show them, scatter their points by as much, and a little upwards, for the card always rounds down (THIN32) */
thin32(gRT);
gRT.depthTexture=new THREE.DepthTexture(4,4,THREE.UnsignedIntType);const depthTex=gRT.depthTexture;
const rpass=new RenderPass(scene,cam);{const cp=new FullScreenQuad(new THREE.ShaderMaterial({uniforms:{t:{value:gRT.texture}},depthTest:false,depthWrite:false,toneMapped:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;uniform sampler2D t;void main(){vec4 c=texture2D(t,v);bool bad=!(c.r>=0.&&c.r<6e4&&c.g>=0.&&c.g<6e4&&c.b>=0.&&c.b<6e4);gl_FragColor=bad?vec4(0.,0.,0.,1.):vec4(min(c.rgb,vec3(80.)),1.);}'}));rpass.render=(r,w,rd)=>{r.setRenderTarget(gRT);if(Q.has('keepall'))r.clear();/* emptied by render() itself, after the shadows: emptied before them as well, it would be carried out and back once more */const a=r.autoClear;r.autoClear=true;r.render(scene,cam);r.autoClear=a;noSpill(gRT,true);if(dof.enabled){r.setRenderTarget(rd);cp.render(r)}};rpass.setSize=(w,h)=>gRT.setSize(Math.floor(w),Math.floor(h))}
comp.addPass(rpass);
leafHide=[];const findLeaves=()=>{leafHide.length=0;scene.traverse(o=>{if(o.isMesh&&(['leaf','ppl'].includes(o.userData.x)||(o.material&&o.material.transparent)))leafHide.push(o)})};findLeaves();
let ao=null;if(!mobile&&(!ECO||Q.get('ao')==='1')&&Q.get('ao')!=='0'){ao=new GTAOPass(scene,cam,4,4);ao.gtaoRenderTarget.depthBuffer=ao.pdRenderTarget.depthBuffer=Q.has('keepall');ao.setGBuffer(depthTex);ao.updateGtaoMaterial({radius:2.0,distanceExponent:1.5,thickness:1.4,scale:1.05,samples:6,distanceFallOff:1});ao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:5,rings:2,samples:6});ao.blendIntensity=.8;const ss=ao.setSize.bind(ao);ao.setSize=(w,h)=>{/* two metres of soft shade in a corner look the same however fine the screen: counted in points of the window, not of the card */const k=.4*Math.min(1,1.25/(TOWNR.r||renderer.getPixelRatio()));ss(Math.ceil(w*k),Math.ceil(h*k))};ao.output=GTAOPass.OUTPUT.Off;ao.needsSwap=false;comp.addPass(ao)}
const footLight=streetLight(cam,gRT.texture,depthTex,U.uTH,U);comp.addPass(footLight);
const VSH='varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const dof=new ShaderPass({uniforms:{tDiffuse:{value:null},tD:{value:null},foc:{value:30},ap:{value:0},res:{value:new THREE.Vector2()},nf:{value:new THREE.Vector2(.12,9000)}},vertexShader:VSH,fragmentShader:`varying vec2 vUv;uniform sampler2D tDiffuse,tD;uniform float foc,ap;uniform vec2 res,nf;float lin(vec2 u){float z=texture2D(tD,u).r*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x));}
float coc(float z){return clamp(ap*(z-foc)/z*res.y*.011,-res.y*.014,res.y*.014);}
void main(){float c0=coc(lin(vUv));vec3 s=texture2D(tDiffuse,vUv).rgb;float w=1.;float R=res.y*.014,a=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.2)))*43758.5)*6.283;for(int i=1;i<48;i++){float r=sqrt(float(i)/48.)*R;a+=2.39996;vec2 u=vUv+vec2(cos(a),sin(a))*r/res;float c=coc(lin(u));float m=c<c0&&c<0.||c0>0.?abs(c):min(abs(c),abs(c0));if(c>0.&&c0<=0.)m=min(m,abs(c0));float k=smoothstep(r-1.5,r+.5,m);vec3 t=min(texture2D(tDiffuse,u).rgb,vec3(12.));s+=t*k;w+=k;}gl_FragColor=vec4(s/w,1.);}`});dof.enabled=false;{const o=dof.render.bind(dof);dof.render=(...z)=>{dof.uniforms.tD.value=depthTex;o(...z)}}comp.addPass(dof);
const setDof=on=>{dof.enabled=on};
/* glow and metering share one small pyramid: quarter size and down, four taps a level. The last level is metered into one pixel that eases towards the light, like a camera or an eye */
const bloom=(()=>{const L=5,mk=()=>new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,depthBuffer:false}),dn=[...Array(L)].map(mk),up=[...Array(L-1)].map(mk),met=[0,1].map(()=>new THREE.WebGLRenderTarget(1,1,{type:THREE.HalfFloatType,depthBuffer:false,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter})),vs='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 mm=(u,f)=>new FullScreenQuad(new THREE.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,toneMapped:false,vertexShader:vs,fragmentShader:'varying vec2 v;'+f})),V2=()=>({value:new THREE.Vector2()}),T=()=>({value:null}),
 D0=mm({t:T(),p:V2()},'uniform sampler2D t;uniform vec2 p;vec4 k(vec2 o){vec3 c=texture2D(t,v+o*p).rgb;c=dot(c,c)<1e9?clamp(c,0.,40.):vec3(0.);return vec4(c,1.)/(1.+max(c.r,max(c.g,c.b))*.25);}void main(){vec4 s=k(vec2(-1.,-1.))+k(vec2(1.,-1.))+k(vec2(-1.,1.))+k(vec2(1.,1.));gl_FragColor=vec4(s.rgb/s.w,1.);}'),
 D1=mm({t:T(),p:V2()},'uniform sampler2D t;uniform vec2 p;void main(){gl_FragColor=vec4((texture2D(t,v).rgb*4.+texture2D(t,v+p*vec2(-1.,-1.)*1.3).rgb+texture2D(t,v+p*vec2(1.,-1.)*1.3).rgb+texture2D(t,v+p*vec2(-1.,1.)*1.3).rgb+texture2D(t,v+p*1.3).rgb)*.125,1.);}'),
 UP=mm({a:T(),b:T(),p:V2(),w:{value:.6}},'uniform sampler2D a,b;uniform vec2 p;uniform float w;void main(){vec3 s=(texture2D(b,v+p*vec2(.75,.25)).rgb+texture2D(b,v+p*vec2(-.25,.75)).rgb+texture2D(b,v+p*vec2(-.75,-.25)).rgb+texture2D(b,v+p*vec2(.25,-.75)).rgb)*.25;gl_FragColor=vec4(mix(texture2D(a,v).rgb,s,w),1.);}'),
 // centre-weighted average in stops; the correction is partial and limited so night stays night and shade still reads as shade
 ME=mm({t:T(),o:T(),e:{value:1},k:{value:1},g:{value:.18},lo:{value:.72},hi:{value:1.7}},'uniform sampler2D t,o;uniform float e,k,g,lo,hi;void main(){float s=0.,w=0.;for(int y=0;y<8;y++)for(int x=0;x<12;x++){vec2 u=(vec2(x,y)+.5)/vec2(12.,8.);vec2 d=u-vec2(.5,.45);float q=exp(-dot(d,d)*3.5);s+=q*log2(clamp(dot(texture2D(t,u).rgb,vec3(.2126,.7152,.0722))*e,.004,3.));w+=q;}float c=clamp(pow(g/exp2(s/w),.42),lo,hi);float p=texture2D(o,vec2(.5)).r;if(!(p>.05&&p<20.))p=c;gl_FragColor=vec4(mix(p,c,k),exp2(s/w),0.,1.);}');
 let mi=0,lt=-1,odd=false;const lp=new V3(1e9,0,0),run=(r,q,rt)=>{r.setRenderTarget(rt);q.render(r)};
 return{enabled:true,needsSwap:false,clear:false,renderToScreen:false,strength:.04,meter:met,dispose(){},setSize(w,h){odd=true;w=Math.ceil(w/4);h=Math.ceil(h/4);for(let i=0;i<L;i++){dn[i].setSize(Math.max(1,w),Math.max(1,h));up[i]?.setSize(Math.max(1,w),Math.max(1,h));w=Math.ceil(w/2);h=Math.ceil(h/2)}},
  render(r,wb,rb){if(PHONE||U.uNight.value<.2){/* the glow is so soft and faint that one picture in two may keep the one before (computers: by day); not after a jump, nor a change of size */odd=!odd;if(odd&&lt>=0&&lp.distanceToSquared(cam.position)<4)return}VPB.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);if(!dof.enabled)rb=gRT;let u=D0.material.uniforms;u.t.value=rb.texture;u.p.value.set(1/rb.width,1/rb.height);run(r,D0,dn[0]);u=D1.material.uniforms;for(let i=1;i<L;i++){u.t.value=dn[i-1].texture;u.p.value.set(1/dn[i-1].width,1/dn[i-1].height);run(r,D1,dn[i])}
   u=UP.material.uniforms;for(let i=L-2;i>=0;i--){u.a.value=dn[i].texture;u.b.value=i===L-2?dn[L-1].texture:up[i+1].texture;u.p.value.set(1/dn[i+1].width,1/dn[i+1].height);u.w.value=.62;run(r,UP,up[i])}
   const dt=T_()-lt,far=lp.distanceToSquared(cam.position)>900;lt=T_();lp.copy(cam.position);u=ME.material.uniforms;u.t.value=dn[3].texture;u.o.value=met[mi].texture;u.e.value=expo;u.k.value=far||dt<0||dt>.6?1:1-Math.exp(-dt*1.5);const N=U.uNight.value;u.g.value=lerp(.19,.10,N);u.lo.value=lerp(.72,.8,N);u.hi.value=lerp(1.9,2.2,N);mi^=1;run(r,ME,met[mi]);
   u=grade.uniforms;u.tB.value=up[0].texture;u.tH.value=up[2].texture;u.tE.value=met[mi].texture;u.kb.value=this.strength}}})();
let T_=()=>U.uTime.value;comp.addPass(bloom);
// film looks: [contrast, saturation, shadow tint, highlight tint, grain, vignette, black lift]
const LOOKS={Natural:[1.03,1.08,[-.003,.0,.006],[.010,.004,-.008],.007,.10,0],'Kodak warm':[1.0,.98,[-.006,.0,.012],[.022,.008,-.022],.018,.20,.008],'Teal and orange':[1.05,1.0,[-.022,.004,.026],[.034,.008,-.032],.014,.26,.004],'Cool documentary':[.95,.78,[-.004,.0,.010],[-.006,.0,.008],.016,.16,.012]};
/* the camera the glow was last drawn with: a picture that keeps the glow of the one before reads it where the same far things stand now, or it jumps to and fro at every bright edge while one turns */const VPB=new THREE.Matrix4(),MBL={p:new THREE.Matrix4(),v:new THREE.Matrix4(),c:new V3(),t:-1};
/* one last pass does everything the eye sees as "the camera": glow, exposure, film curve, look, a breath of grain */
const grade=new ShaderPass({uniforms:{tDiffuse:{value:null},tB:{value:null},tH:{value:null},tE:{value:null},tS:{value:null},tZ:{value:null},tF:{value:null},kF:{value:0},tA:{value:null},kA:{value:0},wb:{value:new V3(1,1,1)},kb:{value:.04},ex:{value:1},g0:{value:new THREE.Vector4()},sh:{value:new V3()},hi:{value:new V3()},lift:{value:0},t:{value:0},mb:{value:0},sj:{value:new THREE.Vector4()},dy:{value:1},gB:{value:new THREE.Matrix4()},iVP:{value:new THREE.Matrix4()},wM:{value:new THREE.Matrix4()},wC:{value:new THREE.Vector4()},wB:{value:new THREE.Vector4()},wp:{value:0},pVP:{value:new THREE.Matrix4()},bar:{value:0},res:{value:new THREE.Vector2()}},vertexShader:'varying vec2 vUv;varying vec3 vG;uniform mat4 gB;void main(){vUv=uv;vG=(gB*vec4(uv*2.-1.,1.,1.)).xyw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 vUv;varying vec3 vG;uniform sampler2D tZ,tS,tA,tB,tH,tE,tF;uniform float kA,kF;uniform vec4 g0;uniform vec3 sh,hi,wb;uniform float lift,t,bar,kb,ex;uniform vec2 res;uniform mat4 iVP,pVP;${PHONE?'':'uniform mat4 wM;uniform vec4 wC,wB;uniform float wp;'}uniform float mb,dy;uniform vec4 sj;/* the rider moves with the camera: sharp, and no part of the streaks behind */bool own(vec2 u,float z){vec4 w=iVP*vec4(u*2.-1.,z*2.-1.,1.);w.xyz=w.xyz/w.w-sj.xyz;return dot(w.xz,w.xz)<sj.w&&w.y>.05&&w.y<2.3;}float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
const vec3 LW=vec3(.2126,.7152,.0722);
vec3 film(vec3 c){c=mat3(.842479062,.0423282422,.0423756549,.0784336,.878468636,.0784336,.0792237451,.0791661274,.879142974)*c;c=clamp((log2(max(c,1e-7))+12.47393)/16.5,0.,1.);vec3 x=c*c,y=x*x;c=15.5*y*x-40.14*y*c+31.96*y-6.868*x*c+.4298*x+.1191*c-.00232;
 c=pow(max(c*FS,0.),vec3(FP));float l=dot(c,LW);c=l+FT*(c-l);return mat3(1.196879005,-.0528968518,-.0529716355,-.0980208811,1.15190313,-.0980434501,-.0990297441,-.0989611768,1.15107367)*c;}
// a camera shutter: things streak by as you move. Worked out from depth, so the bike and hands stay sharp
${TOWNR.on?`vec3 rd(float x,float y){return min(texture2D(tS,vec2(x,y)).rgb,vec3(12.));}
vec3 cr(vec2 u){vec2 S=vec2(textureSize(tS,0)),q=u*S-.5,f=fract(q),t=floor(q)+.5,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w=w1+w2,a=(t-1.)/S,b=(t+2.)/S,m=(t+w2/w)/S;vec4 k=vec4(w.x*w0.y,w0.x*w.y,w3.x*w.y,w.x*w3.y);float n=w.x*w.y;return max((rd(m.x,a.y)*k.x+rd(a.x,m.y)*k.y+rd(m.x,m.y)*n+rd(b.x,m.y)*k.z+rd(m.x,b.y)*k.w)/(k.x+k.y+k.z+k.w+n),vec3(0.));}`:''}
vec2 W;/* where in the picture of the town this point is read: its own place, or in a picture between two (19a_between.js) where the last one had what is seen here now */
${PHONE||!Q.has('between')?'':`bool goes(vec2 u,float z){if(.12/(1.-z+1e-7)<.95)return true;if(wB.x<=0.)return false;vec4 w=iVP*vec4(u*2.-1.,z*2.-1.,1.);w.xyz=w.xyz/w.w-wC.xyz;float c=cos(wC.w),s=sin(wC.w);return abs(w.x*c-w.z*s)<wB.x&&abs(w.x*s+w.z*c)<wB.y&&w.y>wB.z&&w.y<wB.w;}
float far_(float z){return .12/(1.-z+1e-7);}/* metres */
/* the nearest thing within a point's width: a cable is thinner than a point, and its own depth would come in dashes */float dz(vec2 u){vec2 p=1./vec2(textureSize(tZ,0));return min(texture2D(tZ,u).r,min(min(texture2D(tZ,u+p).r,texture2D(tZ,u-p).r),min(texture2D(tZ,u+vec2(p.x,-p.y)).r,texture2D(tZ,u+vec2(-p.x,p.y)).r)));}
vec2 was(vec2 u,float z){vec4 q=wM*vec4(u*2.-1.,z*2.-1.,1.);return q.w<=0.?u:clamp(q.xy/q.w*.5+.5,0.,1.);}
bool like(float a,float b){a=far_(a);b=far_(b);return abs(a-b)<.04*min(a,b)+.06;}
/* Where did that stand which is seen here now? What a guess of its distance leads to must itself lie at that distance, or it is something else. Three answers in turn:
   something nearer has slid in front (looked for along the way near things take); what stood here, or behind it; and where nothing fits, a gap has opened that nobody has seen yet: it gets what lies behind, the farther of the two, never the thing that has just left */
/* The ground that comes out from under the bars was never drawn. Any line there would be made up, and would flicker against the true picture after it: it gets the plain colour of the paving beside it, without a joint */
vec2 G;vec3 plain(vec2 u){vec3 a=vec3(0.);float n=0.;vec2 q=vec2(-G.y*res.y/res.x,G.x*res.x/res.y);for(int i=0;i<10;i++){float f=float(i);vec2 e=u+G*(f*.45)+q*(fract(f*.618+.3)*3.-1.5);if(!goes(e,texture2D(tZ,e).r)){a+=min(texture2D(tS,e).rgb,vec3(12.));n+=1.;}}return n>0.?a/n:texture2D(tS,u).rgb;}
vec2 warp(vec2 u){float z=dz(u);if(goes(u,z))return u;vec2 n=was(u,1.-.12/.95)-u,r;float c=z,q;for(int i=0;i<4;i++){q=texture2D(tZ,u+n*(.07*exp2(float(i)))).r;if(q<c&&far_(q)>.95)c=q;}
if(!like(c,z)){r=was(u,c);q=dz(r);if(like(q,c)&&!goes(r,q))return r;}
r=was(u,z);q=dz(r);if(goes(r,q)){G=u-r;return u;}if(like(q,z))return r;
vec2 r2=was(u,q);float q2=dz(r2);return goes(r2,q2)?r:like(q2,q)||q2>q?r2:r;}
`}vec3 crisp(vec3 c){/* a camera's edge contrast, limited by what is already there so nothing rings */vec2 p=1./vec2(textureSize(tS,0));vec3 a=texture2D(tS,W+vec2(p.x,0.)).rgb,b=texture2D(tS,W-vec2(p.x,0.)).rgb,d=texture2D(tS,W+vec2(0.,p.y)).rgb,e=texture2D(tS,W-vec2(0.,p.y)).rgb;vec3 lo=min(c,min(min(a,b),min(d,e))),hi=max(c,max(max(a,b),max(d,e)));if(!(dot(hi,hi)<1e6))return c;vec3 w=sqrt(clamp(min(lo,2.*c-lo)/max(hi,vec3(1e-4)),0.,1.));float k=-.105*dot(w,LW);return clamp((c+(a+b+d+e)*k)/(1.+4.*k),lo,hi);}
${EDGE_AA?`float el(vec3 c){float l=dot(c,LW);return l/(l+.35);}
/* phones: the steps along an edge are smoothed here, once for the whole picture (after T. Lottes, FXAA): find which way the edge runs from the four corners, and mix along it */
vec3 smoothE(){
 vec2 p=1./res;
 vec3 m=texture2D(tS,W).rgb;
 float a=el(texture2D(tS,W+p*vec2(-.5,-.5)).rgb),b=el(texture2D(tS,W+p*vec2(.5,-.5)).rgb);
 float c=el(texture2D(tS,W+p*vec2(-.5,.5)).rgb),d=el(texture2D(tS,W+p*vec2(.5,.5)).rgb);
 float o=el(m),lo=min(o,min(min(a,b),min(c,d))),hi=max(o,max(max(a,b),max(c,d)));
 float span=hi-lo,l=(a+b+c+d)*.25;
 // The four existing bilinear samples enclose the centre. Restore
 // small variations of luminance lost to filtering, fading the gain
 // at black, around lamps and at high-contrast edges.
 float detail=(o-l)*(.52-.48*smoothstep(.05,.21,span))*smoothstep(.001,.010,span);
 float gain=1.+clamp(detail/(.068+o*(1.-o)),-.076,.082);
 if(!(span>max(.03,hi*.11)))return m*gain;
 vec2 v=vec2((c+d)-(a+b),(a+c)-(b+d));
 v=clamp(v/(min(abs(v.x),abs(v.y))+max(l*.12,.008)),-6.,6.)*p;
 vec3 q=.5*(min(texture2D(tS,W-v*.1667).rgb,vec3(12.))+min(texture2D(tS,W+v*.1667).rgb,vec3(12.)));
 vec3 r=q*.5+(min(texture2D(tS,W-v*.5).rgb,vec3(12.))+min(texture2D(tS,W+v*.5).rgb,vec3(12.)))*.25;
 float t=el(r);vec3 edge=t<lo||t>hi?q:r;
 return mix(edge,m,.29-.25*smoothstep(.07,.22,span))*gain;
}`:''}
vec3 seen(){vec3 c=${EDGE_AA?'smoothE();if(true)return c;c=':''}crisp(${TOWNR.on?'cr(W)':'texture2D(tS,W).rgb'});if(mb<=0.)return c;float z0=texture2D(tZ,W).r,zl=.12/(1.-z0+1e-7),k=smoothstep(1.5,2.6,zl);if(k<=0.||sj.w>0.&&own(W,z0))return c;vec4 w=iVP*vec4(W*2.-1.,z0*2.-1.,1.);w/=w.w;vec4 q=pVP*w;if(q.w<=.1)return c;vec2 v=(W-(q.xy/q.w*.5+.5))*mb*k;float L=length(v*res);if(L<.7)return c;v*=min(1.,res.y*.022/L);float j=h(gl_FragCoord.xy+fract(t)*37.)-.5,s=1.;vec3 a=min(c,vec3(12.));for(int i=0;i<8;i++){vec2 u=W+v*((float(i)+.5+j)/8.-.5);float zu=texture2D(tZ,u).r,o=smoothstep(1.4,2.2,.12/(1.-zu+1e-7));if(sj.w>0.&&own(u,zu))o=0.;vec3 e=texture2D(tS,u).rgb;e=dot(e,e)<1e9?min(e,vec3(12.)):vec3(0.);a+=e*o;s+=o;}return a/s;}
void main(){vec2 d=vUv-.5;W=vUv;${PHONE||!Q.has('between')?'':'G=vec2(0.);if(wp>0.)W=warp(vUv);'}if(abs(d.y)>.5-bar){gl_FragColor=vec4(0.,0.,0.,1.);return;}float r2=dot(d,d);vec3 c=seen();${PHONE||!Q.has('between')?'':'if(wp>0.&&dot(G,G)>0.)c=plain(vUv);'}if(!(dot(c,c)<1e9))c=vec3(0.);c=min(c,vec3(80.));float l0=dot(c,LW);
 vec2 gu=vG.xy/max(vG.z,1e-4)*.5+.5;vec3 b=texture2D(tB,gu).rgb,hl=texture2D(tH,gu).rgb;float z=.12/(1.-texture2D(tZ,W).r+1e-7),nz=1.-smoothstep(120.,600.,z);float e=ex*texture2D(tE,vec2(.5)).r;if(kA>0.){float a=mix(1.,texture2D(tA,W).r,kA*nz),su=smoothstep(.20,.75,l0*e);c*=mix(a,mix(a,1.,.6),su);} // corners darken in shade, much less where the sun reaches
 if(kF>0.){
  vec4 f=texture2D(tF,W);
  ${mobile?'':`if(kF<1.5){
   // A half-resolution visibility sample estimates only a handful of
   // directions. Combine the neighbouring estimates on this surface
   // before darkening it. Ignore samples on the next person, or the sky.
   float dep=z/.12;
   float centre=1.-smoothstep(.046,.22,abs(f.r*dep-1.));
   if(z<32.&&f.a>.003){
    vec2 d=vec2(.77,.86)/vec2(textureSize(tF,0)),h=vec2(d.x,-d.y);
    vec4 u=texture2D(tF,W+d),v=texture2D(tF,W-d),s=texture2D(tF,W+h),t_=texture2D(tF,W-h);
    vec4 dz=vec4(u.r,v.r,s.r,t_.r)*dep-1.;
    vec4 wt=max(vec4(0.),1.-dz*dz*70.);
    float w=dot(wt,vec4(1.));
    float den=.87*centre+w;
    float a=(.87*centre*f.a+dot(wt,vec4(u.a,v.a,s.a,t_.a)))/max(.42,den);
    f.a=mix(a,f.a*centre,smoothstep(20.,32.,z));
   }else f.a*=centre;
   c*=1.-f.a;
  }else`}{
   if(z<24.&&f.a>0.){
    // Keep the first reflection of a shoe sharp where it meets the stone.
    vec2 d=vec2(.64,.97)/vec2(textureSize(tF,0));
    vec4 a=texture2D(tF,W+d)+texture2D(tF,W-d)+texture2D(tF,W+vec2(-d.x,d.y))+texture2D(tF,W+vec2(d.x,-d.y));
    float blur=smoothstep(2.,11.,z)*.78;
    ${mobile?'':'if(f.r+f.g+f.b<.00001)blur=.78;'}
    f=mix(f,a*.25,blur);
   }
   c=c*(1.-f.a)+f.rgb;
  }
 }
 c=mix(c,b,kb);{float lb=dot(b,LW),q=max(lb*e-.24,0.);c+=b/max(lb,1e-5)*q*q/(q+.5)/e*(1.-dy)*.22;}/* after dark a lamp glares: its light spreads in the lens */c+=max(hl*e-1.4,0.)/e*vec3(.055,.016,.006); // halation: film base scatters red round the brightest things
 c*=wb*e*mix(1.,1.46,dy)*(1.-g0.w*smoothstep(.10,.55,r2)*1.6);c=film(c);{float l=dot(c,LW);vec3 q=c-l;float m=max(max(abs(q.r),abs(q.g)),abs(q.b));c=l+q/(1.+m*m*1.0);float g=c.g-max(c.r,c.b);c.g-=max(g,0.)*.36;c.r+=max(g,0.)*.05;c.b+=max(g,0.)*.05;}
 float l=dot(c,LW);c=mix(vec3(l),c,g0.y);c=(c-.42)*(g0.x+${Q.has('clearair')?'.13':'.10'}*dy)+.42+.02*dy;l=clamp(l,0.,1.);c+=sh*(1.-l)*(1.-l)+hi*l;c=c*(1.-lift)+lift;c*=1.-${Q.has('clearair')?'.28':'.195'}*min(dy*1.6,1.)*exp(-pow(dot(c,LW),2.)*17.4);/* by day the deepest shade goes on down, as a camera has it; nothing above a third is touched */c+=(h(vUv*res+fract(t)*91.)-.5)*g0.z*(1.2-l);gl_FragColor=vec4(clamp(c,0.,1.),1.);}`.replace('FS','1.08').replace('FP','1.28').replace('FT','1.10')});comp.addPass(grade);gradeOn=true;grade.uniforms.wb.value.copy(_wb);{const o=grade.render.bind(grade);grade.render=(...z)=>{const u=grade.uniforms;{/* half a frame's shutter at 60; none after a cut */const P=MBL.p,V=MBL.v.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse),T=T_(),dt=T-MBL.t,far=MBL.c.distanceToSquared(cam.position)>9;u.iVP.value.copy(V).invert();u.gB.value.multiplyMatrices(VPB,u.iVP.value);u.dy.value=(1-U.uNight.value)*(wx==='rain'?.55:wx==='cloud'?.75:1)*clamp((U.uSunD.value.y-.02)/.26,.12,1);u.pVP.value.copy(P);u.sj.value.set(bk.x,bk.y,-bk.n,mode==='ride'&&bk.view?1.45:0);/* only in the film: on the bike it drew the paving into a hatch and made the ride soft, where a real eye follows the ground */u.mb.value=far||!(dt>.002&&dt<.12)||mode!=='cine'||mobile?0:.62*Math.min(1.6,.0167/dt);if(dt>0){P.copy(V);MBL.t=T;MBL.c.copy(cam.position)}}u.ex.value=renderer.toneMappingExposure;u.tS.value=dof.enabled?z[2].texture:gRT.texture;u.tZ.value=depthTex;u.tF.value=footLight.enabled&&footLight.active?footLight.texture:null;u.kF.value=u.tF.value?(footLight.dry?1:2):0;u.kA.value=ao&&ao.enabled?(wx==='clear'?.80:.95):0;u.tA.value=ao?ao.pdRenderTarget.texture:null;o(...(grade.was=z))};/* the last pass once more, over what is there */grade.again=()=>{if(grade.was)o(...grade.was)}}
const look={ev:1};function setLook(n){const L=LOOKS[n],u=grade.uniforms;u.g0.value.set(L[0],L[1],L[4],L[5]);u.sh.value.set(...L[2]);u.hi.value.set(...L[3]);u.lift.value=L[6]}setLook('Natural');
let baseFov=52;const el_=renderer.domElement;function size(){const w=PHONE&&el_.clientWidth||innerWidth,h=PHONE&&el_.clientHeight||innerHeight;/* as an app from the home screen a phone may say it is less high than what it shows */{const p=renderer.getPixelRatio(),e=renderer.domElement;if(!TOWNR.on||e.width!==Math.floor(w*p)||e.height!==Math.floor(h*p))renderer.setSize(w,h,false)}SLO.sized=true;/* the canvas is empty now: the very next refresh has to draw (21_loop.js) */comp.setPixelRatio(TOWNR.r||renderer.getPixelRatio());comp.setSize(w,h);const p=renderer.getPixelRatio();for(const q of[grade,dof])q.uniforms.res.value.set(w*p,h*p);cam.aspect=w/h;cam.updateProjectionMatrix()}if(!PHONE)addEventListener('resize',size);/* phones: 20y_in_the_hand.js */size();
