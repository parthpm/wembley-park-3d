/* ---------- ground laid by hand over the mapped classes: yards, play floors, courtyards ----------
   LAND: [outline or line, colour, class, width]. Classes as in 03: '#f00' asphalt, '#707' concrete or play floor in the given colour, '#770' earth, '#0f0' lawn, '#00f' bound gravel, '#000' slabs.
   Painted straight onto the finished sheets, so every reader of the ground (bike, people, lawn blades) sees the same thing. */
{const S='#c9b38a',CN='#9b978d',CD='#86837b',L=(p,c,k,w)=>LAND.push([p,c,k,w]);
 // under Royal Route: buff bound gravel from the corner of the outlet through to the far side of the bridge (Jason Bruges Studio's photographs)
 L([-309.4,6.2,-299.2,6.2,-289.8,18.8,-281,18.8,-276.5,9,-265.8,6,-265.8,3,-278.2,-6.6,-284.4,-6.6,-284.4,-10.6,-303.2,-10.6,-309.4,-10.2],'#b9a27c','#00f');
 // 24. the play park and padel courts stand on sand-coloured surfacing; grass only north-east of the canopy (aerial; facts item 24)
 L([-249.8,32.5,-240,42,-229,54,-224,63.5,-216.5,59,-205,61.5,-196,66,-187,61.5,-184.8,56,-184.2,8,-221,6.5,-223.7,13.4],S,'#707');
 L([-224,63.5,-221,74,-213.6,81.3,-205,75,-201,69,-205,61.5,-216.5,59],'#66783f','#0f0');L([-214.5,77.5,-211.5,79.5,-201.5,72.2,-204,67.8],'#6b563b','#770');
 L([-219,31.8,-209.4,31.8,-209.4,24.4,-219,24.4],'#4f7a35','#0f0');L([-187.6,56,-184.4,56,-184.2,9,-190,9,-190,21,-187.2,22],'#4d5a30','#0f0');
 // Union Park play park: one teal soft floor under and behind the sail, planting round it (aerial)
 L([67,276,70,281,76,284,83,285,90,283.6,95,280.4,97.6,275,99.2,269.6,95.4,261.4,80,268.2,74,271.8],'#5a7f74','#707');
 // before the Canopy nursery: warm sand-coloured bound gravel, no joints, from the wall out to the grass 7.5 m off (the photograph shows this stretch and no further)
 L([113.4,233.7,118.9,239.5,134.3,224.6,128.8,218.8],'#b7926f','#00f');
 // 5. Samovar Space, south to north: cabin deck, painted rubber floor, artificial lawn (aerial)
 L([-47.6,296.6,-24.6,297,-25,306.6,-47.7,306.2],'#77746c','#707');L([-47.7,306.2,-25,306.6,-25.2,320.6,-48,320.2],'#33405e','#707');L([-48,320.2,-25.2,320.6,-25.8,351.8,-48.6,351.2],'#4f8a3c','#0f0');
 // 4. stone apron round the pool's west and south sides, and the paved lobe between its arms (aerial, p048)
 L([174,239.4,184,239.6,185.2,246,190,257.6,183.8,258.6,177,256.2,172.4,251.2,171.2,246.2],CN,'#000');
 // 19. splash pad: pale paved ring, blue centre (aerial; OSM node 11517570011)
 {const c=(r,q=[])=>{for(let i=0;i<44;i++){const a=i/44*6.283;q.push(179+Math.cos(a)*r,185.2+Math.sin(a)*r)}return q};L(c(9.6),'#c9c1ae','#000');}
 // 20. plot NW04: worn concrete and tarmac. 21. the yard west of the Pixar venue (both aerial)
 for(const o of HARDSITE)L(o.p,o.i===163591337?'#8f8b80':'#a1937c','#707');
 L([126,514,150,527,187,524,200,517,170,497,166,470,150,455,132,478],'#a89a82','#707');L([146,452,152,441,170,423.5,196,398.5,226,369.5,231,372,227,449,205,500,186,514,170,494,168,462],'#64625e','#f00');L([196,394,213,379,245,348,251,346,256,352,236,372,222,392,205,402],'#64625e','#f00');/* and on it pale strips of concrete (photographs, October 2026) */L([180,430.2,181.4,431.7,184.7,432.2,182.8,430.1],'#aaa598','#770');L([222.2,380,215.6,395.2,209,398.6,202.4,403.6,203.5,405.2,210,400.4,217.1,397.3,224.1,380.8],'#a6a195','#770');
 // the concrete plant off South Way: pale cement-dusted hardstanding, sand-coloured aggregate bays (aerial)
 L([130,-146,150,-126,176,-106,190,-86,208,-80,212,-96,212,-146],'#a7a39a','#707');L([160,-140,164,-128,178,-117,186,-122,184,-136,172,-143],'#c4c1b8','#707');L([190,-92,205,-82,211,-92,209,-112,199,-116,188,-104],'#b99a6c','#770');
 // yard aprons on First Way, the gravel court off Elmside Road, brick paths through the old gardens
 L([289.5,84,289,160,301,160,302,84],'#8b867c','#707');L([-300,712,-290,729,-279,716,-288,707],'#b0a48c','#707');L([205,684,238,680.5,258,684],'#9a6b52','#707',2.4);L([212,702,208,688,214,682],'#9a6b52','#707',2.2);
 // ground beside the cleared end of Watkin Road
 L([232,552,240,574,252,572,262,560,252,548],'#a4927a','#770');
 // floors of the railway scrub; the shop pavement and its verge in Harrow Road
 L([96,757,122,754,132,744,165,735,195,727,230,713,264,702,262,693,228,703,192,713,163,722,138,727,128,722,127,700,117,700,112,722,98,738],'#4a4530','#770');L([292,765,308,763,322,757,345,748,372,742,402,735,402,714,372,721,345,729,320,740,296,746],'#4a4530','#770');
 L([-396,-316,-338,-392,-342.4,-395.3,-400.4,-319.3],'#8f8b83','#000');
 // Fourth Way: the plant yard's sand and dust, the old car park south of it, tarmac in front of the units (aerial)
 L([584,196,671,196,669,268,664,290,652,312,618,318,618,300,600,300,600,250,584,250],'#b3a184','#707');L([584,128,672,128,671,196,584,196],'#8d867b','#707');L([584,88,674,88,674,104,584,104],'#86837b','#707');L([686.6,96,692.5,96,691.6,187,686.4,187],'#5a5957','#f00');L([680,226,712,226,712,292,676,292,681,268],'#8b867c','#707');L([600,204,648,210,655,262,610,290,604,240],'#c6b592','#770');
 // 12. floor of the wood: earth and leaves; the hotel terrace stays paved
 L([-114,704,-101,697.5,-96,700,-84,719,-86.5,731,-88.4,752,-90,765,-104.5,743,-114.5,738,-139.5,752.5,-143,762,-160,771,-172,772,-172,752,-160,741,-140,729,-124,720,-118,712],'#4b4430','#770');
 // 16. Olympic Square: lawn bank, cobbled round
 L([-62.4,774,-58.4,772,-53,752,-52.6,741.6,-56.4,743.4,-58.8,749,-61.6,754,-61.8,764],'#5f7a3a','#0f0')}
const layLand=(again)=>{/* again=1: only the colours outside the detailed core, after 04b has laid the surveyed gardens over them */for(const[c,t,x0,n0,x1,n1,cls]of again?[[cBig,tBig,TR.x0,NB,X1,TR.n0,0]]:[[cBig,tBig,TR.x0,NB,X1,TR.n0,0],[cCore,tCore,...CR,0],[cCls,tCls,TR.x0,NB,X1,TR.n0,1],[cCls2,tCls2,...CR,1]]){const g=c.getContext('2d'),sx=c.width/(x1-x0),sy=c.height/(n1-n0);g.lineCap=g.lineJoin='round';for(const[p,col,k,w]of LAND){if(again&&p[0]>-430&&p[0]<470&&p[1]>-280&&p[1]<920)continue;g.beginPath();for(let i=0;i<p.length;i+=2)g[i?'lineTo':'moveTo']((p[i]-x0)*sx,(n1-p[i+1])*sy);if(w){g.strokeStyle=cls?k:col;g.lineWidth=w*sx;g.stroke()}else{g.closePath();g.fillStyle=cls?k:col;g.fill()}}
  // a yard is never one colour: tyre lanes, patches, pale dust
  if(!again&&!cls&&sx>1.5){const h=(i,s)=>{const v=Math.sin(i*91.7+s*47.3)*43758.5453;return v-Math.floor(v)};for(const o of HARDSITE){const q=pts(o.p);let a=1e9,b=1e9,d=-1e9,e=-1e9;for(const z of q){a=Math.min(a,z.x);d=Math.max(d,z.x);b=Math.min(b,z.y);e=Math.max(e,z.y)}for(let i=0;i<260;i++){const x=lerp(a,d,h(i,1)),n=lerp(b,e,h(i,2));if(!inPoly(q,x,n))continue;g.save();g.translate((x-x0)*sx,(n1-n)*sy);g.rotate(h(i,3)*3.1);g.globalAlpha=.10+.16*h(i,4);g.fillStyle=['#4c4a46','#c2b59a','#6d675c','#a89c86'][i%4];g.beginPath();g.ellipse(0,0,(1+5*h(i,5))*sx,(.6+2.2*h(i,6))*sy,0,0,7);g.fill();g.restore()}}}
  t.needsUpdate=true}
 if(again)return;/* the plain bytes go up, not the canvas: no conversion, no small copies, and the ground tests that follow read the same bytes */
 const raw=c=>{const t=new THREE.DataTexture(c.getContext('2d').getImageData(0,0,c.width,c.height).data,c.width,c.height);t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;return t},t1=raw(cCls),t2=raw(cCls2);
 U.uCls.value=softMask(t1,cCls.width,cCls.height,.65);U.uCls2.value=softMask(t2,cCls2.width,cCls2.height,1);softM.dispose();softM=null;for(const t of[t1,t2,tCls,tCls2])t.dispose()/* the softened copies are what is used */};
layLand();
