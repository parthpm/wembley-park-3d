// A grid of shopfronts and independent projected sight lines. The CPU may
// submit extra furniture but it must never reject any ray through a pane.
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';
const file=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const THREE=runInNewContext(file('../../data/renderer.js')+'\nWPRenderer',{console});
const CUT={},RO={NEAR:36},mesh={};
runInNewContext(file('../src/01e_windows.js'),{THREE,CUT,RO});
const rooms=CUT.windows(mesh,96);
let rays=0,kept=0,total=0;
for(let i=0;i<48;i++){
 const a=i*Math.PI/24,w=1+i%8,d=16+i%3*22;
 const rx=Math.cos(a),rn=Math.sin(a),ox=-rn,on=rx;
 const r={rx,rn,ox,on,x:-d*ox,y:i%4,n:-d*on,pane:[-w,w,.4,3+i%3]};
 for(const detail of [false,true])rooms.push({r,n:300,detail})
}
for(const aspect of [.46,1.5,2.26])for(let turn=0;turn<64;turn++){
 const angle=Math.PI*turn/32;
 const c=new THREE.PerspectiveCamera(45+turn%6*8,aspect,.05,3000);
 c.position.set(Math.cos(angle)*14,2.3+turn%7,Math.sin(angle)*16);
 c.lookAt(Math.sin(angle*2)*9,turn%6,Math.cos(angle*2)*8);c.rotateZ(.04*Math.sin(turn));c.updateMatrixWorld();
 mesh.onBeforeRender(0,0,c);
 const d=CUT.now;
 for(let j=0;j<rooms.length;j++){
  const {r,detail}=rooms[j],p=c.position;
  const dx=p.x-r.x,dn=-p.z-r.n;let submitted=!d;
  for(let k=0;d&&k<d.k;k++)if(j*300>=d.S[k]&&j*300<d.S[k]+d.N[k])submitted=true;
  if(submitted)kept++;
  total++;
  if(dx*r.ox+dn*r.on<.2||detail&&Math.hypot(dx,dn)>=35)continue;
  for(const x of [r.pane[0]-.1,0,r.pane[1]+.1])for(const y of [-.06,r.pane[3]*.5,r.pane[3]+.08]){
   const q=new THREE.Vector3(r.x+x*r.rx+.2*r.ox,r.y+y,-r.n-x*r.rn-.2*r.on).project(c);
   if(Math.max(Math.abs(q.x),Math.abs(q.y),Math.abs(q.z))<=1){
    rays++;assert.ok(submitted,'visible pane culled at '+[turn,j,x,y,aspect]);
   }
  }
 }
 mesh.onAfterRender();assert.equal(CUT.now,null)
}
assert.ok(rays>15000);assert.ok(kept<total*.5);
console.log('Checked',rays,'visible sight lines, kept',kept,'of',total,'room ranges.');
// Dynamic index pages follow the order cameras see them in. Never
// substitute the first N indices when all pages happen to be visible.
const sparse={},list=CUT.windows(sparse,96,true);
for(let i=0;i<rooms.length;i++)list.push({...rooms[i],i:((i*41)%97)*1024});
const camera=new THREE.PerspectiveCamera(61,1.6,.05,3000);
camera.position.set(-.9,3.6,7);
const expand=()=>{const d=CUT.now,out=[];if(!d)return Array.from(rooms,(_,i)=>i*300);
 for(let i=0;i<d.k;i++)for(let j=0;j<d.N[i];j+=300)out.push(d.S[i]+j);
 return out
};
for(const off of [false,true])for(let j=0;j<36;j++){
 CUT.off=off;
 camera.rotation.y=j*.18;camera.updateMatrixWorld();
 mesh.onBeforeRender(0,0,camera);
 const expected=expand().map(begin=>list[begin/300].i);
 mesh.onAfterRender();sparse.onBeforeRender(0,0,camera);
 assert.deepEqual(expand(),expected);
 assert.equal(CUT.now.n,rooms.length*300);
 sparse.onAfterRender();assert.equal(CUT.now,null)
}
CUT.off=false;
sparse.onBeforeRender(0,0,{});
assert.deepEqual(expand(),Array.from(list,v=>v.i));
sparse.onAfterRender();
console.log('Reordered index pages match every packed sight line.');
