/* Street furniture has two kinds of batch entries. A lamp or bin has its
   own position and can be hidden as a whole. The railings, flower beds and
   other pieces built in place can share one 80 m square. A corner of that
   square entering the view used to submit every triangle in it.

   The vertices of the squares are already in world coordinates. Take the
   bounds of consecutive triangles once, just after kitSeal shares their
   corners. One instance may need several draw commands. Each keeps the
   original instance number in Three's draw-to-instance table, so matrix,
   material, triangle order and all the detail decisions stay the same. */
// Without multi-draw, each split would be another trip to the driver.
const KIT_RUNS=KEPT_ON&&!Q.has('wholekit')&&!Q.has('nocut')&&renderer.extensions.has('WEBGL_multi_draw');
function kitRuns(B,tiles){
 if(!KIT_RUNS||!tiles)return;
 const g=B.geometry,P=g.attributes.position.array,I=g.index?.array;
 const step=192,bytes=I?I.BYTES_PER_ELEMENT:1;
 let extra=0;
 for(let i=0;i<tiles;i++){
  const e=B._geometryInfo[i],n=Math.ceil(e.count/step);
  if(n<3)continue;
  const bounds=new Float32Array(n*6),end=e.start+e.count;
  for(let j=e.start,t=0;j<end;j+=step,t+=6){
   const last=Math.min(j+step,end);
   let x0=Infinity,y0=Infinity,z0=Infinity,x1=-Infinity,y1=-Infinity,z1=-Infinity;
   for(let k=j;k<last;k++){
    const a=I?3*I[k]:3*k,x=P[a],y=P[a+1],z=P[a+2];
    if(x<x0)x0=x;if(x>x1)x1=x;
    if(y<y0)y0=y;if(y>y1)y1=y;
    if(z<z0)z0=z;if(z>z1)z1=z
   }
   bounds[t]=(x1+x0)*.5;bounds[t+1]=(y1+y0)*.5;bounds[t+2]=(z1+z0)*.5;
   bounds[t+3]=(x1-x0)*.5+.6;bounds[t+4]=(y1-y0)*.5+.6;bounds[t+5]=(z1-z0)*.5+.6
  }
  e.runs={bounds,step,bytes};
  // Adjacent visible runs always merge. Alternating visible and hidden
  // runs put an upper bound on the number of commands.
  extra+=Math.ceil(n*.5)-1
 }
 if(!extra)return;
 const size=B._maxInstanceCount+extra,image=B._indirectTexture.image;
 B._multiDrawStarts=new Int32Array(size);
 B._multiDrawCounts=new Int32Array(size);
 if(B.fl.main)B.fl.main=B._multiDrawCounts;
 if(size>image.data.length){
  const side=Math.ceil(Math.sqrt(size));
  image.width=image.height=side;image.data=new Uint32Array(side*side)
 }
}
function kitVisible(B,from,panels){
 // Called for the eye only. The kept sun map owns a separate command
 // list and continues to take each complete square even behind a wall.
 const f=B.fl,G=B._geometryInfo,I=B._instanceInfo,L=f.L,s=f.s;
 const S=B._multiDrawStarts,C=B._multiDrawCounts,D=B._indirectTexture.image.data;
 let n=0,changed=false;
 for(let j=from;j<L.length;j++){
  const i=L[j],k=i*4,r=s[k+3]+.6;
  if(panels&&panels.hidden(s[k],s[k+1],s[k+2],r,r,r))continue;
  const e=G[I[i].geometryIndex],q=e.runs;
  if(!q){
   S[n]=e.byteStart;C[n]=e.count;
   if(D[n]!==i){D[n]=i;changed=true}
   n++;continue
  }
  const b=q.bounds,last=e.count;
  let start=-1;
  for(let t=0,a=0;t<b.length;t+=6,a+=q.step){
   const x=b[t],y=b[t+1],z=b[t+2],u=b[t+3],v=b[t+4],w=b[t+5];
   if(!poolOutside(x,y,z,u,v,w)&&!(panels&&panels.hidden(x,y,z,u,v,w))){
    if(start<0)start=a;
    if(a+q.step<last)continue;
    a=last
   }
   if(start<0)continue;
   S[n]=e.byteStart+start*q.bytes;C[n]=a-start;
   if(D[n]!==i){D[n]=i;changed=true}
   n++;start=-1
  }
 }
 if(n&&(changed||n>B._multiDrawCount||!B._indirectTexture.version))B._indirectTexture.needsUpdate=true;
 f.h=-1;f.ns=0;
 B._multiDrawCount=n;B.layers.mask=n||!f.up?1:0;B.castShadow=false
}
