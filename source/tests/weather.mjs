// node source/tests/weather.mjs
// London civil time, UK summer time, delayed fetches and scene overrides.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const source=f=>readFileSync(new URL('../src/'+f,import.meta.url),'utf8');
const winter=Date.parse('2026-12-21T12:02Z'),summer=Date.parse('2026-06-21T12:02Z');
let now=winter,id=0,requests=0,response,wait,online=true;
const timers=new Map(),labels={},title={},span={},moves=[],notices=[];
const context={mode:'ride',rad:a=>a*Math.PI/180,clamp:(n,a,b)=>Math.min(b,Math.max(n,a)),
 console,window:{RIDE:1},document:{hidden:false,addEventListener(k,f){this[k]=f}},AbortController,Date:class extends Date{static now(){return now}},
 Q:new URLSearchParams(),LIGHT:{},tod:14.2,wx:'clear',match:true,
 $:s=>s==='#liveSky'?title:labels,
 clearTimeout:k=>timers.delete(k),setTimeout:(f,d)=>(timers.set(++id,{f,d}),id),
 toast:t=>notices.push(t),lightTo:(...m)=>moves.push(m),
 fetch:async (url,init)=>{
  requests++;
  assert.ok(url.startsWith('https://api.open-meteo.com/v1/forecast?latitude=51.556&longitude=-0.279'));
  assert.equal(init.credentials,'omit');assert.equal(init.referrerPolicy,'no-referrer');
  if(wait)await wait;
  if(init.signal.aborted)throw Error('aborted');
  return {ok:online,json:async()=>response}
 }};
title.querySelector=()=>span;title.setAttribute=(k,v)=>title[k]=v;
const L=runInNewContext(source('17z_weather.js')+'\n'+source('20j_weather.js')+'\nLONDON;',context);
assert.equal(requests,0);assert.equal(timers.size,0);
const degrees=x=>x*180/Math.PI;
assert.ok(Math.abs(degrees(L.sun(16).el)-42)<1);
const day=(t,offset=0,fields={})=>({current:{time:new Date(t+offset*1000).toISOString().slice(0,16),
 temperature_2m:10.8,cloud_cover:92,wind_speed_10m:19.1,wind_direction_10m:227,weather_code:3,precipitation:0,...fields},utc_offset_seconds:offset});
const june=L.read(day(summer,3600),summer),dec=L.read(day(winter),winter);
assert.equal(june.clock,'13:02');assert.equal(dec.clock,'12:02');
assert.equal(june.cover,92);
assert.equal(L.blue(45,true,null),0);
assert.equal(L.blue(45,false,null),1);
assert.equal(L.blue(30,false,null),0);
assert.equal(L.blue(36,false,null),.5);
assert.equal(L.blue(45,true,{cover:30}),.5);
assert.equal(L.blue(45,true,{cover:0}),1);
context.mode='cine';assert.equal(L.blue(45,false,null),0);context.mode='ride';
assert.ok(Math.abs(degrees(L.sun(june.noon,june).el)-61.89)<.1);
assert.ok(Math.abs(degrees(L.sun(dec.noon,dec).el)-15)<.1);
assert.ok(june.noon>13&&june.noon<13.1);
assert.ok(dec.noon>11.9&&dec.noon<12.1);
assert.throws(()=>L.read(day(winter),summer));assert.throws(()=>L.read(day(winter-4e6),winter));
assert.throws(()=>L.read(day(winter,0,{cloud_cover:null}),winter));
assert.equal(L.read(day(winter,0,{weather_code:2,cloud_cover:38}),winter).wx,'clear');
const shower=L.read(day(winter,0,{precipitation:.05,wind_direction_10m:270}),winter);
assert.equal(shower.wx,'rain');assert.ok(shower.dx>2);assert.ok(Math.abs(shower.dz)<.001);
const out={set:(x,z,a)=>[x,z,a]};
for(const [direction,x,z] of [[270,1,0],[90,-1,0],[0,0,1],[180,0,-1]]){
 const wind=L.read(day(winter,0,{wind_direction_10m:direction}),winter);
 const [a,b,strength]=L.breeze(out,wind,false);
 assert(Math.abs(a-x)<1e-6&&Math.abs(b-z)<1e-6);
 assert(strength>0&&strength<1.7)
}
assert.deepEqual(L.breeze(out,{dx:0,dz:0},true),[1,0,0]);
assert.equal(L.breeze(out,{dx:-50,dz:-50},false)[2],1.7);
assert.deepEqual(L.breeze(out,null,false),[1,0,1]);
assert(L.breeze(out,null,true)[0]<0);
const tick=()=>new Promise(resolve=>setImmediate(resolve));
const press=async()=>{title.onclick();await tick()};
response=day(winter);await press();assert.equal(requests,1);
assert.deepEqual(moves.pop(),[dec.hr,'cloud',true]);assert.equal(labels.hidden,false);
assert.equal(title['aria-pressed'],'true');assert.equal(span.textContent,'12:02  11°C');
context.mode='cine';assert.equal(L.active(),null);context.mode='ride';assert.ok(L.active());
await press();assert.equal(title['aria-pressed'],'false');assert.equal(labels.hidden,true);
assert.deepEqual(moves.pop(),[14.2,'clear',true]);assert.equal(timers.size,0);
let resolve;
wait=new Promise(r=>resolve=r);await press();L.stop(false);resolve();await tick();
assert.equal(moves.length,0);assert.equal(timers.size,0);assert.equal(L.active(),null);
wait=null;online=false;await press();assert.equal(moves.length,0);assert.equal(notices.length,1);
online=true;await press();assert.equal(timers.size,1);assert.ok(L.active());
const refresh=Array.from(timers.values())[0];assert.equal(refresh.d,900e3);timers.clear();
online=false;await refresh.f();assert.equal(timers.size,0);assert.equal(L.active(),null);
assert.deepEqual(moves.pop(),[14.2,'clear',true]);
wait=new Promise(r=>resolve=r);await press();
const deadline=Array.from(timers.values())[0];assert.equal(deadline.d,6500);deadline.f();resolve();await tick();
assert.equal(timers.size,0);assert.equal(notices.length,3);
online=true;const visibility=hidden=>{context.document.hidden=hidden;context.document.visibilitychange()};
wait=new Promise(r=>resolve=r);await press();
const before=requests;
visibility(true);resolve();await tick();
assert.equal(timers.size,0);assert.equal(requests,before);assert.equal(L.active(),null);
wait=null;visibility(false);await tick();
assert.equal(requests,before+1);assert.ok(L.active());
visibility(true);
const next=Array.from(timers.values())[0];timers.clear();await next.f();
assert.equal(timers.size,0);assert.equal(requests,before+1);
L.stop(false);visibility(false);await tick();assert.equal(requests,before+1);
console.log('Weather opt-in, solstice altitude, wind, film, cancellation, stale responses, timeout and offline recovery passed');
