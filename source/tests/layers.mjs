/* Reads every layered picture (faces, hair, bricks, floors ...) back from the graphics card: none may be blank.
   node source/tests/layers.mjs [folder] [query, default shot; phone = ?lite=1&shot] */
import{createRequire}from'module';import{fileURLToPath}from'url';import path from'path';
const here=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..'),dir=path.resolve(process.argv[2]||here),q=process.argv[3]||'shot';
const{chromium}=createRequire(process.env.PW||'/path/to/node_modules_parent/')('playwright');
setTimeout(()=>{console.log('TIMEOUT');process.exit(1)},100000);
const b=await chromium.launch({args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist']}),p=await b.newPage({viewport:{width:640,height:360}}),err=[];
p.on('pageerror',e=>err.push(e.message));p.on('console',m=>m.type()==='error'&&err.push(m.text()));
await p.goto('file://'+dir+'/index.html?'+(q==='phone'?'lite=1&shot':q));await p.waitForFunction(()=>window.READY,null,{timeout:90000});await p.waitForTimeout(1500);
const out=await p.evaluate(()=>{const X=APP.x,gl=X.renderer.getContext(),out=[],seen=new Set();
 X.scene.traverse(m=>{for(const q of[].concat(m.material||[])){const u=X.renderer.properties.get(q).uniforms||{};for(const k in u){const t=u[k]?.value;if(!t?.isDataArrayTexture||seen.has(t))continue;seen.add(t);const w=X.renderer.properties.get(t).__webglTexture;if(!w)continue;
  const f=gl.createFramebuffer(),{width:W,height:H,depth:n}=t.image,px=new Uint8Array(W*H*4),blank=[];gl.bindFramebuffer(gl.FRAMEBUFFER,f);
  for(let i=0;i<n;i++){gl.framebufferTextureLayer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,w,0,i);gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,px);let s=0;for(let j=0;j<px.length;j+=404)s+=px[j]+px[j+1]+px[j+2];if(!s)blank.push(i)}
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(f);out.push([k,W,H,n,blank])}}});X.renderer.resetState();return out});
let bad=0;for(const[k,W,H,n,bl]of out){if(bl.length)bad++;console.log(bl.length?'FAIL':'ok  ',k,`${W}x${H}`,n+' layers',bl.length?'blank: '+bl.join(' '):'')}
if(err.length)console.log('errors',err.slice(0,5));console.log(`${out.length} layered pictures, ${bad} with blank layers`);await b.close();process.exit(bad||err.length?1:0);
