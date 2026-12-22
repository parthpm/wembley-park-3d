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
 vec3 g=vec3(.058,.142,.020);g*=.86+.28*fbm(p*.09+3.);g=mix(g,g*vec3(1.18,1.05,.8),smoothstep(.45,.75,fbm(p*.33)));
 float nd=1.-smoothstep(6.,38.,dc);g*=mix(vec3(1.),surfA(7.,p*.62),nd*.55);g*=1.+(vn(p*vec2(38.,90.))-.5)*.5*nd;g*=1.+(vn(p*7.)-.5)*.16*(1.-smoothstep(30.,130.,dc));
 float gr=vn(p*vec2(140.,300.)+vn(p*31.)*3.)-.5;g*=1.+gr*.7*(1.-smoothstep(2.,14.,dc));
 g*=1.+sheen*in_;g=mix(vec3(.040,.100,.028)*(.9+.2*fbm(p*.6)),g,in_);
 // wear: goalmouths, the spots, the line the assistants run
 vec2 a=abs(p);float w=smoothstep(5.2,1.,length((a-vec2(51.4,0.))*vec2(1.5,.95)))*.75+smoothstep(1.6,.2,length(a-vec2(41.5,0.)))*.5+smoothstep(2.4,.3,length(p))*.4+smoothstep(.7,.1,abs(a.y-35.2))*.35*in_;w*=smoothstep(.25,.7,fbm(p*1.7)+.18);g=mix(g,vec3(.165,.150,.070)*(.8+.5*vn(p*22.)),clamp(w,0.,.62));
 float d=marks(p),fw=max(fwidth(p.x),fwidth(p.y))*.75;float l=(1.-smoothstep(.055-fw*.5,.065+fw*.5,d))*min(1.,.062/max(fw*.55,.062)+.12);l*=.86+.14*vn(p*26.);g=mix(g,vec3(.62,.66,.60),l*.93);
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
 const m=new THREE.MeshBasicMaterial({map:tx,side:2});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uTime:U.uTime,uBrd,uFlood,uAmb:U.uAmb});s.fragmentShader='uniform float uTime,uBrd,uFlood;uniform vec3 uAmb;\n'+s.fragmentShader.replace('#include <map_fragment>',`{vec2 u=vMapUv;vec3 c;if(u.y<0.){float y=u.y+2.;vec2 q=vec2(fract(u.x/.96),y);c=vec3(.075,.08,.088);c*=1.-.5*step(.40,abs(q.x-.5))*step(abs(q.y-.5),.42);c=mix(c,vec3(.23),min(1.,step(.475,abs(q.x-.5))+step(abs(q.y-.12),.03)+step(.95,q.y)));c=mix(c,vec3(.02),step(abs(q.x-.5),.16)*step(abs(q.y-.62),.13));c=mix(c,vec3(.45,.03,.03),step(abs(q.x-.36),.012)*step(abs(q.y-.62),.015));c*=uAmb*.55+uFlood*.55;}else{float T=uTime/9.,k=floor(T),f=fract(T);float roll=smoothstep(.93,1.,f);float y=u.y+roll;float sl=k+step(1.,y);y=fract(y);float id=mod(sl*3.,11.);
  if(id<8.)c=texture2D(map,vec2(u.x/8.5,(7.-id+clamp(y,.02,.98))/8.)).rgb;else{float ch=fract(u.x/3.4-uTime*.35+abs(y-.5)*1.2*1.);c=vec3(.010,.016,.040)+vec3(.02,.12,.75)*smoothstep(.55,.95,ch)*step(ch,.96);}
  vec2 px=u*vec2(100.,90.);float fw=max(length(dFdx(px)),length(dFdy(px)));float dd=length(fract(px)-.5);c*=mix(1.,smoothstep(.55,.2,dd)*1.9+.1,clamp(1.2-fw*2.2,0.,1.));c*=uBrd;}
  diffuseColor.rgb=c;}`)};
 // runs: facing the pitch, slightly raked; dark cabinets behind
 const P=[],UV=[],I=[],R=(ax,az,bx,bz)=>{const L=Math.hypot(bx-ax,bz-az),nx=(bz-az)/L,nz=-(bx-ax)/L,b=P.length/3,q=[[ax,az,.06,0,0],[bx,bz,.06,L,0],[bx,bz,.96,L,1],[ax,az,.96,0,1]];for(const[x,z,y,u,w]of q){const k=pv(x-nx*y*.10*-1*-1,y,z-nz*y*.10*-1*-1);P.push(k.x,k.y,k.z);UV.push(u,w)}I.push(b,b+1,b+2,b,b+2,b+3);const o=.34,c=P.length/3;for(const[x,z,y]of[[ax,az,.98],[bx,bz,.98],[bx,bz,0],[ax,az,0]]){const back=y>.5?.10:o,k=pv(x-nx*back,y,z-nz*back);P.push(k.x,k.y,k.z);UV.push(x===ax&&z===az?0:L,y>.5?-1:-2)}I.push(c,c+1,c+2,c,c+2,c+3)};
 // normal must point at the pitch: order the ends so (dz,-dx) faces the centre
 const RR_=(ax,az,bx,bz)=>{const nx=bz-az,nz=-(bx-ax);nx*(ax+bx)+nz*(az+bz)<0?R(ax,az,bx,bz):R(bx,bz,ax,az)};
 RR_(-55.5,-38.6,55.5,-38.6);RR_(-55.5,38.6,-27,38.6);RR_(27,38.6,55.5,38.6);RR_(-7.5,38.6,-3.2,38.6);RR_(3.2,38.6,7.5,38.6);for(const e of[-1,1]){RR_(e*57.2,-36.6,e*57.2,36.6);for(const s of[-1,1])RR_(e*55.5,s*38.6,e*57.2,s*36.6)}
 const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(P,3));q.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));q.setIndex(I);const me=new THREE.Mesh(q,m);BOWL.add(me);return me})();
/* ---------- the terraces: stepped rows, red seats, aisles, ways in ---------- */
const bRing=(t,a)=>{const e=lerp(.36,1,Math.min(1,t*1.15)),A=lerp(61,123,t),B=lerp(43,117,t),c=Math.cos(a),s=Math.sin(a);return[A*Math.sign(c)*Math.abs(c)**e,lerp(-5,0,t)+B*Math.sign(s)*Math.abs(s)**e]};
const TIER=[[0,15.4,.33,25.2,25],[.42,29.4,.55,34.2,10],[.6,38.2,1,57.5,31]],BSEAT=[];// x, y, n, facing, tier, row, angle
const uCrw={value:new THREE.Vector4(.2,.2,0,0)},uNC={value:new THREE.Vector4(0,0,0,0)};
{const oldBowl=scene.children.find(o=>o.isMesh&&o.geometry.attributes.aS);BOWL.userData.old=oldBowl;
 const P=[],C_=[],K_=[],I=[],red=[.40,.008,.012],con=[.30,.30,.295],conD=[.20,.20,.20],teal=[.05,.42,.42],dark=[.012,.013,.015],yel=[.55,.42,.05];
 const quad=(a,b,c,d,col,k0=null)=>{const o=P.length/3;P.push(...a,...b,...c,...d);for(let i=0;i<4;i++){C_.push(...(col[0].length?col[i]:col));K_.push(...(k0?k0[i]:[0,0]))}I.push(o,o+1,o+2,o,o+2,o+3)};
 const NS=40,ANG=[];{// aisle angles, evenly spaced along the lower tier
  const M_=4000,L=[0];let q=bRing(.16,0);for(let i=1;i<=M_;i++){const p=bRing(.16,i/M_*6.283185);L.push(L[i-1]+Math.hypot(p[0]-q[0],p[1]-q[1]));q=p}for(let k=0;k<NS;k++){const T=(k+.5)/NS*L[M_];let i=0;while(L[i]<T)i++;ANG.push(i/M_*6.283185)}}
 const at3=(p,y)=>[p[0],y,-p[1]];
 TIER.forEach(([t0,y0,t1,y1,R],ti)=>{const Y=r=>lerp(y0,y1,Math.min(1,r/R)**1.12),Tt=r=>lerp(t0,t1,r/R),vr=ti===0?[9,14]:ti===2?[6,11]:[99,99],isV=k=>ti!==1&&k%2===(ti?1:0);
  for(let r=0;r<R;r++){const ta=Tt(r),tb=Tt(r+1),y=Y(r),yn=Y(r+1);
   for(let k=0;k<NS;k++){const a0=ANG[k],a1=k+1<NS?ANG[k+1]:ANG[0]+6.283185,bend=Math.abs(Math.sin(2*a0))>.12||Math.abs(Math.sin(2*a1))>.12,N=bend?9:3;
    // one bay between aisles, walked in even steps of arc
    const F_=24,pl=[],ln=[0];for(let i=0;i<=F_;i++){const p=bRing(ta,lerp(a0,a1,i/F_));pl.push(p);if(i)ln.push(ln[i-1]+Math.hypot(p[0]-pl[i-1][0],p[1]-pl[i-1][1]))}const Ln=ln[F_],ang=s=>{let i=1;while(i<F_&&ln[i]<s)i++;return lerp(a0,a1,(i-1+(s-ln[i-1])/(ln[i]-ln[i-1]||1))/F_)};
    let pa=null;for(let i=0;i<=N;i++){const a=ang(Ln*i/N),f=bRing(ta,a),b=bRing(tb,a);if(pa){quad(at3(pa.f,y),at3(f,y),at3(b,y),at3(pa.b,y),[con,con,conD,conD]);quad(at3(pa.b,y),at3(b,y),at3(b,yn),at3(pa.b,yn),con)}pa={f,b}}
    // aisle: half step with a yellow edge, at the start of the bay
    {const cA=bRing(ta,a0),cB=bRing(tb,a0),dx=cB[0]-cA[0],dn=cB[1]-cA[1],D_=Math.hypot(dx,dn),ux=dx/D_,un=dn/D_,sx=-un*.55,sn=ux*.55,ym=(y+yn)/2,m0=[cA[0]+dx*.5,cA[1]+dn*.5],p=(q,s,yy)=>[q[0]+sx*s,yy,-(q[1]+sn*s)];if(!(isV(k)&&r>=vr[0]-1&&r<=vr[1])){quad(p(m0,-1,ym),p(m0,1,ym),p(cB,1,ym),p(cB,-1,ym),[yel,yel,con,con]);quad(p(m0,-1,y),p(m0,1,y),p(m0,1,ym),p(m0,-1,ym),con)}}
    const g0=isV(k)&&r>=vr[0]&&r<vr[1]?2.0:.62,g1=isV((k+1)%NS)&&r>=vr[0]&&r<vr[1]?2.0:.62,ns=Math.floor((Ln-g0-g1)/.52);if(ns<2)continue;const s0=g0+(Ln-g0-g1-ns*.52)/2;
    // seats: one strip a bay, cut into seats by the shader
    const M_=N+1;let ps=null;for(let i=0;i<=M_;i++){const s=s0+ns*.52*i/M_,a=ang(s),f=bRing(ta,a),b=bRing(tb,a),q=[lerp(f[0],b[0],.74),lerp(f[1],b[1],.74)],w=[lerp(f[0],b[0],.86),lerp(f[1],b[1],.86)];if(ps)quad(at3(ps.q,y+.10),at3(q,y+.10),at3(w,y+.84),at3(ps.w,y+.84),red,[[ps.u,1],[ns*i/M_,1],[ns*i/M_,2],[ps.u,2]]);ps={q,w,u:ns*i/M_}}
    for(let i=0;i<ns;i++){const a=ang(s0+(i+.5)*.52),f=bRing(ta,a),b=bRing(tb,a);const dx=f[0]-b[0],dn=f[1]-b[1];BSEAT.push(lerp(f[0],b[0],.55),y,lerp(f[1],b[1],.55),Math.atan2(dn,dx),ti,r,a)}}
   }
  // ways in: sloping concrete cheeks, teal lining, dark doorway
  for(let k=0;k<NS;k++)if(isV(k)){const a=ANG[k],r0=vr[0],r1=vr[1],c0=bRing(Tt(r0),a),c1=bRing(Tt(r1),a),dx=c1[0]-c0[0],dn=c1[1]-c0[1],D_=Math.hypot(dx,dn),sx=-dn/D_,sn=dx/D_,p=(q,s,yy)=>[q[0]+sx*s,yy,-(q[1]+sn*s)],ya=Y(r0),yb=Y(r1);
   for(const s of[-1,1]){const i=s*1.55,o=s*1.78;quad(p(c0,i,ya),p(c1,i,ya),p(c1,i,yb+1.05),p(c0,i,ya+1.05),teal);quad(p(c0,o,ya),p(c1,o,yb),p(c1,o,yb+1.05),p(c0,o,ya+1.05),con);quad(p(c0,i,ya+1.05),p(c0,o,ya+1.05),p(c1,o,yb+1.05),p(c1,i,yb+1.05),con);quad(p(c0,i,ya),p(c0,o,ya),p(c0,o,ya+1.05),p(c0,i,ya+1.05),con)}
   const yt=Math.min(ya+2.2,yb);quad(p(c0,-1.55,ya+.01),p(c0,1.55,ya+.01),p(c1,1.55,ya+.01),p(c1,-1.55,ya+.01),conD);quad(p(c1,-1.55,ya),p(c1,1.55,ya),p(c1,1.55,yt),p(c1,-1.55,yt),dark);quad(p(c1,-1.78,yt),p(c1,1.78,yt),p(c1,1.78,yb+1.05),p(c1,-1.78,yb+1.05),teal)}});
 // the wall in front of row one, with its rail
 const wall=[.055,.058,.066],rail=[.45,.47,.48];for(let i=0;i<200;i++){const p=bRing(0,i/200*6.283185),q=bRing(0,(i+1)/200*6.283185),mx=(p[0]+q[0])/2,mn=(p[1]+q[1])/2,tun=Math.abs(mx)<3.4&&mn>0;if(!tun){quad(at3(p,PIT),at3(q,PIT),at3(q,16.25),at3(p,16.25),mn>0&&Math.abs(mx)<26?red:wall);quad(at3(p,16.25),at3(q,16.25),at3([q[0]*1.003,q[1]*1.003],16.33),at3([p[0]*1.003,p[1]*1.003],16.33),rail)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C_,3));g.setAttribute('aS2',new THREE.Float32BufferAttribute(K_,2));g.setIndex(I);g.computeVertexNormals();
 const m=M(0xffffff,.72,0,{vertexColors:true,side:2});patch(m,'attribute vec2 aS2;varying vec2 vS2;varying vec3 vPw;varying vec3 vNw;','vS2=aS2;vPw=transformed;vNw=normal;','varying vec2 vS2;varying vec3 vPw,vNw;'+LMG+FLOOD,{'color_fragment':`#include <color_fragment>
 float ds=length(vPw-cameraPosition);if(vS2.y>.5){float f=fract(vS2.x),y=vS2.y-1.,fw=clamp(1.3-fwidth(vS2.x)*2.4,0.,1.);float e=abs(f-.5),r=smoothstep(.455,.44,e+max(0.,y-.86)*max(0.,y-.86)*4.);if(fw>.3&&r<.5)discard;float id=h21(vec2(floor(vS2.x),floor(vPw.y*3.)));
   diffuseColor.rgb*=.82+.3*id;diffuseColor.rgb*=mix(1.,.55+.6*smoothstep(0.,.55,y)-.35*smoothstep(.40,.46,y)*smoothstep(.56,.48,y),fw);diffuseColor.rgb*=mix(.78,1.,fw);}
 else{diffuseColor.rgb*=.82+.3*fbm(vPw.xz*.7+vPw.y);if(vNw.y>.5)diffuseColor.rgb*=.8;}`,'emissivemap_fragment':'totalEmissiveRadiance+=flood(diffuseColor.rgb,normalize(vNw))*.62;','aomap_fragment':'reflectedLight.indirectDiffuse*=.55;reflectedLight.indirectSpecular*=.4;'});m.onBeforeCompile=(f=>s=>{f(s);s.uniforms.uFlood=uFlood})(m.onBeforeCompile);
 const me=new THREE.Mesh(g,m);me.receiveShadow=true;BOWL.add(me);BOWL.userData.seats=me;
 if(ledRib[0])ledRib[0].visible=false;BRD.userData.day=1}
