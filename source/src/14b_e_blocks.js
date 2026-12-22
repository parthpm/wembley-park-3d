/* ---------- the low block west of the Arena: gravel roof north and south, ball court in the middle, a strip of lawn with loungers, a green canopy over the lane (aerial of August 2025; laser survey) ---------- */
{const y=11.75,W_=KM('#d9d7cf','conc'),GV=KM('#8d7a63','soil'),CT=KM('#2f4a48','rubber'),LW=KM('#4d7a36','sward'),CN=KM('#5f7a74','glass'),ST=KM('#3c4144','paint'),WH=KM('#e9e8e2','paint');
 const f=kFrame(-309.9,227.7,0,y),HX=11.7,HN=34.7;
 for(const[u,w,du,dw]of[[0,-HN+.16,2*HX,.32],[0,HN-.16,2*HX,.32],[-HX+.16,0,.32,2*HN],[HX-.16,0,.32,2*HN]])f.box(u,w,-.05,du,dw,1.1,W_);
 f.box(0,-26,0,22.6,17,.06,GV);f.box(0,26.4,0,22.6,16.2,.06,GV);f.box(8.6,.5,0,5.6,35.4,.06,GV);f.box(-9,.2,0,4.6,34.6,.09,LW);f.box(-.4,.2,0,12.6,34.6,.08,CT);
 // the court: lines, goals and a ball-stop fence
 for(const[u,w,du,dw]of[[-.4,-16.6,12,.08],[-.4,17,12,.08],[-6.4,.2,.08,33.6],[5.6,.2,.08,33.6],[-.4,.2,12,.08]])f.box(u,w,.085,du,dw,.006,WH);for(const s of[-1,1]){f.rod(-1.9,.2+s*16.2,0,-1.9,.2+s*16.2,2,.04,WH,6);f.rod(1.1,.2+s*16.2,0,1.1,.2+s*16.2,2,.04,WH,6);f.rod(-1.9,.2+s*16.2,2,1.1,.2+s*16.2,2,.04,WH,6)}
 for(const u of[-6.8,6])for(let w=-17.2;w<=17.7;w+=3.49)f.rod(u,w,0,u,w,3.4,.035,ST,6);for(const w of[-17.2,17.6])for(let u=-3.6;u<4;u+=3.2)f.rod(u,w,0,u,w,3.4,.035,ST,6);const NT=KM('#33383a','mesh');for(const u of[-6.8,6]){f.quad([u,-17.2,.05],[u,17.6,.05],[u,17.6,3.4],[u,-17.2,3.4],NT);f.rod(u,-17.2,3.4,u,17.6,3.4,.025,ST,5)}for(const w of[-17.2,17.6]){f.quad([-6.8,w,.05],[6,w,.05],[6,w,3.4],[-6.8,w,3.4],NT);f.rod(-6.8,w,3.4,6,w,3.4,.025,ST,5)}
 // roof lights, plant, loungers, planters
 for(const[u,w,l]of[[9,12,5],[9.2,-6,3.4],[-4,30,2.4],[3,-30,2.4]])f.box(u,w,.05,1.3,l,.5,KM('#aebcc0','glass'));for(const[u,w]of[[3,29],[-1,27],[5,-24],[-3,-22]])f.box(u,w,.05,1.6,1.1,1.1,KM('#b4b8b8','galv'));
 for(let i=0;i<8;i++){const w=-15+i*4.1,u=-9+(i%3-1)*.9;f.box(u,w,.09,.62,1.8,.26,i%2?KM('#d7cfbc','cloth'):KM('#8b6f52','wood'));if(i%3===0){f.box(u+1.3,w+.8,.09,1.2,.5,.5,KM('#6d5a45','wood'));for(let k=0;k<3;k++)BUSH.push([f.X(u+.9+k*.4,w+.8),f.N(u+.9+k*.4,w+.8),.7,.7,y+.55,[0,1,5][k]])}}
 // canopy over the lane, on steel frames
 const g=kFrame(-294.3,227.6,0,7.6);for(let i=0;i<=8;i++){const w=-18.6+i*4.65;for(const u of[-3.2,3.2])if(u>0||i%2===0){g.box(u,w,0,.16,.16,4.3,ST);if(u>0)g.ob(u,w,.2)}g.box(0,w,4.3,6.9,.14,.22,ST)}g.quad([-3.6,-19.2,4.56],[3.6,-19.2,4.70],[3.6,19.2,4.70],[-3.6,19.2,4.56],CN);g.quad([-3.6,19.2,4.54],[3.6,19.2,4.68],[3.6,-19.2,4.68],[-3.6,-19.2,4.54],CN)}
/* ---------- Harrow Road by the carpet shop: bollards along the kerb, rolls and offcuts put out on the pavement ---------- */
{const S=WALLS.filter(w=>{const L=Math.hypot(w[2]-w[0],w[3]-w[1]),x=(w[0]+w[2])/2,n=(w[1]+w[3])/2;return L>3.5&&x>-392&&x<-338&&n<-328&&n>-392&&free(x+(w[3]-w[1])/L*3,n-(w[2]-w[0])/L*3,.5)&&roadD(x+(w[3]-w[1])/L*9,n-(w[2]-w[0])/L*9)<4});let q=0;
 for(const w of S){const L=Math.hypot(w[2]-w[0],w[3]-w[1]),ux=(w[2]-w[0])/L,un=(w[3]-w[1])/L,nx=un,nn=-ux;for(let t=.8;t<L;t+=1.7){let d=1;while(d<14&&roadD(w[0]+ux*t+nx*d,w[1]+un*t+nn*d)>.75)d+=.3;if(d<13.5)setDown('bollard',w[0]+ux*t+nx*d,w[1]+un*t+nn*d,0,{p:-9,r:-9,f:.2,g:.6,any:1})}}}
