/* ---------- vehicles seen parked in yards and service areas (positions collected in 14a_things.js as KXP) join the parked fleet before 16c draws it ---------- */
PARKED=PARKED.concat(KXP.filter(([x,n])=>free(x,n,1.2)&&(ctrGap(x,n)[0]>1.5&&ctrGap(x,n)[1]>-1.4)&&!PARKED.some(p=>Math.hypot(p[0]-x,p[1]-n)<2.3)).map(([x,n,a])=>[x,n,a,0,0]));
console.info('filled',JSON.stringify({parked:KXP.length,refused:Object.fromEntries(Object.entries(FILLREJ).map(([k,v])=>[k,Object.values(v).reduce((a,b)=>a+b,0)]))}));
