/* ---------- the rough stand-ins of 18c_far_life.js (box cars, garden walls, sheds) are for the far suburbs: none may stand in front of a real shop ---------- */
{const G=new Set(),k_=(x,n)=>Math.floor(x/8)*4096+Math.floor(n/8);let c_=0;for(const s of SHOPL){if(s.W===undefined)continue;for(let u=-s.W/2;u<=s.W/2+4;u+=4)for(let d=-2;d<=18;d+=4){const x=s.x+s.rx*Math.min(u,s.W/2)+s.ox*d,n=s.n+s.rn*Math.min(u,s.W/2)+s.on*d;G.add(k_(x,n))}}
 for(const p of POOLS){if(p.near?.userData.x!=='farlife')continue;for(let i=0;i<p.M.length;i+=16)if(G.has(k_(p.M[i+12],-p.M[i+14]))){for(let j=0;j<11;j++)p.M[i+j]=0;p.M[i+13]=-50;c_++}}
 if(window.SHOPDBG)SHOPDBG.cleared=c_}
