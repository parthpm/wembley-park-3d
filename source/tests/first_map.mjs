// node source/tests/first_map.mjs
// Use a fresh context and the ordinary intro. Screenshot mode skips the
// first-input handler, which used to acquire pointer lock on the M key.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';

export async function checkFirstMap(page,{entry=true,late=false,timeout=120000}={}){
 await page.evaluate(late=>{
  const seen=window.mapEvents=[];
  for(const k of ['pointerdown','click','pointerlockchange']){
   document.addEventListener(k,e=>seen.push([k,e.target.id||'',document.pointerLockElement?.id||'',performance.now()]),true)
  }
  // Exercise a delayed browser reply overlapping the map. This is a
  // separate probe, independent of the unmodified first-input check.
  if(late)window.addEventListener('keydown',()=>{
   document.querySelector('#c').requestPointerLock()?.catch?.(()=>{})
  },{once:true,capture:true})
 },late);
 await page.keyboard.press('m');
 await page.waitForFunction(()=>!document.querySelector('#map').hidden);
 await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
 await page.waitForFunction(()=>!document.pointerLockElement,null,{timeout:9000});
 const hit=await page.evaluate(entry=>{
  const r=document.querySelector('#mapc').getBoundingClientRect();
  const z=Math.min(r.width/1110,r.height/1350),tr=APP.lab().D.ter;
  const cn=Math.max(307,tr.n0-(tr.nz-1)*tr.s+r.height/r.width*560);
  const [x,n]=entry?[0,10]:[-23,493];
  return [r.left+r.width*.5+(x+45)*z,r.top+r.height*.5+(cn-n)*z]
 },entry);
 await page.mouse.click(...hit);
 await page.waitForFunction(()=>document.querySelector('#map').hidden,null,{timeout:20000});
 const events=await page.evaluate(()=>window.mapEvents);
 for(const kind of ['pointerdown','click']){
  assert(events.some(([k,id,lock])=>k===kind&&id==='mapc'&&!lock),JSON.stringify(events))
 }
 if(!late)assert(!events.slice(0,events.findIndex(([k])=>k==='click')).some(e=>e[2]),'first M requested lock');
 let clickToSeatMs;
 if(entry){
  // Measure through the first observable seat state. The trip through
  // the passage and the scoreboard that follows are separate stages.
  const seat=await page.waitForFunction(()=>APP.dbg().mode==='seat'&&performance.now(),null,{timeout});
  clickToSeatMs=await seat.jsonValue()-events.find(([k,id])=>k==='click'&&id==='mapc')[3];
  assert(clickToSeatMs>=0)
 }
 console.log('Map events',JSON.stringify({hit,events,entry,clickToSeatMs}))
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
 const browser=await chromium.launch({args:['--mute-audio']});
 try{
  const page=await browser.newPage({viewport:{width:960,height:540}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  const url=process.env.SITE?pathToFileURL(process.env.SITE+'/index.html'):new URL('../../index.html',import.meta.url);
  const timeout=+(process.env.TIMEOUT||300000);
  await page.goto(url.href,{timeout,waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>window.RIDE||window.STOPPED,null,{timeout,polling:200});
  assert(!await page.evaluate(()=>!!window.STOPPED));
  await checkFirstMap(page,{timeout});
  assert.deepEqual(errors,[])
 }finally{await browser.close()}
}
