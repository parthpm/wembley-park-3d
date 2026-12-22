/* ---------- balconies ---------- */
{const lim=mobile?5000:36000,l=bal.length>lim?bal.filter((_,i)=>i%Math.ceil(bal.length/lim)===0):bal,mk=(w,h,d,x,y,z)=>new THREE.BoxGeometry(w,h,d).translate(x,y,z),frame=[mk(1,.05,.06,0,1.12,.97),mk(.012,.05,.96,-.494,1.12,.48),mk(.012,.05,.96,.494,1.12,.48)];
 const bars=[...frame];for(let i=0;i<13;i++)bars.push(mk(.008,1.0,.02,-.48+i*.08,.6,.97));for(const s of[-1,1])for(let i=0;i<4;i++)bars.push(mk(.008,1.0,.02,s*.494,.6,.12+i*.24));
 const glassG=[...frame,mk(.98,.96,.015,0,.6,.97),mk(.006,.96,.92,-.494,.6,.48),mk(.006,.96,.92,.494,.6,.48)],solidG=[mk(1,1.15,.06,0,.55,.97),mk(.02,1.15,.96,-.49,.55,.48),mk(.02,1.15,.96,.49,.55,.48)];
 const mt=[M(0xffffff,.45,.5),M(0xffffff,.12,.1,{transparent:true,opacity:.55}),M(0xffffff,.7,0)],o=new THREE.Object3D(),cc=new C();
 const vis=m=>patch(m,'varying vec3 vW;','vW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;','varying vec3 vW;'+LMG,{'emissivemap_fragment':'totalEmissiveRadiance+=diffuseColor.rgb*uAmb*.0;'});mt.forEach(vis);
 const sl=new THREE.InstancedMesh(mk(1,.18,1,0,0,.5),vis(M(0xffffff,.85)),l.length);sl.castShadow=sl.receiveShadow=true;sl.userData.x='slab';scene.add(sl);
 [bars,glassG,solidG].forEach((g,k)=>{const L=l.filter(b=>b[6]===k);if(!L.length)return;const m=new THREE.InstancedMesh(mergeGeometries(g),mt[k],L.length);L.forEach(([x,y,n,a,w,c,,d],i)=>{o.position.set(x,y,-n);o.rotation.set(0,a,0);o.scale.set(w,1,d);o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,cc.set(c))});m.castShadow=k!==1;m.receiveShadow=true;m.userData.x='bal'+k;scene.add(m)});
 l.forEach(([x,y,n,a,w,c,k,d],i)=>{o.position.set(x,y,-n);o.rotation.set(0,a,0);o.scale.set(w,1,d);o.updateMatrix();sl.setMatrixAt(i,o.matrix);sl.setColorAt(i,cc.set(k===2?c:k===1?'#c9c7c0':'#8b8781'))})}
