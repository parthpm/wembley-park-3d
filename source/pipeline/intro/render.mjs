/* render.mjs <wide|tall> <shot> <WxH> <fps> <from frame> <to frame> <draws per frame> <folder>
   Frames from..to-1 at full quality. The world always runs from the first frame on, so pieces made apart fit together; the last frame falls on the moment the page's own first picture shows. */
import {open,SHAPE} from './rig.mjs';import {SHOTS} from './shots.mjs';import fs from 'fs';
const[,,sh,shot,size,fps_,a_,b_,sub_,dir]=process.argv,fps=+fps_,a=+a_,t0=Date.now(),lim=setTimeout(()=>{console.log('TIMEOUT at',i);process.exit(1)},+(process.env.LIMIT||150)*1000);let i=0;const ONLY=process.env.ONLY?.split(',').map(Number);
fs.mkdirSync(dir,{recursive:true});const {b,p}=await open(process.env.SRC,{css:SHAPE[sh].css,out:size.split('x').map(Number)});
const N=await p.evaluate(async([K,f,sm,runs])=>{const C=PATH(K,LIVE),X=APP.x;window.NR=[];if(sm){X.sun.shadow.mapSize.setScalar(sm);X.sun.shadow.map?.dispose();X.sun.shadow.map=null}await RIG.start(C,runs);return Math.round(C.end*f)},[SHOTS[shot][sh],fps,+(process.env.SHADOW||6144),+(process.env.RUNS||3)]);
const to=Math.min(+b_,N+1),st=Math.round(60/fps);
for(;i<to;i++){const d=await p.evaluate(async([i,f,st,sub,want,op])=>{RIG.now=C(i/f);if(i)for(let j=0;j<st;j++)APP.step(1/60);
  if(!want){APP.render();return null}/* how long the shutter is open, as a share of the time between two frames, centred on the frame */RIG.frame(Array.from({length:sub},(_,j)=>C(Math.max(0,Math.min(C.end,(i+((j+.5)/sub-.5)*op)/f)))));NR.push([i,...RIG.near()]);return RIG.png()},[i,fps,st,+sub_,ONLY?ONLY.includes(i):i>=a,+(process.env.OPEN||.9)]);
 if(d)fs.writeFileSync(`${dir}/${String(i).padStart(4,'0')}.png`,Buffer.from(d,'base64'))}
const nr=await p.evaluate(()=>NR);fs.writeFileSync(`${dir}/near_${a}.json`,JSON.stringify(nr));console.log(sh,shot,'frames',a,'to',to-1,'of',N+1,((Date.now()-t0)/1000|0)+' s','T',await p.evaluate(()=>[APP.dbg().T,LIVE.T]),'people off by',JSON.stringify(await p.evaluate(()=>{const o=PEOPLE.off();return[o.length,o[o.length>>1],o[o.length*.9|0],o.at(-1)]})),'nearest',JSON.stringify(nr.sort((x,y)=>x[1]-y[1]).slice(0,4)));
await b.close();process.exit(0)
