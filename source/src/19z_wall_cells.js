/* The rider's two wheels, the basket, the rider and the surrounding
   walkers keep asking about the same few metres. Collect the nearby
   wall segments once per 6 m cell. One long wall can be in all nine
   neighbouring cells. Preserve its FIRST occurrence for tie breaking.
   Only the immutable wall references are cached, never a collision or
   the depth of a doorway. The latter is solved at the exact point. */
function wallCells(grid,keyOf){
 const cache=new Array(4096),seen=new Set();
 return (i,j,r)=>{
  const small=r<=1,key=keyOf(i,j);
  const slot=(Math.imul(i,1907)+Math.imul(j,211))&4095;
  const found=cache[slot];
  if(found&&found.key===key&&found.small===small)return found.group;
  const group=[],x=i*6+3,n=j*6+3;
  seen.clear();
  for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){
   const walls=grid.get(keyOf(i+a,j+b));if(!walls)continue;
   for(const w of walls){
    if(seen.has(w))continue;seen.add(w);
    if(small){
     // On either local axis the whole cell projects at most 3 times
     // the sum of the two component magnitudes away from its centre.
     const px=x-w[0],pn=n-w[1],t=px*w[2]+pn*w[3],s=px*w[5]+pn*w[6];
     const h=3*(Math.abs(w[2])+Math.abs(w[3]))+.00001;
     if(s-h>1.9||s+h< -1.6||t+h< -1.9||t-h>w[4]+1.9)continue
    }
    group.push(w)
   }
  }
  cache[slot]={key,small,group};return group
 }
}
/* The layout and the contact tests usually use the same ring. A few
   surveyed buildings have since been reshaped. Compare every coordinate
   before sharing a ring so the two outlines can never be confused. */
function wallRing(building,points){
 const near=BGR.get(Math.floor(points[0]/20)*5000+Math.floor(points[1]/20));
 if(near)for(const [b,p] of near){
  if(b!==building||p.length*2!==points.length)continue;
  let i=0;
  while(i<p.length&&p[i].x===points[2*i]&&p[i].y===points[2*i+1])i++;
  if(i===p.length)return p
 }
 return pts(points)
}
