/* ---------- Alameda's steps drawn: grey stone risers with a pale edge, the first metres of the terrace, thin steel handrails ---------- */
/* wound so that every face looks outwards: the shadow is looked up a little way along the normal, and a normal pointing into the stone makes it shade itself in ripples */
{const DQ=(a,b,c,d,k)=>DK.quad(d,c,b,a,k),o=ALS,cs=['#b0b2b5','#a9abae','#b7b9bc'].map(K),side=K('#8b8c8e'),nose=K('#dcdbd8'),P3=(i,f,v,y)=>{const a=o.Q(i,v),b=o.Q(i+1,v);return[lerp(a[0],b[0],f),y,-lerp(a[1],b[1],f)]},r=o.RUN/o.N;
 o.sg.forEach((g,i)=>{const m=Math.ceil(g.L/5);for(let k=0;k<m;k++){const f0=k/m,f1=(k+1)/m,T0=o.top(g.S+f0*g.L),T1=o.top(g.S+f1*g.L),B0=o.lo(g.S+f0*g.L),B1=o.lo(g.S+f1*g.L),h=(q,e)=>e?lerp(B1,T1,q/o.N):lerp(B0,T0,q/o.N);
  for(let q=1;q<=o.N;q++){const v0=-o.RUN+(q-1)*r,v1=v0+r,d=q===1?.5:0;DQ(P3(i,f0,v0,h(q-1,0)-d),P3(i,f1,v0,h(q-1,1)-d),P3(i,f1,v0,h(q,1)),P3(i,f0,v0,h(q,0)),side);DQ(P3(i,f0,v0,h(q,0)),P3(i,f1,v0,h(q,1)),P3(i,f1,v1,h(q,1)),P3(i,f0,v1,h(q,0)),cs[(k+q)%3]);DQ(P3(i,f0,v0+.01,h(q,0)+.004),P3(i,f1,v0+.01,h(q,1)+.004),P3(i,f1,v0+.06,h(q,1)+.004),P3(i,f0,v0+.06,h(q,0)+.004),nose)}
  DQ(P3(i,f0,0,T0+.012),P3(i,f1,0,T1+.012),P3(i,f1,o.DEEP,T1+.012),P3(i,f0,o.DEEP,T0+.012),cs[k%3])}});
 // closed at the corner on Engineers Way
 {const T_=o.top(o.S),B=o.lo(o.S);for(let q=1;q<=o.N;q++){const v0=-o.RUN+(q-1)*r;DQ(P3(2,1,v0,B-1.6),P3(2,1,v0+r,B-1.6),P3(2,1,v0+r,lerp(B,T_,q/o.N)),P3(2,1,v0,lerp(B,T_,q/o.N)),side)}DQ(P3(2,1,0,B-1.6),P3(2,1,o.DEEP,B-1.6),P3(2,1,o.DEEP,T_+.012),P3(2,1,0,T_+.012),side)}
 const rail=(p,q,m)=>{for(const h of[.95,.55])tube(v(p[0],p[1]+h,-p[2]),v(q[0],q[1]+h,-q[2]),.02);for(let k=0;k<=m;k++){const f=k/m;tube(v(lerp(p[0],q[0],f),lerp(p[1],q[1],f)-.1,-lerp(p[2],q[2],f)),v(lerp(p[0],q[0],f),lerp(p[1],q[1],f)+.95,-lerp(p[2],q[2],f)),.02)}SOLQ.push([p[0],-p[2],q[0],-q[2],.06])};
 // up the steps every nine metres or so, and along the edge of the terrace before the restaurant on the corner
 o.sg.forEach((g,i)=>{const m=Math.max(1,Math.round(g.L/9));for(let k=0;k<m;k++){const f=(k+.5)/m,s=g.S+f*g.L;rail(P3(i,f,-o.RUN-.2,o.lo(s)),P3(i,f,.35,o.top(s)),2)}});
 rail(P3(2,.12,.55,6.1),P3(2,.42,.55,6.1),2);rail(P3(2,.58,.55,6.1),P3(2,.96,.55,6.1),3);flushTint('#a3a8aa')}
