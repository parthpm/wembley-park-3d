/* ---------- riding ---------- */
const rideHit=(x,n)=>AREA.far(x,n)>AREA.EDGE+3||hit(x,n);

const clsRead=()=>{cCls2.getContext('2d').getImageData(0,0,cCls2.width,cCls2.height);return{get d(){return cCls2.table().d},at:(a,b)=>cCls2.table().at(a,b),get width(){return cCls2.table().w},get height(){return cCls2.table().h}}};const clsD=clsRead();
// The last rail and pit paint is complete. Tyres read the current
// survey through the table accessor while both canvases are released.
finishSheets().catch(e=>console.warn('ground tables',e));
// Each caller reads the channels immediately, before asking for the next point.
const clsSample=new Uint8Array(3),clsOutside=[255,0,0],clsAt=(x,n)=>{const a=Math.round((x-CR[0])/(CR[2]-CR[0])*clsD.width),b=Math.round((CR[3]-n)/(CR[3]-CR[1])*clsD.height);if(a<0||b<0||a>=clsD.width||b>=clsD.height)return clsOutside;const i=clsD.at(a,b),d=clsD.d;clsSample[0]=d[i];clsSample[1]=d[i+1];clsSample[2]=d[i+2];return clsSample};
const rin={f:0,s:0,brake:0,hard:false,hop:false,wh:false};let gyS=0,camP=new V3(),camInit=true;
function mount(x,n,a,yy){DRIVE.reset(bk);Object.assign(bk,{on:true,x,n,a,v:0,steer:0,lean:0,pitch:0,air:0,vy:0,wh:0,look:0,lookP:0,si:0,li:0,yr:0,sx:undefined,sus:0,sv:0,brk:0,cad:0,pd:0,ft:0,gx:0,gv:0,hp:0,hl:0,shk:0,brush:-9,sd:-1,lm:0,lt:-9,cp:0,cy:a,shf:0,hy:null,offT:0,cr:0,gp:undefined,wf:undefined,h0:undefined,st:undefined,/* nothing left over from the last place */ok:null,esc:null,jw:null,jt:0,jx:undefined,pw:0,dh:undefined});bk.y=groundAt(x,n,yy===undefined?hT(x,n)+1.2:yy+.6);gyS=bk.y;camInit=true}
// look ahead: if something is in the way and there is room to one side, lean the bars that way
function steerRound(b,sp){if(sp<1||b.v<0)return 0;const L=1.0+sp*.62,blk=(a,l)=>{for(let t=.9;t<=l;t+=.45){const x=b.x+Math.cos(a)*t,n=b.n+Math.sin(a)*t;if(rideHit(x,n)||nearObst(x,n,.42,b.y+.3)||groundAt(x,n,b.y+.2)-b.y>.5+t*.15)return t}return 99},c=blk(b.a,L);if(c===99)return 0;for(const k of[.16,.32,.52,.8]){const l=blk(b.a+k,L),r=blk(b.a-k,L);if(l!==r&&Math.max(l,r)>c+.4)return(l>r?-1:1)*clamp(1.35-c/L,.35,1);if(l===99)return(b.av||-1)*.6}return 0}
const TYRE14=Math.sqrt(.1089-.14*.14)-.33,TYRE26=Math.sqrt(.1089-.26*.26)-.33;
function wheelOn(x,n,c,s,y,h){
 // The contact at the axle is also needed to feel a kerb. Read it only once.
 const x1=c*.14,n1=s*.14,x2=c*.26,n2=s*.26;
 return Math.max(h,groundAt(x+x1,n+n1,y)+TYRE14,groundAt(x-x1,n-n1,y)+TYRE14,
                  groundAt(x+x2,n+n2,y)+TYRE26,groundAt(x-x2,n-n2,y)+TYRE26)
}
/* The map ends somewhere, like the zone of a hire bike: the motor lets go in good time, and whoever pedals on is turned round and rides back in the way they came (b.tk, their own track: there it was free a moment ago). Where the whole half circle lies on
   free road the bars do it; anywhere else the bike rolls to a stop, a foot goes down and it is swung round on the spot (edgeBack). Hands on the bars always come first, and along the edge anybody may ride who steers there.
   b.eo: how far out; b.es: how the bars want to go; b.ed: 9 = stop and turn; b.hm: on the way back in, k the place on the track it makes for, sd which way round */
const edgeText=b=>{if(T-(b.eq??-9)>.9){b.eq=T;toast(b.push/* the rider pedals, also while the foot is down for the turn */?'Edge of the hire zone. Turning back.':'Edge of the hire zone.')}},ownHand=b=>T-(b.hk??-9)<.25;/* the rider's own hands (ride), not the bike that follows the road or works its way out of a corner by itself */
/* the place on the own track to make for; false when there is none left */
function edgeAim(b,H,v){const K=b.tk,look=3+v*.55;H.k=Math.min(H.k,K.length-1);while(H.k>=0&&hyp2(K[H.k][0]-b.x,K[H.k][1]-b.n)<look)H.k--;if(H.k<0)return false;const e=Math.atan2(K[H.k][1]-b.n,K[H.k][0]-b.x)-b.a;H.e=Math.atan2(Math.sin(e),Math.cos(e));return true}
/* a track that never was further in (one rode along the edge, or has only just been set down there): then by the roads, the shortest way in */
function edgeWay(b){const deep=(x,n)=>AREA.far(x,n)<AREA.EDGE-34,K=b.tk||(b.tk=[]);if(K.some(q=>deep(q[0],q[1])))return;/* from where their own track begins: that is followed first */const[x0,n0]=K[0]||[b.x,b.n],R=[];let e0=null,bd=45,u0=0;for(const e of edges){const ux=(e.b.x-e.a.x)/e.L,un=(e.b.n-e.a.n)/e.L,u=clamp((x0-e.a.x)*ux+(n0-e.a.n)*un,0,e.L),d=hyp2(e.a.x+ux*u-x0,e.a.n+un*u-n0);if(d<bd){bd=d;e0=e;u0=u}}if(!e0)return;
 const D=new Map(),open=[];for(const[q,l]of[[e0.b,e0.L-u0],[e0.a,u0]])if(AREA.far(q.x,q.n)<Math.max(AREA.EDGE-3,b.eo)){D.set(q,[l,null]);open.push(q)}let end=null;for(let g=0;open.length&&g<900;g++){let j=0;for(let i=1;i<open.length;i++)if(D.get(open[i])[0]<D.get(open[j])[0])j=i;const q=open.splice(j,1)[0],d=D.get(q)[0];if(deep(q.x,q.n)){end=q;break}for(const e of q.out){if(AREA.far(e.b.x,e.b.n)>AREA.EDGE-3)continue;const z=D.get(e.b),l=d+e.L;if(!z||l<z[0]){if(!z||!open.includes(e.b))open.push(e.b);D.set(e.b,[l,q])}}}
 if(!end)return;const P=[];for(let q=end;q;q=D.get(q)[1])P.push([q.x,q.n]);{const ux=(e0.b.x-e0.a.x)/e0.L,un=(e0.b.n-e0.a.n)/e0.L;P.push([e0.a.x+ux*u0,e0.a.n+un*u0])}/* a point every two and a half metres, a metre and a half left of the middle */for(let i=0;i<P.length-1;i++){const p=P[i],r=P[i+1],L=hyp2(r[0]-p[0],r[1]-p[1])||1,x=(r[0]-p[0])/L,n=(r[1]-p[1])/L;for(let d=0;d<L;d+=2.5)R.push([p[0]+x*d+n*1.4,p[1]+n*d-x*1.4])}K.unshift(...R)}
function edgeTrack(b){const K=b.tk||(b.tk=[]),l=K[K.length-1];/* set down somewhere else */if(hyp2(b.x-(b.tx??1e9),b.n-b.tn)>9){K.length=0;b.hm=null;b.ed=b.eh=0}b.tx=b.x;b.tn=b.n;if(!b.hm&&b.v>0&&(!K.length||hyp2(l[0]-b.x,l[1]-b.n)>2)){K.push([b.x,b.n]);if(K.length>75)K.shift()}}
function edgeTurn(b,i,dt){const q=AREA.at(b.x,b.n),e=AREA.EDGE-q[0],ix=q[1],in_=q[2];b.eo=q[0];b.es=0;const quit=()=>{b.ed=0;b.ev=undefined;if(b.hm){b.tk.length=Math.max(0,b.hm.k+1);b.hm=null}};if(e>64)return quit();
 const h=Math.sign(b.v)||1,c=Math.cos(b.a)*h,s=Math.sin(b.a)*h,out=-(c*ix+s*in_),v=Math.abs(b.v),own=ownHand(b),H=b.hm;
 /* so fast that it could still stop three metres before the edge, braking no harder than one does for a red light */let m=out>.12?Math.sqrt(5.6*Math.max(0,e-3)/Math.max(.2,out)):99;
 if(H){if(own||i.f<=0&&v<.3&&!b.esc||e>34||!edgeAim(b,H,v)&&!(!H.r&&(H.r=1)&&(b.tk.length=0,edgeWay(b),H.k=b.tk.length-1)>=0&&edgeAim(b,H,v)))return quit();const a=Math.abs(H.e);b.es=a>1.6&&H.sd?-H.sd*(v>5?.7:1):clamp(-H.e*2.2,-1,1);m=clamp(m,2.4,a>.6?3:7);if(out>-.3)edgeText(b);H.t=a>.9?H.t+dt:0;if(H.t>2.6||a>.9&&H.sd&&T-(b.tc??-9)<.1){b.hm=null;b.ed=9;b.es=0;m=0}}
 else if(out<(b.ed?-.3:.12))return quit();
 else if(h>0&&!own&&b.air<=0){if(!b.ed){if(e<4+v*2.1*Math.max(.35,out)&&!b.eh){/* the whole half circle, wherever on the next metres it begins, on road or path, with nothing on it: looked at once */b.eh=1;const t=ix*-Math.sin(b.a)+in_*Math.cos(b.a)>=0?1:-1,free=k=>{const C=Math.cos(b.a),S=Math.sin(b.a);for(const f of[2,5,8])for(let w=.3;w<3.3;w+=.4){const R=3,X=b.x+C*(f+R*Math.sin(w))-S*k*R*(1-Math.cos(w)),N=b.n+S*(f+R*Math.sin(w))+C*k*R*(1-Math.cos(w)),g=groundAt(X,N,b.y+.4);if(lineGap(X,N)>.1||rideHit(X,N)||Math.abs(g-b.y)>.6||solidPush(X,N,.5,g+.3)||wallPush(X,N,.5,g)||vehPush(X,N,.6,g))return false}return true};
    const sd=i.f>0?free(t)?t:free(-t)?-t:0:0;if(sd){edgeWay(b);b.hm={k:b.tk.length-1,sd,t:0,e:0};edgeText(b)}}
   if(!b.hm&&e<3.8+v*1.1*Math.max(.35,out))b.ed=9}
  if(b.ed===9){m=0;edgeText(b)}}
 if(!b.hm&&!b.ed&&e>30)b.eh=0;if(own){m=Math.max(m,e>-3?1.6:.5);if(out>.12&&e<20)edgeText(b)}/* the motor does not pull against it: from picture to picture it only gets slower */if(v>m){const l=Math.max(m,Math.min(v,b.ev??v)-3.8*dt);b.v=h*l;b.ev=l}else b.ev=v}
/* it has stopped with its nose out, and the rider pedals on: a foot down, and round towards the way they came. And whatever stands in the way out there, pedalling leads away from it: a second and a half within a metre and a half of one place, and the next open way is taken, one after the other */
function edgeBack(b,dt){const near=b.eo>AREA.EDGE-50&&rin.f>0&&!ownHand(b);if(!near||!b.ew||hyp2(b.x-b.ew.x,b.n-b.ew.n)>1.5){b.ew={x:b.x,n:b.n,t:0,l:[]};b.eb=0;if(!near)return}else b.ew.t+=dt;if(b.air>0)return;
 const w=b.ew,swing=(a,t)=>{w.t=t;w.l.push(a);b.eb=0;b.jw={x:b.x,n:b.n,t:T,l:[b.a,a]};b.esc={a,t:0,p:2,x:b.x,n:b.n,w:0,r:3.6};b.h0=a;b.ed=0};
 if(b.ed===9&&!b.esc&&Math.abs(b.v)<.7&&!w.l.length){if((b.eb+=dt)<.05)return;edgeWay(b);const H={k:b.tk.length-1,sd:0,t:0,e:0};if(H.k>=0&&edgeAim(b,H,1)){b.hm=H;swing(b.a+H.e,0);return}const q=AREA.at(b.x,b.n);swing(openWay(b.x,b.n,Math.atan2(q[2],q[1]),b.y,0,undefined,1.7)[0],0);return}
 if(w.t>(w.l.length?2.3:1.5)){/* first the own track once more, and on by the roads */if(!w.l.length&&!b.hm)edgeWay(b);const H={k:b.tk.length-1,sd:0,t:0,e:0};if(!w.l.length&&!b.hm&&edgeAim(b,H,1)){b.hm=H;swing(b.a+H.e,.4);return}const q=AREA.at(b.x,b.n),back=Math.atan2(q[2],q[1]);let m=-9,a=back;for(let k=0;k<16;k++){const A=back+(k&1?-1:1)*Math.ceil(k/2)*.3927,L=openWay(b.x,b.n,A,b.y,0,undefined,.1)[1];let v=Math.min(L,4)+Math.cos(A-back)*.8;for(const z of w.l)if(Math.cos(A-z)>.8)v-=3;if(!w.l.length&&Math.cos(A-b.a)>.8)v-=3;if(v>m){m=v;a=A}}if(b.hm){b.tk.length=0;b.hm=null}swing(a,1)}}
/* where the bike is solid, as rounds: metres ahead, to the right, radius against walls, against things, and at what height. Wheels and frame; then what turns with the bars and goes over with the bike: the tub in front, and the bars from grip to grip */
const BODY=[[.62,0,.30,.26,.3],[.05,0,.30,.26,.3],[-.52,0,.30,.26,.3],[.62,0,.27,.27,.9],[.31,0,.37,.37,1.1]],bodyNow=b=>{const c=Math.cos(b.steer),s=Math.sin(b.steer),l=clamp(Math.sin(b.lean),-.25,.25),t=BODY[3],g=BODY[4];t[0]=.372+.25*c;t[1]=.25*s+.95*l;g[0]=.372-.061*c;g[1]=1.1*l-.061*s};
/* tub and bars only touch a wall from its open side. Far behind the line of one (at the open foot of the Spanish Steps, say) they are not in it: wheels and frame decide there */const near_=(q,k)=>q&&(k<3||q[2]<.5)?q:null;
/* how deep the bike, standing here, is in anything solid */
const inDeep=(x,n,a,y)=>{let m=0;const c=Math.cos(a),s=Math.sin(a);for(let k=0;k<3;k++){const o=BODY[k],X=x+c*o[0]+s*o[1],N=n+s*o[0]-c*o[1],p=wallPush(X,N,o[2],y);if(p)m=Math.max(m,p[2]);const q=solidPush(X,N,o[3],y+o[4]);if(q)m=Math.max(m,q[2]);const v=vehPush(X,N,.28,y);if(v)m=Math.max(m,v[2])}return m};
/* tub and bars are wider than the wheels, and a lane between two rails that lets the wheels through has to let them through as well. So they never throw the bike about: from the side they touch it is held off no faster than it came plus a walk, and not at all where something stands on the other side too, or where the wheels would be pushed into it */
const tubPush=(b,x,n,dt,had)=>{const c=Math.cos(b.a),s=Math.sin(b.a);let g=null,X=x,N=n;for(let k=0;k<2;k++)for(let e=3;e<5;e++){const o=BODY[e],px=X+c*o[0]+s*o[1],pn=N+s*o[0]-c*o[1];for(const q of[near_(wallPush(px,pn,o[2],b.y),e),solidPush(px,pn,o[3],b.y+o[4])]){if(!q||q[2]<.002)continue;if(g&&g[0]*q[0]+g[1]*q[1]<-.2)return null;if(!g||q[2]>g[2])g=[q[0],q[1],q[2]]}if(g&&e===4&&!k){X=x+g[0]*g[2];N=n+g[1]*g[2]}}
 if(!g)return null;const m=Math.min(g[2],(Math.max(0,-(c*g[0]+s*g[1])*b.v)+1.5)*dt-had);if(m<=0)return null;X=x+g[0]*m;N=n+g[1]*m;return inDeep(X,N,b.a,b.y)>Math.max(.002,inDeep(x,n,b.a,b.y))?null:[X,N,g]};
function rideStep(dt){if(!(dt>0))return;const b=bk,i=rin,ca=Math.cos(b.a),sa=Math.sin(b.a),yf=groundAt(b.x+ca*.60,b.n+sa*.60,b.y+.2),yr=groundAt(b.x-ca*.55,b.n-sa*.55,b.y+.2),slope=Math.atan2(clamp(yf-yr,-1.2,1.2),1.15);
 const sp=Math.abs(b.v);
 DRIVE.push(b,i,dt,slope,clsAt(b.x,b.n),U.uWet.value);
 const as=(b.asT=(b.asT+1)%6)===0?(b.as_=steerRound(b,sp)):b.as_;
 const want=b.es||((Math.abs(i.s)>.1&&i.s*as<0)?i.s:clamp(i.s+(i.f>=0?.8*as:0),-1,1));
 DRIVE.turn(b,want,dt,T-b.ht<.6);
 edgeTurn(b,i,dt);
 let {x,n}=DRIVE.position(b,ca,sa,dt);
 let hx=0,hn=0,pen=0,gN=groundAt(x,n,b.y+.05);
 const add=(q,p)=>{if(p>pen){hx=q[0];hn=q[1];pen=p}};
 if(b.eo>AREA.EDGE+3)for(const o of[.55,0,-.5]){const px=x+Math.cos(b.a)*o,pn=n+Math.sin(b.a)*o;const q=AREA.at(px,pn);if(q[0]>AREA.EDGE+5)add([q[1],q[2]],Math.min(.3,q[0]-AREA.EDGE-5));}
 if(!pen&&gN-b.y>.42&&b.air<=0)add([-Math.cos(b.a)*Math.sign(b.v||1),-Math.sin(b.a)*Math.sign(b.v||1)],.05);
 // contact: ease out of it, keep the speed that runs along the surface, and turn to follow it
 if(pen){const h=Math.sign(b.v)||1,d=(Math.cos(b.a)*hx+Math.sin(b.a)*hn)*h,into=Math.max(0,-d),im=Math.abs(b.v)*into,mv=Math.min(pen,dt*2.4+into*Math.abs(b.v)*dt);x+=hx*mv;n+=hn*mv;if(im>2.6&&T-(b.lh||-9)>.5){b.lh=T;b.bump=Math.min(1,im*.16);thud(Math.min(1,im*.14))}
  if(into>.02){b.v*=Math.exp(-dt*(1.2+into*into*(Math.abs(b.v)>1.3?8:0)));let sd=Math.cos(b.a)*-hn+Math.sin(b.a)*hx;if(Math.abs(sd)<.25)sd=b.hs||(b.hs=i.s?-Math.sign(i.s):b.as_?-Math.sign(b.as_):1);else b.hs=Math.sign(sd);const t=Math.atan2(hx*Math.sign(sd)*h,-hn*Math.sign(sd)*h);let q=t-b.a;q=Math.atan2(Math.sin(q),Math.cos(q));if(i.f>0||Math.abs(b.v)>1)b.yr+=(clamp(q*3.2,-2.1,2.1)-b.yr)*(1-Math.exp(-dt*11))}
  gN=groundAt(x,n,b.y+.05)}else if(b.hs&&T-(b.lh||0)>1)b.hs=0;
 b.yr=(b.yr||0)*Math.exp(-dt*(pen?1:7));{/* along the wall, never round and back */const d=b.h0===undefined?0:Math.atan2(Math.sin(b.a-b.h0),Math.cos(b.a-b.h0));if(Math.abs(d)>1.66&&d*b.yr>0&&!i.s)b.yr=0}b.a+=b.yr*dt;
 // the water's edge: wheels stop at anything deeper than a hub, with a splash
 {const s=Math.sign(b.v)||1,fx=x+Math.cos(b.a)*.62*s,fn=n+Math.sin(b.a)*.62*s;if(deepAt(fx,fn)&&!deepAt(b.x,b.n)){if(Math.abs(b.v)>2){b.bump=Math.min(1,Math.abs(b.v)*.09);sfx('pink',{g:.5,dur:.35,off:Math.random()*4,lp:2600,in:.01,out:.3});b.splash=Math.min(1,Math.abs(b.v)/8)}x=b.x;n=b.n;b.v=0;gN=groundAt(x,n,b.y+.05)}}
 // everything is solid: push the whole bike clear every step, however fast it came in, and never leave it indoors
 b.brush=-9;/* contact belongs to this physics step, even with several steps in a frame */let deep=0;{let wx=0,wn=0,any=true,tub=false;const xf=x,nf=n;bodyNow(b);for(let k=0;k<6&&any;k++){any=false;for(let e=0;e<3;e++){const o=BODY[e],X=x+Math.cos(b.a)*o[0],N_=n+Math.sin(b.a)*o[0],q0=wallPush(X,N_,o[2],b.y),q1=solidPush(X,N_,o[3],b.y+o[4]),q2=vehPush(X,N_,.28,b.y),op=e?e<2?.36:-.36:.84,q3=k<2?pplPush(x+Math.cos(b.a)*op,n+Math.sin(b.a)*op,.27,b.y,Math.cos(b.a)*(Math.sign(b.v)||1),Math.sin(b.a)*(Math.sign(b.v)||1)):null;let q=q0,pf=false;if(q3&&(!q||q3[2]>q[2])){q=q3;pf=true}if(q1&&(!q||q1[2]>q[2])){q=q1;pf=false}if(q2&&(!q||q2[2]>q[2])){q=q2;pf=false;const c=q2[3];if(c&&(b.x-c.x)*Math.cos(c.a)+(b.n+c.z)*Math.sin(c.a)>0&&c.v>0)c.v=0;if(Math.cos(b.a)*q2[0]*(Math.sign(b.v)||1)+Math.sin(b.a)*q2[1]*(Math.sign(b.v)||1)<-.45&&Math.abs(b.v)>.2){if(Math.abs(b.v)>2.5&&T-(b.lh||-9)>.5){b.lh=T;b.bump=Math.min(1,Math.abs(b.v)*.1);thud(Math.min(1,Math.abs(b.v)*.12))}b.v=0}}if(q&&q[2]>.002){x+=q[0]*q[2];n+=q[1]*q[2];if(q[2]>deep){deep=q[2];wx=q[0];wn=q[1];b.soft=pf}any=true}}}
  // out of it at the pace it went in, or at a walk: a glide, never a leap
  {const X=x-xf,N=n-nf,l=hyp2(X,N),/* somebody on foot gives way as well: past them at a slant, not in one leap */soft=b.soft&&b.brush===T&&Math.abs(b.v)>1.3,m=soft?(1.9+Math.abs(b.v)*.2)*dt:Math.abs(b.v)*dt*1.25+2.6*dt+.004;if(l>m){x=xf+X*m/l;n=nf+N*m/l}}
  // wedged between two things: stay where we were, unless that is just as deep
  if(any&&deep>.05&&inDeep(x,n,b.a,b.y)>inDeep(b.x,b.n,b.a,b.y)-.001){x=b.x;n=b.n}
  {const q=tubPush(b,x,n,dt,hyp2(x-xf,n-nf)/* what the wheels were moved already */);if(q){x=q[0];n=q[1];if(q[2][2]>deep){deep=q[2][2];wx=q[2][0];wn=q[2][1];b.soft=false;tub=true}}}
  if(deep){const h=Math.sign(b.v)||1,d=(Math.cos(b.a)*wx+Math.sin(b.a)*wn)*h,into=Math.max(0,-d),soft=b.soft&&b.brush===T&&Math.abs(b.v)>1.3;/* a blow against a person has been dealt with (struck); what follows is cloth sliding by */if(!soft&&Math.abs(b.v)*into>2.6&&T-(b.lh||-9)>.5){b.lh=T;b.bump=Math.min(1,Math.abs(b.v)*into*.16);thud(Math.min(1,Math.abs(b.v)*into*.14))}b.v*=Math.exp(-dt*into*(soft?.9:2+into*into*11));let sd=Math.cos(b.a)*-wn+Math.sin(b.a)*wx;if(Math.abs(sd)<.25)sd=b.hs||(b.hs=i.s?-Math.sign(i.s):1);else b.hs=Math.sign(sd);let q=Math.atan2(wx*Math.sign(sd)*h,-wn*Math.sign(sd)*h)-b.a;q=Math.atan2(Math.sin(q),Math.cos(q));if(into>.03&&!b.soft&&!(tub&&inDeep(x,n,b.a+clamp(q,-.08,.08),b.y)>.01/* turning away from it would put a wheel into something else */)&&(i.f>0||Math.abs(b.v)>1))b.yr+=(clamp(q*3.4,-2.4,2.4)-b.yr)*(1-Math.exp(-dt*12));gN=groundAt(x,n,b.y+.05)}
  if(indoors(x,n,b.y)){if(b.sx!==undefined&&!indoors(b.sx,b.sn,b.y)){x=b.sx;n=b.sn;b.v*=.4;gN=groundAt(x,n,b.y+.05)}else{const r=setBack(b,x,n);if(r){/* near the edge a step back is only that, and not another way to look */if(!(b.eo>AREA.EDGE-50&&hyp2(r[0]-x,r[1]-n)<4))b.a=r[2];x=r[0];n=r[1];b.v=0;b.y=gN=groundAt(x,n,(r[3]??hT(x,n))+.6);b.hy=null}}}else{b.sx=x;b.sn=n;if(!deep&&b.air<=0&&(!b.ok||hyp2(x-b.ok[0],n-b.ok[1])>1.5))b.ok=[x,n,b.a,b.y]/* the last place where it stood clear of everything */}}
 /* each wheel rests on the highest thing under its rim, so it climbs a step edge first and never sinks into one */{const c=Math.cos(b.a),q=Math.sin(b.a),gf=groundAt(x+c*.60,n+q*.60,b.y+.05),gr=groundAt(x-c*.55,n-q*.55,b.y+.05),
  f=wheelOn(x+c*.60,n+q*.60,c,q,b.y+.05,gf),r=wheelOn(x-c*.55,n-q*.55,c,q,b.y+.05,gr);if(Math.abs(f-gN)<.55&&Math.abs(r-gN)<.55){gN=(f*.55+r*.60)/1.15;b.gs=Math.atan2(f-r,1.15);
  /* an edge in the way. A wheel that meets one of height h keeps only the part of its speed that points along the new way, cos = 1-h/radius, and each wheel carries half the weight; the tyre swallows the first three centimetres
     or so. A kerb costs a little speed and gives a knock, a flight of steps brings you down to a walk by itself. Down an edge there is only the knock */
  {if(b.air<=0&&b.wf!==undefined){const ds=hyp2(x-b.x,n-b.n),w=Math.abs(b.v),e=h=>h>.045+ds*.1?h-.035:0/* joints, covers and ramps are none */,up=e(gf-b.wf)+e(gr-b.wr),k=(up+(e(b.wf-gf)+e(b.wr-gr))*.7)*w;
   if(k>.08){
    b.forkSpeed+=clamp((gf-b.wf)*w,-.48,.72);
    b.seatSpeed+=clamp((gr-b.wr)*w,-.36,.50)
   }
   if(up&&w>2.2)b.v=Math.sign(b.v)*Math.max(2.2,w*(1-1.06*Math.min(.4,up)));if(k>.08){b.bump=Math.max(b.bump,Math.min(1.1,k*.75));b.shk=Math.max(b.shk||0,Math.min(1,k*.7));thud(Math.min(1,k*.7))}}b.wf=gf;b.wr=gr}}else{b.gs=slope;b.wf=undefined}}
 /* the speed is what the bike really does: held by something, it stands, however hard the pedals are pushed */if(deep||pen)b.tc=T;if((pen||deep&&!(b.soft&&b.brush===T&&Math.abs(b.v)>1.3))&&Math.abs(b.v)>.3&&dt>0){const r0=((x-b.x)*Math.cos(b.a)+(n-b.n)*Math.sin(b.a))/dt,rv=b.rv=(b.rv??b.v)+(r0-(b.rv??b.v))*(1-Math.exp(-dt*20));/* the mean of it: between two walls it swings to and fro from step to step */if(Math.abs(b.v)>Math.abs(rv)+.25)b.v+=(rv-b.v)*(1-Math.exp(-dt*14))}else b.rv=undefined;
 {/* steps are climbed at a brisk run, shoving the bike (a metre of height a second), and bumped down with the brakes on */const ds=hyp2(x-b.x,n-b.n);if(ds>1e-4&&b.air<=0){const r=clamp((gN-(b.gp??gN))/ds,-1.2,1.2);b.cr=(b.cr||0)+(r-(b.cr||0))*(1-Math.exp(-ds/.9))}b.gp=gN;const c=b.cr||0,w=Math.abs(b.v);if(c>.27&&w>2.6)b.v-=Math.sign(b.v)*(w-2.6)*(1-Math.exp(-dt*7));else if(c<-.27&&w>5.5)b.v-=Math.sign(b.v)*(w-5.5)*(1-Math.exp(-dt*2.2))}
 b.odo+=hyp2(x-b.x,n-b.n);b.x=x;b.n=n;
 /* a hop starts with a dip: knees and arms load first, then the bike comes up */if(i.hop&&!b.hl&&b.air<=0&&!(b.hp>0)){b.hp=.10;b.sv-=.55}b.hl=i.hop?1:0;if(b.hp>0){b.hp-=dt;if(b.hp<=0&&b.air<=0){b.vy=2.75;b.air=.001;b.sv+=.7}}if(b.air>0){b.air+=dt;b.vy-=9.81*dt;b.y+=b.vy*dt;if(b.y<=gN&&b.vy<0){b.y=gN;b.air=0;b.bump=Math.min(1.2,-b.vy*.22);thud(Math.min(1,-b.vy*.18));b.forkSpeed=b.seatSpeed=Math.max(-.85,b.vy*.24);b.vy=0}}else if(b.y-gN>.30&&sp>2.2){b.air=.001;b.vy=0}else{const st=gN-b.y;if(Math.abs(st)>.05&&sp>.8){b.bump=Math.max(b.bump,Math.min(.6,Math.abs(st)*1.4+sp*.02));if(Math.abs(st)>.08)thud(.25)}b.y+=st*(1-Math.exp(-dt*24))}
 // sprung body: a knock sets it moving, and it settles in about a third of a second
 if(b.bump>(b.b0||0)+.03)b.sv-=(b.bump-(b.b0||0))*.42;b.b0=b.bump;b.sv+=(-b.sus*190-b.sv*17)*dt;b.sus+=b.sv*dt;
 b.wh+=((i.wh&&sp>1.2&&b.air<=0&&!i.brake&&i.f>=0?.52:0)-b.wh)*(1-Math.exp(-dt*(i.wh?4.5:7)));b.pitch+=((b.air>0?clamp(b.vy*.05,-.12,.16):b.gs??slope)-b.pitch)*(1-Math.exp(-dt*13));b.bump*=Math.exp(-dt*7);DRIVE.spin(b,dt)}
let _thud=0;function thud(k){if(!SN.ac||muted||T-_thud<.12)return;_thud=T;knock(k)}
// Switching assistance preserves speed, camera, route and steering.
const assistButton=$('#mode button[data-v="ride"]');
function assistLabel(){
 const target=bk.roadAssist?'game assist':'250 W road assist';
 assistButton.title='Bike · '+(touch?'Hold':'Press B')+' for '+target;
 assistButton.setAttribute('aria-description','Tap again to change view. Hold or press B for '+target+'.');
 assistButton.setAttribute('aria-keyshortcuts','B')
}
function changeAssist(){
 bk.roadAssist=!bk.roadAssist;assistance.save(bk.roadAssist);bk.shift=0;assistLabel();
 toast(bk.roadAssist?'Road assist · 250 W up to 15.5 mph':'Game assist · faster acceleration')
}
// A short tap keeps its usual meaning. Only the synthetic click after a
// completed hold is consumed. Moving away or losing the pointer cancels it.
{
 assistLabel();
 let down=null,held=false,timer=0;
 function cancel(){clearTimeout(timer);down=null}
 function use(){
  if(down&&mode==='ride'){
   changeAssist();held=true;
   try{navigator.vibrate?.(16)}catch{}
  }
  cancel()
 }
 assistButton.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return;
  cancel();held=false;
  if(mode!=='ride'||e.pointerType==='mouse')return;
  down={id:e.pointerId,x:e.clientX,y:e.clientY,at:e.timeStamp};
  timer=setTimeout(use,550)
 });
 assistButton.addEventListener('pointermove',e=>{
  if(down?.id===e.pointerId&&Math.hypot(down.x-e.clientX,down.y-e.clientY)>12)cancel()
 });
 assistButton.addEventListener('pointerup',e=>{
  if(down?.id===e.pointerId&&e.timeStamp-down.at>=550)use();
  else cancel()
 });
 assistButton.addEventListener('pointercancel',cancel);
 assistButton.addEventListener('pointerleave',cancel);
 assistButton.addEventListener('contextmenu',e=>{if(down||held)e.preventDefault()});
 assistButton.addEventListener('click',e=>{
  if(held&&e.detail){e.preventDefault();e.stopImmediatePropagation()}
  held=false
 },true);
 addEventListener('blur',cancel)
}
function bell(){bk.bell=T;sfx('bell',{g:.42})}
{const b=$('#ring');b.onpointerdown=e=>{e.preventDefault();audioOn();bell();b.classList.add('on');try{navigator.vibrate?.(12)}catch{}};b.onpointerup=b.onpointercancel=b.onpointerleave=()=>b.classList.remove('on')}
function placeBike(dt){
 const b=bk,ft=sst(0,1,b.ft),speed=Math.abs(b.v),lean=leanClear(b,dt)-.15*ft*(b.view?1:.35);
 bIn.rotation.set(lean,0,0);
 bIn.position.set(0,0,0);
 // A wheelie pivots about the back axle. The axle stays in the same place,
 // even on a gradient. The shadow stays on the road as the front wheel rises.
 const p=b.pitch+b.wh,dy=Math.sin(p)-Math.sin(b.pitch),dx=Math.cos(p)-Math.cos(b.pitch);
 const rr=.33*Math.cos(lean),lift=.55*dy-rr*dx,reach=.55*dx+rr*dy;
 const gap=b.air>0?Math.max(0,b.y-groundAt(b.x,b.n,b.y+.05)):0;
 bike.position.set(b.x+Math.cos(b.a)*reach,b.y+.002+.024*(1-Math.cos(lean))+lift,-b.n-Math.sin(b.a)*reach);
 bike.rotation.set(0,b.a,p,'YXZ');
 bPatch.rotation.z=-b.wh;
 bPatch.position.set(-reach*Math.cos(p)-(lift+gap)*Math.sin(p),reach*Math.sin(p)-(lift+gap)*Math.cos(p),0);
 bPatch.set((1-U.uNight.value*.35)*clamp(1-gap*4,0,1),clamp(1-b.wh*7,0,1));
 // Steer about the tilted head tube. The ground angle is the bearing of the
 // wheel, not its rotation about the tube. Resolve the latter after banking.
 const shk=b.shk>.004?Math.sin(T*47)*.085*b.shk:0;
 if(dt)b.shk*=Math.exp(-dt*5.5);
 const steer=Math.atan2(Math.sin(b.steer)*Math.cos(lean),AXD.y*Math.cos(b.steer)-AXD.x*Math.sin(lean)*Math.sin(b.steer))+shk;
 bSteer.quaternion.setFromAxisAngle(AXD,-steer);
 bSteer.position.y=AXP.y+clamp(b.fork*.49,-.003,.002);
 bFW.rotation.z=-b.frontWheel;bRW.rotation.z=-b.wheel;
 function spin(w,angle,rate){
  const f=sst(13,33,Math.abs(rate)),{s,b}=w.userData;
  s.visible=f<.98;b.visible=f>.02;
  b.rotation.z=angle*.86;
  s.material.transparent=f>.01;s.material.opacity=1-f;b.material.opacity=f
 }
 spin(bFW,b.frontWheel,b.spinF);
 spin(bRW,b.wheel,b.spinR);
 const c=b.crank*6.283185,xc=.165*Math.cos(c),yc=.165*Math.sin(c);
 bCr.rotation.z=-c;
 bP[0].position.set(.02+xc,.30-yc,.152);bP[1].position.set(.02-xc,.30+yc,-.152);
 // The pedal follows the pitch of its shoe (source/pipeline/kit/repose.py).
 const q=.192*Math.cos(c-2.443);
 bP[0].rotation.z=-.227-q;bP[1].rotation.z=-.227+q;
 const f=b.on?1:0;b.sf=dt?(b.sf??f)+(f-(b.sf??f))*(1-Math.exp(-dt*7)):f;
 bStand.rotation.z=-1.27*b.sf;
 const bottle=BIKE.bottle;
 bottle.position.x=b.bottleX;
 bottle.rotation.set(Math.PI/2,.14,0,'YXZ');
 bottle.rotateY((.586-b.bottleX)/.034);
 rider.u.rK.value=b.crank+.5;
 const R=rider.ur,hy=clamp(b.look*.75-steer*.72-b.headTurn*1.52-(b.yr||0)*.1,-1,1);
 b.hdY+=(hy-b.hdY)*(1-Math.exp(-(dt||.016)*7));
 const blink=(T+.71*Math.sin(T*.663))%4.1;
 R.rBlink.value=sst(0,.06,blink)*(1-sst(.078,.182,blink));
 R.rFt.value=ft;R.rWh.value=b.wh/.52;R.rSt.value=steer;
 // The hands stay on the levers. The body catches up after the load has
 // shifted. In a corner the head remains more upright than the bicycle.
 R.rGx.value=-Math.min(.075,Math.abs(b.gx)*.0135)-.05*sst(8,15,speed)-.012*b.drive*Math.sin(c*2);
 R.rLn.value=b.lean;R.rSu.value=b.view===0&&mode==='ride'?0:clamp(b.sus*1.3+b.seat*1.5,-.05,.035);
 R.rHd.value.set(b.hdY,clamp(b.lookP*.6-.05-b.gx*.012-b.wh*.75,-.5,.4));R.rWd.value=clamp(speed/9,0,1.2);
 uBr.value.set(b.leftLever,b.rightLever);lap(b.on&&b.view===0&&mode==='ride',ft);
 for(const q of bLev)q.rotation.y=-q.scale.z*(q.scale.z<0?b.leftLever:b.rightLever)*.13;
 const nt=U.uNight.value;headlight.intensity=b.on?nt*nt*36:0;dashLight.intensity=b.on?nt*.07:0;
 if(LITE){const e=dashLight.matrixWorld.elements;PLAIN.u.uDl.value.set(e[12],e[13],e[14],dashLight.intensity)}
 BIKE.mt.lampF.emissiveIntensity=lerp(1.2,7,nt);
 BIKE.mt.lampR.emissiveIntensity=lerp(.9,4,nt)+b.brk*(b.on?3:0);
 BIKE.disp.material.emissiveIntensity=lerp(1.25,.34,nt);
 const sh=Math.min(1,speed/6)*(.23+.76*b.setts+1.12*b.lawn)*(b.air<=0?1:0);
 b.shf+=(sh-b.shf)*(1-Math.exp(-(dt||.016)*3));b.sh=b.shf;display()
}
/* close beside a wall there is no room to lean into it: the bike stands up as far as the head needs */
const bodyPush=(x,n,r,y)=>{let q=wallPush(x,n,r,y);if(q&&q[2]<1.2)return q;q=solidPush(x,n,r,y+1.3);return q&&q[2]<1.2?q:null};/* house walls, and the walls beside ramps and underpasses */
function leanClear(b,dt){let t=0;if(Math.abs(b.lean)>.04){const s=Math.sin(b.a),c=Math.cos(b.a),l=Math.sin(b.lean)*1.72,q=bodyPush(b.x-c*.1+s*l,b.n-s*.1-c*l,.22,b.y);if(q){const d=(q[0]*s-q[1]*c)*q[2];if(d*l<0)t=Math.min(Math.abs(d),Math.abs(l))/Math.abs(l)}}b.lc=(b.lc||0)+(t-(b.lc||0))*(dt?1-Math.exp(-dt*(t>(b.lc||0)?18:4)):1);return b.lean*(1-b.lc)}
const _q=new THREE.Quaternion(),_e=new THREE.Euler(),_f=new V3();
function rideCam(dt){const b=bk,ph=b.crank*6.283185,sh=b.sh,sp=Math.abs(b.v);
 // the head follows the bike but not its every twitch: slow sway from pedalling and paving, all well under 5 Hz
 const o_=b.odo,sway=(Math.sin(o_*1.9)+.6*Math.sin(o_*3.1+1))*.0016*sh+.0012*b.drive*Math.cos(2*ph)+b.seat*.32+b.fork*.15,kp=1-Math.exp(-dt*5);b.cp+=(b.pitch-b.cp)*kp;let dy=b.a-b.cy;dy=Math.atan2(Math.sin(dy),Math.cos(dy));b.cy+=dy*(1-Math.exp(-dt*5.5));b.hy=b.hy==null||Math.abs(b.y-b.hy)>.6?b.y:clamp(b.hy+(b.y-b.hy)*(1-Math.exp(-dt*13)),b.y-.07,b.y+.10)/* never so far behind that they sink into the rider's own chest: steps did that */;
 // riding up Olympic Way the rider's eyes lift with the arch, so that it stays in sight until the steps; nothing changes at the start, nor when you look about yourself
 const up=Math.max(0,-Math.sin(b.a))*(Math.abs(b.x-owX(b.n))<34?1:0)*sst(222,262,b.n)*(.14*sst(545,455,b.n)+.05*sst(400,300,b.n));b.gz=(b.gz||0)+(up-(b.gz||0))*(1-Math.exp(-dt*1.1));
 if(b.view===0){bike.updateMatrixWorld(true);_f.set(-.34+clamp(-b.gx*.0075,-.02,.045),1.575-Math.max(0,-b.gx)*.004,.0048*b.drive*Math.sin(ph));bIn.localToWorld(_f);_f.y+=(b.hy-b.y)+b.sus*.55+sway;/* the eyes stay out of walls, whatever the wheels do */for(let k=0;k<3;k++){const q=bodyPush(_f.x,-_f.z,.22,b.y);if(!q)break;_f.x+=q[0]*q[2];_f.z-=q[1]*q[2]}
  // The edge beams over the underpass give just over two metres of headroom.
  // Tuck in on a hop or wheelie. The road on top has no such limit.
  if(b.y<13.65&&_f.y>13.15&&RRT.in(_f.x,-_f.z))_f.y=13.15+.21*(1-Math.exp((13.15-_f.y)/.21));
  cam.position.copy(_f);const yawL=b.a-Math.PI/2+b.look-b.headTurn;/* a phone held sideways shows little above and below: look down a touch more, or bars and basket fall out of the picture. It comes gently, after the film */b.lo=(b.lo||0)+((touch&&window.RIDE&&innerHeight<500&&innerWidth>innerHeight*1.6?1:0)-(b.lo||0))*(1-Math.exp(-dt*1.4));_e.set(/* the chest tips with the bike at once: the eyes may not stay behind so far that one looks down into one's own lap */clamp(b.cp*.70,b.pitch-.015,b.pitch+.25)+b.wh*.7-.222-.075*b.lo+b.gz+b.lookP+b.sus*.12+clamp(b.gx*.0068,-.036,.018),yawL,-b.lean*.42+(b.shk>.004?Math.sin(T*31)*.010*b.shk:0),'YXZ');cam.quaternion.setFromEuler(_e);rider.o.visible=true;hands(true);fovT((innerWidth<innerHeight?84:66+2*b.lo)+clamp(sp-4,0,13)*.85,dt)}
 else{rider.o.visible=true;hands(false);const side=b.view===2,ya=b.cy+Math.PI+(side?-1.15:0)-b.look,L=(side?4.1:4.6)+(b.cl=(b.cl||0)+(clamp(sp-3,0,12)*(side?.055:.085)-(b.cl||0))*(camInit?1:1-Math.exp(-dt*1.6))),h=(side?1.15:1.95)+b.lookP*-3,tx=b.x+Math.cos(ya)*L,tn=b.n+Math.sin(ya)*L;let d=1;for(let k=.15;k<=1;k+=.08){const x=lerp(b.x,tx,k),n=lerp(b.n,tn,k);if(hit(x,n)&&hAt_(x,n)>b.y+h||wallPush(x,n,.28,b.hy+h-.6)||k>.5&&vehPush(x,n,.45,b.y)){d=Math.max(.2,k-.12);break}}_f.set(lerp(b.x,tx,d),Math.max(groundAt(lerp(b.x,tx,d),lerp(b.n,tn,d),b.hy+2)+.45,b.hy+h),-lerp(b.n,tn,d));if(camInit){b.cd=d;b.cw_=0;camP.copy(_f)}/* and in front of whoever stands at the lens, or stays between it and the rider; somebody who only crosses may cross */const wd=d;if(!camInit){const cy=Math.cos(ya),sy=Math.sin(ya);for(let i=0;i<5&&personNear(b.x+cy*L*d,b.n+sy*L*d,.70);i++)d=Math.max(.36,d-.13);let q=0;for(let s=1.3;s<d*L-.5;s+=.55)if(personNear(b.x+cy*s,b.n+sy*s,.36)){q=s;break}b.cw_=q?Math.min(1,(b.cw_||0)+dt):Math.max(0,(b.cw_||0)-dt*2);if(q&&b.cw_>.45)d=Math.min(d,Math.max(.36,(q-.7)/L));if(d<wd){b.cq_=d;b.ct_=T+.9}else if(T<(b.ct_||0))d=Math.min(d,b.cq_)}{/* in and out without a jolt: a damped spring, stiff for a wall, soft for people */const o=b.cd??1,w=d<o?wd<o?16:6:2.6,x=o-d,q=((b.cv||0)+w*x)*dt,e=Math.exp(-w*dt);b.cv=camInit?0:((b.cv||0)-w*q)*e;b.cd=camInit?d:Math.min(1,d+(x+q)*e)}/* rigid distance, smoothed heading and height: nothing to judder */const gyC=camP.y+(_f.y-camP.y)*(1-Math.exp(-dt*7));_f.x=lerp(b.x,tx,b.cd);_f.z=-lerp(b.n,tn,b.cd);_f.y=gyC;/* never inside a building or under the bank behind you */for(let k=0;k<7&&b.cd>.16&&inBlock(_f.x,-_f.z,_f.y);k++){b.cd-=.12;_f.x=lerp(b.x,tx,b.cd);_f.z=-lerp(b.n,tn,b.cd)}_f.y=Math.max(_f.y,groundAt(_f.x,-_f.z,_f.y-.3)+.3);/* keep the camera under the ceiling of the Royal Route underpass */if(b.y<13&&RRT.in(_f.x,-_f.z))_f.y=Math.min(_f.y,13.36);camP.copy(_f);cam.position.copy(camP);{const dx=b.x-_f.x,dn=b.n+_f.z,l=hyp2(dx,dn)||1;LENS.T=T;LENS.x=_f.x;LENS.n=-_f.z;LENS.y=_f.y;LENS.c=dx/l;LENS.s=dn/l;LENS.L=l;LENS.vx=Math.cos(b.a)*b.v;LENS.vn=Math.sin(b.a)*b.v;U.uCut.value.set(_f.x,_f.z,0,T)}_a.set(b.x+Math.cos(b.cy)*(side?.2:1.6),b.hy+(side?.92:1.18),-(b.n+Math.sin(b.cy)*(side?.2:1.6)));cam.up.set(0,1,0);cam.lookAt(_a);cam.rotateZ(-b.lean*.12);fovT((innerWidth<innerHeight?70:50)+clamp(sp-4,0,13)*1.05,dt)}camInit=false}
/* the rider's own sense: hold the line you were steering, ease off for somebody in front, and pick the line up again once past */
function rideSense(b,dt){const user=Math.abs(rin.s)>.08;if(user)b.ht=T;/* a hand is on the bars, or was a moment ago */
 /* up or down the Olympic Steps with only the pedals going: into the strip between two handrails in good time and along the middle of it, as anybody would */
 if(!user&&rin.f>0&&b.v>-.1&&b.n<SN0+9&&b.n>SN1-(Math.sin(b.a)>0?7:0)&&b.x>-24.2&&b.x<12.5){const u=Math.sin(b.a);if(Math.abs(u)>.55&&b.dh!==undefined){const f=u<0?Math.max(0,b.n-SN0):Math.max(0,SN1-b.n),L0=stepMid(b.x+Math.cos(b.a)/Math.abs(u)*f*.6),o=b.x-L0;/* to one side of the strip, whichever is nearer, and it stays that side all the way: whoever walks there takes the other */if(L0!==b.lm||T-b.lt>.4)b.sd=o>0?1:-1;b.lm=L0;b.lt=T;const L=L0+b.sd*.3,q=clamp((L-b.x)/Math.max(2.2,f*.8),-.8,.8);b.dh=Math.atan2(Math.sign(u),q)}}
 if(user||b.dh===undefined||Math.abs(b.v)<.6||rin.f<=0){b.dh=b.a;b.ga=0}else if(!b.as_){/* back on to the line that was being ridden, not only into its direction: a person ridden round shifts the bike half a metre and turns it a little, and without this it was 4 to 6 m off two hundred metres further on. At most 3 degrees towards it, and only once nobody of the group is left ahead */if(b.ld!==b.dh){b.ld=b.dh;b.lx=b.x;b.ln=b.n}const la=(b.n-b.ln)*Math.cos(b.dh)-(b.x-b.lx)*Math.sin(b.dh);let e=b.dh-(Math.abs(la)<8&&!b.ah&&T-(b.brush??-9)>1.6?clamp(la*.03,-.05,.05):0)-b.a;e=Math.atan2(Math.sin(e),Math.cos(e));if(Math.abs(e)>1.2)b.dh=b.a;else if(Math.abs(e)>.002)rin.s=clamp(-e*2.6,-.55,.55)}
 // Steering through a chosen gap and holding Shift remain manual. With
 // just the pedals pressed, use the stopping distance down the current arc.
 b.pt-=dt;
 if(b.pt<=0){
  b.pt+=.08;
  DRIVE.preview(b,Math.max(1.5,b.v),T-b.ht<.45&&b.v>2.2,PPL_GR,gcell)
 }
 if(b.ah&&rin.f>0&&!rin.hard&&b.v>0){
  if(T-b.ht>=.45&&b.guard>.24&&b.v>.72)b.brakeAid=b.guard;
  else rin.f*=1-(T-b.ht<.45?.82:.92)*b.ah
 }
 /* held up behind people: a ring of the bell, and they drift aside */b.wt_=b.ah&&rin.f>0&&b.v<3.4?(b.wt_||0)+dt:0;if(b.wt_>.9&&T-(bk.bell||-9)>3.5){b.wt_=0;bell()}}
function rideInput(){if(!$('#map').hidden||wasIn&&!locked()&&!noLock&&!touch&&!Object.keys(keys).some(k=>keys[k])&&!mb.go){rin.f=rin.s=0;rin.hard=rin.hop=rin.wh=false;rin.brake=true;return}const gp=padRaw();rin.f=clamp((keys.KeyW||keys.ArrowUp||mb.go?1:0)-(keys.KeyS||keys.ArrowDown||mb.back?1:0)-padV[1]+(gp?gp.t:0),-1,1);rin.s=clamp((keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+padV[0]+(gp?gp.x:0),-1,1);rin.hard=!!(keys.ShiftLeft||keys.ShiftRight||gp?.hard);rin.hop=!!(keys.Space||gp?.hop);rin.brake=!!(keys.KeyQ||gp?.brake);rin.wh=!!(keys.KeyX||gp?.wh);if((keys.KeyW||keys.ArrowUp||mb.go)&&(keys.KeyS||keys.ArrowDown||mb.back))rin.brake=true}
let gpP={};{
 const read=rideInput;
 rideInput=function(){
  read();if(!bk.offT)return;
  rin.f=0;rin.s*=.3;rin.hard=rin.hop=rin.wh=false;rin.brake=true;
  if(bk.offT===1&&canStepOff()){
   bk.offT=2;
   // Let the suspension and wheel transforms finish before changing camera.
   queueMicrotask(()=>{if(bk.offT===2&&mode==='ride')getOff()})
  }
 }
}
function padRaw(){const g=navigator.getGamepads?.()[0];if(!g)return null;const z=x=>Math.abs(x)<.12?0:x,ed=i=>{const d=!!g.buttons[i]?.pressed,e=d&&!gpP[i];gpP[i]=d;return e};if(ed(3))nextView();if(ed(2))bell();ed(1);bk.look-=z(g.axes[2]||0)*.045;bk.lookP=clamp(bk.lookP-z(g.axes[3]||0)*.02,-.5,.6);return{x:z(g.axes[0]||0),t:(g.buttons[7]?.value||0)-(g.buttons[6]?.value||0),hard:g.buttons[5]?.pressed,hop:g.buttons[0]?.pressed,wh:g.buttons[4]?.pressed}}
function nextView(){bk.view=bk.view?0:1;camInit=true}
/* nobody steps off at speed: brake first, then get down on whichever side is free */
// A step either side is preferable to teleporting into a wall, another
// pedestrian or the frame. Keep the bicycle where the brakes brought it to rest.
function closeToBike(x,n,y){
 if(Math.abs(y-bk.y)>1.05)return false;
 const dx=x-bk.x,dn=n-bk.n,c=Math.cos(bk.a),s=Math.sin(bk.a),u=clamp(dx*c+dn*s,-.61,.61);
 return (dx-u*c)**2+(dn-u*s)**2<.40**2
}
function stepOffPoint(){
 const c=Math.cos(bk.a),s=Math.sin(bk.a);
 for(const[f,l]of[[0,.8],[0,-.8],[-.7,.8],[-.7,-.8],[1,.75],[1,-.75],[-1.4,0],[1.6,0],[0,1.4],[0,-1.4]]){
  const X=bk.x+c*f-s*l,N=bk.n+s*f+c*l,o={x:X,n:N};
  if(!pushOut(o,.25,bk.y+.3)||Math.hypot(o.x-X,o.n-N)>.28)continue;
  const {x,n}=o,y=groundAt(x,n,bk.y+.35);
  if(Math.abs(y-bk.y)>.5||AREA.far(x,n)>AREA.EDGE||blocked(x,n)||underDeck(x,n,y)||
     deepAt(x,n)||closeToBike(x,n,y)||vehPush(x,n,.25,y)||personNear(x,n,.49))continue;
  return {x,n,y}
 }
 return null
}
// 20k_passage adds the short camera arc between the saddle and the kerb.
let parkView=fn=>fn();
function canStepOff(){return Math.abs(bk.v)<.65&&bk.air<=0&&!(bk.hp>0)&&Math.abs(bk.wh)<.035}
function getOff(){
 if(mode!=='ride'||!bk.on)return;
 if(!canStepOff()){if(!bk.offT)toast('Braking to a stop…');bk.offT=1;return}
 bk.offT=0;
 const p=stepOffPoint();
 if(!p){toast('No room here. Move a little and try again.');return}
 parkView(()=>{
  bk.v=0;bk.lean=bk.wh=0;bk.ft=1;
  cam.position.set(p.x,p.y+1.66,-p.n);
  cam.quaternion.setFromEuler(_e.set(0,bk.a-Math.PI/2,0,'YXZ'));
  setMode('walk');document.body.classList.remove('newhere');
  // setMode may have taken us to the nearest public road under a raised deck.
  Object.assign(me,p,{vx:0,vn:0,vy:0,air:false,crouch:0});
  yaw=ty=bk.a-Math.PI/2;pit=tp_=bob=bobA=0;
  avatar.yaw=bk.a;
  if(touch)toast('Tap Bike to ride again')
 },true)
}
function walkView(){third=!third;toast(third?'Third person':'First person')}
function changeTravel(){
 if(REST.on){REST.up();return}
 if(mode==='walk'){getOn(bk.x,bk.n,bk.a,bk.y);return}
 if(mode==='drone'){parkView(()=>{setMode('ride');getOff()},false);return}
 if(mode!=='ride')return;
 if(bk.offT){bk.offT=0;toast('Staying on the bike')}else getOff()
}
function getOn(x,n,a,y){
 const take=()=>{mount(x,n,a,y);setMode('ride')};
 if(mode==='walk')parkView(take,Math.hypot(me.x-x,me.n-n)<3.8);
 else take()
}
function nearestBike(){let b=null,bd=3.6;const q=mode==='walk'?me:{x:cam.position.x,n:-cam.position.z},d0=Math.hypot(bk.x-q.x,bk.n-q.n);if(d0<bd){bd=d0;b=[bk.x,bk.n,bk.a,bk.y]}for(const s of STANDS){const d=Math.hypot(s.x-q.x,s.n-q.n);if(d<bd){bd=d;b=[s.x-Math.sin(s.a)*1.9,s.n+Math.cos(s.a)*1.9,s.a]}}return b}
/* a: the way you are heading, which is kept */
function toRoad(x,n,a){let b=null,bd=1e9;for(const e of edges){if(e.shut)continue;const ux=(e.b.x-e.a.x)/e.L,un=(e.b.n-e.a.n)/e.L,back=a!==undefined&&ux*Math.cos(a)+un*Math.sin(a)<0;if(back&&!e.ow)continue;const k=clamp((x-e.a.x)*ux+(n-e.a.n)*un,0,e.L),o=e.ow?0:Math.min(2.4,e.w*.27),px=e.a.x+ux*k-un*o,pn=e.a.n+un*k+ux*o,d=Math.hypot(px-x,pn-n);if(d<bd&&!nearObst(px,pn,.6)&&!hit(px,pn)&&AREA.far(px,pn)<AREA.EDGE-15){bd=d;b=[px,pn,back?Math.atan2(-un,-ux):Math.atan2(un,ux),lerp(e.a.y,e.b.y,k/e.L)]}}return b}
/* out of a place where the bike cannot be: to the road if there is one within 25 metres, or back to where it last stood clear, or to a free place close by. Never across the town */
function setBack(b,x,n){const r=toRoad(x,n,b.a);if(r&&hyp2(r[0]-x,r[1]-n)<=25)return r;const o=b.ok;return o&&!indoors(o[0],o[1],o[3])?o.slice():clearSpot(x,n,b.a,b.y)||(o?null:r)/* set down inside something and never stood clear yet: there is no way back, so the road, however far */}
/* which way is open from here? Sixteen directions, looked along for five metres; the one nearest to where you were going (and to the side you steer) wins */
/* tried: ways that led nowhere just now */function openWay(x,n,a,y,s=0,tried,most=9,from){/* from: the way the rider wants to go; nothing that leads back from there */let b=a,bs=-9,L=0;for(let k=0;k<16;k++){const q=(k&1?-1:1)*Math.ceil(k/2)*.3927;if(Math.abs(q)>most)break;const A=a+q;if(from!==undefined&&Math.cos(A-from)<-.13)continue;const c=Math.cos(A),e=Math.sin(A);let d=.55,h=y;for(;d<5;d+=.35){const X=x+c*d,N=n+e*d,R=d<.8?.22:.36,g=groundAt(X,N,h+.2);/* the map of the houses has squares of a metre and reaches past their walls: whoever stood close to one found no way open at all. So near by the walls themselves are asked */if((d<1.3?AREA.far(X,N)>AREA.EDGE+3||indoors(X,N,g):rideHit(X,N))||Math.abs(g-h)>.42||solidPush(X,N,R,g+.3)||wallPush(X,N,R,g)||vehPush(X,N,.4,g)||deepAt(X,N))break;h=g}let w=d-Math.abs(q)*.55-(s&&q*s>0?.5:0);if(tried)for(const t of tried)if(Math.cos(A-t)>.85)w-=2.5;if(d>1.6&&w>bs){bs=w;b=A;L=d}}return[b,L]}
/* a place to stand near by, clear of everything, looking the same way */
function clearSpot(x,n,a,y){for(let i=0;i<150;i++){const r=.5+i*.1,t=i*2.4,X=x+Math.cos(t)*r,N=n+Math.sin(t)*r,g=groundAt(X,N,y+.3);if(Math.abs(g-y)>1.2||rideHit(X,N)||indoors(X,N,g)||solidPush(X,N,.75,g+.3)||wallPush(X,N,.75,g)||vehPush(X,N,1.2,g)||deepAt(X,N)||personNear(X,N,.9))continue;const o=openWay(X,N,a,g);if(o[1]>4.5)return[X,N,o[0],g]}return null}
/* what a rider does with the front wheel jammed: rolls back a little, turns the bars to where it is open, and rides on. No leap, no menu. Your own brake or reverse ends it.
   Being behind people is not being stuck: they step aside. */
function unjam(b,dt,key){const f=rin.f;/* which way the rider wants to go: as last steered, or as it was before the wall was touched */if(Math.abs(rin.s)>.1)b.st=T;const from=T-(b.st??-9)<3?undefined:b.h0;/* whoever steers against a wall wants out, whichever way */if(Math.abs(rin.s)>.1||f<=0||b.h0===undefined||T-(b.tc??-9)>2.5)b.h0=b.a;const ppl=(T-(b.pn||-9)<.5||T-(b.pp||-9)<.5)&&!(b.pw>3.6);/* people who cannot make room: round them *//* and pulling away slowly, uphill say, is not being stuck either: something must be touching */if(f<=0||b.air>0||ppl||!b.esc&&T-(b.tc??-9)>.25){b.jt=0;b.jx=b.x;b.jn=b.n;if(b.esc&&(f<=0||b.esc.t>5))b.esc=null;if(!b.esc)return false}
 if(!b.esc){if(b.jx===undefined||Math.hypot(b.x-b.jx,b.n-b.jn)>.4){b.jx=b.x;b.jn=b.n;b.jt=0;return false}if((b.jt+=dt)<.55)return false;/* the second time at one place another way is tried, from further back */if(!b.jw||Math.hypot(b.x-b.jw.x,b.n-b.jw.n)>4||T-b.jw.t>25)b.jw={x:b.x,n:b.n,t:T,l:[b.a]};const o=openWay(b.x,b.n,b.a,b.y,key,b.jw.l,/* people never turn you back */b.pw?1.2:9,from);/* a corner: stay there, pushing. Whoever wants out steers, and rolls back the way he came where no way is open */if(!o[1]&&from!==undefined){b.jt=0;return false}b.jw.l.push(o[0]);b.esc={a:o[0],t:0,p:0,x:b.x,n:b.n,w:0};b.jt=0}
 const E=b.esc,go=p=>{E.p=p;E.w=0;E.x=E.qx=b.x;E.n=E.qn=b.n};let e=E.a-b.a;e=Math.atan2(Math.sin(e),Math.cos(e));E.t+=dt;const d=Math.hypot(b.x-E.x,b.n-E.n);/* held is who does not get on, whatever the pedals do */if(E.qx===undefined||Math.hypot(b.x-E.qx,b.n-E.qn)>.14){E.qx=b.x;E.qn=b.n;E.w=0}else E.w+=dt;const far=1+.35*Math.min(3,b.jw.l.length-2);
 if(E.p===0){/* backwards: the bars work the other way round */rin.f=-1;rin.s=Math.abs(e)>2.3?0:Math.abs(e)>.12?Math.sign(e):0;if(d>1.9*far||d>.7*far&&Math.abs(e)<.35||E.w>.6){if(Math.abs(e)>2.3&&d>1.5){const o=openWay(b.x,b.n,b.a,b.y,key,b.jw.l.slice(0,-1),9,from);E.a=o[0]}go(E.w>.6&&Math.abs(e)>.35?2:1)}}
 else if(E.p===2){/* no room to roll either way: a foot on the ground, and the bike is swung round */rin.f=0;rin.s=0;rin.brake=true;b.a+=Math.sign(e)*Math.min(Math.abs(e),dt*(E.r||(ownHand(b)?2.6:1.7)/* whoever steers wants out */));b.dh=b.a;if(Math.abs(e)<.08)go(1)}
 else{rin.f=Math.abs(b.v)>3?0:1;rin.s=clamp(-e*2.4,-1,1);if(E.w>.6&&Math.abs(e)>.35&&!E.sw){E.sw=1;go(2)}else if(d>2.2||Math.abs(e)<.12&&d>.8||E.w>.6||E.t>8){b.esc=null;b.jx=b.x;b.jn=b.n;b.jt=0;b.dh=E.a;b.ga=0;return false}}return true}
/* places to find, in the order of a fine ride: down Olympic Way to the stadium, round by the arena and under Royal Route, over the station bridge, and home by Bobby Moore Bridge.
   Name, a good spot near by (x, n; the map and the way there), how near to that spot counts.
   see: the thing itself (x, n, height; without one a little over the ground). The mark hangs on it, and it counts when it is in the picture; d: so near to the thing that it fills the view, instead of the spot. any: a place all round one, whichever way one looks.
   up: only the drone gets there, at that height. lo, hi: on the bridge, or under it. gate: on a match day from a seat (goSeat) or through the roof */
/* the captain stands up on the terrace, sixteen metres behind its edge: seen from the plaza near the head of the steps, or from beside him */
const FIND=[['BOXPARK',-24,493,18,{see:[-29.6,493,6.5],d:32,any:1}]/* whoever rides past it has been there, wherever they look */,['The Olympic Steps',-8,268,13,{see:[-8,252,9],d:30}],['Bobby Moore',-4,223,15,{see:[...MOORE,POD+4.4],d:54,terrace:1}],['The pitch',0,10,0,{gate:1,see:[0,10,30]}],/* the path by the pond, with the meadow and whoever has a picnic there */['Union Park',140,250,24,{see:[166,266,3],any:1}],['Spanish Steps',-147.1,200,13,{see:[-117,177.9,12.2]}],['Square of Fame',-156.5,221,10,{see:[-158,218.7],d:12}],['OVO Arena Wembley',-127,234,16,{see:[-168,238,14]}],['Shadow Wall',-281,-1,11,{hi:13.2,see:[-272,-1.8,12.9],d:14}],['White Horse Bridge',-404,-205,30,{lo:11}],['The top of the arch',-5.5,99,45,{up:152.6}],['Bobby Moore Bridge',-29,742,16,{see:[-17.2,754],d:24}]].filter(f=>!mobile||!f[4]?.gate/* the phone route has eleven stops */),found=new Set();
/* one true sentence each, never more than fourteen words, each found in two places: wembleypark.com (art trail, attractions, Olympic Steps news), Brent Council's Olympic Way Story and tile mural papers, Wikipedia (Boxpark,
   Statue of Bobby Moore, Wembley Arena, White Horse Bridge, 1923 final), wembleystadium.com and Guinness World Records (arch, seats), New Zealand Herald 2006 (Madonna), Jason Bruges Studio */
const STORY={'The Olympic Steps':'Forty-eight steps, forty metres wide, where a 1970s ramp once stood.','Bobby Moore':'Twice life size, arms folded, one boot resting on the ball.','The pitch':'Ninety thousand seats, and not one behind a pillar.','Union Park':'Seven acres of grass and water, with room for dogs and picnics.','Spanish Steps':'Fifty-eight steps, often painted with one picture. It lines up from here.','Square of Fame':'Look down. Performers have left their handprints here in bronze.','OVO Arena Wembley':'Built as a swimming pool in 1934. Olympic swimmers raced here in 1948.','Shadow Wall':'It senses you passing and draws your shadow in light.','White Horse Bridge':'Named after Billie, hero of the 1923 final. He was really a grey.','The top of the arch':'133 metres up. A Channel Tunnel train would fit inside the tube.','Bobby Moore Bridge':'These tiles date from 1993 and spent years hidden behind adverts.'};let stT=0;
// The statue is outside the bowl, on the terrace above the street. Check the
// sightline against the stadium radius and the deck at the point it crosses it.
function terraceBlocked(target){
 const p=cam.position,dx=target[0]-p.x,dn=target[1]+p.z;
 const t=clamp(((p.z+10)*dn-p.x*dx)/(dx*dx+dn*dn||1),0,1);
 if((p.x+t*dx)**2+(t*dn-p.z-10)**2<STR*STR)return true;
 if(p.y>=POD)return false;
 const k=(POD-p.y)/(target[2]-p.y),x=p.x+k*dx,n=k*dn-p.z;
 return inPoly(TER,x,n)||inPoly(podO,x,n)
}
let droneVisit=null;
function rememberHover(){
 const v=droneVisit??={};
 v.x=cam.position.x;v.n=-cam.position.z;v.y=cam.position.y;v.ty=ty;v.uPit=uPit
}
const stillHovering=()=>droneVisit&&cam.position.x===droneVisit.x&&-cam.position.z===droneVisit.n&&
 cam.position.y===droneVisit.y&&ty===droneVisit.ty&&uPit===droneVisit.uPit;
// Check the explorer after movement, independently of the map refresh and HUD.
// A single view can contain two landmarks. Include already visited places when
// picking the closest, so standing still cannot collect the rest on later frames.
function finds(){
 const air=mode==='drone',foot=mode==='walk';
 if(found.size===FIND.length||(!air&&!foot&&mode!=='ride')||document.hidden||HAND.covered()||SLO.film||WAYIN.on||VIEW.on||REST.on)return;
 const p=foot?me:bk,x=air?cam.position.x:p.x,n=air?-cam.position.z:p.n,y=air?cam.position.y:p.y;
 if(!Number.isFinite(x+n+y))return;
 // Camera sway and a resize change the projection while hovering. Wait for a
 // change in flight or aim before crediting another place from the same view.
 if(air&&stillHovering())return;
 let best=null,nearest=Infinity;
 for(const f of FIND){
  const o=f[4],dx=(o.d?o.see[0]:f[1])-x,dn=(o.d?o.see[1]:o.gate?0:f[2])-n,d2=dx*dx+dn*dn;
  if(d2>=nearest||o.hi&&y>o.hi||o.lo&&y<o.lo)continue;
  if(o.gate){if(!air||!match||y>=62||d2>=62*62)continue}
  else if(o.up){if(!air||Math.abs(y-o.up)>=20||d2>=f[3]*f[3])continue}
  else if(air){
   const r=o.d?o.d*2+14:f[3]+10;
   if(y>=60||d2>=r*r||o.see&&!MOM.inPic(f))continue
  }else{
   const r=o.d||f[3];
   if(d2>=r*r)continue;
   if(o.see&&!o.any&&!MOM.inPic(f)){
    // On a narrow screen, also accept a close pass facing the landmark.
    if(!o.d||d2>o.d*o.d*.64)continue;
    const a=foot?yaw+Math.PI/2:bk.a;
    if(dx*Math.cos(a)+dn*Math.sin(a)<=Math.cos(1)*Math.sqrt(d2))continue
   }
  }
  if(o.terrace&&terraceBlocked(o.see))continue;
  best=f;nearest=d2
 }
 // A drone can coast to a stop after the award. Remember the final view
 // even when the same landmark still wins at the end of the glide.
 if(air&&best)rememberHover();else droneVisit=null;
 if(best&&!found.has(best[0]))foundOne(best[0])
}
// the mouse points your gaze and the bike follows it; A and D turn bike and gaze together. Hold C to glance round without steering
function ride(dt){rideInput();const b=bk,go_=rin.f>0,ks=rin.s,key=Math.abs(rin.s)>.1,ms=!key&&!keys.KeyC&&Math.abs(b.v)>.6&&Math.abs(b.look)>.012;if(ms)rin.s=clamp(-b.look*(b.v<0?-1.9:1.9),-1,1);if(Math.abs(rin.s)>.1)b.hk=T;b.push=go_;/* pedalling, whether or not it moves: people see that */if(b.pn>T-.12&&go_&&Math.abs(b.v)<1.1){b.pw=(b.pw||0)+dt;b.pp=T}else if(T-(b.pp||-9)>.6)b.pw=0;edgeTrack(b);edgeBack(b,dt);b.brakeAid=0;if(!unjam(b,dt,ks))rideSense(b,dt);const a0=b.a;const s=Math.max(1,Math.round(dt*120));for(let i=0;i<s;i++)rideStep(dt/s);/* and whatever pushed it: no further than this */if(b.eo>AREA.EDGE){const q=AREA.pull(b.x,b.n,AREA.EDGE+6);b.x=q[0];b.n=q[1]}{let da=b.a-a0;da=Math.atan2(Math.sin(da),Math.cos(da));if(ms&&!b.as_&&!b.esc)b.look-=da;else if(key||b.as_&&!keys.KeyC)b.look*=Math.exp(-dt*2.6);if(T-dLook>2.5&&b.v>1)b.lookP*=Math.exp(-dt*.9)}placeBike(dt);rideCam(dt)}
/* swoop from the sky to the saddle */
let intro=null;const SPOT=[-13.2,596,-Math.PI/2+.02];
function startRide(){audioOn();el.focus();mount(...SPOT);bk.view=0;placeBike(0);if(matchMedia('(prefers-reduced-motion:reduce)').matches){getOn(...SPOT);capture();return}setMode('intro');capture();intro={t:0,d:2.4}}
const IP=new THREE.CatmullRomCurve3([v(420,520,1500),v(250,300,1080),v(60,120,840),v(-34,34,690),v(-16.5,7,618),v(-13.4,2.35,602.6)],false,'centripetal'),IT=new THREE.CatmullRomCurve3([v(0,40,60),v(-5,40,80),v(-10,40,140),v(-10,22,300),v(-10,6,520),v(-13,1.2,588)],false,'centripetal');
function introStep(dt){intro.t+=dt;const k=Math.min(1,intro.t/intro.d),e=.60+.40*(1-Math.pow(1-k,2.4));IP.getPoint(e,cam.position);IT.getPoint(e,_a);cam.up.set(0,1,0);cam.lookAt(_a);rider.o.visible=true;hands(false);fovT(lerp(46,56,k),dt);placeBike(dt);if(k>=1||intro.skip){intro=null;getOn(...SPOT)}}
function idleTitle(dt){const a=T*.02+2.0;cam.position.set(Math.cos(a)*560-10,230,-(330+Math.sin(a)*560));cam.up.set(0,1,0);cam.lookAt(_a.set(-10,20,-280));fovT(42,dt)}
/* robot cyclist: rides the map looking for places to get stuck */
/* rides along the middle of every mapped road and path, both ways, and reports each place where the bike is held up and what holds it */
function trail(part=0,of=1,box=null,offs=[0]){const out=[],dt=1/40,ov=muted,vt=VT.splice(0);muted=true;let km=0;const L=D.lines.filter(l=>!/^(water|steps)$/.test(l.c)),why=(x,n,y,a)=>{const w=[],fx=x+Math.cos(a)*.75,fn=n+Math.sin(a)*.75;for(const[X,N]of[[fx,fn],[x,n]]){for(const e of SOL.get(solK(Math.floor(X/4),Math.floor(N/4)))||[]){if(y+.3<e[6]||y+.3>e[7])continue;const t=e[4]?clamp(((X-e[0])*e[2]+(N-e[1])*e[3])/e[4],0,1):0,d=Math.hypot(X-e[0]-e[2]*t,N-e[1]-e[3]*t)-e[5];if(d<.45)w.push(['solid',+e[0].toFixed(1),+e[1].toFixed(1),+e[5].toFixed(2),e[6]<-90?'any height':'']);if(w.length>2)break}if(wallPush(X,N,.42,y))w.push(['wall']);if(vehPush(X,N,.42,y))w.push(['car']);if(personNear(X,N,.6))w.push(['person'])}for(const d of[.2,.45,.7,1]){const g=groundAt(x+Math.cos(a)*d,n+Math.sin(a)*d,y+.05)-y;if(Math.abs(g)>.3){w.push(['step',+g.toFixed(2)]);break}}if(AREA.far(fx,fn)>AREA.EDGE)w.push(['edge']);if(deepAt(fx,fn))w.push(['water']);return w};
 L.forEach((l,li)=>{if(li%of!==part)return;if(box&&!l.p.some((q,i)=>i%2===0&&q>box[0]&&q<box[2]&&l.p[i+1]>box[1]&&l.p[i+1]<box[3]))return;for(const off of offs)for(const dir of[1,-1]){const P=[];for(let i=0;i<l.p.length;i+=2)P.push([l.p[i],l.p[i+1]]);if(dir<0)P.reverse();const Q_=[];for(let i=1;i<P.length;i++){const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]),k=Math.max(1,Math.round(d));for(let j=0;j<k;j++)Q_.push([lerp(P[i-1][0],P[i][0],j/k)-(P[i][1]-P[i-1][1])/(d||1)*off,lerp(P[i-1][1],P[i][1],j/k)+(P[i][0]-P[i-1][0])/(d||1)*off])}
  const ins=q=>AREA.far(q[0],q[1])<AREA.EDGE-16;let i=0;while(i<Q_.length&&!ins(Q_[i]))i++;if(i>Q_.length-8)continue;const put=(k,y)=>{const a=Math.atan2(Q_[Math.min(k+3,Q_.length-1)][1]-Q_[k][1],Q_[Math.min(k+3,Q_.length-1)][0]-Q_[k][0]);mount(Q_[k][0],Q_[k][1],a,y??60)};put(i);let last=i,since=0;rin.hard=rin.brake=rin.hop=rin.wh=false;
  for(let t=0;t<240&&i<Q_.length-4;t+=dt){while(i<Q_.length-4&&Math.hypot(Q_[i][0]-bk.x,Q_[i][1]-bk.n)<3.2)i++;if(!ins(Q_[i]))break;let e=Math.atan2(Q_[i][1]-bk.n,Q_[i][0]-bk.x)-bk.a;e=Math.atan2(Math.sin(e),Math.cos(e));rin.s=clamp(-e*2.2,-1,1);rin.f=bk.v>6?0:1;const o0=bk.odo;rideStep(dt);km+=bk.odo-o0;T+=dt;since+=dt;if(i>last){last=i;since=0}else if(since>1.8){out.push({at:[bk.x,bk.n,bk.y].map(q=>+q.toFixed(1)),h:+(bk.y-hT(bk.x,bk.n)).toFixed(1),a:+bk.a.toFixed(2),l:l.c+(off?' '+off:''),v:+bk.v.toFixed(1),why:why(bk.x,bk.n,bk.y,bk.a)});i=Math.min(i+7,Q_.length-1);if(i>=Q_.length-4)break;put(i,bk.y+.4);last=i;since=0}}}});
 muted=ov;VT.push(...vt);rin.f=rin.s=0;return{km:km/1000,out}}
/* what holds the bike at (x,n,y) heading a, with the entry itself */
function holds(x,n,y,a){const o=[],c=Math.cos(a),s=Math.sin(a);for(const d of[.62,.05]){const X=x+c*d,N=n+s*d;for(const e of SOL.get(solK(Math.floor(X/4),Math.floor(N/4)))||[]){if(y+.3<e[6]||y+.3>e[7])continue;const t=e[4]?clamp(((X-e[0])*e[2]+(N-e[1])*e[3])/e[4],0,1):0,q=Math.hypot(X-e[0]-e[2]*t,N-e[1]-e[3]*t)-e[5];if(q<.45)o.push(['solid',...e.map(v=>+v.toFixed(2))])}const w=wallPush(X,N,.40,y);if(w)o.push(['wall',...w.map(v=>+(+v).toFixed(2))]);if(vehPush(X,N,.42,y))o.push(['car']);if(personNear(X,N,.6))o.push(['person'])}for(const d of[.2,.4,.6,.8,1]){const g=groundAt(x+c*d,n+s*d,y+.05)-y;if(Math.abs(g)>.25){o.push(['step',d,+g.toFixed(2)]);break}}return o}
function bot(minutes,seed=1){let s=seed*7919;const rn=()=>(s=(s*16807)%2147483647)/2147483647,bad=[],drops=[],dt=1/45,ov=muted;muted=true;let km=0,falls=0,mxv=0,tested=0;const starts=[SPOT,...STANDS.map(q=>[q.x-Math.sin(q.a)*1.9,q.n+Math.cos(q.a)*1.9,q.a]).filter(q=>AREA.far(q[0],q[1])<AREA.EDGE)/* nobody can be further out */];const leg=minutes*60/starts.length;
 for(const q of starts){mount(...q);tested++;const o0=bk.odo;let node=null,stuck=0,back=0,ok=0,wasY=bk.y,turns=0;for(let t=0;t<leg;t+=dt){if(!node||Math.hypot(node.x-bk.x,node.n-bk.n)<3.2){const c=node?node.out.filter(e=>e.b!==node._p):null;if(c&&c.length){const e=c[rn()*c.length|0];e.b._p=node;node=e.b}else{let b=null,bd=1e9;for(const z of nodes.values()){const d=Math.hypot(z.x-bk.x,z.n-bk.n);if(d<bd&&d>4){bd=d;b=z}}node=b;if(node)node._p=null}if(!node)break}
   let d=Math.atan2(node.n-bk.n,node.x-bk.x)-bk.a;d=Math.atan2(Math.sin(d),Math.cos(d));rin.hard=false;rin.hop=false;rin.wh=false;rin.brake=false;if(back>0){back-=dt;rin.f=-1;rin.s=turns&1?1:-1}else{rin.f=Math.abs(d)>1&&bk.v>3?0:1;rin.s=clamp(-d*1.8,-1,1)}rideStep(dt);if(node&&Math.hypot(node.x-bk.x,node.n-bk.n)<4&&node.y-bk.y>1.6){falls++;if(drops.length<12)drops.push([Math.round(node.x),Math.round(node.n),+(node.y-bk.y).toFixed(1)]);const z=toRoad(bk.x+40,bk.n+20);if(z)mount(...z);node=null}mxv=Math.max(mxv,bk.v);if(!isFinite(bk.x+bk.n+bk.y+bk.v)){bad.push(['NaN',...q]);break}
   if(back<=0&&Math.abs(bk.v)<.35){stuck+=dt;if(stuck>1.1){back=1.5;stuck=0;turns++;if(turns>9){bad.push([Math.round(bk.x),Math.round(bk.n),'from '+Math.round(q[0])+','+Math.round(q[1])]);const r=toRoad(bk.x+rn()*30-15,bk.n+rn()*30-15);if(!r)break;mount(...r);node=null;turns=0}}}else if(bk.v>2){ok+=dt;stuck=0;if(ok>5){turns=0;ok=0}}}km+=(bk.odo-o0)/1000}
 muted=ov;for(const z of nodes.values())delete z._p;return{starts:tested,km:+km.toFixed(1),stuck:bad,falls,drops,topMph:+(mxv*2.237).toFixed(1)}}
