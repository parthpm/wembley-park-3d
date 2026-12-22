/* ---------- facades ---------- */
await tick('Raising every building from laser heights…');
const palTex=(()=>{const L=[...new Set([...Object.values(WS.N),...WS.RES].map(s=>s.pal).filter(Boolean))],d=new Uint8Array(6*32*4).fill(255);L.forEach((p,i)=>{for(let k=0;k<6;k++){const c=new C(p[k%p.length]).convertLinearToSRGB();d.set([c.r*255,c.g*255,c.b*255,255],(i*6+k)*4)}});const t=new THREE.DataTexture(d,6,32);t.needsUpdate=true;return{t,id:p=>p?L.indexOf(p):0}})();
const FAC=`varying vec2 vF;varying vec4 vA,vB;varying vec3 vC2;varying vec2 vS;varying vec3 vW,vNw;uniform sampler2D uPal;`;
const facRep={'color_fragment':`#include <color_fragment>
 float ty=vB.x,seed=vB.y,H=vB.z,gf=vB.w,bw=vA.x,fh=vA.y,ww=vA.z,wh=vA.w,v=vF.y,lay=vS.x;vec3 wall=diffuseColor.rgb;
 vec3 Nw=normalize(vNw),Vd=cameraPosition-vW;float dist=length(Vd);vec3 Vv=Vd/dist;vec3 Tg=vec3(Nw.z,0.,-Nw.x);float vz=max(dot(Vv,Nw),.12);vec2 vt=vec2(dot(Vv,Tg),Vv.y)/vz;
 bool g0=gf>.01&&v<gf;float hh=g0?gf:fh;vec2 cs=vec2(bw,hh);float row=g0?-1.:floor((v-gf)/fh);vec2 f=vec2(fract(vF.x),g0?v/gf:fract((v-gf)/fh));vec2 id=vec2(floor(vF.x),row);
 vec2 fw=vec2(fwidth(vF.x),fwidth(v)/hh)+1e-4;float far=clamp(max(fw.x,fw.y)*1.7-.25,0.,1.);
 float r0=h21(id+seed*91.),r1=h21(id*1.7+seed*37.+4.),um=vF.x*bw;
 if(g0&&ty!=3.&&ty!=5.){ww=.92;wh=.8;}
 bool blank=ww<.01||(!g0&&(row>=floor((H-gf-.9)/fh)||v<0.));
 float cx=.5,cy=g0?.46:(ty==2.||ty==1.?.5:.53);
 if(ty==7.&&!g0){cx+=(r0-.5)*(1.-ww)*.75;}
 vec2 hs=vec2(ww,wh)*.5,c=f-vec2(cx,cy),e=smoothstep(hs+fw,hs-fw,abs(c));float open=blank?0.:mix(e.x*e.y,ww*wh*.9,far);
 float dp=ty==2.?.05:ty==1.?.38:ty==5.?.09:.2;vec2 cg=c-vt*dp/cs,e2=smoothstep(hs+fw,hs-fw,abs(cg));float glass=open*mix(e2.x*e2.y,1.,far);
 // frames: outer frame, centre mullion, transom
 vec2 wm=cg*cs,ho=hs*cs;float ft=ty==2.?.03:.055;float fr=max(smoothstep(ft+.02+fwidth(wm.x),ft,ho.x-abs(wm.x)),smoothstep(ft+.02+fwidth(wm.y),ft,ho.y-abs(wm.y)));
 if(ho.x*2.>1.1&&ty!=2.)fr=max(fr,smoothstep(ft*.6+fwidth(wm.x),ft*.5,abs(wm.x-(r1>.5?.0:ho.x*.33))));if(ho.x*2.>3.2)fr=max(fr,smoothstep(ft*.6+fwidth(wm.x),ft*.5,abs(abs(wm.x)-ho.x*.5)));
 if(g0||ty==2.)fr=max(fr,smoothstep(ft*.6+fwidth(wm.y),ft*.5,abs(wm.y-ho.y*.45)));fr*=(1.-far)*glass;
 // surface colour by construction
 vec3 c2=vC2;float slabEdge=0.;
 if(ty==0.&&!g0&&!blank){float sp=smoothstep(.0,fw.x,abs(c.x)-hs.x)*smoothstep(hs.x+.13+fw.x,hs.x+.13,abs(c.x))*step(abs(c.y),hs.y)*step(.0,c.x*(mod(id.x,2.)-.5));wall=mix(wall,c2,sp*step(.35,fract(seed*7.3))*(1.-far));}
 if(ty==1.&&!g0){float pi=smoothstep(.36-fw.x,.36+fw.x,abs(f.x-.5));wall=mix(wall,c2,mix(pi,.28,far));if(pi>.5)lay=1.;}
 if(ty==4.&&!g0){float sb=smoothstep(.13+fw.y,.13-fw.y,abs(f.y-.0)<.5?f.y:1.-f.y);wall=mix(mix(wall,c2,step(.5,fract(seed*5.))*.0+(1.-sb)*step(.12,length(wall-c2))),wall,mix(sb,.35,far));}
 if(ty==8.&&!g0){float rc=step(ww*.5-.012,abs(c.x))*0.;wall*=1.-.0*rc;}
 if(ty==7.){float pw=ww<.01?1.:.5;vec2 pid=vec2(floor(vF.x/pw),floor(row*(ww<.01?1.:1.)+h21(vec2(floor(vF.x/pw),seed))*3.));vec3 pc=texture2D(uPal,vec2((floor(h21(pid+seed*17.)*6.)+.5)/6.,(vS.y+.5)/32.)).rgb;pc*=pc;pc=mix(vec3(dot(pc,vec3(.3,.6,.1))),pc,.62);wall=g0?wall*.6:mix(pc,wall,far*.4);float jn=max(smoothstep(.02+fw.x/pw,.0,abs(fract(vF.x/pw)-.5)-.48+.0),0.);wall*=1.-.35*(1.-far)*smoothstep(.485-fw.x/pw,.5,abs(fract(vF.x/pw)-.5));}
 if(ty==6.){open=blank?0.:mix(smoothstep(.33-fw.y,.33+fw.y,f.y)*smoothstep(.86+fw.y,.86-fw.y,f.y),.5,far);glass=0.;}
 // scanned surface
 float sc=lay<.5?1.55:lay<1.5?3.2:lay<2.5?1.6:2.6;vec2 su=vec2(um,v)/sc+floor(seed*7.);vec3 sA=surfA(lay,su);if(lay<.5)sA=mix(sA,vec3(dot(sA,vec3(.333))),.55);vec3 sN=texture(tN,vec3(su,lay)).rgb;
 float relief=clamp(1.25-dist*.011,0.,1.);wall*=mix(vec3(1.),sA,lay<.5?.9:.75);
 wall*=.90+.2*fbm(vW.xz*.09+v*.13);float streak=fbm(vec2(um*1.7,v*.07+seed*9.));wall*=1.-.20*smoothstep(.45,.75,streak)*smoothstep(H,H-9.,v)*.6;wall*=1.-.22*smoothstep(1.2,.0,v);
 if(!g0&&!blank&&ty!=2.)wall*=1.-.22*smoothstep(-hs.y-.16,-hs.y,c.y)*step(c.y,-hs.y)*step(abs(c.x),hs.x+.02)*(1.-far);  // damp stain under sills
 vec3 rev=wall*.8;if(ty==6.)rev=vec3(.02);float ao=1.-.55*open*(1.-far)*smoothstep(0.,.25,max(abs(c.x)/hs.x,abs(c.y)/hs.y)-.0)*(1.-glass);
 vec3 frame=ty==5.?vec3(.62):ty==2.?vec3(.10,.11,.12):vec3(.055,.057,.06);
 diffuseColor.rgb=mix(wall,rev*ao,open);diffuseColor.rgb=mix(diffuseColor.rgb,frame,max(fr,0.));float gz=glass*(1.-fr);diffuseColor.rgb*=1.-gz;
 if(ty==3.&&ww<.01&&dist<420.){float k=1.-clamp(dist/420.,0.,1.),px=fwidth(um),py=fwidth(v);float seam=smoothstep(.035+px,.01,abs(fract(um/1.05)-.5)*1.05-.0)*.0+smoothstep(.02+px,.0,min(fract(um/4.2),1.-fract(um/4.2))*4.2);float hj=smoothstep(.02+py,.0,abs(mod(v-1.3,3.4)));diffuseColor.rgb*=1.-(.34*seam+.26*hj)*k;
  float plinth=step(v,1.05)*step(-.1,v);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.095,.07)*(.8+.4*h21(floor(vec2(um*4.4+step(.5,fract(v*6.6))*.5,v*13.2)))),plinth*step(.35,fract(seed*3.7)));
  float gut=step(H-.42,v);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.075,.08,.085),gut*.85);float dq=abs(mod(um+3.,12.6)-6.3);float pipe=smoothstep(.075+px,.055,dq)*step(v,H-.3);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.105,.11)*(1.+.8*smoothstep(.05,.0,abs(dq-.02))),pipe*k);diffuseColor.rgb*=1.-.18*smoothstep(.20,.06,dq)*(1.-pipe)*k;
  vec2 lv=vec2(mod(um,16.8)-5.,v-(H*.62));float lou=step(abs(lv.x),.8)*step(abs(lv.y),.5)*step(5.,H)*step(.4,h21(vec2(floor(um/16.8),seed*9.)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10)*(.6+.8*step(.5,fract(lv.y*9.))),lou*k);
  float rs=vn(vec2(um*2.3,v*.16+seed*30.));diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.80,.68,.58),smoothstep(.62,.86,rs)*smoothstep(0.,H,v)*.55*k);diffuseColor.rgb*=1.-.22*smoothstep(1.9,.0,v)*vn(vec2(um*.7,3.));}
 // shopfront fascia
 float fas=0.;if(g0&&gf>3.&&ty!=5.){fas=smoothstep(.86,.87,f.y);float fr0=h21(vec2(floor(vF.x/3.),seed*31.));vec3 fc=mix(vec3(.022),mix(vec3(.11,.11,.105),vec3(.02,.06,.05),step(.5,h21(vec2(fr0,2.)))),step(.6,fr0));diffuseColor.rgb=mix(diffuseColor.rgb,fc,fas*(1.-far)*.8);}
 float gvis=wallVis(vW+Nw,Nw);diffuseColor.rgb*=1.-.2*uWet*(1.-gz);`,
'roughnessmap_fragment':'float roughnessFactor=mix(clamp(sN.z*(lay>1.5?.75:1.),.25,1.),.35,uWet*.5);if(ty==3.)roughnessFactor*=.7;roughnessFactor=mix(roughnessFactor,.35,fr);roughnessFactor=mix(roughnessFactor,.95,open*(1.-gz)*(1.-fr));','metalnessmap_fragment':'float metalnessFactor=(lay>1.5&&lay<2.5?.25:0.)*(1.-gz)*(1.-open);',
'normal_fragment_maps':`vec2 bn=(sN.xy*2.-1.)*relief*(1.-open);vec3 Nb=normalize(Nw+Tg*bn.x+vec3(0.,bn.y,0.));if(open>.5&&gz<.5&&fr<.5&&far<.5){vec2 sf=cg-c,q=(hs-sign(sf)*c)/max(abs(sf),vec2(1e-4));Nb=q.x<q.y?normalize(-Tg*sign(c.x)+Nw*.2):normalize(vec3(0.,-sign(c.y),0.)+Nw*.2);}normal=normalize((viewMatrix*vec4(Nb,0.)).xyz);`,
'aomap_fragment':VIS,
'emissivemap_fragment':`totalEmissiveRadiance+=diffuseColor.rgb*lampAt(vW.xz+Nw.xz*1.5)*uNight*.6*exp(-max(v,0.)*.14);if(ty==6.)totalEmissiveRadiance+=open*vec3(.9,.95,1.)*uNight*.12;if(fas>.5)totalEmissiveRadiance+=diffuseColor.rgb*uNight*1.1;
 vec3 gcol=vec3(0.);if(gz>.004){
  vec3 rd=-Vv;vec3 td=vec3(dot(rd,Tg),rd.y,max(-dot(rd,Nw),.05));vec3 rm=vec3(cs*(ty==2.?vec2(3.,1.):vec2(1.)),ty==2.?9.:5.);vec3 p0=vec3((ty==2.?fract(vF.x/3.)*3.*bw:(f.x-vt.x*dp/bw*.0)*bw),f.y*hh,0.);p0.xy=clamp(p0.xy,vec2(.02),rm.xy-.02);
  vec3 tt=(mix(vec3(0.),rm,step(0.,td))-p0)/td;float tm=min(tt.x,min(tt.y,tt.z));vec3 q=p0+td*tm;vec2 rid=ty==2.?vec2(floor(vF.x/3.),row):id;float rr=h21(rid+seed*13.);
  vec3 pt=mix(vec3(.62,.58,.52),mix(vec3(.45,.5,.52),vec3(.7,.62,.5),h21(rid+3.)),.6),rc;float lit=exp(-q.z*.42);
  if(tm==tt.z){rc=pt;vec2 b=q.xy/rm.xy;rc=mix(rc,vec3(.16,.12,.09),step(b.y,.26+.12*h21(rid+vec2(floor(b.x*4.),1.)))*step(.25,h21(rid+vec2(floor(b.x*4.),7.))));rc=mix(rc,vec3(.25,.22,.3)*(.4+h21(rid+9.)),step(abs(b.x-.35-.3*rr),.11)*step(abs(b.y-.62),.13));}
  else if(tm==tt.y)rc=td.y>0.?vec3(.78):vec3(.27,.19,.13)*(.8+.3*step(.5,fract(q.x*3.+q.z)));else rc=pt*.85;
  float on=step(1.-(g0?.92:ty==2.?.5:ty==3.?.12:.40),h21(rid*vec2(1.,3.1)+seed*53.));vec3 lampC=mix(vec3(1.,.60,.29),vec3(1.,.86,.68),h21(rid+21.));if(ty==2.||g0)lampC=vec3(1.,.9,.76);
  vec3 dayL=uAmb*1.1*lit*mix(.35,1.,gvis)+uSunC*.05*lit*max(dot(Nw,uSunD),0.);float ld=length(q-vec3(rm.x*.5,rm.y*.94,rm.z*.45));
  vec3 inside=rc*(dayL+lampC*on*uNight*(g0?1.5:1.)*(.10+.55/(1.+ld*ld*.35)));if(tm==tt.y&&td.y>0.)inside+=lampC*on*uNight*smoothstep(.45,.2,length(q.xz-vec2(rm.x*.5,rm.z*.45)))*2.2;
  // curtains and blinds just inside the pane
  vec2 cu=cg/hs*.5+.5;float ck=h21(rid+33.);float cur=0.;if(!g0&&ty!=2.){float fold=.75+.25*sin(cu.x*ww*bw*38.+sin(cu.y*3.)*1.);if(ck<.38)cur=step(cu.x,.10+.25*rr)+step(.90-.22*r1,cu.x);else if(ck<.58)cur=step(1.-r0*.85,cu.y);cur=clamp(cur,0.,1.);vec3 cc=mix(vec3(.62,.60,.56),vec3(.35,.33,.36),step(.7,h21(rid+41.)))*(ck<.38?fold:.9+.1*step(.5,fract(cu.y*hh*9.)));inside=mix(inside,cc*(uAmb*.55*gvis+uSunC*.12*max(dot(Nw,uSunD),0.)+lampC*on*uNight*.34),cur);}
  // slightly wavy panes, Fresnel over two surfaces, reflection of the real surroundings
  vec3 Ng=normalize(Nw+Tg*((r0-.5)*.022+(vn(vec2(um,v)*1.3+seed*40.)-.5)*.018)+vec3(0.,(r1-.5)*.018+(vn(vec2(v,um)*1.1+9.)-.5)*.012,0.));vec3 R=reflect(-Vv,Ng);float nv=max(dot(Vv,Ng),0.);float F=(ty==2.?.17:.085)+(1.-(ty==2.?.17:.085))*pow(1.-nv,5.);
  vec3 rf=dist<900.?envRay(vW+Nw*1.2,R,.5):skyCol(R)*.8;vec3 tint=ty==2.?mix(vec3(.72,.86,.88),vC2,.12):vec3(.88,.94,.92);
  gcol=mix(inside*tint,uAmb*.25+lampC*uNight*.12*step(.6,r0),far*.7)*(1.-F)+rf*F;}`,
'opaque_fragment':'outgoingLight=mix(outgoingLight,gcol,gz);\n#include <opaque_fragment>'};
const mFac=M(0xffffff,.86,0,{vertexColors:true,side:2});mFac.userData.u={uPal:{value:palTex.t}};patch(mFac,'attribute vec2 aF;attribute vec4 aA,aB;attribute vec3 aC;attribute vec2 aS;'+FAC,'vF=aF;vA=aA;vB=aB;vC2=aC;vS=aS;vW=transformed;vNw=normal;',FAC+LMG,facRep);
const mRoof=patch(M(0xffffff,.93,0,{vertexColors:true,side:2}),'varying vec3 vW,vN0;','vW=transformed;vN0=normal;','varying vec3 vW,vN0;'+LMG,{'color_fragment':`#include <color_fragment>
 bool pit=vN0.y<.97&&vN0.y>.2;vec3 dn=normalize(vec3(vN0.x,.0001,vN0.z));vec2 u=pit?vec2(dot(vW.xz,vec2(-dn.z,dn.x)),vW.y/max(sqrt(1.-vN0.y*vN0.y),.1))/2.2:vW.xz/3.5;float ly=pit?9.:10.;vec3 a=surfA(ly,u);vec3 nr=texture(tN,vec3(u,ly)).rgb;diffuseColor.rgb*=pit?mix(vec3(1.),vec3(dot(a,vec3(.33))),.8):mix(vec3(1.),a,.6);diffuseColor.rgb*=.72+.5*fbm(vW.xz*.23);if(!pit&&vN0.y>.9){float po=fbm(vW.xz*.085+17.);diffuseColor.rgb*=1.-.34*smoothstep(.55,.70,po);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.115,.06),.30*smoothstep(.60,.80,fbm(vW.xz*.31+5.)));vec2 pc=floor(vW.xz/vec2(5.,3.4));float ph=h21(pc);if(ph>.90)diffuseColor.rgb*=.80;}
 vec2 rs=abs(fract(vW.xz/vec2(3.,7.5))-.5);if(!pit&&vN0.y>.9)diffuseColor.rgb*=1.-.10*max(smoothstep(.485-fwidth(vW.x)*.34,.5,rs.x),smoothstep(.494-fwidth(vW.z)*.14,.5,rs.y));diffuseColor.rgb*=1.-.3*uWet;float gvis=1.;`,'roughnessmap_fragment':'float roughnessFactor=mix(clamp(nr.z,.4,1.),.35,uWet);'});
const WALLS=[]; // every wall, also exported for the film
class Fac{constructor(){this.p=[];this.n=[];this.c=[];this.f=[];this.a=[];this.b=[];this.i=[];this.c2=[];this.s=[]}
 wall(ax,an,bx,bn,y0,y1,s,v0=0,H=y1-y0){const dx=bx-ax,dn=bn-an,L=Math.hypot(dx,dn);if(L<.05)return;const nb=Math.floor(L/s.bw+.35),bw=nb?L/nb:L,ww=nb?s.ww:0,k=this.p.length/3,N=[dn/L,0,dx/L],c2=s.c2||s.c,pi=palTex.id(s.pal);WALLS.push([ax,an,bx,bn,y0,y1,s,v0,H,bw,nb]);
  for(const[x,n,y,u]of[[ax,an,y0,0],[bx,bn,y0,1],[bx,bn,y1,1],[ax,an,y1,0]]){this.p.push(x,y,-n);this.n.push(...N);this.c.push(s.c.r,s.c.g,s.c.b);this.c2.push(c2.r,c2.g,c2.b);this.f.push(u*Math.max(nb,1),v0+(y-y0));this.a.push(bw,s.fh,ww,s.wh);this.b.push(s.t,s.seed||0,H,s.gf||0);this.s.push(s.x??3,pi)}
  this.i.push(k,k+1,k+2,k,k+2,k+3)}
 mesh(){const g=new THREE.BufferGeometry(),A=(n,a,k)=>g.setAttribute(n,new THREE.Float32BufferAttribute(a,k));A('position',this.p,3);A('normal',this.n,3);A('color',this.c,3);A('aF',this.f,2);A('aA',this.a,4);A('aB',this.b,4);A('aC',this.c2,3);A('aS',this.s,2);g.setIndex(this.i);const m=new THREE.Mesh(g,mFac);m.castShadow=m.receiveShadow=true;m.userData.x='walls';return m}}
class Soup{constructor(){this.p=[];this.c=[]}
 tri(a,b,c,col){this.p.push(...a,...b,...c);for(let i=0;i<3;i++)this.c.push(col.r,col.g,col.b)}
 quad(a,b,c,d,col){this.tri(a,b,c,col);this.tri(a,c,d,col)}
 poly(o,h,y,col,up=true){const f=typeof y==='function'?y:()=>y;o=o.slice();h=h.map(r=>r.slice());if(THREE.ShapeUtils.isClockWise(o))o.reverse();h.forEach(r=>{if(!THREE.ShapeUtils.isClockWise(r))r.reverse()});const all=[...o,...h.flat()];for(const t of THREE.ShapeUtils.triangulateShape(o,h)){const[a,b,c]=(up?t:[t[0],t[2],t[1]]).map(i=>[all[i].x,f(all[i].x,all[i].y),-all[i].y]);this.tri(a,b,c,col)}}
 box(cx,cn,y0,w,d,h,a,col){const c=Math.cos(a),s=Math.sin(a),P=(u,v,y)=>[cx+u*c-v*s,y,-(cn+u*s+v*c)],w2=w/2,d2=d/2,q=[[-w2,-d2],[w2,-d2],[w2,d2],[-w2,d2]];for(let i=0;i<4;i++){const e=q[i],f=q[(i+1)%4];this.quad(P(...e,y0),P(...f,y0),P(...f,y0+h),P(...e,y0+h),col)}this.quad(...q.map(e=>P(...e,y0+h)),col)}
 mesh(m){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));g.computeVertexNormals();const o=new THREE.Mesh(g,m);o.castShadow=o.receiveShadow=true;return o}}
const RS2=new Soup();const K=(c)=>c instanceof C?c:new C(c),S=(t,c,bw,fh,ww,wh,gf=0)=>({t,x:3,c:K(c),c2:K(c),bw,fh,ww,wh,gf});
const NEARBY=(x,n)=>x>-430&&x<470&&n>-280&&n<920;
const F=new Fac(),R=new Soup(),bal=[];const roofCols=['#8d8a84','#a19d95','#77756f','#6b6d6e','#9a958a'].map(K),tile=['#7d5344','#6b4a40','#5d544d','#855f4b','#74706a'].map(K);
const labels=new Map(),tops=[];const kc=new Map(),KC=c=>{let k=kc.get(c);if(!k)kc.set(c,k=new C(c));return k};
for(const b of D.B){const o=pts(b.p),x=o.reduce((s,p)=>s+p.x,0)/o.length,n=o.reduce((s,p)=>s+p.y,0)/o.length,H=b.t-b.b,sd=hash(b.i?b.i:b.p.slice(0,4).join());
 if(b.k==='canopy'){R.poly(o,[],b.t,K('#d9dad8'));R.poly(o,[],b.b,K('#9a9b99'),false);for(let i=0;i<o.length;i+=2)if(b.b-hT(o[i].x,o[i].y)<9)R.box(lerp(o[i].x,x,.1),lerp(o[i].y,n,.1),hT(o[i].x,o[i].y),.2,.2,b.b-hT(o[i].x,o[i].y),0,K('#dddddd'));continue}
 const Z=styleOf(b),resi=/apart|resid|dorm|hotel/.test(b.k)||!!Z.bal,area=Math.abs(THREE.ShapeUtils.area(o)),pod=b.b-hT(x,n)>3.5;
 const st={...Z,c:KC(Z.c),c2:KC(Z.c2),seed:sd,gf:pod||H<(NEARBY(x,n)?4.5:9)||b.rf?0:H<Z.gf+Z.fh+1?Math.min(H-.9,8.2):Math.min(Z.gf,H*.8)};
 if(THREE.ShapeUtils.isClockWise(o))o.reverse();const hs=b.h.map(pts);hs.forEach(h=>{if(!THREE.ShapeUtils.isClockWise(h))h.reverse()});
 const base=pod?b.b:b.b-2.5,near=NEARBY(x,n);
 for(const r of[o,...hs])for(let i=0;i<r.length;i++){const p=r[i],q=r[(i+1)%r.length];F.wall(p.x,p.y,q.x,q.y,base,b.t,st,base-b.b,H);
  const L=Math.hypot(q.x-p.x,q.y-p.y),nb=Math.floor(L/st.bw+.35);
  if(near&&!b.rf&&H>9){const a=Math.atan2(q.y-p.y,q.x-p.x);R.box((p.x+q.x)/2,(p.y+q.y)/2,b.t-.02,L+.3,.42,.12,a,st.t===1?st.c2:K('#a8a7a3'))} // coping
  if(near&&Z.bal&&H>12&&nb>=2){const pat=Z.bal[1],fl=Math.floor((H-st.gf-.9)/st.fh);for(let k=0;k<nb;k++){if(pat&&(k+(i%2))%pat)continue;for(let j=pod?0:1;j<fl;j++)bal.push([lerp(p.x,q.x,(k+.5)/nb),b.b+st.gf+j*st.fh,lerp(p.y,q.y,(k+.5)/nb),Math.atan2(q.y-p.y,q.x-p.x),L/nb*.92,Z.bal[0],Z.bal[2],st.t===1?.55:1.5])}}}
 if(b.rf&&b.n!=='Black Sheep Coffee'){const V=b.rf.v,T=b.rf.t,tc=tile[sd*41%5|0];for(let i=0;i<T.length;i+=3)R.tri(...[0,1,2].map(k=>{const q=T[i+k]*3;return[V[q],V[q+2],-V[q+1]]}),tc);if(area>45&&sd>.15){let q=0;for(let i=0;i<V.length;i+=3)if(V[i+2]>V[q+2])q=i;R.box(V[q],V[q+1],V[q+2]-1.2,1.1,.62,2.2,b.a,K('#8e6350'));R.box(V[q],V[q+1],V[q+2]+1,.7,.25,.35,b.a,K('#a8623f'))}}
 else R.poly(o,hs,b.t-(H>9?.9:.1),roofCols[sd*31%5|0]);
 if(area>140&&H>9&&!b.rf)tops.push([o,b,sd,x,n]);
 if(b.n&&near&&H>8&&(!labels.has(b.n)||b.t+3>labels.get(b.n)[1]))labels.set(b.n,[x,b.t+3,n])}
// warehouse and shed roofs: rows of rooflights, ducts, extract units
for(const b of D.B){if(b.rf||b.k==='canopy'||!NEARBY(b.p[0],b.p[1]))continue;const o=b._q||(b._q=pts(b.p)),area=Math.abs(THREE.ShapeUtils.area(o)),H=b.t-b.b;if(area<520||H>24)continue;const y=b.t-(H>9?.9:.1),a=b.a||0,c=Math.cos(a),s=Math.sin(a);let cx=0,cn=0,U0=1e9,U1=-1e9,W0=1e9,W1=-1e9;for(const p of o){cx+=p.x/o.length;cn+=p.y/o.length}for(const p of o){const u=(p.x-cx)*c+(p.y-cn)*s,w=-(p.x-cx)*s+(p.y-cn)*c;U0=Math.min(U0,u);U1=Math.max(U1,u);W0=Math.min(W0,w);W1=Math.max(W1,w)}
 const holes=(b.h||[]).map(pts),ok=(u,w,e)=>[[0,0],[e,0],[-e,0],[0,e],[0,-e]].every(([i,j])=>{const x=cx+(u+i)*c-(w+j)*s,n=cn+(u+i)*s+(w+j)*c;return inPoly(o,x,n)&&!holes.some(h=>inPoly(h,x,n))&&bldTop(x,n)<=b.t+.05}),at=(u,w,l,d,h,k,lift=0)=>R.box(cx+u*c-w*s,cn+u*s+w*c,y+lift,l,d,h,a,K(k)),shed=H<14&&area>800,sd=hash(b.i||b.p[0]);
 if(shed)for(let u=U0+5;u<U1-4;u+=7.4)for(let w=W0+6;w<W1-5;w+=9.5)if(ok(u,w,4))at(u,w,1.25,5.4,.22,'#aebbc0');
 const n=Math.min(26,area/110|0);for(let i=0;i<n;i++){const u=lerp(U0+3,U1-3,rnd()),w=lerp(W0+3,W1-3,rnd()),q=rnd();if(!ok(u,w,3))continue;if(q<.34){at(u,w,2.4,1.5,1.35,'#b4b8b9');at(u,w,1.2,1.2,.12,'#33373a',1.35);at(u,w-1.4,.5,1.6,.5,'#9fa4a6')}else if(q<.55){at(u,w,.8,.8,.95,'#8f9497');at(u,w,1.05,1.05,.1,'#5d6265',.95)}else if(q<.75)at(u,w,7,.55,.5,'#a7acae',.25);else if(q<.88)for(let k=0;k<3;k++)at(u+k*1.1,w,.9,.9,.75,'#dcdedd');else{at(u,w,3.2,2.6,2.3,'#7f8588');at(u,w-1.32,.9,.04,1.9,'#4b5053')}}}
// rooftop plant, vents and solar panels
for(const[o,b,sd]of tops){const k=Math.min(9,2+Math.sqrt(Math.abs(THREE.ShapeUtils.area(o)))/6|0);for(let i=0;i<k*2;i++){const p=o[rnd()*o.length|0],q=o[rnd()*o.length|0],w=rnd(),x=lerp(p.x,q.x,.25+w*.5),n=lerp(p.y,q.y,.25+w*.5),s=1+rnd()*2.6;if(![[s,s],[-s,s],[s,-s],[-s,-s]].every(e=>inPoly(o,x+e[0],n+e[1])))continue;R.box(x,n,b.t-.9,s*1.6,s,.9+rnd()*1.7,b.a,rnd()>.5?K('#b9bcbd'):K('#83868a'))}
 if(NEARBY(o[0].x,o[0].y)&&Math.abs(THREE.ShapeUtils.area(o))>400&&sd>.45){const c=Math.cos(b.a),s=Math.sin(b.a);let cx=0,cn=0;o.forEach(p=>{cx+=p.x/o.length;cn+=p.y/o.length});for(let i=-4;i<5;i++)for(let j=-2;j<3;j++){const x=cx+i*2.4*c-j*3*s,n=cn+i*2.4*s+j*3*c;if(inPoly(o,x,n)&&inPoly(o,x+2,n+2)&&inPoly(o,x-2,n-2))R.box(x,n,b.t-.9,2.1,1.1,.45,b.a,K('#1b2438'))}}}
