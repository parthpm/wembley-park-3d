/* ---------- short mown grass that stands up round the rider: one patch, wrapped to the camera and planted in the vertex shader ---------- */
let lawnM=null;if(!mobile){const NB_=116,GP=.24,B=9,r=ownR(815),P=[],A=[];for(let i=0;i<B;i++){const x=(r()-.5)*GP*1.5,z=(r()-.5)*GP*1.5,a=r()*6.28,w=.0035+r()*.003,h=.5+r()*.6,l=(r()-.5)*.5;const c=Math.cos(a)*w,s=Math.sin(a)*w;P.push(x-c,0,z-s,x+c,0,z+s,x+l*Math.sin(a),h,z-l*Math.cos(a));for(let k=0;k<3;k++)A.push(r(),k===2?1:0)}
 for(let i=1;i<P.length;i++);const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(P.map((_,i)=>i%3===1?1:0),3));g.setAttribute('aB',new THREE.Float32BufferAttribute(A,2));
 const I=new Float32Array(NB_*NB_*2);for(let i=0;i<NB_*NB_;i++){I[i*2]=i%NB_;I[i*2+1]=i/NB_|0}g.setAttribute('aI',new THREE.InstancedBufferAttribute(I,2));g.instanceCount=NB_*NB_;
 const m=M(0xffffff,.75,0,{side:2});m.userData.u={uCore:{value:tCore},uBig:{value:tBig}};
 patch(m,`attribute vec2 aB,aI;varying vec3 vW;varying vec3 vG;uniform sampler2D uTH,uCls,uCls2,uRF,uCore,uBig;uniform float uTime;
float hj(vec2 p){uvec2 q=uvec2(ivec2(p))*uvec2(1597334677u,3812015801u);uint n=(q.x^q.y)*1597334677u;return float(n>>8)*5.9604645e-8;}`,
 `vec2 cc=floor(cameraPosition.xz/${GP})+aI-${NB_/2}.;vec2 bs=cc*${GP}+(vec2(hj(cc+9000.),hj(cc+19000.))-.5)*${GP};vec2 cu=vec2((bs.x-(${CR[0]}.))/${CR[2]-CR[0]}.,(-bs.y-${CR[1]}.)/${CR[3]-CR[1]}.),bu=vec2((bs.x-(${TR.x0}.))/${GW}.,1.-(bs.y+${TR.n0}.)/${GH}.);
 bool co=cu.x>.002&&cu.x<.998&&cu.y>.002&&cu.y<.998;vec3 k=co?textureLod(uCls2,cu,0.).rgb:textureLod(uCls,bu,0.).rgb;vec2 rf=textureLod(uRF,vec2((bs.x-(${TR.x0}.)+.5)/${RFW}.,(bs.y+${TR.n0}.+.5)/${RFH}.),0.).rg;
 float r0=hj(cc+31000.),dc=length(bs-cameraPosition.xz),ok=step(.60+.12*r0,k.g)*step(k.r,.3)*step(2.9,rf.x)*(1.-smoothstep(${(NB_*GP*.5-4).toFixed(2)},${(NB_*GP*.5-.4).toFixed(2)},dc))*step(cameraPosition.y,400.);
 float hh=(.045+.055*r0)*(.75+.5*sin(bs.x*.7)*sin(bs.y*.6))*ok;float wd=1.+dc*.13;vec2 th_=vec2((bs.x-(${TR.x0}.))/${TR.s}.+.5,(bs.y+${TR.n0}.)/${TR.s}.+.5)/vec2(${TR.nx}.,${TR.nz}.);
 float ca=cos(r0*6.28),sa=sin(r0*6.28);vec2 q=mat2(ca,sa,-sa,ca)*position.xz;transformed=vec3(bs.x+q.x*mix(1.,wd,.0),textureLod(uTH,th_,0.).r+position.y*hh-.004,bs.y+q.y);
 transformed.xz+=normalize(vec2(-(bs.y-cameraPosition.z),bs.x-cameraPosition.x)+.001)*(aB.y>.5?0.:(mod(float(gl_VertexID),3.)<.5?-1.:1.))*.0030*wd*ok;
 transformed.x+=aB.y*hh*.35*sin(uTime*1.9+bs.x*.9+bs.y*.5);if(hh<.004)transformed=vec3(0.,-900.,0.);vec3 b0=co?textureLod(uCore,cu,0.).rgb:textureLod(uBig,bu,0.).rgb;vG=mix(b0,vec3(dot(b0,vec3(.33)))*vec3(.74,1.16,.23),.75)*mix(.30,1.55,aB.y)*mix(vec3(.62,.82,.6),vec3(1.40,1.15,.9),fract(aB.x+r0));vW=transformed;`,
 'varying vec3 vW;varying vec3 vG;'+LMG,{'color_fragment':'#include <color_fragment>\ndiffuseColor.rgb=vG*(1.-.3*uWet);','normal_fragment_begin':'vec3 normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);vec3 nonPerturbedNormal=normal;','aomap_fragment':'float gvis=texture2D(uVis,gUV(vW.xz)).r;'+VIS,'emissivemap_fragment':'totalEmissiveRadiance+=diffuseColor.rgb*lampAt(vW.xz)*uNight*.42;'});
 lawnM=new THREE.Mesh(g,m);lawnM.frustumCulled=false;lawnM.receiveShadow=true;lawnM.userData.live=1;lawnM.userData.x='leaf';scene.add(lawnM)}
// off when there is no lawn within reach or the camera is high up
const lawnNear=(x,n)=>{for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){const c=groundCls(x+i*5,n+j*5);if(c[1]===255&&c[0]===0)return true}return false};
