// The ground masks on both graphics profiles need every mip level.
// Render a non-uniform input twice with Three r170. Compare a regular
// render-target allocation with enabling filtering after allocation.
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
const part=(file,start,end)=>{
 const s=readFileSync(new URL('../src/'+file+'.js',import.meta.url),'utf8');
 const i=s.indexOf(start),j=s.indexOf(end,i);
 assert.ok(i>=0&&j>i,'Missing '+start);return s.slice(i,j)
};
const soft=part('03_textures_ground','let softM=','U.uCls={value:null}'),
 render=part('03a_land','const raw=c=>','/* the softened copies'),
 install=part('00c_memory','const partSend=','/* Phones: directions and colours');
const browser=await chromium.launch({executablePath:process.env.BROWSER||undefined});
try{
 const page=await browser.newPage();
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',e=>{if(e.type()==='error'||/INVALID_/.test(e.text()))errors.push(e.text())});
 await page.addScriptTag({path:fileURLToPath(new URL('../../data/renderer.js',import.meta.url))});
 for(const LITE of [0,1]){
  const test=await page.evaluate(({soft,render,install,LITE})=>{
   const THREE=WPRenderer,renderer=new THREE.WebGLRenderer(),gl=renderer.getContext(),events=[];
   renderer.capabilities.getMaxAnisotropy=()=>1;
   for(const k of ['linkProgram','generateMipmap','texSubImage2D','drawElements']){
    const f=gl[k];
    gl[k]=function(...a){events.push(k);return f.apply(gl,a)}
   }
   eval(install+'capPics(renderer)');
   const source=(width,height)=>{
    const c=document.createElement('canvas');c.width=width;c.height=height;
    const g=c.getContext('2d',{willReadFrequently:true,alpha:false}),data=g.createImageData(width,height);
    for(let y=0,i=0;y<height;y++)for(let x=0;x<width;x++){
     data.data[i++]=x*37+y*13&255;data.data[i++]=(x>>4)&1?255:0;
     data.data[i++]=(x^y)&255;data.data[i++]=255
    }
    g.putImageData(data,0,0);
    return c
   };
   const cCls=source(697,723),cCls2=source(320,448),tCls=new THREE.CanvasTexture(cCls),tCls2=new THREE.CanvasTexture(cCls2);
   const U={uCls:{},uCls2:{}},PRE={rt:new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType})};
   renderer.setRenderTarget(PRE.rt);renderer.setRenderTarget(null);
   function run(ref){
    const start=renderer.info.memory.textures;
    events.length=0;
    if(ref){
     const old=soft.replace('generateMipmaps:false','generateMipmaps:true')
      .replace(/\/\/ Start linking[^]*?(?=const softMask=)/,'');
     eval(old+render.replace('renderer.initTexture(t1);renderer.initTexture(t2);',''))
    }else eval(soft+render);
    const levels=[],trace=events.slice();
    for(const {value:t} of [U.uCls,U.uCls2]){
     const props=renderer.properties.get(t),fb=gl.createFramebuffer();
     gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
     for(let l=0;l<=Math.floor(Math.log2(Math.max(t.image.width,t.image.height)));l++){
      const w=Math.max(1,t.image.width>>l),h=Math.max(1,t.image.height>>l),a=new Uint8Array(w*h*4);
      gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,props.__webglTexture,l);
      if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('incomplete mip '+l);
      gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,a);
      if(gl.getError())throw Error('GL readback failure');
      if(!a.some(v=>v>0&&v<255))throw Error('empty mask at '+l);
      levels.push(a)
     }
     gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(fb);
     props.__renderTarget.dispose();renderer.resetState()
    }
    if(renderer.info.memory.textures!==start)throw Error('unreleased textures');
    return {levels,trace}
   }
   const a=run(true),b=run(false);
   let bytes=0;
   for(let i=0;i<a.levels.length;i++){
    const p=a.levels[i],q=b.levels[i];
    if(p.length!==q.length)throw Error('wrong mip size');
    for(let j=0;j<p.length;j++)if(p[j]!==q[j])throw Error('mismatch at '+i+'/'+j);
    bytes+=p.length
   }
   PRE.rt.dispose();renderer.dispose();
   return {LITE,levels:a.levels.length,bytes,before:a.trace,after:b.trace}
  },{soft,render,install,LITE});
  assert.deepEqual(errors,[]);
  const mip='generateMipmap',draw='drawElements',upload='texSubImage2D';
  assert.equal(test.before.filter(e=>e===mip).length,4);
  assert.deepEqual(test.after,['linkProgram',upload,upload,draw,draw,mip,draw,draw,mip]);
  console.log(test)
 }
}finally{await browser.close()}
