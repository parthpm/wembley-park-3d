// Check the substitutions, first-half stoppage time and the last header
// both when arriving mid-match and when seeking backwards from full time.
// https://www.espn.com/soccer/commentary/_/gameId/401867655
// https://www.bbc.co.uk/sport/football/live/clypx2em7drt
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const code=['../src/17d_match_sim.js','../../data/final.js'].map(f=>readFileSync(new URL(f,import.meta.url),'utf8')).join('\n');
const FB=Function('const window={};'+code+';window.WFINAL(FB);return FB')(),h=FB.real;
FB.seed(331);
const rows=t=>FB.S.P.slice(t*11,t*11+11).map(p=>p.num);
const first=[[1,29,6,21,27,24,25,3,10,8,20],[1,27,45,15,33,16,20,42,7,11,9]];
const changes=[[2700,1,7,10],[3874,1,16,8],[4421,0,3,7],[4926,0,24,9],[5103,0,20,49]];
const seek=time=>{
 h.seek(time);for(let t=0;t<2;t++){
  const expected=first[t].slice();
  for(const [at,team,off,on] of changes)
   if(team===t&&time>=3660&&(at===2700||time>at+960))expected[expected.indexOf(off)]=on;
  assert.deepEqual(rows(t),expected,'lineup '+t+' at '+time+' s since kick-off');
 }
};
for(const t of [0,2660,2775,2848,2870,2910,3100,3659,3660,...changes.slice(1).flatMap(([s])=>[s+959,s+961]),6655,6720,5050,2790,0]){
 seek(t);
 if(t>2700&&t<2880){
  assert.equal(FB.S.half,1);assert.equal(h.add(),180);
  assert.notEqual(FB.S.phase,'ht');
  assert.equal(h.MOM[h.m].at,2780,'first moment of second half is still pending')
 }
 if(t>2880&&t<3660)assert.equal(FB.S.phase,'ht');
 if(t>3660)assert.equal(h.add(),300);
}
assert.deepEqual(h.SUB.map(s=>[s.at,s.t,s.off,s.on]),changes.slice(1));
assert(h.MOM.every((m,i,a)=>!i||a[i-1].at<=m.at));
const header=h.MOM.find(m=>m.at>=5400&&m.at<5460);
assert(header&&header.t===0&&header.e==='over');
assert.deepEqual(header.c.slice(-2).map(c=>c[0]),[27,9]);
assert.equal(header.c.at(-1)[3],1);
assert(h.MOM.some(m=>m.foul===25&&m.at>=5460&&m.at<5520));
console.log('Both team sheets, five changes, 3 and 5 added minutes, 90+1 header and late card verified.');
