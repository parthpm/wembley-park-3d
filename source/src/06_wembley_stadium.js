/* ---------- Wembley Stadium ---------- */
await tick('Building the stadium and its arch…');
const POD=20.8,PIT=14.4,rad=a=>a*Math.PI/180,SC=[0,10],SL=S(2,'#5a666c',1.9,3.6,.93,.9);SL.seed=.31;
const podO=pts(D.podium[0].p),circ=(cx,cn,r,N=120)=>Array.from({length:N},(_,i)=>new THREE.Vector2(cx+Math.cos(i/N*6.28319)*r,cn+Math.sin(i/N*6.28319)*r));
const decks=[]; // walkable: {o, y(x,n)}
const APR=8;let E0X,E1X;const GATE=[];/* edges of the podium over the north entrance */const DK=new Soup(),wc=K('#ffffff');
if(THREE.ShapeUtils.isClockWise(podO))podO.reverse();
DK.poly(podO,[circ(0,10,137)],POD,wc);decks.push({o:podO,y:()=>POD});
for(let i=0;i<podO.length;i++){const p=podO[i],q=podO[(i+1)%podO.length];const north=p.y>150&&q.y>150&&Math.abs(p.x)<60;const gate=p.y>146&&q.y>146&&Math.max(Math.abs(p.x),Math.abs(q.x))<28;F.wall(p.x,p.y,q.x,q.y,Math.min(hT(p.x,p.y),hT(q.x,q.y))-1,gate?ST1-.02:POD,{...S(6,'#b5b1a8',7,5.2,0,.9),x:1,seed:.2});if(gate){GATE.push(p.x<q.x?[p.x,p.y,q.x,q.y]:[q.x,q.y,p.x,p.y]);continue}tube(v(p.x,POD+1.1,p.y),v(q.x,POD+1.1,q.y),.05);tube(v(p.x,POD+.6,p.y),v(q.x,POD+.6,q.y),.025)}
// the podium steps forward ten metres over the entrance: stone flanks, open middle
{const E=GATE.sort((a,b)=>a[0]-b[0]),o=[];for(const e of E)o.push([e[0],e[1]]);o.push([E.at(-1)[2],E.at(-1)[3]]);const O2=o.map(([x,n],i)=>[x,n+APR+2.2*Math.cos(clamp((x+5)/26,-1,1)*1.4)]),pl=[...o,...O2.slice().reverse()].map(p=>new THREE.Vector2(...p));DK.poly(pl,[],POD,wc);decks.push({o:pl,y:()=>POD,s:1});
 const st={...S(6,'#b5b1a8',7,5.2,0,.9),x:1,seed:.2},wl=(a,b)=>F.wall(a[0],a[1],b[0],b[1],6,POD,st);wl(O2[0],o[0]);wl(o.at(-1),O2.at(-1));
 GATE.length=0;for(let i=1;i<O2.length;i++)GATE.push([...O2[i-1],...O2[i]]);
 const cut=(x)=>{for(const e of GATE)if(x>=e[0]&&x<=e[2])return[x,lerp(e[1],e[3],(x-e[0])/(e[2]-e[0]))]};for(const[a,b]of[[E0X=O2[0][0]+.01,-23.3],[13.05,E1X=O2.at(-1)[0]-.01]]){const p=cut(a),q=cut(b);F.wall(q[0],q[1],p[0],p[1],6,POD,st)}
 const R_=[o[0],...O2,o.at(-1)];for(let i=1;i<R_.length;i++){const[a,b]=[R_[i-1],R_[i]];tube(v(a[0],POD+1.1,a[1]),v(b[0],POD+1.1,b[1]),.05);tube(v(a[0],POD+.6,a[1]),v(b[0],POD+.6,b[1]),.025)}}
// outer glazing; the north centre bay is set back between projecting glass ends, as built
const BAY=Math.asin(46/144),inBay=a=>Math.abs(a-Math.PI/2)<BAY;
// the bowl's own curtain wall: dark blue-green glass in tall panes, floors and galleries dimly behind it, warm when the lights are on
const GZ={p:[],n:[],u:[],wall(ax,an,bx,bn,y0,y1,u0,u1,k=0){const L=Math.hypot(bx-ax,bn-an),N=[(bn-an)/L,0,(bx-ax)/L],q=[[ax,an,y0,u0],[bx,bn,y0,u1],[bx,bn,y1,u1],[ax,an,y1,u0]];for(const i of[0,1,2,0,2,3]){const[x,n,y,u]=q[i];this.p.push(x,y,-n);this.n.push(...N);this.u.push(u,y,k)}}};
{const N=180;for(let i=0;i<N;i++){const a=i/N*6.28319,b=(i+1)/N*6.28319,r=inBay((a+b)/2)?139:144,p=[Math.cos(a)*r,10+Math.sin(a)*r],q=[Math.cos(b)*r,10+Math.sin(b)*r],u0=-a*r,u1=-b*r;
  if(r===139){const k=130.5/139,P_=[p[0]*k,10+(p[1]-10)*k],Q_=[q[0]*k,10+(q[1]-10)*k];GZ.wall(...P_,...Q_,POD,28.6,u0*k,u1*k,1);GZ.wall(...p,...q,41.5,47,u0,u1,2)}
  else if(Math.sin(a)>.2)GZ.wall(...p,...q,PIT-2,47,u0,u1);else F.wall(...p,...q,PIT-2,47,{...S(2,'#aeb3b4',2.4,4.4,i%5?.9:.0,.8),seed:.6},-(POD-PIT)-2,30)}
 for(const s of[-1,1]){const a=Math.PI/2-s*BAY,p=[Math.cos(a)*144.2,10+Math.sin(a)*144.2],q=[Math.cos(a)*138.5,10+Math.sin(a)*138.5];s>0?GZ.wall(...p,...q,POD-6,47,0,5.7):GZ.wall(...q,...p,POD-6,47,0,5.7)}
 // returns at the ends of the deep bay, and the glazed frontage at street level under the podium
 for(const s of[-1,1]){const a=Math.PI/2-s*BAY,p=[Math.cos(a)*139,10+Math.sin(a)*139],q=[Math.cos(a)*130,10+Math.sin(a)*130];s>0?GZ.wall(...p,...q,POD,31,0,9):GZ.wall(...q,...p,POD,31,0,9)}
 {let u=0;for(let i=0;i<podO.length;i++){const p=podO[i],q=podO[(i+1)%podO.length];if(p.y<118||q.y<118||Math.abs(p.x)>76||Math.abs(q.x)>76)continue;const L=Math.hypot(q.x-p.x,q.y-p.y),nx=(q.y-p.y)/L*.22,nn=-(q.x-p.x)/L*.22;GZ.wall(p.x+nx,p.y+nn,q.x+nx,q.y+nn,Math.min(hT(p.x,p.y),hT(q.x,q.y))+.1,13.0,u,u+L,1);u+=L}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(GZ.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(GZ.n,3));g.setAttribute('aU',new THREE.Float32BufferAttribute(GZ.u,3));
 const m=new THREE.Mesh(g,patch(M(0xffffff,.4,0,{side:2}),'attribute vec3 aU;varying vec3 vU,vW,vNw;','vU=aU;vW=transformed;vNw=normal;','varying vec3 vU,vW,vNw;'+LMG,{'color_fragment':`#include <color_fragment>
 vec3 N0=normalize(vNw),Vv=normalize(cameraPosition-vW);float bd=length(cameraPosition-vW);vec2 pn=vec2(vU.z>.5&&vU.z<1.5?2.45:1.52,vU.z>1.5?2.75:3.45);vec2 pc=vec2(vU.x,vU.y-20.8)/pn,pi=floor(pc),pf=fract(pc),fw=fwidth(pc)+1e-4;
 vec2 md=min(pf,1.-pf)*pn;vec2 mw=fw*pn;float mu=max(smoothstep(.045+mw.x,.03,md.x)*min(1.,.075/mw.x+.25),smoothstep(.06+mw.y,.04,md.y)*min(1.,.1/mw.y+.25));float cap=smoothstep(.012,.0,abs(md.x-.0))*.5;
 float ph=h21(pi+7.);vec3 Tn=vec3(N0.z,0.,-N0.x);vec3 Ng=normalize(N0+Tn*(ph-.5)*.030+vec3(0.,(h21(pi+3.)-.5)*.028,0.)+Tn*(vn(vec2(vU.x,vU.y)*.7)-.5)*.02);vec3 R=reflect(-Vv,Ng);float nv=max(dot(Vv,Ng),0.),Fr=.24+.76*pow(1.-nv,5.);
 // what the glass mirrors: sky, and the towers over the way as a soft dark skyline
 float az=atan(R.x,-R.z);float sk=.10+.16*step(.45,h21(vec2(floor(az*13.),2.)))*h21(vec2(floor(az*13.),5.))+.05*vn(vec2(az*60.,1.));vec3 rs=skyCol(R),tw=mix(uAmb*.34+uSunC*.012,uAmb*.18,step(.5,fract(R.y*38.))*step(.4,fract(az*50.)))+uNight*vec3(1.,.72,.42)*.10*step(.72,h21(floor(vec2(az*50.,R.y*38.))));
 vec3 rf=mix(tw,rs,smoothstep(sk-.012,sk+.012,R.y))+uSunC*smoothstep(.9994,.9998,dot(R,uSunD))*18.;
 // behind the glass: slab edges, columns, gallery lights
 vec3 rd=-Vv;vec3 td=vec3(dot(rd,Tn),rd.y,max(-dot(rd,N0),.08));vec2 q=vec2(vU.x,vU.y)+td.xy/td.z*3.2;vec2 fw2=fwidth(q)+1e-4;float fl=(q.y-20.8)/6.9,sl=smoothstep(.07,.04,abs(fract(fl)-.5)-.0)*1.;sl=smoothstep(.055+fw2.y/6.9,.045,abs(fract(fl)-.5));float co=smoothstep(.055+fw2.x/9.6,.045,abs(fract(q.x/9.6)-.5));float ln=smoothstep(.03+fw2.y/6.9,.0,abs(fract(fl+.07)-.5))*step(.35,fract(q.x/2.4+.2*floor(fl)));
 float upk=mix(.55,1.,smoothstep(0.,1.,fract(fl+.5)));vec3 inn=vec3(.019,.031,.034)*upk*(.7+.6*h21(vec2(floor(q.x/9.6),floor(fl))));inn=mix(inn,vec3(.15,.165,.165),sl*.8);inn=mix(inn,vec3(.17,.18,.175),co*.55*(1.-sl));vec3 bg=inn*(uAmb*1.5+uSunC*.04);bg+=vec3(1.,.93,.78)*ln*(.05*(1.-uNight)+uNight*1.1);bg+=vec3(1.,.80,.50)*uNight*(.20+.35*vn(vec2(q.x*.13,floor(fl)*3.)))*(.35+.65*fract(fl+.5))*(1.-.6*co);
 vec3 gcol=bg*vec3(.74,.94,.95)*(1.-Fr)+rf*mix(vec3(.72,.90,.90),vec3(1.),Fr)*Fr;float gz=1.-mu;diffuseColor.rgb=mix(vec3(.10,.115,.12),vec3(.02),gz);float gvis=1.;`,'roughnessmap_fragment':'float roughnessFactor=.45;','opaque_fragment':'outgoingLight=mix(outgoingLight,gcol,gz);\n#include <opaque_fragment>'}));m.castShadow=m.receiveShadow=true;m.userData.x='bowlglass';scene.add(m)}
{ for(let k=-5;k<=5;k++){const a=Math.PI/2+k*.057;tube(v(Math.cos(a)*142,POD,10+Math.sin(a)*142),v(Math.cos(a)*142,31,10+Math.sin(a)*142),.42)}}
// gutter ring, roof disc (centre offset 13 m south of ring – measured), trusses
const RC=[0,-3],RR=126,rimY=a=>62+6*Math.sin(a)**2,rp=a=>[RC[0]+Math.cos(a)*RR,RC[1]+Math.sin(a)*(Math.sin(a)>0?RR*.965:RR*1.08)];
const RS=new Soup(),rw=K('#e3e4e2'),rg=K('#cfd2d2'),rd=K('#6d7274'),lv=K('#726f6b'),lw=K('#2f2f2f');const tp=a=>{const p=rp(a),w=Math.max(0,Math.sin(a)),k=Math.pow(w,.6);return[lerp(p[0],Math.cos(a)*133,k),lerp(p[1],10+Math.sin(a)*133,k),lerp(rimY(a),64,k)]};
{const N=144;for(let i=0;i<N;i++){const a=i/N*6.28319,b=(i+1)/N*6.28319,P=(r,y,t)=>[Math.cos(t)*r,y,-(10+Math.sin(t)*r)];
  RS.quad(P(137,47.5,a),P(145.4,47.5,a),P(145.4,47.5,b),P(137,47.5,b),K('#a9acac'));RS.quad(P(145.4,46.7,a),P(145.4,46.7,b),P(145.4,47.5,b),P(145.4,47.5,a),K('#c3c6c6'));RS.quad(P(145.4,46.7,b),P(145.4,46.7,a),P(138,46.7,a),P(138,46.7,b),rd);
  const p=rp(a),q=rp(b),ya=rimY(a),yb=rimY(b);const e=(t,pp,k,y)=>[lerp(pp[0],Math.cos(t)*138,k),y,-lerp(pp[1],10+Math.sin(t)*138,k)];
  // ribbed louvres behind the truss, then the top chord and roof edge
  const T0=tp(a),T1=tp(b),L=(t,T,k)=>[lerp(Math.cos(t)*138,T[0],k*.94),lerp(47.2,T[2]-1.2,k),-lerp(10+Math.sin(t)*138,T[1],k*.94)];for(let k=0;k<9;k++){const c0=k/9,c1=(k+.55)/9,c2=(k+1)/9;RS.quad(L(a,T0,c0),L(b,T1,c0),L(b,T1,c1),L(a,T0,c1),lv);RS.quad(L(a,T0,c1),L(b,T1,c1),L(b,T1,c2),L(a,T0,c2),lw)}
  RS.quad([T0[0],T0[2]-.7,-T0[1]],[T1[0],T1[2]-.7,-T1[1]],[T1[0],T1[2]+.3,-T1[1]],[T0[0],T0[2]+.3,-T0[1]],rw);RS.quad([T0[0],T0[2]+.3,-T0[1]],[T1[0],T1[2]+.3,-T1[1]],[q[0],yb+.5,-q[1]],[p[0],ya+.5,-p[1]],rg);
  RS.quad([p[0],ya-1.6,-p[1]],[q[0],yb-1.6,-q[1]],[q[0],yb+.5,-q[1]],[p[0],ya+.5,-p[1]],rw);
  // roof surface: rim -> opening
  const OPN=42,OPS=-52,OPX=66;const oq=(t)=>{const c=Math.cos(t),s=Math.sin(t),k=Math.min(OPX/Math.max(1e-6,Math.abs(c)),(s>0?OPN+3:-(OPS+3))/Math.max(1e-6,Math.abs(s)));return[c*k,-3+s*k]};
  const o1=oq(a),o2=oq(b),NR=8;for(let k=0;k<NR;k++){const t0=k/NR,t1=(k+1)/NR,Y=(yr,t)=>lerp(yr,72.6,Math.sin(t*1.5708)*.75+t*.25),X=(p,o,yr,t)=>[lerp(p[0],o[0],t),Y(yr,t),-lerp(p[1],o[1],t)];RS.quad(X(p,o1,ya,t0),X(q,o2,yb,t0),X(q,o2,yb,t1),X(p,o1,ya,t1),(i%6===0||k===4)?rg:rw)}
  RS.quad([o1[0],69.6,-o1[1]],[o2[0],69.6,-o2[1]],[o2[0],72.9,-o2[1]],[o1[0],72.9,-o1[1]],rg);
  }
 // the roof-edge truss: big open W panels, about ten metres to a bay
 for(let N2=92,i=0;i<N2;i++){const h=3.14159/N2,a=i*2*h,a2=a+h,a3=a+2*h,o=(t,r,y)=>v(Math.cos(t)*r,y,10+Math.sin(t)*r),T=tp(a2),m=v(T[0],T[2]+.4,T[1]),T2=tp(a2+2*h),m2=v(T2[0],T2[2]+.4,T2[1]),g1=o(a,144.9,47.9),g3=o(a3,144.9,47.9);tube(g1,m,.36);tube(g3,m,.36);tube(m,m2,.40);tube(o(a2,138.6,47.6),m,.17);tube(o(a,138.4,47.6),g1,.2)}
 for(let i=0;i<72;i++){const a=i/72*6.28319,b=(i+1)/72*6.28319;tube(v(Math.cos(a)*144.9,48,10+Math.sin(a)*144.9),v(Math.cos(b)*144.9,48,10+Math.sin(b)*144.9),.36)}}
flushTubes(M(0xd3d6d7,.5,.1));
{const m=RS.mesh(finishM('bowlroof',0xffffff,.42,.25));m.userData.x='roof';scene.add(m)}
// The north roof hangs from the arch: pyramid struts on its southern edge carry twin 120 mm catenary cables that run from rim to rim
// (K. Kayvani, Structural Design of the Arch and Roof of Wembley Stadium, 2010; struts and their places from Geograph 4963979 and a photograph from the foot of the steps)
const PYR=[[0,80.4],[41,79.9],[78,77.6],[104,73.2]].flatMap(([x,y])=>x?[[-x,y],[x,y]]:[[x,y]]).sort((a,b)=>a[0]-b[0]);
for(const[x,y]of PYR){const e=Math.abs(x)>90,w=e?5:7.7,g=y-7.2;for(const s of[-1,1]){tube(v(x+s*w,g,43.5),v(x,y,48),.24);tube(v(x+s*w*.45,g,53),v(x,y,48),.2)}}
flushTubes(white);
// The arch: 315 m span, apex 184.6 m above sea level, leaning 22 degrees north. Twelve 457 mm chords, six turning each way, cross on 41 rings about 11 m apart
// and are straight from ring to ring (504 lengths); 300 mm square rings, a round gangway inside each, both ends drawn out to a pencil point (Kayvani 2010; ring by ring from photographs)
const arch=t=>{const x=157*t,q=1-t*t;return v(x-3*q,POD+131.8*q,47+52*q)};let archMat;
{const nR=20,sp=10.75,P=[];{let L=0,o=arch(0);P.push([0,0]);for(let i=1;i<=2000;i++){const t=i/2000,q=arch(t);L+=q.distanceTo(o);o=q;P.push([L,t])}}
 const at=s=>{const a=Math.abs(s);let i=P.findIndex(p=>p[0]>=a);if(i<0)i=P.length-1;return Math.sign(s)*P[i][1]},TP=[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,.94,.83,.66,.44,.10],lean=new V3(0,Math.sin(rad(68.5)),-Math.cos(rad(68.5)));
 const node=k=>{const t=Math.abs(k)>nR?Math.sign(k):at(k*sp),p=arch(t),d=arch(Math.min(1,t+.004)).sub(arch(Math.max(-1,t-.004))).normalize(),nn=new V3().crossVectors(d,new V3().crossVectors(lean,d)).normalize(),bb=new V3().crossVectors(d,nn),R=3.45*TP[Math.abs(k)];return(a,r=1)=>p.clone().addScaledVector(nn,Math.cos(a)*R*r).addScaledVector(bb,Math.sin(a)*R*r)},N=new Map();for(let k=-nR-1;k<=nR+1;k++)N.set(k,node(k));
 for(let k=-nR-1;k<=nR;k++){const a=N.get(k),b=N.get(k+1),h=Math.PI/6;for(let i=0;i<6;i++)for(const s of[-1,1])tube(a(i*h*2+(k&1)*h),b(i*h*2+(k&1)*h+s*h),.2285)}
 for(let k=-nR;k<=nR;k++){const a=N.get(k),h=Math.PI/6;for(let i=0;i<12;i++)tube(a(i*h,.97),a(i*h+h,.97),.16);if(Math.abs(k)<19){for(let i=0;i<8;i++)tube(a(i*h*1.5,.52),a((i+1)*h*1.5,.52),.09);for(let i=0;i<4;i++)tube(a(i*h*3+h,.52),a(i*h*3+h,.97),.09)}}
 archMat=plainM('arch',0xf2f3f3,.4,.05,{emissive:0xffffff,emissiveIntensity:0});flushTubes(archMat,8);
 // forestays zigzag down to the struts; backstays drop to the perimeter truss on the near side. Both start at every fourth ring
 const low=k=>N.get(k)(Math.PI,1.06),rimP=x=>v(x,64.4,10+Math.sqrt(133*133-x*x));
 [[2,0,41,9.5,28.5],[6,41,78,34,52],[10,78,104,60,77],[14,104,104,93,93]].forEach(([k,a,b,c,d])=>{for(const s of[-1,1]){const p=low(k*s);for(const x of a===b?[a]:[a,b]){const e=PYR.find(q=>q[0]===x*s||x===0&&q[0]===0);tube(p,v(e[0],e[1],48),.085)}for(const x of c===d?[c]:[c,d])tube(p,rimP(x*s),.085)}});
 {const C_=[[-119,63.5,27],...PYR.map(([x,y])=>[x,y,48]),[119,63.5,27]];for(let i=1;i<C_.length;i++)for(const o of[-.45,.45])tube(v(C_[i-1][0],C_[i-1][1]-o*.3,C_[i-1][2]+o),v(C_[i][0],C_[i][1]-o*.3,C_[i][2]+o),.075)}
 flushTubes(plainM('cable',0xe4e7e8,.6,0),5);for(const s of[-1,1]){const g=new THREE.CylinderGeometry(2.6,3.6,4,20);const m=new THREE.Mesh(g,M(0xb9b5ac,.8));m.position.copy(v(157*s,POD-1,47));scene.add(m)}}
// seating bowl
{const seat=M(0xffffff,.75,0,{side:2});const tiers=[[.0,15.4,.33,25.2],[.42,29.4,.55,34.2],[.6,38.2,1,57.5]],P=[],N=[],UVs=[],I=[];const ring=(t,a)=>{const e=lerp(.36,1,Math.min(1,t*1.15)),A=lerp(61,123,t),B=lerp(43,117,t),c=Math.cos(a),s=Math.sin(a);return[A*Math.sign(c)*Math.abs(c)**e,lerp(-5,0,t)+B*Math.sign(s)*Math.abs(s)**e]};const NN=160;
 for(const[t0,y0,t1,y1]of tiers){const k=P.length/3;for(let j=0;j<=8;j++)for(let i=0;i<=NN;i++){const t=lerp(t0,t1,j/8),a=i/NN*6.28319,p=ring(t,a);P.push(p[0],lerp(y0,y1,(j/8)**1.12),-p[1]);UVs.push(i/NN*640,(t-t0)*68)}for(let j=0;j<8;j++)for(let i=0;i<NN;i++){const q=k+j*(NN+1)+i;I.push(q,q+NN+1,q+1,q+1,q+NN+1,q+NN+2)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('aS',new THREE.Float32BufferAttribute(UVs,2));g.setIndex(I);g.computeVertexNormals();
 patch(seat,'attribute vec2 aS;varying vec2 vS;','vS=aS;','varying vec2 vS;uniform float uMatch;'+LMG,{'color_fragment':`#include <color_fragment>
 vec2 c=vec2(vS.x*1.7,vS.y*1.25),i=floor(c),f=fract(c);float fd=clamp(1.-fwidth(c.y)*1.3,0.,1.);float ais=step(.94,fract(vS.x/11.4));vec3 red=vec3(.46,.02,.03)*(.8+.4*h21(i));red*=mix(.75,.35+.8*smoothstep(.1,.5,f.y),fd);
 float ab=step(.5,sin(vS.x*.0098174));vec3 kit=mix(vec3(.62,.60,.57),vec3(.55,.03,.05),step(.35,h21(i+9.))*ab);kit=mix(kit,vec3(.05,.09,.33),step(.35,h21(i+9.))*(1.-ab));kit=mix(kit,vec3(.04,.04,.05),step(.72,h21(i+3.)));vec3 fan=mix(kit,vec3(.42,.24,.16),smoothstep(.5,.75,f.y));float shp=smoothstep(.55,.4,abs(f.x-.5));fan=mix(vec3(.30,.16,.15),fan,mix(1.,shp,fd));
 fan*=.85+.3*h21(i+floor(uTime*1.5+h21(i)*7.));diffuseColor.rgb=mix(mix(red,fan,uMatch*step(.06,h21(i+31.))),vec3(.35),ais);`,'emissivemap_fragment':'totalEmissiveRadiance+=diffuseColor.rgb*(uNight*.34*max(uMatch,.12)+uAmb*.10);'});
 const m=new THREE.Mesh(g,seat);m.receiveShadow=true;scene.add(m);
 // tier fascias: LED ribbon + hospitality glass
 for(const[t,ya,yb,led]of[[.0,14.4,15.6,1],[.33,25.2,29.6,0],[.42,28.4,29.6,1],[.55,34.2,38.4,0],[.6,37.2,38.4,1]]){for(let i=0;i<NN;i++){const p=ring(t,i/NN*6.28319),q=ring(t,(i+1)/NN*6.28319);if(!led)F.wall(q[0],q[1],p[0],p[1],ya,yb,{...S(2,'#777',2.2,4.3,.95,.8),seed:.4},0,9.6)}
  if(led){const pos=[],uv=[];for(let i=0;i<NN;i++){const p=ring(t,i/NN*6.28319),q=ring(t,(i+1)/NN*6.28319),a=[p[0],ya,-p[1]],b=[q[0],ya,-q[1]],c=[q[0],yb,-q[1]],d=[p[0],yb,-p[1]];pos.push(...b,...a,...d,...b,...d,...c);const u0=i/NN*24,u1=(i+1)/NN*24;uv.push(-u1,0,-u0,0,-u0,1,-u1,0,-u0,1,-u1,1)}const g2=new THREE.BufferGeometry();g2.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g2.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));const mm=new THREE.Mesh(g2,new THREE.MeshBasicMaterial({side:2}));ledRib.push(mm);scene.add(mm)}}
 // pitch
 const[c,x]=canv(2048,1400),s=2048/126,X=a=>(a+63)*s,Y=b=>(b+43)*s;x.fillStyle='#4a8a35';x.fillRect(0,0,2048,1400);for(let i=-60;i<63;i+=5.25){x.fillStyle=(Math.round(i/5.25)&1)?'#458433':'#55983e';x.fillRect(X(i),0,5.3*s,1400)}for(let j=-42;j<43;j+=5){x.fillStyle=(Math.round(j/5)&1)?'rgba(255,255,220,.05)':'rgba(0,20,0,.06)';x.fillRect(0,Y(j),2048,5*s)}
 x.strokeStyle='#f4f7ee';x.lineWidth=.14*s;const rr=(a,b,w,h)=>x.strokeRect(X(a),Y(b),w*s,h*s);rr(-52.5,-34,105,68);x.beginPath();x.moveTo(X(0),Y(-34));x.lineTo(X(0),Y(34));x.stroke();x.beginPath();x.arc(X(0),Y(0),9.15*s,0,7);x.stroke();for(const e of[-1,1]){rr(e<0?-52.5:36,-20.16,16.5,40.32);rr(e<0?-52.5:47,-9.16,5.5,18.32);x.beginPath();x.arc(X(e*41.5),Y(0),9.15*s,e<0?-.93:Math.PI-.93,e<0?.93:Math.PI+.93);x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(X(e*41.5),Y(0),.2*s,0,7);x.fill()}
 const pm=M(0xffffff,.95);pm.map=tex(c);pm.emissiveMap=pm.map;pm.emissive=new C(1,1,1);pm.emissiveIntensity=0;pitchMat=pm;const pg=new THREE.PlaneGeometry(126,86);pg.rotateX(-Math.PI/2);const pp=new THREE.Mesh(pg,pm);pp.position.set(0,PIT+.02,5);pp.receiveShadow=true;scene.add(pp);
 const sub=new THREE.Mesh(new THREE.CircleGeometry(140,64).rotateX(-Math.PI/2),M(0x8c8c88,.9));sub.position.set(0,PIT-.05,-6);sub.receiveShadow=true;scene.add(sub);
 for(const e of[-1,1]){const g=e*52.5;tube(v(g,PIT,-5-3.66),v(g,PIT+2.44,-5-3.66),.06);tube(v(g,PIT,-5+3.66),v(g,PIT+2.44,-5+3.66),.06);tube(v(g,PIT+2.44,-5-3.66),v(g,PIT+2.44,-5+3.66),.06)}flushTubes(M(0xffffff,.4));
 for(const e of[-1,1]){const sc=new THREE.Mesh(new THREE.PlaneGeometry(26,9),new THREE.MeshBasicMaterial({side:2}));sc.position.copy(v(e*95.6,41.6,-3));sc.rotation.y=-e*Math.PI/2;screens.push(sc);scene.add(sc)}
 const pl=[[-51,0],[-36,-22],[-38,-7],[-38,7],[-36,22],[-20,-10],[-22,8],[-14,0],[-8,-24],[-4,3],[-8,22],[51,0],[36,-22],[38,-7],[38,7],[36,22],[20,-10],[22,8],[14,2],[9,-23],[5,-3],[9,21]];pl.forEach((p,i)=>players.push({x:p[0],n:p[1],hx:p[0],hn:p[1],t:i<11?0:1,k:i%11===0,ph:rnd()*9}))}


