// Exercise the meter itself at one frame every two seconds. A single
// interval must not round to zero, even when no frame fits in a second.
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
const src=readFileSync(new URL('../src/21b_meter.js',import.meta.url),'utf8');
const browser=await chromium.launch({executablePath:process.env.BROWSER||undefined});
try{
 for(const [width,height,phone]of [[320,568,true],[390,844,true],[1296,729,false]]){
  const p=await browser.newPage({viewport:{width,height},isMobile:phone,hasTouch:phone});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.setContent('<meta name="viewport" content="width=device-width,initial-scale=1"><div id="pad" style="height:64px"></div>');
  await p.addScriptTag({content:`(()=>{
   const Q=new URLSearchParams('fps'),PHONE=${phone},LITE=+PHONE,mode='ride',SLO={},bk={x:0,n:0,on:true,v:0};
   const APP={fr:0,ms:[12,6]},HAND={covered:()=>false},GOV={set(){},lv:0,pace:.02,card:0},
    CARD={shape:7e7,pic:6e8,target:2e7,top:0,page:()=>({pic:0,num:0,park:0,snd:0})},
    renderer={domElement:{width:960,height:540},info:{programs:[],memory:{geometries:1}},getPixelRatio:()=>1},
    AC=null,cam={position:{x:0,y:0,z:0}},PARK={L:[]},ZONE={q:[]},placeName=()=>'Olympic Way';
   window.copied=[];Object.defineProperty(navigator,'clipboard',{value:{async writeText(t){
    window.copied.push([t,navigator.userActivation.isActive])
   }}});
   window.RIDE=12683;let T=0,render,t=0;
   const requestAnimationFrame=f=>{render=f};
   window.frameStep=()=>{APP.fr++;bk.v=2;bk.n+=.58;T+=.1;render(t+=2000)};
   ${src}
  })()`});
  const step=()=>p.evaluate(()=>window.frameStep());
  if(phone)await p.locator('#pad').tap();else await p.keyboard.press('w');
  await step();await step();
  const panel=p.locator('#fpsm');
  const fit=async()=>{
   const r=await panel.boundingBox();
   assert(r.x>=0&&r.y>=0&&r.x+r.width<=width&&r.y+r.height<=height);
   assert(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth+1))
  };
  assert.match(await panel.textContent(),/0\.50 fps/);
  assert.match(await panel.textContent(),/Pedal .*1 m in/);
  await fit();
  if(phone)await panel.tap();else await panel.press('Enter');
  const copied=await p.evaluate(()=>window.copied);
  assert.equal(copied.length,1);
  assert.match(copied[0][0],/Controls   12\.68 s from navigation/);
  assert.match(copied[0][0],/Pedal to motion/);
  assert.equal(copied[0][1],true);
  assert.equal(copied[0][0],await panel.textContent());
  await step();await fit();
  assert.equal(await panel.getAttribute('aria-expanded'),'true');
  assert.match(await panel.textContent(),/Bike clock/);
  assert.match(await panel.textContent(),/Pedal to motion/);
  await panel.press('Space');await step();
  assert.equal(await panel.getAttribute('aria-expanded'),'false');
  assert.equal(await p.evaluate(()=>window.copied.length),1);
  assert.deepEqual(errors,[]);console.log('Meter fits',width,height);
  await p.close()
 }
}finally{await browser.close()}
