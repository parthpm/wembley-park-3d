/* ---------- life, part 3: the director ----------
   A scene is a place, a condition (hour, weather, match day) and a handful of actors. Each actor follows a script, written as a generator: walk there, turn to her,
   do this, wait for that. Nothing runs until you are within sixty metres. Actors stand in the same list as the crowd, so walkers go round them, cars stop for them
   and the bike cannot ride through them; if you ride at them they step aside and then go back to what they were doing. */
const LSC=LPROP?(()=>{
 const CL=LPOSE.CL,ON=95,OFF=116,GAIT=['w1','w2','w3'],R=()=>rr();let rs=90210;const rr=()=>(rs=rs*16807%2147483647)/2147483647;
 const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
 /* ---- finding a way ---- */
 // whoever stands still all day, by 2 m squares: nobody walks through a conversation
 let SH=null;const shk=(x,n)=>(Math.floor(x/2)+4096)*8192+Math.floor(n/2)+4096,standMap=()=>{SH=new Map();for(const q of STILL){if(SCN.bare&&!(q.hv&&!q.hvx))continue;const k=shk(q.x,q.n),b=SH.get(k);b?b.push(q):SH.set(k,[q])}},
  stood=(x,n,r)=>{if(!SH)standMap();for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const b=SH.get(shk(x+i*2,n+j*2));if(b)for(const q of b)if((q.x-x)**2+(q.n-n)**2<r*r)return true}return false};
 const okAt=(x,n,r,y)=>!stood(x,n,r+.24)&&!solidPush(x,n,r,y+.3)&&!wallPush(x,n,r,y)&&!inWater(x,n,.3);
 /* the ground a scene uses, from its first arrival to its last departure, in half-metre squares. source/tests/life.mjs --claim plays every scene and writes 17f_l0_ground.js */
 const GA='ABCDEFGHI',ground=function*(t){for(const g of t.split(';')){const[h,m='']=g.split(':');let[x,n]=h.split(',').map(Number);yield[x/2,n/2];for(const c of m){const k=GA.indexOf(c);x+=(k/3|0)-1;n+=k%3-1;yield[x/2,n/2]}}};
 // nobody of the standing crowd, of any day, is left on it; a knot of friends goes as a whole
 /* While you ride, the scenes arrive in a street that already has its crowd. So whoever stands on their ground stays until nobody can see them go, and a scene waits for its own ground.
    LEFT: [the people who go together, the scenes that wait for them] */
 let LEFT=[];const clearGround=()=>{const C=new Map(),out=new Map(),G=new Map(),R_=.86,ky=(a,b)=>(a+16384)*32768+b+16384;for(const id in LGROUND)if(LGROUND[id])for(const[x,n]of ground(LGROUND[id])){const k=ky(x*2,n*2),v=C.get(k);if(!v)C.set(k,[id]);else if(!v.includes(id))v.push(id)}
  for(const q of STILL){if(q.hv&&!q.hvx)continue;let ids=null;const a=Math.round(q.x*2),b=Math.round(q.n*2);for(let i=-2;i<3;i++)for(let j=-2;j<3;j++)if(((a+i)/2-q.x)**2+((b+j)/2-q.n)**2<R_*R_){const v=C.get(ky(a+i,b+j));if(v)for(const id of v)(ids||(ids=new Set())).add(id)}
   for(const c of SCN.keep)if((c[0]-q.x)**2+(c[1]-q.n)**2<c[2]*c[2]){ids=ids||new Set();for(const s of SCN.scenes)if(Math.hypot(s.x-c[0],s.n-c[1])<s.r+c[2]+3)ids.add(s.id)}
   if(ids){out.set(q,ids);if(q.cx!==undefined){const k=q.cx+','+q.cn,v=G.get(k)||G.set(k,new Set()).get(k);for(const id of ids)v.add(id)}}}
  const L=new Map();for(const q of STILL){const k=q.cx!==undefined&&!(q.hv&&!q.hvx)?q.cx+','+q.cn:q,ids=G.get(k)||out.get(q);if(!ids)continue;const v=L.get(k)||L.set(k,[[],ids]).get(k);v[0].push(q)}LEFT=[...L.values()];SCN.cleared=out.size;sendOff();return out.size};
 const sendOff=()=>{let n=0;LEFT=LEFT.filter(([Q_])=>{for(const q of Q_)if(!unseen(q.x,q.n))return true;for(const q of Q_){const i=STILL.indexOf(q);if(i>=0){claim(q,0);STILL.splice(i,1);n++}}return false});if(n){SH=null;memo.clear()}};
 SCN.clearGround=clearGround;SCN.bareMap=()=>{SH=null;memo.clear()};
 const clear=(ax,an,bx,bn,r)=>{const L=Math.hypot(bx-ax,bn-an),k=Math.ceil(L/.25);for(let i=1;i<k;i++){const x=lerp(ax,bx,i/k),n=lerp(an,bn,i/k);if(!okAt(x,n,r,HG(x,n)))return false}return true};
 const GN=90,gC=new Float32Array(GN*GN),gF=new Int32Array(GN*GN),gS=new Uint8Array(GN*GN),heap=new Int32Array(GN*GN*2),hk=new Float32Array(GN*GN*2);
 function plan(ax,an,bx,bn,r=.30){if(clear(ax,an,bx,bn,r))return[bx,bn];
  const span=Math.max(Math.abs(bx-ax),Math.abs(bn-an))+9,cs=Math.max(.3,span/(GN-2)),x0=(ax+bx)/2-GN/2*cs,n0=(an+bn)/2-GN/2*cs,id=(x,n)=>clamp(Math.round((n-n0)/cs),0,GN-1)*GN+clamp(Math.round((x-x0)/cs),0,GN-1),X=i=>x0+i%GN*cs,N=i=>n0+(i/GN|0)*cs;
  gC.fill(1e9);gS.fill(0);const s=id(ax,an),t=id(bx,bn);let hn=0;const push=(i,k)=>{let c=hn++;while(c){const p=(c-1)>>1;if(hk[p]<=k)break;hk[c]=hk[p];heap[c]=heap[p];c=p}hk[c]=k;heap[c]=i},pop=()=>{const o=heap[0],i=heap[--hn],k=hk[hn];let c=0;for(;;){let d=c*2+1;if(d>=hn)break;if(d+1<hn&&hk[d+1]<hk[d])d++;if(hk[d]>=k)break;hk[c]=hk[d];heap[c]=heap[d];c=d}hk[c]=k;heap[c]=i;return o};
  gC[s]=0;gF[s]=-1;push(s,0);let ok=false;for(let g=0;hn&&g<8100;g++){const c=pop();if(gS[c]===2)continue;gS[c]=2;if(c===t){ok=true;break}const cx=c%GN,cn=c/GN|0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){if(!i&&!j)continue;const nx=cx+i,nn=cn+j;if(nx<0||nn<0||nx>=GN||nn>=GN)continue;const q=nn*GN+nx;if(gS[q]===2)continue;const x=X(q),n=N(q);if(q!==t&&Math.hypot(x-ax,n-an)>.5&&Math.hypot(x-bx,n-bn)>.5&&!okAt(x,n,r+.04,HG(x,n))){gS[q]=2;continue}let k=gC[c]+Math.hypot(i,j)*cs*(lineGap(x,n,true)<-.1?5:1);if(k<gC[q]){gC[q]=k;gF[q]=c;push(q,k+3*Math.hypot(x-bx,n-bn)/* a step on the carriageway counts five times: without a strong pull the search spreads in a circle and ends before it arrives */)}}}
  if(!ok){SCN.err('no way from '+[ax,an,bx,bn].map(v=>v.toFixed(1)));return[bx,bn]}
  const P=[];for(let c=t;c>=0;c=gF[c])P.push(c);P.reverse();const o=[];let px=ax,pn=an,i=0;while(i<P.length-1){let j=P.length-1;while(j>i+1&&!clear(px,pn,j===P.length-1?bx:X(P[j]),j===P.length-1?bn:N(P[j]),r))j--;px=j===P.length-1?bx:X(P[j]);pn=j===P.length-1?bn:N(P[j]);o.push(px,pn);i=j}return o}
 SCN.errs=[];SCN.back=[];SCN.w={DOGS,TUFT,DOORS,STOPS,PITEMS,PLOB,PLP,WALLS,STILL,people,VT,lineGap,hP,solidPush};SCN.err=m=>{if(SCN.errs.length<60&&!SCN.errs.includes(m))SCN.errs.push(m)};
 const memo=new Map();const way=(ax,an,bx,bn)=>{const k=(ax*4|0)+','+(an*4|0)+','+(bx*4|0)+','+(bn*4|0);let p=memo.get(k);if(!p)memo.set(k,p=plan(ax,an,bx,bn));return p};
 /* ---- an actor ---- */
 // the others in the scene who are standing about: the way goes round them, not up to them
 const round_=(a,p)=>{if(!a.scn||a.scn.A.length<2)return p;let q=p;for(let k=0;k<4;k++){let ax=a.x,an=a.n,hit=null;for(let i=0;i<q.length&&!hit;i+=2){const dx=q[i]-ax,dn=q[i+1]-an,L=Math.hypot(dx,dn);if(L>.8)for(const b of a.scn.A){if(b===a||!b.show||b.path||b.ride)continue;const u=((b.x-ax)*dx+(b.n-an)*dn)/L;if(u<.35||u>L-.35)continue;const s=((b.x-ax)*dn-(b.n-an)*dx)/L;if(Math.abs(s)<.56){hit=[i,ax+dx/L*u,an+dn/L*u,dn/L,-dx/L,s,b];break}}ax=q[i];an=q[i+1]}if(!hit)break;const[i,,,nx,nn,s,b]=hit;let ok=false;for(const e of s>0?[-1,1]:[1,-1]){const X=b.x+nx*e*.74,N=b.n+nn*e*.74;if(okAt(X,N,.2,a.gy)&&!a.scn.A.some(c=>c!==a&&c!==b&&c.show&&!c.path&&Math.hypot(c.x-X,c.n-N)<.5)){if(q===p)q=p.slice();q.splice(i,0,X,N);ok=true;break}}if(!ok)break}return q};
 const PROTO_A={
  // walk to a place; how: gait, speed as a share of its natural one
  go(x,n,o){const p=round_(this,way(this.x,this.n,x,n));this.path=p;this.pi=0;this.st0=1;const g=o?.g||this.gait_;if(this.gc!==g){this.gc=g}this.vk=o?.v||1;this.end=o?.f??null;this.nar=o?.tight||0;return this.there},
  // the same, along points already known to be clear
  line(P,o){this.go_=0;this.path=P;this.pi=0;this.gc=o?.g||this.gait_;this.vk=o?.v||1;this.end=o?.f??null;this.nar=1;return this.there},
  // a few inches or a step or two without turning round
  shift(x,n){this.sx=x;this.sn=n;this.sh=1;return this.shifted},
  face(a){this.ty=a;return this.faced},
  to(x,n){return this.face(Math.atan2(n-this.n,x-this.x))},
  // a movement from beginning to end, then back to standing
  play(k,r=1,from=0){this.clip(k,.32,r);this.cp=from;this.one=!this.c.loop;return this.done},
  // a movement held at its last moment
  hold(k,r=1){this.clip(k,.32,r);this.cp=0;this.one=false;return this.ended},
  rest(k,bt=.4){if(k)this.idle=k;this.clip(this.idle,bt,this.rr);this.one=false},
  clip(k,bt=.35,r=1){const c=CL[this.g][k];if(!c){SCN.err('no clip '+k);return}if(this.c===c&&this.cr===r)return;this.snap(bt);this.c=c;this.cr=r;this.cp=c.loop?R():0},
  snap(bt){if(!this.lH[3])return;this.sW.set(this.lW);this.sF.set(this.lF);this.sH[0]=this.lH[0];this.sH[1]=this.lH[1];this.sH[2]=this.lH[2];this.bt=this.bT=bt},
  // arms (1 left, 2 right, 4 head) from another recording, over whatever the legs do
  over(k,m=3,r=1){if(!k){this.uT=0;return}const c=CL[this.g][k];if(this.u!==c||this.um!==m){if(this.uw>.05)this.snap(.3);this.u=c;this.um=m;this.up=0;this.ur=r}this.uT=1},
  // lead a hand (0 left, 1 right) to a point. frame 0 world (x, up, n), 1 body, 2 chest
  hand(s,fr,x,y,z,g=0,o){const h=this.hd[s];h.tw=1;h.fr=fr;h.x=x;h.y=y;h.z=z;h.g=g;h.rt=o?.rt||3.4;h.or=o?.d?1:0;if(o?.d){h.d[0]=o.d[0];h.d[1]=o.d[1];h.d[2]=o.d[2];h.n[0]=o.n[0];h.n[1]=o.n[1];h.n[2]=o.n[2]}h.ex=o?.e?o.e[0]:-.25;h.ey=o?.e?o.e[1]:-1;h.ez=o?.e?o.e[2]:0;h.hard=o?.hard||0;return this.held},
  drop(s){if(s===undefined){this.drop(0);this.drop(1)}else{this.hd[s].tw=0;this.hd[s].g=0}},
  foot(s,x,y,z,p=0,w=1){const e=this.fT[s];e.x=x;e.y=y;e.z=z;e.p=p;e.tw=w;return e},
  sit(v){this.fix=v?1:0},
  watch(q,y){this.eye=q;this.ey=y}};
 function actor(s,o){const g=AV[o.a].g,A=AV[o.a];/* the same fields in the same order for every actor, as for the crowd (PSN in 17a_crowd.js) */const a={__proto__:PROTO_A,act:1,scn:s,a:o.a,g,sc:.5,x:.5,n:.5,y:.5,gy:.5,yaw:.5,gx:.5,gn:.5,vx:.5,vn:.5,vis:0,l:null,ld:null,o:0,s:0,d:1,L:0,re:0,rt:0,rx:0,rn:0,rs:0,rv:0,rk:0,kd:0,ht:-9,tip:.5,mvd:0,look:0,ls:R()*99,hy:.5,k:1,v:.5,va:.5,vl:0,pr:0,pm:0,ck:null,tt:1,le:0,sw:0,bd:.5,ag:1,ao:0,ax:0,lv:-1,lf:.5,sg:null,sm:null,pz:-1,sT:.5,sS:0,
   flowTime:-1,flowAngle:0,flowSide:0,flowSpeed:1,show:false,free:false,flat:0,fix:0,busy:0,spd:.5,head:0,c:CL[g].i1,cp:R(),cr:.5,rr:.85+R()*.3,one:false,c2:CL[g].w1,c2p:.5,c2w:.5,u:null,up:.5,ur:1,um:3,uw:.5,uT:0,bt:.5,bT:.5,lf_:null,stT:.36,sW:new Float32Array(88),sF:new Float32Array(120),sH:[0,0,0],lW:new Float32Array(88),lF:new Float32Array(120),lH:[0,.9,0],
   ft:[LPOSE.newFoot(),LPOSE.newFoot()],hd:[LPOSE.newHand(),LPOSE.newHand()],fT:[0,1].map(()=>({w:0,tw:0,x:0,y:0,z:0,p:0,yw:0,kx:1,ky:.25,kz:0,kw:.6})),hx_:0,hy_:.5,hip:[0,0,0],hipW:0,hipT:0,pp:.5,pr_:0,ln:.5,sd_:.5,tw:0,nod:.5,lnT:.5,nodT:.5,hyT:.5,twT:.5,ppT:.5,sdT:.5,
   idle:'i1',gait_:GAIT[R()*3|0],gc:null,path:null,pi:0,vk:.5,end:null,ty:null,sh:0,sx:0,sn:0,eye:null,ey:0,ox:0,on:0,wait:.5,gen:null,dead:false,slide:0,
   pr0:undefined,lo_:undefined,nx:undefined,hu:undefined,bug:undefined,fol:undefined,lk:undefined,sf:undefined,nq:undefined,wo:undefined,nw:undefined,wt:undefined,wd:undefined,nr:undefined,wk:undefined,y_:undefined,ww:undefined,ws:undefined,vf:undefined,stk:undefined,rd:undefined,bs:undefined,owe:undefined,wp0:undefined,foot0:undefined,gt:undefined,lane:undefined,lm:undefined,sl:undefined,lj:undefined,rtk:undefined,rto:undefined,rtd:undefined,rtt:undefined,rnr:undefined,rnw:undefined,rcl:undefined,lq:undefined,lqS:undefined,lqT:undefined,ex:undefined,en:undefined,pa:undefined,d0:undefined,fo:undefined,fl:undefined,halt:undefined,am:undefined,ad:undefined,mo:undefined,nom:undefined,od:undefined,om:undefined,bad:undefined,axm:undefined,script:undefined,home:undefined,near:undefined,nobody:undefined,hv:undefined,id0:undefined,atNet:undefined,wr:undefined,fan:undefined,team:undefined,scf:undefined,scarf:undefined,back:undefined,ride:undefined,bkm:undefined,hdl:undefined,still:undefined,sit_:undefined,yf:undefined,thru:undefined,gy0:undefined,hid:undefined,st0:undefined,nar:undefined,yT:undefined,yawv:undefined,ph:undefined,kerb:undefined,fa:undefined,k_:undefined,lp0:undefined,sc_:undefined,fl_:undefined,trayOn:undefined,go_:undefined,cl:undefined,climb:undefined,climbing:undefined,slide_:undefined,bk:undefined,bg:undefined,pg:undefined,sh_:undefined,br:undefined,rd_:undefined};a.vk=a.bT=a.lf=a.cr=a.sc=1;a.tip=a.c2p=a.c2w=a.gy=a.pp=a.spd=a.sdT=a.sd_=a.v=a.y=a.wait=a.vn=a.ln=a.vx=a.bt=a.lnT=a.gn=a.nodT=a.bd=a.up=a.hy=a.ppT=a.x=a.nod=a.gx=a.hyT=a.n=a.yaw=a.tw=a.uw=a.hy_=a.twT=a.va=a.sT=0;Object.assign(a,o);
  CROWD.aside(9e4+a.ls*100,()=>{if(CROWD.body&&!o.nobody){const q=a.sc;CROWD.body(a);a.sc=q;a.le=a.sw=0;a.ag=1;a.ao=0;a.bd=clamp(a.bd,-.2,.55);if(o.ax!==undefined)a.ax=o.ax}a.w=o.w||(o.wr?quiet(()=>CROWD.wear(o.a,o.wr)):CROWD.wear(o.a,{}));a.wm=a.w;if(o.fan!==undefined)fanWear(a,o.fan,o.scarf)});a.lw_=a.w;
  a.there=()=>!a.path;a.shifted=()=>!a.sh;a.faced=()=>a.ty==null;a.done=()=>!a.one;a.ended=()=>a.cp>=1;a.gone=()=>SCN.dbg||a.d0>8100||!camSees(a.x,a.y+1,-a.n,3)&&a.d0>90;a.lp=new Float32Array(9);a.held=()=>a.hd.every(h=>h.tw<=0||h.w>=.98);a.walkSt=k=>{const c=CL[g][k];return c.st*(A.hd[1]/c.hip)*a.sc};people.push(a);return a}
 /* ---- moving ---- */
 /* will a vehicle be where this person is about to be? They wait at the kerb for it; once out on the road they go on, and it is the driver who stops.
    x n where from, h v which way and how fast; skip: the bus one is getting on */
 const cars=(x,n,h,v,skip,r=.42)=>{const c=Math.cos(h)*v,z=Math.sin(h)*v;for(const q of VT){if(q===skip)continue;const dx=x-q.x,dn=n+q.z;if(dx*dx+dn*dn>1100)continue;const ca=Math.cos(q.a),sa=Math.sin(q.a),L=q.len/2+r+.15,W=(q.mod.w||.95)+r,f0=dx*ca+dn*sa,l0=-dx*sa+dn*ca,fv=c*ca+z*sa-q.v,lv=-c*sa+z*ca,go=q.v<.5;
   if(Math.abs(l0)<W&&(Math.abs(f0)>L||go))if(!go||Math.abs(f0+fv*.7)>=L||Math.abs(f0+fv*.7)>Math.abs(f0))continue;/* already in front of it: keep going */
   const T_=go?.7:2.9;for(let t=0;t<=T_;t+=.2)if(Math.abs(f0+fv*t)<L+(go?0:.8)&&Math.abs(l0+lv*t)<W){return true}}return false};SCN.carsAhead=cars;
 function step(a,dt){const c=Math.cos,z=Math.sin;let v=0,hd=a.yaw,strafe=0;a.yT=a.ty;
  if(a.re===1&&!a.fix&&!a.ride){// out of the way of the bike, and later back again
   if(T>a.rt){a.re=0;if(!a.path&&Math.hypot(a.x-a.hx,a.n-a.hn)>.12)a.back=T+.6;else a.back=0}else{if(!a.back&&!a.path){a.hx=a.x;a.hn=a.n;a.hyw=a.yaw}a.back=0;v=a.rv||1;hd=Math.atan2(a.rn,a.rx);const x=a.x+a.rx*.4,n=a.n+a.rn*.4;if(!okAt(x,n,.2,a.gy))v=0}}
  else if(a.re&&T>a.rt)a.re=0;
  if(!a.re&&a.back&&T>a.back){a.back=0;a.path=[a.hx,a.hn];a.pi=0;a.vk=.9;a.end=a.hyw}
  const w2=a.c2;let arr=0;
  if(!a.re&&a.path){let tx=a.path[a.pi],tn=a.path[a.pi+1],dx=tx-a.x,dn=tn-a.n,d=Math.hypot(dx,dn);const last=a.pi>=a.path.length-2;if(!last&&d<.45){a.pi+=2;tx=a.path[a.pi];tn=a.path[a.pi+1];dx=tx-a.x;dn=tn-a.n;d=Math.hypot(dx,dn)}
   let rest=d;if(!last)for(let i=a.pi;i<a.path.length-2&&rest<4;i+=2)rest+=Math.hypot(a.path[i+2]-a.path[i],a.path[i+3]-a.path[i+1]);
   const k=a.gc||a.gait_,cl=CL[a.g][k],st=cl.st*(AV[a.a].hd[1]/cl.hip)*a.sc,v0=st/cl.dur*a.vk;a.v=v0;hd=Math.atan2(dn,dx);const dec=v0>2?2.2:1.3;v=Math.min(v0,Math.sqrt(2*dec*Math.max(0,rest-.015)));if(rest<.035){v=0;a.path=null;a.gc=null;if(a.end!=null)a.ty=a.end;arr=1}
   else if(rest>1.1&&!a.nar){
    a.va=a.spd;
    // Distant walkers need not scan every neighbouring cell every frame.
    // Turning, a close pass, or the start of a new route forces a fresh look.
    if(!(a.d0>169)||T<=a.flowTime||T-a.flowTime>.128||Math.abs(hd-a.flowAngle)>.13||
       a.re||a.esc>T||a.rd||SCN.dbg||crowdDue(T,dt,a.ls*60|0,a.d0<625?4:7)){
     weave(a,c(hd),z(hd),T,2);
     a.flowTime=T;a.flowAngle=hd;a.flowSide=AV_.w;a.flowSpeed=AV_.s
    }
    strafe=a.flowSide*Math.min(1.9,a.spd);v*=a.flowSpeed
   }}
  else if(!a.re&&a.sh){const dx=a.sx-a.x,dn=a.sn-a.n,d=Math.hypot(dx,dn),m=Math.min(d,.42*dt);if(d<.004)a.sh=0;else{a.x+=dx/d*m;a.n+=dn/d*m}}
  // traffic
  if(v>.05&&!a.thru&&(!crowdDue(T,dt,a.ls*9|0,4)?a.kerb:a.kerb=lineGap(a.x,a.n,true)<3.2&&cars(a.x,a.n,hd,Math.max(v,.9),a.scn.f.bus)))v=0;
  // turning: on the move the body follows the way ahead, standing it turns on its feet
  let want=v>.02||a.path?hd:a.ty??a.yaw,e=wrap(want-a.yaw);if(a.path&&a.spd<.15&&Math.abs(e)>.9)v=0;else if(Math.abs(e)>.5&&v>0)v*=clamp(1.5-Math.abs(e),.12,1);
  const rate=a.spd>.3?5:3.1;a.yawv=(a.yawv||0)+(clamp(e*5,-rate,rate)-(a.yawv||0))*Math.min(1,dt*9);const st_=a.yawv*dt;a.yaw+=Math.abs(st_)>Math.abs(e)&&e*st_>0?e:st_;if(a.ty!=null&&!a.path&&Math.abs(wrap(a.ty-a.yaw))<.03){a.yaw=a.ty;a.ty=null;a.yawv=0}
  const acc=a.gc==='rm'?3.2:v>a.spd?1.7:2.6;a.spd+=clamp(v-a.spd,-acc*dt*1.6,acc*dt);if(v===0&&a.spd<.03||arr)a.spd=v===0?0:a.spd;
  if(a.spd>0&&!a.fix){const dirx=a.path||a.re?c(hd):c(a.yaw),dirn=a.path||a.re?z(hd):z(a.yaw);let nx=a.x+(dirx*a.spd-dirn*strafe)*dt,nn=a.n+(dirn*a.spd+dirx*strafe)*dt;/* shoulder to shoulder with somebody of the same scene: half a step to the side */if(a.spd>.15&&a.scn)for(const b of a.scn.A)if(b!==a&&b.show&&!b.fix&&!b.ride&&a.near!==b&&b.near!==a){const ex=nx-b.x,en=nn-b.n,d=Math.hypot(ex,en);if(d<.47&&d>.02){const k=Math.min(.47-d,.6*dt)/d;nx+=ex*k;nn+=en*k}}if(!a.nar){const q=solidPush(nx,nn,.20,a.gy+.3);if(q){nx+=q[0]*q[2]*.5;nn+=q[1]*q[2]*.5}}a.x=nx;a.n=nn}
  // which gait goes with this speed
  let want2=a.gc||a.gait_;if(want2!=='rn'&&want2!=='rm'&&a.spd>2.0)want2='rn';const w=CL[a.g][want2];if(a.c2!==w){if(a.c2w>.05)a.snap(.25);a.c2=w;if(a.c2w<=.05)a.c2p=want2==='rn'||want2==='rm'?0:.02}
  const st2=a.c2.st*(AV[a.a].hd[1]/a.c2.hip)*a.sc,nat=st2/a.c2.dur,tw=a.spd<=0?0:sst(0,.55,a.spd/nat);a.c2w+=clamp(tw-a.c2w,-dt*4.5,dt*4.5);a.c2p+=a.spd*dt/(st2*Math.max(.34,a.c2w));
  a.vx=dt>0?(a.x-a.gx)/dt:0;a.vn=dt>0?(a.n-a.gn)/dt:0;if(Math.abs(a.vx)+Math.abs(a.vn)>9)a.vx=a.vn=0;a.gx=a.x;a.gn=a.n;a.ph=a.c2p}
 const ease=(a,k,t,r,dt)=>{a[k]+=(a[t]-a[k])*(1-Math.exp(-dt*r))};
 function body(a,dt){a.cp+=dt/a.c.dur*a.cr;if(a.one&&a.cp>=1){a.one=false;a.rest(null,.4)}
  a.up+=dt/(a.u?a.u.dur:1)*a.ur;a.uw+=clamp(a.uT-a.uw,-dt*3,dt*3);a.hipW+=clamp(a.hipT-a.hipW,-dt*2.2,dt*2.2);for(const e of a.fT)e.w+=clamp(e.tw-e.w,-dt*2.6,dt*2.6);
  ease(a,'ln','lnT',5,dt);ease(a,'tw','twT',5,dt);ease(a,'pp','ppT',5,dt);ease(a,'sd_','sdT',5,dt);
  if(!a.flat){const g=GY(a,a.x,a.n);a.gy=a.gy0===undefined?g:a.gy+(g-a.gy)*(1-Math.exp(-dt*11));a.gy0=1}a.y=a.gy;
  // eyes: a person, a thing, or the bike going by
  let hy=a.hyT,nd=a.nodT;const e=a.eye;if(a.look>T&&bk.on){hy=clamp(wrap(Math.atan2(bk.n-a.n,bk.x-a.x)-a.yaw),-1.2,1.2)}else if(e){const ex=e.x-a.x,en=e.n-a.n,d=Math.hypot(ex,en);hy=clamp(wrap(Math.atan2(en,ex)-a.yaw-a.tw),-1.25,1.25);const H=(AV[a.a].hd[16])*a.sc+.07,ty=e.act?e.y+(AV[e.a].hd[16]+.07)*e.sc+(e.hy_||0)+(e.drp||0):e.y!==undefined?e.y:a.y+H;nd=clamp(-Math.atan2(ty-(a.y+H),Math.max(.3,d)),-.75,.8)}
  else if(a.spd<.1&&!a.still)hy+=Math.sin(T*.5+a.ls)*Math.sin(T*.23+a.ls*3)*.4;
  a.hy+=(hy-a.hy)*(1-Math.exp(-dt*5));a.nod+=(nd-a.nod)*(1-Math.exp(-dt*5))}
 function draw(a,dt){const dx=a.x-cam.position.x,dn=a.n+cam.position.z,dy=a.y+1-cam.position.y,d2=dx*dx+dn*dn+dy*dy;a.d0=d2;const seen=!SCN.blind&&(SCN.all||camSees(a.x,a.y+1,-a.n,d2<1600?4:2));if(!seen){a.hid=1;return}if(a.hid){a.hid=0;for(const f of a.ft){f.on=0;f.dx=f.dn=f.dy=0;f.st=0}for(const h of a.hd)h.on=0}
  // At most a few pixels of movement between solves. Keep the full
  // cadence for close interactions, cyclists, thresholds and fast turns.
  const moving=a.spd>.32,res=LODR.f*LODR.f,
   period=d2<(moving?2704:1225)*res||a.re||a.thru||a.hdl||a.ride||a.spd>1.9||
    a.bt>0||SCN.dbg||a.hd[0].hard||a.hd[1].hard||a.sh||mode==='cine'?0:
    moving?d2<6400*res?2:3:d2<625?3:d2<2500?4:6;
  if(!LPOSE.solve(a,dt,period))return;PZ.a=PZ.b=a.fa;PZ.f=0;a.pz=PPL_GR.t;a.lk='i1';const s=a.sit_?1:0;a.sit=s;const pr=a.mf&&a.scf&&a.pr>=0&&!(a.pr&1)?a.pr|PR_.SCARF:a.pr,w=a.mf?a.wm:a.w;a.k_=1;if(a.thru&&!inside(a.thru,a.x,a.y,a.n,a.thru.r||.36,.9)){a.sit=0;return}if(a.thru){a.k_=IN[3];for(const h of a.hd){h.kx=cam.position.x+(h.kx-cam.position.x)*IN[3];h.ky=cam.position.y+(h.ky-cam.position.y)*IN[3];h.kn=-cam.position.z+(h.kn+cam.position.z)*IN[3]}put(a.a,IN[0],IN[1],IN[2],a.yaw,a.sc*IN[3],'i1',0,w,d2,a.hy,pr,a)}else put(a.a,a.x,a.y,a.n,a.yaw,a.sc,'i1',0,w,d2,a.hy,pr,a);a.sit=0}
 /* what stands behind a doorway is drawn between the doorway and the eye, smaller by just as much as it is nearer. From where you are it looks the same, and the wall does
    not have to be cut open for it. False when the edge of the opening hides it. d: x, n, a (which way it faces), cx cn the middle of the opening, hw half its width */
 const IN=[0,0,0,1];function inside(d,x,y,n,r,h){const c=Math.cos(d.a),z=Math.sin(d.a),cx=cam.position.x,cn=-cam.position.z,sc=(cx-d.cx)*c+(cn-d.cn)*z,sp=(x-d.cx)*c+(n-d.cn)*z;IN[0]=x;IN[1]=y;IN[2]=n;IN[3]=1;if(sp>r+.03)return true;if(sc<.45||sp<-.05&&d.op<.03)return false;
  if(sp<0){const t=sc/(sc-sp),lx=cx+(x-cx)*t,ln=cn+(n-cn)*t,l=Math.abs(-(lx-d.cx)*z+(ln-d.cn)*c);if(l>d.hw-.02)return false}
  const k=Math.min(1,(sc-.03)/(sc-sp+r));IN[0]=cx+(x-cx)*k;IN[1]=cam.position.y+(y-cam.position.y)*k;IN[2]=cn+(n-cn)*k;IN[3]=k;return true}
 /* ---- scenes ---- */
 const DOORS_=0;
 // run something that chooses clothes from the crowd's private dice, so that nothing placed later in the world moves
 const quiet=f=>{let v;const p={a:AX.Male_Adult_06,pr:0,ax:0,get ld(){if(v===undefined)v=f();return null}};CROWD.fan(p);return v};
 // what they wear to the final. team 0 or 1, or null for no colours; scarf: 1 always, else left to chance
 const fanWear=(a,team,scarf)=>{for(let i=0;i<40;i++){const p={a:a.a,pr:0,ax:a.ax,w:a.w,ld:team==null?null:{team}};CROWD.fan(p);if(p.am!==a.a||(team!=null)!==(p.wm[3]>=2)&&i<30)continue;a.wm=p.wm;a.team=team??undefined;a.scf=team!=null&&(scarf??p.pm&PR_.SCARF)?PR_.SCARF:0;return}};
 function scene_(id,o){const s=Object.assign({id,on:false,t:0,runs:0,x:0,n:0,A:[],D:[],r:0,gap:6,f:{},when:()=>true},o);SCN.scenes.push(s);return s}
 // a door that really opens: hinge point, the way its face looks, which way along the wall it runs
 const door=(s,x,n,a,o={})=>{const d={x,n,a,y:HG(x+Math.cos(a)*.6,n+Math.sin(a)*.6)+(o.dy||0),k:o.k||'leaf',w:o.w||.92,sd:o.sd||1,op:0,tg:0,h:o.h||2.42,pair:o.pair||0,off:o.off??.06,always:o.always!==false,slide:o.slide||0,room:o.room??0,lit:o.lit??1,open:o.open||0,ent:o.ent||null};{const c=Math.cos(a),z=Math.sin(a),W=d.pair||d.slide?d.w:d.w/2;d.hw=W;d.cx=x+c*d.off-z*d.sd*W;d.cn=n+z*d.off+c*d.sd*W}s.D.push(d);return d};
 function drawDoor(d,dt){d.op+=clamp(d.tg-d.op,-dt*1.1,dt*1.5);const e=d.op*d.op*(3-2*d.op);if(!d.always&&d.op<.004)return;const c=Math.cos(d.a),z=Math.sin(d.a),ax=-z*d.sd,an=c*d.sd,X=d.x+c*d.off,N=d.n+z*d.off,W_=d.pair?1.84:.92,s=d.w/.92;
  // the hinge runs along (ax,an); a leaf swings out towards the street
  if(d.op>.004&&d.room>=0)LROOM.at(d.room,X-c*.03+ax*W_*s/2,d.y+.02,N-z*.03+an*W_*s/2,d.a,W_*s,d.h,d.ent);
  const a0=Math.atan2(an,ax);if(d.slide){const m=e*W_*s*.5;LPROP.at(d.k,X-ax*m,d.y,N-an*m,a0,s,1,1);LPROP.at(d.k,X+ax*(W_*s+m),d.y,N+an*(W_*s+m),a0+Math.PI,s,1,1);return}
  LPROP.at(d.k,X,d.y,N,a0-e*1.45*d.sd,s,1,1);if(d.pair)LPROP.at(d.k,X+ax*W_*s,d.y,N+an*W_*s,a0+Math.PI+e*1.45*d.sd,s,1,1)}
 // where the handle of the first leaf is now
 // an entrance hall of the walls, opened between its fixed frames. Nearest to a place
 const hallDoor=(s,x,n,a)=>{let b=null,bd=3.2;for(const e of LENT){const d=Math.hypot(e.x-x,e.n-n);if(d<bd&&Math.cos(e.a-a)>.7){bd=d;b=e}}if(!b){SCN.err('no entrance at '+x+','+n);return null}const d=door(s,b.x+Math.sin(b.a)*.945,b.n-Math.cos(b.a)*.945,b.a,{k:'leafl',room:0,w:.945,h:2.25,off:.045,always:false,pair:1,ent:b});d.y=b.y+.02;return d};
 const HD_=[0,0,0];function handle(d){const e=d.op*d.op*(3-2*d.op),c=Math.cos(d.a),z=Math.sin(d.a),a0=Math.atan2(c*d.sd,-z*d.sd)-(d.slide?0:e*1.45*d.sd),u=.80*d.w/.92,ox=Math.cos(a0),on=Math.sin(a0),m=d.slide?-e*d.w*.9:0;HD_[0]=d.x+c*d.off+ox*(u+m)+on*d.sd*.07;HD_[1]=d.y+1.12;HD_[2]=d.n+z*d.off+on*(u+m)-ox*d.sd*.07;return HD_}
 // a place in front of a door: out metres from it, along metres from the hinge
 const dp=(d,out,al)=>[d.x+Math.cos(d.a)*out-Math.sin(d.a)*d.sd*al,d.n+Math.sin(d.a)*out+Math.cos(d.a)*d.sd*al];
 function*enter(a,d,o={}){const W_=d.w,s=d.sd>0?0:1;if(d.use){/* somebody is on the way out: wait clear of the door */yield a.go(...dp(d,1.7,W_*2.4),{f:d.a+Math.PI});yield()=>!d.use}d.use=1;yield a.go(...dp(d,.66,W_*1.30),{f:d.a+Math.PI,tight:1});if(!d.slide){a.hdl=[d,s];yield .55;d.tg=1;yield()=>d.op>.62;a.hdl=null;a.drop(s)}else{d.tg=1;yield()=>d.op>.6}
  a.thru=d;yield a.line(dp(d,.55,d.hw),{v:.85});a.yf=()=>d.y+.02;/* on across the hall while the door falls shut */a.line(dp(d,-3.6,d.hw*1.1),{v:.95});yield()=>((a.x-d.cx)*Math.cos(d.a)+(a.n-d.cn)*Math.sin(d.a))<-1.05;if(!d.open){d.tg=0;yield()=>!a.path||d.op<.03}else{d.use=0;yield a.there}a.path=null;a.show=false;a.thru=a.yf=null;d.use=0}
 function*exit(a,d){yield()=>!d.use;d.use=1;d.tg=1;a.thru=d;a.yf=()=>d.y+.02;at(a,...dp(d,-2.6,d.hw*1.1),d.a);a.show=true;yield .25;a.line([...dp(d,.4,d.hw),...dp(d,1.5,d.hw*1.2)],{v:.9});yield()=>((a.x-d.cx)*Math.cos(d.a)+(a.n-d.cn)*Math.sin(d.a))>.5;a.thru=a.yf=null;yield a.there;if(!d.open)d.tg=0;d.use=0}
 /* it starts to rain on people who came out for the sun: up goes an umbrella, or they run for it */
 const brolly=(a,on)=>{a.pr=on?-1:a.pr0||0;if(on)a.hand(1,1,.25,1.14,.17,.9,{d:[.75,0,-.65],n:[-.5,.1,-.85],e:[-.6,-1,.2],rt:2.4});else a.drop(1)};
 function*flee(a,s,i){yield .3+R()*2.2;if(a.sit_||a.fix){/* up off the ground or the seat */a.sit_=0;a.hipT=0;for(const e of a.fT){e.tw=0}a.fix=0;a.drop();a.snap(.6)}a.eye=null;a.over(null);a.lnT=a.nodT=a.twT=a.sdT=a.ppT=0;a.path=null;a.sh=0;a.busy=0;a.still=0;a.drop();a.cup=0;const kid=a.a===AX.Male_Child_01||a.a===AX.Male_Child_02||a.a===AX.Female_Child_01,um=!kid&&(a.ls*7|0)%5<3;a.rest('i1');a.pr=0;
  if(um){/* a look at the sky, and up it goes */a.nodT=-.4;yield .7;a.nodT=.2;brolly(a,1);yield .8;a.nodT=0}
  let P=null,bd=-1;if(LGROUND[s.id])for(const g of LGROUND[s.id].split(';')){const[x,n]=g.split(':')[0].split(',').map(v=>v/2),d=Math.min(60,Math.hypot(x-a.x,n-a.n))-Math.abs(R()*14);if(d>bd){bd=d;P=[x,n]}}if(!P||bd<9)P=[a.x+(R()-.5)*20,a.n+26];
  yield a.go(P[0]+R()-.5,P[1]+R()-.5,um?{g:'wf'}:{g:'rn'});yield a.gone;a.show=false;brolly(a,0)}
 const soak=s=>{s.wet=1;for(const[i,a]of s.A.entries()){if(!a.show||a.ride||a.thru)continue;a.gen=flee(a,s,i);a.wait=0}};
 function begin(s,off=0){if(s.make){/* its people are made when it plays for the first time */s.A=s.make();s.make=null}s.wet=0;s.on=true;s.t=0;s.tod=tod;s.f={};s.runs++;s.idle=0;for(const a of s.A){a.dead=false;a.gen=null;a.path=null;a.sh=0;a.ty=null;a.re=0;a.back=0;a.spd=0;a.c2w=0;a.eye=null;a.uT=a.uw=0;a.u=null;a.drop();for(const h of a.hd){h.w=0;h.gq=0;h.ga=0}for(const e of a.fT){e.w=e.tw=0}a.hipW=a.hipT=0;a.free=false;a.fix=0;a.ride=0;a.bkm=0;a.hdl=null;a.pr=a.pr0||0;a.lnT=a.ln=a.nodT=a.nod=a.twT=a.tw=a.ppT=a.pp=a.sdT=a.sd_=a.pr_=0;a.hx_=a.hy_=0;a.hyT=0;a.still=0;a.sit_=0;a.flat=0;a.thru=a.yf=null;a.gy0=undefined;a.busy=0;a.one=false;a.bt=0;a.lf_=null;a.c=CL[a.g][a.idle=a.id0||'i1'];a.cr=a.rr;a.gc=null;a.hid=1;a.show=false}
  for(const d of s.D){d.op=d.tg=d.open;d.use=0}s.init?.(s);for(const a of s.A){if(!a.script)continue;a.gen=a.script(a,s);a.wait=0}s.ahead=off*15|0;s.fresh=1}
 function end(s){s.on=false;if(s.G)for(const g of s.G)g.vis=0;for(const a of s.A){a.vis=0;a.show=false;claim(a,0)}s.stop?.(s)}
 const at=(a,x,n,yaw=a.yaw)=>{a.x=a.gx=x;a.n=a.gn=n;a.yaw=yaw;a.gy0=undefined;a.show=true;a.ty=null;a.path=null;a.spd=0;a.c2w=0;for(const f of a.ft){f.on=0;f.dx=f.dn=f.dy=0;f.st=0;f.tp=-1}};
 function resume(a,dt){if(!a.gen)return;const w=a.wait;if(typeof w==='number'){if(w>0){a.wait=w-dt;return}}else if(w&&!w())return;for(let g=0;g<9;g++){const r=a.gen.next();if(r.done){a.gen=null;a.dead=true;return}a.wait=r.value??0;const q=a.wait;if(typeof q==='number'?q>0:!q())return}}
 function run(s,dt){s.t+=dt;let live=false;if(wx==='rain'&&!s.wet&&!s.rainy&&!s.when()&&!SCN.only)soak(s);for(const a of s.A){resume(a,dt);if(a.gen)live=true}s.tick?.(s,dt);for(const a of s.A){if(!a.show){if(a.vis){a.vis=0;claim(a,0)}continue}if(!a.vis){a.vis=1;a.mf=match;claim(a,1)}else if(a.mf!==match&&(a.hid||a.d0>2025)){/* in the clothes of the other day until nobody looks */a.mf=match;claim(a,0);claim(a,1)}
   if(BW.mv&&!a.fix&&!a.ride&&!a.re&&(a.gx-bk.x)**2+(a.gn-bk.n)**2<900&&threat(a.gx,a.gn,a.vx,a.vn)){if(!a.rd)a.rd=T+.05+(a.ls*5%1)*.2;else if(T>=a.rd){react(a,a.vx,a.vn,T);a.rd=0;if(a.re!==1){a.re=0;a.look=T+1.2}}}else a.rd=0;if(!a.re)a.rk=0;if(BW.mv&&!a.fix&&!a.ride&&(a.gx-bk.x)**2+(a.gn-bk.n)**2<400){bikeLine(a.gx,a.gn);heed(a,T)}
   if(!a.ride)step(a,dt);else{a.vx=dt>0?(a.x-a.gx)/dt:0;a.vn=dt>0?(a.n-a.gn)/dt:0;a.gx=a.x;a.gn=a.n}body(a,dt)}
  s.pre?.(s,dt);if(s.G)for(const g of s.G){g.vis=g.on?1:0;g.re=0}for(const a of s.A)if(a.hdl){const h=handle(a.hdl[0]);a.hand(a.hdl[1],0,h[0],h[1],h[2],.8,{e:[-.4,-1,0],rt:3})}for(const a of s.A)if(a.show)draw(a,dt);for(const d of s.D)drawDoor(d,dt);s.draw?.(s,dt);
  if(!live){s.idle+=dt;if(s.idle>s.gap){if(s.when())begin(s);else end(s)}}}
 /* room that nobody walks through: a barrow, a guitar and its case, a stall. Round, in the same list as people, so walkers part for it, drivers stop and the bike meets it. put(x,n,r) moves it */
 const room=(s,r,x=0,n=0)=>{const g={act:1,room:1,scn:s,a:0,g:'m',sc:1,x,n,gx:x,gn:n,gy:0,y:0,vis:0,vx:0,vn:0,yaw:null,cx:x,cn:n,mo:1,kr:r,k:3,re:0,rt:0,ls:.5,sit:0,l:null,ld:null,w:null,wm:null,on:1,put(x,n){this.x=this.gx=this.cx=x;this.n=this.gn=this.cn=n;this.gy=this.y=HG(x,n)}};g.put(x,n);people.push(g);(s.G||(s.G=[])).push(g);return g};
 /* things that are only there on some days: solid while they are drawn. q as for sol() */
 const SLD=[];const solid=(s,when,...Q)=>{for(const q of Q)SLD.push({s,when,q,w:null,on:null})};
 function solids(){for(const e of SLD){if(!e.w){sol(...e.q);const g=SOLB.get(solK(Math.floor(e.q[0]/4),Math.floor(e.q[1]/4)));e.w=g[g.length-1];e.y0=e.w[6]}const v=!!e.when()&&(e.s.on||SLO.full);if(v!==e.on){e.on=v;e.w[6]=v?e.y0:9999;memo.clear()}}}
 // someone may appear or vanish here without being seen to
 const unseen=(x,n)=>{if(window.STAY?.(x,n))return false;/* the opening film (source/pipeline/intro): whoever stands where the ride begins is still there when it lands */const d=(x-cam.position.x)**2+(n+cam.position.z)**2;if(SCN.dbg||free&&(J.p>0||d>400))return true;return d>8100||d>60&&!camSees(x,HG(x,n)+1,-n,4)};
 // the same for a thing that stays once it has been let in. o keeps the answer
 const letIn=(o,x,n,r=4)=>{if(o.in_)return true;const d=Math.hypot(x-cam.position.x,n+cam.position.z);return o.in_=SCN.dbg||SCN.all||SCN.only||free&&(J.p>0||d>18+r)||d>90+r||d>r+8&&!camSees(x,HG(x,n)+1,-n,r+3)};SCN.letIn=letIn;
 /* right after a jump (to another place, another hour, a match day) and in a world built in one go, everything is new anyway: then a scene may start where you look */
 let free=true;const J={x:1e9,n:1e9,m:null,t:0,k:0,p:0/* a jump to another place, not only to another hour: nobody near was there before */};
 const jumped=(cx,cn)=>{if(SLO.full&&!J.k||Math.hypot(cx-J.x,cn-J.n)>14||mode==='cine')J.p=12;else if(J.p>0)J.p--;if(SLO.full&&!J.k||J.k&&(Math.hypot(cx-J.x,cn-J.n)>14||J.m!==match||Math.abs(J.t-tod)>.4))J.k=12;else if(!J.k)J.k=1;else if(J.k>1)J.k--;J.x=cx;J.n=cn;J.m=match;J.t=tod;free=J.k>1;if(LEFT.length&&(free||(seen=(seen+1)%6)===0))sendOff()};
 const up=(m,A)=>{sendNew(m.instanceMatrix,m.count*16);for(const a of A)sendNew(a,m.count*a.itemSize)};
 const ups=(m,n,A)=>{if(m.count===n)return;m.count=n;m.visible=n>0;if(m.shA)shShut(m);up(m,A)};
 let ready=false,seen=0;
 /* nobody comes nearer than forty metres to what lies further out than this (00e_area.js): no scenes there, and nobody on foot. yon: not out today, whatever the day */
 function beyond(){const far=(x,n)=>AREA.far(x,n)>AREA.EDGE+40;for(const p of people)if(p.l&&!p.act&&!p.rp){let out=true;for(let i=0;i<p.l.length&&out;i+=2)out=far(p.l[i],p.l[i+1]);if(out)p.yon=1}for(const p of STILL)if(far(p.gx??p.x,p.gn??p.n))p.bad=1;for(let i=SCN.scenes.length-1;i>=0;i--){const s=SCN.scenes[i];if(!s.place&&far(s.x,s.n)){SCN.scenes.splice(i,1)}}}
 function tick(dt,T_){const c0=performance.now();jumped(cam.position.x,-cam.position.z);if(!ready){ready=true;SCN.setup?.();beyond();solids();if(window.APP)APP.life=SCN}else if(window.APP&&!APP.life)APP.life=SCN;
  const cx=cam.position.x,cn=-cam.position.z,high=cam.position.y-HG(cx,cn)>45||mode==='orbit'&&!SCN.all&&cam.position.y-HG(cx,cn)>60;LPOSE.begin();LPROP.begin();LROOM.begin();solids();/* 16c_g_range.js rebuilds the list of parked vehicles as you move: ours goes back on the end of it */if(SCN.cars)for(const c of SCN.cars)if(letIn(c,c.x,-c.z,4)&&PKC[PKC.length-1]!==c&&!PKC.includes(c))PKC.push(c);for(const B of LBIKE)B.n=0;SCN.acts.length=0;
  for(const s of SCN.scenes){if(s.broken)continue;/* one scene that goes wrong is put away; it never stops the world */try{if(SCN.only&&SCN.only!==s.id){if(s.on)end(s);continue}if(!s.on)s.place?.();/* a scene that plays at whichever door is near looks for it anew */const d=Math.hypot(s.x-cx,s.n-cn);if(!s.on){if(d<ON+s.r&&!high&&(SCN.only||s.when())&&!LEFT.some(l=>l[1].has(s.id))&&!(s.hold>T)&&(s.any/* may begin while you look: its people come walking, or out of a door */||(s.in_=0,letIn(s,s.x,s.n,s.r))))begin(s,s.start?s.start():0);else continue}else if(d>OFF+s.r||high&&d>70||s.place&&d>45&&s.A.every(a=>!a.show||unseen(a.x,a.n))/* you have walked on: play it where you are now */){end(s);continue}
   // another day, or a jump of the clock: whatever does not belong to it goes as soon as nobody near is seen to go; otherwise when nobody is looking
   if(!SCN.only&&s.on&&!s.when()&&((!!s.match&&!match||s.rainy&&wx!=='rain'||Math.abs(s.tod-tod)>.4)&&(J.p>0||s.A.every(a=>!a.show||a.hid||a.d0>2025))||!(wx==='rain'&&s.wet)&&s.A.every(a=>!a.show||a.hid||a.d0>8100))){end(s);continue}
   if(s.on&&s.when())s.tod=tod;
   // a scene that you come upon half way through plays its first half unseen, a little in every frame
   if(s.ahead>0){const c1=performance.now();while(s.ahead>0&&s.on&&(free||performance.now()-c1<2)){s.ahead--;runQuiet(s,1/15)}if(s.ahead>0)continue}
   if(s.fresh&&s.on){s.fresh=0;if(!free&&!s.any&&!SCN.all&&!SCN.only&&!SCN.dbg){for(const a of s.A)resume(a,0);/* somebody would appear before your eyes: try again when you have looked away */if(s.A.some(a=>a.show&&!a.thru&&!unseen(a.x,a.n))){end(s);s.runs--;s.hold=T+2;continue}}}
   if(s.on)run(s,dt)}catch(e){s.broken=1;SCN.err?.(s.id+' '+e.message);console.warn('scene put away: '+s.id+' '+e.message);try{end(s)}catch{s.on=false}for(const a of s.A||[]){a.show=false;a.vis=0}}}
  for(const f of SCN.back)f();LPROP.end();LROOM.end();if(!ROAD_TIME.intermediate)LPOSE.flush();
  // the crowd's meshes were closed before us: open them again for the extra bodies and what they carry
  for(const A of AV)for(let l=0;l<2;l++)ups(A.M[l],A.ct[l],A.M[l].userData.A);for(let l=0;l<2;l++)ups(PB.far[l],PB.n[l],PB.far[l].userData.A);
  for(const S of KIT.S)ups(S.m,S.n,S.A);ups(KIT.bl,KIT.nb,KIT.A);ups(DOGS.m,DOGS.n,DOGS.A);
  LDOG?.tick(dt);
  for(const B of LBIKE){B.m.count=B.n;B.m.visible=B.n>0;if(B.n){up(B.m,B.c);sendNew(B.aI,B.n*B.aI.itemSize)}}
  SCN.ms+=(performance.now()-c0-SCN.ms)*.05}
 // let a scene run on without drawing it, so that you come upon it half way through
 function runQuiet(s,dt){s.t+=dt;for(const a of s.A)resume(a,dt);for(const a of s.A)if(a.show){if(!a.ride)step(a,dt);body(a,dt)}s.tick?.(s,dt)}
 /* play one scene from beginning to end without drawing it, and report whatever is wrong with it */
 SCN.test=(id,max=190,dt=1/30)=>{const trk=[],seen_=new Set(),s=SCN.scenes.find(q=>q.id===id),o={id,t:0,slide:0,over:[],solid:[],err:[]},n0=SCN.errs.length,keep=[SCN.dbg,SCN.all];if(!s)return{id,err:['no such scene']};if(!ready){ready=true;SCN.setup?.()}SCN.dbg=SCN.all=1;solids();s.place?.();if(s.on)end(s);begin(s);s.runs=1;for(const a of s.A)a.slide=a.sunk=0;if(s.loop)max=Math.min(max,s.loop);
  try{let quiet=0;for(let i=0;i<max/dt&&s.on;i++){T+=dt;PPL_GR.dt=dt;PPL_GR.t++;PPL_GR.H.fill(-1);PPL_GR.n=0;for(const a of s.A)if(a.show)gput(a);for(const q of STILL)if(Math.abs(q.gx-s.x)+Math.abs(q.gn-s.n)<90)gput(q);LPOSE.begin();LPROP.begin();LROOM.begin();for(const B of LBIKE)B.n=0;KIT.nb=0;for(const S of KIT.S)S.n=0;for(const A of AV)A.ct[0]=A.ct[1]=0;PB.n[0]=PB.n[1]=0;DOGS.n=0;
   const r0=s.runs;run(s,dt);o.t=s.t;if(s.runs!==r0)break;let live=false;
   for(let j=0;j<s.A.length;j++){const a=s.A[j];if(a.gen)live=true;if(!a.show)continue;if(SCN.bare){const x=Math.round(a.x*2),n=Math.round(a.n*2),k=x+','+n;if(!seen_.has(k)){seen_.add(k);const q=trk[j]||(trk[j]={s:[]}),dx=x-q.x,dn=n-q.n;if(Math.abs(dx)<2&&Math.abs(dn)<2)q.s[q.s.length-1]+=GA[(dx+1)*3+dn+1];else q.s.push(k+':');q.x=x;q.n=n}else if(trk[j]&&(trk[j].x!==x||trk[j].n!==n))trk[j].x=NaN}if(!(a.x===a.x&&a.n===a.n&&a.yaw===a.yaw&&(SCN.blind||P_ok(a))))throw Error('actor '+j+' is not a number at '+s.t.toFixed(1));
    if(SCN.trace&&SCN.trace[0]===j&&s.t>SCN.trace[1]&&s.t<SCN.trace[2])(o.tr||=[]).push([s.t.toFixed(2),a.spd.toFixed(2),a.c2.k,a.c2w.toFixed(2),(a.c2p%1).toFixed(2),'y'+a.y.toFixed(3),...a.ft.map(f=>[f.on,'c'+(f.c??9).toFixed(3),'h'+(f.h??9).toFixed(3),'D'+Math.hypot(f.dx,f.dn).toFixed(2),'p'+f.pt,'k'+f.tp,'g'+f.gy.toFixed(3),'st'+f.st.toFixed(2),((f.sl||0)*100).toFixed(1)].join(' '))].join(' | '));
    if(a.slide>.03&&!a.slid){a.slid=1;o.err.push('foot of '+j+' slides '+(a.slide*100).toFixed(1)+' cm at '+s.t.toFixed(1)+' v '+a.spd.toFixed(2)+' '+a.c.k+'/'+a.c2.k+' w'+a.c2w.toFixed(2)+' '+a.ft.map(f=>f.on+':'+f.st.toFixed(2)+':'+Math.hypot(f.dx,f.dn).toFixed(2)))}o.slide=Math.max(o.slide,a.slide);
    if(!a.fix&&!a.ride&&!a.atNet){const q=solidPush(a.x,a.n,.10,a.gy+.3);if(q&&q[2]>.06&&!a.sol){a.sol=1;o.solid.push([j,+a.x.toFixed(1),+a.n.toFixed(1),+s.t.toFixed(1),+q[2].toFixed(2)])}}
    const near=(b,k,m)=>{const d=Math.hypot(a.x-b.gx,a.n-b.gn);if(d<m&&Math.abs((b.gy??a.gy)-a.gy)<1){const e=j+'-'+k;if(!o['_'+e]){o['_'+e]=1;o.over.push([e,+d.toFixed(2),+s.t.toFixed(1)])}}};
    for(let k=j+1;k<s.A.length;k++){const b=s.A[k];if(b.show)near(b,k,a.near===b||b.near===a?.24:.38)}for(const q of STILL)if(Math.abs(q.gx-a.x)<1&&Math.abs(q.gn-a.n)<1)near(q,'still',.35)}
   if(!live&&s.A.some(a=>a.script)){if((quiet+=dt)>.5)break}}
   o.sunk=+Math.max(...s.A.map(a=>a.sunk||0)).toFixed(1);if(s.A.some(a=>a.gen)&&!s.loop)o.err.push('not finished after '+max+' s: '+s.A.map((a,i)=>a.gen?i:'').join(' '))}catch(e){o.err.push(e.message+' '+(e.stack||'').split('\n').slice(1,3).join(' ').replace(/file:[^ ]*index.html\?shot/g,''))}
  for(const a of s.A)a.slid=a.sol=0;if(s.on)end(s);o.err.push(...SCN.errs.slice(n0));SCN.dbg=keep[0];SCN.all=keep[1];if(SCN.bare)o.ground=trk.filter(Boolean).flatMap(q=>q.s).join(';');for(const k in o)if(k[0]==='_')delete o[k];return o};
 const P_ok=a=>LPOSE.P[1]===LPOSE.P[1]&&a.lp[1]===a.lp[1]&&a.lp[4]===a.lp[4];
 {const mp=movePeople;movePeople=function(dt,T_){mp(dt,T_);tick(dt,T_)}}
 return SCN.api={enter,exit,dp,actor,scene:scene_,door,at,way,okAt,wrap,R,begin,end,CL,step,body,hallDoor,unseen,clear,quiet,fanWear,solid,room,brolly,inside,IN}})():null;
