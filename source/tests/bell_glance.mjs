// Stand still and ring in a crowd. Test slow updates as well as 60 Hz.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const code=readFileSync(new URL('../src/17a_crowd.js',import.meta.url),'utf8');
const a=code.indexOf('function bellGlance('),b=code.indexOf('function walkHeed(',a);
assert.ok(a>=0&&b>a);
const bk={bell:55.862};
const glance=Function('bk',code.slice(a,b)+';return bellGlance')(bk);
function trial(d2,step,lane=false,chat=0){
 const n=256,L=Array.from({length:n},(_,i)=>({
  ls:(i*.61803398875%1)*99,look:0,chat,bt:19,rs:.3,re:0,rd:.2
 }));
 let last=0,attack=0,release=0;
 for(let i=0;i<=Math.ceil(3.7/step);i++){
  const now=bk.bell+i*step;
  for(const p of L)glance(p,now,d2,lane);
  const count=L.filter(p=>p.look>now).length;
  if(now<bk.bell+.12)assert.equal(count,0);
  attack=Math.max(attack,count-last);release=Math.max(release,last-count);last=count
 }
 for(const p of L){
  assert.equal(p.bt,19);assert.equal(p.rs,.3);assert.equal(p.re,0);assert.equal(p.rd,.2)
 }
 assert.equal(last,0);
 return {count:L.filter(p=>p.look>0).length,attack,release,end:L.map(p=>p.look)}
}
const near=trial(9,.2),far=trial(144,.2),quiet=trial(9,.2,false,1);
assert.ok(near.count>far.count*2&&near.count>quiet.count&&quiet.count>far.count);
assert.ok(near.count<247&&near.attack<near.count/2&&near.release<near.count/3);
for(const d of [4,25,100,196]){
 for(const lane of [false,true]){
  const t=trial(d,.2,lane);
  assert.deepEqual(t.end,trial(d,1/60,lane).end);
  if(lane)assert.equal(t.count,256)
 }
}
const danger={ls:1.111,look:bk.bell+5};
glance(danger,bk.bell+.4,4,true);assert.equal(danger.look,bk.bell+5);
bk.bell+=3.6;assert.notDeepEqual(trial(144,.2).end.map(Boolean),far.end.map(Boolean));
console.log({near:near.count,far:far.count,chatting:quiet.count,mostStarting:near.attack,mostFinishing:near.release});
