// node source/tests/people_feet.mjs [base revision]
// Straight, level travel. Sample the two sole landmarks used by the acted scenes, attached
// to the foot bone. Compare the same point at both ends of an interval, even as the foot rolls.
// "Low" includes landing and lift-off. "Planted" also requires <4 cm/s vertically.
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {inflateSync} from 'node:zlib';

const base=process.argv[2];
const read=f=>base?execFileSync('git',['show',base+':'+f],{encoding:'utf8',maxBuffer:32<<20}):fs.readFileSync(f,'utf8');
const crowd=read('source/src/17a_crowd.js'),pack=+crowd.match(/PZ\.a\+PZ\.f\*([.\d]+)/)[1];
// Use the real worker, including the half-float round trip from the animation texture.
const worker=read('source/src/00i_beside.js');
const {bodies,BONEK}=Function(worker.slice(worker.indexOf('const BONEK='),worker.indexOf('const HAND_='))+'return {bodies,BONEK}')();
function unpack(h){
 const sign=h&0x8000?-1:1,exp=h>>10&31,mantissa=h&1023;
 return sign*(exp?(1+mantissa/1024)*2**(exp-15):mantissa/2**24);
}
const half=Float32Array.from({length:65536},(_,i)=>unpack(i));
for(const lite of [true,false]){
 const src=read('source/src/17_people.js'),w={},AV=[];
 Function('window',read('data/people.js'))(w);
 const PD=w.WPPL,raw=inflateSync(Buffer.from(PD.z,'base64'));
 const BO=bodies(PD,new Uint8Array(raw),lite,BONEK.KB,BONEK.NK,BONEK.links);
 const code=src.slice(src.indexOf('{const f32=r=>new Float32Array(psub(r)'),src.indexOf(' const tB=new THREE.DataTexture'));
 const {TB_,ROW,W,TB}=Function('PD','BO','AV','LITE','PB','CLIP','THREE','BONEK',code+'return {TB_:TB_,ROW,W,TB}}')(PD,BO,AV,lite,{ARM:Array(BONEK.NK)},{},{DataUtils:{}},BONEK);
 // Run the street's phase advance and pose choice. Stop at the draw call, before culling.
 const pose=crowd.slice(crowd.indexOf('function pose('),crowd.indexOf('// where an ankle'));
 const walk=crowd.slice(crowd.indexOf('function walkDraw('),crowd.indexOf('function walker('));
 const advance=Function('AV',`
  const mode='ride',MV={wet:false,cy:1},WS_={x:0,y:0,n:0},people=[],T=0,glance=()=>0,PZ={},HOLD={on:false},PR_={PHONE:4};
  const VF={put(ai,x,y,n,yaw,sc,k,ph,w,d2,hy,pr,p){pose(p,AV[ai].cl[k],k,ph,d2)}};
  ${pose}
  ${walk}
  return (p,dt,speed)=>{walkDraw(p,0,1,dt,speed);return PZ}
 `)(AV);
 function foot(ai,PZ,s,j){
  const A=AV[ai],h=A.hd,b=16+s*4,a=PZ.a,r=PZ.b,z=Math.fround(a+PZ.f*pack)-a;
  const o=k=>(((ai>>3)*ROW+k)*W+(ai%8*TB+b)*2)*4,B=poseData,m=o(a),n=o(r),l=o(A.F),mix=(d,v=1)=>B[m+d]*(1-z)+v*B[n+d]*z;
  let sign=0;for(let i=0;i<4;i++)sign+=B[m+i]*B[n+i];sign=sign<0?-1:1;
  let u=mix(0,sign),v=mix(1,sign),k=mix(2,sign),a0=mix(3,sign),L=1/Math.sqrt(u*u+v*v+k*k+a0*a0);u*=L;v*=L;k*=L;a0*=L;
  const x=(j?h[b*3+3]:h[b*3]-.055*h[1]/.92)-B[l],y=-B[l+1],d=h[b*3+2+j*3]-B[l+2],tx=2*(v*d-k*y),ty=2*(k*x-u*d),tz=2*(u*y-v*x);
  return [mix(4)+x+a0*tx+v*tz-k*ty,mix(5)+.9+y+a0*ty+k*tx-u*tz,mix(6)+d+a0*tz+u*ty-v*tx];
 }

 const poseData=new Float32Array(TB_.length);
 for(let i=0;i<TB_.length;i++)poseData[i]=half[TB_[i]];
 // Far walkers filter adjacent quaternion rows in the vertex texture. Check the actual fitted,
 // half-precision values for every bone, including fingers where these are animated independently.
 let pairs=0,least=1;
 for(const [ai,A] of AV.entries())for(const {f0,n} of Object.values(A.cl)){
  const pitch=W*4;
  for(let f=1;f<n;f++){
   const start=(((ai>>3)*ROW+f0+f)*W+ai%8*TB*2)*4;
   for(let o=start;o<start+TB*8;o+=8){
    const p=o-pitch,q=poseData;
    least=Math.min(least,q[o]*q[p]+q[o+1]*q[p+1]+q[o+2]*q[p+2]+q[o+3]*q[p+3]);pairs++;
   }
  }
 }
 console.log(lite?'lite':'full',pairs,'adjacent rotations, smallest dot',least.toFixed(4));
 if(!base)assert(pairs>5e5&&least>0);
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

// Verify that the slope under a turning foot survives the fractional part of
// the instance attribute. The strap and shorts codes in its integer must survive too.
if(!base){
 const PST={},terrain=[0,0];
 const sst=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
 const hT=(x,n)=>x*terrain[0]+n*terrain[1];
 const soleGrade=Function('PST','hT','sst',
  crowd.slice(crowd.indexOf('function soleGrade('),crowd.indexOf('// The two sole landmarks'))+
  'return soleGrade')(PST,hT,sst);
 let worst=0;
 for(const [dx,dn] of [[-.0325,-.015],[.112,.074],[-.074,.088],[.009,.001]]){
  terrain[0]=dx;terrain[1]=dn;
  for(let yaw=-Math.PI;yaw<Math.PI;yaw+=.037){
   soleGrade({},0,0,0,yaw,81);
   for(const id of [1,17,42,95,99,127]){
    const code=Math.fround(id+PST.grade),bits=Math.round((code-id)*8192);
    assert.equal(Math.round(code),id);assert.ok(bits>0&&bits<4096);
    const gx=((bits>>6)-32)*.005,gz=((bits&63)-32)*.005;
    const c=Math.cos(yaw),s=Math.sin(yaw);
    const e=Math.hypot(gx-(c*dx+s*dn),gz-(s*dx-c*dn));
    worst=Math.max(worst,e)
   }
  }
 }
 assert.ok(worst<.00355);
 for(const p of [{sit:true},{act:true},{lw:3},{lane:0}]){
  soleGrade(p,0,0,0,.4,25);
  assert.equal(PST.grade+Math.abs(PST.gx)+Math.abs(PST.gn),0)
 }
 soleGrade({},0,1,0,.3,4);
 assert.equal(PST.grade,0);
 console.log('Largest height error at 50 cm in mm',Math.round(worst*5e4)/100)
}
