// Exercise the production upload against a conventional array. Compare
// every channel in every layer at every mip, including partial last batches.
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
const slice=(file,start,end)=>{
 const s=readFileSync(new URL('../src/'+file,import.meta.url),'utf8');
 const i=s.indexOf(start),j=s.indexOf(end,i);
 assert.ok(i>=0&&j>i);
 return s.slice(i,j)
};
const layer=slice('17d_a_people_fine.js','const faceLayers=','const copyFace=');
const put=slice('01_renderer.js','const TA_=','arrLod=');
const browser=await chromium.launch({executablePath:process.env.BROWSER||undefined});
try{
 const p=await browser.newPage();
 await p.addScriptTag({path:fileURLToPath(new URL('../../data/renderer.js',import.meta.url))});
 const answer=await p.evaluate(({layer,put})=>{
  const THREE=WPRenderer,r=new THREE.WebGLRenderer(),gl=r.getContext();
  const {faceLayers,arrMip}=new Function('renderer','THREE',put+'end=0;\n'+layer+'\nreturn {faceLayers,arrMip}')(r,THREE);
  const T=gl.TEXTURE_2D_ARRAY,F=gl.FRAMEBUFFER,C=gl.COLOR_ATTACHMENT0;
  const fb=gl.createFramebuffer(),prev=gl.getParameter,top=gl.getParameter(gl.MAX_ARRAY_TEXTURE_LAYERS);
  const out=[];
  for(const [n,w,h,ch] of [[59,63,44,4],[8,35,35,1],[3,7,5,4]]){
   if(top<n)throw Error('layer limit');
   const bytes=w*h*ch,d=Uint8Array.from({length:bytes*n},(_,i)=>(i*73^(i>>8)^Math.floor(i/bytes)*41)&255);
   const tex=data=>{
    const t=new THREE.DataArrayTexture(data,w,h,n);t.format=ch===1?THREE.RedFormat:THREE.RGBAFormat;
    t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;
    t.source.dataReady=!!data;t.needsUpdate=true;r.initTexture(t);
    return t
   };
   const ref=tex(d),staged=tex(null);
   let reads=0;gl.getParameter=function(...q){reads++;return prev.apply(gl,q)};
   const chunk=new Uint8Array(5*bytes);
   for(let i=0;i<n;i+=5){chunk.set(d.subarray(i*bytes,(i+5)*bytes));faceLayers(staged,chunk,i,Math.min(5,n-i),ch)}
   arrMip(staged);
   gl.getParameter=prev;
   const read=(t,l,z,x,y)=>{
    gl.framebufferTextureLayer(F,C,r.properties.get(t).__webglTexture,l,z);
    if(gl.checkFramebufferStatus(F)!==gl.FRAMEBUFFER_COMPLETE)throw Error('incomplete face '+z);
    const a=new Uint8Array(x*y*4);
    gl.readPixels(0,0,x,y,gl.RGBA,gl.UNSIGNED_BYTE,a);
    return a
   };
   gl.bindFramebuffer(F,fb);
   let checked=0;
   for(let l=0;l<=Math.log2(Math.max(w,h));l++){
    const x=Math.max(1,w>>l),y=Math.max(1,h>>l);
    for(let z=0;z<n;z++){
     const a=read(staged,l,z,x,y),b=read(ref,l,z,x,y);
     if(a.some((v,i)=>v!==b[i]))throw Error('mismatch at '+[ch,z,l]);
     if(!l&&a[0]!==d[bytes*z])throw Error('invalid source');
     checked+=a.length
    }
   }
   gl.bindFramebuffer(F,null);ref.dispose();staged.dispose();
   out.push({ch,n,checked,reads,error:gl.getError()})
  }
  gl.deleteFramebuffer(fb);r.dispose();return out
 },{layer,put});
 for(const x of answer){assert.equal(x.error,0);assert.equal(x.reads,0);assert.ok(x.checked>0)}
 console.log(JSON.stringify(answer))
}finally{await browser.close()}
