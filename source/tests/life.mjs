// Plays every small scene from beginning to end and reports script errors, feet that slide more than 3 cm, people inside one another and people inside solid things.
// node source/tests/life.mjs [scene ...]      needs playwright; PW=/path/that/has/node_modules/
// node source/tests/life.mjs --claim          after adding or changing a scene: writes the ground each one uses to source/src/17f_l0_ground.js (then rebuild), so that nobody is left standing on it
import {createRequire} from 'module';import {fileURLToPath} from 'url';import {writeFileSync} from 'fs';const {chromium}=createRequire(process.env.PW||'/path/to/node_modules_parent/')('playwright');
const b=await chromium.launch({args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist']}),p=await b.newPage({viewport:{width:320,height:200}});let bad=0;p.on('pageerror',e=>{console.log('PAGE ERROR',e.message);bad++});
await p.goto('file://'+fileURLToPath(new URL('../../index.html',import.meta.url))+'?shot');await p.waitForFunction(()=>window.READY,null,{timeout:60000});await p.evaluate(()=>APP.step(.01));
const all=await p.evaluate(()=>APP.life.scenes.map(s=>s.id)),args=process.argv.slice(2),claim=args.includes('--claim'),want=args.filter(a=>a[0]!=='-'),t0=Date.now();
// the conditions a scene is made for: on ordinary days, on match day, in rain
const set=id=>p.evaluate(id=>{const s=APP.life.scenes.find(s=>s.id===id);APP.set({match:!!s.match,wx:s.rain?'rain':'clear',tod:s.hour||15})},id);
if(claim){const o={};let n=0;for(const id of all){await set(id);o[id]=await p.evaluate(id=>{APP.life.bare=1;APP.life.bareMap();const r=APP.life.test(id);APP.life.bare=0;APP.life.bareMap();return r.ground},id);n+=o[id].length}
 writeFileSync(new URL('../src/17f_l0_ground.js',import.meta.url),'/* written by source/tests/life.mjs --claim: the ground each small scene uses, as walks over half-metre squares. The standing crowd is kept off it (17f_l3_director.js) */\nconst LGROUND='+JSON.stringify(o).replaceAll('","','",\n"')+';\n');console.log(all.length+' scenes, '+n+' characters of ground written');await b.close();process.exit(0)}
for(const id of all){if(want.length&&!want.includes(id))continue;await set(id);const r=await p.evaluate(id=>APP.life.test(id),id);const ok=!r.err.length&&!r.over.length&&!r.solid.length;if(!ok)bad++;console.log((ok?'ok  ':'BAD ')+id.padEnd(12),r.t.toFixed(0).padStart(4)+' s','slide '+(r.slide*100).toFixed(1)+' cm','into the ground '+r.sunk+' cm',ok?'':JSON.stringify({err:r.err,over:r.over,solid:r.solid}))}
console.log('standing people moved off the scenes\' ground: '+await p.evaluate(()=>APP.life.cleared));
console.log(all.length+' scenes, '+bad+' with problems, '+((Date.now()-t0)/1000).toFixed(0)+' s');await b.close();process.exit(bad?1:0);
