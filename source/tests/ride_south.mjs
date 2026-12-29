// node source/tests/ride_south.mjs [game|road|pair]
// Or import rideSouth and pass a disposable, ready Playwright ?shot page.
// The returned speed changes include real contacts. This is a stepped ride,
// so elapsed seconds are simulated travel time and say nothing about FPS.
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';

export async function rideSouth(page,{seconds=90,trace=false,onStart,onBatch}={}){
 const start=await page.evaluate(()=>{
  const a=APP,b=a.bk;
  for(const key in a.keys)a.keys[key]=0;
  a.set({match:true,tod:14.2,wx:'clear'});
  a.ride(-13.2,596,-Math.PI/2+.02,0);
  b.view=0;
  for(let i=0;i<20;i++)a.step(.03);
  return {time:a.dbg().T,x:b.x,n:b.n,assist:b.roadAssist?'road':'game',people:a.people.length}
 });
 const r={start,frames:0,seconds:0,metres:0,peakSpeed:0,peakWatts:0,maxBrake:0,maxBrakeAt:null,
          hits:0,lowFrames:0,hardFrames:0,brakeFrames:0,aidFrames:0,clearance:Infinity,events:[]};
 if(trace)r.samples=[];
 if(onStart)await onStart(start);
 await page.keyboard.down('w');
 try{
  while(r.frames<30*seconds){
   const n=Math.min(120,Math.round(seconds*30-r.frames));
   if(n<=0)break;
   const leg=await page.evaluate(({n,offset,trace})=>{
    const a=APP,b=a.bk;
    let metres=0,maxBrake=-Infinity,maxBrakeAt=null,peakSpeed=0,peakWatts=0;
    let hits=0,lowFrames=0,hardFrames=0,brakeFrames=0,aidFrames=0,clearance=Infinity;
    const events=[],samples=[];
    let frames=0;
    for(let j=0;j<n;j++){
     const x=b.x,y=b.n,s=b.v,h=b.hn||0;
     a.step(1/30);frames++;
     const t=(offset+frames)/30,loss=(s-b.v)*30,hit=(b.hn||0)-h;
     if(!Number.isFinite(b.x+b.y+b.n+b.a+b.v+b.lean+b.steer+loss))throw Error('Non-finite ride at '+t+' s');
     metres+=Math.hypot(b.x-x,b.n-y);
     peakSpeed=Math.max(peakSpeed,b.v);
     peakWatts=Math.max(peakWatts,b.pow||0);
     const c=a.x.cam.position;
     clearance=Math.min(clearance,c.y-a.groundAt(c.x,-c.z,c.y-.55));
     if(b.v<.5&&t>1.5)lowFrames++;
     if(b.brk>.1)brakeFrames++;
     if(b.brakeAid>.05)aidFrames++;
     if(loss>9)hardFrames++;
     hits+=hit;
     if(loss>maxBrake||loss>9||hit){
      const e={t,x:b.x,n:b.n,speed:b.v,before:s,loss,hit,pressure:b.brk,aid:b.brakeAid||0,steer:b.steer};
      if(loss>maxBrake){maxBrake=loss;maxBrakeAt=e}
      if((loss>9||hit)&&events.length<12)events.push(e)
     }
     if(trace&&((offset+frames)%3===0||loss>9))samples.push([t,b.x,b.n,b.y,b.v,b.a,b.lean,b.steer,-loss,b.brakeAid||0,b.guard||0,b.ah,b.brk,b.pow,b.hn||0]);
     if(window.WATCH?.gate||b.n<260||a.dbg().mode!=='ride')break
    }
    return {frames,metres,maxBrake,maxBrakeAt,peakSpeed,peakWatts,hits,lowFrames,hardFrames,brakeFrames,aidFrames,clearance,
     events,samples,gate:!!window.WATCH?.gate,mode:a.dbg().mode,nan:window.NANS,end:[b.x,b.n,b.y,b.a,b.v,b.lean,b.hn||0]}
   },{n,offset:r.frames,trace});
   for(const k of ['frames','metres','hits','lowFrames','hardFrames','brakeFrames','aidFrames'])r[k]+=leg[k];
   for(const k of ['peakSpeed','peakWatts'])r[k]=Math.max(r[k],leg[k]);
   for(const k of ['gate','mode','nan','end'])r[k]=leg[k];
   if(leg.maxBrake>r.maxBrake){r.maxBrake=leg.maxBrake;r.maxBrakeAt=leg.maxBrakeAt}
   r.clearance=Math.min(r.clearance,leg.clearance);
   r.seconds=r.frames/30;
   if(r.events.length<32)r.events.push(...leg.events);
   if(trace)r.samples.push(...leg.samples);
   if(onBatch)await onBatch(r);
   if(r.gate||r.end[1]<260||r.mode!=='ride')break
  }
 }finally{await page.keyboard.up('w')}
 return r
}

// The camera determines which groups of supporters have been active.
// Revisit the same places before the first ride, then switch the assist
// with B without reloading. Keep the match clock running across both.
export async function ridePair(page){
 const views=[
 // label, x, n, local eye height, clockwise bearing from grid north, tilt up, vertical fov, weather, day time, match
 ['fulton',-17.10,546.95,1.63,178.00,10.70,32.86,'cloud',14.2,1],
 ['fultonClear',-17.10,546.95,1.63,178.00,10.70,32.86,'clear',14.2,1],
 ['box',-14.0,511.72,1.59,230,9.95,37,'clear',14.2,1],
 ['boxWide',-6.6,501.6,1.65,247,8,49,'clear',14.2,1],
 ['market',-33.2,314.8,1.63,271.5,6.1,29.4,'clear',14.2,1],
 ['civic',-77.4,341.25,1.63,268.5,.7,24,'clear',14.2,1],
 ['bread',-26.8,391.2,1.62,312,7.3,32,'clear',14.2,1],
 ['steps',-5.84,292,1.65,180,22,62,'clear',14.2,1],
 ['face',-4.8,265.4,1.58,168,3,46,'clear',14.2,1],
 ['arena',-144.68,205.14,1.65,323,10.1,56.8,'clear',15.6,0],
 ['greggs',-208.7,106.9,1.57,117,7.3,49,'clear',15.6,0],
 ['ldo',-380.5,97,1.61,81.05,10.3,68.66,'clear',15.6,0],
 ['passage',-341,31.9,1.65,88.2,5.4,57,'clear',15.6,0,14.1],
 ['inmall',-311.5,32.8,1.63,88.2,4.7,57,'clear',15.6,0,14.1],
 ['station',-31,757,1.66,358,21,57,'clear',15.6,0],
 ['night',-5.84,292,1.65,180,22,62,'clear',22.6,0],
 ['nightmatch',-5.84,292,1.65,180,22,62,'clear',22.6,1],
 ['rain',-9,505,1.65,224,6,47,'rain',21.5,0],
];
 await page.evaluate(views=>{
  const a=APP,c=a.x.cam;
  for(const [id,x,n,h,heading,tilt,fov,wx,tod,match,floor] of views){
   a.setMode('orbit');
   if(a.dbg().wx!==wx||a.dbg().tod!==tod||a.dbg().match!==!!match)a.set({wx,tod,match:!!match});
   const rad=Math.PI/180,ground=floor??a.hP(x,n),y=ground+h,q=[x,y,n],to=[x+30*Math.sin(heading*rad),y+30*Math.tan(tilt*rad),n+30*Math.cos(heading*rad)];
   a.cam(q,to);
   for(let i=0;i<10;i++){
    c.fov=fov;c.updateProjectionMatrix();c.updateMatrixWorld();
    a.step(i<6?1/30:i<9?.001:.00001)
   }
  }
 },views);
 const game=await rideSouth(page);
 await page.keyboard.press('b');
 const road=await rideSouth(page);
 return {game,road}
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const which=process.argv[2]||'road';
 if(!['game','road','pair'].includes(which))throw Error('Choose game, road or pair');
 const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
 const b=await chromium.launch({args:['--mute-audio']});
 try{
  const c=await b.newContext({viewport:{width:960,height:720},deviceScaleFactor:1});
  const p=await c.newPage();
  p.on('pageerror',e=>console.error(e.message));
  const url=process.env.SITE?pathToFileURL(process.env.SITE+'/index.html'):new URL('../../index.html',import.meta.url);
  const timeout=+(process.env.TIMEOUT||300000);
  url.search='?shot&keep&eco&nofloor&assist='+(which==='pair'?'game':which);
  await p.goto(url.href,{waitUntil:'commit',timeout});
  await p.waitForFunction(()=>window.READY||window.STOPPED,null,{timeout,polling:500});
  if(await p.evaluate(()=>!!window.STOPPED))throw Error('Loading stopped');
  const results=which==='pair'?await ridePair(p):{[which]:await rideSouth(p)};
  console.log(JSON.stringify(results,null,2));
  for(const [assist,r] of Object.entries(results)){
   if(r.nan||r.start.assist!==assist||!r.gate)throw Error('Did not reach the gate in '+assist)
  }
 }finally{await b.close()}
}
