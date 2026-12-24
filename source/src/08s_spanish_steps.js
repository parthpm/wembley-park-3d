/* ---------- the Spanish Steps: 58 steps in four flights from Arena Square to the stadium ----------
   Lines, flights and heights fitted to the laser survey (1 m cells, within .06 m on average): 14, 14, 14 and 16 steps with landings at 9.9, 12.2 and 14.4 m, 7.6 m at the foot and 17.0 m at the head; 15.7 m wide with its walls.
   Photographs of 2016 and 2026: three lanes, between them two strips of lawn in raw concrete with four lamp posts in each; every tread dark with a pale edge in front, landings of small blue-grey slabs; walls of concrete on the outside.
   Widths from the laser: 3.7 m in the middle, strips of 1.85 m, 3.9 m at the sides, the same proportions as on a photograph */
const SPAN={P:0,L:[],G:[]};
{const A=[-131.04,188.14],ux=.8009,un=-.5988,vx=.5988,vn=.8009,HW=7.58,FL=[[1.476,6.593,14],[10.468,15.592,14],[19.505,24.555,14],[28.5,34.28,16]],Y0=7.62,Y1=rampY(-103.33,167.42),R_=(Y1-Y0)/58,P=(t,w)=>[A[0]+ux*t+vx*w,A[1]+un*t+vn*w],ST_=[];let y=Y0;for(const[a,b,k]of FL)for(let i=0;i<k;i++){y+=R_;ST_.push([a+(b-a)*i/(k-1),y])}
 const hs=t=>{let h=Y0;for(const s of ST_){if(t<s[0]-1e-3)break;h=s[1]}return h},T1=34.62,
 /* the ramp falls across the head of the stair, by half a metre from wall to wall: the last flight takes that up little by little (the laser shows the same) */
 TL=(rampY(...P(T1,HW))-rampY(...P(T1,-HW)))/2/HW,tl=(t,w)=>TL*w*clamp((t-28)/6.28,0,1)**2,q3=(t,w,h)=>{const p=P(t,w);return[p[0],h+tl(t,w),-p[1]]};
 /* The risers carry paint: over the years one picture after another, each cut up over all 58 steps so that it only comes together from one spot 65 feet (20 m) before the foot (wembleypark.com).
    Those pictures belong to their artists. This is a plain one of our own, made the same way: rings of warm colour that close into a rising sun from the right spot, and fall apart as you walk on.
    Worked out where each ring crosses each riser, so the edges are true and it costs a few hundred flat shapes in the mesh that is drawn anyway. */
 const DM=K('#9a948a')/* the surface's own colour, taken out again */,k_=h=>{const q=K(h);return new C(q.r/DM.r,q.g/DM.g,q.b/DM.b)},cs=['#9c978d','#948f85','#98938a'].map(k_),back=k_('#5f6066'),land=[SETT_,SETT_],conc=k_('#8d8b84'),side=k_('#86847e'),lawn=k_('#7aa548'),EYE=[-20,Y0+1.62],SUN=-.045,RW=.052,RINGS=['#fff0b8','#fbd45c','#f3b52c','#e58f24','#cf6a2a','#ab4a34','#7d3a45','#573a5c','#3f4270'].map(h=>{const q=K(h);q.lerp(K('#a8a096'),.10);return new C(q.r/DM.r*.86,q.g/DM.g*.86,q.b/DM.b*.86)}),
  PAINT=(t,y0,y1)=>{const D_=t-EYE[0],cut=(y,k)=>{const V=(y-EYE[1])/D_-SUN,r=RW*(k+.62);return r>Math.abs(V)?Math.min(HW,Math.sqrt(r*r-V*V)*D_):0};
   for(let k=0;k<RINGS.length;k++){const last=k===RINGS.length-1,a0=k?cut(y0,k-1):0,a1=k?cut(y1,k-1):0,b0=last?HW:cut(y0,k),b1=last?HW:cut(y1,k);if(b0-a0<.004&&b1-a1<.004)continue;for(const s of[1,-1])s>0?DK.quad(q3(t,b0,y0),q3(t,a0,y0),q3(t,a1,y1),q3(t,b1,y1),RINGS[k]):DK.quad(q3(t,-a0,y0),q3(t,-b0,y0),q3(t,-b1,y1),q3(t,-a1,y1),RINGS[k])}};
 ST_.forEach(([t,h],i)=>{const t2=i<ST_.length-1?ST_[i+1][0]:T1,h0=i?ST_[i-1][1]:Y0-.5,c=cs[i%3],flat=(a,b,w0,w1,y,k)=>DK.quad(q3(a,w1,y),q3(a,w0,y),q3(b,w0,y),q3(b,w1,y),k);PAINT(t,h0,h);
  if(t2-t<1){flat(t,t+.1,-HW,HW,h,c);flat(t+.1,t2,-HW,HW,h,back)}else{flat(t,t+.3,-HW,HW,h,c);for(let a=t+.3,j=0;a<t2-.01;a+=.6,j++)flat(a,Math.min(t2,a+.6),-HW,HW,h,land[j&1])}});
/* the strips: on every flight one long bed between walls of raw concrete, its lawn .45 m over the steps and climbing with them. Below it ends in a box, above it runs .4 m out on to the landing, and there the rails of its two sides meet in a half circle
   (heights from the laser, the rest from a photograph of March 2016, taken from the second landing) */
 const M_=1.86,S_=3.7,rise=(j,t)=>{const[a,b,k]=FL[j],l=hs(a-.2);return Math.min(l+((t-a)/(b-a)*(k-1)+.5)*R_,l+(k-.5)*R_)};
 /* the map's two walls beside the stair are these same parapets */for(const i of[963608751,963608752]){const k=PLW.findIndex(w=>w.i===i);if(k>=0)PLW.splice(k,1)}PLK_.delete('wall');
 SPAN.P=P;SPAN.Y=t=>rise(0,t)+.48;
 const post=(t,w,y,h)=>{const p=P(t,w),e=tl(t,w);y+=e;h+=e;tube(v(p[0],y-.05,p[1]),v(p[0],h-.15,p[1]),.03);tube(v(p[0],h-.15,p[1]),v(p[0],h,p[1]),.012)},bar=(L,r=.026)=>{for(let i=1;i<L.length;i++){const[p,q]=[L[i-1],L[i]].map(([t,w,h])=>[...P(t,w),h+tl(t,w)]);tube(v(p[0],p[2],p[1]),v(q[0],q[2],q[1]),r)}},
  /* a handrail: a hook at its lower end; above it bends down into its last post, or goes on into the half circle */
  rail=(w,j,loop)=>{const[a,b]=FL[j],a_=a-.15,b_=loop?b:b+.2,l=hs(a-.2),u=hs(b+.1),h=t=>lerp(l+.98,u+.97,(t-a_)/(b_-a_)),L=[];for(let i=4;i>=0;i--){const q=i*Math.PI/8;L.push([a_-.05-.07*Math.sin(q),w,h(a_)-.07+.07*Math.cos(q)])}
   if(loop)L.push([b_,w,h(b_)]);else for(let i=0;i<5;i++){const q=i*Math.PI/8;L.push([b_-.13+.13*Math.sin(q),w,h(b_)-.13+.13*Math.cos(q)])}bar(L);
   for(let k=0;k<6;k++){const t=lerp(a_,b_,k/5);post(t,w,hs(t),h(t)-(k>4&&!loop?.12:0))}const p=P(a_-.1,w),q=P(b_,w);SOLQ.push([...p,...q,.07,l-1,u+1])};
 for(const s of[-1,1]){const w0=s>0?M_:-S_,w1=w0+S_-M_,wm=(w0+w1)/2;SPAN.G.push([FL[0][0]+1,wm]);
  FL.forEach(([a0,b],j)=>{const a=a0+.2,e=b+.4,ya=rise(j,a)+.455,yb=rise(j,b)+.455,l=hs(a0-.2)-.3,u=hs(b+.1),k=.2,Q=(...q)=>DK.quad(...q);
   Q(q3(a,w1,l),q3(a,w0,l),q3(a,w0,ya),q3(a,w1,ya),conc);Q(q3(e,w0,u-.3),q3(e,w1,u-.3),q3(e,w1,yb),q3(e,w0,yb),conc);
   for(const[p,y0,q,y1]of[[a,ya,b,yb],[b,yb,e,yb]]){Q(q3(p,w0,y0-1),q3(q,w0,y1-1),q3(q,w0,y1),q3(p,w0,y0),conc);Q(q3(q,w1,y1-1),q3(p,w1,y0-1),q3(p,w1,y0),q3(q,w1,y1),conc);Q(q3(p,w1,y0),q3(p,w0,y0),q3(q,w0,y1),q3(q,w1,y1),conc)}
   const g=a+k,yg=rise(j,g)+.48;for(const[p,y0,q,y1]of[[g,yg,b,yb+.025],[b,yb+.025,e-k,yb+.025]])Q(q3(p,w1-k,y0),q3(p,w0+k,y0),q3(q,w0+k,y1),q3(q,w1-k,y1),lawn);
   SPAN.L.push([...P((a+b)/2,wm),(ya+yb)/2+tl((a+b)/2,wm)]);SOLQ.push([...P(a+.92,wm),...P(e-.92,wm),.92,-99,99]);
   for(const w of[w0-.03,w1+.03])rail(w,j,true);const c=i=>{const q=i*Math.PI/10;return[b+1.15*Math.sin(q),wm+(S_-M_+.06)/2*Math.cos(q),u+.97]};bar(Array.from({length:11},(_,i)=>c(i)));for(const i of[2.7,7.3]){const q=c(i);post(q[0],q[1],u,q[2])}for(const[i,k]of[[0,2.7],[2.7,7.3],[7.3,10]]){const p=c(i),q=c(k);SOLQ.push([...P(p[0],p[1]),...P(q[0],q[1]),.07,u-1,u+1])}})}
 for(let j=0;j<4;j++)for(const w of[-5.6,0,5.6])rail(w,j);
 // walls of concrete outside, with a double rail on top
 {const W=[[.5,Y0]];for(const[a,b]of FL){W.push([a,hs(a-.2)+.1],[b,hs(b+.1)])}W.push([T1,hs(T1)]);
  for(const s of[-1,1]){const i=s*(HW-.02),o=s*(HW+.28);for(let k=1;k<W.length;k++){const[a,h0]=W[k-1],[b,h1]=W[k],Q=(A,B,C_,D_)=>s>0?DK.quad(A,B,C_,D_,side):DK.quad(D_,C_,B,A,side),g=t=>hT(...P(t,o))-.5;if(b-a<.01)continue;
    Q(q3(a,i,h0-1.3),q3(b,i,h1-1.3),q3(b,i,h1+.95),q3(a,i,h0+.95));Q(q3(a,i,h0+.95),q3(b,i,h1+.95),q3(b,o,h1+.95),q3(a,o,h0+.95));Q(q3(b,o,Math.min(g(b),h1)),q3(a,o,Math.min(g(a),h0)),q3(a,o,h0+.95),q3(b,o,h1+.95));
    const p=P(a,s*(HW+.13)),q=P(b,s*(HW+.13)),c=h0+tl(a,s*HW),d=h1+tl(b,s*HW);for(const e of[1.08,1.22])tube(v(p[0],c+e,p[1]),v(q[0],d+e,q[1]),.02);tube(v(p[0],c+.9,p[1]),v(p[0],c+1.22,p[1]),.018)}
   Qe(s);const p=P(.6,s*(HW+.13)),q=P(T1,s*(HW+.13));SOLQ.push([p[0],p[1],q[0],q[1],.17,-99,99])}
  function Qe(s){const i=s*(HW-.02),o=s*(HW+.28);DK.quad(q3(.5,Math.max(i,o),Y0-.6),q3(.5,Math.min(i,o),Y0-.6),q3(.5,Math.min(i,o),Y0+.95),q3(.5,Math.max(i,o),Y0+.95),side)}}
 flushTubes(steel,8);
 /* it reaches a stride on to the ramp, which lies level with it there: the edge of a deck holds back whoever stands half a metre lower close behind it, and that would be the last steps */decks.push({o:[P(1.4,-HW),P(T1+.85,-HW),P(T1+.85,HW),P(1.4,HW)].map(p=>new THREE.Vector2(...p)),y:(x,n)=>{const X=x-A[0],N=n-A[1],t=X*ux+N*un;return hs(t)+tl(t,X*vx+N*vn)},s:1})}
