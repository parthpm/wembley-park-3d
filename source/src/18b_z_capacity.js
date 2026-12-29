/* How many gardens, sheds or cars can fit in view? A cell that is at
   most R from a given cell lies within a run on its row. Sum each run
   with two reads. The old search compared every pair of cells in the
   six kilometres of surrounding streets, five times at startup. */
function capacityOf(cells,size,reach){
 if(!cells.length)return 0;
 let x0=Infinity,z0=Infinity,x1=-Infinity,z1=-Infinity;
 for(const c of cells){
  if(c.x<x0)x0=c.x;if(c.x>x1)x1=c.x;
  if(c.z<z0)z0=c.z;if(c.z>z1)z1=c.z
 }
 // One leading zero per row for an interval starting at column zero.
 const w=(x1-x0)/size+1,h=(z1-z0)/size+1,stride=w+1;
 const sums=new Uint32Array(h*stride);
 for(const c of cells)sums[(c.z-z0)/size*stride+(c.x-x0)/size+1]+=c.n;
 for(let i=0;i<sums.length;i+=stride)for(let k=i+1;k<i+stride;k++)sums[k]+=sums[k-1];
 const r2=(reach+size*2.2)**2,rows=[];
 for(let dz=0;(dz*size)**2<r2;dz++){
  let dx=0;
  while(((dx+1)*size)**2+(dz*size)**2<r2)dx++;
  rows.push(dx)
 }
 let cap=0;
 for(const c of cells){
  const x=(c.x-x0)/size,z=(c.z-z0)/size;
  let n=0;
  for(let j=Math.max(0,z-rows.length+1);j<Math.min(h,z+rows.length);j++){
   const a=rows[Math.abs(j-z)],i=j*stride;
   n+=sums[i+Math.min(w,x+a+1)]-sums[i+Math.max(0,x-a)]
  }
  if(n>cap)cap=n
 }
 return cap
}
