/* ---------- things on wheels that stand at the kerb: delivery scooters, hire bikes, bins, skips, diggers ----------
   Openly licensed models (data/wheels.js names each author), turned into kit parts, so they are drawn, faded and made solid like every other prop.
   data/wheels.js holds each model as it looks from further off, the pictures, and the outlines of the close-up shapes (what you bump into); the close-up shape is a file of its own,
   data/wheels-<model>.js, fetched when the first thing of its kind is near (kitNear in 14a_kit.js). Until it is there the other shape stands. source/pipeline/wheels_split.py makes the files. */
await SLO.file('data/wheels.js');
{const un=async d=>un_(d,await inflate(d.z)),un_=(d,b)=>{const n=d.v,m=d.i,p=new Float32Array(n*3),N=new Float32Array(n*3),k=new Uint8Array(n),uv=d.t?new Float32Array(n*2):null,ix=new Uint16Array(m);let o=0;
  const s16=f=>{let v=0;for(let i=0;i<n;i++){v=(v+(b[o+i]|b[o+n+i]<<8))&65535;f(i,v)}o+=n*2};for(let a=0;a<3;a++)s16((i,v)=>p[i*3+a]=(v>32767?v-65536:v)/3000);
  let x=0,y=0,q=0;for(let i=0;i<n;i++){x=(x+b[o+i])<<24>>24;y=(y+b[o+n+i])<<24>>24;q=(q+b[o+n*2+i])&255;let u=x/127,w=y/127,z=1-Math.abs(u)-Math.abs(w);if(z<0){const t=u;u=(1-Math.abs(w))*(t>=0?1:-1);w=(1-Math.abs(t))*(w>=0?1:-1)}const L=Math.hypot(u,w,z)||1;N[i*3]=u/L;N[i*3+1]=w/L;N[i*3+2]=z/L;k[i]=q}o+=n*3;
  if(uv)for(let a=0;a<2;a++)s16((i,v)=>uv[i*2+a]=v/4095);let hi=-1;for(let i=0;i<m;i++){const v=hi+1-(b[o+i]|b[o+m+i]<<8);ix[i]=v;if(v>hi)hi=v}
  const pal=[];for(let i=0;i<d.c.length;i+=4){const c=new C().setRGB(d.c[i]/255,d.c[i+1]/255,d.c[i+2]/255,THREE.SRGBColorSpace);c._m=d.c[i+3];pal.push(c)}return{p,N,k,uv,ix,pal}};
 const MD={},ASK={},near=k=>ASK[k]||(ASK[k]=(async()=>{const d=WWHEEL.m[k];await SLO.file('data/wheels-'+k+'.js');if(!d.near){ASK[k]=null;return false}MD[k][1]=await un(d.near);d.near=null;return true})());
 await Promise.all(Object.entries(WWHEEL.m).map(async([k,d])=>{MD[k]=[await un(d.far)];d.far=null;if(SLO.full)await near(k)}));
 const pic=await loadImg(WWHEEL.atlas),WA_=()=>PRINT.add('wheels',1024,1024,(g,w,h)=>g.drawImage(pic,0,0,w,h));WWHEEL.atlas=null;
 // copy a model into the kit being built; A and B are the two colours it can be asked for in, tint recolours a photographed skin
 const put=(k,hi,o={})=>{const d=MD[k][hi?1:0];if(!d){/* not here yet: only the place of its picture on the sheet */if(MD[k][0].uv)WA_();return}const K_=SP.tgt,{p,N,ix,uv}=d,R_=uv?WA_():null,T_=o.tint?KM(o.tint,'pic'):null,pal=d.pal.map(c=>c._m===100?o.A:c._m===101?o.B||o.A:c._m===17&&T_?T_:c);for(let i=0;i<ix.length;i++){const j=ix[i],x=p[j*3],y=p[j*3+1],z=p[j*3+2],c=pal[d.k[j]],P=[x+(o.u||0),y+(o.h||0),z],n=[N[j*3],N[j*3+1],N[j*3+2]];uv?K_.vt(P,n,c,R_[0]+uv[j*2]*R_[2],R_[1]+uv[j*2+1]*R_[3]):K_.vt(P,n,c,x+z*.7,y+z*.3)}},
 // lean the finished kit over on its stand, to the left
 lean=a=>{const K_=SP.tgt,c=Math.cos(a),s=Math.sin(a);for(const[A,f]of[[K_.P,1],[K_.N,1]])for(let i=0;i<K_.n*3;i+=3){const y=A[i+1],z=A[i+2];A[i+1]=y*c+z*s;A[i+2]=z*c-y*s}};
 const G=h=>KM(h,'gloss'),PL=h=>KM(h,'plastic'),STL=KM('#8d9193','steel'),NYL=KM('#17191b','cloth'),STR=KM('#0f1011','cloth'),REF_=KM('#b9bdba','plastic'),PR=KM('#ffffff','print');
 /* thermal boxes: nylon over foam, so the faces belly out and the corners go grey. The three names are the ones on the riding couriers' boxes */
 const cloth=(g,w,h,c,wear)=>{g.fillStyle=c;g.fillRect(0,0,w,h);for(let i=0;i<w*h/90;i++){g.fillStyle=nr()<.5?'rgba(255,255,255,.035)':'rgba(0,0,0,.06)';g.fillRect(nr()*w,nr()*h,1+nr()*9,1)}const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'rgba(255,255,255,.06)');q.addColorStop(.5,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,0,0,.28)');g.fillStyle=q;g.fillRect(0,0,w,h);
   for(const[x,y]of[[0,0],[w,0],[0,h],[w,h]]){const r=g.createRadialGradient(x,y,2,x,y,h*.30);r.addColorStop(0,`rgba(150,145,135,${wear})`);r.addColorStop(1,'rgba(150,145,135,0)');g.fillStyle=r;g.fillRect(0,0,w,h)}for(let i=0;i<9;i++){g.strokeStyle=`rgba(190,185,175,${.10+nr()*.18})`;g.lineWidth=1;g.beginPath();const x=nr()*w,y=nr()*h;g.moveTo(x,y);g.lineTo(x+nu(-26,26),y+nu(-9,9));g.stroke()}},
 FACE=(key,c,t,tc,font)=>PRINT.add('wb'+key,256,248,(g,w,h)=>{cloth(g,w,h,c,.45);g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=3;g.strokeRect(5,5,w-10,h-10);g.fillStyle='rgba(205,210,205,.55)';g.fillRect(8,h*.80,w-16,7);if(t){g.fillStyle=tc;g.textAlign='center';g.font=font;g.fillText(t,w/2,h*.55,w*.82)}}),
 PLATE=(a,b)=>PRINT.add('wp'+a+b,128,100,(g,w,h)=>{g.fillStyle='#3a3a30';g.fillRect(0,0,w,h);g.fillStyle='#e3b914';g.fillRect(2,2,w-4,h-4);g.fillStyle='#111';g.textAlign='center';g.font='700 48px "Arial Narrow","Helvetica Neue",Arial';g.fillText(a,w/2,45,w*.86);g.fillText(b,w/2,91,w*.86);g.fillStyle='rgba(60,50,30,.25)';g.fillRect(0,h*.7,w,h*.3)}),
 back=(f,u,h,w,H,uv,t=0)=>f.quad([u,w/2,h],[u,-w/2,h],[u+t,-w/2,h+H],[u+t,w/2,h+H],PR,uv),
 box=(f,hi,B)=>{const u=-.70,b=.90,c=KM(B[1],'cloth'),a=.44,H=.42;if(hi){f.bev(u,0,b,a,a,H-.02,c,0,.028);f.bev(u,0,b+H-.045,a+.016,a+.016,.05,c,0,.018);const F=FACE(...B);f.print(u,-a/2-.006,b+.025,a-.05,H-.085,F);f.print(u,a/2+.006,b+.025,a-.05,H-.085,F,true);back(f,u-a/2-.006,b+.025,a-.05,H-.085,F);
   for(const e of[-.13,.13]){f.box(u,e,b+H+.004,a+.03,.030,.004,STR);f.box(u-a/2-.010,e,b,.006,.030,H,STR)}f.box(u,0,b+H+.006,.16,.035,.012,STR);f.box(u,0,b-.02,.40,.32,.018,STL);for(const e of[-.13,.13]){f.rod(u+.20,e,b-.012,u+.34,e*.8,b-.10,.008,STL,6);f.rod(u-.12,e,b-.012,u+.10,e*.8,b-.17,.008,STL,6)}}else f.box(u,0,b,a,a,H,c)};
 const UE=['ue','#101112','Uber Eats','#06c167','500 46px "Helvetica Neue",Arial'],DL=['dl','#00b3a5','deliveroo','#f2f5f4','700 46px "Trebuchet MS",Arial'],JE=['je','#e87609','JUST EAT','#f6f3ee','800 44px Arial'],NB=['nb','#15171a',''],
 MOP=[['#16181b',UE,'KN22','XBD'],['#8f1719',NB,'LV27','OPJ'],['#d3d5d3',DL,'GK23','WRF'],['#7d8388',JE,'LB71','KZT'],['#1b2f57',NB,'YE24','HGN'],['#24272a',null,'LR19','EVU'],null,[NB]];
 for(let i=0;i<8;i++){const m=MOP[i];SZ_['moped'+i]=[130,17];PROPS['moped'+i]=(f,hi)=>{
  if(!m||i>5){put('derbi',hi);if(m)box(f,hi,m[0]);if(hi){f.rod(-.16,.10,.24,-.10,.27,.012,.010,STL,6)}lean(.13);return}
  put('moped',hi,{A:G(m[0]),B:PL('#191b1e')});if(m[1])box(f,hi,m[1]);
  if(hi){back(f,-.945,.50,.178,.140,PLATE(m[2],m[3]),.03);f.box(-.935,0,.49,.012,.19,.16,PL('#15171a'));
   // phone cradle and the lead that feeds it
   if(i%2===0){f.box(.30,.10,1.075,.015,.075,.15,PL('#101113'));f.pipe([[.30,.10,1.07],[.33,.06,1.0],[.36,.02,.95]],.004,NYL,5)}
   f.rod(-.18,.06,.22,-.12,.27,.012,.011,STL,6);f.rod(-.12,.24,.014,-.10,.31,.012,.012,STL,5)}
  else f.quad([-.95,.09,.50],[-.95,-.09,.50],[-.93,-.09,.64],[-.93,.09,.64],KM('#c9a417','plastic'));
  lean([.10,.13,.09,.12,.11,.12][i])}}
 [['#dde1dd'],['#2d7a55'],['#d2d6d2']].forEach(([c],i)=>{SZ_['hire'+i]=[90,15];PROPS['hire'+i]=(f,hi)=>{put('ebike',hi,{A:G(c)});if(hi)f.rod(-.42,.06,.30,-.36,.24,.012,.010,STL,6);lean(.08)}});
 [['#24272a','#24272a'],['#2a4a34','#2a4a34'],['#26292c','#235089'],['#4b3828','#4b3828'],['#3d4245','#2a2d2f']].forEach(([a,b],i)=>PROPS['wheelie'+i]=(f,hi)=>put('wheelie',hi,{A:PL(a),B:PL(b)}));
 ['#4a5053',null,'#2f5a3f','#54483b'].forEach((t,i)=>PROPS['euro'+i]=(f,hi)=>put('euro',hi,{tint:t}));
 const load=(f,hi,L)=>{f.box(0,0,.34,2.5,1.62,.60,KM('#6d6257','soil'));for(let i=0;i<(hi?34:9);i++){const a=i*2.4,r=Math.sqrt((i+.5)/34)*(hi?1:1.9);f.box(Math.cos(a)*r*1.22,Math.sin(a)*r*.70,.88+.10*(1-r)+nu(-.05,.05),nu(.15,.9)*(i%4?.6:1),nu(.05,.30),nu(.03,.13),L[i%L.length],nu(0,3))}};
 PROPS.skip=(f,hi)=>{put('skip',hi);load(f,hi,[PLY_,CONC,SOFT,GALV,KM('#8a4a37','brick'),KM('#cfcac0','conc')])};
 PROPS.skipg=(f,hi)=>{put('skip',hi,{tint:'#3f6e4c'});load(f,hi,[KM('#a5825a','ply'),KM('#5b5a57','conc'),SOFT,KM('#8f8b82','conc'),KM('#7a3a2a','brick')])};
 PROPS.digger=(f,hi)=>put('digger',hi);
 for(const k of['skip','skipg'])if(SZ_[k])SZ_[k]=[215,40];
 for(const[k,L]of Object.entries({moped:[0,1,2,3,4,5].map(i=>'moped'+i),derbi:['moped6','moped7'],ebike:[0,1,2].map(i=>'hire'+i),wheelie:[0,1,2,3,4].map(i=>'wheelie'+i),euro:[0,1,2,3].map(i=>'euro'+i),skip:['skip','skipg'],digger:['digger']}))for(const n of L)KFILE.set(PROPS[n],{n,ask:()=>near(k)});
}
// callers ask for one of three scooters; the street gets one of eight, picked by where it stands
const MOPK=(k,x,n)=>/^moped\d$/.test(k)?'moped'+(LITE?[0,6,7][hash('mk'+x.toFixed(1)+','+n.toFixed(1))*3|0]:hash('mk'+x.toFixed(1)+','+n.toFixed(1))*8|0):k;
