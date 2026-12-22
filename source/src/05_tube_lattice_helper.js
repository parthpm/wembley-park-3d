/* ---------- tube lattice helper ---------- */
const tubes=[];const tube=(a,b,r)=>tubes.push([a,b,r]);const v=(x,y,n)=>new V3(x,y,-n);
function flushTubes(mat,sides=6){const g=new THREE.CylinderGeometry(1,1,1,sides,1,true);const m=new THREE.InstancedMesh(g,mat,tubes.length),o=new THREE.Object3D(),up=new V3(0,1,0),d=new V3();tubes.forEach(([a,b,r],i)=>{d.subVectors(b,a);const L=d.length();o.position.addVectors(a,b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(up,d.divideScalar(L||1));o.scale.set(r,L,r);o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.castShadow=m.receiveShadow=true;m.userData.x=tubes.length>80?'tube':'';tubes.length=0;scene.add(m);return m}
const white=M(0xe9ebec,.42,.15),steel=M(0xb9bdc0,.38,.7);

