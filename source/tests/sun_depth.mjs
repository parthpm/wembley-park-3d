// WebGL2. Exercise the actual depth-only targets and a rolling shadow
// atlas across every seam, then compare moving sun shadows on a receiver
// with Three's RGBA path. The latter keeps the same light and geometry.
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
const source=readFileSync(new URL('../src/00j_sun_depth.js',import.meta.url),'utf8');
const browser=await chromium.launch({executablePath:process.env.BROWSER||undefined});
try{
 const p=await browser.newPage(),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('console',m=>{if(m.type()==='error'||/INVALID_/.test(m.text()))errors.push(m.text())});
 await p.addScriptTag({path:fileURLToPath(new URL('../../data/renderer.js',import.meta.url))});
 const result=await p.evaluate(source=>{
  const T=WPRenderer,r=new T.WebGLRenderer(),gl=r.getContext();
  const create=new Function(source+'\nreturn sunDepth')();
  const native=create(r,T,192);
  if(!native)throw Error('No depth framebuffer');
  if(create(r,T,r.capabilities.maxTextureSize+1))throw Error('Oversize accepted');
  const n=32,m=36,A=n*n*4;
  const atlas=native.target(m),live=native.target(n),out=new T.WebGLRenderTarget(n,n);
  const cam=new T.PerspectiveCamera(50,1,.01,10),scene=new T.Scene();
  const full=new T.BufferGeometry();
  full.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));
  const make=(fragmentShader,uniforms={})=>new T.ShaderMaterial({uniforms,vertexShader:'void main(){gl_Position=vec4(position,1.);}',fragmentShader});
  const generate=make('void main(){vec2 p=floor(gl_FragCoord.xy);gl_FragDepth=mod(p.x+5.*p.y,207.)/255.;gl_FragColor=vec4(0.);}');
  const closer=make('void main(){gl_FragDepth=101./255.;gl_FragColor=vec4(0.);}');
  const sample=make('uniform highp sampler2D t;void main(){float d=texelFetch(t,ivec2(gl_FragCoord.xy),0).r;gl_FragColor=vec4(vec3(d),1.);}',{t:{value:live.texture}});
  const q=new T.Mesh(full,generate);
  q.frustumCulled=false;scene.add(q);
  r.autoClear=false;r.setRenderTarget(atlas);r.clear();r.render(scene,cam);
  const pixels=new Uint8Array(A),clip=new T.Vector4(4,6,20,23);
  let tests=0,mismatches=0;
  for(const rect of [null,clip])for(const x of [0,1,4,5,18,35])for(const y of [0,4,17,35]){
   r.setRenderTarget(live);r.clear();
   native.copy(atlas,live,x,y,rect);
   if(gl.getParameter(gl.READ_FRAMEBUFFER_BINDING)!==gl.getParameter(gl.DRAW_FRAMEBUFFER_BINDING))throw Error('Read buffer not restored');
   const add=(x+y)%2;
   if(add){q.material=closer;r.render(scene,cam)}
   r.setRenderTarget(out);r.clear();
   q.material=sample;r.render(scene,cam);
   gl.readPixels(0,0,n,n,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
   for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const inside=!rect||i>=rect.x&&j>=rect.y&&i<rect.x+rect.z&&j<rect.y+rect.w;
    let d=inside?((x+i)%m+5*((y+j)%m))%207:255;
    if(add)d=Math.min(d,101);
    if(pixels[(i+j*n)*4]!==d)mismatches++;
    tests++
   }
  }
  r.setRenderTarget(null);atlas.dispose();live.dispose();out.dispose();
  const leaks=r.info.memory.textures;
  r.autoClear=true;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
  const world=new T.Scene(),sun=new T.DirectionalLight(0xffffff,3.5),camera=new T.PerspectiveCamera(45,1,.1,30);
  const light=sun.shadow;
  sun.castShadow=true;sun.position.set(-2,5,3);
  light.mapSize.set(128,128);light.bias=-.0005;
  Object.assign(light.camera,{left:-4,right:4,bottom:-4,top:4,near:.1,far:100});
  light.camera.updateProjectionMatrix();
  const floor=new T.Mesh(new T.PlaneGeometry(8,8),new T.MeshStandardMaterial({color:0xdddddd}));
  floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;
  const box=new T.Mesh(new T.BoxGeometry(1.1,1.8,.7),new T.MeshStandardMaterial({color:0xaa3322}));
  box.position.y=.9;box.castShadow=true;
  world.add(sun,sun.target,floor,box);camera.position.set(3.5,4,-4.5);camera.lookAt(0,0,0);
  const S=192,rt=new T.WebGLRenderTarget(S,S);
  const series=()=>{
   const frames=[];
   for(let i=0;i<8;i++){
    box.position.x=Math.sin(.8*i);box.rotation.y=i*.35;
    r.setRenderTarget(rt);r.render(world,camera);
    const px=new Uint8Array(S*S*4);gl.readPixels(0,0,S,S,gl.RGBA,gl.UNSIGNED_BYTE,px);
    frames.push(px)
   }
   return frames
  };
  const ordinary=series();
  light.map.dispose();light.map=native.target(128);
  const K=T.ShaderChunk;
  K.packing+='\nfloat sunDistance(vec4 d){return d.r;}\n';
  K.shadowmap_pars_fragment=K.shadowmap_pars_fragment.replaceAll('unpackRGBAToDepth(', 'sunDistance(');
  for(const mesh of [floor,box]){mesh.material.customProgramCacheKey=()=> 'depth-only';mesh.material.needsUpdate=true}
  const fresh=series();
  let diff=0,large=0,changed=0;
  for(let f=0;f<fresh.length;f++)for(let i=0;i<fresh[f].length;i+=4){
   const d=Math.abs(fresh[f][i]-ordinary[f][i]);
   diff+=d;if(d>2)large++;
   if(ordinary[f][i]!==ordinary[0][i])changed++
  }
  r.setRenderTarget(null);light.map.dispose();rt.dispose();
  const error=gl.getError();
  r.dispose();
  return {error,tests,mismatches,leaks,changed,mean:diff/(fresh.length*S*S),large}
 },source);
 console.log(JSON.stringify(result));assert.deepEqual(errors,[]);
 assert.equal(result.error,0);assert.equal(result.mismatches,0);assert.equal(result.leaks,0);
 assert.ok(result.changed>1000);assert.ok(result.mean<.1);
}finally{await browser.close()}
