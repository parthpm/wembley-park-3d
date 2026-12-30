// Rebuild the outer buildings once with growing buffers. Their final sizes
// let each square write directly into its display buffers on first visit.
// node source/pipeline/house_layout.cjs [--write]
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(path.resolve(__dirname,f),'utf8');
const source='04b_far.js',file=path.resolve(__dirname,'../src',source);
const s=read(file),head=read('../src/00a_town.js').split('if(D.z)')[0];
const between=(a,b)=>{
 const start=s.indexOf(a),end=s.indexOf(b,start+1);
 assert(start>=0&&end>start,'The outer building generator has moved');
 return s.slice(start,end)
};
async function measure(){
 const THREE=Function(read('../../data/renderer.js')+';return WPRenderer')();
 const hash=Function(read('../src/00_imports.js').match(/^const hash=s=>.*$/m)[0]+';return hash')();
 const window={};
 Function('window',read('../../data/far.js'))(window);
 const AsyncFunction=Object.getPrototypeOf(async()=>{}).constructor;
 const count=new AsyncFunction('THREE','window','bytes','hash','lerp',head+
  between('const nums=',' const fT=')+
  between(' const V_=nums',' const fm=patch').replace('squares=houseTiles(V_)','squares=houseTiles(V_,new Map())')+
  'return [...squares.tiles.values()].map(t=>[t.key,[t.n,t.count]]).sort((a,b)=>a[0]-b[0])}');
 return count(THREE,window,s=>new Uint8Array(Buffer.from(s,'base64')),hash,(a,b,t)=>a+(b-a)*t)
}
measure().then(table=>{
 assert(table.length>0);
 const tag='/*house-layout*/',i=s.indexOf(tag),a=i+tag.length,b=s.indexOf(');',a);
 assert(i>=0&&b>a);
 const updated=s.slice(0,a)+JSON.stringify(table)+s.slice(b);
 if(process.argv.includes('--write'))fs.writeFileSync(file,updated);
 else if(s!==updated)throw Error('Survey changed. Run node source/pipeline/house_layout.cjs --write');
 console.log(table.length,'building tiles,',table.reduce((n,[,[v]])=>n+v,0),'vertices')
}).catch(e=>{console.error(e);process.exitCode=1});
