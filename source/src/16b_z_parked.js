/* ---------- vehicles seen parked in yards and service areas (positions collected in 14a_things.js as KXP) join the parked fleet before 16c draws it ---------- */
const hitCar=(a,b)=>{const dx=b[0]-a[0],dn=b[1]-a[1],c=Math.cos(a[2]),q=Math.sin(a[2]);return Math.abs(dx*c+dn*q)<6&&Math.abs(-dx*q+dn*c)<2.15};
{for(let i=0;i<KXP.length;i++)if(KXP.slice(0,i).some(k=>k&&(hitCar(k,KXP[i])||hitCar(KXP[i],k))))KXP[i]=null;const L=KXP.filter(k=>k&&!pNear(k[0],k[1],1.5));KXP.length=0;KXP.push(...L.filter(k=>!PARKED.some(p=>Math.hypot(p[0]-k[0],p[1]-k[1])<9&&(hitCar(p,k)||hitCar(k,p)))))}
PARKED=PARKED.concat(KXP.filter(([x,n])=>free(x,n,1.2)&&(g=>g[0]>1.6&&(g[2]>2||g[2]>8.9)&&g[1]>-.62)(ctrGap(x,n))&&!PARKED.some(p=>Math.hypot(p[0]-x,p[1]-n)<2.3)).map(([x,n,a,up])=>[x,n,a,0,up||0]));
// nobody leaves a car on double yellow lines or across a bus stop
PARKED=PARKED.filter(p=>!YLN.some(q=>Math.abs(q[0]-p[0])<3.2&&Math.abs(q[1]-p[1])<3.2)&&!CAGES.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<11));
console.info('filled',JSON.stringify({parked:KXP.length,refused:Object.fromEntries(Object.entries(FILLREJ).map(([k,v])=>[k,Object.values(v).reduce((a,b)=>a+b,0)]))}));
