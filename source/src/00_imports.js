import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {FullScreenQuad} from 'three/addons/postprocessing/Pass.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {mergeGeometries,toCreasedNormals} from 'three/addons/utils/BufferGeometryUtils.js';

const D=window.WEMBLEY,$=s=>document.querySelector(s),V3=THREE.Vector3,C=THREE.Color;
const Q=new URLSearchParams(location.search);
/* how much to ask of this device. 0: everything. 1: phones and tablets, and any browser whose last try did not live to the end: lighter pictures, no city beyond the site.
   2: two tries failed: fewer people and trees, plain windows. A page that dies leaves its mark behind, so it never dies the same way over and over. */
const touch=matchMedia('(pointer:coarse)').matches,FAILS=(()=>{try{const k='wpu-try',a=JSON.parse(localStorage.getItem(k)||'null'),n=a&&Date.now()-a.t<9e5?a.n:0;if(!Q.has('shot'))localStorage.setItem(k,JSON.stringify({n:n+1,t:Date.now()}));return n}catch{return 0}})(),
 LITE=Q.has('lite')?+Q.get('lite')||1:Math.min(2,(touch?1:0)+FAILS),mobile=LITE>0,lived=()=>{try{localStorage.removeItem('wpu-try')}catch{}};
addEventListener('pagehide',()=>{if(performance.now()<6e4)lived()});// closed or reloaded by hand: not a failure
/* died twice even in the lightest form: stop here and say so, instead of dying again until the browser gives up on the page */
if(FAILS>1&&touch&&!Q.has('lite')){lived();$('#msg').textContent='This browser ran out of memory. Close other tabs and try again, or open this page on a computer.';window.ENT?.stop();const b=document.createElement('button');b.textContent='Try again';b.className='again';$('#msg').after(b);await new Promise(r=>b.onclick=()=>{try{localStorage.setItem('wpu-try',JSON.stringify({n:2,t:Date.now()}))}catch{}b.remove();$('#load').classList.remove('stop');r()})}
const tick=async m=>{if(window.STOPPED)return new Promise(()=>{});if(SLO.on){const e=$('#late');if(e){e.hidden=false;e.firstChild.textContent=m;e.lastChild.style.width=Math.min(97,++SLO.k/14*100)+'%'}return}$('#msg').textContent=m;window.LP?.();/* let the browser paint, but not more than ten times a second, and without a timer's minimum wait */const t=performance.now();if(t-tick.t<100)return;tick.t=t;return new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=()=>r();c.port2.postMessage(0)})};tick.t=0;
/* lengths for whatever is asked every frame: Math.hypot is ten times as slow and leaves litter behind */const hyp2=(x,y)=>Math.sqrt(x*x+y*y),hyp3=(x,y,z)=>Math.sqrt(x*x+y*y+z*z);
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),sst=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
let _s=7;const rnd=()=>{_s=(_s*16807)%2147483647;return _s/2147483647};
const hash=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return((h>>>0)%10007)/10007};

