// A weak phone may never contribute a frame to the old history.
// Replay the actual decision path, including the simulation's 100 ms cap.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const js=name=>readFileSync(new URL('../src/'+name+'.js',import.meta.url),'utf8');
const code=js('20z_governor'),loop=js('21_loop');
assert.ok(loop.includes('PHONE?!GOV.accept(raw0,ZONE.busy):raw0>.25'));
assert.ok(loop.includes('GOV.look(raw,now,ZONE.busy)'));
const make=Function('q',`
 const LITE=1,Q=new URLSearchParams(q),CUT={},clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
 const SLO={calm:()=>true,rested:()=>true},APP={ms:[2,2]},TUNE={fixed:false},window={READY:true},document={hidden:false};
 const HAND={covered:()=>HAND.cover};
 const calls=[],setPx=x=>calls.push(x),pxMax=()=>GOV.px(),localStorage={setItem:()=>{}};
 ${js('00a_phone')}
 ${code.slice(0,code.indexOf('if(GOV.on){for(const k'))}
 GOV.mark=()=>{if(GOV.k++%20===0){GOV.card=6;GOV.C.push(6)}};
 let now=0,used=0;
 const step=(dt,busy=false)=>{
  now+=dt*1000;
  if(GOV.accept(dt,busy)){used++;GOV.look(Math.min(.1,dt),now,busy)}
 };
 const run=(dt,n,busy)=>{for(let i=0;i<n;i++)step(dt,busy)};
 return {GOV,PHONE,run,step,calls,used:()=>used,CUT,window,document,HAND,TUNE};
`);
for(const dt of [.251,.50,1.40,3]){
 const g=make('');
 g.run(dt,3);assert.equal(g.used(),0);
 g.run(dt,36);assert.ok(g.GOV.lv>=2);assert.ok(g.calls[0]<g.PHONE.px);
 assert.ok(g.calls.every(n=>n>=g.PHONE.pxLow));assert.ok(g.CUT.far>1);
 g.run(1/60,12000);
 assert.equal(g.GOV.lv,0,'restore on a fast, still phone');
}
for(const end of ['idle','hidden','busy','covered','initial','fixed','specified']){
 const g=make(end==='specified'?'px=123456':'');
 g.GOV.idle=end==='idle';g.document.hidden=end==='hidden';g.HAND.cover=end==='covered';
 g.window.READY=end!=='initial';g.TUNE.fixed=end==='fixed';
 g.run(.6,90,end==='busy');assert.equal(g.used(),0);assert.equal(g.calls.length,0);
}
const g=make('');
for(let i=0;i<80;i++){g.run(.8,3);g.run(.016,10)}
assert.equal(g.used(),800);assert.equal(g.calls.length,0);
console.log('4 sustained stalls, recovery and 7 bypasses OK');
