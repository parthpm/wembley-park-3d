/* A sky probe for the whole town. The lighting photograph is already in
   world space and contains no geometry. Drawing six views of a sphere and
   blurring each across its neighbours is a lot of work for the same sky.

   Project the sphere once onto an octahedron. Give each patch a one-pixel
   skirt so linear sampling at an edge follows the fold instead of the next
   patch in the sheet. The left square is the sharp reflection. Down the
   right column go four prefiltered reflections and the diffuse irradiance
   divided by pi. No blits, readbacks or allocation when the light changes.
   ?pmrem keeps the six-camera path available for comparisons. */
const SKY_PROBE=(()=>{
 if(Q.has('pmrem'))return null;
 const side=mobile||typeof ECO!=='undefined'&&ECO?256:512,dim={width:side*1.5,height:side};
 const shape=`
 vec2 skyOct(vec3 d){
   d/=abs(d.x)+abs(d.y)+abs(d.z);
   return .5+.5*(d.y>=0.?d.xz:(1.-abs(d.zx))*mix(vec2(-1.),vec2(1.),step(0.,d.xz)));
 }
 vec3 skyDir(vec2 st){
   vec2 p=st*2.-1.;
   vec3 d=vec3(p.x,1.-abs(p.x)-abs(p.y),p.y);
   d.xz-=clamp(-d.y,0.,1.)*mix(vec2(-1.),vec2(1.),step(0.,d.xz));
   return normalize(d);
 }`;
 /* Each level m represents roughness m(m+1)/30. With two neighbouring
    levels and a continuous blend even brushed metal can move in the sun. */
 THREE.ShaderChunk.cube_uv_reflection_fragment=`
 #ifdef ENVMAP_TYPE_CUBE_UV
 ${shape}
 vec3 skyLevel(sampler2D atlas,vec2 uv,float m){
   const float texel=1./${side}.;
   float span=exp2(-min(m,4.));
   vec2 o=m<.5?vec2(0.):vec2(1.,1.-2.*span+step(4.5,m)*span);
   vec2 p=o+texel+uv*(span-2.*texel);
   return textureLod(atlas,p*vec2(2./3.,1.),0.).rgb;
 }
 vec4 textureCubeUV(sampler2D atlas,vec3 d,float roughness){
   vec2 uv=skyOct(d);
   float m=.5*sqrt(1.+120.*clamp(roughness,0.,1.))-.5;
   float i=floor(m);
   vec3 c=skyLevel(atlas,uv,i);
   if(fract(m)>.0001)c=mix(c,skyLevel(atlas,uv,i+1.),fract(m));
   return vec4(c,1.);
 }
 #endif`;
 /* Importance sample the GGX half-vector distribution once. With V=N
    the weight of the reflected direction is N.L. At unit roughness the
    distribution of L is uniform so the last row integrates the cosine
    weighted hemisphere. Double the samples as the patch gets smaller. */
 const taps=[8,16,32,64,96],W=taps[4],a=new Float32Array(W*5*4);
 taps.forEach((n,j)=>{
   const m=j+1,r=m*(m+1)/30,alpha=r*r;
   let sum=0;
   for(let i=0;i<n;i++){
     const q=(i+.5)/n/(1+alpha*alpha),h2=(1-q)/(1+(alpha*alpha-1)*q);
     const z=2*h2-1,s=Math.sqrt(Math.max(0,1-z*z)),az=i*2.399963229728653;
     a.set([s*Math.cos(az),s*Math.sin(az),z,z],(j*W+i)*4);sum+=z
   }
   for(let i=0;i<n;i++)a[(j*W+i)*4+3]/=sum;
 });
 const kernel=new THREE.DataTexture(a,W,5,THREE.RGBAFormat,THREE.FloatType);
 kernel.needsUpdate=true;
 const target=(w,h)=>new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,depthBuffer:false});
 const raw=target(side,side),out=target(dim.width,dim.height);
 out.texture.mapping=THREE.CubeUVReflectionMapping;
 const quad=new FullScreenQuad(null),filter=new THREE.ShaderMaterial({
   name:'Sky convolution',depthTest:false,depthWrite:false,toneMapped:false,
   uniforms:{src:{value:raw.texture},kernel:{value:kernel}},
   vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:`${shape}
   uniform sampler2D src,kernel;
   void main(){
     const float N=${side}.;
     vec2 p=gl_FragCoord.xy;
     if(p.x<N){gl_FragColor=texelFetch(src,ivec2(p),0);return;}
     p.x-=N;
     int j=p.y<N*.5?0:p.y<N*.75?1:p.y<N*.875?2:p.y<N*.9375?3:4;
     float w=N*exp2(-float(min(j+1,4)));
     if(p.x>=w){gl_FragColor=vec4(0.);return;}
     p.y-=N-(j==4?w:2.*w);
     vec3 d=skyDir((p-1.)/(w-2.));
     vec3 t=normalize(cross(abs(d.y)<.98?vec3(0.,1.,0.):vec3(0.,0.,1.),d));
     mat3 local=mat3(t,cross(d,t),d);
     int n=j==0?8:j==1?16:j==2?32:j==3?64:96;
     vec3 c=vec3(0.);
     for(int i=0;i<n;i++){
       vec4 q=texelFetch(kernel,ivec2(i,j),0);
       vec2 uv=(skyOct(local*q.xyz)*(N-2.)+1.)/N;
       c+=q.w*textureLod(src,uv,0.).rgb;
     }
     gl_FragColor=vec4(c,1.);
   }`
 });
 let capture;
 return {dim,texture:out.texture,build(source){
   capture=new THREE.ShaderMaterial({
     name:'Sky radiance',uniforms:source.uniforms,depthTest:false,depthWrite:false,toneMapped:false,
     vertexShader:`varying vec3 vD;
       void main(){vD=vec3((uv*${side}.-1.)/${side-2}.,1.);gl_Position=vec4(position.xy,0.,1.);}`,
     fragmentShader:shape+source.fragmentShader.replace('normalize(vD)','skyDir(vD.xy)')
   });
 },update(){
   const save=renderer.getRenderTarget(),clear=renderer.autoClear;
   try{
     renderer.autoClear=false;
     renderer.setRenderTarget(raw);quad.material=capture;quad.render(renderer);
     renderer.setRenderTarget(out);quad.material=filter;quad.render(renderer);
   }finally{renderer.setRenderTarget(save);renderer.autoClear=clear}
   return out.texture
 }};
})();
