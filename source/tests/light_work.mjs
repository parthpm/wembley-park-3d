// Compare the game's actual lighting chunks in the bundled renderer,
// including dark and lit lamps, oblique normals, cloud and cast shadows.
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
const read=n=>readFileSync(new URL('../src/'+n+'.js',import.meta.url),'utf8');
const body=read('01_renderer'),a=body.indexOf('const GL={sun:'),b=body.indexOf('const scene=new THREE.Scene()',a);
assert.ok(a>0&&b>a);
const source=read('00k_lights')+'\n'+body.slice(a,b)+'\nreturn GL';
const browser=await chromium.launch({executablePath:process.env.BROWSER||undefined});
try{
 const p=await browser.newPage(),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('console',m=>{if(/error|warning/.test(m.type())&&!/stall|ReadPixels/.test(m.text()))errors.push(m.text())});
 await p.addScriptTag({path:fileURLToPath(new URL('../../data/renderer.js',import.meta.url))});
 const result=await p.evaluate(source=>{
  const T=WPRenderer,K=T.ShaderChunk,r=new T.WebGLRenderer(),gl=r.getContext();
  const orig={...K},run=new Function('THREE','Q','PHONE','ECO','SUN_DEPTH','THIN32','SOFTWARE',source),S=96;
  const world=new T.Scene(),cam=new T.PerspectiveCamera(47,1,.1,35);
  cam.position.set(3.7,3.1,4.6);cam.lookAt(0,.7,0);
  const sun=new T.DirectionalLight(0xfff9e6,2.3),lamp=new T.SpotLight(0xfff1dc,0,34,.60,1,1.3),dash=new T.PointLight(0x80a6ff,0,9);
  sun.position.set(-2,5,3);sun.castShadow=true;sun.shadow.mapSize.set(128,128);
  lamp.position.set(2,1.3,3);dash.position.set(.3,1.7,1.3);
  world.add(sun,lamp,lamp.target,dash);
  const ground=new T.Mesh(new T.PlaneGeometry(9,9),new T.MeshStandardMaterial({color:0xaa8875,roughness:.65}));
  ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;world.add(ground);
  const shapes=[ground];
  for(let i=0;i<2;i++){
   const mat=i?new T.MeshPhysicalMaterial({color:0x344c52,clearcoat:.95,roughness:.3}):new T.MeshStandardMaterial({color:0x7b2c2c,roughness:.49});
   const tile=new T.Mesh(new T.BoxGeometry(1.1,1.5,1.2),mat);
   tile.rotation.set(.18,.44*i,.12);tile.position.set(i*2-.9,.8,.1);
   tile.castShadow=tile.receiveShadow=true;world.add(tile);shapes.push(tile)
  }
  const rt=new T.WebGLRenderTarget(S,S);
  r.setRenderTarget(rt);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
  const series=(phone,fast)=>{
   Object.assign(K,orig);
   const u=run(T,new Set(fast?[]:['fulllamps']),phone,true,false,false,false);
   u.sun.set([.2,.9,-.2,.25]);u.bnc.set([.04,.04,.05,1]);
   if(fast&&!(K.lights_fragment_begin.includes('if(any(notEqual(pointLight.color')&&K.lights_fragment_begin.includes('if(any(notEqual(spotLight.color')))throw Error('lamp rewrite not applied');
   for(const s of shapes){s.material.customProgramCacheKey=()=>[!!phone,fast].join('-');s.material.needsUpdate=true}
   const images=[];
   for(const [l,d,s] of [[0,0,2.3],[36,0,2.3],[0,.07,.02],[36,.07,.02],[0,0,0],[.02,.001,.23]]){
    sun.intensity=s;lamp.intensity=l;dash.intensity=d;
    r.render(world,cam);
    const px=new Uint8Array(S*S*4);
    r.readRenderTargetPixels(rt,0,0,S,S,px);images.push(px)
   }
   return images
  };
  let channels=0,max=0,changed=0,sum=0;
  for(const phone of [false,{soft:17}]){
   const slow=series(phone,false),fast=series(phone,true);
   for(let i=0;i<fast.length;i++)for(let j=0;j<fast[i].length;j++){
    const d=Math.abs(fast[i][j]-slow[i][j]);max=Math.max(max,d);sum+=d;
    channels++;if(slow[i][j]!==slow[0][j])changed++
   }
  }
  return {channels,changed,sum,max,error:gl.getError()}
 },source);
 console.log(JSON.stringify(result));assert.deepEqual(errors,[]);
 assert.equal(result.error,0);assert.ok(result.changed>5000);
 assert.ok(result.max<=1&&result.sum/result.channels<.001);
}finally{await browser.close()}
