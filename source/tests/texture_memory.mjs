// Exercise the selector used by the production texture queue. Memory
// estimates can be withheld, rounded or unavailable in some browsers.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const js=readFileSync(new URL('../src/01f_squeeze.js',import.meta.url),'utf8');
const decide=Function('Q','SOFTWARE','LITE','FAILS','navigator','SLO',
 js.slice(js.indexOf('function skipCompression()'),js.indexOf('const SQUEEZE='))+
 'return skipCompression()');
const ok=(nav,soft,level,expect,query='',full=false,failures=0)=>{
 assert.equal(decide(new URLSearchParams(query),soft,+level,failures,nav,{full}),expect)
};
for(const deviceMemory of [undefined,0,.25,.5,1,2,4,6,8,16,32]){
 for(const phone of [0,1,2])for(const software of [true,false]){
  const n={deviceMemory};
  ok(n,software,phone,software&&phone<2&&deviceMemory>=8);
  ok(n,software,phone,false,'',false,1);
  ok(n,software,phone,false,'',false,2);
  ok(n,software,phone,false,'sq',true);
  ok(n,software,phone,true,'nosq');
  ok(n,software,phone,true,'',true);
 }
}
ok({get deviceMemory(){throw Error('withheld')}},true,false,false);
ok({},true,false,false);
console.log('Texture selection checked on desktop, phone, hardware and software, including graphics loss, missing memory and diagnostic overrides.');
