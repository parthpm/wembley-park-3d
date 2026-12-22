/* ---------- station, bridge and lineside surfaces, one mesh for each kind of material ---------- */
{const add=(S,m,sh=true,cast=sh)=>{if(!S.p.length)return;const o=S.mesh(m);o.receiveShadow=sh;o.castShadow=cast;scene.add(o);S.p=[];S.c=[];return o};
 add(RSTL,finishM('steel',0xffffff,.55,.08),true,false);
 // soffits and rooms under their own lights
 add(RINT,finishM('inside',0xffffff,.45));
 // rainscreen panels: open joints, a shade of difference from tile to tile, streaks below the coping
 add(RCLD,finishM('panels',0xffffff,.8));
 // green-tinted glass that mirrors the street
 add(RGRN,finishM('greenglass',0xffffff,.12,.1));
 {const o=add(RAIL_LIT,new THREE.MeshBasicMaterial({vertexColors:true,side:2}),false);if(o)o.material.color.setScalar(1.15)}
 if(RMUR.P.length){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(RMUR.P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(RMUR.U,2));g.computeVertexNormals();const t=tex(RMURAL,true,true),m=new THREE.Mesh(whiteOn(g),finishM('lit',0xffffff,.22,0,{map:t}));m.receiveShadow=true;scene.add(m)}
 RSG.mesh();tintMesh()}
