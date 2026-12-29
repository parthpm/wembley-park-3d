/* The nearest layer of light underfoot. The ground material already sees
   the sky and the buildings, including ones outside the field of view.
   Here we can also see the actual people, bikes and cars in the water.
   Work in view space in metres. Subtracting large world coordinates at
   the far end of the map loses the contact between a sole and the stone.

   RGB is incident light times coverage. A is the fraction to take out of
   the direct picture. Linear filtering of the four channels together then
   softens a reflected edge without painting the pavement outside it. */
function streetLight(view,colour,depth,heights,light){
 const small=!!PHONE||ECO;
 const nearShade=!mobile&&Q.get('ao')!=='0';
 const water=!Q.has('dryglass');
 const taps=small?8:12;
 const shadeTaps=small?6:10;
 const out=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,depthBuffer:false});
 const u={src:{value:colour},dep:{value:depth},land:heights,wc:{value:view.matrixWorld},
  lens:{value:new THREE.Vector2()},clipD:{value:new THREE.Vector2()},
  grid:{value:new THREE.Vector4(-TR.x0,TR.n0,TR.s,0)},night:light.uNight,wet:light.uWet,
  seconds:light.uTime||{value:0},shade:{value:0}};
 const mat=new THREE.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,toneMapped:false,
  vertexShader:'varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`varying vec2 st;
uniform mat4 wc;
uniform vec2 lens,clipD;
uniform vec4 grid;
uniform float night,wet,shade,seconds;
uniform sampler2D src,dep,land;
vec2 sizePx;
float zAt(vec2 uv){return clipD.x/(clipD.y-texture2D(dep,uv).r);}
vec3 at(vec2 uv,float z){return vec3((uv*2.-1.)*lens*z,-z);}
vec2 snap(vec2 uv){return (floor(uv*sizePx)+.5)/sizePx;}
float n2(vec2 p){
 vec3 h=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
 h+=dot(h,h.yzx+33.33);return fract((h.x+h.y)*h.z);
}
// Each impact is born at a different point in a patch of wet stone.
// The leading wave travels about 11 cm in a third of a second, then
// dies within the patch. Ripples stay in place as the rider turns.
vec2 ringSlope(vec2 w){
 vec2 p=mat2(1.8,1.35,-1.35,1.8)*w;
 vec2 patchId=floor(p);
 float cycle=seconds*1.75+n2(patchId);
 float t=fract(cycle);
 vec2 centre=fract(vec2(.234,.641)*floor(cycle)+vec2(n2(patchId+57.1),n2(patchId-89.7)));
 vec2 q=fract(p)-.5-(centre-.5)*.32;
 float r=length(q),s=r-t*.41;
 if(abs(s)>.095||t>.76)return vec2(0.);
 float wave=sin(s*91.)*(1.-smoothstep(.025,.095,abs(s)));
 wave*=smoothstep(0.,.05,t)*(1.-smoothstep(.14,.76,t));
 return mat2(.8,-.6,.6,.8)*q*(wave/max(r,.025));
}
// On a silhouette prefer the sample on the same side of the edge.
vec3 along(vec2 uv,vec2 d,vec3 p){
 float a=zAt(uv+d),b=zAt(uv-d);
 return abs(a+p.z)<abs(b+p.z)?at(uv+d,a)-p:p-at(uv-d,b);
}
// A short-range visibility integral for low-power screens. The centre of
// each tap is snapped to the texel read, including at oblique angles.
float localShade(vec2 uv,vec3 p,vec3 N){
 float z=-p.z;
 float range=clamp(.52+z*.029,.56,1.9);
 vec2 footprint=vec2(min(.105,range/z)*.5)/lens;
 float phi=6.283185*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
 vec2 dir=vec2(cos(phi),sin(phi));
 // Limit the depth of that disk as well as the projected radius.
 // At arm's length a coat 40 cm behind an elbow cannot cast a
 // contact shadow on it.
 float reach=min(range,.134+.102*z);
 float sum=0.;
 for(int i=0;i<${shadeTaps};i++){
  float t=(float(i)+.80)/${shadeTaps}.;
  vec2 a=snap(uv+dir*footprint*(.07+.93*t*t));
  dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
  vec3 v=at(a,zAt(a))-p;
  float d2=dot(v,v),vis=max(0.,dot(N,v)*inversesqrt(max(.00001,d2))-.095);
  sum+=vis*max(0.,1.-d2/(reach*reach));
 }
 return min(.59,sum*(2.6/${shadeTaps}.))*(1.-smoothstep(45.,95.,z));
}
// In screen space a straight ray traverses equal intervals in reciprocal
// depth. Start with short strides near the shoe, then take larger ones
// towards the skyline. Each crossing gets three steps of bisection.
vec4 mirrorOf(vec2 uv,vec3 p,vec3 up,vec3 site){
 vec2 field=((site.xz+grid.xy)/grid.z+.5)/vec2(textureSize(land,0));
 float ground=texture2D(land,field).r;
 float z=-p.z;
 if(abs(site.y-ground)>.19||z>24.)return vec4(0.);
 vec3 eye=normalize(p);
 float grazing=clamp(1.+dot(up,eye),0.,1.);
 if(grazing<.08)return vec4(0.);
 vec2 w=site.xz;
 // One tilt per roughly 10 cm sett, with a shorter, less coherent grain
 // from the surface of the water. Anchor both in the world as we move.
 float near_=1.-smoothstep(3.,13.,z);
 vec2 stone=floor(vec2(w.x+w.y,w.x-w.y)*7.07107);
 float tilt=(n2(stone)-.5)*near_,grain=(n2(floor(w*63.))-.5)*near_;
 vec3 ray=reflect(eye,up);
 ${small?'':`if(z<7.5){
  vec2 ring=ringSlope(w);
  vec3 dn=vec3(ring.x,0.,ring.y)*(.032*(1.-smoothstep(3.5,7.5,z)));
  ray=reflect(eye,normalize(up+dn*mat3(wc)));
 }`}
 vec2 du=(ray.xy+ray.z*(uv*2.-1.)*lens)*.5/lens;
 du+=vec2(tilt*.015+grain*.006,tilt*.024+grain*.022);
 float left=0.,lastZ=z,limit=.87/max(.63,-ray.z);
 for(int i=0;i<${taps};i++){
  float f=(float(i)+1.)/${taps}.;
  float t=limit*f*f;
  vec2 a=uv+t*du;
  if(any(greaterThan(abs(a-.5),vec2(.499))))break;
  float q=zAt(a),d=z/(1.+t*ray.z);
  // The next stride can clear a person's head altogether. If it passed
  // the last measured surface, check at that exact depth before advancing.
  if(q>d&&lastZ>z&&lastZ<d&&ray.z<-.1){
   float hit=(z/lastZ-1.)/ray.z;
   float sampleZ=zAt(uv+hit*du);
   if(hit>left&&abs(sampleZ-lastZ)<.025*lastZ){q=sampleZ;t=hit;d=lastZ+.0001;}
  }
  lastZ=q;
  if(q<d&&q>z-.035){
   float lo=left,hi=t;
   for(int j=0;j<3;j++){
    float mid=(lo+hi)*.5;
    float v=zAt(uv+mid*du);
    if(v<z/(1.+mid*ray.z)&&v>z-.035)hi=mid;else lo=mid;
   }
   a=uv+du*hi;q=zAt(a);d=z/(1.+hi*ray.z);
   float rise=dot(at(a,q)-p,up);
   float k=1.-smoothstep(.075+.021*q,.22+.078*q,d-q);
   k*=smoothstep(.008,.095,rise)*(1.-smoothstep(7.5,24.,z));
   k*=1.-smoothstep(.44,.50,max(abs(a.x-.5),abs(a.y-.5)));
   if(k<.001){left=t;continue;}
   vec2 spread=vec2(.0032,.0115)*min(1.,hi*2.6);
   vec3 c=.50*texture2D(src,a).rgb+.25*(texture2D(src,a+spread).rgb+texture2D(src,a-spread).rgb);
   if(!(dot(c,c)<1.e7))return vec4(0.);
   // Most of the broad sky and facade reflection at grazing angles
   // already comes from the road itself. Retain the nearby silhouettes.
   // A thin film near the handlebar has very low reflectance. It
   // becomes a much stronger mirror looking almost along the street.
   // Compress hot lettering in luminance, preserving the sign's colour.
   float g2=grazing*grazing;
   float film=.042+.49*g2*g2*mix(.64,1.,grazing);
   k*=film*(.90+.36*tilt+.23*grain);
   float l=dot(c,vec3(.2126,.7152,.0722));
   c*=1./(1.+max(0.,l-.24)*mix(1.84,1.08,night));
   return vec4(min(c,vec3(.94))*k,k);
  }
  left=t;
 }
 return vec4(0.);
}
void main(){
 sizePx=vec2(textureSize(dep,0));vec2 uv=snap(st);
 float z=zAt(uv);gl_FragColor=vec4(0.);
 if(z>96.||z<.16)return;
 vec3 p=at(uv,z);
 vec3 a=along(uv,vec2(1./sizePx.x,0.),p),b=along(uv,vec2(0.,1./sizePx.y),p);
 vec3 cr=cross(a,b);float n2_=dot(cr,cr);
 if(!(n2_>1.e-17))return;
 vec3 N=cr*inversesqrt(n2_);
 vec3 up=vec3(wc[0].y,wc[1].y,wc[2].y);
 vec4 m=vec4(0.);
 ${water?'if(wet>.5&&dot(up,N)>.91)m=mirrorOf(uv,p,up,(wc*vec4(p,1.)).xyz);':''}
 ${nearShade?`if(shade>0.){
  m.a+=(1.-m.a)*shade*localShade(uv,p,N);
  // With no reflection the unused red channel can carry reciprocal
  // depth. Keep the same units as the camera pass, even in seat mode.
  if(wet<=.5)m.r=max(0.,1.-clipD.y+clipD.x/z)+1e-7;
 }`:''}
 gl_FragColor=m;
}`});
 const quad=new FullScreenQuad(mat);
 return{enabled:true,needsSwap:false,clear:false,texture:out.texture,active:false,dry:false,
  setSize(w,h){
   const ratio=Math.min(small?.40:.5,Math.sqrt((small?220000:540000)/(w*h)));
   out.setSize(Math.max(1,Math.ceil(w*ratio)),Math.max(1,Math.ceil(h*ratio)));
  },
  render(r){
   u.shade.value=nearShade&&!(ao&&ao.enabled)?1:0;
   this.active=!!(u.shade.value||water&&u.wet.value>.5);
   this.dry=!!u.shade.value&&u.wet.value<=.5;
   if(!this.active)return;
   const p=view.projectionMatrix.elements,k=view.far/(view.far-view.near);
   u.lens.value.set(1/p[0],1/p[5]);u.clipD.value.set(view.near*k,k);
   r.setRenderTarget(out);quad.render(r);
  },dispose(){mat.dispose();quad.dispose();out.dispose()}
 };
}
