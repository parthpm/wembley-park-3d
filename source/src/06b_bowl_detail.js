/* ---------- inside the bowl on match day: pitch, goals, boards ----------
   Pitch frame: X = x (east), Z = n+5 (north), origin on the centre spot; three.js position = (X, y, 5-Z).
   Every word on the boards and ribbons is read off photographs of the Emirates FA Cup Final, 16 May 2026 (Chelsea v Manchester City): Emirates, Emirates FA CUP, Mitre, cognizant, Carling, ClearScore, Thomas Lyte, EE, CONNECTED BY EE. */
U.uSD={value:U.uSunD.value};
const PY=PIT+.03,BOWL=new THREE.Group();BOWL.userData.live=1;scene.add(BOWL);

players.length=0; // the old 22 and their ball: replaced by 17d/17e
const uNet={value:new THREE.Vector4(0,0,0,0)},uNetT={value:9},uFlood={value:0};
/* Light inside the bowl. The roof has one opening (66 m either side of the centre, 42 m north, 52 m south, 70 m up), so whether a point is in sun is worked out exactly
   from that rectangle: a clean shadow edge across the pitch at any distance, moving with the time of day. The same rectangle says how much sky a point sees,
   which is why the backs of the stands are dark and the middle of the pitch is not. Floodlights hang from the two long trusses: even on the grass, falling away up the stands. */
const FLOOD=`uniform float uFlood;uniform vec3 uSD;
float bSun(vec3 p){vec3 s=uSD;if(s.y<.03)return 0.;float t=max(70.-p.y,0.)/s.y,w=.12+t*.0046;vec2 q=p.xz+s.xz*t;vec2 e=vec2(66.-abs(q.x),47.-abs(q.y-5.));float o=smoothstep(-w,w,min(e.x,e.y));
 // the panels along the north edge let a little through
 float tr=smoothstep(-w,w,min(66.-abs(q.x),min(-42.-q.y,q.y+60.)));return p.y>70.?1.:max(o,tr*.22);}
float bSky(vec3 p){float h=max(70.-p.y,5.);vec2 a=vec2(66.-p.x,52.-p.z),b=vec2(66.+p.x,42.+p.z);vec2 f=.5*(a/sqrt(a*a+h*h)+b/sqrt(b*b+h*h));return max(f.x,0.)*max(f.y,0.);}
float bAmb(vec3 p){return .40+1.20*bSky(p)+.20*smoothstep(44.,57.,p.y);}
float bLamp(vec3 p){vec2 q=max(abs(vec2(p.x,p.z-5.))-vec2(58.,40.),0.);return mix(.94+.06*cos(p.x*.09),.20,smoothstep(0.,34.,length(q)))*(1.-.35*smoothstep(28.,58.,p.y));}
vec3 flood(vec3 a,vec3 n){return a*vec3(.945,1.,1.02)*uFlood*(.46+.40*max(n.y,0.)+.20*max(dot(n,vec3(0.,.35,.94)),0.)+.20*max(dot(n,vec3(0.,.35,-.94)),0.));}\n`;
// what every surface in the bowl does with daylight: the roof's shadow on the sun, the opening's share of the sky, and a little warmth thrown back by the sunlit grass and seats
const BLIT=p=>`{vec3 bp=${p};float bs=bSun(bp),bk=bAmb(bp);bs*=max(cloudSh(bp.xz),.82)/max(cloudSh(bp.xz),.05);reflectedLight.directDiffuse*=bs;reflectedLight.directSpecular*=bs;reflectedLight.indirectDiffuse*=bk;reflectedLight.indirectDiffuse+=diffuseColor.rgb*directionalLights[0].color*.018;reflectedLight.indirectSpecular*=bk*.8;}`;
/* steel, frames, number plates and the ball inside the bowl: one program, k says which. 0 steel and cameras, 1 white frames, 2 the plates over the doors, 3 the ball. They are drawn from the front only; a shape needs a color, uv only with a picture */
const bowlM=(k,c,r,mt=0,map=WHITE1)=>{const m=M(c,r,mt,{vertexColors:true,map});m.userData.k='bowlthing';m.userData.u={uFlood,uBk:{value:k}};
 return patch(m,'varying vec3 vNw,vPw;','vNw=normal;vPw=transformed;','varying vec3 vNw,vPw;uniform vec3 uAmb,uSunC;uniform float uNight,uBk;'+FLOOD,{'emissivemap_fragment':'if(uBk<.5){totalEmissiveRadiance+=flood(diffuseColor.rgb,normalize(vNw))*(vPw.y>58.?.34:1.);if(vPw.y>58.)totalEmissiveRadiance+=diffuseColor.rgb*(uAmb*.40+uSunC*.045);}else if(uBk>1.5&&uBk<2.5)totalEmissiveRadiance+=diffuseColor.rgb*(uFlood*bLamp(vPw)*.6);else totalEmissiveRadiance+=flood(diffuseColor.rgb,vec3(0.,uBk>2.5?.8:.5,0.));','lights_fragment_end':'#include <lights_fragment_end>\nif(uBk<.5||uBk>1.5&&uBk<2.5)'+BLIT('vPw')})};
{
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
 vec2 p=vec2(vPw.x,5.-vPw.z);vec3 vd3=vPw-cameraPosition;float dc=length(vd3);vec2 vd=normalize(vd3.xz+1e-4);float gz=1.-abs(vd3.y)/dc; // gz: how low we are looking
 vec2 a=abs(p);float gR=1.; // 1 grass, 0 the paved way round it
 {vec2 q=a-vec2(50.1,31.4);float e=length(max(q,0.))+min(max(q.x,q.y),0.);gR=e;}
 // two passes of the mower: across the pitch in bands of 5.5 m, along it in bands of 5.7 m. Grass laid away from you shines, grass laid towards you shows its dark side
 float px=max(fwidth(p.x),fwidth(p.y));vec2 wb=(vec2(vn(p*vec2(1.3,.35)),vn(p*vec2(.35,1.3)+9.))-.5)*.16;
 float b1=clamp(sin((p.x+wb.x+52.5)/5.5*3.14159)/(max(px*.35,.05)*.9),-1.,1.),b2=clamp(sin((p.y+wb.y+34.)/5.667*3.14159)/(max(px*.35,.05)*.9),-1.,1.);
 /* the turf ends in a cut edge, a hand wide at most, with a few tufts over it */float eg=max(a.x-54.6,a.y-35.6)+(vn(p*vec2(3.1,2.7))-.5)*.05+(vn(p*vec2(23.,21.))-.5)*.05,ew=.02+px*.6,inn=smoothstep(ew,-ew,eg);
 float lay=(b1*(.35+.65*abs(vd.y))*sign(vd.y+.001)*.72+b2*(.30+.70*abs(vd.x))*sign(vd.x+.001)*.40)*inn*mix(.55,1.,smoothstep(.1,.8,gz));
 vec3 g=mix(vec3(.050,.112,.017),vec3(.092,.158,.026),.5+.5*lay);
 float big=fbm(p*.055+3.),mid=fbm(p*.42+11.);g*=.90+.20*big;g*=.93+.14*mid;g=mix(g,g*vec3(1.13,1.02,.78),smoothstep(.52,.80,fbm(p*vec2(.21,.17)+40.))*.35);
 // how much of the blades can be made out depends on how many of them fall in one point of the picture, not on how far away they are: a long lens brings them back
 vec2 fx=fwidth(p);float dl=min(dc,max(min(fx.x,fx.y)*620.,max(fx.x,fx.y)*190.)),nd=1.-smoothstep(5.,34.,dl),nn=1.-smoothstep(1.5,11.,dl),nF=smoothstep(.18,.46,uFlood);
 // under the lamps the green is deeper and cooler, and the two ways of the mower are closer together
 g=mix(g,mix(vec3(.052,.128,.026),g*vec3(.74,1.,1.22),.68),nF);
 // the sward is never one colour: tufts, thin places, and the fine lines the roller leaves along each band
 {float tm=1.-smoothstep(20.,95.,dl);g*=1.+(fbm(p*vec2(2.7,3.1)+17.)-.5)*.34*tm;g*=1.+(vn(p*vec2(15.,11.))-.5)*.20*tm;g*=1.+(vn(vec2(p.x*9.,p.y*.7))-.5)*.11*tm*inn;}
 g*=mix(vec3(1.),surfA(7.,p*.81),nd*.42);g*=1.+(vn(p*vec2(41.,37.))-.5)*.42*nd;g*=1.+(vn(p*6.3)-.5)*.13*(1.-smoothstep(25.,110.,dl));
 {vec2 q=p*vec2(170.,170.);float bl=vn(q+vec2(vn(p*23.)*5.,p.x*60.))*vn(q.yx*vec2(.31,1.)+4.);g*=1.+(bl-.25)*1.3*nn;g+=vec3(.02,.03,.006)*smoothstep(.62,.9,vn(p*vec2(95.,240.)))*nn;}
 // the green all-weather carpet round the pitch: bluer, flatter, no stripes
 vec3 cpt=vec3(.042,.090,.029)*(.92+.14*fbm(p*.5))*(1.+(vn(p*60.)-.5)*.40*nd)*(1.+(vn(p*vec2(210.,190.))-.5)*.5*nn);cpt*=1.-.10*smoothstep(.45,.7,fbm(p*vec2(.9,.2)));/* it comes in rolls four metres wide: the seams show */{vec2 cq=a-vec2(54.6,35.6);float cs=cq.x>cq.y?p.y:p.x;cpt*=1.-.22*smoothstep(.02+px*.6,0.,abs(fract(cs/4.)-.5)*4.)*min(1.,.05/max(px,.05));}cpt*=1.-.45*smoothstep(.10+px,0.,eg)*step(0.,eg);g=mix(cpt,g,inn);
 // wear: the keepers' patch, a few scuffs down the middle, the assistants' line
 float w=smoothstep(3.6,.8,length((a-vec2(50.6,0.))*vec2(1.1,.62)))*.36+smoothstep(1.1,.15,length(a-vec2(41.5,0.)))*.45+smoothstep(1.5,.2,length(p))*.25+smoothstep(.55,.1,abs(a.y-35.3))*step(a.x,52.)*.16;w*=smoothstep(.34,.70,fbm(p*2.6)+.10*w);g=mix(g,vec3(.150,.128,.062)*(.8+.5*vn(p*22.)),clamp(w,0.,.50));
 {vec2 c=floor(p/1.7);float r=h21(c+3.);vec2 q=(fract(p/1.7)-.5)*1.7+vec2(h21(c+5.)-.5,h21(c+8.)-.5);float dv=smoothstep(.10,.03,length(q*vec2(1.,1.9)))*step(.90,r)*inn*(1.-smoothstep(14.,40.,dl));g=mix(g,vec3(.085,.070,.035),dv*.55);}
 float d=marks(p),fw=px*.75;float l=(1.-smoothstep(.050-fw*.5,.062+fw*.5,d))*min(1.,.060/max(fw*.55,.060)+.10);l*=.80+.20*vn(p*31.);l*=1.-.35*nn*smoothstep(.45,.8,vn(p*vec2(120.,130.)));g=mix(g,vec3(.60,.63,.57),l*.90);
 // kerb, drain and the grey resin path between the carpet and the stand
 float gv=smoothstep(8.62,8.66+px,gR);vec3 pv=vec3(.215,.212,.205)*(.84+.28*fbm(p*.6+2.))*(1.+(vn(p*47.)-.5)*.55*nd);pv*=1.-.22*smoothstep(.5,.75,fbm(p*vec2(.12,1.1)));float kb=smoothstep(8.62,8.64,gR)*(1.-smoothstep(9.02,9.04+px,gR));vec2 ar=a-vec2(50.1,31.4);float al=ar.x>ar.y?p.y:p.x;pv=mix(pv,vec3(.30,.30,.29)*(.9+.2*h21(vec2(floor(al/1.2),3.)))*(1.-.5*smoothstep(.485-px*.4,.5,abs(fract(al/1.2)-.5))),kb);pv=mix(pv,vec3(.03),smoothstep(.03+px*.5,.0,abs(gR-9.10))*.8);g=mix(g,pv,gv);
 diffuseColor.rgb=g;float wetG=mix(.16,1.,uWet)*(1.-gv)*inn;`,'roughnessmap_fragment':'float roughnessFactor=mix(.95,.74,wetG*.55+uWet*.45);','lights_fragment_end':'#include <lights_fragment_end>\n'+BLIT('vPw')+`reflectedLight.indirectSpecular*=mix(.30,.55,uWet);
 // wet blades glint when you look low across the pitch into the light
 {vec3 V=-vd3/dc,H=normalize(V+uSD);float gl=pow(max(H.y,0.),18.)*pow(gz,3.);reflectedLight.directSpecular+=uSunC*bSun(vPw)*gl*(1.-gv)*.018*(.4+1.2*vn(p*vec2(9.,9.)))*(1.+.8*lay);reflectedLight.indirectDiffuse+=uAmb*.045*pow(gz,6.)*(1.-gv)*bAmb(vPw);}`,'emissivemap_fragment':`totalEmissiveRadiance+=flood(diffuseColor.rgb,vec3(0.,1.,0.))*bLamp(vPw);
 // the rows of lamps along the two trusses shine back off the blades when you look low towards them
 {vec3 V=-vd3/dc;float s_=0.;for(int i=0;i<2;i++){vec3 L=normalize(vec3(clamp(vPw.x-vd.x*20.,-58.,58.),64.,i==0?-44.:54.)-vPw);s_+=pow(max(normalize(V+L).y,0.),14.)*.5+pow(max(normalize(V+L).y,0.),60.)*.8;}
 totalEmissiveRadiance+=vec3(.62,.80,.60)*uFlood*nF*s_*gz*gz*.030*(1.-gv)*mix(.3,1.,inn)*(.35+1.3*vn(p*vec2(9.,9.))*mix(1.,vn(p*vec2(61.,47.))*2.,nd))*(1.+.7*lay);}`});
 pm.onBeforeCompile=(f=>s=>{f(s);s.uniforms.uFlood=uFlood})(pm.onBeforeCompile);
 const pg=new THREE.PlaneGeometry(126,90);pg.rotateX(-Math.PI/2);const m=new THREE.Mesh(pg,pm);m.position.set(0,PY,5);m.receiveShadow=true;m.userData.pitch=1;m.userData.inside=1;scene.add(m)}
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
 const wm=bowlM(1,0xf6f7f7,.35);
 add(whiteOn(mergeGeometries(G)),wm,1);add(mergeGeometries(T.map(g=>g)),M(0x9aa0a4,.5,.4));
 const nm=new THREE.MeshLambertMaterial({color:0xffffff,transparent:true,side:2,depthWrite:false});nm.onBeforeCompile=s=>{Object.assign(s.uniforms,{uNet,uNetT,uFlood,uSD:U.uSD,uAmb:U.uAmb,uSunC:U.uSunC});s.vertexShader='uniform vec4 uNet;uniform float uNetT;varying vec2 vN_;\n'+s.vertexShader.replace('#include <begin_vertex>',`vec3 transformed=position;vN_=uv;{float d=length((position-uNet.xyz)*vec3(.35,1.,1.));float k=uNet.w*exp(-d*d*.75)*exp(-uNetT*1.5)*(cos(uNetT*9.)*.55+.45)*smoothstep(0.,.05,uNetT);transformed.x+=sign(uNet.x)*k;float hg=min(1.,abs(abs(position.x)-52.56)*.7)*min(1.,(${(PY+2.45).toFixed(2)}-position.y)*3.);transformed.x+=sign(position.x)*sin(uv.x*1.7+uNetT*1.3)*.02*max(hg,0.);}`);
  s.fragmentShader='varying vec2 vN_;uniform vec3 uAmb,uSunC;'+FLOOD+s.fragmentShader.replace('#include <color_fragment>',`vec2 q=vN_/.12,f=abs(fract(q)-.5),w=fwidth(q)+1e-5;float t=.0135;vec2 L=smoothstep(.5-t-w*.75,vec2(.5-t+.0001)+w*.75,f)*min(vec2(1.),(2.4*t)/w+.12);vec2 av=vec2(t*2.);L=mix(L,av,smoothstep(.35,.9,w));float a=1.-(1.-L.x)*(1.-L.y);diffuseColor=vec4(vec3(.86),clamp(a*1.05,0.,.9));`).replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=flood(diffuseColor.rgb,vec3(0.,1.,0.))*.8+uAmb*.30;')};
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
 const tx=tex(c);tx.wrapS=THREE.RepeatWrapping;
 const m=new THREE.MeshBasicMaterial({map:tx,side:2});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uTime:U.uTime,uBrd,uFlood,uAmb:U.uAmb});s.fragmentShader='uniform float uTime,uBrd,uFlood;uniform vec3 uAmb;\n'+s.fragmentShader.replace('#include <map_fragment>',`{vec2 u=vMapUv;vec3 c;if(u.y<0.){float y=u.y+2.;vec2 q=vec2(fract(u.x/.96),y);c=vec3(.026,.027,.030);c*=.82+.30*sin(u.x*9.+sin(u.x*2.3)*2.)*smoothstep(1.,.2,q.y);c=mix(c,vec3(.055),step(.488,abs(q.x-.5))+step(.955,q.y));c*=uAmb*.62+uFlood*.55;}else{float T=uTime/9.,k=floor(T),f=fract(T);float roll=smoothstep(.93,1.,f);float y=u.y+roll;float sl=k+step(1.,y);y=fract(y);float id=mod(sl,3.)<.5?0.:mod(sl,3.)<1.5?3.:mod(floor(sl/3.)*2.+1.,9.);
  if(id<8.)c=texture2D(map,vec2(u.x/8.5,(7.-id+clamp(y,.07,.93))/8.)).rgb;else{float ch=fract(u.x/3.4-uTime*.35+abs(y-.5)*1.2*1.);c=vec3(.010,.016,.040)+vec3(.02,.12,.75)*smoothstep(.55,.95,ch)*step(ch,.96);}
  vec2 px=u*vec2(100.,90.);float fw=max(length(dFdx(px)),length(dFdy(px)));float dd=length(fract(px)-.5);c*=mix(1.,smoothstep(.55,.2,dd)*1.9+.1,clamp(1.2-fw*2.2,0.,1.));c*=uBrd;}
  diffuseColor.rgb=c;}`)};
 // runs: facing the pitch, slightly raked; dark cabinets behind
 const P=[],UV=[],I=[],R=(ax,az,bx,bz)=>{const L=Math.hypot(bx-ax,bz-az),nx=(bz-az)/L,nz=-(bx-ax)/L,b=P.length/3,q=[[ax,az,.06,0,0],[bx,bz,.06,L,0],[bx,bz,.96,L,1],[ax,az,.96,0,1]];for(const[x,z,y,u,w]of q){const k=pv(x-nx*y*.10*-1*-1,y,z-nz*y*.10*-1*-1);P.push(k.x,k.y,k.z);UV.push(u,w)}I.push(b,b+1,b+2,b,b+2,b+3);const o=.34,c=P.length/3;for(const[x,z,y]of[[ax,az,.98],[bx,bz,.98],[bx,bz,0],[ax,az,0]]){const back=y>.5?.10:o,k=pv(x-nx*back,y,z-nz*back);P.push(k.x,k.y,k.z);UV.push(x===ax&&z===az?0:L,y>.5?-1:-2)}I.push(c,c+1,c+2,c,c+2,c+3)};
 // normal must point at the pitch: order the ends so (dz,-dx) faces the centre
 const RR_=(ax,az,bx,bz)=>{const nx=bz-az,nz=-(bx-ax);nx*(ax+bx)+nz*(az+bz)<0?R(ax,az,bx,bz):R(bx,bz,ax,az)};
 RR_(-55.5,-38.6,55.5,-38.6);RR_(-55.5,38.6,-27,38.6);RR_(27,38.6,55.5,38.6);RR_(-7.5,38.6,-3.2,38.6);RR_(3.2,38.6,7.5,38.6);for(const e of[-1,1]){RR_(e*57.2,-36.6,e*57.2,36.6);for(const s of[-1,1])RR_(e*55.5,s*38.6,e*57.2,s*36.6)}
 const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(P,3));q.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));q.setIndex(I);const me=new THREE.Mesh(q,m);BOWL.add(me);return me})();
/* ---------- the terraces: stepped rows, red seats, aisles, ways in ----------
   Laid out from photographs of the bowl (Wikimedia Commons, used for looking only): ways in are concrete boxes with a numbered sign, about two thirds of the way up the lower tier,
   part way up the other two; block numbers run clockwise from the north; WEMBLEY is spelt in navy and white seats at both ends; the big screens stand in the front of the upper tier. */
const bRing=(t,a)=>{const e=lerp(.36,1,Math.min(1,t*1.15)),A=lerp(61,123,t),B=lerp(43,117,t),c=Math.cos(a),s=Math.sin(a);return[A*Math.sign(c)*Math.abs(c)**e,lerp(-5,0,t)+B*Math.sign(s)*Math.abs(s)**e]};
const TIER=[[0,15.4,.33,25.2,25],[.42,29.4,.55,34.2,10],[.6,38.2,1,57.5,31]];let BSEAT=[];// x, y, n, facing, tier, row, angle
const uCrw={value:new THREE.Vector4(.2,.2,0,0)},uCrL={value:new THREE.Vector4(.2,.2,0,0)},uNC={value:new THREE.Vector4(0,0,0,0)},SCRW=17.6,TUNR=8,TUNW=3.6;// half width of the bay cut out for a big screen
const BOWLT={VR:[[15,20],[4,8],[13,17]],NS:[32,44,52],mouths:[]};
const tierY=(ti,r)=>{const[,y0,,y1,R]=TIER[ti];return lerp(y0,y1,Math.min(1,r/R)**1.12)},atScreen=(ti,r,x,n)=>ti===2&&r<12&&Math.abs(n+3)<SCRW&&Math.abs(x)>60;
{const oldBowl=scene.children.find(o=>o.isMesh&&o.geometry.userData.oldBowl);BOWL.userData.old=oldBowl;
 // The terraces are independent quads. Make the arrays only when
 // somebody needs the geometry. Grow allows the plan to change.
 let P,C_,K_,I;
 const red=[.40,.010,.014],con=[.34,.335,.32],ais=[.15,.146,.138],aiy=[.24,.20,.065],conD=[.235,.23,.22],aiw=[.20,.196,.186],/* steps and rows are worn, and stand between people */lin=[.36,.355,.34],dark=[.010,.011,.013],yel=[.42,.34,.09],rail=[.30,.31,.32],teal=[.02,.27,.25],
  fl=[.10,.10,.105],wall=[.060,.062,.068];
 // The stand colours are a short list of exact floats, even where
 // neighbouring corners differ. Store a palette slot and two integral
 // letter coordinates as bytes. Keep both continuous seat coordinates
 // and every position and normal at their original precision.
 const compactStands=!LEAN.keep,standColors=[red,con,ais,aiy,conD,aiw,lin,dark,yel,rail,teal,fl,wall];
 for(let i=0;i<standColors.length;i++)standColors[i].slot=i;
 // Phones work out the plan now and draw batches of about 50,000
 // corners while approaching the bowl. Desktops draw all 525,376.
 let on=!LITE;
 const quad=(a,b,c,d,col,k0=null)=>{
  if(!on)return;
  if(!P){
   const n=LITE?51000:525376;
   P=new Grow(n*3);I=new Grow(n*1.5,Uint32Array);
   C_=compactStands?new Grow(n*4,Uint8Array):new Grow(n*3);
   K_=new Grow(n*(compactStands?2:4))
  }
  const o=P.length/3;
  P.vec3(a);P.vec3(b);P.vec3(c);P.vec3(d);
  for(let i=0;i<4;i++){
   const c=col[0].length?col[i]:col,k=k0&&k0[i];
   if(compactStands){
    // Unnormalised attributes. The alpha component is exactly one.
    C_.add4(c.slot,k?k[2]:0,k?k[3]+128:128,1);
    K_.add2(k?k[0]:0,k?k[1]:0)
   }else{
    C_.vec3(c);
    if(k)K_.add4(k[0],k[1],k[2],k[3]);
    else K_.add4(0,0,0,0)
   }
  }
  I.add3(o,o+1,o+2);I.add3(o,o+2,o+3)
 };
 const at3=(p,y)=>[p[0],y,-p[1]],bar=(a,b,r,c)=>{if(!on)return;// a square rail between two points
  const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],L=Math.hypot(d[0],d[2])||1,sx=-d[2]/L*r,sz=d[0]/L*r;if(L<.02){quad([a[0]-r,a[1],a[2]],[a[0]+r,a[1],a[2]],[b[0]+r,b[1],b[2]],[b[0]-r,b[1],b[2]],c);quad([a[0],a[1],a[2]-r],[a[0],a[1],a[2]+r],[b[0],b[1],b[2]+r],[b[0],b[1],b[2]-r],c);return}
  quad([a[0]-sx,a[1]+r,a[2]-sz],[a[0]+sx,a[1]+r,a[2]+sz],[b[0]+sx,b[1]+r,b[2]+sz],[b[0]-sx,b[1]+r,b[2]-sz],c);quad([a[0]+sx,a[1]-r,a[2]+sz],[a[0]+sx,a[1]+r,a[2]+sz],[b[0]+sx,b[1]+r,b[2]+sz],[b[0]+sx,b[1]-r,b[2]+sz],c);quad([a[0]-sx,a[1]-r,a[2]-sz],[a[0]-sx,a[1]+r,a[2]-sz],[b[0]-sx,b[1]+r,b[2]-sz],[b[0]-sx,b[1]-r,b[2]-sz],c)};
 // WEMBLEY, one letter a bay, seventeen seats by nine rows, white behind navy
 const LT=(()=>{const w=17,h=9,d=new Uint8Array(w*7*h*4),F={W:'###....##..###|###....##..###|###....##..###|###..####..###|###..####..###|##############|.####....####.',E:'##############|####..........|####..........|###########...|####..........|####..........|##############',M:'####......####|#####....#####|######..######|###.######.###|###..####..###|###...##...###|###........###',B:'############..|####.....#####|####.....#####|############..|####.....#####|####.....#####|############..',L:'####..........|####..........|####..........|####..........|####..........|####..........|##############',Y:'####......####|.####....####.|..####..####..|....######....|.....####.....|.....####.....|.....####.....'};[...'WEMBLEY'].forEach((L,k)=>{const G=F[L].split('|'),on=(i,j)=>j>=0&&j<7&&i>=0&&i<14&&G[j][i]==='#',A=(i,j)=>on(i-3,j),B=(i,j)=>on(i-1,j-2)||on(i-2,j-1),nv=[];for(let j=0;j<h;j++)for(let i=0;i<w;i++)nv.push(A(i,j));for(let j=0;j<h;j++)for(let i=0;i<w;i++){const o=((h-1-j)*w*7+k*w+i)*4,v=nv[j*w+i]?255:B(i,j)?128:0;d[o]=d[o+1]=d[o+2]=v;d[o+3]=255}});const t=new THREE.DataTexture(d,w*7,h);t.magFilter=t.minFilter=THREE.NearestFilter;t.needsUpdate=true;return t})();
 const SG=[];// signs: centre, right, up, number
 const lay=function*(){
  // Keep one plan for the crowd even if a phone draws the stands again.
  const s0=SG.length,m0_=BOWLT.mouths.length,plan=m0_?null:new Grow(7*60000);
  const arc=new Float64Array(81),ln=new Float64Array(81);
  for(const[ti,[t0,y0,t1,y1,R]]of TIER.entries()){const NS=BOWLT.NS[ti],vr=BOWLT.VR[ti],Y=r=>tierY(ti,r),Tt=r=>lerp(t0,t1,r/R),ANG=[];
  {const M_=4000,L=[0],tm=ti?Tt(R*.4):.16;let q=bRing(tm,0);for(let i=1;i<=M_;i++){const p=bRing(tm,i/M_*6.283185);L.push(L[i-1]+Math.hypot(p[0]-q[0],p[1]-q[1]));q=p}for(let k=0;k<NS;k++){const T=(k+.5)/NS*L[M_];let i=0;while(L[i]<T)i++;ANG.push(i/M_*6.283185)}}
  const DR=k=>{
   if(ti!==2||vr[0]>=12)return true;
   const p=bRing(Tt(vr[0]),ANG[(k+NS)%NS]);return !atScreen(2,0,p[0],p[1])
  };
  for(let r=0;r<R;r++){const ta=Tt(r),tb=Tt(r+1),y=Y(r),yn=Y(r+1),inV=r>=vr[0]&&r<vr[1];
   for(let k=0;k<NS;k++){if(on&&!(k%4))yield;const a0=ANG[k],a1=k+1<NS?ANG[k+1]:ANG[0]+6.283185,bend=Math.abs(Math.sin(2*a0))>.12||Math.abs(Math.sin(2*a1))>.12,N=bend?9:3;
    // the ring runs very fast past its four axes, so those bays are sampled finely there or the seats would leave a gap
    const ax=Math.round((a0+a1)/2/1.570796)*1.570796,F_=ax>a0&&ax<a1?80:24,pw=1/lerp(.36,1,Math.min(1,ta*1.15)),nd=i=>F_===24?lerp(a0,a1,i/F_):i<40?ax-(ax-a0)*((40-i)/40)**pw:ax+(a1-ax)*((i-40)/40)**pw;
    let prev;
    for(let i=0;i<=F_;i++){
     const p=bRing(ta,arc[i]=nd(i));
     if(i)ln[i]=ln[i-1]+Math.hypot(p[0]-prev[0],p[1]-prev[1]);
     prev=p
    }
    const Ln=ln[F_],ang=s=>{
     let i=1;while(i<F_&&ln[i]<s)i++;
     return lerp(arc[i-1],arc[i],(s-ln[i-1])/(ln[i]-ln[i-1]||1))
    };
    const c0=inV&&DR(k)?1.62:0,c1=inV&&DR(k+1)?1.62:0;// the players' tunnel is cut through the middle bay of the north side
    const tun=ti===0&&r<TUNR&&F_===80&&a0<1.5708&&a1>1.5708,Lm=F_===80?ln[40]:0,SG_=tun?[[c0,Lm-TUNW],[Lm+TUNW,Ln-c1]]:[[c0,Ln-c1]];
    if(on){
     for(const[sa,sb]of SG_){let pa=null;for(let i=0;i<=N;i++){const a=ang(sa+(sb-sa)*i/N),f=bRing(ta,a),b=bRing(tb,a);if(pa&&!(atScreen(ti,r,f[0],f[1])&&atScreen(ti,r,pa.f[0],pa.f[1]))){quad(at3(pa.f,y),at3(f,y),at3(b,y),at3(pa.b,y),[aiw,aiw,ais,ais]);quad(at3(pa.b,y),at3(b,y),at3(b,yn),at3(pa.b,yn),aiw)}pa={f,b}}}
     // aisle: half steps with a worn yellow edge, at the start of the bay
     {const cA=bRing(ta,a0),cB=bRing(tb,a0),dx=cB[0]-cA[0],dn=cB[1]-cA[1],D_=Math.hypot(dx,dn),ux=dx/D_,un=dn/D_,sx=-un*.55,sn=ux*.55,ym=(y+yn)/2,m0=[cA[0]+dx*.5,cA[1]+dn*.5],m1=[cA[0]+dx*.56,cA[1]+dn*.56],q1=[cB[0]-dx*.06,cB[1]-dn*.06],p=(q,s,yy)=>[q[0]+sx*s,yy,-(q[1]+sn*s)];if(!inV&&!atScreen(ti,r,cA[0],cA[1])){quad(p(m0,-1,ym),p(m0,1,ym),p(m1,1,ym),p(m1,-1,ym),aiy);quad(p(m1,-1,ym),p(m1,1,ym),p(cB,1,ym),p(cB,-1,ym),ais);quad(p(m0,-1,y),p(m0,1,y),p(m0,1,ym),p(m0,-1,ym),ais);quad(p(cB,-1,yn+.004),p(cB,1,yn+.004),p([cB[0]+dx*.06,cB[1]+dn*.06],1,yn+.004),p([cB[0]+dx*.06,cB[1]+dn*.06],-1,yn+.004),aiy);
       // a handrail down the middle of the steep upper aisles, one length every other row
       if(ti===2&&r%2===0&&r>1){const h0=at3(m0,ym+.95),h1=at3(cB,yn+.95);bar(at3(m0,ym),h0,.022,rail);bar(h0,at3([cB[0]+dx*.4,cB[1]+dn*.4],yn+.95+(yn-y)*.4),.024,rail)}}}
    }
    const g0=inV&&DR(k)?1.95:.62,g1=inV&&DR(k+1)?1.95:.62,SS_=tun?[[g0,Lm-TUNW-.45],[Lm+TUNW+.45,Ln-g1]]:[[g0,Ln-g1]];for(const[ga,gb]of SS_){const ns=Math.floor((gb-ga)/.52);if(ns<2)continue;const s0=ga+(gb-ga-ns*.52)/2;
    if(on){
     const mid=bRing(ta,(a0+a1)/2);let code=0;if(ti===0&&r>=3&&r<12){const e=mid[0]>0?0:Math.PI,k0=NS/2*(e?1:0),q=((k-k0+3+NS*3+.001)%NS|0),li=6-q;if(q>=0&&q<7)code=li*16+(r-3)+1}
     // seats: one strip a bay, cut into seats by the shader
     const M_=N+1;let ps=null;for(let i=0;i<=M_;i++){const s=s0+ns*.52*i/M_,a=ang(s),f=bRing(ta,a),b=bRing(tb,a),q=[lerp(f[0],b[0],.74),lerp(f[1],b[1],.74)],w=[lerp(f[0],b[0],.86),lerp(f[1],b[1],.86)],l=[lerp(f[0],b[0],.40),lerp(f[1],b[1],.40)],u=ns*i/M_,of=Math.floor((ns-17)/2);if(ps&&!(atScreen(ti,r,q[0],q[1])||atScreen(ti,r,ps.q[0],ps.q[1]))){quad(at3(ps.q,y+.40),at3(q,y+.40),at3(w,y+.84),at3(ps.w,y+.84),red,[[ps.u,1,code,of],[u,1,code,of],[u,2,code,of],[ps.u,2,code,of]]);quad(at3(ps.l,y+.44),at3(l,y+.44),at3(q,y+.41),at3(ps.q,y+.41),red,[[ps.u,3,code,of],[u,3,code,of],[u,4,code,of],[ps.u,4,code,of]])}ps={q,w,l,u}}
    }
    if(plan)for(let i=0;i<ns;i++){
     const a=ang(s0+(i+.5)*.52),f=bRing(ta,a),b=bRing(tb,a);
     if(atScreen(ti,r,f[0],f[1]))continue;
     plan.add3(lerp(f[0],b[0],.66),y,lerp(f[1],b[1],.66));
     plan.add4(Math.atan2(f[1]-b[1],f[0]-b[0]),ti,r,a)
    }
   }}
  }
  // ways in: a concrete box let into the rows, dark behind, number over the door, rails on top
  for(let k=0;k<NS;k++)if(DR(k)){const a=ANG[k],r0=vr[0],r1=vr[1],c0=bRing(Tt(r0),a),c1=bRing(Tt(r1),a),dx=c1[0]-c0[0],dn=c1[1]-c0[1],D_=Math.hypot(dx,dn),ux=dx/D_,un=dn/D_,sx=-un,sn=ux,p=(q,s,yy)=>[q[0]+sx*s,yy,-(q[1]+sn*s)],ya=Y(r0),yb=Y(r1),cb=[c1[0]+ux*2.6,c1[1]+un*2.6],yt=ya+2.12,top=Math.max(yb+.12,yt+.42),cf=[c1[0]-ux*1.0,c1[1]-un*1.0],/* how far in from the lintel, and how high (in the code of the seats, below .5): the shader draws the joints of the formwork and lets the light fall in from the mouth */k_=(...a)=>a.map(([d,h])=>[d,.05+.1*h,0,0]),O=1-D_,hy=h=>h-ya;
   for(const s of[-1,1]){const i=s*1.42,o=s*1.66,h0=ya+.95,h1=top;quad(p(c0,i,ya),p(c1,i,ya),p(c1,i,h1),p(c0,i,h0),lin,k_([O,0],[1,0],[1,hy(h1)],[O,.95]));quad(p(c0,o,ya),p(c1,o,ya),p(c1,o,h1),p(c0,o,h0),lin);quad(p(c0,i,h0),p(c0,o,h0),p(c1,o,h1),p(c1,i,h1),lin);quad(p(c0,i,ya),p(c0,o,ya),p(c0,o,h0),p(c0,i,h0),lin);quad(p(c1,i,ya),p(cb,i,ya),p(cb,i,yt),p(c1,i,yt),lin,k_([1,0],[3.6,0],[3.6,2.12],[1,2.12]));
    const w=s*1.54;bar(p(c0,w,h0+.55),p(c1,w,h1+.55),.022,rail);bar(p(c0,w,h0+.28),p(c1,w,h1+.28),.014,rail);for(const e of[0,.5,1]){const q=[lerp(c0[0],c1[0],e),lerp(c0[1],c1[1],e)],b0=p(q,w,lerp(h0,h1,e)),b1=p(q,w,lerp(h0,h1,e)+.56);bar(b0,b1,.02,rail)}}
   quad(p(c0,-1.42,ya+.01),p(c0,1.42,ya+.01),p(c1,1.42,ya+.01),p(c1,-1.42,ya+.01),conD,k_([O,0],[O,0],[1,0],[1,0]));quad(p(c1,-1.42,ya+.01),p(c1,1.42,ya+.01),p(cb,1.42,ya+.01),p(cb,-1.42,ya+.01),conD,k_([1,0],[1,0],[3.6,0],[3.6,0]));quad(p(cb,-1.42,ya),p(cb,1.42,ya),p(cb,1.42,yt),p(cb,-1.42,yt),dark);quad(p(c1,-1.42,yt),p(c1,1.42,yt),p(cb,1.42,yt),p(cb,-1.42,yt),lin,k_([1,2.12],[1,2.12],[3.6,2.12],[3.6,2.12]));
   // the lintel stands a metre forward of the door
   quad(p(cf,-1.42,yt),p(cf,1.42,yt),p(c1,1.42,yt),p(c1,-1.42,yt),lin,k_([0,2.12],[0,2.12],[1,2.12],[1,2.12]));quad(p(cf,-1.42,yt),p(cf,1.42,yt),p(cf,1.42,top),p(cf,-1.42,top),lin);{/* its back, which only whoever comes out sees: no light falls on it */const cq=[cf[0]+ux*.04,cf[1]+un*.04];quad(p(cq,1.42,yt),p(cq,-1.42,yt),p(cq,-1.42,top),p(cq,1.42,top),conD,k_([1.1,2.12],[1.1,2.12],[1.1,hy(top)],[1.1,hy(top)]))}quad(p(cf,-1.42,top),p(cf,1.42,top),p(c1,1.66,top),p(c1,-1.66,top),lin);/* no lower than the ceiling: it hung into the passage */quad(p(c1,-1.66,Math.max(yb-.3,yt)),p(c1,1.66,Math.max(yb-.3,yt)),p(c1,1.66,top),p(c1,-1.66,top),lin);
   {const h=top+.95;bar(p(cf,-1.42,h),p(cf,1.42,h),.022,rail);bar(p(cf,-1.42,h-.35),p(cf,1.42,h-.35),.013,rail);for(const s of[-1.42,-.47,.47,1.42])bar(p(cf,s,top),p(cf,s,h),.018,rail)}
   const ff=[cf[0]-ux*.02,cf[1]-un*.02];quad(p(ff,-1.3,top-.12),p(ff,1.3,top-.12),p(ff,1.3,top-.02),p(ff,-1.3,top-.02),teal);
   const bl=[44,52,52][ti],N0=[101,201,501][ti],f=((Math.PI/2-a)/6.283185+2)%1;SG.push([[ff[0]-ux*.03,(yt+top-.12)/2,-(ff[1]-un*.03)],[-sx,0,sn],N0+Math.round(f*bl)%bl]);BOWLT.mouths.push([c0[0],ya,c0[1],a,ti,D_,Math.atan2(-un,-ux)])}
  if(on){
   // the rail along the front of each tier, and along the gangway in front of the ways in
   const fr=(t,y,h,gate)=>{const n=[150,200,240][ti];let q=null;for(let i=0;i<=n;i++){const a=i/n*6.283185,p=bRing(t,a),ok=!(ti===2&&t<.7&&Math.abs(p[1]+3)<SCRW&&Math.abs(p[0])>60)&&!(gate&&ANG.some(g=>{const c=bRing(t,g);return Math.hypot(c[0]-p[0],c[1]-p[1])<1.7}));if(q&&ok&&q.ok){bar(at3(q.p,y+h),at3(p,y+h),.026,rail);bar(at3(q.p,y+h*.55),at3(p,y+h*.55),.013,rail);bar(at3(p,y),at3(p,y+h),.02,rail)}q={p,ok}}};
   if(ti)fr(t0+.0012,y0,1.05,0);fr(Tt(vr[0])-.0006,Y(vr[0]),.92,1);if(ti){let q=null;for(let i=0;i<=200;i++){const p=bRing(t0,i/200*6.283185);if(q&&!(ti===2&&Math.abs(p[1]+3)<SCRW&&Math.abs(p[0])>60))quad(at3(q,y0+.2),at3(p,y0+.2),at3(p,y0+.45),at3(q,y0+.45),con);q=p}}
  }
  }
 yield;
 if(on){
  // the big screens' housing: a concrete box standing in the front of the upper tier, with a parapet running down each side
  for(const e of[-1,1]){const X=e*97.1,n0=-3-SCRW,n1=-3+SCRW,T=46.6,q3=(x,n,y)=>[x,y,-n];quad(q3(X,n0,34.4),q3(X,n1,34.4),q3(X,n1,T),q3(X,n0,T),lin);for(const n of[n0,n1]){let pr=null;for(let r=0;r<=13;r++){let a=0;{let lo=-1.2,hi=1.2;for(let i=0;i<30;i++){a=(lo+hi)/2;bRing(lerp(.6,1,r/31),a)[1]>n?hi=a:lo=a}}const x=e*Math.abs(bRing(lerp(.6,1,r/31),a)[0]),y=tierY(2,r);if(pr){quad(q3(pr[0],n,pr[1]-1),q3(x,n,y-1),q3(x,n,T),q3(pr[0],n,T),lin);const o=n+(n>-3?.3:-.3);quad(q3(pr[0],o,pr[1]+1.0),q3(x,o,y+1.0),q3(x,n,y+1.0),q3(pr[0],n,pr[1]+1.0),con);quad(q3(pr[0],o,pr[1]-.2),q3(x,o,y-.2),q3(x,o,y+1.0),q3(pr[0],o,pr[1]+1.0),lin)}pr=[x,y]}quad(q3(X,n,34.4),q3(e*Math.abs(pr[0]),n,34.4),q3(e*Math.abs(pr[0]),n,T),q3(X,n,T),lin)}quad(q3(X,n0,T),q3(X,n1,T),q3(e*108,n1,T),q3(e*108,n0,T),con)}
  // tunnel: side walls that climb with the rows, a dark mouth, and the wall over it
  {const f0=bRing(-.0085,1.5708)[1],row=r=>bRing(lerp(0,.33,r/25),1.5708)[1],nb=row(TUNR),yb=tierY(0,TUNR),q3=(x,n,y)=>[x,y,-n];for(const s of[-1,1]){const x=s*TUNW,o=s*(TUNW+.24);let pn=f0,py=15.55;for(let r=0;r<TUNR;r++){const n=row(r+1),y=tierY(0,r+1)+.95;quad(q3(x,pn,PIT),q3(x,n,PIT),q3(x,n,y),q3(x,pn,py),lin);quad(q3(x,pn,py),q3(x,n,y),q3(o,n,y),q3(o,pn,py),lin);quad(q3(o,pn,PIT),q3(o,n,PIT),q3(o,n,y),q3(o,pn,py),lin);bar(q3(x,pn,py+.12),q3(x,n,y+.12),.02,rail);pn=n;py=y}}
   quad(q3(-TUNW,f0-.1,PIT+.045),q3(TUNW,f0-.1,PIT+.045),q3(TUNW,nb,PIT+.045),q3(-TUNW,nb,PIT+.045),fl);const D=nb+9,H=PIT+2.75;quad(q3(-TUNW,nb,H),q3(TUNW,nb,H),q3(TUNW,nb,yb+.95),q3(-TUNW,nb,yb+.95),lin);quad(q3(-TUNW,nb,H),q3(TUNW,nb,H),q3(TUNW,D,H),q3(-TUNW,D,H),[conD,conD,dark,dark]);for(const s of[-1,1])quad(q3(s*TUNW,nb,PIT),q3(s*TUNW,D,PIT),q3(s*TUNW,D,H),q3(s*TUNW,nb,H),[conD,dark,dark,conD]);quad(q3(-TUNW,nb,PIT+.045),q3(TUNW,nb,PIT+.045),q3(TUNW,D,PIT+.045),q3(-TUNW,D,PIT+.045),[fl,fl,dark,dark]);quad(q3(-TUNW,D,PIT),q3(TUNW,D,PIT),q3(TUNW,D,H),q3(-TUNW,D,H),dark);bar(q3(-TUNW,nb,yb+1.5),q3(TUNW,nb,yb+1.5),.024,rail)}
  // the wall in front of row one, with its rail
  for(let i=0;i<200;i++){const p=bRing(-.0085,i/200*6.283185),q=bRing(-.0085,(i+1)/200*6.283185),p1=bRing(0,i/200*6.283185),q1=bRing(0,(i+1)/200*6.283185),mx=(p[0]+q[0])/2,mn=(p[1]+q[1])/2;if(mn>0&&Math.min(Math.abs(p[0]),Math.abs(q[0]))<TUNW)for(const o of[p,q,p1,q1])if(Math.abs(o[0])<TUNW)o[0]=Math.sign(mx)*TUNW;{quad(at3(p,PIT),at3(q,PIT),at3(q,15.55),at3(p,15.55),wall);quad(at3(p,15.38),at3(q,15.38),at3(q1,15.4),at3(p1,15.4),conD);quad(at3(p,15.55),at3(q,15.55),at3([q[0]*1.004,q[1]*1.004],15.58),at3([p[0]*1.004,p[1]*1.004],15.58),con);bar(at3(p,16.25),at3(q,16.25),.024,rail);if(i%2)bar(at3(p,15.55),at3(p,16.25),.02,rail)}}
  /* the walkways behind the lower and the middle tier, from the glass of the boxes to the ribbon in front of the next tier. Without them one looked from above through the stadium: at a bright nothing from under the
     roof, where the town is not drawn, and at the podium from over it */
  for(const[t0,y0,t1,y1]of[[.3265,28.55,.421,28.45],[.5475,37.2,.601,37.25]])for(let i=0;i<220;i++){const a=i/220*6.283185,b=(i+1)/220*6.283185;quad(at3(bRing(t0,a),y0),at3(bRing(t0,b),y0),at3(bRing(t1,b),y1),at3(bRing(t1,a),y1),con)}
 }
 if(plan)BSEAT=plan.out();
 else{SG.length=s0;BOWLT.mouths.length=m0_}
 };
 // Pass full arrays straight through. Trim a partial batch so the
 // memory manager can release its whole buffer after upload.
 const shape=()=>{
  const g=new THREE.BufferGeometry(),attr=(a,k)=>new THREE.BufferAttribute(
   a.length===a.a.length?a.a:a.out(),k);
  g.setAttribute('position',attr(P,3));g.setAttribute('color',attr(C_,compactStands?4:3));g.setAttribute('aS2',attr(K_,compactStands?2:4));
  g.setIndex(P.length/3>65535?attr(I,1):I.index(P.length/3));sheetNormals(g);
  P=C_=K_=I=null;
  return g
 };
 const uSt={value:new THREE.Vector4(0,-99,0,0)};BOWLT.uSt=uSt;
 const standAttr=compactStands?'attribute vec2 aS2;uniform vec3 uStandColor['+standColors.length+'];':'attribute vec4 aS2;',
  standDecode=compactStands?'vColor.rgb=uStandColor[int(color.r)];vS2=aS2;vLt=vec2(color.g,color.b-128.);':'vS2=aS2.xy;vLt=aS2.zw;';
 const m=M(0xffffff,.72,0,{vertexColors:true,side:2});patch(m,standAttr+'flat varying vec2 vLt;varying vec2 vS2;varying vec3 vPw;varying vec3 vNw;',standDecode+'vPw=transformed;vNw=normal;','flat varying vec2 vLt;varying vec2 vS2;varying vec3 vPw,vNw;uniform sampler2D tLet;uniform vec4 uSt;uniform float uMatch;'+LMG+FLOOD,{'color_fragment':`#include <color_fragment>
 float ds=length(vPw-cameraPosition),stR=.80;vec2 wS=fwidth(vS2)+1e-5;if(vS2.y>.5){bool pan=vS2.y>2.5;if(distance(vPw,uSt.xyz)<uSt.w)discard;float f=fract(vS2.x),y=vS2.y-(pan?3.:1.),fw=clamp(1.3-fwidth(vS2.x)*2.4,0.,1.);float e=abs(f-.5),r=smoothstep(.455,.44,e+(pan?0.:max(0.,y-.72)*max(0.,y-.72)*2.2));if(fw>.3&&r<.5)discard;float id=h21(vec2(floor(vS2.x),floor(vPw.y*3.)));
   vec3 sc=diffuseColor.rgb;if(vLt.x>.5){float li=floor((vLt.x-1.)/16.),ro=mod(vLt.x-1.,16.),co=16.-(floor(vS2.x)-vLt.y);if(co>-.5&&co<16.5){float q=texelFetch(tLet,ivec2(int(li*17.+co),int(ro)),0).r;sc=q>.8?vec3(.012,.018,.055):q>.3?vec3(.62,.62,.60):sc;}}
   // sun fades some seats more than others; a moulded back is darkest at its foot and catches light along the top
   sc*=.86+.24*id;sc=mix(sc,sc*vec3(1.12,1.5,1.4),.25*h21(vec2(id,3.)));sc*=pan?mix(1.,.62+.3*y,fw):mix(1.,.50+.55*smoothstep(0.,.6,y)-.30*smoothstep(.44,.50,y)*smoothstep(.60,.52,y)+.35*smoothstep(.84,.95,y),fw);sc*=mix(.80,1.,fw)*mix(1.,.20,uMatch);diffuseColor.rgb=sc;stR=.36;}
 else{float up=step(.5,vNw.y);diffuseColor.rgb*=.80+.32*fbm(vPw.xz*.7+vPw.y);diffuseColor.rgb*=1.-.09*smoothstep(.52,.75,fbm(vPw.xz*vec2(1.9,1.9)+vPw.y*3.));if(up>.5)diffuseColor.rgb*=mix(1.,.72,uMatch);
   ${/* a way in: concrete as the boards left it, a sheet 1.25 m wide, one joint across at 1.25, a hole at each tie, no two sheets of one grey; grime along the floor. Under the lintel the light comes from the mouth alone */''}if(vS2.y>.04){float x=vS2.x,h=(vS2.y-.05)*10.;vec2 fw=wS*vec2(1.,10.);if(abs(vNw.y)<.5){vec2 g=vec2(x,h)/1.25+vec2(.35,0.),i=floor(g),f=abs(fract(g)-.5),w=fw/1.25;float jn=max(smoothstep(.494-w.x,.497,f.x)*min(1.,.012/w.x),smoothstep(.494-w.y,.497,f.y)*min(1.,.012/w.y)),t=length((abs(fract(g)-.5)-vec2(.27))*1.25);
    diffuseColor.rgb*=(.90+.20*h21(i+step(0.,vNw.x)*7.))*(1.-.45*jn)*(1.-.5*smoothstep(.016+fw.x,.010,t)*min(1.,.012/fw.x));diffuseColor.rgb*=1.-.22*smoothstep(.45,.75,vn(vec2(x*2.7,h*.35)+vPw.x))*smoothstep(.2,1.4,h);diffuseColor.rgb*=mix(.72,1.,smoothstep(0.,.30,h));}
    diffuseColor.rgb*=.05+.95*exp(-max(x,0.)*(vNw.y<-.5?1.5:1.05));}}`,'roughnessmap_fragment':'float roughnessFactor=mix(stR,.25,uWet*.4);','emissivemap_fragment':'totalEmissiveRadiance+=flood(diffuseColor.rgb,normalize(vNw))*bLamp(vPw);','lights_fragment_end':'#include <lights_fragment_end>\n'+BLIT('vPw'),'aomap_fragment':'if(vS2.y<.5&&vNw.y>.5)reflectedLight.indirectDiffuse*=mix(.72,.45,uMatch);'});m.userData.u={tLet:{value:LT},uSt,uFlood};
 if(compactStands)m.userData.u.uStandColor={value:new Float32Array(standColors.flat())};
 const me=new THREE.Mesh(new THREE.BufferGeometry(),m);me.receiveShadow=true;BOWL.add(me);BOWL.userData.seats=me;
 if(LITE){me.visible=BOWL.visible=false;/* a few milliseconds a frame while you come near, handed over in pieces of 50,000 corners; at once only for somebody who is suddenly inside */
  let job=null,parts=null;const piece=()=>{if(!P)return;const q=new THREE.Mesh(shape(),m);q.receiveShadow=true;q.layers.mask=me.layers.mask;q.userData.live=1;parts.push(q);BOWL.add(q)},
   run=function*(){for(const _ of lay()){if(P&&P.length>15e4){piece();yield}else yield}piece()};
  BOWLT.near=(p,see,soon)=>{const r=Math.hypot(p.x,p.z);if(!parts){if(see||soon||r<150||p.y>45&&r<620){parts=[];job=run()}}
   if(job){const t=performance.now();on=true;do{if(job.next().done){job=null;break}}while(see&&!soon||performance.now()-t<5);on=false;BOWLT.busy=!!job}
   else if(parts&&!see&&!soon&&(r>760||p.y<40&&r>230)){for(const q of parts){BOWL.remove(q);q.geometry.dispose()}parts=null}}}
 /* nobody at the start sees into the bowl: the rows, a seventh of a second of work, are laid when the ride has begun, before anything in here is made or shown (17d_a_bowl.js) */
 BOWLT.lay=async()=>{for(const _ of lay())if(SLO.end<performance.now())await breathe(6100);if(on){const old=me.geometry;me.geometry=shape();old.dispose()}
 // the numbers over the doors: white plate, black figures, green running man
 const cw=64,ch=40,co=16,[c,q]=canv(cw*co,ch*Math.ceil(SG.length/co)),H=c.height;const P=[],U_=[],I=[];SG.forEach(([o,r,n],i)=>{const x=(i%co)*cw,y=(i/co|0)*ch;q.fillStyle='#f4f5f3';q.fillRect(x,y,cw,ch);q.fillStyle='#14161a';q.font='700 25px Arial';q.textAlign='center';q.textBaseline='middle';q.fillText(n,x+cw/2,y+14);q.fillStyle='#0b8f4a';q.fillRect(x+12,y+28,40,9);q.fillStyle='#fff';q.fillRect(x+18,y+31,4,4);q.fillRect(x+30,y+32,14,2);
   const w=.46,h=.29,b=P.length/3;for(const[s,t]of[[-1,-1],[1,-1],[1,1],[-1,1]]){P.push(o[0]+r[0]*s*w/2,o[1]+t*h/2,o[2]+r[2]*s*w/2);U_.push((x+(s+1)/2*cw)/c.width,1-(y+(1-t)/2*ch)/H)}I.push(b,b+1,b+2,b,b+2,b+3)});/* and the backs */{const n=P.length/3;P.push(...P);U_.push(...U_);for(let i=0;i<n;i+=4)I.push(n+i,n+i+2,n+i+1,n+i,n+i+3,n+i+2)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U_,2));g.setIndex(I);g.computeVertexNormals();BOWL.add(new THREE.Mesh(whiteOn(g),bowlM(2,0xffffff,.5,0,tex(c))))};if(SLO.full)await BOWLT.lay();
 if(ledRib[0])ledRib[0].visible=false;BRD.userData.day=1}
/* Where the bowl is solid. The floor under any point inside: pitch, or the row of seats there. groundAt() asks this first, so nothing that flies or walks can sink below the grass or into a stand */
const bowlT=(x,n)=>{let a=0,b=1;const out=t=>{const e=lerp(.36,1,Math.min(1,t*1.15)),A=lerp(61,123,t),B=lerp(43,117,t);return Math.pow(Math.abs(x)/A,2/e)+Math.pow(Math.abs(n-lerp(-5,0,t))/B,2/e)>1};if(!out(0))return -1;if(out(1))return 2;for(let i=0;i<14;i++){const m=(a+b)/2;out(m)?a=m:b=m}return(a+b)/2};
const bowlFloor=(x,n)=>{const t=bowlT(x,n);if(t<0)return PY;if(t>1)return 57.5;if(t<=.34)return tierY(0,Math.min(25,t/.33*25));if(t<.42)return 28.6;if(t<=.56)return tierY(1,Math.min(10,(t-.42)/.13*10));if(t<.6)return 37.6;if(atScreen(2,0,x,n)&&t<.76)return 46.6;return tierY(2,(t-.6)/.4*31)};
{const g0=groundAt;groundAt=(x,n,y)=>Math.hypot(x,n)<132&&(y===undefined||y>PIT-8)?Math.max(bowlFloor(x,n),-99):g0(x,n,y)}
