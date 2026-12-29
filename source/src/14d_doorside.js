/* ---------- what people put out: door planters, front hedges, things on balconies ---------- */
{const o=new THREE.Object3D(),cc=new C(),l=leafKit?PLNT:[];
 if(l.length){{const v_=0,L=l,m=new THREE.InstancedMesh(leafKit.mk(mobile?18:36,v_*1.9+.4),leafKit.lm(800+v_),L.length);L.forEach(([x,n,y,h],i)=>{const q=hash(i*7+v_);o.position.set(x,y-h*.16,-n);o.rotation.set(0,q*6.28,0);o.scale.set(h*1.25,h*1.25,h*1.25);o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,cc.setHSL(.2+q*.09,.22+q*.2,.5+hash(i+3)*.25))});m.castShadow=m.receiveShadow=true;m.userData.x='shrub';scene.add(m)}}
 // Work in metres from the middle of the slab. A shallow Juliet railing has no
 // floor outside the door. For deeper decks, keep everything inside the rails
 // and place it to the side of the doorway. World coordinates seed each home.
 if(!mobile){
  const slots=[[],[],[],[]];
  for(const b of bal){
   const [x,y,n,,w,,,d]=b;
   if(w<1.54||d<.85)continue;
   const id=Math.round(x*10)+'/'+Math.round(y*10)+'/'+Math.round(n*10);
   const p=hash('home'+id);
   if(p>=.39)continue;
   let k=p<.154?0:p<.315?1:p<.358?2:3;
   if((k===0||k===3)&&w<2.14)k=1;
   slots[k].push([b,id]);
  }
  const paint=(g,c)=>{
   if(g.index)g=g.toNonIndexed();
   g.deleteAttribute('uv');if(!g.attributes.normal)g.computeVertexNormals();
   const p=g.attributes.position,a=new Float32Array(p.count*3),k=K(c);
   for(let i=0;i<p.count;i++){
    const t=.59+.41*Math.min(1.,Math.max(0.,p.getY(i))*1.45);
    a[i*3]=k.r*t;a[i*3+1]=k.g*t;a[i*3+2]=k.b*t;
   }
   g.setAttribute('color',new THREE.BufferAttribute(a,3));return g;
  },
  cloth=(p,c)=>paint(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(p,3)),c),
  bx=(w,h,d,x,y,z,c)=>paint(new THREE.BoxGeometry(w,h,d).translate(x,y,z),c),
  rod=(a,b,r,c='#424340')=>{
   const p=new V3(...a),q=new V3(...b),u=q.clone().sub(p),m=p.lerp(q,.5);
   const g=new THREE.CylinderGeometry(r,r,u.length(),4,1,true);
   g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new V3(0,1,0),u.normalize()));
   return paint(g.translate(m.x,m.y,m.z),c);
  },
  chair=s=>{const x=s*.57;
   return [bx(.42,.042,.42,x,.435,0,'#bb916c'),bx(.036,.32,.42,x+s*.22,.695,0,'#957460'),
    ...[-1,1].flatMap(i=>[rod([x-.19,0,i*.18],[x+.17,.43,i*.18],.014),rod([x+.19,0,i*.18],[x-.17,.43,i*.18],.014),
     rod([x+.17*s,.43,i*.18],[x+.22*s,.84,i*.18],.014)])];
  },
  pot=(x,h,z,r,c)=>paint(new THREE.CylinderGeometry(r,r*.78,h,7).translate(x,h*.5,z),c),
  foliage=(x,y,z,r,colour)=>{
   const p=[];
   // Split leaves, long and upright in the centre, low and arching at the rim.
   for(let j=0;j<17;j++){
    const a=j*2.4,u=Math.sin(a),v=Math.cos(a),l=r*(.75+.36*hash('leaf'+j)),d=Math.sqrt((j+1)/17),
     h=l*(1.97-d*.71),w=r*(.07+.13*d),m=[x+.48*d*l*u,y+h*.73,z+.48*d*l*v],
     L=[m[0]-v*w,m[1]-.035,m[2]+u*w],R=[m[0]+v*w,m[1]-.035,m[2]-u*w];
    p.push(x,y,z,...R,...L,...L,...R,x+u*d*l,y+h-d*d*r*.43,z+v*d*l);
   }
   return cloth(p,colour);
  },
  towel=(x,z,w,h,c)=>{
   const p=[];
   for(const e of[-1,1]){
    const at=(u,v)=>[x+w*(u/4-.5),.972-h*v*(e>0?.74:1)+.014*Math.sin(u*2.4)*v,z+e*(.018+.042*v)+.016*Math.cos(u*3)*v];
    for(let j=0;j<4;j++)p.push(...at(j,0),...at(j+1,0),...at(j,1),...at(j+1,0),...at(j+1,1),...at(j,1));
   }
   return cloth(p,c);
  },
  wheel=x=>paint(new THREE.TorusGeometry(.318,.024,3,12).translate(x,.342,0),'#161617'),
  cycle=()=>{
   const a=[-.5,.342,0],b=[-.25,.82,0],c=[.32,.815,0],d=[.5,.342,0],e=[-.06,.32,0];
   return [wheel(-.5),wheel(.5),...[ [a,b],[a,e],[b,e],[b,c],[c,e],[c,d] ].map(([p,q])=>rod(p,q,.019,'#bb583d')),
    rod(c,[.35,1.,0],.017),rod([.35,1.,-.205],[.35,1.,.205],.018),
    bx(.215,.05,.11,-.25,.86,0,'#202124')];
  },
  kits=[
   ()=>[...chair(1),...chair(-1),pot(0,.037,0,.305,'#b08c70').translate(0,.685,0),rod([0,0,0],[0,.69,0],.035),pot(0,.043,0,.16,'#53504e')],
   ()=>[pot(-.215,.365,.01,.194,'#bc7055'),foliage(-.215,.32,.01,.34,'#497342'),pot(.24,.25,0,.16,'#a4a39c'),foliage(.24,.21,0,.237,'#658447')],
   ()=>[...[-.43,.43].flatMap(x=>[rod([x,0,-.215],[x,.96,.19],.014,'#abaead'),rod([x,0,.215],[x,.96,-.19],.014,'#abaead')]),
    ...[-.19,0,.19].map(z=>rod([-.45,.96,z],[.45,.96,z],.012,'#bcbbb6')),
    towel(-.18,-.19,.375,.54,'#87a1bf'),towel(.21,0,.29,.385,'#d8cec0'),towel(-.16,.19,.246,.338,'#9b4d47')],
   cycle
  ],mt=M(0xffffff,.8,0,{vertexColors:true,side:2});
  slots.forEach((list,k)=>{
   if(!list.length)return;
   const m=new THREE.InstancedMesh(mergeGeometries(kits[k]()),mt,list.length);
   list.forEach(([[x,y,n,a,w,,,d],id],j)=>{
    const hand=hash('side'+id)<.5?-1:1,half=[.93,.68,.59,.97][k];
    const u=hand*Math.max(0,w*.5-half-.12)*(.42+.56*hash('off'+id));
    const z=k===3?.325:k===1?d*.61:d*.5;
    o.position.set(x+Math.cos(a)*u+Math.sin(a)*z,y+.09,-n-Math.sin(a)*u+Math.cos(a)*z);
    const turn=(hash('turn'+id)-.5)*Math.min(.34,(d-.65)*.56);
    o.rotation.set(0,a+(k===3?0:turn),0);o.scale.setScalar(.92+.08*hash('size'+id));o.updateMatrix();
    m.setMatrixAt(j,o.matrix);m.setColorAt(j,cc.setHSL(hash('colour'+id),k===1?.09:.18,.72+hash('light'+id)*.26));
   });
   m.castShadow=false;m.receiveShadow=true;m.userData.x='balKit';scene.add(m);
  });
 }
}
