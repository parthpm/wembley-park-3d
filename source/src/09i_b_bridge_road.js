/* ---------- Bridge Road over the railway, drawn: road, kerbs, pavements, parapets, guard rails, the signal crossing (outline and heights in 09_a) ----------
   After openly licensed photographs of 2012 to 2024 (Wikimedia Commons 6505234, 8229868, 8229931, 8229967, 5332675): dark asphalt right through, pavement up to the station front,
   a brown brick parapet with a dark coping on the other side, black guard rails at the kerbs, zigzags at the crossing. */
{const{C,E,W,RE,y,at,edge}=BRDG,ROAD=K('#3f4043'),PAV=K('#b7babd'),KRB=K('#c3c5c5'),WHT=K('#ffffff'),YEL_=K('#d0ad3a'),TAC=K('#a1746b'),BRN=K('#43352e'),RED_=K('#6d4234'),COP=K('#38342f'),GIR=K('#4b4f50'),CON_=K('#8a857b');
 // the cross section at s metres along: [x, n, kerb west, kerb east, direction, edge west, edge east]
 const sec=s=>{let i=1;while(i<C.length-1&&C[i].s<s)i++;const a=C[i-1],b=C[i],t=clamp((s-a.s)/(b.s-a.s),0,1),c=[0,1,2,3,4,5].map(k=>lerp(a[k],b[k],t)),l=Math.hypot(c[4],c[5]);c[4]/=l;c[5]/=l;c[6]=edge(W,c,-1)??10.2;c[7]=edge(E,c,1)??10.2;return c},
  XY=(c,o)=>[c[0]+c[5]*o,c[1]-c[4]*o],V=(p,h)=>[p[0],h,-p[1]],SX=at(17.3,803.1)[0],END=C.at(-1).s,
  S=[...C.map(c=>c.s),...[...E,...W].map(p=>at(...p)[0]),...[-2.4,-1.95,-1.5,1.5,1.95,2.4].flatMap(d=>[SX+d,NER.sX+d]),NER.sS,NER.sN].sort((a,b)=>a-b).filter((s,i,A)=>!i||s-A[i-1]>.12),Q=S.map(sec);
 const lift=(p)=>y(...p)+.13*BRDG.drop(...p)*NER.drop(...p),quad=(a,b,c,d,h,col)=>DK.quad(V(a,h(a)),V(b,h(b)),V(c,h(c)),V(d,h(d)),col),yr=p=>y(...p);
 for(let i=1;i<Q.length;i++){const a=Q[i-1],b=Q[i];
  for(let k=0;k<4;k++){const o=(c,k)=>lerp(-c[2],c[3],k/4);quad(XY(a,o(a,k)),XY(a,o(a,k+1)),XY(b,o(b,k+1)),XY(b,o(b,k)),yr,ROAD)}
  for(const g of[-1,1]){const kb=c=>g*(g>0?c[3]:c[2]),fr=c=>g*(g>0?c[7]:c[6]),P=(c,t)=>XY(c,kb(c)+g*t*(Math.abs(fr(c))-Math.abs(kb(c)))),q=(A,B,D_,F,h,col)=>g>0?quad(A,B,D_,F,h,col):quad(B,A,F,D_,h,col),open=g>0&&S[i]>NER.sS+.05&&S[i]<NER.sN+.05;
   if(open)continue;/* North End Road's mouth: 09i_c */
   const ka=P(a,0),kb_=P(b,0),k1=XY(a,kb(a)+g*.15),k2=XY(b,kb(b)+g*.15);DK.quad(V(ka,yr(ka)-.02),V(kb_,yr(kb_)-.02),V(kb_,lift(kb_)),V(ka,lift(ka)),KRB);q(ka,k1,k2,kb_,lift,KRB);
   const n=Math.max(1,Math.round((Math.abs(fr(a))-Math.abs(kb(a)))/3)),T=(c,k)=>XY(c,kb(c)+g*lerp(.15,Math.abs(fr(c))-Math.abs(kb(c)),k/n));for(let k=0;k<n;k++)q(T(a,k),T(a,k+1),T(b,k+1),T(b,k),lift,PAV)}
  // the underside
  const u=(c,o)=>{const p=XY(c,o);return V(p,yr(p)-1.4)};if(S[i]<at(37,836)[0])RINT.quad(u(a,-a[6]),u(b,-b[6]),u(b,b[7]),u(a,a[7]),K('#8f8b83'))}
 /* paint: s metres along, o metres east of the centre line */
 const paint=(s0,s1,o0,o1,col,h=.018)=>{const n=Math.max(1,Math.ceil((s1-s0)/1.2));for(let k=0;k<n;k++){const a=sec(lerp(s0,s1,k/n)),b=sec(lerp(s0,s1,(k+1)/n)),f=typeof o0==='function'?o0:()=>o0,g=typeof o1==='function'?o1:()=>o1;quad(XY(a,f(a)),XY(a,g(a)),XY(b,g(b)),XY(b,f(b)),p=>(h>.05?lift(p)-.13:yr(p))+h,col)}};
 const Z0=3.9,ZL=8*2.05;
 for(let s=2;s<END-4;s+=6)if(Math.abs(s+1-SX)>Z0+ZL+1.5&&(s>NER.sN+3||s<NER.sX-9))paint(s,s+2,-.06,.06,WHT);
 for(const g of[-1,1]){const lim=g>0?s=>s>NER.sS&&s<NER.sN:()=>false;for(let s=1;s<END-3;s+=2.4)if(!lim(s)&&!lim(s+2.4)&&(s+2.4<SX-Z0-ZL-.6||s>SX+Z0+ZL+.6))paint(s,s+2.4,g>0?c=>c[3]-.36:c=>-c[2]+.26,g>0?c=>c[3]-.26:c=>-c[2]+.36,YEL_)}
 // the crossing: studs, stop lines on the left-hand side of each approach, zigzags at both kerbs and down the middle, red tactile paving at the dropped kerbs
 for(const g of[-1,1]){const c=sec(SX+g*1.6);for(let o=-c[2]+.3;o<c[3]-.1;o+=.5)paint(SX+g*1.6-.05,SX+g*1.6+.05,o,o+.1,WHT);g<0?paint(SX-3.45,SX-3.15,c=>-c[2]+.1,-.12,WHT):paint(SX+3.15,SX+3.45,.12,c=>c[3]-.1,WHT);
  for(const f of[c=>-c[2]+.55,()=>0,c=>c[3]-.55])for(let k=0;k<8;k++){/* a long slanting stroke, then a short kick back */const s0=SX+g*(Z0+k*2.05),s1=s0+g*1.72,s2=s0+g*2.05,a=sec(s0),b=sec(s1),c2=sec(s2),L=(P,R,w)=>{const dx=R[0]-P[0],dn=R[1]-P[1],l=Math.hypot(dx,dn),X=-dn/l*w,N_=dx/l*w;quad([P[0]-X,P[1]-N_],[R[0]-X,R[1]-N_],[R[0]+X,R[1]+N_],[P[0]+X,P[1]+N_],p=>yr(p)+.018,WHT)};L(XY(a,f(a)-.2*g),XY(b,f(b)+.2*g),.05);if(k<7)L(XY(b,f(b)+.2*g),XY(c2,f(c2)-.2*g),.05)}
  paint(SX-1.5,SX+1.5,g>0?c=>c[3]+.16:c=>-c[2]-1.36,g>0?c=>c[3]+1.36:c=>-c[2]-.16,TAC,.145)}
 /* brick walls. A stretch a to b with the drop on its right hand; h above the pavement, th thick */
 const wall=(a,b,h,th,col,girder)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/5));for(let k=0;k<n;k++){const p=[lerp(a[0],b[0],k/n),lerp(a[1],b[1],k/n)],q=[lerp(a[0],b[0],(k+1)/n),lerp(a[1],b[1],(k+1)/n)],ux=(b[0]-a[0])/L,un=(b[1]-a[1])/L,X=un,N_=-ux,F=BNEAR(p[0],p[1]),l=L/n,P=(e,o,z)=>[e[0]+X*o,y(...e)+z,e[1]+N_*o],
   side=(o,s,z0,z1,c,ty)=>{const A=s>0?p:q,B=s>0?q:p;F.part([P(A,o,z0),P(B,o,z0),P(B,o,z1),P(A,o,z1)],[X*s,0,N_*s],ty,c,c,l,z1-z0,{x:0,seed:.3,H:99})};
   side(0,1,girder?-.2:-.3,h,col,0);side(-th,-1,.02,h,col,0);side(.05,1,h,h+.11,COP,9);side(-th-.05,-1,h,h+.11,COP,9);F.part([P(p,.05,h+.11),P(q,.05,h+.11),P(q,-th-.05,h+.11),P(p,-th-.05,h+.11)],[0,1,0],9,COP,COP,l,th+.1);
   if(girder){const f=(e,o,z)=>{const r=P(e,o,z);return[r[0],r[1],-r[2]]};RSTL.quad(f(p,.07,-1.4),f(q,.07,-1.4),f(q,.07,-.2),f(p,.07,-.2),GIR);RSTL.quad(f(p,.07,-.2),f(q,.07,-.2),f(q,0,-.2),f(p,0,-.2),GIR);RSTL.quad(f(q,.07,-1.4),f(p,.07,-1.4),f(p,-.35,-1.4),f(q,-.35,-1.4),GIR)}
   SOLQ.push([p[0]-X*th/2,p[1]-N_*th/2,q[0]-X*th/2,q[1]-N_*th/2,th/2+.03,Math.min(y(...p),y(...q))-1.2,Math.max(y(...p),y(...q))+h+.1])}
  for(const[e,s]of[[a,-1],[b,1]]){const ux=(b[0]-a[0])/L,un=(b[1]-a[1])/L,X=un,N_=-ux,F=BNEAR(...e),P=(o,z)=>[e[0]+X*o,y(...e)+z,e[1]+N_*o];const A=s>0?0:-th,B=s>0?-th:0;F.part([P(A,-.2),P(B,-.2),P(B,h+.11),P(A,h+.11)],[ux*s,0,un*s],0,col,col,th,h+.3,{x:0,seed:.3,H:99})}};
 for(let i=RE;i<E.length-2;i++)wall(E[i],E[i+1],1.62,.36,BRN,1);
 for(let i=5;i<7;i++)wall(W[i+1],W[i],1.12,.36,RED_);
 for(let i=8;i<W.length-2;i++)wall(W[i+1],W[i],1.42,.36,RED_,1);
 // the station front stops the bike where its wall stands
 {const a=W[7],b=W[8];SOLQ.push([a[0],a[1],b[0],b[1],.12,8.6,12.6])}
 /* what carries it, plain because no photograph shows it: a wall at each bank, and between the tracks a pier running back under the road */
 {const lo=(p,h)=>V(p,hT(...p)-.6),pier=(A,B,t)=>{const L=Math.hypot(B[0]-A[0],B[1]-A[1]),X=(B[1]-A[1])/L*t/2,N_=-(B[0]-A[0])/L*t/2,h=p=>V(p,yr(p)-1.38);for(const g of[1,-1]){const a=[A[0]+X*g,A[1]+N_*g],b=[B[0]+X*g,B[1]+N_*g];RINT.quad(lo(a),lo(b),h(b),h(a),CON_)}const a=[A[0]+X,A[1]+N_],b=[A[0]-X,A[1]-N_];RINT.quad(lo(a),lo(b),h(b),h(a),CON_)};
  pier([10.9,778],[-9,782.4],.8);
  let run=null;const R_=[];for(let i=RE;i<E.length-3;i++){const a=E[i],b=E[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let t=0;t<L;t+=.25){const p=[lerp(a[0],b[0],t/L),lerp(a[1],b[1],t/L)],ok=p[1]>780&&p[1]<835&&railD(...p)>2.5;if(ok){run=run||[];run.push(p)}else if(run){R_.push(run);run=null}}}
  for(const r of R_){if(r.length<4)continue;const p=r[r.length>>1];let b=null,bd=1e9;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const g of railG.get((Math.floor(p[0]/16)+i)*16384+Math.floor(p[1]/16)+j)||[]){const d=Math.hypot(g[0]-p[0],g[1]-p[1]);if(d<bd){bd=d;b=g}}if(!b)continue;let dx=b[0]-b[2],dn=b[1]-b[3];const l=Math.hypot(dx,dn);dx/=l;dn/=l;if(dx>0){dx=-dx;dn=-dn}
   let m=0;for(;m<19;m+=.5)if(railD(p[0]+dx*m,p[1]+dn*m)<1.95)break;if(m>3)pier([p[0]+dx*.2,p[1]+dn*.2],[p[0]+dx*m,p[1]+dn*m],Math.min(.8,r.length*.25-.3))}
  // the banks rise again on the shops' side: the brick goes down to the ground there
  for(let i=E.length-4;i<E.length-2;i++)rWall(RINT,...E[i],...E[i+1],(x,n)=>y(x,n)-1.3,(x,n)=>hT(x,n)-.5,CON_,GIR,.2)}
 /* guard rails at the kerbs, open at the crossing: round posts with a cap, two rails, thin bars */
 for(const[g,n0,n1]of[[1,773,812],[-1,787,834]]){const s0=g>0?NER.sN+3.2:at(7,787)[0],s1=at(...(g>0?[21.3,812]:[31.1,834]))[0];for(const[a,b]of[[s0,SX-2.7],[SX+2.7,s1]]){const n=Math.round((b-a)/2);let p=null;for(let i=0;i<=n;i++){const c=sec(lerp(a,b,i/n)),e=XY(c,g*((g>0?c[3]:c[2])+.32)),h=lift(e);tube(v(e[0],h-.05,e[1]),v(e[0],h+1.13,e[1]),.048);tube(v(e[0],h+1.13,e[1]),v(e[0],h+1.19,e[1]),.068);
   if(p){const L=Math.hypot(e[0]-p[0],e[1]-p[1]),m=Math.round(L/.125);for(const z of[.14,1.02])tube(v(p[0],p[2]+z,p[1]),v(e[0],h+z,e[1]),.022);for(let k=1;k<m;k++){const t=k/m,X=lerp(p[0],e[0],t),N_=lerp(p[1],e[1],t),H_=lerp(p[2],h,t);tube(v(X,H_+.14,N_),v(X,H_+1.02,N_),.008)}SOLQ.push([p[0],p[1],e[0],e[1],.05,Math.min(p[2],h)-.4,Math.max(p[2],h)+1.1])}p=[e[0],e[1],h]}}}
 Object.assign(NER,{sec,XY,paint,quad,yr,lift});flushTint('#17191b')}
