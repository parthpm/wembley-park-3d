/* ---------- road bridges ---------- */
const ribs=[];
const BQ=[[-58,713],[-44,719],[-32.3,722.5],[-23.2,731],[-15.1,738.3],[-5,747],[4,760],[9,770],[16,783],[22,795],[9,801],[-3,786],[-9,779],[-19.4,769.9],[-25,765],[-32.1,758.6],[-40.6,751.1],[-59,736],[-70,724]].map(p=>new THREE.Vector2(...p));
const bridgeY=(x,n)=>7.5+.066*((x+17.4)*.73+(n-755.4)*.69);
for(const r of D.ribs){{let a=0;for(let i=0;i<r.r.length;i+=3)a+=inPoly(BQ,r.r[i],r.r[i+1]);if(a>r.r.length/3*.6)continue}if(r.nm===''&&r.c==='pedestrian')continue;const q=r.r;if(q.length<6)continue;const w=r.w+(r.c==='primary'?4.4:0),L=[],Rr=[];const foot=r.c==='footway';
 for(let i=0;i<q.length;i+=3){const a=Math.max(0,i-3),b=Math.min(q.length-3,i+3),dx=q[b]-q[a],dn=q[b+1]-q[a+1],l=Math.hypot(dx,dn)||1;L.push([q[i]-dn/l*w/2,q[i+2]+(foot?.16:.06),q[i+1]+dx/l*w/2]);Rr.push([q[i]+dn/l*w/2,q[i+2]+(foot?.16:.06),q[i+1]-dx/l*w/2])}
 const col=foot?K('#c9c4ba'):K('#3f4043');ribs.push({q,w});
 for(let i=1;i<L.length;i++){const f=(p,d=0)=>[p[0],p[1]-d,-p[2]];DK.quad(f(Rr[i-1]),f(Rr[i]),f(L[i]),f(L[i-1]),col);for(const[P,s]of[[L,1],[Rr,-1]]){const a=P[i-1],b=P[i];const sr=r.solid||foot&&a[2]>670&&a[2]<750&&Math.abs(a[0]+20)<30,ga=sr?a[1]-hT(a[0],a[2])+.4:1.1,gb=sr?b[1]-hT(b[0],b[2])+.4:1.1;if(sr||a[1]-hT(a[0],a[2])>1.6)s>0?DK.quad(f(a),f(b),f(b,gb),f(a,ga),K('#bdb8ad')):DK.quad(f(b),f(a),f(a,ga),f(b,gb),K('#bdb8ad'));if(sr){tube(v(a[0],a[1]+1.05,a[2]),v(b[0],b[1]+1.05,b[2]),.045);tube(v(a[0],a[1],a[2]),v(a[0],a[1]+1.05,a[2]),.03)}
   if(!foot&&a[1]-hT(a[0],a[2])>1.6){tube(v(a[0],a[1]+1.1,a[2]),v(b[0],b[1]+1.1,b[2]),.05);tube(v(a[0],a[1]+.15,a[2]),v(b[0],b[1]+.15,b[2]),.04);const l=Math.hypot(b[0]-a[0],b[2]-a[2]);for(let k=0;k<l;k+=.45){const t=k/l;tube(v(lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)),v(lerp(a[0],b[0],t),lerp(a[1],b[1],t)+1.1,lerp(a[2],b[2],t)),.018)}}}}}
flushTubes(M(0x1c1e20,.5,.4),4);
{ // Bobby Moore Bridge: deck edges read off the 1 m laser grid, turquoise fascia, LED-lined underpass
 const y=bridgeY,tq=K('#4fb7b3'),cc=K('#c4beb2'),fas=new Soup();DK.poly(BQ,[],y,K('#4a4b4e'));DK.poly(BQ,[],(x,n)=>y(x,n)-1.4,K('#6d6b66'),false);decks.push({o:BQ,y});
 const CL=[[-64,719],[-52,727],[-37,739],[-17,755],[1,778],[13,798]],N=CL.map((p,i)=>{const a=CL[Math.max(0,i-1)],b=CL[Math.min(CL.length-1,i+1)],dx=b[0]-a[0],dn=b[1]-a[1],L=Math.hypot(dx,dn);return[-dn/L,dx/L]});
 const strip=(o0,o1,h,col)=>{for(let i=1;i<CL.length;i++){const P=(k,o)=>{const x=CL[k][0]+N[k][0]*o,n=CL[k][1]+N[k][1]*o;return[x,y(x,n)+h,-n]};DK.quad(P(i-1,o0),P(i,o0),P(i,o1),P(i-1,o1),col)}};
 strip(6,10.2,.13,K('#c9c3b8'));strip(-10.2,-6,.13,K('#c9c3b8'));strip(5.85,6,.14,K('#e2ddd2'));strip(-6,-5.85,.14,K('#e2ddd2'));strip(-.07,.07,.02,K('#ffffff'));strip(5.3,5.42,.02,K('#d0ad3a'));strip(-5.42,-5.3,.02,K('#d0ad3a'));
 for(let i=0;i<BQ.length;i++){const a=BQ[i],b=BQ[(i+1)%BQ.length];if(i===18||i===9||i===17&&0)continue;const pa=y(a.x,a.y),pb=y(b.x,b.y),open=(i>=2&&i<=3)||(i>=13&&i<=15),f=(p,yy)=>[p.x,yy,-p.y],ga=hT(a.x,a.y)-1,gb=hT(b.x,b.y)-1;if(!open&&pa-ga<1.8&&pb-gb<1.8)continue;
  if(open)fas.quad(f(a,pa-1.45),f(b,pb-1.45),f(b,pb-.7),f(a,pa-.7),tq);else fas.quad(f(a,ga),f(b,gb),f(b,pb-.7),f(a,pa-.7),K('#a39d91'));fas.quad(f(a,pa-.7),f(b,pb-.7),f(b,pb+.5),f(a,pa+.5),cc);
  tube(v(a.x,pa+1.45,a.y),v(b.x,pb+1.45,b.y),.05);const L=Math.hypot(b.x-a.x,b.y-a.y);for(let k=0;k<L;k+=.45){const t=k/L,x=lerp(a.x,b.x,t),n=lerp(a.y,b.y,t),h=lerp(pa,pb,t);tube(v(x,h+.45,n),v(x,h+1.45,n),.018)}}
 for(const[a,b,s]of[[[-32.3,722.5],[-40.6,751.1],1],[[-15.1,738.3],[-19.4,769.9],-1]]){const g0=hT(...a)-.5,g1=hT(...b)-.5;fas.quad([a[0],g0,-a[1]],[b[0],g1,-b[1]],[b[0],y(...b)-1.4,-b[1]],[a[0],y(...a)-1.4,-a[1]],K('#8d877c'));const L=Math.hypot(b[0]-a[0],b[1]-a[1]),m=new THREE.Mesh(new THREE.PlaneGeometry(L*.95,2.6),new THREE.MeshBasicMaterial({map:tFacade.clone(),side:2}));m.material.map.repeat.set(.8,1);m.position.set((a[0]+b[0])/2+s*.2,(g0+g1)/2+2.3,-(a[1]+b[1])/2);m.rotation.y=Math.atan2(b[1]-a[1],b[0]-a[0])+(s<0?Math.PI:0);tunnelLED.push(m);scene.add(m)}
 scene.add(fas.mesh(M(0xffffff,.8,0,{vertexColors:true,side:2})));flushTubes(M(0x202224,.5,.4),4)}

