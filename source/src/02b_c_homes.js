/* ---------- the houses, one by one ----------
   The map draws a row of semis as a single outline, so each row used to get a single low roof. WHOMES (wembley-places.js) holds what the 1 m laser survey
   really shows inside those outlines: every main volume with its ridge height, hip or gable, and every single-storey wing, garage and porch, with the side passages left open. */
{const M_=new Map(window.WHOMES.map(h=>[h[0]+','+h[1],h])),out=[],DM=.1,r2=v=>Math.round(v*100)/100,/* the hand-levelled yards are all inside this box */hH=(x,n)=>x>-330&&x<330&&n>-300&&n<330?hT(x,n):hG(x,n);let nb=0;
 for(const b of D.B){const h=b.rf&&M_.get(Math.round(b.p[0]*10)+','+Math.round(b.p[1]*10));if(!h){out.push(b);continue}
  const m=h[2],ox=h[3]*DM,on=h[4]*DM,a=h[5]/1000,c=Math.cos(a),s=Math.sin(a),P=(u,v)=>[ox+u*c-v*s,on+u*s+v*c],V=[];let k=6;
  for(let i=0;i<m;i++,k+=6)V.push(h.slice(k,k+6));
  // two volumes standing closer than a passage are one terrace: close the crack
  for(const p of V)for(const q of V)if(p!==q&&q[0]>=p[1]-5&&q[0]-p[1]<11&&Math.min(p[3],q[3])-Math.max(p[2],q[2])>30){const mid=(p[1]+q[0])/2;p[1]=mid-3;q[0]=mid+3}
  for(const q of V){const u0=q[0]*DM+.3,u1=q[1]*DM-.3,v0=q[2]*DM+.3,v1=q[3]*DM-.3,L=u1-u0,W=v1-v0,X=[P(u0,v0),P(u1,v0),P(u1,v1),P(u0,v1)].map(p=>[r2(p[0]),r2(p[1])]);if(L<3||W<3)continue;
   const g=X.map(p=>hH(p[0],p[1])).sort((a,b)=>a-b),gy=(g[1]+g[2])/2,cross=(q[5]&2)>0||W>L*1.35,R=cross?L:W,rg=q[4]*DM+.25,half=R/2,e=rg<6.2?Math.max(2.45,rg-half*.72):rg>10.2?Math.max(7.2,rg-half*.72):clamp(rg-half*.74,4.75,5.6),ey=gy+e,ry=gy+Math.max(rg,e+1.6),gab=q[5]&1;
   // eaves corners 0..3, ridge ends 4, 5
   const inset=gab?0:Math.min((cross?W:L)/2-.15,half*.94),A=cross?P((u0+u1)/2,v0+inset):P(u0+inset,(v0+v1)/2),B=cross?P((u0+u1)/2,v1-inset):P(u1-inset,(v0+v1)/2),v=[];for(const p of X)v.push(p[0],p[1],ey);v.push(A[0],A[1],ry,B[0],B[1],ry);
   // hipped ends are roof; gable ends are wall, drawn with the wall in 09b
   const t=cross?[1,2,5,1,5,4,3,0,4,3,4,5,...(gab?[]:[0,1,4,2,3,5])]:[0,1,5,0,5,4,2,3,4,2,4,5,...(gab?[]:[1,2,5,3,0,4])];
   out.push({p:X.flat(),h:[],b:gy,t:ey,n:'',k:'house',a:cross?a+Math.PI/2:a,r:0,i:0,hm:{gab,cross,rg:ry,row:L>21},rf:{v,t}});nb++}
  for(;k<h.length;k+=5){const u0=h[k]*DM,u1=h[k+1]*DM,v0=h[k+2]*DM,v1=h[k+3]*DM,X=[P(u0,v0),P(u1,v0),P(u1,v1),P(u0,v1)].map(p=>[r2(p[0]),r2(p[1])]),gy=Math.max(...X.map(p=>hH(p[0],p[1])));out.push({p:X.flat(),h:[],b:gy-.1,t:gy+clamp(h[k+4]*DM,2.25,3.5),n:'',k:'house',a,r:0,i:0,wing:1})}}
 D.B=out;window.WHOMES=null;console.info('houses',nb)}
