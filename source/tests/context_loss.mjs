// The real startup and recovery listeners on a small WebGL scene.
// Run with PW set to a folder containing Playwright. hand.mjs lost also
// checks the full town and the rider's position after the new page loads.
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
const read=f=>readFileSync(new URL('../src/'+f,import.meta.url),'utf8');
const portion=(s,from,to)=>{
 const a=s.indexOf(from),b=s.indexOf(to,a);
 assert.ok(a>=0&&b>a,'Missing recovery handler');
 return s.slice(a,b);
};
const start=portion(read('page.html'),'/* a start that stops','</script>');
const recovery=portion(read('20y_in_the_hand.js'),"addEventListener('webglcontextrestored'","/* The browser's own gestures");
const browser=await chromium.launch({executablePath:process.env.BROWSER||undefined});
try{
 const page=await browser.newPage(),errors=[];
 page.setDefaultTimeout(8000);
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',m=>{if(m.type()==='error'||/INVALID_|Context Restored/.test(m.text()))errors.push(m.text())});
 const url='http://127.0.0.1/test';
 await page.route(url,r=>r.fulfill({contentType:'text/html',body:
  '<!doctype html><style>body.cover>:not(#c):not(#load):not(script){opacity:0!important;pointer-events:none!important}</style>'+
  '<canvas id="c"></canvas><div id="msg">Loading</div><script>'+start+'</script>'}));
 const setup=async(mode,count=0)=>{
  await page.goto(url);
  await page.addScriptTag({path:fileURLToPath(new URL('../../data/renderer.js',import.meta.url))});
  await page.evaluate(({mode,count})=>{
   localStorage.clear();sessionStorage.clear();
   if(count)sessionStorage.setItem('wpu-lost',JSON.stringify({n:count,t:Date.now()}));
   if(mode==='ride'||mode==='flight')window.PLAY=1;
   if(mode==='flight')document.body.classList.add('cover');
   if(mode==='ride'||mode==='direct')window.RIDE=window.READY=1;
   const el=window.el=document.getElementById('c');
   const r=new WPRenderer.WebGLRenderer({canvas:el});
   const s=new WPRenderer.Scene(),c=new WPRenderer.Camera();
   s.add(new WPRenderer.Mesh(new WPRenderer.PlaneGeometry(),new WPRenderer.MeshBasicMaterial()));
   r.render(s,c);
   window.ext=r.getContext().getExtension('WEBGL_lose_context');
   if(!ext)throw Error('This browser cannot simulate graphics loss');
   window.restored=0;
   addEventListener('webglcontextrestored',()=>restored++,true);
   window.oldFrame=()=>{const frame=r.info.render.frame;r.render(s,c);return frame===r.info.render.frame};
   let hidden=false;
   Object.defineProperty(document,'hidden',{get:()=>hidden});
   window.hide=value=>{hidden=value;document.dispatchEvent(new Event('visibilitychange'))};
   window.HAND={lost:0};window.AC=null;
   window.KEEP={url:()=>'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=='};
   window.grabT=0;window.released=false;window.releaseControls=()=>released=true;
   let lock=el;
   Object.defineProperty(document,'pointerLockElement',{get:()=>lock});
   document.exitPointerLock=()=>{lock=null};
   window.keepPlace=()=>{sessionStorage.setItem('wp-back','kept');return mode==='ride'};
   window.lived=()=>{};window.keepLite=false;
  },{mode,count});
  await page.addScriptTag({content:recovery});
 };
 await setup('start');
 await page.evaluate(()=>{
  const other=document.createElement('canvas');document.body.append(other);
  other.dispatchEvent(new Event('webglcontextlost'));
 });
 assert.equal(await page.evaluate(()=>!!window.STOPPED),false,'An unrelated canvas stopped the game');
 await page.evaluate(()=>ext.loseContext());
 await page.waitForSelector('button.again');
 assert.ok(await page.evaluate(()=>window.STOPPED&&!HAND.lost),'The first load should offer a retry');
 await page.evaluate(()=>ext.restoreContext());
 await page.waitForFunction(()=>window.restored);
 assert.ok(await page.evaluate(()=>oldFrame()),'The stopped page should leave the empty context alone');
 for(const [mode,count] of [['ride',0],['direct',1],['ride',2],['flight',2]]){
  await setup(mode,count);
  await page.evaluate(()=>{
   addEventListener('webglcontextlost',()=>{
    // The device can go to sleep in the short interval before restart.
    setTimeout(()=>hide(true),20);
    setTimeout(()=>ext.restoreContext(),90);
   },{capture:true,once:true});
   ext.loseContext();
  });
  await page.waitForFunction(()=>window.restored&&document.getElementById('lost'));
  await page.waitForTimeout(410);
  const state=await page.evaluate(()=>({
   stopped:!!window.STOPPED,quiet:oldFrame(),kept:sessionStorage.getItem('wp-back'),
   n:JSON.parse(sessionStorage.getItem('wpu-lost')).n,lite:keepLite,
   controls:released&&!document.pointerLockElement
  }));
  assert.deepEqual(state,{stopped:false,quiet:true,kept:'kept',n:count+1,lite:count===1,controls:true});
  if(count===2){
   await page.evaluate(()=>hide(false));
   await page.waitForTimeout(410);
   assert.equal(await page.locator('#lost button').innerText(),mode==='ride'?'Carry on':'Try again');
   assert.equal(await page.locator('#lost').evaluate(c=>getComputedStyle(c).opacity),'1');
  }
  await Promise.all([page.waitForNavigation(),count===2?page.locator('#lost button').click():page.evaluate(()=>hide(false))]);
  assert.equal(await page.evaluate(()=>sessionStorage.getItem('wp-back')),'kept');
 }
 assert.deepEqual(errors,[]);
 console.log('Startup retry, direct view, ride, backgrounding and repeated graphics loss verified');
}finally{await browser.close()}
