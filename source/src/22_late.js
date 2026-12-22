/* ---------- the second part is built: bring it to life ---------- */
{const f=$('#credits');f.append('Vehicles, CC BY 4.0: ');WCARS.forEach((c,i)=>{const a=document.createElement('a');a.href=c.url;a.target='_blank';a.rel='noopener';a.textContent=c.n;f.append(i?', ':'',a,' by '+c.by)});WWHEEL.src.filter(c=>!WCARS.some(d=>d.url===c.url)).forEach(c=>{const a=document.createElement('a');a.href=c.url;a.target='_blank';a.rel='noopener';a.textContent=c.n;f.append(', ',a,' by '+c.by)})}
Object.assign(APP,{VS,laneOff});
for(const _ of solidGen())SLO.k; // a pause between batches
clsD=clsRead();
findLeaves();setMatch(SLO.full?false:match);
SLO.world=true;await SLO.show();
SLO.on=false;SLO.end=1e18;if(SLO.add)scene.add=SLO.add;$('#late')?.remove();
if(SLO.full){if(!Q.has('shot'))ride1();else{comp.render();$('#load').remove()}}
SLO.t2=performance.now();window.READY=true;
