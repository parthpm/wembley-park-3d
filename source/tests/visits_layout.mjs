// node source/tests/visits_layout.mjs
// Measure the actual discovery banner against the visible travel controls.
// Include every landmark, with and without the game's webfont.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
const read=path=>readFileSync(new URL(path,import.meta.url));
const html=read('../src/page.html').toString(),ride=read('../src/20c_ride.js').toString();
const cabin=read('../../data/cabin.woff2').toString('base64');
const sizes=[[568,320],[600,300],[640,320],[740,290],[667,250],[844,274],[812,375],
 [800,360],[480,320],[500,300],[896,414],[914,412],[320,480],[390,844],[850,580]];
const browser=await chromium.launch({args:['--disable-gpu']});
try{
 const p=await browser.newPage({hasTouch:true,isMobile:true,reducedMotion:'reduce'});
 await p.setContent('<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1">'+
  html.match(/<style>\s*:root[^]*?<\/style>/)[0]+'<body data-mode="ride">'+
  html.match(/<div id="head" .*/)[0]+html.match(/<div id="bar" .*/)[0]);
 const stories=await p.evaluate(ride.match(/const STORY=.*?};/)[0]+'({...STORY,BOXPARK:""})');
 assert.equal(Object.keys(stories).length,12);
 const overlaps=[];
 for(const font of ['system','Cabin']){
  if(font==='Cabin')await p.evaluate(async data=>{
   const face=new FontFace('Cabin','url(data:font/woff2;base64,'+data+')',{weight:'400 700'});
   document.fonts.add(await face.load())
  },cabin);
  for(const [width,height] of sizes){
   await p.setViewportSize({width,height});
   const bad=await p.evaluate(stories=>{
    const el=id=>document.getElementById(id);
    el('head').className='panel find show line';
    el('found').textContent='10 of 11 places visited';
    const bar=el('bar').getBoundingClientRect(),bad=[];
    for(const [name,story] of Object.entries(stories)){
     el('where').textContent=name;el('about').textContent=story;
     const box=el('found').getBoundingClientRect();
     if(box.width<=0||box.height<=0||box.left<0||box.right>innerWidth||box.top<0||box.bottom>bar.top)
      bad.push(name)
    }
    return bad
   },stories);
   if(bad.length)overlaps.push({font,width,height,bad})
  }
 }
 assert.deepEqual(overlaps,[]);
 console.log('All 12 visit counts clear the travel controls at',sizes.length,'sizes with both fonts.')
}finally{await browser.close()}
