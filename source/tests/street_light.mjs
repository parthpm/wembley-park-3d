// The floor at y=0 reflects a 1.8 m red panel standing 6 m in front
// of the camera. No meshes, screenshots or recorded colours are used.
// Projection and expected reflection are calculated independently below.
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
const pass=readFileSync(path.join(root,'source/src/18z_contact.js'),'utf8');
const browser=await chromium.launch({executablePath:process.env.BROWSER||undefined});
try {
 for(const profile of ['eco','mobile','desktop']){
  const page=await browser.newPage(),errors=[];
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  page.on('pageerror',e=>errors.push(e.message));
  await page.addScriptTag({path:path.join(root,'data/renderer.js')});
  await page.addScriptTag({content:`
   const THREE=WPRenderer,{FullScreenQuad}=THREE,Q=new URLSearchParams(),
         mobile=${profile==='mobile'},PHONE=mobile,ECO=${profile==='eco'},
         TR={x0:-50,n0:50,s:1},ao=null;
   ${pass}`});
  const data=await page.evaluate(()=>{
   const w=480,h=300,cam=new THREE.PerspectiveCamera(62,w/h,.12,9000);
   cam.position.y=1.5;cam.updateMatrixWorld();
   const renderer=new THREE.WebGLRenderer({antialias:false,depth:false});
   const gl=renderer.getContext();
   const depth=new Float32Array(w*h),color=new Uint8Array(4*w*h);
   const k=Math.tan(31*Math.PI/180);
   for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    const x=(2*(i+.5)-w)*k/h,y=(2*(j+.5)-h)*k/h,p=j*w+i;
    const front=Math.abs(x*6)<.65&&y*6>=-1.5&&y*6<.3;
    const d=front?6:y<0?Math.min(9000,-1.5/y):9000;
    depth[p]=(1-.12/d)*9000/(9000-.12);
    color.set(front?[124,0,0,255]:d<9000?[63,63,63,255]:[0,60,180,255],p*4);
   }
   function tex(a,w,h,f,t){
    const m=new THREE.DataTexture(a,w,h,f,t);m.needsUpdate=true;return m;
   }
   const dep=tex(depth,w,h,THREE.RedFormat,THREE.FloatType);
   const src=tex(color,w,h,THREE.RGBAFormat,THREE.UnsignedByteType);
   const height=tex(new Float32Array(1),1,1,THREE.RedFormat,THREE.FloatType);
   const U={uWet:{value:1},uNight:{value:0}};
   const light=streetLight(cam,src,dep,{value:height},U);
   light.setSize(w,h);
   const rt=new THREE.WebGLRenderTarget(w,h,{depthBuffer:false});
   const copy=new FullScreenQuad(new THREE.ShaderMaterial({
    uniforms:{image:{value:light.texture}},depthTest:false,depthWrite:false,toneMapped:false,
    vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:'varying vec2 v;uniform sampler2D image;void main(){gl_FragColor=texture2D(image,v);}'}));
   const test=wet=>{
    U.uWet.value=wet;light.render(renderer);
    if(!light.active)return null;
    const a=new Uint8Array(w*h*4);
    renderer.setRenderTarget(rt);copy.render(renderer);renderer.readRenderTargetPixels(rt,0,0,w,h,a);
    let hit=0,miss=0,reflect=0,outside=0,edge=0,flat=0,inside=0,far=0;
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){
     const x=Math.abs((2*(i+.5)-w)*k/h)*6,dy=-(2*(j+.5)-h)*k/h*6,p=(w*j+i)*4;
     const reflected=a[p]-a[p+2]>5;
     if(x<.48&&dy>1.65&&dy<3.15){if(reflected)hit++;else miss++}
     if(reflected){reflect++;if(x>.82||dy>3.52||dy<1.43)outside++}
     if(x<.54&&dy>1.5&&dy<1.58){edge+=a[p+3];inside++}
     if(x>1.6&&dy>1.6){flat+=a[p+3];far++}
    }
    return {hit,miss,reflect,outside,edge:edge/inside,flat:flat/far};
   };
   const wet=test(1),dry=test(0);height.image.data[0]=.5;height.needsUpdate=true;
   const raised=test(1);
   return {wet,dry,raised,gl:gl.getError()};
  });
  console.log(profile,JSON.stringify(data));
  if(errors.length)console.error(errors[0].slice(0,2600));
  const {wet:a,dry,raised}=data;
  if(errors.length||data.gl||a.hit<=9*a.miss||a.outside>.03*a.reflect||raised.reflect||
    (profile==='mobile'?dry!==null:!dry||dry.reflect||dry.flat>.5||dry.edge<4))process.exitCode=1;
  await page.close();
 }
}finally{await browser.close()}
