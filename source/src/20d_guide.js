/* ---------- guide: teaches one thing at a time, by doing; always shows somewhere to go; never leaves you stuck ---------- */
const GUIDE={i:{ride:0,drone:0},t:0,ok:0,gap:.9,use:0,idle:0,stuck:0,cur:'',seen:{},look:0};
{const load=()=>{try{return JSON.parse(localStorage.getItem('wp-guide')||'{}')}catch{return{}}};const s=load();GUIDE.i.ride=s.ride||0;GUIDE.i.drone=s.drone||0}
const saveGuide=()=>{try{localStorage.setItem('wp-guide',JSON.stringify(GUIDE.i))}catch{}};
const turning=()=>keys.KeyA||keys.KeyD||keys.ArrowLeft||keys.ArrowRight||T-dLook<.15;
// each lesson: keys to show, words, what counts as doing it, how long to wait before moving on anyway
const LESSON={ride:[{k:['W'],t:'Hold to ride',on:()=>bk.v>2.2,need:.5},{k:['A','D'],t:'Steer, or just move the mouse',on:turning,need:.7,skip:4.5},{k:['Tab'],t:'Switch to the drone. Press it again to get back on the bike',on:()=>false,need:9,skip:5,big:1},{k:['S'],t:'Brake',on:()=>keys.KeyS||keys.ArrowDown||mb.back,need:.25,skip:5}],
 drone:[{k:['W'],t:'Hold to fly',on:()=>vel.length()>5&&(keys.KeyW||keys.ArrowUp||mb.go),need:.5},{k:['A','D'],t:'Turn, or just move the mouse',on:turning,need:.7,skip:4.5},{k:['Space','C'],t:'Up and down',on:()=>keys.Space||keys.KeyC||keys.KeyE||keys.KeyQ,need:.5,skip:5},{k:['Tab'],t:'Back to the bike',on:()=>false,need:9,skip:6}]};
const LIT={W:['KeyW','ArrowUp'],A:['KeyA','ArrowLeft'],D:['KeyD','ArrowRight'],S:['KeyS','ArrowDown'],Space:['Space','KeyE'],C:['KeyC','KeyQ'],E:['KeyE'],Tab:['Tab'],R:['KeyR']};
function tip(id,k,t){const o=$('#tip');if(GUIDE.cur!==id){GUIDE.cur=id;o.classList.remove('done');o.textContent='';for(const q of k){const b=document.createElement('kbd');b.textContent=q;o.append(b)}const s=document.createElement('span');s.textContent=t;o.append(s);o.classList.toggle('show',!!id)}for(const b of o.querySelectorAll('kbd'))b.classList.toggle('on',(LIT[b.textContent]||[]).some(c=>keys[c]))}
$('#sw').onclick=()=>{setMode(mode==='drone'?'ride':'drone');el.focus();audioOn();capture()};
function rescue(dt){const G=GUIDE;if(mode!=='ride'||!bk.push||bk.air>0||T-(bk.pn||-9)<1.5||G.x===undefined||Math.hypot(bk.x-G.x,bk.n-G.n)>3){if(mode!=='ride'||G.x===undefined||Math.hypot(bk.x-G.x,bk.n-G.n)>3){G.x=bk.x;G.n=bk.n;G.stuck=0}else G.stuck=Math.max(0,G.stuck-dt*(bk.push?1:3));return}
 G.stuck+=dt;if(G.stuck>9){G.stuck=0;const r=clearSpot(bk.x,bk.n,bk.a,bk.y)||toRoad(bk.x,bk.n,bk.a);if(r){mount(...r);bk.esc=null;G.x=undefined;toast('Back on the road')}}}
function guide(dt){if(!window.RIDE)return;const G=GUIDE,L=LESSON[mode];place(dt);swChip();rescue(dt);if(touch||!L||document.body.classList.contains('clean')||!$('#map').hidden||!$('#keys').hidden/* all keys are on show already */){if(G.cur)tip('',[],'');return}
 const input=Object.keys(keys).some(k=>keys[k])||T-dLook<.3||mb.go||mb.back;G.idle=input?0:G.idle+dt;
 // wedged against something with the pedals turning: offer a way out; rescue() takes it in the end
 if(mode==='ride'&&G.stuck>5){tip('stuck',['R'],'Back to the road');return}
 if(match&&nearGate()){tip('seat',['E'],'Take a seat for the match');return}
 if(G.gap>0){G.gap-=dt;return}const q=L[G.i[mode]];
 if(!q){// everything learned: stay quiet unless they stop and seem lost
  if(G.idle>8&&(mode==='ride'?Math.abs(bk.v)<.3:vel.length()<.6))tip('idle'+mode,L[0].k,L[0].t);else if(G.cur)tip('',[],'');return}
 tip(mode+G.i[mode],q.k,q.t);G.t+=dt;if(q.on())G.use+=dt;if(G.use>=q.need||q.skip&&G.t>q.skip){$('#tip').classList.add('done');G.i[mode]++;saveGuide();G.t=G.use=0;G.gap=.55;setTimeout(()=>{if(GUIDE.gap>0||!LESSON[mode]?.[GUIDE.i[mode]])tip('',[],'')},420)}}
/* no menu: the page opens in the saddle. The first key or click also wakes the sound and takes the mouse */
function begin(){document.body.classList.toggle('fresh',!touch);bk.view=0;camInit=true;setMode('ride');const wake=e=>{if(e.type==='keydown'&&(e.metaKey||e.ctrlKey||e.altKey||e.code==='Escape'))return;removeEventListener('keydown',wake,true);removeEventListener('pointerdown',wake,true);audioOn();el.focus();if(e.type==='keydown'||e.target===el)capture()};addEventListener('keydown',wake,true);addEventListener('pointerdown',wake,true);
 /* phones let sound begin only when the finger is lifted again: ask at every touch while it does not run, also later, when a call or another app has stopped it */const ear=()=>{if(!muted&&AC?.state!=='running')audioOn()};for(const k of['pointerup','touchend','click','keydown'])addEventListener(k,ear,true)}
/* a small, constant reminder of the other way to get around */
let swMode='';function swChip(){const o=$('#sw'),on=!mobile&&(mode==='ride'||mode==='drone')&&!document.body.classList.contains('clean');if(o.hidden===on)o.hidden=!on;if(on&&swMode!==mode){swMode=mode;o.querySelector('span').textContent=mode==='ride'?'Switch to drone':'Back to the bike'}}
/* somewhere to go: the nearest place not yet visited, marked in the world */
const WAY={f:null,x:0,y:0,t:0};
function place(dt){const o=$('#way');const go=(mode==='ride'||mode==='drone')&&!document.body.classList.contains('clean')&&$('#map').hidden;if(!go){o.hidden=true;return}const px=mode==='ride'?bk.x:cam.position.x,pn=mode==='ride'?bk.n:-cam.position.z;
 if((WAY.t-=dt)<0||!WAY.f||found.has(WAY.f[0])){WAY.t=2.5;let b=null,bd=1e9;for(const f of FIND)if(!found.has(f[0])){const d=Math.hypot(f[1]-px,f[2]-pn)+(f===WAY.f?-60:0);if(d<bd){bd=d;b=f}}WAY.f=b}
 if(!WAY.f){o.hidden=true;return}const f=WAY.f,d=Math.hypot(f[1]-px,f[2]-pn);if(mode==='drone'&&d<f[3]+12&&cam.position.y<90&&!found.has(f[0]))foundOne(f[0])
 _a.set(f[1],hT(f[1],f[2])+(d>140?16:7),-f[2]).applyMatrix4(cam.matrixWorldInverse);const back=_a.z>0;_a.applyMatrix4(cam.projectionMatrix);let x=_a.x,y=_a.y;if(back){x=-x;y=-.2;if(Math.abs(x)<.9)x=Math.sign(x||1)*.9}const off=back||Math.abs(x)>.88;x=clamp(x,-.88,.88);y=clamp(y,-.3,$('#tip').classList.contains('show')?.40:.62);const k=WAY.on?1-Math.exp(-dt*(off!==WAY.off?6:18)):1;WAY.x+=(x-WAY.x)*k;WAY.y+=(y-WAY.y)*k;WAY.on=1;WAY.off=off;o.hidden=false;const sd=off?Math.sign(x):0;o.style.transform=`translate(${sd?sd>0?-100:0:-50}%,-100%) translate(${(sd?sd>0?innerWidth-16:16:(WAY.x+1)/2*innerWidth).toFixed(1)}px,${((1-WAY.y)/2*innerHeight).toFixed(1)}px)`;const s=f[0]+'|'+(d<100?Math.round(d/5)*5:Math.round(d/10)*10)+'|'+(off?(x<0?-1:1):0);if(WAY.s!==s){WAY.s=s;const[n,m,e]=s.split('|');o.querySelector('b').textContent=n;o.querySelector('i').textContent=m+' m';o.dataset.side=e}}
