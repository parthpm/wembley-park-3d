// Compare every generated mip pixel with an ordinary full upload. The
// staged uploads only need a filter once all strips or layers are present.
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
const install=part('00c_memory','const partSend=','/* Phones: directions and colours'),
 send=part('00b_stage','SLO.send=async','/* ---------- where a wait'),
 arrays=part('01_renderer','const TA_=',' bmp=(src,sz)')+' end=null;';
const browser=await chromium.launch({executablePath:process.env.BROWSER||undefined});
try{
 for(const LITE of [0,1]){
  const page=await browser.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',e=>{if(e.type()==='error'||/INVALID_/.test(e.text()))errors.push(e.text())});
  await page.addScriptTag({path:fileURLToPath(new URL('../../data/renderer.js',import.meta.url))});
  const result=await page.evaluate(async({send,arrays,install,LITE})=>{
   const THREE=WPRenderer,renderer=new THREE.WebGLRenderer(),gl=renderer.getContext();
   const PHONE=null,SLO={stopped:()=>false,on:true},frames=async()=>{};
   let count=0,strip=0,fault=0;
   const mip=gl.generateMipmap;
   gl.generateMipmap=k=>{count++;return mip.call(gl,k)};
   eval(install+'capPics(renderer)');
   const wrapped=gl.generateMipmap;
   const createImageBitmap=async(...args)=>{
    if(args.length>=5&&++strip===fault)throw Error('strip failed');
    return window.createImageBitmap(...args)
   };
   eval(send);
   const {arrNew,arrPut,arrMip}=eval(arrays+'({arrNew,arrPut,arrMip})');
   const canvas=(width,height,k)=>{
    const c=document.createElement('canvas');c.width=width;c.height=height;
    const g=c.getContext('2d'),im=g.createImageData(width,height);
    for(let y=0,j=0;y<height;y++)for(let x=0;x<width;x++){
     im.data[j++]=(x^y^k)&255;im.data[j++]=(x*33-y*17+k)&255;
     im.data[j++]=(y+x*7-k)&255;im.data[j++]=255
    }
    g.putImageData(im,0,0);return c
   };
   const read=t=>{
    const fb=gl.createFramebuffer(),obj=renderer.properties.get(t).__webglTexture;
    const levels=[],{width:w,height:h,depth:d}=t.image;
    gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
    for(let lv=0;lv<=Math.floor(Math.log2(Math.max(w,h)));lv++){
     const width=Math.max(1,w>>lv),height=Math.max(1,h>>lv);
     for(let i=0;i<(d||1);i++){
      if(d)gl.framebufferTextureLayer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,obj,lv,i);
      else gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,obj,lv);
      if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('framebuffer at level '+lv);
      const data=new Uint8Array(width*height*4);
      gl.readPixels(0,0,width,height,gl.RGBA,gl.UNSIGNED_BYTE,data);
      levels.push(data)
     }
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(fb);
    renderer.resetState();t.dispose();
    if(gl.generateMipmap!==wrapped)throw Error('mipmap method not restored');
    const err=gl.getError();if(err)throw Error('WebGL '+err);return levels
   };
   const compare=(ref,got)=>{
    if(ref.length!==got.length)throw Error('missing levels');
    let bytes=0;
    for(let i=0;i<ref.length;i++){
     const a=ref[i],b=got[i];if(a.length!==b.length)throw Error('wrong dimensions');
     for(let j=0;j<a.length;j++)if(a[j]!==b[j])throw Error('different pixel '+i+'/'+j);
     bytes+=a.length
    }
    return bytes
   };
   const group=[],c=canvas(1024,768,29);
   const plain=new THREE.CanvasTexture(c);
   renderer.initTexture(plain);
   const ref=read(plain);
   for(fault=0;fault<3;fault++){
    const t=new THREE.CanvasTexture(c);
    let updates=0;t.onUpdate=()=>updates++;count=strip=0;
    await SLO.send(t);
    group.push({bytes:compare(ref,read(t)),count,updates,strip})
   }
   const layers=[2,17,31].map(k=>canvas(128,128,k));
   const all=new Uint8Array(128*128*layers.length*4);
   layers.forEach((c,i)=>all.set(c.getContext('2d').getImageData(0,0,128,128).data,i*128*128*4));
   const complete=new THREE.DataArrayTexture(all,128,128,layers.length);
   complete.minFilter=THREE.LinearMipmapLinearFilter;complete.magFilter=THREE.LinearFilter;
   complete.generateMipmaps=true;complete.needsUpdate=true;renderer.initTexture(complete);
   const direct=read(complete);
   count=0;
   const a=arrNew(128,layers.length),empty=count;
   layers.forEach((c,i)=>arrPut(a,i,c));arrMip(a);
   const bytes=compare(direct,read(a));
   renderer.dispose();
   return {group,array:{bytes,empty,count}}
  },{send,arrays,install,LITE});
  assert.deepEqual(errors,[]);
  assert.deepEqual(result.group.map(t=>t.strip),LITE?[0,0,0]:[2,1,2]);
  for(const t of result.group){
   assert.ok(t.bytes>1024*768*4);assert.equal(t.count,1);assert.equal(t.updates,1);
  }
  assert.equal(result.array.empty,0);assert.equal(result.array.count,1);
  assert.ok(result.array.bytes>128*128*3*4);
  console.log(LITE?'Phone':'Desktop',JSON.stringify(result));
  await page.close()
 }
}finally{await browser.close()}
