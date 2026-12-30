// Exercise the generated game. The untransformed module lacks the pause
// between requesting a team and the very first line of its async build.
import assert from 'node:assert/strict';
import {copyFileSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';

const dir=mkdtempSync(join(tmpdir(),'wembley-bowl-'));
let staged;
try{
 const file='17d_a_bowl.js';
 copyFileSync(new URL('../src/'+file,import.meta.url),join(dir,file));
 staged=execFileSync(process.execPath,['--expose-internals',fileURLToPath(new URL('../stage.cjs',import.meta.url)),dir],
  {encoding:'utf8',env:{...process.env,TMPDIR:dir}});
}finally{rmSync(dir,{recursive:true,force:true})}
const body=staged.slice(staged.indexOf('const uFull='),staged.indexOf('/* runs always, teams or not */'));
assert.match(body,/await breathe\(/);
for(const how of ['desktop','early','phone','players','retry']){
 let builds=0,players=0,ready=0,look=0,files=0,first=true;
 const mobile=how==='phone'||how==='players',early=how==='early';
 const SLO={due:()=>true,on:early,tail:early,full:false,inner:[],
  part:async f=>f(),file:async()=>{files++;return !(how==='retry'&&first)},show:async()=>{},
  game:async()=>builds++,teams:async()=>players++};
 const jobs=[];
 const team=Function('SLO','mobile','breathe','window',`
  const SEAT={wait:3},LITE=mobile?1:0,match=true,wx='clear',BOWL={},toast=()=>{};
  let _s=42;
  ${body}
  return TEAM_
 `)(SLO,mobile,()=>new Promise(r=>jobs.push(r)),{READY:!early,RIDE:1});
 team.got=team.got3=true;
 team.wait=async()=>{};
 team.want=team.near=()=>true;
 team.out=()=>{ready++;team.st=2};
 team.look=()=>look++;
 if(how==='players')team.st=9;
 const tick=()=>team.tick(.04,true);
 const drain=async()=>{
  for(let n=0;n<100;n++){
   for(const f of jobs.splice(0))f();
   await new Promise(r=>setImmediate(r));
   if(!jobs.length)return
  }
  assert.fail('The build stalled')
 };
 for(let i=0;i<12;i++)tick();
 assert.equal(team.st,how==='players'?3:1,how);
 assert.equal(jobs.length,1,how);
 await drain();
 if(how==='retry'){
  assert.equal(team.st,0);
  assert.equal(builds,0);
  first=false;team.t=1;tick();await drain()
 }
 assert.equal(files,how==='players'?2:mobile?1:how==='retry'?6:3,how);
 assert.equal(ready,+!mobile);
 assert.equal(builds,+(how!=='players'));
 assert.equal(players,+(how==='players'));
 assert.equal(team.st,how==='players'?4:mobile?9:2);
 assert.equal(look,0)
}
console.log('Staged match builds reserve their turn before the first yield, including early seats, mobile and retry.');
