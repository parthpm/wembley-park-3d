/* ---------- close-up building parts, one mesh per 320 m tile ---------- */
{const TL=BTL;
 for(const t of TL.values()){if(!t.f.p.length)continue;const m=t.f.mesh(),l=new THREE.LOD();m.userData.x='wallpart';m.position.set(-t.x,0,t.n);l.position.set(t.x,0,-t.n);l.addLevel(m,0);l.addLevel(new THREE.Object3D(),430);;scene.add(l)}}
