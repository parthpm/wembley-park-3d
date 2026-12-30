// node source/tests/visits_play.mjs [site directory or URL] [phone]
// Real first map input, historical local storage and genuine browser reloads.
// Do not call the game's foundOne() test hook or set the player's position.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
const site=process.argv[2]||fileURLToPath(new URL('../..',import.meta.url));
const url=/^https?:/.test(site)?site:pathToFileURL(resolve(site,'index.html')).href;
const phone=process.argv.includes('phone'),timeout=+process.env.TIMEOUT||240000;
const browser=await chromium.launch({args:['--mute-audio','--disable-back-forward-cache']});
try{
 const context=await browser.newContext({reducedMotion:'reduce',...phone?
  {viewport:{width:390,height:844},isMobile:true,hasTouch:true}:{viewport:{width:850,height:580}}});
 const page=await context.newPage(),errors=[];
 page.setDefaultTimeout(timeout);page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{
  // Before Union Park was introduced this was a completed collection.
  localStorage.setItem('wp-found',JSON.stringify(['BOXPARK','The Olympic Steps','Bobby Moore',
   'The pitch','Olympic Way','Spanish Steps','Square of Fame','OVO Arena Wembley',
   'Shadow Wall','White Horse Bridge','The top of the arch','Bobby Moore Bridge']));
  window.awards=[];
  document.addEventListener('DOMContentLoaded',()=>{
   const line=document.getElementById('found');
   new MutationObserver(()=>{
    if(line.textContent&&document.getElementById('head').classList.contains('find'))
     window.awards.push([document.getElementById('where').textContent,line.textContent])
   }).observe(line,{childList:true,subtree:true})
  })
 });
 const ready=async()=>{
  if(phone&&await page.locator('#load').isVisible())await page.touchscreen.tap(195,420);
  await page.waitForFunction(()=>window.STOPPED||window.RIDE&&window.READY,null,{polling:150});
  assert.equal(await page.evaluate(()=>!!window.STOPPED),false)
 };
 const total=phone?11:12,count=n=>n+' of '+total+' places visited';
 const map=async n=>{
  await page.keyboard.press('m');
  await page.waitForFunction(()=>!document.querySelector('#map').hidden&&!document.pointerLockElement);
  const label=await page.locator('#mapt i').textContent();assert.equal(label,count(n));console.log(label)
 };
 const choose=async name=>{
  const [x,y]=await page.evaluate(name=>{
   const c=document.getElementById('mapc'),r=c.getBoundingClientRect(),[,x,n]=APP.FIND().find(f=>f[0]===name);
   const z=Math.min(c.width/1110,c.height/1350),t=APP.lab().D.ter;
   const cn=Math.max(307,t.n0-(t.nz-1)*t.s+c.height/c.width*560);
   return [r.left+r.width*(.5+(x+45)*z/c.width),r.top+r.height*(.5+(cn-n)*z/c.height)]
  },name);
  if(phone)await page.touchscreen.tap(x,y);else await page.mouse.click(x,y);
  await page.waitForFunction(()=>document.getElementById('map').hidden)
 };
 const check=async names=>{
  await page.waitForFunction(n=>window.awards.length>=n,names.length,{polling:150});
  const {awards,saved}=await page.evaluate(()=>({awards:window.awards,saved:JSON.parse(sessionStorage.getItem('wp-back')).f}));
  assert.deepEqual(awards,names.map((name,i)=>[name,count(i+1)]));assert.deepEqual(saved,names)
 };
 await page.goto(url,{waitUntil:'domcontentloaded'});await ready();
 await map(0);await choose('Union Park');await check(['Union Park']);
 await map(1);await choose('Union Park');
 const fr=await page.evaluate(()=>APP.fr);
 await page.waitForFunction(fr=>APP.fr>fr,fr,{polling:150});
 await check(['Union Park']);
 await page.keyboard.press('p');await page.waitForFunction(()=>APP.dbg().mode==='walk');
 await map(1);await choose('BOXPARK');await check(['Union Park','BOXPARK']);
 await page.reload({waitUntil:'domcontentloaded'});await ready();await map(2);
 assert.deepEqual(await page.evaluate(()=>window.awards),[]);
 assert.deepEqual(await page.evaluate(()=>window.HULLS||[]),[]);
 // A second outing in this tab clears the tab-wide save. Reconstruct each
 // history entry without relying on Chromium retaining its live document.
 const other=new URL(page.url()),nav={waitUntil:'domcontentloaded'};
 other.searchParams.set('trip','second');
 await page.goto(other.href,nav);
 assert.equal(await page.evaluate(()=>window.BACK),null);
 await page.goBack(nav);
 assert.deepEqual(await page.evaluate(()=>window.BACK?.f),['Union Park','BOXPARK']);
 await page.goForward(nav);
 assert.equal(await page.evaluate(()=>window.BACK),null);
 assert.deepEqual(errors,[]);
 console.log('First visit, repeat, walk, reload and browser history passed.')
}finally{await browser.close()}
