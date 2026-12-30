// A busy GPU must not hold up the first steering input.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const source=readFileSync(new URL('../src/20z_launch.js',import.meta.url),'utf8');
for(const how of ['key','touch','pointer','pad','denied','wheel','resize','lost','failed','ready','seat','timeout','background','no-fence']){
 const events=new Map();
 const navigator={getGamepads(){return []}},document={hidden:false};
 let now=0,pending=true,lost=false,removed=0,polls=0;
 const launch=runInNewContext(source+'\nlaunchFrame',{
  navigator,document,performance:{now:()=>now},
  addEventListener:(k,f)=>events.set(k,f),
  removeEventListener:(k,f)=>{assert.equal(events.get(k),f);events.delete(k)}
 });
 const gl={SYNC_GPU_COMMANDS_COMPLETE:99,TIMEOUT_EXPIRED:2,
  fenceSync:(a,b)=>{assert.deepEqual([a,b],[99,0]);return how==='no-fence'?null:30},
  isContextLost:()=>lost,flush(){},deleteSync(f){assert.equal(f,30);removed++},
  clientWaitSync(f,n,t){
   assert.deepEqual([f,n,t],[30,0,0]);polls++;
   return pending?2:how==='failed'?9:1
  }};
 let loading=true;
 const busy=launch(gl,how==='seat'?()=>loading:undefined);
 if(how==='no-fence'){
  assert.equal(busy,null);assert.equal(events.size,0);continue
 }
 assert(busy());assert.equal(polls,1);
 const action={key:'keydown',touch:'touchstart',pointer:'pointerdown',wheel:'wheel',resize:'resize'}[how];
 if(action)events.get(action)();
 else if(how==='seat')loading=false;
 else if(how==='lost')lost=true;
 else if(how==='background')document.hidden=true;
 else if(how==='timeout')now=5000;
 else if(how==='pad')navigator.getGamepads=()=>[{axes:[-.5,0],buttons:[]}];
 else if(how==='denied')navigator.getGamepads=()=>{throw Error('denied')};
 else pending=false;
 assert.equal(busy(),false,how);assert.equal(busy(),false);
 assert.equal(events.size,0);assert.equal(removed,lost?0:1);
 if(action||how==="seat")assert.equal(polls,1)
}
console.log('Launch drawing resumes on keyboard, pointer, wheel, gamepad, timeout and visibility transitions.');
