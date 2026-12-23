/* ---------- stairs and terraces are solid: nobody rides, walks or stands inside one ---------- */
for(const d of decks){let a=1e9,b=-1e9,c=1e9,e=-1e9;for(const p of d.o){a=Math.min(a,p.x);b=Math.max(b,p.x);c=Math.min(c,p.y);e=Math.max(e,p.y)}d.bb=[a,b,c,e]}
// true when (x,n) at height y would be buried in a staircase or terrace
function underDeck(x,n,y,all){for(const d of decks){if(!d.s||d.open&&!all)continue;const q=d.bb;if(x<q[0]||x>q[1]||n<q[2]||n>q[3]||!inPoly(d.o,x,n)||d.h&&d.h.some(h=>inPoly(h,x,n)))continue;if(d.y(x,n)>y+.7)return true}return false}
// does a walking route pass through one at ground level?
const buriedLine=l=>{for(let i=2;i<l.p.length;i+=2){const ax=l.p[i-2],an=l.p[i-1],dx=l.p[i]-ax,dn=l.p[i+1]-an,L=Math.hypot(dx,dn);for(let t=0;t<=L;t+=1.5){const x=ax+dx*t/(L||1),n=an+dn*t/(L||1),w=l.w/2;if([[0,0],[w,0],[-w,0],[0,w],[0,-w]].some(([u,v])=>underDeck(x+u,n+v,hT(x+u,n+v),1)))return true}}return false};
