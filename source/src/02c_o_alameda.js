/* ---------- Alameda is two buildings under one outline ----------
   A sand-coloured brick tower (laser survey 53.6 m) stands along Olympic Way; the dark brown wing that bends round Arena Square is only 39.5 m high.
   Heights, storeys and window spacing measured on photograph p141 (April 2026) through its solved camera: a storey is 2.72 m in the wing and 2.82 m in the tower,
   one balcony and two windows repeat every 9.64 m, seven times. The outline on the ground stays the surveyed one, so nothing changes for whoever walks or rides round it.
   Split here, after the ground has been levelled, because the paving belongs to both. */
const ALAM=(()=>{const b=D.B.find(b=>b.i===12935229);if(!b)return null;const f0=b.f0??b.b,PALE='#d6c9b7',DARK='#3c3532',
 // along the bend, a blank metre and a half before the first balcony: put in as corners of the outline, too short to carry a window
 J=[-82.7,250.7],I=[-124.2,197.5],at=t=>[lerp(J[0],I[0],t/67.47),lerp(J[1],I[1],t/67.47)],
 tower={...b,h:[],p:[-68.1,251.5,-68.5,269.7,-50.7,270.2,-49.4,220.1,-67.2,219.6],_q:undefined,_s:{t:8,x:0,c:PALE,c2:'#3b4144',bw:3,fh:2.82,ww:.8,wh:.8,gf:10.7-f0,bal:null,pal:null,wk:0,nd:1}};
 b.whole=b.p;b.t=39.5;delete b._q;b.p=[-68.1,251.5,-67.2,219.6,-67.2,213.2,-84.1,189.9,-95,175.7,-124.2,197.5,...at(67.47-1.83),...at(1.4),-82.7,250.7];
 b._s={t:4,x:0,c:'#e2dfd8',c2:DARK,bw:3.213,fh:2.72,ww:.35,wh:.80,gf:13.57-f0,bal:['#a9bfc1',3,1,1.4,1,'#f0ede6'],j0:1,pal:null,wk:1,tp:[PALE,0,{t:8}]};
 b.hid=(p,q)=>p.x>-68.3&&q.x>-68.3&&Math.min(p.y,q.y)>219&&Math.max(p.y,q.y)<252;// the wall the two share
 D.B.push(tower);const q=pts(tower.p);for(let i=-4;i<=-3;i++)for(let j=10;j<=13;j++){const k=i*5000+j;let g=BGR.get(k);if(!g)BGR.set(k,g=[]);g.push([tower,q])}
 return tower})();
/* the tower's own faces, corner by corner: P blank brick, S one slim strip of windows with dark metal between the storeys, [width, depth] a column of balconies set back into the wall.
   West face from p141; the long balcony bay towards Olympic Way and the piers on Engineers Way were looked up in the street; the south end could not be seen and repeats the strips. */
if(ALAM){ALAM.recess=[];ALAM.skin=(p,q,base,st,f0,Hf)=>{const L=Math.hypot(q.x-p.x,q.y-p.y),ux=(q.x-p.x)/L,un=(q.y-p.y)/L,nx=un,nn=-ux,T_=ALAM.t,y1=f0+st.gf,yt=y1+Math.floor((Hf-st.gf-.9)/st.fh)*st.fh,west=ux*ux<.01&&un<0,east=ux*ux<.01&&un>0,shared=west&&p.y<252;
  const F_=west?shared?[6.5,'P',1.1,'S',.5,'P',1.1,'S',99,'P']:[3.5,'P',1,'S',4.8,'P',1.1,'S',1,'P',3,1.5,.9,'P',1.1,'S',.9,'P',99,'S']:east?[6.6,'P',14.7,1.4,.5,'P',14.7,1.4,7.4,'P',1.1,'S',99,'P']:ux<0?[2.3,'P',3,1.2,2.1,'P',3,1.2,2.1,'P',3,1.2,99,'P']:[4,'P',1.1,'S',99,'P'],
   y0=shared?39:y1,S_={...st,ww:.97,wh:.85,grp:9,fc:3},W=(a,b,o,lo,hi,s)=>{const k=WALLS.length;F.wall(p.x+ux*a+nx*o,p.y+un*a+nn*o,p.x+ux*b+nx*o,p.y+un*b+nn*o,lo,hi,s,lo-f0,Hf);if(o||lo>base)WALLS.length=k};
  if(!shared){F.wall(p.x,p.y,q.x,q.y,base,y1,st,base-f0,Hf);WALLS.at(-1)[5]=T_}
  let u=0;for(let i=0;i<F_.length;i+=2){const a=u,b=Math.min(L,u+F_[i]),k=F_[i+1],w=b-a;u=b;if(w<.02)break;
   if(k==='P'||k==='S'){W(a,b,0,y0,T_,k==='P'?{...st,bw:w,solid:1}:{...S_,bw:w});continue}
   // set back: rooms behind, cheeks of brick, a lintel over the top storey
   const n=Math.max(1,Math.round(w/4.9)),c=K(east?'#4a4643':'#6b6259'),P=(e,o,y)=>[p.x+ux*e+nx*o,y,p.y+un*e+nn*o];W(a,b,-k,y0,yt,{...st,c,c2:c,bw:w/n,ww:.86,wh:.84,wk:1,shop:0});W(a,b,0,yt,T_,{...st,bw:w,solid:1});
   for(const[e,s]of[[a,1],[b,-1]]){const A=P(e,s>0?0:-k,y0),B=P(e,s>0?-k:0,y0),h=yt-y0;F.part([A,B,[B[0],yt,B[2]],[A[0],yt,A[2]]],[ux*s,0,un*s],0,st.c,st.c,k,h,{x:0,seed:st.seed,H:99})}
   F.part([P(a,-k,yt),P(b,-k,yt),P(b,0,yt),P(a,0,yt)],[0,-1,0],9,st.c,st.c,w,k);F.part([P(a,0,y0),P(b,0,y0),P(b,-k,y0),P(a,-k,y0)],[0,1,0],9,st.c,st.c,w,k);
   for(let j=0;y1+j*st.fh<yt-.1;j++){const m=(a+b)/2;ALAM.recess.push([p.x+ux*m-nx*(k-.02),y1+j*st.fh+.02,p.y+un*m-nn*(k-.02),Math.atan2(un,ux),w-.04,east?'#b7c6c6':'#a9c0c2',1,k-.03,east?'#dedbd4':'#a9a49b'])}}}}
