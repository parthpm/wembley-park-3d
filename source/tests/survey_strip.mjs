// Exercise the real 2,600 by 2,726 picture and crop. The canvas sits
// in 246-row pieces over the big sheet. Include the last partial strip
// and check the mask transform after both kinds of image.
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const source=read('../src/04b_far.js');
const browser=await chromium.launch({executablePath:process.env.BROWSER||undefined});
try{
 const p=await browser.newPage();
 await p.addScriptTag({content:source.slice(0,source.indexOf('/* ---------- wider city'))});
 await p.addScriptTag({content:read('../../data/far.js')});
 await p.addScriptTag({content:read('../../data/data.js')});
 const r=await p.evaluate(async()=>{
  const W=window.WEMBLEY_FAR,TR=window.WEMBLEY.ter,
   GW=(TR.nx-1)*TR.s,GH=(TR.nz-1)*TR.s,cw=Math.round(GW*2.4),ch=Math.round(GH*2.4),sh=246,
   blob=await (await fetch(W.img)).blob(),
   [normal,up]=await Promise.all([createImageBitmap(blob),
     createImageBitmap(blob,{premultiplyAlpha:'none',colorSpaceConversion:'none',imageOrientation:'flipY'})]),
   scale=normal.width/6200,region=[TR.x0-W.x0+10,W.n0+10-TR.n0,GW,GH].map(x=>x*scale);
  const make=()=>{
   const c=document.createElement('canvas');c.width=cw;c.height=sh;
   const g=c.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';return g
  };
  const a=make(),b=make();
  const compare=turned=>{
   let max=0,n=0,other=0,alpha=0;
   for(let y=0;y<ch;y+=sh){
    a.globalCompositeOperation=b.globalCompositeOperation='copy';
    a.setTransform(1,0,0,1,0,-y);
    a.drawImage(normal,...region,0,0,cw,ch);
    drawSurveyStrip(b,turned?up:normal,turned,cw,ch,y,...region);
    const m=b.getTransform();
    if(m.a!==1||m.d!==1||m.f!==-y||m.e||m.b||m.c)throw Error('survey mask shifted');
    const h=Math.min(sh,ch-y),x=a.getImageData(0,0,cw,h).data,z=b.getImageData(0,0,cw,h).data;
    for(let k=0;k<x.length;k+=4){
     const d=Math.max(Math.abs(x[k]-z[k]),Math.abs(x[k+1]-z[k+1]),Math.abs(x[k+2]-z[k+2]));
     max=Math.max(max,d);
     n++;if(d)other++;if(x[k+3]!==z[k+3])alpha++
    }
   }
   return {n,other,max,alpha}
  };
  try{return {bytes:up.width*up.height*4,cw,ch,bits:compare(true),direct:compare(false)}}
  finally{normal.close();up.close()}
 });
 console.log(JSON.stringify(r));
 assert(r.bits.n>12e6&&r.bits.max<=1&&r.bits.other<r.bits.n*.01);
 assert.equal(r.bits.alpha+r.direct.other+r.direct.alpha,0)
}finally{await browser.close()}
