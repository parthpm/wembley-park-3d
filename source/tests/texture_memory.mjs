// Exercise the selector used by the production texture queue. Memory
// estimates can be withheld, rounded or unavailable in some browsers.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const js=readFileSync(new URL('../src/01f_squeeze.js',import.meta.url),'utf8');
const decide=Function('Q','SOFTWARE','mobile','navigator','SLO',
 js.slice(js.indexOf('function skipCompression()'),js.indexOf('const SQUEEZE='))+
 'return skipCompression()');
const ok=(nav,soft,touch,expect,query='',full=false)=>{
 assert.equal(decide(new URLSearchParams(query),soft,touch,nav,{full}),expect)
};
for(const deviceMemory of [undefined,0,.25,.5,1,2,4,6,8,16,32]){
 for(const phone of [true,false])for(const software of [true,false]){
  const n={deviceMemory};
  ok(n,software,phone,software&&!phone&&deviceMemory>=8);
  ok(n,software,phone,false,'sq',true);
  ok(n,software,phone,true,'nosq');
  ok(n,software,phone,true,'',true);
 }
}
ok({get deviceMemory(){throw Error('withheld')}},true,false,false);
ok({},true,false,false);
console.log('Texture selection checked on desktop, phone, hardware and software, including missing memory and diagnostic overrides.');
