// Real WebGL 2 draws before and after both warm-up passes. Prior
// integer/float/shadow bindings must be compatible with the new shader.
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
const rendererSrc=readFileSync(new URL('../../data/renderer.js',import.meta.url),'utf8');
 const browser=await chromium.launch({args:['--mute-audio']});
 try{
  const c=await browser.newContext(),page=await c.newPage();
  page.on('console',msg=>{if(['warning','error'].includes(msg.type()))console.log(msg.type(),msg.text().slice(0,210))});
  await page.addScriptTag({content:rendererSrc});
  {
   const text=readFileSync(new URL('../src/01b_early.js',import.meta.url),'utf8');
   const src=text.slice(text.indexOf('PRE.draw=('),text.indexOf('/* The card is at work'));
   assert(src.startsWith('PRE.draw='));
   const r=await page.evaluate(src=>{
    const T=window.WPRenderer,renderer=new T.WebGLRenderer({canvas:document.createElement('canvas')});
    const gl=renderer.getContext(),SLO={on:false},THREE=T,packed=()=>null;
    const PRE={rt:new T.WebGLRenderTarget(2,2),shadow:new T.WebGLRenderTarget(2,2),passed:()=>true,same:j=>j.ident,did:new Set(),todo:[],drawn:0,nofence:true};
    eval(src);
    // Leave all 15 slots occupied by float textures from a genuine three.js draw.
    const target=new T.WebGLRenderTarget(4,4);
    const textures=Array.from({length:15},(_,i)=>{
     const x=new T.DataTexture(new Uint8Array([24+i,74+i,124+i,255]),1,1);x.needsUpdate=true;return x;
    });
    const sum=textures.map((t,i)=>'texture2D(pics['+i+'],vec2(.5))').join('+');
    const material=new T.ShaderMaterial({uniforms:{pics:{value:textures}},vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D pics[15];void main(){gl_FragColor=('+sum+')/15.;}'});
    const quad=new T.FullScreenQuad(material);
    const draw=()=>{
     renderer.setRenderTarget(target);renderer.clear();quad.render(renderer);
     const p=new Uint8Array(4);renderer.readRenderTargetPixels(target,2,2,1,1,p);
     return {pixel:[...p],err:gl.getError()};
    };
    const before=draw();
    const types=['sampler2D','sampler2DArray','sampler3D','samplerCube','sampler2DShadow','usampler2D','isampler2D'];
    const uniforms=types.map((s,i)=>'uniform highp '+s+' t'+i+(i===0?'[2]':'')+';').join('\n');
    const vs='void main(){gl_Position=vec4(0.,0.,0.,1.);}',fsrc=uniforms+'\nout vec4 c;void main(){c=texture(t0[0],vec2(.5))+texture(t0[1],vec2(.5))+texture(t1,vec3(.5))+texture(t2,vec3(.5))+texture(t3,vec3(.5))+vec4(texture(t4,vec3(.5)))+vec4(texelFetch(t5,ivec2(0),0))+vec4(texelFetch(t6,ivec2(0),0));}';
    const program=gl.createProgram();
    for(const [kind,code] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fsrc]]){
     const s=gl.createShader(kind);gl.shaderSource(s,'#version 300 es\nprecision highp float;\n'+code);gl.compileShader(s);
     if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
     gl.attachShader(program,s);
    }
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
    const seq=Array.from({length:gl.getProgramParameter(program,gl.ACTIVE_UNIFORMS)},(_,i)=>{
     const u=gl.getActiveUniform(program,i);return {addr:gl.getUniformLocation(program,u.name),type:u.type,size:u.size>1?u.size:0,cache:[1],name:u.name}
    });
    const shader={program,isReady:()=>true,getAttributes:()=>({}),getUniforms:()=>({seq})};
    for(let j=0;j<2;j++)PRE.todo.push({o:{geometry:{}},dep:j===1,ident:j,p:shader,m:new T.MeshBasicMaterial()});
    const clean=gl.getError();
    PRE.draw();
    const warm=gl.getError(),after=draw(),draws=PRE.drawn,remaining=PRE.todo.length,invalid=seq.filter(x=>x.cache.length).map(x=>x.name);
    renderer.dispose();return {before,clean,warm,after,draws,remaining,invalid,uniforms:seq.length};
   },src);
   console.log('scene, warmup, scene',JSON.stringify(r));
   assert.equal(r.before.err,0);
   [31,81,131,255].forEach((x,i)=>assert.ok(Math.abs(x-r.before.pixel[i])<=1));
   assert(!r.clean&&r.draws===2&&r.remaining===0&&r.invalid.length===0&&r.uniforms===7);
   assert.equal(r.warm,0);
   assert.deepEqual(r.after,r.before);
  }
 }finally{await browser.close()}
