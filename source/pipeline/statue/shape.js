/* What turns the lists of data/statue.js into shapes. It travels in that file (pack.py puts it there) and not in the page: nobody needs it before coming near.
   E: what it borrows from the page (12b_z_statue.js). Gives body(shape) and relief(): meshes with their points written down where they stand in the town. */
E=>{const{THREE,S,D}=E,
 // a shape back from its lists (written by pipeline/statue/pack.py): n points, p where, N which way, I triangles, U where in the picture, c how worn
 open=async d=>{const get=await E.NUMS(d.z),t=get(),r=get(),q=get(),e=d.z[0].length>3?get():null,l=d.z[0].length>4?get():null,n=r.length,m=q.length/3,p=new Float32Array(n*3),N=new Float32Array(n*3),I=new Uint16Array(t.length),at=new Int32Array(n);
  const X=[0,0,0,0,0];for(let i=0,k=0;i<n;i++){if(r[i]){const f=at[i]=at[i-r[i]];for(let a=0;a<3;a++){p[i*3+a]=p[f*3+a];N[i*3+a]=N[f*3+a]}continue}at[i]=i;for(let a=0;a<3;a++)p[i*3+a]=d.o[a]+(X[a]+=q[a*m+k])*d.s;
   if(e){let x=(X[3]+=e[k])/63,y=(X[4]+=e[m+k])/63;const z=1-Math.abs(x)-Math.abs(y);if(z<0){const a=(1-Math.abs(y))*(x<0?-1:1);y=(1-Math.abs(x))*(y<0?-1:1);x=a}const h=Math.hypot(x,y,z)||1;N[i*3]=x/h;N[i*3+1]=y/h;N[i*3+2]=z/h}k++}
  let hi=-1;for(let i=0;i<t.length;i++){const v=hi+1-t[i];I[i]=v;if(v>hi)hi=v}
  const o={n,p,N,I,e:!!e};if(d.z[0].length>4&&l.length===n*2){const U=o.U=new Float32Array(n*2);for(let a=0;a<2;a++)for(let i=0,v=0;i<n;i++)U[i*2+a]=(v+=l[a*n+i])/4095}else if(l)o.c=l;return o},
 // parts: [shape, matrix, seed], in the statue's own axes: x to his left, y up from the terrace, z to the front. The points are written down where they stand in the town: the material looks up the light by them
 HERE=new THREE.Matrix4().makeRotationY(Math.PI).setPosition(E.MOORE[0],E.POD,-E.MOORE[1]),
 mesh=(L,mat=E.mat)=>{let n=0,m=0;for(const[g]of L){n+=g.n;m+=g.I.length}const P=new Float32Array(n*3),N=new Float32Array(n*3),C=new Float32Array(n*3),W=new Float32Array(n*4),U=new Float32Array(n*2),I=new Uint16Array(m),v=new THREE.Vector3(),nm=new THREE.Matrix3();let a=0,b=0;for(let i=0;i<n;i++){U[i*2]=6/2048;U[i*2+1]=1-6/2048}
  for(const[g,M_,seed]of L){const M=HERE.clone().multiply(M_);nm.getNormalMatrix(M);const flip=M.determinant()<0;for(let i=0;i<g.n;i++){const j=a+i;v.fromArray(g.p,i*3);const x=v.x,y=v.y,z=v.z;v.applyMatrix4(M).toArray(P,j*3);v.fromArray(g.N,i*3).applyMatrix3(nm).normalize().toArray(N,j*3);
    if(g.U){C.fill(1,j*3,j*3+3);U[j*2]=g.U[i*2];U[j*2+1]=g.U[i*2+1]}else S.tone(g.c?g.c[i]/255*.70:.62,Math.sin(x*21+seed+2*Math.sin(y*13))*Math.sin(y*17+z*9+seed*2)+.5*Math.sin(x*47-y*39+z*31)).toArray(C,j*3);W.set(S.M,j*4)}
   for(let i=0;i<g.I.length;i+=3){I[b+i]=a+g.I[i];I[b+i+1]=a+g.I[i+(flip?2:1)];I[b+i+2]=a+g.I[i+(flip?1:2)]}a+=g.n;b+=g.I.length}
  const G=new THREE.BufferGeometry();for(const[k,A,w]of[['position',P,3],['normal',N,3],['color',C,3],['uv',U,2],['aM',W,4]])G.setAttribute(k,new THREE.BufferAttribute(A,w));G.setIndex(new THREE.BufferAttribute(I,1));if(!L[0][0].e)G.computeVertexNormals();
  const o=new THREE.Mesh(G,mat);o.castShadow=o.receiveShadow=true;o.position.set(-E.MOORE[0],-E.POD,E.MOORE[1]);return o},
 M4=(x,y,z,a,b,c,t=0)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(t,0,0)),new THREE.Vector3(a,b,c)),
 stand=M4(0,S.H+.17,-.34,S.k,S.k,S.k),
 /* the fine folds, laces and lids: too small for triangles, so they are in a picture, on a sheet of its own of the kit's material */
 sheet=async d=>{if(!d.pic)return;const im=new Image();im.src=d.pic;await im.decode();const[c,g]=E.canv(im.width,im.height);g.drawImage(im,0,0);return E.cardM(0,E.tex(c),.5)},
 /* eleven men in relief on the front, the captain a step ahead with the ball under his arm; a cap on either side */
 relief=async()=>{const m=await open(D.man),c=await open(D.cap),skin=await sheet(D.man),half=(g,o)=>{for(let i=0;i<g.U.length;i+=2)g.U[i]=g.U[i]/2+o;return g},w=y=>E.lerp(S.b0,S.b1,y/S.H),lean=Math.atan((S.b1-S.b0)/S.H),L=[-.79,-.645,-.49,-.33,-.17,.16,.30,.50,.635,.76].map((x,i)=>[m,M4(x,1.375+(i*7%5-2)*.006,w(1.375)+.019,i&1?-.34:.34,.328+(i*3%4)*.004,.20,lean),i]);
  L.push([m,M4(0,1.23,w(1.23)+.034,.43,.436,.30,lean),20]);const ball=new THREE.IcosahedronGeometry(1,1),bp=ball.attributes.position.array;L.push([{n:bp.length/3,p:bp,N:bp,I:[...Array(bp.length/3).keys()],e:1,U:new Float32Array(bp.length/3*2).fill(.25)},M4(-.125,1.655,w(1.655)+.03,.052,.052,.04),3]);
  for(const e of[1,-1])L.push([c,new THREE.Matrix4().makeRotationY(e*Math.PI/2).multiply(M4(0,1.72,w(1.72),.80,.80,.80,lean)),30+e]);
  half(m,0);half(c,.5);return mesh(L,skin)};
 return{body:async d=>mesh([[await open(d),stand,1]],await sheet(d)),relief}}
