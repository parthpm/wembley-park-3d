/* ---------- things seen from half a metre away: gloves, sleeves, cockpit fittings, basket, drone ---------- */
await SLO.file('data/kit.js');
const KIT_={},DRONE_=[];LATER.unshift(async()=>{await SLO.must('data/drone.js');const d=WDRONE,b=await inflate(d.z);await calm();KIT_.drone=kitGeo(d,b);for(const q of DRONE_){q.geometry.dispose();q.geometry=KIT_.drone}});
const kitGeo=(q,b)=>{const n=q.v,m=q.i,p=new Float32Array(n*3),N=new Int8Array(n*3),A=new Uint8Array(n*4),I=new Uint16Array(m);let o=0;for(let a=0;a<3;a++){let v=0;for(let i=0;i<n;i++){v=(v+unz16(b,o,n,i))<<16>>16;p[i*3+a]=v/20000}o+=n*2}for(let a=0;a<3;a++){let v=0;for(let i=0;i<n;i++){v+=unzig(b[o+i]);N[i*3+a]=v}o+=n}for(let a=0;a<4;a++){let v=0;for(let i=0;i<n;i++){v+=unzig(b[o+i]);A[i*4+a]=v}o+=n}let hi=-1;for(let i=0;i<m;i++){const v=hi+1-(b[o+i]|b[o+m+i]<<8);I[i]=v;if(v>hi)hi=v}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3,true));g.setAttribute('aG',new THREE.BufferAttribute(A,4,true));g.setIndex(new THREE.BufferAttribute(I,1));return g};
await Promise.all(Object.entries(window.WKIT||{}).map(async([k,q])=>KIT_[k]=kitGeo(q,await inflate(q.z))));window.WKIT=null;
// left hand from the right one: mirror across the bike, turn the triangles back round
const mirrorZ=(g,dz)=>{const a=g.clone().translate(0,0,dz),b=a.clone(),p=b.attributes.position,n=b.attributes.normal,I=b.index.array;for(let i=0;i<p.count;i++){p.setZ(i,-p.getZ(i));n.setZ(i,-n.getZ(i))}for(let i=0;i<I.length;i+=3){const t=I[i];I[i]=I[i+1];I[i+1]=t}return mergeGeometries([a,b])};
const uBr=PLAIN.u.uBr;
const gloveM=plainM('glove',0xffffff,.8);
const sleeveM=plainM('sleeve',0xffffff,.9);
// bare forearm: warm skin, pores, a little hair lying towards the wrist, redder where it is thin
const skinM=plainM('skin',0xffffff,.55);
/* fittings that only the bike you ride carries */
const tubeZ=(P,r,s=20,c=8)=>new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map(p=>new V3(...p))),s,r,c);
const wireBasket=(fine)=>{const T_={dark:[]},c=fine?6:4,t=(a,b,r)=>{const A=new V3(...a),d=new V3(...b).sub(A),L=d.length(),g=new THREE.CylinderGeometry(r,r,L,c,1,true);g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new V3(0,1,0),d.divideScalar(L)));T_.dark.push(g.translate(A.x+d.x*L/2,A.y+d.y*L/2,A.z+d.z*L/2))};
 // floor and rim rectangles with rounded corners, joined by uprights and hoops
 const rect=(x0,x1,z,y,k=.028)=>{const P=[];for(const[cx,cz,a]of[[x1-k,z-k,0],[x0+k,z-k,1],[x0+k,-z+k,2],[x1-k,-z+k,3]])for(let i=0;i<=3;i++){const q=(a+i/3)*Math.PI/2;P.push([cx+Math.cos(q)*k,y,cz+Math.sin(q)*k])}return P},ring=(P,r)=>{for(let i=0;i<P.length;i++)t(P[i],P[(i+1)%P.length],r)},at=(P,u)=>{let L=0;const l=P.map((p,i)=>{const q=P[(i+1)%P.length];return Math.hypot(q[0]-p[0],q[2]-p[2])}),S=l.reduce((a,b)=>a+b);u=u*S;for(let i=0;i<P.length;i++){if(u<=l[i]){const q=P[(i+1)%P.length],k=u/l[i];return[lerp(P[i][0],q[0],k),P[i][1],lerp(P[i][2],q[2],k)]}u-=l[i]}return P[0]};
 const lo=rect(.545,.765,.135,.858),hi=rect(.512,.812,.182,1.028),mix_=k=>rect(lerp(.545,.512,k),lerp(.765,.812,k),lerp(.135,.182,k),lerp(.858,1.028,k));
 if(fine)T_.dark.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hi.map(p=>new V3(...p)),true,'centripetal'),72,.0052,10,true));else ring(hi,.0055);ring(lo,.003);for(const k of[.27,.52,.77])ring(mix_(k),.0017);const n=fine?44:34;for(let i=0;i<n;i++){t(at(lo,i/n),at(hi,i/n),.0017)}for(let i=1;i<9;i++)t([.548,.857,-.135+i*.03],[.762,.857,-.135+i*.03],.0017);for(let i=1;i<5;i++)t([.545+i*.044,.8555,-.133],[.545+i*.044,.8555,.133],.0017);
 // bracket back to the head tube, name board on the front
 for(const s of[-1,1]){t([.415,.93,s*.012],[.55,.872,s*.06],.006);t([.44,.80,s*.02],[.60,.854,s*.07],.005)}return T_};
const bikeDetail=mt=>{const O={dark:[],alloy:[],lev:[],brass:[]},tor=(R,r,x,y,z,c=20)=>new THREE.TorusGeometry(R,r,6,c).translate(x,y,z),cyl=(r0,r1,h,x,y,z,ax='y',s=16)=>{const g=new THREE.CylinderGeometry(r0,r1,h,s);if(ax==='z')g.rotateX(Math.PI/2);if(ax==='x')g.rotateZ(Math.PI/2);return g.translate(x,y,z)},gx=.311,gy=1.116;
 for(const s of[-1,1]){// moulded grip: fine ribs, flange at the inner end, a locking collar and a plug
  for(let i=0;i<17;i++)O.dark.push(tor(.0183,.0011,gx,gy,s*(.228+i*.0068),18));O.dark.push(cyl(.0232,.0205,.007,gx,gy,s*.2195,'z',24),cyl(.0195,.0205,.006,gx,gy,s*.352,'z',20));O.alloy.push(cyl(.0190,.0190,.008,gx,gy,s*.2105,'z',24));O.dark.push(cyl(.0030,.0030,.006,gx-.012,gy+.0165,s*.2105,'x',6));
  // lever body: clamp, cast housing, cable adjuster and a pivot pin
  O.dark.push(cyl(.0180,.0180,.014,.3165,1.1165,s*.176,'z',22),new RoundedBoxGeometry(.034,.013,.030,2,.005).rotateY(s*.35).translate(.338,1.107,s*.187));O.alloy.push(cyl(.0036,.0036,.017,.344,1.107,s*.190,'y',10),cyl(.0044,.0044,.012,.352,1.106,s*.1655,'z',10));O.brass.push(cyl(.0052,.0052,.004,.352,1.106,s*.158,'z',6))}
 // gear barrel on the right, assist buttons on the left
 O.dark.push(cyl(.0205,.0205,.030,.3135,1.1168,.148,'z',26));for(let i=0;i<14;i++){const a=i/14*6.283;O.dark.push(new THREE.BoxGeometry(.0022,.0022,.026).translate(.3135+Math.cos(a)*.0208,1.1168+Math.sin(a)*.0208,.148))}O.dark.push(new RoundedBoxGeometry(.030,.012,.034,2,.004).rotateZ(-.15).translate(.311,1.137,-.196));for(const d of[-.008,.008])O.dark.push(new RoundedBoxGeometry(.011,.004,.011,2,.0015).rotateZ(-.15).translate(.310,1.1440,-.196+d));
 // headset cups close the tops of the steering and frame tubes; the lamp hangs from the basket on a bracket
 {const ax=new V3(-.21,.977,0).normalize(),q=new THREE.Quaternion().setFromUnitVectors(new V3(0,1,0),ax),ring=(P,k,x,y)=>new THREE.LatheGeometry(P.map(p=>new THREE.Vector2(...p)),32).applyQuaternion(q).translate(x,y,0);O.alloy.push(ring([[.0275,-.012],[.0300,-.010],[.0300,.004],[.0265,.010],[.0175,.013]],0,.372,.985));O.dark.push(ring([[.0405,-.010],[.0432,-.007],[.0432,.004],[.0390,.012],[.0275,.016]],0,.386,.899))}
 O.dark.push(new THREE.LatheGeometry([[0,-.030],[.015,-.029],[.024,-.018],[.0290,.004],[.0290,.016],[.0262,.016],[.0262,.010]].map(p=>new THREE.Vector2(...p)),28).rotateZ(-Math.PI/2).translate(.838,.90,0),tubeZ([[.812,.925,0],[.822,.928,0],[.834,.928,0]],.006,6,8));
 // stem: face plate with four bolts, top cap, spacer rings
 O.alloy.push(new RoundedBoxGeometry(.030,.040,.052,3,.008).translate(.352,1.120,0),cyl(.0172,.0172,.010,.349,1.030,0,'y',24),cyl(.0185,.0185,.006,.352,1.012,0,'y',24));for(const a of[-1,1])for(const b of[-1,1])O.dark.push(cyl(.0030,.0030,.003,.3675,1.120+a*.013,b*.018,'x',6));
 // bell: polished dome on a clamp, striker with a little ball
 O.alloy.push(cyl(.0170,.0170,.010,.318,1.118,-.128,'z',18));O.dark.push(cyl(.006,.007,.012,.316,1.138,-.128),tubeZ([[.302,1.139,-.128],[.290,1.141,-.122],[.283,1.147,-.112]],.0016,8,6));O.brass.push(new THREE.SphereGeometry(.0042,10,8).translate(.283,1.148,-.111),new THREE.LatheGeometry([[0,.0185],[.006,.0180],[.013,.0150],[.0185,.0098],[.0215,.003],[.0220,0]].map(p=>new THREE.Vector2(p[1],p[0])),30).translate(.316,1.143,-.128),cyl(.0026,.0026,.003,.316,1.1625,-.128,'y',6));
 // cables sweep forward and down in soft loops, tied together before the head tube
 for(const[a,k,e]of[[[.352,1.106,.157],[[.392,1.112,.120],[.428,1.028,.070],[.437,.98,.036]],[.430,.86,.026]],[[.352,1.106,-.157],[[.396,1.109,-.118],[.436,1.068,-.062],[.444,.97,-.030]],[.436,.85,-.024]],[[.330,1.113,.166],[[.402,1.090,.128],[.420,1.045,.066],[.430,.96,.030]],[.424,.85,.018]],[[.352,1.150,-.016],[[.385,1.125,-.020],[.412,1.06,-.018],[.428,.96,-.014]],[.426,.85,-.014]]])O.dark.push(tubeZ([a,...k,e],.0024,30,7));for(const y of[.985,.92])O.dark.push(new THREE.TorusGeometry(.0165,.0016,5,14).rotateX(Math.PI/2).scale(.6,1,2.0).translate(.438,y,.002));
 // display: slim housing with a raised lip, sitting on its own clamp
 O.dark.push(new RoundedBoxGeometry(.0165,.084,.124,3,.0075).rotateZ(-.62).translate(.3335,1.1680,0),cyl(.0185,.0185,.016,.349,1.121,.036,'z',20),cyl(.0185,.0185,.016,.349,1.121,-.036,'z',20));for(const z of[-.044,-.030,.044])O.dark.push(new RoundedBoxGeometry(.0040,.0065,.010,2,.0015).rotateZ(-.62).translate(.3020,1.1385,z));
 // the brake blades themselves are separate, so that they can move
 const pts=[[0,0,0],[.014,-.004,.018],[.030,-.010,.044],[.036,-.013,.090],[.034,-.012,.130],[.028,-.010,.155]],lev=mergeGeometries([new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new V3(...p))),26,.0056,8).scale(1,.8,1),new THREE.SphereGeometry(.0072,12,10).translate(.028,-.0085,.156)].map(g=>g.toNonIndexed()));
 return{O,lev}};
// a bottle rolling about in the basket: brushed steel with a black cap
const bottleG=()=>new THREE.LatheGeometry([[0,0],[.031,0],[.034,.004],[.034,.165],[.031,.180],[.022,.192],[.022,.196]].map(p=>new THREE.Vector2(...p)),32),capG=()=>new THREE.LatheGeometry([[.021,.196],[.0245,.197],[.0245,.223],[.022,.226],[0,.226]].map(p=>new THREE.Vector2(...p)),28);
// paint under lacquer, with road dirt thrown up from the wheels
const bodyM=(c,k)=>{const m=new THREE.MeshPhysicalMaterial({color:c,roughness:.42,metalness:.05,clearcoat:1,clearcoatRoughness:.07});m.userData.k='bikepaint';return patch(m,'varying vec3 vL;','vL=position;','varying vec3 vL;'+LMG,{color_fragment:`#include <color_fragment>
{float px=max(length(dFdx(vL)),length(dFdy(vL))),fd=1.-smoothstep(.0012,.006,px),lo=smoothstep(.66,.22,vL.y);float sp=smoothstep(.66,.84,vn(vL.xy*430.+vL.z*330.)*.62+vn(vL.xy*90.+vL.z*70.)*.38+lo*.10);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.105,.092,.074),clamp(lo*(.12+.20*vn(vL.xy*22.+vL.z*9.))+sp*lo*.42*fd,0.,.75));}`})};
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
const logoG=w=>{const g=new THREE.PlaneGeometry(w,w*.375),u=g.attributes.uv;for(let i=0;i<4;i++)u.setY(i,.5+u.getY(i)*.5);return g},logoM=()=>{const[c,g]=canv(512,384);g.textAlign='center';g.textBaseline='middle';g.font='800 150px "Avenir Next Rounded","Arial Rounded MT Bold","Avenir Next",Arial';for(const[y,f]of[[96,'#1f9a1c'],[288,'#f2f5ef']]){g.fillStyle=f;g.fillText('Lime',256,y+4)}const m=M(0xffffff,.45,0,{map:tex(c),alphaTest:.45,polygonOffset:true,polygonOffsetFactor:-2});return m};
