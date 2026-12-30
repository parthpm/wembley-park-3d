// The rider's actual mesh and controls, including the thumb's path and
// the flutes on the bell. Run with node source/tests/ride_cockpit.mjs.
import {readFileSync} from 'node:fs';
import {inflateSync} from 'node:zlib';
import assert from 'node:assert/strict';

const read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const THREE=Function(read('../../data/renderer.js')+';return WPRenderer')();
const glove=Function('window',read('../../data/kit.js')+';return window.WKIT.glove')({});
const kit=read('../src/17a_ridekit.js');
function part(a,b){
 const i=kit.indexOf(a),j=kit.indexOf(b,i);
 assert(i>=0&&j>i,'Missing '+a+' to '+b);return kit.slice(i,j)
}
const {hands,rig,parts,ring,shell,raw}=Function('THREE','spec','bytes',`
 const {RoundedBoxGeometry,mergeGeometries,Vector3:V3}=THREE,PLAIN={u:{}};
 const lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
 const sst=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
 const unzig=x=>x>>>1^-(x&1),unz16=(b,o,n,i)=>unzig(b[o+i]|b[o+n+i]<<8);
 ${part('const kitGeo=', 'await Promise.all(Object.entries')}
 const KIT_={glove:kitGeo(spec,bytes)},raw=KIT_.glove.attributes.aG.array.slice();
 ${part('if(KIT_.glove){', '// The forearm,')}
 ${part('const bikeBoxes=', '// Enamel on')}
 ${part('const bikeLabels=', '},logoM=')}};
 const hands=mirrorZ(KIT_.glove,.285),rig=handRig(hands),{O,lev}=bikeDetail();
 const parts=[...Object.values(O).map(bikeJoin),tubG(true),armG(-1,true),armG(1,true),bellMark(),lev];
 return {hands,rig,parts,ring:O.dark[0],shell:O.alloy[0],raw}
`)(THREE,glove,inflateSync(Buffer.from(glove.z,'base64')));

const {position:p,aG:a}=hands.attributes;
for(let i=0;i<raw.length;i++)if(i%4!==1){
 assert.equal(a.array[i],raw[i],'Unexpected change to seams, brakes or wrist weights')
}
// Measure out to the tips of the ribs. This is a conservative clearance
// for the valleys in between, where the glove is free to compress.
function envelope(g){
 const p=g.attributes.position,radii=new Map();
 for(let i=0;i<p.count;i++){
  const z=-p.getZ(i),r=Math.hypot(p.getX(i)-.311,p.getY(i)-1.116);
  radii.set(z,Math.max(r,radii.get(z)||0))
 }
 const row=[...radii].sort((a,b)=>a[0]-b[0]);
 const lo=row[0][0],hi=row.at(-1)[0];
 return (z,r)=>{
  const t=Math.max(lo,Math.min(hi,z));
  let j=1;
  while(t>row[j][0])j++;
  const [x,h]=row[j-1],[y,k]=row[j];
  return Math.max(lo-z,z-hi,r-h-(k-h)*(t-x)/(y-x))
 }
}
const flute=envelope(ring),bell=envelope(shell);
let contact,minimum=Infinity,metal=Infinity;
for(let j=0;j<=40;j++){
 rig.set(j/40,0);contact=Infinity;
 for(let i=0;i<p.count;i++){
  const z=-p.getZ(i);if(z<.17||z>.222)continue;
  const r=Math.hypot(p.getX(i)-.311,p.getY(i)-1.116);
  contact=Math.min(contact,flute(z,r));metal=Math.min(metal,bell(z,r))
 }
 if(!j)assert(contact>.002,'Thumb already on the bell');
 minimum=Math.min(minimum,contact)
}
assert(metal>0,'Thumb passes through silver collar');
assert(minimum>-.0015&&contact<.001,'Thumb should just touch the ribbed ring');
let vertices=0,triangles=0,bytes=0;
for(const g of parts){
 vertices+=g.attributes.position.count;triangles+=g.index.count/3;
 for(const a of [...Object.values(g.attributes),g.index])bytes+=a.array.byteLength
}
// Includes one copy of the lever geometry shared between both hands.
assert(vertices<=6893&&triangles<=9026&&bytes<=274732);
const mm=x=>+(1000*x).toFixed(2);
console.log({vertices,triangles,bytes,ringMM:mm(contact),minRingMM:mm(minimum),minShellMM:mm(metal)});
