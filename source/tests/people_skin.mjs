// node source/tests/people_skin.mjs
// Bound unmarked skin colour under identical illumination. No WebGL context needed.
// Contact shadows, facial features, local blush, hair, normals and specular are separate.
import fs from 'node:fs';
import assert from 'node:assert/strict';
const read=f=>fs.readFileSync(f,'utf8'),s=read('source/src/17_people.js'),w={};
Function('window',read('data/people.js'))(w);
const {av,face}=w.WPPL,body=JSON.parse(s.match(/const BODYT=(.*);/)[1]);
const linear=h=>h.slice(1).match(/../g).map(c=>{const v=parseInt(c,16)/255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});
const palette=s.match(/SKIN=\[(.*?)\]\.map/)[1].match(/#\w{6}/g).map(linear);
assert.equal(palette.length,10);
assert.equal(av.length,29);
const lum=([r,g,b])=>.3*r+.6*g+.1*b;
const [,limit,gain]=s.match(/vec3 R_=vec3\(1\.\+([.\d]+)\*clamp\(\(value-1\.\)\*([.\d]+),-1\.,1\.\)\)/);
assert(s.includes('float value=dot(c,lum)/dot(bs,lum)'));
assert(s.includes('gSk*mix(.24,.11,mark)'));
assert(s.includes('if(Fc.w>.86&&Fc.z>.5&&fract(sd*37.)'));
assert(s.includes('uFine>0.&&Fc.w>.86&&fcd<62.5'));
for(const a of av)assert.equal(a.fc[3]<.86,a.n.includes('_Child_'));
const clamp=x=>Math.max(-1,Math.min(1,x));
function skin(t,bs,c){
 const value=lum(c)/lum(bs),r=1+limit*clamp((value-1)*gain);
 return t.map((v,i)=>r*(v*.76+lum(t)*[1.05,1,.97][i]*.24));
}
// Linear RGB to CIELAB, D65 reference white. These two illuminants are model inputs.
const lights={sun:[1.22,1.14,1.03],shade:[.22,.26,.32]};
function lab(col,light){
 const [r,g,b]=col.map((v,i)=>v*light[i]);
 const f=x=>x>(6/29)**3?Math.cbrt(x):x*(29/6)**2/3+4/29;
 const x=f((.4124564*r+.3575761*g+.1804375*b)/.95047);
 const y=f(.2126729*r+.7151522*g+.072175*b);
 const z=f((.0193339*r+.119192*g+.9503041*b)/1.08883);
 return [116*y-16,500*(x-y),200*(y-z)];
}
const delta=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
for(const [name,light] of Object.entries(lights)){
 let worst=0,count=0;
 for(const a of av){
  const limb=linear(body[a.n][4]),head=linear(face.head[a.n]||body[a.n][4]);
  // With no facial feature the shader response to the source luminance is monotonic.
  // Bracket every possible texel, including both generated legs and the late face pictures.
  for(const tint of palette)for(let mask=0;mask<8;mask++){
   const tone=tint.map((v,i)=>+v.toFixed(4)*(1+((mask>>i&1)-.5)*[.12,.09,.13][i]));
   // Face and neck use head. Arms, hands, knees and shins use limb.
   const colors=[head,limb].flatMap(bs=>[[0,0,0],[1,1,1]].map(c=>lab(skin(tone,bs,c),light)));
   for(const a of colors)for(const b of colors)worst=Math.max(worst,delta(a,b));
   count++;
  }
 }
 console.log(name,count,'cases, max base colour difference',worst.toFixed(3),'CIE76');
 assert(worst<1);
}
