/* ---------- how balconies run up a building: staggered from floor to floor, long ones on some storeys, stacks that wrap the corners ----------
   Same bays as the walls in 04, laid out again from the style sheet (sg shift per storey · run [every, at] · cb corner stack). Behind each one that has left
   its column stands a pair of glazed doors, so nobody steps out through brick. */
{const N0=bal.length;bal.length=0;let doors=0;const FRM=['#26282a','#3a3d40','#33302e'].map(K);
 for(const b of D.B){if(b.rf||b.k==='canopy'||LMK.has(b.n))continue;const Z=styleOf(b),H=b.t-b.b;if(!(Z.bal||Z.lg||Z.cb)||H<=12)continue;const o=pts(b.dp||b.p);let x=0,n=0;for(const p of o){x+=p.x/o.length;n+=p.y/o.length}if(!NEARBY(x,n))continue;if(THREE.ShapeUtils.isClockWise(o))o.reverse();const hs=b.h.map(pts);hs.forEach(h=>{if(!THREE.ShapeUtils.isClockWise(h))h.reverse()});
  const pod=b.b-hT(x,n)>3.5,f0=b.f0??b.b,Hf=b.t-f0,gf=pod||H<4.5?0:Math.min(Z.gf,H*.8),fl=Math.floor((Hf-gf-.9)/Z.fh),sd=hash(b.i||b.p[0]),fc=FRM[sd*3|0];
  for(const r of[o,...hs])for(let i=0;i<r.length;i++){const p=r[i],q=r[(i+1)%r.length],L=Math.hypot(q.x-p.x,q.y-p.y),nb=Math.floor(L/Z.bw+.35);if(nb<2||b.hid?.(p,q)||b.ownBalcony?.(p,q))continue;const an=Math.atan2(q.y-p.y,q.x-p.x),W=L/nb,ux=(q.x-p.x)/L,un=(q.y-p.y)/L,cb=r===o&&nb>3&&Z.cb,cw=cb?Z.cb[4]||1:0,y=j=>f0+gf+j*Z.fh,at=u=>[p.x+ux*u,p.y+un*u];
   const put=(u,j,w,B,d)=>{const[X,Nn]=at(u);if(Z.bk&&j<Z.bk[0])B=Z.bk[1];bal.push([X,y(j),Nn,an,w,B[0],B[2],d,B[5]])},door=(u,j,w)=>{const g=BAT(BNEAR(x,n),...at(u),ux,un,y(j)),h=Math.min(2.42,Z.fh-.45);g.face(-w/2,w/2,.035,.10,.10+h,5,fc,fc,{ww:.985,wh:.99,wk:1,seed:hash('bd'+i+'_'+j+'_'+(u*3|0)+sd),n:1,H:9});doors++};
   const j0=pod||Z.j0?0:1;
   if(Z.lg&&Z.lb)for(let k=0;k<nb;k+=Z.lg)for(let j=j0;j<fl;j++)put((k+.5)*W,j,W*.95,Z.lb,.10);
   else if(Z.bal){const s=Z.bal[4]||1,pat=Math.max(1,Z.bal[1]||1),dp=Z.t===1?.55:Z.bal[3]||1.5,sg=Z.sg||0;for(let j=j0;j<fl;j++){const run=Z.run&&j%Z.run[0]===Z.run[1];if(run){for(let k=cw;k<nb-cw;k+=3){const m=Math.min(3,nb-cw-k);put((k+m/2)*W,j,W*m,Z.bal,dp);if(k%pat)door((k+.5)*W,j,Math.min(2.1,W*.72))}continue}
     for(let k=cw;k+s<=nb-cw;k++){if(Z.bf?!Z.bf(L,k,nb,p,q):(k+j*sg)%pat)continue;put((k+s/2)*W,j,W*(s-.08),Z.bal,dp);if(sg&&k%pat)door((k+.5)*W,j,Math.min(2.1,W*.72))}}}
   if(cb){const e=Z.cb[3]||1.5;for(const k of[0,1]){const u=k?L-cw*W/2+e/2:cw*W/2-e/2;for(let j=j0;j<fl;j++){put(u,j,cw*W+e,Z.cb,e);if(Z.t!==2)door(k?L-W*.5:W*.5,j,Math.min(2.2,W*.74))}}}}}
/* balconies that a building brings along: Alameda's recessed columns (02c_o), Landsby and Vista (09c) */for(const b of D.B)if(b.recess)bal.push(...b.recess);
 console.info('balconies',N0,'->',bal.length,'doors',doors)}
