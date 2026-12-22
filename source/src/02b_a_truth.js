/* ---------- corrections to the mapped data, after the fact check of December 2026 (facts/REPORT.md) ----------
   Each line names its evidence. The aerial picture is dated 15 August 2025; the scene is 16 May 2026. */
/* round spots on podium decks kept free for something drawn by hand: [x, n, radius] */const KCL=[[240.6,217.4,6.5],[240.2,210.4,5.6]];
const LEVELP=[[179,185.2,9.8,6.45,5]],LAND=[],HARDSITE=[],PLAYTENT=pts([-242.3,33.8,-240.3,38.2,-240,40.9,-236.2,42.9,-232.9,47.5,-229.7,51.3,-228.8,54.8,-226.8,56.6,-224.7,60.2,-223.8,62.8,-221.3,60.4,-216.5,58.6,-217.8,55.6,-218.2,51.9,-218.9,47.9,-219.5,43.8,-220,39.6,-220.1,34.8,-226.1,33,-231,29.7,-233.5,26.7,-238.4,31.7]);// tips as mapped, edges pulled in between them
{const Q=window.WPLACES,drop=new Set([218680973,218680971,303546343,303546344]),box=(x0,n0,x1,n1)=>(x,n)=>x>x0&&x<x1&&n>n0&&n<n1,cut=(f)=>{const o=[];for(let i=0;i<D.T.length;i+=3)if(!f(D.T[i],D.T[i+1]))o.push(D.T[i],D.T[i+1],D.T[i+2]);D.T=o};
 // 1. Wealdstone Brook runs in a pipe here: OpenStreetMap ways tagged tunnel=yes
 Q.W=Q.W.filter(o=>!drop.has(o.i));
 for(const o of Q.W){
  if(o.i===1239739656){o.formal=1;/* its curves drawn as curves; the four real corners stay sharp */const P=pts(o.p),n=P.length,C_=[[213.3,289.9],[190.6,289.2],[173.1,240],[183.8,258.4],[210.6,276.6],[164.3,241.4]],cor=p=>C_.some(c=>Math.hypot(c[0]-p.x,c[1]-p.y)<.4),q=[];for(let i=0;i<n;i++){const b=P[i],c=P[(i+1)%n],a=cor(b)?b:P[(i+n-1)%n],d=cor(c)?c:P[(i+2)%n],m=cor(b)&&cor(c)?1:4;for(let k=0;k<m;k++){const t=k/m,t2=t*t,t3=t2*t,f=(A,B,C,E)=>.5*(2*B+(C-A)*t+(2*A-5*B+4*C-E)*t2+(3*B-A-3*C+E)*t3);q.push(+f(a.x,b.x,c.x,d.x).toFixed(2),+f(a.y,b.y,c.y,d.y).toFixed(2))}}o.p=q}// 4. the pool in Union Park, photographs p048 and p050
  if(o.i===1274500843)o.k='samovar';// 5. Samovar Space is a fenced lawn and play floor, aerial and p039, p076
  if(o.i===434874188)o.p=[-93.4,771.1,-88.6,767.6,-104,744.5,-111.5,744.8];// 12. tables only on the hotel's own terrace
  if(o.i===852414420||o.i===163591337){o.k='hsite';HARDSITE.push(o)}}// 20, 21. hard yards, not earth
 Q.N=Q.N.filter(q=>!(q[2]==='fountain'&&Math.hypot(q[0]-179,q[1]-185)<16));// its jets stand on the pad now
 // 12. the wood between the hotel and Wembley Park Drive: unbroken mature trees in the aerial, along the brook's line
 const wood=[-114,704,-101,697.5,-96,700,-84,719,-86.5,731,-88.4,752,-90,765,-104.5,743,-114.5,738,-139.5,752.5,-143,762,-160,771,-172,772,-172,752,-160,741,-140,729,-124,720,-118,712];
 Q.W.push({i:900100,k:'wood',p:wood,n:''});{const q=pts(wood),h_=(i,s)=>{const v=Math.sin(i*127.1+s*311.7)*43758.5453;return v-Math.floor(v)},put=[];for(let i=0;i<900&&put.length<96;i++){const x=-172+h_(i,1)*92,n=697+h_(i,2)*78;if(!inPoly(q,x,n)||put.some(t=>Math.hypot(t[0]-x,t[1]-n)<4.6))continue;let bad=false;for(const b of D.B)if(Math.abs(b.p[0]-x)<60&&Math.abs(b.p[1]-n)<60&&inPoly(pts(b.p),x,n)){bad=true;break}if(!bad)put.push([x,n]),D.T.push(+x.toFixed(1),+n.toFixed(1),+(9.5+h_(i,3)*9).toFixed(1))}}
 // 8. the play park's cover is a membrane (drawn in 14b_b_truth.js), not a slab on posts; nothing grows under it or on the courts
 D.B=D.B.filter(b=>b.i!==1543187515);const hardPlay=pts([-240,30,-222,8,-187.5,8,-188,55,-196,63,-214,62,-222,64]);
 // 5, 19, 25: trees standing on play surfaces
 cut((x,n)=>inPoly(PLAYTENT,x,n)||inPoly(hardPlay,x,n)&&x<-190||box(-47.6,297,-25.6,352)(x,n)||Math.hypot(x-179,n-185)<9.4||box(233,205,248,224)(x,n));
 // tree cover seen in the aerial where the laser survey has none: back gardens west of Elmside Road, the belt behind the flats, the railway bank by South Way, the old gardens north of the curved block
 [[-333,757,-318,761,-308,752,-298,739,-290,734,-298,722,-306,712,-314,704,-326,721,-333,734],[-283,772,-276,792,-262,800,-240,790,-236,772,-252,764,-268,764],[130,-156,216,-156,216,-149,130,-147],[216,-140,335,-150,335,-156,216,-156],[196,664,212,676,226,674,246,668,238,656,222,648,206,652],[262,699,276,700,276,690,262,688],[205,693,214,705,226,704,224,690],[-312,560,-296,560,-296,584,-312,588],[122,690,140,706,150,700,140,684],[60,615,74,612,74,598,62,600]].forEach((p,i)=>Q.W.push({i:900200+i,k:'wood',p,n:''}));
 // surface car parks in the picture that the map lacks
 [[141.5,543,141.5,566,161,566,161,543],[-309,744,-317,776,-300,782,-280,752,-289,741],[214,-133,214,-112,262,-112,262,-134],[300,-132,300,-113,334,-113,334,-132],[78,540.5,78,552,95,552,95,540.5]].forEach((p,i)=>Q.W.push({i:900300+i,k:'cars',p,n:''}));
 // 16. Olympic Square: two of the mature trees on the bank behind the sculpture (photograph p100)
 D.T.push(-60.6,757.4,13,-57.6,748.4,14.5,-60.8,765,12,-54.8,743.6,12.5)}
