// Exercise the complete texture replacement and repaint path on WebGL 2.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
const text=readFileSync(new URL('../src/01f_squeeze.js',import.meta.url),'utf8');
const source=text.slice(0,text.indexOf('window.SQZ='))+'SQUEEZE';
const browser=await chromium.launch({executablePath:process.env.BROWSER||undefined});
try{
 const p=await browser.newPage(),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('console',e=>{if(e.type()==='error'||/INVALID_/.test(e.text()))errors.push(e.text())});
 const result=await p.evaluate(async source=>{
  const gl=document.createElement('canvas').getContext('webgl2');
  const T=gl.TEXTURE0,T2=gl.TEXTURE_2D,TA=gl.TEXTURE_2D_ARRAY,
   unit=k=>gl.activeTexture(T+k),get=gl.getParameter.bind(gl),
   bt=gl.TEXTURE_BINDING_2D,ba=gl.TEXTURE_BINDING_2D_ARRAY,n=get(gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  if(!gl.getExtension('EXT_texture_compression_bptc')&&!gl.getExtension('WEBGL_compressed_texture_astc'))return null;
  let queries=0;
  gl.getParameter=k=>{if(k===bt||k===ba)queries++;return get(k)};
  const pre=gl.createTexture(),other=gl.createTexture(),size=256;
  unit(5);gl.bindTexture(TA,pre);gl.texStorage3D(TA,Math.log2(size)+1,gl.RGBA8,size,size,2);
  const bytes=new Uint8Array(size*size*8).fill(105);
  gl.texSubImage3D(TA,0,0,0,0,size,size,2,gl.RGBA,gl.UNSIGNED_BYTE,bytes);gl.generateMipmap(TA);
  unit(n-1);gl.bindTexture(TA,pre);gl.bindTexture(T2,other);
  const Q=new URLSearchParams('sq'),HOLD={on:false},SLO={full:true},PHONE=null;
  const renderer={getContext:()=>gl,properties:{get:t=>t},extensions:{get:k=>gl.getExtension(k)}};
  const U={tA:{value:{__webglTexture:pre,image:{width:size,height:size,depth:2}}}};
  const S=eval(source);
  if(!S)throw Error('could not run texture compressor');
  const make=()=>{
   const t=gl.createTexture();
   unit(0);gl.bindTexture(T2,t);gl.texStorage2D(T2,1,gl.RGBA8,size,size);
   gl.texParameteri(T2,gl.TEXTURE_MIN_FILTER,gl.NEAREST);
   gl.texParameteri(T2,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
   gl.texSubImage2D(T2,0,0,0,size,size,gl.RGBA,gl.UNSIGNED_BYTE,bytes);
   return t
  };
  const verify=(t,k)=>{if(get(k)!==t)throw Error('stale texture in unit '+(get(gl.ACTIVE_TEXTURE)-T))};
  const t=make();unit(5);gl.bindTexture(T2,t);unit(3);gl.bindTexture(T2,t);
  await S.all();
  if(!t._sq||!pre._sq||get(gl.ACTIVE_TEXTURE)!==T+3)throw Error('failed to swap');
  for(const i of [0,3,5]){unit(i);verify(t._sq,bt)}
  for(const i of [5,n-1]){unit(i);verify(pre._sq,ba)}
  verify(other,bt);
  const first=queries;queries=0;
  const next=make();await S.all();verify(next._sq,bt);
  const again=queries;
  unit(5);const old=t._sq;
  if(gl.getTexParameter(T2,gl.TEXTURE_MIN_FILTER)!==gl.NEAREST)throw Error('changed sampling');
  gl.texSubImage2D(T2,0,3,4,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([12,34,56,255]));
  if(S.back!==1||!t._sq||t._sq===old)throw Error('repaint failed');
  verify(t._sq,bt);verify(pre._sq,ba);
  unit(3);verify(t._sq,bt);
  gl.deleteTexture(t);verify(null,bt);
  unit(5);verify(null,bt);gl.deleteTexture(pre);verify(null,ba);
  unit(n-1);verify(null,ba);verify(other,bt);
  gl.deleteTexture(other);gl.deleteTexture(next);
  return {n,first,again,swaps:S.n,back:S.back,error:gl.getError()}
 },source);
 if(result){
  assert.equal(result.error,0);assert.equal(result.swaps,3);assert.equal(result.back,1);
  assert.ok(result.first<=result.n*2);assert.equal(result.again,0);assert.deepEqual(errors,[]);
  console.log('Texture alias, repaint and delete state verified.',result)
 }else console.log('This WebGL 2 context has no BC7 or ASTC extension.');
}finally{await browser.close()}
