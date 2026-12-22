/* ---------- over the shops: brick fronts, sash windows, roofs, stacks, dishes, cables (plots from 02f_parades.js) ---------- */
{const lum=BLUM,
 // The Arch: a 1930s roadhouse behind its own forecourt: stone bands, white windows, a tall stack, railings and hedge along the pavement
 pub=p=>{const{A,ux,un,nx,nn,gy,H,L}=p,g=BAT(BNEAR(A[0],A[1]),A[0],A[1],ux,un,gy),q=K('#b9ae9c'),b=K('#6f4c3e');g.box(-.05,L+.05,0,.16,H-.75,H-.55,q,1);g.box(-.05,L+.05,-.3,.22,H-.06,H+.10,q,1);for(const e of[0,L])g.box(e-.25,e+.25,0,.12,3.5,H-.75,b);const s=BAT(BNEAR(A[0],A[1]),A[0]-nx*4+ux*L*.2,A[1]-nn*4+un*L*.2,ux,un,gy+H-.9);s.brk(-.7,.7,-.55,.55,0,4.6,b);s.box(-.8,.8,-.65,.65,4.6,4.85,lum(b,.8));for(const e of[-.4,0,.4])s.box(e-.12,e+.12,-.12,.12,4.85,5.3,K('#a5623f'))},WHT=K('#dedcd5'),STN=K('#b3a998'),LEAD=K('#54585b'),BLKK=K('#1d1e20'),GRY=K('#8f8e89'),IRON=K('#2b2c2e'),CRM=K('#d8c49a'),POT=K('#a5623f'),GLZ=K('#3b454a'),FRM=K('#d9d8d2'),SLT=K('#3d434b'),GRF=K('#5a5f63');
 const wall={x:0,seed:.3,H:99},rend={x:3,seed:.3,H:99};
 for(const p of PAR){if(p.kind==='pub')pub(p);if(/box|pub|new/.test(p.kind))continue;const{A,B,L,ux,un,nx,nn,gy,H,sh}=p,f=BNEAR((A[0]+B[0])/2,(A[1]+B[1])/2),g=BAT(f,A[0],A[1],ux,un,gy),sd=hash(p.id),R1=k=>hash(p.id*3+k*7.3),c=K(p.c),paint=/oriel|flat|tudor/.test(p.kind)||!!p.o.white,surf=paint?rend:wall,O=.05;
  const win=(uc,w,y0,h,k,fc=WHT,sill=STN)=>{g.face(uc-w/2,uc+w/2,O+.012,y0,y0+h,5,fc,fc,{ww:.985,wh:.99,wk:5,seed:sd*31+k,n:1,H:h*2+3});if(sill)g.box(uc-w/2-.08,uc+w/2+.08,0,O+.11,y0-.085,y0,sill,1)},
   // a half-round head over a window, in n stones of two colours, and what fills it
   arch=(uc,r0,r1,ys,n,ca,cb,fill,o=O+.03)=>{const P=(r,t)=>g.P(uc-Math.cos(t)*r,o,ys+Math.sin(t)*r);for(let i=0;i<n;i++){const a=i/n*Math.PI,b=(i+1)/n*Math.PI;if(r1>r0)f.part([P(r1,a),P(r0,a),P(r0,b),P(r1,b)],g.dir(0,1,0),9,i&1?cb:ca,ca,1,1);if(fill){const m=g.P(uc,o-.012,ys),q=t=>g.P(uc-Math.cos(t)*r0,o-.012,ys+Math.sin(t)*r0);f.part([q(b),m,m,q(a)],g.dir(0,1,0),9,fill,fill,1,1)}}};
  // the front, laid over the plain wall behind
  g.face(0,L,O,sh-.1,H,0,c,c,surf);
  if(p.kind==='neeld'){
   // band over the shops, brick piers with raised quoins at the ends of the row, gutter
   g.box(0,L,0,O+.12,sh+.02,sh+.20,STN,1);const n=Math.max(3,Math.round(L/1.95)),bay=L/n,mid=p.o.ped?n/2:-9;
   for(let r=0;r<2;r++)for(let i=0;i<n;i++){const uc=(i+.5)*bay,wide=(i%3)===1,w=Math.min(bay-.75,wide?1.16:.84),y=sh+.98+r*2.72,h=1.42;win(uc,w,y,h,r*20+i);g.face(uc-w/2-.05,uc+w/2+.05,O+.014,y+h,y+h+.23,9,lum(c,.70),c);if(r===0)g.box(uc-.07,uc+.07,0,O+.045,y+h,y+h+.25,lum(c,.95))}
   if(p.o.ped){const m=L/2,w=1.9,y=H+.02;for(const e of[-1,1])for(let k=0;k<17;k++)g.box(m+e*w-.17-(k&1?.05:0),m+e*w+.17+(k&1?.05:0),0,O+.09,sh+.24+k*.335,sh+.24+k*.335+.315,lum(c,k&1?1.12:.94));
    g.tri([m-w-.25,O+.10,y-.02],[m+w+.25,O+.10,y-.02],[m,O+.10,y+1.25],[0,1,0],lum(c,.92));for(const e of[-1,1]){const a=g.P(m+e*(w+.42),O+.42,y-.12),b=g.P(m+e*(w+.42),-2.2,y-.12),q=g.P(m,-2.2,y+1.42),t=g.P(m,O+.42,y+1.42);f.part(e>0?[a,b,q,t]:[b,a,t,q],g.dir(e*.55,0,.83),9,K(p.tile),K(p.tile),2.6,2.4,{wk:4});const a2=g.P(m+e*(w+.42),O+.44,y-.34),t2=g.P(m,O+.44,y+1.18);f.part(e<0?[a2,t2,t,a]:[t2,a2,a,t],g.dir(0,1,0),9,IRON,IRON,1,1)}}
   for(const[q,u]of[[p.endA,.17],[p.endB,L-.17]])if(q)for(let k=0;k<18;k++)g.box(u-.17-(k&1?0:.0),u+.17,0,O+(k&1?.075:.045),sh+.24+k*.325,sh+.24+k*.325+.30,lum(c,k&1?1.1:.95));
   g.box(-.02,L+.02,0,.20,H-.22,H-.03,WHT,1);g.box(-.02,L+.02,.16,.30,H-.10,H+.02,BLKK)
  }else if(p.kind==='edw'){
   // Edwardian: a canted bay under a dentilled hood, two sashes above, stone corbels and ball finials on the party walls
   const y=sh+.42,h=1.62,n=Math.max(1,Math.round(L/6.6)),W=L/n;g.box(0,L,0,O+.10,sh+.02,sh+.14,STN,1);
   for(let k=0;k<n;k++){const m=(k+.5)*W,bw=Math.min(3.3,W*.58),a=m-bw/2,b=m+bw/2,o=.72,sp=.62;for(const[u0,o0,u1,o1,q]of[[a,0,a+sp,o,5],[a+sp,o,b-sp,o,6],[b-sp,o,b,0,7]]){g.side(u0,o0+O,u1,o1+O,y+.28,y+.28+h,5,WHT,WHT,{ww:.985,wh:.99,wk:5,seed:sd*20+q+k,n:1,H:9});g.side(u0,o0+O+.02,u1,o1+O+.02,y-.08,y+.28,9,p.o.white?c:WHT);g.side(u0,o0+O+.03,u1,o1+O+.03,y+.22,y+.30,9,STN)}
    if(p.o.white){// the bay runs up through the top floor and ends in a gable
     const y2=y+.28+h;for(const[u0,o0,u1,o1,q]of[[a,0,a+sp,o,8],[a+sp,o,b-sp,o,9],[b-sp,o,b,0,10]]){g.side(u0,o0+O,u1,o1+O,y2,y2+.72,9,c);g.side(u0,o0+O,u1,o1+O,y2+.72,y2+.72+1.35,5,WHT,WHT,{ww:.985,wh:.99,wk:5,seed:sd*20+q+k,n:1,H:9});g.side(u0,o0+O,u1,o1+O,y2+2.07,H+.05,9,c)}
     const A_=[a-.12,o+O+.1,H],B_=[b+.12,o+O+.1,H],T_=[m,o+O+.1,H+1.75];g.tri(A_,B_,T_,[0,1,0],c);g.box(m-.05,m+.05,o+O+.1,o+O+.2,H+1.6,H+2.25,BLKK);for(const e of[-1,1]){const P1=g.P(m+e*(bw/2+.3),o+O+.28,H-.18),P2=g.P(m+e*(bw/2+.3),-2.6,H-.18),P3_=g.P(m,-2.6,H+1.95),P4=g.P(m,o+O+.28,H+1.95),t=K(p.tile);f.part(e>0?[P1,P2,P3_,P4]:[P2,P1,P4,P3_],g.dir(e*.7,0,.7),9,t,t,3,2.6,{wk:4});const a2=g.P(m+e*(bw/2+.3),o+O+.29,H-.42),t2=g.P(m,o+O+.29,H+1.68);f.part(e<0?[a2,t2,P4,P1]:[t2,a2,P1,P4],g.dir(0,1,0),9,BLKK,BLKK,1,1)}
     for(const e of[-1,1])win(m+e*(bw/2+.62),.5,y2+.8,1.25,k*9+e,WHT,c)
    }else{g.box(a-.22,b+.22,0,o+O+.24,y+.28+h+.12,y+.28+h+.22,LEAD,1);g.box(a-.12,b+.12,0,o+O+.12,y+.28+h,y+.28+h+.13,WHT,1);for(let q=0;q<Math.floor((bw+.2)/.21);q++)g.box(a-.08+q*.21,a+.02+q*.21,o+O+.10,o+O+.20,y+.28+h+.03,y+.28+h+.12,WHT);
     for(const e of[-1,1]){const uc=m+e*bw*.27,w=1.02,y2=y+3.02;win(uc,w,y2,1.5,k*9+e+3);g.box(uc-w/2-.12,uc+w/2+.12,0,O+.05,y2+1.5,y2+1.72,STN,1)}}}
   g.box(-.02,L+.02,0,O+.14,H-.42,H-.30,lum(c,.8),1);if(!p.o.white)for(let k=0;k<Math.floor(L/.27);k++)g.box(k*.27+.08,k*.27+.19,O+.02,O+.16,H-.30,H-.17,WHT);g.box(-.02,L+.02,0,O+.24,H-.17,H,WHT,1);
   for(const u of[0,L]){g.box(u-.17,u+.17,0,O+.16,sh+.55,H+.1,lum(c,.97));g.box(u-.21,u+.21,0,O+.30,sh+.05,sh+.62,STN,1);g.box(u-.21,u+.21,0,O+.24,H-.35,H+.38,STN,1);for(let q=0;q<4;q++){const r=[.13,.19,.16,.06][q];g.box(u-r,u+r,O+.06-r,O+.06+r,H+.38+q*.10,H+.48+q*.10,STN)}}
  }else if(p.kind==='frame'){
   // 1950s: brick between white concrete frames, two storeys of window in each frame with a panel between
   const n=Math.max(1,Math.round(L/5.5)),W=L/n;g.box(0,L,0,O+.14,sh+.02,sh+.18,FRM,1);
   for(let k=0;k<n;k++){const F_=k%2?1:-1,m=(k+.5)*W-F_*W*.10+(F_<0?-W*.02:W*.02)-0,u=(k+.5)*W+F_*W*-.16,s0=(k+.5)*W+F_*W*.27,w=Math.min(1.9,W*.36),y=sh+.55;
    g.box(u-w/2-.24,u-w/2,0,O+.13,sh+.18,H-.95,FRM);g.box(u+w/2,u+w/2+.24,0,O+.13,sh+.18,H-.95,FRM);for(const[a,b]of[[y-.37,y],[y+1.42,y+2.62],[y+4.04,H-.95]])g.box(u-w/2,u+w/2,0,O+.09,a,b,FRM,1);g.box(u-w/2+.12,u+w/2-.12,0,O+.115,y+1.75,y+2.30,lum(FRM,1.04));
    for(const r of[0,1]){win(u,w,y+r*2.62,1.42,k*8+r,WHT,null);const y1=y+.42+r*2.62;g.box(s0-.62,s0+.62,0,O+.06,y1-.17,y1+1.0,FRM);g.face(s0-.42,s0+.42,O+.07,y1,y1+.83,5,WHT,WHT,{ww:.98,wh:.98,wk:2,seed:sd*9+r+k,n:1,H:5})}}
   for(const u of[0,L])g.box(u-.21,u+.21,0,O+.20,sh-.05,H+.16,FRM,1);g.box(-.02,L+.02,-.22,O+.10,H-.95,H+.03,FRM,1);g.box(-.02,L+.02,-.24,O+.13,H+.03,H+.09,lum(FRM,.8))
  }else if(p.kind==='step'){
   // 1930s: low brick parade, small white windows in threes, a parapet that steps up here and there
   const y=sh+.78,h=1.3;g.box(0,L,0,O+.08,sh+.02,sh+.14,STN,1);for(const[t,w]of[[.17,.62],[.5,1.35],[.83,.62]]){win(L*t,w,y,h,t*30);g.face(L*t-w/2-.05,L*t+w/2+.05,O+.014,y+h,y+h+.23,9,lum(c,.72),c)}
   if(p.o.ped){g.box(-.02,L+.02,-.24,O+.07,H-.45,H+.50,c);g.box(-.10,L+.10,-.28,O+.18,H+.10,H+.22,lum(STN,.9),1);g.box(L*.2,L*.8,-.24,O+.07,H+.5,H+.78,c);g.box(-.04,L+.04,-.26,O+.11,H+.50,H+.56,STN);g.box(L*.2-.04,L*.8+.04,-.26,O+.11,H+.78,H+.84,STN)}else g.box(-.01,L+.01,-.25,O+.09,H-.02,H+.06,STN,1);g.box(0,L,0,O+.03,H-.55,H-.47,lum(c,.8))
  }else if(p.kind==='bridge'){
   // 1930s red brick: round white heads over the first-floor windows, plain sashes above, a gabled bay standing forward
   const n=Math.max(1,Math.round(L/2.75)),bay=L/n,m=p.o.ped?Math.floor(n/2):-1;g.box(0,L,0,O+.12,sh+.02,sh+.16,STN,1);
   for(let i=0;i<n;i++){const uc=(i+.5)*bay;if(i===m)continue;win(uc,1.15,sh+.72,1.30,i);arch(uc,.60,.62,sh+2.02,10,WHT,WHT,WHT);arch(uc,.62,.84,sh+2.02,13,lum(c,.78),lum(c,.92),null);win(uc,1.15,sh+3.55,1.25,i+20);g.face(uc-.62,uc+.62,O+.014,sh+4.80,sh+5.02,9,lum(c,.75),c)}
   if(m>=0){const uc=(m+.5)*bay,w=1.75,o=.55;g.box(uc-w,uc+w,0,o,sh+.2,H+.2,c,1);g.brk(uc-w,uc+w,0,o+.02,sh+.2,H+.2,c);for(const r of[0,1]){const y=sh+.72+r*2.75;g.face(uc-.95,uc+.95,o+.05,y,y+1.35,5,WHT,WHT,{ww:.985,wh:.99,wk:5,seed:sd*9+r,n:1,H:6});g.box(uc-1.05,uc+1.05,o,o+.14,y-.10,y,STN,1)}g.box(uc-.95,uc+.95,o,o+.06,sh+2.15,sh+3.35,K('#a9a38f'));const y=H+.2,T_=[uc,o+.03,y+1.9];g.tri([uc-w,o+.03,y],[uc+w,o+.03,y],T_,[0,1,0],c);for(const e of[-1,1]){const a=g.P(uc+e*(w+.2),o+.12,y-.15),b=g.P(uc+e*(w+.2),-3.2,y-.15),q=g.P(uc,-3.2,y+2.02),t=g.P(uc,o+.12,y+2.02),k=K(p.tile);f.part(e>0?[a,b,q,t]:[b,a,t,q],g.dir(e*.7,0,.7),9,k,k,3.6,2.9,{wk:4});g.side(e>0?uc+w:uc-w,e>0?o:0,e>0?uc+w:uc-w,e>0?0:o,H,H+.2,9,c)}}
   g.box(-.02,L+.02,0,.22,H-.20,H-.03,BLKK,1)
  }else if(p.kind==='tudor'){
   // 1920s: rendered, a jettied gable with black timbers over a wide bay, a plain window beside it
   const F_=p.id%2?1:-1,m=L/2+F_*L*.17,bw=L*.60,y=sh+.62,h=1.35,o=.55,a=m-bw/2,b=m+bw/2,yb=H-.12,gh=Math.min(2.1,bw*.55);g.box(0,L,0,O+.10,sh+.02,sh+.16,lum(c,.9),1);
   g.side(a+.25,O,a+.6,o,y,y+h,5,WHT,WHT,{ww:.98,wh:.99,wk:5,seed:sd*7,n:1,H:5});g.side(a+.6,o,b-.6,o,y,y+h,5,WHT,WHT,{ww:.985,wh:.99,wk:5,seed:sd*7+1,n:1,H:6});g.side(b-.6,o,b-.25,O,y,y+h,5,WHT,WHT,{ww:.98,wh:.99,wk:5,seed:sd*7+2,n:1,H:5});for(const[u0,o0,u1,o1]of[[a+.25,O,a+.6,o],[a+.6,o,b-.6,o],[b-.6,o,b-.25,O]]){g.side(u0,o0,u1,o1,sh+.16,y,9,c);g.side(u0,o0,u1,o1,y+h,yb+.05,9,c)}
   win(m-F_*(bw/2+(L-bw)*.30),.95,y+.1,1.2,9,WHT,lum(c,.88));
   g.box(a-.05,b+.05,0,o+.16,yb,yb+.16,BLKK,1);g.tri([a,o+.10,yb+.14],[b,o+.10,yb+.14],[m,o+.10,yb+.14+gh],[0,1,0],c);for(let k=-3;k<=3;k++){const u=m+k*bw*.125,hh=gh*(1-Math.abs(k)*.25);if(hh>.3)g.box(u-.055,u+.055,o+.10,o+.14,yb+.16,yb+.10+hh,BLKK)}
   for(const e of[-1,1]){const x=e>0?b:a,A1=g.P(x+e*.2,o+.30,yb+.02),B1=g.P(x+e*.2,-3.0,yb+.02),C1=g.P(m,-3.0,yb+gh+.24),D1=g.P(m,o+.30,yb+gh+.24),k=K(p.tile);f.part(e>0?[A1,B1,C1,D1]:[B1,A1,D1,C1],g.dir(e*.65,0,.75),9,k,k,3.4,2.6,{wk:4});const a2=g.P(x+e*.2,o+.31,yb-.18),d2=g.P(m,o+.31,yb+gh+.02);f.part(e<0?[a2,d2,D1,A1]:[d2,a2,A1,D1],g.dir(0,1,0),9,BLKK,BLKK,1,1)}
   g.box(-.02,L+.02,0,.24,H-.18,H-.02,WHT,1)
  }else if(p.kind==='flat'){
   const m=L/2,y=sh+.85;g.box(0,L,0,O+.14,sh+.02,sh+.20,lum(c,.94),1);win(m,1.5,y,1.35,1,WHT,lum(c,.9));for(const e of[-1,1]){g.box(m+e*1.02-.13,m+e*1.02+.13,0,O+.05,y,y+1.35,K('#33383b'));g.box(m+e*1.35-.10,m+e*1.35+.10,0,O+.08,y-.1,y+1.7,lum(c,1.02))}g.box(m-1.45,m+1.45,0,O+.10,y+1.55,y+1.72,lum(c,1.02),1);
   g.box(-.01,L+.01,-.25,O+.16,H-.55,H-.40,lum(c,1.02),1);g.box(-.01,L+.01,-.25,O+.08,H-.02,H+.07,lum(c,.8),1)
  }else if(p.kind==='mans'){
   const n=3,bay=L/n,w4=!!p.o.white,w=w4?.95:2.0,fc=w4?GRF:K('#4a4038');for(let q=0;q<(w4?2:1);q++)for(let i=0;i<n;i++)win((i+.5)*bay,Math.min(w,bay-.8),sh+.85+q*2.85,w4?1.2:1.62,q*7+i,fc,w4?lum(c,.9):lum(c,.85));g.box(0,L,0,O+.06,sh+.02,sh+.16,w4?lum(c,.9):FRM,1);
   g.box(-.05,L+.05,-.3,O+.22,H-.14,H+.03,BLKK,1);const mh=2.35,mo=-1.25;g.slope(-.02,L+.02,O+.05,H,mo,H+mh,SLT,9,SLT,{wk:4});R.quad(g.P(0,mo,H+mh),g.P(L,mo,H+mh),g.P(L,-p.dep,H+mh),g.P(0,-p.dep,H+mh),K('#6b6d6e'));for(const u of[0,L]){g.tri([u,O+.05,H],[u,mo,H],[u,mo,H+mh],[u?1:-1,0,0],w4?c:SLT);g.side(u,mo,u,-p.dep,H,H+mh,9,w4?c:lum(c,.9));g.side(u,-p.dep,u,mo,H,H+mh,9,w4?c:lum(c,.9));g.box(u-.2,u+.2,-1.5,-.7,H+mh-.3,H+mh+.55,w4?c:lum(c,.9))}{const q=BAT(f,B[0]-nx*p.dep,B[1]-nn*p.dep,-ux,-un,gy);q.face(0,L,0,H,H+mh,0,c,c,surf)}
   for(let i=0;i<n;i++){const uc=(i+.5)*bay,d=w4?1.1:2.2;g.box(uc-d/2-.14,uc+d/2+.14,-1.2,-.02,H+.35,H+2.0,SLT);g.face(uc-d/2,uc+d/2,-.005,H+.45,H+1.85,5,fc,fc,{ww:.98,wh:.98,wk:0,seed:sd*5+i,n:1,H:5});g.box(uc-d/2-.24,uc+d/2+.24,-1.3,.08,H+2.0,H+2.10,GRF,1)}
  }else if(p.kind==='oriel'){
   // white paint and black trim, an oriel under a little spire between two pedimented windows
   const m=L*.52,B0=BLKK,y=sh+.72,h=1.62;g.box(0,L,0,O+.12,sh+.02,sh+.18,WHT,1);g.box(0,L,0,O+.05,y+h+.10,y+h+.24,B0);
   for(const[u,w,k]of[[L*.20,1.55,1],[L*.83,1.05,2]]){win(u,w,y,h,k,WHT,WHT);for(const e of[-1,1])g.box(u+e*w/2-.05,u+e*w/2+.05,0,O+.05,y-.05,y+h+.1,B0);g.box(u-w/2-.1,u+w/2+.1,0,O+.07,y-.12,y-.03,B0,1);g.tri([u-w/2-.22,O+.09,y+h+.22],[u+w/2+.22,O+.09,y+h+.22],[u,O+.09,y+h+.62],[0,1,0],B0);g.box(u-.13,u+.13,0,O+.12,y+h+.55,y+h+.74,B0)}
   const a=m-1.25,b=m+1.25,o=.62,sp=.5;for(const[u0,o0,u1,o1,k]of[[a,0,a+sp,o,5],[a+sp,o,b-sp,o,6],[b-sp,o,b,0,7]]){g.side(u0,o0+O,u1,o1+O,y,y+h,5,WHT,WHT,{ww:.985,wh:.99,wk:5,seed:sd*20+k,n:1,H:9});g.side(u0,o0+O+.02,u1,o1+O+.02,y-.38,y-.04,9,WHT);g.side(u0,o0+O+.03,u1,o1+O+.03,y+h-.02,y+h+.20,9,B0)}
   g.slope(a+sp,b-sp,o+O,y-.38,0,y-.95,lum(WHT,.8));const T_=[m,.15,y+h+1.75],Q=[[a-.08,.04,y+h+.18],[a+sp-.05,o+O+.12,y+h+.18],[b-sp+.05,o+O+.12,y+h+.18],[b+.08,.04,y+h+.18]];for(let i=0;i<3;i++)g.tri(Q[i],Q[i+1],T_,[i-1,i===1?.9:.4,.45],lum(K('#33363b'),i===1?1:.85));g.box(m-.05,m+.05,.1,.2,y+h+1.7,y+h+2.15,B0);
   g.box(0,L,0,O+.14,H-.30,H-.02,B0,1);g.box(m-1.7,m+1.7,-.2,O+.06,H,H+.72,WHT);g.box(m-1.8,m+1.8,-.25,O+.12,H+.72,H+.86,B0,1);for(const e of[-1.7,1.7])g.box(m+e-.12,m+e+.12,-.25,O+.12,H,H+.8,B0)
  }else if(p.kind==='archr'){
   // red paint, two half-round windows with striped arches
   g.box(0,L,0,O+.09,sh+.06,sh+.20,lum(c,.8),1);for(const uc of[L*.28,L*.74]){win(uc,1.35,sh+.62,1.15,uc*5,WHT,CRM);arch(uc,.675,1.14,sh+1.77,13,c,CRM,GLZ);for(const t of[.8,1.57,2.34]){const e=g.P(uc-Math.cos(t)*.66,O+.045,sh+1.77+Math.sin(t)*.66),s=g.P(uc,O+.045,sh+1.77),k=[ux*.02,.0,un*.02];f.part([[s[0]-k[0],s[1],s[2]-k[2]],[s[0]+k[0],s[1],s[2]+k[2]],[e[0]+k[0],e[1],e[2]+k[2]],[e[0]-k[0],e[1],e[2]-k[2]]],g.dir(0,1,0),9,WHT,WHT,1,1)}for(const e of[-1,1])for(let k=0;k<4;k++)g.box(uc+e*.90-.22,uc+e*.90+.22,0,O+.025,sh+.62+k*.29,sh+.62+k*.29+.25,k&1?CRM:lum(c,1.05))}
   g.box(0,L,0,O+.035,sh+1.60,sh+1.74,CRM);g.box(-.01,L+.01,-.25,O+.12,H-.16,H+.04,c,1);for(const u of[.13,L*.51,L-.13])g.box(u-.12,u+.12,0,O+.06,sh+.2,H-.16,lum(c,1.08))}
  if(p.o.door){const u=p.o.door*L,dc=paint?WHT:lum(c,.8);g.box(u-.52,u+.52,0,.10,-.1,2.35,paint?WHT:lum(c,.9));g.face(u-.42,u+.42,.115,0,2.12,10,dc,WHT,{seed:sd});g.box(u-.55,u+.55,0,.5,-.4,.03,STN)}
  // piers between the shops, down to the pavement
  for(const u of[0,L]){g.box(u-.11,u+.11,0,.30,-.6,sh+.02,p.kind==='archr'?c:paint||p.kind==='frame'?FRM:lum(c,.92));g.box(u-.14,u+.14,0,.46,sh-.72,sh+.04,p.kind==='archr'?lum(c,.9):STN,1)}
  /* roof: ridge half way back, following the plot's own side walls so a curved row closes up */
  if(!/flat|frame|step|mans/.test(p.kind)){const tc=K(p.tile),d=p.dep,hR=Math.min(3.6,d*.40),y0=gy+H-.04,P=(e,o,y)=>{const Q=e?B:A,q=e?p.dB:p.dA;return[Q[0]+q[0]*o,y,-(Q[1]+q[1]*o)]},ov=-.32,hipA=p.endA&&p.kind==='neeld'?2.4:0,hipB=p.endB&&p.kind==='neeld'?2.4:0,rA=P(0,d/2,y0+hR),rB=P(1,d/2,y0+hR),rl=Math.hypot(rB[0]-rA[0],rB[2]-rA[2])||1,sA=rA.map((v,i)=>i===1?v:v+(rB[i]-v)*Math.min(.4,hipA/rl)),sB=rB.map((v,i)=>i===1?v:v+(rA[i]-v)*Math.min(.4,hipB/rl)),yo=y0+ov*hR/(d/2);
   const a0=P(0,ov,yo),b0=P(1,ov,yo),a1=P(0,d-ov,yo),b1=P(1,d-ov,yo);R.quad(a0,b0,sB,sA,tc);R.quad(b1,a1,sA,sB,tc);if(hipA)R.tri(a1,a0,sA,tc);else{R.tri(P(0,0,y0),P(0,d/2,y0+hR-.05),P(0,d,y0),c);R.tri(P(0,0,y0),P(0,d,y0),P(0,d/2,y0+hR-.05),c)}if(hipB)R.tri(b0,b1,sB,tc);else{R.tri(P(1,0,y0),P(1,d/2,y0+hR-.05),P(1,d,y0),c);R.tri(P(1,0,y0),P(1,d,y0),P(1,d/2,y0+hR-.05),c)}
   // ridge tiles
   {const N=[0,1,0],w=.13,k=[-(sB[2]-sA[2])/rl*w,0,(sB[0]-sA[0])/rl*w];for(const e of[-1,1])R.quad([sA[0]+k[0]*e,sA[1]-.01,sA[2]+k[2]*e],[sB[0]+k[0]*e,sB[1]-.01,sB[2]+k[2]*e],[sB[0],sB[1]+.10,sB[2]],[sA[0],sA[1]+.10,sA[2]],lum(tc,.8))}
   // rooflights
   if(R1(4)>.45)for(const t of[.3,.68]){const Q=(s,o)=>{const a=P(0,o,y0+hR*o/(d/2)+.06),b=P(1,o,y0+hR*o/(d/2)+.06);return a.map((v,i)=>v+(b[i]-v)*s)},s0=t-.38/L,s1=t+.38/L,q=[Q(s0,d*.20),Q(s1,d*.20),Q(s1,d*.33),Q(s0,d*.33)];R.quad(...q,K('#9fb2bb'))}
   // stack on the wall between neighbours, pots, an aerial
   if(/neeld|edw|bridge|tudor/.test(p.kind)?!p.endB||R1(5)>.4:true){const Q=P(1,d*.5,0),s=BAT(f,Q[0]-ux*(p.endB?1.1:0),-Q[2]-un*(p.endB?1.1:0),ux,un,y0+hR),bk=K(paint?'#6d4537':p.c);s.brk(-.46,.46,-.62,.62,-1.4,1.05,lum(bk,.95));s.box(-.54,.54,-.70,.70,1.05,1.22,lum(bk,.75));for(const o of[-.42,0,.42])s.box(-.12,.12,o-.12,o+.12,1.22,1.62,lum(POT,.8+.4*R1(o+9)));
    if(R1(6)>.35){s.box(.47,.51,.3,.34,.2,2.9,GRY);s.box(-.2,1.2,.31,.33,2.78,2.80,GRY);for(let k=0;k<8;k++)s.box(-.16+k*.17,-.145+k*.17,.02,.62-k*.03,2.785,2.80,GRY)}}
  }else if(p.kind!=='mans'){// flat roof: a parapet, a tank room, extract ducts and an aerial
   const s=BAT(f,(A[0]+B[0])/2-nx*3,(A[1]+B[1])/2-nn*3,ux,un,gy+H-.9);s.box(-L/2+.2,L/2-.2,2.72,2.95,0,.86,lum(c,.8));if(R1(7)>.5)s.box(-1,.6,-2,-.4,0,1.5,GRY);if(R1(8)>.3){s.box(.9,.94,0,.04,0,3.4,GRY);s.box(.3,1.6,.01,.03,3.3,3.32,GRY);for(let k=0;k<7;k++)s.box(.34+k*.18,.355+k*.18,-.3,.34,3.305,3.32,GRY)}}
  /* what collects on such a front: downpipe, cables, dishes, alarm box, air conditioner, a lamp */
  g.box(L-.10,L-.02,O+.02,O+.11,sh+.2,H-.15,p.kind==='neeld'?IRON:WHT);g.box(L-.17,L+.05,O+.02,O+.20,H-.52,H-.30,p.kind==='neeld'?IRON:WHT);
  {let u=0;const y=sh+.42;for(let k=0;k<6;k++){const a=k/6*L,b=(k+1)/6*L,ya=y+.05*Math.sin(k*1.7+sd*9),yb=y+.05*Math.sin((k+1)*1.7+sd*9),q=[[a,O+.02,ya],[b,O+.02,yb],[b,O+.02,yb+.022],[a,O+.02,ya+.022]].map(v=>g.P(...v));f.part(q,g.dir(0,1,0),9,IRON,IRON,1,1)}g.box(L*.36,L*.36+.02,O+.01,O+.03,y,sh+2.6,IRON)}
  const dish=(u,y,r=.33)=>{const q=[u,O+.44,y];for(let i=0;i<9;i++){const a=i*.698,b=a+.698,P=t=>[u+Math.cos(t)*r,O+.34+Math.sin(t)*.10,y+Math.sin(t)*r];g.tri([u,O+.24,y-.02],P(a),P(b),[0,1,.15],R1(12)>.4?K('#4a4c4f'):K('#a9aaa6'))}g.box(u-.02,u+.02,O,O+.3,y-.05,y,IRON);g.box(u-.015,u+.015,O+.24,O+.62,y-.17,y-.145,IRON);g.box(u-.045,u+.045,O+.58,O+.68,y-.18,y-.09,GRY)};
  const nd=R1(13)*3|0;for(let k=0;k<nd;k++)dish(L*(.12+.76*R1(20+k)),sh+(R1(23+k)>.5?.62:p.lv>2?3.25:.62));
  if(R1(14)>.35){const u=L*.93;g.box(u-.15,u+.15,O,O+.10,sh+.75,sh+1.12,R1(15)>.5?WHT:K('#25508f'));g.box(u-.05,u+.05,O+.1,O+.13,sh+.68,sh+.75,K('#3a78c9'))}
  if(R1(16)>.62){const u=L*(R1(17)>.5?.5:.08)+.4;g.box(u-.42,u+.42,O,O+.32,sh+.24,sh+.80,K('#d6d5cf'),1);for(let i=0;i<12;i++){const P=t=>g.P(u-.12+Math.cos(t)*.22,O+.325,sh+.52+Math.sin(t)*.22),a=i*.5236;f.part([g.P(u-.12,O+.325,sh+.52),g.P(u-.12,O+.325,sh+.52),P(a+.5236),P(a)],g.dir(0,1,0),9,i&1?IRON:LEAD,IRON,1,1)}}
 }}
