// Render the station lettering at the original coordinates with the
// bundled font. Read the shared rows of both textures and their mips.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
const src=k=>readFileSync(new URL('../src/'+k+'.js',import.meta.url),'utf8');
const code=src('05_tube_lattice_helper');
const line=(s,p)=>s.split('\n').find(x=>x.startsWith(p));
const font=line(src('01c_letters'),'const HAM_=');
const canv=line(src('03_textures_ground'),'const canv=');
const start=code.indexOf('const RHAM='),end=code.indexOf('// painted-over tags:',start);
assert.ok(start>0&&end>start);
const atlas=code.slice(start,end)+line(code,'RSGN.tags=');
const browser=await chromium.launch({executablePath:process.env.BROWSER||undefined});
try{
 const page=await browser.newPage();
 const health=await page.evaluate(async({font,canv,atlas})=>{
  document.fonts.add(await eval(font+';HAM_'));
  const check=(q,msg)=>{if(!q)throw Error(msg)};
  const make=(mobile,old)=>{
   const SOFTWARE=true;
   const s=old?atlas.replace(/const RSG=new RAtlas\(2048,.*\);/,'const RSG=new RAtlas(2048,2048);'):atlas;
   const boxes=[];
   const text=s.replace('this.x+=w+4;', 'boxes.push(r);this.x+=w+4;');
   const sheet=eval(canv+'\n'+text+';RSG');
   check(boxes.length===33,'station drawing count');
   for(const r of boxes){
    const [x,y,w,h]=r;
    check(x>=0&&y>=0&&x+w<=sheet.w&&y+h<=sheet.h,'clipping');
    sheet.put(r,10,2,30,Math.PI/3,30,6,true);
    sheet.put(r,3,9,12,.5,4,5,false,.25,.75)
   }
   return {sheet,boxes}
  };
  const same=(a,b,msg)=>check(JSON.stringify(a)===JSON.stringify(b),msg);
  const phone=make(true,false);
  same([phone.sheet.c.width,phone.sheet.c.height],[1024,1024],'phone cap');
  const {sheet:a,boxes}=make(false,true),{sheet:b,boxes:crop}=make(false,false);
  same([a.h,b.h],[2048,1280],'station page');
  same(boxes,crop,'lettering moved');same(a.P,b.P,'position');same(a.N,b.N,'normal');
  const last=Math.max(...boxes.map(r=>r[1]+r[3]));check(last===1242,'last row');
  let error=0;
  for(let i=0;i<a.U.length;i++){
   const u=Math.fround(a.U[i])*(i%2?a.h:a.w);
   const v=Math.fround(b.U[i])*(i%2?b.h:b.w);
   error=Math.max(error,Math.abs(i%2?u-v-a.h+b.h:u-v))
  }
  check(error<.0001,'UV offset');
  const gl=document.createElement('canvas').getContext('webgl2');
  const T=gl.TEXTURE_2D,fb=gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
  const upload=c=>{
   const t=gl.createTexture();gl.bindTexture(T,t);
   gl.texStorage2D(T,12,gl.SRGB8_ALPHA8,c.width,c.height);
   gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
   gl.texSubImage2D(T,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(T);
   return t
  };
  const A=upload(a.c),B=upload(b.c),levels=[];
  let bytes=0;
  for(let lv=0;lv<=7;lv++){
   const w=b.w>>lv,h=b.h>>lv;
   const pixels=(t,H)=>{
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,T,t,lv);
    check(gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE,'mip '+lv);
    const row=new Uint8Array(w*h*4);
    gl.readPixels(0,(H>>lv)-h,w,h,gl.RGBA,gl.UNSIGNED_BYTE,row);
    return row
   };
   const u=pixels(A,a.h),v=pixels(B,b.h);bytes+=u.length;
   let changed=0,peak=0,occupied=0;
   for(let i=0;i<u.length;i++){
    if(u[i])occupied++;
    if(u[i]!==v[i]){changed++;peak=Math.max(peak,Math.abs(u[i]-v[i]))}
   }
   check(occupied>100,'empty lettering');
   levels.push([lv,changed,peak])
  }
  return {last,error,bytes,levels,gl:gl.getError()}
 },{font,canv,atlas});
 console.log('Station lettering, edge margin, geometry, UV error and mip differences',health);
 assert.equal(health.gl,0);
 assert.equal(health.levels[0][1],0)
}finally{await browser.close()}
