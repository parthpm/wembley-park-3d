// No GPU required. Check both ends of the moving fleet list after records
// behind a wall are removed. The renderer consumes the first ns for sun.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=file=>readFileSync(new URL('../src/'+file+'.js',import.meta.url),'utf8');
const {visibleCars,streetPanels,wallRuns}=Function(src('01e_panels')+'\n'+src('16c_fleet_visibility')+
 ';return {visibleCars,streetPanels,wallRuns}')();
const eye={x:0,y:1,z:0},screen=streetPanels(wallRuns([-40,-35,24,40,-35,24,40,17,24,-40,17,24],[0,1,2,0,2,3]));
screen.reset(eye);
const attr=(n,k)=>({array:Float32Array.from({length:n*k},(_,i)=>i+.25)});
function run(rows,shadows,reach,keep){
 const n=rows.length;
 const m={ns:shadows,count:n,instanceMatrix:attr(n,16),instanceColor:attr(n,3),lit:attr(n,3),reachR:5};
 for(const [i,p]of rows.entries())m.instanceMatrix.array.set(p,i*16+12);
 const fields=['instanceMatrix','instanceColor','lit'];
 const orig=fields.map(k=>m[k].array.slice());
 visibleCars(m,screen,eye,reach);
 assert.equal(m.ns,shadows);
 assert.equal(m.count,keep.length);
 for(let i=0;i<keep.length;i++)for(const [f,k]of fields.entries()){
  const stride=f?3:16;
  assert.deepEqual(m[k].array.slice(i*stride,i*stride+stride),orig[f].slice(keep[i]*stride,keep[i]*stride+stride))
 }
}
const rows=[[0,0,305],[2,0,270],[0,0,160],[480,0,230],[0,150,200],[0,90,50],[0,0,900],[3,0,220],[0,0,-480]];
run(rows,1,145,[0,3,4,5,8]);
run(rows,2,180,[0,1,2,3,4,5,8]);
run(rows,rows.length,145,rows.map((_,i)=>i));
run(rows.slice(0,3),0,145,[]);
run([],0,145,[]);
// Place the same long, off-centre body at many angles. Every corner
// of every removed instance must also be behind the wall.
const b=[.55,1.95,-.3,6.2,2.08,1.3];
let removed=0,retained=0;
for(let j=0;j<20;j++)for(let i=-45;i<=45;i++){
 const a=j*.319,r=Math.sin(a),q=Math.cos(a),z=84+(i&7)*36;
 const m={ns:0,count:1,instanceMatrix:attr(1,16),instanceColor:attr(1,3),lit:attr(1,3),reachR:8,reachBox:b};
 const W=m.instanceMatrix.array;
 W.set([q,.085,-r,0,0,1,0,0,r,-.065,q,0,i*z*.046,-.2,z,1]);
 visibleCars(m,screen,eye,46);
 if(m.count){retained++;continue}
 removed++;
 for(let k=0;k<8;k++){
  const x=b[0]+(k&1?b[3]:-b[3]),y=b[1]+(k&2?b[4]:-b[4]),v=b[2]+(k&4?b[5]:-b[5]);
  const X=W[0]*x+W[8]*v+W[12],Y=W[1]*x+y+W[9]*v+W[13],Z=W[2]*x+W[10]*v+W[14];
  assert(screen.hidden(X,Y,Z,0,0,0))
 }
}
assert(removed>800&&retained>100);
console.log('Moving vehicle culling preserves sun, nearby bodies, rooflines, colour, pose and lamps.');
// An occluded body can still be the nearest instance used by the
// shared geometry selector. A refresh of its eight-frame cache must
// choose the same distance even after the draw count changes.
{
 const source=src('01f_fewer_corners');
 const select=source.slice(source.indexOf('near=(o,R,eye=true)=>')+5,source.indexOf(',\n skip=new Set'));
 const renderer={info:{render:{frame:20}}},cam={position:{x:0,y:1,z:0}};
 const near=Function('renderer','cam','return '+select)(renderer,cam);
 const detailRows=Function(src('16c_fleet_visibility')+';return detailRows')();
 const identity=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];
 const M=new Float32Array(32);M.set(identity);M.set(identity,16);
 M[14]=125;M[28]=400;M[30]=250;
 const m={ns:0,count:2,isInstancedMesh:true,matrixWorld:{elements:identity},instanceMatrix:{array:M},instanceColor:attr(2,3),lit:attr(2,3),reachR:5};
 const full={...m,instanceMatrix:{array:M.slice()}},R={x:1,y:1,z:-.25,r:4};
 detailRows(m);visibleCars(m,screen,eye,46);
 assert.equal(m.count,1);
 for(let j=0;j<3;j++){
  cam.position.z=j*4;renderer.info.render.frame+=10;
  assert.equal(near(m,R),near(full,R))
 }
}
// When a shadow prefix is present the sun draw also touches the
// eight-frame cache. Empty eye draws must still refresh it on schedule.
{
 const code=src('01f_fewer_corners');
 const f=code.slice(code.indexOf('near=(o,R,eye=true)=>')+5,code.indexOf(',\n skip=new Set'));
 const renderer={info:{render:{frame:0}}},cam={position:{x:0,y:1,z:0}};
 const near=Function('renderer','cam','return '+f)(renderer,cam);
 const identity=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],A=new Float32Array(32);
 A.set(identity);A.set(identity,16);
 const m={geometry:{},ns:0,count:2,isInstancedMesh:true,shA:true,matrixWorld:{elements:identity},
  instanceMatrix:{array:A},instanceColor:attr(2,3),lit:attr(2,3),reachR:4};
 const full={...m,instanceMatrix:{array:A.slice()}},R={x:0,y:0,z:0,r:4};
 const THIN={on:true,G:new WeakMap()},draw=src('16c_fleet_draw');
 const end=Function('cam','OCC','CUT','THIN','MOD','sendNew','shShut','roadFX',
  src('16c_fleet_visibility')+'\n'+draw.slice(draw.indexOf('function fleetEnd()'),draw.indexOf('_s=1779888549'))+
  ';return ()=>{carsToDraw=true;fleetEnd()}')(cam,{n:1},{screen:()=>screen},THIN,[{ml:m}],()=>{},q=>q.castShadow=q.ns>0,{});
 for(let frame=0;frame<30;frame++){
  renderer.info.render.frame=frame;
  cam.position.z=frame*.1;screen.reset(cam.position);
  A[14]=95+frame*.2;A[30]=83+frame*.5;
  m.count=full.count=2;m.ns=frame%4?1:0;
  full.instanceMatrix.array.set(A);
  if(frame===1)THIN.G.set(m.geometry,R);
  end();
  assert.equal(m.count,m.ns);assert.equal(m.castShadow,!!m.ns);
  assert(m.visible,'the full set would have updated detail');
  if(m.ns){
   full.count=m.ns;
   assert.equal(near(m,R,false),near(full,R,false));
   assert.equal(m._thin.c,m.ns);
   full.count=2
  }
  assert.equal(near(m,R),near(full,R));
  assert.deepEqual(m._thin,full._thin)
 }
}
