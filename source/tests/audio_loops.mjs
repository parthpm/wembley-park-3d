// Verify the existing equal-power overlaps including asymmetrical padding.
// The source is deterministic test noise, not an audio asset.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const text=readFileSync(new URL('../src/20a_sound.js',import.meta.url),'utf8');
const section=text.slice(text.indexOf('function trimBuf'),text.indexOf('function audioSynth'));
const {loopBuf,trimBuf}=Function(section+';return {loopBuf,trimBuf}')();
let count=0,bytes=0,samples=0;
const ac={createBuffer(ch,length,sampleRate){
 assert.equal(ch,1);count++;bytes+=length*4;
 const data=new Float32Array(length);
 return {length,sampleRate,getChannelData:()=>data,copyToChannel:a=>data.set(a)}
}};
for(const sampleRate of [22050,44100,48000]){
 for(const extra of [-18,0,1,19,1450]){
  const seconds=1.7,xf=.215,b=ac.createBuffer(1,Math.round(sampleRate*seconds)+extra,sampleRate);
  const data=b.getChannelData(0);
  for(let i=0;i<data.length;i++)data[i]=(i*113%131-65)/67;
  const d=trimBuf(ac,b,seconds).getChannelData(0);
  const X=Math.round(xf*sampleRate),N=d.length-X,ref=d.slice(0,N);
  for(let i=0;i<X;i++)ref[i]=d[i]*Math.sin(i/X*Math.PI/2)+d[N+i]*Math.cos(i/X*Math.PI/2);
  const before=count;
  const out=loopBuf(ac,b,xf,seconds).getChannelData(0);
  assert.equal(count,before+1);assert.deepEqual(out,ref);samples+=N;
 }
}
console.log(samples,'samples identical, one allocation per loop.');
