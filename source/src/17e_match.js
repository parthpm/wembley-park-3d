/* ---------- the match on the pitch: bodies, kits, ball, clock ---------- */
const MATCH={minute:0,second:0,score:[0,0],teams:['Chelsea','Manchester City'],short:['CHE','MCI'],ball:{x:0,n:-5,y:0,speed:0},intensity:0,lastEvent:null,phase:'pre',on:false,seen:false,crowd:[0,0]};
const SEATS=[{name:'Pitchside, halfway line',eye:[7,PY+1.3,-42.4],look:[-3,PY+.9,-5]},{name:'Dugout',eye:[-17.5,PY+1.35,35.1],look:[-6,PY+.6,-2]},{name:'Behind the goal',eye:[-66.2,PY+3.95,-9.5],look:[-30,PY+.6,-4]},{name:'Lower tier',eye:[30,PY+7.2,-58.5],look:[-2,PY,-3]},{name:'Upper tier',eye:[-40,PY+29,72],look:[2,PY,-7]},{name:'Television gantry',eye:[0,PY+20,-76],look:[0,PY,-3]}];
/* Kits: Chelsea and Manchester City, home, 2025-26, as worn in the final */
const KITS=[
 {s:'#21407f',s2:'#1a3469',sh:'#21407f',so:'#f1f2f0',cu:'#0c2470',co:'#f3f4f2',spon:['IFS.ai','#ffffff',50],num:'#ffffff',crest:'#e9e2c8',top:'#f1f2f0'},
 {s:'#78afd3',s2:'#699fc5',sh:'#e4e7e6',so:'#78afd3',cu:'#f2f5f6',co:'#f2f5f6',sash:'#e4f0f7',spon:['ETIHAD','#16243f',42,'AIRWAYS'],num:'#1b2a44',crest:'#f2f4f6',top:'#141c33'},
 {s:'#1f8a4d',s2:'#197240',sh:'#1f8a4d',so:'#1f8a4d',cu:'#125a31',co:'#125a31',spon:['IFS.ai','#ffffff',50],num:'#ffffff',crest:'#e9e2c8',top:'#1f8a4d',lng:1,glove:'#e9ecef'},
 {s:'#ef4a86',s2:'#e23c78',sh:'#ef4a86',so:'#ef4a86',cu:'#c92c66',co:'#c92c66',spon:['ETIHAD','#16243f',42,'AIRWAYS'],num:'#16243f',crest:'#f2f4f6',top:'#ef4a86',lng:1,glove:'#dfe64a'},
 {s:'#17181b',s2:'#111214',sh:'#141518',so:'#141518',cu:'#2a2c31',co:'#2a2c31',num:null,crest:'#d9b24a',top:'#2a2c31'},
 {s:'#233f7c',s2:'#1b3366',sh:'#26344c',so:'#26344c',leg:'#26344c',cu:'#0c2470',co:'#f3f4f2',spon:['IFS.ai','#ffffff',50],num:'#ffffff',crest:'#e9e2c8',top:'#26344c'},
 {s:'#7badcd',s2:'#6b9dbf',sh:'#23262c',so:'#23262c',leg:'#23262c',cu:'#f2f5f6',co:'#f2f5f6',sash:'#e4f0f7',spon:['ETIHAD','#16243f',42,'AIRWAYS'],num:'#1b2a44',crest:'#f2f4f6',top:'#23262c'}];
const actors=[],MX={ready:false},ACT_={g:null};
const WMD=mobile?null:await MDATA;
if(WMD){await tick('Letting the teams out…');
const u8=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),NB=22,PAR=[-1,0,1,2,3,4,4,6,7,8,4,10,11,12,0,14,15,16,0,18,19,20],CAP=150,FV=14,FR=FV*4;// FR: rows shared by the fans near you, fourteen ways of standing, sitting and cheering for each of four bodies
/* motion clips: turns of every bone from the rest pose, plus the height of the hips */
const CL={};for(const k in WMD.cl){const c=WMD.cl[k],q=new Int16Array(u8(c.q).buffer),p=new Int16Array(u8(c.p).buffer);CL[k]={f:c.f,st:c.st||0,d:c.d,q:Float32Array.from(q,x=>x/32767),p:Float32Array.from(p,x=>x/8000)}}
/* textures: body sheets (kits painted here over the grey cloth) and heads */
const im={};await Promise.all(Object.keys(WMD.tex).map(async k=>im[k]=await loadImg(WMD.tex[k])));
const arr=(sz,n)=>({d:new Uint8Array(sz*sz*4*n),sz,n}),toTex=(a,aniso=8)=>{const t=new THREE.DataArrayTexture(a.d,a.sz,a.sz,a.n);t.colorSpace=THREE.SRGBColorSpace;t.format=THREE.RGBAFormat;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=aniso;t.needsUpdate=true;return t};
const [cv,cg]=canv(1024,1024),[cm_,mg]=canv(1024,1024),px=(g,s=1024)=>g.getImageData(0,0,s,s).data;
const mix4=(A,i,c,m)=>{const o=i*A.sz*A.sz*4;for(let k=0;k<A.sz*A.sz;k++){A.d[o+k*4]=c[k*4];A.d[o+k*4+1]=c[k*4+1];A.d[o+k*4+2]=c[k*4+2];A.d[o+k*4+3]=m[k*4]}};
const BD=arr(1024,KITS.length+2);
KITS.forEach((k,i)=>{const g=cg,f=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},T=(s,x,y,px,c,wt='800')=>{g.fillStyle=c;g.font=`${wt} ${px}px Avenir Next,Arial`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y)};g.globalCompositeOperation='source-over';f(k.s,0,0,1024,1024);
 // front below the collar, back above it (drawn upside down in the sheet)
 for(let q=0;q<9;q++)f(k.s2,340+q*39,q%2?540:20,14,q%2?390:440);if(k.sash){g.save();g.beginPath();g.rect(335,520,355,420);g.clip();g.fillStyle=k.sash;g.beginPath();g.moveTo(590,520);g.lineTo(640,520);g.lineTo(420,940);g.lineTo(362,940);g.fill();g.restore()}
 g.strokeStyle=k.co;g.lineWidth=15;g.beginPath();g.ellipse(511,488,44,36,0,0,7);g.stroke();f(k.cu,262,312,32,335);f(k.cu,732,312,32,335);
 if(k.spon){T(k.spon[0],512,668,k.spon[2],k.spon[1]);if(k.spon[3])T(k.spon[3],512,703,20,k.spon[1],'600')}g.fillStyle=k.crest;g.beginPath();g.arc(556,596,15,0,7);g.fill();T(i%2||i===6?'':'',470,592,14,'#fff');
 for(const x of[0,732])f(k.sh,x,0,292,212);f(k.sh,270,0,72,308);f(k.sh,682,0,70,308);for(const x of[0,756]){f(k.so,x,322,268,262);f(k.top,x,322,268,k.leg?0:26);if(!k.leg)f('#f4f5f5',x,520,268,64)}
 mg.globalCompositeOperation='source-over';mg.fillStyle='#000';mg.fillRect(0,0,1024,1024);const sk=(x,y,w,h)=>{f('#fff',x,y,w,h);mg.fillStyle='#fff';mg.fillRect(x,y,w,h)};
 if(k.leg){f(k.leg,0,212,292,112);f(k.leg,733,212,292,112)}else{sk(0,212,292,110);sk(733,212,291,110)}
 const arm=(x0,x1)=>{if(k.lng){f(k.s,x0,598,x1-x0,250);f(k.glove,x0,838,x1-x0,186)}else sk(x0,598,x1-x0,426)};arm(0,300);arm(725,1024);f('#fff',240,700,95,324);f('#fff',690,700,95,324);f('#fff',240,945,545,79);
 g.globalCompositeOperation='multiply';g.drawImage(im.fb,0,0,1024,1024);g.globalCompositeOperation='source-over';mix4(BD,i,px(g),px(mg))});
for(const[a,b,i]of[['ma','mam',KITS.length],['fa','fam',KITS.length+1]]){cg.drawImage(im[a],0,0,1024,1024);mg.imageSmoothingEnabled=false;mg.drawImage(im[b],0,0,1024,1024);mix4(BD,i,px(cg),px(mg))}
const HD=arr(512,7),[hc,hg]=canv(512,512);['h0','h1','h2','h3'].forEach((k,i)=>{hg.clearRect(0,0,512,512);hg.drawImage(im[k],0,0,512,512);const d=px(hg,512),m=new Uint8ClampedArray(d.length).fill(255);mix4(HD,i,d,m)});['o1','o2','o3'].forEach((k,i)=>{hg.clearRect(0,0,512,512);hg.drawImage(im[k],0,0,512,512);const d=px(hg,512),m=new Uint8ClampedArray(d.length);for(let q=0;q<m.length;q+=4)m[q]=d[q+3];for(let q=0;q<d.length;q+=4)if(d[q+3]<20){d[q]=26;d[q+1]=20;d[q+2]=16}mix4(HD,4+i,d,m)});
const[dc,dg]=canv(1024,128);dg.fillStyle='#fff';dg.textAlign='center';dg.textBaseline='middle';dg.font='900 122px "Avenir Next Condensed","Arial Narrow",Arial';for(let i=0;i<10;i++){dg.save();dg.translate(51.2+i*102.4,69);dg.scale(1.12,1);dg.fillText(i,0,0);dg.restore()}const tDg=new THREE.CanvasTexture(dc);tDg.flipY=false;tDg.anisotropy=8;
const uA={tBd:{value:toTex(BD)},tHd:{value:toTex(HD)},tDg:{value:tDg},uFlood};
/* bones on the graphics card: one row per person, three texels per bone */
const BT=new Float32Array(NB*3*4*(CAP+FR)),tBn=new THREE.DataTexture(BT,NB*3,CAP+FR,THREE.RGBAFormat,THREE.FloatType);tBn.needsUpdate=true;uA.tBn={value:tBn};
const SKV=`attribute vec4 aB,aW,iA,iK,iT,iU;attribute float aPt;uniform highp sampler2D tBn;varying vec4 vK,vT,vU_;varying vec2 vQ;varying vec3 vPw;flat varying float vPt;
mat4 bn(float b){int x=int(b)*3,y=int(iA.w);vec4 a=texelFetch(tBn,ivec2(x,y),0),c=texelFetch(tBn,ivec2(x+1,y),0),d=texelFetch(tBn,ivec2(x+2,y),0);return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.);}
mat4 skm(){return bn(aB.x)*aW.x+bn(aB.y)*aW.y+bn(aB.z)*aW.z+bn(aB.w)*aW.w;}\n`;
const vs=s=>{Object.assign(s.uniforms,U,uA);const fan=s.fan;s.vertexShader=(fan?'attribute vec2 iR;varying float vAo;vec3 rY(vec3 p){float c=cos(iR.x),q=sin(iR.x);return vec3(c*p.x+q*p.z,p.y,c*p.z-q*p.x);}\n':'')+SKV+s.vertexShader.replace('#include <beginnormal_vertex>',fan?'mat4 SM=skm();vec3 objectNormal=rY(normalize(mat3(SM)*normal));':'mat4 SM=skm();vec3 objectNormal=normalize(mat3(SM)*normal);').replace('#include <begin_vertex>',(s.isD?'mat4 SM=skm();':'')+(fan?'vec3 lp=(SM*vec4(position,1.)).xyz*iR.y;vAo=mix(.42,1.,smoothstep(.25,1.25,lp.y));vec3 transformed=rY(lp)+iA.xyz;':'vec3 transformed=(SM*vec4(position,1.)).xyz+iA.xyz;')+'vK=iK;vT=iT;vU_=iU;vQ=uv;vPt=aPt;vPw=transformed;')};
const mkA=fan=>{const am=M(0xffffff,.8,0,{side:2});am.customProgramCacheKey=()=>'actor'+fan;am.onBeforeCompile=s=>{s.fan=fan;vs(s);s.fragmentShader=(fan?'varying float vAo;\n':'')+`precision highp sampler2DArray;uniform sampler2DArray tBd,tHd;uniform sampler2D tDg;varying vec4 vK,vT,vU_;varying vec2 vQ;varying vec3 vPw;flat varying float vPt;float rgh=.82;\n`+FLOOD+s.fragmentShader.replace('#include <color_fragment>',`
 {vec3 c;float head=floor(vT.w*255.+.5),sk=0.;vec3 tone=vK.z<.5?vec3(.60,.40,.29):vK.z<1.5?vec3(.50,.315,.215):vK.z<2.5?vec3(.33,.19,.115):vK.z<3.5?vec3(.165,.085,.048):vec3(.075,.040,.025);
 if(vPt>1.5){vec4 t=texture(tHd,vec3(vQ,3.+head));if(t.a<.42)discard;c=t.rgb;if(head>2.5)c*=vU_.w>.5?vec3(1.9,1.5,1.):vec3(1.);}
 else if(vPt>.5){c=texture(tHd,vec3(vQ,head)).rgb;float l=dot(c,vec3(.3,.6,.1));float hs=smoothstep(.055,.16,l)*step(vQ.y,.78);vec3 ms=head<.5?vec3(.62,.36,.25):head<1.5?vec3(.42,.21,.10):head<2.5?vec3(.55,.31,.13):vec3(.60,.35,.21);vec3 fc=c/ms*tone;float eye=step(.86,vQ.y)*step(vQ.x,.35);c=mix(c*(vK.z<.5&&vU_.w>.5?vec3(2.6,1.9,1.1):vec3(1.)),fc,hs*(1.-eye));rgh=.6;}
 else{vec4 t=texture(tBd,vec3(vQ,vK.x));c=t.rgb;if(vK.x<6.5){sk=t.a;c=mix(c,c/vec3(.40,.185,.085)*tone,sk);rgh=mix(.86,.6,sk);
   float bt=vQ.y>.69&&((vQ.x>.235&&vQ.x<.327)||(vQ.x>.674&&vQ.x<.765)||(vQ.y>.90&&vQ.x>.21&&vQ.x<.79))?1.:0.;if(bt>.5){float l=dot(c,vec3(.33));vec3 bc=vK.w<.22?vec3(.02):vK.w<.42?vec3(.80):vK.w<.58?vec3(.72,.85,.05):vK.w<.72?vec3(.9,.12,.28):vK.w<.86?vec3(.05,.35,.75):vec3(.95,.35,.05);if(vK.x>4.5)bc=vK.w<.5?vec3(.55):vec3(.03);c=vQ.y<.875?vec3(.05):bc*(.35+3.*l);rgh=.45;}
   if(vK.y>.5){vec2 d=vec2((.565-vQ.x)/.128,(.366-vQ.y)/.166);vec2 e=vec2((vQ.x-.148)/.052,(vQ.y-.137)/.058);if(e.x>0.&&e.x<1.&&e.y>0.&&e.y<1.&&vK.x<4.5)d=e;vec2 gx=dFdx(vQ)*vec2(-1.6,-6.),gy=dFdy(vQ)*vec2(-1.6,-6.);if(d.x>0.&&d.x<1.&&d.y>0.&&d.y<1.){float a=floor(vK.y/10.),b=mod(vK.y,10.);float n;if(a>.5){n=d.x<.5?a:b;d.x=fract(d.x*2.);}else{n=b;d.x=d.x*2.-.5;}if(d.x>0.&&d.x<1.){float q=textureGrad(tDg,vec2((n+clamp(d.x,.03,.97))/10.,d.y),gx,gy).a;vec3 nc=vK.x<.5||(vK.x>1.5&&vK.x<2.5)||(vK.x>4.5&&vK.x<5.5)?vec3(.86):vec3(.012,.022,.055);c=mix(c,nc,q);}}}}
  else{float m=t.a;if(m>.85){c=c/vec3(.62,.36,.20)*tone;}else if(m>.5)c=vT.rgb*vT.rgb*(.25+.85*dot(c,vec3(.33)));else if(m>.2)c=vU_.rgb*vU_.rgb*(.3+.8*dot(c,vec3(.33)));}}
 diffuseColor.rgb=c${fan?'*vAo':''};}`).replace('#include <roughnessmap_fragment>','float roughnessFactor=rgh;').replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=flood(diffuseColor.rgb,normalize((vec4(normal,0.)*viewMatrix).xyz))*bLamp(vPw);').replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n'+BLIT('vPw'))};return am},am=mkA(0),amF=mkA(1);
const dmat=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking});dmat.onBeforeCompile=s=>{s.isD=1;vs(s)};dmat.customProgramCacheKey=()=>'actorD';
/* geometry: four bodies at three levels of detail */
const LV=[],ACT=new THREE.Group();BOWL.add(ACT);
const BODY=WMD.av.map((A,ai)=>({H:Float32Array.from(A.h),l:A.l.map((L,li)=>{const g=new THREE.InstancedBufferGeometry(),n=L.n,at=(k,a,s,nm)=>g.setAttribute(k,new THREE.BufferAttribute(a,s,nm)),P=new Int16Array(u8(L.p).buffer),fp=new Float32Array(n*3),N=new Int8Array(u8(L.nr).buffer),fn=new Float32Array(n*3);for(let i=0;i<n*3;i++){fp[i]=P[i]/8000;fn[i]=N[i]/127}at('position',fp,3);at('normal',fn,3);const uv=new Uint16Array(u8(L.uv).buffer);at('uv',uv,2,true);at('aPt',Float32Array.from(u8(L.pt)),1);at('aB',Float32Array.from(u8(L.b)),4);at('aW',u8(L.w),4,true);g.setIndex(new THREE.BufferAttribute(new Uint16Array(u8(L.i).buffer),1));
 for(const[k,s]of[['iA',4],['iK',4]])g.setAttribute(k,new THREE.InstancedBufferAttribute(new Float32Array(CAP*s),s).setUsage(THREE.DynamicDrawUsage));for(const k of['iT','iU'])g.setAttribute(k,new THREE.InstancedBufferAttribute(new Uint8Array(CAP*4),4,true).setUsage(THREE.DynamicDrawUsage));
 g.instanceCount=0;const m=new THREE.Mesh(g,am);m.customDepthMaterial=dmat;m.castShadow=m.receiveShadow=true;m.frustumCulled=false;m.visible=false;ACT.add(m);const o={g,m,n:0};LV.push(o);return o})}));
/* ---- posing ---- */
const Q1=new Float32Array(NB*4),Q2=new Float32Array(NB*4),QS=new Float32Array(NB*4),PP=[0,0,0],P2=[0,0,0],HP=new Float32Array(NB*3),KIDS=PAR.map((_,i)=>{const o=[i];for(let j=i+1;j<NB;j++)if(o.includes(PAR[j]))o.push(j);return o});
function samp(c,ph,Q,P){const f=(ph-Math.floor(ph))*c.f,i=f|0,j=(i+1)%c.f,t=f-i,a=i*88,b=j*88,q=c.q;for(let k=0;k<88;k+=4){const s=q[a+k]*q[b+k]+q[a+k+1]*q[b+k+1]+q[a+k+2]*q[b+k+2]+q[a+k+3]*q[b+k+3]<0?-t:t,u=1-t;Q[k]=q[a+k]*u+q[b+k]*s;Q[k+1]=q[a+k+1]*u+q[b+k+1]*s;Q[k+2]=q[a+k+2]*u+q[b+k+2]*s;Q[k+3]=q[a+k+3]*u+q[b+k+3]*s}for(let k=0;k<3;k++)P[k]=c.p[i*3+k]*(1-t)+c.p[j*3+k]*t}
function blend(w){for(let k=0;k<88;k+=4){const s=Q1[k]*Q2[k]+Q1[k+1]*Q2[k+1]+Q1[k+2]*Q2[k+2]+Q1[k+3]*Q2[k+3]<0?-w:w,u=1-w;for(let j=0;j<4;j++)Q1[k+j]=Q1[k+j]*u+Q2[k+j]*s}for(let k=0;k<3;k++)PP[k]=PP[k]*(1-w)+P2[k]*w}
// turn a bone and everything hanging from it, about a body axis
function turn(b,ax,a){if(Math.abs(a)<1e-4)return;const c=Math.cos(a/2),s=Math.sin(a/2),x=ax===0?s:0,y=ax===1?s:0,z=ax===2?s:0;for(const j of KIDS[b]){const o=j*4,w0=Q1[o],x0=Q1[o+1],y0=Q1[o+2],z0=Q1[o+3];Q1[o]=c*w0-x*x0-y*y0-z*z0;Q1[o+1]=c*x0+x*w0+y*z0-z*y0;Q1[o+2]=c*y0-x*z0+y*w0+z*x0;Q1[o+3]=c*z0+x*y0-y*x0+z*w0}}
// set one bone outright: swing z (forward), spread x, then blend in by w
function set(b,z,x,w,y=0){if(w<=0)return;const cz=Math.cos(z/2),sz=Math.sin(z/2),cx=Math.cos(x/2),sx=Math.sin(x/2),cy=Math.cos(y/2),sy=Math.sin(y/2);let W=cz*cx,X=cz*sx,Y=sz*sx,Z=sz*cx;if(y){const w1=cy*W-sy*Y,x1=cy*X+sy*Z,y1=cy*Y+sy*W,z1=cy*Z-sy*X;W=w1;X=x1;Y=y1;Z=z1}const o=b*4;const s=Q1[o]*W+Q1[o+1]*X+Q1[o+2]*Y+Q1[o+3]*Z<0?-w:w,u=1-w;Q1[o]=Q1[o]*u+W*s;Q1[o+1]=Q1[o+1]*u+X*s;Q1[o+2]=Q1[o+2]*u+Y*s;Q1[o+3]=Q1[o+3]*u+Z*s}
const kf=(t,K)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0]){let u=(t-K[i-1][0])/(K[i][0]-K[i-1][0]);u=u*u*(3-2*u);return K[i-1][1]+(K[i][1]-K[i-1][1])*u}return K[K.length-1][1]};
const leg=(s,th,kn,w,out=0,ft=0)=>{const o=s>0?18:14;set(o,th,-s*out,w);set(o+1,th-kn,-s*out,w);set(o+2,th-kn+ft,-s*out,w);set(o+3,th-kn+ft,-s*out,w)};
// arms hang 45 degrees out in the rest pose. up: 0 hanging, 1.57 level, 3 overhead; fwd: swing; el: elbow bend forward
const armz=(s,up,fwd,el,w,twist=0)=>{const o=s>0?10:6,a=-s*(up-.80);set(o+1,fwd,a,w,twist*s);set(o+2,fwd+el,a,w,twist*s);set(o+3,fwd+el,a,w,twist*s)};
const env=(t,d,a=.12,b=.25)=>Math.min(1,t/a,Math.max(0,(d-t)/b));
let RY=0;// lift of the whole body
function overlay(p,A){const a=p.act;RY=0;let hold=0;const B=FB.S.ball;
 if(p.k===0&&(p.set||B.held===p)&&!a){const w=B.held===p?0:A.sw=lerp(A.sw||0,p.spd<2.4?1:.25,.12);if(w>.02){const q=w*(p.spd<2.4?1:.4);leg(1,.42,.85,q,.20,.4);leg(-1,.42,.85,q,.20,.4);turn(1,2,-.34*q);armz(1,.55,.35,.75,q*.9);armz(-1,.55,.35,.75,q*.9);PP[1]-=.075*q}}
 if(B.held===p&&!(a&&a.k==='dive')){if(p.throw){const t=a&&a.k==='throwin'?a.t/a.hit:0,s=a?kf(t,[[0,.1],[.5,.75],[1,-.55],[1.6,-1.1]]):.1;armz(1,2.75,0,0,1);armz(-1,2.75,0,0,1);turn(10,2,s);turn(6,2,s);if(a)turn(1,2,s*.35)}else{armz(1,.25,.45,1.05,1,-.5);armz(-1,.25,.45,1.05,1,-.5)}}
 if(!a)return;const t=a.t;
 if(a.k==='kick'){const s=a.left?-1:1,h=a.hit,w=env(t,a.dur,.07,.22),P_=.45+.55*a.pow,th=kf(t,[[0,-.1],[h*.62,-.62*P_],[h,.42],[h+.13,1.25*P_],[a.dur,.25]]),kn=kf(t,[[0,.4],[h*.62,1.45*P_],[h,.22],[h+.13,.12],[a.dur,.5]]);leg(s,th,kn,w,.10,kf(t,[[0,0],[h*.7,-.5],[h+.15,-.45],[a.dur,0]]));leg(-s,kf(t,[[0,.3],[h,.10],[a.dur,-.2]]),kf(t,[[0,.45],[h,.32],[a.dur,.25]]),w*.85,.06);turn(1,2,kf(t,[[0,0],[h*.6,.16*P_],[h,.02],[h+.15,-.25*P_],[a.dur,0]]));turn(1,1,s*kf(t,[[0,0],[h*.6,-.32*P_],[h+.13,.42*P_],[a.dur,0]]));armz(-s,1.35,kf(t,[[0,0],[h*.6,-.5],[h+.13,.8]]),.35,w*P_);armz(s,.7,kf(t,[[0,0],[h*.6,.5],[h+.13,-.7]]),.3,w*P_);PP[1]-=.03*w}
 else if(a.k==='throwin'){if(t>a.hit){const w=env(t,a.dur,.01,.3);armz(1,1.5,.9,.1,w);armz(-1,1.5,.9,.1,w);turn(1,2,-.35*w)}}
 else if(a.k==='roll'){const w=env(t,a.dur),s=kf(t,[[0,-.9],[a.hit,.6],[a.dur,1.3]]);armz(1,.35,s,.1,w);leg(-1,.9,1.1,w);leg(1,-.5,.7,w);turn(1,2,-.55*w);PP[1]-=.25*w}
 else if(a.k==='head'){const w=env(t,a.dur,.1,.2),j=Math.sin(clamp(t/a.dur,0,1)*3.1416);RY=j*(.12+a.y*.7);leg(1,.1-.5*j,.5+.7*j,w);leg(-1,.25,.4+.6*j,w);armz(1,1.2,.2,.8,w);armz(-1,1.2,.2,.8,w);turn(2,2,kf(t,[[0,0],[.12,.32],[.26,-.4],[.6,0]]))}
 else if(a.k==='trap'){const w=env(t,a.dur,.1,.15);leg(p.left?-1:1,.45,.35,w,.18,.3)}
 else if(a.k==='dive'){const s=a.side>=0?1:-1,q=clamp(t/a.hit,0,1),up=t>a.hit+.65?sst(a.hit+.65,a.dur,t):0,w=env(t,9,.06),flat=clamp(Math.abs(a.dz)/1.5,.35,1),lay=sst(0,1,q)*(1-up),hi=clamp(a.dy-.1,.1,1.5),ang=(hi>1.5?.9:1.42)*flat*lay;
  // the far leg drives, both arms reach together, then he lands on his side and gets up
  leg(s,.35,lerp(1.2,.35,q),w*(1-up*.6),.35);leg(-s,.1,lerp(.9,.15,q),w*(1-up*.6),.1);armz(1,lerp(1,2.85,q),.15,.1,w*(1-up));armz(-1,lerp(1,2.85,q),.15,.1,w*(1-up));turn(0,0,s*ang);const air=t<a.hit+.28?Math.sin(clamp(t/(a.hit+.28),0,1)*3.1416):0;PP[1]+=(-.895+.20)*(ang/1.42)*1.0-.35*(1-lay)*(1-up)*0+air*hi*.62*lay-.30*(up>0&&up<1?Math.sin(up*3.14):0)}
 else if(a.k==='slide'){const w=env(t,a.dur,.12,.35);leg(1,1.25,.05,w,.05,.2);leg(-1,.9,1.9,w,.35);turn(0,2,.75*w);turn(1,2,-.35*w);armz(1,1.1,-.8,.1,w);armz(-1,1.4,.2,.2,w);PP[1]-=.70*w}
 else if(a.k==='fall'){const w=t<1.5?sst(0,.38,t):1-sst(1.5,a.dur,t);turn(0,2,-1.35*w);PP[1]-=.72*w;armz(1,1.9,.3,.9,w);armz(-1,1.7,.5,.9,w);leg(1,.35,1.1,w*.8);leg(-1,-.1,.4,w*.8)}
 else if(a.k==='knees'){const w=env(t,a.dur,.2,.4);leg(1,-.12,1.45,w,.18,-.9);leg(-1,-.12,1.45,w,.18,-.9);PP[1]-=.44*w;turn(1,2,.25*w);armz(1,2.2,-.1,.15,w);armz(-1,2.2,-.1,.15,w)}
}
function pose(A,dt){// everything that moves on its own legs, or stands and does something
 const p=A.p,T=FB.S.T;let v=A.v=lerp(A.v,p.spd,1-Math.exp(-dt*9));let lo=0;
 if(A.clip&&v<.5){A.cp=(A.cp??A.ph)+dt/CL[A.clip].d*A.rate;samp(CL[A.clip],A.cp,Q1,PP)}
 else{// blend standing, walking, jogging and sprinting by speed; stride length sets the cadence, so the feet stay planted
  const rel=v>.35?Math.atan2(Math.sin(Math.atan2(p.vz,p.vx)-p.yaw),Math.cos(Math.atan2(p.vz,p.vx)-p.yaw)):0;let dir=A.rev?-1:1;if(Math.abs(rel)>2)dir=-1;else if(Math.abs(rel)<1.5)dir=1;A.rev=dir<0;let tw=dir>0?rel:rel-Math.sign(rel)*3.14159;A.lo+=(clamp(tw,-1.35,1.35)*sst(.3,1,v)-A.lo)*(1-Math.exp(-dt*8));lo=A.lo;
  const st=v<1.3?lerp(1.0,1.35,v/1.3):v<2.7?lerp(1.35,1.95,(v-1.3)/1.4):v<6.2?lerp(1.95,3.55,(v-2.7)/3.5):lerp(3.55,4.15,Math.min(1,(v-6.2)/2.6));A.ph+=dir*v*dt/(st*A.sc);
  const id=A.idle||'idle';if(v<1.3){samp(CL[id],T/CL[id].d+A.r,Q1,PP);const w=sst(.12,1.0,v);if(w>0){samp(CL.walk,A.ph,Q2,P2);blend(w)}}else if(v<2.7){samp(CL.walk,A.ph,Q1,PP);samp(CL.jog,A.ph,Q2,P2);blend((v-1.3)/1.4)}else{samp(CL.jog,A.ph,Q1,PP);samp(CL.sprint,A.ph,Q2,P2);blend(Math.min(1,(v-2.7)/3.3))}
  if(Math.abs(lo)>.02){turn(0,1,lo);turn(1,1,-lo*.35);turn(2,1,-lo*.35);turn(3,1,-lo*.3)}
  // lean into a change of speed
  const ax=(p.vx-A.px)/Math.max(dt,.004),az=(p.vz-A.pz)/Math.max(dt,.004);A.px=p.vx;A.pz=p.vz;const c=Math.cos(p.yaw),s=Math.sin(p.yaw);A.lx+=(clamp(ax*c+az*s,-6,6)*.028-A.lx)*(1-Math.exp(-dt*6));A.lz+=(clamp(-ax*s+az*c,-6,6)*.03-A.lz)*(1-Math.exp(-dt*6));turn(0,2,-A.lx);turn(0,0,-A.lz)}
 if(p.mood>0&&!p.act){const w=A.mw=lerp(A.mw||0,1,.1);if(v>2.4){armz(1,1.75,.1,.15,w*(p.mood>1?1:.75));armz(-1,1.75,.1,.15,w*(p.mood>1?1:.75))}else{const c=CL[['ch1','ch3','ch4','ch5'][p.k%4]];samp(c,T/c.d+A.r,Q2,P2);blend(w*.9)}}else{A.mw=0;if(p.mood<0){armz(1,.62,.25,-1.1,.8);armz(-1,.62,.25,-1.1,.8);turn(4,2,-.4)}}
 if(p.act||p.k===0)overlay(p,A);else{RY=0;if(FB.S.ball.held===p)overlay(p,A)}
 if(p.flag){armz(1,2.7,.1,0,1)}
 // static people hold themselves differently: arms folded, elbows on knees, hands on thighs
 if(A.arm){const sit=A.clip==='sit'||A.clip==='sit2';if(A.arm===1||A.arm===4){armz(1,.16,.42,1.18,1,.95);armz(-1,.16,.36,1.10,1,.95)}else if(A.arm===3){armz(1,.14,.62,.62,1);armz(-1,.14,.62,.62,1);turn(1,2,-.10)}else if(sit&&A.arm===2){turn(1,2,-.42);armz(1,.16,.85,.62,1,.4);armz(-1,.16,.80,.70,1,.4)}else if(sit&&A.arm===5)turn(1,2,.16);if(sit)turn(1,1,Math.sin(T*.07+A.r*9)*.12)}
 // in play and near the ball: knees bent, weight forward, ready to go; far from it, upright
 if(p.k>0&&p.k<99&&!p.act&&!A.clip){const o=FB.S.ball,D=Math.hypot(o.x-p.x,o.z-p.z),q=FB.S.phase==='play'&&p.t!==undefined?clamp(1.25-D/19,0,1)*clamp(1.5-v*.42,0,1):0;A.rd=(A.rd||0)+(q-(A.rd||0))*(1-Math.exp(-dt*3));if(A.rd>.03){const w=A.rd*.55;leg(1,.40,.72,w,.13,.30);leg(-1,.34,.78,w,.13,.36);turn(1,2,-.24*A.rd);armz(1,.42,.28,.85,w*.9);armz(-1,.42,.22,.90,w*.9);PP[1]-=.045*A.rd}
  // now and then a man calls for it, points, or checks his shoulder
  const c=(T*.13+A.r*7)%1;if(v<4&&FB.S.phase==='play'&&c<.07&&p.k%2){const w=Math.min(1,c/.015,(.07-c)/.015);armz(p.left?-1:1,1.25+A.r*.5,.6,.12,w)}}
 // eyes on the ball
 const b=FB.S.ball,hy=clamp(Math.atan2(Math.sin(Math.atan2(b.z-p.z,b.x-p.x)-p.yaw),Math.cos(Math.atan2(b.z-p.z,b.x-p.x)-p.yaw)),-1.15,1.15);const sc_=(T*.31+A.r*5)%1;A.hy+=((p.k<99&&p.k>0&&sc_<.12&&FB.S.own!==p?(A.r<.5?-1:1)*1.0:hy*.75)-A.hy)*(1-Math.exp(-dt*(sc_<.12?8:5)));if(!(p.act&&(p.act.k==='dive'||p.act.k==='fall'))){turn(4,1,A.hy*.45);turn(5,1,A.hy*.55);if(p.own||FB.S.own===p)turn(5,2,-.3)}}
function bones(A,x,y,zt,yaw,hide){// write this person's matrices: rest -> pose -> turned to face yaw, scaled
 const H=BODY[A.b].H,row=A.row*NB*12,cy=Math.cos(yaw)*A.sc,sy=Math.sin(yaw)*A.sc,sc=A.sc;
 for(let b=0;b<NB;b++){const o=b*4;let w=Q1[o],X=Q1[o+1],Y=Q1[o+2],Z=Q1[o+3];const L=1/Math.sqrt(w*w+X*X+Y*Y+Z*Z);w*=L;X*=L;Y*=L;Z*=L;const h=b*3,q=PAR[b];
  const r0=1-2*(Y*Y+Z*Z),r1=2*(X*Y-w*Z),r2=2*(X*Z+w*Y),r3=2*(X*Y+w*Z),r4=1-2*(X*X+Z*Z),r5=2*(Y*Z-w*X),r6=2*(X*Z-w*Y),r7=2*(Y*Z+w*X),r8=1-2*(X*X+Y*Y);
  if(q<0){HP[0]=PP[0]+H[0];HP[1]=PP[1]+H[1]+RY;HP[2]=PP[2]+H[2]}else{const e=q*3,k=q*9,dx=H[h]-H[e],dy=H[h+1]-H[e+1],dz=H[h+2]-H[e+2];HP[h]=HP[e]+RM[k]*dx+RM[k+1]*dy+RM[k+2]*dz;HP[h+1]=HP[e+1]+RM[k+3]*dx+RM[k+4]*dy+RM[k+5]*dz;HP[h+2]=HP[e+2]+RM[k+6]*dx+RM[k+7]*dy+RM[k+8]*dz}
  const k=b*9;RM[k]=r0;RM[k+1]=r1;RM[k+2]=r2;RM[k+3]=r3;RM[k+4]=r4;RM[k+5]=r5;RM[k+6]=r6;RM[k+7]=r7;RM[k+8]=r8;
  const tx=HP[h]-r0*H[h]-r1*H[h+1]-r2*H[h+2],ty=HP[h+1]-r3*H[h]-r4*H[h+1]-r5*H[h+2],tz=HP[h+2]-r6*H[h]-r7*H[h+1]-r8*H[h+2],m=row+b*12;
  BT[m]=cy*r0+sy*r6;BT[m+1]=cy*r1+sy*r7;BT[m+2]=cy*r2+sy*r8;BT[m+3]=cy*tx+sy*tz;BT[m+4]=sc*r3;BT[m+5]=sc*r4;BT[m+6]=sc*r5;BT[m+7]=sc*ty;BT[m+8]=-sy*r0+cy*r6;BT[m+9]=-sy*r1+cy*r7;BT[m+10]=-sy*r2+cy*r8;BT[m+11]=-sy*tx+cy*tz}}
const RM=new Float32Array(NB*9);
/* ---- the cast ---- */
const hx=s=>{const n=parseInt(s.slice(1),16);return[n>>16,n>>8&255,n&255]};
function cast(p,o){const A={p,b:0,kit:0,num:0,tone:0,bh:rnd(),head:0,sc:1,v:0,ph:rnd(),r:rnd(),lo:0,px:0,pz:0,lx:0,lz:0,hy:0,rate:.85+rnd()*.3,row:actors.length,top:[40,44,52],bot:[30,32,38],fair:rnd()<.25?1:0,clip:null,...o};actors.push(A);return A}
const TONE=[3,0,3,1,2,2,0,3,0,4,2, 0,1,0,2,2,1,0,1,3,4,0];FB.S.P.forEach((p,i)=>cast(p,{b:TONE[i]>=2&&rnd()<.45||i===20?1:0,head:0,kit:p.k?p.t:2+p.t,num:p.num,tone:TONE[i],sc:p.k?.965+rnd()*.055:1.035,idle:p.k%5===2?'wait':'idle'}));actors.forEach(A=>A.head=A.b);
FB.S.refs.forEach((p,i)=>cast(p,{b:0,head:0,kit:4,tone:i===1?2:0,sc:.98}));
// static people round the touchline: {x,z,yaw,clip}
const st=(x,z,yaw,clip,o,lift=0)=>{const p={x,z,yaw,vx:0,vz:0,spd:0,k:99,act:null,lift};return cast(p,{b:2,head:2,clip,kit:7,top:hx('#1a2030'),bot:hx('#15171c'),tone:[0,0,1,1,2,3,4][rnd()*7|0],sc:.95+rnd()*.07,...o})};
MX.st=st;MX.actors=actors;MX.CAP=CAP;
// contact shade under each person; four soft shadows at night, one per bank of lights
const SHD=(()=>{const g=new THREE.InstancedBufferGeometry(),q=new THREE.PlaneGeometry(6,6).rotateX(-Math.PI/2);g.index=q.index;g.setAttribute('position',q.attributes.position);g.setAttribute('normal',q.attributes.normal);g.setAttribute('iS',new THREE.InstancedBufferAttribute(new Float32Array((CAP+2)*4),4).setUsage(THREE.DynamicDrawUsage));g.instanceCount=0;const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uFlood},vertexShader:'attribute vec4 iS;varying vec2 q;varying float h;void main(){q=position.xz;h=iS.w;gl_Position=projectionMatrix*viewMatrix*vec4(position+iS.xyz,1.);}',fragmentShader:`varying vec2 q;varying float h;uniform float uFlood;float cap(vec2 d){float t=clamp(dot(q,d)/2.1,0.,1.);float l=length(q-d*t*2.1);return (1.-smoothstep(.02,.26+t*.22,l))*(1.-t*.55);}void main(){float r=length(q);float a=((1.-smoothstep(.0,.60,r))*.30+(1.-smoothstep(.0,.26,r))*.30)*h;float n=min(1.,uFlood*1.4);a=max(a,n*.26*h*max(max(cap(vec2(.75,.66)),cap(vec2(-.75,.66))),max(cap(vec2(.75,-.66)),cap(vec2(-.75,-.66)))));if(a<.01)discard;gl_FragColor=vec4(0.,0.,0.,a);}`});m.polygonOffset=true;m.polygonOffsetFactor=-2;m.polygonOffsetUnits=-2;const me=new THREE.Mesh(g,m);me.frustumCulled=false;me.renderOrder=1;BOWL.add(me);return{g,m:me,a:g.attributes.iS.array,n:0}})();
/* the ball: white, red and pink flashes */
const bM=(()=>{const[c,g]=canv(512,256);g.fillStyle='#f6f6f4';g.fillRect(0,0,512,256);for(let r=0;r<3;r++)for(let i=0;i<5;i++){const x=i*102+(r%2)*51+20,y=44+r*84;g.save();g.translate(x,y);g.rotate(.5+i*.9+r);g.fillStyle=(i+r)%3?'#d3203a':'#ef6f8d';g.beginPath();g.moveTo(-26,-9);g.quadraticCurveTo(4,-15,26,2);g.quadraticCurveTo(0,-3,-22,9);g.fill();g.restore()}g.strokeStyle='rgba(70,70,80,.35)';g.lineWidth=1.5;for(let i=0;i<9;i++){g.beginPath();g.arc(i*60,64+(i%2)*120,44,0,7);g.stroke()}const m=M(0xffffff,.42);m.map=tex(c);patch(m,'','',FLOOD,{'emissivemap_fragment':'totalEmissiveRadiance+=flood(diffuseColor.rgb,vec3(0.,.8,0.));'});m.onBeforeCompile=(f=>s=>{f(s);s.uniforms.uFlood=uFlood})(m.onBeforeCompile);const G=new THREE.SphereGeometry(.11,20,14),a=new THREE.Mesh(G,m),b=new THREE.Mesh(G,m);a.castShadow=b.castShadow=true;b.visible=false;BOWL.add(a,b);return[a,b]})();
scene.remove(ballM);
/* fans within about 25 m are bodies, not pictures. They share a few dozen moving skeletons, each fan with a place, a turn, a size and clothes of their own */
const FAN=(()=>{const NM=[260,900],sets=[];for(let b=0;b<4;b++)for(let l=0;l<2;l++){const src=BODY[b].l[l+1].g,g=new THREE.InstancedBufferGeometry(),n=NM[l];g.index=src.index;for(const k of['position','normal','uv','aPt','aB','aW'])g.setAttribute(k,src.attributes[k]);const at=(k,A,s,nm)=>g.setAttribute(k,new THREE.InstancedBufferAttribute(A,s,nm).setUsage(THREE.DynamicDrawUsage));at('iA',new Float32Array(n*4),4);at('iK',new Float32Array(n*4),4);at('iR',new Float32Array(n*2),2);at('iT',new Uint8Array(n*4),4,true);at('iU',new Uint8Array(n*4),4,true);g.instanceCount=0;const m=new THREE.Mesh(g,amF);m.receiveShadow=true;m.frustumCulled=false;m.visible=false;m.userData.day=1;BOWL.add(m);sets.push({g,m,n:0,cap:n,sd:new Float32Array(n),tm:new Uint8Array(n)})}
 const V=[['sit',0],['sit2',.3],['sit',.6],['sit2',.8],['sit',.35],['idle',.1],['idle',.5],['talk',.2],['clap',0],['clap',.45],['ch1',0],['ch4',.4],['ch5',.7],['photo',0]],A={p:{},b:0,row:0,sc:1};let ph=0,k0=0;
 const row=(b,v,T)=>{const[c,o]=V[v],C=CL[c];samp(C,T/C.d*(1+.07*((b*5+v*3)%4-1.5))+o+b*.23,Q1,PP);RY=0;if(v===5||v===7&&b<2){armz(1,.16,.42,1.18,1,.95);armz(-1,.16,.36,1.10,1,.95)}else if(v===6){armz(1,.10,-.05,.18,.9);armz(-1,.12,.02,.22,.9)}if(v<8){const q=Math.sin(T*.31+b*2+v)*.35;turn(4,1,q*.5);turn(5,1,q*.5)}A.b=b;A.row=CAP+b*FV+v;bones(A,0,0,0,0)};
 const pick=(sd,e)=>{const u=sd*97%1;if(e>.86&&sd<e)return 10+(u*3|0);const up=e>.42&&sd<sst(.42,.95,e);if(up)return u<e*.7?8+(u*17%1*2|0):5+(u*3|0);return u<.045?13:u<.10?5+(sd*31%1*3|0):sd*5%5|0};
 const H=new Uint32Array(128);return{sets,pick,V,
  build(c,skip,lim0){const SA=MX.seatA,SC=MX.seatC,SS=MX.seatS,N=MX.nCrowd,R2=26*26,k=128/R2;H.fill(0);for(let i=0,o=0;i<N;i++,o+=4){const x=SA[o]-c.x,z=SA[o+2]-c.z,q=x*x+z*z;if(q>=R2)continue;const y=SA[o+1]+1-c.y,d=q+y*y;if(d<R2)H[d*k|0]++}
   let s=0,r1=0,r2=0;for(let j=0;j<128;j++){s+=H[j];if(s<skip+230)r1=j+1;if(s<skip+230+820)r2=j+1}r1/=k;r2/=k;for(const q of sets)q.n=0;const l0=lim0*lim0;
   for(let i=0,o=0;i<N;i++,o+=4){const x=SA[o]-c.x,z=SA[o+2]-c.z,q=x*x+z*z;if(q>=r2)continue;const y=SA[o+1]+1-c.y,d=q+y*y;if(d>=r2||d<=l0)continue;const sd=SS[o+2]/255,t=SS[o+1],f=SS[o]>6,club=t<2&&SC[o+2]>SC[o]*1.35&&SC[o+2]>90,rep=club&&!f,b=rep?(sd<.3?1:0):f?3:2,S=sets[b*2+(d<r1?0:1)];if(S.n>=S.cap)continue;const n=S.n++,g=S.g.attributes,j=n*4,a=g.iA.array,K=g.iK.array,T=g.iT.array,U_=g.iU.array;a[j]=SA[o];a[j+1]=SA[o+1];a[j+2]=SA[o+2];S.sd[n]=(sd*.61+i*.618034)%1;S.tm[n]=t|(SS[o+3]?4:0);a[j+3]=CAP+b*FV+this.want(S,n);K[j]=rep?5+t:b===3?8:7;K[j+1]=0;K[j+2]=[0,0,0,1,1,2,3,4][sd*7.99|0];K[j+3]=sd;T[j]=SC[o];T[j+1]=SC[o+1];T[j+2]=SC[o+2];T[j+3]=b;const w=i%5;U_[j]=[34,24,58,70,30][w];U_[j+1]=[42,25,70,66,32][w];U_[j+2]=[60,29,96,58,38][w];U_[j+3]=sd<.3?255:0;g.iR.array[n*2]=SA[o+3];g.iR.array[n*2+1]=.95+((i*.754877)%1)*.11}
   for(const q of sets){q.g.instanceCount=q.n;q.m.visible=q.n>0;for(const n of['iA','iK','iR','iT','iU']){const a=q.g.attributes[n];a.clearUpdateRanges();a.addUpdateRange(0,q.n*a.itemSize);a.needsUpdate=true}}return Math.sqrt(r2)},
  want(S,n){const t=S.tm[n]&3,c=uCrw.value;let e=t===0?c.x:t===1?c.y:Math.max(c.x,c.y)*.6;if(S.tm[n]&4)e=Math.max(e,.7);return pick(S.sd[n],e)},
  step(T){// a quarter of the shared skeletons each frame, and a twentieth of the fans decide what to do
   for(let i=ph;i<FR;i+=4)row(i/FV|0,i%FV,T);ph=(ph+1)%4;k0=(k0+1)%20;for(let q=0;q<8;q++){const S=sets[q],b=q>>1;if(!S.n)continue;const a=S.g.attributes.iA;let ch=false;for(let n=k0;n<S.n;n+=20){const w=CAP+b*FV+this.want(S,n);if(a.array[n*4+3]!==w){a.array[n*4+3]=w;ch=true}}if(ch){a.clearUpdateRanges();a.addUpdateRange(0,S.n*4);a.needsUpdate=true}}}}})();MX.FAN=FAN;
const qR=new THREE.Quaternion(),aR=new V3();let spare=null,acc=0,rowDt=0;
MX.draw=dt=>{const c=cam.position,S=FB.S,B=S.ball;for(const L of LV)L.n=0;let ns=0;const sa=SHD.a;
 for(const A of actors){const p=A.p;let x=p.x,z=p.z,y=PY+(p.lift||0)+(p.bob||0);if(p.act&&p.act.k==='dive'){const a=p.act,q=sst(0,1,clamp(a.t/a.hit,0,1));z=a.sz+a.hz*q}const wz=5-z,d2=(x-c.x)**2+(wz-c.z)**2+(y+1-c.y)**2;if(A.off||A.hid||d2>4&&!camSees(x,y+1,wz,p.lift?2:4)){A.v=p.spd;continue}
  A.wait=(A.wait||0)+dt;if(p.k!==99||d2<900||(A.row+MX.fr)%3===0||!A.done){pose(A,Math.min(.1,A.wait));bones(A,x,y,wz,p.yaw);A.wait=0;A.done=1}
  const d=Math.sqrt(d2),l=d<(p.k===99?11:24)?0:d<105?1:2,L=BODY[A.b].l[l],k=L.n++,g=L.g.attributes,ia=g.iA.array,ik=g.iK.array,it=g.iT.array,iu=g.iU.array;ia[k*4]=x;ia[k*4+1]=y;ia[k*4+2]=wz;ia[k*4+3]=A.row;ik[k*4]=A.b===3?8:A.kit;ik[k*4+1]=A.num;ik[k*4+2]=A.tone;ik[k*4+3]=A.bh;it[k*4]=A.top[0];it[k*4+1]=A.top[1];it[k*4+2]=A.top[2];it[k*4+3]=A.head;iu[k*4]=A.bot[0];iu[k*4+1]=A.bot[1];iu[k*4+2]=A.bot[2];iu[k*4+3]=A.fair*255;
  if(!p.lift&&ns<CAP){sa[ns*4]=x;sa[ns*4+1]=PY+.012;sa[ns*4+2]=wz;sa[ns*4+3]=1;ns++}}
 for(const L of LV){L.g.instanceCount=L.n;L.m.visible=L.n>0;if(L.n)for(const k of['iA','iK','iT','iU']){const a=L.g.attributes[k];a.clearUpdateRanges();a.addUpdateRange(0,L.n*4);a.needsUpdate=true}}tBn.needsUpdate=true;
 // ball: drawn a touch larger far away, as a lens would bloom it
 const b=bM[0],bx=B.x,bz=5-B.z,bd=Math.hypot(bx-c.x,bz-c.z,PY-c.y);b.position.set(bx,PY+B.y,bz);b.scale.setScalar(clamp(Math.sqrt(bd/70),1,1.18));const vx=B.vx,vz=B.vz,sp=Math.hypot(vx,vz);if(sp>.05){aR.set(-vz,0,-vx).normalize().negate();qR.setFromAxisAngle(aR,-sp*dt/.11*(B.y>.2?.45:1));b.quaternion.premultiply(qR)}
 sa[ns*4]=bx;sa[ns*4+1]=PY+.013;sa[ns*4+2]=bz;sa[ns*4+3]=clamp(.75-B.y*.5,0,.75);ns++;SHD.g.instanceCount=ns;SHD.g.attributes.iS.needsUpdate=true;
 const s=S.spare;bM[1].visible=!!s&&S.T-s.t<7;if(bM[1].visible){const t=S.T-s.t,f=Math.max(0,1-t*.6);bM[1].position.set(clamp(s.x+s.vx*t*.6*f,-56.8,56.8),PY+.11,5-clamp(s.z+s.vz*t*.6*f,-38.2,38.2))}
 uNet.value.set(S.net.x,PY+S.net.y,5-S.net.z,S.net.s);uNetT.value=S.net.t};
MX.fr=0;MX.ready=true;ACT_.g=[...bM]}
/* ---- running it: only while someone can see it ---- */
function bowlSeen(){const p=cam.position,x=p.x,n=-p.z+0,r=Math.hypot(x,n-6);if(r<138&&p.y<71)return p.y>PIT-1;if(p.y<71)return false;const e=Math.max(0,Math.abs(x)-66,Math.abs(n+4)-46);return p.y-72>e*.10&&r<520}
let mStart=false,mLast=-1;window.MCOST=dt=>matchStep(dt,0);const a_off=o=>{if(typeof ACT_!=='undefined'&&ACT_.g)for(const g of ACT_.g)g.visible=!o};
function matchStep(dt,T){const day=match&&MX.ready,see=day&&bowlSeen();MATCH.on=day;MATCH.seen=see;MX.fr=(MX.fr||0)+1;BOWL.visible=see||bowlSeen();if(BOWL.userData.old)BOWL.userData.old.visible=!BOWL.visible;if(MX.ready)for(const o of BOWL.children)if(o.userData.day)o.visible=!!day;
 const N=U.uNight.value;uFlood.value=match?lerp(.15,.42,N):N*.02;uBrd.value=match?lerp(1.25,.60,N):.0;if(BOWL.visible)STG.seats?.(cam.position);const S=FB.S;STG.rib?.(!!day);if(!day)STG.scr?.(0);a_off(!day);if(!day){const s_=bowlSeen();STG.layer?.(s_&&cam.position.y<66);STG.off?.(true,dt);if(s_&&MX.ready){MX.draw(dt)}return}
 STG.off?.(false,dt);
 if(!mStart){if(!see)return;mStart=true;FB.restart()}
 // the clock runs whether or not anyone looks
 STG.layer?.(see&&cam.position.y<66);if(STG.lamp){STG.lamp.color.setScalar(lerp(5,9,N)/renderer.toneMappingExposure);STG.gl.value=lerp(.35,1.0,N)/renderer.toneMappingExposure}
 if(!see){if(S.phase==='play'&&S.clk<2690+(S.half-1)*2700){S.clk+=dt;S.T+=dt}MATCH.minute=Math.floor(S.clk/60);MATCH.second=Math.floor(S.clk%60);MATCH.intensity=.2;return}
 const n=dt>.034?2:1;for(let i=0;i<n;i++)FB.step(dt/n);if(S.phase==='ht'&&S.T-S.brk>150)FB.second();if(S.phase==='ft'&&S.T-S.brk>180)FB.restart();
 MX.mood&&MX.mood(dt);STG.fans?.();STG.warmup?.(dt);const B=S.ball;for(const t of[0,1]){const A=STG['mgr'+t];if(A){const q=A.patrol,w=q[0]+Math.sin(S.T*.05+t*2)*q[2]+Math.sin(S.T*.13+t)*1.2,p=A.p,vx=clamp((w-p.x)*1.5,-1.1,1.1),go=Math.abs(w-p.x)>.6||p.spd>.3&&Math.abs(w-p.x)>.12;p.vx=go?vx:0;p.spd=Math.abs(p.vx);p.x+=p.vx*dt;const y=p.spd>.3?(p.vx>0?0:Math.PI):Math.atan2(B.z-p.z,B.x-p.x);p.yaw+=Math.atan2(Math.sin(y-p.yaw),Math.cos(y-p.yaw))*Math.min(1,dt*4);A.clip=p.spd>.3?null:S.intensity>.5?'talk':'wait'}}MX.draw(dt);STG.screen?.(dt);const m=MATCH;m.minute=Math.floor(S.clk/60);m.second=Math.floor(S.clk%60);m.score[0]=S.score[0];m.score[1]=S.score[1];m.ball.x=B.x;m.ball.n=B.z-5;m.ball.y=PY+B.y;m.ball.speed=Math.hypot(B.vx,B.vy,B.vz);m.intensity=S.intensity;m.phase=S.phase;m.lastEvent=S.ev}
{const f=movePeople;movePeople=(dt,T)=>{f(dt,T);matchStep(dt,T)}}
window.MATCH=MATCH;window.SEATS=SEATS;window.MSIM=FB;
