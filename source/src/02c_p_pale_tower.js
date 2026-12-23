/* ---------- the pale tower on Luna Gardens ----------
   The laser survey is older than this building and still shows a 30 m block on its outline. Photograph p037 (18 October 2026), through its solved camera, puts the three visible
   corners on that same outline and the roof at 62 m: 19 storeys of 3.16 m. Pale precast frame, one square to a storey and bay; in the squares a tall window or a panel of darker stone.
   East face: eight bays, balconies in three of them, one by the north corner; north face: six bays, windows in four. The two sides nobody has photographed repeat the opposite ones. */
{const b=D.B.find(b=>b.i===1314249475);if(b){const f0=b.f0??b.b,FR='#c3bcb0',INF='#978f86',TRAY='#59605c';b.t=62;
 b._s={t:8,x:1,c:INF,c2:'#33373a',bw:3.84,fh:3.16,ww:.44,wh:.80,gf:61.11-f0-18*3.16,bal:['#66766f',1,1,1.45,1,TRAY],pal:null,wk:1,nd:2,j0:1,bf:(L,k)=>L>27&&(k===0||k===2||k===5),bd:[FR,1,.10,.42],fin:[FR,1,.10,.42]};
 b.skin=(p,q,base,st,f0,Hf)=>{const L=Math.hypot(q.x-p.x,q.y-p.y),nb=Math.floor(L/st.bw+.35),w=L/nb,k0=WALLS.length,long=L>27,at=k=>[p.x+(q.x-p.x)*k/nb,p.y+(q.y-p.y)*k/nb];
  for(let k=0;k<nb;k++){const door=long&&(k===0||k===2||k===5),win=long||k===0||k===2||k===3||k===5;F.wall(...at(k),...at(k+1),base,b.t,win?{...st,bw:w,ww:door?.62:long?.46:.34,bal:door?st.bal:null}:{...st,bw:w,bal:null,solid:1},base-f0,Hf)}
  WALLS.length=k0+1;WALLS[k0][2]=q.x;WALLS[k0][3]=q.y;WALLS[k0][6]=st;WALLS[k0][9]=w;WALLS[k0][10]=nb}}}
