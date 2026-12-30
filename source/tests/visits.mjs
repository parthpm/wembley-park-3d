// node source/tests/visits.mjs
// Use the real navigation, eligibility, camera projection, save and reward code.
// Simulate the browser lifecycle without needing to build a WebGL scene.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Script} from 'node:vm';
const source=name=>readFileSync(new URL('../src/'+name,import.meta.url),'utf8');
const slice=(s,a,b)=>{
 const i=s.indexOf(a),j=s.indexOf(b,i+1);
 assert(i>=0&&j>i,a+' to '+b);
 return s.slice(i,j)
};
const page=source('page.html'),nav=source('20_navigation.js'),guide=source('20d_guide.js');
const THREE=Function(readFileSync(new URL('../../data/renderer.js',import.meta.url),'utf8')+';return WPRenderer')();
const program=new Script([
 slice(page,'window.SENT=null','/* been here before:'),
 slice(page,'if(SENT){BACK=SENT','window.DOOR=0;'),
 slice(nav,'const STR=',',_wp=')+';',
 slice(source('02_terrain_sampling.js'),'function inPoly(','// Olympic Way centreline'),
 slice(source('20c_ride.js'),'const FIND=','// the mouse points'),
 source('20h_moments.js'),
 slice(nav,'const HERE=','/* The sheet is made'),
 slice(nav,'const GETOFF=','function roomAhead'),
 slice(nav,'function landAt(','function drawMap()'),
 slice(guide,'function begin()','/* a small, constant reminder'),
 slice(guide,'function viewNow()',"addEventListener('pagehide'"),
 guide.slice(guide.indexOf('function comeBack(B)')),
 slice(guide,'function guide(dt)','/* no menu:'),
 slice(source('20e_seat.js'),'SEAT.say=()=>',';if(!SEAT.walk)'),
 'begin();({FIND,found,foundOne,firstPlace,guide,toggleMap,MOM,landing,landAt})'
].join('\n'));
const noop=()=>{};
function open({local=[],back,entry,app,search='',hash='',type='navigate',mobile=false,denied=false}={}){
 const dom={},classes={toggle:noop,add:noop,remove:noop,contains:()=>false};
 const $=id=>dom[id]??={hidden:true,textContent:'',classList:classes};
 const store=values=>({
  getItem:k=>{if(denied)throw Error('storage unavailable');return values[k]??null},
  removeItem:k=>{if(denied)throw Error('storage unavailable');delete values[k]},
  setItem:(k,v)=>{if(denied)throw Error('storage unavailable');values[k]=v}
 });
 const ss={'wp-back':JSON.stringify(back)},ls={'wp-found':JSON.stringify(local),'wp-app':JSON.stringify(app)};
 const bk={x:-13,n:596,a:0,y:0,view:0},me={x:-13,n:560,y:0};
 const state={
  $,placeName:()=>'Olympic Way',location:{search,hash},performance:{getEntriesByType:()=>[{type}]},Q:new URLSearchParams(search),
  localStorage:store(ls),sessionStorage:store(ss),navigator:{},KEEP:{},addEventListener:noop,
  history:{state:entry??null,replaceState(value){this.state=value}},
  document:{body:{classList:classes},documentElement:{style:{removeProperty:noop}}},
  quiet:noop,setTimeout:noop,clearTimeout:noop,grabT:0,drawMap:noop,capture:noop,
  bk,me,V3:THREE.Vector3,cam:new THREE.PerspectiveCamera(66,16/9,.06,1200),ty:0,yaw:0,tp_:0,uPit:0,
  vel:new THREE.Vector3(),droneUp:0,dTurn:0,roll:0,aPit:0,pit:0,PL:[],hAt_:()=>0,pushOut:noop,
  clamp:(x,a,b)=>Math.max(a,Math.min(x,b)),spawn:(x,n)=>Object.assign(me,{x,n}),
  mode:'ride',setMode:m=>state.mode=m,mount:(x,n,a,y)=>Object.assign(bk,{x,n,a,y}),
  setMatch:m=>state.match=m,setSky:noop,match:true,wx:'clear',tod:14,T:1,saved:null,LIGHT:{},
  READY:true,RIDE:1,mobile,touch:mobile,MOORE:[-4,171],POD:20.8,TER:[],podO:[],s:{name:'Seat'},SEAT:{},toast:noop,
  AREA:{far:()=>0,EDGE:500,pull:(x,n)=>[x,n],TOP:250},SLO:{},REST:{},VIEW:{},WAYIN:{},HAND:{covered:()=>!$('#map').hidden},
  matchMedia:()=>({matches:true}),groundAt:()=>0,hT:()=>0,GUIDE:{},LESSON:{},place:noop,drag:false,
  swChip:noop,rescue:noop,SN:{},evenings:0,EVE:{set:()=>state.evenings++}
 };
 state.window=state;
 const api=program.runInNewContext(state),events=[];
 const reward=api.MOM.found;
 api.MOM.found=n=>{reward(n);events.push([n,$('#found').textContent])};
 return Object.assign(state,api,{events,ls,ss,frame:()=>api.guide(1/60),
  snapshot:()=>JSON.parse(ss['wp-back']),names:Array.from(api.FIND,f=>f[0])})
}
const desktop=open().names,phone=open({mobile:true}).names;
assert.equal(desktop.length,12);assert.deepEqual(phone,desktop.filter(k=>k!=='The pitch'));
const old=desktop.map(n=>n==='Union Park'?'Olympic Way':n);
const eleven=desktop.filter(n=>n!=='Union Park');
const union=s=>{Object.assign(s.bk,{x:140,n:250});s.frame()};
const first=['Union Park','1 of 12 places visited'];
const share='#at=r_-13_596_0_0_0_0_0_0_0_0_0_0_0_0_15_0_1';
for(const local of [[],old,desktop,eleven,phone]){
 const s=open({local});
 s.toggleMap();assert.equal(s.$('#mapt i').textContent,'0 of 12 places visited');s.toggleMap();
 union(s);union(s);s.foundOne('Union Park');s.foundOne('unknown');s.firstPlace();
 assert.equal(s.$('#found').textContent,first[1]);
 assert.deepEqual(s.events,[first]);assert.deepEqual(s.snapshot().f,['Union Park']);
 assert.deepEqual(JSON.parse(s.ls['wp-found']),local);
 s.toggleMap();assert.equal(s.$('#mapt i').textContent,first[1])
}
const prior=open();
for(const n of eleven)prior.foundOne(n);
const back=prior.snapshot(),app={t:Date.now(),b:JSON.stringify(back)};
for(const options of [{back,type:'reload'},{back,type:'back_forward',entry:prior.history.state},{app,search:'?app'}]){
 const s=open(options);s.firstPlace();assert.match(s.$('#found').textContent,/Resumed .*11 of 12/);
 assert.deepEqual([...s.found],eleven);assert.deepEqual(s.events,[]);
 union(s);union(s);s.foundOne('The pitch');s.foundOne('unknown');
 assert.deepEqual(s.events,[['Union Park','All 12 places visited']]);assert.equal(s.evenings,1);
 const full=open({back:s.snapshot(),type:'reload'});union(full);
 assert.equal(full.found.size,12);assert.deepEqual(full.events,[]);assert.equal(full.evenings,0)
}
// Back and Forward can reload two different outings from one tab. The most
// recent save here has 11, while this history entry has just one.
{
 const a=open({entry:{ride:1}});a.foundOne('BOXPARK');
 assert.equal(a.history.state.ride,1);
 const restored=open({type:'back_forward',back,entry:a.history.state});
 assert.deepEqual([...restored.found],['BOXPARK']);
 assert.deepEqual(restored.snapshot().f,['BOXPARK']);
 union(restored);
 assert.deepEqual(restored.events,[['Union Park','2 of 12 places visited']]);
 const forward=open({type:'back_forward',back:restored.snapshot(),entry:prior.history.state});
 assert.deepEqual([...forward.found],eleven);
 const reload=open({type:'reload',back,entry:restored.history.state});
 assert.deepEqual([...reload.found],['BOXPARK','Union Park'])
}
for(const options of [{back},{back,type:'back_forward'},{back,hash:share,type:'reload'},{back,type:'reload',search:'?shot'},
 {back,type:'reload',denied:true},{search:'?app',app:{...app,t:app.t-3600001}},
 ...[{route:undefined},{route:phone.join('|')},{f:null},{f:11},{f:old},{f:eleven.concat(eleven[0])}]
   .map(overrides=>({type:'reload',back:{...back,...overrides}}))]){
 const s=open({...options,local:eleven});union(s);assert.deepEqual(s.events,[first]);
 if(options.search==='?shot')assert.deepEqual(s.snapshot(),back)
}
// A new navigation can itself reload before the game starts saving. The
// previous session must already be gone, even after the share hash is removed.
for(const hash of ['',share]){
 const start=open({hash,back});
 const fresh=open({type:'reload',back:start.snapshot(),app,search:'?app'});
 union(fresh);assert.deepEqual(fresh.events,[first])
}
for(const mobile of [false,true]){
 const s=open({mobile});
 for(const name of s.names){
  const count=s.events.length+1,total=s.names.length;
  s.foundOne(name);s.foundOne(name);
  assert.equal(s.events.length,count);
  assert.equal(s.events.at(-1)[1],count<total?count+' of '+total+' places visited':'All '+total+' places visited');
  assert.equal(s.evenings,Number(count===total))
 }
 const other=open({back:s.snapshot(),type:'reload',mobile:!mobile});
 assert.equal(other.found.size,0);
 other.SEAT.say();other.SEAT.say();
 assert.deepEqual([...other.found],mobile?['The pitch']:[])
}
// No silent progress during warm-up, under the map, on a film or transition,
// or from the bike left behind after dismounting.
{
 const s=open();
 s.RIDE=0;union(s);s.RIDE=1;
 s.toggleMap();s.frame();s.toggleMap();
 for(const [obj,flag] of [[s.document,'hidden'],[s.SLO,'film'],[s.VIEW,'on'],[s.WAYIN,'on'],[s.REST,'on']]){
  obj[flag]=true;s.frame();obj[flag]=false
 }
 s.mode='walk';s.frame();assert.equal(s.found.size,0);
 Object.assign(s.me,{x:-24,n:493});s.frame();s.frame();s.mode='ride';s.frame();
 assert.deepEqual(s.events,[['BOXPARK','1 of 12 places visited'],['Union Park','2 of 12 places visited']])
}
for(const mode of ['walk','ride']){
 const s=open(),p=mode==='walk'?s.me:s.bk;
 s.mode=mode;
 Object.assign(p,{x:-397,n:-194,y:7});s.frame();assert.equal(s.found.size,0);
 p.y=13;s.frame();assert.deepEqual([...s.found],['White Horse Bridge']);
 Object.assign(p,{x:-8,n:273,y:2,a:Math.PI/2});s.yaw=0;
 s.cam.position.set(p.x,4,-p.n);s.cam.rotation.order='YXZ';s.frame();
 assert.equal(s.found.size,1,'steps behind');
 s.cam.rotation.y=Math.PI;s.frame();assert.equal(s.events.at(-1)[0],'The Olympic Steps');
 Object.assign(p,{x:-281,n:-1,y:16});s.cam.position.set(-281,13,1);s.cam.lookAt(-272,13,1.8);
 s.frame();assert.equal(s.found.size,2,'above the wall');p.y=11;s.frame();
 assert.equal(s.events.at(-1)[0],'Shadow Wall')
}
{
 const s=open();s.mode='drone';
 s.cam.position.set(-6,22,-281);s.cam.rotation.set(-.25,Math.PI,0,'YXZ');
 for(let i=0;i<100;i++)s.frame();
 assert.deepEqual([...s.found],['The Olympic Steps'],'one view, even when the statue is also in frame');
 s.cam.position.set(-5.5,60,-141);s.frame();assert.equal(s.found.size,1);
 s.cam.position.y=161;s.frame();assert.equal(s.events.at(-1)[0],'The top of the arch');
 s.cam.position.set(0,38,-10);s.match=false;s.frame();assert.equal(s.found.size,2);
 s.match=true;s.frame();s.SEAT.say();assert.equal(s.events.at(-1)[0],'The pitch');assert.equal(s.events.length,3)
}
// The statue is on the north terrace. Use the town's actual deck outline
// to distinguish the footway underneath from the plaza and the terrace.
{
 const stadium=source('06_wembley_stadium.js'),terrain=source('02_terrain_sampling.js');
 const D=Function('window',readFileSync(new URL('../../data/data.js',import.meta.url),'utf8')+';return window.WEMBLEY')({});
 const decks=Function('D','THREE','lerp',[
  slice(terrain,'const pts=','function inPoly('),
  slice(stadium,'const podO=',',circ=')+';',
  slice(stadium,'if(THREE.ShapeUtils.isClockWise(podO))','const wa='),
  'const '+slice(stadium,'GATE=[',',\n onTer=')+';',
  'return {TER,podO}'
 ].join('\n'))(D,THREE,(a,b,t)=>a+(b-a)*t);
 for(const [mode,x,n,eye,visible] of [
  ['drone',0,64,31,false],['drone',0,57,31,false],['walk',26.9,175.9,9.16,false],
  ['ride',-4,223,12,true],['walk',0,184.8,22.4,true],['drone',6,206,43,true]
 ]){
  const s=open();Object.assign(s,decks,{mode,match:false});
  Object.assign(mode==='walk'?s.me:s.bk,{x,n,y:eye-1.6});
  s.cam.position.set(x,eye,-n);s.cam.lookAt(-4,25.2,-171);s.frame();
  assert.deepEqual([...s.found],visible?['Bobby Moore']:[],mode+' '+[x,n,eye])
 }
}
// Resizing the viewport can move the nearer landmark outside the picture
// while another remains in it. Test both an immediate hover and a drone
// that coasts a little after the first discovery and then stops.
for(const drift of [0,.1]){
 const s=open();s.mode='drone';s.cam.position.set(-6,22,-281-drift);
 s.cam.fov=60;s.ty=Math.PI+.6111;s.cam.rotation.set(-.25,s.ty,0,'YXZ');
 s.cam.aspect=1200/580;s.cam.updateProjectionMatrix();s.frame();
 assert.deepEqual([...s.found],['The Olympic Steps']);
 s.cam.position.z=-281;
 for(const width of [1200,880,850,800]){
  s.cam.aspect=width/580;s.cam.updateProjectionMatrix();s.frame()
 }
 assert.deepEqual([...s.found],['The Olympic Steps']);
 const reload=open({type:'reload',back:s.snapshot()});
 reload.cam.fov=60;reload.cam.aspect=840/580;reload.cam.updateProjectionMatrix();
 reload.cam.rotation.copy(s.cam.rotation);reload.frame();
 assert.deepEqual([...reload.found],['The Olympic Steps']);
 // Point at the statue deliberately. A change of aim releases the hold.
 reload.ty=Math.PI;reload.uPit=.4;reload.cam.rotation.set(.24,reload.ty,0,'YXZ');reload.frame();
 assert.deepEqual([...reload.found],['The Olympic Steps','Bobby Moore'])
}
// Carrying over a dive can make a trip to the steps credit the square instead.
for(const mobile of [false,true]){
 const s=open({mobile});s.mode='drone';
 s.cam.aspect=mobile?390/844:850/580;s.cam.fov=mobile?74:60;s.cam.updateProjectionMatrix();
 for(const name of ['Spanish Steps','Square of Fame','OVO Arena Wembley','The top of the arch']){
  s.uPit=-1;s.droneUp=1.5;s.dTurn=.6;s.vel.set(-59,3,0);
  s.landAt(s.landing(name),name);
  assert.equal(s.vel.length(),0);assert.equal(s.droneUp,0);assert.equal(s.dTurn,0);
  assert(!s.found.has(name));
  s.cam.rotation.set(s.aPit+s.uPit,s.yaw,0,'YXZ');s.frame();s.frame();
  assert.equal(s.events.at(-1)?.[0],name)
 }
}
// The artwork is on the wall below Royal Route. Looking down through the
// road is not a visit. The drone's named landing must clear the floor and roof.
for(const mobile of [true,false]){
 const s=open({mobile});s.mode='drone';
 s.cam.position.set(-303,33.42,1);s.cam.lookAt(-272,12.9,1.8);s.frame();
 assert.equal(s.found.size,0);
 s.groundAt=()=>11.42;
 s.landAt(s.landing('Shadow Wall'),'Shadow Wall');
 assert(s.cam.position.y>=12.72&&s.cam.position.y<=13.05);
 s.cam.rotation.set(s.pit,s.yaw,0,'YXZ');s.frame();
 assert.deepEqual([...s.found],['Shadow Wall']);
 s.cam.position.set(-397,8,194);s.frame();assert.equal(s.found.size,1);
 s.cam.position.y=18;s.frame();assert.equal(s.events.at(-1)[0],'White Horse Bridge')
}
// Use the real map label placement and hit testing. The phone has a match
// button on some devices but no separate pitch entry in its collection.
const map=new Script(slice(nav,'function drawMap()',"$('#mini').onclick=toggleMap")+';drawMap()');
for(const mobile of [true,false])for(const match of [true,false]){
 const s=open({mobile}),labels=new Map(),canvas=s.$('#mapc');
 const g=new Proxy({measureText:t=>({width:t.length*8}),fillText:(k,x,y)=>labels.set(k,[x,y])},
  {get:(target,key)=>target[key]??noop});
 canvas.getContext=()=>g;canvas.getBoundingClientRect=()=>({width:1650,height:1500,left:0,top:0});
 s.AREA.pull=(x,n)=>[x,n];s.SEAT.can=()=>true;s.SEAT.enter=()=>s.entered=true;
 Object.assign(s,{match,TR:{n0:1000},GH:1700,GW:1300,devicePixelRatio:1,AIR:{ask:noop},_mi:null,audioOn:noop});
 s.toggleMap();map.runInNewContext(s);
 for(const name of phone)assert(labels.has(name),'missing '+name);
 if(match||!mobile){
  const [clientX,clientY]=labels.get(match?'Watch the final':'The pitch');
  canvas.onclick({clientX,clientY});
  assert.equal(!!s.entered,match);assert.equal(s.found.size,0);
  if(!match)assert.match(s.$('#about').textContent,/Match day/);
  else{s.toggleMap();s.SEAT.say();assert.equal(s.$('#mapt i').textContent,mobile?'0 of 11 places visited':'1 of 12 places visited')}
 }
}
// On a 568 x 320 phone, a bike parked west of the stadium lies beneath
// the left hand side of Watch the final. Check the whole button, including
// the rounded ends, then verify a separate bike pin still works.
for(const dpr of [1,2])for(const mobile of [true,false]){
 const s=open({mobile}),canvas=s.$('#mapc');
 let badge,pin,selected;
 const g=new Proxy({measureText:t=>({width:t.length*6*dpr}),
  roundRect:(x,y,w,h)=>{badge=[(x+w/2)/dpr,(y+h/2)/dpr,w/dpr,h/2/dpr]}
 },{get:(target,key)=>target[key]??noop});
 canvas.getContext=()=>g;canvas.getBoundingClientRect=()=>({width:255,height:234,left:0,top:0});
 s.AREA.pull=(x,n)=>[x,n];s.SEAT.can=()=>true;s.SEAT.enter=()=>selected='match';
 Object.assign(s,{mode:'walk',TR:{n0:1000},GH:1700,GW:1300,devicePixelRatio:dpr,
  AIR:{ask:noop},_mi:null,audioOn:noop,STANDS:[],hyp2:Math.hypot,
  bikePin:(g,x,y)=>{pin=[x/dpr,y/dpr]},jump:f=>f(),changeTravel:()=>selected='bike'
 });
 Object.assign(s.me,{x:-158,n:218.7});Object.assign(s.bk,{x:-160,n:10});
 s.toggleMap();map.runInNewContext(s);
 const tap=(clientX,clientY)=>{
  selected=null;s.$('#map').hidden=false;canvas.onclick({clientX,clientY});return selected
 };
 const [x,y,w,h]=badge;
 for(const dx of [0,28,w/2-1])for(const side of [-1,1])
  assert.equal(tap(x+dx*side,y),'match');
 assert.equal(tap(x,y+h-1),'match');assert.equal(s.found.size,0);
 Object.assign(s.bk,{x:200,n:590});map.runInNewContext(s);
 assert.equal(tap(...pin),'bike');assert.equal(s.found.size,0);
 // A short landscape viewport with browser controls showing can leave
 // fewer pixels than the width of the match badge between landmarks.
 canvas.getBoundingClientRect=()=>({width:190,height:176,left:0,top:0});
 Object.assign(s,{landing:k=>k,landAt:(L,k)=>selected=k,roomAhead:noop});
 map.runInNewContext(s);
 const z=176/1350;
 for(const name of ['Shadow Wall','The top of the arch']){
  const [,x,n]=s.FIND.find(f=>f[0]===name);
  assert.equal(tap(95+(x+45)*z,88+(307-n)*z),name)
 }
 assert.equal(tap(95+45*z,88+(307-10)*z),'match')
}
console.log('Verified fresh and resumed outings, mobile totals, map clicks, movement checks, overlaps and final rewards.');
