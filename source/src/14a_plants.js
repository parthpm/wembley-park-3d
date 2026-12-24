/* ---------- shrubs, hedges, grasses, perennials, reeds and fallen leaves ---------- */
const 
 PH_=[.5,.95,2.1,1.25,.62,.85,.82,.62,.72,.46,.62,.95,.85,.42,1.1,.22],BUSH=[],TUFT=[],LITTER=[],DUCKS=[];
// bush kinds: 0 laurel, 1 privet or box, 2 mixed native, 3 clipped hedge block, 4 low mound, 5 purple
function bushSet(kind,N,lod){_ns=9000+kind*17;const A=[],cell=[7,8,2,7,8,9][kind],mk=lod?1.9:1;for(let i=0;i<N;i++){let p,o;if(kind===3){/* a clipped block, one metre long */const f=nr();if(f<.38){p=V_(nu(-.55,.55),nu(.90,1.0),nu(-.36,.36));o=V_(0,1,0)}else{const s=nr()<.5?1:-1;p=V_(nu(-.55,.55),nu(.02,.95),s*nu(.30,.40));o=V_(0,.12,s)}}else{const y=1-1.35*(i+.5)/N,a=i*2.39996,r=Math.sqrt(Math.max(0,1-y*y)),lob=1+.22*Math.sin(a*3+kind*2)*r+nu(-.16,.10);o=V_(Math.cos(a)*r,y,Math.sin(a)*r);p=V_(o.x*.43*lob,.40+y*.46*lob,o.z*.43*lob);if(p.y<.04)p.y=nu(.02,.1)}
  const sz=[.36,.27,.36,.27,.30,.36][kind]*mk*nu(.8,1.2),up=kind===3?nu(-.2,.5):nu(.1,.9),d=o.clone().multiplyScalar(.6).add(V_(nu(-.7,.7),up,nu(-.7,.7))).normalize(),nn=o.clone().add(V_(nu(-.6,.6),nu(-.1,.7),nu(-.6,.6))),cn=o.clone().multiplyScalar(.9).add(V_(0,.35,0)).normalize();card(A,p.clone().addScaledVector(d,-sz*.45),d,nn,sz,cell,cn,clamp(.28+p.y*.85,.2,1)*nu(.8,1),.25*p.y,nr(),lod?0:nu(.05,.2))}return A}
function plantBushes(list){if(!list.length)return;const N=mobile?[46,18]:[110,30],lv=plantBushes.lv||=[0,1].map(l=>packVT([0,1,2,3,4,5].map(k=>bushSet(k,N[l],l)))),P=l=>[(lv[l].cv=l?4:6,vtGeo(lv[l].vn,cardIdx(N[l],l===0))),leafMat(lv[l],'B'+l),leafDepth(lv[l])];
 new Grove(list.map(([x,n,h,w,y,k=0,r,g=[1,1,1]/* a darker or duller leaf than its kind has */])=>{const b=nu(.74,1.1),q=nu(-.08,.08);return{x,n,h,w,y:y-.03,r:r===undefined?nr()*6.283:r,v:k,s:nr(),c:[b*(1+q)*g[0],b*g[1],b*(1-q)*.95*g[2]]}}),[{d0:0,b0:0,d1:mobile?14:24,b1:5,parts:[P(0)]},{d0:mobile?14:24,b0:5,d1:mobile?150:330,b1:40,parts:[P(1)]}],16)}
/* one instance matrix from place, turn (order XYZ, or YXZ) and size: the sums three.js does, without its objects */
function instM(A,o,px,py,pz,rx,ry,rz,sx,sy,sz,yxz){const c1=Math.cos(rx/2),c2=Math.cos(ry/2),c3=Math.cos(rz/2),s1=Math.sin(rx/2),s2=Math.sin(ry/2),s3=Math.sin(rz/2),x=s1*c2*c3+c1*s2*s3,y=c1*s2*c3-s1*c2*s3,z=yxz?c1*c2*s3-s1*s2*c3:c1*c2*s3+s1*s2*c3,w=yxz?c1*c2*c3+s1*s2*s3:c1*c2*c3-s1*s2*s3,x2=x+x,y2=y+y,z2=z+z,xx=x*x2,xy=x*y2,xz=x*z2,yy=y*y2,yz=y*z2,zz=z*z2,wx=w*x2,wy=w*y2,wz=w*z2;
 A[o]=(1-(yy+zz))*sx;A[o+1]=(xy+wz)*sx;A[o+2]=(xz-wy)*sx;A[o+3]=0;A[o+4]=(xy-wz)*sy;A[o+5]=(1-(xx+zz))*sy;A[o+6]=(yz+wx)*sy;A[o+7]=0;A[o+8]=(xz+wy)*sz;A[o+9]=(yz-wx)*sz;A[o+10]=(1-(xx+yy))*sz;A[o+11]=0;A[o+12]=px;A[o+13]=py;A[o+14]=pz;A[o+15]=1}
/* grasses and flowers: crossed cards from sixteen rendered plants, one draw */
const drift=(x,n,L)=>{const h=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)},a=x*.22,b=n*.22,i=Math.floor(a),j=Math.floor(b);let bd=9,bv=0;for(let u=-1;u<2;u++)for(let v=-1;v<2;v++){const d=Math.hypot(i+u+h(i+u,j+v)-a,j+v+h(j+v,i+u)-b);if(d<bd){bd=d;bv=h(i+u+7,j+v+3)}}return L[bv*L.length|0]};// drifts of one kind, the way beds are planted
/* standing plants (leaf 0) and what lies flat, fallen leaves and lily pads (leaf 1): one program. vH: how high on the plant, or which leaf */
const plantMat=(leaf,map,rough,hole)=>{const m=M(0xffffff,rough,0,{map,alphaTest:hole,side:2});m.alphaToCoverage=true;m.userData.k='plant';m.userData.u={tNrm:{value:natT.plantN},uLf:{value:leaf}};
 return patch(m,'uniform float uTime,uLf;varying vec3 vW;varying float vH;',`if(uLf<.5){float kv=floor(instanceColor.b);{float cx=mod(kv,8.),cy=floor(kv/8.);vMapUv=vec2((cx+.006+uv.x*.988)/8.,1.-(cy+1.-uv.y*.994)/2.);}vColor=vec3(instanceColor.r,instanceColor.g,(instanceColor.r+instanceColor.g)*.5);
  vec3 io=instanceMatrix[3].xyz;float dC=length(cameraPosition-io),sk=smoothstep(84.,62.,dC);transformed*=mix(.0,1.,sk);transformed.y*=mix(.4,1.,sk);float gs=.5+.5*sin(uTime*.45+io.x*.05+io.z*.03),wv=sin(uTime*1.7+io.x*.55+io.z*.4)*.6+.35*sin(uTime*3.9+io.x*2.3)+.25*sin(uTime*7.+io.z*5.+uv.x*2.);transformed.xz+=vec2(.075,.045)*(.25+gs)*(wv+.6)*position.y*position.y*sk;vH=position.y;}else{float kv=floor(instanceColor.b);vH=kv;{vec2 c=kv<16.?vec2(mod(kv,4.)/4.+1.,floor(kv/4.)/4.)*.25:vec2(2.+mod(kv,2.)*.5,floor((kv-16.)/2.)*.5)*.25;float z=kv<16.?.0625:.125;c.y=c.y+.0;vMapUv=vec2(c.x+(uv.x*.96+.02)*z,.25-c.y-z+(uv.y*.96+.02)*z);}vColor=vec3(instanceColor.r,instanceColor.g,(instanceColor.r+instanceColor.g)*.5);
  vec3 io=instanceMatrix[3].xyz;if(kv<16.)transformed*=smoothstep(46.,30.,length(cameraPosition-io));else transformed.y=.0;}vW=(instanceMatrix*vec4(transformed,1.)).xyz;if(uLf>.5&&vH>15.)transformed.xz+=.03*vec2(sin(uTime*.5+instanceMatrix[3].x),cos(uTime*.4+instanceMatrix[3].z));`,'varying vec3 vW;varying float vH;uniform float uLf;uniform sampler2D tNrm;'+LMG,
 {'map_fragment':'diffuseColor*=texture2D(map,vMapUv,uLf>.5?0.:.8);','alphatest_fragment':'{vec2 tz=vMapUv*vec2(2048.,1024.);float lod=max(0.,.5*log2(max(dot(dFdx(tz),dFdx(tz)),dot(dFdy(tz),dFdy(tz)))));if(uLf<.5)diffuseColor.a*=1.+lod*.34;}\n#include <alphatest_fragment>','roughnessmap_fragment':'float roughnessFactor=uLf>.5?vH>15.?.66:mix(.8,.3,uWet):roughness;','normal_fragment_begin':LEAFN('vW','.55')+'\nif(uLf>.5){faceDirection=vec3(gl_FrontFacing?1.:-1.);normal=normalize(vNormal)*faceDirection;nonPerturbedNormal=normal;}','normal_fragment_maps':'','color_fragment':'#include <color_fragment>\nif(uLf>.5)diffuseColor.rgb*=1.-.35*uWet;else{diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.6,.1))),diffuseColor.rgb,.86);diffuseColor.rgb=min(diffuseColor.rgb*vec3(1.34,1.22,1.12),vec3(.52,.50,.44));}',
  'aomap_fragment':`float gvis=texture2D(uVis,gUV(vW.xz)).r;if(uLf>.5){${VIS}}else{float ga=mix(.50,1.,smoothstep(0.,.5,vH));reflectedLight.indirectDiffuse*=mix(.4,1.,gvis)*ga;reflectedLight.directDiffuse*=ga;reflectedLight.indirectSpecular*=.4*ga;{vec3 VV=normalize(cameraPosition-vW);float thr=.4+.6*pow(max(dot(-VV,uSunD),0.),3.);
  #if NUM_DIR_LIGHTS > 0
  reflectedLight.directDiffuse+=pow(diffuseColor.rgb,vec3(.85))*vec3(1.05,1.1,.5)*directLight.color*thr*.16*ga;
  #endif
  }}`,'emissivemap_fragment':'totalEmissiveRadiance+=diffuseColor.rgb*lampAt(vW.xz)*uNight*(uLf>.5?.42:.24);'})};
const tuftKit=()=>{if(tuftKit.k)return tuftKit.k;const P=[],UV=[],N=[],I=[];for(let i=0;i<4;i++){const a=i*Math.PI/4+.2,c=Math.cos(a)*.5,s=Math.sin(a)*.5,l=.10*(i%2?1:-1),ox=-Math.sin(a)*l,oz=Math.cos(a)*l,q=[[-c,0,-s],[c,0,s],[c+ox,1,s+oz],[-c+ox,1,-s+oz]];for(const j of[0,1,2,0,2,3])I.push(i*4+j);for(const j of[0,1,2,3]){P.push(...q[j]);UV.push(j===1||j===2?1:0,j>1?1:0);N.push(q[j][0]*.9,.8,q[j][2]*.9)}}const g=new THREE.BufferGeometry();g.setIndex(I);g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));
 const m=plantMat(0,natT.plant,.62,.36);
 return tuftKit.k=[g,m]};
/* The cards collapse at 84 m (grass) or 46 m (fallen leaves). Keep three metres in reserve
   and check the eye before every draw, including cuts. Swap rows in place, visiting them in
   their original order so even coplanar leaves draw in the same order. Pads never shrink. */
function plantRows(q,far){
 q.computeBoundingSphere(); // bounds of the whole cell, even if the first view is empty
 const M=q.instanceMatrix,C=q.instanceColor,A=M.array,B=C.array,N=q.count,at=new Uint32Array(N),id=new Uint32Array(N),r2=(far+3.01)**2;
 for(let i=0;i<N;i++)at[i]=id[i]=i;
 const mr={start:0,count:0},cr={start:0,count:0};
 let x=1e9,y=0,z=0;
 return p=>{
  if((x-p.x)**2+(y-p.y)**2+(z-p.z)**2<9)return q.count>0;
  x=p.x;y=p.y;z=p.z;let n=0,moved=false;
  for(let i=0;i<N;i++){
   const j=at[i],a=j*16,b=j*3;
   if(B[b+2]<16&&(A[a+12]-x)**2+(A[a+13]-y)**2+(A[a+14]-z)**2>r2)continue;
   if(j!==n){
    at[id[n]]=j;id[j]=id[n];at[i]=n;id[n]=i;moved=true;
    for(let k=0,l=n*16;k<16;k++,l++){const v=A[l];A[l]=A[a+k];A[a+k]=v}
    for(let k=0,l=n*3;k<3;k++,l++){const v=B[l];B[l]=B[b+k];B[b+k]=v}
   }
   n++;
  }
  // The tail may have moved without going to the card. Send the prefix again if it grows.
  if(moved||n>q.count){mr.count=n*16;cr.count=n*3;M.updateRanges[0]=mr;C.updateRanges[0]=cr;M.needsUpdate=C.needsUpdate=true}
  q.count=n;return n>0
 }}
function tuftMesh(list,cx,cn){if(!list.length)return;const[g,m]=tuftKit();
 const q=new THREE.InstancedMesh(g,m,list.length),A=q.instanceMatrix.array,B=new Float32Array(list.length*3);for(let i=0;i<list.length;i++){const e=list[i],k=e[2],H=e[3]*NAT_H[k],w=H*NAT.asp[k]*(e[5]===undefined?1:e[5])*nu(.85,1.2);instM(A,i*16,e[0],e[4]-.02,-e[1],nu(-.08,.08),nr()*6.283,nu(-.08,.08),w,H,w);const b=nu(.72,1.12);B[i*3]=b*nu(.94,1.08);B[i*3+1]=b;B[i*3+2]=k+.5}q.instanceColor=new THREE.InstancedBufferAttribute(B,3);q.castShadow=false;q.receiveShadow=true;q.userData.live=1;q.matrixAutoUpdate=false;/* one place: shown by CSEE and the view, not cut up again */scene.add(q);CSEE.push([q,cx,cn,155,plantRows(q,84)])}
/* list cut into cells, each in when its turn comes */
const plantTufts=async list=>{for(const[x,n,L]of cells(list,q=>q[0],q=>q[1]))await cellAt(x,n,()=>tuftMesh(L,x,n))};
const NAT_H=PH_;
/* hash('lf'+i)<.30, worked out from the digits without making a string */
const leafStays=i=>{let h=Math.imul(Math.imul(2166136261^108,16777619)^102,16777619),d=1;while(d*10<=i)d*=10;for(;d>=1;d/=10)h=Math.imul(h^48+(i/d|0)%10,16777619);return((h>>>0)%10007)/10007<.30};
/* fallen leaves, lily pads: flat cards lying where they landed. list: [x, n, y, cell 0-15 or 16-19 for pads, size, tilt] */
const litterKit=()=>{if(litterKit.k)return litterKit.k;const g=new THREE.PlaneGeometry(1,1,2,1).rotateX(-Math.PI/2),p=g.attributes.position;for(let i=0;i<p.count;i++)if(Math.abs(p.getX(i))>.3)p.setY(i,.16);g.computeVertexNormals();
 const m=plantMat(1,natT.leaf,.8,.4);
 return litterKit.k=[g,m]};
function litterMesh(list,cx,cn){if(!list.length)return;/* May: only last year's leaves lie about, dull and brown, blown into corners */list=list.map(e=>e[3]>15?e:[e[0],e[1],e[2],[1,3,4,9,14][e[3]%5],e[4]*.8,e[5]]);const[g,m]=litterKit();
 const q=new THREE.InstancedMesh(g,m,list.length),A=q.instanceMatrix.array,B=new Float32Array(list.length*3);for(let i=0;i<list.length;i++){const e=list[i],k=e[3],s=e[4],t=e[5]===undefined?.2:e[5];instM(A,i*16,e[0],e[2],-e[1],nu(-t,t),nr()*6.283,nu(-t,t),s,s*(k>15?1:nu(.3,1.1)),s,true);const b=k>15?nu(.55,.85):nu(.30,.75);B[i*3]=b;B[i*3+1]=b*nu(.88,1);B[i*3+2]=k+.5}q.instanceColor=new THREE.InstancedBufferAttribute(B,3);q.castShadow=false;q.receiveShadow=true;q.userData.live=1;q.matrixAutoUpdate=false;/* one place: shown by CSEE and the view, not cut up again */scene.add(q);CSEE.push([q,cx,cn,list.some(e=>e[3]>15)?400:115,plantRows(q,46)])}
const plantLitter=async list=>{list=list.filter((e,i)=>e[3]>15||leafStays(i));for(const[x,n,L]of cells(list,q=>q[0],q=>q[1]))await cellAt(x,n,()=>litterMesh(L,x,n))};
