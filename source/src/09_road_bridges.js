/* ---------- road bridges ---------- */
const ribs=[],PSD={q:[],quad(...a){this.q.push(a)}};/* side walls of the raised path, handed to the bridge's concrete */
const BQ=BRDG.o,BQT=[[-58,713],[-44,719],[-32.3,722.5],[-23.2,731],[-15.1,738.3],[-5,747],[4,760],[9,770],[16,783],[22,795],[9,801],[-3,786],[-9,779],[-19.4,769.9],[-25,765],[-32.1,758.6],[-40.6,751.1],[-59,736],[-70,724]].map(p=>new THREE.Vector2(...p));// BQT: the deck as first drawn, only for what was planted and fenced round it
const bridgeY=BRDG.y;
// does another road or path go on past this edge at the same level (asked half a metre outside it)? Then there is no railing
const joins=(r,x,n,y)=>D.ribs.some(o=>{if(o===r)return false;const q=o.r,w=(o.w+(o.c==='primary'?4.4:0))/2+.1;for(let i=3;i<q.length;i+=3){const dx=q[i]-q[i-3],dn=q[i+1]-q[i-2],t=clamp(((x-q[i-3])*dx+(n-q[i-2])*dn)/(dx*dx+dn*dn||1),0,1);if(Math.hypot(x-q[i-3]-dx*t,n-q[i-2]-dn*t)<w&&Math.abs(lerp(q[i-1],q[i+2],t)-y)<.9)return true}return false});
for(const r of D.ribs){if(r.own){if(r.solid)ribs.push({q:r.r,w:7.5});continue}{let a=0;for(let i=0;i<r.r.length;i+=3)a+=inPoly(BQ,r.r[i],r.r[i+1]);if(a>r.r.length/3*.6)continue}if(r.nm===''&&r.c==='pedestrian')continue;const q=r.r;if(q.length<6)continue;const w=r.w+(r.c==='primary'?4.4:0),L=[],Rr=[];const foot=r.c==='footway';
 for(let i=0;i<q.length;i+=3){const a=Math.max(0,i-3),b=Math.min(q.length-3,i+3),dx=q[b]-q[a],dn=q[b+1]-q[a+1],l=Math.hypot(dx,dn)||1;L.push([q[i]-dn/l*w/2,q[i+2]+(foot?.16:.06),q[i+1]+dx/l*w/2]);Rr.push([q[i]+dn/l*w/2,q[i+2]+(foot?.16:.06),q[i+1]-dx/l*w/2])}
 const col=foot?K('#c9c4ba'):K('#3f4043');ribs.push({q,w,h:foot?.16:.07});
 /* a raised path that begins or ends in the air has an end wall as well as side walls */for(const e of[0,L.length-1]){const a=L[e],b=Rr[e];if((r.solid||foot&&a[2]>645&&a[2]<750&&Math.abs(a[0]+20)<30)&&a[1]-hT(a[0],a[2])>.6&&b[1]-hT(b[0],b[2])>.6)SOLQ.push([a[0],a[2],b[0],b[2],.16,-99,Math.min(a[1],b[1])-.45])}
 /* one that ends against a building, its deck just under the edge of the roof: the edge is a step nobody rides over, and a roof carries nobody */if(!r.solid)for(const[e,d]of[[0,1],[L.length-1,-1]]){const a=L[e],b=Rr[e],i=e*3,j=i+d*3,l=Math.hypot(q[i]-q[j],q[i+1]-q[j+1])||1,x=q[i]+(q[i]-q[j])/l*.9,n=q[i+1]+(q[i+1]-q[j+1])/l*.9,y=a[1];for(const[B,o]of BGR.get(Math.floor(x/20)*5000+Math.floor(n/20))||[])if(B.b<y-2&&B.t>y&&B.t<y+.6&&inPoly(o,x,n))SOLQ.push([a[0],a[2],b[0],b[2],.07,y-.5,Math.max(B.t,y+.4)])}
 for(let i=1;i<L.length;i++){const f=(p,d=0)=>[p[0],p[1]-d,-p[2]];DK.quad(f(Rr[i-1]),f(Rr[i]),f(L[i]),f(L[i-1]),col);if(RRT.rib(r))continue;/* lies on the deck of Royal Route bridge */for(const[P,s]of[[L,1],[Rr,-1]]){const a=P[i-1],b=P[i];const ll=Math.hypot(b[0]-a[0],b[2]-a[2])||1;const sr=r.solid||foot&&a[2]>645&&a[2]<750&&Math.abs(a[0]+20)<30,ga=(sr&&(a[1]-hT(a[0],a[2])>.6&&SOLQ.push([a[0],a[2],b[0],b[2],.16,-99,Math.min(a[1],b[1])-.45]),a[1]-hT(a[0],a[2])>.4&&SOLQ.push([a[0],a[2],b[0],b[2],.07,Math.min(a[1],b[1])-.3,Math.max(a[1],b[1])+1.2])),sr)?a[1]-hT(a[0],a[2])+.4:1.1,gb=sr?b[1]-hT(b[0],b[2])+.4:1.1;if(sr&&railD((a[0]+b[0])/2,(a[2]+b[2])/2)<9)rWall(RCLD,a[0],a[2],b[0],b[2],(x,n)=>{const L=Math.hypot(b[0]-a[0],b[2]-a[2])||1;return lerp(a[1],b[1],clamp(Math.hypot(x-a[0],n-a[2])/L,0,1))},(x,n)=>hT(x,n)-.4,K('#8f8b82'));else if(sr||a[1]-hT(a[0],a[2])>1.6)s>0?(r.st?PSD:DK).quad(f(a),f(b),f(b,gb),f(a,ga),K(r.st?'#a39d91':'#bdb8ad')):(r.st?PSD:DK).quad(f(b),f(a),f(a,ga),f(b,gb),K(r.st?'#a39d91':'#bdb8ad'));if(!foot&&s>0&&a[1]-hT(a[0],a[2])>3.4){const A=Rr[i-1],B=Rr[i];RINT.quad(f(a,1.12),f(b,1.12),f(B,1.12),f(A,1.12),K('#77756f'))}if(sr){tube(v(a[0],a[1]+1.05,a[2]),v(b[0],b[1]+1.05,b[2]),.045);tube(v(a[0],a[1],a[2]),v(a[0],a[1]+1.05,a[2]),.03)}
   if((!foot||!sr)&&a[1]-hT(a[0],a[2])>1.6&&!joins(r,(a[0]+b[0])/2-(b[2]-a[2])/ll*s*.5,(a[2]+b[2])/2+(b[0]-a[0])/ll*s*.5,(a[1]+b[1])/2)){if(!sr)SOLQ.push([a[0],a[2],b[0],b[2],.07,Math.min(a[1],b[1])-.5,Math.max(a[1],b[1])+1.2]);tube(v(a[0],a[1]+1.1,a[2]),v(b[0],b[1]+1.1,b[2]),.05);tube(v(a[0],a[1]+.15,a[2]),v(b[0],b[1]+.15,b[2]),.04);const l=Math.hypot(b[0]-a[0],b[2]-a[2]);for(let k=0;k<l;k+=.45){const t=k/l;tube(v(lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)),v(lerp(a[0],b[0],t),lerp(a[1],b[1],t)+1.1,lerp(a[2],b[2],t)),.018)}}}}}
// the two abutments under Bobby Moore Bridge
SOLQ.push([-32.3,722.5,-40.6,751.1,.3,-99,5.6],[-15.1,738.3,-19.4,769.9,.3,-99,5.9]);
/* what 16c needs too: the two screens as t metres along, h over the deck, d out; and the stair west of the opening: steps [from n, to n, height], the wall beside it [n, top] */
const MOOREB=[[[-32.3,722.5],[-15.1,738.3],.9,20.912,-1.47],[[-19.4,769.9],[-40.6,751.1],1.1,26.313,-1.62]].map(([a,b,t0,L,lo],i)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),X=(b[0]-a[0])/l,N=(b[1]-a[1])/l;return{t0,L,lo,hi:lo+(i?2.607:2.443),N:[N,0,X],at:(t,h,d)=>{const x=a[0]+X*t,n=a[1]+N*t;return[x+N*d,bridgeY(x,n)+h,-(n-X*d)]}}});
const MSTAIR=(()=>{const g=.82,top=5.32,st=[],r=(top-g)/27;for(let i=0;i<27;i++){const n=706.9+i*.33+Math.floor(i/9)*1.5;st.push([n,n+(i%9===8?1.83:.33),g+(i+1)*r])}st[26][1]=718.9;const e=.42,wall=[[705.9,g+e]];for(let k=0;k<3;k++){wall.push([st[k*9][0]+.1,g+k*9*r+e],[st[k*9+8][0]+.1,g+(k*9+9)*r+e])}wall.push([722.3,top+e]);return{x:-33.25,st,wall,top}})();
// tiled murals where the footways climb beside Olympic Way
for(const r of D.ribs){if(r.c!=='footway')continue;const q=r.r;for(const sd of[1,-1])for(let i=3;i<q.length;i+=3){const a=[q[i-3],q[i-2]],b=[q[i],q[i+1]],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<.6||a[1]<640||a[1]>735||Math.abs(a[0]-owX(a[1]))>30)continue;const nx=(b[1]-a[1])/l*sd,nn=-(b[0]-a[0])/l*sd,w=r.w/2+.05,m=[(a[0]+b[0])/2+nx*w,(a[1]+b[1])/2+nn*w];if((owX(m[1])-m[0])*nx+0<=0||Math.abs(nx)<.5)continue;if(inPoly(BQT,(a[0]+b[0])/2,(a[1]+b[1])/2))continue;/* this one crosses on the bridge: below it the way is open, no wall hangs down there */const A=[a[0]+nx*w,a[1]+nn*w],B=[b[0]+nx*w,b[1]+nn*w],ga=hT(...A)+.12,gb=hT(...B)+.12,ta=Math.min(q[i-1]+.1,ga+4),tb=Math.min(q[i+2]+.1,gb+4);if(ta-ga<.5&&tb-gb<.5)continue;
  const s=sd*Math.sign(1),u0=RMUR.u,u1=u0+l/40;/* tiles 23 cm: seventeen courses fill the four metres of the wall */RMUR.u=u1;const P=[[A[0],ga,-A[1]],[B[0],gb,-B[1]],[B[0],Math.max(tb,gb),-B[1]],[A[0],Math.max(ta,ga),-A[1]]],U_=[[u0,0],[u1,0],[u1,(Math.max(tb,gb)-gb)/4],[u0,(Math.max(ta,ga)-ga)/4]];for(const k of[0,1,2,0,2,3]){RMUR.P.push(...P[k]);RMUR.U.push(s>0?1-U_[k][0]:U_[k][0],.5+U_[k][1]*.5)}}}
flushTint('#1c1e20');
{ // Bobby Moore Bridge: deck edges read off the 1 m laser grid, a wide screen on either parapet, coloured light panels in the way under it
 /* the light panels' picture: 280 x 26 dots, drifting colour */const tDots=(()=>{const[c,g]=canv(1120,104);g.fillStyle='#5a4ab0';g.fillRect(0,0,1120,104);['#e2364e','#2b56e0','#f0ece6','#7d3fc8','#f08a34','#2f7de8','#d63a86','#f4e6d0','#3a3fd0','#e8582e','#8a55d8','#e9f0ff'].forEach((k,i)=>{for(const o of[-1120,0,1120]){const x=i*93+o+20,y=i%3*46,G=g.createRadialGradient(x,y,0,x,y,95);G.addColorStop(0,k);G.addColorStop(1,k+'00');g.fillStyle=G;g.fillRect(x-95,0,190,104)}});g.fillStyle='rgba(8,8,14,.62)';for(let i=0;i<1120;i+=4)g.fillRect(i,0,1,104);for(let i=0;i<104;i+=4)g.fillRect(0,i,1120,1);const t=tex(c);t.wrapS=THREE.RepeatWrapping;return t})();
 const y=bridgeY,tq=K('#8f8b83'),cc=K('#c4beb2'),fas=new Soup();
 // Underpass, pale metal panels with diagonal lines of light (At London
 // 2025 821). Both panels at a joint share the surveyed lip and grade.
 // Stepping their lengths to whole metres left the edge of one exposed
 // through the ceiling of its neighbour at the station mouth.
 {
  const ax=.79,an=.61,m=ax*ax+an*an;
  const coords=chain=>chain.map(([x,n])=>[((x+28)*ax+(n-745)*an)/m,(-(x+28)*an+(n-745)*ax)/m]);
  const east=coords(BRDG.E),west=coords(BRDG.W);
  const end=(chain,u)=>{
   for(let j=1;j<chain.length;j++){
    const [a,l]=chain[j-1],[b,r]=chain[j];
    if(u>=a&&u<=b)return lerp(l,r,(u-a)/(b-a));
   }
  };
  const point=(u,t,h=0)=>{
   const x=-28+ax*u-an*t,n=745+an*u+ax*t;
   return[x,y(x,n)-1.50-h,-n];
  };
  const edge=u=>[point(u,end(east,u)),point(u,end(west,u))];
  const dark=K('#666769'),paint=K('#8d8c8a'),warm=K('#fff4e0');
  let a=edge(-12.75);
  for(let k=-7;k<=7;k++){
   const u=k*1.7,stop=u+.85;
   // The actual edge bends in two places on each side.
   const cuts=[...east,...west].map(p=>p[0]).filter(v=>v>u-.84&&v<stop-.01).sort((a,b)=>a-b);
   cuts.push(k===7?stop:stop-.009);
   for(const v of cuts){
    const b=edge(v);
    RINT.quad(a[0],a[1],b[1],b[0],paint);
    a=b;
   }
   if(k!==7){
    const b=edge(stop+.009);
    RINT.quad(a[0],a[1],b[1],b[0],dark);
    a=b;
   }
   if(k%3===0)for(const s of[-1,1]){
    const t=.5*(end(east,u)+end(west,u))+s*4.4;
    const lamp=(i,j)=>point(u+2.30*i,t+2*i+.035*j,.023);
    RAIL_LIT.quad(lamp(-1,-1),lamp(1,-1),lamp(1,1),lamp(-1,1),warm);
   }
  }
 }
 decks.push({o:BQ,y:BRDG.top});
 /* railing on a concrete edge: the east side as far as the brick parapet, the west side as far as the steps' wall (both in 09i_b) */for(const[P,i]of[...BRDG.E.slice(0,BRDG.RE).map((p,i)=>[[p,BRDG.E[i+1]],i]),...BRDG.W.slice(0,5).map((p,i)=>[[BRDG.W[i+1],p],i+20])]){const[a,b]=(i===5?[NER.xy(NER.ue(NER.FW),NER.FW),P[1]]:P).map(p=>new THREE.Vector2(...p)),pa=y(a.x,a.y),pb=y(b.x,b.y),open=i===2||i===3||i>21&&i<25,f=(p,yy)=>[p.x,yy,-p.y],ga=hT(a.x,a.y)-1,gb=hT(b.x,b.y)-1;if(i===4||!open&&pa-ga<1.8&&pb-gb<1.8)continue;
  if(open)fas.quad(f(a,pa-1.45),f(b,pb-1.45),f(b,pb-.7),f(a,pa-.7),tq);else rWall(fas,a.x,a.y,b.x,b.y,(x,n)=>y(x,n)-.7,(x,n)=>hT(x,n)-1,K('#a39d91'),K('#8d877c'),.95);{const nx=(b.y-a.y)/Math.hypot(b.x-a.x,b.y-a.y),nn=-(b.x-a.x)/Math.hypot(b.x-a.x,b.y-a.y),o=(p,yy,q)=>[p.x+nx*q,yy,-p.y-nn*q];fas.quad(o(a,pa-.7,.1),o(b,pb-.7,.1),o(b,pb+.42,.1),o(a,pa+.42,.1),cc);fas.quad(o(a,pa+.42,.18),o(b,pb+.42,.18),o(b,pb+.52,.18),o(a,pa+.52,.18),K('#d6d1c5'));fas.quad(o(a,pa+.52,.18),o(b,pb+.52,.18),o(b,pb+.52,-.35),o(a,pa+.52,-.35),K('#d6d1c5'));fas.quad(o(a,pa+.42,.1),o(b,pb+.42,.1),o(b,pb+.42,.18),o(a,pa+.42,.18),K('#6e6a62'));fas.quad(o(b,pb,-.35),o(a,pa,-.35),o(a,pa+.52,-.35),o(b,pb+.52,-.35),cc)}
  tube(v(a.x,pa+1.45,a.y),v(b.x,pb+1.45,b.y),.05);const L=Math.hypot(b.x-a.x,b.y-a.y);tube(v(a.x,pa+.62,a.y),v(b.x,pb+.62,b.y),.03);for(let k=0,j=0;k<L;k+=.19,j++){const t=k/L,x=lerp(a.x,b.x,t),n=lerp(a.y,b.y,t),h=lerp(pa,pb,t),P=j%10===0;tube(v(x,h+.45,n),v(x,h+(P?1.55:1.45),n),P?.045:.011)}rSolid(a.x,a.y,b.x,b.y,.45,(pa+pb)/2);if(!open)rSolid(a.x,a.y,b.x,b.y,.3)}
 /* the screens (Brent Council, appendix 3 on the Bobby Moore Bridge screens): 20.912 x 2.443 m to Olympic Way, 26.313 x 2.607 m to the station. Here their dark boxes; the pictures are in 16c */
 for(const S of MOOREB){
  const P=(t,h,d)=>S.at(t,h,d),c=K('#0d0e10');
  const q=(...k)=>fas.quad(...k.map(z=>P(...z)),c);
  const [u,w,l,h]=[S.t0,S.t0+S.L,S.lo,S.hi];
  q([u,l,.44],[w,l,.44],[w,h,.44],[u,h,.44]);
  q([u,h,.44],[w,h,.44],[w,h,.1],[u,h,.1]);
  q([u,l,.1],[u,l,.44],[u,h,.44],[u,h,.1]);
  q([w,l,.44],[w,l,.1],[w,h,.1],[w,h,.44]);
  // Silver lower return and rear closure. Six sections keep the screen
  // tight to the lamps in 16c as the deck climbs.
  const silver=K('#a8a7a3'),back=K('#83878a');
  for(let i=0;i<6;i++){
   const a=lerp(u,w,i/6),b=lerp(u,w,(i+1)/6);
   fas.quad(P(a,l,.05),P(b,l,.05),P(b,l,.44),P(a,l,.44),silver);
   fas.quad(P(b,l+.014,.05),P(a,l+.014,.05),P(a,l+.50,.05),P(b,l+.50,.05),back);
  }
 }
 /* the stair from Olympic Way up to Bridge Road (mapped, 12 m long, 3 m wide): three flights of nine with yellow nosings, a concrete wall on the uphill side, on the other a stepped wall whose tiles are in 16c */
 {const X=MSTAIR.x,sx=MSTAIR.st,c=K('#3f3d39'),t_=K('#8b867d');sx.forEach(([n0,n1,h],i)=>{fas.box(X,(n0+n1)/2,.2,3,n1-n0,h-.2,0,i%9===8?t_:c);fas.box(X,n0+.02,h-.03,2.9,.05,.035,0,i%9%8?K('#b8943a'):K('#cbc7bb')/* the first and last edge of a flight are pale */)});
  const W=MSTAIR.wall;for(let i=1;i<W.length;i++){const[a,p]=W[i-1],[b,r]=W[i],f=(x,h,n)=>[x,h,-n],x0=X+1.5,x1=x0+.3,cw=K('#6f7a84'),tp=K('#9d988c');fas.quad(f(x1,.2,a),f(x1,.2,b),f(x1,r,b),f(x1,p,a),cw);fas.quad(f(x0,.2,b),f(x0,.2,a),f(x0,p,a),f(x0,r,b),c);fas.quad(f(x0-.03,p,a),f(x1+.04,p,a),f(x1+.04,r,b),f(x0-.03,r,b),tp)}
  {const f=(x,h)=>[x,h,-W[0][0]],h=W[0][1];fas.quad(f(X+1.5,.2),f(X+1.8,.2),f(X+1.8,h),f(X+1.5,h),c)}
  const T=MSTAIR.top;fas.box(X-3.1,713.9,.2,3.2,15.8,T-.2,0,K('#a39d91'));fas.box(X-3.25,713.9,T-.02,2.5,15.4,.05,0,K('#4a5232'));fas.box(X,720.6,.2,3,3.6,T-.2,0,t_);
  SOLQ.push([X-1.75,706.4,X-1.75,722,.2,-99,T+1],[X+1.65,W[0][0],X+1.65,722.4,.18,-99,T+1],[X-4.6,706.1,X-1.7,706.1,.15,-99,T+1],[X-4.7,706.4,X-4.7,717,.15,-99,T+1]);ribs.push({q:[X,706.7,hT(X,706.7),...sx.filter((_,i)=>i%9>6||!(i%9)).flatMap(([n0,n1,h],i)=>i%3===0?[X,n0,h-.1]:i%3===1?[X,n1,h]:[X,n1,h]),X,722.4,T],w:3,h:0});
  // steel handrails up both walls and in the middle
  flushTint('#202224');  for(const o of[-1.42,.0,1.42]){let p=null;for(let i=0;i<sx.length;i++){const[n0,n1,h]=sx[i];if(i%9&&i%9<7)continue;for(const n of i%9===8?[n0,n1]:[n0]){const r=v(X+o,h+.95,n);if(p)tube(p,r,.028);p=r;tube(v(X+o,h,n),r,.022)}}}
  for(let n=706.4;n<722;n+=1.95){tube(v(X-1.75,T,n),v(X-1.75,T+1.1,n),.022);if(n+1.95<722.2)for(const h of[.4,.75,1.1])tube(v(X-1.75,T+h,n),v(X-1.75,T+h,n+1.95),h>1?.03:.012)}flushTint('#a4a9ab')}
 for(const[a,b,s]of[[[-32.3,722.5],[-40.6,751.1],1],[[-15.1,738.3],[-19.4,769.9],-1]]){const g0=hT(...a)-.5,g1=hT(...b)-.5;fas.quad([a[0],g0,-a[1]],[b[0],g1,-b[1]],[b[0],y(...b)-1.4,-b[1]],[a[0],y(...a)-1.4,-a[1]],K('#8d877c'));// illuminated panels, except the middle of the east wall, where the tiled football scene is on show
  const L=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/L,dn=(b[1]-a[1])/L,ry=Math.atan2(dn,dx)+(s<0?Math.PI:0),fx=Math.sin(ry)*.10,fz=Math.cos(ry)*.10,h=t=>lerp(g0,g1,t/L)+.75;
  const pan=(t0,t1)=>{const t=(t0+t1)/2,g_=new THREE.PlaneGeometry(t1-t0,2.6),m=new THREE.Mesh(g_,new THREE.MeshBasicMaterial({map:tDots,side:2}));/* coarse dots of soft colour that move on by one dot at a time */{const u=g_.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,(t0+u.getX(i)*(t1-t0))/28,u.getY(i))}m.position.set(a[0]+dx*t+fx,h(t)+1.3,-(a[1]+dn*t)+fz);m.rotation.y=ry;m.rotation.z=Math.atan2(g1-g0,L)*(s<0?-1:1);tunnelLED.push(m);scene.add(m)};
  /* what the panels throw on the paving before them: a cool light, three metres deep; before the tiles the warm one of their own lamps (p013, p046) */
  {const T=U.uLight.value,im=T.image,g=im.getContext('2d'),k=im.width/GW;g.save();g.globalCompositeOperation='lighter';for(let t=1.6;t<L-1;t+=1.5){const warm=s<0&&Math.abs(t-L/2)<6.3,X=(a[0]+dx*t+(s>0?dn:-dn)*1.2-TR.x0)*k,Y=(TR.n0-a[1]-dn*t+(s>0?dx:-dx)*1.2)*k,r=3.6*k,G=g.createRadialGradient(X,Y,0,X,Y,r),c=warm?'150,140,110':'105,140,215';G.addColorStop(0,`rgba(${c},.30)`);G.addColorStop(.45,`rgba(${c},.13)`);G.addColorStop(1,`rgba(${c},0)`);g.fillStyle=G;g.fillRect(X-r,Y-r,2*r,2*r)}g.restore();T.needsUpdate=true}
  if(s>0)pan(.8,L-.8);else{const w=9.4,t0=(L-w)/2,t1=t0+w;pan(.8,t0-.25);pan(t1+.25,L-.8);const P=[t0,t1].flatMap(t=>[[a[0]+dx*t+fx,h(t),-(a[1]+dn*t)+fz],[a[0]+dx*t+fx,h(t)+2.6,-(a[1]+dn*t)+fz]]),q=[P[0],P[2],P[3],P[1]],U_=[[.485,0],[0,0],[0,.5],[.485,.5]];for(const k of[0,1,2,0,2,3]){RMUR.P.push(...q[k]);RMUR.U.push(...U_[k])}}}
 for(const q of PSD.q)fas.quad(...q);/* North End Road's side walls, drop on the right hand, with a low upstand the railings stand on (railings in 09i_c) */for(const[a,b,h]of NER.walls=(()=>{const O=[],F=NER.FW;for(const g of[-1,1]){let p=g<0?NER.S0:NER.xy(NER.ue(F),F);for(let u=NER.uv(...p)[0];u<NER.U1;){u=Math.min(NER.U1,u+2);const q=NER.xy(u,g*F),m=NER.xy(u-1,g*(F+.4)),d=NER.top(...m)-hT(...m);if(d>.3)O.push(g<0?[p,q,d]:[q,p,d]);p=q}}return O})()){const L=Math.hypot(b[0]-a[0],b[1]-a[1]),X=(b[1]-a[1])/L,N_=-(b[0]-a[0])/L,t=NER.top,f=(p,o,z)=>[p[0]+X*o,z,-p[1]-N_*o],ya=t(...a),yb=t(...b);fas.quad(f(a,0,hT(...a)-.6),f(b,0,hT(...b)-.6),f(b,0,yb+.1),f(a,0,ya+.1),K('#a39d91'));fas.quad(f(a,0,ya+.1),f(b,0,yb+.1),f(b,-.24,yb+.1),f(a,-.24,ya+.1),K('#d6d1c5'));fas.quad(f(b,-.24,yb-.02),f(a,-.24,ya-.02),f(a,-.24,ya+.1),f(b,-.24,yb+.1),cc)}
 scene.add(fas.mesh(finishM('concrete',0xffffff,.86)));flushTint('#202224');/* the plaque hangs in the middle of the tiled picture (At London 2025 822) */{const n=754.1,x=-17.25;RSG.put(RSGN.moore,x-.14,hT(x-1,n)+1.75,n-.04,Math.atan2(31.6,-4.3)+Math.PI,.9,.62,true)}}
/* White Horse Bridge at Wembley Stadium station: a pale paved deck from the square over the tracks, two broad sculpted ribs, canopy hoops down each side, steel light columns */
{const wh=K('#dedbd2'),y=whY,o=WHD.slice();if(THREE.ShapeUtils.isClockWise(o))o.reverse();
 // the deck follows its own gentle camber, so it is laid as a fine grid clipped to the outline
 {const q=[];for(const t of THREE.ShapeUtils.triangulateShape(o,[])){const S=[t.map(i=>[o[i].x,o[i].y])];while(S.length){const T=S.pop(),e=[0,1,2].map(i=>Math.hypot(T[i][0]-T[(i+1)%3][0],T[i][1]-T[(i+1)%3][1])),m=e.indexOf(Math.max(...e));if(e[m]>9){const a=T[m],b=T[(m+1)%3],c=T[(m+2)%3],h=[(a[0]+b[0])/2,(a[1]+b[1])/2];S.push([a,h,c],[h,b,c])}else q.push(T)}}for(const T of q){DK.tri(...T.map(p=>[p[0],y(...p),-p[1]]),K('#f6f1e6'));const c=[(T[0][0]+T[1][0]+T[2][0])/3,(T[0][1]+T[1][1]+T[2][1])/3];if(y(...c)-hT(...c)>2)RINT.tri(...[T[0],T[2],T[1]].map(p=>[p[0],y(...p)-1.15,-p[1]]),K('#a7a59e'))}}
 decks.push({o,y});
 for(let i=0;i<o.length;i++){const a=o[i],b=o[(i+1)%o.length],L=Math.hypot(b.x-a.x,b.y-a.y),N=Math.max(1,Math.round(L/2)),P=t=>[lerp(a.x,b.x,t),lerp(a.y,b.y,t)],over=e=>railD(...e)<11;for(let k=0;k<N;k++){const p=P(k/N),q=P((k+1)/N),m=P((k+.5)/N),yp=y(...p),yq=y(...q),g=hT(...m),f=(e,h)=>[e[0],h,-e[1]],ov=railD(...m)<6.2;
   ov?RSTL.quad(f(p,yp-1.25),f(q,yq-1.25),f(q,yq+.08),f(p,yp+.08),wh):DK.quad(f(p,hT(...p)-.6),f(q,hT(...q)-.6),f(q,yq),f(p,yp),K('#d9d4c8'));
   if(!ov&&y(...m)-g>.7)SOLQ.push([p[0],p[1],q[0],q[1],.12,-99,Math.min(yp,yq)-.45]);
   if(y(...m)-g>.55){tube(v(p[0],yp+1.1,p[1]),v(q[0],yq+1.1,q[1]),.028);for(const h of[.3,.55,.8])tube(v(p[0],yp+h,p[1]),v(q[0],yq+h,q[1]),.010);tube(v(p[0],yp,p[1]),v(p[0],yp+1.1,p[1]),.026);const near=Math.hypot(b.x-a.x,b.y-a.y)<.2;if(!near)rSolid(p[0],p[1],q[0],q[1],.4,y(...m))}}}
 flushTint('#a9adae');
 // buff bands in the paving, fanning out from the bridge
 for(let k=0;k<7;k++){const a0=-.35+k*.22,p=[-383-k*.6,-186+k*1.0];for(let t=2;t<62;t+=1.5){const q=[p[0]+Math.cos(a0)*t,p[1]+Math.sin(a0)*t],e=[p[0]+Math.cos(a0)*(t+1.5),p[1]+Math.sin(a0)*(t+1.5)];if(![q,e].every(z=>inPoly(o,z[0],z[1])))continue;const X=-Math.sin(a0)*.3,Z=Math.cos(a0)*.3,f=(z,s)=>[z[0]+X*s,y(...z)+.02,-(z[1]+Z*s)];DK.quad(f(q,-1),f(e,-1),f(e,1),f(q,1),K('#f0d9a6'))}}
 const E=[[[-373.7,-185.9],[-412.6,-211.4]],[[-401.3,-185],[-434.8,-210.9]]];E.forEach(([a,b],e)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/L,(b[1]-a[1])/L],n0=[-d[1],d[0]],c0=E[1-e][0],ls=((a[0]-c0[0])*n0[0]+(a[1]-c0[1])*n0[1])>0?1:-1,O=[n0[0]*ls,n0[1]*ls],N=44,C_=[];
  // rib: a flat-sided box, deep and wide at the feet, slim at the crown, leaning outward
  for(let i=0;i<=N;i++){const t=i/N,h=4*t*(1-t),Y=y(...a)-3.4+h*16.8,le=.55+(Y-12.4)*.16,u=lerp(-3.2,L+3.2,t);C_.push([a[0]+d[0]*u+O[0]*le,Y,a[1]+d[1]*u+O[1]*le,lerp(1.75,.95,h),lerp(.85,.5,h)])}
  const R_=C_.map((c,i)=>{const p=C_[Math.max(0,i-1)],q=C_[Math.min(N,i+1)],T=new V3(q[0]-p[0],q[1]-p[1],-(q[2]-p[2])).normalize(),S=new V3(O[0],.16,-O[1]).normalize(),U_=new V3().crossVectors(S,T).normalize(),P0=new V3(c[0],c[1],-c[2]);return[[1,1],[1,-1],[-1,-1],[-1,1]].map(([s,w])=>P0.clone().addScaledVector(U_,s*c[3]/2).addScaledVector(S,w*c[4]/2).toArray())});
  for(let i=1;i<=N;i++)for(let k=0;k<4;k++){const m=(k+1)%4;RSTL.quad(R_[i-1][k],R_[i][k],R_[i][m],R_[i-1][m],wh)}for(const q of[R_[0],R_[N]])RSTL.quad(q[0],q[1],q[2],q[3],wh);
  for(const q of[C_[0],C_[N]]){const g=hT(q[0],q[2]);RSTL.box(q[0],q[2],g-.4,2.2,1.6,Math.max(.8,q[1]-g+.6),Math.atan2(d[1],d[0]),K('#a9a69e'))}
  for(let i=7;i<=N-7;i+=2){const c=C_[i],u=lerp(-3.2,L+3.2,i/N),p=[a[0]+d[0]*u,a[1]+d[1]*u];tube(v(c[0],c[1],c[2]),v(p[0],y(...p)+.1,p[1]),.026);tube(v(p[0],y(...p)+.1,p[1]),v(p[0],y(...p)+.9,p[1]),.05)}
  flushTint('#8b9092');
  // canopy hoops: curved white tubes rising from the edge and leaning in over the walk, clear panels outside
  for(let u=1.2;u<L-1;u+=1.9){const at=(w,h,du=0)=>{const x=a[0]+d[0]*(u+du)-O[0]*w,n=a[1]+d[1]*(u+du)-O[1]*w;return[x,y(a[0]+d[0]*(u+du),a[1]+d[1]*(u+du))+h,n]},G=[[.12,0],[.02,1.0],[.16,1.9],[.62,2.6],[1.35,2.95],[2.15,2.95]],q=G.map(z=>at(...z));for(let k=1;k<q.length;k++)tube(v(...q[k-1]),v(...q[k]),.062);if(u+1.9<L-1){const m=G.map(z=>at(...z,1.9));for(const k of[1,3,5])tube(v(...q[k]),v(...m[k]),.035);for(const k of[1,2,3])RGRN.quad(...[q[k-1],m[k-1],m[k],q[k]].map(z=>[z[0],z[1],-z[2]]),K('#6f7b7c'))}}
  flushTint('#e4e3de')});
 for(let i=0;i<5;i++)for(let j=0;j<3;j++){const x=-388+i*17+j*3,n=-128-j*15-(i&1)*4+i*2.5;if(!inPoly(o,x,n)||!free(x,n,1.2))continue;const h=y(x,n);tube(v(x,h,n),v(x,h+4.2,n),.19);tube(v(x,h+5.5,n),v(x,h+5.8,n),.19);tube(v(x,h+4.2,n),v(x,h+5.5,n),.05);RAIL_LIT.box(x,n,h+4.22,.20,.20,1.26,0,K('#e6eceb'));PLOB.push([x,n,.32])}flushTint('#6b6e6e')}
