// Program reflection stays off the middle of the software draw path.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const source=readFileSync(new URL('../src/01b_early.js',import.meta.url),'utf8');
const code=source.slice(source.indexOf('PRE.layouts='),source.indexOf('// the last ones, shadows'));
let calls=[];
function program(i,ready=true){
 return {program:{},ready,isReady(){calls.push([i,'poll']);return this.ready},
  getUniforms(){calls.push([i,'uniform'])},getAttributes(){calls.push([i,'attribute'])}}
}
const programs=[program(0),program(1,false),program(2),program(3)];
programs[2].program=null;
const asked=new WeakSet([programs[3]]);
const context={renderer:{info:{programs}},SLO:{asked},PRE:{},SOFTWARE:false,Q:new Set()};
const prime=runInNewContext(code+'\nPRE.layouts',context);
prime();context.SOFTWARE=true;context.SLO.full=true;prime();
context.SLO.full=false;context.Q.add('lazyuniforms');prime();
assert.deepEqual(calls,[]);
context.Q.clear();prime();
assert.deepEqual(calls,[[0,'poll'],[0,'uniform'],[0,'attribute'],[1,'poll']]);
programs[1].ready=true;calls=[];prime();prime();
assert.deepEqual(calls,[[1,'poll'],[1,'uniform'],[1,'attribute']]);
assert.equal(asked.has(programs[2]),false);
console.log('Each live, linked program queried once, completed or deleted handles left alone.');
