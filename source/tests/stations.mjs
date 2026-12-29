// node source/tests/stations.mjs
// Independent reference positions, surveyed 29 Dec 2026. No network at runtime.
// EPSG:4326 -> EPSG:27700, then subtract (519367 E,185525 N) in metres.
// Platform extents from api.openstreetmap.org/api/0.6/map?bbox=-0.282,51.562,-0.276,51.56675
// © OpenStreetMap contributors, ODbL. See credits.html. These are map extents,
// not a survey of the exact stopping position of each train.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const town={};
runInNewContext(readFileSync(new URL('../../data/data.js',import.meta.url),'utf8'),{window:town});
const {station,plats}=town.WEMBLEY;
const anchors=[
 [287131782,-119.0,800.5,-1.2,870.9],
 [287131784,-113.4,813.7,3.7,880.6],
 [287131785,-110.6,817.5,6.0,884.4],
 [287131786,-102.0,828.1,10.5,891.3],
 [287131787,-100.6,830.8,18.6,894.5],
 [287131788,-105.2,843.0,13.3,907.9]
];
const errors=[];
for(const [i,[id,...bounds]] of anchors.entries()){
 const {p}=plats[i+2],x=p.filter((_,j)=>!(j%2)),n=p.filter((_,j)=>j%2);
 const err=Math.max(...[Math.min(...x),Math.min(...n),Math.max(...x),Math.max(...n)].map((v,j)=>Math.abs(v-bounds[j])));
 assert.ok(err<=.2,'Wembley Park platform '+(i+1)+' differs from OSM way '+id+' by '+err+' m');
 errors.push(err)
}
function gap(p,x,n){
 let inside=false,best=Infinity;
 for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
  const a=p[i],b=p[i+1],dx=p[j]-a,dn=p[j+1]-b;
  if((n>b)!==(n>p[j+1])&&x<a+dx*(n-b)/dn)inside=!inside;
  const t=Math.min(1,Math.max(0,((x-a)*dx+(n-b)*dn)/(dx*dx+dn*dn||1)));
  best=Math.min(best,Math.hypot(x-a-dx*t,n-b-dn*t))
 }
 return inside?0:best
}
// Transport for London Unified API StopPoint/940GZZLUWYP and /910GWEMBLSM
// 51.563198, -.279262 and 51.554416, -.285608 respectively. Do not infer
// platforms from NaPTAN entrance/stop markers. E.g. 9400ZZLUWYP6's marker
// is ~216 m north of the nearest platform, off the six mapped platforms.
const park=Math.min(...station.hall.map(p=>gap(p,5.0,802.2)));
const rail=Math.min(...plats.slice(0,2).map(q=>gap(q.p,-412.0,-184.8)));
assert.ok(park<=1&&rail<=2,'TfL markers outside station margin');
console.log({maxExtentErrorMetres:Math.max(...errors),parkHallGap:park,stadiumRailGap:rail})
