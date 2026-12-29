// node source/tests/ride_physics.mjs
// An open, level track for the actual drivetrain. No browser, renderer or
// second implementation of the physics. For people, kerbs, stairs and traffic
// use feel_rules.mjs, and for play on actual streets use routes.mjs.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const source=readFileSync(new URL('../src/20c1_drive.js',import.meta.url),'utf8');
const drive=runInNewContext(source+'\nDRIVE',{
 bk:{},Q:new URLSearchParams(),clamp,lerp:(a,b,t)=>a+(b-a)*t,
 sst:(a,b,x)=>{const u=clamp((x-a)/(b-a),0,1);return u*u*(3-2*u)}
});
const road=[255,0,0],paving=[0,0,255],grass=[0,255,0];
const round=x=>+x.toFixed(4),mph=x=>x*2.236936,rev=x=>x*30/Math.PI;
const between=(v,a,b,name)=>assert(v>=a&&v<=b,[name,round(v),'outside',a,b].join(' '));

// Pin the profile only for an explicit user selection. A link should
// override the preference once. Private browsing still needs a default.
{
 const saved=new Map();
 const localStorage={setItem:(k,v)=>saved.set(k,v),getItem:k=>saved.get(k)};
 const choice=(query='',store=localStorage)=>runInNewContext(source+'\nassistance',{
  bk:{},Q:new URLSearchParams(query),localStorage:store
 });
 assert(choice().road());
 assert(!choice('assist=game').road());
 assert(choice().road());
 choice().save(false);
 assert(!choice().road());
 assert(choice('assist=road').road());
 assert(!choice('assist=broken').road());
 const denied={getItem(){throw Error('read')},setItem(){throw Error('write')}};
 assert(choice('',denied).road());
 choice('',denied).save(false);
 choice().save(true);
 assert(choice().road())
}

function rig(v=0,{wet=0,surface=road,slope=0,hz=60,roadAssist=false}={}){
 const b={x:0,n:0,a:0,v,roadAssist,air:0,wh:0,odo:0,si:0,li:0,steer:0,lean:0,wheel:0,crank:0,ft:0,brk:0,pd:0,cad:0};
 drive.reset(b);
 const i={f:0,s:0,brake:false,hard:false};
 const count=Math.max(1,Math.round(120/hz)),dt=1/(hz*count);
 function frame(sample){
  for(let j=0;j<count;j++){
   const c=Math.cos(b.a),s=Math.sin(b.a);
   drive.push(b,i,dt,slope,surface,wet);
   drive.turn(b,i.s,dt,true);
   const {x,n}=drive.position(b,c,s,dt);
   b.odo+=Math.hypot(x-b.x,n-b.n);
   b.x=x;b.n=n;
   drive.spin(b,dt);
   sample?.(dt)
  }
 }
 function ride(seconds,sample){
  for(let n=0;n<Math.round(hz*seconds);n++)frame(sample);
  return b
 }
 return {b,i,frame,ride}
}

// The top speeds are existing game assists. A short stick movement must
// still let you ease through a crowd or line up at a gap in the bollards.
const speeds=[];
for(const [f,hard,lo,hi] of [[.2,false,4.8,6.3],[.5,false,13,15.7],[1,false,28,29],[1,true,38,39.2]]){
 const {b,i,ride}=rig();
 i.f=f;i.hard=hard;
 let shift=0,gear=1,first=0,t=0;
 ride(30,dt=>{
  t+=dt;
  if(!first&&b.x>.01)first=t;
  if(gear!==b.gear){shift++;gear=b.gear}
 });
 between(mph(b.v),lo,hi,'assisted speed in mph');
 if(f===1){
  between(first,.04,.09,'time to the first centimetre');
  between(rev(b.cad),68,95,'pedal rpm');
  assert.equal(shift,b.gear-1,'hunting between gears on the flat')
 }
 speeds.push({input:f,hard,mph:round(mph(b.v)),rpm:round(rev(b.cad)),gear:b.gear})
}
console.table(speeds);

function stop(speed=10,options={},pedal=0){
 const {b,i,ride}=rig(speed,options);
 i.brake=true;i.f=pedal;
 let t=0,at=0,dist=0,slip=0;
 ride(5,dt=>{
  t+=dt;
  assert.equal(b.drive,0,'brake switch must cut the motor');
  if(b.skid>slip){slip=b.skid;assert(b.spinF>=b.spinR,'front locks before rear')}
  if(!at&&b.v===0){at=t;dist=b.x}
 });
 assert(at&&b.v===0,'must stop and stay stopped');
 return {metres:round(dist),seconds:round(at),rearSlip:round(slip)}
}
const dry=stop(),wet=stop(10,{wet:1}),grassStop=stop(10,{surface:grass}),down=stop(10,{slope:-.06});
assert.deepEqual(stop(10,{},1),dry,'the motor fights the brake');
assert.deepEqual(stop(10,{},-1),dry,'two keys double the brakes');
assert(dry.metres<wet.metres&&wet.metres<grassStop.metres,'stopping distance must reflect grip');
assert(dry.metres<down.metres,'gradient does not affect stopping');
between(dry.metres,6.7,8.3,'dry 10 m/s stopping distance');
between(dry.rearSlip,.5,1,'rear slip during an emergency stop');
// Use the high-gear handbrake test speed and distance in 16 CFR 1512.5
// as a scale check. This is a simulation and makes no safety claim.
const at24=stop(24/3.6);
assert(at24.metres<=4.57,'dry handbrake distance from 24 km/h');
for(const hz of [24,30,40,60,90,120,144]){
 const test=stop(10,{hz});
 between(Math.abs(test.metres-dry.metres),0,.08,'stopping distance varies with frame rate')
}
console.table({dry,wet,grass:grassStop,downhill:down,at24});

// A dot product against each wheel's side vector detects the sideways
// skating caused by rotating the frame around its middle at every step.
for(const sign of [-1,1]){
 const {b,i,ride}=rig(4);
 i.s=sign;
 let rear=0,front=0,old=0,rx=-.55,rn=0,fx=.60,fn=0;
 ride(.9,()=>{
  const a=(old+b.a)/2,c=Math.cos(b.a),s=Math.sin(b.a);
  const x=b.x-.55*c,n=b.n-.55*s,u=b.x+.60*c,v=b.n+.60*s;
  rear+=Math.abs((n-rn)*Math.cos(a)-(x-rx)*Math.sin(a));
  front+=Math.abs((v-fn)*Math.cos(a-b.steer)-(u-fx)*Math.sin(a-b.steer));
  old=b.a;rx=x;rn=n;fx=u;fn=v
 });
 assert(rear<.001&&front<.001,'wheel scrub exceeds 1 mm');
 assert(b.frontWheel>b.wheel,'the front must trace the longer arc');
 assert(b.lean*sign>0&&b.a*sign<0,'lean must be into the turn');
 between(Math.abs(b.lean-Math.atan(b.sideG/9.81)),0,.035,'balance angle');
 console.log('turn',sign,{scrubMm:round((rear+front)*1000),leanDegrees:round(b.lean*180/Math.PI)})
}
{
 const {b,i,ride}=rig(8);
 i.f=1;b.air=.1;ride(.12);
 assert(b.v<8&&b.drive===0,'pedalling accelerates the bike in flight');
 const v=b.v;
 i.f=0;i.brake=true;ride(.27);
 assert(b.v>v-.12&&b.spinR<2,'braking airborne must slow the wheel, not the jump')
}
function vibration(surface){
 const {b,ride}=rig(5,{surface});let rms=0,n=0;
 ride(1.4,()=>{rms+=b.fork*b.fork;n++});
 return Math.sqrt(rms/n)
}
const smooth=vibration(road),rough=vibration(paving);
assert(rough>smooth*1.8,'paving response should differ from asphalt');
console.log('bar movement, RMS millimetres',{road:round(smooth*1000),paving:round(rough*1000)});

// UK EAPC profile. The speed threshold applies to the motor. Stronger
// pedalling or a descent can still carry the rider past the cutoff.
for(const hard of [false,true]){
 const {b,i,ride}=rig(0,{roadAssist:true});
 i.f=1;i.hard=hard;
 let peak=0;
 ride(35,()=>{
  peak=Math.max(peak,b.pow);
  assert(b.pow<=250.00001,'motor power exceeds 250 W');
  assert.equal(b.gear,3,'the road hire bike is single-speed')
 });
 assert(peak>249);
 between(mph(b.v),hard?19:14.5,hard?22:15.6,'road speed');
 if(hard)assert.equal(b.pow,0,'assist above 25 km/h');
 console.log('road assist',{hard,mph:round(mph(b.v)),peakWatts:round(peak),endWatts:round(b.pow)})
}

// A countersteer starts the lean at road speed. The grip follows the rider
// directly at walking speed or in the original game mode.
// https://www.sheldonbrown.com/gloss_cn-z.html#countersteering
for(const sign of [-1,1]){
 const {b,i,ride}=rig(6.8,{roadAssist:true});
 i.s=sign;
 let t=0,pulse=0,cross=0;
 ride(.58,dt=>{
  t+=dt;pulse=Math.max(-sign*b.steer,pulse);
  if(!cross&&sign*b.steer>0)cross=t
 });
 between(cross,.02,.10,'time to steer into the turn');
 between(pulse,.004,.031,'outward steering pulse in radians');
 assert(b.lean*sign>.25&&b.a*sign<0,'outward steering should initiate the turn');
 for(const setup of [[2,true],[6.8,false]]){
  const z=rig(setup[0],{roadAssist:setup[1]});
  z.i.s=sign;z.ride(.2,()=>assert(z.b.steer*sign>0,'direct steering must stay direct'))
 }
 console.log('road turn',sign,{crossMs:round(cross*1000),pulseDegrees:round(180*pulse/Math.PI)})
}
{
 const {b,i,ride}=rig(8,{roadAssist:true});
 i.f=1;ride(1,()=>assert.equal(b.pow,0,'no electric boost past cutoff'));
 const speed=b.v,wheel=b.wheel;
 i.f=0;ride(1.2);
 assert(b.v<speed&&b.v>speed-1,'release should coast');
 assert(b.cad<.01&&b.wheel>wheel+20,'freewheel must let the pedals stop')
}

// Pedalling and braking use one set of tyres. For the braking scale
// compare eight dry asphalt stop tests at 11–21 mph with the modeled
// bike at 18.6 mph, first rear only and then both brakes.
// https://doi.org/10.4271/2020-01-0876
for(const [f,brake] of [[-.45,false],[-1,false],[1,true]]){
 const {b,i,ride}=rig(8.3,{roadAssist:true});
 i.f=f;i.brake=brake;
 let t=0,v=b.v,left=0,right=0,peak=0,stopped=false;
 ride(4,dt=>{
  if(stopped)return;
  t+=dt;
  peak=Math.max(peak,(v-b.v)/(9.81*dt));
  left=Math.max(left,b.leftLever);right=Math.max(right,b.rightLever);
  v=b.v;stopped=v<=.16;
  assert.equal(b.pow,0,'brake must cut assistance')
 });
 assert(stopped&&left>.5);
 const g=(8.3-v)/(9.81*t);
 if(f===-.45){
  assert.equal(right,0,'a light squeeze uses the rear brake only');
  between(g,.25,.37,'rear brake deceleration in g')
 }else{
  assert(right>.7,'both levers contribute to a quick stop');
  between(g,.40,.71,'combined braking in g')
 }
 console.log('braking',{f,brake,g:round(g),peak:round(peak),left:round(left),right:round(right)})
}

// Predict relative motion at the front tyre. The street simulation
// owns the walkers and handles any actual contacts independently.
{
 const {b}=rig(6.5),H=new Int32Array(16384),N=new Int32Array(4);
 const cell=(x,n)=>((x>>1)&127)|(((n>>1)&127)<<7);
 b.y=0;
 function predict(people,{steer=0,hand=false}={}){
  H.fill(-1);b.steer=steer;
  for(const [i,p] of people.entries()){
   const k=cell(p.gx,p.gn);N[i]=H[k];H[k]=i
  }
  drive.preview(b,b.v,hand,{H,P:people,N},cell);
  assert(Number.isFinite(b.ah+b.guard));
  return b.guard
 }
 const crossing={gx:5,gn:1,vn:-1.6};
 assert(predict([crossing])>1,'somebody entering the line');
 assert.equal(predict([{...crossing,vn:1.6}]),0,'already moving away');
 assert.equal(predict([{gx:5,gn:0,gy:6}]),0,'walking on the deck above');
 assert.equal(predict([{gx:5,gn:1}]),0,'room to pass');
 assert(predict([{gx:5,gn:1,yaw:-Math.PI/2,bug:true}])>1,'pushchair ahead of walker');
 assert.equal(predict([{gx:2,gn:0}],{hand:true}),0,'manual steering');
 assert(predict([{gx:2,gn:0}])>5,'unobstructed brake controls');
 for(const sign of [-1,1]){
  const p={gx:6.29,gn:-sign*2.43};
  assert.equal(predict([p]),0);
  assert(predict([p],{steer:sign*.11})>0,'front tyre turns into the walker');
  assert.equal(predict([p],{steer:-sign*.11}),0)
 }
 // A supporter coming the other way has just begun to turn aside.
 // At this instant the projected gap at the wheel is around 68 cm.
 // Road allows room for that step to be checked or reversed.
 const turning={gx:7.56,gn:-.54,vx:-.69,vn:-.14,re:1};
 b.v=6.15;
 assert.equal(predict([turning]),0,'clear of the front tyre in Game');
 b.roadAssist=true;
 assert(predict([turning])>1,'more room for a turning supporter in Road');
 assert.equal(predict([turning],{hand:true}),0,'the rider has the bars');
 b.guard=6.4;
 assert.equal(predict([]),3.2,'release over two scans after a hard stop');
 assert.equal(predict([]),0)
}

// Enter a tight turn from rest and brake while still turning. Rapid
// acceleration used to leave more steering angle than the tyres could
// hold as speed rose. Check the combined contact force on each substep.
for(const roadAssist of [false,true])for(const wet of [0,1])for(const surface of [road,grass]){
 const {b,i,ride}=rig(.1,{roadAssist,wet,surface});
 i.f=1;i.s=1;i.hard=true;
 let lateral=0;
 function grip(){
  const longitudinal=(.41-1.15*b.fLoad)*9.81/.97;
  assert(Math.hypot(b.sideG,longitudinal)<=b.grip+.00001,'turn exceeds tyre grip');
  lateral=Math.max(lateral,Math.abs(b.sideG))
 }
 ride(5,grip);
 assert(lateral>1.9&&lateral<=4.50001,'turning force in m/s²');
 i.brake=true;ride(6,grip);
 assert.equal(b.v,0,'did not stop in the turn')
}
