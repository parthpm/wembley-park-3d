/* Thin leaves. A scanned twig supplies both its local orientation and the
   light it absorbs. A second normal, stored in the tree, describes its
   part of the crown. Keep the two separate. A leaf can transmit the sun
   towards the eye while its branch stays in the shade of the whole tree.
   Near and far use this same response. On the way down to a subpixel the
   fine direction broadens into a lobe around the branch, never a flat card.
   No metal/roughness environment lookup or opaque-surface BRDF per leaf. */
function crownLight(m){
 const prev=m.onBeforeCompile;
 m.customProgramCacheKey=()=> 'leafLight3';
 m.onBeforeCompile=s=>{
  prev(s);
  s.fragmentShader=`
 uniform float uNight,uWet,uLf;
 uniform vec3 uSunD,uSunC,uAmb;
 uniform sampler2D tNrm;
 varying vec4 vT,vLt;
 varying vec3 vLp;
 varying float vSh;
 #include <common>
 #include <packing>
 #include <uv_pars_fragment>
 #include <map_pars_fragment>
 #include <color_pars_fragment>
 #include <normal_pars_fragment>
 #include <alphatest_pars_fragment>
 #include <fog_pars_fragment>
 #include <shadowmap_pars_fragment>
 ${LEAFS}
 void main(){
  vec3 toEye=cameraPosition-vT.xyz;
  float d=length(toEye);
  vec3 V=toEye/max(d,.001),L=uSunD;
  vec2 dx=dFdx(vMapUv),dy=dFdy(vMapUv);
  vec3 a=dFdx(vT.xyz),b=dFdy(vT.xyz);
  bool shrub=uLf>.98;
  vec4 diffuseColor=texture2D(map,vMapUv,shrub?.20:mix(-.24,-.64,vLt.x));
  #include <color_fragment>
  float lod=clamp(.5*log2(1.+max(dot(dx,dx),dot(dy,dy))*1048576.),0.,6.);
  float avenue=vLt.x;
  float coverage=diffuseColor.a*(1.+lod*(shrub?.14:mix(.026,-.008,avenue)));
  // Only a multisampled target can use alpha as coverage. At middling
  // distances preserve the openings between sprays and the fine twigs.
  #ifdef ALPHA_TO_COVERAGE
   float w=clamp(fwidth(coverage),.045,.49)*.68;
   coverage=smoothstep(alphaTest-w,alphaTest+w,coverage);
   if(coverage<.02)discard;
  #else
   if(coverage<alphaTest)discard;
   coverage=1.;
  #endif
  vec3 twig=normalize((vec4(vNormal,0.)*viewMatrix).xyz+1e-7);
  vec3 n=twig;
  float detail=1.-smoothstep(2.9,5.1,lod);
  if(detail>0.){
   vec3 tangent=normalize((a*dy.y-b*dx.y)*sign(dx.x*dy.y-dx.y*dy.x)+1.e-9);
   vec3 bitangent=normalize((b*dx.x-a*dy.x)*sign(dx.x*dy.y-dx.y*dy.x)+1.e-9);
   vec3 scan=textureGrad(tNrm,vMapUv,dx,dy).rgb*2.-1.;
   n=normalize(twig+detail*(tangent*scan.x+bitangent*scan.y)*1.52);
  }
  float facing=dot(n,L),sun=cloudSh(vT.xz);
  #if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
   sun*=leafSh(vDirectionalShadowCoord[0],directionalLightShadows[0].shadowMapSize,directionalLightShadows[0].shadowBias);
  #endif
  float change=vLt.y-.5;
  float sky=clamp(vLt.z,.08,1.);
  float open_=clamp(vSh,.03,1.);
  // The finer secondary sprays were scanned in stronger light.
  // Match the body of the foliage while retaining bright new growth.
  vec3 albedo=diffuseColor.rgb;
  if(avenue>.5&&(vMapUv.y>.25||vMapUv.x<.75))albedo*=vec3(.52,.46,.76);
  float l=dot(albedo,vec3(.25,.63,.12));
  albedo=mix(vec3(l),albedo,mix(.80,.78,avenue))*vec3(1.00,1.07,1.03)*mix(vec3(.90,.91,1.03),vec3(1.10,1.07,.90),vLt.y);
  float green=smoothstep(.005,.045,albedo.g-albedo.r);
  // Leaves at the tips are younger, lighter and more yellow than the
  // older leaves at the centre. No tint on the scanned twigs.
  albedo*=mix(vec3(1.),vec3(1.14,1.08,.9),green*open_*open_);
  albedo*=1.-.14*uWet;
  float skyLight=(.46+.54*sky)*(.21+.92*open_)*(.94+.31*twig.y);
  float bounce=(.27+.32*sky)*(.22+.78*open_)*(.86+.38*change);
  // The avenue's young trees sit over pale concrete. There is a broad
  // yellow-green return from the paving and the other side of the crown.
  // Use sky access for that path, not the spot shadow of a single leaf.
  // Its energy comes from the sun. At night only the street lamps remain.
  float returnLight=avenue*green*sky*(.078+.065*open_)*(1.-uNight);
  vec3 daylight=uAmb*(skyLight+vec3(.92,1.,.79)*bounce);
  daylight+=uSunC*vec3(1.28,1.,.32)*returnLight;
  vec3 ambient=albedo*daylight;
  float dir=clamp((facing+.22)/1.22,0.,1.)*(.22+.78*open_);
  float forward=max(0.,-dot(V,L));
  float glow=forward*forward*forward;
  // Light scattered through a thin blade is broad and peaks towards
  // the sun, with much less blue transmitted than green.
  vec3 tint=mix(vec3(.58,.52,.48),vec3(1.2,1.14,.51),green);
  float through=(.14+.71*max(0.,-facing))*(.38+1.14*glow)*(.22+.78*open_);
  vec3 diffuse=(albedo*dir+sqrt(max(albedo,.0))*tint*through*.37)*RECIPROCAL_PI;
  vec3 h=normalize(V+L+vec3(.00001));
  float gloss=pow(abs(dot(n,h)),mix(20.,68.,uWet));
  float wax=(.011+.045*uWet)*gloss*(.12+.88*open_)*detail;
  vec3 direct=uSunC*sun*(diffuse+wax);
  // Street lamps attenuate across each tree at the vertices.
  vec3 lamps=mix(vec3(l),albedo,.49)*vLp*1.2;
  // In the avenue, gaps show blue sky or shaded stone. The eye sees
  // that cooler colour between leaves well beyond the last clear gaps.
  vec3 c=ambient+direct+lamps;
  vec3 scattered=uAmb*vec3(.003,.004,.007)*(.5+.5*open_);
  c=mix(c,c*vec3(.80,.81,.95)+scattered,avenue*(1.-.45*detail));
  gl_FragColor=vec4(c,coverage);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
 }
 `;
 };
 return m
}
