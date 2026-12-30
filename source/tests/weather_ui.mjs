// node source/tests/weather_ui.mjs
// The actual map header and weather button, independent of 3D rendering.
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(process.env.PW || import.meta.url)('playwright');
const src=f=>readFileSync(new URL('../src/'+f,import.meta.url),'utf8');
const browser=await chromium.launch({executablePath:process.env.BROWSER || undefined});
try{
 const html=src('page.html');
 const css=html.slice(html.indexOf('<style'),html.indexOf('</style>')+8);
 const map=html.match(/<div id="map" hidden>.*<\/div>/)[0].replace('hidden','');
 const p=await browser.newPage(),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 const harness=`const Q=new URLSearchParams(),$=s=>document.querySelector(s),LIGHT={},rad=n=>n*Math.PI/180;
 const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),mode='ride',tod=17,wx='rain',match=true;
 window.RIDE=20;function lightTo(t,w,m){window.light=[t,w,m]}function toast(t){window.notice=t}`;
 const body='<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+
   '<link rel="icon" href="data:,">'+css+'<body>'+map+'<span id="meteo"></span><script>'+harness+'\n'+
   src('17z_weather.js')+'\n'+src('20j_weather.js')+'\n</script>';
 await p.route('http://localhost/',r=>r.fulfill({contentType:'text/html',body}));
 let count=0;
 await p.route('https://api.open-meteo.com/**',r=>{
  count++;
  const current={time:new Date().toISOString().slice(0,16),temperature_2m:-15,weather_code:3,cloud_cover:98,
   precipitation:0,wind_speed_10m:8,wind_direction_10m:25};
  return r.fulfill({status:200,headers:{'access-control-allow-origin':'*'},json:{current,utc_offset_seconds:0}})
 });
 await p.goto('http://localhost/');
 await p.evaluate(()=>document.querySelector('#mapt i').textContent='15 of 22 places visited');
 assert.equal(count,0);assert.deepEqual(errors,[]);
 const sizes=[[250,667],[280,540],[320,480],[340,600],[344,530],[360,640],[375,667],[390,844],[399,850],
              [420,820],[495,262],[496,262],[568,320],[600,330],[635,320],[740,290],[844,274],
              [844,334],[844,335],[844,390],[1240,700],[2300,1240]];
 for(const [width,height] of sizes){
  await p.setViewportSize({width,height});
  for(const on of [false,true]){
   const q=await p.evaluate(()=>['mapt','liveSky','mapx','mapc'].map(id=>{
    const {left,right,bottom,top}=document.getElementById(id).getBoundingClientRect();
    return [left,right,top,bottom]
   }));
   // The controls can sit above or beside the map. Every pair of boxes
   // must be disjoint and each one must still fit inside the viewport.
   for(const [i,[l,r,t,b]] of q.entries()){
    assert.ok(l>=0&&l<r&&r<=width&&t>=0&&t<b&&b<=height,width+' outside '+JSON.stringify(q));
    for(const [x,y,u,v] of q.slice(i+1))
     assert.ok(r<=x||y<=l||b<=u||v<=t,width+' overlap '+JSON.stringify(q))
   }
   await p.click('#liveSky');
   await p.waitForSelector('#liveSky[aria-pressed='+(!on)+']')
  }
  assert.deepEqual(await p.evaluate(()=>window.light),[17,'rain',true]);
 }
 assert.equal(count,sizes.length);
 assert.deepEqual(errors,[]);
 console.log('Live conditions and undo, with no control overlap at',sizes.length,'window sizes');
}finally{await browser.close()}
