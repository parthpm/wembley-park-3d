/* ---------- navigation ---------- */
/* a camera that stands where it is put and looks where it is told: before the ride begins, and for the tests (mode 'orbit', APP.cam) */
const aim=new V3(),stand_=(a,b)=>{cam.position.copy(v(...a));aim.copy(v(...b));cam.lookAt(aim)};
// 1 m footprint raster of the whole map, for quick "is this indoors" questions
const CX0=-840,CN1=1180,CW=1560,CH=1640,[cc2,cg]=canv(CW,CH),lowB=b=>{let g=-99;for(let i=0;i<b.p.length;i+=2)g=Math.max(g,hT(b.p[i],b.p[i+1]));return b.k!=='canopy'&&b.b-g<2.6&&b.t-g>.5};cg.fillStyle='#f00';for(const b of D.B){if(!lowB(b))continue;cg.beginPath();for(const r of[b.p,...b.h]){for(let i=0;i<r.length;i+=2)cg[i?'lineTo':'moveTo'](r[i]-CX0,CN1-r[i+1]);cg.closePath()}cg.fill('evenodd')}
const solid=(()=>{/* one byte a square metre, not four */const d=cg.getImageData(0,0,CW,CH).data,o=new Uint8Array(CW*CH);for(let i=0;i<o.length;i++)o[i]=d[i*4];cc2.width=cc2.height=0/* read once, never looked at again */;return o})(),hit=(x,n)=>{const a=Math.round(x-CX0),b=Math.round(CN1-n);return a>=0&&b>=0&&a<CW&&b<CH&&solid[b*CW+a]>120},blocked=(x,n)=>Math.hypot(x,n-10)<146.4||typeof me!=='undefined'&&mode==='walk'&&underDeck(x,n,me.y)||[[.38,0],[-.38,0],[0,.38],[0,-.38]].some(o=>hit(x+o[0],n+o[1]));
// exact walls: every building edge at street level, with its outward side
const WSEG=new Map(),wkey=(i,j)=>(i+400)*4000+j+400;{let ns=0;for(const b of D.B){if(b.k==='canopy')continue;const rings=[b.p,...(b.h||[])];rings.forEach((r,ri)=>{const rg=ri?pts(r):wallRing(b,r);let A=0;for(let i=0;i<r.length;i+=2){const j=(i+2)%r.length;A+=r[i]*r[j+1]-r[j]*r[i+1]}const sg=(A>0?1:-1)*(ri?-1:1);for(let i=0;i<r.length;i+=2){const j=(i+2)%r.length,ax=r[i],an=r[i+1],dx=r[j]-ax,dn=r[j+1]-an,L=Math.hypot(dx,dn);if(L<.05)continue;const w=[ax,an,dx/L,dn/L,L,dn/L*sg,-dx/L*sg,b.foot??b.b,b.t,ns++,rg,ri>0],put=new Set();for(let t=0;t<=L+3;t+=3){const q=Math.min(t,L);put.add(wkey(Math.floor((ax+dx/L*q)/6),Math.floor((an+dn/L*q)/6)))}for(const k of put){let g=WSEG.get(k);if(!g)WSEG.set(k,g=[]);g.push(w)}}})}}
// the stadium's podium is solid below its deck
{const r=D.podium[0].p,rg=pts(r);let A=0;for(let i=0;i<r.length;i+=2){const j=(i+2)%r.length;A+=r[i]*r[j+1]-r[j]*r[i+1]}const sg=A>0?1:-1;for(let i=0;i<r.length;i+=2){const j=(i+2)%r.length,ax=r[i],an=r[i+1],dx=r[j]-ax,dn=r[j+1]-an,L=Math.hypot(dx,dn);if(L<.05)continue;const w=[ax,an,dx/L,dn/L,L,dn/L*sg,-dx/L*sg,-99,POD-.6,-1,rg,false],put=new Set();for(let t=0;t<=L+3;t+=3){const q=Math.min(t,L);put.add(wkey(Math.floor((ax+dx/L*q)/6),Math.floor((an+dn/L*q)/6)))}for(const k of put){let g=WSEG.get(k);if(!g)WSEG.set(k,g=[]);g.push(w)}}}
// sides of stairs and terraces, cut into short lengths so a sloping flight blocks only where it is above you
for(const d of decks){if(!d.s||d.open)continue;const o=d.o;let A=0;for(let i=0;i<o.length;i++){const p=o[i],q=o[(i+1)%o.length];A+=p.x*q.y-q.x*p.y}const sg=A>0?1:-1;for(let i=0;i<o.length;i++){const p=o[i],q=o[(i+1)%o.length],L=Math.hypot(q.x-p.x,q.y-p.y);if(L<.05||d.on?.includes(i))continue;/* d.on: the edges over which the way goes on */const ux=(q.x-p.x)/L,un=(q.y-p.y)/L,k=Math.max(1,Math.ceil(L/1.5));for(let j=0;j<k;j++){const l=L/k,ax=p.x+ux*l*j,an=p.y+un*l*j,mx=ax+ux*l/2-un*sg*.12,mn=an+un*l/2+ux*sg*.12,w=[ax,an,ux,un,l,un*sg,-ux*sg,-99,d.y(mx,mn)-.15,-2,o,false],key=wkey(Math.floor((ax+ux*l/2)/6),Math.floor((an+un*l/2)/6));let g=WSEG.get(key);if(!g)WSEG.set(key,g=[]);g.push(w)}}}
for(const[ax,an,bx,bn,y0,y1]of SIDES){const L=Math.hypot(bx-ax,bn-an),k=Math.ceil(L/1.5),ux=(bx-ax)/L,un=(bn-an)/L,l=L/k;for(let j=0;j<k;j++){const x=ax+ux*l*j,n=an+un*l*j,key=wkey(Math.floor((x+ux*l/2)/6),Math.floor((n+un*l/2)/6));let g=WSEG.get(key);if(!g)WSEG.set(key,g=[]);g.push([x,n,ux,un,l,un,-ux,y0,y1,-2,null,false])}}
// how deep a circle at (x,n) is in a wall, and which way is out
/* a front is solid where one sees it (FRONTS, 09b_houses_doors.js). Each wall looks up what stands on it the first time somebody comes near: w[12] how far out, every 25 cm, or null; w[13] up to which height of the wheels.
   A wheel does not fit between two ribs: gaps under 90 cm are closed, and edges are rounded off so that nobody hangs on one */
/* walls drawn in front of the ground plan count as well */for(const w of WALLS){const dx=w[2]-w[0],dn=w[3]-w[1],l=Math.hypot(dx,dn);if(l<.3)continue;const g=hT(w[0]+dx*.5+dn/l*.8,w[1]+dn*.5-dx/l*.8);if(w[4]<g+1.6&&w[5]>g+.25)FRONTS.push(w[0],w[1],w[2],w[3],dn/l,-dx/l,0)}
const FRN=(()=>{const A=Float32Array.from(FRONTS),H=new Map(),n=A.length/7;FRONTS.length=0;for(let i=0;i<n;i++){const k=i*7,x=A[k],m=A[k+1],dx=A[k+2]-x,dn=A[k+3]-m,c=Math.max(1,Math.ceil(Math.hypot(dx,dn)/4));let l=-1;for(let q=0;q<c;q++){const z=wkey(Math.floor((x+dx*(q+.5)/c)/4),Math.floor((m+dn*(q+.5)/c)/4));if(z===l)continue;l=z;const g=H.get(z);g?g.push(i):H.set(z,[i])}}return{A,H,n}})();
function frontOf(w){w[12]=null;const L=w[4],n=Math.ceil(L*4),A=FRN.A,seen=new Set();let q=null;if(w[9]<0)return;for(let t=0;t<=L+2;t+=2){const T_=Math.min(t,L),I=Math.floor((w[0]+w[2]*T_)/4),J=Math.floor((w[1]+w[3]*T_)/4);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const z=wkey(I+i,J+j);if(seen.has(z))continue;seen.add(z);const g=FRN.H.get(z);if(g)for(const e of g){const k=e*7;if(A[k+4]*w[5]+A[k+5]*w[6]<.97)continue;const ax=A[k]-w[0],an=A[k+1]-w[1],bx=A[k+2]-w[0],bn=A[k+3]-w[1],s=((ax+bx)*w[5]+(an+bn)*w[6])/2;if(s<-.3||s>.62)continue;const o=s+A[k+6];if(o<.05||o>.9)continue;let a=ax*w[2]+an*w[3],b=bx*w[2]+bn*w[3];if(a>b){const c=a;a=b;b=c}if(b<=.02||a>=L-.02)continue;q??=new Float32Array(n);for(let c=Math.max(0,Math.floor(a*4+.1));c<=Math.min(n-1,Math.floor(b*4-.1));c++)if(o>q[c])q[c]=o}}}
 if(!q)return;let l=-1;const r=Float32Array.from(q);for(let i=0;i<n;i++)if(q[i]){if(l>=0&&i-l<=4)for(let k=l+1;k<i;k++)r[k]=Math.max(r[k],Math.min(q[l],q[i]));l=i}for(let i=1;i<n;i++)r[i]=Math.max(r[i],r[i-1]-.2);for(let i=n-2;i>=0;i--)r[i]=Math.max(r[i],r[i+1]-.2);
 w[12]=r;w[13]=Math.max(hT(w[0]+w[5],w[1]+w[6]),hT(w[0]+w[2]*L+w[5],w[1]+w[3]*L+w[6]))+1}
const nearbyWalls=wallCells(WSEG,wkey);
const STR=146,_wp=[0,0,0];function wallPush(x,n,r,y,fly){let best=0;const I=Math.floor(x/6),J=Math.floor(n/6);for(const w of nearbyWalls(I,J,r)){if(w[7]>y+1.95||w[8]<y+.5)continue;const px=x-w[0],pn=n-w[1],t=px*w[2]+pn*w[3],s0=px*w[5]+pn*w[6];if(s0>=r+.9||s0<-1.6||t<-r-.9||t>w[4]+r+.9)continue;if(w[12]===undefined)frontOf(w);const e=w[12]&&!fly&&y<w[13]?w[12][t<=0?0:Math.min(w[12].length-1,t*4|0)]:0,s=s0-e;if(s>=r||s<-1.6||t<-r-e||t>w[4]+r+e)continue;/* behind the line of a wall is only inside if the building really reaches that far: not beyond a sharp corner */if(s0<0&&w[10]&&inRing(w[10],x,n)===w[11])continue;let nx,nn,pen;if(t>=0&&t<=w[4]){nx=w[5];nn=w[6];pen=r-s}else{const q=t<0?0:w[4],ex=px-w[2]*q,en=pn-w[3]*q,d=hyp2(ex,en);if(d>=r+e||s0<0||!d)continue;nx=ex/d;nn=en/d;pen=r+e-d}if(pen>best){best=pen;_wp[0]=nx;_wp[1]=nn;_wp[2]=pen}}if(!fly){const dx=x,dn=n-10,d=hyp2(dx,dn);if(d<STR+r&&d>1&&STR+r-d>best){best=STR+r-d;_wp[0]=dx/d;_wp[1]=dn/d;_wp[2]=Math.min(best,2)}}return best>0?_wp:null}
/* b.foot: how far down its walls are drawn. Floors put too deep by the survey are lifted to the highest ground at the wall; on a slope the low side then counted as open underneath, one rolled into the wall, and a few centimetres higher one was inside */
const indoors=(x,n,y)=>{if(underDeck(x,n,y))return true;if(hyp2(x,n-10)<STR-.4||y<POD-1.2&&hyp2(x,n)<230&&inPoly(podO,x,n))return true;for(const[b,o]of BGR.get(Math.floor(x/20)*5000+Math.floor(n/20))||[])if((b.foot??b.b)<y+1.95&&b.t>y+.5&&b.k!=='canopy'&&inPoly(o,x,n)&&!(b._hh||(b._hh=(b.h||[]).map(pts))).some(h=>inPoly(h,x,n)))return true;return false};
// exactly inside a building at this height: footprint, not a one metre grid
const inBlock=(x,n,y)=>{for(const[b,o]of BGR.get(Math.floor(x/20)*5000+Math.floor(n/20))||[])if((b.foot??b.b)<y&&b.t>y-.2&&b.k!=='canopy'&&inPoly(o,x,n)&&!(b._hh||(b._hh=(b.h||[]).map(pts))).some(h=>inPoly(h,x,n)))return true;return false};
const RIBH=new Map();for(const{q,w,h:up=.07}of ribs)for(let i=3;i<q.length;i+=3){const x0=q[i-3],n0=q[i-2],x1=q[i],n1=q[i+1],L=Math.hypot(x1-x0,n1-n0);if(!L)continue;const nx=-(n1-n0)/L,nn=(x1-x0)/L;for(let t=0;t<=L+.4;t+=.4)for(let o=-w/2-.2;o<=w/2+.2;o+=.4){const x=x0+(x1-x0)*t/L+nx*o,n=n0+(n1-n0)*t/L+nn*o,h=lerp(q[i-1],q[i+2],Math.min(1,t/L))+up,k=(Math.round(x*2)+4000)*10000+Math.round(n*2)+3000;if(!(RIBH.get(k)>h))RIBH.set(k,h)}}
const ribAt=(x,n)=>RIBH.get((Math.round(x*2)+4000)*10000+Math.round(n*2)+3000);
function groundAt(x,n,y){let g=hP(x,n);{const h=ribAt(x,n);if(h!==undefined&&h<=y+.62&&h>g)g=h}for(const d of decks){if(!inRing(d.o,x,n)||(d.h&&d.h.some(h=>inPoly(h,x,n))))continue;const q=d.y(x,n);if(q<=y+.62&&q>g)g=q}return g}
const PL=[['Olympic Steps',-6,250,34],['Bobby Moore Bridge',-29,746,24],['Wembley Park station',-30,800,55],['Olympic Way',-14,600,230],['Arena Square',-108,212,55],['OVO Arena Wembley',-232,246,55],['Stadium concourse',0,10,185],['Brent Civic Centre',-150,340,50],['BOXPARK',-66,495,36],['Union Park',200,430,110],['Canada Gardens',214,232,58],['White Horse Bridge',-400,-198,45],['Wembley Hill',-430,-60,160]];
// the street you are on, if you are on one; else the nearest landmark
const NMR=D.lines.filter(l=>l.nm&&!/^(footway)$/.test(l.c)),streetAt=(x,n,bd=14)=>{let b='';for(const l of NMR)for(let i=2;i<l.p.length;i+=2){const ax=l.p[i-2],an=l.p[i-1],dx=l.p[i]-ax,dn=l.p[i+1]-an;if(Math.min(Math.abs(ax-x),Math.abs(l.p[i]-x))>120+Math.abs(dx))continue;const u=clamp(((x-ax)*dx+(n-an)*dn)/(dx*dx+dn*dn||1),0,1),d=Math.hypot(x-ax-dx*u,n-an-dn*u)-l.w/2;if(d<bd){bd=d;b=l.nm}}return b};
const placeName=(x,n)=>{if(Math.hypot(x-owX(n),0)<26&&n>300&&n<700)return'Olympic Way';const pk=x>122&&x<196&&n>232&&n<345/* the lawns and the pond; its paths bear no name of their own */,st=streetAt(x,n,pk?1.5:14);if(st)return st;if(pk)return'Union Park';let b='Wembley Park',bd=1;for(const[k,a,c,r]of PL){const d=Math.hypot(x-a,n-c)/r;if(d<bd){bd=d;b=k}}return b};
let mode='orbit',third=false,yaw=0,pit=0,ty=0,tp_=0,flySpeed=16,roll=0,bob=0,bobA=0,stepT=0,fovK=0;const keys={},me={x:-13,n:560,y:0,vy:0,vx:0,vn:0,crouch:0,air:false};let padV=[0,0];
const HINT={walk:'<b>W A S D</b> walk &nbsp; <b>Shift</b> jog &nbsp; <b>V</b> view &nbsp; <b>P</b> back to bike'};
function spawn(x,n){let r=0;while(blocked(x,n)&&r<60){r+=1.5;const a=r*2.4;if(!blocked(x+Math.cos(a)*r,n+Math.sin(a)*r)){x+=Math.cos(a)*r;n+=Math.sin(a)*r;break}}me.x=x;me.n=n;me.vx=me.vn=me.vy=0;me.y=groundAt(x,n,me.y+1)}
let hintT=0;function setMode(m){
 if(m!==mode&&m!=='seat'){WAYIN.cancel();if(mode==='seat')SEAT.pose=null}
 if(document.pointerLockElement&&!['walk','drone','ride','intro','seat'].includes(m))document.exitPointerLock();const was=mode;mode=m;document.querySelectorAll('#mode button[data-v]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===m));document.body.dataset.mode=m;if(m!=='ride'&&m!=='intro'){bk.offT=0;bk.on=false;if(was==='ride')placeBike(0)}rider.o.visible=m==='ride'||m==='cine'||m==='intro';if(m!=='ride')hands(false);if(m!=='cine')stopCine();
 const h=$('#hint');h.innerHTML=HINT[m]||'';h.style.opacity=HINT[m]&&!touch?1:0;clearTimeout(hintT);hintT=setTimeout(()=>h.style.opacity=0,5000);$('#pad').style.display=$('#padz').style.display=(m==='walk'||m==='drone'||m==='ride')&&touch?'block':'none';$('#ring').hidden=!(touch&&m==='ride');$('#lift').hidden=!(touch&&m==='drone');if($('#lift').hidden)liftOff();avatar.on=false;keyUI(true);pointerUI();DRONE.visible=false;
 if(m==='drone'){vel.set(0,3,0);dTurn=0;roll=0;uPit=0;if(was==='ride'||was==='walk'||was==='intro'){const a=was==='ride'?bk.a:null;droneUp=1.5;if(a!==null){cam.position.set(bk.x-Math.cos(a)*5,bk.y+4,-(bk.n-Math.sin(a)*5));cam.quaternion.setFromEuler(_e.set(-.15,a-Math.PI/2,0,'YXZ'))}}}
 if(m==='ride'&&!bk.on&&was==='drone'){/* land near by where the way is open, thirteen metres and more, and turned to where it goes on: towards the mark, or without one the way you were flying. Never with the nose to a wall */const X=cam.position.x,N=-cam.position.z,h=WAY.f&&hyp2(WAY.f[1]-X,WAY.f[2]-N)>25?Math.atan2(WAY.f[2]-N,WAY.f[1]-X):yaw+Math.PI/2,lvl=(x,n)=>cam.position.y>POD&&inPoly(TER,x,n)?POD:hP(x,n)/* over the terrace of the stadium one lands on it, not under it */,free=(x,n)=>{const y=lvl(x,n),o=openWay(x,n,h,y);let L=o[1],g=y;if(L<4.5)return[o[0],L];const c=Math.cos(o[0]),s=Math.sin(o[0]);for(;L<14;L+=.7){const a=x+c*L,b=n+s*L,q=groundAt(a,b,g+.3);if(Math.abs(q-g)>.45||hit(a,b)||inWater(a,b,.4)||solidPush(a,b,.45,q+.3)||wallPush(a,b,.45,q)||vehPush(a,b,.6,q))break;g=q}return[o[0],L]},ok=(x,n)=>{const y=lvl(x,n);return AREA.far(x,n)<AREA.EDGE-15&&!indoors(x,n,y)&&!hit(x,n)&&!inWater(x,n,.8)&&!solidPush(x,n,.75,y+.3)&&!vehPush(x,n,1.2,y)&&!wallPush(x,n,.7,y)&&Math.hypot(x,n-10)>150&&Math.abs(lvl(x+1,n)-y)<.6&&Math.abs(lvl(x,n+1)-y)<.6&&!personNear(x,n,.9)};let r=null,far=0;for(let q=0;q<90&&far<13;q++){const d=q*.55,a=q*2.4,x=X+Math.cos(a)*d,n=N+Math.sin(a)*d;if(!ok(x,n))continue;const o=free(x,n);/* a little nearer is worth a little less room */if(!r||o[1]-d*.12>r[4]){r=[x,n,o[0],lvl(x,n),o[1]-d*.12];far=o[1]}}if(!r){r=toRoad(X,N)||SPOT;if(Math.cos(r[2]-h)<0)r[2]+=Math.PI}mount(r[0],r[1],r[2],r[3]);toast('Landed at '+placeName(r[0],r[1]))}
 if(m==='ride'&&!bk.on){const r=nearestBike()||(cam.position.y<60?toRoad(cam.position.x,-cam.position.z):null)||SPOT;mount(...r)}
 if(m==='walk'||m==='drone'){const d=new V3(0,0,-1).applyQuaternion(cam.quaternion);yaw=ty=Math.atan2(-d.x,-d.z);pit=tp_=clamp(Math.asin(d.y),-1.2,1.2);if(m==='walk'){me.y=cam.position.y;const g=groundAt(cam.position.x,-cam.position.z,cam.position.y);if(cam.position.y-g>7||Math.hypot(cam.position.x,-cam.position.z)<150&&g<20){me.y=1;spawn(-13,560);yaw=ty=Math.PI+.02;pit=tp_=.05}else{me.y=g;spawn(cam.position.x,-cam.position.z)}}}}
/* Select a way to travel. A second press changes the camera. */document.querySelectorAll('#mode button[data-v]').forEach(b=>b.onclick=e=>{const m=b.dataset.v;
 if(m==='walk'){
  if(mode==='walk'&&!REST.on)walkView();
  else changeTravel()
 }else if(m==='ride'&&mode==='walk')changeTravel();
 else if(mode===m){
  if(mode==='ride'){if(bk.offT)changeTravel();else nextView()}
  else if(mode==='drone')droneView()
 }else setMode(m);
 el.focus();audioOn();/* A laptop may have both a mouse and a touch screen. A tap should not lock the pointer and hide the controls. */if(e.pointerType!=='touch'&&!e.sourceCapabilities?.firesTouchEvents)capture()});
const el=renderer.domElement;let drag=null;const mb={go:0,back:0},locked=()=>document.pointerLockElement===el,PLAY=m=>m==='seat'||m==='walk'||m==='drone'||m==='ride'||m==='intro';
/* the mouse belongs to the game while you play. Escape hands it back; one click takes it again */
let noLock=false,grabT=0,wasIn=false;
function capture(again){
 if(touch||noLock||locked()||!PLAY(mode)||!el.requestPointerLock||!$('#map').hidden)return;
 clearTimeout(grabT);
 const fail=()=>{
  if(locked()||!$('#map').hidden)return;
  // A request just after Escape can fail. Try again once after the cooldown.
  if(!again)grabT=setTimeout(()=>capture(true),1150);
  else if(!wasIn){noLock=true;document.body.classList.remove('fresh')}
 };
 let p;
 try{p=el.requestPointerLock({unadjustedMovement:true})}catch{fail();return}
 p?.catch?.(e=>{
  if(e?.name!=='NotSupportedError')return fail();
  if(!$('#map').hidden||!PLAY(mode)||locked())return;
  try{el.requestPointerLock()?.catch?.(fail)}catch{fail()}
 })
}
function pointerUI(){const on=locked();document.body.classList.toggle('play',on);if(on){wasIn=true;document.body.classList.remove('fresh')}}const turn=(dx,dy,k=1)=>{if(mode==='ride'){bk.look=clamp(bk.look-dx*.0019*k,-2.6,2.6);bk.lookP=clamp(bk.lookP-dy*.0019*k,-.55,.7);return}if(mode==='drone'){ty-=dx*.0019*k;uPit=clamp(uPit-dy*.0019*k,-1.25,1.1);return}ty-=dx*.0021*k;tp_=clamp(tp_-dy*.0021*k,-1.48,1.48)};
el.addEventListener('contextmenu',e=>e.preventDefault());addEventListener('pointerup',()=>{mb.go=mb.back=0});el.addEventListener('pointerdown',e=>{if(locked()&&(mode==='ride'||mode==='drone')){if(e.button===2)mb.back=1;else mb.go=1;return}audioOn();if(mode==='intro'&&intro)intro.skip=true;if(mode==='walk'||mode==='drone'||mode==='ride'||mode==='seat'){if(e.pointerType==='mouse'){capture()}/* one finger looks, whatever the others do: the stick, up, down */if(!drag)drag=[e.clientX,e.clientY,e.pointerId];try{el.setPointerCapture(e.pointerId)}catch{}}});
el.addEventListener('pointermove',e=>{if(mode!=='walk'&&mode!=='drone'&&mode!=='ride'&&mode!=='seat')return;if(document.pointerLockElement===el){if(performance.now()-lockT>120&&(dLook=T,1)&&Math.abs(e.movementX)<220&&Math.abs(e.movementY)<220)turn(e.movementX,e.movementY)}else if(drag&&drag[2]===e.pointerId){dLook=T;turn(e.clientX-drag[0],e.clientY-drag[1],1.5);drag[0]=e.clientX;drag[1]=e.clientY}});for(const k of['pointerup','pointercancel'])addEventListener(k,e=>{if(drag&&drag[2]===e.pointerId)drag=null});document.addEventListener('mousedown',e=>{if(locked()&&(mode==='ride'||mode==='drone')){if(e.button===2)mb.back=1;else mb.go=1}});document.addEventListener('mouseup',()=>{mb.go=mb.back=0});
el.addEventListener('wheel',e=>{if(mode==='drone'){flySpeed=clamp(flySpeed*Math.exp(-e.deltaY*.0012),2,70);toast('Up to '+Math.round(flySpeed*2.23694)+' mph')}else if(mode==='walk'&&third)boom=clamp(boom+e.deltaY*.004,1.8,7)},{passive:true});
let lockT=0;document.addEventListener('pointerlockchange',()=>{
 lockT=performance.now();mb.go=mb.back=0;drag=null;
 // A first keystroke can start a request whose reply arrives after M.
 // In that case clicks must still reach the map below the cursor.
 if(locked()&&!$('#map').hidden){document.exitPointerLock();return}
 pointerUI();keyUI(true)
});let toastT=0;function toast(t){if(!window.RIDE)return;const o=$('#toast');o.textContent=t;o.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>o.classList.remove('show'),1300+t.length*32)}
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey)return;if(e.code==='Tab'&&mode!=='title'&&mode!=='intro'){e.preventDefault();if(!keys.Tab)setMode(mode==='drone'?'ride':'drone')}
 if(!keys[e.code]){if(e.code==='KeyP'&&!e.repeat&&!e.altKey&&$('#map').hidden)changeTravel();if(e.code==='KeyH')document.body.classList.toggle('clean');if(e.code==='KeyM')toggleMap();if(e.code==='KeyN')setMuted(!muted,1);if(mode==='intro'&&intro)intro.skip=true;if(mode==='ride'){if(e.code==='KeyB'&&!e.repeat&&!e.altKey)changeAssist();if(e.code==='KeyV')nextView();if(e.code==='KeyF')bell();if(e.code==='KeyR'){const r=toRoad(bk.x,bk.n,bk.a);if(r){mount(...r);toast('Back on the road')}}}else if(mode==='walk'&&e.code==='KeyE'){const b=nearestBike();if(b)getOn(...b);else toast('No bike nearby. The map shows the cycle stands')}
 if(e.code==='KeyV'&&mode==='drone')droneView();if(e.code==='KeyV'&&mode==='walk')walkView();if(e.code==='Escape'){/* the mouse is not held, so Escape has nothing to let go of: it still brings the menu, as the chip says */if($('#map').hidden&&PLAY(mode)&&mode!=='intro'&&!locked()&&!document.body.classList.contains('clean')){if(noLock)openMore();else if(!wasIn)letGo()}$('#map').hidden=true;if(document.body.classList.contains('clean'))document.body.classList.remove('clean')}}keys[e.code]=1;if((mode==='walk'||mode==='drone'||mode==='ride')&&/Arrow|Space/.test(e.code))e.preventDefault()});addEventListener('keyup',e=>keys[e.code]=0);addEventListener('blur',releaseControls);
/* A switch to another app can take the fingers away without a last pointer event. */
function releaseControls(){for(const k in keys)keys[k]=0;mb.go=mb.back=0;drag=null;liftOff();stickOff()}
/* A finger that comes alone begins anew. Safari does not always say that the one before has gone (a call, the share sheet, a gesture of the phone), and whoever still held on to it was deaf to every finger after it */
if(touch){addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&e.isPrimary&&(stickOn||drag))releaseControls()},true);for(const k of['touchend','touchcancel'])addEventListener(k,e=>{if(!e.touches.length)setTimeout(()=>{if(stickOn||drag)releaseControls()},60)},{passive:true,capture:true})}
/* the stick: while a finger is on it everything else steps aside; let go, and the bike rolls to a stop in five or six seconds (rin.ease) with the buttons back at once */
let EDGET,stickOn=false,stickOff;{const p=$('#pad'),i=p.firstChild;let id=null,ox=0,oy=0;const put=(x,y)=>{ox=x;oy=y;p.style.translate=x||y?`${x}px ${y}px`:''},on=s=>{stickOn=s;rin.ease=!s;document.body.classList.toggle('moving',s);if(!s)scLook()/* the light buttons are back at once */},mv=e=>{const r=p.getBoundingClientRect();let x=(e.clientX-r.left-59)/45,y=(e.clientY-r.top-59)/45;const l=Math.max(1,Math.hypot(x,y));/* a thumb that goes past the rim takes the stick along, so that turning back answers at once */if(l>1.3){const k=(l-1.3)*45/l;put(ox+x*k,oy+y*k)}padV=[x/l,y/l];i.style.transform=`translate(${padV[0]*32}px,${padV[1]*32}px)`},off=e=>{if(e.pointerId===id)stickOff()};stickOff=()=>{if(id===null)return;id=null;padV=[0,0];i.style.transform='';put(0,0);on(false)};
p.onpointerdown=e=>{if(id!==null)return;const r=p.getBoundingClientRect();put(e.clientX-r.left-r.width/2,0)/* sideways its middle is where the thumb lands: straight up is straight ahead. Its upper edge still means go */;id=e.pointerId;try{p.setPointerCapture(id)}catch{}on(true);mv(e)};p.onpointermove=e=>{if(e.pointerId===id)mv(e)};p.onpointerup=p.onpointercancel=p.onlostpointercapture=off;
/* nobody looks at a thumb: put it down anywhere in the lower left and the stick comes to it */const z=$('#padz');z.onpointerdown=e=>{if(id!==null)return;const r=p.getBoundingClientRect(),h=r.width/2;put(clamp(e.clientX,h*.35,innerWidth-h)-r.left-h,clamp(e.clientY,h,innerHeight-h*.8)-r.top-h);id=e.pointerId;try{z.setPointerCapture(id)}catch{}on(true);mv(e)};z.onpointermove=p.onpointermove;z.onpointerup=z.onpointercancel=z.onlostpointercapture=off}
/* up and down for the thumb: they press the same keys as a keyboard does */
const LIFT=new Map(),liftOff=()=>{for(const[b]of LIFT)LIFT.set(b,null),b.classList.remove('on'),keys[b.dataset.k]=0};for(const b of document.querySelectorAll('#lift button')){LIFT.set(b,null);b.onpointerdown=e=>{e.preventDefault();LIFT.set(b,e.pointerId);try{b.setPointerCapture(e.pointerId)}catch{}b.classList.add('on');keys[b.dataset.k]=1};b.onpointerup=b.onpointercancel=b.onlostpointercapture=e=>{if(LIFT.get(b)!==e.pointerId)return;LIFT.set(b,null);b.classList.remove('on');keys[b.dataset.k]=0};b.oncontextmenu=e=>e.preventDefault()}
let boom=3.4;const gpBtn={};
function pad(dt){const g=navigator.getGamepads?.()[0]||null;if(!g)return null;const z=x=>Math.abs(x)<.14?0:(x-Math.sign(x)*.14)/.86,q=z(g.axes[2]||0),w=z(g.axes[3]||0);ty-=q*Math.abs(q)*2.5*dt;tp_=clamp(tp_-w*Math.abs(w)*1.9*dt,-1.48,1.48);const b=i=>{const d=!!g.buttons[i]?.pressed,e=d&&!gpBtn[i];gpBtn[i]=d;return e};if(b(3)&&mode==='walk')third=!third;if(b(9))toggleMap();if(b(2))setMode(mode==='walk'?'drone':'walk');return{x:z(g.axes[0]||0),y:z(g.axes[1]||0),jump:b(0),run:g.buttons[7]?.value>.3||g.buttons[10]?.pressed,up:(g.buttons[7]?.value||0)-(g.buttons[6]?.value||0),crouch:g.buttons[1]?.pressed}}
function navigate(dt){keyLights(dt);if(!$('#map').hidden&&mode!=='ride')for(const k in keys)keys[k]=0;/* behind the open map nothing moves */
 if(mode==='orbit'){const g=groundAt(cam.position.x,-cam.position.z,cam.position.y);if(cam.position.y<g+1.2)cam.position.y=g+1.2;cam.lookAt(aim);fovT(innerWidth<innerHeight?66:46,dt);return}
 if(mode==='cine'){cine(dt);return}
 if(mode==='title'){idleTitle(dt);return}
 if(mode==='intro'){if(intro)introStep(dt);return}
 if(mode==='ride'){ride(dt);return}
 if(mode==='seat'){seatStep(dt);return}
 const gp=(mode==='walk'||mode==='drone')?pad(dt):null,sm=1-Math.exp(-dt*(mode==='walk'?45:9));yaw+=(ty-yaw)*sm;pit+=(tp_-pit)*sm;
 let f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-padV[1]-(gp?.y||0),s=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+padV[0]+(gp?.x||0);const m=hyp2(f,s);if(m>1){f/=m;s/=m}const run=keys.ShiftLeft||keys.ShiftRight||gp?.run,sy=Math.sin(yaw),cy=Math.cos(yaw);
 if(mode==='walk'){ // human speeds: 1.5 m/s stroll, 3.9 m/s jog, with weight
  const cr=keys.KeyC||gp?.crouch,sp=cr?.8:run?3.9:1.55*(f<0?.75:1),wx_=(-sy*f+cy*s)*sp,wn=(cy*f+sy*s)*sp,ac=1-Math.exp(-dt*(me.air?1.2:m>.05?7:11));me.vx+=(wx_-me.vx)*ac;me.vn+=(wn-me.vn)*ac;
  const tryMove=(x,n)=>{if(blocked(x,n)&&!blocked(me.x,me.n)||closeToBike(x,n,me.y)&&!closeToBike(me.x,me.n,me.y))return false;const g=groundAt(x,n,me.y);if(g-me.y>.62)return false;return true};const ox_=me.x,on_=me.n,nx=me.x+me.vx*dt,nn=me.n+me.vn*dt;if(tryMove(nx,me.n))me.x=nx;else me.vx=0;if(tryMove(me.x,nn))me.n=nn;else me.vn=0;{const o={x:me.x,n:me.n};if(pushOut(o,.24,me.y+.3)&&!blocked(o.x,o.n)){me.x=o.x;me.n=o.n}else{me.x=ox_;me.n=on_;me.vx*=.5;me.vn*=.5}}{const q=pplPush(me.x,me.n,.20,me.y,me.vx,me.vn);if(q&&q[2]>.002){const X=me.x+q[0]*q[2],N=me.n+q[1]*q[2],d=me.vx*q[0]+me.vn*q[1];if(d<0){me.vx-=d*q[0];me.vn-=d*q[1]}if(!blocked(X,N)){me.x=X;me.n=N}else{me.x=ox_;me.n=on_}}if(deepAt(me.x,me.n)&&!deepAt(ox_,on_)||closeToBike(me.x,me.n,me.y)&&!closeToBike(ox_,on_,me.y)){me.x=ox_;me.n=on_;me.vx=me.vn=0}}[me.x,me.n]=AREA.pull(me.x,me.n,AREA.EDGE);
  const g=groundAt(me.x,me.n,me.y);if((keys.Space||gp?.jump)&&!me.air){me.vy=3.3;me.air=true}if(me.air){me.vy-=9.81*dt;me.y+=me.vy*dt;if(me.y<=g){me.y=g;me.air=false;bobA=Math.min(1,-me.vy*.12);foot(1)}}else if(me.y-g>.75){me.air=true;me.vy=0}else me.y+=(g-me.y)*(1-Math.exp(-dt*14));
  const sp2=hyp2(me.vx,me.vn);me.crouch+=((cr?1:0)-me.crouch)*(1-Math.exp(-dt*9));const cad=sp2<2.2?sp2/1.42:1.05+sp2/2.9;if(!me.air&&sp2>.2){const o=bob;bob+=dt*cad;if((o*2|0)!==(bob*2|0))foot(sp2>2.4?.9:.5)}bobA*=Math.exp(-dt*7);
  const am=Math.min(1,sp2/1.4),by=Math.abs(Math.sin(bob*6.2832))*.030*am*(sp2>2.4?1.7:1),bx=Math.sin(bob*6.2832)*.014*am,eye=lerp(1.66,1.05,me.crouch)-bobA*.16;
  if(third){avatar.on=true;avatar.sp=sp2;avatar.x=me.x;avatar.n=me.n;avatar.y=me.y;if(sp2>.15){const a=Math.atan2(me.vn,me.vx);let d=a-avatar.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));avatar.yaw+=d*(1-Math.exp(-dt*9))}avatar.ph+=dt*sp2/AV[9].stride*(sp2>2.4?.72:1);
   const cp=Math.cos(pit),dx=sy*cp,dz=cy*cp,hy=me.y+1.62;let L=boom;for(let q=.5;q<=boom;q+=.25){const x=me.x+dx*q+cy*.45,n=me.n-dz*q+sy*.45,y=hy-Math.sin(pit)*q;if(hit(x,n)&&hAt_(x,n)>y||y<groundAt(x,n,y+1)+.25){L=Math.max(.7,q-.3);break}}bl_+=(L-bl_)*(1-Math.exp(-dt*(L<bl_?20:4)));cam.position.set(me.x+dx*bl_+cy*.45,hy-Math.sin(pit)*bl_,-(me.n-dz*bl_+sy*.45))}
  else{avatar.on=false;cam.position.set(me.x+cy*bx,me.y+eye+by-.015,-(me.n+sy*bx))}cam.rotation.set(pit,yaw,bx*.12,'YXZ');fovT((innerWidth<innerHeight?74:60)+(run&&sp2>3?5:0),dt)}
 else{ // drone: same keys as the bike. Keys and mouse turn one shared heading; it goes where you look and hovers when you let go
  const p=cam.position,K=(a,b)=>(keys[a]?1:0)-(keys[b]?1:0),side=clamp(K('KeyD','KeyA')+K('ArrowRight','ArrowLeft')+(padV[0]||0),-1,1),fw_=clamp(K('KeyW','KeyS')+K('ArrowUp','ArrowDown')+mb.go-mb.back-padV[1]-(gp?.y||0),-1,1);
  // A and D do what your hands expect: with the mouse steering they slide sideways, on the keyboard alone they turn
  mk+=((T-dLook<2.4?1:0)-mk)*(1-Math.exp(-dt*5));const turnK=side*(1-mk*.92),sl=clamp(side*mk+(gp?.x||0),-1,1);if(droneUp>0)droneUp-=dt;let up=clamp((droneUp>0?1:0)+K('Space','KeyC')+K('KeyE','KeyQ')+(gp?.up||0),-1,1);
  const gH=groundAt(p.x,-p.z,p.y),alt=p.y-gH,sp=flySpeed*clamp(.6+alt/16,.6,1.15)*(run?2.4:1);dTurn+=(turnK*1.35-dTurn)*(1-Math.exp(-dt*(turnK?10:14)));ty-=dTurn*dt;yaw+=(ty-yaw)*(1-Math.exp(-dt*55));
  // the camera tips down a little with height; the mouse adds to that and stays where you put it, easing back only on a long keyboard run
  if(T-dLook>5&&fw_>0&&!locked())uPit*=Math.exp(-dt*.5);const at=-clamp(.10+alt*.0021,.10,.46);aPit+=(at-aPit)*(1-Math.exp(-dt*1.3));tp_=clamp(aPit+uPit,-1.45,1.3);pit+=(tp_-pit)*(1-Math.exp(-dt*45));
  const s1=Math.sin(yaw),c1=Math.cos(yaw),lk=Math.sign(uPit)*Math.max(0,Math.abs(uPit)-.10),tilt=Math.sin(clamp(lk,-1.2,1.2)),flat_=Math.sqrt(1-tilt*tilt);let vyT=up*(run?14:8)+fw_*sp*tilt*.9;
  // look ahead along the flight path and climb early enough to clear what is there
  const hs=hyp2(vel.x,vel.z);if(hs>2){const ux=vel.x/hs,uz=vel.z/hs;let need=-1e9,way=0;
   /* low, and heading for the opening under Royal Route: down and through it, as the street goes, not over the bridge */if(p.y<16.4&&up<=0&&p.x>-330&&p.x<-245&&Math.abs(p.z)<60)for(let q=0;q<hs*2.2+8&&!way;q+=1.5)if(RRT.in(p.x+ux*q,-(p.z+uz*q)))way=q+.1;
   if(way)vyT=clamp((12.9-p.y)/Math.max(.22,(way-3.5)/hs),-13,4);else for(let q=2;q<hs*1.7+8;q+=3.5){const x=p.x+ux*q,n=-(p.z+uz*q),h=Math.max(hAt_(x,n),hT(x,n),hyp2(x,n-10)<146?(Math.abs(x)<60&&n>-46&&n<36&&p.y<72?14:74):-9);if(h+3>p.y)need=Math.max(need,(h+4.5-p.y)/Math.max(.35,q/hs))}if(need>-1e8)vyT=Math.max(vyT,Math.min(need,38))}
  if(alt<3&&vyT<0)vyT*=clamp((alt-1.4)/1.6,0,1);const fh=fw_*flat_,tx=(-s1*fh+c1*sl*.8)*sp,tz=(-c1*fh-s1*sl*.8)*sp,ka=1-Math.exp(-dt*(Math.abs(fw_)+Math.abs(sl)>.05?4.6:6));vel.x+=(tx-vel.x)*ka;vel.z+=(tz-vel.z)*ka;vel.y+=(vyT-vel.y)*(1-Math.exp(-dt*(vyT>vel.y?6.5:4.2)));
  /* where the flight ends: the nearer the edge, the slower outwards, until it hovers; along it and back one flies as fast as ever. The same upwards */
  {const[d,ix,in_]=AREA.at(p.x,-p.z),e=AREA.EDGE-d,out=-(vel.x*ix-vel.z*in_),m=e>0?e*.8:Math.max(-12,e*.8);if(out>m){const q=out-m;vel.x+=ix*q;vel.z-=in_*q;if(e<25&&fw_&&T-(EDGET??-99)>8){EDGET=T;toast('Flight limit reached')}}const u=(AREA.TOP-p.y)*.8;if(vel.y>u){vel.y=Math.max(u,-9);if(up>0&&u<4&&T-(EDGET??-99)>8){EDGET=T;toast('Flight limit reached')}}}
  // move in short steps, and slide round whatever is in the way: walls, trunks, lamp posts, the stadium shell and its roof
  const in1=(x,y,z)=>{const n=-z,d=hyp2(x,n-10);if(d>=147&&inBlock(x,n,y))return true;if(d<147&&y<80){const s=SRF.at(x,n);if(s){if(y<s[0]+.8&&y>s[1]-1.6)return true}else if(d>128&&y<46)return true;if(d>138&&y<46)return true}return false},into=(x,y,z)=>in1(x,y,z)||dChase&&in1(x-s1*3.4,y-.7,z-c1*3.4);
  {const L=hyp3(vel.x,vel.y,vel.z)*dt,K_=Math.max(1,Math.ceil(L/.3)),h=dt/K_;for(let k=0;k<K_;k++){const was=into(p.x,p.y,p.z),nx=p.x+vel.x*h,nz=p.z+vel.z*h;if(was||!into(nx,p.y,p.z))p.x=nx;else vel.x*=.6;if(was||!into(p.x,p.y,nz))p.z=nz;else vel.z*=.6;
   for(let j=0;j<3;j++){const q=solidPush(p.x,-p.z,.42,p.y,1);if(!q)break;p.x+=q[0]*q[2];p.z-=q[1]*q[2];const o=vel.x*q[0]-vel.z*q[1];if(o<0){vel.x-=o*q[0];vel.z+=o*q[1]}}
   for(let j=0;j<4;j++){const q=wallPush(p.x,-p.z,.55,p.y-.6,1);if(!q||q[2]<.002)break;p.x+=q[0]*q[2];p.z-=q[1]*q[2];const o=vel.x*q[0]-vel.z*q[1];if(o<0){vel.x-=o*q[0];vel.z+=o*q[1]}}
   for(let j=0;j<3;j++){const q=flyPush(p.x,-p.z,p.y,.45);if(!q)break;p.x+=q[0]*q[3];p.z-=q[1]*q[3];p.y+=q[2]*q[3];const o=vel.x*q[0]-vel.z*q[1]+vel.y*q[2];if(o<0){vel.x-=o*q[0];vel.z+=o*q[1];vel.y-=o*q[2]}}
   {/* a crown of leaves holds you back and turns you aside; the trunk and the big limbs stop you */const X=p.x,N=-p.z;for(const t of crownsAt(X,N)){const hh=t[2]||9,by=hT(t[0],t[1]),cy=by+hh*.64,ry=hh*.35,rx=hh*.21,dx=X-t[0],dn=N-t[1],e=hyp3(dx/rx,dn/rx,(p.y-cy)/ry);if(e<1){const k=Math.exp(-h*(9+30*(1-e)));vel.x*=k;vel.y*=k;vel.z*=k;const d=hyp2(dx,dn)||.1,s=(1-e)*h*7;p.x+=dx/d*s;p.z-=dn/d*s;if(T-(crownsAt.t||-9)>.35&&hs>1.5){crownsAt.t=T;sfx('pink',{g:.16,dur:.3,off:Math.random()*4,lp:5200,in:.05,out:.2})}}}}
   const y0=p.y,low=y0<14.1&&RRT.in(p.x,-p.z);/* under Royal Route the ceiling holds you down */let ny=p.y+vel.y*h,fl=groundAt(p.x,-p.z,low?Math.min(p.y,13.2):p.y)+1.3;if(low){ny=Math.min(ny,Math.max(13.05,y0-7*h));if(ny>=13.04)vel.y=Math.min(vel.y,0)}/* and so does the terrace of the stadium */else if(y0<POD-1.3&&y0>5&&inPoly(TER,p.x,-p.z)){const c=POD-1.6;if(ny>c){ny=Math.max(c,y0-7*h);vel.y=Math.min(vel.y,0)}}const bt=hyp2(p.x,-p.z-10)<147?-9:hAt_(p.x,-p.z);if(bt>-9&&y0>=bt-.3)fl=Math.max(fl,bt+1);for(const q of FLYR)if(y0>=q.y-.4&&inPoly(q.o,p.x,-p.z))fl=Math.max(fl,q.y+.9);p.y=clamp(ny,fl,700);if(!was&&into(p.x,p.y,p.z)){p.y=y0;vel.y*=.5}else if(was)p.y+=h*14}/* and never beyond it, whatever pushed */{const[x,n]=AREA.pull(p.x,-p.z,AREA.EDGE);p.x=x;p.z=-n}}
  const lat=vel.x*c1-vel.z*s1,fwd=-vel.x*s1-vel.z*c1;roll+=(clamp(-lat*.005-dTurn*.10*Math.min(1,Math.abs(fwd)/14),-.24,.24)-roll)*(1-Math.exp(-dt*3));cam.rotation.set(pit,yaw,roll*(dChase?.45:1)+Math.sin(T*.7)*.0012,'YXZ');placeDrone(dt,fwd,lat,alt,hs);fovT((innerWidth<innerHeight?74:60)+clamp(hs*.09,0,8),dt)}}
/* the drone itself, flown from just behind so you can see it lean, turn and climb */
const crownsAt=(()=>{let G=null;const z=[];return(x,n)=>{if(!G){G=new Map();for(const t of TREES){const i=Math.floor(t[0]/8),j=Math.floor(t[1]/8);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const k=(i+a)*4096+j+b;(G.get(k)||G.set(k,[]).get(k)).push(t)}}}return G.get(Math.floor(x/8)*4096+Math.floor(n/8))||z}})();
const DRONE=new THREE.Group(),dProps=[];let dChase=false,mk=0,dLean=0,dBank=0,dOff=new V3(),dHudT=0;
{buildDrone(DRONE,dProps);DRONE.scale.setScalar(1.25);DRONE.visible=false;DRONE.traverse(q=>{q.userData.live=1});scene.add(DRONE)}
const dSpot=new THREE.Mesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),(()=>{const[c,g]=canv(128,128),q=g.createRadialGradient(64,64,0,64,64,62);q.addColorStop(0,'rgba(0,0,0,.5)');q.addColorStop(.55,'rgba(0,0,0,.28)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,128,128);return new THREE.MeshBasicMaterial({map:tex(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4})})());dSpot.visible=false;dSpot.userData.live=1;DRONE.userData.spot=dSpot;scene.add(dSpot);
function placeDrone(dt,fwd,lat,alt,hs){const see=dChase;DRONE.visible=true;const k=1-Math.exp(-dt*10);dLean+=(clamp(-fwd*.017,-.42,.36)-dLean)*k;dBank+=(clamp(-lat*.022-dTurn*.30,-.5,.5)-dBank)*k;
 // it moves ahead as it speeds up and settles back as it stops, so you feel the push
 dOff.x+=(clamp(lat*.022,-.45,.45)-dOff.x)*k*.6;dOff.y+=(clamp(vel.y*.028,-.30,.30)-dOff.y)*k*.6;dOff.z+=(clamp(fwd*.020,-.4,.8)-dOff.z)*k*.6;const pp=pit*.62,cp=Math.cos(pp),sp_=Math.sin(pp),D_=2.55+dOff.z,s1=Math.sin(yaw),c1=Math.cos(yaw),x=cam.position.x-s1*cp*D_+c1*dOff.x,z=cam.position.z-c1*cp*D_-s1*dOff.x,y=cam.position.y+sp_*D_-.40+dOff.y+Math.sin(T*1.9)*.012;DRONE.position.set(x,y,z);DRONE.rotation.set(dLean,yaw,dBank,'YXZ');for(const p of dProps)p.rotation.y+=p.userData.s*dt*47;
 if(!see){// you are the drone: its front arms and propellers just edge into the bottom of the shot, giving a little as it moves
  dSway.x+=(clamp(lat*.0011+dTurn*.012,-.03,.03)-dSway.x)*k;dSway.y+=(clamp(vel.y*.0016,-.02,.02)-dSway.y)*k;dSway.z+=(clamp(fwd*.0014,-.02,.035)-dSway.z)*k;cam.updateMatrixWorld();const ds=1.55*clamp(cam.aspect/1.78,.45,1);DRONE.position.set(-dSway.x,(-.240-dSway.y+Math.sin(T*23)*.0005)*ds/1.55,(-.175-dSway.z)*ds/1.55).applyQuaternion(cam.quaternion).add(cam.position);DRONE.quaternion.copy(cam.quaternion).multiply(_dq.setFromEuler(_e.set(.10+dLean*.10,0,dBank*.16)));DRONE.scale.setScalar(ds)}else DRONE.scale.setScalar(1.25);
 const g=Math.max(groundAt(x,-z,y),hit(x,-z)?hAt_(x,-z)-.05:-99),h=y-g;dSpot.visible=see&&h<45;if(dSpot.visible){const w=.8+h*.05;dSpot.position.set(x,g+.05,z);dSpot.scale.set(w,1,w);dSpot.material.opacity=clamp(1-h/45,0,1)}
 if((dHudT+=dt)>.12){dHudT=0;const b=$('#dhud').querySelectorAll('b');b[0].textContent=Math.max(0,Math.round(h));b[1].textContent=Math.round(hs*2.237)}}
const dSway=new V3(),_dq=new THREE.Quaternion();let droneUp=0,dTurn=0,dLook=-9,uPit=0,aPit=-.15;
// on-screen keys: show what each one does, light up as they are pressed, then fade once you have the hang of it
const KUI={walk:[[['W','KeyW ArrowUp'],['S','KeyS ArrowDown'],'walk'],[['A','KeyA ArrowLeft'],['D','KeyD ArrowRight'],'sidestep'],[['Shift','ShiftLeft ShiftRight'],'jog'],[['Space','Space'],'jump'],[['C','KeyC'],'crouch'],[['P','KeyP'],'back to bike'],[['V','KeyV'],'view'],[['M','KeyM'],'map'],[['Tab','Tab'],'fly']],seat:[[['A','KeyA ArrowLeft'],['D','KeyD ArrowRight'],'change seat'],[['Shift','ShiftLeft ShiftRight'],'zoom in'],[['E','KeyE'],'leave']],ride:[[['W','KeyW ArrowUp mgo'],['S','KeyS ArrowDown mback'],'go, brake'],[['A','KeyA ArrowLeft'],['D','KeyD ArrowRight'],'steer'],[['Shift','ShiftLeft ShiftRight'],'faster'],[['B','KeyB'],'assist'],[['P','KeyP'],'walk'],[['V','KeyV'],'view'],[['M','KeyM'],'map'],[['Tab','Tab'],'fly the drone']],drone:[[['W','KeyW ArrowUp mgo'],['S','KeyS ArrowDown mback'],'forward, back'],[['A','KeyA ArrowLeft'],['D','KeyD ArrowRight'],'turn'],[['Space','Space KeyE'],['C','KeyC KeyQ'],'up, down'],[['Shift','ShiftLeft ShiftRight'],'faster'],[['M','KeyM'],'map'],[['Tab','Tab'],'land']]};let kuT=0,kuA=0,kuL=[];
function keyUI(fresh){const o=$('#keys'),L=KUI[mode];o.hidden=!L||touch||locked()||!wasIn;$('#dhud').hidden=mode!=='drone';if(mode!=='drone')dSpot.visible=false;if(o.hidden)return;if(fresh)kuT=kuA=0;kuL=[];o.textContent='';for(const g of L){const s=document.createElement('span');for(const k of g.slice(0,-1)){const b=document.createElement('kbd');b.textContent=k[0];s.append(b);kuL.push([b,k[1].split(' '),false])}s.append(' '+g.at(-1));o.append(s)}}
function keyLights(dt){const o=$('#keys');if(o.hidden||!KUI[mode])return;let any=false;for(const k of kuL){const on=k[1].some(c=>c==='mgo'?mb.go:c==='mback'?mb.back:keys[c]);any||=on;if(on!==k[2]){k[2]=on;k[0].classList.toggle('on',!!on)}}kuT+=dt;if(any)kuA+=dt;/* gone as soon as you are clearly moving */const op='1';if(o.style.opacity!==op)o.style.opacity=op}
let bl_=3.4;const vel=new V3();const bTop=new Map();const hAt_=(x,n)=>{const k=(Math.round(x)+4000)*10000+Math.round(n)+2000;if(bTop.has(k))return bTop.get(k);let h=-9;for(const b of D.B){if(b._o===undefined){b._o=pts(b.p);let a=1e9,c=-1e9,d=1e9,e=-1e9;for(const q of b._o){a=Math.min(a,q.x);c=Math.max(c,q.x);d=Math.min(d,q.y);e=Math.max(e,q.y)}b._bb=[a,c,d,e]}const q=b._bb;if(x<q[0]||x>q[1]||n<q[2]||n>q[3])continue;if(b.t>h&&inPoly(b._o,x,n))h=b.t}if(bTop.size>4e4)bTop.clear();/* a long ride would fill it with every metre of the town */bTop.set(k,h);return h};
const FOVS={t:-9};/* until when the angle of view changes slowly: the first seconds after the opening film */function fovT(f,dt){const n=lerp(cam.fov,f,1-Math.exp(-dt*(T<FOVS.t?1.3:5)));if(Math.abs(n-cam.fov)>.01){cam.fov=n;cam.updateProjectionMatrix()}}
/* ---- maps ---- */
/* the town from straight above, taken in this very model (source/pipeline/aerial.mjs): the big map and the little one lie on it. x, n: its north-west corner, m: metres across. The painted sheet serves if the aerial picture cannot be loaded */
const AIR={x:-800,n:1106,m:1620,i:null,s:null,t:0,k:0,busy:false,no:false,
 // The round map needs its own small sheet. Keep the full 2268-square
 // picture encoded during a ride. The large map can use the small one
 // immediately while decoding the same original at full resolution.
 async ask(early=false){
  if(AIR.s)return AIR.detail();
  if(AIR.busy)return;
  AIR.busy=true;
  const next=()=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r)));
  const u=KEEP.url('data/air.webp');
  try{
   const b=await(location.protocol==='file:'?new Promise((y,n)=>{
    const i=new Image();i.onload=()=>y(i);i.onerror=n;i.src=u
   }):fetch(u,early?{priority:'low'}:undefined).then(r=>{if(!r.ok)throw 0;return r.blob()}));
   const N=1300,m=await createImageBitmap(b,{resizeWidth:N,resizeHeight:N,resizeQuality:'high'});
   const [c,g]=canv(N,N),k=N/AIR.m;
   try{await next();g.drawImage(m,0,0)}finally{m.close()}
   await next();AREA.shade(g,N,N,x=>(x-AIR.x)*k,n=>(AIR.n-n)*k,k);
   await next();AIR.s=c;AIR.t=performance.now();AIR.bytes=b;
   if(!$('#map').hidden)drawMap();
   // Local file URLs cannot be fetched twice as a blob. Discard the
   // source image once the large picture is ready in that case.
   if(location.protocol==='file:')await AIR.detail()
  }catch{if(!early)AIR.no=true}finally{AIR.busy=false}
 },
 async detail(){
  if(!AIR.bytes||AIR.i||AIR.decoding)return;
  const disk=location.protocol==='file:';
  if(!disk&&$('#map').hidden)return;
  AIR.decoding=true;
  try{
   const i=mobile?await createImageBitmap(AIR.bytes,{resizeWidth:1400,resizeHeight:1400,resizeQuality:'high'}):
     await createImageBitmap(AIR.bytes);
   if(disk)AIR.bytes=null;
   if(!disk&&$('#map').hidden){i.close();return}
   AIR.i=i;
   if(!$('#map').hidden)drawMap()
  }catch{/* the round map sheet remains usable */}finally{AIR.decoding=false}
 },
 /* over whatever sheet has been drawn: X, Y place a point, z is a metre */lay(g,X,Y,z,w,h){g.save();g.imageSmoothingQuality='high';g.drawImage(AIR.i,X(AIR.x),Y(AIR.n),AIR.m*z,AIR.m*z);AREA.shade(g,w,h,X,Y,z);g.restore()}};
// A quick close and reopen keeps the decoded sheet. All map exit
// paths change the same hidden attribute, including scene shortcuts.
if(location.protocol!=='file:'){
 const map=$('#map');
 let idle;
 new window.MutationObserver(()=>{
  clearTimeout(idle);
  if(map.hidden&&AIR.i)idle=setTimeout(()=>{
   if(map.hidden&&AIR.i){AIR.i.close();AIR.i=null}
  },5000)
 }).observe(map,{attributes:true,attributeFilter:['hidden']})
}
// Start the small sheet while the opening film covers the street. Do not
// compete with the first town downloads or assume a slow link has room.
// If this optional request fails, the ordinary on-ride attempt still runs.
{const i=setInterval(()=>{
 if(AIR.s||AIR.no){clearInterval(i);return}
 if(AIR.busy)return;
 if(location.protocol==='file:'||window.RIDE&&performance.now()-window.RIDE>(mobile?2500:900)&&!SLO.win){
  clearInterval(i);AIR.ask();return
 }
 if(!window.PLAY||window.RIDE||SLO.full||SLO.win||KEEP.busy||document.hidden||AIR.tried)return;
 const link=navigator.connection;
 if(link?.saveData||/2g|3g/.test(link?.effectiveType))return;
 AIR.tried=true;
 AIR.ask(true)
},250)}
const mm=$('#mini'),mx=mm.getContext('2d'),mapS=cBig.width/GW;let mmT=0;
const MMV=[];/* what the little map shows: drawn again only when that has moved by a sixth of a point or more */
// A bicycle symbol only appears while exploring on foot. The player's
// arrow always gets priority when rider and cycle are a few steps apart.
function bikePin(g,x,y,k){
 g.save();g.translate(x,y);g.scale(k,k);
 g.fillStyle='#124a34';g.lineWidth=1.5;g.strokeStyle='#fff';
 g.beginPath();g.arc(0,0,11,0,Math.PI*2);g.fill();g.stroke();
 g.lineWidth=1.1;g.lineCap='round';g.lineJoin='round';g.beginPath();
 for(const i of [-4.7,4.7]){g.moveTo(i+2.95,2);g.arc(i,2,2.95,0,Math.PI*2)}
 g.moveTo(-4.7,2);g.lineTo(-1.5,-2);g.lineTo(3.3,-2);g.lineTo(0,2);g.closePath();
 g.moveTo(0,2);g.lineTo(-2,-3.6);g.moveTo(-3.3,-3.6);g.lineTo(-1.3,-3.6);
 g.moveTo(4.7,2);g.lineTo(2.7,-4);g.lineTo(4.8,-4);g.stroke();g.restore()
}
// Only the neighbourhood below the round window can be seen. Keep the
// rotated source rectangle small and its origin near the eye. At oblique
// bearings, drawing the whole kilometre-wide sheet could clamp entire
// scan lines to a single colour in a software 2D canvas.
function miniSheet(g,im,x,y,k,span,W){
 const half=Math.ceil(span*k*.5)+3;
 const u=Math.max(0,Math.floor(x)-half),v=Math.max(0,Math.floor(y)-half);
 const w=Math.min(im.width,Math.ceil(x)+half)-u,h=Math.min(im.height,Math.ceil(y)+half)-v;
 if(w<=0||h<=0)return;
 const scale=W/(span*k);
 g.drawImage(im,u,v,w,h,(u-x)*scale,(v-y)*scale,w*scale,h*scale)
}
function minimap(){
 const sheet=AIR.s||_mi;
 // Draw the first usable map immediately, even on a slow display.
 if((++mmT%3&&(!sheet||sheet===MMV[7]))||mode==='title'||mode==='intro'||document.body.classList.contains('clean')||mode==='cine')return;const W=mm.width,z=mode==='drone'?clamp(cam.position.y*3+150,180,700):170,px=third&&mode==='walk'?me.x:cam.position.x,pn=third&&mode==='walk'?me.n:-cam.position.z,d=new V3(0,0,-1).applyQuaternion(cam.quaternion),a=Math.atan2(d.x,-d.z),s=W/z;const walking=mode==='walk'&&!REST.on,go_=walking?[0,bk.x,bk.n]:(mode==='ride'||mode==='drone')&&WAY.f,V=MMV;if(mode!=='orbit'&&!(mmT%15))hereIs(placeName(px,pn));if(V[0]===W&&Math.abs(V[1]-px)*s<.15&&Math.abs(V[2]-pn)*s<.15&&Math.abs(V[3]-a)<.0015&&Math.abs(V[4]-z)<.1&&V[5]===(go_?go_[1]:0)&&V[6]===(go_?go_[2]:0)&&V[7]===sheet&&(!AIR.s||AIR.k===1))return;V[0]=W;V[1]=px;V[2]=pn;V[3]=a;V[4]=z;V[5]=go_?go_[1]:0;V[6]=go_?go_[2]:0;V[7]=sheet;mx.save();mx.fillStyle='#6d7063';mx.fillRect(0,0,W,W);mx.translate(W/2,W/2);mx.rotate(-a);if(AIR.k<1&&_mi)miniSheet(mx,_mi,(px-TR.x0)*mapS,(TR.n0-pn)*mapS,mapS,z,W);
 if(AIR.s){
  AIR.k=_mi?Math.min(1,(performance.now()-AIR.t)/700):1;mx.globalAlpha=AIR.k;
  const k=AIR.s.width/AIR.m;
  miniSheet(mx,AIR.s,(px-AIR.x)*k,(AIR.n-pn)*k,k,z,W);
  mx.globalAlpha=1
 }
 mx.scale(s/mapS,s/mapS);mx.translate(-(px-TR.x0)*mapS,-(TR.n0-pn)*mapS);
 mx.fillStyle='#19c2b2';for(const q of STANDS){if(Math.hypot(q.x-px,q.n-pn)>z)continue;/* outside the frame */const X=(q.x-TR.x0)*mapS,Y=(TR.n0-q.n)*mapS;mx.beginPath();mx.arc(X,Y,4.2*mapS*z/170*.55,0,7);mx.fill()}mx.restore();const f=go_,ca=Math.cos(a),sa=Math.sin(a);if(f){let dx=(f[1]-px)*s,dy=-(f[2]-pn)*s;[dx,dy]=[dx*ca+dy*sa,-dx*sa+dy*ca];const l=hyp2(dx,dy),R=W/2-22;if(l>R){dx*=R/l;dy*=R/l}if(walking){if(l>32)bikePin(mx,W/2+dx,W/2+dy,1.84)}else{mx.fillStyle='#ffce5c';mx.strokeStyle='rgba(20,16,6,.75)';mx.lineWidth=3;mx.beginPath();mx.arc(W/2+dx,W/2+dy,8.5,0,7);mx.stroke();mx.fill()}}
 mx.fillStyle='#fff';mx.strokeStyle='rgba(16,22,28,.8)';mx.lineWidth=5;mx.lineJoin='round';mx.beginPath();mx.moveTo(W/2,W/2-16);mx.lineTo(W/2+12,W/2+13);mx.lineTo(W/2,W/2+6);mx.lineTo(W/2-12,W/2+13);mx.closePath();mx.stroke();mx.fill();mx.font='600 23px "Cabin","Avenir Next",system-ui';mx.textAlign='center';mx.textBaseline='middle';mx.lineWidth=4;const r=W/2-19,nx=W/2-sa*r,ny=W/2-ca*r;mx.strokeText('N',nx,ny);mx.fillText('N',nx,ny)}
/* the name of a place is said once, when you have really come to it, and again only much later */
const HERE={n:'',t:0,busy:0,said:new Map(),h:0};
function sayPlace(n,about='',sec=2.6,line=''){if(!window.RIDE)return;clearTimeout(HERE.l);$('#head').classList.remove('find','line');HERE.said.set(n,T);HERE.busy=T+sec;$('#where').textContent=n;$('#about').textContent=about;$('#found').textContent=line;$('#head').classList.add('show');clearTimeout(HERE.h);HERE.h=setTimeout(()=>$('#head').classList.remove('show'),sec*1e3)}
// A delayed welcome must never replace a new discovery or describe a parked bike.
function firstPlace(){
 if(!window.RIDE||HAND.covered()||HERE.said.size)return;
 const resumed=window.BACK&&found.size>0;
 if(mode!=='ride'&&!(resumed&&(mode==='walk'||mode==='drone')))return;
 HERE.n=HERE.last=mode==='ride'?placeName(bk.x,bk.n):mode==='walk'?placeName(me.x,me.n):placeName(cam.position.x,-cam.position.z);
 sayPlace(HERE.n,'',2.6,resumed?'Resumed · '+visitCount():'')
}
function hereIs(n){if(!window.RIDE||mode==='seat')return;if(n!==HERE.n){HERE.n=n;HERE.t=T}else if(T-HERE.t>.9&&T>HERE.busy&&T-(HERE.said.get(n)??-99)>75&&n!==HERE.last){HERE.last=n;sayPlace(n)}}
/* gone there by the map: the panel says so, and nothing else does */const arrive=n=>{HERE.n=HERE.last=n;HERE.t=T;sayPlace(n)};
/* somewhere new, ticked off */
const visitCount=()=>found.size+' of '+FIND.length+' places visited';
function foundOne(n){
 if(!window.RIDE||found.has(n)||!FIND.some(f=>f[0]===n))return;
 found.add(n);keepPlace();HERE.last=HERE.n;
 const complete=found.size===FIND.length;
 sayPlace(n,STORY[n]||'',STORY[n]?6.2:2.6,complete?'All '+FIND.length+' places visited':visitCount());
 $('#head').classList.add('find');
 if(STORY[n])HERE.l=setTimeout(()=>$('#head').classList.add('line'),2100);
 MOM.found(n);
 // Entry to a seat can finish after the map has been reopened.
 if(!$('#map').hidden){$('#mapt i').textContent=visitCount();drawMap()}
}
/* The sheet is made in small portions while nobody is looking (mapWork); opened before that, the rest is made at once */
/* the painted sheet with all its houses is needed only when the picture from the air does not come (and on phones, 00c_memory.js). Nobody waits for it: made at the first look at the little map, it cost the beginning of every ride a long picture */let _mi=null;const MAPS={job:null,ms:[]};function mapImg(){while(!_mi)mapWork(1e9);return _mi}function mapWork(ms){const t=performance.now();if(_mi)return true;MAPS.job||(MAPS.job=mapMake());do{const a=performance.now(),r=MAPS.job.next();MAPS.ms.push(Math.round(performance.now()-a));if(r.done){_mi=r.value;MAPS.job=null;return true}}while(performance.now()-t<ms);return false}
function*mapMake(){const[c,g]=canv(cBig.width,cBig.height);g.drawImage(cBig,0,0);yield;g.fillStyle='#d8d2c6';g.strokeStyle='#8d877b';g.lineWidth=.6*mapS;const X=x=>(x-TR.x0)*mapS,Y=n=>(TR.n0-n)*mapS;
 /* round the detailed middle the sheet holds photographs from the air by now, or not yet: there the map has the painted land, as it was before them */
 {const[t,q]=paintGround(TR.x0,NB,X1,TR.n0,1.2);yield;const s=[g.fillStyle,g.strokeStyle,g.lineWidth];g.save();g.beginPath();g.rect(0,0,c.width,c.height);g.rect(X(-430),Y(920),900*mapS,1200*mapS);g.clip('evenodd');g.imageSmoothingQuality='high';g.drawImage(q,0,0,q.width,q.height,X(TR.x0),Y(TR.n0),(X1-TR.x0)*mapS,(TR.n0-NB)*mapS);g.restore();t.dispose();q.width=q.height=0;[g.fillStyle,g.strokeStyle,g.lineWidth]=s}yield;
 let nb=0;for(const b of D.B){if(!(++nb%150))yield;g.beginPath();for(let i=0;i<b.p.length;i+=2)g[i?'lineTo':'moveTo'](X(b.p[i]),Y(b.p[i+1]));g.closePath();g.fill();g.stroke()}g.fillStyle='#eceae4';g.beginPath();g.arc(X(0),Y(10),144*mapS,0,7);g.fill();g.fillStyle='#4f8a3a';g.fillRect(X(-52),Y(29),104*mapS,68*mapS);yield;AREA.shade(g,c.width,c.height,X,Y,mapS);yield;return c}
/* one portion at a time, none longer than five thousandths of a second, from soon after the ride begins: ready in two or three seconds */
{const i=setInterval(()=>{if(_mi||AIR.s){clearInterval(i);return}if(AIR.no&&!document.hidden&&!SLO.win&&cBig.width)mapWork(1.5)},90)}
let jump=f=>f();/* gone there by the map: see 20k_passage.js */
/* where one gets off for a place on the map: x, n, what one looks at (x, n), and a height to come down from where there are two levels. What is not named here is found by its entry in FIND: from that spot towards the thing itself */
const GETOFF={'The Olympic Steps':[-6.9,278,-6.9,250],'BOXPARK':[-9,476,-31,494],'The top of the arch':[-13,425,-5.5,99],'Bobby Moore Bridge':[-15,734,-19,754],'Olympic Way':[-28,717,-14,600],'Square of Fame':[-158,228,-158,218.7],
 'Wembley Park station':[-27,762,-36,792],'White Horse Bridge':[-397,-194,-416,-205,14],'Union Park':[140,250,180,300]/* on the path; the meadow stood up to the handlebars before */,'Arena Square':[-96,232,-125,205],'Stadium concourse':[-12.8,352,-5,150],'Brent Civic Centre':[-128,268,-150,340]};
function landing(k){let L=GETOFF[k];if(!L){const f=FIND.find(f=>f[0]===k),p=PL.find(p=>p[0]===k);if(k==='Bobby Moore'){/* so far back that the edge of the terrace no longer hides him, and a little to the side: a mast stands on the straight way. Wherever he stands */const s=f[4].see;L=[s[0]+4,s[1]+14.5,s[0],s[1],POD]}else if(f&&f[4]?.see)L=[f[1],f[2],f[4].see[0],f[4].see[1],f[4].lo?f[4].lo+4:undefined];else{const[,x,n]=f||p,r=toRoad(x,n);if(!r)return null;L=hyp2(r[0]-x,r[1]-n)>8&&!(p&&p[3]>100/* a whole quarter: along its street */)?[r[0],r[1],x,n,r[3]]:[r[0],r[1],r[0]+Math.cos(r[2])*20,r[1]+Math.sin(r[2])*20,r[3]]}}
 const o={x:L[0],n:L[1]},y=groundAt(L[0],L[1],L[4]===undefined?hT(L[0],L[1])+1.2:L[4]+.6);pushOut(o,.45,y+.3);return{x:o.x,n:o.n,y,a:Math.atan2(L[3]-o.n,L[2]-o.x),tx:L[2],tn:L[3]}}
/* three metres in front of one are free after a jump by the map, as after the match (17a_crowd.js) */
function roomAhead(){const r=mode==='ride',w=mode==='walk';if(!r&&!w)return;const a=r?bk.a:Math.atan2(Math.cos(yaw),-Math.sin(yaw)),x=r?bk.x:me.x,n=r?bk.n:me.n;PPL_GR.room=[x+Math.cos(a)*2.6,n+Math.sin(a)*2.6,9.6,(r?bk.y:me.y)||.01]}
function landAt(L,k){
 const yw=a=>Math.atan2(-Math.cos(a),Math.sin(a)),arch=k==='The top of the arch';
 if(arch&&mode!=='drone')setMode('drone');
 if(mode==='ride')mount(L.x,L.n,L.a,L.y);
 else if(mode==='drone'){
  // A named jump has its own framing. A previous dive, turn or take-off
  // must not carry the camera past it, or point at a different landmark.
  // The Shadow Wall is below the road, with 2.1 m of headroom.
  const under=k==='Shadow Wall',back=under?0:22;
  const x=arch?-5.5:L.x-Math.cos(L.a)*back,n=arch?141:L.n-Math.sin(L.a)*back;
  const y=arch?161:under?L.y+1.5:Math.max(L.y+22,hAt_(x,n)+12);
  cam.position.set(x,y,-n);vel.set(0,0,0);droneUp=dTurn=roll=0;
  ty=yaw=yw(arch?-Math.PI/2:L.a);
  aPit=-clamp(.10+(y-groundAt(x,n,y))*.0021,.10,.46);
  pit=tp_=arch?-.30:under?0:-.28;uPit=pit-aPit
 }else{
  if(mode!=='walk'){cam.position.set(L.x,L.y+2,-L.n);setMode('walk')}
  me.y=L.y+1;spawn(L.x,L.n);ty=yaw=yw(L.a);pit=tp_=0
 }
 arrive(k==='Stadium concourse'?'Wembley Stadium':k)
}
function toggleMap(){const m=$('#map');m.hidden=!m.hidden;if(m.hidden){capture();return}clearTimeout(grabT);if(document.pointerLockElement)document.exitPointerLock();$('#mapt i').textContent=visitCount();drawMap()}
function drawMap(){const c=$('#mapc'),r=c.getBoundingClientRect(),g=c.getContext('2d'),dpr=Math.min(2,devicePixelRatio);c.width=r.width*dpr;c.height=r.height*dpr;const cx=-45,cn=clamp(307,TR.n0-GH+c.height/c.width*560,1e9)/* the whole of the map, its golden line with some room round it, and never beyond the end of the ground */,z=Math.min(c.width/1110,c.height/1350),X=x=>c.width/2+(x-cx)*z,Y=n=>c.height/2-(n-cn)*z;g.fillStyle='#6d7063';g.fillRect(0,0,c.width,c.height);if(!AIR.s&&_mi)g.drawImage(_mi,X(TR.x0),Y(TR.n0),GW*z,GH*z);/* paler than the ground itself, like paper: the names are what is read here */if(AIR.i)AIR.lay(g,X,Y,z,c.width,c.height);else{if(AIR.s){g.imageSmoothingQuality='high';g.drawImage(AIR.s,X(AIR.x),Y(AIR.n),AIR.m*z,AIR.m*z)}else{g.fillStyle='rgba(247,243,234,.46)';g.fillRect(0,0,c.width,c.height)}AIR.ask()}g.lineJoin='round';if(mode==='walk')for(const q of STANDS){/* only who is on foot looks for a bike */g.fillStyle='#0d7f78';g.beginPath();g.arc(X(q.x),Y(q.n),2.3*dpr,0,7);g.fill()}
 // Keep the match button clear of Shadow Wall even on a short landscape phone.
 const compact=c.height/dpr<310;
 const used=[],fs=(c.width/dpr<560?clamp(Math.min(c.width,c.height)/dpr*.042,12,13.5):16)*dpr;g.textAlign='center';g.textBaseline='middle';/* a place for the name beside its dot where it covers nothing; false if there is none */const spot=(k,x,n,dot,id,used)=>{g.font=`${dot?600:500} ${fs}px "Cabin","Avenir Next",system-ui`;const w=g.measureText(k).width,s=w/2+11*dpr;for(const[dx,dy]of dot?[[s,0],[-s,0],[s,-.85],[s,.85],[-s,-.85],[-s,.85],[-s,-1.6],[s,-1.6],[s,1.6],[-s,1.6],[0,-1.2],[0,1.25],[-s,-2.4],[s,-2.4],[-s,2.4],[s,2.4],[0,-2.45],[0,2.45],[-s,-3.2],[s,-3.2],[-s,3.2],[s,3.2]]:[[0,0],[0,-1.2],[0,1.2]]){const X0=X(x)+dx,y=Y(n)+dy*fs;if(X0-w/2<8*dpr||X0+w/2>c.width-8*dpr||y<fs||y>c.height-fs||used.some(u=>Math.abs(X0-u[0])<(w+u[2])/2+4*dpr&&Math.abs(y-u[1])<fs*1.22))continue;used.push([X0,y,w,id]);return[k,X0,y,dot]}
  // The parked bike can leave just enough room for the short venue name.
  return k==='OVO Arena Wembley'?spot('OVO Arena',x,n,dot,id,used):null
 },
  write=q=>{const[k,x,y,dot]=q;g.font=`${dot?600:500} ${fs}px "Cabin","Avenir Next",system-ui`;g.lineWidth=(AIR.s?4.5:4)*dpr;g.strokeStyle=AIR.s?'rgba(12,16,20,.72)':'rgba(247,243,234,.88)';g.fillStyle=AIR.s?dot?'#fff':'rgba(255,255,255,.80)':dot?'#12181e':'#4d555a';g.strokeText(k,x,y);g.fillText(k,x,y)};
 /* on a match day the pitch is where the final is played: one click and one walks in */const fin=match&&SEAT.can(),NM=k=>k==='The pitch'&&fin?'Watch the final':compact&&k==='OVO Arena Wembley'?'OVO Arena':k;for(const[k,x,n]of FIND){const on=!found.has(k)||fin&&k==='The pitch';g.beginPath();g.arc(X(x),Y(n),(on?5.5:4.5)*dpr,0,7);g.fillStyle=on?'#ffb81f':'#fff';g.strokeStyle='#12181e';g.lineWidth=3*dpr;g.stroke();g.fill();used.push([X(x),Y(n),9*dpr,k])}
 // Reserve the entire match button before placing the parked bike, including
 // on phones where the pitch has no discovery dot.
 let onMatch=null;
 if(fin){
  const k=NM('The pitch');
  g.font=`600 ${fs}px "Cabin","Avenir Next",system-ui`;
  const w=g.measureText(k).width+(compact?10:22)*dpr,h=fs*.95;
  // Allow for the actual font, including the fallback while Cabin loads.
  // On the smallest maps keep the pitch inside the button and both
  // neighbouring dots outside its edges.
  let x=X(0),y=Y(10);
  for(const [px,py,,id] of used){
   if(id==='Shadow Wall')x=Math.max(x,px+w/2+8*dpr);
   if(id==='The top of the arch')y=Math.max(y,py+h+6*dpr)
  }
  g.fillStyle='#12181e';g.beginPath();g.roundRect(x-w/2,y-h,w,h*2,h);g.fill();
  g.fillStyle='#ffc64d';g.fillText(k,x,y+fs*.04);used.push([x,y,w,'The pitch']);
  onMatch=(px,py)=>Math.hypot(Math.max(0,Math.abs(px-x)-w/2+h),py-y)<=h
 }
 let bike=false;
 if(mode==='walk'&&!REST.on&&hyp2(bk.x-me.x,bk.n-me.n)*z>26*dpr){
  const px=X(bk.x),py=Y(bk.n);
  // Keep the pin clear of destination dots and the edges of the match button.
  if(!used.some(([x,y,w])=>w>10*dpr?
    Math.abs(px-x)<w/2+12*dpr&&Math.abs(py-y)<fs+12*dpr:
    hyp2(px-x,py-y)<20*dpr)){
   bikePin(g,px,py,dpr);used.push([px,py,21*dpr,'Your bike']);bike=true
  }
 }
 // Try label orders until every destination fits, then add secondary labels.
 {let best=null;for(let i=0;i<FIND.length*2;i++){const L=[...FIND.slice(i%FIND.length),...FIND.slice(0,i%FIND.length)];if(i>=FIND.length)L.reverse();if(fin){const pitch=L.findIndex(f=>f[0]==='The pitch');if(pitch>=0)L.splice(pitch,1)}const u=used.slice(),o=L.map(f=>spot(NM(f[0]),f[1],f[2],1,f[0],u)).filter(Boolean);if(!best||o.length>best[0].length)best=[o,u];if(o.length===L.length)break}used.splice(0,used.length,...best[1]);best[0].forEach(write)}
 if(bike){
  const name=spot('Your bike',bk.x,bk.n,1,'Your bike',used);
  if(name)write(name)
 }
 for(const[k,x,n]of PL)if(!FIND.some(f=>f[0]===k)){const q=spot(k==='Stadium concourse'?'Wembley Stadium':k,x,n,0,k,used);if(q)write(q)}
 {const px=cam.position.x,pn=-cam.position.z,d=new V3(0,0,-1).applyQuaternion(cam.quaternion),k=dpr*.95;g.save();g.translate(X(px),Y(pn));g.rotate(Math.atan2(d.x,-d.z));g.fillStyle='#12181e';g.strokeStyle='#fff';g.lineWidth=4.5*dpr;g.beginPath();g.moveTo(0,-13*k);g.lineTo(9.5*k,10*k);g.lineTo(0,5*k);g.lineTo(-9.5*k,10*k);g.closePath();g.stroke();g.fill();g.restore()}
 c.onclick=e=>{/* During a turn the canvas may already have its new shape while the map still has its old one. */
  const q=c.getBoundingClientRect();if(!q.width||!q.height||!z)return;
  const px=(e.clientX-q.left)*c.width/q.width,py=(e.clientY-q.top)*c.height/q.height,[x,n]=AREA.pull(cx+(px-c.width/2)/z,cn-(py-c.height/2)/z,AREA.EDGE-25)/* a click outside takes one to the nearest place inside */;$('#map').hidden=true;setTimeout(capture,0);if(REST.on)REST.up();/* a name or its dot: to where one sees that very thing */{const m=(touch?9:4)*dpr;let b=null,bd=1e9;for(const u of used){const d=Math.max(Math.abs(px-u[0])-u[2]/2,Math.abs(py-u[1])-(u[2]>10*dpr?fs*.55:u[2]/2));if(d<m&&d<bd){bd=d;b=u[3]}}
  if(onMatch?.(px,py))b='The pitch';
  if(b==='Your bike'&&mode==='walk'){jump(changeTravel);return}
  if(b==='The pitch'){
   if(match&&SEAT.can()){SEAT.enter();audioOn()}
   else sayPlace(b,match?'Fly through the open roof to visit the pitch.':'Choose Match day to visit the pitch.',3.6);
   return
  }
  const L=b&&landing(b);if(L){jump(()=>{landAt(L,b);roomAhead()});return}}jump(()=>{if(mode==='ride'){const r=toRoad(x,n);if(r){mount(...r);roomAhead();arrive(placeName(r[0],r[1]))}return}if(mode==='drone'){cam.position.set(x,Math.max(30,hAt_(x,n)+12),-n);/* towards the arch, not at whatever wall is near */if(Math.hypot(x,n-99)>60){ty=yaw=Math.atan2(x,99-n);uPit=-.1}}else{if(mode!=='walk'){cam.position.set(x,groundAt(x,n,3)+2,-n);setMode('walk')}me.y=hT(x,n)+1;spawn(x,n);roomAhead()}arrive(placeName(x,n))})}}
$('#mini').onclick=toggleMap;$('#mapx').onclick=()=>{$('#map').hidden=true;capture()};
function setMuted(m,say){muted=m;const b=$('#mute');b.classList.toggle('no',m);b.setAttribute('aria-label',m?'Sound is off. Turn it on':'Sound is on. Turn it off');if(!m)audioOn();if(say)toast(m?'Sound off':'Sound on')}
$('#mute').onclick=()=>{setMuted(!muted);el.focus()};
/* the menu: the mouse is free, the bar and the keys are there */
const letGo=()=>{wasIn=true;document.body.classList.remove('fresh');pointerUI();keyUI(true)},openMore=()=>{/* the light and the three ways to go are all there is: show them */scTill=performance.now()+8e3;document.body.classList.remove('fresh')},droneView=()=>{dChase=!dChase;toast(dChase?'Behind the drone':'From the drone')};$('#filmb').onclick=()=>{scene_(5);el.focus();audioOn()};$('#esc').onclick=()=>{if(!noLock)letGo();openMore()};
function setMatch(m){match=m;if(m)for(const c of VT)if(closed(c.e))leave(c);else if(c.rt.some(closed)){unbook(c);c.rt=[]}U.uMatch.value=m?1:0;setSky()}
