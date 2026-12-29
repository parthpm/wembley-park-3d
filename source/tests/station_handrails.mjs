// The three flights share one sweep. Check the return ends, the foot
// and head of every flight, both fork arms and the obstacle footprint.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const THREE=Function(read('../../data/renderer.js')+';return WPRenderer')();
const V3=THREE.Vector3,m=new THREE.Matrix4();
const grab=(f,from,to)=>{
 const src=read('../src/'+f+'.js'),a=src.indexOf(from),b=src.indexOf(to,a);
 assert.ok(a>=0&&b>a,from+' until '+to);return src.slice(a,b)
};
const deck=grab('08_decks_ramps_steps','class RailLoop','let STEPBAGS');
const step=grab('10_wembley_park_station','const NS=42','// floor, roof');
const stair=grab('10_wembley_park_station','const yS=t=>STN.h(t);','for(const s of[-W-.12');
const survey=grab('02_terrain_sampling','const HALL_Y=','function owY');
for(const phone of[false,true]){
 const go=Function('THREE','PHONE',`
  const V3=THREE.Vector3,lerp=THREE.MathUtils.lerp;
  const scene=new THREE.Scene(),archMat=new THREE.MeshBasicMaterial();
  const pipes=[],solids=[],rSolid=(...a)=>solids.push(a),tube=(...a)=>pipes.push(a),flushTint=()=>{};
  ${survey}
  ${deck}
  ${step}
  const {run,LAND,RI}=STN;
  ${stair}
  return {rails:scene.children[0],pipes,solids,STN,SP};
 `);
 const {rails,pipes,solids,STN:s,SP}=go(THREE,phone);
 assert.equal(rails.count,30);assert.equal(pipes.length,270);assert.equal(solids.length,30);
 const {position,normal,aSpine}=rails.geometry.attributes;
 const near=(a,b,eps=.0001)=>assert.ok(Math.abs(a-b)<eps,a+' vs '+b);
 const centres=[];
 for(let j=0;j<position.count;j++){
  const k=new V3().fromBufferAttribute(aSpine,j);
  near(k.length(),1);near(aSpine.getW(j),.024);
  const p=new V3().fromBufferAttribute(position,j);
  const n=new V3().fromBufferAttribute(normal,j);
  near(k.dot(n),0);near(n.length(),1);
  if(j%(phone?7:9)===0)centres.push(p.addScaledVector(n,-aSpine.getW(j)))
 }
 near(centres[0].distanceTo(centres.at(-1)),0);
 for(let i=0;i<30;i++){
  rails.getMatrixAt(i,m);
  const path=centres.map(p=>p.clone().applyMatrix4(m));
  const base=(s.run+s.LAND)*(i%3),h=s.h(base);
  const T=path.map(p=>s.t(p.x,-p.z)),H=path.map(p=>p.y);
  near(Math.min(...H),h+.96);near(Math.max(...H),s.h(base+s.run)+.96);
  near(Math.min(...T),base-.17);near(Math.max(...T),base+s.run+.34);
  const [x,y,X,Y]=solids[i];near(s.t(x,y),base+.035);near(s.t(X,Y),base+s.run+.135);
  for(let j=0;j<3;j++){
   const start=(3*i+j)*3;
   const [foot,head,r]=pipes[start];
   near(head.x,foot.x);near(head.z,foot.z);near(r,.044);
   for(const [a,b,r]of pipes.slice(start+1,start+3)){
    assert.ok(a.distanceTo(head)<r);
    let d=Infinity;
    const hit=new V3();
    for(let k=1;k<path.length;k++){
     const x=path[k-1],axis=path[k].clone().sub(x);
     hit.copy(x).addScaledVector(axis,THREE.MathUtils.clamp(b.clone().sub(x).dot(axis)/axis.lengthSq(),0,1));
     d=Math.min(d,b.distanceTo(hit));
    }
    assert.ok(d<.024,d);
   }
  }
 }
 console.log({phone,loops:rails.count,trianglesPerLoop:rails.geometry.index.count/3,closeForks:pipes.length*2/3})
}
