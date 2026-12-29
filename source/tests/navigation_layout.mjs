// node source/tests/navigation_layout.mjs
// Check the player controls with their real style sheet. No WebGL needed.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
const src=readFileSync(new URL('../src/page.html',import.meta.url),'utf8');
const css=src.match(/<style>[\s\S]*?<\/style>/)[0];
const bar=src.match(/<div id="bar"[\s\S]*?<\/div><\/div>/)[0];
const pad=src.match(/<div id="pad">[\s\S]*?<\/div>/)[0];
const markup='<!doctype html>'+css+'<body>'+pad+bar+'</body>';
const viewports=[[300,656],[320,568],[360,720],[375,672],[390,844],[430,935],[480,912],
 [550,900],[551,870],[560,320],[568,320],[640,360],[667,375],[676,390],[844,390],
 [720,720],[768,1024],[960,540],[1280,810],[1920,1080],[2560,1440]];
const browser=await chromium.launch({executablePath:process.env.BROWSER||undefined});
try{
 const page=await browser.newPage({hasTouch:true});
 await page.setContent(markup,{waitUntil:'domcontentloaded'});
 let n=0;
 for(const [width,height]of viewports){
  await page.setViewportSize({width,height});
  const errors=await page.evaluate(()=>{
   const errors=[],b=document.querySelector('#bar'),p=document.querySelector('#pad');
   for(const mode of ['ride','walk','drone','seat']){
    document.body.dataset.mode=mode;
    p.style.display=mode==='seat'?'none':'block';
    const box=b.getBoundingClientRect(),pad=p.getBoundingClientRect();
    const buttons=[...b.querySelectorAll('button')].filter(t=>t.offsetWidth);
    if(buttons.length!==(mode==='seat'?5:6))errors.push(mode+' choices');
    if(box.left<0||box.right>innerWidth||box.bottom>innerHeight)errors.push(mode+' bar outside');
    if(pad.right>box.left&&pad.bottom>box.top&&pad.top<box.bottom)errors.push(mode+' joystick overlap');
    let edge=box.left;
    for(const el of buttons){
     const r=el.getBoundingClientRect(),key=mode+' '+(el.id||el.dataset.v);
     if(r.left<edge-.1||r.right>box.right+.1)errors.push(key+' overflows');
     if(r.width<43.95||r.height<43.95||el.scrollWidth>r.width+1)errors.push(key+' '+r.width+'×'+r.height);
     edge=r.right
    }
   }
   return errors
  });
  assert.deepEqual(errors,[],width+'×'+height+' '+errors.join(', '));
  n+=4
 }
 console.log(n+' layouts, all choices at least 44 CSS pixels and clear of the joystick')
} finally {await browser.close()}
