import * as THREE from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {FullScreenQuad} from 'three/addons/postprocessing/Pass.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const D=window.WEMBLEY,$=s=>document.querySelector(s),V3=THREE.Vector3,C=THREE.Color;
const Q=new URLSearchParams(location.search);
/* how much to ask of this device. 0: everything. 1: phones and tablets, and any browser whose last try did not live to the end: lighter pictures, no city beyond the site.
   2: two tries failed: fewer people and trees, plain windows. A page that dies leaves its mark behind, so it never dies the same way over and over. */
let keepLite=false;/* After the second graphics loss the next page needs the lighter town. Neither the timer in 22_late nor pagehide may clear that request. */
const touch=matchMedia('(pointer:coarse)').matches,FAILS=(()=>{const n=KEEP.fails;try{if(!Q.has('shot'))localStorage.setItem('wpu-try',JSON.stringify({n:n+1,t:Date.now()}))}catch{return 0}return n})(),
 LITE=Q.has('lite')?Q.get('lite')==='0'?0:+Q.get('lite')||1:Math.min(2,(touch||KEEP.weak/* a weak computer: keep.js */?1:0)+FAILS),mobile=LITE>0,lived=()=>{if(keepLite)return;try{localStorage.removeItem('wpu-try')}catch{}};
addEventListener('pagehide',()=>{if(performance.now()<6e4)lived()});// closed or reloaded by hand: not a failure
/* died twice even in the lightest form: stop here and say so, instead of dying again until the browser gives up on the page */
if(FAILS>1&&touch&&!Q.has('lite')){lived();$('#msg').textContent='This browser ran out of memory. Close other tabs and try again, or open this page on a computer.';window.ENT?.stop();const b=document.createElement('button');b.textContent='Try again';b.className='again';$('#msg').after(b);await new Promise(r=>b.onclick=()=>{try{localStorage.setItem('wpu-try',JSON.stringify({n:2,t:Date.now()}))}catch{}b.remove();$('#load').classList.remove('stop');r()})}
const tick=async m=>{if(window.STOPPED)return new Promise(()=>{});if(SLO.on)return;$('#msg').textContent=m;window.LP?.();/* let the browser paint, but not more than ten times a second */if(performance.now()-tick.t<tick.gap*2)return;return tick.air()};
/* A real pause: a timer's turn, in which the browser also passes on what has come over the line. Without one the opening film starves while the town is begun, and Safari asks for most of it a second time. A tab that is
   not looked at gets one timer a second, so there a message has to do;  where no film comes (DOOR), too: one timer after another waits 4 ms each. There the pauses are also fewer: in each of them the browser draws the
   page anew and waits for the card, which is busy with programs: 10 ms, now and then 100, a third of a second in all. stage.cjs puts these between the files of the first part and between the steps of the longest ones */
tick.air=()=>new Promise(r=>{const f=()=>{tick.t=performance.now();r()};if(!document.hidden&&!window.DOOR)return void setTimeout(f);const c=new MessageChannel();c.port1.onmessage=f;c.port2.postMessage(0)});tick.t=tick.from=performance.now();tick.gap=window.DOOR?300:50;
/* lengths for whatever is asked every frame: Math.hypot is ten times as slow and leaves litter behind */const hyp2=(x,y)=>Math.sqrt(x*x+y*y),hyp3=(x,y,z)=>Math.sqrt(x*x+y*y+z*z);
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),sst=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
let _s=7;const rnd=()=>{_s=(_s*16807)%2147483647;return _s/2147483647};
const hash=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return((h>>>0)%10007)/10007};

