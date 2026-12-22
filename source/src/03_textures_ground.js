/* ---------- textures & ground ---------- */
const canv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
function tex(c,srgb=true,rep){const t=new THREE.CanvasTexture(c);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping}return t}
await tick('Painting streets and paving…');
// albedo tints; and a class mask: R asphalt, G grass, B dark setts (none = paving)
const COL={base:'#8d897c',resi:'#7a7d5c',comm:'#8a8780',grass:'#66783f',bed:'#5d6a35',wood:'#4c5c30',water:'#40545a',pitch:'#58863c',play:'#9d7355',ped:'#a59f95',rail:'#776d60',park:'#5a5a59'};
const CLS={base:'#300',resi:'#0b0',comm:'#500',grass:'#0f0',bed:'#0f0',wood:'#0f0',water:'#000',pitch:'#0f0',play:'#700',ped:'#000',rail:'#800',park:'#f00'};
function paintGround(x0,n0,x1,n1,s,cls=false){
 const W=Math.round((x1-x0)*s),H=Math.round((n1-n0)*s),[c,g]=canv(W,H),X=x=>(x-x0)*s,Y=n=>(n1-n)*s,CO=cls?CLS:COL,k=(a,b)=>cls?b:a;
 g.fillStyle=CO.base;g.fillRect(0,0,W,H);g.fillStyle=CO.comm;g.fillRect(X(-335),Y(700),765*s,960*s);
 const path=(a,cl)=>{for(let i=0;i<a.length;i+=2)g[i?'lineTo':'moveTo'](X(a[i]),Y(a[i+1]));cl&&g.closePath()};
 const ord={resi:0,comm:1,rail:2,grass:3,wood:4,park:4,pitch:5,play:5,ped:6,bed:7,water:8};
 for(const a of[...D.areas].sort((p,q)=>(ord[p.c]-ord[q.c])||q.A-p.A)){g.fillStyle=CO[a.c];g.beginPath();path(a.p,1);a.h.forEach(h=>path(h,1));g.fill('evenodd');if(a.c==='pitch'&&!cls){g.strokeStyle='#dfe8d6';g.lineWidth=.15*s;g.stroke()}}
 g.lineCap=g.lineJoin='round';const road=['primary','secondary','tertiary','unclassified','residential','service','primary_link','tertiary_link'];
 const st=(l,w,col)=>{g.strokeStyle=col;g.lineWidth=w*s;g.beginPath();path(l.p);g.stroke()};
 for(const c of D.chains){g.strokeStyle=CO.rail;g.lineWidth=5.4*s;g.beginPath();for(let i=0;i<c.length;i+=3)g[i?'lineTo':'moveTo'](X(c[i]),Y(c[i+1]));g.stroke()}
 for(const l of D.lines)if(l.c==='water')st(l,l.w,CO.water);
 const rd=D.lines.filter(l=>road.includes(l.c)&&l.c!=='service');
 for(const l of rd)st(l,l.w+4.6,k('#a19c92','#000'));for(const l of rd)st(l,l.w+.35,k('#c0bcb2','#000'));
 for(const l of D.lines)if(['footway','path','cycleway','pedestrian'].includes(l.c)&&!/Olympic/.test(l.nm))st(l,l.w,l.c==='cycleway'?k('#7d6a62','#c00'):k('#a29c92','#000'));
 for(const l of D.lines)if(l.c==='service')st(l,l.w,k('#626160','#f00'));for(const l of rd)st(l,l.w,k('#545557','#f00'));
 if(!cls){g.save();g.lineCap='butt';g.lineJoin='round';const off=(l,o)=>{g.beginPath();for(let i=0;i<l.p.length;i+=2){const a=Math.max(0,i-2),b=Math.min(l.p.length-2,i+2),dx=l.p[b]-l.p[a],dn=l.p[b+1]-l.p[a+1],L=Math.hypot(dx,dn)||1;g[i?'lineTo':'moveTo'](X(l.p[i]-dn/L*o),Y(l.p[i+1]+dx/L*o))}};
  for(const l of rd){const h=Math.min(2.5,l.w*.25);for(const o of l.o?[-.78,.78]:[h-.78,h+.78,-h-.78,-h+.78]){g.strokeStyle='rgba(28,28,31,.17)';g.lineWidth=.62*s;off(l,o);g.stroke();g.strokeStyle='rgba(28,28,31,.12)';g.lineWidth=.34*s;g.stroke()}for(const o of l.o?[0]:[h,-h]){g.strokeStyle='rgba(20,18,16,.16)';g.lineWidth=.3*s;off(l,o);g.stroke()}g.strokeStyle='rgba(150,142,128,.22)';g.lineWidth=.35*s;for(const e of[-1,1]){off(l,e*(l.w/2-.22));g.stroke()}
   for(let i=2;i<l.p.length;i+=2){const ax=l.p[i-2],an=l.p[i-1],dx=l.p[i]-ax,dn=l.p[i+1]-an,L=Math.hypot(dx,dn);if(L<3)continue;const a=Math.atan2(-dn,dx);for(let t=rnd()*14;t<L;t+=6+rnd()*16){const o=(rnd()-.5)*(l.w-1.4),q=rnd(),cx=X(ax+dx*t/L-dn/L*o),cy=Y(an+dn*t/L+dx/L*o);g.save();g.translate(cx,cy);g.rotate(a);
     if(q<.42){const w=(1+rnd()*rnd()*9)*s,d=(.5+rnd()*1.1)*s;g.fillStyle=rnd()<.7?'rgba(34,34,37,.42)':'rgba(120,118,114,.28)';g.fillRect(-w/2,-d/2,w,d);g.strokeStyle='rgba(15,15,16,.55)';g.lineWidth=Math.max(1,.05*s);g.strokeRect(-w/2,-d/2,w,d)}
     else if(q<.72){g.strokeStyle='rgba(18,18,19,.5)';g.lineWidth=Math.max(.8,.035*s);g.beginPath();let x=0,y=0;g.moveTo(0,0);for(let k=0;k<9;k++){x+=(.25+rnd()*.5)*s;y+=(rnd()-.5)*.5*s;g.lineTo(x,y)}g.stroke()}
     else if(q<.86){g.fillStyle='rgba(12,11,10,.30)';for(let k=0;k<4;k++){g.beginPath();g.ellipse((rnd()-.5)*1.4*s,(rnd()-.5)*.6*s,(.08+rnd()*.22)*s,(.06+rnd()*.14)*s,0,0,7);g.fill()}}g.restore();
     if(s>4&&rnd()<.3){const e=rnd()<.5?1:-1,k=e*(l.w/2-.28);g.save();g.translate(X(ax+dx*t/L-dn/L*k),Y(an+dn*t/L+dx/L*k));g.rotate(a);g.fillStyle='#232425';g.fillRect(-.24*s,-.16*s,.48*s,.32*s);g.fillStyle='#6c6a66';for(let z=-2;z<3;z++)g.fillRect(z*.09*s-.02*s,-.13*s,.035*s,.26*s);g.restore()}}}}g.restore()}
 if(s>4&&!cls){g.lineCap='butt';for(const l of D.lines){if(!['primary','secondary','tertiary','unclassified'].includes(l.c))continue;
   for(const sd of[])for(const q of[.3,.5]){g.strokeStyle='#bb9c3a';g.lineWidth=.08*s;g.beginPath();for(let i=0;i<l.p.length;i+=2){const a=Math.max(0,i-2),b=Math.min(l.p.length-2,i+2),dx=l.p[b]-l.p[a],dn=l.p[b+1]-l.p[a+1],L=Math.hypot(dx,dn)||1,o=(l.w/2-q)*sd;g[i?'lineTo':'moveTo'](X(l.p[i]-dn/L*o),Y(l.p[i+1]+dx/L*o))}g.stroke()}}}
 {const ar=(k,c,m)=>{for(const o of PLK(k)){if(o.k==='play'&&areaOf(o)>2500)continue;g.fillStyle=cls?m:c;g.beginPath();path(o.p,1);g.fill()}};ar('dog','#8a7a5c','#300');ar('bed','#4a4030','#010');ar('site','#7d6a54','#600');ar('cars','#57575a','#f00');ar('scrub','#4f5a34','#0f0');ar('muga','#2f6a4d','#f00');ar('padel','#8f8a80','#000');ar('gym','#7f4a3a','#f00');ar('seats','#9a9388','#000');
  // wet earth and reeds round the water
  for(const o of PONDS){if(o.basin)continue;g.fillStyle=g.strokeStyle=k('#4a4a33','#0a0');g.lineWidth=2.2*s;g.beginPath();path(o.p,1);g.fill();g.stroke()}g.lineCap='butt'}
 const band=(w0,w1,a,b,col)=>{g.fillStyle=col;g.beginPath();const N=80;for(let i=0;i<=N;i++){const n=lerp(a,b,i/N);g[i?'lineTo':'moveTo'](X(owX(n)+w0),Y(n))}for(let i=N;i>=0;i--){const n=lerp(a,b,i/N);g.lineTo(X(owX(n)+w1),Y(n))}g.fill()};
 // Olympic Way: pale margins, dark setts, pale granite cross bands (from the 2024 photographs)
 band(-19,19,268,722,k('#a39c91','#000'));band(-15,14,716,766,k('#989186','#00f'));band(-10.4,10.4,300,722,k('#6f6a65','#00f'));
 for(let n=300;n<722;n+=13.5)band(-10.4,10.4,n,n+.9,k('#c6c0b5','#000'));band(-10.9,-10,300,722,k('#c6c0b5','#000'));band(10,10.9,300,722,k('#c6c0b5','#000'));
 band(-60,48,281,296,k('#63615f','#00f'));band(-60,48,280.2,281,k('#cfc9be','#000'));band(-60,48,296,296.8,k('#cfc9be','#000'));
 // Arena Square: dark setts with a pale diagonal strip
 g.fillStyle=k('#6d6966','#00f');g.beginPath();path([-160,268,-62,266,-62,205,-98,176,-128,199,-160,240],1);g.fill();g.strokeStyle=k('#c6c0b5','#000');g.lineWidth=1*s;g.beginPath();path([-152,262,-100,190]);g.stroke();g.beginPath();path([-66,262,-150,262]);g.stroke();
 if(!cls){const rg=g.createRadialGradient(0,0,0,0,0,1);rg.addColorStop(0,'rgba(20,18,12,.13)');rg.addColorStop(1,'rgba(20,18,12,0)');for(let i=0;i<3400;i++){const r=(.6+rnd()*8)*s;g.save();g.translate(rnd()*W,rnd()*H);g.scale(r,r);g.fillStyle=rg;g.fillRect(-1,-1,2,2);g.restore()}
  g.fillStyle='rgba(30,28,26,.35)';for(let i=0;i<900;i++){const n=300+rnd()*420;g.beginPath();g.arc(X(owX(n)+(rnd()-.5)*30),Y(n),.03*s+rnd()*.03*s,0,7);g.fill()}}
 return[tex(c,!cls),c]}
const maxT=renderer.capabilities.maxTextureSize,CR=[-330,140,240,860],gs=Math.min(mobile?3.2:8,maxT/1000,maxT/720),X1=TR.x0+GW,NB=TR.n0-GH;
const[tBig,cBig]=paintGround(TR.x0,NB,X1,TR.n0,mobile?1.3:2.4),[tCore,cCore]=paintGround(CR[0],CR[1],CR[2],CR[3],gs),[tCls,cCls]=paintGround(TR.x0,NB,X1,TR.n0,mobile?1.3:2.6,true),[tCls2,cCls2]=paintGround(CR[0],CR[1],CR[2],CR[3],mobile?2:4,true);
// city height map (absolute height) + facade colour map, 1 m
{const W=GW,H=GH,[h,g]=canv(W,H),[c,q]=canv(W,H),X=x=>x-TR.x0,Y=n=>TR.n0-n,hs=y=>`rgb(${clamp(Math.round((y+10)/HMAX*255),0,255)},0,0)`;
 for(let j=0;j<TR.nz;j++)for(let i=0;i<TR.nx;i++){g.fillStyle=hs(th[j*TR.nx+i]/100-.6);g.fillRect(i*4-2,j*4-2,4,4)}q.fillStyle='#8a867c';q.fillRect(0,0,W,H);
 const poly=(ctx,p,f)=>{ctx.fillStyle=f;ctx.beginPath();for(let i=0;i<p.length;i+=2)ctx[i?'lineTo':'moveTo'](X(p[i]),Y(p[i+1]));ctx.fill()};
 for(const t of[0]){for(let i=0;i<D.T.length;i+=3){const x=D.T[i],n=D.T[i+1],z=D.T[i+2];g.fillStyle=hs(hT(x,n)+z*.72);g.beginPath();g.arc(X(x),Y(n),z*.27,0,7);g.fill();q.fillStyle='#4d5a30';q.beginPath();q.arc(X(x),Y(n),z*.3,0,7);q.fill()}}
 for(const b of[...D.B].sort((a,b)=>a.t-b.t)){if(b.k==='canopy')continue;poly(g,b.p,hs(b.t+(b.rf?1.5:0)));const s=styleOf(b);poly(q,b.p,s.pal?s.pal[0]:s.t===1?s.c2:s.c)}
 const ci=(ctx,x,n,r,f)=>{ctx.fillStyle=f;ctx.beginPath();ctx.arc(X(x),Y(n),r,0,7);ctx.fill()};ci(g,0,10,146,hs(47));ci(q,0,10,150,'#aeb4b6');ci(g,0,-3,126,hs(66));g.fillStyle=hs(15);g.fillRect(X(-66),Y(42),132,94);
 for(const[ctx,t]of[[h,'uH'],[c,'uHC']]){const T=new THREE.CanvasTexture(ctx);T.colorSpace=THREE.NoColorSpace;T.generateMipmaps=false;T.minFilter=T.magFilter=THREE.LinearFilter;U[t].value=T}}
// lamp light map + lamp list
const lamps=[];{const RQ=D.lines.filter(l=>/^(primary|secondary|tertiary|unclassified|residential)/.test(l.c)),inRoad=(x,n)=>RQ.some(l=>{for(let i=2;i<l.p.length;i+=2){const ax=l.p[i-2],an=l.p[i-1],dx=l.p[i]-ax,dn=l.p[i+1]-an,u=clamp(((x-ax)*dx+(n-an)*dn)/(dx*dx+dn*dn||1),0,1);if(Math.hypot(x-ax-dx*u,n-an-dn*u)<l.w/2+.5)return true}return false});const LMs=.65,x0=TR.x0,W=GW,H=GH,[c,g]=canv(W*LMs,H*LMs);g.fillStyle='#000';g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation='lighter';
 const spot=(x,n,r,col)=>{const X=(x-x0)*LMs,Y=(TR.n0-n)*LMs,G=g.createRadialGradient(X,Y,0,X,Y,r*LMs);G.addColorStop(0,col);G.addColorStop(.35,col.replace(/[\d.]+\)$/,m=>parseFloat(m)*.42+')'));G.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=G;g.fillRect(X-r*LMs,Y-r*LMs,2*r*LMs,2*r*LMs)};
 for(const l of D.lines){const main=['primary','secondary','tertiary','unclassified','residential'].includes(l.c);if(!main&&!(l.c==='footway'||l.c==='pedestrian'))continue;let acc=main?8:14,sd=1;
  for(let i=2;i<l.p.length;i+=2){const ax=l.p[i-2],an=l.p[i-1],dx=l.p[i]-ax,dn=l.p[i+1]-an,L=Math.hypot(dx,dn);if(!L)continue;while(acc<L){const t=acc/L,o=(main?l.w/2+1.2:1.6)*sd,x=ax+dx*t-dn/L*o,n=an+dn*t+dx/L*o;
    if((Math.abs(x-owX(n))>22||n<270||n>770)&&!inRoad(x,n)){lamps.push([x,n,main?8:4.6,-(-dn/L*sd),-(dx/L*sd),main]);spot(x+dn/L*sd*1.4,n-dx/L*sd*1.4,main?17:10,main?'rgba(255,196,120,.75)':'rgba(255,215,160,.5)')}
    acc+=main?31:34;sd*=main?-1:1}acc-=L}}
 for(let n=310;n<720;n+=27)for(const s of[-1,1])spot(owX(n)+s*7,n,17,'rgba(255,238,212,.95)');
 for(const p of[[-6,275],[-30,285],[18,285],[-6,250],[-6,215],[-36,772],[-30,745]])spot(p[0],p[1],26,'rgba(255,240,220,.9)');
 for(let a=0;a<360;a+=9){const r=162;spot(Math.cos(a*Math.PI/180)*r,10+Math.sin(a*Math.PI/180)*r,16,'rgba(190,215,255,.55)')}
 U.uLight.value=tex(c)}
// sky visibility at ground level, integrated once on the GPU from the height map
{const rt=new THREE.WebGLRenderTarget(GW/2,GH/2,{depthBuffer:false}),m=new THREE.ShaderMaterial({uniforms:{uH:U.uH},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 v;uniform sampler2D uH;float h(vec2 u){return texture2D(uH,u).r*${HMAX}.-10.;}void main(){float b=h(v)+1.2,o=0.;for(int k=0;k<20;k++){float a=float(k)*.314159;vec2 d=vec2(cos(a)/${GW}.,sin(a)/${GH}.);float m=0.;for(int i=1;i<13;i++){float r=float(i*i)*.9+1.;m=max(m,(h(v+d*r)-b)/r);}o+=1./(1.+m*m);}gl_FragColor=vec4(vec3(o/20.),1.);}`});
 const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m),s=new THREE.Scene();q.frustumCulled=false;s.add(q);const tm=renderer.toneMapping;renderer.toneMapping=THREE.NoToneMapping;renderer.setRenderTarget(rt);renderer.render(s,new THREE.Camera());renderer.setRenderTarget(null);renderer.toneMapping=tm;U.uVis.value=rt.texture}
function patch(m,vp,vb,fp,rep){m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,m.userData.u||{});s.vertexShader=vp+'\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+vb);s.fragmentShader=fp+'\n'+s.fragmentShader;for(const k in rep)s.fragmentShader=s.fragmentShader.replace(`#include <${k}>`,rep[k])};m.customProgramCacheKey=()=>vb.length+fp.length+Object.values(rep).join('').length+'k'+(m.userData.k||'');return m}
const M=(c,r=.8,m=0,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,...o});
const VIS='reflectedLight.indirectDiffuse*=mix(.28,1.,gvis);reflectedLight.indirectDiffuse+=diffuseColor.rgb*uSunC*.022*(1.-abs(uNight));reflectedLight.indirectSpecular*=mix(.35,1.,gvis);';
// ground + decks: scanned paving, setts, asphalt, grass blended by class
const PAVE=`vec3 fN=normalize(cross(dFdx(vW),dFdy(vW)));vec2 w=abs(fN.y)<.45?vec2(vW.x*abs(fN.z)+vW.z*abs(fN.x)+vW.y*.0,vW.y)+7.:vW.xz;float dist=length(cameraPosition-vW);vec3 k0=KCLS;float wa=k0.r,wg=k0.g,ws=k0.b,wp=clamp(1.-wa-wg-ws,0.,1.);float ti=uTile;
 vec3 det=vec3(0.),nr=vec3(0.);
 if(wp>.02){vec2 u=w/2.4;det+=wp*surfA(6.,u);nr+=wp*texture(tN,vec3(u,6.)).rgb;}
 if(ws>.02){vec2 u=w.yx/1.9;det+=ws*surfA(5.,u);nr+=ws*texture(tN,vec3(u,5.)).rgb;}
 if(wa>.02){vec2 u=w/3.;det+=wa*surfA(4.,u)*(.93+.14*fbm(w*.13));nr+=wa*texture(tN,vec3(u,4.)).rgb;}
 if(wg>.02){vec2 u=w/2.2;vec3 gg=surfA(7.,u);det+=wg*mix(gg,vec3(dot(gg,vec3(.33))),.5)*(.7+.6*fbm(w*.6));nr+=wg*texture(tN,vec3(u,7.)).rgb;}
 float sw=max(wa+wg+ws+wp,.01);det/=sw;nr/=sw;float n1=fbm(w*.21);diffuseColor.rgb*=det*(.88+.22*n1);bool gr=wg>.5;
 if(!gr&&dist<90.){float hk=1.-dist/90.,pv=wp+ws;vec2 gc=floor(w/.42);float gh=h21(gc);vec2 go=fract(w/.42)-.5-(vec2(h21(gc+3.1),h21(gc+8.7))-.5)*.6;diffuseColor.rgb*=1.-.42*hk*pv*step(.90,gh)*smoothstep(.075+.05*h21(gc+1.3),.045,length(go));diffuseColor.rgb*=1.-.20*hk*pv*smoothstep(.52,.72,fbm(w*.55+31.));diffuseColor.rgb*=1.+(h21(floor(w/vec2(.8,.4)))-.5)*.10*wp*hk;}
 float gvis=texture2D(uVis,gUV(w)).r;gvis=mix(gvis,1.,uDeck);
 float pud=uWet*smoothstep(.40,.60,n1*.85+(1.-nr.z)*.25+(gr?-.5:0.)+.05);`;
const paveRep=(k0)=>({'color_fragment':'#include <color_fragment>\n'+PAVE.replace('KCLS',k0)+'diffuseColor.rgb*=1.-.42*uWet*(gr?.4:1.);','roughnessmap_fragment':'float roughnessFactor=mix(clamp(nr.z*1.05,.3,1.),gr?.7:.36,uWet);roughnessFactor=mix(roughnessFactor,.16,pud);',
 'normal_fragment_maps':'vec2 nx=(nr.xy*2.-1.)*(1.-pud)*1.1*clamp(1.3-dist*.012,0.,1.);normal=normalize(normal+(viewMatrix*vec4(nx.x,0.,-nx.y,0.)).xyz);','aomap_fragment':VIS,
 'emissivemap_fragment':'totalEmissiveRadiance+=diffuseColor.rgb*lampAt(vW.xz)*uNight*mix(.42,.20,uWet);',
 'opaque_fragment':`if(uWet>.5&&dist<170.){vec3 V0=normalize(cameraPosition-vW);vec3 nn=normalize(vec3(nx.x*.25+(vn(w*2.+uTime*.6)-.5)*.012,1.,-nx.y*.25+(vn(w*2.3-uTime*.5)-.5)*.012));vec3 R0=reflect(-V0,nn);R0.y=abs(R0.y)+.01;float F0=.03+.97*pow(1.-max(dot(V0,nn),0.),5.);vec3 rc=envRay(vW+vec3(0.,.3,0.),normalize(R0),h21(gl_FragCoord.xy));vec3 lg=lampAt(vW.xz+R0.xz*3.)*uNight*.05;outgoingLight=mix(outgoingLight,rc+lg,clamp(F0*mix(.28,1.,pud),0.,.92));}
 #include <opaque_fragment>`});
const mPave=(c,cls='vec3(0.)')=>{const m=M(c,.88,0,{side:2,vertexColors:true});m.userData.u={uTile:{value:1},uDeck:{value:1}};return patch(m,'varying vec3 vW;','vW=(modelMatrix*vec4(transformed,1.)).xyz;','varying vec3 vW;uniform float uTile,uDeck;'+LMG,paveRep(cls))};
{ // terrain mesh
 const g=new THREE.PlaneGeometry(GW,GH,TR.nx-1,TR.nz-1);g.rotateX(-Math.PI/2);g.translate(TR.x0+GW/2,0,-(TR.n0-GH/2));
 const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,th[i]/100);g.computeVertexNormals();
 const m=M(0xffffff,.92);m.map=tBig;m.userData.u={uCore:{value:tCore},uCls:{value:tCls},uCls2:{value:tCls2},uTile:{value:1},uDeck:{value:0}};
 patch(m,'varying vec3 vW;','vW=transformed;','varying vec3 vW;uniform float uTile,uDeck;uniform sampler2D uCore,uCls,uCls2;'+LMG,{...paveRep('kc'),'map_fragment':`vec4 b0=texture2D(map,vMapUv);vec3 kc=texture2D(uCls,vMapUv).rgb;vec2 cu=vec2((vW.x-(${CR[0]}.))/${CR[2]-CR[0]}.,(-vW.z-${CR[1]}.)/${CR[3]-CR[1]}.);if(cu.x>0.&&cu.x<1.&&cu.y>0.&&cu.y<1.){b0=texture2D(uCore,cu);kc=texture2D(uCls2,cu).rgb;}diffuseColor*=b0;`});
 const t=new THREE.Mesh(g,m);t.receiveShadow=true;t.userData.x='ground';scene.add(t)}
