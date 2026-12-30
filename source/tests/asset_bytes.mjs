// Decode the actual shop meshes and survey blocks, with and without
// the browser's native path. Include non-word lengths and empty input.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
const file=k=>readFileSync(new URL(k,import.meta.url),'utf8');
const src=file('../src/01_renderer.js');
const unpack=src.slice(src.indexOf('const unB64='),src.indexOf(',inflate_='));
assert(unpack.length>50 && unpack.length<350);
const w={};
for(const name of ['rooms','data','far'])Function('window',file('../../data/'+name+'.js'))(w);
const tables=Object.values(w.WROOMS.m).flatMap(m=>[m.p,m.u,m.n,m.i,m.f].filter(Boolean));
const values=tables.concat(w.WEMBLEY.z[1],w.WEMBLEY_FAR.z[1],'','AA==','ADo=','JF6P');
const browser=await chromium.launch({executablePath:process.env.BROWSER||undefined});
try{
 const p=await browser.newPage();
 const r=await p.evaluate(({unpack,values,n})=>{
  const make=new Function(unpack+';return unB64');
  const direct=make(),native=Uint8Array.fromBase64;
  let fallback;
  try{Uint8Array.fromBase64=undefined;fallback=make()}finally{
   if(native)Uint8Array.fromBase64=native;else delete Uint8Array.fromBase64
  }
  let bytes=0;
  for(const encoded of values){
   const a=direct(encoded),b=fallback(encoded),ref=atob(encoded);
   if(a.length!==ref.length||b.length!==ref.length||a.buffer.byteLength!==a.byteLength)throw Error('mismatched storage');
   for(let i=0;i<a.length;i++)if(ref.charCodeAt(i)!==a[i]||a[i]!==b[i])throw Error('mismatched bytes');
   bytes+=a.length
  }
  // One old path built a JS iterator for each character of a model.
  const old=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
  function lap(f){
   const t=performance.now();let count=0;
   for(let i=0;i<n;i++)count+=f(values[i]).length;
   return [count,performance.now()-t]
  }
  let a=[],b=[],cnt;
  for(let i=0;i<25;i++){
   for(const fn of i%2?[old,direct]:[direct,old]){
    const [num,dt]=lap(fn);if(cnt!==undefined&&num!==cnt)throw Error('mismatched timing input');
    cnt=num;if(i>1)(fn===old?a:b).push(dt)
   }
  }
  const med=a=>a.sort((x,y)=>x-y)[a.length>>1];
  return {native:!!native,bytes,shopBytes:cnt,oldMedianMs:med(a),medianMs:med(b)}
 },{unpack,values,n:tables.length});
 assert(r.bytes>1e6 && r.shopBytes>100000);
 console.log(r);
}finally{await browser.close()}
