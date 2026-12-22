/* ---------- life, part 2b: dogs ----------
   The body modelled for the crowd's dogs (17a_crowd.js), smoothed, given a coat, loose ears, a webbing collar with a tag, wet eyes, and legs that bend: a four-beat walk that opens
   into a gallop. The coat is drawn as twelve thin layers of hair round the body when a dog is near. Three coats: long and golden, short and black, woolly and white.
   It takes the place of the old model in the same instanced mesh, so every dog in the park has it. */
const LDOG=LPROP&&typeof DOGM!=='undefined'?await(async()=>{const raw=k=>bytes(DOGM[k]).buffer,P0=Float32Array.from(new Int16Array(raw('p')),v=>v/1e4),I0=Array.from(new Uint16Array(raw('i')));
 // one round of Loop's smoothing
 const loop=(P,I)=>{const n=P.length/3,E=new Map(),nb=Array.from({length:n},()=>new Set()),key=(a,b)=>a<b?a*1e5+b:b*1e5+a,out=[...P],bd=new Set();for(let t=0;t<I.length;t+=3)for(let k=0;k<3;k++){const a=I[t+k],b=I[t+(k+1)%3],c=I[t+(k+2)%3],q=key(a,b),e=E.get(q);nb[a].add(b);nb[b].add(a);if(e)e.o.push(c);else E.set(q,{a,b,o:[c],i:0})}
  for(const e of E.values()){e.i=out.length/3;for(let k=0;k<3;k++)out.push(e.o.length===2?(P[e.a*3+k]+P[e.b*3+k])*.375+(P[e.o[0]*3+k]+P[e.o[1]*3+k])*.125:(P[e.a*3+k]+P[e.b*3+k])/2);if(e.o.length!==2){bd.add(e.a);bd.add(e.b)}}
  for(let v=0;v<n;v++){if(bd.has(v))continue;const m=nb[v].size,b=m===3?3/16:3/(8*m);for(let k=0;k<3;k++){let s=0;for(const q of nb[v])s+=P[q*3+k];out[v*3+k]=P[v*3+k]*(1-m*b)+s*b}}
  const J=[];for(let t=0;t<I.length;t+=3){const[a,b,c]=[I[t],I[t+1],I[t+2]],x=E.get(key(a,b)).i,y=E.get(key(b,c)).i,z=E.get(key(c,a)).i;J.push(a,x,z,x,b,y,z,y,c,x,y,z)}return[new Float32Array(out),J]};
 const geo=(P,I)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g},[P1,I1]=loop(P0,I0),body=geo(P1,I1),shell=geo(P1.slice(0,P0.length),I0);
 // aK: 0 coat, 1 eye, 2 nose, 3 collar, 4 tag, 5 ear; second: how far down the ear
 const L=[],add=(g,k,f)=>{g=g.index?g.toNonIndexed():g;const p=g.attributes.position,a=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){a[i*2]=k;a[i*2+1]=f?f(p.getX(i),p.getY(i),p.getZ(i)):0}g.setAttribute('aK',new THREE.BufferAttribute(a,2));g.deleteAttribute('uv');L.push(g)};add(body,0);
 for(const s of[-1,1]){add(new THREE.SphereGeometry(.0105,12,9).translate(.438,.6225,s*.0325),1);
  // an ear: a soft leaf hung from the side of the skull, folded over at the top
  const n=9,m=7,Q=[],J=[];for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){const t=i/n,u=j/m*2-1,w=.036*Math.sin(Math.min(1,t*1.5+.22)*1.5708)*Math.sqrt(Math.max(0,1-Math.pow(t,3.2)))+.001,fold=Math.sin(Math.min(1,t*2.6)*1.5708);Q.push(.362+u*w+.012*t,.668+.014*Math.sin(Math.min(1,t*3)*Math.PI)-.112*Math.max(0,t-.06)*(1+.1*u),s*(.046+.026*fold-.010*t+.006*u*u*(1-t)+.004*(1-u*u)))}for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*(m+1)+j,b=a+m+1;J.push(...(s>0?[a,a+1,b,b,a+1,b+1]:[a,b,a+1,b,b+1,a+1]))}add(geo(new Float32Array(Q),J),5,(x,y)=>clamp((.668-y)/.11,0,1))}
 add(new THREE.SphereGeometry(.0165,12,8).scale(.82,.80,1.08).translate(.536,.581,0),2);
 {const b=new THREE.CylinderGeometry(.0735,.0755,.024,26,1,true);b.rotateZ(-1.5708).rotateZ(.85);b.scale(1,1,.92);b.translate(.292,.535,0);add(b,3);add(new THREE.CylinderGeometry(.0125,.0125,.002,14).rotateX(1.5708).rotateY(1.2).translate(.342,.468,0),4);add(new THREE.BoxGeometry(.012,.020,.026).translate(.246,.600,0),4)}
 const g=mergeGeometries(L),cap=DOGS.cap,aS=new THREE.InstancedBufferAttribute(new Float32Array(cap),1).setUsage(THREE.DynamicDrawUsage);g.setAttribute('aG',DOGS.a);g.setAttribute('aS',aS);
 /* how a dog moves. ph: strides done, s: speed in metres a second. Each foot stays put while it carries weight: the leg swings back exactly as fast as the body goes forward */
 const MOVE=`float gFl;mat2 r2(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
 void dog(inout vec3 p,inout vec3 n,float ph,float s,float sc,float kd,float ear){vec3 q=p;float hd=step(q.x,-.02),sd=step(0.,q.z),run=smoothstep(2.2,3.4,s),mv=smoothstep(.06,.45,s);
  float off=mix(hd*.0+(1.-hd)*.25+sd*.5,hd*.5+sd*.10,run),f=fract(ph+off),d=mix(.62,.36,run),L=.40*sc,A=asin(min(.62,mix(.62,1.25,run)*d*.5/L))*mv;
  float st=f<d?1.-2.*f/d:-cos((f-d)/(1.-d)*3.14159),sw=f<d?0.:sin((f-d)/(1.-d)*3.14159);float th=A*st+(hd>.5?-.02:.02)*run,kn=sw*mv*mix(.85,1.25,run);
  float w=smoothstep(.43,.30,q.y)*smoothstep(.010,.034,abs(q.z));if(q.x<-.262)w*=smoothstep(.40,.34,q.y);
  if(w>0.){vec2 pv=hd>.5?vec2(-.195,.40):vec2(.175,.40),kv=hd>.5?vec2(-.250,.185):vec2(.172,.205);float k=smoothstep(kv.y+.05,kv.y-.03,q.y);mat2 K=r2((hd>.5?-kn*.9:-kn)*k);vec2 o=kv+K*(p.xy-kv);vec3 nn=n;nn.xy=K*nn.xy;mat2 H=r2(th*w);o=pv+H*(o-pv);nn.xy=H*nn.xy;p.xy=mix(p.xy,o,step(.001,w));n=nn;}
  float up=1.-w;/* the back rises and falls twice a stride; in a gallop it bends */p.y+=up*mv*(mix(.010*cos(ph*12.566),.035*sin(ph*6.2832),run));float bend=run*mv*.16*sin(ph*6.2832);{mat2 R=r2(bend*q.x*2.2*up);p.xy=vec2(p.x,.45)+(R*vec2(0.,p.y-.45));}
  float hv=smoothstep(.24,.36,q.x)*smoothstep(.42,.50,q.y);if(hv>0.){mat2 R=r2(hv*(mv*.07*sin(ph*12.566+.8)-run*.18+(1.-mv)*.05*sin(uTime*.9+kd*2.)));p.xy=vec2(.27,.50)+R*(p.xy-vec2(.27,.50));n.xy=R*n.xy;float tw=hv*(1.-mv)*.35*sin(uTime*.37+kd*4.);float c=cos(tw),z=sin(tw);vec2 h=p.xz-vec2(.27,0.);p.xz=vec2(.27,0.)+vec2(h.x*c-h.y*z,h.x*z+h.y*c);n.xz=vec2(n.x*c-n.z*z,n.x*z+n.z*c);}
  float tl=smoothstep(-.262,-.50,q.x)*step(.30,q.y);if(tl>0.){float a=tl*(.55+.25*run)*sin(uTime*(8.+kd)+q.x*4.)*(1.-.6*run);p.z+=(.262+q.x)*-a;}
  if(ear>.001){float a=ear*(mv*.10*sin(ph*12.566+1.6)+run*.55*(.5+.5*sin(ph*6.2832)));p.y+=a*.075;p.x-=a*.05;p.z+=sign(q.z)*a*.035;}
 }`,VS=`attribute vec2 aK,aG;attribute float aS;varying vec2 vK;varying vec3 vO,vNo,vWp;varying float vG;\n`,
 COAT=`float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
 float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
 // which way the hair lies: back and down, and how long it is there, as a share of the coat's length
 vec3 lie(vec3 q){return normalize(vec3(-1.,-.35-.9*smoothstep(.52,.30,q.y),sign(q.z)*.12));}
 float len(vec3 q,float k){float face=smoothstep(.33,.42,q.x),leg=smoothstep(.27,.16,q.y),l=mix(1.,.16,max(face,leg));l*=1.+.55*smoothstep(.10,.24,q.x)*smoothstep(.50,.40,q.y)*(1.-face);l*=1.+.8*smoothstep(-.27,-.36,q.x)*step(.3,q.y);l*=1.+.5*smoothstep(.40,.33,q.y)*smoothstep(.27,.33,q.y);if(k>.5&&k<1.5)l=mix(l,.8,.6);return l;}
 vec3 coat(vec3 q,float k){vec3 s=lie(q);float a=n3(q*vec3(34.,60.,60.)),b=n3((q-s*dot(q,s)*.82)*420.);vec3 c;
  if(k<.5){c=mix(vec3(.30,.165,.065),vec3(.47,.315,.155),a);c=mix(c,vec3(.58,.46,.30),max(smoothstep(.38,.27,q.y)*.6,smoothstep(-.28,-.4,q.x)*.5));c*=1.-.25*smoothstep(.30,.42,q.x)*smoothstep(.60,.66,q.y);}
  else if(k<1.5){c=vec3(.020,.018,.016)*(1.+a);float ch=smoothstep(.16,.23,q.x)*smoothstep(.47,.41,q.y)*smoothstep(.075,.03,abs(q.z)),pw=smoothstep(.085,.06,q.y+.02*a);c=mix(c,vec3(.58,.55,.50),max(ch,pw));c=mix(c,vec3(.24,.11,.04),smoothstep(.47,.52,q.x)*smoothstep(.60,.57,q.y)*.8);}
  else{c=mix(vec3(.50,.465,.41),vec3(.66,.63,.57),a);float pt=smoothstep(.56,.66,n3(q*vec3(8.,7.,11.)+3.7));c=mix(c,vec3(.19,.115,.070)*(.8+.5*a),pt*smoothstep(.2,.3,q.y));}
  return c*(.62+.62*b);}`;
 const m=M(0xffffff,.78),FOG={'color_fragment':`vec3 q=vO;float k=vG;diffuseColor.rgb=coat(q,k);float ro=.72;
  if(vK.x>4.5){diffuseColor.rgb*=k<.5?vec3(.74,.62,.52):vec3(.82);if(!gl_FrontFacing)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.40,.22,.18),.6);}
  else if(vK.x>3.5){diffuseColor.rgb=vec3(.52,.50,.46);ro=.32;}
  else if(vK.x>2.5){float w=step(.5,fract((q.y+q.z)*240.));diffuseColor.rgb=(k<.5?vec3(.30,.035,.03):k<1.5?vec3(.05,.16,.20):vec3(.035,.05,.13))*(.8+.35*w);ro=.8;}
  else if(vK.x>1.5){diffuseColor.rgb=vec3(.013)*(.7+.8*n3(q*900.));ro=.30;}
  else if(vK.x>.5){float d=length(q.xy-vec2(.4465,.6240));diffuseColor.rgb=mix(vec3(.006),vec3(.10,.045,.018),smoothstep(.0036,.0046,d)*(1.-smoothstep(.0074,.0084,d)));ro=.07;}
  else{/* the lips, and shade under the eyes and between the toes */diffuseColor.rgb*=1.-.75*smoothstep(.0045,.001,abs(q.y-(.553-.05*(q.x-.47))))*smoothstep(.435,.46,q.x);diffuseColor.rgb*=1.-.45*smoothstep(.024,.012,length(vec2(q.x-.438,q.y-.6215)))*step(.02,abs(q.z));diffuseColor.rgb*=1.-.5*step(q.y,.03)*step(.75,abs(sin(q.z*260.)));}
  diffuseColor.rgb*=.55+.45*smoothstep(.02,.40,q.y+.25*max(vNo.y,0.));`,'roughnessmap_fragment':'float roughnessFactor=mix(ro,ro*.55,uWet*step(vK.x,.5));','aomap_fragment':'float gvis=.85;'+VIS};
 patch(m,VS+'uniform float uTime;\n'+MOVE,'',LMG+'varying vec2 vK;varying vec3 vO,vNo,vWp;varying float vG;\n'+COAT,FOG);
 const vtx=(s,extra)=>s.vertexShader.replace('#include <beginnormal_vertex>',`vec3 dP=position,objectNormal=normal;vK=aK;vO=position;vNo=normal;vG=floor(aG.y+.01);${extra}dog(dP,objectNormal,aG.x,aS,length(instanceMatrix[0].xyz),vG,aK.x>4.5?aK.y:0.);`).replace('#include <begin_vertex>','vec3 transformed=dP;vWp=(instanceMatrix*vec4(dP,1.)).xyz;');
 // the coat lifts the outline a little even without its layers
 const LEN='(vG<.5?.024:vG<1.5?.006:.019)',puff=`if(aK.x<.5)dP+=normal*${LEN}*len(position,vG)*.30;`;
 {const f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);s.vertexShader=COAT+'\n'+s.vertexShader;s.vertexShader=vtx(s,puff)};m.customProgramCacheKey=()=>'dog2'}m.side=2;
 const dm=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,side:2});dm.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader=COAT+'\n'+VS+'uniform float uTime;\n'+MOVE+'\n'+s.vertexShader.replace('#include <beginnormal_vertex>','').replace('#include <begin_vertex>',`vec3 dP=position,oN=normal;vK=aK;vO=position;vNo=normal;vWp=position;vG=floor(aG.y+.01);${puff}dog(dP,oN,aG.x,aS,length(instanceMatrix[0].xyz),vG,aK.x>4.5?aK.y:0.);vec3 transformed=dP;`)};dm.customProgramCacheKey=()=>'dog2D';
 // the dogs already out there change coat only when none of them is near and in view, and not before the card knows the new one (pre: an empty herd that is prepared with everything else)
 let pre=null;const swap=()=>{DOGS.m.geometry=g;DOGS.m.material=m;DOGS.m.customDepthMaterial=dm;if(pre){scene.remove(pre);pre=null}};
 if(!SLO.on)swap();else{pre=new THREE.InstancedMesh(g,m,1);pre.instanceMatrix.setUsage(THREE.DynamicDrawUsage);pre.count=0;pre.frustumCulled=false;pre.customDepthMaterial=dm;pre.castShadow=DOGS.m.castShadow;pre.receiveShadow=DOGS.m.receiveShadow;if(DOGS.m.instanceColor)pre.setColorAt(0,new C());pre.userData.live=1;scene.add(pre)}
 /* hair */
 const NL=12,NN=3,CP=NL*NN,sg=new THREE.BufferGeometry();{const a=shell.attributes.position.count,K_=new Float32Array(a*2);sg.setIndex(shell.index);sg.setAttribute('position',shell.attributes.position);sg.setAttribute('normal',shell.attributes.normal);sg.setAttribute('aK',new THREE.BufferAttribute(K_,2))}
 const hG=new THREE.InstancedBufferAttribute(new Float32Array(CP*2),2),hS=new THREE.InstancedBufferAttribute(new Float32Array(CP),1),hL=new THREE.InstancedBufferAttribute(new Float32Array(CP*2),2);sg.setAttribute('aG',hG);sg.setAttribute('aS',hS);sg.setAttribute('aL',hL);
 const fm=M(0xffffff,.85);patch(fm,VS+'attribute vec2 aL;varying vec2 vL;uniform float uTime;\n'+MOVE,'',LMG+'varying vec2 vK,vL;varying vec3 vO,vNo,vWp;varying float vG;\n'+COAT,{'color_fragment':`vec3 q=vO,s=lie(q);float k=vG,h=vL.x,ln=${LEN}*len(q,k);
  // each hair grows from its root and leans the way the coat lies: look up the root under this point
  vec3 rt=q-s*(k<1.5?1.25:.35)*h*h*ln-(k>1.5?.006*h*vec3(sin(q.y*210.+q.z*90.),sin(q.x*190.),cos(q.x*170.+q.y*150.)):vec3(0.));float fr=k<.5?410.:k<1.5?520.:370.,cl=n3(rt*fr*.16),a=n3(rt*fr)*.72+cl*.28;if(ln<.0022||a<.36+.42*h||vL.y<.5&&h21(gl_FragCoord.xy)>vL.y*2.)discard;
  diffuseColor.rgb=coat(rt,k)*mix(.50,1.32,pow(h,.8))*(.85+.3*cl)*(.55+.45*smoothstep(.02,.40,q.y+.25*max(vNo.y,0.)));`,'roughnessmap_fragment':'float roughnessFactor=mix(.82,.5,uWet);','aomap_fragment':'float gvis=.85;'+VIS,'emissivemap_fragment':'{vec3 V=normalize(cameraPosition-vWp);float bk=pow(max(dot(-V,uSunD),0.),3.);totalEmissiveRadiance+=diffuseColor.rgb*uSunC*bk*.16*vL.x;}'});
 {const f=fm.onBeforeCompile;fm.onBeforeCompile=s=>{f(s);s.vertexShader=COAT+'\n'+vtx(s,`vL=aL;{float l=${LEN}*len(position,vG);dP+=(normal*(.30+.62*aL.x)+lie(position)*.55*aL.x*aL.x)*l;}`)};fm.customProgramCacheKey=()=>'dogfur'}
 const F_=new THREE.InstancedMesh(sg,fm,CP);F_.frustumCulled=false;F_.receiveShadow=true;F_.castShadow=false;F_.userData.live=1;F_.count=0;F_.visible=false;scene.add(F_);
 // after everyone has walked their dog: how fast is each going, and which are near enough for hair
 const was=Array.from({length:cap},()=>[0,0,0]),nw=Array.from({length:cap},()=>[0,0,0]);let wn=0;
 const tick=dt=>{const A=DOGS.m.instanceMatrix.array,n=DOGS.n,cx=cam.position.x,cy=cam.position.y,cz=cam.position.z;let c=0;if(pre){let near=false;for(let i=0;i<n&&!near;i++){const x=A[i*16+12],z=A[i*16+14];near=(x-cx)**2+(z-cz)**2<4900&&camSees(x,A[i*16+13]+.4,z,1.5)}if(near)return;swap()}for(let i=0;i<n;i++){const x=A[i*16+12],z=A[i*16+14];let b=1.2,s=0;for(let j=0;j<wn;j++){const d=Math.hypot(was[j][0]-x,was[j][1]-z);if(d<b){b=d;const v=dt>0?Math.min(8,d/dt):was[j][2];s=was[j][2]+(v-was[j][2])*(1-Math.exp(-dt*8))}}nw[i][0]=x;nw[i][1]=z;nw[i][2]=s;aS.array[i]=s;
   const d=Math.sqrt((x-cx)**2+(z-cz)**2+(A[i*16+13]+.4-cy)**2);if(d<11&&c+NL<=CP&&camSees(x,A[i*16+13]+.4,z,1)){const fade=clamp((11-d)/2,0,1);for(let l=0;l<NL;l++){for(let q=0;q<16;q++)F_.instanceMatrix.array[c*16+q]=A[i*16+q];hG.array[c*2]=DOGS.a.array[i*2];hG.array[c*2+1]=DOGS.a.array[i*2+1];hS.array[c]=s;hL.array[c*2]=(l+1)/NL;hL.array[c*2+1]=fade;c++}}}
  for(let i=0;i<n;i++){was[i][0]=nw[i][0];was[i][1]=nw[i][1];was[i][2]=nw[i][2]}wn=n;aS.needsUpdate=true;F_.count=c;F_.visible=c>0;if(c){F_.instanceMatrix.needsUpdate=hG.needsUpdate=hS.needsUpdate=hL.needsUpdate=true}};
 return{tick,fur:F_,tris:I1.length/3}})():null;
