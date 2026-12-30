/* ---------- the rough stand-ins of 18c_far_life.js (box cars, garden walls, sheds) are for the far suburbs: none may stand in front of a real shop ---------- */
{const G=new Set(),k_=(x,n)=>Math.floor(x/8)*4096+Math.floor(n/8);let c_=0;const front=s=>{if(s.W===undefined)return;for(let u=-s.W/2;u<=s.W/2+4;u+=4)for(let d=-2;d<=18;d+=4){const x=s.x+s.rx*Math.min(u,s.W/2)+s.ox*d,n=s.n+s.rn*Math.min(u,s.W/2)+s.on*d;G.add(k_(x,n))}};for(const s of SHOPL)front(s);
 for(const p of POOLS){
  if(p.near?.userData.x!=='farlife')continue;
  const short=!!p.packed,M=short?p.packed.pose:p.M,step=short?9:16,t=short?6:12;
  const some=(i,e)=>{
   for(;i<e;i+=step)if(G.has(k_(M[i+t],-M[i+t+2]))){
    for(let j=0;j<t;j++)M[i+j]=0;
    M[i+t+1]=-50;c_++
   }
  };
  for(let i=0;i<M.length;i+=4000*step)some(i,Math.min(M.length,i+4000*step))
 }
 if(window.SHOPDBG)SHOPDBG.cleared=c_}
