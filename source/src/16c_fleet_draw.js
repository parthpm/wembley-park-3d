/* ---------- drawing the fleet: moving and parked vehicles share one set of instances per model, so detail changes by a dither, never by a pop ---------- */
const PKC=[];// parked: matrix, wheel matrices, model, colour, sheet row
{// the street file lays the parked cars out; the whole fleet then takes those places
 const o=new THREE.Object3D();for(const p of PARKED){const mod=MOD[rnd()<.09?KIND('van'):rnd()<.03?KIND('taxi')<0?KIND('hatch'):KIND('taxi'):pickCar()],D_=dress(mod),g_=1.6,f=hT(p[0]+Math.cos(p[2])*g_,p[1]+Math.sin(p[2])*g_)-hT(p[0]-Math.cos(p[2])*g_,p[1]-Math.sin(p[2])*g_),up=p[4]||0;
  o.position.set(p[0],hT(p[0],p[1])+.012+(up?.055:0),-p[1]);o.rotation.set(up*.034,p[2]+(rnd()-.5)*.035,Math.atan2(f,2*g_),'YXZ');o.updateMatrix();const W=[],st=(rnd()-.5)*(rnd()<.3?.7:.12);for(let k=0;k<4;k++){const f_=k<2,s=k&1?-1:1,m=new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0,(f_?st:0)+(s!==mod.side?Math.PI:0),rnd()*6.28,'YXZ'));m.setPosition(f_?mod.ff:mod.ff-mod.wb,mod.wr,s*mod.tr);W.push(m.premultiply(o.matrix))}
  PKC.push({m:o.matrix.clone(),W,mod,...D_,x:o.position.x,y:o.position.y,z:o.position.z,a:p[2]})}}
/* how large the body is, is asked for once here: the taxi is made here and brings no box with it. When the drone comes near (flyPush) its corners have long been let go of, a box round nothing is not a number, and the drone was nowhere from then on */
const fleetMesh=q=>{if(!q.body.boundingBox)q.body.computeBoundingBox();q.ok=q.near?0:1;q.nr??={value:0};const n=VT.filter(c=>c.mod===q).length+PKC.filter(c=>c.mod===q).length,near=Math.min(n,70),mk=(g,k,lit,mat=q.mat)=>{const h=new THREE.BufferGeometry();for(const a in g.attributes)h.setAttribute(a,g.attributes[a]);if(g.index)h.setIndex(g.index);const m=new THREE.InstancedMesh(h,mat,Math.max(1,k));if(lit){m.lit=new THREE.InstancedBufferAttribute(new Float32Array(Math.max(1,k)*3),3);h.setAttribute('aB',m.lit);m.lit.setUsage(THREE.DynamicDrawUsage)}m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;m.count=0;for(let i=0;i<k;i++)m.setColorAt(i,K('#ffffff'));m.userData.live=1;scene.add(m);return lit?shMesh(m,[m.lit]):m};
 q.cap=near;q.mb=mk(q.body,near,1);q.ml=mk(q.lod,n,1);if(q.near)q.ml.geometry.userData.carLod=1;
 // Rigid poses with the origin at the axles. Include their offset from
 // the geometric centre and a margin for the light fittings.
 if(!q.lod.boundingSphere)q.lod.computeBoundingSphere();
 if(!q.lod.boundingBox)q.lod.computeBoundingBox();
 const {min,max}=q.lod.boundingBox;
 q.ml.reachBox=[(min.x+max.x)*.5,(min.y+max.y)*.5,(min.z+max.z)*.5,
   (max.x-min.x)*.5,(max.y-min.y)*.5,(max.z-min.z)*.5];
 const ball=q.lod.boundingSphere;
 q.ml.reachR=ball.radius+ball.center.length()+.65;
 q.mw=q.wheel?mk(q.wheel,near*(q.nw||4)):null;if(q.mw&&KEPT_ON)shMesh(q.mw,[]);
 // Bodies and wheels nearby can be hidden separately. Keep all rows
 // in the shadow pass, including those just behind the handlebars.
 if(!Q.has('fullfleet')){
  vehicleRows(q.mb,q.body);
  if(q.mw)vehicleRows(q.mw,q.wheel)
 }
 if(q.sign){const g=q.sign.clone();q.mr=new THREE.InstancedBufferAttribute(new Float32Array(Math.max(1,n)),1);g.setAttribute('aR',q.mr);q.ms=new THREE.InstancedMesh(g,q.signM,Math.max(1,n));q.ms.frustumCulled=false;q.ms.receiveShadow=true;q.ms.count=0;q.ms.userData.live=1;scene.add(q.ms)}};
for(const q of MOD)if(!q.late)fleetMesh(q);
/* The middle shape is always there. A failed or slow file must hold up neither the ride nor other models. Variants share one request and one fade. */
const nearIn=async q=>{const S=MOD.filter(m=>m.nr===q.nr);for(const m of S)await m.near();for(const m of S){for(const[i,g]of[[m.mb,m.body],[m.mw,m.wheel]])if(i)carIn(i.geometry,g);m.ok=1}q.nr.value=window.PLAY?1:0};
const carAsk=q=>q.nr.loading??=nearIn(q).catch(()=>{q.nr.retry=performance.now()+15000}).finally(()=>{q.nr.loading=null});
/* vehicles that stand apart from traffic and car parks (the police carriers of a match day): on() says whether they are there now */const STILL_=[];
const carsNear=(x,z,r,v)=>{const D=new Map(),flight=SLO.flight();for(const[L,k]of[[PKC,0],[VT,v],[STILL_,0]])for(const c of L){if(c.on&&!c.on())continue;const d=(flight?Math.sqrt(flight(c.x,c.y??0,c.z)):Math.hypot(c.x-x,c.z-z))-k;if(c.mod.near&&!c.mod.ok&&!c.mod.nr.loading&&!(c.mod.nr.retry>performance.now())&&d<r&&d<(D.get(c.mod)??1e9))D.set(c.mod,d)}return[...D.entries()].sort((a,b)=>a[1]-b[1]).map(e=>e[0])};
// in the first picture (from the saddle, looking south down Olympic Way): within reach of the detailed version, inside a wide screen's view, no building in between
const seen0=(x,n,y)=>{const a=-13.2,b=596,L=Math.hypot(x-a,n-b),y0=hT(a,b)+1.8;if(L>44||L>9&&(b-n)<L*.56)return false;for(let t=1;t<L-2;t+=.8){const k=t/L;if(bldTop(lerp(a,x,k),lerp(b,n,k))>lerp(y0,y+1.7,k))return false}return true},
CARS0=Promise.all(MOD.filter(q=>q.near&&LITE<2&&(SLO.full||PKC.some(c=>c.mod===q&&seen0(c.x,-c.z,c.y))||VT.some(c=>c.mod===q&&Math.hypot(c.x+13.2,c.z+596)<60))).map(carAsk));
/* the full shape is drawn from 40 m on. A model's file is asked for a few metres before that, or three seconds, and those that move get 15 m more; it takes over by a dither whenever it comes. Nobody loads a model that never comes near */
const carsCome=async()=>{for(;;){if(MOD.every(q=>q.ok||!q.near))break;const p=SLO.eye(),q=window.PLAY&&!document.hidden&&carsNear(p.x,p.z,SLO.reach(46,3),15)[0];if(!q){await new Promise(r=>setTimeout(r,400));continue}carAsk(q);await calm()}};
if(LITE<2)LATER.push(async()=>{if(!SLO.full)return void carsCome();for(const q of MOD)if(q.near&&!q.ok)await carAsk(q)});
LATER.unshift(async()=>{/* a program of their own, which must not be one of those the ride waits for */while(!SLO.full&&!window.PLAY)await calm();for(const f of CARLATE.splice(0)){f();await calm()}});
/* what a vehicle does to the road: a soft dark patch under it, and at night the pool of its headlamps and the red of its tail lamps */
const roadFX=(()=>{const n=VT.length+PKC.length,pl=new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),mk=(k,mat,z)=>{const m=new THREE.InstancedMesh(pl,mat,k);m.frustumCulled=false;m.count=0;m.renderOrder=z;m.userData.live=1;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(m);return m},vs='varying vec2 vU;varying float vD;void main(){vU=uv*2.-1.;vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);vD=-p.z;gl_Position=projectionMatrix*p;}',base={transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:vs};
/* 0 the shade under a car, 1 the light of its lamps on the road, 2 the red of its tail lights: one program */
 const fs=`varying vec2 vU;varying float vD;uniform float uNight,uWet;uniform int uFx;void main(){if(uFx==0){vec2 a=abs(vU);float d=length(max(a-vec2(.62,.52),0.)/vec2(.38,.48));float k=1.-smoothstep(0.,1.,d);gl_FragColor=vec4(0.,0.,0.,k*k*.80*smoothstep(110.,60.,vD));}
else if(uFx==1){float x=vU.x*.5+.5;float l=0.;for(int i=0;i<2;i++){float o=(float(i)*2.-1.)*.17;float w=.20+x*.55;float z=(vU.y-o)/w;l+=exp(-z*z*2.2)*(.55+.45*exp(-pow((x-.26)*6.,2.)));}float f=smoothstep(0.,.05,x)*exp(-x*3.6)*smoothstep(1.,.75,x);gl_FragColor=vec4(vec3(1.,.94,.84)*l*f*uNight*.13*smoothstep(1.,.55,abs(vU.y))*mix(1.,.7,uWet),1.);}
else{/* two soft spots under the lamps, gone within two metres: a longer patch is cut off wherever the road rises */float x=.5-vU.x*.5,o=abs(vU.y)-.52;float k=exp(-o*o*9.)*exp(-x*mix(5.,3.4,uWet))*smoothstep(0.,.16,x)*smoothstep(1.,.45,x)*smoothstep(1.,.7,abs(vU.y));gl_FragColor=vec4(vec3(1.,.05,.02)*k*uNight*.017*(1.+.5*uWet),1.);}}`,fx=(k,o)=>new THREE.ShaderMaterial({...base,...o,uniforms:{uNight:U.uNight,uWet:U.uWet,uFx:{value:k}},fragmentShader:fs});
 const dark=mk(n,fx(0,{}),1),beam=mk(VT.length,fx(1,{blending:THREE.AdditiveBlending}),2),red=mk(VT.length,fx(2,{blending:THREE.AdditiveBlending}),2);return{dark,beam,red}})();
const _fm=new THREE.Matrix4(),_fs=new THREE.Matrix4();
function fxPut(m,bm,x,y,sx,sz){if(m.count>=m.instanceMatrix.count)return;_fs.makeScale(sx,1,sz);_fs.setPosition(x,y,0);_fm.multiplyMatrices(bm,_fs);m.setMatrixAt(m.count++,_fm)}
let _fT=0;function fleetStart(){const t_=performance.now(),dt_=Math.min(.05,(t_-_fT)/1e3);_fT=t_;for(const q of MOD){if(q.late)continue;if(q.nr.value>0)q.nr.value=Math.max(0,q.nr.value-dt_/.7);q.mb.count=q.ml.count=q.mb.ns=q.ml.ns=0;if(q.mw)q.mw.count=q.mw.ns=0;if(q.ms)q.ms.count=0}roadFX.dark.count=roadFX.beam.count=roadFX.red.count=0;
 const p=cam.position;for(const c of PKC){const dx=c.x-p.x,dz=c.z-p.z,d2=dx*dx+dz*dz;if(d2>176400)continue;const d=Math.sqrt(d2+(c.y-p.y)**2);if(!camSees(c.x,c.y+1,c.z,d<60&&!KEPT.on?10:4))continue;if(fleetPut(c.mod,c.m,c.col,c.row,d,0,0,0,null))for(const w of c.W)c.mod.mw.setMatrixAt(c.mod.mw.count++,w)}}
/* returns true when the detailed body is drawn, so its own wheels are wanted */
function fleetPut(q,bm,col,row,d,lamp,l,r,c){if(q.late)return false;let near=d<40.6&&q.ok===1;if(near&&q.mb.count>=q.cap)near=false;const far=d>35||!near||q.nr.value>0,e=bm.elements,sh=(c||!KEPT.on)&&shSees(e[12],e[13]+1.5,e[14],q.len*.5+3);const put=(m,b)=>{const i=m.count++;m.setMatrixAt(i,bm);m.setColorAt(i,col);m.lit.setXYZ(i,lamp+b,l,r);if(sh)shFirst(m,i)};if(near)put(q.mb,far?4:0);if(far)put(q.ml,near?8:0);if(q.ms&&d<(q.k==='bus'||q.k==='van'?170:60)){q.mr.setX(q.ms.count,row);q.ms.setMatrixAt(q.ms.count++,bm)}
 if(d<110)fxPut(roadFX.dark,bm,(q.x0+q.x1)/2,.035,(q.x1-q.x0)*1.10,q.nw===2?1.0:q.w*2.45);if(c&&U.uNight.value>.05&&d<130){fxPut(roadFX.beam,bm,q.x1+10.6,.05,22,q.nw===2?5:9);fxPut(roadFX.red,bm,q.x0-1.1,.07,2.4,2.8)}return near}
function fleetEnd(){
 const screen=carsToDraw&&OCC.n&&CUT.screen(cam);
 carsToDraw=false;
 for(const q of MOD){
  if(q.late)continue;
  const m=q.ml;m._detailCount=undefined;
  if(screen&&m.count>m.ns){
   if(THIN.on&&(!THIN.G.has(m.geometry)||THIN.G.get(m.geometry))){
    visibleCars(m,screen,cam.position,q.k==='bus'||q.k==='van'?180:145,true);
    detailRows(m)
   }
   visibleCars(m,screen,cam.position,46)
  }
  for(const m of[q.mb,q.ml,q.mw]){
   if(!m)continue;
   // An empty eye draw can still be the first detail request, or the
   // frame that refreshes the choice shared by this model.
   m.visible=m.count>0||m._detailCount>0;
   if(m.shA)shShut(m);
   if(!m.count)continue;
   sendNew(m.instanceMatrix,m.count*16);if(m!==q.mw){sendNew(m.instanceColor,m.count*3);sendNew(m.lit,m.count*m.lit.itemSize)}}if(q.ms){q.ms.visible=q.ms.count>0;if(q.ms.count){sendNew(q.ms.instanceMatrix,q.ms.count*16);sendNew(q.mr,q.ms.count*q.mr.itemSize)}}}for(const k in roadFX){const m=roadFX[k];m.visible=m.count>0;if(m.count)sendNew(m.instanceMatrix,m.count*16)}}
_s=1779888549;// one more parked car than before Canada Gardens was built: the dice go back to where they lay, so the people stay who and where they were
