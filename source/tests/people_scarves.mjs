// node source/tests/people_scarves.mjs
// Compare the upper edge of the projected neck wrap with each model's
// lip line. This is a sagittal rig check, not a cloth collision simulator.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {inflateSync} from 'node:zlib';

const read=p=>fs.readFileSync(p,'utf8');
const crowd=read('source/src/17a_crowd.js'),people=read('source/src/17_people.js');
const between=(src,a,b)=>{
 const i=src.indexOf(a),j=src.indexOf(b,i+1);
 assert(i>=0&&j>i);
 return src.slice(i,j)
};
const THREE=Function(read('data/renderer.js')+';return WPRenderer')(),game={};
Function('window',read('data/people.js'))(game);
const rig=game.WPPL,buf=inflateSync(Buffer.from(rig.z,'base64'));
const lip=Function(between(people,'const LIPY=','/* two little pictures')+';return LIPY')();
const shape=Function('THREE','low','mobile','add',
 between(crowd,'// scarf: a folded strip','{add(low?5:1,0,sag'));
const fit=Function('THREE','A','PST',`
 const V3=THREE.Vector3,_kp=new V3(),_ks=new V3(),_kv=new V3(),_kq=new THREE.Quaternion(),_kr=_kq.clone(),
  jointL=()=>{},toWorld=()=>{},x=0,y=0,n=0,c=1,s=0,sc=1,p={bd:0},KIT={tm:[]},h=0;
 let matrix;
 const kit=(_i,_j,_k,x,y,z)=>{matrix=new THREE.Matrix4().compose(_kp,_kq,new V3(x,y,z))};
 `+between(crowd,'const CHEST=','function jointL(')+
 between(crowd,'else if(gear&PR_.SCARF){','if(pr&(PR_.PHONE').replace('else if(gear&PR_.SCARF)','')+
 'return matrix');
let worst=Infinity,checks=0;
for(const [low,mobile] of [[false,false],[false,true],[true,true]]){
 const points=[];
 shape(THREE,low,mobile,(_i,_j,g)=>{
  const p=g.attributes.position;
  for(let i=0;i<p.count;i++)points.push(new THREE.Vector3().fromBufferAttribute(p,i))
 });
 assert(points.length>60);
 for(const A of rig.av){
  const hd=new Float32Array(buf.buffer.slice(buf.byteOffset+A.h[0],buf.byteOffset+A.h[0]+A.h[1]));
  for(const N of [0,.12,.24,.36,.46]){
   const m=fit(THREE,A,{N});
   const jaw=A.hg.ny-lip[A.n]/1000;
   const lipY=hd[16]-hd[13]+(jaw-hd[16])*Math.cos(N)-(A.hg.nx-hd[15])*Math.sin(N);
   let upper=-Infinity;
   const q=new THREE.Vector3();
   for(const v of points){
    q.copy(v).applyMatrix4(m);
    if(Math.abs(q.z)<.041&&q.x>.062)upper=Math.max(upper,q.y)
   }
   const clearance=(lipY-upper)*1000;
   assert(Number.isFinite(clearance)&&clearance>0,A.n+' nod '+N+' clearance '+clearance);
   worst=Math.min(worst,clearance);
   checks++
  }
 }
}
console.log(checks,'scarf fits, minimum lip line clearance',worst.toFixed(1),'mm')
