// Measure a single impact in WebGL at a known world-space coordinate.
// Fix the random seed so that the centre is constant across trials.
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
const file=readFileSync(new URL('../src/03_textures_ground.js',import.meta.url),'utf8');
const piece=file.slice(file.indexOf('const PUDDLE_RIPPLE='),file.indexOf('const paveRep='));
const shader=Function(piece+';return PUDDLE_RIPPLE')();
const browser=await chromium.launch({executablePath:process.env.BROWSER});
try{
 const page=await browser.newPage();
 const r=await page.evaluate(source=>{
  const c=document.createElement('canvas'),N=c.width=c.height=128;
  const gl=c.getContext('webgl2',{antialias:false});
  const program=gl.createProgram();
  function add(type,code){
   const s=gl.createShader(type);gl.shaderSource(s,'#version 300 es\n'+code);gl.compileShader(s);
   if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(program,s)
  }
  add(gl.VERTEX_SHADER,'void main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}');
  add(gl.FRAGMENT_SHADER,`precision highp float;
   uniform vec2 sampleAt;out vec4 result;
   float h21(vec2 p){return .5;}
   void main(){
    vec2 w=mat2(.8,.6,-.6,.8)*(gl_FragCoord.xy/128.)/2.8;
    vec3 vW=vec3(w.x,0.,w.y);
    float uTime=(sampleAt.x+.5)/1.86;
    vec2 rp=vec2(0.),gX2=vec2(sampleAt.y,0.),gY2=gX2.yx;
    ${source}
    result=vec4(max(0.,wave),max(0.,-wave),length(rp)*8.,1.);
   }`);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const loc=gl.getUniformLocation(program,'sampleAt'),b=new Uint8Array(N*N*4);
  function measure(phase,px=.002){
   gl.uniform2f(loc,phase,px);gl.drawArrays(gl.TRIANGLES,0,3);
   gl.readPixels(0,0,N,N,gl.RGBA,gl.UNSIGNED_BYTE,b);
   let peak=0,tail=0,normal=0,border=0,sum=0,x=0;
   for(let i=0;i<b.length;i+=4){
    const u=i/4%N,v=Math.floor(i/4/N);
    peak=Math.max(peak,b[i]);tail=Math.max(tail,b[i+1]);normal=Math.max(normal,b[i+2]);
    if(!u||!v||u===N-1||v===N-1)border+=b[i+2];
    sum+=b[i];x+=b[i]*Math.hypot(u+.5-N/2,v+.5-N/2)
   }
   return {peak,tail,normal,border,radius:x/(sum||1)/N/2.8}
  }
  const data=[measure(0),measure(.25),measure(.57),measure(.999),measure(.25,.026)];
  return {data,error:gl.getError()}
 },shader);
 assert.equal(r.error,0);
 const [still,early,late,gone,small]=r.data;
 assert.equal(still.normal+gone.normal+small.normal,0);
 assert(r.data.every(p=>p.border===0));
 assert(early.peak>late.peak&&early.tail>late.tail&&late.tail>30);
 assert(early.normal>120&&late.normal>55);
 assert(early.radius>.028&&early.radius<.034&&late.radius>.061&&late.radius<.071);
 console.log('WebGL impact radii in metres',early.radius,late.radius,'with bounded edges and no unresolved crests.');
}finally{await browser.close()}
