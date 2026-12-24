/* ---------- things seen from half a metre away: gloves, sleeves, cockpit fittings, basket, drone ---------- */
await SLO.file('data/kit.js');
const KIT_={},DRONE_=[];AFTER.unshift(async()=>{await SLO.must('data/drone.js');const d=WDRONE,b=await inflate(d.z);await calm();KIT_.drone=kitGeo(d,b);for(const q of DRONE_){q.geometry.dispose();q.geometry=KIT_.drone}});
const kitGeo=(q,b)=>{const n=q.v,m=q.i,p=new Float32Array(n*3),N=new Int8Array(n*3),A=new Uint8Array(n*4),I=new Uint16Array(m);let o=0;for(let a=0;a<3;a++){let v=0;for(let i=0;i<n;i++){v=(v+unz16(b,o,n,i))<<16>>16;p[i*3+a]=v/20000}o+=n*2}for(let a=0;a<3;a++){let v=0;for(let i=0;i<n;i++){v+=unzig(b[o+i]);N[i*3+a]=v}o+=n}for(let a=0;a<4;a++){let v=0;for(let i=0;i<n;i++){v+=unzig(b[o+i]);A[i*4+a]=v}o+=n}let hi=-1;for(let i=0;i<m;i++){const v=hi+1-(b[o+i]|b[o+m+i]<<8);I[i]=v;if(v>hi)hi=v}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3,true));g.setAttribute('aG',new THREE.BufferAttribute(A,4,true));g.setIndex(new THREE.BufferAttribute(I,1));/* a shape packed without normals gets them from its own faces */if(!(N[0]|N[1]|N[2])){g.deleteAttribute('normal');g.computeVertexNormals();const f=g.attributes.normal.array;for(let i=0;i<N.length;i++)N[i]=Math.round(f[i]*127);g.setAttribute('normal',new THREE.BufferAttribute(N,3,true))}return g};
await Promise.all(Object.entries(window.WKIT||{}).map(async([k,q])=>KIT_[k]=kitGeo(q,await inflate(q.z))));window.WKIT=null;
// left hand from the right one: mirror across the bike, turn the triangles back round
const mirrorZ=(g,dz)=>{const a=g.clone().translate(0,0,dz),b=a.clone(),p=b.attributes.position,n=b.attributes.normal,I=b.index.array;for(let i=0;i<p.count;i++){p.setZ(i,-p.getZ(i));n.setZ(i,-n.getZ(i))}for(let i=0;i<I.length;i+=3){const t=I[i];I[i]=I[i+1];I[i+1]=t}return mergeGeometries([a,b])};
const uBr=PLAIN.u.uBr;
/* What moves in the hands. The left thumb lies under the grip and slides over to the ring that rings the bell; the index fingers stay on the brake blades when the hands are turned about the bar, as they are for the view from outside.
   Each corner's place at rest and how far it goes along are worked out once; after that only these few hundred corners are touched, and only when something changes */
const handRig=g=>{const p=g.attributes.position,n=g.attributes.normal;p.live=n.live=true;/* the page keeps these (00c_memory.js) */const a=g.attributes.aG,P0=p.array.slice(),N0=n.array.slice(),BX=.311,BY=1.116,GZ=.285,
 // joints of the thumb (source/pipeline/kit/hand.py), along the bar measured from the middle of the grip: under the bar, and stretched out to the bell
 T0=[[.256,1.1275,-.021],[.2742,1.1273,-.0415],[.2829,1.0916,-.0492],[.3182,1.0850,-.0475]].map(q=>new V3(...q)),D1=[[.0182,-.0002,-.0205],[-.0007,-.0173,-.0330],[.0165,-.0245,-.0185]].map(q=>new V3(...q)),TR=[.0154,.0136,.0120],ix=[],th=[],v=new V3(),w=new V3(),d=new V3(),q=new THREE.Quaternion(),qq=[new THREE.Quaternion(),new THREE.Quaternion(),new THREE.Quaternion()],J=T0.map(t=>t.clone()),R0=[0,1,2].map(i=>T0[i+1].clone().sub(T0[i])),LN=R0.map(r=>r.length());R0.forEach(r=>r.normalize());D1.forEach(r=>r.normalize());
 for(let i=0;i<p.count;i++){const z=p.getZ(i),f=a.getZ(i);if(f>.004){ix.push(i,f);continue}if(z>0)continue;v.set(p.getX(i),p.getY(i),GZ-Math.abs(z));v.z=-v.z;/* towards the middle of the bike is minus */
  let b=9,s=0,k=0;for(let j=0;j<3;j++){w.copy(v).sub(T0[j]);const t=clamp(w.dot(R0[j])/LN[j],0,1);const e=w.addScaledVector(R0[j],-t*LN[j]).length()/TR[j];if(e<b){b=e;s=t;k=j}}const m=sst(.15,.85,k+s)*(1-sst(1.12,1.45,b));if(m>.01)th.push([i,k,s,m])}
 const G_={bell:-1,turn:-1,set(bell,turn){if(Math.abs(turn-G_.turn)>.002){G_.turn=turn;const P=p.array,N=n.array;for(let k=0;k<ix.length;k+=2){const i=ix[k]*3,t=turn*ix[k+1],c=Math.cos(t),s=Math.sin(t),x=P0[i]-BX,y=P0[i+1]-BY,u=N0[i],w_=N0[i+1];P[i]=BX+x*c-y*s;P[i+1]=BY+x*s+y*c;N[i]=u*c-w_*s;N[i+1]=u*s+w_*c}p.needsUpdate=n.needsUpdate=true}
  if(Math.abs(bell-G_.bell)>.004||bell!==G_.bell&&!bell){G_.bell=bell;for(let j=0;j<3;j++){d.copy(R0[j]).lerp(D1[j],bell).normalize();qq[j].setFromUnitVectors(R0[j],d);J[j+1].copy(J[j]).addScaledVector(d,LN[j])}const P=p.array,N=n.array;
   for(const[i,k,s,m]of th){const o=i*3;v.set(P0[o],P0[o+1],P0[o+2]+GZ);/* the left hand is the right one in the mirror: worked out there */v.z=-v.z;q.copy(qq[k]);if(s>.65&&k<2)q.slerp(qq[k+1],(s-.65)/.7);else if(s<.35&&k)q.slerp(qq[k-1],(.35-s)/.7);w.copy(v).sub(T0[k]).applyQuaternion(q).add(J[k]);v.lerp(w,m);P[o]=v.x;P[o+1]=v.y;P[o+2]=-v.z-GZ;d.set(N0[o],N0[o+1],-N0[o+2]).applyQuaternion(q);N[o]=d.x;N[o+1]=d.y;N[o+2]=-d.z}p.needsUpdate=n.needsUpdate=true}}};return G_};
const gloveM=plainM('glove',0xffffff,.8);
const sleeveM=plainM('sleeve',0xffffff,.9);
// bare forearm: warm skin, pores, a little hair lying towards the wrist, redder where it is thin
const skinM=plainM('skin',0xffffff,.55);
/* fittings that only the bike you ride carries */
const tubeZ=(P,r,s=20,c=8)=>new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map(p=>new V3(...p))),s,r,c);
/* closed skins through a row of rings, each the same number of points: tub, handlebar arms. A ring given twice makes an edge */
const skinG=L=>{const n=L[0].length,P=L.flat(2),I=[];for(let j=0;j<L.length-1;j++)for(let i=0;i<n;i++){const a=j*n+i,b=j*n+(i+1)%n;I.push(a,b,a+n,b,b+n,a+n)}let v=0;for(let k=0;k<I.length;k+=3){const[a,b,c]=[I[k]*3,I[k+1]*3,I[k+2]*3];v+=P[a]*(P[b+1]*P[c+2]-P[b+2]*P[c+1])+P[a+1]*(P[b+2]*P[c]-P[b]*P[c+2])+P[a+2]*(P[b]*P[c+1]-P[b+1]*P[c])}if(v<0)I.reverse();const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(P.length/3*2),2));g.setIndex(I);g.computeVertexNormals();return g};
/* The front of the real hire bike, from the maker's pictures of its fourth model: a moulded tub, not a wire basket, and two flat arms that rise beside a dark box and turn outwards into the grips; all of it green */
const tubG=()=>{const at=(k,o,dy)=>{const x0=lerp(.462,.425,k)-o,x1=lerp(.730,.815,k)+o,z=lerp(.120,.185,k)+o,r=lerp(.045,.060,k)+o*.6,P=[];for(const[cx,cz,a]of[[x1-r,z-r,0],[x0+r,z-r,1],[x0+r,-z+r,2],[x1-r,-z+r,3]])for(let i=0;i<=9;i++){const q=(a+i/9)*Math.PI/2,x=cx+Math.cos(q)*r;P.push([x,lerp(.835,1.055-.13*(x-.425),k)+dy,cz+Math.sin(q)*r])}return P},dot=y=>Array(40).fill([.596,y,0]);
 return skinG([dot(.835),at(0,-.012,0),at(0,-.003,.003),at(.05,0,0),at(.5,0,0),at(1,0,-.014),at(1,0,-.014),at(1,.0065,-.012),at(1,.0070,-.002),at(1,.0045,.0015),at(1,-.0015,.0015),at(1,-.0040,-.001),at(1,-.0040,-.012),at(.5,-.0040,0),at(.07,-.0045,.002),at(.02,-.014,.002),at(0,-.022,.004),dot(.839)])};
const armG=s=>{const P=[[.392,.918,.078,.030,.013],[.381,.985,.083,.029,.013],[.369,1.050,.091,.026,.014],[.354,1.100,.110,.0205,.0145],[.334,1.1205,.148,.0160,.0150],[.317,1.1185,.190,.0140,.0140],[.311,1.116,.226,.0130,.0130]],c=[0,1,2].map(k=>P.map(p=>p[k])),path=new THREE.CatmullRomCurve3(P.map(p=>new V3(p[0],p[1],p[2]))),L=[],n=26;
 for(let j=0;j<=n;j++){const t=j/n,q=t*(P.length-1),i=Math.min(P.length-2,q|0),f=q-i,e=f*f*(3-2*f),a=lerp(P[i][3],P[i+1][3],e),b=lerp(P[i][4],P[i+1][4],e),C_=path.getPoint(t),T_=path.getTangent(t),U_=new V3(1,0,0).addScaledVector(T_,-T_.x).normalize(),V_=T_.clone().cross(U_),r=[];for(let k=0;k<18;k++){const w=k/18*6.283185,x=Math.sign(Math.cos(w))*Math.abs(Math.cos(w))**.8*a,y=Math.sign(Math.sin(w))*Math.abs(Math.sin(w))**.8*b;r.push([C_.x+U_.x*x+V_.x*y,C_.y+U_.y*x+V_.y*y,(C_.z+U_.z*x+V_.z*y)*s])}L.push(r)}return skinG(L)};
// the box between the arms lies back towards the rider: DASH is the middle of its face, DTL how far it leans
const DASH=[.338,1.072],DTL=.95,onDash=(g,n,u,z)=>g.rotateZ(-DTL).translate(DASH[0]-Math.cos(DTL)*n+Math.sin(DTL)*u,DASH[1]+Math.sin(DTL)*n+Math.cos(DTL)*u,z);
const bikeDetail=()=>{const O={dark:[],alloy:[],grip:[]},cyl=(r0,r1,h,x,y,z,ax='y',s=16)=>{const g=new THREE.CylinderGeometry(r0,r1,h,s);if(ax==='z')g.rotateX(Math.PI/2);if(ax==='x')g.rotateZ(Math.PI/2);return g.translate(x,y,z)},rb=(w,h,d,r,k=2)=>new RoundedBoxGeometry(w,h,d,k,r),gx=.311,gy=1.116;
 for(const s of[-1,1]){// grey rubber grip with fine ribs and a rounded end
  for(let i=0;i<17;i++)O.grip.push(new THREE.TorusGeometry(.0183,.0011,6,18).translate(gx,gy,s*(.228+i*.0068)));O.grip.push(cyl(.0195,.0205,.006,gx,gy,s*.352,'z',20));
  // beside it a ribbed ring for the thumb (the bell on the left) and the bright collar that holds it
  O.dark.push(cyl(.0216,.0216,.0215,gx,gy,s*.2112,'z',26));for(let i=0;i<20;i++){const a=i/20*6.2832;O.dark.push(new THREE.BoxGeometry(.0024,.0030,.0185).rotateZ(a).translate(gx+Math.cos(a)*.0218,gy+Math.sin(a)*.0218,s*.2112))}O.alloy.push(new THREE.LatheGeometry([[.0130,-.007],[.0225,-.007],[.0240,-.0055],[.0240,.0055],[.0225,.007],[.0130,.007]].map(p=>new THREE.Vector2(...p)),30).rotateX(Math.PI/2).translate(gx,gy,s*.1932));
  // brake lever: clamp, housing, pivot, cable adjuster
  O.dark.push(cyl(.0185,.0185,.014,.3165,1.1175,s*.177,'z',22),rb(.034,.013,.030,.005).rotateY(s*.35).translate(.338,1.105,s*.187),cyl(.0044,.0050,.014,.353,1.104,s*.1655,'z',10));O.alloy.push(cyl(.0036,.0036,.016,.344,1.105,s*.190,'y',10),cyl(.0026,.0026,.004,.3165,1.1175+.0175,s*.177,'y',8));
  // the cable drops in one short bow into the arm on its own side
  O.dark.push(tubeZ([[.353,1.104,s*.159],[.372,1.092,s*.140],[.391,1.055,s*.118],[.392,1.012,s*.100],[.386,.985,s*.088]],.0026,20,7))}
 // the dark box: face with a seam round it, body, and the neck it stands on
 O.dark.push(onDash(rb(.070,.104,.128,.009,3),-.035,0,0),onDash(rb(.004,.086,.052,.0018),.0008,0,.030),new RoundedBoxGeometry(.066,.115,.112,2,.008).rotateZ(.21).translate(.392,.972,0));
 for(const[u,z]of[[-.042,-.054],[.042,-.054],[-.042,.0585],[.042,.0585]])O.dark.push(onDash(cyl(.0024,.0024,.0012,0,0,0,'x',8),.0004,u,z));
 // holder for a phone on a bright block at its far edge: a plate and four soft hooks
 O.alloy.push(onDash(rb(.022,.018,.024,.003),.010,.040,-.022));{const q=[];q.push(rb(.005,.060,.046,.0022).translate(0,0,0),cyl(.0065,.0065,.022,.012,0,0,'x',12));for(const a of[-1,1])for(const b of[-1,1])q.push(tubeZ([[0,a*.024,b*.018],[-.001,a*.033,b*.030],[-.006,a*.037,b*.037],[-.013,a*.036,b*.038],[-.017,a*.033,b*.036]],.0024,12,6));for(const b of[-1,1])q.push(tubeZ([[-.001,-.031,b*.027],[-.002,0,b*.031],[-.001,.031,b*.027]],.0018,12,5));for(const g of q)O.dark.push(g.rotateZ(-.80).translate(.366,1.142,-.022))}
 // the brake blades are separate, so that they can move: short, for two fingers, with the end curled away
 const pts=[[0,0,0],[.011,-.004,.018],[.0245,-.010,.044],[.030,-.013,.090],[.0325,-.0132,.108],[.0385,-.0135,.121]],lev=mergeGeometries([new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new V3(...p))),26,.0056,8).scale(1,.8,1),new THREE.SphereGeometry(.0060,12,10).translate(.0385,-.0108,.121)].map(g=>g.toNonIndexed()));
 return{O,lev}};
// a bottle rolling about in the basket: brushed steel with a black cap
const bottleG=()=>new THREE.LatheGeometry([[0,0],[.031,0],[.034,.004],[.034,.165],[.031,.180],[.022,.192],[.022,.196]].map(p=>new THREE.Vector2(...p)),32),capG=()=>new THREE.LatheGeometry([[.021,.196],[.0245,.197],[.0245,.223],[.022,.226],[0,.226]].map(p=>new THREE.Vector2(...p)),28);
// paint under lacquer, with road dirt thrown up from the wheels
const bodyM=(c,k)=>{const m=new THREE.MeshPhysicalMaterial({color:c,roughness:.42,metalness:.05,clearcoat:1,clearcoatRoughness:.07});m.userData.k='bikepaint';return patch(m,'varying vec3 vL;','vL=position;','varying vec3 vL;'+LMG,{color_fragment:`#include <color_fragment>
{float px=max(length(dFdx(vL)),length(dFdy(vL))),fd=1.-smoothstep(.0012,.006,px),lo=smoothstep(.66,.22,vL.y);float sp=smoothstep(.66,.84,vn(vL.xy*430.+vL.z*330.)*.62+vn(vL.xy*90.+vL.z*70.)*.38+lo*.10);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.105,.092,.074),clamp(lo*(.12+.20*vn(vL.xy*22.+vL.z*9.))+sp*lo*.42*fd,0.,.75));}`,
 // at the very outline of a tube the lacquer would mirror the whole sky: a line one dot wide that breaks into dashes
 lights_physical_fragment:'#include <lights_physical_fragment>\nmaterial.clearcoatF90=.30;material.specularF90=.45;'})};
const tyreM=()=>plainM('tyre',0xffffff,.9);
/* the camera drone: matt shell, machined motor bells, sensor eyes, cooling grille, gimbal and props blurred by speed */
function buildDrone(G,props){const m=plainM('drone',0xffffff,.6);
 const Mo=[[.205,.0345,-.150],[-.205,.0345,-.150],[.185,.0105,.175],[-.185,.0105,.175]];
 const L=[],k=(g,x,y,z)=>L.push((g.index?g.toNonIndexed():g).translate(x,y,z));
 /* The first flight can beat the download. Give the rotors a body and arms,
    using the same surface and vertex layout as the model that replaces them. */
 let body=KIT_.drone;
 if(!body){k(new RoundedBoxGeometry(.112,.056,.22,1,.012),0,.007,0);
  for(const[x,y,z]of Mo){const a=new V3(Math.sign(x)*.044,z<0?.028:.011,z<0?-.074:.08),d=new V3(x,y-.0225,z).sub(a),c=a.addScaledVector(d,.5);
   k(new THREE.BoxGeometry(.021,.015,d.length()).lookAt(d),c.x,c.y,c.z);k(new THREE.CylinderGeometry(.016,.016,.03,12),x,y-.015,z)}
  body=mergeGeometries(L);L.length=0;body.deleteAttribute('uv');const n=body.attributes.normal,A=new Uint8Array(n.count*4);
  for(let i=3;i<A.length;i+=4)A[i]=255;
  body.setAttribute('normal',new THREE.Int8BufferAttribute(n.array.map(v=>Math.round(v*127)),3,true));body.setAttribute('aG',new THREE.BufferAttribute(A,4,true))}
 {const q=new THREE.Mesh(body,m);q.castShadow=q.receiveShadow=true;G.add(q);if(!KIT_.drone)DRONE_.push(q)}
 // gimbal: yoke, camera ball, stacked lenses; rotor hubs and folded blade roots
 k(new RoundedBoxGeometry(.052,.034,.040,3,.012),0,-.026,-.112);k(new RoundedBoxGeometry(.012,.030,.022,2,.004),.034,-.024,-.110);k(new THREE.CylinderGeometry(.0125,.0135,.014,24).rotateX(Math.PI/2),-.010,-.026,-.136);k(new THREE.CylinderGeometry(.0085,.0085,.012,20).rotateX(Math.PI/2),.013,-.020,-.135);
 for(const[x,y,z]of Mo){k(new THREE.CylinderGeometry(.0085,.0105,.0060,20),x,y+.003,z);k(new THREE.CylinderGeometry(.0030,.0036,.0050,12),x,y+.008,z)}// motor leads clipped along each arm
 const cab=[];for(const s of[-1,1])for(const[m,a]of[[[.205,.012,-.150],[.052,.0305,-.078]],[[.185,-.012,.175],[.050,.012,.084]]])for(const o of[-.0024,0,.0024]){const P=[];for(let i=0;i<=5;i++){const k=i/5;P.push(new V3(s*(lerp(a[0],m[0]-.016,k)),lerp(a[1],m[1]+.0065,k)+Math.sin(k*3.14)*-.002-.006*(k===0),lerp(a[2],m[2]+(m[2]<0?.008:-.008),k)+o))}cab.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P),14,.00115,5).toNonIndexed())}const t=new THREE.Mesh(mergeGeometries([...L,...cab]),M(0x15171a,.34,.25));t.castShadow=true;G.add(t);
 const[c,g]=canv(512,512);g.translate(256,256);// each blade smears backwards from its leading edge; tips draw a faint ring
 for(let i=0;i<2;i++){const q=g.createConicGradient(i*Math.PI,0,0);for(const[o,a]of[[0,.10],[.004,.72],[.022,.62],[.085,.30],[.20,.15],[.42,.10],[.5,.10],[.501,0],[1,0]])q.addColorStop(o,`rgba(34,37,41,${a})`);g.fillStyle=q;g.beginPath();g.arc(0,0,250,0,7);g.fill()}
 g.globalCompositeOperation='destination-out';{const q=g.createRadialGradient(0,0,0,0,0,250);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(.62,'rgba(0,0,0,.10)');q.addColorStop(.93,'rgba(0,0,0,.45)');q.addColorStop(.985,'rgba(0,0,0,.35)');q.addColorStop(1,'rgba(0,0,0,1)');g.fillStyle=q;g.fillRect(-256,-256,512,512)}g.globalCompositeOperation='source-over';g.strokeStyle='rgba(225,140,70,.035)';g.lineWidth=11;g.beginPath();g.arc(0,0,240,0,7);g.stroke();
 const pm=new THREE.MeshStandardMaterial({map:tex(c),transparent:true,depthWrite:false,side:2,roughness:.45}),pg=new THREE.PlaneGeometry(.298,.298).rotateX(-Math.PI/2);Mo.forEach(([x,y,z],i)=>{const p=new THREE.Mesh(pg,pm);p.position.set(x,y+.006,z);p.userData.s=(i===0||i===3)?1.34:-1.34;if(p.userData.s<0)p.rotation.z=Math.PI;G.add(p);props.push(p)})}
// hire scheme lettering, green on white and white on green
const logoG=(w,white)=>{const g=new THREE.PlaneGeometry(w,w*.375),u=g.attributes.uv;for(let i=0;i<4;i++)u.setY(i,(white?0:.5)+u.getY(i)*.5);return g},logoM=()=>{const[c,g]=canv(512,384);g.textAlign='center';g.textBaseline='middle';g.font='800 150px "Avenir Next Rounded","Arial Rounded MT Bold","Avenir Next",Arial';for(const[y,f]of[[96,'#1f9a1c'],[288,'#f2f5ef']]){g.fillStyle=f;g.fillText('Lime',256,y+4)}const m=M(0xffffff,.45,0,{map:tex(c),alphaTest:.45,polygonOffset:true,polygonOffsetFactor:-2});return m};
