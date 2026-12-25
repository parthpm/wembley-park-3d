// node source/tests/people_feet.mjs [base revision]
// Straight, level travel. Sample the two sole landmarks used by the acted scenes, attached
// to the foot bone. Compare the same point at both ends of an interval, even as the foot rolls.
// "Low" includes landing and lift-off. "Planted" also requires <4 cm/s vertically.
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';

const base=process.argv[2];
const read=f=>base?execFileSync('git',['show',base+':'+f],{encoding:'utf8',maxBuffer:32<<20}):fs.readFileSync(f,'utf8');
const crowd=read('source/src/17a_crowd.js'),pack=+crowd.match(/PZ\.a\+PZ\.f\*([.\d]+)/)[1];
// Three truncates the float32 mantissa when writing the half floats in tB.
// Keep the unpacked numbers here so that the same test runs without a GPU.
function half(x){
 x=Math.fround(x);
 const step=2**Math.max(-24,Math.floor(Math.log2(Math.abs(x)))-10);
 return Math.trunc(x/step)*step;
}
const THREE={DataUtils:{toHalfFloat:half,fromHalfFloat:x=>x}};
for(const lite of [true,false]){
 const src=read('source/src/17_people.js'),w={},AV=[];
 Function('window',read('data/people.js'))(w);
 const code=src.slice(src.indexOf('const PK='),src.indexOf(' const tB=new THREE.DataTexture')).replace('PFC=PK.pic(psub(PD.fc))','PFC=null').replace('new Uint16Array(W*H*4)','new Float32Array(W*H*4)');
 const {TB_,ROW,W,TB}=await Function('window','THREE','AV','LITE','return(async()=>{'+code+'return{TB_,ROW,W,TB}}})()')(w,THREE,AV,lite);
 // Run the street's phase advance and pose choice. Stop at the draw call, before culling.
 const pose=crowd.slice(crowd.indexOf('function pose('),crowd.indexOf('// where an ankle'));
 const walk=crowd.slice(crowd.indexOf('function walkDraw('),crowd.indexOf('function walker('));
 const advance=Function('AV',`
  const mode='ride',MV={wet:false,cy:1},WS_={x:0,y:0,n:0},people=[],T=0,glance=()=>0,PZ={},HOLD={on:false};
  const VF={put(ai,x,y,n,yaw,sc,k,ph,w,d2,hy,pr,p){pose(p,AV[ai].cl[k],k,ph,d2)}};
  ${pose}
  ${walk}
  return (p,dt,speed)=>{walkDraw(p,0,1,dt,speed);return PZ}
 `)(AV);
 function foot(ai,PZ,s,j){
  const A=AV[ai],h=A.hd,b=16+s*4,a=PZ.a,r=PZ.b,z=Math.fround(a+PZ.f*pack)-a;
  const o=k=>(((ai>>3)*ROW+k)*W+(ai%8*TB+b)*2)*4,B=TB_,m=o(a),n=o(r),l=o(A.F),mix=(d,v=1)=>B[m+d]*(1-z)+v*B[n+d]*z;
  let sign=0;for(let i=0;i<4;i++)sign+=B[m+i]*B[n+i];sign=sign<0?-1:1;
  let u=mix(0,sign),v=mix(1,sign),k=mix(2,sign),a0=mix(3,sign),L=1/Math.sqrt(u*u+v*v+k*k+a0*a0);u*=L;v*=L;k*=L;a0*=L;
  const x=(j?h[b*3+3]:h[b*3]-.055*h[1]/.92)-B[l],y=-B[l+1],d=h[b*3+2+j*3]-B[l+2],tx=2*(v*d-k*y),ty=2*(k*x-u*d),tz=2*(u*y-v*x);
  return [mix(4)+x+a0*tx+v*tz-k*ty,mix(5)+.9+y+a0*ty+k*tx-u*tz,mix(6)+d+a0*tz+u*ty-v*tx];
 }

 for(const hz of [30,60,120]){
  const low=[],planted=[];
  for(const [ai,A] of AV.entries())for(const c of Object.values(A.cl))if(c.st){
   const speed=c.k==='rn'?2.7:1.3,step=speed/hz/(c.st*A.sc);
   for(let s=0;s<2;s++){
    const walker={a:ai,sc:1,d0:25,ph:0,c:c.k,tt:1};
    let frame=advance(walker,0,speed),a=foot(ai,frame,s,0),b=foot(ai,frame,s,1);
    for(let i=1;i*step<=1+step;i++){
     frame=advance(walker,1/hz,speed);
     const u=foot(ai,frame,s,0),v=foot(ai,frame,s,1);
     u[0]+=i*speed/hz;v[0]+=i*speed/hz;
     const j=u[1]+a[1]>v[1]+b[1],p=j?b:a,r=j?v:u;
     const d=Math.hypot(r[0]-p[0],r[2]-p[2])*hz;
     assert(Number.isFinite(d+r[1]));
     if(Math.max(p[1],r[1])<.01){
      low.push(d);
      if(Math.abs(p[1]-r[1])*hz<.04)planted.push(d);
     }
     a=u;b=v;
    }
   }
  }
  for(const [name,samples] of Object.entries({low,planted})){
   samples.sort((a,b)=>a-b);
   const q=f=>Math.round(samples[samples.length*f|0]*1000);
   console.log(lite?'lite':'full',hz,name,samples.length,'mm/s p50 p95 p99',q(.5),q(.95),q(.99));
   if(!base&&name==='planted')assert(samples.length>5000&&q(.95)<50);
  }
 }
}
