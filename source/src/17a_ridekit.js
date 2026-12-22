/* ---------- things seen from half a metre away: gloves, sleeves, cockpit fittings, basket, drone ---------- */
await new Promise(r=>{if(window.WKIT)return r();const s=document.createElement('script');s.src='wembley-kit.js';s.onload=s.onerror=r;document.head.append(s)});
const KIT_={};
{const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;for(const k in window.WKIT||{}){const q=WKIT[k],P=new Int16Array(b64(q.p)),p=new Float32Array(P.length);for(let i=0;i<P.length;i++)p[i]=P[i]/20000;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(new Int8Array(b64(q.n)),3,true));g.setAttribute('aG',new THREE.BufferAttribute(new Uint8Array(b64(q.a)),4,true));g.setIndex(new THREE.BufferAttribute(new Uint16Array(b64(q.i)),1));KIT_[k]=g}}
// left hand from the right one: mirror across the bike, turn the triangles back round
const mirrorZ=(g,dz)=>{const a=g.clone().translate(0,0,dz),b=a.clone(),p=b.attributes.position,n=b.attributes.normal,I=b.index.array;for(let i=0;i<p.count;i++){p.setZ(i,-p.getZ(i));n.setZ(i,-n.getZ(i))}for(let i=0;i<I.length;i+=3){const t=I[i];I[i]=I[i+1];I[i+1]=t}return mergeGeometries([a,b])};
// bump from a height in metres, faded out once a pixel covers more than the pattern
const BUMP=`vec3 bumpH(vec3 vp,vec3 n,float h){vec3 a=dFdx(vp),b=dFdy(vp),r1=cross(b,n),r2=cross(n,a);float d=dot(a,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(d)*n-g);}
float pxOf(vec3 p){return max(length(dFdx(p)),length(dFdy(p)));}`;
const uBr={value:0},HANDV='attribute vec4 aG;varying vec4 vG;varying vec3 vL;uniform float uBr;';
const gloveM=(()=>{const m=M(0xffffff,.8,0);m.userData.u={uBr};m.userData.k='glove';return patch(m,HANDV,'vG=aG;vL=position;{float a=-uBr*aG.z*.20,c=cos(a),s=sin(a);vec2 q=transformed.xy-vec2(.322,1.150);transformed.xy=vec2(.322,1.150)+vec2(c*q.x+s*q.y,-s*q.x+c*q.y);}','varying vec4 vG;varying vec3 vL;float gH,gR;'+LMG+BUMP,{color_fragment:`#include <color_fragment>
{float m=vG.x,px=pxOf(vL),fd=1.-smoothstep(.0003,.0011,px),lea=smoothstep(.80,.92,m),cuf=smoothstep(.16,.30,m)*(1.-smoothstep(.40,.5,m)),str=smoothstep(.5,.6,m)*(1.-smoothstep(.72,.8,m));vec3 p=vL;
 // softshell back: a fine twill; palm and finger sides: grained leather; knitted cuff; webbing strap
 vec2 q=vec2(p.x+p.y*.5,p.z)*1000.;float tw=abs(fract((q.x+q.y)*.62)-.5)*2.,cr=vn(q*1.9);float wv=mix(.5,tw*.65+cr*.35,fd);
 float gr=vn(p.xz*1400.+p.y*900.)*.6+vn(p.xz*3100.-p.y*1700.)*.4;float ath=atan(p.z*0.+abs(p.z)-.285,p.y-1.125);float rib=.5+.5*cos(ath*64.);float web=.5+.5*sin(p.x*3600.);
 vec3 c=mix(vec3(.030,.033,.038),vec3(.052,.056,.062),wv);c=mix(c,vec3(.030,.025,.021)*(.75+.5*gr),lea);c=mix(c,vec3(.018,.019,.021)*(.55+.75*mix(.5,rib,fd)),cuf);c=mix(c,vec3(.040,.042,.045)*(.8+.4*mix(.5,web,fd)),str);
 // wear: paler where the cloth rubs, dusty in the hollows
 c*=.82+.36*vn(p.xz*70.+3.);
 float sm=vG.y*6.,ed=1.-smoothstep(.25,1.1,sm),st=(1.-smoothstep(.34,.52,sm))*smoothstep(.22,.32,fract(p.x*330.+p.y*120.))*step(m,.2);c*=1.-.45*ed*step(m,.2);c=mix(c,vec3(.17,.175,.18),st);
 float tab=str*smoothstep(.006,.004,abs(p.z>0.?p.z-.281:p.z+.281));c=mix(c,vec3(.42,.43,.44),tab*.8);
 gH=(wv*.00010*(1.-lea)*(1.-cuf)*(1.-str)+gr*.00016*lea+rib*.0005*cuf+web*.00018*str)*fd+st*.00022-ed*.0004*step(m,.2);gR=mix(.86,.50+.18*gr,lea);gR=mix(gR,.42,tab);diffuseColor.rgb=c;}`,
 roughnessmap_fragment:'float roughnessFactor=gR;',normal_fragment_maps:'normal=bumpH(-vViewPosition,normal,gH);'})})();
const sleeveM=(()=>{const m=M(0xffffff,.9,0);m.userData.k='sleeve';return patch(m,'attribute vec4 aG;varying vec4 vG;varying vec3 vL;','vG=aG;vL=position;','varying vec4 vG;varying vec3 vL;float gH,gR;'+LMG+BUMP,{color_fragment:`#include <color_fragment>
{float s=vG.x*.6995,a=vG.y*6.28318,px=pxOf(vL),fd=1.-smoothstep(.0004,.0013,px),cuff=1.-smoothstep(.0385,.0395,s);
 float u=a*.052*620.,w=s*620.;vec2 k=vec2(fract(u)-.5,w);float kn=abs(fract(w+abs(k.x)*1.1)-.5)*2.*smoothstep(.5,.30,abs(k.x));float rib=.5+.5*cos(a*74.);
 vec3 c=vec3(.030,.085,.300)*mix(.80,1.,mix(.6,kn,fd))*mix(.42,1.08,smoothstep(.05,.75,vG.z));c*=.90+.20*vn(vL.xz*46.);c=mix(c,c+vec3(.02),.35*vn(vL.xz*900.+vL.y*700.)*fd);
 c=mix(c,vec3(.016,.017,.020)*(.5+.85*mix(.55,rib,fd)),cuff);float seam=(1.-smoothstep(.0,.0012,abs(s-.0395)));c*=1.-.55*seam;
 // seam down the inside of the arm
 float sl=abs(a-4.35)*.05;c*=1.-.35*(1.-smoothstep(.0003,.0012,sl))*(1.-cuff);
 gH=kn*.00016*fd*(1.-cuff)+rib*.0009*cuff*fd-seam*.0010-(1.-smoothstep(0.,.0012,sl))*.0007*(1.-cuff);diffuseColor.rgb=c;}`,normal_fragment_maps:'normal=bumpH(-vViewPosition,normal,gH);'})})();
/* fittings that only the bike you ride carries */
const tubeZ=(P,r,s=20,c=8)=>new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map(p=>new V3(...p))),s,r,c);
const wireBasket=(fine)=>{const T_={dark:[]},c=fine?6:4,t=(a,b,r)=>{const A=new V3(...a),d=new V3(...b).sub(A),L=d.length(),g=new THREE.CylinderGeometry(r,r,L,c,1,true);g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new V3(0,1,0),d.divideScalar(L)));T_.dark.push(g.translate(A.x+d.x*L/2,A.y+d.y*L/2,A.z+d.z*L/2))};
 // floor and rim rectangles with rounded corners, joined by uprights and hoops
 const rect=(x0,x1,z,y,k=.028)=>{const P=[];for(const[cx,cz,a]of[[x1-k,z-k,0],[x0+k,z-k,1],[x0+k,-z+k,2],[x1-k,-z+k,3]])for(let i=0;i<=3;i++){const q=(a+i/3)*Math.PI/2;P.push([cx+Math.cos(q)*k,y,cz+Math.sin(q)*k])}return P},ring=(P,r)=>{for(let i=0;i<P.length;i++)t(P[i],P[(i+1)%P.length],r)},at=(P,u)=>{let L=0;const l=P.map((p,i)=>{const q=P[(i+1)%P.length];return Math.hypot(q[0]-p[0],q[2]-p[2])}),S=l.reduce((a,b)=>a+b);u=u*S;for(let i=0;i<P.length;i++){if(u<=l[i]){const q=P[(i+1)%P.length],k=u/l[i];return[lerp(P[i][0],q[0],k),P[i][1],lerp(P[i][2],q[2],k)]}u-=l[i]}return P[0]};
 const lo=rect(.545,.765,.135,.893),hi=rect(.512,.812,.182,1.075),mix_=k=>rect(lerp(.545,.512,k),lerp(.765,.812,k),lerp(.135,.182,k),lerp(.893,1.075,k));
 if(fine)T_.dark.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hi.map(p=>new V3(...p)),true,'centripetal'),72,.0052,10,true));else ring(hi,.0055);ring(lo,.003);for(const k of[.27,.52,.77])ring(mix_(k),.0017);const n=fine?44:34;for(let i=0;i<n;i++){t(at(lo,i/n),at(hi,i/n),.0017)}for(let i=1;i<9;i++)t([.548,.892,-.135+i*.03],[.762,.892,-.135+i*.03],.0017);for(let i=1;i<5;i++)t([.545+i*.044,.8905,-.133],[.545+i*.044,.8905,.133],.0017);
 // bracket back to the head tube, name board on the front
 for(const s of[-1,1]){t([.415,.93,s*.012],[.55,.905,s*.06],.006);t([.44,.80,s*.02],[.60,.888,s*.07],.005)}return T_};
const bikeDetail=mt=>{const O={dark:[],alloy:[],lev:[],brass:[]},tor=(R,r,x,y,z,c=20)=>new THREE.TorusGeometry(R,r,6,c).translate(x,y,z),cyl=(r0,r1,h,x,y,z,ax='y',s=16)=>{const g=new THREE.CylinderGeometry(r0,r1,h,s);if(ax==='z')g.rotateX(Math.PI/2);if(ax==='x')g.rotateZ(Math.PI/2);return g.translate(x,y,z)},gx=.311,gy=1.116;
 for(const s of[-1,1]){// moulded grip: fine ribs, flange at the inner end, a locking collar and a plug
  for(let i=0;i<17;i++)O.dark.push(tor(.0183,.0011,gx,gy,s*(.228+i*.0068),18));O.dark.push(cyl(.0232,.0205,.007,gx,gy,s*.2195,'z',24),cyl(.0195,.0205,.006,gx,gy,s*.352,'z',20));O.alloy.push(cyl(.0190,.0190,.008,gx,gy,s*.2105,'z',24));O.dark.push(cyl(.0030,.0030,.006,gx-.012,gy+.0165,s*.2105,'x',6));
  // lever body: clamp, cast housing, cable adjuster and a pivot pin
  O.dark.push(cyl(.0180,.0180,.014,.3165,1.1165,s*.176,'z',22),new RoundedBoxGeometry(.034,.013,.030,2,.005).rotateY(s*.35).translate(.338,1.107,s*.187));O.alloy.push(cyl(.0036,.0036,.017,.344,1.107,s*.190,'y',10),cyl(.0044,.0044,.012,.352,1.106,s*.1655,'z',10));O.brass.push(cyl(.0052,.0052,.004,.352,1.106,s*.158,'z',6))}
 // gear barrel on the right, assist buttons on the left
 O.dark.push(cyl(.0205,.0205,.030,.3135,1.1168,.148,'z',26));for(let i=0;i<14;i++){const a=i/14*6.283;O.dark.push(new THREE.BoxGeometry(.0022,.0022,.026).translate(.3135+Math.cos(a)*.0208,1.1168+Math.sin(a)*.0208,.148))}O.dark.push(new RoundedBoxGeometry(.030,.012,.034,2,.004).rotateZ(-.15).translate(.311,1.137,-.196));for(const d of[-.008,.008])O.dark.push(new RoundedBoxGeometry(.011,.004,.011,2,.0015).rotateZ(-.15).translate(.310,1.1440,-.196+d));
 // headset cups close the tops of the steering and frame tubes; the lamp hangs from the basket on a bracket
 {const ax=new V3(-.21,.977,0).normalize(),q=new THREE.Quaternion().setFromUnitVectors(new V3(0,1,0),ax),ring=(P,k,x,y)=>new THREE.LatheGeometry(P.map(p=>new THREE.Vector2(...p)),32).applyQuaternion(q).translate(x,y,0);O.alloy.push(ring([[.0275,-.012],[.0300,-.010],[.0300,.004],[.0265,.010],[.0175,.013]],0,.372,.985));O.dark.push(ring([[.0405,-.010],[.0432,-.007],[.0432,.004],[.0390,.012],[.0275,.016]],0,.386,.899))}
 O.dark.push(new THREE.LatheGeometry([[0,-.030],[.015,-.029],[.024,-.018],[.0290,.004],[.0290,.016],[.0262,.016],[.0262,.010]].map(p=>new THREE.Vector2(...p)),28).rotateZ(-Math.PI/2).translate(.838,.94,0),tubeZ([[.812,.965,0],[.822,.968,0],[.834,.968,0]],.006,6,8));
 // stem: face plate with four bolts, top cap, spacer rings
 O.alloy.push(new RoundedBoxGeometry(.030,.040,.052,3,.008).translate(.352,1.120,0),cyl(.0172,.0172,.010,.349,1.030,0,'y',24),cyl(.0185,.0185,.006,.352,1.012,0,'y',24));for(const a of[-1,1])for(const b of[-1,1])O.dark.push(cyl(.0030,.0030,.003,.3675,1.120+a*.013,b*.018,'x',6));
 // bell: polished dome on a clamp, striker with a little ball
 O.alloy.push(cyl(.0170,.0170,.010,.318,1.118,-.128,'z',18));O.dark.push(cyl(.006,.007,.012,.316,1.138,-.128),tubeZ([[.302,1.139,-.128],[.290,1.141,-.122],[.283,1.147,-.112]],.0016,8,6));O.brass.push(new THREE.SphereGeometry(.0042,10,8).translate(.283,1.148,-.111),new THREE.LatheGeometry([[0,.0185],[.006,.0180],[.013,.0150],[.0185,.0098],[.0215,.003],[.0220,0]].map(p=>new THREE.Vector2(p[1],p[0])),30).translate(.316,1.143,-.128),cyl(.0026,.0026,.003,.316,1.1625,-.128,'y',6));
 // cables sweep forward and down in soft loops, tied together before the head tube
 for(const[a,k,e]of[[[.352,1.106,.157],[[.392,1.112,.120],[.428,1.075,.070],[.437,.98,.036]],[.430,.86,.026]],[[.352,1.106,-.157],[[.396,1.109,-.118],[.436,1.068,-.062],[.444,.97,-.030]],[.436,.85,-.024]],[[.330,1.113,.166],[[.402,1.090,.128],[.420,1.045,.066],[.430,.96,.030]],[.424,.85,.018]],[[.352,1.150,-.016],[[.385,1.125,-.020],[.412,1.06,-.018],[.428,.96,-.014]],[.426,.85,-.014]]])O.dark.push(tubeZ([a,...k,e],.0024,30,7));for(const y of[.985,.92])O.dark.push(new THREE.TorusGeometry(.0165,.0016,5,14).rotateX(Math.PI/2).scale(.6,1,2.0).translate(.438,y,.002));
 // display: slim housing with a raised lip, sitting on its own clamp
 O.dark.push(new RoundedBoxGeometry(.0165,.084,.124,3,.0075).rotateZ(-.62).translate(.3335,1.1680,0),cyl(.0185,.0185,.016,.349,1.121,.036,'z',20),cyl(.0185,.0185,.016,.349,1.121,-.036,'z',20));for(const z of[-.044,-.030,.044])O.dark.push(new RoundedBoxGeometry(.0040,.0065,.010,2,.0015).rotateZ(-.62).translate(.3020,1.1385,z));
 // the brake blades themselves are separate, so that they can move
 const pts=[[0,0,0],[.014,-.004,.018],[.030,-.010,.044],[.036,-.013,.090],[.034,-.012,.130],[.028,-.010,.155]],lev=mergeGeometries([new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new V3(...p))),26,.0056,8).scale(1,.8,1),new THREE.SphereGeometry(.0072,12,10).translate(.028,-.0085,.156)].map(g=>g.toNonIndexed()));
 return{O,lev}};
// a bottle rolling about in the basket: brushed steel with a black cap
const bottleG=()=>new THREE.LatheGeometry([[0,0],[.031,0],[.034,.004],[.034,.165],[.031,.180],[.022,.192],[.022,.196]].map(p=>new THREE.Vector2(...p)),32),capG=()=>new THREE.LatheGeometry([[.021,.196],[.0245,.197],[.0245,.223],[.022,.226],[0,.226]].map(p=>new THREE.Vector2(...p)),28);
// paint under lacquer, with road dirt thrown up from the wheels
const bodyM=(c,k)=>{const m=new THREE.MeshPhysicalMaterial({color:c,roughness:.42,metalness:.05,clearcoat:1,clearcoatRoughness:.07});m.userData.k='bike'+k;return patch(m,'varying vec3 vL;','vL=position;','varying vec3 vL;'+LMG,{color_fragment:`#include <color_fragment>
{float px=max(length(dFdx(vL)),length(dFdy(vL))),fd=1.-smoothstep(.0012,.006,px),lo=smoothstep(.66,.22,vL.y);float sp=smoothstep(.62,.80,vn(vL.xy*210.+vL.z*160.)*.55+vn(vL.xy*70.+vL.z*50.)*.45+lo*.10);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.105,.092,.074),clamp(lo*(.12+.20*vn(vL.xy*22.+vL.z*9.))+sp*lo*.7*fd,0.,.75));}`})};
const tyreM=()=>{const m=M(0xffffff,.9,0);m.defines={USE_UV:1};m.userData.k='tyre';return patch(m,'','','',{color_fragment:`#include <color_fragment>
{float v=abs(fract(vUv.y+.5)-.5),px=fwidth(vUv.x*150.),fd=1.-smoothstep(.25,.8,px);vec3 c=mix(vec3(.030,.029,.028),vec3(.016),smoothstep(.10,.16,v));float gr=step(abs(v-.055),.006)+step(v,.10)*step(.76,fract(vUv.x*150.+v*9.));c*=1.-.6*clamp(gr,0.,1.)*fd;c+=vec3(.020,.018,.014)*smoothstep(.13,.02,v);c=mix(c,vec3(.34,.35,.35),smoothstep(.216,.220,v)*smoothstep(.243,.239,v));diffuseColor.rgb=c;}`})};
