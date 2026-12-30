// Compare the rotating window to the appropriate point on the real aerial
// sheet. A repeated edge colour can fill half the circle at an oblique angle.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
const read=f=>readFileSync(new URL(f,import.meta.url));
const src=read('../src/20_navigation.js').toString(),i=src.indexOf('function miniSheet(');
assert.ok(i>0);
const browser=await chromium.launch({executablePath:process.env.BROWSER});
try{
 const page=await browser.newPage();
 const result=await page.evaluate(async({code,b64})=>{
  const draw=Function(code+';return miniSheet')();
  const img=await createImageBitmap(await (await fetch('data:image/webp;base64,'+b64)).blob(),
   {resizeWidth:1300,resizeHeight:1300,resizeQuality:'high'});
  const make=(w,h=w)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')};
  const k=1300/1620,scene=make(1300);
  scene.drawImage(img,0,0);img.close();
  const ref=scene.getImageData(0,0,1300,1300).data;
  const W=320,win=make(W),get=make(W*8,W*8),span=170;
  let samples=0,worst=0,off=0,peak=0,angle=0;
  const unit=span*k/W;
  const poses=[];
  for(let i=0;i<64;i++){
   const a=i===0?2.247:i*Math.PI/32;
   const x=(-12.1933+800)*k+i*.013,y=(1106-545.6707)*k;
   poses.push({a,x,y});
   win.save();win.fillStyle='#6d7063';win.fillRect(0,0,W,W);
   win.translate(W/2,W/2);win.rotate(-a);
   draw(win,scene.canvas,x,y,k,span,W);
   win.restore();get.drawImage(win.canvas,i%8*W,(i>>3)*W)
  }
  const d=get.getImageData(0,0,8*W,8*W).data;
  for(let i=0;i<64;i++){
   const {a,x,y}=poses[i],c=Math.cos(a)*unit,s=Math.sin(a)*unit;
   let high=0,n=0;
   for(let v=0;v<W;v+=4)for(let u=0;u<W;u+=4){
    const dx=u+.5-W/2,dy=v+.5-W/2;
    if(dx*dx+dy*dy>156*156)continue;
    const p=x+dx*c-dy*s-.5,q=y+dy*c+dx*s-.5;
    const t=((q|0)*1300+(p|0))*4,f=p%1,g=q%1;
    const at=(((i>>3)*W+v)*8*W+i%8*W+u)*4;
    let err=0;
    for(let j=0;j<3;j++){
     const l=t+j,b=l+5200;
     const expected=((1-f)*ref[l]+f*ref[l+4])*(1-g)+((1-f)*ref[b]+f*ref[b+4])*g;
     err=Math.max(err,Math.abs(expected-d[at+j]))
    }
    samples++;n++;worst=Math.max(worst,err);if(err>30){off++;high++}
   }
   if(high/n>peak){angle=a;peak=high/n}
  }
  const calls=[],g={drawImage(...args){calls.push(args.slice(1))}};
  for(const z of [170,700]){
   for(const u of [0,8,1299,1300])draw(g,scene.canvas,u,1299,k,z,W);
   draw(g,scene.canvas,-1000,600,k,z,W)
  }
  return {samples,off,worst,peak,angle,calls}
 },{code:src.slice(i,src.indexOf('function minimap(',i)),b64:read('../../data/air.webp').toString('base64')});
 const {calls,...stats}=result;
 console.log(stats);
 assert.ok(stats.peak<.01,'Oblique map differs materially from the aerial view');
 assert.equal(calls.length,8);
 for(const [x,y,w,h] of calls){
  assert.ok(x>=0&&y>=0&&w>0&&h>0&&x+w<=1300&&y+h<=1300)
 }
}finally{await browser.close()}
