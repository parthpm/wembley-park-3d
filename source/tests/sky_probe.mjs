// Compare reflected directions against an analytic radiance field. At a unit
// roughness the cosine-weighted integral of a linear sky is 2/3 of its slope.
import {createRequire} from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
const probe=fs.readFileSync(path.join(root,'source/src/01aa_sky_probe.js'),'utf8');
const browser=await chromium.launch({executablePath:process.env.BROWSER||undefined});
try {
 for(const phone of [true,false]){
  const page=await browser.newPage();
  const errors=[];
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  page.on('pageerror',e=>errors.push(e.message));
  await page.addScriptTag({path:path.join(root,'data/renderer.js')});
  await page.addScriptTag({content:`
    const THREE=WPRenderer,{FullScreenQuad}=THREE,Q=new URLSearchParams(),mobile=${phone};
    const renderer=new THREE.WebGLRenderer({antialias:false,depth:false});
    ${probe}`});
  const result=await page.evaluate(()=>{
    const gl=renderer.getContext(),quad=new FullScreenQuad(null),f=renderer.info;
    const src={uniforms:{},fragmentShader:`varying vec3 vD;
      void main(){vec3 d=normalize(vD);gl_FragColor=vec4(.5+.4*d,1.);}`};
    SKY_PROBE.build(src);
    const n=128,m=64;
    const target=new THREE.WebGLRenderTarget(n,m,{depthBuffer:false});
    const test=new THREE.ShaderMaterial({uniforms:{env:{value:null},r:{value:0}},
      vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader:`#define ENVMAP_TYPE_CUBE_UV
        #include <cube_uv_reflection_fragment>
        uniform sampler2D env;uniform float r;varying vec2 v;
        void main(){float a=v.x*6.28318530718,z=v.y*2.-1.,h=sqrt(1.-z*z);
        gl_FragColor=textureCubeUV(env,vec3(h*cos(a),z,h*sin(a)),r);}`});
    quad.material=test;
    const read=new Uint8Array(n*m*4),passes=[],times=[];
    f.autoReset=false;
    for(const r of [0,.2,.4,.67,1]){
      f.reset();
      const t=performance.now();
      test.uniforms.env.value=SKY_PROBE.update();
      const calls=f.render.calls;
      test.uniforms.r.value=r;
      renderer.setRenderTarget(target);
      quad.render(renderer);
      renderer.readRenderTargetPixels(target,0,0,n,m,read);
      renderer.setRenderTarget(null);
      times.push(+(performance.now()-t).toFixed(2));
      let lo=Infinity,hi=-Infinity,worst=0,sum=0;
      for(let i=0;i<n*m;i++){
        const a=(i%n+.5)/n*2*Math.PI,z=2*(Math.floor(i/n)+.5)/m-1,h=Math.sqrt(1-z*z);
        const v=[h*Math.cos(a),z,h*Math.sin(a)];
        let dot=0;
        for(let j=0;j<3;j++){
          const s=read[i*4+j]/255-.5;
          dot+=s*v[j];
          worst=Math.max(worst,Math.abs(s-.4*v[j]*(r===1?2/3:1)));
        }
        lo=Math.min(lo,dot);hi=Math.max(hi,dot);sum+=dot;
      }
      passes.push({r,lo,hi,mean:sum/n/m,worst,calls});
    }
    return {passes,times,err:gl.getError()};
  });
  console.log(phone?'phone':'desktop',JSON.stringify(result));
  if(errors.length)console.error(errors[0].slice(0,1800));
  const {passes:a,err}=result;
  if(err||errors.length||a.some((q,i)=>q.calls!==2||q.lo<.23||q.hi>.41||i>0&&q.mean>a[i-1].mean+.002)||
    a[0].worst>.009||a.at(-1).worst>.025) process.exitCode=1;
  await page.close();
 }
} finally {await browser.close()}
