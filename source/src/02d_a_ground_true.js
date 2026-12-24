/* ---------- ground put right where a four-metre survey grid cannot follow it ----------
   1. The railway: no bank may stand inside the clearance of a track. 2. Olympic Way is one even slope.
   3. Arena Square is two level pavings with a flight of steps between them (laser survey: 5.1 m below, 6.4 to 7.5 m above; photographs p023, p037). */
{const S_=TR.s,at=(i,j)=>[TR.x0+i*S_,TR.n0-j*S_];
 // 1. cap every grid point beside a track, rising away from it no steeper than a cutting does
 let cut=0;for(const c of D.chains)for(let i=3;i<c.length;i+=3){const ax=c[i-3],an=c[i-2],az=c[i-1],dx=c[i]-ax,dn=c[i+1]-an,dz=c[i+2]-az,LL=dx*dx+dn*dn;if(LL<.01)continue;const R=11,x0=Math.min(ax,c[i])-R,x1=Math.max(ax,c[i])+R,n0=Math.min(an,c[i+1])-R,n1=Math.max(an,c[i+1])+R;
  for(let j=Math.max(0,Math.ceil((TR.n0-n1)/S_));j<=Math.min(TR.nz-1,Math.floor((TR.n0-n0)/S_));j++)for(let k=Math.max(0,Math.ceil((x0-TR.x0)/S_));k<=Math.min(TR.nx-1,Math.floor((x1-TR.x0)/S_));k++){const[x,n]=at(k,j),u=clamp(((x-ax)*dx+(n-an)*dn)/LL,0,1),d=Math.hypot(x-ax-dx*u,n-an-dn*u);if(d>R)continue;const q=j*TR.nx+k,cap=Math.round((az+dz*u-.14+Math.max(0,d-6.4)*.8)*100);if(th[q]>cap&&(d<5.8||lineGap(x,n,true)>1.5)){th[q]=cap;cut++}}}
 console.info('railway cut',cut);
 // 2. the survey caught pits in the middle of the boulevard while it was being rebuilt
 {const P=[];for(let n=283;n<=764;n+=4){const h=[];for(const o of[-10,-6,-2,2,6,10])h.push(hT(owX(n)+o,n));h.sort((a,b)=>a-b);P.push((h[3]+h[4])/2)}for(let r=0;r<4;r++)for(let i=1;i<P.length-1;i++)P[i]=(P[i-1]+2*P[i]+P[i+1])/4;
  for(let j=0;j<TR.nz;j++)for(let k=0;k<TR.nx;k++){const[x,n]=at(k,j);if(n<283||n>740)continue;const d=Math.abs(x-owX(n));if(d>18)continue;const f=(n-283)/4,i=Math.min(P.length-2,f|0),y=lerp(P[i],P[i+1],f-i),q=j*TR.nx+k,w=clamp((18-d)/5,0,1);th[q]=Math.round(lerp(th[q],clamp(th[q],y*100-7,y*100+7),w))}}}
/* The steps of Arena Square, from the open laser survey: one stair (risers .167, treads .371) that climbs from the lower square on to five level landings, each .5 lower than the one before it and 16.8 m on; behind them the upper paving, which falls evenly.
   Along the arena's front three short flights climb on to the same upper paving. All of it is one function of the place, compared with the survey cell by cell: 4 cm off on average.
   s: metres along the foot of the stair from its south-west end, q: metres up from the foot. The survey does not tell whether steps or a wall part two landings: steps, so that nobody is shut in.
   The ground of four-metre cells cannot follow this. The cells it lies in are cut out and filled with exact pieces (fill), as at the yard's wall (03) */
const ASQ=(()=>{const O=[-158.25,202.56],U=[.6033,.7975],W=[.7975,-.6033],LO=5.17,R=1/6,TD=.371,DEP=8.96,NB=197.95,XE=-163.9,
 sec=[[-9,12.9,15],[12.9,29.7,12],[29.7,46.5,9],[46.5,63.3,6],[63.3,75,3]],
 y=k=>k<13?LO+k*R:LO+12*R+(k-12)*(7.7-LO-12*R)/3,uv=(x,n)=>[(x-O[0])*U[0]+(n-O[1])*U[1],(x-O[0])*W[0]+(n-O[1])*W[1]],P=(s,q)=>[O[0]+U[0]*s+W[0]*q,O[1]+U[1]*s+W[1]*q],
 /* minus: here, plus: with the low steps before Alameda (02d_a_z). Their terrace is as high as the last landing, so the border runs along the last of the small steps, then down the end of the stair */SE=63.3+2*TD,far=(x,n)=>(x+116.6)*.9907+(n-252.6)*.1369,out=(x,n)=>Math.min(far(x,n),uv(x,n)[0]-SE),
 /* the ground of four-metre cells as it is, and the paving behind the landings, which runs over into it */raw=(x,n)=>{const f=(x-TR.x0)/TR.s,g=(TR.n0-n)/TR.s,i=Math.floor(f),j=Math.floor(g),u=f-i,w=g-j,q=j*TR.nx+i,a=th[q+1],b=th[q+TR.nx],c=u+w<=1?th[q]:th[q+TR.nx+1],k=u+w<=1?u:1-w,l=u+w<=1?w:1-u;return(c+(a-c)*k+(b-c)*l)/100},up=(s,q)=>{const w=clamp((SE-s)/3,0,1),h=Math.min(7.76,8.02-.029*s-.012*clamp(q-DEP,0,20));return w<1?lerp(raw(...P(s,q)),h,w):h},
 /* the stretches of the stair with the three small steps between two landings as stretches of their own: from, to, risers */ST=[];
 sec.forEach(([a,b,k],i)=>{if(i)for(const e of[1,2])ST.push([a+(e-1)*TD,a+e*TD,sec[i-1][2]-e]);ST.push([i?a+2*TD:a,b,k])});
 const low=s=>5.23-.0021*clamp(s,-9,72),kAt=s=>{for(const r of ST)if(s<r[1])return r[2];return 3},
 /* three flights along the arena, climbing south: foot, risers, height at the foot */FL=[[206.5,6,5.17],[203,5,6.17],[199.6,5,7.003]],TF=.33,fly=n=>{let h=0;for(const[f,k,y0]of FL)if(n<=f)h=y0+Math.min(k,Math.floor((f-n)/TF)+1)*(f<200?.151:R);return h},
 back=(s,k)=>up(s,DEP)-y(k)>.24,
 at=(x,n)=>{if(n<NB)return 7.76;const[s,q]=uv(x,n);let h=q<0?low(s):0;if(q>=0){const k=kAt(s);h=q>=DEP?up(s,q):q>DEP-.37&&back(s,k)?(y(k)+up(s,DEP))/2:y(Math.min(k,Math.floor(q/TD)+1))}return q<9&&x<-149?Math.max(h,fly(n)):h},
 /* cells that hold any of it */S_=TR.s,I0=Math.floor((-168-TR.x0)/S_),J0=Math.floor((TR.n0-272)/S_),NI=18,NJ=22,cell=new Uint8Array(NI*NJ),cut=(i,j)=>{i-=I0;j-=J0;return i>=0&&j>=0&&i<NI&&j<NJ&&cell[j*NI+i]===1},own=(x,n)=>cut(Math.floor((x-TR.x0)/S_),Math.floor((TR.n0-n)/S_))&&out(x,n)<0&&x>-164;
 for(let j=0;j<NJ;j++)for(let i=0;i<NI;i++){let q_=0;for(let a=0;a<=4;a++)for(let b=0;b<=4;b++){const x=TR.x0+(i+I0+a/4)*S_,n=TR.n0-(j+J0+b/4)*S_,[s,q]=uv(x,n);if(x>=-164&&n>=NB-1&&out(x,n)<.5&&(q>-.6&&q<DEP+.6||n<207&&q<0))q_=1}cell[j*NI+i]=q_&&TR.x0+(i+I0)*S_>=-164?1:0}
 for(let j=0;j<=NJ;j++)for(let i=0;i<=NI;i++){let k=0;for(const[a,b]of[[0,0],[-1,0],[0,-1],[-1,-1]])if(cut(i+I0+a,j+J0+b))k=1;const x=TR.x0+(i+I0)*S_,n=TR.n0-(j+J0)*S_;if(k&&out(x,n)<0)th[(j+J0)*TR.nx+i+I0]=Math.round(100*at(x,n))}
 /* along the arena's front the coarse survey took its wall for ground: the paving there is 5.25 high */for(let i=0;i<TR.nx;i++)for(let j=0;j<TR.nz;j++){const x=TR.x0+i*S_,n=TR.n0-j*S_;if(x>-168.5&&x<-160&&n>208&&n<269)th[j*TR.nx+i]=Math.min(th[j*TR.nx+i],526)}
 const base=yardH;yardH=(x,n)=>x>-164&&x<-100&&n>184&&n<272&&own(x,n)?at(x,n):base?base(x,n):undefined;
 /* what fills a cell: its square cut by straight lines, one level or evenly falling piece after another; the steps themselves are drawn in 08t */
 const sL=(v,e)=>[U[0]*e,U[1]*e,-(U[0]*O[0]+U[1]*O[1]+v)*e],qL=(v,e)=>[W[0]*e,W[1]*e,-(W[0]*O[0]+W[1]*O[1]+v)*e],fr=[-.9907,-.1369,.9907*-116.6+.1369*252.6],no=[0,1,-NB],N1=FL[0][0],
  PC=[[[fr,qL(0,-1),[0,1,-N1]],(x,n)=>low(uv(x,n)[0])],...[-99,SE-3,SE-2,SE-1].map((a,i)=>[[no,qL(DEP,1),sL(a,1),sL(i?a+1:SE-3,-1)],(x,n)=>up(...uv(x,n)),1]),[[[0,-1,NB]],()=>7.76],[[fr.map(v=>-v),sL(SE,1)],null,1],...ST.map(([a,b,k],i)=>[[i===ST.length-1?fr:no,no,sL(a,1),sL(b,-1),qL((k-1)*TD,1),qL(DEP,-1)],()=>y(k)])];
 const fill=(add,x,n,h0)=>{for(const[H,h,e]of PC){let q=[[x,n],[x,n-S_],[x+S_,n-S_],[x+S_,n]];for(const[a,b,c]of H){const o=[];for(let i=0;i<q.length;i++){const A=q[i],B=q[(i+1)%q.length],u=A[0]*a+A[1]*b+c,v=B[0]*a+B[1]*b+c;if(u>=0)o.push(A);if(u>=0!==v>=0){const t=u/(u-v);o.push([A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t])}}q=o;if(q.length<3)break}
   for(let i=2;i<q.length;i++)for(const p of[q[0],q[i-1],q[i]])add(p[0],(h||h0)(p[0],p[1]),-p[1],e)}};
 return{O,U,P,TD,DEP,NB,XE,ST,FL,TF,y,uv,far,out,raw,low,up,back,fly,at,cut,fill,own}})();
