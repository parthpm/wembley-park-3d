// Read the actual sRGB team, face and hair pages back through the GPU.
// Compare independent CPU composition via ordinary Three layer updates.
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
const between=(k,a,b)=>{
 const s=readFileSync(new URL('../src/'+k+'.js',import.meta.url),'utf8');
 const i=s.indexOf(a),j=s.indexOf(b,i);
 assert(i>=0&&j>i,k);return s.slice(i,j)
};
const defs=between('00c_memory','const gone=o','/* A list that is written')+
 between('00c_memory','const skipEmptyMips=', '/* Phones: a picture larger')+
 between('01_renderer','const TA_=', 'arrLod=')+'end=0;\n'+
 between('17e_match','const teamSheet=', 'const [cv,cg]');
const browser=await chromium.launch({executablePath:process.env.BROWSER||undefined});
try{
 const p=await browser.newPage();
 for(const name of ['renderer','match'])await p.addScriptTag({path:fileURLToPath(new URL('../../data/'+name+'.js',import.meta.url))});
 const results=await p.evaluate(async defs=>{
  const THREE=window.WPRenderer,renderer=new THREE.WebGLRenderer(),gl=renderer.getContext(),T=gl.TEXTURE_2D_ARRAY,F=gl.FRAMEBUFFER;
  const fb=gl.createFramebuffer(),raw=gl.generateMipmap;
  let mips=0;gl.generateMipmap=function(k){if(k===T)mips++;return raw.call(this,k)};
  const holds=new Set(),SQUEEZE={filling(t,flag){if(flag)holds.add(t);else if(!holds.delete(t))throw Error('unbalanced upload')}};
  const imgs=await Promise.all(['ma','mam','fa','fam','h0','h1','h2','h3','o1','o2','o3'].map(async k=>createImageBitmap(await(await fetch(WMATCH.tex[k])).blob())));
  const rows=[];
  for(const mobile of [false,true]){
   const {teamSheet,skipEmptyMips}=Function('THREE','renderer','SQUEEZE','mobile',defs+';return {teamSheet,skipEmptyMips}')(THREE,renderer,SQUEEZE,mobile);
   if(!mobile)skipEmptyMips(renderer);
   for(const kits of [true,false]){
    const n=kits?9:7,s=(mobile?128:256)/(kits?1:2);
    const c=document.createElement('canvas');c.width=c.height=s;
    const g=c.getContext('2d',{willReadFrequently:true}),take=k=>{
     g.clearRect(0,0,s,s);g.drawImage(imgs[k],0,0,s,s);return g.getImageData(0,0,s,s).data
    };
    const bytes=4*s*s,d=new Uint8Array(n*bytes);
    mips=0;const arr=teamSheet(s,n);
    for(let i=0;i<n;i++){
     const a=take(kits?2*(i%2):4+i),b=kits?take(1+2*(i%2)):null;
     if(kits)a[0]=i;
     const at=i*bytes;
     for(let k=0;k<bytes;k+=4){
      const edge=!b&&i>=4&&a[k+3]<20;
      d[at+k]=edge?26:a[k];d[at+k+1]=edge?20:a[k+1];
      d[at+k+2]=edge?16:a[k+2];d[at+k+3]=b?b[k]:i<4?255:a[k+3]
     }
     arr.put(i,a,b);
     if(a.buffer.transfer&&(a.byteLength||b?.byteLength))throw Error('temporary storage retained');
     if(mips||holds.size!==1)throw Error('filtered while incomplete');
    }
    const actual=arr.finish();
    if(holds.size||actual.image.data||mips!==1)throw Error('completion state '+mips);
    const ref=new THREE.DataArrayTexture(d,s,s,n);
    ref.format=THREE.RGBAFormat;ref.colorSpace=THREE.SRGBColorSpace;
    ref.minFilter=THREE.LinearMipmapLinearFilter;ref.magFilter=THREE.LinearFilter;
    ref.anisotropy=mobile?2:8;ref.generateMipmaps=true;
    for(let i=0;i<n;i++){ref.addLayerUpdate(i);ref.needsUpdate=true;renderer.initTexture(ref)}
    const oldPasses=mips-1;
    const read=(tex,z,l,w)=>{
     gl.framebufferTextureLayer(F,gl.COLOR_ATTACHMENT0,renderer.properties.get(tex).__webglTexture,l,z);
     if(gl.checkFramebufferStatus(F)!==gl.FRAMEBUFFER_COMPLETE)throw Error('unsupported array target');
     const p=new Uint8Array(w*w*4);gl.readPixels(0,0,w,w,gl.RGBA,gl.UNSIGNED_BYTE,p);return p
    };
    gl.bindFramebuffer(F,fb);let checked=0;
    for(let i=0;i<n;i++)for(let m=0;m<=Math.log2(s);m++){
     const a=read(actual,i,m,s>>m),b=read(ref,i,m,s>>m);
     if(!m&&a.some((v,j)=>v!==d[i*bytes+j]))throw Error('source mismatch '+i);
     if(b.some((v,j)=>v!==a[j]))throw Error('mismatch at '+[mobile,kits,i,m]);
     checked+=a.length
    }
    gl.bindFramebuffer(F,null);actual.dispose();ref.dispose();
    rows.push({mobile,kits,n,oldPasses,newPasses:1,checked,error:gl.getError()})
   }
  }
  gl.deleteFramebuffer(fb);for(const i of imgs)i.close();renderer.dispose();return rows
 },defs);
 for(const q of results){assert(q.checked>0);assert.equal(q.error,0);assert.equal(q.oldPasses,q.n);console.log(q)}
}finally{await browser.close()}
