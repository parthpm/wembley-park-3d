/* ---------- relief you can see from a saddle: floor bands, a string course over the ground floor, brick piers between its windows ---------- */
{let nb_=0,np_=0;for(const b of D.B){if(b.rf||b.k==='canopy'||LMK.has(b.n)||b.s||WS.WORKS[b.i])continue;const Z=styleOf(b),f0=b.f0??b.b,H=b.t-f0;if(H<9||[2,3,5,6].includes(Z.t)||Z.nd)continue;const o=pts(b.p);if(!NEARBY(o[0].x,o[0].y))continue;if(THREE.ShapeUtils.isClockWise(o))o.reverse();
  const pod=b.b-hT(o[0].x,o[0].y)>3.5,gf=pod?0:H<Z.gf+Z.fh+1?Math.min(H-.9,8.2):Math.min(Z.gf,H*.8),fl=Math.floor((H-gf-.9)/Z.fh),wc=K(Z.c),sc=wc.clone().lerp(K('#b9b4aa'),.35);let cx=0,cn=0;for(const p of o){cx+=p.x/o.length;cn+=p.y/o.length}
  for(let i=0;i<o.length;i++){const p=o[i],q=o[(i+1)%o.length],L=Math.hypot(q.x-p.x,q.y-p.y);if(L<3)continue;const ux=(q.x-p.x)/L,un=(q.y-p.y)/L,g=BAT(BNEAR(cx,cn),p.x,p.y,ux,un,f0),open=free(p.x+ux*L/2+un*.8,p.y+un*L/2-ux*.8,.1);
   if(Z.bd&&H>12){const[c,ev,d,h]=Z.bd,col=K(c),G=BAT(F,p.x,p.y,ux,un,f0);for(let j=0;j<=fl;j+=ev){const y=gf+j*Z.fh;if(y<.5)continue;G.box(-d,L+d,0,d,y-h*.5,y+h*.5,col,1);nb_++}}
   if(pod||gf<3||!open)continue;if(!Z.bd)g.box(-.13,L+.13,0,.13,gf-.16,gf+.14,sc,1);
   const n=Math.floor(L/Z.bw+.35),W=L/Math.max(1,n);if(n<2||Z.fin&&Z.fin[2]>.35||shopNear(p.x,p.y,q.x,q.y))continue;const x0=Z.x===0;
   for(let k=0;k<=n;k++){const u=clamp(k*W,.24,L-.24),X=g.X(u,.5),N=g.N(u,.5);if(DOORS.some(d=>Math.hypot(d[0]-X,d[1]-N)<3.9)||DSTORE.some(d=>Math.hypot(d[0]-X,d[1]-N)<1.7)||bldTop(X,N)>-90)continue;const bt=hT(X,N)-f0-.4;if(x0)g.brk(u-.24,u+.24,0,.15,bt,gf-.16,wc);else g.box(u-.2,u+.2,0,.14,bt,gf-.16,wc);np_++}}}
 console.info('balconies relief',nb_,'bands',np_,'piers')}
