/* ---------- things seen from half a metre away: gloves, sleeves, cockpit fittings, basket, drone ---------- */
await SLO.file('data/kit.js');
const KIT_={},DRONE_=[];AFTER.unshift(async()=>{await SLO.must('data/drone.js');const d=WDRONE,b=await inflate(d.z);await calm();KIT_.drone=kitGeo(d,b);for(const q of DRONE_){q.geometry.dispose();q.geometry=KIT_.drone}});
const kitGeo=(q,b)=>{const n=q.v,m=q.i,p=new Float32Array(n*3),N=new Int8Array(n*3),A=new Uint8Array(n*4),I=new Uint16Array(m);let o=0;for(let a=0;a<3;a++){let v=0;for(let i=0;i<n;i++){v=(v+unz16(b,o,n,i))<<16>>16;p[i*3+a]=v/20000}o+=n*2}for(let a=0;a<3;a++){let v=0;for(let i=0;i<n;i++){v+=unzig(b[o+i]);N[i*3+a]=v}o+=n}for(let a=0;a<4;a++){let v=0;for(let i=0;i<n;i++){v+=unzig(b[o+i]);A[i*4+a]=v}o+=n}let hi=-1;for(let i=0;i<m;i++){const v=hi+1-(b[o+i]|b[o+m+i]<<8);I[i]=v;if(v>hi)hi=v}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3,true));g.setAttribute('aG',new THREE.BufferAttribute(A,4,true));g.setIndex(new THREE.BufferAttribute(I,1));/* a shape packed without normals gets them from its own faces */if(!(N[0]|N[1]|N[2])){g.deleteAttribute('normal');g.computeVertexNormals();const f=g.attributes.normal.array;for(let i=0;i<N.length;i++)N[i]=Math.round(f[i]*127);g.setAttribute('normal',new THREE.BufferAttribute(N,3,true))}return g};
await Promise.all(Object.entries(window.WKIT||{}).map(async([k,q])=>KIT_[k]=kitGeo(q,await inflate(q.z))));window.WKIT=null;
// The hand mesh stops at x=.142, leaving a narrow slit through the knitted
// cuff. Follow the unpaired edges, then close them before mirroring.
if(KIT_.glove){
 const g=KIT_.glove,p=g.attributes.position,I=g.index.array,edge=new Map();
 // A curved leather reinforcement wraps from the base of the thumb
 // across the heel. The signed seam distance is in mm, as in hand.py.
 // Leave the knit weights and the index finger's brake travel untouched.
 const a=g.attributes.aG;
 for(let i=0;i<p.count;i++){
  const x=p.getX(i);if(x<.179||x>.287)continue;
  const z=p.getZ(i)-.004,heel=.224+z*(14*z-.37);
  a.setY(i,clamp(.5+(x-heel)/.028,0,a.getY(i)))
 }
 for(let i=0;i<I.length;i+=3)for(let k=0;k<3;k++){
  const a=I[i+k],b=I[i+(k+1)%3];
  if(p.getX(a)>.148||p.getX(b)>.148)continue;
  if(!edge.delete(b*65536+a))edge.set(a*65536+b,[a,b])
 }
 const next=new Map(edge.values()),loop=[],slice=[];
 let j=next.keys().next().value;
 while(j!==undefined&&loop.length<next.size){
  loop.push(j);slice.push(new THREE.Vector2(p.getY(j),p.getZ(j)));j=next.get(j)
 }
 if(loop.length>2&&j===loop[0]){
  const faces=THREE.ShapeUtils.triangulateShape(slice,[]),extra=[];
  for(const [a,b,c] of faces)extra.push(loop[a],loop[c],loop[b]);
  const full=new Uint16Array(I.length+extra.length);
  full.set(I);full.set(extra,I.length);g.setIndex(new THREE.BufferAttribute(full,1))
 }
}
// left hand from the right one: mirror across the bike, turn the triangles back round
const mirrorZ=(g,dz)=>{const a=g.clone().translate(0,0,dz),b=a.clone(),p=b.attributes.position,n=b.attributes.normal,I=b.index.array;for(let i=0;i<p.count;i++){p.setZ(i,-p.getZ(i));n.setZ(i,-n.getZ(i))}for(let i=0;i<I.length;i+=3){const t=I[i];I[i]=I[i+1];I[i+1]=t}return mergeGeometries([a,b])};
const uBr=PLAIN.u.uBr;
/* What moves in the hands. The left thumb lies under the grip and slides over to the ring that rings the bell; the index fingers stay on the brake blades when the hands are turned about the bar, as they are for the view from outside.
   Each corner's place at rest and how far it goes along are worked out once; after that only these few hundred corners are touched, and only when something changes */
const handRig=g=>{const p=g.attributes.position,n=g.attributes.normal;p.live=n.live=true;/* the page keeps these (00c_memory.js) */const a=g.attributes.aG,P0=p.array.slice(),N0=n.array.slice(),BX=.311,BY=1.116,GZ=.285,
 // joints of the thumb (source/pipeline/kit/hand.py), along the bar measured from the middle of the grip: under the bar, and stretched out to the bell
 T0=[[.256,1.1275,-.021],[.2742,1.1273,-.0415],[.2829,1.0916,-.0492],[.3182,1.0850,-.0475]].map(q=>new V3(...q)),D1=[[.0182,-.0002,-.0205],[.0000,-.0280,-.0240],[.0280,-.0200,-.0070]].map(q=>new V3(...q)),TR=[.0154,.0136,.0120],ix=[],th=[],v=new V3(),w=new V3(),d=new V3(),q=new THREE.Quaternion(),qq=[new THREE.Quaternion(),new THREE.Quaternion(),new THREE.Quaternion()],J=T0.map(t=>t.clone()),R0=[0,1,2].map(i=>T0[i+1].clone().sub(T0[i])),LN=R0.map(r=>r.length());R0.forEach(r=>r.normalize());D1.forEach(r=>r.normalize());
 for(let i=0;i<p.count;i++){const z=p.getZ(i),f=a.getZ(i);if(f>.004){ix.push(i,f);continue}if(z>0)continue;v.set(p.getX(i),p.getY(i),GZ-Math.abs(z));v.z=-v.z;/* towards the middle of the bike is minus */
  let b=9,s=0,k=0;for(let j=0;j<3;j++){w.copy(v).sub(T0[j]);const t=clamp(w.dot(R0[j])/LN[j],0,1);const e=w.addScaledVector(R0[j],-t*LN[j]).length()/TR[j];if(e<b){b=e;s=t;k=j}}const m=sst(.15,.85,k+s)*(1-sst(1.12,1.45,b));if(m>.01)th.push([i,k,s,m])}
 const G_={bell:-1,turn:-1,set(bell,turn){if(Math.abs(turn-G_.turn)>.002){G_.turn=turn;const P=p.array,N=n.array;for(let k=0;k<ix.length;k+=2){const i=ix[k]*3,t=turn*ix[k+1],c=Math.cos(t),s=Math.sin(t),x=P0[i]-BX,y=P0[i+1]-BY,u=N0[i],w_=N0[i+1];P[i]=BX+x*c-y*s;P[i+1]=BY+x*s+y*c;N[i]=u*c-w_*s;N[i+1]=u*s+w_*c}p.needsUpdate=n.needsUpdate=true}
  if(Math.abs(bell-G_.bell)>.004||bell!==G_.bell&&!bell){G_.bell=bell;for(let j=0;j<3;j++){d.copy(R0[j]).lerp(D1[j],bell).normalize();qq[j].setFromUnitVectors(R0[j],d);J[j+1].copy(J[j]).addScaledVector(d,LN[j])}const P=p.array,N=n.array;
   for(const[i,k,s,m]of th){const o=i*3;v.set(P0[o],P0[o+1],P0[o+2]+GZ);/* the left hand is the right one in the mirror: worked out there */v.z=-v.z;q.copy(qq[k]);if(s>.65&&k<2)q.slerp(qq[k+1],(s-.65)/.7);else if(s<.35&&k)q.slerp(qq[k-1],(.35-s)/.7);w.copy(v).sub(T0[k]).applyQuaternion(q).add(J[k]);v.lerp(w,m);P[o]=v.x;P[o+1]=v.y;P[o+2]=-v.z-GZ;d.set(N0[o],N0[o+1],-N0[o+2]).applyQuaternion(q);N[o]=d.x;N[o+1]=d.y;N[o+2]=-d.z}p.needsUpdate=n.needsUpdate=true}}};return G_};
// The forearm, cuff and upper sleeve were sculpted separately. Fit them
// around a single elbow. The forearm is rigid right up to the wrist.
// The knit end of the glove follows it. Sleeve weights blend between
// forearm and shoulder in [.5,1]. The torso keeps zero.
function bikeArm(g,sleeve){
 const {position:p,aG:a}=g.attributes;
 for(let i=0;i<p.count;i++){
  const u=a.getX(i),s=sleeve?.197+u*.5401:u*.45;
  const bend=sst(.085,.410,s),upper=sst(.421,.736,s);
  let x=p.getX(i),y=p.getY(i),z=p.getZ(i);
  if(!sleeve&&s<.095){
   // Compress the hidden end of the forearm inside the glove. The
   // first few mm fit the opening. Further inside, leave room for
   // the fabric to fold back when the wrist bends sharply.
   const d=.936*(x-.150)+.3333*(y-1.110)-.1135*(z-.014);
   const t=.038*sst(.004,.022,d)+.14*sst(.021,.044,d);
   x+=(.232-.922*s-x)*t;y+=(1.139-.332*s-y)*t;z+=(.004+.201*s-z)*t
  }
  p.setXYZ(i,x+.024*bend-.036*upper,y+.055*bend-.089*upper,z-.032*bend-.036*upper);
  const weight=sleeve?.5+.5*sst(.345,.487,s):.5;
  a.setW(i,weight)
 }
 if(!sleeve){
  // The rest lies under the jacket, all the way back to the elbow.
  const I=g.index.array,keep=[];
  for(let i=0;i<I.length;i+=3){
   if(Math.min(a.getX(I[i]),a.getX(I[i+1]),a.getX(I[i+2]))<.56)keep.push(I[i],I[i+1],I[i+2])
  }
  g.setIndex(keep)
 }
 g.deleteAttribute('normal');g.computeVertexNormals();return g
}
// Two-bone reach. The steering assembly carries each hand through an arc.
// The near elbow folds while the far one opens and the shoulders stay on
// the rider. Solve once per picture, with no per-vertex updates on the CPU.
const rideArms=(()=>{
 const R=PLAIN.u.uReach.value,grip=new THREE.Matrix4(),inv=new THREE.Matrix4(),q=new THREE.Quaternion();
 const W=new V3(),E=new V3(),S=new V3(),line=new V3(),pole=new V3(),v0=new V3(),v1=new V3();
 const rest=[-1,1].map(e=>{
  const w=new V3(.174,1.118,e*.296),p=new V3(-.111,1.054,e*.371),s=new V3(-.396,1.263,e*.227);
  const d=w.clone().sub(s).normalize(),axis=p.clone().sub(s);
  axis.addScaledVector(d,-axis.dot(d)).normalize();
  return {w,p,s,axis,fore:p.distanceTo(w),upper:p.distanceTo(s)}
 });
 function bone(m,p,a,b){
  q.setFromUnitVectors(v0.subVectors(a,p).normalize(),v1.subVectors(b,E).normalize());
  m.makeRotationFromQuaternion(q).setPosition(v0.copy(p).applyQuaternion(q).negate().add(E));
  m.premultiply(inv)
 }
 return ()=>{
  bSteer.updateMatrix();bHands.updateMatrix();
  grip.copy(bSteer.matrix).multiply(bSteer.children[0].matrix).multiply(bHands.matrix);
  inv.copy(grip).invert();
  for(let i=0;i<2;i++){
   const {w,p,s,axis,fore,upper}=rest[i];
   W.copy(w).applyMatrix4(grip);
   const turn=bk.steer;
   S.copy(s);S.x+=clamp(-bk.gx*.006,-.012,.036)-s.z*turn*.48;
   S.z+=turn*.048;S.y+=bk.sus*.7+bk.seat;
   line.subVectors(W,S);let d=Math.max(.04,line.length());line.multiplyScalar(1/d);
   // The shoulder starts to come forward before the elbow can lock.
   // Ease into full extension over the last 50 mm of reach.
   const e=d-(upper+fore-.008);
   if(e>-.025){
    const reach=e>.025?e:(e+.025)*(e+.025)*10;
    S.addScaledVector(line,reach);d-=reach
   }
   const t=(upper*upper-fore*fore+d*d)/(2*d),h=Math.sqrt(Math.max(0,upper*upper-t*t));
   pole.copy(axis).addScaledVector(line,-axis.dot(line)).normalize();
   // The elbow follows the grip round, taking some of the turn out
   // of the wrist. Keep the elbow below the shoulder even
   // when the straightest possible wrist would put it above the hand.
   v1.copy(p).applyMatrix4(grip).sub(S);
   v1.addScaledVector(line,-v1.dot(line));
   if(v1.lengthSq()>.001) pole.lerp(v1.normalize(),.52).normalize();
   E.copy(S).addScaledVector(line,t).addScaledVector(pole,h);
   bone(R[i*2],p,w,W);bone(R[i*2+1],p,s,S)
  }
 }
})();
const gloveM=plainM('glove',0xffffff,.8);
const sleeveM=plainM('sleeve',0xffffff,.9);
// bare forearm: warm skin, pores, a little hair lying towards the wrist, redder where it is thin
const skinM=plainM('skin',0xffffff,.55);
/* Keep shared corners. The round box starts life as a subdivided box and
   throws away the index to round it. Put back exactly that grid per face:
   even a small block with two bevels then needs 216 vertices, down from 900. */
const bikeBoxes=new Map();
function bikeIndexed(g){
 if(g.index)return g;
 const n=g.attributes.position.count;
 if(g instanceof RoundedBoxGeometry){
  const s=g.parameters.widthSegments;
  let grid=bikeBoxes.get(s);
  if(!grid){
   const b=new THREE.BoxGeometry(1,1,1,s,s,s),at=new Uint16Array(b.attributes.position.count);
   b.index.array.forEach((id,i)=>at[id]=i);
   bikeBoxes.set(s,grid={index:b.index,at})
  }
  const {index,at}=grid;
  if(index.count===n){
   for(const k in g.attributes){
    const src=g.attributes[k],dst=new THREE.BufferAttribute(new src.array.constructor(at.length*src.itemSize),src.itemSize,src.normalized);
    for(let i=0;i<at.length;i++)dst.copyAt(i,src,at[i]);
    g.setAttribute(k,dst)
   }
   return g.setIndex(index)
  }
 }
 const a=n>65535?new Uint32Array(n):new Uint16Array(n);
 for(let i=0;i<n;i++)a[i]=i;
 return g.setIndex(new THREE.BufferAttribute(a,1))
}
const bikeJoin=parts=>mergeGeometries(parts.map(bikeIndexed));
/* fittings that only the bike you ride carries */
const tubeZ=(P,r,s=20,c=8)=>new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map(p=>new V3(...p))),s,r,c);
/* closed skins through a row of rings, each the same number of points: tub, handlebar arms. A ring given twice makes an edge */
const skinG=L=>{const n=L[0].length,P=L.flat(2),I=[];for(let j=0;j<L.length-1;j++)for(let i=0;i<n;i++){const a=j*n+i,b=j*n+(i+1)%n;I.push(a,b,a+n,b,b+n,a+n)}let v=0;for(let k=0;k<I.length;k+=3){const[a,b,c]=[I[k]*3,I[k+1]*3,I[k+2]*3];v+=P[a]*(P[b+1]*P[c+2]-P[b+2]*P[c+1])+P[a+1]*(P[b+2]*P[c]-P[b]*P[c+2])+P[a+2]*(P[b]*P[c+1]-P[b+1]*P[c])}if(v<0)I.reverse();const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(P.length/3*2),2));g.setIndex(I);g.computeVertexNormals();return g};
// London fourth-generation hire bike. Scale the side photograph using the
// adjacent front tyre. The tub is about 390 mm long at the top with a 63 mm drop
// to its front lip. The underside sits about 150 mm above the tyre.
const tubG=near=>{
 const seg=near?7:3,at=(k,o,dy)=>{
  const x0=lerp(.462,.425,k)-o,x1=lerp(.730,.815,k)+o,z=lerp(.120,.175,k)+o,r=lerp(.045,.060,k)+o*.6,P=[];
  // The photograph from the front shows a very flat back against
  // the bars and one long curve across the nose. Keep the flat floor
  // that the bottle rolls on. The inside and outside share the profile.
  for(let a=0;a<4;a++){
   const front=a===0||a===3;
   const w=r+(near?k*(front?.046:-.016):0),d=r+(near?k*(front?.076:-.016):0);
   const cx=front?x1-w:x0+w,cz=a<2?z-d:d-z;
   for(let i=0;i<=seg;i++){
    const q=(a+i/seg)*Math.PI/2,x=cx+Math.cos(q)*w;
    P.push([x,lerp(.809,1.084-.161*(x-.425),k)+dy,cz+Math.sin(q)*d])
   }
  }
  return P
 },dot=y=>Array((seg+1)*4).fill([.596,y,0]);
 if(!near)return skinG([dot(.809),at(0,-.008,.002),at(.06,0,0),at(1,0,-.021),at(1,.005,-.019),at(1,.005,.001),at(1,-.004,.001),at(1,-.004,-.007),at(.02,-.004,.002),at(0,-.014,.004),dot(.813)]);
 return skinG([dot(.809),at(0,-.012,0),at(0,-.003,.003),at(.05,0,0),at(.5,0,0),
  at(1,0,-.024),at(1,0,-.024),at(1,.0025,-.022),at(1,.0025,-.002),at(1,.001,.0005),
  at(1,-.002,.0005),at(1,-.0040,-.001),at(1,-.0040,-.012),at(.5,-.0040,0),at(.07,-.0045,.002),at(.02,-.014,.002),at(0,-.022,.004),dot(.813)])
};
// The steering yoke fans out at the shoulders and curls back into
// the inboard ends of the clamps. Each row is a section in mm, from
// the outside of the casting to the inside, then centre and half-width.
const castSection=[[1,0],[.955,.64],[.82,.91],[.5,1],[.18,.91],[.045,.64],
 [0,0],[.045,-.64],[.18,-.91],[.5,-1],[.82,-.91],[.955,-.64]];
const castArm=s=>skinG([
 [423,921,364,915,76,14],[417,957,361,951,84,17],[418,996,363,995,97,20],
 [425,1035,367,1029,111,22],[429,1054,368,1042,123,26],
 [426,1066,367,1048,131,32],[418,1074,364,1051,136,36],
 [405,1079,358,1055,139,38],[384,1087,351,1060,141,37],
 [368,1097,342,1068,142,34],[355,1110,334,1078,143,31],
 [343,1123,327,1088,144,28],[331,1132,320,1096,145,24],
 [318,1136,313,1102,146,21],[309,1136,307,1105,147,18],
 [301,1133,302,1107,148,15],[296,1129,299,1110,149,12],
 [294,1125,297,1113,149,8],[294,1119,294,1119,149,0]
].map(([x,y,u,v,z,r])=>castSection.map(([t,h])=>
 [lerp(u,x,t)*.001,lerp(v,y,t)*.001,s*(z+r*h)*.001]
)));
const armG=(s,near)=>{
 if(near)return castArm(s);
 const P=[[.392,.918,.078,.030,.013],[.381,.985,.083,.029,.013],[.369,1.050,.091,.026,.014],[.354,1.100,.110,.0205,.0145],[.334,1.1205,.148,.0160,.0150],[.317,1.1185,.190,.0140,.0140],[.311,1.116,.226,.0130,.0130]],path=new THREE.CatmullRomCurve3(P.map(p=>new V3(p[0],p[1],p[2]))),L=[],n=10,N=8;
 for(let j=0;j<=n;j++){const t=j/n,q=t*(P.length-1),i=Math.min(P.length-2,q|0),f=q-i,e=f*f*(3-2*f),a=lerp(P[i][3],P[i+1][3],e),b=lerp(P[i][4],P[i+1][4],e),C_=path.getPoint(t),T_=path.getTangent(t),U_=new V3(1,0,0).addScaledVector(T_,-T_.x).normalize(),V_=T_.clone().cross(U_),r=[];for(let k=0;k<N;k++){const w=k/N*6.283185,x=Math.sign(Math.cos(w))*Math.abs(Math.cos(w))**.8*a,y=Math.sign(Math.sin(w))*Math.abs(Math.sin(w))**.8*b;r.push([C_.x+U_.x*x+V_.x*y,C_.y+U_.y*x+V_.y*y,(C_.z+U_.z*x+V_.z*y)*s])}L.push(r)}return skinG(L)};
// the box between the arms lies back towards the rider: DASH is the middle of its face, DTL how far it leans
const DASH=[.338,1.072],DTL=.95,onDash=(g,n,u,z)=>g.rotateZ(-DTL).translate(DASH[0]-Math.cos(DTL)*n+Math.sin(DTL)*u,DASH[1]+Math.sin(DTL)*n+Math.cos(DTL)*u,z);
// The silver bell shell on London bikes is about 1.65 times
// the diameter of the grip. Print the pictogram on its curved face.
const bellR=.0315,bellZ=.1905;
const bellMark=()=>{
 const g=logoG(.016,'bell',5),{position:p,normal:n}=g.attributes;
 for(let i=0;i<p.count;i++){
  const a=.87+p.getY(i)/bellR,c=Math.cos(a),s=Math.sin(a),r=bellR+.00018;
  p.setXYZ(i,.311-r*c,1.116+r*s,p.getX(i)-bellZ);
  n.setXYZ(i,-c,s,0)
 }
 return g
};
const bikeDetail=()=>{
 const O={dark:[],alloy:[],grip:[]},cyl=(r0,r1,h,x,y,z,ax='y',s=16)=>{const g=new THREE.CylinderGeometry(r0,r1,h,s);if(ax==='z')g.rotateX(Math.PI/2);if(ax==='x')g.rotateZ(Math.PI/2);return g.translate(x,y,z)},rb=(w,h,d,r,k=1)=>new RoundedBoxGeometry(w,h,d,k,r);
 for(const s of[-1,1]){
  const turn=(profile,n=26)=>new THREE.LatheGeometry(profile.map(p=>new THREE.Vector2(...p)),n);
  const fit=g=>g.rotateX(s*Math.PI/2).translate(.311,1.116,0);
  // The main grip is smooth. It bells out to a rolled end with a
  // recessed plug. 26 around keeps the 19 mm contact round and the
  // mesh large enough for the coarser shadow in 20h_kept_shadow.js.
  O.grip.push(fit(turn([[0,.219],[.0175,.219],[.019,.223],[.0193,.229],
   [.0191,.250],[.0191,.317],[.0188,.332],[.019,.337],[.021,.348],
   [.021,.352],[.019,.354],[.016,.354],[.015,.353],[.006,.353],
   [.004,.351],[0,.351]])));
  // The outer lip runs into the rubber. Its back face is buried.
  O.alloy.push(fit(turn([[.019,bellZ-.009],[.028,bellZ-.009],
   [bellR,bellZ-.007],[bellR,bellZ+.007],[.0296,bellZ+.009]],24)));
  // A fluted thumb ring, tapering away from the rolled edge of the
  // bell. Three samples to a rib, with the shoulders in the same mesh.
  const flute=[[.021,.199],[.030,.199],[.030,.202],[.0255,.204],
   [.020,.218],[.019,.220],[.017,.220]];
  const ring=turn(flute,54),p=ring.attributes.position;
  for(let i=3;i<p.count;i+=3*flute.length)for(let j=i;j<=i+1;j++){
   p.setX(j,p.getX(j)*1.093);p.setZ(j,p.getZ(j)*1.093)
  }
  ring.computeVertexNormals();
  O.dark.push(fit(ring));
  // Split clamp, brake housing, pivot and the socket in the clamp bolt.
  O.dark.push(cyl(.0215,.0215,.024,.311,1.116,s*.170,'z',20),
   rb(.052,.023,.028,.007).rotateZ(-.36).translate(.334,1.108,s*.174),
   cyl(.0044,.0050,.014,.353,1.104,s*.1655,'z',10),
   cyl(.0020,.0020,.001,.311,1.139,s*.170,'y',6));
  O.alloy.push(cyl(.004,.004,.023,.345,1.101,s*.187,'y',6),
   cyl(.0043,.0043,.003,.311,1.1375,s*.170,'y',8));
  O.dark.push(tubeZ([[.353,1.104,s*.159],[.371,1.092,s*.145],[.384,1.067,s*.128]],.0026,6,6))
 }
 // the dark box: face with a seam round it, body, and the neck it stands on
 O.dark.push(onDash(rb(.070,.104,.128,.009,2),-.035,0,0),onDash(rb(.004,.086,.052,.0018),.0008,0,.030),new RoundedBoxGeometry(.066,.115,.112,1,.008).rotateZ(.21).translate(.392,.972,0));
 for(const[u,z]of[[-.042,-.054],[.042,-.054],[-.042,.0585],[.042,.0585]]){
  O.alloy.push(onDash(cyl(.0025,.0025,.0012,0,0,0,'x',9),.0005,u,z));
  O.dark.push(onDash(cyl(.0011,.0011,.0003,0,0,0,'x',6),.0011,u,z))
 }
 // The hinge runs from the alloy boss into the back of the phone plate.
 // Give the four soft hooks rounded tips and close the open tube ends.
 O.alloy.push(onDash(rb(.022,.018,.024,.003),.010,.040,-.022),
  cyl(.004,.004,.020,.367,1.114,-.022,'z',6));
 O.dark.push(rb(.012,.040,.016,.004).rotateZ(-.20).translate(.3695,1.124,-.022));
 const q=[rb(.006,.063,.047,.0026)],pad=new THREE.SphereGeometry(.0042,7,4);
 for(const a of[-1,1])for(const b of[-1,1]){
  const end=[-.017,a*.033,b*.036];
  q.push(tubeZ([[0,a*.024,b*.018],[-.001,a*.033,b*.030],[-.006,a*.037,b*.037],[-.013,a*.036,b*.038],end],.0032,8,7),
   pad.clone().translate(...end))
 }
 for(const b of[-1,1])q.push(tubeZ([[-.001,-.031,b*.027],[-.002,0,b*.031],[-.001,.031,b*.027]],.0022,7,5));
 for(const g of q)O.dark.push(g.rotateZ(-.80).translate(.366,1.142,-.022));
 // the brake blades are separate, so that they can move: short, for two fingers, with the end curled away
 const pts=[[0,0,0],[.011,-.004,.018],[.0245,-.010,.044],[.030,-.013,.090],[.0325,-.0132,.108],[.0385,-.0135,.121]],lev=bikeJoin([new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new V3(...p))),17,.0056,8).scale(1,.8,1),new THREE.SphereGeometry(.0060,8,6).translate(.0385,-.0108,.121)]);
 return{O,lev}};
// a bottle rolling about in the basket: brushed steel with a black cap
const bottleG=()=>new THREE.LatheGeometry([[0,0],[.031,0],[.034,.004],[.034,.165],[.031,.180],[.022,.192],[.022,.196]].map(p=>new THREE.Vector2(...p)),32),capG=()=>new THREE.LatheGeometry([[.021,.196],[.0245,.197],[.0245,.223],[.022,.226],[0,.226]].map(p=>new THREE.Vector2(...p)),28);
// Enamel on aluminium, moulded green polymer and the grey removable battery.
// Spatial noise stays on the part as it turns. The small marks fade out when
// their spacing is below the pixel footprint.
const bodyM=(c,k)=>{
 const m=new THREE.MeshPhysicalMaterial({color:c,roughness:.44,metalness:.05,clearcoat:.51,clearcoatRoughness:.23});
 m.userData.k='bikepaint';
 const head='varying vec3 vL,vBikeN;\n';
 const noise=LMG.slice(LMG.indexOf('float h21'),LMG.indexOf('float vn('))+VNOWN;
 return patch(m,head,'vL=position;vBikeN=normal;',head+'uniform float uWet;\n'+noise,{
  color_fragment:`#include <color_fragment>
float bikeHeight=0.,bikeRough=.4,tub=0.;
{
 vec3 p=vL;
 float px=max(length(dFdx(p)),length(dFdy(p)));
 float fine=1.-smoothstep(.00075,.0045,px),road=1.-smoothstep(.27,.68,p.y);
 vec2 q=vec2(p.z-.81*p.x,p.y+.24*p.x-.09*p.z);
 float grime=vn(q*29.),grit=vn(q*321.);
 float spatter=smoothstep(.60,.84,grit*.58+vn(q*101.)*.42+.1*road)*fine;
 float edge=1.-smoothstep(.004,.023,abs(p.y+.161*(p.x-.425)-1.084));
 float rub=smoothstep(.62,.88,vn(q*vec2(53.,354.))*.58+grit*.42)*fine;
 float wet=clamp(uWet,0.,1.);
 if(diffuseColor.g>diffuseColor.r*1.7){
  // Occlusion inside the tub increases towards its base. A little air
  // remains between the nested mouldings along the hem.
  float inner=smoothstep(0.,.045,dot(vec2(.61,0.)-p.xz,vBikeN.xz)+.14*vBikeN.y);
  float basket=step(.421,p.x)*step(.806,p.y);
  float depth=1.-smoothstep(.806,1.060,p.y);
  diffuseColor.rgb*=1.-basket*inner*depth*(.43+.19*depth);
  float hem=p.y+.161*(p.x-.425)-1.061;
  diffuseColor.rgb*=1.-.34*basket*(1.-smoothstep(.0006,.003+px,abs(hem)));
  diffuseColor.rgb*=1.-.09*depth*grime;
  // Tyre spray and dark transfer where locks, bags and other bars rub.
  float worn=(.12+.59*road+.48*edge+.31*depth*basket)*rub;
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.022,.024,.019),worn);
  bikeRough=.49+grit*.09-.19*edge;
  ${Q.has('plainride')?'':`if(basket>.5){
   // Daylight passes through the thin top of the moulding, less
   // through its double wall. A bag polishes a few stretches of the
   // rim and leaves short scuffs, most often at the front corners.
   tub=1.;
   float along=p.z-.83*p.x,lip=p.y+.161*(p.x-.425)-1.084;
   float rim=smoothstep(-.019,-.001,lip);
   float press=vn(vec2(along*24.,lip*117.+.5*grime));
   float light=rim*(.76+.24*press)+inner*.35*smoothstep(-.18,-.01,lip);
   diffuseColor.rgb*=vec3(1.10,1.07,1.04);
   diffuseColor.rgb+=vec3(.021,.068,.009)*light;
   float rubbed=smoothstep(.36,.77,press)*rim;
   float scratch=smoothstep(.62,.87,vn(vec2(along*12.,(lip+along*.13)*330.)))*fine;
   float scar=(.29+.61*rim)*scratch*(.47+press*.52);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.060,.115,.023),scar);
   diffuseColor.rgb+=vec3(.060,.123,.033)*rubbed;
   bikeRough=.60+grit*.054-.24*rubbed+.08*scar;
  }else if(p.y>1.035){
   // Other bars glance off the outside shoulders. Marks follow the
   // casting. A few deeper chips reveal aluminium under the enamel.
   float shoulder=smoothstep(.126,.168,abs(p.z))*smoothstep(1.047,1.092,p.y);
   float chip=(.74*grime+.26*grit)*shoulder;
   float mark=smoothstep(.50,.67,chip)*fine;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.056,.067,.063),mark);
   diffuseColor.rgb+=vec3(.37,.39,.40)*smoothstep(.65,.78,chip)*fine;
   bikeRough+=.17*mark;
  }`}
 }else{
  vec2 d=p.xy-vec2(.141,.569);
  float h=dot(vec2(-.8575,.5145),d),a=dot(vec2(.5145,.8575),d);
  if(h>.015&&h<.106&&abs(a)<.196&&p.x>-.045){
   diffuseColor.rgb=vec3(.41,.433,.46)*(.87+.13*grime);
   bikeRough=.54;
  }
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.082,.086,.091),rub*(.11+.43*road));
 }
 float mud=clamp(road*(.10+.34*grime)+spatter*(.49*road+.045),0.,.86);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.070,.056,.042),mud);
 bikeRough+=.24*mud-.20*wet;
 diffuseColor.rgb*=1.-wet*(.068+.09*mud);
 bikeHeight=(.000052*grit+.00014*spatter-.000043*rub)*fine;
 if(wet>.03&&fine>0.){
  // Rain beads cling to the finish. On a vertical wall their tracks lengthen.
  vec2 cell=q*vec2(170.,115.+50.*abs(vBikeN.y));
  vec2 g=floor(cell);float z=h21(g);
  vec2 u=fract(cell)-.24-.49*vec2(h21(g+11.),h21(g-17.));
  float bead=max(0.,1.-dot(u,u)*(20.+45.*z))*smoothstep(.63,.98,z)*wet*fine;
  bikeHeight+=bead*bead*.00062;
  bikeRough-=.16*bead;
 }
}`,
  roughnessmap_fragment:'float roughnessFactor=clamp(bikeRough,.12,.90);',
  normal_fragment_maps:`#include <normal_fragment_maps>
{
 vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition),a=cross(dy,normal),b=cross(normal,dx);
 float det=dot(dx,a);
 normal=normalize(max(1.e-12,abs(det))*normal-sign(det)*(dFdx(bikeHeight)*a+dFdy(bikeHeight)*b));
}`,
  clearcoat_normal_fragment_maps:'clearcoatNormal=normal;',
  lights_physical_fragment:`#include <lights_physical_fragment>
material.clearcoatF90=.34;material.specularF90=.59;
// Satin moulded polymer is much duller than the enamelled frame.
material.clearcoat=.38+.51*uWet-tub*.24*(1.-uWet);
material.clearcoatRoughness=max(.09,.55*bikeRough);`
 })
};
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

// One sheet for the rounded lettering, reflectors, the bicycle's service
// number and the little symbols at hand. All distances below are in texels.
const bikeLabels={0:[0,0,512,192],1:[0,192,512,192],serial:[0,384,260,66],
 fruit:[384,384,128,128],bell:[260,384,124,124],service:[0,512,256,256],mount:[256,512,256,256]};
const logoG=(w,key=0,rows=1)=>{
 const [x,y,a,b]=bikeLabels[key],g=new THREE.PlaneGeometry(w,w*b/a,1,rows),u=g.attributes.uv;
 for(let i=0;i<u.count;i++)u.setXY(i,(x+u.getX(i)*a)/512,1-(y+b-u.getY(i)*b)/768);
 return g
},logoM=()=>{
 const[c,g]=canv(512,768);
 g.lineCap=g.lineJoin='round';
 g.textAlign='center';g.textBaseline='middle';
 for(const [y,ink]of[[0,'#25b137'],[192,'#f4f6f4']]){
  g.save();g.translate(0,y);g.strokeStyle=g.fillStyle=ink;g.lineWidth=29;
  g.beginPath();g.moveTo(39,32);g.lineTo(39,121);g.quadraticCurveTo(39,158,80,158);g.lineTo(99,158);
  g.moveTo(140,76);g.lineTo(140,158);
  g.moveTo(186,158);g.lineTo(186,103);g.bezierCurveTo(186,52,269,52,269,103);g.lineTo(269,158);
  g.moveTo(269,103);g.bezierCurveTo(269,52,352,52,352,103);g.lineTo(352,158);
  g.moveTo(397,114);g.lineTo(480,114);
  g.bezierCurveTo(480,53,390,53,390,114);g.quadraticCurveTo(390,158,442,158);g.lineTo(460,158);g.stroke();
  g.beginPath();g.arc(140,30,17,0,7);g.fill();g.restore()
 }
 g.fillStyle='#e0e1da';g.fillRect(4,388,252,58);
 g.fillStyle='#191e20';g.font='bold 16px monospace';g.fillText('GB  ·  WP0482',130,434);
 for(let i=0;i<76;i++)if(i*359%35<17)g.fillRect(16+i*3,394,2,28);
 g.save();g.translate(448,448);g.fillStyle='#f4f7ef';g.beginPath();g.arc(0,0,56,0,7);g.fill();
 g.fillStyle='#38a531';
 for(let i=0;i<6;i++){g.rotate(Math.PI/3);g.beginPath();g.arc(0,0,47,.083,.965);g.arc(0,0,11,.84,.22,true);g.fill()}
 g.restore();g.save();g.translate(322,446);g.strokeStyle='#21262c';g.lineWidth=11;
 g.beginPath();g.moveTo(-31,22);g.bezierCurveTo(-17,11,-31,-24,0,-24);g.bezierCurveTo(31,-24,17,11,31,22);g.closePath();g.moveTo(0,-31);g.lineTo(0,-24);g.moveTo(-6,31);g.lineTo(6,31);
 for(const e of[-1,1]){g.moveTo(e*34,-21);g.lineTo(e*42,-28);g.moveTo(e*37,-6);g.lineTo(e*48,-7)}
 g.stroke();g.restore();
 // Etched lettering on the black controller, seen between the gloves.
 g.save();g.translate(0,512);g.fillStyle='#303437';g.beginPath();g.roundRect(4,4,248,248,16);g.fill();
 g.strokeStyle='#626668';g.lineWidth=2;g.stroke();g.fillStyle='#d9ded8';g.font='bold 42px Arial';g.fillText('WP 0482',128,174);
 g.font='bold 17px Arial';g.fillStyle='#acb9bb';g.fillText('ELECTRIC   ·   GB',128,217);
 g.fillStyle='#6cda62';g.beginPath();g.moveTo(136,33);g.lineTo(96,92);g.lineTo(127,92);g.lineTo(116,133);g.lineTo(166,74);g.lineTo(133,74);g.fill();
 // A rubber backing under the engraving lets the filtered lettering
 // blend into the plate instead of breaking into dots at riding distance.
 g.translate(256,0);g.fillStyle='#1d2023';
 g.beginPath();g.roundRect(2,2,252,252,30);g.fill();
 g.strokeStyle='#a4aba9';g.lineWidth=16;g.beginPath();g.roundRect(76,36,104,184,17);
 g.moveTo(114,193);g.lineTo(142,193);g.stroke();
 for(const e of[-1,1]){g.beginPath();g.moveTo(128+e*90,103);g.lineTo(128+e*109,128);g.lineTo(128+e*90,153);g.stroke()}
 g.restore();
 return M(0xffffff,.58,0,{map:tex(c),alphaTest:.40,polygonOffset:true,polygonOffsetFactor:-2})
};
