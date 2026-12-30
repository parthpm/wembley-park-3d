// Check every shipped face after decoding in Chromium. Preserve its full
// painted area, including a transparent guard band. Re-run on replacement
// assets. Each mip up to 1/16 scale must keep the same horizontal grid.
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
const code=(name,start,end)=>{
 const s=readFileSync(new URL('../src/'+name+'.js',import.meta.url),'utf8');
 const a=s.indexOf(start),b=s.indexOf(end,a);
 assert(a>=0&&b>a);return s.slice(a,b)
};
const bounds=code('17_people','const faceBorder=','const WF=window.WPPL.face');
const crop=code('00c_memory','const gone=o','/* A list that is written')+code('17d_a_people_fine','const copyFace=','// Packed visibility');
const b=await chromium.launch({executablePath:process.env.BROWSER||undefined});
try{
 const p=await b.newPage();
 for(const mobile of [false,true]){
 await p.addScriptTag({path:fileURLToPath(new URL('../../data/faces'+(mobile?'-p':'')+'.js',import.meta.url))});
 const r=await p.evaluate(async({bounds,crop,mobile})=>{
  const {faceBorder:x,copyFace}=Function('Q','mobile','KEEP',bounds+crop+';return {faceBorder,copyFace}')(new URLSearchParams(),mobile,{phone:mobile});
  const {x:w,y:h,face}=WFACE,W=w-2*x;
  const canvas=width=>{const c=document.createElement('canvas');c.width=width;c.height=h;return c.getContext('2d',{willReadFrequently:true})};
  const a=canvas(w),d=canvas(W),buf=new Uint8Array(W*h*4);
  let n=0,clear=w;
  for(const src of face){
   const pic=await createImageBitmap(await(await fetch(src)).blob());
   if(pic.width!==w||pic.height!==h)throw Error('unexpected face size');
   a.clearRect(0,0,w,h);a.drawImage(pic,0,0,w,h);
   const u=a.getImageData(0,0,w,h).data;
   copyFace(d,pic,buf,W,h,4,0);
   for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    const l=4*(j*w+i);
    if(u[l+3]){clear=Math.min(clear,i,w-i-1);n++}
    if(i>=x&&i<w-x){
     const k=4*(j*W+i-x);
     for(let c=0;c<4;c++)if(u[l+c]!==buf[k+c])throw Error('face colour at '+[i,j,c])
    }
   }
  }
  return {w,h,W,x,images:face.length,n,clear,guard:clear-x}
 },{bounds,crop,mobile});
 if(mobile){
  assert.equal(r.x,0);assert.equal(r.W,179);assert.equal(r.h,146);assert.equal(r.images,59);
  assert(r.n>1e5);console.log('Phone paintings remain whole',r);continue
 }
 assert.equal(r.w,448);assert.equal(r.W,352);assert.equal(r.images,59);
 assert(r.n>1e6&&r.guard>=16);assert.equal(r.x%16,0);
 for(let l=0;l<=4;l++){
  const w=r.w>>l,W=r.W>>l;
  for(let i=0;i<w;i++){
   const x=(i+.5)/w,uv=(x-.5)*(448/352)+.5;
   assert(Math.abs(uv*W-(i+.5-(r.x>>l)))<1e-10)
  }
 }
 const bytes=w=>{let n=0,h=r.h;for(;;){
  n+=w*h*r.images*4;if(w===1&&h===1)return n;
  w=Math.max(1,w>>1);h=Math.max(1,h>>1)
 }};
 console.log({...r,from:bytes(r.w),to:bytes(r.W)})
 }
}finally{await b.close()}
