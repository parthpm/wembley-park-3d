/* ---------- scale: carriageway widths from lane counts (3.3 m lanes) or UK standard widths ---------- */
{const two={primary:9.9,secondary:8.6,tertiary:7.3,unclassified:7.0,residential:6.0,service:4.2,primary_link:6.6,tertiary_link:5.5},one={primary:6.6,secondary:6.0,tertiary:4.6,unclassified:4.6,residential:4.2,service:3.4,primary_link:4.6,tertiary_link:4.2};for(const l of[...D.lines,...D.ribs]){if(!two[l.c])continue;const n=parseInt(l.L);l.w=n?Math.max(3.6,n*3.3*(l.c==='residential'?.9:1)):(l.o?one:two)[l.c]}}
/* ---------- terrain sampling ---------- */
const th=TR.th||new Int16Array(Uint8Array.from(atob(TR.b64),c=>c.charCodeAt(0)).buffer);// centimetres, from 00a_town.js
var yardH=null;// set in 02c_m_yard.js: exact heights either side of the yard's retaining wall
function hT(x,n){if(yardH!==null){const h=yardH(x,n);if(h!==undefined)return h}const fx=clamp((x-TR.x0)/TR.s,0,TR.nx-1.001),fz=clamp((TR.n0-n)/TR.s,0,TR.nz-1.001),i=fx|0,j=fz|0,u=fx-i,v=fz-j,k=j*TR.nx+i;
 /* the same two triangles the ground is drawn with, so nothing floats or sinks where it bends */const b=th[k+TR.nx],d=th[k+1];return(u+v<=1?th[k]+(d-th[k])*u+(b-th[k])*v:th[k+TR.nx+1]+(b-th[k+TR.nx+1])*(1-u)+(d-th[k+TR.nx+1])*(1-v))/100}
const pts=a=>{const o=[];for(let i=0;i<a.length;i+=2)o.push(new THREE.Vector2(a[i],a[i+1]));return o};
function inPoly(p,x,n){let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a.y>n)!=(b.y>n)&&x<(b.x-a.x)*(n-a.y)/(b.y-a.y)+a.x)c=!c}return c}
// Olympic Way centreline (OSM way 287131757)
const OW=[[-6,150],[-6,172],[-6,234],[-6.6,266],[-7,285],[-8,296],[-11,409],[-15,529],[-16,542],[-18,640],[-20,706],[-23,731],[-34,764.5],[-37.8,781],[-38,790]];
const owX=n=>{for(let i=1;i<OW.length;i++)if(n<=OW[i][1]){const a=OW[i-1],b=OW[i];return lerp(a[0],b[0],clamp((n-a[1])/(b[1]-a[1]),0,1))}return -38};
const ST0=5.05,ST1=13.7,SN0=265.6,SN1=233.8,NR=48,ST_L=4,          // Olympic Steps: 48 risers, 4 flights
 STW=-24.9,STE=13.2,STRIP=-23.93; // their west and east edge (laser survey: 38 m, middle -5.8) and the first of the nine light strips, 4.52 m apart; everything on them hangs on this one number
/* treads of 45 cm and landings 4 m deep: a flight measures 5 m in p007, and p003 and p091 look down on the wide landings with their two ribbed strips */
const stair=[];{const land=ST_L,tr=((SN0-SN1)-3*land)/44;let n=SN0,y=ST0;for(let f=0;f<4;f++){for(let i=0;i<12;i++){y+=(ST1-ST0)/NR;stair.push([n,y]);if(i<11)n-=tr}n-=f<3?land:0}}
const ST_R=(ST1-ST0)/NR;function stepY(n){let y=ST0;for(const s of stair){if(n<=s[0])y=s[1];else break}return y}
const HALL_Y=9.2;
/* the station steps: t metres up them from the foot, s across them (east +). Three flights of 14 with two landings, read off photographs p045, p055 and p056; their place, turn and width from the open laser survey: they climb almost due north, and the front edge of the roof runs due west to east */
const STN=(()=>{const a=[-33.4,764],b=[-34.5,780.1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L,un=(b[1]-a[1])/L,LAND=1.6,run=(L-2*LAND)/3,Y0=2.15,RI=(HALL_Y-Y0)/42,T=[0,run,run+LAND,2*run+LAND,2*run+2*LAND,L],
 h=t=>{if(t<=0)return Y0;if(t>=L)return HALL_Y;const k=Math.min(2,Math.floor(t/(run+LAND))),u=Math.min(1,(t-k*(run+LAND))/run);return Y0+RI*14*(k+u)};
 return{a,b,L,roof:[[-52.5,780.6],[-7.5,779.4],[-5.5,784],[-29.5,800.5],[-40.5,801]]/* the high roof, seen from above in the survey */,ux,un,run,LAND,RI,T,h,t:(x,n)=>(x-a[0])*ux+(n-a[1])*un,s:(x,n)=>(x-a[0])*un-(n-a[1])*ux,y:(x,n)=>{const t=(x-a[0])*ux+(n-a[1])*un;return t<=0?Math.max(Y0,hT(x,n)+.01):Math.min(HALL_Y,h(t)+RI*.5)}}})();
function owY(n){if(n<SN1)return ST1;if(n<SN0)return stepY(n);if(n>764.5)return STN.y(owX(n),n);return hT(owX(n),n)+.06}

// facade style lookup (data/styles.js, read off photographs)
const WS=window.WSTYLES;function styleOf(b){if(b._s)return b._s;let nm=b.n||(b.i===1485957439?'Madison base':'');const H=b.t-b.b;if(!nm||/^(Solar|Luna|Canada Gardens)$/.test(nm)){const o=pts(b.p);for(const[x,n,k]of WS.AT)if(inPoly(o,x,n)&&H>14)nm=k}
 let s=WS.N[nm];if(nm==='Pinnacle Tower'&&b.t<30)s=WS.N['Pinnacle Tower|low'];const sd=hash(b.i?b.i:b.p.slice(0,4).join()),area=Math.abs(THREE.ShapeUtils.area(pts(b.p)));
 if(!s){if(b.rf||b.k==='house'||(H<10&&area<260))s=WS.HOUSE[sd*WS.HOUSE.length|0];else if(H<15&&!/apart|resid|dorm|hotel/.test(b.k))s=WS.SHED[sd*WS.SHED.length|0];else s=WS.RES[(sd*997|0)%WS.RES.length]}
 return b._s=s}
// OS maps the small platform buildings under the station canopies; the station itself is modelled separately
{const pl=D.plats.map(p=>pts(p.p));D.B=D.B.filter(b=>{if(b.i||b.p[0]>30||b.p[0]<-220||b.p[1]<790||b.p[1]>930)return true;const o=pts(b.p),x=o.reduce((s,q)=>s+q.x,0)/o.length,n=o.reduce((s,q)=>s+q.y,0)/o.length;return!(pl.some(p=>inPoly(p,x,n))||D.chains.some(c=>{for(let i=0;i<c.length;i+=3)if(Math.hypot(c[i]-x,c[i+1]-n)<9)return true;return false}))})}
let PAVE_H=null,beaM=null,PARKED=[],CARG=null,CARM=null,CARM2=null;const hP=(x,n)=>hT(x,n)+(PAVE_H?PAVE_H(x,n):0);
/* Forty Avenue goes under the railway. The map has it as a bridge over it, but the laser survey has the street at 1.2 to 2.1 m in a cutting, the banks on either side at 7.2, and all eight tracks across it at 7.2 to 7.4:
   the heights taken for the street's bridge were those of the railway's. So the street stays on the ground; the slab that carries the tracks is in 08_decks_ramps_steps.js */
{const i=D.ribs.findIndex(r=>r.nm==='Forty Avenue');if(i>=0){const r=D.ribs.splice(i,1)[0];delete r.r;D.lines.push(r)}}
// approach ramps: where a bridge deck ends above the ground, carry the road down at 1 in 16
{const MR=/^(primary|secondary|tertiary|unclassified|residential)/,near=(a,b,x,n)=>Math.hypot(a-x,b-n)<1.2,base=D.ribs.filter(r=>MR.test(r.c)&&r.r.length>5),endY=(x,n)=>{let h=null;for(const r of base)for(const i of[0,r.r.length-3])if(near(r.r[i],r.r[i+1],x,n))h=Math.max(h??-9,r.r[i+2]);return h};
 for(const l of D.lines){if(!MR.test(l.c))continue;for(let i=0;i<l.p.length;i+=2){const y0=endY(l.p[i],l.p[i+1]);if(y0===null||y0-hT(l.p[i],l.p[i+1])<.35)continue;for(const d of[-2,2]){let x=l.p[i],n=l.p[i+1],s=0;const P=[x,n],R=[x,n,y0];let done=false;for(let j=i+d;j>=0&&j<l.p.length&&!done;j+=d){const X=l.p[j],N=l.p[j+1],L=Math.hypot(X-x,N-n);for(let q=Math.min(5,L);;q=Math.min(L,q+5)){const a=x+(X-x)*q/L,b=n+(N-n)*q/L,y=y0-(s+q)*.062,g=hT(a,b);P.push(a,b);R.push(a,b,Math.max(y,g));if(y<=g+.02){done=true;break}if(q>=L)break}s+=L;x=X;n=N}if(P.length>2)D.ribs.push({c:l.c,nm:l.nm,p:P,r:R,w:l.w,o:l.o,L:l.L,solid:1})}}}}
/* the streets stay as they are from here on: the road field (02c_road_field.js) can be made beside the page (00i_beside.js) while it goes on */
const RDM=new Set(['primary','secondary','tertiary','unclassified','residential','primary_link','tertiary_link']),RFW=GW+1,RFH=GH+1,KRAD=4;
const RFA=[D.lines.filter(l=>RDM.has(l.c)||l.c==='service').map(l=>({m:RDM.has(l.c),w:l.w,p:l.p})),RFW,RFH,TR.x0,TR.n0,KRAD],RFJ=beside(roadField,RFA,r=>[r.f.buffer,r.dm.buffer]);RFJ.catch(()=>{});
