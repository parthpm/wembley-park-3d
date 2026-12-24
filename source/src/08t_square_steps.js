/* ---------- the stair between the two levels of Arena Square (ASQ, 02d_a_ground_true.js): stone risers with a dark nosing, five landings, the small steps between them and at their back, three short flights along the arena, handrails ---------- */
/* wound so that every face looks outwards: the shadow is looked up a little way along the normal, and a normal pointing into the stone makes it shade itself in ripples */
{const DQ=(a,b,c,d,k)=>DK.quad(d,c,b,a,k),o=ASQ,{TD,DEP,y}=o,cs=['#b3b5b8','#acaeb1','#babcbf'].map(K)/* grey like the paving round it */,nose=K('#77736b'),side=K('#a3a4a5'),q3=(s,q,h)=>{const p=o.P(s,q);return[p[0],h,-p[1]]},E_=q=>68.06-1.001*q/* where the low steps before Alameda begin */,UP=.012;
 /* one step: face, tread, nosing; [s0,s1] at the front and at the back */
 const step=(a0,b0,a1,b1,q0,q1,h0,h,c)=>{DQ(q3(a0,q0,h0),q3(b0,q0,h0),q3(b0,q0,h),q3(a0,q0,h),side);DQ(q3(a0,q0,h),q3(b0,q0,h),q3(b1,q1,h),q3(a1,q1,h),c);DQ(q3(a0,q0+.02,h+.005),q3(b0,q0+.02,h+.005),q3(b0,q0+.07,h+.005),q3(a0,q0+.07,h+.005),nose)};
 let j=0;o.ST.forEach(([a,b,k],i)=>{const last=i===o.ST.length-1,end=q=>last?E_(q):b,M_=Math.max(1,Math.round((Math.min(b,66)-a)/4.2)),small=b-a<1;
  for(let m=0;m<M_;m++,j++){const S=(f,q)=>lerp(a,end(q),f/M_);for(let r=1;r<=k;r++){const q0=(r-1)*TD,q1=r*TD;step(S(m,q0),S(m+1,q0),S(m,q1),S(m+1,q1),q0,q1,r>1?y(r-1):o.low(a)-.2,y(r)+(r===k?UP:0),cs[(r+j)%3])}
   // the back of the landing: up to the paving behind it in one step or in two
   for(let z=0;z<3&&!last;z++){const s0=lerp(S(m,DEP),S(m+1,DEP),z/3),s1=lerp(S(m,DEP),S(m+1,DEP),(z+1)/3),p0=o.up(s0,DEP),p1=o.up(s1,DEP),L=y(k),t=(q,h0,h1,l0,l1)=>DQ(q3(s0,q,l0),q3(s1,q,l1),q3(s1,q,h1),q3(s0,q,h0),side);
    if(o.back((s0+s1)/2,k)){const m0=(L+p0)/2,m1=(L+p1)/2,q=DEP-TD;t(q,m0,m1,L-.02,L-.02);DQ(q3(s0,q,m0),q3(s1,q,m1),q3(s1,DEP,m1),q3(s0,DEP,m0),cs[(z+j)%3]);t(DEP,p0,p1,m0,m1)}
    else if(p0+p1<2*L)DQ(q3(s1,DEP,Math.min(p1,L)),q3(s0,DEP,Math.min(p0,L)),q3(s0,DEP,L),q3(s1,DEP,L),side);else t(DEP,Math.max(p0,L),Math.max(p1,L),L-.02,L-.02)}}
  // down to the next stretch: one step's height all along the landing; a stretch between two landings is a step itself, stone all over
  if(!last){const q=(k-1)*TD;DQ(q3(b,q,y(k-1)),q3(b,DEP,y(k-1)),q3(b,DEP,y(k)+UP),q3(b,q,y(k)+UP),side)}
  else for(let r=1;r<=3;r++){const q=(r-1)*TD,e=r<3?r*TD:4.03;DQ(q3(E_(q),q,o.low(66)-.2),q3(E_(e),e,o.low(66)-.2),q3(E_(e),e,y(r)+(r>2?UP:0)),q3(E_(q),q,y(r)+(r>2?UP:0)),side)}
  if(small)DQ(q3(a,k*TD,y(k)+UP),q3(b,k*TD,y(k)+UP),q3(b,DEP,y(k)+UP),q3(a,DEP,y(k)+UP),cs[i%3])});
 // the three short flights along the arena: slabs from its wall into the stair
 {const X=(h,n)=>{let r=1;while(y(r)<h-.001&&r<15)r++;return Math.min(-149,o.O[0]+((r-1)*TD+.2+(n-o.O[1])*.6033)/.7975)},w=o.XE;let h0=5.0;o.FL.forEach(([f,k],i)=>{for(let r=1;r<=k;r++){const n1=f-(r-1)*o.TF,n0=r<k?n1-o.TF:i<2?o.FL[i+1][0]:o.NB-.02,h=o.fly(n1-.01),c=cs[(r+i)%3],a=[w,h,-n1],b=[X(h,n1),h,-n1];
   DQ([w,h0,-n1],[b[0],h0,-n1],b,a,side);DQ(a,b,[X(h,n0),h,-n0],[w,h,-n0],c);DQ([w,h+.005,-n1+.02],[b[0],h+.005,-n1+.02],[b[0],h+.005,-n1+.07],[w,h+.005,-n1+.07],nose);h0=h}})}
 for(const s of[2.1,17.6,33.4,49.3,64.6]){const k=o.ST.find(r=>s<r[1])[2],p=o.P(s,-.25),q=o.P(s,(k-1)*TD+.45),h0=o.low(s),h1=y(k),N=k>4?3:1;for(const h of[.95,.65])tube(v(p[0],h0+h,p[1]),v(q[0],h1+h,q[1]),.024);for(let i=0;i<=N;i++){const f=i/N;tube(v(lerp(p[0],q[0],f),lerp(h0,h1,f)-.05,lerp(p[1],q[1],f)),v(lerp(p[0],q[0],f),lerp(h0,h1,f)+.95,lerp(p[1],q[1],f)),.021)}SOLQ.push([p[0],p[1],q[0],q[1],.07])}
 flushTint('#8f9493')}
