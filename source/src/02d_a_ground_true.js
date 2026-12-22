/* ---------- ground put right where a four-metre survey grid cannot follow it ----------
   1. The railway: no bank may stand inside the clearance of a track. 2. Olympic Way is one even slope.
   3. Arena Square is two level pavings with a flight of steps between them (laser survey: 5.1 m below, 6.4 to 7.5 m above; photographs p023, p037). */
{const S_=TR.s,at=(i,j)=>[TR.x0+i*S_,TR.n0-j*S_];
 // 1. cap every grid point beside a track, rising away from it no steeper than a cutting does
 let cut=0;for(const c of D.chains)for(let i=3;i<c.length;i+=3){const ax=c[i-3],an=c[i-2],az=c[i-1],dx=c[i]-ax,dn=c[i+1]-an,dz=c[i+2]-az,LL=dx*dx+dn*dn;if(LL<.01)continue;const R=11,x0=Math.min(ax,c[i])-R,x1=Math.max(ax,c[i])+R,n0=Math.min(an,c[i+1])-R,n1=Math.max(an,c[i+1])+R;
  for(let j=Math.max(0,Math.ceil((TR.n0-n1)/S_));j<=Math.min(TR.nz-1,Math.floor((TR.n0-n0)/S_));j++)for(let k=Math.max(0,Math.ceil((x0-TR.x0)/S_));k<=Math.min(TR.nx-1,Math.floor((x1-TR.x0)/S_));k++){const[x,n]=at(k,j),u=clamp(((x-ax)*dx+(n-an)*dn)/LL,0,1),d=Math.hypot(x-ax-dx*u,n-an-dn*u);if(d>R)continue;const q=j*TR.nx+k,cap=Math.round((az+dz*u-.14+Math.max(0,d-6.4)*.8)*100);if(th[q]>cap&&(d<4.4||lineGap(x,n,true)>1.5)){th[q]=cap;cut++}}}
 console.info('railway cut',cut);
 // 2. the survey caught pits in the middle of the boulevard while it was being rebuilt
 {const P=[];for(let n=283;n<=764;n+=4){const h=[];for(const o of[-10,-6,-2,2,6,10])h.push(hT(owX(n)+o,n));h.sort((a,b)=>a-b);P.push((h[3]+h[4])/2)}for(let r=0;r<4;r++)for(let i=1;i<P.length-1;i++)P[i]=(P[i-1]+2*P[i]+P[i+1])/4;
  for(let j=0;j<TR.nz;j++)for(let k=0;k<TR.nx;k++){const[x,n]=at(k,j);if(n<283||n>740)continue;const d=Math.abs(x-owX(n));if(d>18)continue;const f=(n-283)/4,i=Math.min(P.length-2,f|0),y=lerp(P[i],P[i+1],f-i),q=j*TR.nx+k,w=clamp((18-d)/5,0,1);th[q]=Math.round(lerp(th[q],clamp(th[q],y*100-7,y*100+7),w))}}}
/* the line of the top step, from the Arena's corner to the fountain; a few flat risers, fewer as the two levels meet */
const ASQ={A:[-156.4,203.4],B:[-116.6,252.6],lo:5.12,run:5.8};
{const o=ASQ,L=Math.hypot(o.B[0]-o.A[0],o.B[1]-o.A[1]);o.L=L;o.ux=(o.B[0]-o.A[0])/L;o.un=(o.B[1]-o.A[1])/L;o.vx=o.un;o.vn=-o.ux;/* v points up on to the higher paving */
 o.top=t=>lerp(7.34,5.66,clamp((t-6)/(L-6),0,1));o.uv=(x,n)=>[(x-o.A[0])*o.ux+(n-o.A[1])*o.un,(x-o.A[0])*o.vx+(n-o.A[1])*o.vn];o.P=(t,v)=>[o.A[0]+o.ux*t+o.vx*v,o.A[1]+o.un*t+o.vn*v];
 o.N=11;o.step=(t,v)=>{const h=o.top(t)-o.lo;if(v>=0)return o.top(t);const k=Math.ceil((v+o.run)/o.run*o.N);return o.lo+h*clamp(k,0,o.N)/o.N};
 for(let j=0;j<TR.nz;j++)for(let i=0;i<TR.nx;i++){const x=TR.x0+i*TR.s,n=TR.n0-j*TR.s;if(x<-190||x>-84||n<180||n>280)continue;const[t,v]=o.uv(x,n),q=j*TR.nx+i;if(t<-9||t>L+8)continue;const e=clamp(Math.min(t+9,L+8-t)/8,0,1),y=th[q]/100;
  if(v<0&&v>-26&&n>206)th[q]=Math.round(100*lerp(y,Math.min(y,o.lo),e));else if(v>=0&&v<16)th[q]=Math.round(100*lerp(y,o.top(t),e*clamp((16-v)/9,0,1)))}
 const base=yardH;yardH=(x,n)=>{if(x>-170&&x<-108&&n>196&&n<262){const t=(x-o.A[0])*o.ux+(n-o.A[1])*o.un;if(t>=0&&t<=L){const v=(x-o.A[0])*o.vx+(n-o.A[1])*o.vn;if(v>-o.run&&v<6)return o.step(t,v)}}return base?base(x,n):undefined}}
