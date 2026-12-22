/* ---------- retaining walls round the stadium yard: solid ledge on top, sheer face below ---------- */
{const W=new Soup(),cc=K('#a39c90'),cp=K('#c4bdb0');for(const run of YARD)for(let i=1;i<run.length;i++){const a=run[i-1],b=run[i];
  const f=(p,h)=>[p[0],h,-p[1]],A=[a.x,a.n],B=[b.x,b.n],A2=[a.x2,a.n2],B2=[b.x2,b.n2];
  W.quad(f(A,a.lo-1),f(B,b.lo-1),f(B,b.hi+.28),f(A,a.hi+.28),cc);
  // coping
  const s=.62/Math.hypot(a.x2-a.x,a.n2-a.n),q=(p,p2,t)=>[p[0]+(p2[0]-p[0])*t,p[1]+(p2[1]-p[1])*t],Ai=q(A,A2,-s*.2),Bi=q(B,B2,-s*.2),Ao=q(A,A2,s),Bo=q(B,B2,s);W.quad(f(Ai,a.hi+.36),f(Bi,b.hi+.36),f(Bo,b.hi+.36),f(Ao,a.hi+.36),cp);W.quad(f(Ai,a.hi+.24),f(Bi,b.hi+.24),f(Bi,b.hi+.36),f(Ai,a.hi+.36),cp);W.quad(f(Bo,b.hi+.06),f(Ao,a.hi+.06),f(Ao,a.hi+.36),f(Bo,b.hi+.36),cp);
  // railing on the coping
  const m=q(A,A2,s*.4),m2=q(B,B2,s*.4),l=Math.hypot(m2[0]-m[0],m2[1]-m[1]),k=Math.max(1,Math.round(l/1.6));for(const h of[.62,1.05])tube(v(m[0],a.hi+.36+h,m[1]),v(m2[0],b.hi+.36+h,m2[1]),.022);for(let j=0;j<k;j++){const t=j/k;tube(v(lerp(m[0],m2[0],t),lerp(a.hi,b.hi,t)+.34,lerp(m[1],m2[1],t)),v(lerp(m[0],m2[0],t),lerp(a.hi,b.hi,t)+1.41,lerp(m[1],m2[1],t)),.024)}
  SOLQ.push([m[0],m[1],m2[0],m2[1],.3,-99,Math.max(a.hi,b.hi)+1.6])}
 flushTubes(M(0x4a4f51,.5,.6),6);scene.add(W.mesh(mPave(0xffffff,'vec3(.33,.315,.29)')))}
