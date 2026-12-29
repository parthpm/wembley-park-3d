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
console.log('Moving vehicle culling preserves sun, nearby bodies, rooflines, colour, pose and lamps.');
