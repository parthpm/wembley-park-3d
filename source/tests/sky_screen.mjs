// Check the exact Bridge Road sight line, several other fields of view,
// a rolled camera and a cropped projection. CPU rays supply an independent
// oracle. The colour at every pixel must encode a unit direction.
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
const source=name=>readFileSync(new URL('../src/'+name+'.js',import.meta.url),'utf8');
const sky=source('18_sky_sun_light'),coarse=source('01f_fewer_corners');
const browser=await chromium.launch({executablePath:process.env.BROWSER||undefined});
try{
 const page=await browser.newPage();
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 await page.addScriptTag({path:fileURLToPath(new URL('../../data/renderer.js',import.meta.url))});
 await page.addScriptTag({content:'const THREE=window.WPRenderer,PHONE=false,Q=new URLSearchParams();\n'
  +sky.slice(sky.indexOf('const skyScreen='),sky.indexOf('const U_HR='))
  +coarse.slice(0,coarse.indexOf('if(THIN.on)'))});
 const result=await page.evaluate(()=>{
  const r=new THREE.WebGLRenderer({preserveDrawingBuffer:true,antialias:false});
  const gl=r.getContext(),scene=new THREE.Scene();
  const mat=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,vertexShader:skyVertex,
    fragmentShader:'varying vec3 vD;void main(){gl_FragColor=vec4(.5+.4*normalize(vD),1.);}'});
  const m=new THREE.Mesh(skyScreen,mat);
  m.frustumCulled=false;scene.add(m);
  const a=new THREE.SphereGeometry(1,48,32),p=a.attributes;
  const old=thinLists(p.position.array,a.index.array,p.normal.array,null,1,THIN.at,THIN.px,THIN.pt);
  const hit=()=>{
   const rc=new THREE.Raycaster(new THREE.Vector3(),new THREE.Vector3(-.9256157,.3624867,.1088071).normalize());
   return rc.intersectObject(new THREE.Mesh(a,mat),false).length
  };
  const original=hit(),far=old.find(([d])=>d===400);
  if(far)a.setIndex(new THREE.BufferAttribute(far[1],1));
  const coarse=hit(),results=[];
  for(const [x,y,z,tx,ty,tz,w,h,f,roll,crop] of [
   [-19.1,2.55,-711,-31.45,3,-714.2,960,540,42,0,false],
   [-27.2,3.91,-757.91,-30.2,11.93,-781.6,960,628,60,0,false],
   [10,175,320,-.3,300,800,390,844,86,.72,false],
   [0,17,300,-1,5,9,378,240,14,-.2,true],
   [12,3,-19,1,-12,12,383,469,110,2.1,true]
  ]){
   const cam=new THREE.PerspectiveCamera(f,w/h,.05,6000);
   cam.position.set(x,y,z);cam.lookAt(tx,ty,tz);cam.rotateZ(roll);
   if(crop)cam.setViewOffset(w*2,h*2,w*.75,h*.5,w,h);
   cam.updateMatrixWorld();r.setSize(w,h,false);r.render(scene,cam);
   const pix=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,pix);
   let holes=0,max=0;
   for(let i=0;i<pix.length;i+=4)if(Math.min(pix[i],pix[i+1],pix[i+2])<24)holes++;
   const v=new THREE.Vector3();
   for(let j=0;j<h;j+=15)for(let i=0;i<w;i+=17){
    v.set(2*(i+.5)/w-1,2*(j+.5)/h-1,0).unproject(cam).sub(cam.position).normalize();
    const idx=(i+j*w)*4;
    v.toArray().forEach((d,k)=>max=Math.max(max,Math.abs(pix[idx+k]-(.5+.4*d)*255)))
   }
   results.push({w,h,holes,max,err:gl.getError()})
  }
  r.dispose();return {original,coarse,results}
 });
 console.log(JSON.stringify(result));
 assert.deepEqual(errors,[]);
 assert(result.original>0);
 for(const row of result.results){
  assert.equal(row.err,0);assert.equal(row.holes,0);
  assert(row.max<1.1,'view direction drifted by more than one 8-bit step')
 }
}finally{await browser.close()}
