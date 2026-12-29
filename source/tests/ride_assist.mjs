// node source/tests/ride_assist.mjs
// Exercise the page's real keyboard and touch event listeners, including
// Chromium's synthetic click after a long press. Use the same Playwright
// installation and SITE override as the other browser tests.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';

export async function checkAssist(page) {
 const bike=page.locator('#mode button[data-v="ride"]');
 const read=()=>page.evaluate(()=>[APP.bk.roadAssist,APP.bk.view]);
 const [initial,view]=await read();
 assert.equal(await page.evaluate(()=>APP.dbg().mode),'ride');
 assert.equal(initial,true,'?assist=road should be active on the first ride');
 await page.keyboard.down('b');
 await page.keyboard.down('b');
 await page.keyboard.up('b');
 assert.deepEqual(await read(),[false,view],'one switch per press');
 await page.keyboard.press('Control+b');
 await page.keyboard.press('Alt+b');
 assert.deepEqual(await read(),[false,view],'browser shortcuts should be left alone');
 await page.keyboard.press('b');
 assert.deepEqual(await read(),[true,view]);
 const client=await page.context().newCDPSession(page);
 const saved=await page.evaluate(()=>{
  const b=document.body,s=b.className;
  // Screenshot mode skips the ordinary first ride tutorial.
  b.classList.remove('fresh','newhere','clean','moving','play');
  return s
 });
 try {
  await client.send('Emulation.setTouchEmulationEnabled',{enabled:true});
  await page.waitForTimeout(300);
  const r=await bike.boundingBox();
  assert(r,'the Bike button needs to be on screen');
  const at={x:r.x+r.width/2,y:r.y+r.height/2};
  const send=(type,touchPoints=[])=>client.send('Input.dispatchTouchEvent',{type,touchPoints});
  const press=async(ms,cancel=false)=>{
   await send('touchStart',[at]);
   if(cancel)await send('touchCancel');
   await page.waitForTimeout(ms);
   if(!cancel)await send('touchEnd');
   await page.waitForTimeout(130)
  };
  await press(730);
  assert.deepEqual(await read(),[false,view],'a hold must not change the view');
  await press(70);
  assert.deepEqual(await read(),[false,view?0:1],'the next tap must still work');
  assert.equal(await page.evaluate(()=>!!document.pointerLockElement),false,'touch must leave the controls available on a hybrid laptop');
  await press(650,true);
  assert.deepEqual(await read(),[false,view?0:1],'a cancelled hold must do nothing');
  await press(710);
  assert.deepEqual(await read(),[true,view?0:1]);
  await press(60);
  assert.deepEqual(await read(),[true,view]);
  console.log('Road assist, held B, keyboard modifiers, holds, short taps and pointer cancellation passed')
 } finally {
  await client.send('Emulation.setTouchEmulationEnabled',{enabled:false});
  await client.detach();
  await page.evaluate(s=>{document.body.className=s},saved)
 }
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
 const b=await chromium.launch({args:['--mute-audio']});
 try {
  const context=await b.newContext({viewport:{width:688,height:540}});
  const p=await context.newPage();
  const site=process.env.SITE?pathToFileURL(process.env.SITE+'/index.html').href:new URL('../../index.html',import.meta.url).href;
  const timeout=+(process.env.TIMEOUT||180000);
  await p.goto(site+'?shot&assist=road',{timeout,waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>window.READY,null,{timeout});
  await p.evaluate(()=>{APP.ride(-13.2,596,-Math.PI/2+.02,0);APP.bk.view=0;APP.step(.016)});
  await checkAssist(p)
 } finally {await b.close()}
}
