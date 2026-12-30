// A real flyover has a crowd track. Resume, an early skip and a failed
// hall decode must not create either duplicate outputs or a silent ride.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=f=>readFileSync(new URL('../src/'+f+'.js',import.meta.url),'utf8');
const a=read('20a_sound'),b=read('21_loop');
const code=a.slice(a.indexOf('function streetOutput'),a.indexOf('async function audioBuild'));
assert.match(b,/SLO\.crowd\?\.end\(\);SN\.openStreet\?\.\(\)/);
for(const scene of ['no sound','full','offline','flight','skip','late','resume']){
 const crowd=scene==='no sound'?undefined:{gone:scene==='late'?1:0};
 const SN={off:scene==='offline'},SLO={full:scene==='full',crowd},window={};
 const device={destination:{}};
 let calls=0;
 const output={connect(d){assert.equal(device.destination,d);calls++}};
 const connect=Function('SLO','SN','window',code+';return streetOutput')(SLO,SN,window);
 connect(device,output);
 if(['flight','skip','resume'].includes(scene)){
  for(let i=0;i<180;i++)SN.openStreet();
  assert.equal(calls,0);
  if(scene==='resume')window.RIDE=12;else crowd.gone=1;
  for(let i=0;i<90;i++)SN.openStreet?.()
 }
 assert.equal(calls,1);
}
console.log('Only the hall mix during the flight. One connected street output after every transition.');
