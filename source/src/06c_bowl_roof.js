/* ---------- the roof as seen from the seats ----------
   From photographs: a dark decked underside, cream see-through panels along the north edge of the opening, and between the last row and the roof a band of glass
   crossed by a white zigzag truss, bright against the sky all the way round. */
const roofIn=(()=>{const RIM=a=>{const p=rp(a);return[p[0],p[1],rimY(a)]},oq=t=>{const c=Math.cos(t),s=Math.sin(t),k=Math.min(66/Math.max(1e-6,Math.abs(c)),(s>0?45:49)/Math.max(1e-6,Math.abs(s)));return[c*k,-3+s*k]},Y=(yr,t)=>lerp(yr,72.6,Math.sin(t*1.5708)*.75+t*.25)-1.15;
 // height of the lining over any point of the stands
 const at=(x,n)=>{const a=Math.atan2((n+3)/(n>-3?RR*.965:RR*1.08),x/RR),r=RIM(a),o=oq(a),R=Math.hypot(x,n+3),r0=Math.hypot(o[0],o[1]+3),r1=Math.hypot(r[0],r[1]+3);return Y(r[2],clamp(1-(R-r0)/(r1-r0),0,1))};
 const P=[],I=[],N=144,NR=8;for(let i=0;i<=N;i++){const a=i/N*6.283185,r=RIM(a),o=oq(a);for(let k=0;k<=NR;k++){const t=k/NR;P.push(lerp(r[0],o[0],t),Y(r[2],t),-lerp(r[1],o[1],t))}}
 for(let i=0;i<N;i++)for(let k=0;k<NR;k++){const q=i*(NR+1)+k;I.push(q,q+1,q+NR+1,q+1,q+NR+2,q+NR+1)}
 // inner edge of the opening, closing the thickness of the roof
 {const b=P.length/3;for(let i=0;i<=N;i++){const o=oq(i/N*6.283185);P.push(o[0]*.999,71.45,-o[1]*.999-.0,o[0]*.999,69.3,-o[1]*.999)}for(let i=0;i<N;i++){const q=b+i*2;I.push(q,q+1,q+2,q+1,q+3,q+2)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();
 const m=new THREE.MeshBasicMaterial({color:0xffffff,side:2});patch(m,'varying vec3 vPw;','vPw=transformed;','varying vec3 vPw;'+LMG+FLOOD,{'color_fragment':`#include <color_fragment>
 vec2 p=vec2(vPw.x,-vPw.z);vec2 fw=fwidth(p)+1e-4;float edge=step(vPw.y,71.44)*step(abs(p.x),66.3)*step(abs(p.y+5.),47.4);
 // decking runs out from the opening: across at the ends, along at the sides
 bool sd=abs(p.x)-66.>abs(p.y+5.)-47.;vec2 q=sd?p.yx:p.xy;vec2 qf=sd?fw.yx:fw;
 float rib=.5+.5*sin(q.x*7.4);rib=mix(rib,.5,clamp(qf.x*1.6,0.,1.));float pur=smoothstep(.11+qf.y,.05,abs(fract(q.y/3.3)-.5)*3.3)*min(1.,.2/qf.y),bm=smoothstep(.34+qf.x,.2,abs(fract(q.x/11.)-.5)*11.)*min(1.,.6/qf.x);
 vec3 al=vec3(.050,.053,.058)*(.75+.5*rib)*(.85+.3*h21(floor(vec2(q.x/1.1,q.y/6.6))));al=mix(al,vec3(.135,.137,.14),max(pur*.7,bm));al=mix(al,vec3(.34,.34,.335),edge);
 // light from below: the sunlit grass and seats, a little from the opening, the lamps by night
 vec3 up=uAmb*.42+uSunC*.050*smoothstep(-.1,.5,uSD.y);up*=.55+.6*exp(-max(max(abs(p.x)-66.,abs(p.y+5.)-47.),0.)*.035);up=mix(up,vec3(dot(up,vec3(.3,.6,.1))),.55);vec3 c=al*(up+uFlood*.10);
 float na=42.+20.*sqrt(max(0.,1.-p.x*p.x/5600.)),tl=step(42.05,p.y)*step(p.y,na)*(1.-edge);
 if(tl>.5){vec2 g=vec2(abs(fract(p.x/9.4)-.5)*9.4,abs(fract((p.y-42.)/2.9)-.5)*2.9);vec2 s=vec2(abs(fract(p.x/1.18)-.5)*1.18,abs(fract((p.y-42.)/.58)-.5)*.58);float big=max(smoothstep(.36+fw.x,.24,g.x),smoothstep(.13+fw.y,.08,g.y)*min(1.,.2/fw.y));float sm=max(smoothstep(.05+fw.x,.02,s.x)*min(1.,.05/fw.x),smoothstep(.045+fw.y,.02,s.y)*min(1.,.045/fw.y));
  vec3 thru=(uAmb*.30+uSunC*.052*max(uSD.y,0.))*vec3(1.05,.98,.70)*(.88+.2*h21(floor(vec2(p.x/9.4,(p.y-42.)/2.9))));thru+=vec3(.20,.19,.15)*uFlood*.16;c=mix(thru*(1.-.40*sm),vec3(.30,.285,.25)*(up*.85+uFlood*.12),big);}
 diffuseColor.rgb=c;`});m.userData.u={uFlood};m.userData.k='rl';const me=new THREE.Mesh(g,m);BOWL.add(me);
 // back wall, then glass
 {const P=[],U_=[],I=[];let s=0,pr=null;const M_=220;for(let i=0;i<=M_;i++){const a=i/M_*6.283185,b=bRing(1.002,a),r=RIM(a),t=.10,o=oq(a),x=lerp(r[0],o[0],t*.4),n=lerp(r[1],o[1],t*.4);if(pr)s+=Math.hypot(b[0]-pr[0],b[1]-pr[1]);pr=b;const yt=Y(r[2],t*.4)+.05;P.push(b[0],57.2,-b[1],b[0],59.0,-b[1],b[0],59.0,-b[1],x,yt,-n);U_.push(s,-1.8,s,0,s,0,s,1);if(i){const q=(i-1)*4;for(const e of[0,2])I.push(q+e,q+e+4,q+e+1,q+e+1,q+e+4,q+e+5)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U_,2));g.setIndex(I);const m=new THREE.MeshBasicMaterial({color:0xffffff,side:2});patch(m,'varying vec3 vPw;varying vec2 vB;','vPw=transformed;vB=uv;','varying vec3 vPw;varying vec2 vB;'+LMG+FLOOD,{'color_fragment':`#include <color_fragment>
  vec3 dr=normalize(vPw-cameraPosition),c;vec2 f=fwidth(vB)+1e-5;vec3 lt=uAmb*bAmb(vPw)*.8+uFlood*.12;
  if(vB.y<0.){c=vec3(.27,.265,.255)*(.8+.3*fbm(vec2(vB.x*.4,vB.y)))*lt;}
  else{vec3 d=normalize(vec3(dr.x,max(dr.y,.05)+.06,dr.z));c=skyCol(d)*.86;c*=.92+.12*h21(floor(vec2(vB.x/3.1,vB.y*2.)));
   float zx=abs(fract(vB.x/9.8)-.5)*2.,zg=abs(zx-vB.y)*4.9;float zz=smoothstep(.36+f.x*.8,.20,zg)*min(1.,.5/f.x);float mu=max(smoothstep(.07+f.x*.7,.03,abs(fract(vB.x/3.1)-.5)*3.1)*min(1.,.08/f.x),smoothstep(.018+f.y*.7,.008,abs(fract(vB.y*2.+.5)-.5))*min(1.,.02/f.y));float ch=max(smoothstep(.93-f.y,.95,vB.y),smoothstep(.05+f.y,.03,vB.y));
   c=mix(c,vec3(.10)*lt+uAmb*.05,mu*.7);c=mix(c,vec3(.62)*(uAmb*.42+uFlood*.10),max(zz,ch));}
  diffuseColor.rgb=c;`});m.userData.u={uFlood};m.userData.k='cl';BOWL.add(new THREE.Mesh(g,m))}
 /* A reload may put the drone here before the teams or even the floodlights are built. */
 return{at,under:p=>bowlSeen(p)&&p.y<at(p.x,-p.z)+.4}})();
function bowlSeen(p=cam.position){const x=p.x,n=-p.z+0,r=Math.hypot(x,n-6);if(p.y<72)return r<138&&p.y>PIT-1;const e=Math.max(0,Math.abs(x)-66,Math.abs(n+4)-46);return p.y-72>e*.10&&r<520}
