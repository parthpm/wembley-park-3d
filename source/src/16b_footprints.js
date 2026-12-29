/* At the foot of a wall a horizontal surface sees roughly half the sky.
   The cosine-weighted fraction hidden at a distance d from an infinitely
   long wall of height h is (1 - d / sqrt(d² + h²)) / 2. Use a shorter
   effective height for small objects, soften the corners, and allow for
   light from the surfaces themselves. This term stays anchored to the
   ground even if the object is just outside the picture.

   The existing street-mark tiles already follow the terrain and have
   space for the two radii, the intensity and the falloff. A negative
   first radius denotes a round post. No extra sampler or render pass. */
function markFeet(emit){
 const forms={
  // full length and depth, effective height, strength at contact
  cbench:[2.4,.46,.24,.35],seatblock:[.55,.55,.21,.33],seatlong:[2.55,.56,.25,.34],
  groveSeat:[2.65,.55,.24,.37],bakeryBed:[4.18,1.68,.27,.36],splayBed:[8.16,1.68,.27,.36],
  seatplanter:[4.6,1.7,.28,.34],corten:[3.2,1.3,.27,.33],sleeperbed:[2.6,1.25,.24,.31],
  trough:[2.3,.8,.26,.33],boxplant:[1.5,1.5,.32,.38],roundpot:[1.04,-1.04,.28,.35],
  bench:[1.52,.34,.35,.22],beam:[3.05,.48,.23,.28],picnic:[1.67,1.05,.39,.18],
  bin:[.51,-.51,.21,.34],bollard:[.18,-.18,.105,.34],bollardk:[.25,-.25,.12,.36],
  cbollard:[.32,-.32,.18,.32],mapblock:[2,.52,.29,.35]
 };
 const mark=(x,n,a,y,s,l,d,h,strength)=>{
  const ground=hG(x,n),rise=PAVE_H(x,n);
  // A different level of a shop, deck or flight of steps is not ground.
  if(!(Math.abs(y-ground-rise)<.072&&s>0))return;
  const soft=s*h,pad=soft*2.35;
  const r=s*d*.5,w=s*l*.5;
  emit('foot',x,n,a,2*(Math.abs(r)+pad),2*(w+pad),[r,w,strength],-5-soft,.013,rise)
 };
 for(const item of PITEMS){
  const [k,x,n,a,y,s]=item;
  if(n<24||n>788||x< -323||x>185)continue;
  const b=Object.hasOwn(forms,k)?forms[k]:typeof k==='string'&&k.startsWith('doodle')?forms.mapblock:null;
  if(b)mark(x,n,a,y,s,...b)
 }
 for(const [x,n,y]of MASTS)mark(x,n,0,y,1,MAST_R*2,-MAST_R*2,.18,.39);
 for(const [x,n]of HVM)mark(x,n,0,hT(x,n),1,.76,1.45,.32,.33);
 for(const t of TREES){
  const [x,n,h,y]=t;
  if(y!==undefined||!(n>275&&n<740&&x> -80&&x<32))continue;
  const d=Math.min(.55,h*.032);
  mark(x,n,0,hT(x,n),1,d,-d,.23,.34)
 }
}
const atFoot=`if(vC.a< -5.){
 vec2 q=abs(vD-4.);
 float d=vC.x<0.?max(0.,length(q)+vC.x):length(max(q-vC.xy,vec2(0.)));
 float h=-5.-vC.a;
 float f=1.-d*inversesqrt(d*d+h*h);
 float k=vC.z*f*(1.-smoothstep(1.55*h,2.32*h,d));
 k*=1.-smoothstep(21.,54.,length(cameraPosition-vW));
 gl_FragColor=vec4(0.,0.,0.,k*(1.-.24*uWet));
 return;
}`;
const markSpacing=nm=>nm==='solid'?2.2:nm==='foot'?1.10:.6;

// The pits in the photo of the benches are pale, roughly the colour of
// the path, in neat rows. A fine grit fill and a narrow rim are estimates.
// The dark iron grates on the main avenue are separate.
function marketPits(emit){
 for(const [x,n,,y]of TREES)if(y===undefined&&inMarketSquare(x,n)){
  const w=hash('grit'+x+','+n);
  emit('treeBed',x,n,.027+Math.floor(w*4)*Math.PI*.5,1.55,1.55,
   [.91+w*.18,.93+w*.14,.97+w*.06],0,.011,PAVE_H(x,n))
 }
}
function marketStone(g){
 // One texel is roughly six millimetres. Draw into the first cell of
 // the sheet without thousands of canvas calls. Keep the town RNG intact.
 const im=g.createImageData(256,256),b=im.data;
 let r=73691;
 const random=()=>((r=Math.imul(1664525,r)+1013904223|0)>>>0)/4294967296;
 for(let y=0,i=0;y<256;y++)for(let x=0;x<256;x++){
  const u=x-128,v=y-128,d=u*u+v*v,edge=Math.min(x,y,255-x,255-y);
  const flint=random(),iron=random(),level=random();
  // A few clustered inclusions, with dark earth around the root flare.
  const vein=flint<.29&&x>2?b[i-4]-156:flint*132-57;
  let q=(157+vein+level*36-18)*(.52+.48*Math.min(1,d/(1280+iron*990)));
  if(edge<8)q=(edge<4||edge===7?58:138)+iron*30;
  const warmth=edge<8?2:5+19*iron;
  b[i++]=q+warmth;b[i++]=q;b[i++]=q-warmth*1.43;b[i++]=255
 }
 g.putImageData(im,0,0)
}
