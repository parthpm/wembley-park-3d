// node source/tests/people_fit.mjs
// In the rest pose, project the actual sunglass lenses onto each head
// along the nose axis. The dome must clear the brows and eyelids.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {inflateSync} from 'node:zlib';

const read=f=>fs.readFileSync(f,'utf8'),game={};
const src=read('source/src/17_people.js'),crowd=read('source/src/17a_crowd.js');
const between=(s,a,b)=>{
 const i=s.indexOf(a),j=s.indexOf(b,i+1);
 assert(i>=0&&j>i,a+' … '+b);
 return s.slice(i,j)
};
const PK=Function(between(src,'const PK={','const PD=')+'return PK')();
const THREE=Function(read('data/renderer.js')+';return WPRenderer')();
Function('window',read('data/people.js'))(game);
const shapes=[];
Function('THREE','add','bx',between(crowd,'const temple=', '// 5 and 7:'))(
 THREE,(s,k,g,x,y,z,c,t)=>shapes.push({g:g.translate(x,y,z),t}),
 (...args)=>new THREE.BoxGeometry(...args));
const lenses=shapes.filter(o=>o.t===-15).map(o=>o.g);
assert.equal(lenses.length,2);
const place=Function('A','h',
 between(crowd,'const NOSE=','function worn(')+
 `const SUNNY={on:true},a=1,sc=1,d2=1,g=A.hg,KIT={pc:[0]},
 clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),
 p={},at=(x,y)=>Object.assign(p,{x,y}),
 kit=(i,k,c,s,t,u)=>Object.assign(p,{s,t,u});`+
 between(crowd,'if(a&1&&d2<260&&SUNNY.on)', 'else if(a&32&&d2<200)')+'return p');
// Project onto the plane perpendicular to the nose. The separation of two
// triangles is affine over the intersection of their projected footprints,
// so its minimum is at an original corner or a crossing of projected edges.
const side=(a,b,p)=>(b[1]-a[1])*(p[2]-a[2])-(b[2]-a[2])*(p[1]-a[1]);
function clip(poly,a,b,sign){
 const out=[];
 let p=poly.at(-1),u=side(a,b,p)*sign;
 for(const q of poly){
  const v=side(a,b,q)*sign;
  if((u<0)!==(v<0))out.push(p.map((x,j)=>x+(q[j]-x)*u/(u-v)));
  if(v>=0)out.push(q);
  p=q;u=v
 }
 return out
}
function clearance(mesh,lens,{x,y,s,t,u}){
 const v=lens.attributes.position.array,idx=lens.index.array;
 const points=Array.from({length:v.length/3},(_,i)=>[x+v[3*i]*s,y+v[3*i+1]*t,v[3*i+2]*u]);
 const triples=[];
 for(let i=0;i<idx.length;i+=3)triples.push([points[idx[i]],points[idx[i+1]],points[idx[i+2]]]);
 const point=j=>[mesh.p[3*j],mesh.p[3*j+1],mesh.p[3*j+2]];
 const lo=Math.min(...points.map(p=>p[1])),hi=Math.max(...points.map(p=>p[1]));
 let min=Infinity;
 for(let j=0;j<mesh.i.length;j+=3){
  if(mesh.c[mesh.i[j]]!==3)continue;
  const a=point(mesh.i[j]),b=point(mesh.i[j+1]),c=point(mesh.i[j+2]);
  if(Math.max(a[1],b[1],c[1])<lo||Math.min(a[1],b[1],c[1])>hi)continue;
  const d=side(a,b,c),sign=Math.sign(d);
  if(Math.abs(d)<1e-10)continue;
  for(const tri of triples){
   let poly=clip(tri,a,b,sign);if(!poly.length)continue;
   poly=clip(poly,b,c,sign);if(!poly.length)continue;
   for(const p of clip(poly,c,a,sign)){
    const skin=(a[0]*side(b,c,p)+b[0]*side(c,a,p)+c[0]*side(a,b,p))/d;
    min=Math.min(min,p[0]-skin)
   }
  }
 }
 return min*1000
}
let low=Infinity;
for(const [i,A]of game.WPPL.av.entries())for(const level of [1,2]){
 Function('window',read('data/people'+level+'-'+i+'.js'))(game);
 const {z,m}=game['WPPL'+level][i];
 const mesh=PK.mesh(inflateSync(Buffer.from(z,'base64').subarray(0,m[0])),m[1],m[2],true,level===2);
 let margin=Infinity;
 for(const h of [0,.5/97,.9999/97])for(const lens of lenses){
  margin=Math.min(margin,clearance(mesh,lens,place(A,h)))
 }
 low=Math.min(low,margin);
 assert(Number.isFinite(margin)&&margin>0,A.n+' mesh '+level+' lens clearance '+margin+' mm')
}
console.log('Minimum lens clearance',low.toFixed(3),'mm');
