// node source/tests/visits_history.mjs
// Use Chromium's actual navigation and storage. A history traversal to the
// same URL can swap history.state without reloading the rest of the game.
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
const source=name=>readFileSync(new URL('../src/'+name,import.meta.url),'utf8');
const fragment=(name,from,to)=>{
 const s=source(name),i=s.indexOf(from),j=s.indexOf(to,i+1);
 assert(i>=0&&j>i,from);
 return s.slice(i,j)
};
// Run the page's own snapshot, share-link and URL cleanup logic without WebGL.
const body=['<!doctype html><script>window.KEEP={phone:true};',
 fragment('keep.js','let asks=false;','const heal='),
 fragment('page.html','window.SENT=null','</script>'),
 fragment('20l_send.js','if(window.SENT)try{history.replaceState','\n}'),
 'window.visits=BACK?.f||[];</script>'
].join('\n');
const browser=await chromium.launch({args:['--disable-back-forward-cache']});
try{
 const page=await browser.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.route('http://localhost/**',route=>route.fulfill({body,contentType:'text/html'}));
 const url='http://localhost/game/',share='#at=r_-13_596_0_0_0_0_0_0_0_0_0_0_0_0_15_0_1';
 const save=places=>page.evaluate(f=>{window.visits=f;saveBack({f})},places);
 const check=async expected=>{
  assert.equal(page.url(),url);
  assert.deepEqual(await page.evaluate(()=>window.visits),expected)
 };
 const a=['BOXPARK'],b=['Union Park','White Horse Bridge'];
 await page.goto(url);await save(a);
 await page.evaluate(hash=>{location.hash=hash},share);
 await page.waitForFunction(()=>window.SENT&&!location.hash);
 await check([]);await save(b);
 await page.goBack();await check(a);
 await page.reload();await check(a);
 await page.goForward();await check(b);
 await page.reload();await check(b);
 assert.deepEqual(errors,[]);
 console.log('Shared view, same-address Back, Forward and reload kept separate outings.')
}finally{await browser.close()}
