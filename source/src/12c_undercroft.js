/* ---------- under the podium at street level, after p026: round concrete columns with teal wayfinding bands, downstand beams, service trays and pipes, strip lights, steel rails round the daylight openings ---------- */
{const{Kit,at}=STREETKIT,K_=new Kit(),f=at(K_,0,0,0,0),CC=K('#aaa69c'),CD=K('#8f8b82'),TE=K('#1f9d98'),MT=[.8,0,0,0],INX=K('#a4a6a6'),GY=K('#6e7375'),top=ST1-.03,g=(x,n)=>hT(x,n),X0=-23,X1=13,N0=150.6,N1=189.6,S0=x=>x<-12||x>7?167.4:N0/* there is nothing over the openings */;
 for(const n of[155,168.2,177,187.4]){const w=n<160/* between the two openings */;f.box(w?-3:(X0+X1)/2,top-.95,-n,w?20:X1-X0,.95,1.0,CD,MT,{b:.04});for(const x of[-20.5,-11.5,-2.5,6.5,11.6]){if(x>7&&n>180||w&&(x<-13||x>7))continue;const y=g(x,n);f.cyl([x,y,-n],[x,top-.9,-n],.52,CC,MT,{s:24});f.cyl([x,y,-n],[x,y+.14,-n],.56,K('#4c4b48'),MT,{s:24});f.cyl([x,top-1.12,-n],[x,top-.94,-n],.60,CD,MT,{s:24});if(x!==11.6)f.cyl([x,y+1.75,-n],[x,y+3.35,-n],.53,TE,[.5,0,.05,0],{s:24,o:1});for(const u of[0,.8,-.8])PLOB.push([x,n,.62,undefined,1])}}
 for(const x of[-16,-7,2]){const a=S0(x);f.box(x,top-.55,-(a+N1)/2,.55,.55,N1-a,CD,MT,{b:.03})}
 // cable trays on drop rods, a duct, sprinkler main with heads, drain pipes down the columns
 for(const x of[-18.4,-4.6]){const N0=S0(x);f.box(x,top-1.45,-(N0+N1)/2,.62,.012,N1-N0,K('#9fa4a5'),SK_GAL);for(const e of[-1,1])f.box(x+e*.31,top-1.45,-(N0+N1)/2,.012,.09,N1-N0,K('#9fa4a5'),SK_GAL);for(let k=0;k<6;k++)f.cyl([x-.24+k*.095,top-1.40,-N0],[x-.24+k*.095,top-1.40,-N1],.026,K(k%3?'#26282a':'#5b5f61'),SK_PAINT,{s:5,o:1});for(let n=N0+1;n<N1;n+=2.4)for(const e of[-.33,.33])f.cyl([x+e,top-1.45,-n],[x+e,top,-n],.007,INX,SK_GAL,{s:4,o:1})}
 {const N0=S0(-13.4);f.box(-13.4,top-1.62,-(N0+N1)/2,.95,.55,N1-N0,K('#b3b8b9'),[.4,.7,0,0],{b:.01});for(let n=N0;n<N1;n+=1.5)f.box(-13.4,top-1.645,-n,1.01,.60,.04,K('#9ba1a3'),[.4,.7,0,0])}
 f.cyl([-9.2,top-1.15,-N0],[-9.2,top-1.15,-N1],.075,K('#a3232a'),SK_PAINT,{s:10,o:1});for(let n=N0+2;n<N1;n+=3){f.cyl([-9.2,top-1.15,-n],[4.8,top-1.15,-n],.028,K('#a3232a'),SK_PAINT,{s:6,o:1});for(let x=-8;x<5;x+=3)f.cyl([x,top-1.15,-n],[x,top-1.27,-n],.014,INX,SK_GAL,{s:5})}
 for(const x of[4.4,4.75])f.cyl([x,top-1.3,-N0],[x,top-1.3,-N1],.09,K('#7f8587'),SK_PAINT,{s:10,o:1});
 for(const x of[-11.5,-2.5,6.5])f.cyl([x+.6,g(x,168.2),-168.2],[x+.6,top-1,-168.2],.055,GY,SK_PAINT,{s:8});
 // strip lights
 for(const x of[-21.3,-10.6,-.6,8.6])for(let n=S0(x)+1.9;n<189;n+=4.4){f.box(x,top-1.02,-n,.16,.09,1.5,K('#c9cdce'),SK_PAINT);f.box(x,top-1.045,-n,.12,.03,1.42,K('#fff3da'),SK_LITE)}
 // edge upstand, seen as the thick curved lip of the opening
 for(const x of[X0+.05,X1-.05])f.box(x,top-1.35,-(167.4+N1)/2,.35,1.35,N1-167.4,CC,MT,{b:.06});
 // and one row of the same columns under the rest of the terrace
 for(const x of[-116,-104,-92,-80,-68,-56,-44,36,48,60,72,84,96,108]){const n=(alongX(TERS,x)+alongX(TERN,x))/2,y=g(x,n);f.cyl([x,y,-n],[x,POD-1.2,-n],.52,CC,MT,{s:20,o:1});f.cyl([x,y,-n],[x,y+.14,-n],.56,K('#4c4b48'),MT,{s:20});PLOB.push([x,n,.62,undefined,1])}
 // steel post-and-rail along both sides
 for(const x of[X0-.6,X1+.6])for(let n=168;n<187;n+=2.4){const y=g(x,n),y2=g(x,n+2.4);f.box(x,y,-n,.045,1.12,.11,INX,SK_STL,{b:.008});for(const h of[.35,.68])f.cyl([x,y+h,-n],[x,y2+h,-n-2.4],.018,INX,SK_STL,{s:6,o:1});f.cyl([x,y+1.12,-n],[x,y2+1.12,-n-2.4],.026,INX,SK_STL,{s:8,o:1});for(let q=0;q<2.4;q+=.8)PLOB.push([x,n+q,.3,undefined,1])}
 K_.mesh();
 // light under there after dark
 {const L=U.uLight.value,im=L.image,c=im.getContext('2d'),k=im.width/GW;c.save();c.globalCompositeOperation='lighter';for(let x=-19;x<12;x+=9)for(let n=155;n<190;n+=9){const X=(x-TR.x0)*k,Y=(TR.n0-n)*k,r=8*k,G=c.createRadialGradient(X,Y,0,X,Y,r);G.addColorStop(0,'rgba(255,236,206,.34)');G.addColorStop(1,'rgba(255,236,206,0)');c.fillStyle=G;c.fillRect(X-r,Y-r,2*r,2*r)}c.restore();L.needsUpdate=true}}
