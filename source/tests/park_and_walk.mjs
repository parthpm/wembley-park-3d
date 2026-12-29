// node source/tests/park_and_walk.mjs
// A real, stepped ride on Olympic Way. Simulated seconds here are not FPS.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';

export async function checkWalk(page){
 const status=()=>page.evaluate(()=>{
  const {bk:b,me:m}=APP,mode=APP.dbg().mode;
  return {mode,v:b.v,p:[b.x,b.n,b.y,b.a],view:b.view,assist:b.roadAssist,
   w:[m.x,m.n,m.y],speed:Math.hypot(m.vx,m.vn),on:b.on,air:m.air,crouch:m.crouch,
   pressed:document.querySelector('#mode [aria-pressed=true]')?.dataset.v}
 });
 const tick=count=>page.evaluate(async count=>{
  for(let i=0;i<count;i++){APP.step(1/30);await Promise.resolve()}
 },count);
 await page.evaluate(()=>{
  APP.set({wx:'clear',tod:14.2,match:true});
  APP.ride(-13.2,596,-Math.PI/2+.02,0);
  for(let i=0;i<10;i++)APP.step(1/30);
  APP.bk.v=5;
 });
 const start=await status();
 assert.equal(start.mode,'ride');
 await page.keyboard.press('Alt+p');
 assert.equal((await status()).mode,'ride');
 await page.keyboard.press('p');
 assert.equal((await status()).mode,'ride','wait for the brakes');
 await tick(88);
 const parked=await status();
 console.log('park',JSON.stringify(parked));
 assert.equal(parked.mode,'walk');
 assert.equal(parked.pressed,'walk');
 assert(!parked.on&&!parked.air);
 assert.equal(parked.v,0);
 assert(parked.p[1]<start.p[1]-.5,'no instantaneous stop');
 const gap=Math.hypot(parked.p[0]-parked.w[0],parked.p[1]-parked.w[1]);
 assert(gap>.45&&gap<2);
 await page.keyboard.down('w');
 try{
  await tick(36);
  const walked=await status();
  assert(walked.speed>1.35&&walked.speed<1.63);
  assert(walked.w[1]<parked.w[1]-1.3,'walk south from the station');
  await page.keyboard.down('Shift');
  await tick(18);
  assert((await status()).speed>3.1);
 }finally{await page.keyboard.up('w');await page.keyboard.up('Shift')}
 await tick(18);
 await page.keyboard.down('c');await tick(12);
 assert((await status()).crouch>.75);
 await page.keyboard.up('c');
 await page.keyboard.down('Space');await tick(3);await page.keyboard.up('Space');
 assert((await status()).air);
 await tick(26);
 assert(!(await status()).air);
 await page.keyboard.press('v');await tick(4);
 await page.keyboard.press('v');await tick(4);
 await page.keyboard.press('p');
 const back=await status();
 console.log('return',JSON.stringify(back));
 assert.equal(back.mode,'ride');assert.equal(back.pressed,'ride');
 assert(back.on&&back.v===0);
 for(const i of [0,1,3])assert.equal(back.p[i],parked.p[i]);
 assert(Math.abs(back.p[2]-parked.p[2])<.22);
 assert.equal(back.assist,start.assist);assert.equal(back.view,start.view);
 await tick(3);
 const client=await page.context().newCDPSession(page);
 const classes=await page.evaluate(()=>{
  const c=document.body.className;
  document.body.classList.remove('newhere','moving','play','fresh','clean','cover');
  return c
 });
 try{
  await client.send('Emulation.setTouchEmulationEnabled',{enabled:true});
  await page.waitForTimeout(350);
  for(const target of ['walk','walk','ride']){
   const r=await page.locator('#mode button[data-v="'+target+'"]').boundingBox();
   assert(r);
   await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:r.x+r.width/2,y:r.y+r.height/2}]});
   await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   await page.waitForTimeout(140);
   await tick(2);
   assert.equal((await status()).mode,target);
   assert(!await page.evaluate(()=>!!document.pointerLockElement))
  }
 }finally{
  await client.send('Emulation.setTouchEmulationEnabled',{enabled:false});
  await client.detach();await page.evaluate(saved=>{document.body.className=saved},classes)
 }
 console.log('Braking, walking, jogging, crouching, jumping, returning to bike and hybrid touch passed')
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
 const browser=await chromium.launch({args:['--mute-audio']});
 try{
  const page=await browser.newPage({viewport:{width:960,height:720}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  const url=process.env.SITE?pathToFileURL(process.env.SITE+'/index.html'):new URL('../../index.html',import.meta.url);
  const timeout=+(process.env.TIMEOUT||300000);
  url.search='?shot&keep&eco&assist=road';
  await page.goto(url.href,{timeout,waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>window.READY||window.STOPPED,null,{timeout,polling:500});
  assert(!await page.evaluate(()=>!!window.STOPPED));
  await checkWalk(page);
  assert.deepEqual(errors,[])
 }finally{await browser.close()}
}
