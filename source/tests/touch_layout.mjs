// Mounted in a real touch viewport using the same controls and CSS
// as play mode. Test hit targets, not just their visible rectangles.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
const page=readFileSync(new URL('../src/page.html',import.meta.url),'utf8')
 .replace(/<script[\s\S]*?<\/script>/g,'').replace(/<link[^>]*>/g,'');
const browser=await chromium.launch({executablePath:process.env.BROWSER||undefined,args:['--disable-gpu','--disable-webgl']});
try{
 const ctx=await browser.newContext({isMobile:true,hasTouch:true});
 const p=await ctx.newPage();
 await p.setContent(page);
 await p.evaluate(()=>{
  const $=s=>document.querySelector(s);
  $('#load')?.remove();document.body.className='';
  $('#pad').style.display=$('#padz').style.display='block';
  $('#scenes').classList.add('show');
  $('#mini').hidden=false;
 });
 const errors=[];
 let checks=0;
 for(const [width,height] of [[320,568],[390,844],[430,932],[540,720],[568,320],[667,375],[844,390],[915,412],[720,540],[721,521],[768,1024],[820,1180],[960,540],[1024,768],[1180,820],[1280,800],[1366,1024],[1440,900]]){
  await p.setViewportSize({width,height});
  const result=await p.evaluate(()=>{
   const $=s=>document.querySelector(s);
   let n=0;const bad=[];
   for(const mode of ['ride','drone']){
    document.body.dataset.mode=mode;
    $('#ring').hidden=mode!=='ride';$('#lift').hidden=$('#dhud').hidden=mode!=='drone';
    for(const id of ['#mini','#pad',mode==='ride'?'#ring':'#lift','#mode button[data-v="ride"]']){
     const el=$(id),r=el.getBoundingClientRect();
     if(!r.width||!r.height){bad.push([mode,id,'missing']);continue}
     for(const [s,t]of [[.5,.5],[.5,.2],[.5,.8],[.2,.5],[.8,.5]]){
      const hit=document.elementFromPoint(r.left+r.width*s,r.top+r.height*t);n++;
      if(!el.contains(hit))bad.push([mode,id,s,t,hit?.id||hit?.tagName])
     }
    }
   }
   return {n,bad}
  });
  if(result.bad.length)errors.push({width,height,bad:result.bad});checks+=result.n
 }
 console.log(checks,'touch targets checked');
 if(errors.length)console.error(JSON.stringify(errors));
 assert.equal(errors.length,0,'controls obscured')
}finally{await browser.close()}
