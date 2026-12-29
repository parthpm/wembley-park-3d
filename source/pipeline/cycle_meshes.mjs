// Construct the original rider and both cycles on the CPU. Shared by
// the offline reduction step and the independent runtime checks.
import {fileURLToPath} from 'node:url';
import {readFileSync} from 'node:fs';
import {gunzipSync,inflateSync} from 'node:zlib';
import assert from 'node:assert/strict';
const root=fileURLToPath(new URL('../../',import.meta.url));
const THREE=Function(readFileSync(root+'data/renderer.js','utf8')+';return WPRenderer')();
const {RoundedBoxGeometry,mergeGeometries}=THREE;
const cut=(src,start,end)=>{
 const text=readFileSync(root+'source/src/'+src+'.js','utf8'),a=text.indexOf(start),b=text.indexOf(end,a+start.length);
 if(a<0||b<0)throw Error(src+': missing '+start+' .. '+end);
 return text.slice(a,b)
};
const bike='17b_bike',kit='17a_ridekit';
const WRIDER=Function('window',readFileSync(root+'data/rider.js','utf8')+';return window.WRIDER;')({});
// Phone and desktop use different fabric textures, but the same poses.
const phone=Function('window',readFileSync(root+'data/rider-p.js','utf8')+';return window.WRIDER;')({});
assert.equal(WRIDER.z,phone.z);
const raw=Buffer.from(WRIDER.z,'base64');
// Run the actual construction functions, replacing only the materials and
// the canvas used for the spinning-spoke texture. Logos do not feature on
// the bike an extra rides. Neither paint nor canvas alters vertex layout.
const code=[
 `const V3=THREE.Vector3,C=THREE.Color,K=c=>new C(c),lerp=(a,b,f)=>a+(b-a)*f,clamp=THREE.MathUtils.clamp,sides=[1,-1],LITE=0,mobile=false;
  const tex=()=>null,M=(c,r=.5,m=0)=>({color:K(c),roughness:r,metalness:m}),bodyM=c=>M(c),logoM=tyreM,logoG=()=>new THREE.PlaneGeometry(),canv=()=>[{}, {translate(){},createRadialGradient(){return{addColorStop(){}}},fillRect(){},fill(){},beginPath(){},arc(){},moveTo(){},lineTo(){},stroke(){},rotate(){}}];
  function tyreM(){return M(0)}const unzig=a=>a>>>1^-(a&1),unz16=(b,o,n,i)=>unzig(b[o+i]|b[o+n+i]<<8);`,
 cut(kit,'const bikeBoxes','// Enamel on'),
 cut(bike,'const BIKE=','const contactM='),
 cut(bike,'function rideCuffs','let RKIT'),
 cut(bike,'const rider=((','const t=new THREE.Texture();/* phones'),
 'return {n,F,FT,IX,uv,pd,nd,g}})(WRIDER,bin);',
 cut('17c_life','const N=mobile?6:16','// where the rider'),
 'return {own,hire,rider};'
].join('\n');
const fn=Function('THREE','RoundedBoxGeometry','mergeGeometries','WRIDER','bin',code);
const {own,hire,rider}=fn(THREE,RoundedBoxGeometry,mergeGeometries,WRIDER,raw[0]===31?gunzipSync(raw):inflateSync(raw));
// The saddle culling code puts all shoe triangles first in the same
// buffer before the passing riders clone it. Include that exact order.
Function('THREE','V3','RKIT',cut(bike,'const {g,n,u,F}=RKIT,I=', 'const shoeCount=feet.length'))(
 THREE,THREE.Vector3,{...rider,u:{rP:{value:{image:{data:rider.pd}}}}});
export {own,hire,rider,THREE};
