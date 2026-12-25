/* The wide crossing of Fulton Road over Olympic Way on ordinary days, day, golden hour, night and rain side by side, five minutes each. It must hold that
     nobody on foot is inside a vehicle        (body-seconds)
     no vehicle stands on the crossing long    (seconds, all of them together)
     the queue clears again and again          (the longest time with somebody waiting)
     cars get over, and so do people
   Chance has a part in it, so a run differs a little from the next.
   node source/tests/crossing.mjs [folder] [minutes]       needs playwright; PW=/path/that/has/node_modules/ */
import{createRequire}from'module';import{fileURLToPath}from'url';import path from'path';const{chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
const here=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..'),dir=path.resolve(process.argv[2]||here),MIN=+(process.argv[3]||5);setTimeout(()=>{console.log('TIMEOUT');process.exit(1)},170e3);
const b=await chromium.launch({args:['--mute-audio','--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist']});let bad=0;
await Promise.all([['day',16,'clear'],['golden',18.2,'clear'],['night',22,'clear'],['rain',17,'rain']].map(async([name,tod,wx])=>{const p=await b.newPage({viewport:{width:240,height:140}});p.on('pageerror',e=>{bad++;console.log('PAGE ERROR',e.message.slice(0,200))});await p.goto('file://'+dir+'/index.html?shot');await p.waitForFunction(()=>window.READY,null,{timeout:90000});
 const r=await p.evaluate(([tod,wx,MIN])=>{window.requestAnimationFrame=()=>0;APP.set({match:false,wx,tod});APP.step(.01);const G=APP.lab(),X=-15.4,N=535.4,dt=1/30;/* somebody has to have ridden: until then all is as in the opening film */APP.setMode('ride');APP.ride(-815,1150,0,3);APP.step(dt);APP.setMode('orbit');APP.cam([-6,APP.hP(X,N)+4,522],[-15,1,536]);for(let i=0;i<900;i++)APP.step(dt);
  const S={inside:0,on:0,queue:0,cars:0,people:0,stood:0};let run=0;const at=new Map(),st=new Map(),side=new Map();
  for(let f=0;f<MIN*1800;f++){APP.step(dt);const P=APP.people.filter(q=>q.vis&&!q.act&&!q.hid&&Math.abs(q.gx-X)<45&&Math.abs(q.gn-N)<20),V=G.VT.filter(c=>Math.abs(c.x-X)<75&&Math.abs(-c.z-N)<8);let q=0;
   for(const c of V){const u=Math.cos(c.a),w=Math.sin(c.a),x=c.x-X;for(const o of P){const dx=o.gx-c.x,dn=o.gn+c.z;if(Math.abs(dx*u+dn*w)<c.len/2-.08&&Math.abs(-dx*w+dn*u)<(c.mod.w||.95)-.08&&Math.abs(o.gy-c.y)<2)S.inside+=dt}
    const s=x>13?1:x<-13?-1:0;if(s){if(at.get(c)===-s)S.cars++;at.set(c,s)}const t=c.v<.15?(st.get(c)||0)+dt:0;st.set(c,t);S.stood=Math.max(S.stood,t);if(t>1)q++;if(t&&Math.abs(x)<7+c.len/2)S.on+=dt}
   run=q?run+dt:0;S.queue=Math.max(S.queue,run);for(const o of P){const z=o.gn>N+4?1:o.gn<N-4?-1:0;if(z){if(side.get(o)===-z)S.people++;side.set(o,z)}}}return S},[tod,wx,MIN]);
 const ok=r.inside<1&&r.on<15*MIN&&r.queue<240&&r.cars>=MIN&&r.people>15*MIN;if(!ok)bad++;console.log((ok?'ok  ':'BAD ')+name.padEnd(7)+`inside a vehicle ${r.inside.toFixed(1)} s | stood on the crossing ${r.on.toFixed(0)} s | longest one stood ${r.stood.toFixed(0)} s, longest with somebody waiting ${r.queue.toFixed(0)} s | over: ${r.cars} vehicles, ${r.people} people`)}));
await b.close();console.log(bad?bad+' BAD':'all good');process.exit(bad?1:0);
