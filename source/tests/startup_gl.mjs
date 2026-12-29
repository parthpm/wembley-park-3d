// Exercise geometry uploads and first shadow programs on the bundled renderer.
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
const part=(f,start,end)=>{
 const text=readFileSync(new URL('../src/'+f,import.meta.url),'utf8');
 const a=text.indexOf(start),b=text.indexOf(end,a);
 assert.ok(a>=0&&b>a,'Missing startup source');
 return text.slice(a,b);
};
const warm=part('00b_stage.js','SLO.warm=async',"for(const k of['keydown','pointermove'");
const send=part('00b_stage.js','SLO.send=async','/* ---------- where a wait');
const end=part('01b_early.js','PRE.end=','PRE.wait=async');
const browser=await chromium.launch({executablePath:process.env.BROWSER||undefined});
try{
 const page=await browser.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',m=>{if(m.type()==='error'||/INVALID_/.test(m.text()))errors.push(m.text())});
 await page.addScriptTag({path:fileURLToPath(new URL('../../data/renderer.js',import.meta.url))});
 for(const LITE of [0,1]){
  const report=await page.evaluate(async({warm,end,LITE})=>{
   const THREE=WPRenderer,renderer=new THREE.WebGLRenderer({antialias:false});
   const gl=renderer.getContext(),cam=new THREE.PerspectiveCamera(45,1,.05,150);
   renderer.setSize(64,64);cam.position.z=2;renderer.shadowMap.enabled=true;
   const scene=new THREE.Scene(),SLO={full:true},frames=async()=>{},PRE={go(){},add:scene.add,job:new Map()};
   eval(warm);eval(end);
   const light=s=>{
    const l=new THREE.DirectionalLight();l.castShadow=true;l.position.set(2,3,3);l.shadow.mapSize.set(64,64);
    s.add(l,new THREE.SpotLight(0xffffff,0));
    if(!LITE)s.add(new THREE.PointLight(0xffffff,0));
   };
   const other=new THREE.Scene();light(other);light(scene);
   const material=new THREE.MeshStandardMaterial({color:0xbca370});
   const depth=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,side:1});
   const shared=new THREE.PlaneGeometry(1,1,32,32),group=new THREE.Group();
   shared.setDrawRange(3,shared.index.count-3);
   const initial={...shared.drawRange};
   const objects=Array.from({length:3},()=>{
    const o=new THREE.Mesh(shared,material);o.castShadow=o.receiveShadow=true;o.customDepthMaterial=depth;
    group.add(o);return o;
   });
   scene.add(group);
   const target=new THREE.WebGLRenderTarget(4,4),first=objects[0];
   renderer.setRenderTarget(target);
   first.material=depth;renderer.compile(first,cam,other);first.material=material;
   renderer.setRenderTarget(null);PRE.end();
   const buffer=gl.bufferData,draw=gl.drawElements;
   let bytes=0,indices=0;
   gl.bufferData=function(...args){bytes+=args[1].byteLength||0;return buffer.apply(this,args)};
   gl.drawElements=function(...args){indices+=args[1];return draw.apply(this,args)};
   const pixel=()=>{
    const rgb=new Uint8Array(4);
    gl.readPixels(32,32,1,1,gl.RGBA,gl.UNSIGNED_BYTE,rgb);
    return Array.from(rgb);
   };
   await SLO.warm(group);
   const hidden={bytes,indices,range:{...shared.drawRange}};
   renderer.render(scene,cam);
   const visible={bytes,indices,pixel:pixel()};
   renderer.render(scene,cam);
   const second=pixel();
   const programs=renderer.info.programs.filter(p=>p.cacheKey.startsWith('depth,')).length;
   const old=renderer.render,count=SLO.w.s.children.length;
   renderer.render=()=>{throw Error('interrupted upload')};
   try{await SLO.warm(group)}catch{}
   const restored=renderer.getRenderTarget()===null&&SLO.w.s.children.length===count;
   renderer.render=old;
   const err=gl.getError();renderer.dispose();
   return {initial,hidden,visible,second,programs,restored,range:shared.drawRange,err};
  },{warm,end,LITE});
  assert.equal(report.hidden.indices,0);
  assert.ok(report.hidden.bytes>0&&report.hidden.bytes===report.visible.bytes,'The first view still uploaded buffers');
  assert.ok(report.visible.indices>0&&report.visible.pixel[0]>0);
  assert.deepEqual(report.visible.pixel,report.second);
  assert.equal(report.programs,1,'The shadow pass compiled the same material twice');
  assert.deepEqual(report.hidden.range,report.initial);
  assert.deepEqual(report.range,report.initial);
  assert.ok(report.restored);
  assert.equal(report.err,0);
 }
 // The first half of the image may already be on the card when the
 // second strip fails to decode. Check both halves against a native
 // upload, including the texels immediately either side of the join.
 const trials=await page.evaluate(async send=>{
  const THREE=WPRenderer,renderer=new THREE.WebGLRenderer({antialias:false}),gl=renderer.getContext();
  const HAND={lost:0},SLO={stopped:()=>HAND.lost},LITE=0,frames=async()=>{};
  const c=document.createElement('canvas');c.width=1024;c.height=768;
  const g=c.getContext('2d');
  g.fillStyle='#b52f21';g.fillRect(0,0,1024,384);
  g.fillStyle='#235896';g.fillRect(0,384,1024,384);
  const im=new Image();im.src=c.toDataURL();await im.decode();
  const bitmap=await window.createImageBitmap(c,{imageOrientation:'flipY'});
  let strip,fail;
  const createImageBitmap=async(...args)=>{
   if(args.length>=5&&++strip===fail)throw Error('strip decode failed');
   return window.createImageBitmap(...args)
  };
  eval(send);
  const result=[];
  for(const source of [c,im,bitmap]){
   const group=[];
   for(const fault of [-1,0,1,2]){
    const t=new THREE.Texture(source);t.needsUpdate=true;
    let updates=0;t.onUpdate=()=>updates++;
    SLO.on=fault>=0;fail=fault;strip=0;
    await SLO.send(t);
    const fb=gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,renderer.properties.get(t).__webglTexture,0);
    const pixels=[];
    for(const y of [0,383,384,767]){
     const dst=new Uint8Array(4);
     gl.readPixels(4,y,1,1,gl.RGBA,gl.UNSIGNED_BYTE,dst);pixels.push(...dst)
    }
    group.push({updates,pixels,strip,error:gl.getError()});
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(fb);
    renderer.resetState();t.dispose()
   }
   result.push(group)
  }
  bitmap.close();renderer.dispose();return result;
 },send);
 for(const group of trials){
  assert.deepEqual(group.map(r=>r.strip),[0,2,1,2]);
  assert.notEqual(group[0].pixels[0],group[0].pixels[12]);
  for(const r of group){
   assert.equal(r.updates,1);
   assert.equal(r.error,0);
   assert.deepEqual(r.pixels,group[0].pixels);
  }
 }
 assert.deepEqual(errors,[]);
 console.log('First shadow programs, shared buffers and interrupted geometry and texture uploads verified');
}finally{await browser.close()}
