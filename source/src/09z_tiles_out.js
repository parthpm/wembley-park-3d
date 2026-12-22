/* ---------- close-up building parts, one mesh per 320 m tile near the start; the other places come through HPART (09b) ---------- */
function tileOut(f,x,n){const m=f.mesh(),l=new THREE.LOD();m.userData.x='wallpart';m.position.set(-x,0,n);l.position.set(x,0,-n);l.addLevel(m,0);l.addLevel(new THREE.Object3D(),430);scene.add(l)}
function tilesOut(){for(const t of BTL.values())if(t.f.p.length)tileOut(t.f,t.x,t.n);BTL.clear()}
tilesOut();
