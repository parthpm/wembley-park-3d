// Offline rendering with a moving listener and 14 independent street emitters.
// Exercise both the desktop binaural model and the phone panner. Compare the
// two ear levels in 20 ms windows: phase varies as the sound moves.
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
const js=readFileSync(new URL('../src/20a_sound.js',import.meta.url),'utf8');
const pose=js.slice(js.indexOf('function soundPose('),js.indexOf('async function audioBuild'));
assert.ok(pose.includes('automationRate'));
const browser=await chromium.launch({executablePath:process.env.BROWSER||undefined,
 args:['--mute-audio','--autoplay-policy=no-user-gesture-required']});
try{
 const p=await browser.newPage();
 const result=await p.evaluate(async pose=>{
  const rate=48000, duration=3, frames=rate*duration;
  async function one(model,block,voices=14){
   const start=performance.now(),ac=new OfflineAudioContext(2,frames,rate),L=ac.listener;
   const spatial=new Function('Q',pose+'\nreturn soundPose')(new URLSearchParams(block?'':'samplepose'));
   spatial(L,true);
   const src=ac.createBuffer(1,rate,rate),a=src.getChannelData(0);
   let u=314159;
   for(let j=0;j<rate;j++){u=(u*16807)%2147483647;a[j]=(u/2147483647-.5)*.15}
   const sources=[];
   for(let i=0;i<voices;i++){
    const p=ac.createPanner();p.panningModel=model;
    spatial(p);p.distanceModel='inverse';p.refDistance=4.4;p.rolloffFactor=1.25;p.maxDistance=2000;
    p.connect(ac.destination);
    const s=ac.createBufferSource();s.buffer=src;s.loop=true;
    s.playbackRate.value=1+i*.01;s.connect(p);s.start(0,i/20);sources.push(p)
   }
   const pos=p=>[p.positionX,p.positionY,p.positionZ];
   function move(params,t,values){
    params.forEach((p,i)=>{
     const v=values[i];
     if(v===p.prev)return;
     p.prev=v;
     if(t===0)p.setValueAtTime(v,t);
     else p.setTargetAtTime(v,t,.03)
    })
   }
   for(let f=0;f<duration*30;f++){
    const t=f/30,heading=.8*Math.sin(2.6*t);
    move(pos(L),t,[-14+.6*Math.sin(t*2),1.4,-550+5*t]);
    move([L.forwardX,L.forwardY,L.forwardZ],t,[Math.sin(heading),-.13,Math.cos(heading)]);
    sources.forEach((p,i)=>{
     const v=i*Math.PI*2/voices,r=i>5?18:6;
     move(pos(p),t,[-14+r*Math.sin(v)+t*i*.18,1,-550+r*Math.cos(v)+t*(i<4?5:.35)])
    })
   }
   const before=performance.now();
   let timer;
   const fail=new Promise((_,reject)=>{
    timer=setTimeout(()=>reject(Error('No rendering from '+model+' ('+voices+' sources)')),8000)
   });
   const buf=await Promise.race([ac.startRendering(),fail]),ms=performance.now()-before;
   clearTimeout(timer);
   let energy=0,peak=0;const levels=[];
   for(let ch=0;ch<2;ch++){
    let level=0;
    const samples=buf.getChannelData(ch);
    for(let j=0;j<frames;j++){
     const v=samples[j];
     if(!Number.isFinite(v))throw Error('Non-finite sample');
     peak=Math.max(peak,Math.abs(v));energy+=v*v;level+=v*v;
     if(j%960===959){levels.push(Math.sqrt(level/960));level=0}
    }
   }
   return {ms,prepare:before-start,energy,peak,levels,rate:L.positionX.automationRate}
  }
  const out=[];
  for(const model of ['HRTF','equalpower']){
   await one(model,false,1);
   const a=await one(model,false),b=await one(model,true),c=await one(model,true),d=await one(model,false);
   const diff=a.levels.reduce((s,v,i)=>s+(v-b.levels[i])**2,0);
   out.push({model,rates:[a.rate,b.rate],referenceMs:[a.ms,d.ms],blockMs:[b.ms,c.ms],peak:b.peak,
    db:10*Math.log10(b.energy/a.energy),envelopeError:Math.sqrt(diff*960/a.energy)})
  }
  return out
 },pose);
 console.log(JSON.stringify(result));
 for(const r of result){
  assert.ok(r.peak>0&&r.peak<1);
  assert.ok(Math.abs(r.db)<.15);
  assert.ok(r.envelopeError<.06)
 }
 // A fixed noise source isolates changes in the filter coefficients.
 // Approach a bus, then ride past it. Compare every sample, including
 // the rapid changes, at both common output rates.
 for(const rate of [44100,48000]){
  const row=await p.evaluate(async({pose,rate})=>{
   const one=async block=>{
    const filter=Function('Q',pose+'\nreturn bedFilter')(new URLSearchParams(block?'':'samplefilters'));
    const c=new OfflineAudioContext(1,rate*2,rate),a=c.createBuffer(1,c.length,rate);
    const wave=a.getChannelData(0);
    let seed=123451;
    for(let i=0;i<wave.length;i++)wave[i]=((seed=seed*16807%2147483647)/2147483647-.5)*.1;
    let rateUsed;
    for(let i=0;i<12;i++){
     const s=c.createBufferSource(),w=filter(c.createBiquadFilter());
     s.buffer=a;w.type=['lowpass','lowpass','highpass','bandpass'][i%4];
     w.Q.value=.4;rateUsed=w.frequency.automationRate;w.frequency.value=800;
     for(let t=.01;t<2;t+=.017)
      w.frequency.setTargetAtTime(600+1550*Math.abs(Math.sin(i/7+t*1.5)),t,.1);
     s.connect(w);w.connect(c.destination);s.start(i*.012)
    }
    let begin=performance.now();
    const data=(await c.startRendering()).getChannelData(0);
    return {data,ms:performance.now()-begin,rateUsed}
   };
   const a=await one(false),b=await one(true);
   let energy=0,error=0,peak=0;
   for(let i=0;i<a.data.length;i++){
    const v=a.data[i],d=v-b.data[i];
    energy+=v*v;error+=d*d;peak=Math.max(peak,Math.abs(d))
   }
   return {rate,control:b.rateUsed,relative:Math.sqrt(error/energy),peak,
    referenceMs:a.ms,blockMs:b.ms}
  },{pose,rate});
  console.log(row);assert(row.relative<.006&&row.peak<.01)
 }
}finally{await browser.close()}
