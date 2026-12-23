/* ---------- the second part is built: bring it to life ---------- */
{const f=$('#credits');f.append('Vehicles, CC BY 4.0: ');WCARS.forEach((c,i)=>{const a=document.createElement('a');a.href=c.url;a.target='_blank';a.rel='noopener';a.textContent=c.n;f.append(i?', ':'',a,' by '+c.by)});WWHEEL.src.filter(c=>!WCARS.some(d=>d.url===c.url)).forEach(c=>{const a=document.createElement('a');a.href=c.url;a.target='_blank';a.rel='noopener';a.textContent=c.n;f.append(', ',a,' by '+c.by)})}
Object.assign(APP,{VS,laneOff});
for(const _ of solidGen())SLO.k; // a pause between batches
clsD=clsRead();
if(mobile){/* plain open country out to the haze instead of the mapped city */const g=new THREE.RingGeometry(520,7000,48,1).rotateX(-Math.PI/2).translate(-65,-6,-360),q=new THREE.Mesh(g,M(0x66705a,1));q.receiveShadow=false;scene.add(q)}
findLeaves();setMatch(SLO.full?!Q.has('shot'):match);
await SLO.show();SLO.movers();
SLO.on=false;SLO.end=1e18;SLO.add?.();$('#late')?.remove();
if(SLO.full){if(!Q.has('shot'))ride1();else{comp.render();$('#load')?.remove();document.body.classList.remove('cover');window.RIDE=performance.now()}}
SLO.t2=performance.now();/* what is no longer needed in ordinary memory goes, a little at a time */if(SLO.full)leanAll();else{const all=()=>scene.children.forEach(q=>LEAN.q.push({q,t:0}));all();[12,40].forEach(s=>setTimeout(all,s*1000));setInterval(leanNew,120)}window.READY=true;try{localStorage.setItem('wpu-seen',document.lastModified)}catch{}ZONE.watch();setTimeout(lived,LITE?12e3:8e3);
