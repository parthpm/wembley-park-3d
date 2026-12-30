// Match the stand palette, lane coordinates and lettering after the
// actual Three.js attribute upload and vertex shader. Sample one pixel
// per independent quad to isolate the values from raster edges.
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
const read=k=>readFileSync(new URL('../src/'+k+'.js',import.meta.url),'utf8');
const bowl=read('06b_bowl_detail');
const part=(s,i,j)=>{
 const a=s.indexOf(i),b=s.indexOf(j,a);
 assert.ok(a>=0&&b>a,i);return s.slice(a,b)
};
const source=part(bowl,' const red=[.40',' // Phones work out')+
 part(bowl,' const standAttr=', ' const m=M(0xffffff,.72')+
 '({compactStands,standAttr,standDecode,standColors})';
const browser=await chromium.launch({executablePath:process.env.BROWSER||undefined});
try{
 const p=await browser.newPage(),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('console',e=>{if(e.type()==='error'||/INVALID_/.test(e.text()))errors.push(e.text())});
 await p.addScriptTag({path:fileURLToPath(new URL('../../data/renderer.js',import.meta.url))});
 const r=await p.evaluate(source=>{
  const THREE=WPRenderer,renderer=new THREE.WebGLRenderer(),gl=renderer.getContext();
  const wide=!!gl.getExtension('EXT_color_buffer_float');
  const LEAN={keep:true};
  const get=()=>eval(source),W=64,H=get().standColors.length;
  const camera=new THREE.OrthographicCamera(-1,1,1,-1,.1,10);camera.position.z=1;
  const out=new THREE.WebGLRenderTarget(W,H,{type:wide?THREE.FloatType:THREE.UnsignedByteType,
   depthBuffer:false,magFilter:THREE.NearestFilter,minFilter:THREE.NearestFilter});
  const draw=(keep,mode)=>{
   LEAN.keep=keep;
   const {compactStands,standAttr,standDecode,standColors}=get();
   if(compactStands===keep)throw Error('wrong export mode');
   const ps=[],cs=[],ks=[];
   for(let j=0;j<H;j++)for(let i=0;i<W;i++){
    const code=(i*13+j*7)%106,off=(i+j)%17-6;
    for(const [x,y] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){
     ps.push((i+x)*2/W-1,(j+y)*2/H-1,0);
     ks.push(i*.5-2.25,j*.125);
     if(keep){
      cs.push(...standColors[j]);ks.push(code,off)
     }else cs.push(j,code,off+128,1)
    }
   }
   const g=new THREE.BufferGeometry();
   g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(ps),3));
   g.setAttribute('color',new THREE.BufferAttribute(keep?new Float32Array(cs):new Uint8Array(cs),keep?3:4));
   g.setAttribute('aS2',new THREE.BufferAttribute(new Float32Array(ks),keep?4:2));
   const m=new THREE.MeshBasicMaterial({vertexColors:true});
   m.customProgramCacheKey=()=>String(keep)+mode;
   m.onBeforeCompile=s=>{
    s.uniforms.uStandColor={value:new Float32Array(standColors.flat())};
    const v='flat varying vec2 vLt;varying vec2 vS2;\n';
    s.vertexShader=standAttr+v+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+standDecode);
    const q=mode===0?'vec4(vColor.rgb,1.)':wide?'vec4(vS2,vLt)':'vec4((vS2+3.)/42.,vLt.x/128.,(vLt.y+8.)/20.)';
    s.fragmentShader=v+'#include <color_pars_fragment>\nvoid main(){gl_FragColor='+q+';}'
   };
   const scene=new THREE.Scene();scene.add(new THREE.Mesh(g,m));
   const data=wide?new Float32Array(W*H*4):new Uint8Array(W*H*4);
   renderer.setRenderTarget(out);renderer.render(scene,camera);
   renderer.readRenderTargetPixels(out,0,0,W,H,data);
   renderer.setRenderTarget(null);m.dispose();g.dispose();
   return data
  };
  for(const mode of [0,1]){
   const a=draw(true,mode),b=draw(false,mode);
   if(!a.some(v=>v>0))throw Error('empty stand check');
   for(let i=0;i<a.length;i++)if(a[i]!==b[i])throw Error('mismatch '+mode+' '+i+' '+a[i]+' '+b[i]);
   if(!mode&&wide){
    const p=get().standColors;
    for(let i=0;i<W*H;i++)for(let j=0;j<3;j++)if(a[i*4+j]!==Math.fround(p[(i/W)|0][j]))throw Error('palette changed')
   }
  }
  out.dispose();renderer.dispose();
  return {wide,W,H,error:gl.getError()}
 },source);
 assert.deepEqual(errors,[]);assert.equal(r.error,0);
 console.log('Stand colours, continuous coordinates and both letter codes matched.',r)
}finally{await browser.close()}
