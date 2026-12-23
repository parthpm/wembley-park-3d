/* ---------- roads run even ----------
   The laser survey is a picture from the air of whatever stood there that day: a van at the kerb or a queue at the lights comes out as a hump in the tarmac, a trench as a pit.
   A road cannot bend that sharply. So a ball of 160 m radius is rolled under the line of every carriageway and then over it: what the ball cannot reach is not road.
   The even line goes back into the ground, with the slope the road really has from side to side, and fades out into the verge. */
{const S_=TR.s,R2=320,ST=2,NW=15,SW=new Float32Array(TR.nx*TR.nz),SY=new Float32Array(TR.nx*TR.nz),
 up=D.ribs.map(r=>{let a=1e9,b=-1e9,c=1e9,e=-1e9;for(let i=0;i<r.r.length;i+=3){a=Math.min(a,r.r[i]);b=Math.max(b,r.r[i]);c=Math.min(c,r.r[i+1]);e=Math.max(e,r.r[i+1])}return[r,a-12,b+12,c-12,e+12]}),dk=D.decks.map(d=>pts(d.p)),
 // where the road is not on the ground: bridges and their ramps, decks, the railway's cutting, the yard and the way under Royal Route, whose heights are set by hand
 off=(x,n)=>{if(yardH(x,n)!==undefined||x>-330&&x<-215&&Math.abs(n)<22||railD0(x,n))return true;for(const[r,a,b,c,e]of up){if(x<a||x>b||n<c||n>e)continue;const p=r.r;for(let i=3;i<p.length;i+=3){const dx=p[i]-p[i-3],dn=p[i+1]-p[i-2],t=clamp(((x-p[i-3])*dx+(n-p[i-2])*dn)/(dx*dx+dn*dn||1),0,1);if(Math.hypot(x-p[i-3]-dx*t,n-p[i-2]-dn*t)<r.w/2+6)return true}}return dk.some(o=>Math.abs(o[0].x-x)<260&&Math.abs(o[0].y-n)<260&&inPoly(o,x,n))},
 RG=new Set(),railD0=(x,n)=>RG.has(Math.floor(x/8)*4096+Math.floor(n/8));
 for(const c of D.chains)for(let i=3;i<c.length;i+=3){const L=Math.hypot(c[i]-c[i-3],c[i+1]-c[i-2]);for(let t=0;t<=L;t+=4)for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)RG.add((Math.floor(lerp(c[i-3],c[i],t/(L||1))/8)+a)*4096+Math.floor(lerp(c[i-2],c[i+1],t/(L||1))/8)+b)}
 for(const l of D.lines){if(!RDM.has(l.c)&&l.c!=='service')continue;const P=[];for(let i=2;i<l.p.length;i+=2){const dx=l.p[i]-l.p[i-2],dn=l.p[i+1]-l.p[i-1],L=Math.hypot(dx,dn);if(L<.05)continue;const k=Math.max(1,Math.round(L/ST));for(let j=0;j<k;j++)P.push([l.p[i-2]+dx*j/k,l.p[i-1]+dn*j/k])}P.push(l.p.slice(-2));
  const n=P.length,y=new Float32Array(n),a=new Float32Array(n),b=new Float32Array(n),no=P.map(p=>p[0]<TR.x0+8||p[1]>TR.n0-8||p[0]>TR.x0+GW-8||p[1]<TR.n0-GH+8||off(p[0],p[1]));if(n<8)continue;for(let i=0;i<n;i++)y[i]=hG(P[i][0],P[i][1]);
  // rolled under, then over: each time out to the reach of the ball and back
  const roll=(s,d,g)=>{for(let i=0;i<n;i++){let m=s[i];for(let q=Math.max(0,i-NW);q<=Math.min(n-1,i+NW);q++){if(no[q])continue;const u=(q-i)*ST,v=s[q]+g*u*u/R2;if(g>0?v<m:v>m)m=v}d[i]=m}};
  roll(y,a,1);roll(a,b,-1);roll(b,a,-1);roll(a,b,1);
  for(let i=0;i<n;i++){if(no[i])continue;let s=0,w=0;for(let q=Math.max(0,i-2);q<=Math.min(n-1,i+2);q++){const g=3-Math.abs(q-i);s+=b[q]*g;w+=g}const e=s/w,[x,N]=P[i],hw=l.w/2,Q=hw+7,i0=Math.max(0,Math.ceil((x-Q-TR.x0)/S_)),i1=Math.min(TR.nx-1,Math.floor((x+Q-TR.x0)/S_)),j0=Math.max(0,Math.ceil((TR.n0-N-Q)/S_)),j1=Math.min(TR.nz-1,Math.floor((TR.n0-N+Q)/S_));
   for(let j=j0;j<=j1;j++)for(let k=i0;k<=i1;k++){const d=Math.hypot(TR.x0+k*S_-x,TR.n0-j*S_-N);if(d>=Q)continue;const g=clamp((Q-d)/6,0,1)/(.5+d*d),o=j*TR.nx+k,z=.05+.035*d,h=th[o]/100;SY[o]+=g*(clamp(h,e-z,e+z)-h)*clamp((Q-d)/6,0,1);SW[o]+=g}}}
 let c=0;for(let o=0;o<SW.length;o++)if(SW[o]>0){const x=TR.x0+(o%TR.nx)*S_,n=TR.n0-Math.floor(o/TR.nx)*S_,d=SY[o]/SW[o];if(Math.abs(d)<.02||off(x,n)||inWater(x,n,3))continue;th[o]+=Math.round(d*100);c++}
 console.info('road evened',c);
 // the grass reads the ground from a picture of it
 const T=U.uTH.value,h=T.image.data;for(let i=0;i<h.length;i++)h[i]=THREE.DataUtils.toHalfFloat(th[i]/100);T.needsUpdate=true}
