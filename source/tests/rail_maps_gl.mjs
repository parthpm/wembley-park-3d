// The two rail masks use four independent linear channels. Check all
// texels of all three liveries after filtering, including alpha and edges.
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
const part=(file,start,end)=>{
 const s=readFileSync(new URL('../src/'+file+'.js',import.meta.url),'utf8');
 const i=s.indexOf(start),j=s.indexOf(end,i);
 assert.ok(i>=0&&j>i,'Cannot locate '+start);
 return s.slice(i,j)
};
const source=part('00c_memory','const gone=','/* A list that is written')+
 part('03_textures_ground','const canv=','await tick(')+
 part('15_railway',' const KD=[','  const faces=k.dest.map')+
 'return [rc,ec]};({joinTrain,trainMaps,stock,KD,tex})';
const browser=await chromium.launch({executablePath:process.env.BROWSER||undefined});
try{
 const page=await browser.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',e=>{if(e.type()==='error'||/INVALID_/.test(e.text()))errors.push(e.text())});
 await page.addScriptTag({path:fileURLToPath(new URL('../../data/renderer.js',import.meta.url))});
 const result=await page.evaluate(source=>{
  const THREE=WPRenderer,renderer=new THREE.WebGLRenderer(),gl=renderer.getContext();
  const RHAM='Arial',rnd=()=>.37,LEAN={keep:false,mb:0};
  const load=(SOFTWARE,LITE,SQUEEZE)=>eval(source);
  const {joinTrain,stock,KD,trainMaps,tex}=load(true,0,null);
  if(!joinTrain||load(false,0,null).joinTrain||load(true,1,null).joinTrain||load(true,0,{}).joinTrain)throw Error('wrong graphics policy');
  LEAN.keep=true;if(load(true,0,null).joinTrain)throw Error('export must keep source maps');LEAN.keep=false;
  const read=(t,lv,size)=>{
   const fb=gl.createFramebuffer(),obj=renderer.properties.get(t).__webglTexture;
   const w=Math.max(1,size.width>>lv),h=Math.max(1,size.height>>lv);
   gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
   gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,obj,lv);
   if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('missing level '+lv);
   const dst=new Uint8Array(w*h*4);
   gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,dst);
   gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(fb);
   const err=gl.getError();if(err)throw Error('WebGL '+err);return dst
  };
  const report=KD.map((k,i)=>{
   const [rc,ec]=stock(k,i),rt=tex(rc,false),et=tex(ec,false);
   renderer.initTexture(rt);renderer.initTexture(et);
   const t=trainMaps(rc,ec);
   const keys=['minFilter','magFilter','wrapS','wrapT','anisotropy','flipY','format','type','colorSpace','generateMipmaps'];
   for(const key of keys)if(t[key]!==rt[key])throw Error(key+' changed');
   if(rc.width||ec.width||t.image.data)throw Error('duplicate retained');
   let bytes=0;
   for(let lv=0;lv<=11;lv++){
    const rough=read(rt,lv,t.image),lit=read(et,lv,t.image),data=read(t,lv,t.image);
    for(let j=0;j<data.length;j+=4){
     if(lit[j]!==data[j]||rough[j+1]!==data[j+1]||rough[j+2]!==data[j+2]||lit[j+1]!==data[j+3])throw Error('different channels '+i+'/'+lv+'/'+j);
    }
    bytes+=data.length
   }
   for(const m of [rt,et,t])m.dispose();renderer.resetState();return bytes
  });
  renderer.dispose();return report
 },source);
 assert.deepEqual(errors,[]);
 assert.equal(result.length,3);
 for(const n of result)assert.ok(n>2048*512*4);
 console.log('Matched all rail mask bytes and all mip levels.',result)
}finally{await browser.close()}
