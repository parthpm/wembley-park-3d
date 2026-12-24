/* ---------- the plots of the house streets: drives with cars, walls, hedges, gates, bins, fences, sheds, telegraph poles with their wires ----------
   What a plot carries is read off the aerial (August 2025: about seven front gardens in ten are paved for a car) and photograph p162 (paved drives, brick piers, bins on the front, street trees, cars nose to the wall).
   Each house is dealt its own hand, and no hand is dealt twice running. */
{const PV=['#7a4a3e','#6a5a52','#74736d','#8d7f69','#4a4a4b','#89867e','#9a8f78','#6e4438'].map(K),WL=['#8a5a49','#96694f','#7b5244','#a08a72','#cfcac0'].map(K),FN_=['#7d6a52','#6c5b48','#8b7a62','#5d5348','#55432f'].map(K),CAP=K('#b3ad9f'),SOIL=K('#40342a'),WHT=K('#dcdad4'),IRN=K('#22252a'),SHD=['#76654e','#5d6a58','#83796a'].map(K),FELT=K('#4b4a47'),OPEN=[],lum=BLUM;let q0=0,cars=0;
 const st=(k,x,n,a,s=1)=>{proto(k,PROPS[k],...(SZ_[k]||[170,30]));stand(k,x,n,a,hT(x,n),s)};
 /* Walls, fences, paving, gates, sheds and dormers of a plot out of sight of the start are only noted down here and made with their neighbours, 160 m at a time, once the ride runs.
    What others ask about (cars, bins, shrubs, drives) is settled at once. */
 const PLACE=new Map(),placeOf=(x,n)=>{const i=Math.floor(x/160),j=Math.floor(n/160),k=i*4096+j;let c=PLACE.get(k);if(c===undefined){const X=(i+.5)*160,N=(j+.5)*160;c=SLO.full||ZONE.seen(X,N,113)?null:{X,N,L:[],F:null,part(...a){this.F.part(...a)}};PLACE.set(k,c)}return c},
  solid=q=>{SOLQ.push(q);if(solFull.on)sol(...q)};
 for(const U of HOMEU){const pl=placeOf(U.x,U.n),mk=pl?AREA.gone(U.x,U.n,280)?()=>{}:fn=>pl.L.push(fn):fn=>fn(),f=pl||BNEAR(U.x,U.n),g=BAT(f,U.x,U.n,U.ux,U.un,0),id='hu'+U.x.toFixed(1)+','+U.n.toFixed(1),h=i=>hash(id+i),Y=(u,o)=>hT(g.X(u,o),g.N(u,o)),HW=U.W/2,road=U.d>0&&U.d<20,D_=Math.min(road?U.d-2.3:U.d>0?6:0,15);let kind=h(1)*7|0;if(kind===q0)kind=(kind+3)%7;q0=kind;
  const ok=(u,o,r=.3)=>free(g.X(u,o),g.N(u,o),r)&&lineGap(g.X(u,o),g.N(u,o))>.3,lay=(u0,u1,o0,o1,c,wk,lift=.075)=>mk(()=>{const m=Math.max(1,Math.round((o1-o0)/1.7)),k=Math.max(1,Math.round((u1-u0)/2.2));for(let i=0;i<m;i++)for(let j=0;j<k;j++){const a=lerp(u0,u1,j/k),b=lerp(u0,u1,(j+1)/k),p=lerp(o0,o1,i/m),q=lerp(o0,o1,(i+1)/m),P=(u,o)=>[g.X(u,o),Y(u,o)+lift,g.N(u,o)];f.part([P(a,q),P(b,q),P(b,p),P(a,p)],[0,1,0],9,c,c,b-a,q-p,{wk,seed:h(2)})}}),
   // a wall or fence between two points of the plot, stepping with the ground
   run=(u0,o0,u1,o1,H,c,type)=>mk(()=>{const L=Math.hypot(u1-u0,o1-o0),m=Math.max(1,Math.round(L/2.6)),nu=(o1-o0)/L,no=-(u1-u0)/L;for(let i=0;i<m;i++){const a=i/m,b=(i+1)/m,A=[lerp(u0,u1,a),lerp(o0,o1,a)],B=[lerp(u0,u1,b),lerp(o0,o1,b)],mu=(A[0]+B[0])/2,mo=(A[1]+B[1])/2;if(!free(g.X(mu,mo),g.N(mu,mo),.05)||lineGap(g.X(mu,mo),g.N(mu,mo))<.2||railD(g.X(mu,mo),g.N(mu,mo))<4)continue;const ya=Y(...A),yb=Y(...B),l=L/m,P=(p,y,e)=>[g.X(p[0]+nu*e,p[1]+no*e),y,g.N(p[0]+nu*e,p[1]+no*e)],w=type===0?.11:.02;
     if(type===0){f.part([P(A,ya-.3,w),P(B,yb-.3,w),P(B,yb+H,w),P(A,ya+H,w)],g.dir(nu,no,0),0,c,c,l,H+.3,{x:0,seed:h(3)});f.part([P(B,yb-.3,-w),P(A,ya-.3,-w),P(A,ya+H,-w),P(B,yb+H,-w)],g.dir(-nu,-no,0),0,c,c,l,H+.3,{x:0,seed:h(3)});f.part([P(A,ya+H,w+.03),P(B,yb+H,w+.03),P(B,yb+H,-w-.03),P(A,ya+H,-w-.03)],[0,1,0],9,CAP,CAP,l,.28);f.part([P(A,ya+H-.05,w+.03),P(B,yb+H-.05,w+.03),P(B,yb+H,w+.03),P(A,ya+H,w+.03)],g.dir(nu,no,0),9,CAP,CAP,l,.05)}
     else f.part([P(A,ya-.05,0),P(B,yb-.05,0),P(B,yb+H,0),P(A,ya+H,0)],g.dir(nu,no,0),9,c,c,l,H,{wk:8,seed:h(4)+i});
     if(H>.3)solid([g.X(...A),g.N(...A),g.X(...B),g.N(...B),.1])}}),
   pier=(u,o,H,c)=>mk(()=>{if(!ok(u,o,.05))return;const y=Y(u,o),b=BAT(f,g.X(u,o),g.N(u,o),U.ux,U.un,y);b.brk(-.19,.19,-.19,.19,-.3,H,c);b.face(-.19,.19,.19,-.3,H,0,c,c,{x:0,seed:.3});b.box(-.23,.23,-.23,.23,H,H+.08,CAP);solid([g.X(u,o),g.N(u,o),g.X(u,o),g.N(u,o),.2])}),
   hedge=(u0,o0,u1,o1,H)=>{const L=Math.hypot(u1-u0,o1-o0),m=Math.max(1,Math.round(L/.95));for(let i=0;i<m;i++){const t=(i+.5)/m,u=lerp(u0,u1,t),o=lerp(o0,o1,t);if(!ok(u,o,.2))continue;const x=g.X(u,o),n=g.N(u,o);BUSH.push([x,n,H,1.1,hT(x,n),3,Math.atan2(U.un*(u1-u0)-U.ux*0+U.nn*(o1-o0),U.ux*(u1-u0)+U.nx*(o1-o0))])}SOLQ.push([g.X(u0,o0),g.N(u0,o0),g.X(u1,o1),g.N(u1,o1),.3])};
  /* the front */
  if(D_>1.5){const wc=WL[h(5)*WL.length|0],pc=PV[h(6)*PV.length|0],drive=road&&D_>=4.7&&kind<5,full=drive&&(kind<2||U.W<5),cs=-U.s,cu=full?cs*Math.max(0,HW-1.75):cs*(HW-1.65),H=.5+h(7)*.45,ft=h(8),lo=-HW+.12,hi=HW-.12;
   if(drive){const a=full?lo:cs<0?lo:HW-3.3,b=full?hi:cs<0?-HW+3.3:hi;lay(a,b,.05,D_+.3,pc,h(9)<.72?7:0);OPEN.push([g.X((a+b)/2,D_+2.3),g.N((a+b)/2,D_+2.3),(b-a)/2]);
    if(!full){const p=U.du;lay(p-.5,p+.5,.3,D_,CAP,2);const bu=cs<0?[b+.2,hi]:[lo,a-.2];if(bu[1]-bu[0]>1){lay(bu[0],bu[1],D_-1.1,D_-.15,SOIL,0,.03);for(let u=bu[0]+.4;u<bu[1];u+=.8)if(Math.abs(u-p)>.8){const x=g.X(u,D_-.6),n=g.N(u,D_-.6);if(ok(u,D_-.6,.2))PLNT.push([x,n,hT(x,n),.6+h('p'+u)*.6])}
      if(ft<.62)run(bu[0],D_,bu[1],D_,H,wc,0);else if(ft<.85)hedge(bu[0],D_,bu[1],D_,.9+h(10)*.7)}}
    else if(U.W>5.4&&ft<.4)run(-cs*HW*.98,D_,-cs*(HW-1.5),D_,H,wc,0);
    if(ft<.7){pier(a+.05,D_,H+.3,wc);if(!full||ft>.4)pier(b-.05,D_,H+.3,wc)}
    // cars nose to the wall or backed in
    const o=Math.max(2.75,D_/2+.15),slot=(u,i)=>{if(h(11+i)<(i?.42:.74)&&ok(u,o,1.1)){KXP.push([g.X(u,o),g.N(u,o),Math.atan2(U.nn,U.nx)+(h(13+i)<.6?Math.PI:0)+(h(15+i)-.5)*.07]);cars++}};slot(cu,0);if(full&&U.W>5.7)slot(-cs*Math.max(0,HW-1.75),1)}
   else{// a garden still: path, lawn or gravel, planting, wall or hedge with a gate
    const p=U.du;lay(p-.55,p+.55,.3,D_,h(9)<.5?CAP:pc,2);const seg=(a,b)=>{if(b-a<.5)return;if(kind===5||ft<.3)hedge(a,D_,b,D_,1+h(10)*.7);else run(a,D_,b,D_,ft<.8?H:1.0,ft<.8?wc:FN_[h(12)*5|0],ft<.8?0:1)};seg(lo,p-.75);seg(p+.75,hi);if(ft>=.3&&ft<.8){pier(p-.72,D_,H+.32,wc);pier(p+.72,D_,H+.32,wc)}
    if(h(14)<.7)mk(()=>{if(!ok(p,D_,.1))return;const y=Y(p,D_),b=BAT(f,g.X(p,D_),g.N(p,D_),U.ux,U.un,y),gc=h(15)<.5?IRN:FN_[h(16)*5|0];b.face(-.5,.5,.02,.08,.95,9,gc,gc,{wk:8,seed:h(4)})})
    for(let i=0;i<4;i++){const u=lerp(lo+.4,hi-.4,h('u'+i)),o=.7+h('o'+i)*(D_-1.4);if(Math.abs(u-p)>.9&&ok(u,o,.3))PLNT.push([g.X(u,o),g.N(u,o),Y(u,o),.5+h('q'+i)*.8])}}
   // between neighbours
   const e=h(17);if(D_>2.6){if(e<.42)run(HW,.4,HW,D_-.1,.45+e,wc,0);else if(e<.66)run(HW,.4,HW,D_-.3,.95+h(18)*.5,FN_[h(19)*5|0],1);else if(e<.82)hedge(HW,.6,HW,D_-.4,.9+h(18)*.6);if(U.u===0&&h(20)<.7)run(-HW,.4,-HW,D_-.1,.5+h(21)*.5,wc,0)}
   // bins where there is room: by the door, along the side, or just inside the wall
   {const w=h(22)<.5?[U.s*(HW-.45),.55]:[-U.s*.1+U.du-U.s*1.25,D_-.7],a=Math.atan2(U.un,U.ux);for(let i=0;i<(h(23)<.35?2:3);i++){const u=w[0]-U.s*i*.68;if(Math.abs(u-U.du)<.75||!ok(u,w[1],.25))continue;st('wheelie'+[0,2,3,1,4][(i*2+(h(24)*5|0))%5],g.X(u,w[1]),g.N(u,w[1]),a+Math.PI+(h('w'+i)-.5)*.5)}}
   if(h(25)<.3)st('potset',g.X(U.du+U.s*.95,.75),g.N(U.du+U.s*.95,.75),h(26)*6);if(h(27)<.07&&D_>3)st('moped'+(h(28)*3|0),g.X(U.bu,1.5),g.N(U.bu,1.5),Math.atan2(U.un,U.ux)+.2);else if(h(27)<.17)st('bike'+(h(28)*8|0),g.X(U.bu,.62),g.N(U.bu,.62),Math.atan2(U.un,U.ux))}
  /* the back: fences to the end of the plot, a shed, a patio, something the family uses */
  {let G=0;for(let k=1.5;k<=24;k+=1.6){const x=g.X(0,-U.dep-k),n=g.N(0,-U.dep-k);if(k>4&&bldTop(x,n)>-90||lineGap(x,n)<1||railD(x,n)<6||inWater(x,n,1))break;G=k}G*=G<24?1:.6+.4*h(30);
   if(G>4){const o0=-U.dep-.1,o1=-U.dep-G,c=FN_[h(31)*5|0];run(HW,o0,HW,o1,1.75,c,1);if(U.u===0)run(-HW,o0,-HW,o1,1.75,FN_[h(32)*5|0],1);run(-HW,o1,HW,o1,1.8,c,1);lay(-HW+.3,HW-.3,-U.dep-2.6-h(33)*1.6,-U.dep-.05,pc_(h(34)),2,.04);
    if(h(35)<.62&&G>7)mk(()=>{const x=g.X((h(36)<.5?-1:1)*(HW-1.4),o1+1.4),n=g.N((h(36)<.5?-1:1)*(HW-1.4),o1+1.4);if(free(x,n,1)){const b=BAT(f,x,n,U.ux,U.un,hT(x,n)),c_=SHD[h(37)*3|0];b.face(-1,1,.85,-.2,1.95,9,c_,c_,{wk:1});b.side(-1,-.85,-1,.85,-.2,1.95,9,c_,c_,{wk:1});b.side(1,.85,1,-.85,-.2,1.95,9,c_,c_,{wk:1});b.slope(-1.08,1.08,.95,1.88,0,2.4,FELT);b.slope(1.08,-1.08,-.95,1.88,0,2.4,FELT);solid([g.X((h(36)<.5?-1:1)*(HW-1.4)-.3,o1+1.4),g.N((h(36)<.5?-1:1)*(HW-1.4)-.3,o1+1.4),x,n,.9])}})
    for(let i=0;i<2;i++){const u=(i?1:-1)*(HW-.6),o=-U.dep-4-h('b'+i)*(G-5);if(h('c'+i)<.75&&ok(u,o,.4)){const x=g.X(u,o),n=g.N(u,o);BUSH.push([x,n,1+h('d'+i)*1.7,1+h('e'+i)*1.4,hT(x,n),[2,0,5,2][h('f'+i)*4|0]])}}
    if(h(38)<.3){const k=['airer','tramp','gbench','bbq','kidslide','goal'][h(39)*6|0],u=(h(40)-.5)*(U.W-2.6),o=-U.dep-Math.min(G-2,5+h(41)*3);if(ok(u,o,1))st(k,g.X(u,o),g.N(u,o),h(42)*6)}}}
  /* loft conversions and rooflights: a flat-topped dormer on the back slope of about one house in five */
  if(U.two&&!U.h.b.hm.cross&&h(43)<.24&&U.W>4.4)mk(()=>{const b=U.h.b,V=b.rf.v,et=b.t,rt=V[14],hd=U.dep/2,sl=(rt-et)/hd,z0=.55,y0=et+sl*z0,b1=BAT(f,g.X(0,-U.dep),g.N(0,-U.dep),-U.ux,-U.un,0),w=Math.min(HW-.5,2.5),tc=lum(U.h.tile,.85),o1=-z0,yt=Math.min(rt-.12,y0+2.35);b1.face(-w,w,o1,y0-.1,yt,9,tc,tc,{wk:4});for(const u of w>2?[-1.1,1.1]:[0])b1.face(u-.65,u+.65,o1+.03,y0+.75,yt-.35,5,WHT,WHT,{ww:.98,wh:.98,wk:5,seed:h(44)+u,n:1,H:9});const back=-hd+.05;b1.side(-w,back,-w,o1,y0-.1,yt,9,tc,tc,{wk:4});b1.side(w,o1,w,back,y0-.1,yt,9,tc,tc,{wk:4});b1.slope(-w-.1,w+.1,o1+.12,yt,back,yt+.03,FELT)});
  else if(U.two&&!U.h.b.hm.cross&&h(43)>.80)mk(()=>{const b=U.h.b,et=b.t,rt=b.rf.v[14],hd=U.dep/2,sl=(rt-et)/hd,b1=BAT(f,U.x,U.n,U.ux,U.un,0),z=1.5,u=U.s*.4;b1.slope(u-.4,u+.4,-z,et+sl*z+.07,-z-.85,et+sl*(z+.85)+.07,K('#2b343a'),9,K('#2b343a'))})}
 for(const c of PLACE.values())if(c&&c.L.length)ZONE.q.push([c.X,c.N,async()=>{c.F=new Fac();for(let i=0;i<c.L.length;i++){if(i%16===15)await ZONE.rest();c.L[i]()}c.L=null;if(!c.F.p.length)return;const m=c.F.mesh(),l=new THREE.LOD();c.F=null;m.userData.x='wallpart';m.position.set(-c.X,0,c.N);l.position.set(c.X,0,-c.N);l.addLevel(m,0);l.addLevel(new THREE.Object3D(),430);scene.add(l)},113]);
 function pc_(r){return PV[r*PV.length|0]}
 /* cars at the kerb between the drive mouths */
 const openQ=gridUp(()=>OPEN,e=>e[0],e=>e[1]),OPM=OPEN.reduce((a,e)=>Math.max(a,e[2]),0)+.5;
 for(const S of HOMEST){const w=S[0].l.w;let last=[-9,-9];S.forEach((q,i)=>{if(q.h<2)return;for(const s of w<7.6?[hash(q.l.nm+'s')<.5?0:1]:[0,1]){if(i-last[s]<1.2||hash('kc'+q.x+s)<.52)continue;const sd=s?1:-1,o=Math.max(w/2-1,2.55)*sd,x=q.x-q.un*o,n=q.n+q.ux*o,ex=q.x-q.un*sd*(w/2+.2),en=q.n+q.ux*sd*(w/2+.2);if(openQ(ex,en,9,e=>Math.abs(e[0]-ex)<9&&Math.abs(e[1]-en)<9&&Math.hypot(e[0]-ex,e[1]-en)<e[2]+2.5))continue;last[s]=i;const fl=hash(x+'d')<.5;KXP.push([x,n,Math.atan2(q.un,q.ux)+(fl?Math.PI:0),w/2-1<2.8?(fl?1:-1)*-sd:0]);cars++}})}
 /* telegraph poles at the back of the footway, wires to the houses round each */
 proto('tpole',(f,hi)=>{const k=hi?10:5,WD=KM('#5f4a38','wood'),GR=KM('#6c7072','galv');f.rod(0,0,-.3,0,0,8.6,.135,WD,k,.10);f.lathe(0,0,[[.10,8.6],[.0,8.68]],GR,k);f.box(0,0,8.2,.62,.62,.03,GR);if(hi){for(let i=0;i<10;i++){const a=i*.628;f.rod(Math.cos(a)*.31,Math.sin(a)*.31,8.2,Math.cos(a)*.31,Math.sin(a)*.31,8.32,.018,KM('#c9c7bd','plastic'),5)}f.box(0,-.17,2.6,.22,.14,.42,KM('#2e3336','plastic'));f.box(0,-.15,1.55,.09,.02,.13,KM('#d8d2b8','paint'));for(let i=0;i<5;i++)for(const s of[-1,1])f.rod(s*.12,0,3+i*.95+(s>0?.45:0),s*.25,0,3+i*.95+(s>0?.45:0),.012,GR,4)}},300,32);
 {const P=[],poles=[];let np=0;for(const S of HOMEST){let last=-99;const s=hash(S[0].l.nm+'p')<.5?1:-1;S.forEach((q,i)=>{if(q.h<3||i-last<8)return;for(const t of[s,-s]){const o=(q.l.w/2+1.8)*t,x=q.x-q.un*o,n=q.n+q.ux*o;if(!free(x,n,.8)||roadD(x,n)<.5||railD(x,n)<5||lineGap(x,n,true)<1.2||openQ(x,n,OPM,e=>Math.hypot(e[0]-x,e[1]-n)<e[2]+.5)||treeG(x,n,2,z=>Math.abs(z[0]-x)<2&&Math.abs(z[1]-n)<2)||itemG(x,n,28,z=>z[0]==='tpole'&&Math.hypot(z[1]-x,z[2]-n)<28))continue;last=i;np++;const y=hT(x,n);stand('tpole',x,n,hash(x)*6,y);PLOB.push([x,n,.18]);
    const start=P.length;for(const u of homeNear(x,n,27)){if(hash('wr'+u.x)<.18)continue;const X=u.x+u.nx*.12,N=u.n+u.nn*.12,Y1=u.h.b.t-.25,Y0=y+8.3;let px=x,py=Y0,pn=n;for(let k=1;k<=5;k++){const e=k/5,cx=lerp(x,X,e),cn=lerp(n,N,e),cy=lerp(Y0,Y1,e)-4*.55*e*(1-e);P.push(px,py,-pn,cx,cy,-cn);px=cx;py=cy;pn=cn}}
    if(P.length>start){let r=0;for(let i=start;i<P.length;i+=3)r=Math.max(r,(P[i]-x)**2+(P[i+1]-y)**2+(P[i+2]+n)**2);
     poles.push({s:new THREE.Sphere(new V3(x,y,-n),Math.sqrt(r)+1),a:start/3,b:P.length/3})}
    break}})}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uNight:U.uNight},vertexShader:'varying float vD;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vD=-p.z;gl_Position=projectionMatrix*p;}',fragmentShader:'uniform float uNight;varying float vD;void main(){gl_FragColor=vec4(vec3(.035,.037,.04)*(1.-.7*uNight),.8*smoothstep(130.,25.,vD));}'}),l=new THREE.LineSegments(g,m);l.userData.x='wire';l.renderOrder=3;scene.add(l);
  /* The wire fades by depth, not distance. Keep a pole's whole fan when its sphere
     meets the view before 130 m. The order of the transparent lines stays the same. */
  const I=new (P.length/3<65536?Uint16Array:Uint32Array)(P.length/3),ix=new THREE.BufferAttribute(I,1).setUsage(THREE.DynamicDrawUsage),range={start:0,count:0};
  g.setIndex(ix);g.setDrawRange(0,0);
  NATF.push(()=>{
   const e=cam.matrixWorldInverse.elements;let n=0,changed=false;
   for(let i=0;i<poles.length;i++){
    const q=poles[i],c=q.s.center;
    if(-(e[2]*c.x+e[6]*c.y+e[10]*c.z+e[14])>130+q.s.radius||!CF.intersectsSphere(q.s))continue;
    if(changed||n>=g.drawRange.count||I[n]!==q.a){for(let k=q.a;k<q.b;k++)I[n++]=k;changed=true}
    else n+=q.b-q.a
   }
   if(changed){range.count=n;ix.updateRanges[0]=range;ix.needsUpdate=true}
   g.setDrawRange(0,n);l.visible=n>0
  });
  console.info('homes',HOMEU.length,'cars',cars,'poles',np,'wires',P.length/30)}}
