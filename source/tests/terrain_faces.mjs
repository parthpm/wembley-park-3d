// Compare all four terrain directions with eagerly computed bins.
// Mutating the source position after reset must not move the eye.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=file=>readFileSync(new URL(file,import.meta.url),'utf8');
const D=Function('window',read('../../data/data.js')+';return window.WEMBLEY')({});
await Function('D','return (async()=>{'+read('../src/00a_town.js')+'})()')(D);
const {streetPanels,groundSight}=Function(read('../src/01e_panels.js')+';return {streetPanels,groundSight}')();
const T=D.ter,has=new Uint8Array((T.nx-1)*(T.nz-1)).fill(1);
const ground=groundSight(T,T.th,has,16,130),slow=streetPanels([]),fast=streetPanels([]);
let ready=false,calls=0,samples=0,hits=0;
const all={get holeCount(){return ground.holeCount},bounds(...args){
 if(!ready){ready=true;ground.bounds(...args.slice(0,6))}
}};
const one={get holeCount(){return ground.holeCount},bounds(...args){
 calls++;ground.bounds(...args)
}};
const eye={x:-14,y:3,z:-596},initial={...eye};
for(let round=0;round<5;round++){
 if(round===2)ground.opening([[[-20,594],[-13,600],[-18,590]]]);
 Object.assign(eye,initial);ready=false;
 const detail=round===2?2:round+1;
 const before=calls;
 fast.reset(eye,one,detail);slow.reset(eye,all,detail);
 eye.x=1300;eye.z=-700;
 fast.hidden(250,0,-596,1,1,1,true);assert.equal(calls,before);
 for(const [dx,dz]of [[1,0],[0,1],[-1,0],[0,-1]]){
  for(let d=55;d<380;d+=5)for(let y=-33;y<15;y+=2){
   const p=[initial.x+dx*d,y,initial.z+dz*d,1,1,1];
   const answer=slow.hidden(...p);
   assert.equal(fast.hidden(...p),answer);samples++;if(answer)hits++
  }
 }
 assert.equal(calls,before+4)
}
assert(hits>100);
console.log(samples,'terrain queries matched,',hits,'hidden,',calls,'directional updates');
