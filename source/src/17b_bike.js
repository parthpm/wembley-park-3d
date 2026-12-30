await SLO.file('data/rider.js');
/* ---------- the hire bike: step-through e-bike, rider, gloves, live display ---------- */
tick('Wheeling out the bikes…');
// bike frame: x forward, y up, z right; wheels .33 m, wheelbase 1.15 m
const bk={on:false,x:0,n:0,y:0,a:0,v:0,steer:0,lean:0,pitch:0,crank:0,air:0,vy:0,wh:0,wheel:0,look:0,lookP:0,view:0,bump:0,shk:0,brush:-9,sd:-1,lm:0,lt:-9,odo:0};
const BIKE=(()=>{
 // spokes too quick for the eye: a veil, thick by the hub where they stand close and thin at the rim, with the last of the single spokes in it
 const sheenT=()=>{const[c,g]=canv(512,512);g.translate(256,256);const q=g.createRadialGradient(0,0,50,0,0,256);for(const[o,a]of[[0,.62],[.12,.46],[.35,.31],[.7,.21],[1,.17]])q.addColorStop(o,`rgba(255,255,255,${a})`);g.fillStyle=q;g.beginPath();g.arc(0,0,256,0,7);g.fill();g.lineCap='round';for(const[w,a]of[[13,.09],[7,.13],[3,.20]]){g.lineWidth=w;g.strokeStyle=`rgba(255,255,255,${a})`;for(let i=0;i<32;i++){const t=i/32*6.2832,k=i%4<2?.45:-.45;g.beginPath();g.moveTo(Math.cos(t+k*2.6)*44,Math.sin(t+k*2.6)*44);g.lineTo(Math.cos(t)*254,Math.sin(t)*254);g.stroke()}}return tex(c)};
 const pv=(...a)=>new V3(...a),tb=(P,r,s=24,c=10)=>new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map(p=>pv(...p))),s,r,c),bx=(w,h,d,x,y,z)=>new THREE.BoxGeometry(w,h,d).translate(x,y,z),cy=(r0,r1,h,x,y,z,ax='y',s=18)=>{const g=new THREE.CylinderGeometry(r0,r1,h,s);if(ax==='z')g.rotateX(Math.PI/2);if(ax==='x')g.rotateZ(Math.PI/2);return g.translate(x,y,z)},limb=(a,b,r0,r1,s=10)=>{const A=pv(...a),B=pv(...b),d=B.clone().sub(A),L=d.length(),g=new THREE.CapsuleGeometry(1,1,4,s),p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),t=y>0,r=t?r1:r0;p.setXYZ(i,p.getX(i)*r,t?L/2+(y-.5)*r:-L/2+(y+.5)*r,p.getZ(i)*r)}g.computeVertexNormals();g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(pv(0,1,0),d.normalize()));return g.translate((A.x+B.x)/2,(A.y+B.y)/2,(A.z+B.z)/2)};
 // The rear cover, grip rubber, seat and pedal bodies share one small
 // repeating grain. Their own UVs keep it attached as they turn.
 const grain=(()=>{
  const N=128,p=new Uint8Array(N*N*4);
  let state=71927;
  const rand=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296};
  for(let k=0;k<p.length;k+=4){
   const tone=165+45*(rand()+rand());
   p[k]=p[k+1]=p[k+2]=tone;p[k+3]=255
  }
  const t=new THREE.DataTexture(p,N,N);
  t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;
  t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;
  t.needsUpdate=true;return t
 })();
 const mt={paint:bodyM(0xdfe3e2,'paint'),spoke:M(0x383b3f,.35,.64,{opacity:1}),lens:M(0xe1e6e7,.31,.19,{emissive:0x151618}),blur:M(0x37393b,.46,.26,{map:sheenT(),transparent:true,opacity:1,depthWrite:false,side:2}),steelB:M(0x8f9699,.30,.9),teal:bodyM(0x12a724,'teal'),logo:logoM(),dark:M(0x1b1d20,.61,.03,{map:grain}),rub:tyreM(),alloy:M(0xb4b8ba,.26,.95),grip:M(0x2d3032,.78,0,{map:grain}),amber:M(0xff8a1e,.35,0,{emissive:0x5a2400}),lampF:M(0xffffff,.2,0,{emissive:0xfff2d8,emissiveIntensity:2}),lampR:M(0xd01010,.3,0,{emissive:0xff1408,emissiveIntensity:1.2})};
 // A sealed drum. Spokes leave alternate sides of the hub and cross their
 // neighbours on the way out. The nipple ends in the channel of the rim.
 const wheel=(front,split)=>{
  const n=split?56:32,flange=front?.052:.071,width=front?.039:.046;
  const turn=(profile,steps)=>new THREE.LatheGeometry(profile.map(p=>new THREE.Vector2(...p)),steps).rotateX(Math.PI/2);
  const rim=split?[[.274,-.009],[.279,-.013],[.29,-.013],[.291,-.010],[.291,.010],[.29,.013],[.279,.013],[.274,.009],[.274,-.009]]:
                  [[.274,-.011],[.29,-.012],[.29,.012],[.274,.011],[.274,-.011]];
  const hub=front?[[0,-.052],[.034,-.052],[.052,-.048],[.056,-.043],[.057,-.036],[.050,-.033],[.050,.032],[.058,.035],[.058,.039],[.054,.043],[.037,.05],[0,.05]]:
                  [[0,-.054],[.054,-.054],[.078,-.050],[.081,-.045],[.077,-.040],[.071,-.038],[.071,.038],[.078,.043],[.079,.049],[.042,.052],[0,.052]];
  const o={rub:[new THREE.TorusGeometry(.306,.024,split?14:8,n)],spoke:[],dark:[turn(hub,split?24:16),turn(rim,n)],alloy:[cy(.008,.008,front?.137:.178,0,0,0,'z',10)],lens:[]};
  if(!front)o.alloy.push(cy(.043,.043,.008,0,0,.062,'z',16));
  const spokes=split?o.spoke:o.dark;
  // A three-sided tube is enough even from the saddle. Both joints are
  // inside other parts, so the hidden ends need no caps.
  const a=new V3(),b=new V3(),norm=new V3(),q=new THREE.Quaternion(),y=new V3(0,1,0);
  const spoke=new THREE.CylinderGeometry(.00124,.00124,1,3,1,true);
  for(let i=0;i<32;i++){
   const phi=i*Math.PI/16,eta=phi+(i%4<2?1:-1)*3*Math.PI/8;
   a.set(flange*Math.cos(eta),flange*Math.sin(eta),i&1?width:-width);
   b.set(.277*Math.cos(phi),.277*Math.sin(phi),0);
   norm.subVectors(b,a);const l=norm.length();q.setFromUnitVectors(y,norm.multiplyScalar(1/l));b.lerp(a,.5);
   spokes.push(spoke.clone().scale(1,l,1).applyQuaternion(q).translate(b.x,b.y,b.z))
  }
  if(split){
   // Schrader valve opposite the reflector, plated washers on both flanges.
   o.dark.push(cy(.003,.004,.023,0,-.263,0,'y',6));
   for(const s of[-1,1])o.alloy.push(cy(.015,.015,.002,0,0,s*.054,'z',12))
  }
  o.lens.push((split?new RoundedBoxGeometry(.098,.028,.009,1,.004):new THREE.BoxGeometry(.098,.028,.009)).translate(0,.218,0));
  return o
 };
 // chain round ring and sprocket, and the guard over its upper run and round the front of the ring
 const chain=()=>{const L=[],Z=.062,A=[.02,.30,.082],E=[-.55,.33,.042],arc=(o,r,a,b,n)=>{for(let i=0;i<=n;i++){const t=lerp(a,b,i/n);L.push([o[0]+Math.cos(t)*r,o[1]+Math.sin(t)*r])}};arc(A,A[2],-1.50,1.64,18);arc(E,E[2],1.64,4.76,10);const P=[],I=[];/* a flat band, 5 mm high and 8 wide */L.forEach(([x,y],i)=>{const a=L[(i+L.length-1)%L.length],b=L[(i+1)%L.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),u=(b[1]-a[1])/l*.0032,w=-(b[0]-a[0])/l*.0032;for(const[k,z]of[[1,-.004],[1,.004],[-1,.004],[-1,-.004]])P.push(x+u*k,y+w*k,Z+z)});const n=L.length;for(let i=0;i<n;i++)for(let k=0;k<4;k++){const a=i*4+k,b=i*4+(k+1)%4,c=(i+1)%n*4+k,d=(i+1)%n*4+(k+1)%4;I.push(a,c,b,b,c,d)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(P.length/3*2),2));g.setIndex(I);const f=g.toNonIndexed();f.computeVertexNormals();
  const s=new THREE.Shape();s.absarc(.02,.30,.101,-.75,1.62,false);s.lineTo(-.40,.397);s.absarc(-.47,.374,.022,1.4,4.5,false);s.lineTo(-.06,.361);s.absarc(.02,.30,.060,2.2,-.75,true);const e=new THREE.ExtrudeGeometry(s,{depth:.011,bevelEnabled:true,bevelThickness:.003,bevelSize:.003,bevelSegments:1,curveSegments:10});return[f,e.translate(0,0,.0565)]};
 const RH=[-.55,.33,0],FH=[.60,.33,0];
 // frame: a deep white beam from head to pedals and flat bars back to the axle; the back wheel runs in a dark cover
 const plate=(L,d,b)=>{const s=new THREE.Shape(),n=L.length;for(let i=0;i<n;i++){const p=L[(i+n-1)%n],q=L[i],r=L[(i+1)%n],k=q[2]||.03,u=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[a[0]+(b[0]-a[0])/l*k,a[1]+(b[1]-a[1])/l*k]},A=u(q,p),B=u(q,r);i?s.lineTo(...A):s.moveTo(...A);s.quadraticCurveTo(q[0],q[1],...B)}s.closePath();return new THREE.ExtrudeGeometry(s,{depth:d-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:2,curveSegments:3}).translate(0,0,-d/2+b)},LA=Math.atan2(.60,.36);
 // Section and fittings from London hire bikes, especially the side and
 // front views in Lime bicycles in London 23 and Tottenham 01/05 on Commons.
 const sides=[-1,1],softBox=(w,h,d,r,x,y,z,k=1)=>new RoundedBoxGeometry(w,h,d,k,r).translate(x,y,z);
 const saddle=skinG([
  [-.446,.957,0,0],[-.443,.956,.042,.015],[-.429,.954,.080,.024],
  [-.390,.950,.093,.031],[-.347,.945,.086,.028],[-.315,.941,.061,.024],
  [-.284,.941,.040,.020],[-.235,.946,.030,.018],[-.185,.948,.026,.016],
  [-.169,.948,.019,.010],[-.164,.948,0,0]
 ].map(([x,y,w,h])=>Array.from({length:16},(_,i)=>{
  const a=i*Math.PI/8,c=Math.cos(a),t=Math.sin(a);
  const groove=Math.max(0,t)**12*w*.095;
  return [x,y+Math.sign(t)*Math.abs(t)**.75*h-groove,w*c]
 })));
 const stand=bikeJoin(sides.flatMap(e=>[
  tb([[-.106,.282,e*.037],[-.122,.253,e*.066],[-.165,.100,e*.108],[-.191,.004,e*.135]],.0105,4,7),
  cy(.017,.019,.008,-.191,.004,e*.135,'y',8)
 ]));
 const shell=plate([[-.129,.386,.020],[-.171,.611,.03],[-.257,.621,.025],
  [-.401,.737,.045],[-.718,.739,.048],[-.823,.716,.025],[-.914,.52,.061],
  [-.703,.399,.025],[-.660,.379,.024],[-.615,.393,.021],[-.385,.386,.018]],.150,.021);
 // The wide panel sits ON the stays. Both stays rise slightly to the axle.
 const stays=sides.map(e=>plate([[-.042,.277,.024],[-.052,.357,.024],[-.165,.390,.025],
  [-.586,.415,.013],[-.597,.304,.035],[-.528,.296,.025],[-.445,.331,.021]],.039,.009).translate(0,0,e*.074));
 const cells=(g,d,h,z)=>g.translate(d,h,z).rotateZ(LA).translate(.141,.569,0);
 const frame={
  paint:[plate([[.344,.895,.012],[.454,.895,.012],[.484,.742,.027],[.135,.262,.07],
    [-.115,.262,.05],[-.115,.380,.05],[.025,.392,.08],[.255,.745,.10]],.088,.012),
   tb([[-.093,.34,0],[-.155,.60,0],[-.205,.80,0]],.030,6,12),...stays,
   cells(new RoundedBoxGeometry(.291,.074,.096,2,.014),0,.056,0),
   // Rounded pull handle on the exchangeable battery.
   cells(tubeZ([[.128,.047,-.032],[.167,.047,-.032],[.181,.047,-.024],[.182,.047,.024],[.167,.047,.032],[.128,.047,.032]],.0105,14,8),0,0,0)
  ],
  logo:[logoG(.331).rotateZ(LA).translate(.231,.564,.0447),logoG(.331).rotateY(Math.PI).rotateZ(LA).translate(.231,.564,-.0447),
   logoG(.143,1).translate(-.710,.568,.0756),logoG(.143,1).rotateY(Math.PI).translate(-.710,.568,-.0756),
   ...sides.map(e=>logoG(.052,'serial').rotateY(e>0?0:Math.PI).translate(-.496,.381,e*.0938))],
  // The rack copy has its stand down. The player's copy pivots the same piece.
  alloy:[bikeJoin([
   tb([[-.195,.752,0],[-.236,.910,0]],.020,1,14),
   cy(.024,.024,.063,-.240,.911,0,'z',12),cy(.0115,.0115,.078,-.240,.911,0,'z',10),
   cy(.032,.032,.016,0,0,0,'y',16).rotateZ(.246).translate(-.204,.788,0),
   ...sides.flatMap(e=>[
    cy(.014,.014,.014,-.55,.33,e*.096,'z',6),
    cy(.005,.005,.0018,-.193,.429,e*.0756,'z',8),
    cy(.005,.005,.0018,-.571,.401,e*.095,'z',8)
   ])
  ]),stand],
  // The first three pieces make the saddle and rails of passing bikes too.
  dark:[saddle,...sides.map(e=>tb([[-.380,.930,e*.052],[-.333,.900,e*.033],[-.246,.902,e*.018],[-.196,.940,e*.015]],.005,7,5)),
   cy(.056,.056,.10,.02,.30,0,'z',20),...chain(),shell,
   softBox(.035,.031,.044,.006,-.117,.28,0),
   cells(new RoundedBoxGeometry(.353,.039,.101,1,.013),0,.004,0),
   softBox(.018,.028,.017,.003,-.212,.779,.027),
   plate([[.341,.893,.01],[.449,.893,.01],[.441,.918,.008],[.334,.918,.008]],.109,.006),
   // The black cover where the removable pack plugs into the head.
   softBox(.045,.200,.106,.007,0,0,0).rotateZ(.288).translate(.362,.799,0),
   softBox(.073,.045,.086,.010,-.805,.712,0)
  ],
  lampR:[softBox(.023,.028,.068,.006,-.839,.714,0)]
 };
 // A steel blade flattened across the bike, welded into the steering head.
 // The crown clears the top of a 660 mm tyre even at full lock.
 const blade=e=>skinG([
  [.60,.313,.001,.001,.057],[.60,.316,.011,.006,.057],
  [.60,.327,.015,.008,.057],[.595,.349,.013,.007,.057],
  [.551,.466,.018,.009,.058],[.478,.667,.024,.011,.060],
  [.455,.735,.029,.013,.060],[.417,.856,.033,.014,.060],
  [.398,.904,.028,.015,.060],[.398,.914,.001,.001,.060]
 ].map(([x,y,w,d,z])=>Array.from({length:10},(_,i)=>{
  const a=i*Math.PI/5,c=Math.cos(a),t=Math.sin(a);
  return [x+w*Math.sign(c)*Math.abs(c)**.56,y,e*z+d*Math.sign(t)*Math.abs(t)**.56]
 })));
 const DT=bikeDetail(),steerF=P_=>{
  const O={teal:[tubG(P_),armG(1,P_),armG(-1,P_),
    new RoundedBoxGeometry(.083,.028,.186,1,.008).rotateZ(.28).translate(.393,.922,0),
    new RoundedBoxGeometry(.085,.195,.114,1,.013).rotateZ(.288).translate(.426,.813,0),
    softBox(.075,.06,.132,.012,.453,.729,0),...sides.map(blade),
    softBox(.282,.026,.104,.008,.600,.801,0),softBox(.067,.062,.075,.010,.717,.775,0)],
   alloy:P_?DT.O.alloy.slice():sides.map(e=>cy(.024,.024,.014,.311,1.116,e*.1932,'z',14)),
   dark:[...(P_?DT.O.dark:[onDash(new THREE.BoxGeometry(.070,.104,.128),-.035,0,0),
     bx(.066,.115,.112,0,0,0).rotateZ(.21).translate(.392,.972,0),
     ...sides.map(e=>cy(.0225,.0225,.022,.311,1.116,e*.2112,'z',12)),
     ...sides.map(e=>tb([[.345,1.1,e*.185],[.370,1.090,e*.232],[.378,1.087,e*.300]],.005,6,5))]),
    softBox(.036,.047,.059,.008,.742,.772,0),cy(.029,.029,.014,.739,.839,0,'x',16)],
   grip:P_?DT.O.grip:sides.map(e=>cy(.0185,.0185,.13,.311,1.116,e*.285,'z',12)),
   lampF:[softBox(.006,.026,.043,.003,.760,.772,0)],
   lens:[cy(.025,.025,.011,.748,.839,0,'x',20)],
   // Keep both edges of the badge above the shoulder of the tub.
   logo:[logoG(.059,'fruit').rotateY(Math.PI*.5).rotateZ(P_?-.448:-.423).translate(P_?.7782:.7825,.925,0)]
  };
  for(const e of sides){
   O.alloy.push(cy(.012,.012,.011,.60,.33,e*.067,'z',6));
   if(P_){
    O.dark.push(cy(.005,.005,.003,.60,.33,e*.072,'z',6));
    O.logo.push(logoG(.065,'serial').rotateY(e>0?0:Math.PI).rotateZ(1.86).translate(.433,.807,e*.0746));
    O.alloy.push(cy(.0045,.0045,.002,.483,.841,e*.074,'y',8));
   }
  }
  if(P_){
   // A pressed reflector over the running light, and two internal tie downs.
   for(let k=-3;k<=3;k++)O.alloy.push(bx(.001,.044-.0021*k*k,.0013,.7545,.839,k*.006));
   for(const e of sides)O.dark.push(tb([[.437,.996,e*.094],[.447,1.004,e*.094],[.447,1.016,e*.094],[.434,1.020,e*.094]],.0028,8,5));
   O.logo.push(
    bellMark(),
    onDash(logoG(.044,'service').rotateY(-Math.PI/2),.001,0,-.027),
    logoG(.038,'mount').rotateY(-Math.PI/2).rotateZ(-.80).translate(.3635,1.1446,-.022)
   );
  }
  return O
 },steer=steerF(false);
 const crank={alloy:[limb([0,0,.082],[.165,0,.085],.0115,.009),limb([0,0,-.076],[-.165,0,-.085],.0115,.009),cy(.0125,.0125,.158,0,0,.003,'z',16),new THREE.TorusGeometry(.073,.006,4,34).scale(1,1,.45).translate(0,0,.062),cy(.026,.026,.006,0,0,.062,'z',20),...[0,1,2,3,4].map(i=>bx(.052,.013,.004,.045,0,.062).rotateZ(i*1.2566)),...[-1,1].map(s=>cy(.0055,.0055,.095,s*.165,0,s*.133,'z',10))],dark:[]},pedal={dark:[bx(.095,.017,.085,0,0,0),...[-1,1].flatMap(s=>[bx(.007,.022,.080,s*.040,0,0),bx(.090,.022,.007,0,0,s*.037)])],amber:[bx(.004,.011,.05,.0485,0,0),bx(.004,.011,.05,-.0485,0,0)]};
 const mk=o=>{const g=new THREE.Group();for(const k in o){if(!o[k].length)continue;const G_=bikeJoin(o[k]),one=k==='paint'||k==='teal'||LITE&&k==='logo',m=one?new THREE.InstancedMesh(G_,mt[k],1):new THREE.Mesh(G_,mt[k]);if(one)m.setMatrixAt(0,new THREE.Matrix4());/* the paint as one copy of many, and on phones the lettering: the same program as on everybody else's bicycle *//* lettering lies on a panel that throws the same shadow */m.castShadow=k!=='logo';m.receiveShadow=true;g.add(m)}return g};
/* an ordinary straight bar, for other people's bikes (17c_life.js) */const bar=tb([[.31,1.115,-.335],[.318,1.118,-.20],[.345,1.12,-.08],[.35,1.12,0],[.345,1.12,.08],[.318,1.118,.20],[.31,1.115,.335]],.0125,40);
 return{mt,bar,frame,steer,steerP:steerF(true),lev:DT.lev,crank,pedal,wheel,mk,RH,FH}})();
// where a tyre meets the road no light gets in: two small dark patches and a faint one under the whole bike
/* what the bike keeps from the ground: dark and narrow right under each tyre, faint under the rest. The same soft picture and program as the shade at people's feet (17a_crowd.js) */
const contactM=()=>{const L=[[.02,1.75,.50,.34],[.60,.50,.15,.95],[-.55,.50,.15,.95]],g=KIT.bl.geometry.clone(),a=new THREE.InstancedBufferAttribute(new Float32Array(3),1);g.setAttribute('aO',a);const m=new THREE.InstancedMesh(g,KIT.bl.material,3);L.forEach(([x,l,w],i)=>m.setMatrixAt(i,new THREE.Matrix4().makeScale(l,1,w).setPosition(x,.003+i*.001,0)));m.frustumCulled=false;m.renderOrder=1;m.k=-1;m.set=(k,f=1)=>{k=Math.round(k*50)/50;f=Math.round(f*50)/50;m.visible=k>.02;if(k===m.k&&f===m.f)return;m.k=k;m.f=f;L.forEach((e,i)=>a.array[i]=e[3]*k*(i===1?f:i===2?1:.6+.4*f));a.needsUpdate=true};return m};
const bike=new THREE.Group(),bSteer=new THREE.Group(),bIn=new THREE.Group(),AXP=new V3(.372,.985,0),AXD=new V3(-.30,1,0).normalize();
const bFW=BIKE.mk(BIKE.wheel(true,true)),bRW=BIKE.mk(BIKE.wheel(false,true)),bStand=new THREE.Group(),bPatch=contactM(),bCr=BIKE.mk(BIKE.crank),bP=[BIKE.mk(BIKE.pedal),BIKE.mk(BIKE.pedal)],bHands=new THREE.Group(),bLev=[];
if(KIT_.glove){for(const[g,m]of[[mirrorZ(KIT_.glove,.285),gloveM],[mirrorZ(bikeArm(KIT_.arm,false),.285),skinM],[mirrorZ(bikeArm(KIT_.sleeve,true),.285),sleeveM]]){const q=new THREE.Mesh(g,m);q.castShadow=false;q.receiveShadow=true;q.frustumCulled=false;bHands.add(q)}}
const HANDS=KIT_.glove?handRig(bHands.children[0].geometry):null;
// the stand: folded up along the wheel while somebody rides, down when the bike is left
{const m=new THREE.Mesh(BIKE.frame.alloy[1].clone().translate(.106,-.282,0),BIKE.mt.dark);m.receiveShadow=true;bStand.add(m);bStand.position.set(-.106,.282,0);bIn.add(bStand);bike.add(bPatch)}
{const inner=BIKE.mk(BIKE.steerP);for(const s of[1,-1]){const q=new THREE.Mesh(BIKE.lev,BIKE.mt.steelB);q.position.set(.345,1.1005,s*.187);q.scale.z=s;q.castShadow=true;bLev.push(q);inner.add(q)}for(const w of[bFW,bRW]){const q=new THREE.Mesh(new THREE.RingGeometry(.058,.277,48,1),BIKE.mt.blur);w.add(q);w.userData.b=q;w.userData.s=w.children.find(c=>c.material===BIKE.mt.spoke);if(w===bRW){w.userData.s.material=BIKE.mt.spoke.clone();q.material=BIKE.mt.blur.clone()}w.userData.s.castShadow=false/* thinner than a dot of the shadow map */}{const g=new THREE.Group(),a=new THREE.Mesh(bottleG(),BIKE.mt.steelB),b=new THREE.Mesh(capG(),BIKE.mt.dark);g.add(a,b);a.castShadow=b.castShadow=true;g.rotation.set(Math.PI/2,.22,0,'YXZ');g.position.set(.590,.8478,-.108);inner.add(g);BIKE.bottle=g}bFW.position.set(...BIKE.FH);inner.add(bFW,bHands);inner.position.copy(AXP).negate();inner.updateMatrix();bSteer.position.copy(AXP);bSteer.add(inner);bRW.position.set(...BIKE.RH);bCr.position.set(.02,.30,0);bIn.add(BIKE.mk({...BIKE.frame,alloy:[BIKE.frame.alloy[0]]}),bSteer,bRW,bCr,...bP);bike.add(bIn);scene.add(bike)}
/* the screen: a small upright pill let into the right half of the box. Speed and charge, nothing else */
const dispC=canv(256,448),dispT=tex(dispC[0]);{const w=.046,h=.080,r=.0225,s=new THREE.Shape();s.absarc(0,h/2-r,r,0,Math.PI);s.absarc(0,r-h/2,r,Math.PI,2*Math.PI);const q=new THREE.ShapeGeometry(s,16),u=q.attributes.uv,p=q.attributes.position;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/w+.5,p.getY(i)/h+.5);const m=new THREE.Mesh(q,plainM('screen',0x050607,.24,0,{emissive:0xffffff,emissiveMap:dispT,emissiveIntensity:1}));m.rotation.set(0,-Math.PI/2,0);const g=new THREE.Group();g.add(m);g.rotation.z=-DTL;g.position.set(DASH[0]-Math.cos(DTL)*.0034,DASH[1]+Math.sin(DTL)*.0034,0);m.position.set(0,0,.030);bSteer.children[0].add(g);BIKE.disp=m}
let dispKey=-1;function display(){const mph=Math.round(Math.abs(bk.v)*2.23694);const key=mph+(bk.roadAssist?100:0);if(key===dispKey)return;dispKey=key;const g=dispC[1],F_='"Avenir Next","Helvetica Neue",Arial';g.fillStyle='#050607';g.fillRect(0,0,256,448);g.textBaseline='alphabetic';g.textAlign='center';
 g.fillStyle='#f4f8f7';g.font='600 '+(mph>9?168:196)+'px '+F_;g.fillText(mph,128,mph>9?262:272);g.font='600 58px '+F_;g.fillStyle='#aebbb8';g.fillText('mph',128,330);
 g.strokeStyle='#c9d2d0';g.lineWidth=5;g.beginPath();g.roundRect(90,58,70,34,8);g.stroke();g.fillStyle='#c9d2d0';g.fillRect(163,68,6,14);g.fillStyle='#57c98a';g.fillRect(97,65,46,20);
 if(bk.roadAssist){g.font='bold 31px '+F_;g.fillText('250 W',128,383)}
 dispT.needsUpdate=true}
/* creases in the cloth, laid out on the picture of the clothes, where sleeves, legs and trunk each hang straight: across the sleeve and deepest at the elbow, across the back of the knee
   and heaped above the shoe, long soft ones round the waist. Heights in metres; shoes, hands, neck and head are left alone */
const FOLDS=`float gFo=0.;float fh_(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float fn_(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(fh_(i),fh_(i+vec2(1,0)),f.x),mix(fh_(i+vec2(0,1)),fh_(i+vec2(1,1)),f.x),f.y);}
float fr_(vec2 p){float v=1.-abs(2.*fn_(p)-1.);return v*v;}
float folds(vec2 w){float d=abs(w.x-.25);if(w.x>.5||w.y<.29&&d>.085)return 0.;float n=fn_(w*vec2(18.,11.)),e=smoothstep(.500,.488,w.x)*smoothstep(0.,.012,w.x);
 if(d<.090)return .0012+(fr_(vec2(w.x*9.+n*1.3,w.y*20.+w.x*7.+n*2.))*.0042+fr_(vec2(w.x*26.+n,w.y*8.))*.0016)*smoothstep(.090,.075,d)*(w.y<.19?.3:1.);
 float s=sign(w.x-.25);if(w.y<.57){float k=1.-smoothstep(.03,.13,abs(w.y-.38));return .0012+(fr_(vec2(w.x*13.*s+n*1.5,w.y*30.+w.x*s*11.+n*2.5))*(.0034+.0040*k)+fr_(vec2(w.x*31.+n*2.,w.y*13.))*.0018)*e;}
 float k=1.-smoothstep(.03,.10,abs(w.y-.76)),a=smoothstep(.66,.59,w.y);return .0012+(fr_(vec2(w.x*12.+n*1.4,w.y*34.+w.x*s*9.+n*2.4))*(.0016+.0034*k+.0048*a)+fr_(vec2(w.x*30.+n,w.y*9.+n))*.0020)*e;}
vec3 foldN(vec3 vp,vec3 n,float h){vec3 a=dFdx(vp),b=dFdy(vp),r1=cross(b,n),r2=cross(n,a);float d=dot(a,r1);vec3 g=(dFdx(h)*r1+dFdy(h)*r2)*sign(d)/max(abs(d),1e-9);return normalize(n-g*min(1.,.55/max(length(g),1e-4)));}
`;
// Pose forearm and sleeve as a continuous sweep out of each glove. Fitting
// only the wrist left the next row of skin folded back inside one glove.
// Fit once per baked pose, including foot down. No per-frame skinning here.
function rideCuffs(P,N,sk,uv,n,frames,standing,index){
 // Cuff basis from pipeline/kit/hand.py.
 const axis=new V3(.066,.0235,-.008).normalize();
 const up=new V3(-axis.y,axis.x,0).normalize(),side=new V3().crossVectors(axis,up);
 const V=()=>new V3(),rows=Array.from({length:8},V),tangent=V(),u=V(),v=V(),d=V();
 const heights=[.020,.024,.034,.048,.052,.055,.060],widths=[.026,.030,.037,.051,.056,.059,.063];
 const along=[.023,.001,-.039,-.084,-.138,-.176,-.194],rise=[0,0,.002,.012,.036,.060,.090];
 const offset=[0,0,0,0,-.004,-.016,-.038],weight=[1,1,1,.91,.85,.72,.42];
 // Each row repeats a seam point. Walk up the sleeve using the triangle
 // strip so the original weave follows the elbow when moved. Only the
 // right arm needs adjustment above the sleeve. The left cuff sits lower.
 const edges=new Map();
 for(let i=0;i<index.length;i+=3){
  const a=index[i],b=index[i+1],c=index[i+2];
  if(P[4*a+1]<.94||Math.abs(P[4*a+2])<.09||uv[a*2]>32768)continue;
  for(const [j,k,l] of [[a,b,c],[b,c,a],[c,a,b]]){
   let row=edges.get(j);if(!row)edges.set(j,row=[]);row.push(k,l)
  }
 }
 for(const e of[-1,1]){
  const cuff=[],length=e>0?7:5;
  for(let i=0;i<n;i++){
   const t=uv[i*2+1]/257,r=uv[i*2]/257;
   if(t>57&&t<62&&r>(e>0?4:95)&&r<(e>0?33:123)&&sk[i]===100)cuff.push(i)
  }
  const rings=[cuff],seen=new Set(cuff);
  while(rings.length<=length){
   const next=[];
   for(const i of rings.at(-1))for(const j of edges.get(i)||[]){
    if(!seen.has(j)&&sk[j]<=100){next.push(j);seen.add(j)}
   }
   rings.push(next)
  }
  if(rings.some(row=>row.length!==9))continue;
  for(const row of rings)row.sort((a,b)=>uv[2*a]-uv[2*b]);
  for(let f=0;f<frames;f++){
   const sit=f<standing,a=sit?.593:.28,c=Math.cos(a),s=Math.sin(a);
   for(let k=0;k<=length;k++){
    const mid=rows[k].set(0,0,0);
    if(k>2){
     for(let j=0;j<8;j++){
      const i=(f*n+rings[k][j])*4,x=P[i]-.311,y=P[i+1]-1.116;
      mid.x+=.161+c*x-s*y;mid.y+=.006+s*x+c*y;mid.z+=e*P[i+2]-.299
     }
     mid.multiplyScalar(.125);
    }
    if(k===length)break;
    // Neutral arm. Retain the upper sleeve motion by blending from
    // those measurements towards the original elbow and shoulder.
    d.copy(axis).multiplyScalar(along[k]).addScaledVector(up,rise[k]).addScaledVector(side,offset[k]);
    mid.lerp(d,weight[k]*(sit||k<3?1:.50))
   }
   for(let k=0;k<length;k++){
    if(k<2)tangent.copy(axis);
    else tangent.subVectors(rows[k-1],rows[k+1]).normalize();
    v.crossVectors(tangent,up).normalize();u.crossVectors(v,tangent);
    const h=heights[k],w=widths[k];
    rings[k].forEach((i,b)=>{
     const j=(f*n+i)*4,t=(e===1?-2.64:-2.55)+e*b*Math.PI/4,x=Math.sin(t),y=Math.cos(t);
     d.copy(rows[k]).addScaledVector(u,h*x).addScaledVector(v,w*y);
     d.x-=.161;d.y-=.006;
     P[j]=.311+d.x*c+d.y*s;P[j+1]=1.116-d.x*s+d.y*c;P[j+2]=e*(d.z+.299);
     d.copy(u).multiplyScalar(x/h).addScaledVector(v,y/w).normalize();
     N[j]=d.x*c+d.y*s;N[j+1]=-d.x*s+d.y*c;N[j+2]=e*d.z
    })
   }
  }
 }
}
let RKIT=null,BIKEG=null;// rider: motion baked per crank angle
// each corner of each frame is stored as its distance from where the two frames before were taking it (WRIDER.z, written by source/pipeline/split.py)
const rider=((q,b)=>{const n=q.nv,F=q.nf,FT=F+(q.ex||0),P=new Int16Array(n*FT*3),N=new Int8Array(n*FT*3),uv=new Uint16Array(n*2),W=2048,Hh=Math.ceil(n*FT/W),pd=new Float32Array(W*Hh*4),nd=new Float32Array(W*Hh*4),J=n*FT*3;
 const past=(A,f,i)=>f===0?0:f===1||f>=F?A[i]:2*A[(f-1)*n*3+i]-A[(f-2)*n*3+i];let at=0;for(let a=0;a<3;a++)for(let f=0;f<FT;f++){let v=0,w=0;for(let i=0;i<n;i++,at++){const c=i*3+a,e=f*n*3+c,g=(f*n+i)*4+a;v+=unz16(b,at,J,0);w+=unzig(b[J*2+at]);P[e]=past(P,f,c)+v;N[e]=past(N,f,c)+w;pd[g]=P[e]/8000;nd[g]=N[e]/127}}
 at=J*3;for(let a=0;a<2;a++){let v=0;for(let i=0;i<n;i++)uv[i*2+a]=v+=unz16(b,at,n,i);at+=n*2}const IX=new Uint16Array(q.ni);{let v=0;for(let i=0;i<q.ni;i++)IX[i]=v+=unz16(b,at,q.ni,i);at+=q.ni*2}const by=()=>{const A=new Uint8Array(n);let v=0;for(let i=0;i<n;i++)A[i]=v+=unzig(b[at+i]);at+=n;return A},SKN=by(),LEG=by(),
 T=a=>{const t=new THREE.DataTexture(a,W,Hh,THREE.RGBAFormat,THREE.FloatType);t.needsUpdate=true;return{value:t}},u={rP:T(pd),rN:T(nd),rK:{value:0}},g=new THREE.BufferGeometry(),uf=new Float32Array(n*2);for(let i=0;i<n*2;i++)uf[i]=uv[i]/65535;g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('uv',new THREE.BufferAttribute(uf,2));g.setAttribute('aSk',new THREE.BufferAttribute(SKN,1,true));g.setAttribute('aLg',new THREE.BufferAttribute(LEG,1,true));g.setIndex(new THREE.BufferAttribute(IX,1));
 rideCuffs(pd,nd,SKN,uv,n,FT,F,IX);
 const t=new THREE.Texture();/* phones have it 737 across: cyclists pass, they do not stand still in front of you */const im=new Image();im.onload=()=>{t.image=im;t.needsUpdate=true};im.src=q.tex;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const vs=s=>{Object.assign(s.uniforms,u);s.vertexShader=`uniform highp sampler2D rP,rN;uniform float rK;vec4 rv(highp sampler2D t){float f=fract(rK)*${F}.;int a=int(f),b=(a+1)%${F},i=gl_VertexID+a*${n},j=gl_VertexID+b*${n};return mix(texelFetch(t,ivec2(i%${W},i/${W}),0),texelFetch(t,ivec2(j%${W},j/${W}),0),fract(f));}\n`+s.vertexShader.replace('#include <beginnormal_vertex>','vec3 objectNormal=normalize(rv(rN).xyz);').replace('#include <begin_vertex>','vec3 transformed=rv(rP).xyz;')};
 const m=M(0xffffff,.8,0,{map:t,alphaTest:.35,side:2});g.userData.byId=1;/* its program counts the corners: 00c_shared.js leaves them alone */RKIT={g,u,vs,map:t,n,F,W};
 // the person you ride as: hands follow the bars, head turns into the bend, a foot goes down at a stop, jacket shivers in the wind
 const ur={rBlink:{value:0},rRain:U.uWet,rFt:{value:0},rWh:{value:0},rFp:{value:0},rHd:{value:new THREE.Vector2()},rSt:{value:0},rWd:{value:0},rGx:{value:0},rSu:{value:0},rLn:{value:0},rTm:U.uTime},vsP=(s,depth=false)=>{Object.assign(s.uniforms,ur);vs(s);s.vertexShader=s.vertexShader.replace('vec4 rv(',`uniform float rBlink,rWh,rFt,rSt,rWd,rTm,rGx,rLn,rSu;varying float vGl,vLg;uniform vec2 rHd;attribute float aSk,aLg;vec3 rotA(vec3 p,vec3 k,float a){float c=cos(a),s=sin(a);return p*c+cross(k,p)*s+k*dot(k,p)*(1.-c);}
void rig(inout vec3 p,inout vec3 n){vec3 G=vec3(.30,1.115,sign(p.z)*.285),P0=vec3(.372,.985,0.),D0=vec3(-.28735,.95783,0.);vGl=aSk*2.55;vLg=aLg;
 // Upper and lower lids on the two mirrored islands of the face. At a blink
 // the upper lid rolls over the eye, the lower one rises a little to meet it.
 if(p.y>1.61){
  float x=abs(abs(uv.x-.75)-.0347),y=uv.y-.3583;
  float lid=(1.-smoothstep(.006,.014,x))*(1.-smoothstep(.009,.020,abs(y)));
  float high=smoothstep(-.0018,.002,y);
  p.y-=lid*(.0012*high+rBlink*(.010*high-.0017));
  p.x+=.0021*lid*rBlink;
  if(abs(uv.x-.595)<.027&&abs(uv.y-.142)<.028)p.x-=.00065+.0035*rBlink;
 }
 float w=smoothstep(.60,.21,distance(p,G))*smoothstep(-.10,.12,p.x)*step(.86,p.y)*(1.-aLg);p=P0+rotA(p-P0,D0,-rSt*w);n=rotA(n,D0,-rSt*w);
 p.y+=rSu*smoothstep(.62,1.02,p.y)*(1.-w);/* knees and elbows take up a kerb; hands and feet stay where they are */
 {float t=smoothstep(.98,1.30,p.y)*(1.-w)*(1.-.5*smoothstep(.0,.35,p.x))*(1.-aLg);vec3 k=vec3(0.,0.,1.),h=vec3(-.29,.955,0.);float a=(rWh*.36+rGx)*t;p=h+rotA(p-h,k,a);n=rotA(n,k,a);k=vec3(1.,0.,0.);a=-rLn*.30*t;p=h+rotA(p-h,k,a);n=rotA(n,k,a);}
 float dn=mix(.045,.115,rFt);vec3 H=mix(vec3(-.07,1.615,0.),vec3(-.02,1.545,-.035),rFt);H.x-=(rGx+rWh*.36)*.60;H.z-=rLn*.18;float t=smoothstep(1.52,1.66,p.y+dn)*smoothstep(.36,.20,abs(p.z)),h=smoothstep(1.655,1.755,p.y+dn);vec3 Y=vec3(0.,1.,0.);float ay=rHd.x*(.18*t+.82*h)*(.4+.6*h);p=H+rotA(p-H,Y,ay);n=rotA(n,Y,ay);vec3 Rr=vec3(sin(ay),0.,cos(ay));p=H+rotA(p-H,Rr,rHd.y*h);n=rotA(n,Rr,rHd.y*h);Rr=vec3(1.,0.,0.);p=H+rotA(p-H,Rr,-rLn*.45*h);n=rotA(n,Rr,-rLn*.45*h);
 float bk=smoothstep(-.12,-.30,p.x)*smoothstep(1.02,1.12,p.y)*smoothstep(1.58,1.40,p.y);p.x-=rWd*bk*(.012+.008*sin(rTm*17.+p.y*38.+p.z*11.)*sin(rTm*9.7+p.z*24.));}
vec4 rv(`).replace('return mix(texelFetch(t,ivec2(i%','vec4 q=mix(texelFetch(t,ivec2(i%').replace(',fract(f));}',`,fract(f));if(rFt<.001)return q;int k=gl_VertexID+${F*n};return mix(q,texelFetch(t,ivec2(k%${W},k/${W}),0),rFt);}`).replace('vec3 objectNormal=normalize(rv(rN).xyz);',
 'vec3 objectNormal=normalize(rv(rN).xyz),ridePoint=rv(rP).xyz;rig(ridePoint,objectNormal);')
 .replace('vec3 transformed=rv(rP).xyz;',depth?'vec3 transformed=rv(rP).xyz;{vec3 n=vec3(0.,1.,0.);rig(transformed,n);}':'vec3 transformed=ridePoint;')};RKIT.ur=ur;m.onBeforeCompile=s=>{vsP(s);s.fragmentShader='varying float vGl,vLg;uniform float rFp,rRain;\n'+FOLDS+s.fragmentShader.replace('#include <roughnessmap_fragment>',
 `#include <roughnessmap_fragment>
 {
  vec2 t=vMapUv;
  if(abs(t.x-.595)<.027&&abs(t.y-.142)<.028){
   diffuseColor.rgb*=vec3(.61,.57,.54);roughnessFactor=.24;
  }else if(t.x>.5&&t.y>.18&&t.y<.442){
   // Natural variation over the cheeks and a little more sheen on the nose.
   float cheek=fn_(t*80.),skin=fn_(t*640.);
   diffuseColor.rgb*=.872+.145*cheek+.08*skin;
   roughnessFactor=.60-.08*cheek-.12*rRain;
   gFo+=.00020*skin;
  }else if(t.x<.5&&vGl<.4){
   float rain=rRain*(.65+.35*fn_(t*33.));
   diffuseColor.rgb*=1.-.25*rain;roughnessFactor=.86-.21*rain;
  }
 }`).replace('#include <normal_fragment_maps>','if(gFo>.0)normal=foldN(-vViewPosition,normal,gFo);').replace('#include <map_fragment>','#include <map_fragment>\nif(rFp>.5&&(vLg<.98||vMapUv.y>.54)||abs(rFp)<.5&&vGl>1.05)discard;/* in the saddle view the trunk below is modelled close up (TORSO), legs down to the shoes (LEGS), arms and hands too; seen from outside the same gloves close round the grips */\ndiffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012,.013,.015),smoothstep(.24,.27,vGl));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.262,.128,.066),smoothstep(.49,.52,vGl)*(1.-smoothstep(1.35,1.65,vGl)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.070,.046,.030),smoothstep(1.35,1.65,vGl));gFo=vViewPosition.z<16.&&vGl<.4?folds(vMapUv)*smoothstep(16.,9.,vViewPosition.z):0.;diffuseColor.rgb*=gFo>0.?.86+gFo*46.:1.;')};m.customProgramCacheKey=()=>'rider';const o=new THREE.Mesh(g,m),d=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking});d.onBeforeCompile=s=>vsP(s,true);d.customProgramCacheKey=()=>'riderD';o.customDepthMaterial=d;o.castShadow=o.receiveShadow=true;o.frustumCulled=false;o.userData.x='ppl';bIn.add(o);return{o,u,ur}})(WRIDER,await inflate(WRIDER.z));WRIDER.z=WRIDER.tex=null;
// your own body in the saddle view: a knitted jumper, lofted through its cross-sections, with shoulders that run into the close-up sleeves
let TORSO=null;if(KIT_.sleeve){const loft=(R,N,seg)=>{// R: rings [centre, axis u, axis v, half width u, half width v, how far along the arm or trunk 0-1]
  const P=[],A=[],I=[];const at=t=>{const f=t*(R.length-1),i=Math.min(R.length-2,f|0),k=f-i,c=(g)=>{const p=q=>R[clamp(q,0,R.length-1)],[a,b,d,e]=[p(i-1),p(i),p(i+1),p(i+2)].map(g);return .5*(2*b+(d-a)*k+(2*a-5*b+4*d-e)*k*k+(3*b-a-3*d+e)*k*k*k)};return R[0].map((_,z)=>Array.isArray(R[0][z])?R[0][z].map((__,w)=>c(r=>r[z][w])):c(r=>r[z]))};
  for(let j=0;j<=seg;j++){const[c,u,v_,hu,hv,s]=at(j/seg);for(let i=0;i<=N;i++){const a=i/N*6.28318,ca=Math.cos(a),sa=Math.sin(a),x=Math.sign(ca)*Math.abs(ca)**.86*hu,y=Math.sign(sa)*Math.abs(sa)**.86*hv;/* soft folds that run round the body, deepest where it bends */const w=1+.018*Math.sin(s*46+Math.sin(a*2)*1.6)+.012*Math.sin(s*83+a*3.);P.push(c[0]+(u[0]*x+v_[0]*y)*w,c[1]+(u[1]*x+v_[1]*y)*w,c[2]+(u[2]*x+v_[2]*y)*w);A.push(clamp(s,0,1)*255,i/N*255,(.72+.22*Math.sin(s*46+Math.sin(a*2)*1.6))*255,0);if(i<N&&j<seg){const k=j*(N+1)+i;I.push(k,k+N+1,k+1,k+1,k+N+1,k+N+2)}}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('aG',new THREE.BufferAttribute(new Uint8Array(A),4,true));g.setIndex(I);g.computeVertexNormals();return g};
 const Z=[0,0,1],ring=(x,y,hx,hz,s,tl=0)=>[[x,y,0],[Math.cos(tl),Math.sin(tl),0],Z,hx,hz,s],m=sleeveM.clone();m.side=2;
 TORSO=new THREE.Mesh(loft([ring(-.375,.885,.132,.172,.02),ring(-.380,.935,.134,.178,.10),ring(-.392,1.03,.130,.180,.25),ring(-.410,1.13,.128,.196,.42,.10),ring(-.428,1.225,.122,.214,.58,.18),ring(-.442,1.30,.104,.212,.72,.25),ring(-.448,1.348,.080,.160,.82,.3),ring(-.446,1.375,.062,.092,.88,.3),ring(-.440,1.40,.055,.064,.94,.3),ring(-.436,1.412,.047,.055,.97,.3),ring(-.440,1.385,.040,.047,1,.3)],32,42),m);TORSO.castShadow=false;TORSO.receiveShadow=true;TORSO.frustumCulled=false;TORSO.visible=false;bIn.add(TORSO);
 const sh=[];for(const e of[-1,1]){const V_=(a)=>{const l=Math.hypot(...a);return a.map(q=>q/l)},X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],C_=[[-.234,1.188,.360],[-.276,1.224,.341],[-.318,1.252,.304],[-.364,1.266,.262],[-.411,1.257,.206],[-.449,1.235,.145]],r=[[.066,.068],[.072,.073],[.081,.086],[.094,.095],[.096,.100],[.085,.10]];sh.push(loft(C_.map((c,i)=>{const a=C_[Math.max(0,i-1)],b=C_[Math.min(C_.length-1,i+1)],t=V_([b[0]-a[0],b[1]-a[1],(b[2]-a[2])*e]),u=V_(X([0,1,0],t)),w=V_(X(t,u));return[[c[0],c[1],c[2]*e],u,w,r[i][0],r[i][1],.55+i*.05]}),24,17))}
 const q=new THREE.Mesh(mergeGeometries(sh),m),a=q.geometry.attributes.aG;
 for(let i=0;i<a.count;i++)a.setW(i,1);
 q.receiveShadow=true;q.frustumCulled=false;bHands.add(q)}
/* your own legs in the saddle view. The rider's outer figure has a knee of a dozen corners, made to be seen from some metres off; close to, two round trouser legs take its place, down to the shoes.
   Hip, knee and ankle come from the same sum that posed that figure (source/pipeline/kit/repose.py): ball of the foot on the pedal, an ankle that gives, and the knee where thigh and shin meet */
const LEGS=(()=>{const S=[-.06,0,.10,.22,.32,.38,.43,.50,.60,.72,.845],Fr=[.082,.083,.079,.071,.063,.058,.056,.053,.053,.056,.061],Bk=[.088,.092,.089,.079,.069,.063,.063,.071,.075,.069,.067],Sd=[.092,.092,.087,.078,.071,.067,.065,.064,.064,.064,.067],
  at=(A,s)=>{let i=0;while(i<S.length-2&&s>S[i+1])i++;const p=k=>A[clamp(k,0,S.length-1)],t=(s-S[i])/(S[i+1]-S[i]),a=p(i),b=p(i+1),m=(b-p(i-1))*.5,n=(p(i+2)-a)*.5;return((2*t-3)*t*t+1)*a+((t-2)*t+1)*t*m+(3-2*t)*t*t*b+(t-1)*t*t*n},
  one=q=>{const P=[],A=[],I=[],R_=40,N=44;for(let j=0;j<=R_;j++){const u=j/R_*2-1,s=.39+(u<0?-.40*(-u)**1.25:.455*u**1.25);for(let i=0;i<=N;i++){const a=i/N*6.283185,c=Math.cos(a),d=Math.sin(a),/* closed at the hip, inside the lap */e=Math.sqrt(1-clamp((.05-s)/.061,0,1)**2),k=at(c>0?Fr:Bk,s)*e;P.push(s,c*k,d*at(Sd,s)*e);A.push(q,0,0,0);if(i<N&&j<R_){const v=j*(N+1)+i;I.push(v,v+1,v+N+1,v+1,v+N+2,v+N+1)}}}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('aG',new THREE.BufferAttribute(new Uint8Array(A),4,true));g.setIndex(I);g.computeVertexNormals();const n=g.attributes.normal;for(let j=0;j<=R_;j++){const a=j*(N+1),b=a+N;for(let k=0;k<3;k++){const v=(n.array[a*3+k]+n.array[b*3+k])/2;n.array[a*3+k]=n.array[b*3+k]=v}}return g};
 const m=new THREE.Mesh(mergeGeometries([one(128),one(255)]),plainM('lap',0xffffff,.92));m.visible=false;m.frustumCulled=false;m.receiveShadow=true;bIn.add(m);return m})();
/* the lap between them: round over each thigh, with a dip in the middle */const LAP=new THREE.Mesh((()=>{const g=new THREE.SphereGeometry(1,40,28),p=g.attributes.position;for(let i=0;i<p.count;i++){const z=p.getZ(i),d=Math.exp(-z*z*9);p.setX(i,p.getX(i)*(1-.30*d));p.setY(i,p.getY(i)*(1-.24*d))}g.computeVertexNormals();return g})(),LEGS.material);LAP.visible=false;LAP.receiveShadow=true;bIn.add(LAP);
const LEGJ=PLAIN.u.uLg.value,/* frame 16 of the figure: the left foot on the road */LEGS_=[[-.1385,.9423,-.1211],[-.0990,.5538,-.2033],[-.1331,.1674,-.2849],[-.1604,.9369,.0538],[.2265,.8695,.1208],[.0340,.5240,.1530]],_lh=new V3(),_lk=new V3(),_la=new V3(),_lp=new V3();
function legJoints(ph,ft){for(let l=0;l<2;l++){const s=l?1:-1,a=ph+(l?Math.PI:0),d=.2269+.192*Math.cos(a-2.443),q=d+(l?.173:.161),c=Math.cos(q),z=Math.sin(q),X=-.1366,Y=.0845,o=Math.sin(ph);
  _lh.set(-.2812,1.0303+s*.0034*o,s*.0881-.0027*o);_la.set(.02+.165*Math.cos(a)+.012*Math.sin(d)+c*X+z*Y,.30-.165*Math.sin(a)+.012*Math.cos(d)-z*X+c*Y,s*.153);
  const e=_lp.copy(_la).sub(_lh),D=Math.min(e.length(),.794),x=(.3988*.3988-.3966*.3966+D*D)/(2*D);e.normalize();_lk.set(1,.25,s*.10);_lk.addScaledVector(e,-_lk.dot(e)).normalize().multiplyScalar(Math.sqrt(Math.max(0,.3988*.3988-x*x))).add(_lh).addScaledVector(e,x);
  [_lh,_lk,_la].forEach((v,k)=>{const t=LEGS_[l*3+k];LEGJ[l*3+k].set(lerp(v.x,t[0],ft),lerp(v.y,t[1],ft),lerp(v.z,t[2],ft))})}}
function lap(on,ft){LAP.visible=LEGS.visible=on;if(TORSO)TORSO.visible=on;if(on){legJoints((bk.crank+.5)*6.283185,ft);LAP.position.set(-.300+.135*ft,1.000-.078*ft,-.030*ft);LAP.scale.set(.115,.075,.172)}}
/* one pair of gloves for both ways of looking. From the saddle with the forearms of that view; from outside turned about the bar until they meet the rider's own wrists */
function hands(fp){const g=bHands.children[0];bHands.visible=rider.o.visible;rider.ur.rFp.value=fp?1:g?0:-1;bHands.children.forEach((c,i)=>c.visible=fp||i===0);if(g)g.castShadow=fp;/* from outside the rider's own hands, not drawn, still throw theirs. A bump from the road goes through the wrists, not through the grip */const a=fp?clamp((bk.sus||0)*.9+(bk.fork||0)*1.5,-.05,.05):-lerp(.593,.28,rider.ur.rFt.value),c=Math.cos(a),s=Math.sin(a);bHands.rotation.z=a;bHands.position.set(.311-(.311*c-1.116*s),1.116-(.311*s+1.116*c),0);if(fp&&HANDS)rideArms();else if(HANDS)for(const m of PLAIN.u.uReach.value)m.identity();/* the thumb is out in a tenth of a second, strikes, and is back in a third */if(HANDS){const t=U.uTime.value-(bk.bell||-9);HANDS.set(t>=0&&t<.5?sst(0,.10,t)*(1-sst(.20,.46,t)):0,fp?0:-a)}}
// The saddle view draws the arms at close range. Most of the time the
// shoulders, knees and even the shoes fall below the bottom of the picture.
// Use the actual projection, after head movement and any change of lens.
// Only the colour draw is shortened. The whole figure still casts a shadow.
{
 const eye=new THREE.Matrix4(),nearBone=new THREE.Matrix4(),farBone=new THREE.Matrix4(),reach=PLAIN.u.uReach.value;
 function fits(o,draw){
  o.onBeforeRender=(renderer,scene,c,g)=>{
   if(c===cam&&rider.ur.rFp.value>.5){
    eye.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse).multiply(o.matrixWorld);
    g.setDrawRange(0,draw(g))
   }
  };
  o.onAfterRender=(renderer,scene,c,g)=>{if(c===cam)g.setDrawRange(0,Infinity)}
 }
 // Maximum signed distance to one of the frustum planes. k stands for
 // clip x or clip y. The sign chooses one of the two edges of the picture.
 function limit(m,b,k=1,t=1){
  const e=m.elements,x=e[k]*t+e[3],y=e[k+4]*t+e[7],z=e[k+8]*t+e[11];
  return x*(x<0?b.min:b.max).x+y*(y<0?b.min:b.max).y+z*(z<0?b.min:b.max).z+e[k+12]*t+e[15]
 }
 const {g,n,u,F}=RKIT,I=g.index.array,{uv,aLg}=g.attributes,feet=[],rest=[];
 const shoes=new THREE.Box3(),P=u.rP.value.image.data,v=new V3();
 // Match the discard in the riding shader. Keep triangles crossing a seam.
 for(let i=0;i<I.length;i+=3){
  const a=I[i],b=I[i+1],c=I[i+2];
  if(Math.max(aLg.getX(a),aLg.getX(b),aLg.getX(c))>=.98&&Math.min(uv.getY(a),uv.getY(b),uv.getY(c))<=.54)feet.push(a,b,c);
  else rest.push(a,b,c)
 }
 for(const j of new Set(feet))for(let i=0;i<=F;i++)shoes.expandByPoint(v.fromArray(P,4*(i*n+j)));
 shoes.expandByScalar(.018);
 I.set(feet);I.set(rest,feet.length);
 const shoeCount=feet.length;
 fits(rider.o,()=>limit(eye,shoes)<0?0:shoeCount);
 // The trousers are made of rings. Project only their centre line onto
 // the lower frustum plane and allow the full radius of each, including
 // the cloth over the bent knee. The straight-ahead view often misses the
 // nearest knee by less than 20 mm.
 const rows=[],leg=LEGS.geometry.attributes.position;
 for(let i=0;i<leg.count/2;i++){
  const s=leg.getX(i);
  let ring=rows.at(-1);
  if(!ring||ring.s!==s){ring={s,r:0};rows.push(ring)}
  ring.r=Math.max(ring.r,Math.hypot(leg.getY(i),leg.getZ(i)))
 }
 fits(LEGS,()=>{
  const e=eye.elements,x=e[1]+e[3],y=e[5]+e[7],z=e[9]+e[11],r=1/Math.sqrt(x*x+y*y+z*z);
  const height=p=>(x*p.x+y*p.y+z*p.z+e[13]+e[15])*r;
  for(let j=0;j<6;j+=3){
   const h=LEGJ[j],k=LEGJ[j+1],a=LEGJ[j+2],H=height(h),K=height(k),A=height(a);
   if(Math.max(H,K,A)>=0)return Infinity;
   const l=h.distanceTo(k),v=(K-H)/l,w=(A-K)/a.distanceTo(k);
   for(const row of rows){
    const u=row.s-l,t=(u+.095)/.19;
    const d=K+(Math.abs(u)<.095?.095*(w*t*t-v*(1-t)*(1-t)):u*(u<0?v:w));
    if(d>-.15&&d+row.r+(.20*row.r+.020)*Math.exp(-140*u*u)>-.002)return Infinity
   }
  }
  return 0
 });
 if(TORSO){
  TORSO.geometry.computeBoundingBox();
  fits(TORSO,g=>limit(eye,g.boundingBox)<0?0:Infinity)
 }
 // Keep the cuff first in the index so it can be drawn without the upper
 // arm. Bound both bones in each section, including the bend at the elbow.
 for(const o of bHands.children.slice(2)){
  const {position:p,aG:a}=o.geometry.attributes,I=o.geometry.index.array;
  const ranges=[.07,.14,.25,.38,.51,.66,.78,.90,1].map(end=>({end,ids:[],sides:[-1,1].map(()=>({box:new THREE.Box3(),lo:1,hi:0}))}));
  for(let i=0;i<I.length;i+=3){
   const d=Math.min(a.getX(I[i]),a.getX(I[i+1]),a.getX(I[i+2])),r=ranges.find(q=>d<=q.end);
   for(let k=i;k<i+3;k++){
    const j=I[k],s=r.sides[p.getZ(j)<0?0:1],t=a.getW(j)*2-1;
    s.box.expandByPoint(v.fromBufferAttribute(p,j));s.lo=Math.min(s.lo,t);s.hi=Math.max(s.hi,t);r.ids.push(j)
   }
  }
  let len=0;
  for(const r of ranges){I.set(r.ids,len);r.count=len+=r.ids.length;r.ids=null}
  fits(o,()=>{
   let count=0;
   for(let k=0;k<2;k++){
    nearBone.multiplyMatrices(eye,reach[2*k]);
    farBone.multiplyMatrices(eye,reach[2*k+1]);
    for(let j=ranges.length-1;j>=0&&ranges[j].count>count;j--){
     const r=ranges[j],{box,lo,hi}=r.sides[k];if(lo>hi)continue;
     let hidden=false;
     for(let h=0;h<3;h++){
      const axis=h?0:1,sign=h===2?-1:1;
      const a=limit(nearBone,box,axis,sign),b=limit(farBone,box,axis,sign);
      if(lerp(a,b,a>b?lo:hi)<0){hidden=true;break}
     }
     if(!hidden)count=r.count
    }
   }
   return count
  })
 }
}
const headlight=new THREE.SpotLight(0xfff1dc,0,34,.60,1,1.3);headlight.position.set(.785,.772,0);headlight.target.position.set(9,-.9,0);bSteer.children[0].add(headlight,headlight.target);const /* the glow of the display on the hands. A lamp is worked out by every surface of the whole town; phones work out this one only where it falls (uDl in 03b_surfaces.js) */dashLight=LITE?new THREE.Object3D():new THREE.PointLight(0xdfeaff,0,1.6,1.4);dashLight.position.set(.05,1.45,0);bSteer.children[0].add(dashLight);
// hire stands at every mapped cycle rack
const STANDS=[];{const B=[],R_=[];for(const[x,n,cap]of WST.stands){if(hAt0(x,n)||x<-800||x>670||n<-420||n>1140)continue;const k=Math.min(6,Math.max(2,Math.round(cap/3)));let a=0;{let bd=1e9;for(const l of D.lines)for(let i=2;i<l.p.length;i+=2){const ex=l.p[i]-x,en=l.p[i+1]-n;if(ex>bd||ex<-bd||en>bd||en<-bd)continue;const d=Math.hypot(ex,en);if(d<bd){bd=d;a=Math.atan2(l.p[i+1]-l.p[i-1],l.p[i]-l.p[i-2])}}}
  const S_={x,n,a,free:[]};for(let i=0;i<k;i++){const o=(i-(k-1)/2)*.95,px=x+Math.cos(a)*o,pn=n+Math.sin(a)*o;R_.push([px,pn,a+Math.PI/2]);if(rnd()<.72)B.push([px-Math.sin(a+Math.PI/2)*.13,pn+Math.cos(a+Math.PI/2)*.13,a+Math.PI/2+(rnd()>.5?Math.PI:0)])}STANDS.push(S_)}
 const all={},add=(o,m)=>{for(const k in o)for(const g of o[k])(all[k]=all[k]||[]).push(g.clone().applyMatrix4(m))},I=new THREE.Matrix4();add({...BIKE.frame,alloy:[BIKE.frame.alloy[0]],dark:[...BIKE.frame.dark,BIKE.frame.alloy[1]]},I);add(BIKE.steer,I);add(BIKE.wheel(true),new THREE.Matrix4().makeTranslation(...BIKE.FH));add(BIKE.wheel(false),new THREE.Matrix4().makeTranslation(...BIKE.RH));add(BIKE.crank,new THREE.Matrix4().makeTranslation(.02,.30,0));
 BIKEG={};for(const k in all)BIKEG[k]=bikeJoin(all[k]);const o=new THREE.Object3D();const off=BIKE.mt.lampF.clone();off.emissiveIntensity=.05;const offR=BIKE.mt.lampR.clone();offR.emissiveIntensity=.05;for(const k in all){const m=new THREE.InstancedMesh(BIKEG[k],k==='lampF'?off:k==='lampR'?offR:BIKE.mt[k],B.length);B.forEach((b,i)=>{o.position.set(b[0],hP(b[0],b[1])+.01,-b[1]);o.rotation.set(0,b[2],0);o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.castShadow=k!=='logo';m.receiveShadow=true;m.userData.x='bike';scene.add(m)}
 const st=new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-.36,0,0],[-.36,.55,0],[-.30,.74,0],[-.16,.80,0],[.16,.80,0],[.30,.74,0],[.36,.55,0],[.36,0,0]].map(p=>new V3(...p))),40,.024,10),sm=new THREE.InstancedMesh(st,steel,R_.length);R_.forEach((b,i)=>{o.position.set(b[0],hP(b[0],b[1]),-b[1]);o.rotation.set(0,b[2],0);o.updateMatrix();sm.setMatrixAt(i,o.matrix)});sm.castShadow=sm.receiveShadow=true;scene.add(sm)}
// the vehicles that stand near the start are here before anyone looks; everything in LATER follows once the ride has begun
if(SLO.full){await CARS0;await laterGo()}else laterGo();
function hAt0(x,n){hAt0.L??=D.B.filter(b=>b.k!=='canopy').map(b=>{let a=1e9,c=-1e9,d=1e9,e=-1e9;for(let i=0;i<b.p.length;i+=2){a=Math.min(a,b.p[i]);c=Math.max(c,b.p[i]);d=Math.min(d,b.p[i+1]);e=Math.max(e,b.p[i+1])}return[b,a,c,d,e]});return hAt0.L.some(([b,a,c,d,e])=>x>a&&x<c&&n>=d&&n<=e&&inPoly(pts(b.p),x,n))}
