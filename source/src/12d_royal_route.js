/* ---------- Royal Route over Wembley Park Boulevard: the bridge from below, and the Shadow Wall ----------
   Read off Jason Bruges Studio's photographs of "Shadow Wall" (2019, Royal Route Underpass; jasonbruges.com, wembleypark.com art trail) and OpenStreetMap:
   two rows of square columns in black slotted casings, the northern ones on low concrete plinths; pale edge beams on top of them, the slab reaching out past the beams
   with a sloping underside and a pale upstand; between the beams a ceiling of dark metal planks with short lines of warm light; buff gravel underfoot; along the east side
   sixteen metres of the same slotted metal, lit from behind, that answers whoever walks past. On the northern parapet stand framed picture panels ("Royal Wave").
   Not known, and kept plain: the west end, the wall south-east of the art work (hidden by a hoarding in 2020), the back of the panels. The panels' pictures show people and are left out. */
{const{F,T:TP,W,XW,NC,SC}=RRT,BB=13.55,CEI=13.70,SL=13.97,ES=[-310.5,-227.3],GAP=[-267.8,-262.4],
 nEdge=x=>{const P=[[-310.6,3.5],[-301.2,3.8],[-277.4,4.4],[-227.6,5.9]];for(let i=1;i<4;i++)if(x<=P[i][0]||i===3)return lerp(P[i-1][1],P[i][1],clamp((x-P[i-1][0])/(P[i][0]-P[i-1][0]),0,1))},sEdge=x=>-9.05+(x+310.4)*.0224,
 [A,B]=[W[1],W[2]],WL=Math.hypot(B[0]-A[0],B[1]-A[1]),ux=(B[0]-A[0])/WL,un=(B[1]-A[1])/WL,lx=un,ln=-ux,/* lx, ln: out of the wall towards the way */wx=n=>A[0]+(n-A[1])*(B[0]-A[0])/(B[1]-A[1]);
 /* what you can ride, walk or fly into: heights given, so that the road above stays free */
 for(const x of NC[1])SOLQ.push([x,NC[0]-.32,x,NC[0]+.30,.62,-99,BB]);for(const x of SC[1])SOLQ.push([x,SC[0]-.14,x,SC[0]+.14,.36,-99,BB]);
 SOLQ.push([-236,3.2,A[0],A[1],.26,-99,SL-.2],[A[0]+lx*.1,A[1]+ln*.1,B[0]+lx*.1,B[1]+ln*.1,.22,-99,SL-.2],[B[0],-6.6,-284.2,-6.6,.24,-99,SL-.2],[-284.2,-6.75,-284.2,-6.45,.30,-99,BB],[-278.2,-6.8,-278.2,-8.4,.22,-99,SL-.2],[-278.2,-8.7,-278.2,-12,.22,-99,99],[-280.3,-12,-275.8,-12,.15,-99,99],[XW,-10.4,XW,6.2,.24,-99,SL-.2],[XW,3.7,XW,6.2,.2,-99,99],[XW,-10.4,XW,-9.1,.2,-99,99]);
 for(let x=ES[0]+.2;x<ES[1];x+=.7){PLOB.push([x,nEdge(x)-.14,.22,undefined,0,TP]);if(x<GAP[0]||x>GAP[1])PLOB.push([x,sEdge(x)+.16,.22,undefined,0,TP])}
 PLP.push([-287,-2],[-292,8]);
 /* the sky is hardly seen from under there */
 {const R=U.uVis.rt,G=new THREE.BufferGeometry(),P=[],q=[[-311,4.6],[-264,5.2],[-264,3],[-277.6,-8.4],[-311,-9]].map(([x,n])=>[(x-TR.x0)/GW*2-1,(n-(TR.n0-GH))/GH*2-1,0]);for(let i=2;i<q.length;i++)P.push(...q[0],...q[i-1],...q[i]);G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));
  const m=new THREE.ShaderMaterial({side:2,transparent:true,depthTest:false,depthWrite:false,vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'void main(){gl_FragColor=vec4(0.,0.,0.,.80);}'}),o=new THREE.Mesh(G,m),s=new THREE.Scene(),ac=renderer.autoClear;o.frustumCulled=false;s.add(o);renderer.autoClear=false;renderer.setRenderTarget(R);renderer.render(s,new THREE.Camera());renderer.setRenderTarget(null);renderer.autoClear=ac;m.dispose();G.dispose()}
 /* pools of lamplight on the floor after dark, stronger along the wall */
 {const L=U.uLight.value,c=L.image.getContext('2d'),k=L.image.width/GW;c.save();c.globalCompositeOperation='lighter';const sp=(x,n,r,a)=>{const X=(x-TR.x0)*k,Y=(TR.n0-n)*k,R=r*k,G=c.createRadialGradient(X,Y,0,X,Y,R);G.addColorStop(0,`rgba(255,206,140,${a})`);G.addColorStop(1,'rgba(255,206,140,0)');c.fillStyle=G;c.fillRect(X-R,Y-R,2*R,2*R)};
  for(let x=-306;x<-268;x+=5)for(const n of[-4.4,.4])if(x<wx(n)-1)sp(x,n,5.2,.26);for(let t=1.5;t<WL;t+=2.6)sp(A[0]+ux*t+lx*1.2,A[1]+un*t+ln*1.2,3.4,.34);for(const[n,X]of[NC,SC])for(const x of X)for(const s of[-1,1])sp(x+s*1.1,n,1.9,.24);c.restore();L.needsUpdate=true}
 const FIG=[0,1,2,3].map(()=>new THREE.Vector4(0,1,0,0));
 ZONE.at(-288,-2,async()=>{'in slices';const{Kit,at}=STREETKIT,K_=new Kit(),f=at(K_,0,0,0,0),MT=[.82,0,0,0],MTL=[.34,.75,0,0],BLK=[.40,.40,0,0],CC=K('#b7b3a9'),CD=K('#a29e94'),CL=K('#c6c2b8'),INX=K('#a4a6a6'),GLV=K('#9da3a4'),BK=K('#27292d'),BK2=K('#131416'),
   bx=(x0,x1,n0,n1,y0,y1,c,m=MT,b=0)=>f.box((x0+x1)/2,y0,-(n0+n1)/2,x1-x0,y1-y0,n1-n0,c,m,{b}),
   along=(a,b,t,y0,y1,c,m=MT,o=0,bv=0)=>{const dx=b[0]-a[0],dn=b[1]-a[1],L=Math.hypot(dx,dn);f.box((a[0]+b[0])/2-dn/L*o,y0,-((a[1]+b[1])/2+dx/L*o),L,y1-y0,t,c,m,{a:Math.atan2(dn,dx),b:bv})};
  let sd=9173;const r=()=>(sd=sd*48271%2147483647)/2147483647;
  /* the edge of the slab: upstand cast in lengths, underside sloping back to the beam */
  const edge=(E,s,x0,x1,low)=>{for(let x=x0;x<x1-.01;x+=2.75){const X=Math.min(x1,x+2.75),a=[x+.008,E(x)],b=[X-.008,E(X)],g=1+(r()-.5)*.10;along(a,b,.16,14.03,14.60,CL.clone().multiplyScalar(g),MT,0,.012);if(low){for(const u of[.25,.75]){const px=lerp(x,X,u),pn=E(px)+s*.09;f.box(px,14.06,-pn,.07,.44,.03,GLV,SK_GAL,{b:.004});f.cyl([px,14.18,-pn-s*.012],[px,14.18,-pn-s*.03],.014,INX,SK_GAL,{s:6});f.cyl([px,14.40,-pn-s*.012],[px,14.40,-pn-s*.03],.014,INX,SK_GAL,{s:6})}}}};
  edge(nEdge,1,ES[0],ES[1],1);edge(sEdge,-1,ES[0],-278,1);edge(sEdge,-1,-278,GAP[0],0);edge(sEdge,-1,GAP[1],ES[1],0);
  const soff=(E,n0,x0,x1,s)=>{for(let x=x0;x<x1-.01;x+=4){const X=Math.min(x1,x+4),p=(x,n,y)=>[x,y,-n],q=[p(x,n0(x),SL),p(X,n0(X),SL),p(X,E(X),14.04),p(x,E(x),14.04)];s>0?f.q(...q,CD,MT):f.q(q[3],q[2],q[1],q[0],CD,MT)}};
  soff(nEdge,()=>2.72,ES[0],A[0],1);soff(nEdge,x=>lerp(3,3.2,(x-A[0])/29.8)+.12,A[0],ES[1],1);soff(sEdge,()=>-6.82,ES[0],-278,-1);
  // edge beams on pads, a conduit along the outer face with a box where it drops
  for(const[n,x1,s]of[[NC[0],wx(NC[0])-.1,1],[SC[0],-278.1,-1]]){bx(-309.3,x1,n-.25,n+.25,BB,SL,CC,MT,.018);const o=n+s*.27;f.cyl([-309.2,13.90,-o],[x1,13.90,-o],.013,K('#8e9293'),SK_GAL,{s:6,o:1});for(let x=-308;x<x1;x+=1.6)f.box(x,13.875,-o,.03,.05,.02,K('#7b7f80'),SK_GAL)}
  f.box(-288.3,13.80,-(NC[0]+.29),.16,.12,.08,K('#c9cac6'),SK_PAINT,{b:.008});f.box(-287.8,13.80,-(NC[0]+.29),.16,.12,.08,K('#c9cac6'),SK_PAINT,{b:.008});
  // walls: retaining wall under the northern edge, the wall behind the art work, the end wall, the wing south of the bridge
  const day=(a,b,t,y1,o=0,n=1)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),N=Math.max(1,Math.round(L/2.4));for(let i=0;i<N;i++){const p=u=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u)],e=.004/L*2;along(p(i/N+e),p((i+1)/N-e),t,11.1,y1,CC.clone().multiplyScalar(.94+r()*.10),MT,o,.006)}along(a,b,t-.03,11.1,y1-.01,K('#7d7a72'),MT,o)};
  day([-236,3.2],A,.30,SL);along(A,B,.30,11.1,SL,CD);day([B[0],-6.6],[-284.0,-6.6],.26,SL);day([XW,-10.4],[XW,6.2],.30,SL);
  for(const[a,b]of[[[XW,3.75],[XW,6.2]],[[XW,-10.4],[XW,-9.2]]])along(a,b,.30,SL,14.50,CC);
  bx(-284.46,-283.94,-6.95,-6.25,11.3,BB,CL,MT,.02);day([-278.2,-6.7],[-278.2,-12.1],.30,14.62);
  bx(-236.12,-235.84,-.3,3.35,11.4,14.1,CD);bx(-236.12,-235.84,3.2,4.3,11.4,12.45,CD);bx(-280.3,-278.2,-12.14,-11.86,11.2,13.25,CC,MT,.01);bx(-278.2,-275.8,-12.14,-11.86,11.2,14.62,CC,MT,.01);
  // columns: casing front and back plain black, the slotted sides are drawn below
  const CAS=[];for(const[n,X,pl]of[[NC[0],NC[1],1],[SC[0],SC[1],0]])for(const x of X){const y=hT(x,n),y0=pl?y+.36:y+.05,y1=BB-.07;
   if(pl){bx(x-.68,x+.68,n-.86,n+.62,y-.2,y+.33,CC,MT,.02);bx(x-.62,x+.62,n-.80,n+.56,y+.32,y+.36,K('#8b8880'),MT)}else bx(x-.28,x+.28,n-.38,n+.38,y-.1,y+.05,BK2,BLK);
   bx(x-.30,x+.30,n-.42,n+.42,y0,y1,BK,BLK,.006);for(const s of[-1,1])for(const h of[y0+.03,y1-.09])bx(x+s*.303-.004,x+s*.303+.004,n-.42,n+.42,h,h+.06,BK2,BLK);for(const s of[-1,1])for(const u of[-.25,.25])for(const h of[y0+.08,(y0+y1)/2,y1-.08])f.cyl([x+u,h,-(n+s*.418)],[x+u,h,-(n+s*.426)],.011,K('#33353a'),BLK,{s:8});
   bx(x-.34,x+.34,n-.22,n+.22,y1,BB,K('#8f8c84'));if(pl)f.cyl([x+.05,y+.34,-(n-.62)],[x+.05,BB+.12,-(n-.62)],.09,BK,BLK,{s:16,o:1});CAS.push([x,n,y0,y1])}
  // the ceiling
  const c0=-6.35,c1=2.25,NS=7,sw=(c1-c0)/NS,PW=.152,CP=[],CC_=[];
  for(let j=0;j<NS;j++){const a=c0+j*sw+.012,b=a+sw-.024;for(let x=-309.24;x<wx(b)+.2;x+=PW){const X=x+PW-.010,t=(r()-.5)*.003,g=.86+r()*.28;if(x>wx(b)+.1)break;for(const[q,h,z]of[[x,t,a],[x,t,b],[X,-t,b],[x,t,a],[X,-t,b],[X,-t,a]]){CP.push(Math.min(q,wx(z)+.1),CEI+h,-z);CC_.push(g)}}f.box((-309.2+wx(b))/2,CEI-.006,-(b+.012),wx(b)+309.2,.02,.020,K('#5d4c3a'),MTL)}
  bx(-309.24,wx(c1)+.2,c0,c1,CEI+.012,CEI+.02,K('#0b0b0c'),[.9,0,0,0]);
  for(let i=0;i<74;i++){const n=c0+.5+r()*(c1-c0-1.0),x=lerp(-308.4,wx(n)-.8,r()),l=.16+r()*.30;f.box(x,CEI-.012,-n,.030,.014,l*2,K('#15120f'),BLK);f.q([x-.011,CEI-.013,-(n-l)],[x+.011,CEI-.013,-(n-l)],[x+.011,CEI-.013,-(n+l)],[x-.011,CEI-.013,-(n+l)],K('#ffe2b0'),[.5,0,1.5,0])}
  // slot drain along the northern edge, and inspection covers in the gravel
  for(let x=-299;x<-267;x+=1){const y=(X,N)=>hT(X,N)+.012,P=(X,N)=>[X,y(X,N),-N];f.q(P(x,3.62),P(x+.99,3.62),P(x+.99,3.70),P(x,3.70),K('#6e7272'),SK_GAL);f.q(P(x+.01,3.65),P(x+.98,3.65),P(x+.98,3.67),P(x+.01,3.67),K('#0c0c0c'),[.9,0,0,0]);}
  for(const[x,n]of[[-291.6,-1.2],[-283.4,.4],[-286.2,12.2]]){const y=hT(x,n)+.010;bx(x-.38,x+.38,n-.26,n+.26,y-.05,y,K('#7d7768'),SK_GAL);bx(x-.34,x+.34,n-.22,n+.22,y-.05,y+.003,K('#9a8a6c'),MT)}
  /* on top: kerbs, footways out to the upstand, post and rail, the panels */
  const nf=x=>1.8+(x+310.6)*.02844,sf=x=>-7.8+(x+310.4)*.0224;for(let x=-310.5;x<-227.5;x+=.915){const X=Math.min(-227.4,x+.907),g=CL.clone().multiplyScalar(.92+r()*.1);along([x,nf(x)-1.27],[X,nf(X)-1.27],.14,14.2,14.565,g,MT,0,.012);if(x<GAP[0]-.6||x>GAP[1])along([x,sf(x)+1.27],[X,sf(X)+1.27],.14,14.2,14.565,g,MT,0,.012)}
  for(let x=ES[0];x<ES[1]-.1;x+=5){const X=Math.min(ES[1],x+5),p=(x,n)=>[x,14.556,-n];f.q(p(x,nf(x)+1.1),p(X,nf(X)+1.1),p(X,nEdge(X)),p(x,nEdge(x)),K('#c9c4ba'),MT)}
  const rail=(E,o,x0,x1)=>{const N=Math.round((x1-x0)/2.75),X=i=>lerp(x0,x1,i/N);for(let i=0;i<=N;i++){const x=X(i),n=E(x)+o;f.box(x,14.58,-n,.05,1.14,.09,GLV,SK_GAL,{b:.008});f.box(x,14.595,-n,.16,.015,.2,GLV,SK_GAL);if(i<N){const y=X(i+1),m=E(y)+o;f.cyl([x,15.72,-n],[y,15.72,-m],.030,GLV,SK_GAL,{s:10,o:1});for(const h of[14.80,15.10,15.40])f.cyl([x,h,-n],[y,h,-m],.017,GLV,SK_GAL,{s:8,o:1})}}};
  rail(nEdge,-.14,-310.3,-227.5);rail(sEdge,.14,-310.3,GAP[0]);rail(sEdge,.14,GAP[1],-227.5);
  {const p=[-278.2,-6.95],q=[-278.2,-12.1];for(let n=-9;n>=-12.1;n-=1.55){f.box(-278.2,14.60,-n,.09,1.12,.05,GLV,SK_GAL,{b:.008})}for(const h of[14.85,15.15,15.45,15.72])f.cyl([-278.2,h,8.6],[-278.2,h,12.1],h>15.7?.03:.017,GLV,SK_GAL,{s:8,o:1})}
  // Royal Wave: frames of two leaves, blue with pale strokes; whom they show is left out
  const BL=['#0c2650','#0a2145','#0f2c5b'].map(K),DS=['#9fc0d6','#6f9cc0','#cfdfe6'].map(K);for(let i=0;i<15;i++){const x0=-304.4+i*2.75,x1=x0+2.46,E=x=>nEdge(x)+.12,n=(E(x0)+E(x1))/2,a=Math.atan2(E(x1)-E(x0),x1-x0),g=at(K_,(x0+x1)/2,n,a+Math.PI,14.62);g.box(0,0,0,2.46,1.24,.09,BK2,BLK,{b:.006});for(const s of[-1,1]){const cx=s*.605;g.q([cx-.60,.03,.047],[cx+.60,.03,.047],[cx+.60,1.21,.047],[cx-.60,1.21,.047],BL[r()*3|0],[.22,0,.24,0]);for(let k=0;k<(mobile?26:64);k++){const l=.02+r()*.05,u=cx-.57+r()*1.10,v=.06+r()*1.11;g.q([u,v,.049],[Math.min(cx+.59,u+l),v,.049],[Math.min(cx+.59,u+l),v+.007,.049],[u,v+.007,.049],DS[r()*3|0],[.3,0,.42,0])}}for(const u of[-.9,.9])g.box(u,-.10,-.06,.05,.9,.05,GLV,SK_GAL)}
  const km=K_.mesh();
  /* the slotted metal: slots and what is lit behind them are worked out per pixel, in metres along the face */
  const P=[],Nn=[],Uu=[],face=(a,b,y0,y1,u0,nx,nn)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]);const w=(b[1]-a[1])*-nx+(b[0]-a[0])*nn;/* wound so that the face looks the way its normal points */for(const[t,h]of w<0?[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]:[[0,0],[1,1],[1,0],[0,0],[0,1],[1,1]]){P.push(lerp(a[0],b[0],t),lerp(y0,y1,h),-lerp(a[1],b[1],t));Nn.push(nx,0,-nn);Uu.push(u0+t*L,h?y1-y0:0)}};
  {const o=.19,y=F-.02;face([B[0]+lx*o,B[1]+ln*o],[A[0]+lx*o,A[1]+ln*o],y,CEI,0,lx,ln)}CAS.forEach(([x,n,y0,y1],i)=>{for(const s of[-1,1])face([x+s*.304,n+s*-.42],[x+s*.304,n+s*.42],y0+.09,y1-.09,40+i*7+(s>0?3:0),s,0)});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(Nn,3));g.setAttribute('aU',new THREE.Float32BufferAttribute(Uu,2));
  const m=M(0x292b2f,.38,.45,{side:2});m.userData.k='slots';m.userData.u={uFg:{value:FIG}};patch(m,'attribute vec2 aU;varying vec2 vU;varying vec3 vW;','vU=aU;vW=transformed;',`varying vec2 vU;varying vec3 vW;uniform vec4 uFg[4];${LMG}
   float cap_(vec2 p,vec2 a,vec2 b,float r){vec2 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.))-r;}
   float fig_(vec2 p,float ph){float s=sin(ph)*.16;return min(min(length((p-vec2(0.,1.60))*vec2(1.12,1.))-.115,cap_(p,vec2(0.,1.34),vec2(0.,.92),.175)),min(min(cap_(p,vec2(-.05,.86),vec2(-.07-s,.06),.075),cap_(p,vec2(.05,.86),vec2(.07+s,.06),.075)),min(cap_(p,vec2(-.18,1.36),vec2(-.25+s*.8,.88),.05),cap_(p,vec2(.18,1.36),vec2(.25-s*.8,.88),.05))));}`,
   {'color_fragment':`#include <color_fragment>
   float pr=vU.y/.048,rw=floor(pr),fy=(fract(pr)-.5)*.048;float hw=vn(vec2(rw*7.31+3.,rw*1.7));float cu=(vU.x+hw*3.7)/.205,ci=floor(cu),fu=fract(cu),sp_=.34+.32*vn(vec2(ci*5.3+rw*2.1,rw*9.7));
   float a0=fu<sp_?0.:sp_,a1=fu<sp_?sp_:1.,hl=(a1-a0)*.5*.205-.012,mx_=(fu-(a0+a1)*.5)*.205;float ds=length(vec2(max(abs(mx_)-hl+.0105,0.),fy))-.0105;
   float px=max(fwidth(vU.x),fwidth(vU.y)),band=step(.20,vU.y)*step(vU.y,vU.x<30.?2.02:1.62),sm=1.-smoothstep(-px*.6,px*.6,ds),slot=mix(sm,.36,smoothstep(.016,.045,px))*band;
   vec2 q=vec2((floor(vU.x/.033)+.5)*.033,(rw+.5)*.048);float tt=uTime*.09,fld=fbm(q*vec2(.62,.75)+vec2(tt*.7+floor(q.x/40.)*3.1,-tt*.45)),lit=smoothstep(.535,.56,fld+.05*vn(q*19.));
   if(q.x<30.)for(int i=0;i<4;i++){vec4 g_=uFg[i];if(g_.z<=0.)continue;vec2 p=vec2(q.x-g_.x,q.y-.02)/g_.y;float d=fig_(p,g_.w),halo=smoothstep(1.55,.9,length((p-vec2(0.,1.))*vec2(1.,.72))+.35*vn(q*3.+uTime*.3));if(mod(float(i),2.)<.5)lit=mix(lit,mix(lit*smoothstep(.05,.5,d),1.,step(d,0.)),g_.z);else lit=mix(lit,max(lit,halo)*step(.0,d),g_.z);}
   float bead=mix(1.,.72+.5*cos(vU.x/.033*6.2832)*.5+.14,smoothstep(.012,.003,px));lit*=slot*bead;diffuseColor.rgb*=1.-.72*slot;diffuseColor.rgb*=.92+.16*vn(vW.xy*3.);float sj=vU.x<30.?abs(fract(vU.x/1.2)-.5)*1.2:9.;diffuseColor.rgb*=1.-.6*smoothstep(.596,.5975,sj);`,
   'aomap_fragment':'float gvis=texture2D(uVis,gUV(vW.xz)).r;'+VIS+'reflectedLight.indirectSpecular*=.85;','emissivemap_fragment':'totalEmissiveRadiance+=vec3(1.,.70,.36)*lit*mix(1.5,2.3,uNight)+diffuseColor.rgb*lampAt(vW.xz)*uNight*.5;'});
  const me_=new THREE.Mesh(g,m);me_.castShadow=false;me_.receiveShadow=true;me_.userData.x='kit';scene.add(me_);
  /* the ceiling: dark planks across the way, brushed so that whatever is lit below draws out into long streaks on them */
  {const g=new THREE.BufferGeometry(),nr=new Float32Array(CP.length);for(let i=1;i<nr.length;i+=3)nr[i]=-1;g.setAttribute('position',new THREE.Float32BufferAttribute(CP,3));g.setAttribute('normal',new THREE.BufferAttribute(nr,3));g.setAttribute('aG',new THREE.Float32BufferAttribute(CC_,1));
   const m=M(0x2b231b,.36,.7,{side:2});m.userData.k='planks';const C_=CAS.map(c=>`vec2(${c[0].toFixed(2)},${(-c[1]).toFixed(2)})`);patch(m,'attribute float aG;varying float vG_;varying vec3 vW;','vG_=aG;vW=transformed;',`varying float vG_;varying vec3 vW;${LMG}
    vec3 below_(vec3 p){vec3 v=normalize(p-cameraPosition),r=vec3(v.x,-abs(v.y),v.z);float hl=max(length(r.xz),.05);vec2 h=r.xz/hl;float s=r.y/hl,g=0.;vec2 co[${C_.length}]=vec2[${C_.length}](${C_.join()});
     for(int i=0;i<${C_.length};i++){vec2 d=co[i]-p.xz;float L=dot(d,h);if(L<.1)continue;float e=d.x*h.y-d.y*h.x,w=.30+.035*L,y=p.y+s*L;g+=exp(-e*e/(w*w))*exp(-pow((y-12.7)/1.5,2.))*(.35+.65*fbm(vec2(float(i)*7.+uTime*.05,3.)));}
     vec2 a=vec2(${A[0]},${-A[1]}),b=vec2(${B[0]},${-B[1]}),d=b-a;float dt=h.x*d.y-h.y*d.x;if(abs(dt)>.01){vec2 q=a-p.xz;float L=(q.x*d.y-q.y*d.x)/dt,t=(q.x*h.y-q.y*h.x)/dt;if(L>0.&&t>0.&&t<1.){float y=p.y+s*L,u=(1.-t)*${WL.toFixed(2)};g+=1.1*exp(-pow((y-12.5)/1.4,2.))*smoothstep(.42,.62,fbm(vec2(u*.62+uTime*.063,1.1-uTime*.0405)));}}
     return vec3(1.,.62,.27)*g;}`,{'color_fragment':'#include <color_fragment>\n diffuseColor.rgb*=vG_*(.9+.2*vn(vec2(vW.x*3.,vW.z*40.)));','roughnessmap_fragment':'float roughnessFactor=roughness*(.85+.3*vn(vec2(vW.x*7.,vW.z*55.)));',
    'aomap_fragment':'float gvis=texture2D(uVis,gUV(vW.xz)).r;'+VIS+'reflectedLight.indirectSpecular*=.5;','emissivemap_fragment':'totalEmissiveRadiance+=below_(vW)*vG_*mix(.16,.42,uNight)+diffuseColor.rgb*lampAt(vW.xz)*uNight*.4;'});const q=new THREE.Mesh(g,m);q.castShadow=false;q.receiveShadow=true;q.userData.x='kit';scene.add(q)}},20);
 /* whoever stands or passes in front of the wall appears on it */
 const near=[];RRT.frame=()=>{const cx=cam.position.x,cn=-cam.position.z;if(Math.abs(cx+280)>60||Math.abs(cn)>50){FIG[0].z=FIG[1].z=FIG[2].z=FIG[3].z=0;return}near.length=0;
  const add=(x,n,v)=>{const dx=x-A[0],dn=n-A[1],d=dx*lx+dn*ln,t=dx*ux+dn*un;if(d>.2&&d<6.5&&t>-.5&&t<WL+.5)near.push([d,WL-t,v])};if(bk.on)add(bk.x,bk.n,bk.v);else if(mode==='walk')add(me.x,me.n,Math.hypot(me.vx,me.vn));for(const p of people)if(p.l&&p.gx>-290&&p.gx<-262&&p.gn>-9&&p.gn<9)add(p.gx,p.gn,Math.hypot(p.vx,p.vn));
  near.sort((a,b)=>a[0]-b[0]);for(let i=0;i<4;i++){const q=near[i],g=FIG[i];if(!q){g.z=Math.max(0,g.z-.03);continue}g.x=q[1];g.y=1+q[0]*.03;g.z=clamp((6.5-q[0])/2,0,1);g.w+=Math.min(.12,Math.abs(q[2])*.05)}}}
