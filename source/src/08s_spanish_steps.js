/* ---------- the Spanish Steps: 58 steps in four flights from Arena Square to the stadium ----------
   Lines and lanes from the mapped stair ways 683093440, 683093441, 684550091 and 963367610 to 963367626; heights from the laser survey: 7.6 m at the foot, 16.5 m at the head */
{const A=[-131,188.2],ux=.806,un=-.592,vx=.592,vn=.806,HW=8.3,FL=[[0,5.5,14],[9.4,14.7,14],[18.3,23.7,15],[27.2,33,15]],Y0=7.62,Y1=rampY(-104)+.02,R_=(Y1-Y0)/58,P=(t,w)=>[A[0]+ux*t+vx*w,A[1]+un*t+vn*w],ST_=[];let y=Y0;for(const[a,b,k]of FL)for(let i=0;i<k;i++){y+=R_;ST_.push([a+(b-a)*i/(k-1),y])}
 const hs=t=>{let h=Y0;for(const s of ST_){if(t<s[0]-1e-3)break;h=s[1]}return h},T1=33.9,cs=['#c9c3b6','#bdb7aa','#c4beb1'].map(K),nose=K('#6d6a64'),side=K('#b9b2a4'),q3=(t,w,h)=>{const p=P(t,w);return[p[0],h,-p[1]]};
 ST_.forEach(([t,h],i)=>{const t2=i<ST_.length-1?ST_[i+1][0]:T1,h0=i?ST_[i-1][1]:Math.min(hT(...P(0,HW)),hT(...P(0,0)),hT(...P(0,-HW)))-.4,c=cs[i%3];DK.quad(q3(t,HW,h0),q3(t,-HW,h0),q3(t,-HW,h),q3(t,HW,h),c);DK.quad(q3(t,HW,h),q3(t,-HW,h),q3(t2,-HW,h),q3(t2,HW,h),c);DK.quad(q3(t+.03,HW,h+.006),q3(t+.03,-HW,h+.006),q3(t+.09,-HW,h+.006),q3(t+.09,HW,h+.006),nose);
  for(const s of[-1,1]){const a=q3(t,s*HW,h),b=q3(t2,s*HW,h),g=hT(...P(t,s*HW))-.4;s>0?DK.quad(b,a,[a[0],g,a[2]],[b[0],g,b[2]],side):DK.quad(a,b,[b[0],g,b[2]],[a[0],g,a[2]],side)}});
 // low stone parapets with a rail at either side, two handrails between the lanes
 const rail=(w,o)=>{for(const[a,b]of FL){const h0=hs(a-.2),h1=hs(b+.1),p=P(a-.3,w),q=P(b+.3,w);for(const h of o)tube(v(p[0],h0+h,p[1]),v(q[0],h1+h,q[1]),.024);for(let k=0;k<=3;k++){const t=k/3,x=lerp(p[0],q[0],t),n=lerp(p[1],q[1],t),h=lerp(h0,h1,t);tube(v(x,h-.05,n),v(x,h+o[0],n),.02)}SOLQ.push([p[0],p[1],q[0],q[1],.07,Math.min(h0,h1)-1,Math.max(h0,h1)+1])}};
 rail(-2.75,[.95,.65]);rail(2.75,[.95,.65]);
 for(const s of[-1,1]){for(let t=0;t<T1-.1;t+=1.1){const t2=Math.min(T1,t+1.1),h=hs(t+.5)+.02,h2=hs(t2+.5)+.02,p=P(t,s*(HW-.06)),q=P(t2,s*(HW-.06));tube(v(p[0],h+1.05,p[1]),v(q[0],h2+1.05,q[1]),.026);tube(v(p[0],h+.55,p[1]),v(q[0],h2+.55,q[1]),.016);tube(v(p[0],h-.03,p[1]),v(p[0],h+1.05,p[1]),.022)}const p=P(0,s*(HW-.05)),q=P(T1,s*(HW-.05));SOLQ.push([p[0],p[1],q[0],q[1],.09,-99,99])}
 flushTint('#8f9493');
 decks.push({o:[P(0,-HW),P(T1,-HW),P(T1,HW),P(0,HW)].map(p=>new THREE.Vector2(...p)),y:(x,n)=>hs((x-A[0])*ux+(n-A[1])*un),s:1})}
