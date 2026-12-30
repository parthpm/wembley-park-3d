/* ---------- people: Rocketbox avatars on motion-captured skeletons. One bone texture holds every pose of every body, so any person can do anything ---------- */
await SLO.file('data/people.js');await tick('Bringing in the crowd…');
/* cloth, worked out where it was cut: q is the body standing in its rest pose, in metres, so folds, checks and prints stay on the garment whatever the pose.
   clothF: arm or trunk, distance down the sleeve. foldH: height of the creases in metres; bd is how sharply the joint under this point is bent right now */
const CLOTH=`float rdg(vec2 p){float v=1.-abs(2.*vn(p)-1.);return v*v;}
uniform sampler2D tFo;float gFb=1.;float cArm,cAl,cPr,gPx,gFh;void clothF(vec3 q){vec2 e=vec2(abs(q.z)-.21,1.43-q.y);cAl=(e.x+e.y)*.7071;cPr=(e.x-e.y)*.7071;cArm=smoothstep(.185,.235,abs(q.z))*step(.80,q.y);}
// folds: slope and height read from a small picture of creases, laid along sleeve, trunk and leg. The slope is known in the body's own frame, so nothing is differenced on screen
vec3 gG;float gL,gHm=1.;void crease(vec3 A,vec3 B,vec3 q,vec2 o,float a){vec2 p=vec2(dot(A,q),dot(B,q))/.55+o;vec4 t=textureLod(tFo,p,gL);a*=4.*gFb;vec2 g=(t.xy*2.-1.)*a*18.;gG+=g.x*A+g.y*B;gFh+=(t.z-.325)*a;}
// The crease map averages .325. Amplify the relief lost at coarse mip levels without lifting the base colour.
float foldG(vec3 q,float bd,float sd,float top){
 gFh=0.;gL=max(0.,log2(gPx*300.));gFb=1.+.40*min(gL,3.);
 float z=q.z<0.?-1.:1.,y=q.y;vec2 o=vec2(sd*3.7,sd*7.3);
 if(cArm>0.){
  // The sleeve gathers between the elbow and cuff. Ease onto the shoulder rather than cutting it off.
  crease(vec3(.8,.45,.45*z),vec3(0.,-.62,.62*z),q,o,.0055*cArm*(.55+1.5*bd+.5*smoothstep(.34,.46,cAl)));
  if(gPx<.014)crease(vec3(.30,.18,.18*z),vec3(0.,-.85,.85*z),q,o*1.3,.015*cArm*((1.-smoothstep(.0,.12,abs(cAl-.27)))+.8*smoothstep(.40,.52,cAl)));
 }
 if(cArm<1.){
  float m=1.-cArm;
  if(top>.5||y>1.01){
   // One continuous panel across the back. Flipping the projection at z = 0 cut every coat in half.
   float hem=(1.-smoothstep(.035,.23,y-gHm)),bias=fract(sd*71.3)-.5,side=smoothstep(.065,.18,abs(q.z));
   crease(vec3(.18,.61,.0),vec3(.64,.18*bias,.84),q,o,.0048*m*(.52+.48*side));
   crease(vec3(.55,.07,.76),vec3(.15,.48,.4*bias),q,o.yx,.014*m*(.34+.55*side+.58*hem+.35*bd));
   if(gPx<.017){
    crease(vec3(.72,.21,.88),vec3(.12,.98,-.22),q,o*1.7,.0052*m*(.37+hem+bd+.84*side));
    if(hem>0.)crease(vec3(.51,0.,.7),vec3(0.,.84,.34),q,o*2.1,.0075*hem*m);
   }
  }else{
   crease(vec3(.42,.05,.45),vec3(.04,.44,-.10),q,o*1.3,.008*m);
   crease(vec3(.9,.10,.9),vec3(.1,.95,-.16*z),q,o,.0058*m*(.40+1.4*bd+.9*(1.-smoothstep(.10,.26,y))));
   if(gPx<.012)crease(vec3(0.,.6,0.),vec3(1.,0.,1.1),q,o.yx,.0024*m);
  }
 }
 return gFh;}
vec3 slopeN(vec3 vp,vec3 n,float hx,float hy){vec3 a=dFdx(vp),b=dFdy(vp),r1=cross(b,n),r2=cross(n,a);float d=dot(a,r1);vec3 g=(hx*r1+hy*r2)*sign(d)/max(abs(d),1e-9);float l=length(g);return normalize(n-g*min(1.,.85/max(l,1e-4)));}
vec3 bumpN(vec3 vp,vec3 n,float h){vec3 a=dFdx(vp),b=dFdy(vp),r1=cross(b,n),r2=cross(n,a);float d=dot(a,r1);vec3 g=(dFdx(h)*r1+dFdy(h)*r2)*sign(d)/max(abs(d),1e-9);return normalize(n-g*min(1.,.7/max(length(g),1e-4)));}
float bar_(float x,float duty,float w){x=fract(x);float e=max(w,.02);return mix(smoothstep(0.,e,x)*(1.-smoothstep(duty,duty+e,x)),duty,smoothstep(.35,.8,w));}
vec3 unpk(float v){vec3 t=vec3(floor(v/65536.),mod(floor(v/256.),256.),mod(v,256.))/255.;return t*t;}
`;
/* measured on each body, in metres: where a long sleeve ends down the arm, on the middle of the wrist (0: short; a half millimetre at the end: a plain cuff, not a knitted one), trouser radius at 18, 30 and 42 cm, bare skin, own top, leg centres, back */
const BODYT={"Male_Adult_01":[0.0,0.037,0.052,0.06,"#cd9d85","#c7bdb3",0.109,0.1,-0.027,0.018,-0.138],"Male_Adult_03":[0.5435,0.063,0.063,0.068,"#ca8f75","#4a443c",0.116,0.108,0.012,0.03,-0.134],"Male_Adult_04":[0.56,0.067,0.073,0.073,"#a97653","#252621",0.122,0.107,0.017,0.034,-0.149],"Male_Adult_06":[0.538,0.063,0.067,0.065,"#d49d82","#a02b29",0.118,0.109,0.024,0.04,-0.132],"Male_Adult_07":[0.5565,0.062,0.066,0.063,"#d29678","#3d3b36",0.129,0.132,-0.002,0.028,-0.141],"Male_Adult_09":[0.0,0.068,0.072,0.075,"#cf9c7c","#222126",0.106,0.117,0.029,0.003,-0.132],"Male_Adult_10":[0.553,0.076,0.077,0.074,"#d3a781","#67211e",0.113,0.11,-0.006,0.036,-0.143],"Male_Adult_12":[0.55,0.062,0.065,0.069,"#996347","#363d45",0.099,0.105,0.026,0.027,-0.157],"Male_Adult_16":[0.0,0.068,0.066,0.071,"#d8a488","#3e556f",0.128,0.107,0.018,0.024,-0.131],"Male_Adult_17":[0.543,0.065,0.075,0.071,"#ad7a5a","#012b67",0.121,0.099,0.031,0.049,-0.137],"Male_Adult_18":[0.556,0.061,0.063,0.065,"#824c34","#746e65",0.12,0.109,-0.01,0.033,-0.138],"Male_Adult_20":[0.538,0.062,0.065,0.065,"#c7937d","#34251d",0.144,0.111,0.013,0.031,-0.134],"Business_Male_05":[0.5535,0.062,0.068,0.067,"#bb8867","#201f1b",0.103,0.114,0.008,0.038,-0.141],"Business_Male_06":[0.5485,0.069,0.07,0.07,"#c88b73","#d9d9d9",0.112,0.117,0.004,0.033,-0.133],"Sports_Male_04":[0.0,0.036,0.05,0.056,"#e0a890","#13294d",0.118,0.096,-0.025,0.012,-0.121],"Female_Adult_02":[0.4885,0.031,0.043,0.055,"#e1ae8e","#b4b8ae",0.112,0.113,-0.068,-0.058,-0.156],"Female_Adult_05":[0.487,0.053,0.057,0.06,"#ce9879","#daa69d",0.115,0.106,-0.041,-0.053,-0.167],"Female_Adult_06":[0.5005,0.057,0.066,0.12,"#ca9876","#685933",0.124,0.128,-0.051,0.027,-0.15],"Female_Adult_08":[0.0,0.056,0.056,0.055,"#d3a185","#7e7d77",0.117,0.119,-0.052,-0.053,-0.154],"Female_Adult_09":[0.4685,0.053,0.053,0.06,"#c69174","#5b4f40",0.126,0.103,-0.043,-0.037,-0.157],"Female_Adult_12":[0.504,0.032,0.045,0.055,"#c59579","#1c1c18",0.12,0.113,-0.067,-0.053,-0.187],"Female_Adult_14":[0.497,0.046,0.056,0.06,"#cf987a","#827768",0.113,0.1,-0.094,-0.053,-0.159],"Female_Adult_17":[0.0,0.045,0.053,0.056,"#daa68b","#60a079",0.119,0.101,-0.043,-0.059,-0.154],"Female_Party_02":[0.0,0.032,0.043,0.054,"#d2a483","#2b2220",0.116,0.097,-0.071,-0.049,-0.157],"Business_Female_01":[0.4975,0.073,0.068,0.068,"#b28865","#1b1b1b",0.124,0.106,-0.057,-0.021,-0.168],"Sports_Female_02":[0.0,0.066,0.069,0.075,"#d0a185","#898989",0.132,0.133,-0.051,-0.004,-0.153],"Female_Child_01":[0.476,0.051,0.052,0.058,"#d39d80","#b907a2",0.118,0.108,-0.048,-0.037,-0.152],"Male_Child_01":[0.558,0.061,0.066,0.068,"#d89e84","#19568b",0.103,0.106,0.017,0.028,-0.118],"Male_Child_02":[0.0,0.031,0.044,0.049,"#794a38","#9b5234",0.107,0.096,-0.027,0.007,-0.113]};
/* a sleeve that was rolled up to the elbow where this body was photographed: from here on it is drawn, down to the wrist. +1: the right arm only */
const ROLL={Male_Adult_06:1.315,Male_Adult_20:.325};
const PACKC=['#16181b','#1b1d20','#1d2740','#5c1d23','#2b3129','#4a4e53','#17181b','#24467e'];
/* how far below the nose the lips meet, in millimetres: the darkest line between nose and chin in each body's own picture */
const LIPY={Male_Adult_01:37.0,Male_Adult_03:30.5,Male_Adult_04:35.5,Male_Adult_06:40.0,Male_Adult_07:41.5,Male_Adult_09:39.0,Male_Adult_10:39.5,Male_Adult_12:37.5,Male_Adult_16:34.5,Male_Adult_17:38.5,Male_Adult_18:39.0,Male_Adult_20:41.5,Business_Male_05:35.0,Business_Male_06:32.5,Sports_Male_04:36.5,Female_Adult_02:32.0,Female_Adult_05:25.0,Female_Adult_06:23.5,Female_Adult_08:23.5,Female_Adult_09:30.0,Female_Adult_12:26.5,Female_Adult_14:35.0,Female_Adult_17:35.0,Female_Party_02:36.5,Business_Female_01:37.0,Sports_Female_02:32.0,Female_Child_01:38.0,Male_Child_01:33.0,Male_Child_02:40.5};
/* two little pictures (00i_beside.js): creases (slope across, slope along, height) and strands of hair (shade, cover, tilt, lock), both tile */
const TFO={value:null},THA={value:null};
/* faces: 59 of them, each stored as detail relative to its own average skin, so that any face can take any skin tone; and the fine masks of the hair cards (data/faces.js) */
// The painted region of the 448 x 364 face sheets occupies columns
// 67 through 380. Keep 19 transparent pixels at both edges. Removing
// multiples of sixteen lines up every texel through level four.
// Keep original coordinates for hairlines, cheek masks and eye details.
// Only the 448-wide desktop paintings share this 16-pixel mip grid.
// The 179-wide phone paintings keep their native UVs and every pixel.
const faceBorder=mobile||KEEP.phone||Q.has('wholefaces')?0:48;
const faceUV=faceBorder?'vec2((f.x-.5)*(448./352.)+.5,f.y)':'f';
const faceDx=faceBorder?'*vec2(448./352.,1.)':'';
const WF=window.WPPL.face,SKIN=['#dfb79f','#d6a88d','#ca987a','#be8a69','#a97553','#8f5e42','#744832','#5a3525','#45291d','#331e15'].map(K),TFA={value:null},THM={value:null},FINE={value:0};// FINE: 0 until faces and hair masks have arrived (17d_a_people_fine), then up to 1 in a second or so
for(const[u,c]of[[TFA,4],[THM,1]]){const t=new THREE.DataArrayTexture(new Uint8Array(c).fill(128),1,1,1);t.format=c>1?THREE.RGBAFormat:THREE.RedFormat;t.needsUpdate=true;u.value=t}
/* packed data (source/pipeline/people_pack.py): one deflated block, whole numbers stored as differences, low bytes first and high bytes after */
const PK={bin(b){if(Uint8Array.fromBase64)return Uint8Array.fromBase64(b);const s=atob(b),n=s.length,u=new Uint8Array(n);for(let i=0;i<n;i++)u[i]=s.charCodeAt(i);return u},
 async inflate(u){return new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer())},
 // a picture, decoded away from the page's own thread and already the right way up for the card
 async pic(u,flip=true){const b=new Blob([u],{type:'image/webp'});try{return await createImageBitmap(b,{imageOrientation:flip?'flipY':'none',premultiplyAlpha:'none',colorSpaceConversion:'none'})}catch{const l=URL.createObjectURL(b);let i;try{i=await loadImg(l)}finally{URL.revokeObjectURL(l)}const[c,g]=canv(i.width,i.height);if(flip)g.setTransform(1,0,0,-1,0,i.height);g.drawImage(i,0,0);return c}},
 tex(im,o={}){const t=new THREE.Texture(im);t.flipY=false;t.colorSpace=THREE.SRGBColorSpace;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;Object.assign(t,o);t.needsUpdate=true;return t},
 // n numbers at u[at], each the difference from the one before: into o[k], o[k+st]...
 un(u,at,n,o,k=0,st=1,m=1){let v=0;for(let i=0;i<n;i++,k+=st){const z=u[at+i]|u[at+n+i]<<8;v=(v+((z>>>1)^-(z&1)))<<16>>16;o[k]=v*m}return at+2*n},
 mesh(u,n,nt,skin=true,hair=false){let at=0;const N=nt*3,o={n,p:new Float32Array(n*3),nr:new Float32Array(n*3),uv:new Float32Array(n*2),si:new Uint8Array(n*4),sw:new Uint8Array(n*4),oc:new Float32Array(n*2),c:null,i:new Uint16Array(N)};
  let hw=0;for(let i=0;i<N;i++){const k=hw-(u[i]|u[N+i]<<8);o.i[i]=k;if(k===hw)hw++}at=N*2;for(let j=0;j<3;j++)at=PK.un(u,at,n,o.p,j,3,1/16000);for(let j=0;j<2;j++)at=PK.un(u,at,n,o.uv,j,2,1/8191);
  let a=0,b=0;for(let i=0;i<n;i++){a=(a+u[at+i])<<24>>24;b=(b+u[at+n+i])<<24>>24;const x=a/127,z=b/127;o.oc[i*2]=x;o.oc[i*2+1]=z;let y=1-Math.abs(x)-Math.abs(z),X=x,Z=z;if(y<0){X=(1-Math.abs(z))*(x<0?-1:1);Z=(1-Math.abs(x))*(z<0?-1:1)}const L=Math.sqrt(X*X+y*y+Z*Z);o.nr[i*3]=X/L;o.nr[i*3+1]=y/L;o.nr[i*3+2]=Z/L}at+=2*n;
  o.c=Float32Array.from(u.subarray(at,at+=n));if(skin){for(let j=0;j<4;j++,at+=n)for(let i=0;i<n;i++)o.si[i*4+j]=u[at+i];for(let i=0;i<n;i++){const x=u[at+i],y=u[at+n+i],z=u[at+2*n+i];o.sw[i*4]=x;o.sw[i*4+1]=y;o.sw[i*4+2]=z;o.sw[i*4+3]=Math.max(0,255-x-y-z)}at+=3*n}else{for(let i=0;i<n;i++)o.si[i*4]=u[at+i];for(let i=0;i<n;i++)o.sw[i*4]=255;at+=n}
  if(hair){o.T=[];for(let i=0;i<nt;i++)if(u[at+(i>>3)]>>(i&7)&1)o.T.push(o.i[i*3],o.i[i*3+1],o.i[i*3+2])}return o},
 /* one woman's scalp has a hole behind her curls, through which one saw the inside of her face: its rim, corner after corner, is closed with the corners it has. f: her face (fc) */
 shut(q,f){const id=new Map(),W=[],E=new Map(),X=[];for(let i=0;i<q.n;i++){const k=Math.round(q.p[i*3]*4e3)+','+Math.round(q.p[i*3+1]*4e3)+','+Math.round(q.p[i*3+2]*4e3);if(!id.has(k))id.set(k,i);W.push(id.get(k))}
  for(let k=0;k<q.i.length;k+=3)if(q.c[q.i[k]]===3&&!(q.uv[q.i[k]*2]>.667&&q.uv[q.i[k]*2+1]>.5))for(let j=0;j<3;j++){const a=W[q.i[k+j]],b=W[q.i[k+(j+1)%3]];if(E.get(b)?.delete(a))continue;(E.get(a)??E.set(a,new Set()).get(a)).add(b)}
  for(const s of E.keys())for(let L=[s],a=s;;){const b=E.get(a)?.values().next().value;if(b===undefined)break;E.get(a).delete(b);if(b===s){if(L.length>3&&L.length<40&&L.every(i=>q.p[i*3]/f[3]<f[1]-.17&&q.p[i*3+1]/f[3]>f[0]-.05))for(let j=1;j<L.length-1;j++)X.push(s,L[j+1],L[j]);break}L.push(a=b)}
  const i=new Uint16Array(q.i.length+X.length);i.set(q.i);i.set(X,q.i.length);q.i=i;return q},
 geo(q,body){
  // Many hair cards are cut from the same lock with opposite bevels.
  // Give both sides the same outward normal before interpolation. Keep
  // the bevel near the ends, where the hair leaves the curve of the skull.
  if(body&&WF.hair.includes(body.n)){
   const [Y,X,,s]=body.fc,{p,nr}=q;
   for(let i=0;i<q.n;i++)if(q.c[i]===4){
    const j=3*i,x=p[j]/s-X+.10,y=p[j+1]/s-Y-.01,z=p[j+2]/s;
    const a=nr[j],b=nr[j+1],c=nr[j+2],d=a*x+b*y+c*z;
    const t=Math.min(1,Math.max(0,(y+.045)*13)),r=t*.68,k=t*d+(1-t)*(d<0?-.09:.09);
    const u=r*x+k*a,v=r*y+k*b,w=r*z*1.24+k*c,h=1/Math.sqrt(u*u+v*v+w*w);
    nr[j]=u*h;nr[j+1]=v*h;nr[j+2]=w*h
   }
  }
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(q.p,3));g.setAttribute('normal',new THREE.BufferAttribute(q.nr,3));g.setAttribute('uv',new THREE.BufferAttribute(q.uv,2));g.setAttribute('skI',new THREE.BufferAttribute(q.si,4));g.setAttribute('skW',new THREE.BufferAttribute(q.sw,4,true));g.setAttribute('aC',new THREE.BufferAttribute(q.c,1));g.setIndex(new THREE.BufferAttribute(q.i,1));return g}};
// The material number occupies the integer part of aC. Its fraction holds baked ambient
// occlusion and the distance from the neckline, sharing a vertex attribute with the material.
const pplAmbient=(A,g,l)=>{
 const w=A.ambient?.[l],attr=g.attributes.aC;
 if(!w||!attr||w.length!==(g.userData.surfaceCount??attr.count))return;
 const a=attr.array;
 for(let i=0;i<w.length;i++)a[i]=Math.floor(a[i])+w[i]/256;
 attr.needsUpdate=true
};
const PD=window.WPPL;let PZ_=await inflate(PD.z);const psub=([a,n])=>PZ_.subarray(a,a+n),PFC=(taken('faces')||PK.pic(psub(PD.fc))).catch(()=>PK.pic(psub(PD.fc))),CLIP={},PB={KB:BONEK.KB,
 /* arms on their own: whoever walks or stands can have either arm from one of these rows, or from any moment of another recording, while legs and trunk go on (arms() in 17a_crowd.js).
    For the arm on the right; the left one is its mirror unless it has a line of its own. Where the wrist is, where the fingers point, where the palm looks, where the elbow points, how far the fingers are shut. Metres for hips at 0.92: ahead, up, out */
 // Rest a thumb at the edge of a pocket. Aim the fingers along the panel
 // instead of through it, with separate targets for the two widths of hip.
 ARM:[[[.056,1.033,.231,.115,-.97,-.098,0,0,-1,-1,-.1,.30,.042]],/* 0 jacket pocket */[[.067,.962,.229,.12,-.98,-.077,0,0,-1,-1,-.1,.28,.05]],/* 1 side pocket */
  [[.165,1.235,.150,.12,.80,-.55,-1,.1,-.1,-.05,-1,.55,.21]],/* 2 at the strap on the shoulder */
  [[.232,1.215,-.115,-.42,.10,-1,-1,-.1,0,.18,-1,.25,.2],[.195,1.165,-.120,-.12,.28,-1,-1,0,-.1,.18,-1,.25,.12]],/* 3 folded */
  // Leave the thickness of the knuckles between the wrists. In front the
  // outer elbow comes forward, easing the turn of the wrist over the hand.
  [[.225,1.010,.055,.30,-.25,-1,-1,-.1,-.2,0,-1,1.35,.35],[.268,1.022,.040,.25,-.35,-1,-1,-.1,-.2,0,-1,1.35,.30]],/* 4 one hand in the other, in front */
  [[-.160,.985,.060,-.15,-.45,-1,-1,0,0,-.35,-.2,1,.35],[-.216,.981,.045,-.15,-.40,-1,-1,0,0,-.35,-.2,1,.25]],/* 5 and behind the back */
  [[.150,1.120,.190,.96,.10,-.30,0,.2,-1,-.45,-1,.35,.45]]/* 6 something over the forearm, or a hand at the zip */,
  [[.300,1.115,.170,.86,.22,-.30,0,.80,-.55,-.35,-1,.30,.16]]/* 7 open in front, by somebody who is telling something */,
  [[-.020,1.385,.560,.35,-.55,.75,.2,-1,-.3,-.75,-.75,.1,.30]]/* 8 round the shoulders of whoever stands beside */,
  [[.22,1.70,.105,-.14,.28,-1,-.11,-1,0,.87,-.24,.33,-.14]]/* 9 shading the eyes */]};
/* the tables of the bodies (00i_beside.js): from the helper, or made here where there is none or it does not answer */
await WEAR.up;const BO=await Promise.race([taken('bodies')||Promise.reject(),new Promise((r,no)=>setTimeout(no,4000))]).catch(()=>bodies(PD,PZ_,LITE,PB.KB,PB.ARM.length,BONEK.links,LITE?0:BONEK.live+BONEK.fixed));HAND_.end();window.WPPL=PD.av;delete PD.z;
{const mk=(d,a)=>{const t=new THREE.DataTexture(d,256,256);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=a;t.needsUpdate=true;return t};TFO.value=mk(BO.pics[0],1);THA.value=mk(BO.pics[1],4);BO.pics=null}
{const f32=r=>new Float32Array(psub(r).slice().buffer),NB=22,BN=52,PAR=PD.par,nA=PD.av.length;
 let F=0;for(const g in PD.an){CLIP[g]={};for(const[k,f0,n,dur,st]of PD.an[g].c){CLIP[g][k]={k,f0,n,dur,st};F=Math.max(F,f0+n)}}
 const mul=(o,a,b,c,d,e,f,g,h,i)=>{o[i]=a*h+d*e+b*g-c*f;o[i+1]=b*h+d*f+c*e-a*g;o[i+2]=c*h+d*g+a*f-b*e;o[i+3]=d*h-a*e-b*f-c*g};
 /* poses: turn the shared skeleton into skinning rotations and joint positions for each body */
 /* Fingers never move against the hand within a clip. Phones keep them once per clip (two rows each, under the poses) instead of 30 bones in every pose: 10 MB instead of 23.
    The hand's spare number says which clip a pose belongs to */
 let TB_=null;const TB=LITE?NB:BN,NC=LITE?1+Math.max(...Object.values(PD.an).map(A=>A.c.length)):0/* the last one is a fist (00i_beside.js) */,NK=PB.ARM.length,FK=F+1+NC*2,ROW=FK+NK,COL=8,W=TB*2*COL,H=BO.TB.length/(4*W),hf=THREE.DataUtils.toHalfFloat;TB_=BO.TB;
 for(const g in PD.an)Object.assign(PD.an[g],BO.an[g]);BO.an=null;
 PD.av.forEach((a,ai)=>{const{bp,bs,bz,hd,sc}=BO.av[ai],C=CLIP[a.g];AV.push({n:a.n,g:a.g,bp,bs,bz,hd,sc,F,cl:C,stride:C.w1.st*sc,dur:C.w1.dur,M:[],ct:[0,0]})});BO.av=BO.TB=null;
 Object.assign(PB,{ROW,FK,links:{TB,W,top:H-BONEK.links}});
 const tB=new THREE.DataTexture(TB_,W,H,THREE.RGBAFormat,THREE.HalfFloatType);tB.minFilter=tB.magFilter=THREE.LinearFilter;TB_=null;tB.userData.live=1;tB.needsUpdate=true;
  /* the arms on their own: the first moment of standing, with both arms led to where they belong */
  PD.av.forEach((a,ai)=>{const A=PD.an[a.g],D_=tB.image.data,{hd:Hd,bp,bs,bz}=AV[ai],K=PB.KB,B=new Float32Array(PK.bin(a.b).buffer),X=(ai%COL)*TB*2,Y0=(ai/COL|0)*ROW,f=CLIP[a.g].i1.f0,h0=((Y0+f)*W+X)*4+4,ci=A.c.findIndex(c=>c[0]==='i1'),k=Hd[1]/.92,S=new Float32Array(BN*4),P=new Float32Array(BN*3),S0=S.slice(),P0=P.slice(),uh=THREE.DataUtils.fromHalfFloat,v3=(q,i)=>new V3(q[i*3],q[i*3+1],q[i*3+2]),Q=THREE.Quaternion,arc=(u,v)=>new Q().setFromUnitVectors(u.clone().normalize(),v.clone().normalize()),
    roll=(ax,u,v)=>new Q().setFromAxisAngle(ax,Math.atan2(new V3().crossVectors(u,v).dot(ax),u.dot(v)));
   for(let b=0;b<BN;b++){const o=(f*BN+b)*4,w=A.W;mul(S0,w[o],w[o+1],w[o+2],w[o+3],-B[b*4+1],-B[b*4+2],-B[b*4+3],B[b*4],b*4);if(!b){P0[0]=uh(D_[h0]);P0[1]=uh(D_[h0+1])+.9;P0[2]=uh(D_[h0+2])}else v3(Hd,b).sub(v3(Hd,PAR[b])).applyQuaternion(new Q().fromArray(S0,PAR[b]*4)).add(v3(P0,PAR[b])).toArray(P0,b*3)}
   PB.ARM.forEach((L,n)=>{S.set(S0);P.set(P0);
    for(const s of[0,1]){const t=L[s?0:L.length-1],e=s?1:-1,b=7+s*4,F1=22+s*15,V=i=>new V3(t[i],t[i+1],e*(i===0&&n<2&&a.g==='f'?.202:t[i+2])),put=(j,q)=>q.multiply(new Q().fromArray(S,j*4)).toArray(S,j*4),H=v3(Hd,b+2),d0=v3(Hd,F1+6).sub(H).normalize(),n0=new V3().crossVectors(d0,v3(Hd,F1+3).sub(v3(Hd,F1+12))).normalize();if(n0.dot(new V3(0,-.5,-e))<0)n0.negate();n0.addScaledVector(d0,-n0.dot(d0)).normalize();
     const A0=v3(P,b),E0=v3(P,b+1),W0=v3(P,b+2),l1=E0.distanceTo(A0),l2=W0.distanceTo(E0),T_=n===9?new V3(a.hg.nx+.073*a.hg.S,a.hg.ny+.12*a.hg.S,.062*a.hg.S):V(0).multiplyScalar(k),u=T_.clone().sub(A0),r=Math.min(u.length(),(l1+l2)*.997);u.normalize();T_.copy(A0).addScaledVector(u,r);const p=V(9);p.addScaledVector(u,-p.dot(u)).normalize();const x=(l1*l1-l2*l2+r*r)/(2*r),E=A0.clone().addScaledVector(u,x).addScaledVector(p,Math.sqrt(Math.max(0,l1*l1-x*x)));
     const q1=arc(E0.clone().sub(A0),E.clone().sub(A0)),fo=T_.clone().sub(E).normalize(),q2=arc(W0.clone().sub(E0).applyQuaternion(q1),fo);put(b,q1.clone());put(b+1,q2.multiply(q1));
     const d=V(3).normalize(),N=V(6);N.addScaledVector(d,-N.dot(d)).normalize();const q3=arc(d0,d);q3.premultiply(roll(d,n0.clone().applyQuaternion(q3),N));
     /* the forearm takes half of the turn of the hand, or the wrist is wrung */{const m=n0.clone().applyQuaternion(new Q().fromArray(S,b*4+4)),w=N.clone();m.addScaledVector(fo,-m.dot(fo)).normalize();w.addScaledVector(fo,-w.dot(fo)).normalize();const h=roll(fo,m,w);put(b+1,new Q().slerp(h,.55))}
     const dq=q3.clone().multiply(new Q().fromArray(S,b*4+8).conjugate());q3.toArray(S,b*4+8);E.toArray(P,b*3+3);T_.toArray(P,b*3+6);const fx=new V3().crossVectors(d,N).normalize();
     for(let i=0;i<15;i++){const j=F1+i,g=t[12]*(i>2?[.9,1.8,2.4][i%3]:.3);put(j,new Q().setFromAxisAngle(fx,g).multiply(dq));v3(Hd,j).sub(v3(Hd,PAR[j])).applyQuaternion(new Q().fromArray(S,PAR[j]*4)).add(v3(P,PAR[j])).toArray(P,j*3)}}
    if(n===2){
     // Fingers relative to the palm in the loose grip on the strap.
     if(LITE)AV[ai].grip=A.c.findIndex(c=>c[0]==='tx');
     else{
      const grip=AV[ai].grip=new Float32Array(120);
      for(let j=22;j<52;j++){
       const h=(j<37?9:13)*4,p=j*4;
       mul(grip,-S[h],-S[h+1],-S[h+2],S[h+3],S[p],S[p+1],S[p+2],S[p+3],(j-22)*4)
      }
     }
    }
    const f_=FK+n;for(let b=0;b<TB;b++){const t=((Y0+f_)*W+X+b*2)*4;for(let q=0;q<4;q++)D_[t+q]=hf(S[b*4+q]);D_[t+4]=hf(P[b*3]);D_[t+5]=hf(P[b*3+1]-.9);D_[t+6]=hf(P[b*3+2]);if(LITE&&(b===9||b===13))D_[t+7]=hf(n===2?A.c.findIndex(c=>c[0]==='tx'):ci)}
    bs[f_*4]=P[21];bs[f_*4+1]=P[22];bs[f_*4+2]=P[33];bs[f_*4+3]=P[34];bz[f_]=P[35];K.forEach((b,j)=>{const o=(f_*K.length+j)*7;for(let q=0;q<4;q++)bp[o+q]=S[b*4+q];for(let q=0;q<3;q++)bp[o+4+q]=P[b*3+q]})})});for(const g in PD.an)delete PD.an[g].W;
 /* pictures: colour at half size, and which texels are skin or dyeable cloth. The full pictures and the fine normals follow after the start */
 const GX=6,GY=Math.ceil(nA/6),FMD=new Uint8Array(576*64*GY*4),FM=new THREE.DataTexture(FMD,576,64*GY),FI=await PFC,FC=PK.tex(FI,{anisotropy:2,userData:LITE?{cap:.75}:{}}),fine_=t=>{t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.needsUpdate=true;return t};
 for(const[i,a]of PD.av.entries()){{/* until its own picture is here: its field of the small sheet, which lies bottom up like every picture for the card */const w=LITE?96:192,h=w/1.5,[c,g]=canv(w,h);g.imageSmoothingQuality='high';g.drawImage(FI,i%GX*192,(GY-1-(i/GX|0))*128,192,128,0,0,w,h);AV[i].map=PK.tex(c)}AV[i].lh=a.lh;const u=psub(a.m),d=new Uint8Array(288*192*4),X=i%GX*96,Y=(GY-1-(i/GX|0))*64;
  for(let y=0,k=0;y<192;y++){const r=(191-y)*288;for(let x=0;x<288;x++,k+=4){const v=u[r+x];d[k]=d[k+1]=128;d[k+2]=(v>>4)*17;d[k+3]=(v&15)*17}}
  for(let y=0;y<64;y++)for(let x=0;x<96;x++){let p=0,q=0;for(let j=0;j<3;j++)for(let l=0,o=((y*3+j)*288+x*3)*4;l<3;l++,o+=4){p+=d[o+2];q+=d[o+3]}const o=((Y+y)*576+X+x)*4;FMD[o]=p/9;FMD[o+1]=q/9;FMD[o+3]=255}
  if(LITE){const e=new Uint8Array(72*48*4);for(let y=0;y<48;y++)for(let x=0;x<72;x++)for(let q=0;q<4;q++){let s=0;for(let j=0;j<4;j++)for(let l=0;l<4;l++)s+=d[((y*4+j)*288+x*4+l)*4+q];e[(y*72+x)*4+q]=s/16}AV[i].nm=fine_(new THREE.DataTexture(e,72,48));AV[i].sm=[AV[i].map,AV[i].nm]}else{AV[i].nm=fine_(new THREE.DataTexture(d,288,192));AV[i].nm.anisotropy=4}}fine_(FM);const ct_=c=>{const t=new THREE.Texture(c);t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.needsUpdate=true;return t};
 // A single print sheet. The middle four rows are supporters' lettering and two original embroidered badges.
 const[pc,pg]=canv(640,512);pg.textAlign='center';pg.fillStyle=pg.strokeStyle='#fff';
 pg.save();pg.scale(2.5,1);pg.font='800 46px Arial, sans-serif';pg.fillText('STEWARD',128,80,232);pg.restore();
 for(let i=0;i<10;i++){pg.save();pg.translate(i*64+32,506);pg.scale(.67,1.30);pg.font='800 124px Arial, sans-serif';pg.fillText(''+i,0,-4,66);pg.restore()}
 for(const side of[0,1]){
  pg.save();pg.translate(160+side*320,128);pg.font='900 54px Arial, sans-serif';
  pg.fillText(side?'MANCHESTER':'CHELSEA',0,51,290);
  pg.font='900 42px Arial, sans-serif';pg.fillText(side?'CUP FINAL':'WEMBLEY',0,102,288);
  pg.font='bold 18px Arial, sans-serif';pg.fillText(side?'W E M B L E Y   2 0 2 6':'C U P   F I N A L   2 0 2 6',0,122);
  pg.font='italic 900 61px Arial, sans-serif';pg.fillText(side?'CITY':'CHELSEA',0,181,284);
  pg.translate(0,224);
  for(const r of[22,28]){pg.lineWidth=r===28?3:1.5;pg.beginPath();pg.arc(0,0,r,0,Math.PI*2);pg.stroke()}
  pg.lineWidth=3;pg.beginPath();
  if(side){
   // a three-masted ship
   pg.moveTo(-17,7);pg.lineTo(17,7);pg.lineTo(11,13);pg.lineTo(-10,13);pg.closePath();
   for(let i=-1;i<=1;i++){const x=i*10;pg.moveTo(x-4,3);pg.lineTo(x,-14+Math.abs(i)*4);pg.lineTo(x+4,3);pg.closePath()}
   pg.fill()
  }else{
   // cup and handles
   pg.rect(-9,-11,18,7);pg.moveTo(9,-4);pg.arc(0,-4,9,0,Math.PI);pg.fill();
   pg.beginPath();pg.moveTo(-9,-9);pg.quadraticCurveTo(-23,-8,-8,0);
   pg.moveTo(9,-9);pg.quadraticCurveTo(23,-8,8,0);pg.moveTo(0,3);pg.lineTo(0,13);pg.moveTo(-8,13);pg.lineTo(8,13);pg.stroke()
  }
  pg.restore()
 }
 // A tile of fine skin relief in unused space beside the left badge. Keep a
 // gutter around it so the edge of one dimple continues into the next tile.
 if(!mobile){
  const W=64,H=40,P=new Float32Array(W*H),at=(x,y)=>P[(y+H)%H*W+(x+W)%W];
  let r=7927;const u=()=> (r=r*16807%2147483647)/2147483647;
  for(let i=0;i<280;i++){
   const x=u()*W,y=u()*H,depth=.38+.6*u(),a=.88+u(),b=.7+.8*u();
   for(let j=(y|0)-2;j<=(y|0)+2;j++)for(let k=(x|0)-2;k<=(x|0)+2;k++){
    const d=1-(k-x)*(k-x)*a-(j-y)*(j-y)*b;
    if(d>0)P[(j+H)%H*W+(k+W)%W]-=depth*d*d
   }
  }
  const tex=pg.createImageData(80,56);
  for(let y=-8,k=0;y<H+8;y++)for(let x=-8;x<W+8;x++){
   tex.data[k++]=128+142*(at(x-1,y)-at(x+1,y));
   tex.data[k++]=128+142*(at(x,y-1)-at(x,y+1));
   tex.data[k++]=160+155*at(x,y);tex.data[k++]=255
  }
  pg.putImageData(tex,22,324)
 }
 const PR=ct_(pc);PR.anisotropy=4;
 /* shaders */
 // Face index, seeds and packed dyes belong to the whole instance. Perspective interpolation can
 // perturb a constant seed by one bit. Feeding that to the gaze hash moved the iris separately at each pixel.
 const square=`float pSq(float x){return x*x;}const float LIP[${nA}]=float[${nA}](${PD.av.map(a=>((LIPY[a.n]??36)/1000).toFixed(4)).join(',')});`,VD=near=>square+`${near?'varying vec2 vShade;':''}attribute vec4 aI,aT,aB,aX,aY;flat varying vec4 vT,vB,vX;varying vec4 vR;varying vec3 vPw,vN0;varying float vC,vA,vBd;uniform highp sampler2D tB;uniform float uTime;uniform vec4 uFc[${nA}],uLg[${nA}],uLc[${nA}];varying float vSh;vec4 gQ=vec4(0.);
void bone(int b,int a,int fa,int fb,float fr,vec3 v,vec3 n,float w,inout vec3 P,inout vec3 N){bool aL=b>=7&&b<=9||b>=22&&b<=36,aR=b>=11&&b<=13||b>=37;float av_=aL?aX.z:aR?aX.w:0.;int ar=int(floor((av_+5.)*.1));/* this arm from a row of its own */${LITE?`if(b>21){int k=b-22;b=k<15?9:13;ivec2 g=ivec2((a%${COL})*${TB*2},(a/${COL})*${ROW});g+=ivec2(k%15*2,${F+1}+(abs(av_-float(ar)*10.)>2.1?${NC-1}/* an arm thrown up over the head: a fist */:int(texelFetch(tB,g+ivec2(b*2+1,ar>0?ar:fa),0).w+.5))*2+k/15);vec4 r=texelFetch(tB,g,0);vec3 t=2.*cross(r.xyz,v);v+=r.w*t+cross(r.xyz,t)+texelFetch(tB,g+ivec2(1,0),0).xyz;t=2.*cross(r.xyz,n);n+=r.w*t+cross(r.xyz,t);}`:''}
 ivec2 o=ivec2((a%${COL})*${TB*2}+b*2,(a/${COL})*${ROW});${near?`vec4 q=texelFetch(tB,o+ivec2(0,fa),0),r=texelFetch(tB,o+ivec2(0,fb),0);float up=0.;
 /* who stands and changes the way they stand has their feet elsewhere afterwards, by up to 12 cm: a foot is lifted and put down, first one, then the other; they slid across together */
 if(b>13&&b<22&&fa!=fb&&fract(aI.y)<.23){ivec2 e=o+ivec2(((b<18?16:20)-b)*2+1,0);float D=distance(texelFetch(tB,e+ivec2(0,fa),0).xz,texelFetch(tB,e+ivec2(0,fb),0).xz),k=smoothstep(.006,.014,D),u=clamp(fr*2.-(b<18?0.:1.),0.,1.);u=u*u*(3.-2.*u);up=k*min(.024,.008+D*.18)*4.*u*(1.-u)*(b==14||b==18?0.:b==15||b==19?.55:1.);fr=mix(fr,u,k);}
 vec3 p=mix(texelFetch(tB,o+ivec2(1,fa),0).xyz,texelFetch(tB,o+ivec2(1,fb),0).xyz,fr);p.y+=up;q=normalize(mix(q,dot(q,r)<0.?-r:r,fr));`:`
 // The little figures use one joint per vertex. A single filtered pair of RGBA16F texels interpolates
 // neighbouring samples. Continuous quaternion signs are prepared by bodies() in 00i_beside.
 // Clip changes and loop seams still need an explicit shortest-path blend.
 vec4 q,r;vec3 p;
 if(fb==fa+1){
  vec2 inv=1./vec2(textureSize(tB,0)),at=(vec2(o+ivec2(0,fa))+vec2(.5,fr+.5))*inv;
  q=textureLod(tB,at,0.);p=textureLod(tB,at+vec2(inv.x,0.),0.).xyz;
 }else{
  q=texelFetch(tB,o+ivec2(0,fa),0);p=texelFetch(tB,o+ivec2(1,fa),0).xyz;
  if(fb!=fa){
   r=texelFetch(tB,o+ivec2(0,fb),0);q=mix(q,dot(q,r)<0.?-r:r,fr);
   p=mix(p,texelFetch(tB,o+ivec2(1,fb),0).xyz,fr);
  }
 }
 q=normalize(q);`}
 float wa=0.;if(ar>0){wa=floor(aY.w)/32.;r=texelFetch(tB,o+ivec2(0,ar),0);ivec2 e=o+ivec2((aL?7:11)*2-b*2+1,0);p=mix(p,texelFetch(tB,o+ivec2(1,ar),0).xyz-texelFetch(tB,e+ivec2(0,ar),0).xyz+mix(texelFetch(tB,e+ivec2(0,fa),0).xyz,texelFetch(tB,e+ivec2(0,fb),0).xyz,fr),wa);q=normalize(mix(q,dot(q,r)<0.?-r:r,wa));}vec3 h=texelFetch(tB,o+ivec2(0,${F}),0).xyz;gQ+=w*(dot(q,gQ)<0.?-q:q);
 v-=h;vec3 t=2.*cross(q.xyz,v);v+=q.w*t+cross(q.xyz,t);t=2.*cross(q.xyz,n);n+=q.w*t+cross(q.xyz,t);if(b==4||b==5){float gp=(sin(uTime*.31+aB.w*41.)*.07+(fract(aB.w*17.3)-.45)*.16-.11*max(0.,sin(uTime*7.2))*smoothstep(.80,.92,sin(uTime*.37+aB.w*61.))-.012*floor((aI.z+4.)*.125)/* looking down at something */)*(b==5?1.:.35),cg=cos(gp),sg=sin(gp);v=vec3(v.x*cg-v.y*sg,v.x*sg+v.y*cg,v.z);n=vec3(n.x*cg-n.y*sg,n.x*sg+n.y*cg,n.z);float hy_=aI.z-8.*floor((aI.z+4.)*.125),A=b==5?hy_:hy_*.4,c=cos(A),s=sin(A);v=vec3(v.x*c+v.z*s,v.y,v.z*c-v.x*s);n=vec3(n.x*c+n.z*s,n.y,n.z*c-n.x*s);}
 vec3 z=v+p;
 if(aL||aR){float A=av_-float(ar)*10.;if(abs(A)>.003){ivec2 e=o+ivec2((aL?7:11)*2-b*2+1,0);vec2 S=mix(texelFetch(tB,e+ivec2(0,fa),0).xy,texelFetch(tB,e+ivec2(0,fb),0).xy,fr),d=z.xy-S;float c=cos(A),s=sin(A);z.xy=S+vec2(d.x*c-d.y*s,d.x*s+d.y*c);n=vec3(n.x*c-n.y*s,n.x*s+n.y*c,n.z);}float I=aY.w<0.?1.+aY.w:fract(aY.w);I=(I>.5?(aL?0.:1.-I):(aL?I:-I))*(1.-wa);if(abs(I)>.003){ivec2 e=o+ivec2((aL?7:11)*2-b*2+1,0);vec2 S=mix(texelFetch(tB,e+ivec2(0,fa),0).yz,texelFetch(tB,e+ivec2(0,fb),0).yz,fr),d=z.yz-S;float c=cos(I),s=sin(I);z.yz=S+vec2(d.x*c+d.y*s,d.y*c-d.x*s);n=vec3(n.x,n.y*c+n.z*s,n.z*c-n.y*s);}z.z+=(aL?-1.:1.)*max(aX.y,-.2)*.030;}
 P+=w*(z+vec3(0.,.9,0.));N+=w*n;}
`,BODYV=near=>`vT=aT;vB=aB;vR=vec4(rp,rn.x);vA=aI.w;int fa=int(aI.x),av=int(aI.w+.5);float fr=fract(aI.x);vN0=rn;{float q=fract(aT.w+.0005)-.0005;vX=vec4(aX.x+floor(aY.y+.5)*16.,aY.x,q<.004?1.:q<.495?q/.49:-(q-.5)/.49,aX.y);}vBd=0.;
 {// build: narrow or broad, with a stomach. Moved by position, never by normal, so seams stay shut
  float S=uFc[av].w,b=aX.y;vec3 q=rp/S;float ar=smoothstep(.17,.25,abs(q.z))*step(.8,q.y),tw=smoothstep(.80,.98,q.y)*(1.-smoothstep(1.36,1.50,q.y))*(1.-ar),lw=(1.-smoothstep(.80,.95,q.y))*smoothstep(.12,.42,q.y)*(1.-ar),fb=max(b,0.);
  q.x+=fb*.068*exp(-(q.y-1.05)*(q.y-1.05)/.021)*smoothstep(0.,.12,q.x)*(1.-smoothstep(.08,.20,abs(q.z)))*(1.-ar);
  q.x*=1.+(tw*.07+lw*.11)*b;q.z*=1.+tw*b*.08;float cz=clamp(q.z*3.,-.092,.092);q.z=cz+(q.z-cz)*(1.+lw*b*.13);
  if(ar>0.){float z=abs(q.z),l=((z-.21)+(1.43-q.y))*.7071,k=ar*b*.13*(1.-smoothstep(.36,.52,l));vec2 pr=vec2(z-.21-l*.7071,q.y-1.43+l*.7071)*k;q.z+=sign(q.z)*pr.x;q.y+=pr.y;q.x+=(q.x+.022)*k;float ro=uLg[av].w;if(ro>1.)ro=q.z>0.?ro-1.:0.;if(ro>0.)q+=rn*.0075*smoothstep(ro-.012,ro+.02,l)*(1.-smoothstep(.515,.552,l));}
  // Loft of a padded jacket. Expand the torso from the spine, avoiding
  // displacement by normal across the centre zip and side seams.
  // Continue the shoulder into a sleeve on a short-sleeved build.
  // Radius is measured from the forearm's axis through elbow and wrist.
  // Moving by position keeps the two sides together on every UV seam.
  if(aT.w>=5.&&ar>.0){
   float male=step(.5,uFc[av].z),cuff=.477+.075*male;
   float al=(abs(q.z)-.21+1.43-q.y)*.7071,pr=(abs(q.z)-.21-1.43+q.y)*.7071;
   float dist=al-.35*pr,bend=clamp((al-cuff+.25)*4.04,0.,1.);
   vec2 r=vec2(q.x+.065-male*.046-bend*.10,pr-bend*(.014-male*.019));
   float pad=ar*smoothstep(.08,.22,al)*(1.-smoothstep(cuff-.018,cuff+.012,dist));
   vec2 lift=r*inversesqrt(dot(r,r)+.0001)*pad*(.009+.004*bend);
   q.x+=lift.x;q.y+=lift.y*.7071;q.z+=sign(q.z)*lift.y*.7071;
  }
  if(aX.x>5.5&&aX.x<6.5&&(aT.w>=1.&&aT.w<2.||aT.w>=5.)){
   float fill=tw*(.068+.054*fract(aB.w*28.6));
   q.x+=(q.x+.012)*fill;q.z*=1.+fill*.58;
  }
  // legs bare below the hem of a pair of shorts: the trouser leg is drawn in to a calf
  float cd=floor(aY.y/32.)${near?'':'+floor(aB.y/2048.)'};vSh=cd<.5?0.:cd<1.5?.51:cd<2.5?.60:.70;if(vSh>0.&&vC<2.5&&q.y<vSh+.05&&(q.y>.085||vC>1.5)&&ar<.5){float t=clamp((q.y-.18)/.24,0.,1.);vec4 R_=uLg[av],Lc=uLc[av];float r=q.y<.30?mix(R_.x,R_.y,clamp((q.y-.18)/.12,0.,1.)):mix(R_.y,R_.z,clamp((q.y-.30)/.12,0.,1.)),w=q.y<.30?mix(.036,.0555,smoothstep(.13,.31,q.y)):mix(.0555,q.y<.42?.0495:.057,q.y<.42?smoothstep(.35,.42,q.y):smoothstep(.42,.475,q.y)),k=min(1.,w/max(r,.03));k=mix(k,1.,smoothstep(vSh-.015,vSh+.012,q.y));k=mix(vC>1.5?.45:.80,k,smoothstep(.085,.13,q.y));vec2 c=vec2(mix(Lc.z,Lc.w,t),mix(Lc.x,Lc.y,t)*sign(q.z));float bk_=(1.-smoothstep(-.05,.0,q.x-c.x));q.x=c.x+(q.x-c.x)*k;q.z=c.y+(q.z-c.y)*k;q.x+=k<.999?(-.011*bk_*exp(-pSq((q.y-.335)/.065))+.006*(1.-bk_)*exp(-pSq((q.y-.470)/.030))):0.;if(k<.999&&q.y<vSh-.004&&q.y>.095){float dr=q.y<.31?.10:q.y<.42?-.06:.10;vec2 d_=q.xz-c;d_*=vec2(1.,1.15);rn=normalize(vec3(normalize(d_+1e-5),0.).xzy+vec3(-.35*bk_*exp(-pSq((q.y-.335)/.075)),-dr*2.-bk_*1.3*(q.y-.335)/.065*-.35*exp(-pSq((q.y-.335)/.065)),0.));}}
  ${near?`// faces: a smile, a frown, lifted brows, a mouth that talks now and then
  if(vC>2.5&&vC<3.5&&q.x>uFc[av].y-.12){float d=q.y-uFc[av].x,az=abs(q.z),lY=LIP[av],s1=fract(aB.w*13.1),s2=fract(aB.w*29.7),mo=aI.w-floor(aI.w+.5),/* below 0 who is telling something, above 0 a smile and at .4 a laugh */L_=clamp(mo*2.5,0.,1.),lf=smoothstep(.42,.9,L_),sm=mix((s1-.24)*1.45,1.35-.35*lf,smoothstep(0.,.45,L_)),co=exp(-pSq((az-.026)/.012)-pSq((d+lY)/.012)),ck=exp(-pSq((az-.040)/.018)-pSq((d+.012)/.018)),bw=exp(-pSq((az-.030)/.022)-pSq((d-.054)/.012)),ib=exp(-pSq((az-.012)/.012)-pSq((d-.052)/.012));
   float tk=mo<-.01?1.25*${syllables('aB.w','mo')}:s2<.12&&mo<.01?max(0.,sin(uTime*8.3+aB.w*50.)*.6+sin(uTime*5.1+aB.w*31.)*.5)*smoothstep(-.1,.5,sin(uTime*.7+aB.w*77.)):.40*lf,jw=(1.-smoothstep(-.010-lY,.004-lY,d))*smoothstep(-.115,-.085,d)*(1.-smoothstep(.03,.055,az));
   q.y+=co*(sm*.0065)+ck*max(sm,0.)*.0032+bw*(s2-.45)*.0075-ib*max(0.,.4-s1)*.008-jw*(tk*.0065);q.z+=sign(q.z)*co*sm*.0035;q.x+=ck*max(sm,0.)*.0030-co*max(sm,0.)*.002;q.z*=1.+(fract(aB.w*61.3)-.5)*.151*(1.-smoothstep(-.051,.039,d))*smoothstep(-.117,-.085,d);
   float bridge=exp(-pSq(q.z/.014)-pSq(d/.016)),jaw=(1.-smoothstep(-.062,-.028,d))*smoothstep(-.11,-.079,d);
   q.x+=bridge*(fract(aB.w*83.)-.5)*.009+jaw*(fract(aB.w*27.4)-.5)*.011;
   q.y+=jaw*(fract(aB.w*49.5)-.5)*.008;
  }
  // The same cut can have more lift or fall into a different parting.
  // Below the nape a tied tail lags the head by a few millimetres.
  // Move the underlying mass and the locks together at their shared roots.
  if(vC>2.5&&S>.86){
   float dy=q.y-uFc[av].x,back=uFc[av].y-q.x;
   float length_=fract(aB.w*192.1),side=fract(aB.w*77.3)-.5;
   if(av==5||av==20){
    float t=smoothstep(.183,.260,back)*(1.-smoothstep(-.113,.06,dy));
    q.x-=.016*t;
    q.z+=t*(.041*side+.008*sin(uTime*5.4+aB.w*21.));
    q.y+=t*(.049*length_-.014);
   }else if(av==18||av==21){
    float t=(1.-smoothstep(-.118,-.031,dy))*smoothstep(.102,.194,back);
    t*=max(smoothstep(.064,.091,abs(q.z)),smoothstep(.16,.20,back));
    q.z+=t*(.013*side+.005*sin(uTime*3.5+aB.w*18.));
    q.y+=t*(.037*length_-.005);
   }
   if((av<=6||av==11||av==18||av==20||av==21)&&mod(aB.y,2048.)<1024.){
    // The front roots dip between the temples. The same sweep moves the
    // skin immediately underneath, the locks and all three fine layers.
    float t=smoothstep(.076,.16,dy),z=q.z*16.-side*.38;
    float peak=max(0.,1.-z*z-36.*back*back);
    float loft=av==11?t*.36:t;
    q.y+=loft*(.018*length_-.004+.009*side*z)-.017*t*(1.-t)*peak;
    q.z+=loft*.029*side;
   }
  }
  `:''}if(mod(aB.y,2048.)>1023.9&&vC>2.5){float u_=smoothstep(.030,.060,q.y-uFc[av].x);vec2 cx=vec2(uFc[av].y-.105,0.);if(vC>3.5){q.xz=mix(q.xz,cx+(q.xz-cx)*.72,u_);q.y=mix(q.y,min(q.y,uFc[av].x+.075),u_);}else{
   // The brow is 55-65 mm above the tip of the nose. Take the crown
   // in above the brow. Compressing the forehead folded it over the eyes.
   u_=smoothstep(.066,.150,q.y-uFc[av].x);
   q.xz=mix(q.xz,cx+(q.xz-cx)*.95,u_);q.y-=.019*u_;
  }}
  else if(vC>4.5){
   // Three nested layers, swept down and sideways from the same root. Compress the close crop at the nape.
   float l=vC-4.35,g=fract(aB.w*61.3)-.5;
   float crop=1.-step(.9,uFc[av].z)*(1.-smoothstep(-.020,.055,q.y-uFc[av].x))*.67;
   q+=rn*l*.0032*crop;
   q.y-=l*.0016*(1.-smoothstep(.2,.9,rn.y));
   q.z+=l*.0028*g*smoothstep(.25,.74,rn.y);
  }
  if(vC>3.5&&vC<4.5){
   float dy=q.y-uFc[av].x,g=fract(aB.w*53.1)-.5;
   float up=smoothstep(.096,.148,dy);
   q.y-=up*(.008+.006*g);
   q.x+=.006*smoothstep(.217,.248,uFc[av].y-q.x);
   q.z+=up*g*.016;
  }
  ${near?`// A lock lies over the nape. The two overlapping layers of the
  // long hair have opposite bevel normals where their ends meet.
  // Follow the round mass under both layers, so a seam does not
  // turn a patch of the same hair from lit to unlit in one pixel.
  if(vC>2.5&&(av==18||av==20||av==21)){
   float dy=q.y-uFc[av].x,back=uFc[av].y-q.x;
   float t=smoothstep(.149,.202,back)*(1.-smoothstep(-.077,.021,dy));
   if(t>0.){
    vec3 axis=normalize(vec3(.107-back,.010,q.z*1.16));
    rn=normalize(mix(rn,axis,.83*t));
    vN0=rn;
   }
  }
  `:''}
  if(S<.86){/* the smaller the child, the larger the head for its body: a head does not shrink with the rest (five heads tall at five, six at ten) */float h=smoothstep(1.48,1.58,q.y),e=2.*max(0.,.85-length(instanceMatrix[0].xyz));q.z*=1.+(.16+e)*h-.07*(1.-h)*smoothstep(.92,1.32,q.y)*(1.-ar);q.xy+=h*(vec2(.13,.18)+e)*(q.xy-vec2(uFc[av].y-.116,1.58));}
  rp=q*S;/* one level of detail gives way to the next, both solid: the new body grows out from under the skin of the old one, and then the old one sinks into the new. Dots showed as a fringe wherever the two outlines differ, and the blur of a ride drew them out into combs */if(vC<3.5&&abs(vX.z)<.999)rp-=rn*SINK*(vX.z>0.?1.-smoothstep(0.,.6,vX.z):smoothstep(.4,1.,-vX.z));}vec3 PP=vec3(0.),NN=vec3(0.);`;
 // Give each speaker a cadence. The moving jaw and the opening between the lips
 // use the same syllables, with a short breath every few beats.
 const syllables=(seed,amount)=>`max(0.,sin(uTime*(14.+5.*fract(${seed}*13.1))+${seed}*50.)*.6+sin(uTime*(8.+3.*fract(${seed}*29.7))+${seed}*31.)*.5)*
  (.18+.82*smoothstep(-.72,.14,sin(uTime*(2.2+.85*fract(${seed}*7.9))+${seed}*77.)))*min(1.,-${amount}*3.4)`;
 const vsN=u=>s=>{Object.assign(s.uniforms,U,u);s.vertexShader='const float SINK=.012;attribute vec4 skI,skW;attribute float aC;\n'+VD(true)+s.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
vec3 rp=position,rn=normal;vC=floor(aC);{float ao=fract(aC*32.)*1.6;vShade=vec2(ao*sqrt(ao),.125*pSq(1.-floor(fract(aC)*32.)/31.));}${BODYV(true)}for(int i=0;i<4;i++)if(skW[i]>.02)bone(int(skI[i]+.5),av,fa,int(aI.y),fr,rp,rn,skW[i],PP,NN);{float sw=dot(skW,step(vec4(.0201),skW));PP/=sw;
 // Keep the top of the shin under the curved skirt hem as the knee
 // bends. The seated animation otherwise lets it break through the fold.
 if(av==15&&vC>1.5&&vC<2.5&&uv.y<.2475&&(uv.x<.196||uv.x>.472)&&
   ((fa>=${CLIP.f.s1.f0}&&fa<${CLIP.f.sr.f0+CLIP.f.sr.n})||
    (fa>=${CLIP.f.sd.f0}&&fa<${CLIP.f.sl.f0+CLIP.f.sl.n}))){
  PP.xy-=vec2(.026,.024)*smoothstep(.427,.540,position.y);
 }
 vBd=clamp((1.-dot(gQ,gQ)/(sw*sw))*11.,0.,1.4);}{float k_=smoothstep(.80,1.60,PP.y/uFc[av].w);PP.x+=aY.z*k_*k_;}{float am=1.-2.*fract(aI.y),ps=PP.y/uFc[av].w,w1_=sin(uTime*(.19+fract(aB.w*5.9)*.2)+aB.w*23.),w2_=sin(uTime*(.27+fract(aB.w*3.7)*.22)+aB.w*57.),tw=am*w1_*(1.55-.55*w1_*w1_)*.15*smoothstep(.95,1.35,ps),c_=cos(tw),s_=sin(tw);PP=vec3(PP.x*c_+PP.z*s_,PP.y,PP.z*c_-PP.x*s_);NN=vec3(NN.x*c_+NN.z*s_,NN.y,NN.z*c_-NN.x*s_);float cw=smoothstep(.54,.66,am);PP.z+=am*w2_*(1.55-.55*w2_*w2_)*.043*smoothstep(.15,1.,ps)*(1.-cw);
 /* who stands, stands on one leg and then on the other: the hip goes out over it, the free knee gives way, the shoulders tilt against the hip. Both feet stay where they are, one a little ahead. sway() and toWorld() in 17a_crowd.js do the same for what is carried */
 // Fingers reach below the hip in bind pose. Blend hips and knees only
 // between the arms. A hard cut at .98 m used to shear fingertips by 4 cm.
 if(cw>0.){float g=clamp(w2_*1.9,-1.,1.),S_=uFc[av].w,r=rp.y/S_,z_=rp.z/S_,sl=sign(rp.z),ar=smoothstep(.17,.25,abs(z_))*smoothstep(.70,.85,r),lg=(1.-smoothstep(.86,1.00,r))*(1.-smoothstep(.24,.32,abs(z_)));g*=(1.5-.5*g*g)*cw*(.6+.4*fract(aB.w*7.7));float s0=fract(aB.w*19.3)-.5;
  // The loose hand hangs beside the hip and goes with it as weight
  // shifts. A grip, linkage or gesture follows the shoulder as before.
  float dz=mix(mix(.050,.012,smoothstep(.95,1.45,ps)),.012,aY.w<0.?0.:ar)*mix(1.,smoothstep(.06,.86,r),step(r,.98)),zc=clamp(PP.z/S_,-.2,.2);PP.z+=S_*g*dz;PP.y+=S_*g*zc*(.09*exp(-pSq((r-.98)/.13))*(1.-ar)-.10*max(ar,smoothstep(1.10,1.45,ps)*smoothstep(.84,1.10,r)));
  PP.x+=S_*lg*(max(0.,-sl*g)*.085*exp(-pSq((r-.50)/.19))+cw*sl*s0*.13*(1.-smoothstep(.10,.88,r)));PP.z+=S_*lg*cw*sl*.022*(1.-smoothstep(.10,.88,r));}
 // Tilt each sole with the paving under it, letting the leg above the shin
 // keep its recorded pose. Follow the same slopes as the contact shadows.
 if(PP.y<.42&&fract(aY.y)>0.){
  float bits=floor(fract(aY.y)*8192.+.5);
  vec2 grade=(vec2(floor(bits/64.),mod(bits,64.))-32.)*.005;
  PP.y+=dot(grade,PP.xz)*(1.-smoothstep(.12,.42,PP.y));
 }}`).replace('#include <beginnormal_vertex>','vec3 objectNormal=normalize(NN);').replace('#include <begin_vertex>','vec3 transformed=PP;vPw=(instanceMatrix*vec4(PP,1.)).xyz;')};
 const vsF=u=>s=>{Object.assign(s.uniforms,U,u);s.vertexShader='const float SINK=.022;uniform highp sampler2D tF;\n'+VD(false)+s.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
vec4 f0=texelFetch(tF,ivec2(gl_VertexID*2,int(aI.w+.5)),0),f1=texelFetch(tF,ivec2(gl_VertexID*2+1,int(aI.w+.5)),0);vec3 rp=f0.xyz;int fb=int(f0.w);vC=float(fb%8);vec3 rn=vec3(f1.z,1.-abs(f1.z)-abs(f1.w),f1.w);if(rn.y<0.)rn.xz=(1.-abs(rn.zx))*sign(rn.xz);rn=normalize(rn);${BODYV(false)}bone(fb/8,av,fa,int(aI.y),fr,rp,rn,1.,PP,NN);{float k_=smoothstep(.80,1.60,PP.y/uFc[av].w);PP.x+=aY.z*k_*k_;}
 #ifdef USE_MAP
 {float a_=float(av);vMapUv=vec2((mod(a_,${GX}.)+clamp(f1.x,.01,.99))/${GX}.,1.-(floor(a_/${GX}.)+1.-clamp(f1.y,.015,.985))/${GY}.);}
 #endif`).replace('#include <beginnormal_vertex>','vec3 objectNormal=normalize(NN);').replace('#include <begin_vertex>','vec3 transformed=PP;vPw=(instanceMatrix*vec4(PP,1.)).xyz;')};
 const FD=near=>square+`${near?'varying vec2 vShade;vec2 gSkinSlope=vec2(0.);':''}flat varying vec4 vT,vB,vX;varying vec4 vR;varying vec3 vPw,vN0;varying float vC,vA,vBd;uniform sampler2D tM,tPr;uniform vec4 uLm[${nA}],uFc[${nA}];float gSk,gHr,gCl,gEy,gSy,gOc,gSt,gRo,gTl;varying float vSh;uniform sampler2D tHa;uniform sampler2DArray tFa,tHm;uniform float uFine;uniform vec4 uHb[${nA}];const vec3 SKP[10]=vec3[10](${SKIN.map(k=>`vec3(${k.r.toFixed(4)},${k.g.toFixed(4)},${k.b.toFixed(4)})`).join(',')});float gMo=0.,gBl,gCd,gCv,gCa,gHc=.5,gHf=.5;${near?'uniform vec4 uGm,uGn;uniform float uSp;':''}float gFd=0.;vec3 gTN;uniform vec4 uSc[${nA}],uTc[${nA}];const vec3 PKC[8]=vec3[8](${PACKC.map(h=>{const k=K(h);return`vec3(${k.r.toFixed(4)},${k.g.toFixed(4)},${k.b.toFixed(4)})`}).join(',')});vec3 gQ0;\n`+LMG+CLOTH+`
 // A belted gilet or a padded jacket. The spacing of the baffles and the
 // direction of seams are cut with the jacket, including where they wrap
 // round the arm. Return the dark join, slope, crossfall and zip.
 vec4 quilt(vec3 q,float arm,float sd,float px){
  float pitch=.063+.056*fract(sd*81.5),slope=floor(fract(sd*41.5)*4.)*.16-.24;
  float u=mix(q.y+slope*abs(q.z)+q.x*.034,cAl,arm);
  float y=fract(u/pitch+fract(sd*52.6)),e=.001+px*.54;
  float gap=min(y,1.-y)*pitch,fade=1.-smoothstep(pitch*.19,pitch*.41,px);
  float join_=(.25*(1.-smoothstep(.0004-e,e+.002,gap))+.16*(1.-smoothstep(0.,.011,gap)))*fade;
  float zp=abs(q.z-.002*sin(q.y*29.));
  float zip=(1.-smoothstep(.005-e,.006+e,zp))*(1.-smoothstep(.008,.024,px));
  return vec4(join_,.32*fade*cos(y*3.1416),slope*sign(q.z),zip);
 }`,
 HAIR=`// Hair runs out from an off-centre part, then down around the temples and neck.
 // Projecting linear stripes onto a round head gives concentric rings on one side.
 vec2 gHuv,gAcross=vec2(1.,0.);vec3 gFibre=vec3(0.,1.,0.);float gGlint=0.;
 vec2 hairUV(vec3 q,vec4 fc,float seed){
  vec3 p=q-vec3(fc.y-.126,fc.x+.035,0.);
  float crown=smoothstep(-.016,.104,p.y),part=fract(seed*17.1)-.5;
  vec2 r=p.xz-vec2(.012,.099*part)*crown;
  float turn=(.23+.33*fract(seed*23.))*sign(part),front=smoothstep(-.044,.098,p.x);
  float a=atan(r.y,r.x+.00001)+turn*front*crown;
  float v=p.y-.47*length(r)*crown;
  return vec2(a*.15915494,v);
 }
 `,
 HAIR_TONE=`
 vec3 hairTone(float dye,float grey,float seed){
  float h=fract(seed*31.27),v=.77+.49*fract(seed*71.3);
  if(dye<.5)return max(.006,grey)*v*(grey>.125&&grey<.135?vec3(1.01,.985,.89):vec3(1.23,.92,.69));
  vec3 base=dye<1.5?mix(vec3(.011,.009,.008),vec3(.024,.017,.014),h):
   dye<2.5?mix(vec3(.024,.013,.007),vec3(.074,.034,.018),h):
   dye<3.5?mix(vec3(.093,.054,.027),vec3(.235,.161,.085),h):
   mix(vec3(.070,.063,.054),vec3(.22,.211,.193),h);
  return base*v;
 }
 `,
 SHIRT=`
   if(dz==1.){float zg=abs(fract(uu/.075)-.5)*.075;t*=1.-.065*bar_((vv+zg*1.2)/.030,.5,gPx/.030);}
   else if(dz==2.)t=mix(t,t2,bar_(uu/.036,.075,gPx/.036)*.85);
   else if(dz==3.){float k=(1.-smoothstep(.98,1.32,q.y))*(1.-cArm);t=mix(t,t2,k*.75);t*=1.+.10*(bar_((vv+uu*.6)/.05,.5,gPx/.05)-.5);}
   else if(dz==4.){t=mix(t,t2,cArm*bar_((q.x+.02)/.20+.42,.16,gPx/.2)+(1.-cArm)*smoothstep(1.395,1.40,q.y+abs(q.z)*.10));}
   else if(dz==5.)t=mix(t,t2,.55*bar_((q.y-1.19)/.40,.09,gPx/.4)*(1.-cArm));
   else if(dz==6.)t=mix(t,t2,cArm);
   else if(dz==7.)t=mix(t,t2,bar_((uu+vv)/.09,.10,gPx/.09)*.9*(1.-cArm)*smoothstep(1.05,1.25,q.y));
   else if(dz==8.){t=mix(t,vec3(dot(t,vec3(.3,.6,.1))),.14);t*=1.+.12*(vn(q.zy*8.+sd*5.)-.5);}
   if(dz==3.||dz==1.&&fract(sd*37.7)<.4)t=mix(t,t2,(1.-cArm)*smoothstep(.80,.93,abs(vN0.z))*step(q.y,1.33)*.85);// side panel
`,
 // UVs for one of the 320 by 64 strips. Sample the centre 64 only for a badge.
 PRINT=`float ink(vec2 q,float side,float row,float scale){
  vec2 uv=vec2(.25+side*.5+q.x*scale*.5,.6875-row*.125+q.y*.125);
  return textureGrad(tPr,uv,dFdx(uv),dFdy(uv)).a;
 }
`,
 /* Surface masks, in application order:
    Exposed insteps and the band on a boy's arm need corrections before recolouring. Ignore the edges of a face overlay where hair intrudes.
    The cap model has no eyeballs. Its eyes go on the face and use less gloss. A cuff is slanted from thumb to wrist, and belongs to the sleeve.
    Leave watches alone. Dye the printed numbers, vest, jacket seams, track top zips, hoodie panels and pocket label as part of the garment.
    At the neck, correct missing skin on the vest and the hair mask that overlaps it. Missing triangles behind some hair cards expose the back
    of the face. Treat it as hair and keep the scalp underneath dark. Limit eye whites under the lids. Shade skin beside a hem using the blurred mask.
    One pigment per person. On bodies, and in children’s faces outside brows, eyes, nose and lips, the original pictures supply only a small brightness variation, never hue. Grown faces keep their beards and lines, at half the hue.
    Above the brow and behind the ears the mask also covers hair that is only painted on the scalp: there the picture stays, or children go bald.
    Apply contact shadows after recolouring so cuffs, hems and hair can shade the skin without changing the pigment. */
 COLR=near=>`#include <color_fragment>
 {vec4 nm=texture2D(tM,vMapUv);vec2 k_=${near?'nm.ba':'nm.rg'};float hu_=0.,rootEdge=0.;${near?`
  // Break the hairline up in small clumps. A few millimetres of motion are
  // enough. Moving it by whole centimetres produced a fringe of straight teeth.
  if(vC>2.5&&vC<3.5&&vMapUv.y<.5){
   vec4 fc=uFc[int(vA+.5)];vec3 r=vR.xyz/fc.w;
   float px=max(length(dFdx(r)),length(dFdy(r)));
   vec2 ux=dFdx(vMapUv),uy=dFdy(vMapUv),d=r.xy-fc.yx;
   float at=max(smoothstep(.040,.055,d.y),(1.-smoothstep(-.085,-.070,d.x))*smoothstep(-.095,-.075,d.y));
   if(at>0.&&px<.0045){
    vec2 hp=vec2(r.z+r.x*.22-(r.y-fc.x)*.37,r.y);
    float bundle=vn(hp*vec2(172.,54.)+vB.w*23.)-.5;
    vec4 tuft=textureLod(tHa,hp/vec2(.076,.13),max(0.,log2(px*3600.)));
    vec2 a_=textureLod(tM,vMapUv+vec2(0.,.008),2.6).ba;
    hu_=smoothstep(.06,.96,a_.y*(1.-a_.x))*smoothstep(.04,.06,d.y);
    // Only where there is hair above this texel, let a whole lock
    // break the outline together. Leave brows and skin elsewhere alone.
    bundle=mix(bundle,(tuft.a-.54)*1.35,hu_);
    float tip=(tuft.r-.5)*(1.-.32*hu_);
    float detail=at*(1.-smoothstep(.002,.0045,px));
    rootEdge=(tuft.a-.54+.45*tip)*detail;
    vec2 pos=vMapUv+vec2(.0012*bundle,.0060*bundle+.0095*tip)*detail;
    k_=textureGrad(tM,pos,ux,uy).ba;
    diffuseColor.rgb=textureGrad(map,pos,ux,uy).rgb;
   }
  }`:''}gSk=smoothstep(.3,.7,k_.x);float rec=smoothstep(.3,.75,k_.y),hd=step(2.5,vC);gCd=vC>4.5||uHb[int(vA+.5)].w<-.5&&vC<3.5?0.:max(step(3.5,vC),hd*${near?'step(.5,vMapUv.y)*step(.667,vMapUv.x)':'0.'});if(vC>4.5||gCd>.5){gSk=0.;gHr=1.;rec*=step(.3,k_.y);}else{gHr=hd*rec*(1.-gSk);if(uHb[int(vA+.5)].w<-1.5)gHr*=step(vC,3.5);}gCl=(1.-hd)*(1.-gSk);gEy=step(2.5,vC)*step(vC,3.5)*(1.-gSk)*(1.-gHr)*step(vMapUv.y,.185)*step(vMapUv.x,.79);vec4 Lm=uLm[int(vA+.5)],Fc=uFc[int(vA+.5)];
  if(Fc.z<.35&&hd<.5&&vR.y<.17*Fc.w){vec3 p_=diffuseColor.rgb,s_=uSc[int(vA+.5)].rgb;float sf=smoothstep(.30,.46,dot(p_,vec3(.3,.6,.1))/dot(s_,vec3(.3,.6,.1)))*(1.-smoothstep(.66,.80,p_.b/max(p_.r,.002)))*smoothstep(1.02,1.18,p_.r/max(p_.g,.002))*(1.-rec);gSk=max(gSk,sf);gCl=(1.-hd)*(1.-gSk);}
 vec3 c=diffuseColor.rgb;float l=dot(c,vec3(.3,.6,.1)),md=floor(vT.w+.001),top=step(.5,vC)*step(vC,1.5),bot=step(1.5,vC)*step(vC,2.5);
 // A long coat overlaps the trouser mesh at the hips. Use the cloth
 // above its hem on both sides of that seam, even as the knee comes up.
 float hem19=abs(vA-19.)<.5&&vC>.5&&vC<2.5?smoothstep(.762,.776,vR.y/Fc.w):0.;
 if(hem19>.0){top=1.;bot=0.;rec=1.;l=mix(l,Lm.x,.94*(1.-smoothstep(.95,1.09,vR.y/Fc.w)));}
 float lt=(l+.012)/(Lm.x+.012),lb=(l+.012)/(Lm.y+.012),sd=vB.w,g=mod(vX.x,16.),xc=floor(vX.x/16.+.001);vec4 Sc=uSc[int(vA+.5)],Tc=uTc[int(vA+.5)];gQ0=vR.xyz/Fc.w;vec3 q=gQ0;gPx=max(length(dFdx(q)),length(dFdy(q)));gG=vec3(0.);gRo=0.;gTl=0.;gSy=0.;gOc=1.;gSt=.5;clothF(q);
  if(md>4.5){md=1.;Sc.w=.477+.075*step(.5,Fc.z);Tc.w=-.001;}
  // A fleece covers the low neckline of a summer top too.
  if(vT.w>=5.&&hd<.5&&vC<1.5&&q.y<1.458+.091*smoothstep(.022,.099,abs(q.z))&&q.y>1.08){
   // A t-shirt seam can cross both the front and rear of the shoulder.
   // Under the fleece, uninterrupted cloth continues to the cuff.
   lt=mix(lt,1.,max(gSk,1.-rec));gSk=0.;gCl=rec=top=1.;
  }
  float bnd_=0.,contact=(1.-.28*hu_*gSk)*(1.-.34*(1.-smoothstep(.001,.023,vShade.y))*gSk);${near?'if(Fc.w<.86&&Fc.y>.1&&uGm.w<.30&&hd<.5&&cArm>.5&&cAl>uGm.w+.03&&cAl<.50){bnd_=gSk=1.;gCl=0.;rec=0.;c=Sc.rgb*.95;}':''}
   float bare=Sc.w<=0.?step(.24,cAl)*step(.5,cArm)*(1.-hd):0.;if(cAl<.37||cAl>.55){gSk=max(gSk,bare);gCl*=1.-bare;}
  if(Tc.w>.5&&hd>.5){gHr=max(gHr,(1.-gSk)*(1.-gEy)*step(vC,3.5));}else if(Tc.w>.5&&q.y>1.28&&abs(q.z)<.12)c*=mix(vec3(1.),vec3(1.12,1.26,1.42),gSk);
  float fcd=mod(floor(vB.y/16.),64.),tn=clamp(mod(vB.y,16.),.5,9.49)-.5;vec3 Hb=uHb[int(vA+.5)].rgb,TN=mix(SKP[int(tn)],SKP[min(9,int(tn)+1)],fract(tn))*(1.+(vec3(fract(sd*31.7),fract(sd*53.3),fract(sd*77.1))-.5)*vec3(.12,.09,.13));gTN=TN;gBl=0.;
  ${near?`{// somebody's face, laid over the head everyone of this build shares
   vec2 ht_=vec2((vMapUv.x-.6666667)*3.,1.-vMapUv.y*2.),f=(ht_-vec2(.18,.08))/vec2(.64,.52),f1=dFdx(f),f2=dFdy(f);if(uFine>0.&&Fc.w>.86&&fcd<62.5&&hd>.5&&vC<3.5&&f.x>0.&&f.x<1.&&f.y>0.&&f.y<1.){vec4 F=textureGrad(tFa,vec3(${faceUV},fcd),f1${faceDx},f2${faceDx});
    if(gPx<.0026&&f.y<.39)F.a=mix(F.a,textureLod(tFa,vec3(${faceUV},fcd),2.7).a,.64);
    if(abs(uHb[int(vA+.5)].w-13.)<.1)F.a*=1.-rec*(1.-gSk)*smoothstep(.20,.31,abs(f.x-.5));float own=rec*(1.-smoothstep(.3,.7,k_.x))*(abs(Fc.z-.76)<.01?smoothstep(.26,.36,abs(f.x-.5)):1.),up=max(1.-smoothstep(.222,.240,f.y+(vn(vec2(f.x*70.,f.y*7.)+sd*9.)-.5)*.045),smoothstep(.29,.33,abs(f.x-.5))*step(f.y,.56)),k=F.a*(1.-own*up)*(1.-gEy)*uFine*(1.-smoothstep(.225,.275,abs(f.x-.5))*(1.-smoothstep(.30,.36,f.y)))*(abs(fcd-53.)<.5?smoothstep(.27,.34,f.y):1.);own*=uFine;c=mix(c,Hb,own*(1.-up)*(1.-F.a)*smoothstep(.5,.62,f.y)*(1.-gEy));gSk=mix(gSk,1.,own*(1.-up)*smoothstep(.5,.62,f.y)*(1.-gEy));c=mix(c,Hb*F.rgb*F.rgb*2.,k);gSk=max(gSk,k);gHr*=1.-max(k,own*(1.-up)*smoothstep(.5,.62,f.y));}
  }`:''}
  ${near?`if(Fc.z>1.5)gEy=0.;if(Fc.z>1.5&&hd>.5&&vC<3.5&&q.x>Fc.y-.075){float k0=floor(uTime*.55+sd*37.);vec2 lk=(vec2(h21(vec2(k0,sd*91.)),h21(vec2(sd*53.,k0)))-.5)*vec2(.0036,.0014),e=vec2(abs(q.z)-.0345,q.y-Fc.x-.0345),i_=vec2(q.z-sign(q.z)*.0345,e.y)-lk;float w_=gPx*.7+.0002,yy=abs(e.y)/(e.y>0.?.0062:.0048)+e.x*e.x/.000196,in_=(1.-smoothstep(1.-w_*160.,1.+w_*160.,yy)),r_=length(i_);if(in_>0.){vec3 ec=mix(vec3(.30,.27,.255),vec3(.050,.026,.014)*(.7+.8*vn(vec2(atan(i_.y,i_.x)*5.,2.))),(1.-smoothstep(.0056-w_,.0058+w_,r_)));ec*=1.-.95*(1.-smoothstep(.0024-w_,.0026+w_,r_));ec*=mix(1.,.45,smoothstep(.45,1.,yy)*step(0.,e.y));c=mix(c,ec,in_);gSk*=1.-in_;gHr*=1.-in_;gEy=in_*.28;}}`:''}
  // dyed cloth takes its light and dark from a blurred copy: the photograph's own noise, stretched by the dye, used to show as black specks
  float bq=(1.-hd)*(1.-gSk);{vec3 cb=${near?'texture2D(map,vMapUv,md>1.5&&md<3.5?4.2:vX.x>0.&&mod(vX.x,16.)>.5&&abs(mod(vX.x,16.)-5.5)>1.3?3.2:1.6).rgb':'c'};float lq=dot(cb,vec3(.3,.6,.1));lq=clamp(lq,.45*l,2.2*l+.01);l=mix(l,lq,bq*(1.-hem19));lt=(l+.012)/(Lm.x+.012);lb=(l+.012)/(Lm.y+.012);lt=mix(lt,sqrt(lt),.45);lb=mix(lb,sqrt(lb),.35);}
  // cuffs: cut at a measured distance down the arm, straight round the wrist
  float ro=Tc.w<-1.?(q.z>0.?-1.-Tc.w:9.):Tc.w<0.?-Tc.w:9.;
  if(Sc.w>0.&&hd<.5&&vC<1.5&&abs(q.z)>(vT.w>=5.?.163:.25)&&q.y>.7&&cAl>min(Sc.w-.13,ro)){float cE=cAl-.35*cPr,kn=step(fract(Sc.w*1000.+.25),.5);float sl=(1.-smoothstep(-gPx*.7-.0006,gPx*.7+.0006,cE-Sc.w)),rb=smoothstep(Sc.w-.050,Sc.w-.046,cE);if(sl>.5){float nr=max(max(rb,smoothstep(ro-.006,ro+.006,cAl)),(1.-rec)*(1.-gSk)*step(l,.2));lt=mix(lt,ro<8.?1.10:.95,max(nr*step(ro,8.),max(gSk,rb*.7)));lt=mix(lt,.86+.14*bar_(cPr/.008+q.x/.008,.5,gPx/.008),rb*kn);lt*=1.-.30*(1.-smoothstep(.001,.007,abs(cE-Sc.w+mix(.012,.050,kn))))*step(.004,cAl);c=mix(c,Tc.rgb*lt,max(nr,gSk));gSk=0.;gCl=1.;rec=max(rec,nr);top=1.;}else{c=mix(Sc.rgb,c,smoothstep(.2,.8,gSk));contact=.72+.28*smoothstep(0.,.018,cE-Sc.w);gSk=1.;gCl=0.;rec=0.;}}
 float fr=step(0.,vR.w),tk=1.-cArm,sl_=step(.205,abs(q.z))*step(.8,q.y),
       vv=mix(q.y,-cAl,sl_),uu=mix(q.z,cPr+.55*q.x,sl_);
 if(md>.5){vec3 t=vT.rgb,t2=unpk(vX.y);float w=max(rec,Tc.w*(1.-gSk)*step(q.y,1.6))*min(1.,top+bot*step(.2,fract(vX.x)))*(1.-bare);vec4 r=vR;
  if(md>1.5&&md<3.5){// a supporter's top: years and washes differ. No player's name or sponsor
   float dz=floor(g+.01);vec3 b0=t;lt=mix(1.,lt,.45);w=max(w,top*(1.-gSk)*step(1.02,r.y)*(1.-bare));gSy=dz==4.||dz==7.?.5:.85;
   ${SHIRT}
   ${near?`{
    float neck=vShade.y,co=top*(1.-smoothstep(.014-gPx,.015+gPx,neck));
    if(abs(uHb[int(vA+.5)].w)<.01)co=0.;
    t=mix(t,dz==4.?t:t2,co);
    lt*=1.-.28*(1.-smoothstep(.0004,.005,abs(neck-.0155)))*top;
    if(gPx<.002&&co>.01){
     float row=atan(q.z,q.x-uGm.x);
     lt*=1.+.11*cos(row*196.)*co*(1.-smoothstep(.0006,.002,gPx));
     lt*=1.-.24*(1.-smoothstep(.0004,.0015,abs(neck-.011)))*step(.36,fract(row*38.2));
    }
    float cu=cArm*smoothstep(uGm.w-.021,uGm.w-.019,cAl)*step(cAl,uGm.w+.02)*step(Sc.w,0.);if(uGm.w<.40)t=mix(t,t2,cu);}
    // Prints follow the cut of this body, including the smaller children's tops. A worn print picks up the weave.
    if(tk>.5&&top>.5&&gPx<.012){
     float side=md-2.,grade=(1.-smoothstep(.004,.012,gPx)),style=fract(sd*97.3);
     vec3 dye=mix(vec3(.71,.70,.66),vec3(.006,.015,.056),step(.29,dot(b0,vec3(.3,.6,.1))));
     if(q.x>-.01&&fr>.5){
      vec2 badge=vec2(-q.z-.078,q.y-1.326)/.060;
      if(abs(badge.x)<.50&&abs(badge.y)<.50){
       float r=length(badge),e=gPx/.060,clothPatch=(1.-smoothstep(.479-e,.479+e,r));
       vec3 bc=mix(vec3(.012,.040,.125),mix(dye,vec3(.83,.63,.24),.25),ink(badge,side,3.,.20));
       t=mix(t,bc*(.92+.18*bar_(r*20.,.5,e*20.)),clothPatch*grade);
       lt*=1.-.20*(1.-smoothstep(e,e+.034,abs(r-.48)))*grade;
      }
      if(style<.46){
       vec2 p=vec2(-q.z/.258,(q.y-1.216)/.062);
       if(abs(p.x)<.5&&abs(p.y)<.5){
        float row=style<.15?0.:style<.33?1.:2.;
        t=mix(t,dye,.92*grade*ink(p,side,row,1.));
       }
      }
     }else if(q.x<-.04&&fract(sd*61.)<.62&&(Sc.w==0.||uGm.w<.40)){
      float N=1.+floor(fract(sd*83.)*24.),two=step(9.5,N);
      vec2 p=vec2(q.z/.118,(q.y-1.115)/.215);p.x+=.5+.5*two;
      vec2 g1=vec2(dFdx(p.x)*.078,dFdx(p.y)*.25),g2=vec2(dFdy(p.x)*.078,dFdy(p.y)*.25);
      float ci=floor(p.x);
      if(ci>=0.&&ci<1.+two&&p.y>0.&&p.y<1.){
       float dg=two>.5?(ci<.5?floor(N/10.):mod(N,10.)):N;
       float al=textureGrad(tPr,vec2((dg+mix(.11,.89,fract(p.x)))/10.,p.y*.25),g1,g2).a;
       t=mix(t,dye,al*.94*grade*smoothstep(.0,.064,.5-abs(fract(p.x)-.5)));
      }
      vec2 np=vec2(q.z/.242,(q.y-1.382+q.z*q.z*.88)/.055);
      if(style<.74&&abs(np.x)<.5&&abs(np.y)<.5)t=mix(t,dye,.92*grade*ink(np,side,style<.42?0.:1.,1.));
     }
    }`:''}
   }
  else if(g>.5&&md<1.5){lt=mix(1.,lt,.72);g=floor(g+.01);
   if(g<1.5){t=mix(t,t2,bar_(vv/.043,.38,gPx/.043));}
   else if(g<2.5){float P=.058,a=bar_(vv/P,.5,gPx/P),b=bar_(uu/P+.2,.5,gPx/P),f=bar_(vv/P+.72,.07,gPx/P)+bar_(uu/P+.92,.07,gPx/P);t=mix(t,t2,(a+b)*.5);t=mix(t,vec3(.62,.58,.50),min(f,1.)*.55);}
   else if(g<3.5){// open shirt: a strip of T-shirt down the front, the placket throwing a line of shade on it
    float e=.030+.050*(1.-smoothstep(.98,1.36,q.y))+.004*sin(q.y*15.+sd*30.),d=abs(q.z+.006)-e;float k=fr*step(.25,vR.w)*tk*step(q.y,1.47);t=mix(t,t2,k*(1.-smoothstep(-.002,.002,d)));lt*=1.-k*.55*smoothstep(-.022,-.001,d)*(1.-smoothstep(-.001,.003,d));}
   else if(g<4.5){vec2 z=vec2(uu,vv)/.052;vec2 i=floor(z),f=fract(z)-.5;float h=h21(i+sd*31.);f-=(vec2(h,fract(h*7.3))-.5)*.45;float a=atan(f.y,f.x),pt=length(f)/(.20+.13*abs(cos(a*2.5+h*6.)));float k=mix((1.-smoothstep(.9,1.+gPx*20.,pt)),.3,smoothstep(.02,.045,gPx));t=mix(t,mix(t2,vec3(.6,.55,.40),step(.72,fract(h*13.))),k*.9);t=mix(t,t*.4,(1.-smoothstep(.25,.35,pt))*step(gPx,.008));}
   else if(g<5.5){float k=fr*step(.3,vR.w)*tk,zp=(1.-smoothstep(.0015,.0035,abs(q.z))),pk=max((1.-smoothstep(.0015,.0035,abs(abs(q.z)-.135+(q.y-1.)*.45))),0.)*step(.975,q.y)*step(q.y,1.115)+(1.-smoothstep(.0015,.0035,abs(q.y-1.115)))*step(abs(q.z),.085),cd=(1.-smoothstep(.0025,.0045,abs(abs(q.z)-.034-.004*sin(q.y*40.))))*step(1.24,q.y)*step(q.y,1.40);float fz=(1.-smoothstep(.004,.01,gPx));t*=1.-k*fz*.45*min(1.,zp*step(fract(sd*7.),.5)+pk);t=mix(t,vec3(.55),k*fz*cd*.8);}
   else if(g<6.5){// padded gilet over a long sleeve
    float coat=step(length(t-t2),.03),arm=step(.5,cArm)*coat,area=max(tk,coat);
    vec4 sew=quilt(q,arm,sd,gPx);
    t=mix(t,t2,cArm)*(1.-area*sew.x);
    vec3 row=arm>.5?vec3(0.,-.7071,.7071*sign(q.z)):vec3(.034,1.,sew.z);
    gG+=row*sew.y*area*top;gSy=area*top;
    float zp=fr*step(.3,vR.w)*tk*sew.w;
    t=mix(t,vec3(.013,.014,.017),zp*.85);
    t+=zp*vec3(.034,.031,.029)*(1.-smoothstep(.0005,.002,abs(q.z)))*bar_(q.y/.004,.37,gPx/.004);
    lt=mix(lt,1.,.56);
   }
   else if(g<7.5){float k=smoothstep(1.235,1.240,q.y+abs(q.z)*.10);t=mix(t,t2,k*(1.-cArm)+cArm*(1.-smoothstep(.095,.10,cAl)));gSy=1.;}
   else if(g<8.5){// a drawn shape on the chest, never words
    vec2 p=vec2(q.z,q.y-1.245)/.10;float k=fr*step(.35,vR.w)*tk*(1.-smoothstep(.005,.012,gPx)),m=0.,kd=floor(fract(sd*9.7)*4.),e=gPx*9.+.01;if(kd<.5){float d=length(p);m=(1.-smoothstep(.72,.72+e,d))*(p.y<.1?${mobile?'step(.45,fract(p.y*6.))':'1.-bar_(p.y*6.,.45,gPx*6.)'}:1.);}else if(kd<1.5){m=(1.-smoothstep(-e,e,max(abs(p.x)*1.1+p.y-.55,-p.y-.55)))-(1.-smoothstep(-e,e,max(abs(p.x-.12)*1.3+p.y-.12,-p.y-.55)))*.7;}else if(kd<2.5){vec2 i=fract(p*2.6)-.5;m=(1.-smoothstep(.36,.36+e,length(i)))*step(abs(p.x),.77)*step(abs(p.y),.77);}else{m=(1.-smoothstep(.05,.05+e,abs(abs(p.y+.18*sin(p.x*6.))-.22)))*step(abs(p.x),.85);}t=mix(t,t2,m*k*.92);}
   else if(g<9.5){t=mix(t,t2,mix((1.-smoothstep(.26,.26+gPx*30.,length(fract(vec2(uu,vv)/.021)-.5))),.21,smoothstep(.006,.016,gPx)));}
   else{t=mix(t,t2,bar_(uu/.021,.16,gPx/.021));}}
  if(Fc.w<.8&&Fc.y>.1&&g>.5&&md<1.5){float w_=top*(1.-gSk)*(1.-bare)*tk,p_=max((1.-rec)*fr,smoothstep(-.1,.45,vR.w))*w_;lt=mix(lt,1.02,p_);w=max(w,w_*fr);}
   if((abs(uHb[int(vA+.5)].w-16.)<.1||abs(uHb[int(vA+.5)].w-9.)<.1)&&md<1.5){float w_=top*(1.-gSk)*(1.-bare);lt=mix(lt,1.02,w_);w=max(w,w_);}
  ${near?`{float b_=(1.-fr)*top*(1.-gSk)*(1.-bare)*step(sampledDiffuseColor.r*2.,sampledDiffuseColor.b)*step(.06,sampledDiffuseColor.b);w=max(w,b_);lt=mix(lt,1.,b_*(1.-rec));}`:''}
  if(abs(uHb[int(vA+.5)].w-8.)<.1){float j_=(1.-rec)*top*(1.-gSk)*(1.-bare)*step(.10,abs(q.z));lt=mix(lt,.9,j_);w=max(w,top*(1.-gSk)*(1.-bare)*step(.10,abs(q.z)));}
  if(abs(uHb[int(vA+.5)].w-6.)<.1)c=mix(c,vec3(dot(c,vec3(.3,.6,.1))),(1.-rec)*top*(1.-gSk));
  if(Fc.z>1.5&&vC<1.5){float w_=top*(1.-gSk)*(1.-bare);lt=mix(lt,1.,w_);w=max(w,w_);}
  c=mix(c,t*clamp(lt,.12,1.6),w);
  if(md>3.5){float vst=(1.-smoothstep(.205,.215,abs(r.z)))*smoothstep(.98,.99,r.y)*(1.-gSk)*(1.-hd)*step(vC,2.5);float bd=step(abs(r.y-1.10),.026)+step(abs(r.y-1.24),.026)+step(abs(abs(r.z)-.125),.022)*step(1.24,r.y);vec3 hv=vT.rgb*(.62+.38*clamp(lt,.3,1.6));hv=mix(hv,vec3(.55,.57,.58),min(bd,1.));gSy=vst;
   ${near?`if(r.w<0.){vec2 q=vec2(r.z,r.y-1.36)/.30+.5;if(q.x>0.&&q.x<1.&&q.y>.27&&q.y<.73){float a=texture2D(tPr,vec2(q.x,.875+(q.y-.5)*.5)).a;hv=mix(hv,vec3(.02,.03,.05),a*.95);}}`:''}
   c=mix(c,hv,vst);}}
 if(abs(uHb[int(vA+.5)].w-11.)<.1&&bot>.5&&q.y>.80&&gSk<.5)rec=1.;
 ${mobile?'':'float denim=0.;'}
 if(vB.x>=0.&&bot>.5){vec3 t=unpk(vB.x);
  float dn=step(t.r*1.25,t.b);${mobile?'':'denim=dn*rec*step(max(vSh,.095),q.y);'}// jeans are paler where they rub: thigh, knee, seat, hem
  float wr=exp(-pSq((q.y-.66)/.14))*smoothstep(-.1,.7,vR.w)+.6*exp(-pSq((q.y-.47)/.05))*smoothstep(.2,.9,vR.w)+.5*exp(-pSq((q.y-.84)/.06))*(1.-smoothstep(-.8,-.2,vR.w))+.7*(1.-smoothstep(.075,.10,q.y));t=mix(t,t*1.7+vec3(.035,.045,.06),dn*wr*(.35+.5*fract(sd*23.))*(.6+.8*vn(vec2(uu*24.,q.y*70.))));
  c=mix(c,t*clamp(lb,.15,2.1),rec*bot);c=mix(c,vec3(dot(c,vec3(.3,.6,.1)))*(.75+t*.8/max(.05,dot(t,vec3(.3,.6,.1)))*.25),(1.-rec)*bot*(1.-gSk)*step(.13,q.y)*.9);}
 {// shoes: trainers in a few colours with a pale sole; heels and sandals keep their picture
  float sh=step(q.y,.095)*(1.-gSk)*(1.-hd)*(1.-rec)*step(q.y+max(0.,-q.x)*.5,.10);if(sh>.5&&Fc.z>.5&&fract(sd*57.)<.62){float k=floor(fract(sd*91.)*5.);c*=1.;vec3 t=k<1.?(fract(sd*11.3)<.45?vec3(.50,.49,.46):vec3(.20,.185,.17)):k<2.?vec3(.022,.022,.025):k<3.?vec3(.16,.17,.18):k<4.?vec3(.045,.06,.11):vec3(.33,.25,.17);c=t*clamp(.55+l*1.3,.5,1.25);c=mix(c,vec3(.52,.51,.48)*(.80+.2*bar_(q.y/.012,.6,gPx/.012)),(1.-smoothstep(.026,.030,q.y)));c*=1.-.45*smoothstep(.080,.090,q.y);{float fz=(1.-smoothstep(.0012,.003,gPx));c*=1.-fz*.45*(1.-smoothstep(.0008,.0022,abs(q.y-.031)));float lc=step(.052,q.y)*step(q.y,.092)*step(.3,vR.y)*(1.-smoothstep(.022,.026,abs(abs(q.z)-.105)));c=mix(c,k<2.&&k>=1.?vec3(.30):vec3(.55,.54,.51),fz*lc*bar_(q.y/.011+q.x/.014,.42,gPx/.011)*.75);}}
  if(q.y<.16)c=mix(c,vec3(.11,.10,.085),(1.-gSk)*(1.-hd)*(1.-smoothstep(.0,.16,q.y))*.30*vn(q.xz*40.+sd*9.));}
 if(vSh>0.&&hd<.5&&(q.y>.088||bot>.5)&&cArm<.5&&q.y<vSh){float k=(1.-smoothstep(-gPx*.6-.0005,gPx*.6+.0005,q.y-vSh)),sf=fract(sd*43.),sh=sf<.30?.112:sf<.62?.172:sf<.72?.255:0.,sk=step(.5,Fc.z)*(1.-smoothstep(sh-gPx,sh+.002+gPx,q.y+.004*vn(q.zx*60.)));vec3 sc_=fract(sd*87.)<.55?vec3(.50,.49,.47):fract(sd*87.)<.85?vec3(.022,.022,.025):vec3(.17,.175,.18);if(k>.5){float kn=exp(-pSq((q.y-.46)/.03))*step(0.,vR.w);c=mix(Sc.rgb*(.90+.12*vn(q.zy*14.+sd))*(1.-kn*.10),sc_*(.86+.14*bar_(cPr/.004+(q.z+q.x)/.004,.5,gPx/.004)),sk);if(sk<.5){float fr_=smoothstep(-.2,.6,vR.w),kb=exp(-pSq((q.y-.468)/.021)),lw=exp(-pSq((q.y-.436)/.012)),cf=exp(-pSq((q.y-.345)/.06)),bk_=(1.-smoothstep(-.6,.1,vR.w));contact=1.+.05*kb*fr_-.16*lw*fr_-.10*exp(-pSq((q.y-.505)/.014))*fr_-.05*exp(-pSq((q.y-.465)/.016))*bk_-.10*bk_*exp(-pSq((q.y-.235)/.03))-.07*(1.-smoothstep(.2,.75,abs(vR.w)))*cf;if(Fc.z>.5&&tn<4.5)contact*=1.-.13*smoothstep(.48,.62,vn(vec2(q.z*300.+q.x*240.,q.y*70.)))*(1.-smoothstep(.0007,.0022,gPx))*(1.-smoothstep(.42,.50,q.y));}contact*=.55+.45*(1.-smoothstep(vSh-.055,vSh,q.y));gSk=1.-sk;gCl=sk;rec=0.;gTl=1.;}}
 ${near&&!mobile?`// The narrow folded binding casts a shadow just beyond the needle line.
 // Use the baked distance along the actual collar. The two cap sleeves
 // end at the shoulder and upper arm, well above the measured wrist.
 if(top>.5&&Sc.w<=0.&&vT.w<5.&&gCl>.5&&gPx<.005){
  float d=vShade.y;
  bool sleeve=abs(q.z)>.158;
  if(sleeve){
   int cut=int(vA+.5);
   d=(cut==18?.001-.13*cPr:cut==22?.085-.09*cPr:uGm.w>.09&&uGm.w<.25?uGm.w:9.)-cAl;
  }
  if(d>-.004&&d<.022){
   float amt=gCl*(1.-smoothstep(.0019,.005,gPx))*smoothstep(-.004,-.001,d);
   if(sleeve)amt*=smoothstep(.158,.183,abs(q.z));
   // A team collar already has a wider rib and its own row of stitches.
   if(!sleeve&&md>1.5&&md<3.5){d*=.78;amt*=.60;}
   float lip=1.-smoothstep(.0004,.0032+gPx,abs(d-.0032));
   float seam=1.-smoothstep(.0006,.0037+gPx,abs(d-.012));
   float needle=1.-smoothstep(.0001,.0015+gPx,abs(d-.009));
   c*=1.+amt*(.23*lip-.32*seam+.12*needle);
   vec3 outDir=sleeve?vec3(0.,.7071,-.7071*sign(q.z)):normalize(vec3(q.x-uGm.x,-.058,q.z));
   gG+=outDir*amt*(.20*(1.-smoothstep(.0005,.0036,d))-.15*needle);
  }
 }`:''}
 if(mod(xc,32.)==4.&&top>.5&&q.x<-.05){
  float edge=1.275+.108*smoothstep(.03,.16,abs(q.z));
  c*=1.-.38*smoothstep(edge-.044,edge+.02,q.y)*(1.-smoothstep(.104,.166,abs(q.z)));
 }
 {float kd=mod(xc,4.);if(kd>.5&&hd<.5&&abs(q.z)<.20&&q.y>.9){vec3 pc=PKC[int(mod(floor(xc/4.),8.)+.5)];float az=abs(q.z),e=gPx*.6+.0006,k=0.,ed=0.;// straps lie on the cloth because they are drawn on it
   if(kd<1.5){float dn=(1.-smoothstep(1.115,1.32,q.y)),zc=.096+.052*dn*dn,wd=mix(.0215,.007,(1.-smoothstep(1.16,1.24,q.y))),d=abs(az-zc)*(1.-.18*dn);k=(1.-smoothstep(wd-e,wd+e,d))*step(1.105,q.y)*max(step(-.05,q.x),step(1.33,q.y));ed=smoothstep(wd*.55,wd*.95,d);k=max(k,(1.-smoothstep(.0050-e,.0050+e,abs(q.y-1.105-(q.x-.05)*.30)))*step(.138,az)*step(q.x,.09));k*=(1.-smoothstep(0.,.002,step(1.44,q.y)*(az-.137)));${near?'k*=1.-max(Fc.z<1.5&&abs(uHb[int(vA+.5)].w-1.)>.1?0.:smoothstep(-.003,.003,q.y-uGn.y+(Fc.z>1.5?.078:.034)),smoothstep(.62,.78,abs(vN0.z))*step(uGn.y-.075,q.y));':''}}//
   else if(kd<2.5){float d=abs((q.z-.022)+(q.y-1.225)*.62)*.85;k=(1.-smoothstep(.0135-e,.0135+e,d))*step(.93,q.y);ed=smoothstep(.007,.013,d);}
   else{float d=abs(az-mix(.0,.070,smoothstep(1.185,1.47,q.y)));k=(1.-smoothstep(.0055-e,.0055+e,d))*step(1.18,q.y)*step(0.,q.x);}
   c=mix(c,pc*(.92-.45*ed),k);gCl=max(gCl,k);gSk*=1.-k;}}
 ${near?`float hw_=uHb[int(vA+.5)].w;if(Fc.w<.8&&Fc.y>.1&&hd>.5&&q.y<Fc.x-.13&&gHr>.01){gSk=max(gSk,gHr);c=mix(c,Hb*.9,gHr);gHr=0.;}
  if(abs(hw_-16.)<.1&&vC<1.5){vec2 b_=abs(vMapUv-vec2(.3365,.5695))-vec2(.0485,.1145),b2=abs(vMapUv-vec2(.334,.556))-vec2(.032,.036);if(max(b_.x,b_.y)<0.){float i1=step(sampledDiffuseColor.b*1.3,sampledDiffuseColor.r)*step(.14,sampledDiffuseColor.r),i2=step(max(b2.x,b2.y),0.)*(1.-i1),w_=max(i1,i2);c=mix(c,Sc.rgb,i2);gSk=max(gSk,w_);gCl*=1.-w_;rec*=1.-w_;}}
  if(Fc.z<.05&&hw_>6.5&&hd>.5&&vC<3.5&&gSk<.5&&(vMapUv.y<.5||abs(q.z)<.05)&&q.y<Fc.x-.13&&q.x>0.&&abs(q.z)<.09){gSk=1.;gHr=gCd=0.;}
  if((abs(hw_-8.)<.1||abs(hw_-12.)<.1||abs(hw_-14.)<.1)&&hd>.5&&vC<3.5)contact=1.-.34*gSk*(1.-smoothstep(Fc.y-.088,Fc.y-.060,q.x));
  if(vC>2.5&&vC<3.5&&(Fc.z<.05&&hw_>-1.5||Fc.z>1.5)&&(!gl_FrontFacing||gEy>.5&&vN0.x<-.25)||abs(hw_-9.)<.1&&vC<1.5&&q.x<-.055&&vR.w<-.25&&abs(q.y-Fc.x+.137)<.034&&abs(q.z-.078)<.028){gHr=1.;gSk=gEy=gCd=0.;l=max(Lm.w,.012)*1.8;c=vec3(l);}`:''}
 ${near?`if(hd>.5&&gCd<.5&&vC<3.5&&uSp>.2){float fx_=q.x-Fc.y+.15,dy=q.y-Fc.x,e=max(max((1.-smoothstep(.015,.045,fx_))*smoothstep(-.02,.02,dy),smoothstep(.098,.112,dy+.003*rootEdge-max(0.,.10-fx_)*.35))*smoothstep(-.06,-.02,dy),(1.-smoothstep(-.010,.030,fx_))*smoothstep(-.072,-.050,dy));if(Tc.w>.5)e=max(e,smoothstep(.050,.058,dy+.0025*rootEdge)*step(abs(q.z),.075));e*=1.-gHr;float hl=max(Lm.w,.012);l=mix(l,clamp(l,hl*.7,hl*1.3),e);gSk*=1.-e;gHr=max(gHr,e);}`:''}
 if(hd>.5&&vC<3.5){
  // Pigment continues between the locks. In a fringe, light through the
  // gaps catches the underlayer. The bob covers the helix itself.
  float cut_=uHb[int(vA+.5)].w;
  if(cut_>=-.1&&Fc.w>.86){
   float back=Fc.y-q.x,dy=q.y-Fc.x,az=abs(q.z);
   float fringe=1.-step(.4,abs(cut_-11.)),bob=1.-step(.4,min(abs(cut_-9.),abs(cut_-12.)));
   float fall=.111-.044*smoothstep(.042,.103,back)-.122*smoothstep(.128,.198,back);
   float lock=vn(vec2(q.z*122.+back*50.,35.*dy+sd*19.))-.5;
   float edge=mix(fall,.061-.048*smoothstep(.042,.084,back),fringe)+lock*.011;
   float pigment=smoothstep(edge-.006,edge+.004,dy)*mix(smoothstep(.013,.034,back),1.,fringe);
   pigment=max(pigment,bob*smoothstep(.069,.100,back)*smoothstep(.069,.085,az));
   gHr=max(gHr,pigment);gSk*=1.-pigment;gEy*=1.-pigment;
   l=mix(l,max(Lm.w,.006),pigment*.79);
  }
  // The child's ponytail shares its atlas swatch with the nape. Its end
  // extends below the hair mask. Keep the whole bundle the same pigment.
  if(Fc.w<.84&&Fc.y<.11){
   float tail=(1.-smoothstep(-.145,-.122,q.x));
   float rear=Fc.y-q.x,edge=.086-.054*smoothstep(.028,.095,rear)-.073*smoothstep(.128,.18,rear);
   float cap=smoothstep(edge-.009,edge+.009,q.y-Fc.x)*smoothstep(.017,.042,rear);
   float pigment=max(tail,cap);
   gHr=max(gHr,pigment);gSk*=1.-pigment;gEy*=1.-pigment;
   l=mix(l,max(Lm.w,.005),pigment*.68);
  }
  // A few dark texels from clipped hair lie across the helix.
  float ear=step(.4,min(abs(cut_-9.),abs(cut_-12.)))*smoothstep(.074,.084,abs(q.z))*(1.-smoothstep(.010,.032,abs(q.y-Fc.x-.005)))
    *(1.-smoothstep(.020,.043,abs(q.x-Fc.y+.118)));
  c=mix(c,Hb*vec3(.90,.69,.67),ear*.75);
  gSk=max(gSk,ear);gHr*=1.-ear;
 }
 float hairEdge=0.;vec3 edgeTone=vec3(0.);
 if(gHr>.01){
  if(vC<4.5)gHuv=hairUV(q,Fc,sd);
  // The first coordinate crosses the fibres. Unwrap the seam before
  // recovering the tangent from the same screen derivatives as the map.
  gAcross=vec2(dFdx(gHuv.x),dFdy(gHuv.x));
  gAcross-=floor(gAcross+.5);
  // Whole turns put matching fibres on both sides of the nape.
  vec4 h1=texture2D(tHa,gHuv*vec2(6.,4.)+sd*4.1),h2=texture2D(tHa,gHuv*vec2(2.,2.3)+.37);
  gSt=h1.r*.64+h2.r*.36;gTl=(h1.b-.5)*.9+(h2.b-.5)*.5;
  float source=max(Lm.w,.005),value=clamp((l+.003)/(source+.003),.40,1.72);
  if(gCd>.5)value=mix(.88,value,smoothstep(.3,.8,rec));
  float mixRaw=vB.z>.5?.30:.54;
  float lh=mix(1.,value,mixRaw);
  vec3 tone=hairTone(vB.z,source,sd);
  gHc=h2.a;gHf=h1.a;
  // At the crown, the azimuth of the head packs every strand through
  // one point. Cross over to a combed field in rest space. Blend the
  // sampled shades, never the angles on either side of the back seam.
  float comb=smoothstep(.083,.132,q.y-Fc.x)*(1.-.62*smoothstep(.061,.10,q.x-Fc.y+.116));
  if(comb>.001){
   float sidePart=fract(sd*17.1)-.5;
   vec2 tuft=q.xz-vec2(Fc.y-.116,.094*sidePart);
   // The locks fan out on either side of the part. On the rear half
   // of the head the two maps can run in opposite directions.
   float sweep=sign(sidePart)*(.13+.53*abs(sidePart))-.30*clamp(tuft.y*23.,-1.,1.);
   float u0=tuft.y+tuft.x*(sweep-1.56*tuft.x);
   vec2 strand=vec2(u0*1.89,tuft.x-sweep*tuft.y);
   vec4 combed=texture2D(tHa,strand*vec2(3.9,3.7)+sd*3.4);
   vec2 grad=vec2(dFdx(strand.x),dFdy(strand.x));
   float flip=dot(grad,gAcross)<0.?-1.:1.;
   gAcross=mix(gAcross,grad*flip,comb);
   float part=(1.-smoothstep(.0,.006,abs(u0)))*smoothstep(-.04,.02,tuft.x);
   gSt=mix(gSt,combed.r,comb);
   gTl=mix(gTl,(combed.b-.5)*flip,comb);
   gHc=mix(gHc,combed.a-.26*part,comb);
   gHf=mix(gHf,.42*combed.g+.29*combed.b+.14,comb);
  }
  float reflection=.36+1.31*gSt;
  float locks=(.63+.70*gHc)*(.79+.39*gHf);
  float root=1.-.18*smoothstep(.046,.118,q.y-Fc.x);
  if(gCd>.5&&Fc.z>.9){
   float temple=q.y-Fc.x+.20*(q.x-Fc.y+.01)+.013*(gSt-.5);
   root*=.62+.38*smoothstep(.034,.11,temple);
  }
  vec3 strands=tone*lh*reflection*locks*root*(1.-.21*uWet);
  // At a half-covered temple, dye the skin first and lay the hair on
  // once. Two separate partial recolours left a bright line of undyed
  // photograph between the temple and the hair.
  if(vC<3.5&&gCd<.5&&gHr<.999&&uHb[int(vA+.5)].w>-.5){
   hairEdge=clamp(gHr+(gSt-.5)*gHr*(1.-gHr)*1.22,0.,1.);
   edgeTone=strands;gSk=1.;
  }else c=mix(c,strands,gHr);
  {
   if(Fc.z>.9&&(vC>4.5||vC<3.5&&gCd<.5)){float dy=q.y-Fc.x,cut=fract(sd*47.);gFd=(1.-smoothstep(-.045,.090,dy+(gHf-.5)*.022-.02*step(.7,cut)))*(1.-smoothstep(-.01,.03,q.x-Fc.y+.10))*gHr;if(vC<3.5){float fd=gFd*(cut<.62?.52:.26)*(.80+.40*vn(q.zy*vec2(700.,420.)+q.x*600.))*smoothstep(-.062,-.045,dy)*step(abs(q.z),.10);c=mix(c,mix(TN*.70,c,.30),fd);gSk=max(gSk,fd*.45);gHr*=1.-.45*fd;}}}if(vC>4.5)c*=.84+.10*(vC-4.5);c*=mix(1.,.62+.38*smoothstep(Fc.x-.05,Fc.x+.12,q.y),gHr);}
 float cap_=0.;if(Fc.z>1.5&&hd>.5&&q.y-Fc.x>.0356+.61*q.x-.012*smoothstep(.09,.11,q.x)&&gSk<.6){float k_c=floor(fract(sd*57.3)*5.);vec3 t=k_c<1.?vec3(.020,.026,.055):k_c<2.?vec3(.024,.024,.026):k_c<3.?vec3(.42,.37,.28):k_c<4.?vec3(.050,.066,.036):vec3(.14,.022,.030);cap_=1.;c=t*(.72+min(l,.05)*9.)*(1.-.35*(1.-smoothstep(.0,.006,q.y-Fc.x-.0356-.61*q.x))*step(q.x,.10));gHr=gSk=gEy=0.;gCl=1.;}
if(uHb[int(vA+.5)].w<-1.5&&hd>.5&&q.y<Fc.x-.115){
  gEy=gHr=gSk=0.;gCl=1.;c=sampledDiffuseColor.rgb;
 }
 if(hd>.5&&gEy<.5&&cap_<.5){c.g=min(c.g,c.r);c.b=min(c.b,c.g);}else if(gEy>.5){float br_=tn>2.2||fract(sd*71.3)<(vB.z>.5&&vB.z<2.5?.85:vB.z<.5&&Lm.w<.075?.88:.34)?1.:0.;/* dark hair, brown eyes: nearly always */${near?`/* every body has its eye at the same spot of its picture, thirteen dots wide: iris, dark rim and pupil are drawn there instead */vec2 e_=(vMapUv+ev_-vec2(.75518,.03423))*vec2(1152.,768.);float er=length(e_),wd=clamp(fwidth(er)*.6,.12,1.5),fb=vn(vec2(atan(e_.y,e_.x)*5.+sd*40.,er*.35)),k7=fract(sd*17.3);
  vec3 ic=br_>.5?mix(vec3(.050,.022,.009),vec3(.115,.056,.022),k7*k7):k7<.6?vec3(.090,.128,.158):k7<.85?vec3(.088,.110,.066):vec3(.120,.128,.128);ic*=.62+.85*fb;
  vec2 gl=e_-vec2(1.8,2.2);
  gGlint=(1.-smoothstep(.61-wd,.92+wd,length(gl)))*min(1.,.76/(wd*wd));ic*=mix(1.,.30,smoothstep(4.4,6.4,er));ic=mix(ic,vec3(.004),(1.-smoothstep(2.2-wd,2.4+wd,er)));c=mix(c,ic,(1.-smoothstep(6.3-wd,6.7+wd,er)));}`:'float ir=smoothstep(-.004,.020,c.b-c.r*.92)*(1.-smoothstep(.20,.34,dot(c,vec3(.3,.6,.1))));c=mix(c,br_>.5?dot(c,vec3(.3,.6,.1))*vec3(.56,.31,.18):c*vec3(.60,.66,.72),ir);}'}if(gEy>.5){float w_=dot(c,vec3(.3,.6,.1));c*=min(1.,mix(.345,.214,smoothstep(2.2,6.,tn))/max(w_,.01));}// nothing on a head is blue but the eyes
 ${near?`// The knee bends past the hem while sitting. The photograph stops
 // at the hem, but the shin mesh carries on up under the skirt. Follow
 // the leg's pair of UV islands, leaving both skirt surfaces and shoes.
 if(abs(vA-15.)<.5&&bot>.5&&vMapUv.y<.2475&&(vMapUv.x<.196||vMapUv.x>.472)){
  gSk=bnd_=1.;gCl=0.;contact=1.-.32*smoothstep(.447,.545,vR.y);
 }`:''}
 if(gSk>.01){
  vec3 bs=mix(Sc.rgb,Hb,hd),lum=vec3(.3,.6,.1);
  float value=dot(c,lum)/dot(bs,lum),mark=0.,dk=smoothstep(3.,7.,tn);
  vec3 R_=vec3(1.+.008*clamp((value-1.)*2.,-1.,1.));
  if(hd>.5){float y=q.y-Fc.x,z=abs(q.z);
   mark=(1.-smoothstep(.050,.078,z))*smoothstep(Fc.y-.13,Fc.y-.08,q.x)*max(1.-smoothstep(.009,.021,abs(y+LIP[int(vA+.5)])+z*.24),smoothstep(-.014,.005,y)*(1.-smoothstep(.062,.088,y)));
   if(Fc.w<.86){mark*=.72;gTl=1.;}float scalp=max(smoothstep(.080,.097,y),(1.-smoothstep(Fc.y-.116,Fc.y-.098,q.x))*smoothstep(-.03,-.01,y));
   vec3 f=clamp(c/bs,.05,1.75);float grown=step(.86,Fc.w)*smoothstep(-.125,-.095,y);R_=mix(R_,mix(f,vec3(dot(f,lum)),max(.35*dk,.45*grown*(1.-max(mark,scalp)))),max(max(mark,scalp),grown));}
  ${near&&!mobile?'if(gPx<.006){float bl=vn(q.zy*38.+sd*11.)*.6+vn(q.xy*90.)*.4;R_*=1.+(bl-.5)*(.09-.04*dk);if(hd<.5&&Fc.z>.5){float ah=(1.-smoothstep(.0008,.0024,gPx))*cArm*smoothstep(.20,.30,cAl)*(1.-smoothstep(.50,.56,cAl));R_*=1.-ah*(.05+.07*fract(sd*71.))*smoothstep(.52,.70,vn(vec2((cPr+q.x*.6)*520.+cAl*90.,cAl*95.)));}}':''}
  ${near&&!mobile?`if(hd>.5&&tn<2.&&fract(sd*67.)<.20){vec2 fp=vec2(q.z+.0021*vn(q.zy*190.),q.y+.0024*vn(q.yz*170.+3.))/.0030;vec2 ci=floor(fp);float hh=h21(ci+sd*19.);fp=fract(fp)-.5-(vec2(hh,fract(hh*17.))-.5)*.75;float fz=exp(-pSq((q.y-Fc.x-.010)/.026))*(1.-smoothstep(.03,.062,abs(q.z)));R_*=mix(vec3(1.),vec3(.86,.74,.65),fz*step(.62,hh)*(.35+.65*fract(hh*29.))*(1.-smoothstep(.0,.40,length(fp)/(.6+.6*fract(hh*41.))))*(1.-smoothstep(.0008,.003,gPx)));}`:''}
  c=mix(c,TN*R_,gSk);float ls_=dot(c,vec3(.3,.6,.1));c=mix(c,ls_*vec3(1.05,1.,.97),gSk*mix(.24,.11,mark));c*=contact;
  ${near?'if(hd<.5&&cArm>.5){float flush=1.-smoothstep(.012,.085,min(abs(cAl-.295),abs(cAl-.63)));c*=1.+gSk*flush*vec3(.015,-.035,-.04);c*=1.-.26*gSk*(1.-smoothstep(-.56,.05,sign(q.z)*vN0.z))*(1.-smoothstep(.26,.70,cAl));'+(mobile?'c*=1.-.26*gSk*(1.-smoothstep(.0,.04,abs(cAl-uGm.w)));':'')+'}':''}}
 if(hairEdge>0.){c=mix(c,edgeTone,hairEdge);gSk=1.-hairEdge;}
 {// the shade a face keeps in any light: under the brow, beside the nose, below lip and chin
  gRo=.61;gMo=vA-floor(vA+.5);gOc=mix(1.,mix(.50,1.,smoothstep(-.95,.30,vN0.y)),max(gSk,gHr));if(hd>.5&&vC<3.5){float fx=q.x-Fc.y+.15,hf=step(2.5,vC)*step(vC,3.5)*step(0.,fx),dy=q.y-Fc.x,az=abs(q.z),lY=LIP[int(vA+.5)];float e=exp(-pSq((az-.032)/.017)-pSq((dy-.043)/.011)),b=exp(-pSq((az-.034)/.020)-pSq((dy-.054)/.0045)),lp=exp(-pSq(az/.018)-pSq((dy+lY)/.006)),nz=exp(-pSq((az-.017)/.007)-pSq((dy-.002)/.010));
  // The brow follows the supraorbital arch. Its inner end lies lower
  // than its crest. Blend back to a single soft value as the face recedes.
  float browX=(az-.036)/.022;
  float archY=.054+.005*(fract(sd*43.)-.5)-.005*browX*browX+.0015*browX;
  float ridge=exp(-pSq((dy-archY)/(.0029+.0021*fract(sd*53.)))-pSq(browX*browX));
  b=mix(b,ridge*(1.25+.55*fract(sd*35.)),1.-smoothstep(.0025,.006,gPx));
  float brim=max(step(1024.,mod(vB.y,2048.)),step(1.5,Fc.z))*smoothstep(-.016,.058,dy)*smoothstep(.0,.06,fx);
  gOc*=1.-.27*brim;c*=1.-.21*brim;
  float k=hf*(gSk+gEy)*(1.-smoothstep(.006,.02,gPx));c*=1.-k*min(.72,.34*1.8*e+.40*b+.30*lp+.26*nz);c*=mix(vec3(1.),vec3(.60,.56,.54),gSk*hd*(1.-smoothstep(-.085,-.066,dy))*smoothstep(-.138,-.100,dy)*smoothstep(-.03,.02,fx)*(Fc.w<.86?.24:.70));
  {float bp=2.4+fract(sd*23.)*3.3,bt=fract(uTime/bp+sd*7.)*bp,bl=max(smoothstep(0.,.058,bt)*(1.-smoothstep(.087,.185,bt)),.34*smoothstep(.4,1.,gMo*2.5));gBl=(Fc.z>1.5?min(1.,gEy*4.):gEy)*smoothstep(.0,.0015,dy-mix(.055,.018,bl))*step(.02,bl);c=mix(c*(1.-gEy*.21)*(1.-gEy*.44*smoothstep(.0325,.0405,dy)),TN*.72*(1.-.7*exp(-pSq((dy-.0275)/.0022))),gBl);gEy*=1.-gBl;gSk=max(gSk,gBl);}
  if(Fc.w>.86&&Fc.z>.5&&fract(sd*37.)<.30){float st=hf*gSk*(1.-smoothstep(-.034,-.012,dy+az*.05))*smoothstep(-.10,-.07,dy)*smoothstep(.02,.06,fx)*(1.-lp);c=mix(c,c*vec3(.74,.75,.79),st*(.35+.65*fract(sd*71.)));}
  {float z=az/.026,m_=hf*(1.-gEy)*(1.-smoothstep(.48,1.28,pSq((dy+lY-.002*z*z)/.009)+z*z));
   float l_=dot(c,vec3(.3,.6,.1));
   c*=mix(vec3(1.),vec3(1.04,.89,.89)*min(1.,dot(TN,vec3(.3,.6,.1))*.62/max(l_,.004)),m_);}
  ${near?`if(hf>.5&&abs(gMo)>.02&&gPx<.012){/* who smiles has a fold from the nose to the corner of the mouth; who laughs shows teeth; who talks opens the mouth */float L_=clamp(gMo*2.5,0.,1.),tk=gMo<-.01?${syllables('vB.w','gMo')}:0.,lf=smoothstep(.42,.9,L_),op=max(lf,tk),w_=mix(.0165,.0225,lf),z_=min(1.,az/w_),z2=z_*z_,h_=op*mix(.0050,.0040,lf)*(1.-z2*(1.-.35*z2*lf))*(1.-z2*z2*z2*z2)+1e-5,t_=(dy+lY+.0004*lf+.0012*lf*z2)/h_;
   c*=1.-.26*smoothstep(.1,.8,L_)*gSk*exp(-pSq((az-.0165+dy*.52)/.0036))*smoothstep(-.005-lY,.005-lY,dy)*(1.-smoothstep(-.012,-.002,dy));
   float in_=(1.-smoothstep(1.-min(1.,gPx/max(.0001,h_)*.8+.12),1.,abs(t_)))*step(.0006,h_),te=smoothstep(.35-.8*lf,.65-.8*lf,t_)*(1.-.75*z2)*(1.-.22*lf*smoothstep(.62,.95,abs(cos(az*418.9)))*(1.-smoothstep(.0011,.0022,gPx)))*(.72+.28*(1.-smoothstep(.3,1.,t_)));c=mix(c,mix(vec3(.050,.012,.010),vec3(.46,.40,.33),te),in_);gSk*=1.-in_*.9;}`:''}
  // skin is not one surface: brow and nose shine a little, cheeks less, the rest is dull; lips and lids are damp
  gRo=.594+.043*fract(sd*19.)-.032*uWet;
  float T_z=hf*(exp(-pSq(az/.016))*smoothstep(-.02,.02,dy)+exp(-pSq(az/.040)-pSq((dy-.085)/.022)));
  gRo=mix(gRo,.516,clamp(T_z,0.,1.));gRo=mix(gRo,.433,lp);
  ${mobile?'':`if(hf>.5&&gSk>.08&&gPx<.0035&&abs(dy)<.102){
   // The nasal tip is a little warmer. Under the eye, the thin skin
   // follows the lower lid and the fold drops towards the outside.
   float a=(az-.033)/.018,b=dy-.023-.0038*a*a;
   float shadow=exp(-pSq((b+.001)/.0042)-a*a*.98);
   float rim=exp(-pSq((b-.004)/.0018)-a*a*1.22);
   float nose=exp(-pSq((dy+.001)/.012)-pSq(az/.017));
   float flush=vn(q.zy*95.+sd*37.)-.5;
   float amt=gSk*(1.-smoothstep(.001,.0035,gPx));
   // Keep the philtrum and the crease at the side of the nose distinct
   // at conversational distance without baking a hard line into the mouth.
   float fold=exp(-pSq((az-.015+dy*.39)/.0037)-pSq((dy+.011)/.016));
   float groove=exp(-pSq(az/.0038)-pSq((dy+.017)/.008));
   c*=1.-amt*(.16*fold+.12*groove);
   c*=1.+amt*(nose*vec3(.056,-.042,-.068)+flush*vec3(.142,.112,.091)
      -shadow*vec3(.12,.15,.10)+rim*vec3(.18,.11,.084));
   gRo-=amt*(.136*rim+.044*nose);
   ${Q.has('plainportrait')?'':`
   // Skin creases follow the brow and fan out from the outer canthus.
   // Expressive lines deepen as the cheek rises. Use head coordinates
   // to keep the fine features attached as somebody turns to a friend.
   float laugh=smoothstep(.03,.23,abs(gMo)),grey=step(3.5,vB.z);
   float mature=step(.86,Fc.w)*max(grey,smoothstep(.56,.97,fract(sd*32.33)));
   if(amt*(mature+laugh)>.02){
    float outer=az-.048,sm=dy-.038-.0017*flush;
    float fine=.00096+.51*gPx;
    float lines=exp2(-pSq((sm+outer*.54)/fine))+
      .74*exp2(-pSq((sm+outer*.12+.0017)/fine))+
      .40*exp2(-pSq((sm-outer*.31-.001)/fine));
    float flank=smoothstep(.0005,.005,outer)*(1.-smoothstep(.007,.022,outer));
    float y0=dy-.073+q.z*(.041+q.z*2.2)+flush*.0032-.003*fract(sd*16.);
    float brow=smoothstep(.059,.066,dy)*(1.-smoothstep(.027,.056,az));
    float crease=exp2(-pSq(y0/fine))+.72*exp2(-pSq((y0-.0085+q.z*.038)/fine));
    float light=exp2(-pSq((y0+.0016)/fine));
    float delta=brow*mature*(light*.044-crease*.12)
       -lines*flank*(.19*mature+.13*laugh);
    c*=1.+amt*delta;
    gRo=clamp(gRo-amt*delta*.22,.35,.75);
   }`}

  }
  if(gSk>.05&&gPx<.0016){
   vec2 p=q.zy+q.x*vec2(.33,.17);
   vec2 f=fract(vec2(p.x*.866+p.y*.50,p.y*.866-p.x*.50)*vec2(41.,65.6)+sd*27.);
   vec3 pores=textureLod(tPr,(vec2(30.,180.)+vec2(f.x*64.,-f.y*40.))/vec2(640.,512.),
     clamp(log2(max(.01,gPx*2130.)),0.,2.)).rgb;
   float amount=gSk*(1.-gEy)*(1.-smoothstep(.00036,.0016,gPx));
   gSkinSlope=(pores.rg-.5)*(.265+.095*T_z)*amount;
   c*=1.+(pores.b-.579)*.55*amount;
   gRo+=(pores.b-.579)*.052*amount+(vn(p*75.+sd*5.)-.5)*.045;
  }`}
  c*=mix(vec3(1.),vec3(1.05,.93,.92),hf*gSk*exp(-pSq((az-.042)/.018)-pSq((dy+.004)/.020)));
  }
  ${near&&!mobile&&!Q.has('plainportrait')?`if(hd<.5&&gSk>.09&&gPx<.0036){
   // Across a forearm the flexor side is paler than the sunlit side.
   // Carry the pore field from the face onto exposed skin. At distance
   // leave only the larger changes at the wrist, elbow and knuckles.
   float gain=gSk*(1.-smoothstep(.0014,.0036,gPx));
   if(cArm>.18){
    float outer=smoothstep(-.61,.42,sign(q.z)*vN0.z);
    float wrist=1.-smoothstep(.007,.037,abs(cAl-.532));
    float bend=1.-smoothstep(.025,.092,abs(cAl-.295));
    float sun=outer*smoothstep(.17,.36,cAl)*(1.-smoothstep(.52,.625,cAl));
    c*=1.+cArm*gain*((.59-outer)*vec3(.059,.092,.122)-
     (sun*.75+bend)*vec3(.015,.036,.060)-wrist*.055);
    gRo+=cArm*gain*(bend*.051-wrist*.046);
   }
   vec2 f=fract((q.zy+vec2(.54,.36)*q.x)*vec2(29.,46.4)+sd*27.);
   vec3 texel=textureLod(tPr,(vec2(30.,180.)+vec2(f.x*64.,-f.y*40.))/vec2(640.,512.),
            clamp(log2(max(.01,gPx*1610.)),0.,2.)).rgb;
   gSkinSlope=(texel.rg-.5)*.21*gain;
   c*=1.+(texel.b-.579)*.45*gain;
   gRo+=(texel.b-.579)*.066*gain;
  }`:''}
  }
 ${near&&!mobile?`{float b_=smoothstep(.3,.7,texture2D(tM,vMapUv,2.6).b),in_=step(vC,2.5)*step(Sc.w,0.)*step(max(.25,vSh),q.y)*(1.-bnd_)/* below a pair of shorts the picture still has trousers: their hem throws no shade on a bare shin */;c*=1.-gSk*(.45*in_+.30*step(2.5,vC)*step(vC,3.5)*step(.03,gQ0.y-Fc.x))*(1.-smoothstep(.45,1.,b_));float he=in_*gCl*(1.-smoothstep(.0015,.004,gPx));c*=1.-.5*he*((1.-smoothstep(.02,.10,abs(b_-.16)))*.8-smoothstep(.20,.45,b_)*.35);}`:''}
 if(vT.w>=5.&&q.y>1.41&&vC<3.5&&abs(q.z)<.128&&gHr<.4&&q.x>-.09){
  float rim=1.465+.078*smoothstep(.006,.106,abs(q.z))-q.y;
  if(rim>0.){
   vec3 neck=vT.rgb*(.80+.13*smoothstep(.005,.022,rim));
   neck*=1.-.33*(1.-smoothstep(.0003,.0038+gPx,abs(rim-.011)));
   c=mix(c,neck,max(step(2.5,vC),(1.-smoothstep(.003,.022,rim))));
   gSk=gEy=gHr=0.;gCl=top=1.;
  }
 }
 if(gCl>.01){{float w_=dot(c,vec3(.3,.6,.1));c*=mix(1.,(.36+(w_-.36)*.42)/max(w_,.01),gCl*step(.36,w_));}${near?'float wv=vn(vec2(q.z*3.+q.x*2.,q.y*3.7)+sd*29.);c*=mix(1.,.90+.20*wv,gCl);':'c*=.91+.18*fract(sd*29.3);'}
  ${near?`{float fz=(1.-smoothstep(.0010,.0035,gPx)),e=.0011+gPx*.6;if(top>.5&&fz>0.&&!(q.y>uGn.x&&abs(q.z)<.05)){float k=0.,h=(1.-smoothstep(e*.3,e,abs(abs(q.z)-.196-.010*sin((q.y-1.2)*9.))))*step(1.17,q.y)*step(q.y,1.455);k=max(k,h);if(uGm.w<.40){k=max(k,cArm*.6*(1.-smoothstep(e*.3,e,abs(cAl-uGm.w+.022)))*step(.45,fract(cPr*180.+q.x*130.)));}k=max(k,(1.-cArm)*(1.-smoothstep(e*.3,e,abs(q.y-uGn.w-.022)))*.6*step(.45,fract((q.z+q.x)*170.)));k=max(k,(1.-cArm)*(1.-smoothstep(e*.3,e,abs(q.x+.012-.02*(1.3-q.y))))*step(.7,abs(vN0.z))*step(q.y,1.31));float rib=(1.-cArm)*.0;c*=1.-k*fz*gCl*.17;}
${mobile?'':`    // Warp and weft follow the garment through a step. Keep the same
    // two noise samples for twill, along the diagonal and down the leg.
    if(gPx<.0055){
     vec2 yc=vec2(uu+.39*q.x,vv);
     float grain=gCl*(1.-smoothstep(.0017,.0055,gPx));
     float warp=vn(yc*mix(vec2(210.,150.),vec2(287.,68.),denim))-.5;
     float weft=vn(vec2(yc.x+.72*denim*yc.y,yc.y)*mix(vec2(95.,300.),vec2(235.,120.),denim))-.5;
     c*=1.+grain*(.164+.094*denim)*(warp+weft);
     gG.y+=grain*.077*(warp-weft);
     float th=(1.-smoothstep(.00035,.0011,gPx))*gCl;
     if(th>0.){
      vec2 w_=yc*mix(900.,1700.,fract(sd*7.7));
      c*=1.+th*.16*(sin(w_.x*3.1416)*sin(w_.y*3.1416)*.6+(vn(w_*.33)-.5));
     }
     if(gPx<.003&&fract(sd*13.9)<.26&&md>.5&&md<1.5&&top>.5){
      float ht=vn(yc*vec2(640.,300.))-.5;
      c=mix(c,c*(1.+ht*.55)+ht*.01,gCl*(1.-smoothstep(.0010,.003,gPx)));
     }
     if(denim>.05&&abs(q.z)>.12){
      // Follow the outer panel from ankle to hip. One dark join
      // with pale thread where the folded ridge rubs against the dye.
      float x=q.x+.067-.055*step(.5,Fc.z)-.043*smoothstep(.30,.75,q.y);
      float side=denim*grain*smoothstep(.12,.155,abs(q.z))*smoothstep(.15,.62,sign(q.z)*vN0.z);
      float join_=1.-smoothstep(.0006,.0036+e,abs(x));
      float row=1.-smoothstep(.0003,.0018+e,abs(x-.006));
      c*=1.+side*(.12*(1.-smoothstep(.004,.019,abs(x)))-.46*join_);
      c+=side*row*bar_(q.y/.006,.61,gPx/.006)*vec3(.013,.012,.009);
      gG.x+=side*join_*clamp(x*340.,-1.,1.)*.32;
     }
    }`}}`:''}
  ${near?'gHm=uGn.w;':''}float f=${near?'foldG(q,vBd,sd,top)':'.0022+.004*(vn(vec2((q.z+q.x*.8)*7.+sd*9.,q.y*7.))-.5)'};c*=mix(1.,${near?'clamp(1.04+f*28.,.65,1.40)':'.70+f*110.'},gCl*.8);gOc=min(gOc,mix(1.,mix(.55,1.,smoothstep(-.9,.2,vN0.y)),gCl));
  ${near?`{float sn=sign(q.z)*vN0.z,oc=1.-.36*top*smoothstep(Fc.x-.34,Fc.x-.15,q.y)*(1.-smoothstep(.035,.135,abs(q.z)))*smoothstep(-.06,.035,q.x);oc*=1.-.34*(1.-cArm)*step(1.,q.y)*smoothstep(.095,.165,abs(q.z))*(1.-smoothstep(1.30,1.40,q.y))*smoothstep(.2,.8,abs(vN0.z));oc*=1.-.30*cArm*(1.-smoothstep(-.7,.0,sn))*smoothstep(.0,.2,cAl);oc*=1.-.42*bot*(1.-smoothstep(-.7,.0,sn))*smoothstep(.30,.62,q.y)*(1.-smoothstep(.80,.90,q.y));oc*=1.-.40*bot*smoothstep(uGn.w-.060,uGn.w-.004,q.y);c*=mix(1.,sqrt(oc),gCl);gOc*=mix(1.,oc,gCl);}`:''}
  if(gSy<.5)gSy=step(.80,fract(sd*5.7))*top*.7;
  ${near?`// Water darkens cotton first on the shoulders and down on the shins. A rain shell keeps its colour.
  if(uWet>.01)c*=1.-uWet*gCl*(.10+.12*smoothstep(.05,.8,vN0.y)+.10*(1.-smoothstep(.08,.32,q.y)))*(1.-gSy*.70);`:''}}
 ${near?'':'{float D=length(vViewPosition);c=mix(c,vec3(dot(c,vec3(.3,.6,.1))*.72+.030),smoothstep(45.,220.,D)*.42);}'}
 diffuseColor.rgb=c;}`,
 // A separate, filtered material for the three distant meshes. Sampling the iris, every curl and
 // the stitching of each shoe for subpixel triangles was more expensive than the nearest faces.
 // It reads the small atlas. Keep the actual skin pigment, kit, broad stripes, calf, cuffs and bags.
 DISTANT=`#include <color_fragment>
 {
  int av=int(vA+.5);vec4 lm=uLm[av],fc=uFc[av],sc=uSc[av];
  vec3 q=vR.xyz/fc.w,c=diffuseColor.rgb,lum=vec3(.30,.60,.10);gQ0=q;
  vec2 k=smoothstep(vec2(.30),vec2(.72),texture2D(tM,vMapUv).rg);
  float head=step(2.5,vC),top=step(.5,vC)*step(vC,1.5),leg=step(1.5,vC)*step(vC,2.5);
  float l=dot(c,lum),sd=vB.w,y=q.y,az=abs(q.z),md=floor(vT.w+.001);
  float tn=clamp(mod(vB.y,16.)-.5,0.,8.99);
  gTN=mix(SKP[int(tn)],SKP[int(tn)+1],fract(tn));
  gTN=mix(gTN,dot(gTN,lum)*vec3(1.05,1.,.97),.24);
  gSk=k.x;gHr=gSy=gEy=0.;gRo=.55;gSt=.48;gCd=step(3.5,vC);
  gPx=max(length(dFdx(q)),length(dFdy(q)));
  if(head>.5){
   gSk*=1.-gCd;
   gHr=max(gCd,k.y*(1.-gSk));
   if(fc.w<.84&&fc.y<.11&&q.x<-.132){gSk=0.;gHr=1.;l=lm.w;}
   vec3 base=uHb[av].rgb;
   c=mix(c,gTN*clamp((l+.003)/(dot(base,lum)+.003),.12,1.52),gSk);
   vec3 hair=hairTone(vB.z,max(lm.w,.005),sd);
   c=mix(c,hair*clamp(.51+.31*(l+.005)/(lm.w+.005),.43,1.15),gHr);
   // A 15-30 pixel face still reads as somebody. Use one mip of their
   // own face texture from the fine array, with soft eyes, nostrils and mouth
   // from the same landmarks when the array is not resident (also children).
   float dy=y-fc.x,dx=q.x-fc.y;
   if(gPx<.036&&vC<3.5&&dx>-.094&&abs(dy)<.108){
    float w=(1.-smoothstep(.012,.036,gPx))*smoothstep(-.094,-.054,dx);
    float faceLayer=mod(floor(vB.y/16.),64.),detail=0.;
    vec2 uv=fract(vMapUv*vec2(${GX}.,${GY}.));
    vec2 f=(vec2((uv.x-.6666667)*3.,1.-uv.y*2.)-vec2(.18,.08))/vec2(.64,.52);
    if(uFine>0.&&fc.w>.86&&faceLayer<62.5&&f.x>.08&&f.x<.92&&f.y>.08&&f.y<.94){
     float lod=log2(max(1.,gPx*float(textureSize(tFa,0).y)*2.35));
     vec4 face=textureLod(tFa,vec3(${faceUV},faceLayer),lod);
     detail=uFine*face.a;
     c=mix(c,gTN*clamp(face.rgb*face.rgb*2.,.07,1.65),w*detail);
    }
    float eye=exp2(-pSq((az-.033)/.017)-pSq((dy-.039)/(.007+.32*gPx)));
    float brow=exp2(-pSq((az-.034)/.020)-pSq((dy-.055)/(.0045+.28*gPx)));
    float nose=exp2(-pSq((az-.011)/.009)-pSq((dy+.004)/(.005+.29*gPx)));
    float mouth=exp2(-pSq(az/.021)-pSq((dy+LIP[av])/ (.0045+.27*gPx)));
    float shadow=(.73*eye+.55*brow+.44*nose+.64*mouth)*(1.-detail*.27);
    c*=1.-w*min(.85,shadow);
    c*=1.-w*mouth*vec3(.0,.25,.15);
   }
   if(md>4.5&&vC<3.5&&y<1.465+.078*smoothstep(.006,.106,az)&&az<.128&&gHr<.4&&q.x>-.09){
    c=vT.rgb*.87;gSk=gEy=gHr=0.;gCl=1.;
   }
   if(mod(vB.y,2048.)>1023.9&&y>fc.x+.059){
    // Beyond the separate cap geometry its crown still covers the hair.
    c=mix(c,vec3(.025,.032,.046),smoothstep(.059,.083,y-fc.x));gHr=0.;
   }
  }else{
   clothF(q);
   if(md>4.5){
    md=1.;sc.w=.477+.075*step(.5,fc.z);
    if(vC<1.5&&y<1.458+.091*smoothstep(.022,.099,az)&&y>1.08){
     l=mix(l,lm.x,max(gSk,1.-k.y));gSk=0.;k.y=top=1.;
    }
    if(vC<1.5&&az>.163&&cAl>.001&&q.y>.7){
     gSk=step(sc.w,cAl-.35*cPr);top=1.;leg=0.;k.y=1.;l=lm.x;
    }
   }
   float arm=step(.5,cArm),bare=arm*step(.24,cAl)*step(sc.w,0.);
   if(cAl<.37||cAl>.55)gSk=max(gSk,bare);
   if(sc.w>.0&&arm>.5&&az>.25&&cAl>sc.w-.125)gSk=step(sc.w,cAl-.35*cPr);
   float skin=gSk;
   if(av==19&&vC>.5&&vC<2.5&&y>.765){leg=0.;top=1.;k.y=1.;l=mix(l,lm.x,.94*(1.-smoothstep(.95,1.09,y)));}
   if(top>.5&&md>.5){
    vec3 t=vT.rgb,t2=unpk(vX.y);
    float g=mod(vX.x,16.),dz=floor(g+.01),vv=mix(y,-cAl,arm),uu=mix(q.z,cPr+.55*q.x,arm);
    float dye=k.y*(1.-bare),lt=clamp((l+.012)/(lm.x+.012),.15,1.75);
    if(md>1.5&&md<3.5){
     dye=max(dye,step(1.02,y)*(1.-bare));gSy=.75;lt=mix(1.,lt,.37);
     ${SHIRT}
    }else if(md<1.5&&dz>.5){
     lt=mix(1.,lt,.62);
     if(dz==1.)t=mix(t,t2,bar_(vv/.043,.38,gPx/.043));
     else if(dz==2.)t=mix(t,t2,(bar_(vv/.058,.5,gPx/.058)+bar_(uu/.058+.2,.5,gPx/.058))*.5);
     else if(dz==3.)t=mix(t,t2,step(.25,vR.w)*step(az,.03+.05*(1.-smoothstep(.98,1.36,y))));
     else if(dz==4.)t=mix(t,t2,.24);
     else if(dz==6.){
      float coat=step(length(t-t2),.03);
      vec4 sew=quilt(q,arm*coat,sd,gPx);
      t=mix(t,t2,cArm)*(1.-max(1.-arm,coat)*(sew.x+.12*sew.y));
      gSy=.85;
     }
     else if(dz==7.)t=mix(t,t2,mix(step(1.235,y+az*.10),step(cAl,.10),cArm));
     else if(dz==9.||dz==10.)t=mix(t,t2,.18);
    }
    c=mix(c,t*lt,dye);
   }else if(leg>.5&&vB.x>=0.){
    vec3 jeans=unpk(vB.x);float a=step(jeans.r*1.25,jeans.b)*(1.-smoothstep(.0,.14,abs(y-.66)));
    c=mix(c,(jeans+vec3(.013,.017,.024)*a)*clamp((l+.012)/(lm.y+.012),.22,1.89),k.y);
   }
   if(md>3.5&&y>.98&&az<.215){
    float tape=max(max(step(abs(y-1.10),.026),step(abs(y-1.24),.026)),step(abs(az-.125),.022)*step(1.24,y));
    c=mix(vT.rgb,vec3(.55,.57,.58),tape);gSy=1.;
   }
   if(vSh>0.&&y<vSh&&(y>.088||leg>.5)&&arm<.5){
    float sock=step(fract(sd*43.),.63)*step(y,.157);
    c=mix(gTN,fract(sd*87.)<.55?vec3(.42,.41,.40):vec3(.036),sock);skin=1.-sock;
   }else if(y<.096&&fc.z>.5&&fract(sd*57.)<.62){
    c=mix(vec3(.041,.045,.06),vec3(.43,.42,.40),step(y,.030));
   }
   c=mix(c,gTN,skin);gSk=skin;
   float gear=floor(vX.x/16.+.001);
   if(gear>.5&&y>.93&&az<.19){
    float strap=mod(gear,4.),d=strap==1.?abs(az-.11):abs(q.z-.022+(y-1.225)*.62);
    if((strap==1.&&y>1.11||strap==2.)&&d<.02)c=PKC[int(mod(floor(gear*.25),8.))]*.8;
   }
  }
  gCl=(1.-head)*(1.-gSk);
  gOc=mix(.64,1.,smoothstep(-.9,.24,vN0.y));
  c*=1.-gCl*.16*smoothstep(1.25,1.47,y)*(1.-smoothstep(.046,.14,az));
  c=mix(c,vec3(dot(c,lum)*.72+.030),smoothstep(45.,220.,length(vViewPosition))*.42);
  diffuseColor.rgb=c;
 }`,
 DIST_ALPHA=`if(vC>3.5){
  float a=smoothstep(.15,.68,diffuseColor.a);
  if(abs(vX.z)<.999)a*=vX.z>0.?smoothstep(0.,.5,vX.z):1.-smoothstep(.5,1.,-vX.z);
  if(a<${mobile?'.5':'.06'})discard;diffuseColor.a=a;
 }else diffuseColor.a=1.;`,
 DIST_LIGHT=`#if NUM_DIR_LIGHTS>0
 {float nl=dot(normal,directionalLights[0].direction),wr=max(0.,(nl+.35)/1.35);
  reflectedLight.directDiffuse+=diffuseColor.rgb*directLight.color*
    ((gCl*.30+gHr*.22)*.318*(wr*wr-max(nl,0.)*.55)+gSk*vec3(.027,.013,.007)*max(0.,1.-abs(nl)*2.5));}
 #endif
 `,
 // edges: hair ends in wisps and cloth in a thread of blur; one level of detail dissolves into the next
 ALP=near=>`{float a=diffuseColor.a,nv=abs(dot(normalize(vNormal),normalize(vViewPosition)));if(vC>4.5){a=smoothstep(.10,.60,gCv)*(1.-smoothstep(.2,.6,gSk))*(1.-smoothstep(.08,.40,gFd))*(1.-smoothstep(.0009,.0019,gPx))/* thinner than a pixel, strands are only dots */*(.35+.65*smoothstep(.05,.4,nv));}else if(gCd>.5||vC>3.5){${near?'if(gCa>=0.)a=gCa;':''}a=smoothstep(.16,.66,a+(gSt-.5)*.26*gHr);a=max(a,step(abs(uFc[int(vA+.5)].z-.8),.05)*smoothstep(.138,.150,gQ0.y-uFc[int(vA+.5)].x)*smoothstep(.30,.55,nv)*step(vC,4.5));}else a=mix(1.,smoothstep(.02,.30,nv+(gSt-.5)*.30+(gHc-.5)*.30),gHr*${near?'1.':'.6'});if(vC>3.5&&abs(vX.z)<.999)a*=vX.z>0.?smoothstep(0.,.5,vX.z):1.-smoothstep(.5,1.,-vX.z);/* locks and strands: first the new come, then the old go */
 ${mobile?'if(a<.5)discard;':typeof ECO==='undefined'||ECO?'if(a<(gCd>.5?.42:.27))discard;':'if(a<.06)discard;'}diffuseColor.a=a;}`,
 LIT=`// Occlusion travels with the surface under brims, between fingers, over seams and inside ears.
  // A small amount colours direct bounce and a larger amount blocks light from the sky.
  float ao=vShade.x*(1.-.54*gEy)*(1.-.27*gHr);
  gOc*=max(.34,1.-.84*ao);
  reflectedLight.directDiffuse*=1.-ao*mix(vec3(.37),vec3(.25,.37,.41),gSk);
  reflectedLight.directSpecular*=1.-ao*.63;
 #if NUM_DIR_LIGHTS>0
 {float nl=dot(normal,directionalLights[0].direction);vec3 sc_=directLight.color;reflectedLight.directDiffuse+=diffuseColor.rgb*sc_*gSk*mix(.35,1.,smoothstep(.0,.22,gTN.g))*vec3(.051,.019,.010)*smoothstep(-.45,.05,nl)*(1.-smoothstep(.05,.6,nl));
  // cloth and hair let a little light round the corner
  float wr=max(0.,(nl+.35)/1.35);reflectedLight.directDiffuse+=diffuseColor.rgb*sc_*(gCl*.30+gHr*.22)*.318*(wr*wr-max(nl,0.)*.55);
  if(gHr>.3){
   // Broad coloured reflection along the strands with a narrow, less coloured surface highlight.
   // Most light enters the fibre. Bright, clear highlights on every card read as metal foil.
   vec3 V=normalize(vViewPosition),H=normalize(V+directionalLights[0].direction);
   float th=abs(dot(gFibre,H))+(gSt-.5)*.20+(gHc-.5)*.12;
   float s1=max(0.,1.-th*th),s2=max(0.,1.-pSq(th-.16));
   float fibre=.52+.78*gSt*gSt;
   // The upper half of the sky stays visible in shadow and through the
   // opening of the roof. A soft reflection picks out the curve of a
   // dark lock even where there is no direct sunlight.
   float skyUp=dot(viewMatrix[1].xyz,normal),graze=1.-saturate(dot(normal,V));
   float veil=smoothstep(-.34,.79,skyUp);
   float band=max(0.,1.-pSq(dot(gFibre,V+viewMatrix[1].xyz)));
   float broad=(.35+(.92*gSt+.68*gHf)*(.58+.57*gHc))*(.73+.76*band*band);
   reflectedLight.indirectDiffuse+=gHr*(irradiance+iblIrradiance*.77)*
    (.00091+.0022*veil+.0036*graze*graze)*broad*gOc;

   reflectedLight.directSpecular+=gHr*sc_*fibre*max(0.,nl*.79+.21)*
    (pow(s1,24.+26.*uWet)*(.004+.072*diffuseColor.rgb)*(1.+uWet*.5)+pow(s2,8.)*.032*diffuseColor.rgb);
  }
  {float th=gSk*step(2.5,vC)*(1.-gHr)*(smoothstep(.074,.088,abs(gQ0.z))*.6+.35*exp(-pSq((abs(gQ0.z)-.012)/.006)-pSq((gQ0.y-uFc[int(vA+.5)].x+.004)/.010)));reflectedLight.directDiffuse+=gTN*sc_*vec3(1.,.22,.10)*th*.07*(1.-smoothstep(-.7,.1,nl));}}// ears and nostrils let red light through
 #endif
  if(gEy>.18){
   // Cornea reflects a window of sky, strongest near its upper edge. Its direction moves with the view.
   vec3 V=normalize(vViewPosition),R=reflect(-V,normalize(vNormal));
   vec3 key=normalize(.82*viewMatrix[1].xyz+.36*viewMatrix[0].xyz+1.55*V);
   float sun=smoothstep(.975,.998,dot(R,key)),sky=smoothstep(.18,.74,dot(R,viewMatrix[1].xyz));
   reflectedLight.directSpecular+=gEy*(sun*.20+sky*.051+gGlint*.27)*(irradiance+iblIrradiance*.46);
  }
 `,
 // sky light and reflections exist only once this chunk has run
 LIT2=`
 // Skin has a dielectric reflectance around .028 above. Keep the
 // brightest sunlit faces and fingers below the shoulder of the film
 // curve. One factor per complexion preserves local contrast and hue.
 {float skinWt=saturate(gSk*(1.-gHr)*(1.-gEy));
  float albedo=smoothstep(.065,.49,dot(gTN,vec3(.3,.6,.1)));
  reflectedLight.directDiffuse*=1.-skinWt*(.09+.205*albedo);
  reflectedLight.indirectDiffuse*=1.-skinWt*(.044+.084*albedo);}
 {float rim=1.-saturate(dot(normal,normalize(vViewPosition)));rim*=rim*rim;reflectedLight.directDiffuse*=1.+gCl*.28*rim;reflectedLight.indirectDiffuse*=(1.+gCl*.4*rim+gSk*vec3(.13,.09,.07))*gOc;
  reflectedLight.indirectDiffuse*=1.+(.13*gSk+.055*gCl)*dot(normal,viewMatrix[1].xyz);reflectedLight.directSpecular*=mix(mix(1.,.55,max(gCl,gHr)),1.15,gCl*gSy);reflectedLight.indirectSpecular*=(1.-gHr*(.90-rim*(.22+.33*gSt)))*gOc*mix(1.,1.9,gBnc.w*gCl);}/* cloth has its own, small sheen above: part of what 01_renderer.js took off rough things comes back */
 `;
 const mat=(kind,u,map)=>{const near=kind!=='far',m=M(0xffffff,.8,0,{map,alphaTest:.42,side:2});m.alphaToCoverage=!mobile;m.customProgramCacheKey=()=>'ppl9'+kind;const vs=near?vsN(u):vsF(u);m.onBeforeCompile=s=>{vs(s);s.fragmentShader=FD(near)+HAIR_TONE+(near?PRINT+HAIR:'')+s.fragmentShader.replace('#include <map_fragment>',``+(near?`
  gCv=1.;gCa=-1.;if(vC>4.5){vec3 q_=vR.xyz/uFc[int(vA+.5)].w;vec2 shift=(vC-5.)*vec2(.012,.028)+vB.w*2.3;
   gHuv=hairUV(q_,uFc[int(vA+.5)],vB.w);
   gCv=texture2D(tHa,gHuv*vec2(13.,5.7)+shift).g-(vC-4.5)*.137;
   if(gCv<.14)discard;}else if(vC>2.5&&vMapUv.y>.5&&vMapUv.x>.667&&!(vC<3.5&&abs(vR.z)<.05&&vR.x>0.&&vR.y/uFc[int(vA+.5)].w<uFc[int(vA+.5)].x-.13)){float hl=uHb[int(vA+.5)].w;if(abs(hl-1.)<.1&&vC>3.5)discard;/* his locks were cut out of a dark picture and lie on whole grey hair */if(hl>-.5){gCa=uFine>0.?texture(tHm,vec3((vMapUv.x-.6666667)*3.,(1.-vMapUv.y)*2.,hl)).r*1.12:0.;if(uFine<1.)gCa=mix(texture2D(map,vMapUv).a,gCa,uFine);if(gCa<.05)discard;}}
  vec2 ev_=vec2(0.);
  if(vC>2.5&&vC<3.5&&vMapUv.y<.185&&vMapUv.x<.81&&vMapUv.x>.69){
   // Fast, paired saccades followed by a small drift while the eyes settle.
   float sd=vB.w,t=uTime*(.46+.28*fract(sd*73.))+sd*37.,i=floor(t);
   vec2 a=vec2(h21(vec2(i-1.,sd*91.)),h21(vec2(sd*53.,i-1.)));
   vec2 b=vec2(h21(vec2(i,sd*91.)),h21(vec2(sd*53.,i)));
   ev_=(mix(a,b,smoothstep(0.,.038,fract(t)))-.5)*vec2(.007,.0036);
  }
  vec4 sampledDiffuseColor=texture2D(map,vMapUv+ev_);diffuseColor*=sampledDiffuseColor;`:'\n#include <map_fragment>')).replace('#include <color_fragment>',near?COLR(true):DISTANT).replace('#include <alphatest_fragment>',near?ALP(true):DIST_ALPHA).replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nfloat sheen=mix(1.,.27,max(gCl*(1.-gSy),gHr)); material.specularColor*=sheen*(1.-.31*gSk*(1.-gEy));material.specularF90=mix(sheen,1.,gEy);/* hair shines along its strands (LIT), not like a painted ball *//* dry cloth hardly mirrors anything, skin does */').replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(mix(.86,gRo,gSk),.55,gHr);roughnessFactor=mix(roughnessFactor,.10,gEy);roughnessFactor=mix(roughnessFactor,.56,gCl*gSy);roughnessFactor-=uWet*(.09*gCl+.045*gHr+.025*gSk);')
   .replace('#include <normal_fragment_maps>',near?`
{vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);vec2 s0=dFdx(vMapUv),s1=dFdy(vMapUv);vec3 N=normal,p1=cross(q1,N),p0=cross(N,q0);vec3 T=p1*s0.x+p0*s1.x,B=p1*s0.y+p0*s1.y;float d_=max(dot(T,T),dot(B,B)),sc_=d_==0.?0.:inversesqrt(d_);vec2 n2=(texture2D(tM,vMapUv).rg*2.-1.)*vec2(1.,NYS)*mix(1.15,.8,gSk)*(1.-min(gTl,1.)*step(.5,gSk)*.85)+gSkinSlope;normal=normalize((T*n2.x+B*n2.y)*sc_*(gl_FrontFacing||vC>3.5?1.:-1.)+N);if(gCl>.5&&gPx<.03)normal=slopeN(-vViewPosition,normal,dot(gG,dFdx(gQ0)),dot(gG,dFdy(gQ0)));if(gHr>.5||vC>3.5){/* hair is lit as one round mass, whichever side of a card is showing */vec3 V=normalize(vViewPosition),n0=normalize(vNormal);{/* some locks are stored facing into the head, and through a gap one sees the far side from within: both are lit as the outside */vec4 F_=uFc[int(vA+.5)];if(vC>3.5){if(dot(vN0,vec3(gQ0.x-F_.y+.10,gQ0.y-F_.x-.01,gQ0.z))<0.)n0=-n0;}else if(!gl_FrontFacing)n0=n0-V*(2.*min(0.,dot(n0,V)));}float d=dot(n0,V);normal=normalize(n0+V*max(0.,.22-d));
 // A displacement at constant strand coordinate runs along a fibre.
 vec3 across=normalize(cross(q1*gAcross.x-q0*gAcross.y,normal)+vec3(1e-12));
 gFibre=cross(normal,across);
 normal=normalize(normal+across*gTl*(.58-.28*smoothstep(.0015,.006,gPx)));}}`.replace('NYS',PD.ny||'1.'):'')
   .replace('#include <lights_fragment_end>',(near?LIT:DIST_LIGHT)+'#include <lights_fragment_end>'+LIT2).replace('#include <aomap_fragment>','float gh=vR.y;float gvis=skyAt(vPw,0.)*mix(.5,1.,smoothstep(-.1,1.15,gh));'+VIS+/* paving and walls round a person throw light back at him, from below and more from one side: enough for a face under a hood and the folds of a black coat, and next to nothing where it is light already */'{float up_=dot(normal,viewMatrix[1].xyz),hv=dot(reflectedLight.indirectDiffuse,vec3(.3,.55,.15))/(dot(uAmb,vec3(.3,.55,.15))+1e-4);reflectedLight.indirectDiffuse+=(diffuseColor.rgb+vec3(.016))*(uAmb*.40+uSunC*.018)*(1.-.35*up_)*(.72+.55*normal.x)*exp(-hv*13.)*mix(.5,1.,gOc)*(1.-uNight);}').replace('#include <emissivemap_fragment>',`if(uNight>.01){float up_=.5+.5*dot(normal,viewMatrix[1].xyz);${near?`vec3 nw_=(vec4(normal,0.)*viewMatrix).xyz,l0_=lampAt(vPw.xz),l1_=lampAt(vPw.xz+nw_.xz*3.2);/* lamps stand to one side: what faces them is lit, what turns away is not, and so the folds show at night as well */l0_=clamp(l0_*(1.+.68*normal.x)+(l1_-l0_)*2.4,l0_*.35,l0_*1.6);/* the map of the lamps is coarse, 1.5 m to a dot: no shorter step than this */`:'vec3 l0_=lampAt(vPw.xz);'}totalEmissiveRadiance+=diffuseColor.rgb*(l0_*mix(.16,1.05,up_*up_)*gOc+.012)*uNight;}`)};
  const d=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,side:2});d.onBeforeCompile=vs;d.customProgramCacheKey=()=>'pplD6'+kind;return[m,d]};
 const inst=(g,md,cap)=>{const m=new THREE.InstancedMesh(g,md[0],cap);for(const k of['aI','aT','aB','aX','aY'])g.setAttribute(k,new THREE.InstancedBufferAttribute(new Float32Array(cap*4),4).setUsage(THREE.DynamicDrawUsage));m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);m.customDepthMaterial=md[1];m.castShadow=m.receiveShadow=true;m.frustumCulled=false;m.count=0;m.userData.x='ppl';m.userData.live=1;scene.add(m);return shMesh(m,['aI','aT','aB','aX','aY'].map(k=>g.attributes[k]))};
 const HAIRL={Female_Adult_17:.20,Business_Male_05:.030,Male_Adult_03:.13},/* how light their hair really is, where the first measurement caught skin */uLm={value:PD.av.map(a=>new THREE.Vector4(a.lm[0],a.lm[1],a.lm[2],HAIRL[a.n]??a.lm[3]))},/* z: 2 the same as 1, and a head that came without eyeballs; 1 a man cropped close at the back, .8 a man whose hair covers it, 0 women and children */CROPT=new Set(['12','16','17','18','20'].map(k=>'Male_Adult_'+k).concat('Business_Male_05','Business_Male_06','Sports_Male_04')),uFc={value:PD.av.map(a=>new THREE.Vector4(a.fc[0],a.fc[1],a.n==='Male_Adult_17'?2:a.fc[2]&&!CROPT.has(a.n)?(a.n==='Male_Adult_04'?.7:a.n==='Male_Adult_09'?.76:.8):a.fc[2],a.fc[3]))},tv=f=>({value:PD.av.map(a=>f(BODYT[a.n]))}),kv=(h,w)=>{const k=K(h);return new THREE.Vector4(k.r,k.g,k.b,w)},com={tFo:TFO,tHa:THA,tFa:TFA,tHm:THM,uFine:FINE,uHb:{value:PD.av.map(a=>kv(WF.head[a.n]||BODYT[a.n][4],a.n==='Female_Adult_06'?-2:WF.hair.indexOf(a.n)/* a plain list of names, in the order of the layers of tHm */))},uSc:tv(t=>kv(t[4],t[0])),uTc:{value:PD.av.map(a=>kv(BODYT[a.n][5],a.n==='Female_Adult_12'?1:-(ROLL[a.n]||0)))},uLg:{value:PD.av.map(a=>new THREE.Vector4(...BODYT[a.n].slice(1,4),ROLL[a.n]||0))},uLc:tv(t=>new THREE.Vector4(t[6],t[7],t[8],t[9])),tB:{value:tB},uLm,uFc,tPr:{value:PR}};PB.motion=com.tB;
 /* the coarse bodies. All of a level go in one order, so they share one list of corners: every body is cut into the same number of strips and fans (source/pipeline/people_runs.mjs), and a corner
    is worked out once instead of up to six times. Levels: 400 and 150 triangles, and one of 72 for whoever is too far away to be more than a thumbnail */
 const CN=PD.cn,CZ=await inflate(CN.z),CM=CN.c.map(c=>c.reduce((s,n,i)=>s+n*(CN.k[i][0]+2),0)),CX=CN.c.map(c=>{const o=[];let a=0;c.forEach((n,k)=>{const[L,fan]=CN.k[k];for(let i=0;i<n;i++,a+=L+2)for(let j=0;j<L;j++)fan?o.push(a,a+j+1,a+j+2):j&1?o.push(a+j+1,a+j,a+j+2):o.push(a+j,a+j+1,a+j+2)});return new THREE.BufferAttribute(new Uint16Array(o),1)}),TF=CM.slice(0,3).map(M=>new Float32Array(M*2*nA*4));delete PD.cn;
 /* every body starts with its coarse shape. Its own file (data/people1-<body>.js) brings the middle one, for whoever is less than 17 m away, and its pictures: PB.come. Those near the start have them before
    the first picture (PB.start), the others follow, the nearest first (17d_a_people_fine), where computers put the finest in place of them */
 for(const[ai,a]of PD.av.entries()){const[A4,B4,sp]=a.G,A=AV[ai],u={...com,tM:{value:A.nm},uGm:{value:new THREE.Vector4(A4[0],A4[1],A4[2],a.n==='Male_Adult_16'?.137:ROLL[a.n]?9:A4[3])},uGn:{value:new THREE.Vector4(...B4)},uSp:{value:a.n==='Business_Male_05'||a.n==='Male_Adult_03'?1:sp}},md=mat('near',u,A.map),X=PK.mesh(psub(a.xl),a.xl[2],a.xl[3],false),g=PK.geo(X),g0=new THREE.BufferGeometry();for(const k in g.attributes)g0.setAttribute(k,g.attributes[k]);g0.setIndex(g.index);
  A.hg=a.hg;A.u=u;A.fine=false;A.M.push(inst(g0,md,mobile?6:16),inst(g,md,mobile?14:60));
  for(const[l,T]of TF.entries()){const q=l===1?PK.mesh(psub(a.xx),a.xx[2],a.xx[3],false):X,M=CM[l],at=(l?CM[0]:0)*nA*2+(l>1?CM[1]:0)*nA*2+ai*M*2;for(let j=0;j<M;j++){const i=CZ[at+j]|CZ[at+M+j]<<8,o=(ai*M+j)*2*4;T[o]=q.p[i*3];T[o+1]=q.p[i*3+1];T[o+2]=q.p[i*3+2];T[o+3]=q.si[i*4]*8+q.c[i];T[o+4]=q.uv[i*2];T[o+5]=q.uv[i*2+1];T[o+6]=q.oc[i*2];T[o+7]=q.oc[i*2+1]}}}
 const cg=l=>{const g=new THREE.BufferGeometry(),z=new THREE.BufferAttribute(new Float32Array(CM[l]*3),3);g.setAttribute('position',z);g.setAttribute('normal',z);g.setIndex(CX[l]);return g},like=(m,cap)=>{const g=new THREE.BufferGeometry(),s=m.geometry;for(const k of['position','normal'])g.setAttribute(k,s.attributes[k]);g.setIndex(s.index);return inst(g,[m.material,m.customDepthMaterial],cap)};
 const L_=TF.map((T,l)=>{const t=new THREE.DataTexture(Uint16Array.from(T,hf),CM[l]*2,nA,THREE.RGBAFormat,THREE.HalfFloatType);t.needsUpdate=true;return inst(cg(l),mat('far',{...com,tM:{value:FM},tF:{value:t}},FC),l?(mobile?1000:3200):(mobile?500:1400))});
 /* 0: 400 triangles. 1: 150. 2: the far crowd in a list of its own that is written every second frame (VF, 17a_crowd.js), with the coarsest body. 3: those just turning into that body, or out of it */
 // CPU copies are only needed through the first upload. Later changes to
 // the pose texture use the small row buffers in JOIN and LPOSE directly.
 PB.upload=t=>{
  renderer.initTexture(t);
  if(!LEAN.keep&&renderer.properties.get(t).__version===t.version){
   const im=t.image;
   if(im.data)t.source.data={width:im.width,height:im.height,data:null};
   else if(im.close){const {width,height}=im;im.close();t.source.data={width,height}}
  }
 };
 // While the extra stadium lighting is compiling the same person has
 // a street material in use and a second one waiting to go on show.
 // A sharper picture can arrive in that interval. Give both the new
 // texture before disposing the old one, whose pixels have gone.
 PB.inBowl=new WeakMap();
 PB.dress=(A,t)=>{
  for(const mesh of A.M){
   const m=mesh.material,twin=PB.inBowl.get(m);
   m.map=t;
   if(twin)twin.map=t
  }
  const old=A.map;A.map=t;
  if(old!==t)old.dispose()
 };
 // Release the old VAO on a level change. The replacement inherits the
 // instanced attributes. The finer body also leaves the middle mesh in use.
 PB.replace=(m,g,shared)=>{
  const prev=m.geometry;
  for(const k of ['aI','aT','aB','aX','aY']){
   g.setAttribute(k,prev.attributes[k]);prev.deleteAttribute(k)
  }
  m.geometry=g;
  if(shared){prev.attributes={};prev.setIndex(null)}
  prev.dispose()
 };
 /* the file of body i, once: true when it wears its middle shape and has its picture. A file that does not come leaves the coarse shape, and may be asked for again */
 PB.come=i=>{const A=AV[i];return A.got||(A.got=(async()=>{await SLO.file('data/people1-'+i+'.js',undefined,false);const q=window.WPPL1?.[i];if(!q){A.got=null;return false}const z=PK.bin(q.z);let at=q.m[0];const P=q.i.map(n=>z.slice(at,at+=n)),[im,u8]=await Promise.all([LITE?null:PK.pic(P[0]),PK.inflate(z.subarray(0,q.m[0]))]),B_=PK.mesh(u8,q.m[1],q.m[2]),g=PK.geo(PD.av[i].n==='Female_Party_02'?PK.shut(B_,PD.av[i].fc):B_,PD.av[i]),t=im&&PK.tex(im,{anisotropy:8});
  pplAmbient(A,g,1);for(const m of A.M){
   const n=new THREE.BufferGeometry();
   for(const k in g.attributes)n.setAttribute(k,g.attributes[k]);
   n.setIndex(g.index);PB.replace(m,n,m===A.M[0])
  }
  if(LITE){A.pb=P[0];A.fp=P[1]}else{PB.upload(t);PB.dress(A,t)}delete WPPL1[i];A.mid=true;return true})().catch(e=>{A.got=null;console.warn('person',i,e);return false}))};
 PB.start=async()=>{if(!people.length)return;const D=PNEAR.dist(),L=D.map((d,i)=>i).filter(i=>D[i]<20);PB.first=L.length;
  const loaded=Promise.all(L.map(async i=>{try{if(await PB.come(i)&&LITE&&!PNEAR.did){const im=await PK.pic(AV[i].pb);if(PNEAR.did)im.close?.();else AV[i].bm=im}}catch(e){console.warn('person',i,e)}}));
  /* The coarse body is already on the card. A stalled download can finish during the ride. */
  let timer;try{await Promise.race([loaded,new Promise(r=>{timer=setTimeout(r,3000)})])}finally{clearTimeout(timer)}};
 PB.far=[...L_,like(L_[2],PHONE?240:1200)];PB.n=PB.far.map(()=>0);
 // where each body's own skin lies on the scale of tones
 AV.forEach(a=>{const c=K(WF.head[a.n]||BODYT[a.n][4]),L=k=>k.r*.3+k.g*.6+k.b*.1,l=L(c);let i=0;while(i<8&&L(SKIN[i+1])>l)i++;a.tn=.5+i+clamp((L(SKIN[i])-l)/(L(SKIN[i])-L(SKIN[i+1])),0,1)});
 if(!LITE)PZ_=null; // only phones still sample the small mask in PNEAR.rough
 for(const a of AV){renderer.initTexture(a.map);PB.upload(a.nm)}PB.upload(tB);
}
/* Phones: 29 bodies share the street, but only those within a dozen metres are drawn from their own pictures. So each keeps a small one, and has its large ones on the card while somebody
   with that body is within 17 m. From the first picture on: whoever stands near the start has them at once */
const PNEAR={busy:false,on:LITE>0,dist(){const D=new Float64Array(AV.length).fill(1e12);for(const L of[people,STILL])for(const p of L)if(p.gx!==undefined){const x=p.gx-cam.position.x,n=p.gn+cam.position.z,d=x*x+n*n;if(d<D[p.a])D[p.a]=d}return D.map(Math.sqrt)},
 pic(im){const t=PK.tex(im,{anisotropy:8});t.userData.live=1;t.onUpdate=()=>{t.onUpdate=null;im.close?.();t.source.data={width:384,height:256}};renderer.initTexture(t);return t},
 rough(i){const u=psub(PD.av[i].m),d=new Uint8Array(288*192*4);for(let y=0,k=0;y<192;y++){const r=(191-y)*288;for(let x=0;x<288;x++,k+=4){const v=u[r+x];d[k]=d[k+1]=128;d[k+2]=(v>>4)*17;d[k+3]=(v&15)*17}}return PNEAR.sheet(d)},
 /* one grey picture, four sheets below one another (source/pipeline/phone_people.py). It is decoded bottom up, as the card wants it, so the last sheet comes first */
 async fine(A){const G=PNEAR.g||(PNEAR.g=canv(288,768,true)[1]),im=await PK.pic(A.fp);if(HAND.lost){im.close?.();return}G.drawImage(im,0,0);im.close?.();const S=G.getImageData(0,0,288,768).data,n=288*192*4,d=new Uint8Array(n);for(let k=0;k<n;k+=4){d[k]=S[k+3*n];d[k+1]=S[k+2*n];d[k+2]=S[k+n];d[k+3]=S[k]}gone(S);return PNEAR.sheet(d)},
 sheet(d){const t=new THREE.DataTexture(d,288,192);t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=4;t.needsUpdate=true;t.userData.live=1;renderer.initTexture(t);t.source.data={width:288,height:192,data:null};return t},
 put(A,map,nm){const o=[A.map,A.nm];A.map=map;A.nm=nm;for(const l of[0,1])A.M[l].material.map=map;A.u.tM.value=nm;for(const t of o)if(!A.sm.includes(t)&&t!==map&&t!==nm)t.dispose()},
 first(){if(!PNEAR.on||PNEAR.did||!people.length)return;PNEAR.did=true;const D=PNEAR.dist();AV.forEach((A,i)=>{if(D[i]<20&&A.bm){A.big=true;PNEAR.put(A,PNEAR.pic(A.bm),PNEAR.rough(i))}else A.bm?.close?.();A.bm=null})},
 // Even after the last frame, a texture requested on the previous
 // phone timer can finish decoding. Release it without uploading it.
 async look(){if(HAND.lost||PNEAR.busy||document.hidden)return;PNEAR.busy=true;let pending;try{PNEAR.first();const now=performance.now();const D=PNEAR.dist();let b=-1,bd=17+Math.min(30,PIC.v*2);D.forEach((d,i)=>{const A=AV[i];if(!A.big&&A.pb&&d<bd&&!(A.picRetry>now)){bd=d;b=i}else if(A.big&&d>32+PIC.v*3){A.big=false;A.nmF=false;PNEAR.put(A,...A.sm)}});
   if(b>=0){const A=pending=AV[b],im=await PK.pic(A.pb);let nm;
    if(HAND.lost){im.close?.();return}
    try{nm=A.fp?await PNEAR.fine(A):PNEAR.rough(b)}catch(e){im.close?.();throw e}
    if(HAND.lost){im.close?.();return}
    PNEAR.put(A,PNEAR.pic(im),nm);A.nmF=!!A.fp;A.big=true}
   else{const A=AV.find(a=>a.big&&a.fp&&!a.nmF&&!(a.picRetry>now));if(A){pending=A;const nm=await PNEAR.fine(A);if(HAND.lost)return;PNEAR.put(A,A.map,nm);A.nmF=true}}}
  catch(e){if(pending)pending.picRetry=performance.now()+20000;console.warn('people pictures',e)}finally{PNEAR.busy=false}}};
if(PNEAR.on)setInterval(()=>{if(window.PLAY||window.READY)PNEAR.look()},250);
