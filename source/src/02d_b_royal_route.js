/* ---------- the way under Royal Route: ground ----------
   The laser survey is flown from above and sees only the bridge deck, so the opening below came out filled with earth. The survey itself gives the true floor:
   11.4 to 11.5 m in the outlet square just north of the bridge, 11.6 m on Wembley Park Boulevard just south of it. The floor runs level between the two.
   Clear height that leaves under the edge beams: 2.1 m. OpenStreetMap node 2521911857, on this spot: maxheight 2, "may err slightly low, but it really doesn't give
   much head clearance"; people beside the columns in Jason Bruges Studio's photographs of the Shadow Wall give 2.1 to 2.2 m.
   Bridge outline and paths: OpenStreetMap ways 1543187513, 963009531, 963009533, 1543187512, 165532214. */
const RRT=(()=>{const F=11.42,T=14.4,ID=1543187513,XW=-309.4,S_=TR.s,
 /* the foot of what is solid under the bridge, low ground on the right hand going along it: retaining wall, Shadow Wall, wing wall */
 W=[[-236,3.2],[-265.8,3],[-278.2,-6.6],[-278.2,-12]],
 K_=(x,n)=>Math.round((TR.n0-n)/S_)*TR.nx+Math.round((x-TR.x0)/S_),
 // signed distance to the walls: below nought on the low side; null where there is no wall
 side=(x,n,far=6.4)=>{if(x<-316||x>=-236||n<=-12)return null;if(x<-300)return n<8&&x<XW+6.4?XW-x:null;if(n>10)return null;let b=1e9,s=0;for(let i=1;i<4;i++){const ax=W[i-1][0],an=W[i-1][1],dx=W[i][0]-ax,dn=W[i][1]-an,L=Math.hypot(dx,dn),t=clamp(((x-ax)*dx+(n-an)*dn)/(L*L),0,1),d=Math.hypot(x-ax-dx*t,n-an-dn*t),p=((x-ax)*-dn+(n-an)*dx)/L;if(d<b-1e-6||d<b+1e-6&&Math.abs(p)>Math.abs(s)){b=d;s=p}}return b>far?null:s<0?-b:b};
 // the floor
 for(let x=-308;x<=-268;x+=4)for(let n=4;n>=-8;n-=4){const s=side(x,n,99);if(s!==null&&s>0)continue;th[K_(x,n)]=Math.round(100*(n===4&&x>-276?x===-272?11.47:11.58:n===-8?F+.04:F))}
 th[K_(-296,8)]=1162;th[K_(-228,4)]=1410;th[K_(-224,4)]=1430;/* the pavement's end at road level, the bank beside it falls away further out */
 for(let x=-276;x<=-228;x+=4)for(const n of[0,-4,-8]){const k=K_(x,n),s=side(x,n);if(x>-236||s===null||s>0)th[k]=Math.min(th[k],n===-8?1440:1420)}
 // the south pavement lies level as far as the hotel's wall; the grid point behind that wall dragged it down
 for(const x of[-328,-324,-320,-316,-312])th[K_(x,-12)]=Math.max(th[K_(x,-12)],1432);for(const x of[-332,-328,-324])th[K_(x,-8)]=Math.max(th[K_(x,-8)],1440);
 // either side of a wall the ground is read from its own level, carried on past the wall
 const LO=new Map(),HI=new Map(),nd=[];for(let x=-316;x<=-232;x+=4)for(let n=12;n>=-16;n-=4)nd.push([x,n,side(x,n)]);
 for(const[x,n,s]of nd){const v=th[K_(x,n)];if(s===null||s<0)LO.set(K_(x,n),v);if(s===null||s>=0)HI.set(K_(x,n),v)}
 for(const[M_,lo]of[[LO,1],[HI,0]]){const add=[];for(const[x,n]of nd){const k=K_(x,n);if(M_.has(k))continue;let a=0,w=0;for(const[X,N,s]of nd){const d=Math.hypot(X-x,N-n);if(d>9||s===null||(s<0)!==!!lo)continue;const q=1/(d*d*d);a+=th[K_(X,N)]*q;w+=q}add.push([k,w?a/w:th[k]])}for(const[k,v]of add)M_.set(k,v)}
 const on=(M_,x,n)=>{const fx=(x-TR.x0)/S_,fz=(TR.n0-n)/S_,i=Math.floor(fx),j=Math.floor(fz),u=fx-i,v=fz-j,k=j*TR.nx+i,g=q=>M_.get(q)??th[q],b=g(k+TR.nx),d=g(k+1);return(u+v<=1?g(k)+(d-g(k))*u+(b-g(k))*v:g(k+TR.nx+1)+(b-g(k+TR.nx+1))*(1-u)+(d-g(k+TR.nx+1))*(1-v))/100},
  L=(x,n)=>on(LO,x,n),H=(x,n)=>on(HI,x,n),near=(x,n)=>{const s=side(x,n);return s===null?null:{s,lo:L(x,n),hi:H(x,n),L,H}};
 {const a=YARD.near,b=yardH;YARD.near=(x,n)=>a(x,n)||near(x,n);yardH=(x,n)=>{if(x>-316&&x<-236&&n>-12&&n<10){const s=side(x,n);if(s!==null)return s<0?L(x,n):H(x,n)}return b?b(x,n):undefined}}
 // the survey hung the pavements of the bridge over the outlet's roof and stairs beside it: they lie on the deck
 const O=pts(D.decks.find(d=>d.i===ID).p),in_=(x,n)=>x>-311&&x<-225.4&&n>-9&&n<6.2&&(inPoly(O,x,n)||x<-310||x>-228),rib=r=>r.r.every((v,i)=>i%3||in_(v,r.r[i+1]));
 for(const r of D.ribs)if(rib(r)&&r.c!=='service')for(let i=2;i<r.r.length;i+=3)r.r[i]=T;
 // the fence mapped along the deck's edge is the parapet above, not a fence across the way below
 {const f=PLW.find(o=>o.i===972591530);if(f){f.p=[-184,7,-221.1,6,-227.6,5.9]}
 /* west of the bridge the north pavement runs on at road level behind that fence, above the outlet's sunken strip (survey: 14.4 m on the road, 12.2 m beside the building). On the four-metre grid it slid down the slope:
    it is carried as its own strip, with the edge wall and railing where the fence is mapped */
 const P=[],Y=[];for(let x=-310.1;x>=-366;x-=4){const n=1.8+(x+310.6)*.0275;P.push(x,n);Y.push(x,n,Math.max(hT(x,-2.4),hT(x,-1.4),hT(x,-.6))-.03)}D.ribs.push({c:'footway',nm:'Royal Route',w:2.5,o:0,L:'',p:P,r:Y,solid:1})}
 // the boulevard's line passes between two pairs of columns
 for(const l of D.lines)if(l.c==='pedestrian'&&l.nm==='Wembley Park Boulevard')for(let i=0;i<l.p.length;i+=2)if(Math.hypot(l.p[i]+289.1,l.p[i+1]+4.1)<.5)l.p.splice(i,2,-287.7,-6.6,-285.1,2.5);
 return{F,T,ID,XW,W,O,rib,L,H,/* row n, columns x: spacing and offset scaled off the photographs */NC:[2.5,[-274.6,-281.6,-288.6,-295.6,-302.6]],SC:[-6.6,[-291.2,-298.2,-305.2]],/* nothing is set down in the way itself: the photographs show none */bare:(x,n)=>x>-309.6&&x<-265&&n>-11&&n<9||x>-284&&x<-276.6&&n>-13.5&&n<-7,in:(x,n)=>x>-309.6&&x<-264&&n>-9&&n<4.6&&inPoly(O,x,n)}})();
