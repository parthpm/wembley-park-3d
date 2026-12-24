/* ---------- where the map ends ----------
   Wembley Park as its own edges draw it: Empire Way and Wembley Hill Road in the west, the railway with the White Horse Bridge in the south, First Way in the east, the brook and the station in the north.
   One rides and flies EDGE metres beyond that line, and up to TOP metres high; what lies further out is there to be looked at. at(x,n): how far outside the line (0 inside), and which way it is back */
const AREA={EDGE:100,TOP:250,ring:[[-70,850],[60,850],[110,700],[250,655],[290,570],[370,520],[385,430],[305,330],[305,50],[240,-40],[120,-200],[-430,-235],[-470,-150],[-475,-10],[-455,110],[-400,240],[-345,340],[-310,470],[-230,570],[-150,690]],o:[0,0,0],
 at(x,n){const R=AREA.ring,o=AREA.o;let ins=false,m=1e18,X=x,N=n;for(let i=0,j=R.length-1;i<R.length;j=i++){const a=R[i],c=R[j],ux=c[0]-a[0],un=c[1]-a[1];if(a[1]>n!==c[1]>n&&x<ux*(n-a[1])/un+a[0])ins=!ins;const t=Math.max(0,Math.min(1,((x-a[0])*ux+(n-a[1])*un)/(ux*ux+un*un))),px=a[0]+ux*t,pn=a[1]+un*t,d=(x-px)**2+(n-pn)**2;if(d<m){m=d;X=px;N=pn}}
  if(ins){o[0]=o[1]=o[2]=0;return o}const d=Math.sqrt(m);o[0]=d;o[1]=(X-x)/(d||1);o[2]=(N-n)/(d||1);return o},
 far:(x,n)=>AREA.at(x,n)[0],
 /* the same to within 15 m, for tens of thousands of things: worked out once for each square of 20 m.
    gone(x,n,m): even from the furthest place an eye can reach, EDGE outside the line, this is more than m metres away. Then what is not to be seen from there is not made */
 G:new Int16Array(40000).fill(-1),out(x,n){const i=Math.floor(x/20)+100,j=Math.floor(n/20)+100;if(i<0||j<0||i>199||j>199)return 9999;const k=i*200+j;let v=AREA.G[k];if(v<0)v=AREA.G[k]=Math.round(AREA.at(i*20-1990,j*20-1990)[0]);return v},gone:(x,n,m)=>AREA.out(x,n)>AREA.EDGE+m,/* the nearest place not further out than m */
 pull(x,n,m){const q=AREA.at(x,n),e=q[0]-m;return e>0?[x+q[1]*e,n+q[2]*e]:[x,n]},
 /* the outline EDGE metres out, for a canvas on which X and Y place a point and one metre is z */
 path(g,X,Y){g.beginPath();AREA.ring.forEach((p,i)=>g[i?'lineTo':'moveTo'](X(p[0]),Y(p[1])));g.closePath();g.lineJoin='round'},
 /* on a map: what lies outside in a grey veil, and a golden line round the rest */
 shade(g,W,H,X,Y,z){const c=document.createElement('canvas');c.width=W;c.height=H;const k=c.getContext('2d'),w=2*AREA.EDGE*z,all=e=>{AREA.path(k,X,Y);k.lineWidth=w+e;k.fill();k.stroke()};k.fillStyle=k.strokeStyle='rgba(93,98,103,.62)';k.fillRect(0,0,W,H);k.fillStyle=k.strokeStyle='#ffb81f';all(7*z);k.globalCompositeOperation='destination-out';all(0);g.drawImage(c,0,0);c.width=c.height=0}};
