/* ---------- the flight between the two levels of Arena Square: broad stone risers with a pale nosing, handrails, and a paved landing on top ---------- */
/* wound so that every face looks outwards: the shadow is looked up a little way along the normal, and a normal pointing into the stone makes it shade itself in ripples */
{const DQ=(a,b,c,d,k)=>DK.quad(d,c,b,a,k),o=ASQ,L=o.L,cs=['#b3b5b8','#acaeb1','#babcbf'].map(K)/* grey like the paving round it */,nose=K('#77736b'),side=K('#a3a4a5'),q3=(t,v,h)=>{const p=o.P(t,v);return[p[0],h,-p[1]]},M_=Math.ceil(L/4),run=o.run/o.N;
 for(let m=0;m<M_;m++){const t0=L*m/M_,t1=L*(m+1)/M_;for(let k=1;k<=o.N;k++){const v0=-o.run+(k-1)*run,v1=v0+run,h=t=>o.lo+(o.top(t)-o.lo)*k/o.N,g=t=>o.lo+(o.top(t)-o.lo)*(k-1)/o.N-(k===1?.4:0),c=cs[(k+m)%3];
   DQ(q3(t0,v0,g(t0)),q3(t1,v0,g(t1)),q3(t1,v0,h(t1)),q3(t0,v0,h(t0)),side);DQ(q3(t0,v0,h(t0)),q3(t1,v0,h(t1)),q3(t1,v1,h(t1)),q3(t0,v1,h(t0)),c);DQ(q3(t0,v0+.02,h(t0)+.005),q3(t1,v0+.02,h(t1)+.005),q3(t1,v0+.07,h(t1)+.005),q3(t0,v0+.07,h(t0)+.005),nose)}
  for(let k=0;k<3;k++)DQ(q3(t0,k*2,o.top(t0)+.012),q3(t1,k*2,o.top(t1)+.012),q3(t1,k*2+2,o.top(t1)+.012),q3(t0,k*2+2,o.top(t0)+.012),cs[(k+m)%3])}
 // closed ends
 for(const[t,s]of[[0,-1],[L,1]])for(let k=1;k<=o.N;k++){const v0=-o.run+(k-1)*run,h=o.lo+(o.top(t)-o.lo)*k/o.N,a=q3(t,v0,o.lo-.5),b=q3(t,v0+run,o.lo-.5),c=q3(t,v0+run,h),d=q3(t,v0,h);s>0?DQ(a,b,c,d,side):DQ(b,a,d,c,side)}
 for(const t of[.3,L*.25,L*.5,L*.75,L-.3]){const p=o.P(t,-o.run-.25),q=o.P(t,.45),h0=o.lo,h1=o.top(t);for(const h of[.95,.65])tube(v(p[0],h0+h,p[1]),v(q[0],h1+h,q[1]),.024);for(let k=0;k<=3;k++){const f=k/3;tube(v(lerp(p[0],q[0],f),lerp(h0,h1,f)-.05,lerp(p[1],q[1],f)),v(lerp(p[0],q[0],f),lerp(h0,h1,f)+.95,lerp(p[1],q[1],f)),.021)}SOLQ.push([p[0],p[1],q[0],q[1],.07])}
 flushTint('#8f9493')}
