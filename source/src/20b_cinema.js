/* ---------- the film: ten directed shots, one after the other. The hours are the real clock of 16 May (sunset 20:48) ---------- */
const sm5=k=>k*k*k*(k*(k*6-15)+10),mixA=(a,b,k)=>a.map((q,i)=>lerp(q,b[i],k)),spl=P=>{const c=new THREE.CatmullRomCurve3(P.map(p=>v(...p)),false,'centripetal'),o=new V3();return k=>{c.getPoint(clamp(k,0,1),o);return[o.x,o.y,-o.z]}};
const SHOTS=[
{/* Match-day walk-up */d:13,tod:14.2,wx:'clear',m:1,look:'Kodak warm',fov:30,ap:.25,f:16,hand:1,pos:k=>[lerp(-15.5,-13.5,k),0,lerp(545,522,k),2.15],tgt:k=>[-8,lerp(15,20,k),200]},
{/* Drone reveal */d:15,tod:18.6,wx:'clear',m:1,look:'Teal and orange',fov:38,pos:(p=>k=>p(sm5(k)))(spl([[-14,5,640],[-15,14,600],[-17,62,540],[-22,118,450]])),tgt:(p=>k=>p(sm5(k)))(spl([[-14,4,560],[-13,8,480],[-8,30,250],[0,55,60]]))},
{/* Up the Olympic Steps */d:12,tod:15.6,wx:'cloud',m:1,look:'Natural',fov:42,ap:.15,f:26,pos:k=>[-13.4,lerp(6.2,16.8,sm5(k)),lerp(279,238,sm5(k))],tgt:k=>[-5,lerp(17,38,sm5(k)),150]},
{/* Under the arch */d:14,tod:19.9,wx:'clear',m:1,look:'Kodak warm',fov:40,pos:k=>{const a=lerp(2.35,.95,sm5(k));return[Math.cos(a)*235,96+22*Math.sin(k*3.14),20+Math.sin(a)*235]},tgt:()=>[0,74,55]},
{/* Through the roof */d:14,tod:20.6,wx:'clear',m:1,look:'Teal and orange',fov:44,pos:(p=>k=>p(sm5(k)))(spl([[-95,165,215],[-40,128,40],[-8,82,-12],[26,33,-38]])),tgt:(p=>k=>p(sm5(k)))(spl([[0,70,20],[0,40,0],[-6,18,5],[-24,24,30]]))},
{/* Train arrival */d:15,tod:9.4,wx:'clear',m:0,look:'Cool documentary',fov:40,ap:.10,f:30,hand:.6,train:1,pos:k=>[lerp(-62,-57,k),7.2,lerp(853.5,851,k)],tgt:()=>[-8,6.7,823]},
{/* Wet evening */d:13,tod:21.2,wx:'rain',m:1,look:'Teal and orange',fov:32,ap:.28,f:17,pos:k=>[lerp(-21,-7,k),0,lerp(431,425,k),.75],tgt:k=>[lerp(-9,-7,k),14,220]},
{/* Sunset time-lapse */d:16,tod:19.4,todEnd:22,wx:'clear',m:1,look:'Kodak warm',fov:36,pos:k=>[lerp(150,128,k),92,lerp(470,462,k)],tgt:()=>[-6,52,60]},
{/* Follow a bus */d:15,tod:15,wx:'clear',m:0,look:'Natural',fov:44,ap:.3,f:14,bus:1},
{/* Aerial orbit */d:18,tod:18.4,wx:'clear',m:1,look:'Natural',fov:34,pos:k=>{const a=lerp(.55,1.55,k);return[Math.cos(a)*520,230,120+Math.sin(a)*520]},tgt:()=>[-10,30,150]}];/* the last one ends high over Olympic Way, facing the arch */
const cs={i:-1,t:0,play:false};let saved=null;
/* where one was, and in which light: the film brings one back there (endFilm) */const here_=()=>({tod:LIGHT.on?LIGHT.b:tod,wx,match,ride:mode==='ride'?[bk.x,bk.n,bk.a,bk.y,bk.view]:null,fly:mode==='drone'?[(VIEW.on?VIEW.p:cam.position).clone(),(VIEW.on?VIEW.q:cam.quaternion).clone()]:null});
function playShot(i){if(!saved)saved=here_();LIGHT.on=false;if(mode!=='cine')setMode('cine');const s=SHOTS[i];Object.assign(cs,{i,t:0,play:true,veh:null,cut:false});setLook(s.look);tod=s.tod;wx=s.wx;setMatch(s.m===1);if(s.train){const tr=trains.filter(t=>t.stop>=0)[0];if(tr){T=trainClock(tr,-7)}}document.body.classList.add('film')}
function trainClock(t,lead){const len=t.cars.length*t.L,run=t.S[t.S.length-1]+len*1.2,per=run/t.v+58,sh=t.dir>0?t.stop+len/2:(t.S[t.S.length-1]-t.stop)+len/2;return Math.ceil(T/per)*per+per-t.off*per%per+sh/t.v+5+lead}
function stopCine(){cs.play=false;/* on a wide screen the menus come back when the dark bars are gone (20k_passage.js), not on top of them */if(!(grade.uniforms.bar.value>.01))document.body.classList.remove('film');setDof(false);look.ev=1;if(saved){const s=saved;saved=null;tod=s.tod;wx=s.wx;setLook('Natural');setMatch(s.match)}}
function cine(dt){if(!cs.play)return;const u=grade.uniforms;u.bar.value+=((innerWidth>innerHeight?Math.max(0,.5-.5*(innerWidth/innerHeight)/2.39):0)-u.bar.value)*(1-Math.exp(-dt*4));
 cs.t+=dt;const s=SHOTS[cs.i],d=s.d,k=Math.min(1,cs.t/d);
 let p,q;if(s.bus){if(!cs.veh)cs.veh=VT.filter(c=>c.len>10).sort((a,b)=>Math.hypot(a.x+20,a.z+700)-Math.hypot(b.x+20,b.z+700))[0];const c=cs.veh,a=c.a+lerp(.62,.95,k),r=lerp(15,13,k);const w=[c.x+Math.cos(a)*r,(c.y||0)+lerp(2.6,4.2,k),-(c.z)+Math.sin(a)*r];cs.bp=cs.t<.1?w:mixA(cs.bp||w,w,1-Math.exp(-dt*2));p=cs.bp;q=[c.x,(c.y||0)+2.2,-c.z]}else{p=s.pos(k);q=s.tgt(k)}
 if(p.length>3)p=[p[0],hT(p[0],p[2])+p[3],p[2]];cam.position.set(p[0],p[1],-p[2]);const h=s.hand||.18,w=T;_a.set(q[0],q[1],-q[2]);const D0=cam.position.distanceTo(_a);_a.x+=(Math.sin(w*1.3)+.5*Math.sin(w*2.9+1))*.0028*h*D0;_a.y+=(Math.sin(w*1.7+2)+.5*Math.sin(w*3.7))*.0022*h*D0;cam.up.set(0,1,0);cam.lookAt(_a);cam.rotateZ(Math.sin(w*.9)*.0025*h);const pf=innerWidth<innerHeight?1.5:1;cam.fov=s.fov*pf;cam.updateProjectionMatrix();
 if(s.todEnd){tod=lerp(s.tod,s.todEnd,k);setSky()}setDof(!!s.ap&&!touch);dof.uniforms.foc.value=s.f||30;dof.uniforms.ap.value=(s.ap||0);look.ev=clamp(Math.min(cs.cut?1:cs.t/.7,cs.i<SHOTS.length-1?(d-cs.t)/.7:1),0,1);renderer.toneMappingExposure=expo*look.ev;
 if(k>=1){if(cs.i<SHOTS.length-1)playShot(cs.i+1);else endFilm(true)}}
setMode('orbit');
