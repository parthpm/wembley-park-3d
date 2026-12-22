/* ---------- a current London double-decker, built as a lofted shell: 10.9 m long, 2.52 m wide, 4.35 m high ---------- */
function busModel(mat){const V=[],Kc=[],red=[1,1,1,1],gls=[.012,.012,.013,2],blk=[.010,.010,.011,0],trim=[.022,.022,.024,0],push=(a,b,c,k)=>{V.push(...a,...b,...c);for(let i=0;i<3;i++)Kc.push(...k)},quad=(a,b,c,d,k)=>{push(a,b,c,k);push(a,c,d,k)};
 const X0=-5.45,X1=5.45,H=1.26,rf=.42,rr=.20;
 // plan outline, clockwise from the nearside rear, with breaks on every window pillar
 const bays=[-5.05,-4.2,-4.13,-2.87,-2.80,-1.54,-1.47,-.92,-.85,.42,.49,1.74,1.81,3.05,3.12,4.02,4.09,4.98],O=[];
 for(const x of bays)O.push([x,-H,'n']);for(let i=1;i<=7;i++){const t=i/7*Math.PI/2;O.push([X1-rf+Math.sin(t)*rf,-H+rf-Math.cos(t)*rf,'f'])}for(const z of[-.42,0,.42])O.push([X1,z,'f']);for(let i=0;i<7;i++){const t=i/7*Math.PI/2;O.push([X1-rf+Math.cos(t)*rf,H-rf+Math.sin(t)*rf,'f'])}
 for(const x of bays.slice().reverse())O.push([x,H,'o']);for(let i=1;i<=4;i++){const t=i/4*Math.PI/2;O.push([X0+rr-Math.sin(t)*rr,H-rr+Math.cos(t)*rr,'r'])}for(const z of[.55,-.55])O.push([X0,z,'r']);for(let i=0;i<4;i++){const t=i/4*Math.PI/2;O.push([X0+rr-Math.cos(t)*rr,-H+rr-Math.sin(t)*rr,'r'])}
 const LV=[[.27,.05],[.36,0],[.60,0],[.90,0],[1.10,0],[1.45,0],[2.22,0],[2.30,0],[2.36,0],[2.72,.004],[2.80,.006],[3.10,.012],[3.70,.03],[3.80,.036],[3.95,.05],[4.07,.085],[4.17,.14],[4.25,.22],[4.31,.34],[4.35,.55]];
 const rake=y=>y<1?0:y<2.3?(y-1)*.07:.091+(y-2.3)*.15+Math.max(0,y-3.6)**2*.5,P=(q,l)=>{const[y,ins]=l,x=q[0],z=q[1];const kx=(Math.abs(x)-ins*(Math.abs(x)/5.45))*Math.sign(x);return[kx-(x>4.6?rake(y)*sst(4.6,5.45,x):0)+(x<-4.9&&y>3.2?(y-3.2)*.06:0),y,z*(1-ins/H)]};
 const kind=(a,b,y)=>{const x=(a[0]+b[0])/2,s=a[2]==='f'||b[2]==='f'?'f':a[2]==='r'&&b[2]==='r'?'r':a[2]==='r'||b[2]==='r'?'c':a[2],pil=s!=='f'&&s!=='r'&&Math.abs(a[0]-b[0])<.1;if(y<.36)return trim;
  if(s==='f'){const z=Math.abs(a[1]+b[1])/2;if(y>1.1&&y<2.30)return gls;if(y>2.30&&y<2.80)return z<1.1?blk:red;if(y>2.8&&y<3.8)return gls;return red}
  if(s==='r'){const z=Math.abs(a[1]+b[1])/2;if(y>2.8&&y<3.70&&z<1)return gls;if(y>.9&&y<2.22&&z<.6)return y<1.1?trim:red;return red}
  if(s==='c')return red;
  if(y>2.8&&y<3.70)return pil?blk:gls;
  const near=s==='n';if(near&&(x>4.09&&x<4.98||x>-.85&&x<.42)&&y<2.30&&y>.36)return gls;
  if(y>1.1&&y<2.22){if(x<-3.0)return red;if(!near&&x>1.81&&x<3.05)return red;return pil?blk:gls}
  return red};
 for(let j=0;j<LV.length-1;j++)for(let i=0;i<O.length;i++){const a=O[i],b=O[(i+1)%O.length],y=(LV[j][0]+LV[j+1][0])/2;quad(P(a,LV[j]),P(b,LV[j]),P(b,LV[j+1]),P(a,LV[j+1]),kind(a,b,y))}
 {const t=LV.at(-1);for(let i=0;i<O.length;i++)push([0,4.37,0],P(O[i],t),P(O[(i+1)%O.length],t),red)}
 let g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(V,3));g.setAttribute('aK',new THREE.Float32BufferAttribute(Kc,4));g.computeVertexNormals();g=toCreasedNormals(g,.55);{const n=g.attributes.position.count,i=new Uint32Array(n);for(let a=0;a<n;a++)i[a]=a;g.setIndex(new THREE.BufferAttribute(i,1))}
 const box=(w,h,d,x,y,z,k,r=.02)=>part(new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/2.1,h/2.1,d/2.1)).translate(x,y,z),k),L=[g],sil=[.55,.56,.57,0];
 L.push(box(10.3,.3,1.9,0,.40,0,blk));for(const e of[-1,1]){// lamps, mirrors, arches
  L.push(box(.08,.19,.36,5.425,.74,e*.70,[.42,.43,.45,4],.035),box(.10,.24,.44,5.405,.74,e*.70,blk,.04),box(.07,.035,.36,5.43,.90,e*.70,[.5,.5,.5,4],.01),box(.05,.42,.13,-5.46,1.25,e*.98,[.30,.006,.008,3]),box(.05,.12,.13,-5.46,.93,e*.98,[.25,.24,.23,0]),box(.05,.10,.20,-5.30,3.86,e*.80,[.30,.006,.008,3]));
  L.push(part(new THREE.CylinderGeometry(.022,.022,.52,8).rotateZ(1.15).translate(5.46,2.52,e*1.18),blk),box(.12,.46,.24,5.68,2.20,e*1.34,blk,.05),box(.012,.38,.19,5.615,2.20,e*1.34,[.5,.52,.55,2]));
  for(const x of[2.80,-2.95]){const n=16,p=[],q=(a,z)=>[x+Math.cos(a)*.57,.48+Math.sin(a)*.57,e*z];for(let i=0;i<n;i++){const a=Math.PI*(-.12+1.24*i/n),b=Math.PI*(-.12+1.24*(i+1)/n);p.push(...q(a,.62),...q(a,1.255),...q(b,.62),...q(a,1.255),...q(b,1.255),...q(b,.62),x,.48,e*.62,...q(a,.62),...q(b,.62))}const f=new THREE.BufferGeometry();f.setAttribute('position',new THREE.Float32BufferAttribute(p,3));f.computeVertexNormals();L.push(part(f,blk),part(new THREE.TorusGeometry(.572,.018,6,30,Math.PI*1.12).rotateZ(-.06*Math.PI).translate(x,.48,e*1.262),trim))}
  L.push(box(.02,.60,.018,5.435,1.42,e*.35,blk,.005))}
 for(const x of[4.535,-.215])for(const y of[1.3])L.push(box(.03,1.86,.02,x,y,-1.268,blk,.005));
 L.push(box(.02,.62,1.5,-5.462,.72,0,trim),box(.5,.02,2.0,-5.2,.36,0,trim));const body=mergeGeometries(L);
 // steel wheel with a proud front hub and ten nuts
 const lat=(p,k)=>part(new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(q[0],q[1])),32).rotateX(Math.PI/2),k),w=[lat([[.30,-.14],[.44,-.14],[.475,-.11],[.48,-.05],[.48,.05],[.475,.11],[.45,.138],[.38,.145],[.31,.13],[.29,.10]],[.016,.016,.017,0]),lat([[.30,.13],[.305,.135],[.285,.13],[.27,.06],[.20,.02],[.165,.02],[.15,.075],[.10,.10],[0,.105]],sil),lat([[.30,-.13],[0,-.12]],blk)];for(let i=0;i<10;i++){const a=i*Math.PI/5;w.push(part(new THREE.CylinderGeometry(.015,.015,.035,6).rotateX(Math.PI/2).translate(Math.cos(a)*.205,Math.sin(a)*.205,.035),[.35,.35,.36,0]))}for(let i=0;i<8;i++){const a=(i+.5)*Math.PI/4;w.push(part(new THREE.CircleGeometry(.024,10).translate(Math.cos(a)*.243,Math.sin(a)*.243,.052),blk))}
 // printed panels: destination blinds, side advert, plates
 const[c,x_]=canv(2048,1024);x_.fillStyle='#070707';x_.fillRect(0,0,2048,1024);const led=(t,x,y,s,al='left')=>{x_.font=`700 ${s}px "Arial Narrow",Arial`;x_.textAlign=al;x_.fillStyle='#ffb52e';x_.fillText(t,x,y)};led('83',40,190,190);led('Golders Green',300,120,104);led('Wembley Park  Hendon',304,205,58);x_.fillStyle='rgba(0,0,0,.34)';for(let i=0;i<2048;i+=6)x_.fillRect(i,0,1.6,256);for(let i=0;i<256;i+=6)x_.fillRect(0,i,2048,1.6);
 {const G=x_.createLinearGradient(0,256,2048,512);G.addColorStop(0,'#0e2f63');G.addColorStop(.6,'#15508c');G.addColorStop(1,'#e8a23a');x_.fillStyle=G;x_.fillRect(0,256,2048,256);x_.fillStyle='#fff';x_.textAlign='left';x_.font='700 120px Arial';x_.fillText('Wembley Park',70,410);x_.font='400 62px Arial';x_.fillText('Shops, food and shows, nine minutes from town',72,484);x_.fillStyle='rgba(20,20,20,.5)';for(const q of[0,2040])x_.fillRect(q,256,8,256)}
 x_.fillStyle='#f3f3ee';x_.fillRect(0,512,512,110);x_.fillStyle='#e8c21c';x_.fillRect(512,512,512,110);x_.fillStyle='#111';x_.font='700 92px Arial';x_.textAlign='center';x_.fillText('BV66 WPK',256,600);x_.fillText('BV66 WPK',768,600);
 const sg=[],uvq=(a,b,c_,d,u0,v0,u1,v1)=>{const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute([...a,...b,...c_,...a,...c_,...d],3));q.setAttribute('uv',new THREE.Float32BufferAttribute([u0,v0,u1,v0,u1,v1,u0,v0,u1,v1,u0,v1],2));q.computeVertexNormals();sg.push(q)},fx=y=>5.45-rake(y)+.008;
 // front blind, read by someone facing the bus
 uvq([fx(2.38),2.38,.80],[fx(2.38),2.38,-.80],[fx(2.72),2.72,-.80],[fx(2.72),2.72,.80],0,.755,.62,.99);uvq([-5.462,2.36,-.42],[-5.462,2.36,.42],[-5.462,2.64,.42],[-5.462,2.64,-.42],0,.755,.14,.99);uvq([4.02,2.34,-1.268],[3.15,2.34,-1.268],[3.15,2.60,-1.262],[4.02,2.60,-1.262],0,.755,.62,.99);
 uvq([-3.4,2.27,1.268],[2.2,2.27,1.268],[2.2,2.75,1.262],[-3.4,2.75,1.262],0,.502,1,.748);uvq([2.2,2.27,-1.268],[-3.4,2.27,-1.268],[-3.4,2.75,-1.262],[2.2,2.75,-1.262],0,.502,1,.748);
 uvq([5.462,.44,.27],[5.462,.44,-.27],[5.462,.56,-.27],[5.462,.56,.27],0,.394,.249,.498);uvq([-5.475,.60,-.27],[-5.475,.60,.27],[-5.475,.72,.27],[-5.475,.72,-.27],.251,.394,.499,.498);
 const st=tex(c),signM=patch(M(0xffffff,.35,0,{map:st,side:0}),'varying vec2 vQ;','vQ=uv;','varying vec2 vQ;uniform float uNight;',{'emissivemap_fragment':'if(vQ.y>.75)totalEmissiveRadiance+=diffuseColor.rgb*1.5;else totalEmissiveRadiance+=diffuseColor.rgb*uNight*.18;'});
 return{k:'bus',mat,body,lod:body,wheel:mergeGeometries(w),sign:mergeGeometries(sg),signM,ff:2.80,wb:5.75,tr:1.09,wr:.48,side:1,len:10.9,x0:X0,x1:X1,w:1.26}}
const BUSI=MOD.length;MOD.push(busModel(vehMat({bus:1})));
