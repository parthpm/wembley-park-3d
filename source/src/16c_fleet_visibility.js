/* Only the distant body is eligible. Keep the leading instances needed
   by the sun, the whole fade between detail levels, signs, headlights
   and contact shadows. The current eye is available after navigation.
   Move the paint and the three lamp channels along with each body and
   only then let sendNew compare them with the previous upload. */
let carsToDraw=false;
function visibleCars(m,screen,eye,reach,wallsOnly=false){
 if(m.ns>=m.count)return;
 const M=m.instanceMatrix.array,C_=m.instanceColor.array,L=m.lit.array;
 const r=m.reachR,b=!wallsOnly&&m.reachBox;
 if(!(r>0)||C_.length<m.count*3)return;
 let dst=m.ns;
 for(let i=dst;i<m.count;i++){
  const k=i*16,x=M[k+12],y=M[k+13],z=M[k+14];
  const dx=x-eye.x,dy=y-eye.y,dz=z-eye.z;
  if(dx*dx+dy*dy+dz*dz>reach*reach){
   // The body of a bus is long but not deep. A sphere about its
   // axle can reach several metres below the foot of a high wall.
   if(b){
    const u=x+M[k]*b[0]+M[k+4]*b[1]+M[k+8]*b[2],
     v=y+M[k+1]*b[0]+M[k+5]*b[1]+M[k+9]*b[2],
     w=z+M[k+2]*b[0]+M[k+6]*b[1]+M[k+10]*b[2],
     h0=Math.abs(M[k])*b[3]+Math.abs(M[k+4])*b[4]+Math.abs(M[k+8])*b[5],
     h1=Math.abs(M[k+1])*b[3]+Math.abs(M[k+5])*b[4]+Math.abs(M[k+9])*b[5],
     h2=Math.abs(M[k+2])*b[3]+Math.abs(M[k+6])*b[4]+Math.abs(M[k+10])*b[5];
    if(screen.hidden(u,v,w,h0+.65,h1+.65,h2+.65))continue
   }else if(screen.hidden(x,y,z,r,r,r,wallsOnly))continue
  }
  if(dst!==i){
   M.copyWithin(dst*16,k,k+16);
   C_.copyWithin(dst*3,i*3,i*3+3);
   L.copyWithin(dst*3,i*3,i*3+3)
  }
  dst++
 }
 m.count=dst
}
// Preserve the original pose list used by THIN.near before the
// additional cull. None of these rows need to be sent to the GPU.
function detailRows(m){
 const A=m.instanceMatrix.array,B=m._detailRows??=new Float32Array(A.length);
 m._detailCount=m.count;
 for(let i=0;i<m.count*16;i++)B[i]=A[i]
}
