/* ---------- the Spanish Steps: 58 steps in four flights from Arena Square to the stadium ----------
   Lines and lanes from the mapped stair ways 683093440, 683093441, 684550091 and 963367610 to 963367626; heights from the laser survey: 7.6 m at the foot, 16.5 m at the head.
   Photographs of 2016 and 2026: three lanes; between them two strips that climb in lawns behind kerbs, with a planter of raw concrete at the foot and four lamp posts in each; every tread dark with a pale edge in front, landings of small blue-grey slabs; walls of concrete on the outside.
   Their widths measured on a photograph (4.6, 2.1, 4.3, 2.1, 4.6 m, good to .4) and drawn in to the 16.6 m that stand here */
const SPAN={P:0,L:[],G:[]};
{const A=[-131,188.2],ux=.806,un=-.592,vx=.592,vn=.806,HW=8.3,FL=[[0,5.5,14],[9.4,14.7,14],[18.3,23.7,15],[27.2,33,15]],Y0=7.62,Y1=rampY(-104)+.02,R_=(Y1-Y0)/58,P=(t,w)=>[A[0]+ux*t+vx*w,A[1]+un*t+vn*w],ST_=[];let y=Y0;for(const[a,b,k]of FL)for(let i=0;i<k;i++){y+=R_;ST_.push([a+(b-a)*i/(k-1),y])}
 const hs=t=>{let h=Y0;for(const s of ST_){if(t<s[0]-1e-3)break;h=s[1]}return h},T1=33.9,q3=(t,w,h)=>{const p=P(t,w);return[p[0],h,-p[1]]};
 /* The risers carry paint: over the years one picture after another, each cut up over all 58 steps so that it only comes together from one spot 65 feet (20 m) before the foot (wembleypark.com).
    Those pictures belong to their artists. This is a plain one of our own, made the same way: rings of warm colour that close into a rising sun from the right spot, and fall apart as you walk on.
    Worked out where each ring crosses each riser, so the edges are true and it costs a few hundred flat shapes in the mesh that is drawn anyway. */
 const DM=K('#9a948a')/* the surface's own colour, taken out again */,k_=h=>{const q=K(h);return new C(q.r/DM.r,q.g/DM.g,q.b/DM.b)},cs=['#9c978d','#948f85','#98938a'].map(k_),back=k_('#625d58'),land=['#706d66','#67645e'].map(k_),conc=k_('#8d8b84'),side=k_('#86847e'),lawn=k_('#7aa548'),EYE=[-20,Y0+1.62],SUN=-.045,RW=.052,RINGS=['#fff0b8','#fbd45c','#f3b52c','#e58f24','#cf6a2a','#ab4a34','#7d3a45','#573a5c','#3f4270'].map(h=>{const q=K(h);q.lerp(K('#a8a096'),.10);return new C(q.r/DM.r*.86,q.g/DM.g*.86,q.b/DM.b*.86)}),
  PAINT=(t,y0,y1)=>{const D_=t-EYE[0],cut=(y,k)=>{const V=(y-EYE[1])/D_-SUN,r=RW*(k+.62);return r>Math.abs(V)?Math.min(HW,Math.sqrt(r*r-V*V)*D_):0};
   for(let k=0;k<RINGS.length;k++){const last=k===RINGS.length-1,a0=k?cut(y0,k-1):0,a1=k?cut(y1,k-1):0,b0=last?HW:cut(y0,k),b1=last?HW:cut(y1,k);if(b0-a0<.004&&b1-a1<.004)continue;for(const s of[1,-1])s>0?DK.quad(q3(t,b0,y0),q3(t,a0,y0),q3(t,a1,y1),q3(t,b1,y1),RINGS[k]):DK.quad(q3(t,-a0,y0),q3(t,-b0,y0),q3(t,-b1,y1),q3(t,-a1,y1),RINGS[k])}};
 ST_.forEach(([t,h],i)=>{const t2=i<ST_.length-1?ST_[i+1][0]:T1,h0=i?ST_[i-1][1]:Math.min(hT(...P(0,HW)),hT(...P(0,0)),hT(...P(0,-HW)))-.4,c=cs[i%3],flat=(a,b,w0,w1,y,k)=>DK.quad(q3(a,w1,y),q3(a,w0,y),q3(b,w0,y),q3(b,w1,y),k);PAINT(t,h0,h);
  if(t2-t<1){flat(t,t+.045,-HW,HW,h,c);flat(t+.045,t2,-HW,HW,h,back)}else{flat(t,t+.3,-HW,HW,h,c);for(let a=t+.3,j=0;a<t2-.01;a+=.6,j++)flat(a,Math.min(t2,a+.6),-HW,HW,h,land[j&1])}});
/* the strips: on every flight three beds behind kerbs of raw concrete, a small lawn let into each; the lowest carries grasses. The landings between lie open from wall to wall (photograph of March 2016) */
 const M_=2,S_=4,slab=(a,b,w0,w1,y0,y,k)=>{DK.quad(q3(a,w1,y0),q3(a,w0,y0),q3(a,w0,y),q3(a,w1,y),k);DK.quad(q3(b,w0,y0),q3(b,w1,y0),q3(b,w1,y),q3(b,w0,y),k);for(const[w,o]of[[w0,-1],[w1,1]])o<0?DK.quad(q3(a,w,y0),q3(b,w,y0),q3(b,w,y),q3(a,w,y),k):DK.quad(q3(b,w,y0),q3(a,w,y0),q3(a,w,y),q3(b,w,y),k);DK.quad(q3(a,w1,y),q3(a,w0,y),q3(b,w0,y),q3(b,w1,y),k)};
 for(const s of[-1,1]){const w0=s>0?M_:-S_,w1=w0+S_-M_,wm=s*(M_+S_)/2;SPAN.G.push([.4,wm]);
  FL.forEach(([a0,b0],j)=>{const a=a0-(j?.9:.35),n=3,d=(b0+.1-a)/n;let p=hs(a);for(let i=0;i<n;i++){const A_=a+i*d,B_=A_+d,y=j||i?hs(B_-.05)+.05:Y0+.95;slab(A_,B_,w0,w1,p-.7,y,conc);if(j||i)DK.quad(q3(A_+.32,w1-.3,y+.025),q3(A_+.32,w0+.3,y+.025),q3(B_-.26,w0+.3,y+.025),q3(B_-.26,w1-.3,y+.025),lawn);p=y;if(i===1)SPAN.L.push([...P(A_+d/2,wm),y])}
   const p0=P(a+.8,wm),p1=P(b0-.8,wm);SOLQ.push([...p0,...p1,1,-99,99])});
  /* a rail in a half circle round each planter at the foot */
  for(let i=0;i<8;i++){const g=k=>P(-.35-1.1*Math.sin(k*Math.PI/8),wm-1.15*Math.cos(k*Math.PI/8)),p=g(i),q=g(i+1);for(const h of[.95,.6])tube(v(p[0],Y0+h,p[1]),v(q[0],Y0+h,q[1]),.024);if(i%2===0)tube(v(p[0],Y0-.1,p[1]),v(p[0],Y0+.95,p[1]),.024)}}
 SPAN.P=P;
 // handrails of brushed steel: down the middle, along both edges of the middle lane, and in each side lane; walls of concrete outside, with a double rail on top
 const rail=(w,o)=>{for(const[a,b]of FL){const h0=hs(a-.2),h1=hs(b+.1),p=P(a-.3,w),q=P(b+.3,w);for(const h of o)tube(v(p[0],h0+h,p[1]),v(q[0],h1+h,q[1]),.03);for(let k=0;k<=4;k++){const t=k/4,x=lerp(p[0],q[0],t),n=lerp(p[1],q[1],t),h=lerp(h0,h1,t);tube(v(x,h-.05,n),v(x,h+o[0]-.09,n),.03);tube(v(x,h+o[0]-.09,n),v(x,h+o[0],n),.012)}/* the bar rides on thin pins and bends down at both ends */tube(v(p[0],h0+o[0],p[1]),v(p[0],h0+o[0]-.16,p[1]),.03);tube(v(q[0],h1+o[0],q[1]),v(q[0],h1+o[0]-.16,q[1]),.03);SOLQ.push([p[0],p[1],q[0],q[1],.07,Math.min(h0,h1)-1,Math.max(h0,h1)+1])}};
 for(const w of[-6.15,-1.88,0,1.88,6.15])rail(w,[.95]);
 {const W=[[-.4,Y0],[0,Y0]];for(const[a,b]of FL){W.push([a,hs(a-.2)+.1],[b,hs(b+.1)])}W.push([T1,hs(T1)]);
  for(const s of[-1,1]){const i=s*(HW-.02),o=s*(HW+.28);for(let k=1;k<W.length;k++){const[a,h0]=W[k-1],[b,h1]=W[k],Q=(A,B,C_,D_)=>s>0?DK.quad(A,B,C_,D_,side):DK.quad(D_,C_,B,A,side),g=t=>hT(...P(t,o))-.5;if(b-a<.01)continue;
    Q(q3(a,i,h0-1.3),q3(b,i,h1-1.3),q3(b,i,h1+.95),q3(a,i,h0+.95));Q(q3(a,i,h0+.95),q3(b,i,h1+.95),q3(b,o,h1+.95),q3(a,o,h0+.95));Q(q3(b,o,Math.min(g(b),h1)),q3(a,o,Math.min(g(a),h0)),q3(a,o,h0+.95),q3(b,o,h1+.95));
    const p=P(a,s*(HW+.13)),q=P(b,s*(HW+.13));for(const e of[1.08,1.22])tube(v(p[0],h0+e,p[1]),v(q[0],h1+e,q[1]),.02);tube(v(p[0],h0+.9,p[1]),v(p[0],h0+1.22,p[1]),.018)}
   Qe(s);const p=P(-.3,s*(HW+.13)),q=P(T1,s*(HW+.13));SOLQ.push([p[0],p[1],q[0],q[1],.17,-99,99])}
  function Qe(s){const i=s*(HW-.02),o=s*(HW+.28);DK.quad(q3(-.4,Math.max(i,o),Y0-.6),q3(-.4,Math.min(i,o),Y0-.6),q3(-.4,Math.min(i,o),Y0+.95),q3(-.4,Math.max(i,o),Y0+.95),side)}}
 flushTubes(inox,8);
 decks.push({o:[P(0,-HW),P(T1,-HW),P(T1,HW),P(0,HW)].map(p=>new THREE.Vector2(...p)),y:(x,n)=>hs((x-A[0])*ux+(n-A[1])*un),s:1})}
