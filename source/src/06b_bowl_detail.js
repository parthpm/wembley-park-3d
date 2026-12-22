/* ---------- inside the bowl on match day: pitch, goals, boards ----------
   Pitch frame: X = x (east), Z = n+5 (north), origin on the centre spot; three.js position = (X, y, 5-Z).
   Every word on the boards and ribbons is read off photographs of the Emirates FA Cup Final, 16 May 2026 (Chelsea v Manchester City): Emirates, Emirates FA CUP, Mitre, cognizant, Carling, ClearScore, Thomas Lyte, EE, CONNECTED BY EE. */
const PY=PIT+.03,BOWL=new THREE.Group();BOWL.userData.live=1;scene.add(BOWL);
const MDATA=new Promise(r=>{const s=document.createElement('script');s.src='wembley-match.js';s.onload=()=>r(window.WMATCH);s.onerror=()=>r(null);document.head.append(s)});
players.length=0; // the old 22 and their ball: replaced by 17d/17e
const uNet={value:new THREE.Vector4(0,0,0,0)},uNetT={value:9},uFlood={value:0};
// floodlight on anything in the bowl: albedo in, light out. Lamps line both long roof edges, so light comes from four sides and above
const FLOOD=`uniform float uFlood;vec3 flood(vec3 a,vec3 n){return a*uFlood*(.46+.40*max(n.y,0.)+.20*max(dot(n,vec3(0.,.35,.94)),0.)+.20*max(dot(n,vec3(0.,.35,-.94)),0.));}\n`;
{const old=pitchMat;scene.children.filter(o=>o.isMesh&&o.material===old).forEach(o=>scene.remove(o));
 scene.children.filter(o=>o.isInstancedMesh&&o.count===6&&Math.abs(o.instanceMatrix.array[12])===52.5).forEach(o=>scene.remove(o)); // plain goal frames
 const pm=M(0xffffff,.96);pm.emissive=new C(0,0,0);pitchMat=pm;
 patch(pm,'varying vec3 vPw;','vPw=(modelMatrix*vec4(transformed,1.)).xyz;','varying vec3 vPw;'+LMG+FLOOD+`
 float bx_(vec2 p,vec2 c,vec2 h){vec2 q=abs(p-c)-h;return abs(length(max(q,0.))+min(max(q.x,q.y),0.));}
 float marks(vec2 p){vec2 a=vec2(abs(p.x),p.y);float d=bx_(p,vec2(0.),vec2(52.44,33.94));if(abs(p.y)<34.)d=min(d,abs(p.x));d=min(d,abs(length(p)-9.15));d=min(d,max(0.,length(p)-.06));
  if(a.x<52.5){d=min(d,bx_(a,vec2(52.5-8.25+4.,0.),vec2(8.25+4.-.06,20.1)));d=min(d,bx_(a,vec2(52.5-2.75+4.,0.),vec2(2.75+4.-.06,9.1)));}
  d=min(d,max(0.,length(a-vec2(41.5,0.))-.06));if(a.x<36.)d=min(d,abs(length(a-vec2(41.5,0.))-9.15));vec2 c=vec2(a.x,abs(p.y))-vec2(52.44,33.94);if(c.x<0.&&c.y<0.)d=min(d,abs(length(c)-1.));
  // technical areas, dashed
  vec2 t=vec2(abs(p.x),p.y);if(t.x>8.&&t.x<26.&&t.y>34.9){float q=min(abs(t.y-35.2),min(abs(t.x-9.),abs(t.x-25.)));if(t.y<38.3)d=min(d,q+step(.5,fract((t.x+t.y)*.6))*.2);}
  return d;}`,
 {'color_fragment':`#include <color_fragment>
 vec2 p=vec2(vPw.x,5.-vPw.z);float dc=length(vPw-cameraPosition),in_=step(abs(p.x),55.)*step(abs(p.y),36.5);
 float bd=sin((p.x+52.5)/5.5*3.14159),aw=max(fwidth(p.x)*.6,.10);float s=clamp(bd/(aw*.57),-1.,1.);vec2 vd=normalize(vPw.xz-cameraPosition.xz+1e-4);
 float wob=fbm(p*.5);s*=.9+.2*wob;float sheen=s*(.055+.135*abs(vd.y)*sign(-vd.y));
 vec3 g=vec3(.105,.225,.030);g*=.86+.28*fbm(p*.09+3.);g=mix(g,g*vec3(1.18,1.05,.8),smoothstep(.45,.75,fbm(p*.33)));
 float nd=1.-smoothstep(6.,38.,dc);g*=mix(vec3(1.),surfA(7.,p*.62),nd*.55);g*=1.+(vn(p*vec2(38.,90.))-.5)*.5*nd;g*=1.+(vn(p*7.)-.5)*.16*(1.-smoothstep(30.,130.,dc));
 float gr=vn(p*vec2(140.,300.)+vn(p*31.)*3.)-.5;g*=1.+gr*.7*(1.-smoothstep(2.,14.,dc));
 g*=1.+sheen*in_;g=mix(vec3(.060,.135,.036)*(.9+.2*fbm(p*.6)),g,in_);
 // wear: goalmouths, the spots, the line the assistants run
 vec2 a=abs(p);float w=smoothstep(5.2,1.,length((a-vec2(51.4,0.))*vec2(1.5,.95)))*.75+smoothstep(1.6,.2,length(a-vec2(41.5,0.)))*.5+smoothstep(2.4,.3,length(p))*.4+smoothstep(.7,.1,abs(a.y-35.2))*.35*in_;w*=smoothstep(.25,.7,fbm(p*1.7)+.18);g=mix(g,vec3(.165,.150,.070)*(.8+.5*vn(p*22.)),clamp(w,0.,.62));
 float d=marks(p),fw=max(fwidth(p.x),fwidth(p.y))*.75;float l=(1.-smoothstep(.055-fw*.5,.065+fw*.5,d))*min(1.,.062/max(fw*.55,.062)+.12);l*=.86+.14*vn(p*26.);g=mix(g,vec3(.72,.76,.70),l*.93);
 diffuseColor.rgb=g;`,'roughnessmap_fragment':'float roughnessFactor=mix(.97,.72,uWet);','emissivemap_fragment':'totalEmissiveRadiance+=flood(diffuseColor.rgb,vec3(0.,1.,0.));'});
 pm.onBeforeCompile=(f=>s=>{f(s);s.uniforms.uFlood=uFlood})(pm.onBeforeCompile);
 const pg=new THREE.PlaneGeometry(126,90);pg.rotateX(-Math.PI/2);const m=new THREE.Mesh(pg,pm);m.position.set(0,PY,5);m.receiveShadow=true;m.userData.pitch=1;scene.add(m)}
const pv=(X,y,Z)=>v(X,PY+y,Z-5);
/* goals: 7.32 x 2.44, round white frame, box net that takes the shot */
{const add=(g,mat,sh)=>{const m=new THREE.Mesh(g,mat);m.castShadow=!!sh;m.receiveShadow=true;BOWL.add(m);return m},cyl=(a,b,r,s=10)=>{const d=b.clone().sub(a),g=new THREE.CylinderGeometry(r,r,d.length(),s,1);g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new V3(0,1,0),d.clone().normalize()));const c=a.clone().add(b).multiplyScalar(.5);g.translate(c.x,c.y,c.z);return g},G=[],T=[],N=[];
 for(const e of[-1,1]){const x=e*(52.5+.06),W=3.72;G.push(cyl(pv(x,0,-W),pv(x,2.5,-W),.06,14),cyl(pv(x,0,W),pv(x,2.5,W),.06,14),cyl(pv(x,2.5,-W-.06),pv(x,2.5,W+.06),.06,14));
  for(const s of[-1,1]){T.push(cyl(pv(x+e*2.6,0,s*(W+.35)),pv(x+e*2.6,2.75,s*(W+.35)),.035,8),cyl(pv(x+e*2.6,2.75,s*(W+.35)),pv(x+e*1.45,2.46,s*W),.008,4))}
  T.push(cyl(pv(x+e*2.12,.03,-W),pv(x+e*2.12,.03,W),.03,6),cyl(pv(x,.03,-W),pv(x+e*2.12,.03,-W),.03,6),cyl(pv(x,.03,W),pv(x+e*2.12,.03,W),.03,6));
  // panels: [origin, u, v] with uv in metres
  const P=(o,u,w,nu,nv)=>{const g=new THREE.PlaneGeometry(1,1,nu,nv),p=g.attributes.position,q=g.attributes.uv;const lu=u.length(),lv_=w.length();for(let i=0;i<p.count;i++){const a=q.getX(i),b=q.getY(i),k=o.clone().addScaledVector(u,a).addScaledVector(w,b);p.setXYZ(i,k.x,k.y,k.z);q.setXY(i,a*lu,b*lv_)}g.computeVertexNormals();N.push(g)};
  const B0=pv(x+e*2.1,0,-W),B1=pv(x+e*1.4,2.44,-W),F1=pv(x,2.5,-W),Wd=new V3(0,0,-2*W);P(B0,Wd,B1.clone().sub(B0),30,12);P(B1,Wd,F1.clone().sub(B1),30,6);
  for(const s of[-1,1]){const g=new THREE.BufferGeometry(),pos=[],uv=[],ix=[],n=8;for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const y=2.44*j/n,dp=2.1-.7*j/n,k=pv(x+e*dp*i/n,y,s*W);pos.push(k.x,k.y,k.z);uv.push(dp*i/n,y)}for(let j=0;j<n;j++)for(let i=0;i<n;i++){const q=j*(n+1)+i;ix.push(q,q+1,q+n+1,q+1,q+n+2,q+n+1)}g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();N.push(g)}}
 const wm=M(0xf6f7f7,.35);patch(wm,'','',FLOOD,{'emissivemap_fragment':'totalEmissiveRadiance+=flood(diffuseColor.rgb,vec3(0.,.5,0.));'});wm.onBeforeCompile=(f=>s=>{f(s);s.uniforms.uFlood=uFlood})(wm.onBeforeCompile);
 add(mergeGeometries(G),wm,1);add(mergeGeometries(T.map(g=>g)),M(0x9aa0a4,.5,.4));
 const nm=new THREE.MeshLambertMaterial({color:0xffffff,transparent:true,side:2,depthWrite:false});nm.onBeforeCompile=s=>{Object.assign(s.uniforms,{uNet,uNetT,uFlood,uAmb:U.uAmb,uSunC:U.uSunC});s.vertexShader='uniform vec4 uNet;uniform float uNetT;varying vec2 vN_;\n'+s.vertexShader.replace('#include <begin_vertex>',`vec3 transformed=position;vN_=uv;{float d=length((position-uNet.xyz)*vec3(.35,1.,1.));float k=uNet.w*exp(-d*d*.75)*exp(-uNetT*1.5)*(cos(uNetT*9.)*.55+.45)*smoothstep(0.,.05,uNetT);transformed.x+=sign(uNet.x)*k;float hg=min(1.,abs(abs(position.x)-52.56)*.7)*min(1.,(${(PY+2.45).toFixed(2)}-position.y)*3.);transformed.x+=sign(position.x)*sin(uv.x*1.7+uNetT*1.3)*.02*max(hg,0.);}`);
  s.fragmentShader='varying vec2 vN_;uniform vec3 uAmb,uSunC;'+FLOOD+s.fragmentShader.replace('#include <color_fragment>',`vec2 q=vN_/.12,f=abs(fract(q)-.5),w=fwidth(q);float t=.030;vec2 L=smoothstep(.5-t-w,vec2(.5-t+.0001)+w*.35,f);vec2 av=vec2(t*2.);L=mix(L,av,smoothstep(.35,.9,w));float a=1.-(1.-L.x)*(1.-L.y);diffuseColor=vec4(vec3(.86),clamp(a*1.05,0.,.9));`).replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=flood(diffuseColor.rgb,vec3(0.,1.,0.))*.8+uAmb*.62+uSunC*.03;')};
 const nt=add(mergeGeometries(N),nm);nt.renderOrder=3;
 // corner flags
 const F=[],Fg=[];for(const a of[-1,1])for(const b of[-1,1]){F.push(cyl(pv(a*52.5,0,b*34),pv(a*52.5,1.55,b*34),.018,6));const g=new THREE.PlaneGeometry(.42,.32,4,1);g.translate(.21,0,0);g.rotateY(.6);const c=pv(a*52.5,1.38,b*34);g.translate(c.x,c.y,c.z);Fg.push(g)}add(mergeGeometries(F),M(0xf2e14a,.5),1);add(mergeGeometries(Fg),M(0xc8102e,.8,0,{side:2}))}
/* LED boards round the pitch */
const uBrd={value:0},BRD=(()=>{const W=1024,H=96,n=8,[c,g]=canv(W,H*n),t=(s,x,y,px,wt='700',f='Avenir Next,Arial',al='left')=>{g.font=`${wt} ${px}px ${f}`;g.textAlign=al;g.textBaseline='middle';g.fillText(s,x,y);return g.measureText(s).width};
 const row=(i,bg,f)=>{g.save();g.translate(0,i*H);g.beginPath();g.rect(0,0,W,H);g.clip();g.fillStyle=bg;g.fillRect(0,0,W,H);f();g.restore()};
 const ee=(x,y,h,col)=>{g.fillStyle=col;const r=h/10.5,s=h/5;for(let e=0;e<2;e++)for(let q=0;q<5;q++)for(let k=0;k<4;k++)if(k===0||q===0||q===4||q===2&&k<3){g.beginPath();g.arc(x+r+e*s*4.7+k*s,y-h/2+r+q*(h-2*r)/4,r,0,7);g.fill()}};
 row(0,'#d71921',()=>{g.fillStyle='#fff';for(const x of[256,768])t('Emirates',x,50,74,'700','Georgia,"Times New Roman",serif','center')});
 row(1,'#0b0d12',()=>{g.fillStyle='#fff';for(const x of[170,512,854])t('Mitre',x,50,66,'italic 800','Avenir Next,Arial','center')});
 row(2,'#ffffff',()=>{g.fillStyle='#0b1f6b';for(const x of[256,768])t('cognizant',x,46,60,'500','Avenir Next,Arial','center')});
 row(3,'#8f1019',()=>{g.fillStyle='#fff';for(const x of[256,768]){t('Emirates',x-20,50,50,'700','Georgia,"Times New Roman",serif','right');t('FA CUP',x,51,50,'800','Avenir Next,Arial')}});
 row(4,'#0f7f86',()=>{ee(80,48,58,'#ffe600');ee(592,48,58,'#ffe600');g.fillStyle='#fff';for(const x of[200,712])t('CONNECTED BY EE',x,50,34,'600')});
 row(5,'#111111',()=>{g.fillStyle='#fff';for(const x of[256,768])t('CARLING',x,50,62,'900','Arial Black,Avenir Next,Arial','center')});
 row(6,'#ffffff',()=>{g.fillStyle='#1b1b1f';for(const x of[256,768])t('ClearScore',x,48,58,'700','Avenir Next,Arial','center')});
 row(7,'#0c1733',()=>{g.fillStyle='#fff';for(const x of[256,768])t('THOMAS LYTE',x,50,50,'400','Didot,Georgia,serif','center')});
 const tx=tex(c);tx.anisotropy=8;tx.wrapS=THREE.RepeatWrapping;
 const m=new THREE.MeshBasicMaterial({map:tx,side:2});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uTime:U.uTime,uBrd});s.fragmentShader='uniform float uTime,uBrd;\n'+s.fragmentShader.replace('#include <map_fragment>',`{vec2 u=vMapUv;vec3 c=vec3(.012);if(u.y>=0.){float T=uTime/9.,k=floor(T),f=fract(T);float roll=smoothstep(.93,1.,f);float y=u.y+roll;float sl=k+step(1.,y);y=fract(y);float id=mod(sl*3.,11.);
  if(id<8.)c=texture2D(map,vec2(u.x/8.5,(7.-id+clamp(y,.02,.98))/8.)).rgb;else{float ch=fract(u.x/3.4-uTime*.35+abs(y-.5)*1.2*1.);c=vec3(.010,.016,.040)+vec3(.02,.12,.75)*smoothstep(.55,.95,ch)*step(ch,.96);}
  vec2 px=u*vec2(100.,90.);float fw=max(length(dFdx(px)),length(dFdy(px)));float dd=length(fract(px)-.5);c*=mix(1.,smoothstep(.55,.2,dd)*1.9+.1,clamp(1.2-fw*2.2,0.,1.));c*=uBrd;}
  diffuseColor.rgb=c;}`)};
 // runs: facing the pitch, slightly raked; dark cabinets behind
 const P=[],UV=[],I=[],R=(ax,az,bx,bz)=>{const L=Math.hypot(bx-ax,bz-az),nx=(bz-az)/L,nz=-(bx-ax)/L,b=P.length/3,q=[[ax,az,.06,0,0],[bx,bz,.06,L,0],[bx,bz,.96,L,1],[ax,az,.96,0,1]];for(const[x,z,y,u,w]of q){const k=pv(x-nx*y*.10*-1*-1,y,z-nz*y*.10*-1*-1);P.push(k.x,k.y,k.z);UV.push(u,w)}I.push(b,b+1,b+2,b,b+2,b+3);const o=.34,c=P.length/3;for(const[x,z,y]of[[ax,az,.98],[bx,bz,.98],[bx,bz,0],[ax,az,0]]){const back=y>.5?.10:o,k=pv(x-nx*back,y,z-nz*back);P.push(k.x,k.y,k.z);UV.push(0,-1)}I.push(c,c+1,c+2,c,c+2,c+3)};
 // normal must point at the pitch: order the ends so (dz,-dx) faces the centre
 const RR_=(ax,az,bx,bz)=>{const nx=bz-az,nz=-(bx-ax);nx*(ax+bx)+nz*(az+bz)<0?R(ax,az,bx,bz):R(bx,bz,ax,az)};
 RR_(-55.5,-38.6,55.5,-38.6);RR_(-55.5,38.6,-27,38.6);RR_(27,38.6,55.5,38.6);RR_(-7.5,38.6,-3.2,38.6);RR_(3.2,38.6,7.5,38.6);for(const e of[-1,1]){RR_(e*57.2,-36.6,e*57.2,36.6);for(const s of[-1,1])RR_(e*55.5,s*38.6,e*57.2,s*36.6)}
 const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(P,3));q.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));q.setIndex(I);const me=new THREE.Mesh(q,m);BOWL.add(me);return me})();
