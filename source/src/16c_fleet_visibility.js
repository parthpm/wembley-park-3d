/* Only the distant body is eligible. Keep the leading instances needed
   by the sun, the whole fade between detail levels, signs, headlights
   and contact shadows. The current eye is available after navigation.
   Move the paint and the three lamp channels along with each body and
   only then let sendNew compare them with the previous upload. */
let carsToDraw=false;
function visibleCars(m,screen,eye,reach){
 if(m.ns>=m.count)return;
 const M=m.instanceMatrix.array,C_=m.instanceColor.array,L=m.lit.array;
 const r=m.reachR;
 if(!(r>0)||C_.length<m.count*3)return;
 let dst=m.ns;
 for(let i=dst;i<m.count;i++){
  const k=i*16,x=M[k+12],y=M[k+13],z=M[k+14];
  const dx=x-eye.x,dy=y-eye.y,dz=z-eye.z;
  if(dx*dx+dy*dy+dz*dz>reach*reach&&screen.hidden(x,y,z,r,r,r))continue;
  if(dst!==i){
   M.copyWithin(dst*16,k,k+16);
   C_.copyWithin(dst*3,i*3,i*3+3);
   L.copyWithin(dst*3,i*3,i*3+3)
  }
  dst++
 }
 m.count=dst
}
