/* ---------- North End Road where it meets Bridge Road, drawn (outline and heights: NER in 09_a) ----------
   The link was opened in 2021, the signals and the crossings came in 2025. Kerbs rounded into Bridge Road, a pavement on either side with a black railing at its back, stout steel bollards with two yellow bands
   at the steps' corner and slim ones opposite, a yellow box in the half of Bridge Road by the mouth, refuges beside the crossing. What carries the road is not on any picture: plain concrete */
{const N=NER,{uv,xy,y,top,A,HW,FW,U1,XU,S0,sN,sS,sX,ISL,IW,sec,XY,paint,quad,yr,lift}=N,E=BRDG.E,ROAD=K('#3f4043'),PAV=K('#b7babd'),KRB=K('#c3c5c5'),WHT=K('#ffffff'),YEL_=K('#cdb053'),TAC=K('#a1746b'),STP=K('#c9c4ba');
 const V=(p,h)=>[p[0],h,-p[1]],UV=p=>xy(p[0],p[1]),hr=p=>y(...p),hp=p=>top(...p),L2=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]),mix=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)],Q=(a,b,c,d,h,col)=>DK.quad(V(a,h(a)),V(b,h(b)),V(c,h(c)),V(d,h(d)),col);
 const cN=sec(sN),cS=sec(sS),kbN=XY(cN,cN[3]),kbS=XY(cS,cS[3]),edN=XY(cN,cN[7]),edS=XY(cS,cS[7]);
 // kerb and back of the pavement as two lines with the same number of points, seen from the road with the pavement on the left hand (north) or right hand (south)
 const us=[];for(let u=8;u<U1-.5;u+=2)us.push(u);us.push(U1);
 const kN=[kbN,...A[1].arc.map(UV),...us.map(u=>xy(u,HW))],c0=xy(N.ue(FW),FW),bN=kN.map((p,i)=>i<=9?mix(edN,c0,i/9):xy(us[i-10],FW));
 const uS=uv(...S0)[0],kS=[kbS,...A[0].arc.map(UV),...[1.5,3.5,uS,...us].map(u=>xy(u,-HW))],e4=E[4],bS=kS.map((p,i)=>i<=5?mix(edS,e4,i/5):i<=12?mix(e4,S0,(i-5)/7):xy(us[i-13],-FW));
 for(const[K_,B,g]of[[kN,bN,1],[kS,bS,-1]])for(let i=1;i<K_.length;i++){const a=K_[i-1],b=K_[i],f=(A_,B_,C_,D_,h,col)=>g>0?Q(A_,B_,C_,D_,h,col):Q(B_,A_,D_,C_,h,col),in_=(p,q)=>{const l=L2(p,q);return mix(p,q,.15/l)},ka=in_(a,B[i-1]),kb=in_(b,B[i]);
  const w=(p,q)=>DK.quad(V(p,hr(p)-.02),V(q,hr(q)-.02),V(q,y(...q)+.13*N.drop(...q)),V(p,y(...p)+.13*N.drop(...p)),KRB),h=p=>y(...p)+.13*N.drop(...p);g>0?w(a,b):w(b,a);f(a,b,kb,ka,h,KRB);
  const n=Math.max(1,Math.round(Math.max(L2(a,B[i-1]),L2(b,B[i]))/2));for(let k=0;k<n;k++)f(mix(ka,B[i-1],k/n),mix(kb,B[i],k/n),mix(kb,B[i],(k+1)/n),mix(ka,B[i-1],(k+1)/n),h,PAV)}
 // the road: across the mouth from corner to corner, then down
 {const R=[[A[0].arc[0],A[1].arc[0]]];for(let i=1;i<9;i++)R.push([A[0].arc[i],A[1].arc[i]]);for(const[a,b]of[[1.5,5.6],[3.5,6.2],[5.5,6.9]])R.push([[a,-HW],[b,HW]]);for(const u of us)R.push([[u,-HW],[u,HW]]);R[0]=[uv(...kbS),uv(...kbN)];
  for(let i=1;i<R.length;i++){const m=Math.max(4,Math.round(Math.abs(R[i][1][1]-R[i][0][1])/2.4));for(let k=0;k<m;k++){const P=(r,t)=>UV(mix(r[0],r[1],t));Q(P(R[i-1],k/m),P(R[i],k/m),P(R[i],(k+1)/m),P(R[i-1],(k+1)/m),hr,ROAD)}}}
 /* paint in the road's own measure: along u0 to u1, across v0 to v1 */
 const pt=(u0,u1,v0,v1,col,h=.018)=>{const n=Math.max(1,Math.ceil((u1-u0)/1.5));for(let k=0;k<n;k++){const a=lerp(u0,u1,k/n),b=lerp(u0,u1,(k+1)/n);Q(xy(a,v0),xy(b,v0),xy(b,v1),xy(a,v1),p=>(h>.05?top(...p)-.13:hr(p))+h,col)}},
  strip=(P,o,w,col)=>{/* a line o metres off a kerb */const n=P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],l=L2(a,b);return[(b[1]-a[1])/l,-(b[0]-a[0])/l]});for(let i=1;i<P.length;i++){const f=(j,q)=>[P[j][0]+n[j][0]*q,P[j][1]+n[j][1]*q],q=[f(i-1,o),f(i,o),f(i,o+w),f(i-1,o+w)];o>0?Q(q[3],q[2],q[1],q[0],p=>hr(p)+.018,col):Q(q[1],q[0],q[3],q[2],p=>hr(p)+.018,col)}};
 for(const o of[.26,.44]){strip(kN,o,.08,YEL_);strip(kS,-o-.08,.08,YEL_)}
 for(let u=XU+6;u<U1-2;u+=6)pt(u,u+2,-.05,.05,WHT);
 // crossing of the mouth: two rows of studs, stop line for those who come up, red paving at the dropped kerbs
 for(const e of[-1.5,1.5])for(let v=-HW+.25;v<HW-.1;v+=.5)pt(XU+e-.05,XU+e+.05,v,v+.1,WHT);pt(XU+3.1,XU+3.4,-HW+.1,-.12,WHT);
 for(const g of[-1,1])g>0?pt(XU-1.4,XU+1.4,HW+.16,HW+1.5,TAC,.146):pt(XU-1.4,XU+1.4,-HW-1.5,-HW-.16,TAC,.146);
 // crossing of Bridge Road: studs, stop line, paving on both sides, and the refuges
 {const c=sec(sX);for(const e of[-1.4,1.4])for(let o=-c[2]+.3;o<c[3]-.1;o+=.5)paint(sX+e-.05,sX+e+.05,o,o+.1,WHT);paint(sX-3.4,sX-3.1,q=>-q[2]+.1,-IW-.1,WHT);paint(sX-1.4,sX+1.4,q=>q[3]+.16,q=>q[3]+2.9,TAC,.146);paint(sX-1.4,sX+1.4,q=>-q[2]-1.4,q=>-q[2]-.16,TAC,.146);paint(sN+2.2,sN+2.5,.12,q=>q[3]-.1,WHT);
  for(const[s,h]of ISL){const n=12,P=[];for(let i=0;i<n;i++){const a=i/n*2*Math.PI,k=.62,x=Math.cos(a),z=Math.sin(a);P.push(XY(sec(s+Math.sign(x)*(h-IW)+x*IW),-z*IW))}const m=XY(sec(s),0),t=p=>yr(p)+.12;for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n];DK.tri(V(m,t(m)),V(a,t(a)),V(b,t(b)),PAV);DK.quad(V(a,yr(a)-.02),V(b,yr(b)-.02),V(b,t(b)),V(a,t(a)),KRB)}
   // white line round the nose towards the traffic
   const g=s<sX?-1:1;if(g<0)for(const q of[-1,1])paint(s-h-5,s-h-.2,o=>q*.02-.04,o=>q*.02+.04,WHT)}
  // box: outline and a net of diagonals, clipped to the half of the road by the mouth
  const b0=sX+1.9,b1=sN+.6,w=.09,PX=(s,o)=>XY(sec(s),o),os=c[3]-.35,line=(p,q)=>{const L=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.ceil(L/2);for(let k=0;k<n;k++){const a=[lerp(p[0],q[0],k/n),lerp(p[1],q[1],k/n)],b=[lerp(p[0],q[0],(k+1)/n),lerp(p[1],q[1],(k+1)/n)],X=-(q[1]-p[1])/L*w,Y=(q[0]-p[0])/L*w;quad(PX(a[0]+X,a[1]+Y),PX(b[0]+X,b[1]+Y),PX(b[0]-X,b[1]-Y),PX(a[0]-X,a[1]-Y),z=>yr(z)+.02,YEL_)}},o0=.3;
  for(const[p,q]of[[[b0,o0],[b1,o0]],[[b0,os],[b1,os]],[[b0,o0],[b0,os]],[[b1,o0],[b1,os]]])line(p,q);
  const H=os-o0,W_=b1-b0;for(let t=-H+2;t<W_;t+=2)for(const f of[1,-1]){const s0=Math.max(0,t),s1=Math.min(W_,t+H);if(s1-s0<.3)continue;const o=s=>f>0?o0+(s-t):os-(s-t);line([b0+s0,o(s0)],[b0+s1,o(s1)])}}
 /* black railings: posts, a rail above and below, upright bars; the bike and the walkers stop at them */
 const rail=(a,b,ha,hb,H=1.1,every=1)=>{const L=L2(a,b),m=Math.max(1,Math.round(L/.13));for(const z of[.12,H])tube(v(a[0],ha+z,a[1]),v(b[0],hb+z,b[1]),z===H?.03:.018);for(let k=1;k<m;k++){const t=k/m,p=mix(a,b,t),h=lerp(ha,hb,t);tube(v(p[0],h+.12,p[1]),v(p[0],h+H,p[1]),.008)}tube(v(a[0],ha-.05,a[1]),v(a[0],ha+H+.05,a[1]),.035);SOLQ.push([a[0],a[1],b[0],b[1],.07,Math.min(ha,hb)-.5,Math.max(ha,hb)+1.2])};
 for(const[a,b,d]of N.walls){if(d<.45)continue;const X=(b[1]-a[1])/L2(a,b),N_=-(b[0]-a[0])/L2(a,b),p=[a[0]-X*.12,a[1]-N_*.12],q=[b[0]-X*.12,b[1]-N_*.12];rail(p,q,top(...a)+.1,top(...b)+.1,1);SOLQ.push([p[0],p[1],q[0],q[1],.16,-99,Math.min(top(...a),top(...b))-.45])}
 // the raised path from the corner: five steps, then level as the survey has it. Its plain rail becomes a barred one
 {const r=D.ribs.find(r=>r.st);if(r){const q=r.r,h0=q[5]+.16,n0=q[4],n1=q[7],w=r.w/2;for(let k=0;k<5;k++){const a=k/5,b=(k+1)/5,x0=lerp(q[3],q[6],a),x1=lerp(q[3],q[6],b),na=lerp(n0,n1,a),nb=lerp(n0,n1,b),t=h0-.16*k-(k?.0:0)+.004,u=t-.16;DK.quad([x1-w,t,-nb],[x1+w,t,-nb],[x0+w,t,-na],[x0-w,t,-na],STP);DK.quad([x1-w,t+.004,-nb],[x1+w,t+.004,-nb],[x1+w,t+.004,-nb-.055],[x1-w,t+.004,-nb-.055],WHT);DK.quad([x1-w,u-.02,-nb],[x1+w,u-.02,-nb],[x1+w,t,-nb],[x1-w,t,-nb],STP);for(const g of[-1,1])DK.tri(...(g>0?[[x0+w,t,-na],[x1+w,u,-nb],[x1+w,t,-nb]]:[[x0-w,t,-na],[x1-w,t,-nb],[x1-w,u,-nb]]),STP)}
   for(let i=3;i<q.length&&q[i+1]>700;i+=3)for(const g of[-1,1]){const p=[q[i-3]+g*w,q[i-2]],e=[q[i]+g*w,q[i+1]],h=(j,z)=>q[j+2]+.16+z,L=L2(p,e),m=Math.round(L/.14);if(L<.5)continue;tube(v(p[0],h(i-3,.12),p[1]),v(e[0],h(i,.12),e[1]),.018);for(let k=1;k<m;k++){const t=k/m,c=mix(p,e,t),z=lerp(h(i-3,0),h(i,0),t);tube(v(c[0],z+.12,c[1]),v(c[0],z+1.05,c[1]),.008)}}
   // the hand rail of the steps, steel, down the middle
   flushTint('#17191b');for(const g of[-1,1]){const p=[q[3]+g*(w-.22),n0+.25],e=[q[6]+g*(w-.22),n1-.3];tube(v(p[0],h0+.95,p[1]),v(e[0],h0+.17,e[1]),.022);tube(v(p[0],h0,p[1]),v(p[0],h0+.95,p[1]),.02);tube(v(e[0],h0-.8,e[1]),v(e[0],h0+.17,e[1]),.02)}flushTint('#8d8478')}}
 /* bollards: brushed steel, two yellow bands; stout along the steps' corner, slim ones opposite */
 const cyl=(p,h0,h1,r,col,n,cap)=>{for(let i=0;i<n;i++){const a=i/n*2*Math.PI,b=(i+1)/n*2*Math.PI,f=(t,h)=>[p[0]+Math.cos(t)*r,h,-p[1]-Math.sin(t)*r];RSTL.quad(f(a,h0),f(b,h0),f(b,h1),f(a,h1),col);if(cap)RSTL.tri([p[0],h1,-p[1]],f(a,h1),f(b,h1),col)}},SST=K('#b4b7b8'),BND_=K('#e0a81c'),
  bol=(p,r,H)=>{const h=hp(p),n=r>.1?14:8;cyl(p,h-.05,h+H,r,SST,n,1);for(const z of[H-.13,H-.25])cyl(p,h+z,h+z+.06,r+.003,BND_,n);PLOB.push([p[0],p[1],r+.03])},along=(P,o,s0,step,n,g)=>{/* n of them, o behind the kerb, from s0 on */let s=0,k=0;for(let i=1;i<P.length&&k<n;i++){const L=L2(P[i-1],P[i]);while(k<n&&s0+k*step<=s+L){const t=(s0+k*step-s)/L,p=mix(P[i-1],P[i],t),X=(P[i][1]-P[i-1][1])/L*g,Y=-(P[i][0]-P[i-1][0])/L*g;k++;const e=[p[0]+X*o,p[1]+Y*o];if(N.drop(...e)>.9)OUT.push(e)}s+=L}},OUT=[];
 along(kS,.55,.9,1.75,6,1);for(const p of OUT.splice(0))bol(p,.14,1);along(kN,.45,1.2,1.5,5,-1);for(const p of OUT.splice(0))bol(p,.055,1);
 // keep-left posts on the refuges
 const kl=[sec(ISL[0][0]-ISL[0][1]+.55),sec(ISL[1][0]+ISL[1][1]-.5)].map(c=>[c[0],c[1]]);
 for(const p of kl){const h=yr(p)+.12;cyl(p,h,h+1,.085,K('#1b1d1f'),10,1);PLOB.push([p[0],p[1],.1])}
 // signals: [x, n, way the lamps look, 0 with Bridge Road or 1 with North End Road]; where the queues stop
 const D_=c=>[c[4],c[5]],dirB=D_(sec(sX)),aB=Math.atan2(dirB[1],dirB[0]),aN=Math.atan2(-.541,.841),b=(s,o)=>{const c=sec(s);return XY(c,typeof o==='function'?o(c):o)},at_=(p,a,k)=>{PLOB.push([p[0],p[1],.09]);return[...p,a,k]};
 N.sig=[at_(b(sN+2.7,c=>c[3]+.5),aB,0),at_(b(ISL[1][0]-.7,0),aB,0),at_(b(sX-3.2,c=>-c[2]-.5),aB+Math.PI,0),at_(b(ISL[0][0]+ISL[0][1]-.6,0),aB+Math.PI,0),at_(xy(XU+2.9,-HW-.5),aN,1),at_(xy(XU-2.1,HW+.5),aN,1)];
 {const p=b(sN-2.4,2.9),q=b(sX+1.4,-2.9),r=xy(XU-1.2,-1.9);N.stop=[{x:p[0],n:p[1],ax:0,d:[-dirB[0],-dirB[1]]},{x:q[0],n:q[1],ax:0,d:dirB},{x:r[0],n:r[1],ax:0,p:1,d:[-.841,.541]}]}
 decks.push({o:N.o,y:N.top})}
