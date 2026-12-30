// Test native decoding against fetch on all the surveyed surface layers.
// Keep image types and payloads unchanged so the actual decoder always gets
// the identical input, including its colour profile and transparency.
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const s=read('../src/00b_stage.js');
const code=s.slice(s.indexOf('SLO.imageBlob='),s.indexOf('/* ---------- where a wait'));
assert(code.startsWith('SLO.imageBlob=')&&code.length<800);
const browser=await chromium.launch({executablePath:process.env.BROWSER||undefined});
try{
 const p=await browser.newPage();
 for(const file of ['tex','tex2','relief','nature','rooms','far']){
  await p.addScriptTag({content:read('../../data/'+file+'.js')})
 }
 const out=await p.evaluate(async code=>{
  const imageBlob=Function('const SLO={};'+code+';return SLO.imageBlob')();
  const f=src=>fetch(src).then(r=>r.blob()),W=window.WEMBLEY_FAR;
  const urls=[...window.WTEX.A,...window.WTEX2,...window.WRELIEF,
   ...window.WNAT.bark,window.WROOMS.a,window.WROOMS.ph,W.img,W.sdf,W.o.img];
  let n=0,total=0,slow=0,fast=0;
  for(const url of urls){
   if(typeof url!=='string'||!url.startsWith('data:image/'))throw Error('missing image');
   const t=performance.now(),a=await f(url),u=performance.now(),b=await imageBlob(url);
   slow+=u-t;fast+=performance.now()-u;
   if(a.type!==b.type||a.size!==b.size)throw Error(url.slice(0,35));
   const x=new Uint8Array(await a.arrayBuffer()),y=new Uint8Array(await b.arrayBuffer());
   for(let k=0;k<x.length;k++)if(x[k]!==y[k])throw Error('image '+n+' byte '+k);
   total+=x.length;n++
  }
  const native=Uint8Array.fromBase64;
  try{
   Uint8Array.fromBase64=undefined;
   if(await (await imageBlob('data:image/png;base64,YWJj')).text()!=='abc')throw Error('old browser')
  }finally{
   if(native)Uint8Array.fromBase64=native;else delete Uint8Array.fromBase64
  }
  if(await (await imageBlob('data:text/plain,a%20b')).text()!=='a b')throw Error('non-image');
  return {n,total,native:!!native,fetchMS:slow,blobMS:fast}
 },code);
 assert(out.n>=36&&out.total>5e6);console.log(JSON.stringify(out))
}finally{await browser.close()}
