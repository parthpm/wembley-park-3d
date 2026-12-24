/* ---------- the stadium's service yard is level and ends at a retaining wall ----------
   The laser survey has a point every few metres, so a sheer wall came out as a hill ten metres wide. Find the step, keep the yard flat up to it and put the rise behind it. */
const YARD=[];{const C=(d,r)=>{const a=d/57.29578;return[Math.cos(a)*r,10+Math.sin(a)*r]},R=[],S_=TR.s;
 /* once round, from the north, where there is no wall: a run ends softly, and where the round began and ended, the wall at the south-west had a gap of eleven metres and a bank in it */
 for(let d=-264;d<96;d+=1.5){const h=[];for(let r=148;r<=214;r+=1)h.push(hT(...C(d,r)));const lo=Math.min(...h.slice(0,6));let best=0,hi=lo,k0=-1;
  // the first place where the ground gains more than three metres within twelve
  for(let i=0;i<h.length-13;i++){const g=h[i+12]-h[i];if(g>3&&g>best&&h[i]<lo+1.6){best=g;k0=i}if(k0>=0&&i>k0+6)break}
  if(k0<0||d>60||d<-230){R.push(null);continue}hi=Math.max(...h.slice(k0+6,k0+18));const mid=(lo+hi)/2;let r=148;for(let i=0;i<h.length;i++)if(h[i]>=mid){r=148+i;break}R.push(r<152?null:{d,r,lo,hi})}
 // smooth the line and drop short scraps
 for(let p=0;p<3;p++)for(let i=1;i<R.length-1;i++)if(R[i]&&R[i-1]&&R[i+1])for(const k of['r','lo','hi'])R[i][k]=(R[i-1][k]+2*R[i][k]+R[i+1][k])/4;
 let run=[];const end=()=>{if(run.length>4)YARD.push(run);run=[]};for(const q of R){if(!q||q.hi-q.lo<2.4||run.length&&Math.abs(run.at(-1).r-q.r)>5){end();if(!q||q.hi-q.lo<2.4)continue}const[x,n]=C(q.d,q.r-1.5);if(lineGap(x,n,true)<.3){end();continue}run.push(q)}end();
 const at=(run,d)=>{const f=(d-run[0].d)/1.5,i=clamp(Math.floor(f),0,run.length-2),t=clamp(f-i,0,1),A=run[i],B=run[i+1];return{r:lerp(A.r,B.r,t),lo:lerp(A.lo,B.lo,t),hi:lerp(A.hi,B.hi,t)}};
 for(let j=0;j<TR.nz;j++)for(let i=0;i<TR.nx;i++){const x=TR.x0+i*S_,n=TR.n0-j*S_,r=Math.hypot(x,n-10);if(r<146||r>222)continue;let d=Math.atan2(n-10,x)*57.29578;if(d>96)d-=360;for(const run of YARD){const d0=run[0].d,d1=run.at(-1).d;if(d<d0-.5||d>d1+.5)continue;const q=at(run,d),e=clamp(Math.min(d-d0,d1-d)/2.5+.2,0,1),k=j*TR.nx+i,y=th[k]/100;
   if(r<q.r)th[k]=Math.round(lerp(y,r>q.r-S_*2.2?q.lo:Math.min(y,q.lo+.05),e)*100);else if(r<q.r+S_*2.2+8)th[k]=Math.round(lerp(y,lerp(Math.max(y,q.hi),y,clamp((r-q.r-S_*2.2)/8,0,1)),e)*100)}}
 const near=(x,n)=>{const dn=n-10,r2=x*x+dn*dn;if(r2<21000||r2>50000)return null;const r=Math.sqrt(r2);let d=Math.atan2(dn,x)*57.29578;if(d>96)d-=360;for(const run of YARD){if(d<run[0].d+2||d>run.at(-1).d-2)continue;const q=at(run,d);q.s=r-q.r;return Math.abs(q.s)<S_*1.6?q:null}return null};
 YARD.near=near;YARD.edge=d=>{for(const run of YARD)if(d>=run[0].d&&d<=run.at(-1).d)return at(run,d).r;return 0};yardH=(x,n)=>{const q=near(x,n);return q?q.s<0?q.lo:q.hi:undefined};
 for(const run of YARD)for(const q of run){const p=C(q.d,q.r),w=C(q.d,q.r+.9);q.x=p[0];q.n=p[1];q.x2=w[0];q.n2=w[1]}}
