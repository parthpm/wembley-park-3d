/* ---------- balcony decks and guarding ----------
   The slabs cast the shadows. The railings are three folded faces per tray. Resolve each
   bar over the width of a pixel, so even from across the square you see the right amount
   of daylight between them. This also leaves every balcony in place on a phone. */
{const grey=new C('#6f6c68'),o=new THREE.Object3D(),cc=new C();
 // A tray is open against the wall. The soffit and the lip remain visible from the street.
 const slab=new THREE.BoxGeometry(1,.18,1).translate(0,0,.5);
 slab.setIndex([...slab.index.array.slice(0,30)]);slab.clearGroups();
 // Less sky near the rear of the tray. The folded fascia has a narrower,
 // brighter edge. Bake this into the same small mesh shared by every deck.
 const {normal,position}=slab.attributes,tint=[];
 for(let i=0;i<position.count;i++){
  const ny=normal.getY(i),z=position.getZ(i);
  const w=ny<0?.72+.51*z:ny>0?.46+.39*z:position.getY(i)>0?1.12:.80;
  tint.push(w,w,w);
 }
 slab.setAttribute('color',new THREE.Float32BufferAttribute(tint,3));
 const deck=new THREE.InstancedMesh(slab,M(0xffffff,.81,.08,{vertexColors:true}),bal.length);
 deck.castShadow=deck.receiveShadow=true;deck.userData.x='slab';scene.add(deck);
 const panels=mergeGeometries([
  new THREE.PlaneGeometry(.99,1.10).translate(0,.61,.99),
  ...[-1,1].map(s=>new THREE.PlaneGeometry(.99,1.10).rotateY(s*Math.PI*.5).translate(s*.495,.61,.495))]);
 const vary='varying vec3 vPane,vPanel;flat varying vec3 vFace,vFinish;flat varying float vKind;';
 const guard=M(0xffffff,.42,.24,{side:2,transparent:true,depthWrite:false});
 guard.forceSinglePass=true;guard.userData.k='guard';
 patch(guard,vary,`
 vPanel=(instanceMatrix*vec4(position,1.)).xyz;
 vFace=normalize(mat3(instanceMatrix)*normal);
 float w=.99*(abs(normal.z)>.5?length(instanceMatrix[0].xyz):length(instanceMatrix[2].xyz));
 vPane=vec3(uv.x*w,position.y,w);
 vKind=floor(instanceColor.r*.5);
 vFinish=instanceColor-vec3(vKind*2.,0.,0.);
 `,vary+LMG+GREF+`
 float barBand(float x,float width,float px){
  return min(1.,width/px)*clamp((.5*(width+px)-abs(x))/min(width,px),0.,1.);
 }
 float balustrade(float x,float spacing,float width,float px){
  float d=spacing*(fract(x/spacing+.5)-.5);
  return mix(barBand(d,width,px),min(width/spacing,1.),smoothstep(.45,.92,px/spacing));
 }`,{color_fragment:`
  float x=vPane.x,y=vPane.y,w=vPane.z,px=max(.0001,fwidth(x)),py=max(.0001,fwidth(y));
  vec3 v=cameraPosition-vPanel;float dist=max(length(v),.001);v/=dist;
  float nv=abs(dot(vFace,v)),slope=abs(dot(v,vec3(vFace.z,0.,-vFace.x)))/max(nv,.16);
  float upper=barBand(y-1.12,.055,py),foot=barBand(y-.112,.062,py);
  float edge=barBand(min(x,w-x),.045,px),rails=max(upper,foot);
  float mask=max(edge,rails);
  vec3 c=vFinish,glint=vec3(0.);
  if(vKind==1.){
   // Laminated glass, with very slight variation in tilt at each upright.
   float bay=w/max(1.,floor(w/1.25+.5));
   float post=balustrade(x,bay,.013+.006*slope,px);
   float r=h21(vec2(floor(x/bay),floor(vPanel.y*.45)));
   vec3 n=normalize(vFace+vec3(0.,(r-.5)*.012,0.));
   vec3 R=reflect(-v,n),ref=railRef(vPanel+vFace*1.6,R,dist);
   float F=.069+.916*pow(1.-nv,5.);
   float opacity=min(.98,F+.145+.045*r);
   float steel=max(rails,max(edge,post));
   glint=ref*vec3(.81,.95,1.)*(F/opacity)*(1.-steel)*(1.-.32*uSK.w*(1.-uNight));
   c=mix(c*vec3(.145,.192,.212),vec3(.105,.119,.125),steel);
   mask=mix(opacity,1.,steel);
  }else if(vKind==4.){
   float uprights=balustrade(x,w/max(1.,ceil(w/1.32)),.03+.018*slope,px);
   mask=max(mask,max(uprights,balustrade(y-.055,.183,.022,py)));
  }else{
   bool fins=vKind==3.;
   float pitch=w/max(1.,ceil(w/(fins?.164:.12)));
   float steel=balustrade(x,pitch,(fins?.070:.019)+(fins?.046:.018)*slope,px);
   mask=max(mask,steel);
   if(fins)mask=max(mask,1.-smoothstep(.205-py,.205+py,y));
   float edgeLit=balustrade(x+.008,pitch,.007,px);
   c*=mix(.76,1.26,edgeLit);
  }
  if(mask<.007)discard;
  c*=.74+.26*smoothstep(.09,.4,y);
  c+=.095*barBand(y-1.14,.012,py);
  diffuseColor=vec4(c,mask);`,
  emissivemap_fragment:'totalEmissiveRadiance+=glint;'});
 const solids=mergeGeometries([new THREE.BoxGeometry(1,1.15,.06).translate(0,.55,.97),
  ...[-1,1].map(s=>new THREE.BoxGeometry(.019,1.15,.94).translate(.49*s,.55,.47))]);
 const sets=[[],[],[]];
 bal.forEach((b,i)=>{
  const[x,y,n,a,w,c,k,d,sc]=b;
  o.position.set(x,y,-n);o.rotation.set(0,a,0);o.scale.set(w,1,d);o.updateMatrix();
  deck.setMatrixAt(i,o.matrix);
  if(sc)cc.set(sc);
  else if(k===0||k>2)cc.set(c).multiplyScalar(.82).lerp(grey,.18);
  else cc.set(k===2?c:'#c9c7c0');
  cc.lerp(grey,.33*Math.max(0,1.-cc.g*8.));
  deck.setColorAt(i,cc);
  sets[k>2?0:k].push(i);
 });
 sets.forEach((a,k)=>{
  if(!a.length)return;
  const solid=k===2,m=new THREE.InstancedMesh(solid?solids:panels,solid?M(0xffffff,.7):guard,a.length);
  a.forEach((j,i)=>{
   deck.getMatrixAt(j,o.matrix);m.setMatrixAt(i,o.matrix);
   const b=bal[j];cc.set(b[5]);
   // Red is linear and lies in [0,1]. Higher bits carry the kind of railing
   // through the same instance buffer when the visible cells are packed.
   if(!solid)cc.r+=b[6]*2;
   m.setColorAt(i,cc);
  });
  m.castShadow=solid;m.receiveShadow=true;m.userData.x='bal'+k;scene.add(m);
 });
}
