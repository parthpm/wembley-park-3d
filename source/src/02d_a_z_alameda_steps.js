/* ---------- the low steps along the foot of Alameda (p141, p142) ----------
   Five risers from the open square up to the terrace of the shops, from the end of the long flight in Arena Square round to the corner on Engineers Way. The survey grid only had a slope of 1.2 m there.
   ALS.at(x,n): [how far along the edge, how far behind it (terrace) or before it (square, minus)]. The edge only ever turns left, so the largest of the distances to its three lines is the right one. */
const ALS=(()=>{const E=[[-116.6,252.6],[-92,256],[-79.5,264.5],[-75.5,275]],HI=[5.66,6.1,6.1,6.1],LO=[5.12,5.2,5.32,5.32],N=5,RUN=2.1,DEEP=6.5,sg=[];let S=0;for(let i=0;i<3;i++){const[a,b]=[E[i],E[i+1]],L=Math.hypot(b[0]-a[0],b[1]-a[1]);sg.push({a,L,S,ux:(b[0]-a[0])/L,un:(b[1]-a[1])/L});S+=L}
 // corner points at distance v from the edge, mitred
 const Q=(i,v)=>{const p=sg[Math.max(0,i-1)],q=sg[Math.min(2,i)],mx=p.un+q.un,mn=-(p.ux+q.ux),k=2/(mx*mx+mn*mn);return[E[i][0]+mx*k*v,E[i][1]+mn*k*v]};
 const h=(A,s)=>{let i=0;while(i<2&&s>sg[i+1].S)i++;return lerp(A[i],A[i+1],clamp((s-sg[i].S)/sg[i].L,0,1))},at=(x,n)=>{let v=-1e9,s=0;sg.forEach((g,i)=>{const dx=x-g.a[0],dn=n-g.a[1],w=dx*g.un-dn*g.ux;if(w>v){v=w;s=g.S+(dx*g.ux+dn*g.un)}});return[s,v]};
 const o={E,HI,LO,N,RUN,DEEP,S,sg,Q,at,top:s=>h(HI,s),lo:s=>h(LO,s)};
 for(let j=0;j<TR.nz;j++)for(let i=0;i<TR.nx;i++){const x=TR.x0+i*TR.s,n=TR.n0-j*TR.s;if(x<-124||x>-66||n<240||n>290)continue;const[s,v]=at(x,n);if(s<-3||s>S+4||v<-10||v>11||ASQ.uv(x,n)[0]<ASQ.L-1)continue;const q=j*TR.nx+i,y=th[q]/100,e=clamp(Math.min(s+3,S+4-s)/3,0,1);
  /* the ground stays down under the steps and the first metres of the terrace, which are laid over it */th[q]=Math.round(100*(v<4.6?lerp(y,o.lo(s)-.03,e*clamp((v+10)/7,0,1)):lerp(y,o.top(s),e*clamp((11-v)/3,0,1))))}
 const base=yardH;yardH=(x,n)=>{if(x>-119&&x<-68&&n>243&&n<277){const[s,v]=at(x,n);if(s>=0&&s<=S&&v>-RUN&&v<DEEP&&!(ASQ.uv(x,n)[0]<=ASQ.L&&ASQ.uv(x,n)[1]<6)){const t=o.top(s);return v>=0?t:lerp(o.lo(s),t,Math.ceil((v+RUN)/RUN*N)/N)}}return base?base(x,n):undefined};
 return o})();
