/* ---------- London Designer Outlet: which unit is where ----------
   Unit numbers, levels and order along each front: the centre's own store guide, November 2026 (londondesigneroutlet.com, "Centre Map" PDF).
   The laser map had draped the upper walkways over the roofs (up to 31 m); they are taken out here and built as level galleries in 16c_shops.js.
   Shops in the covered east-west mall appear in 16c_shops. Units on other internal malls are left off the outside walls. */
D.ribs=D.ribs.filter(r=>!(r.c==='footway'&&r.p.every((v,i)=>i%2?v>91&&v<121:v>-385&&v<-230)));
// name, x, n, kind, width, level (0 ground, 1 and 2 up), 1 = under a gallery
const OUTLET=[
 // units 16 to 11, then 10 to 5A and TGI Fridays: north side of the ground-level street, west to east
 ['Timberland',-320.6,107.1,'shoes',9.4,0,1],['Converse',-311.4,107.3,'shoes',8,0,1],['New Balance',-302.2,107.6,'shoes',9.4,0,1],['Crocs',-293.7,107.8,'shoes',6.6,0,1],['New Era',-286.4,108,'caps',6.8,0,1],['Sunglass Hut',-278.6,108.2,'optician',7.4,0,1],
 ['Puma',-254.4,108.6,'sports',7.2,0,1],['Police Lifestyle Outlet',-247.4,108.9,'clothes',6,0,1],['Skechers',-239.2,109.2,'shoes',9.4,0,1],['ASICS',-229.4,109.5,'shoes',9,0,1],
 ['Columbia',-218,114.1,'outdoor',7,0],['Mowchi',-213.5,120.1,'cafe',6.2,0],['TGI Fridays',-206.6,129.2,'restaurant',13,0],
 // units 17 to 23, up the side street, and 24 to 26A across from them
 ['Opa! Greek Bakery',-326.4,122.5,'bakery',5.2,0],['DumDums',-326.5,128.2,'bakery',5.2,0],['Wembley Beauty Clinic',-326.7,133.9,'beauty',5.2,0],['Chaboba',-326.9,139.6,'cafe',5.2,0],['You Me Sushi',-327,145.3,'fast_food',5.2,0],['Tandoori Fusion',-327.2,151,'fast_food',5.2,0],['Beirut Wonders',-327.4,156.7,'fast_food',5.4,0],
 ['Sony',-343.1,139.5,'electronics',8,0],['Subway',-343.3,149,'fast_food',7.4,0],["Hair Focus",-343.4,156.8,'beauty',5.4,0],["Wenzel's",-343.6,164,'bakery',7,0],
 ['M&S Outlet',-351,121.9,'department_store',14,0,1],
 // units 37 to 42: south side of the street
 ['Adidas',-318,91.7,'sports',26,0,1],['The North Face',-290,92.1,'outdoor',12,0,1],['Vans',-278.6,92.3,'shoes',6.6,0,1],['Nike',-256,92.7,'clothes',24,0,1],
 // the walkway along the west side is already at Level 1
 ['The Fragrance Shop',-337,61,'cosmetics',6.2,0],['Chapelle Jewellery',-336.7,50,'jewelry',6.4,0],['Clarks',-336,21,'shoes',10,0],['Superdry',-360,65,'clothes',8.6,0],['Villeroy & Boch',-359,55.4,'gift',6.4,0],['The Label Yard',-358.2,47,'clothes',6.4,0],['Le Creuset',-357.5,39.4,'houseware',5.8,0],['Guest Services',-356.8,32.6,'office',5,0],
 // fronts on Wembley Park Boulevard
 ['Pret A Manger',-256.2,64,'fast_food',10,0],['Amorino',-273.34,40.84,'cafe',6,0],
 // Level 1, north gallery: 78, 77, 75, 74, 73, 72, 68-70
 ['Rituals',-320.6,107.1,'cosmetics',9.6,1],['BOSS',-311.2,107.3,'clothes',7.6,1],["Levi's",-302,107.6,'clothes',9.6,1],['Kate Spade',-293.4,107.8,'fashion',6.2,1],['Dune London',-286.7,108,'shoes',6,1],['Kurt Geiger',-280,108.2,'shoes',6.4,1],['GAP',-245.5,109,'clothes',20,1],
 // Level 1, over M&S: 79 and 82
 ['Tommy Hilfiger',-351,121.9,'clothes',14,1],['Calvin Klein',-358.3,109.4,'clothes',11.5,1],
 // Level 1, south gallery: 58, 61, 62, 64, 65-66
 ['Guess',-328,91.5,'clothes',14,1],['Beauty Outlet',-313.5,91.8,'cosmetics',9,1],['French Connection',-305,91.9,'fashion',6.2,1],['The Cosmetics Company Store',-299.3,92,'cosmetics',4.6,1],['Carvela',-293.3,92,'shoes',6.4,1],['Nike',-272,92.4,'clothes',20,1],
 // Level 2 restaurants with a front outside: 99, 100, 101, 102, 104, 95, 96
 ['PizzaExpress',-358.3,109.4,'restaurant',11,2],["Frankie & Benny's",-327.5,91.5,'restaurant',12,2],["Nando's",-303,91.9,'restaurant',12,2],['Zizzi',-275,92.4,'restaurant',12,2],['Wagamama',-248.8,74,'restaurant',12,2],['Afrikana',-262,56,'restaurant',8,2],['JRC Global Buffet',-289.4,19.3,'restaurant',11,2],["Big Moe's Diner",-318,5.7,'restaurant',12,2]];
/* The east-west Level 1 passage. Two separate side walls, plus the
   occupied floor overhead. The open footway on the map passes all the
   way through the original laser envelope beneath the cinema. */
const OUT_PASS=(()=>{
 const slope=1.9/61.3,mid=x=>31.8+(x+340)*slope,band=4.18,
   main=D.B.find(b=>b.i===12934769&&b.t<27);
 if(!main)return null;
 const [nw,ne,se,sw]=Array.from({length:4},(_,i)=>main.p.slice(i*2,i*2+2));
 const cut=(a,b,d)=>{
  const da=a[1]-mid(a[0])-d,db=b[1]-mid(b[0])-d;
  return a.map((q,i)=>lerp(q,b[i],da/(da-db)));
 };
 const north=[cut(sw,nw,band),cut(se,ne,band)],south=[cut(sw,nw,-band),cut(se,ne,-band)];
 const high=[north[0],north[1],south[1],south[0]];
 const flank={...main,p:[...south[0],...south[1],...se,...sw]};
 const head={...main,p:high.flat(),b:17.42,f0:17.42,hid:(a,b)=>Math.abs(a.x-b.x)>30||Math.min(a.x,b.x)>-283 /* the open balcony is in 09d0 */};
 main.p=[...nw,...ne,...north[1],...north[0]];
 for(const b of [main,flank,head]){delete b._q;b._s={...main._s,nd:1}}
 D.B.push(flank,head);
 // BGR precedes the local floor survey. Retain the original grid cells
 // and make its height and collision queries agree with the new walls.
 const split=[main,flank,head].map(b=>[b,pts(b.p)]);
 for(const nodes of BGR.values()){
  const i=nodes.findIndex(([b])=>b===main);
  if(i>=0)nodes.splice(i,1,...split);
 }
 const east=[south[1],north[1]],west=[north[0],south[0]];
 return{east,west,north,south,mid,band};
})();
const OUT_Y=[0,13.9,19.05],OUT_GONE=new Set([...OUTLET.map(q=>q[0]),'The Cosmetics Company Store','Lindt','ProCook','The Body Shop','Trespass','Las Iguanas','Costa','Treatz Dessert Parlour','Churros Buenos']);
// the same list tells the walls which of them have shop glazing on the ground floor
D.shops=D.shops.filter(q=>!(OUT_GONE.has(q[2])&&q[0]<-200&&q[0]>-372&&q[1]>-5&&q[1]<172)).concat(OUTLET.filter(q=>!q[5]).map(q=>[q[1],q[2],q[0],q[3]]));
