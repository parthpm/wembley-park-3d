// The bronze before the stadium comes while one rides: plain forms from the start, his own shapes with the relief within reach, the finest close by and not on phones; and if its file is spoilt, the ride goes on without it.
// node source/tests/statue.mjs [phone|computer|spoilt ...]      needs playwright; PW=/path/that/has/node_modules/
import{createRequire}from'module';import{fileURLToPath}from'url';import path from'path';const{chromium}=createRequire(process.env.PW||import.meta.url)('playwright');setTimeout(()=>{console.log('TIMEOUT');process.exit(1)},110000);
const D=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..'),L=process.argv.length>2?process.argv.slice(2):['computer','phone','spoilt'];let bad=0;const ok=(n,x,q)=>{if(!x)bad++;console.log(x?'ok  ':'BAD ',n,x?'':JSON.stringify(q))};
const b=await chromium.launch({args:['--mute-audio','--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist']});
for(const n of L){const p=await(await b.newContext(n==='phone'?{viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true}:{viewport:{width:1280,height:720}})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));if(n==='spoilt')await p.route(/statue\.js/,r=>r.fulfill({contentType:'text/javascript',body:'window.WSTATUE={mid:{z:[[1],"x"]}}'}));
 await p.goto('file://'+D+'/index.html');await p.waitForFunction(()=>window.RIDE&&window.READY,null,{timeout:70000});
 const see=()=>p.evaluate(()=>{const o=[];APP.x.scene.traverse(l=>{if(l.isLOD&&Math.hypot(l.position.x+4,l.position.z+171)<.01)o.push(l.levels.map(e=>[e.distance,e.object.geometry?(e.object.geometry.index||e.object.geometry.attributes.position).count/3:0]))});return o});
 const a=await see();ok(n+': he stands there from the start',a.length===1&&a[0].length===1&&a[0][0][1]>100&&a[0][0][1]<700,a);
 await p.evaluate(()=>APP.ride(-1,196,-Math.PI/2,0));const want=n==='phone'?3:4,t=Date.now();let s=[];while(Date.now()-t<(n==='spoilt'?6000:25000)){s=await see();if(n!=='spoilt'&&s[0].length>=want&&s.length>1)break;await p.waitForTimeout(300)}
 if(n==='spoilt')ok(n+': the ride goes on, he keeps the plain forms',s.length===1&&s[0].length===1&&await p.evaluate(()=>!!window.RIDE),s);
 else{ok(n+': '+want+' shapes and the relief',s[0].length===want&&s.length===2,s);const near=s[0][0][1]+s[1]?.[0][1];console.log('     triangles from close by',near,'arrived after',Date.now()-t,'ms');ok(n+': no more triangles than allowed',near<=(n==='phone'?7000:12000),near)}
 ok(n+': no errors',!er.length,er);await p.context().close()}
await b.close();process.exit(bad?1:0);
