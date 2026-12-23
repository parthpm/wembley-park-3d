import {createRequire} from 'module';import fs from 'fs';const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');const O=process.env.OUT;
const b=await chromium.launch({args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:640,height:360}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto((process.env.SITE?'file://'+process.env.SITE+'/':new URL('../../',import.meta.url).href)+'index.html?shot&keep');await p.waitForFunction(()=>window.READY,null,{timeout:40000});
await p.evaluate(()=>{for(let i=0;i<60;i++)APP.step(.05)});
const save=(n,s)=>fs.writeFileSync(`${O}/${n}`,Buffer.from(s,'base64'));
const meta=await p.evaluate(()=>APP.export());let i=0;for(const m of meta.meshes)for(const k of m.arr)save(`m${m.id}_${k}.bin`,await p.evaluate(([i,k])=>APP.exportArr(i,k),[m.id,k]));
for(const k of meta.maps)save(`${k}.png`,(await p.evaluate(k=>APP.exportMap(k),k)).split(',')[1]);
fs.writeFileSync(O+'/meta.json',JSON.stringify(meta));console.log(meta.meshes.length,'meshes',meta.walls.length,'walls',meta.maps.length,'maps',meta.people.length,'people');await b.close();
