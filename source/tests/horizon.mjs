// Check every reported occlusion against explicit ray/segment intersections,
// independent of the four projections and depth layers in the implementation.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const skyline=Function(readFileSync(new URL('../src/18b_0_horizon.js',import.meta.url),'utf8')+';return streetHorizon()')();
let seed=38021;
const random=()=> (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
const O={x:0,y:0,z:0};
skyline.reset(O);
assert(!skyline.hidden(192,0,0,2,2,2));
skyline.insert(10,-15,10,.8,10);
skyline.insert(12,-1,12,20,10);
assert(skyline.hidden(200,12,0,10,10,64));
assert(!skyline.hidden(11,0,0,1,1,1));
assert(!skyline.hidden(200,210,0,1,1,1));
// A gap much thinner than a bin stays open.
skyline.reset(O);
skyline.insert(10,-15,10,.018,10);
skyline.insert(10,.021,10,15,10);
assert(!skyline.hidden(200,12,0,12,12,12));
let skips=0,points=0,trials=0;
for(let scene=0;scene<45;scene++){
 const eye={x:random()*1200-600,y:random()**2*125,z:random()*1000-800};
 skyline.reset(eye);
 const walls=[];
 for(let i=0;i<26;i++){
  const angle=random()*Math.PI*2,a=angle+(random()-.5)*Math.PI*.94,c=Math.cos(a),s=Math.sin(a);
  const d=random()*350+4,x=d*Math.cos(angle),z=d*Math.sin(angle),w=6+random()*48;
  const ax=x+s*w,az=z-c*w,bx=x-s*w,bz=z+c*w,h=random()*60+4;
  skyline.insert(ax,az,bx,bz,h);
  walls.push({ax,az,dx:bx-ax,dz:bz-az,h:h-eye.y})
 }
 for(let i=0;i<980;i++){
  const a=random()*Math.PI*2,d=random()*1800,x=d*Math.cos(a),z=d*Math.sin(a),y=random()*80-15;
  const w=random()*90,h=random()*54,b=random()*90;
  trials++;
  if(!skyline.hidden(x+eye.x,y,z+eye.z,w,h,b))continue;
  skips++;
  // Prove every sampled path to the *top* of this box crosses an
  // occluder before it reaches the box. Also exercise all four edges.
  for(let j=0;j<25;j++){
   const u=x+w*(j%5-2)/2,v=z+b*(Math.floor(j/5)-2)/2;
   const covered=walls.some(({ax,az,dx,dz,h:H})=>{
    const det=u*dz-v*dx,t=(ax*dz-az*dx)/det,l=(ax*v-az*u)/det;
    return t>0&&t<1&&l>=0&&l<=1&&(y+h-eye.y)*t<H
   });
   points++;
   if(!covered)assert.fail(JSON.stringify({eye,x,y,z,w,h,b,u,v}))
  }
 }
}
assert(points>10000);
console.log('Screened',skips,'of',trials,'test boxes. All',points,'direct sightlines blocked.');
