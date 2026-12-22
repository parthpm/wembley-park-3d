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
const Q=new URLSearchParams(location.search),mobile=matchMedia('(pointer:coarse)').matches;
const tick=async m=>{if(SLO.on){const e=$('#late');if(e){e.hidden=false;e.firstChild.textContent=m;e.lastChild.style.width=Math.min(97,++SLO.k/14*100)+'%'}return}$('#msg').textContent=m;window.LP?.();return new Promise(r=>setTimeout(r,16))};
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),sst=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
let _s=7;const rnd=()=>{_s=(_s*16807)%2147483647;return _s/2147483647};
const hash=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return((h>>>0)%10007)/10007};

