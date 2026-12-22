// Facade style sheet, read off site photographs. Shared by the playable scene and the Blender film.
// t: 0 punched, 1 piers (c2) over dark infill, 2 curtain glass, 3 metal, 4 ribbon bands, 5 house, 6 parking deck, 7 random vertical panels, 8 frame grid
// x: surface 0 brick 1 concrete 2 metal 3 smooth panel. bal: balcony [colour, pattern 0 every bay / 2 every other / 3 every third, kind 0 bars 1 glass 2 solid]
(function(){const s=(t,x,c,c2,bw,fh,ww,wh,gf,bal,pal)=>({t,x,c,c2:c2||c,bw,fh,ww,wh,gf:gf||0,bal:bal||null,pal:pal||null});
const N={
'Wembley Park Gate':s(8,1,'#b9a184','#3a3633',3.3,3.0,.66,.80,5.2,['#2f2d2b',2,0]),
'Unite Students - Olympic Way':s(7,3,'#d8d5cd','#4b3a33',2.6,2.95,.42,.62,4.6,null,['#dcd9d1','#c7a45c','#7d3a33','#51453f','#b9b6ae','#dcd9d1']),
'Merevale House':s(4,3,'#e2e2dd','#d6d7d2',3.0,3.2,.92,.46,4),'Fridman House':s(4,3,'#e2e2dd','#d6d7d2',3.0,3.2,.92,.46,4),
'Olympic House':s(8,1,'#dddbd2','#55585a',2.5,3.5,.62,.56,4.4),
'Novotel London':s(7,3,'#c05f38','#7e3a25',2.4,3.1,.34,.66,5,null,['#c9683d','#b5542f','#8a3f28','#d9784a','#c9683d']),
'Scape Student Living':s(8,3,'#eceae5','#8f9395',2.7,2.95,.46,.82,4.6),
'Canvas - Arthur House':s(8,0,'#d2a273','#5b4a3d',2.6,2.95,.5,.82,4.6),
'Canvas Wembley - Barnard Point':s(0,0,'#7d5b45','#3a3230',2.4,2.95,.5,.8,4.6),
'Pinnacle Tower':s(2,3,'#2f6f86','#17333f',1.5,3.05,.94,.82,4.6),
'Pinnacle Tower|low':s(0,3,'#b9623b','#33302e',3.2,3.05,.5,.72,4.4,['#33302e',2,0]),
'The Helix':s(0,3,'#eceae4','#2a2e31',2.4,3.05,.56,.7,4),
'Landsby East':s(1,1,'#33403c','#c9c7bf',3.0,3.1,.66,.84,5.4,['#2c3734',3,1]),'Landsby West':s(1,1,'#33403c','#c9c7bf',3.0,3.1,.66,.84,5.4,['#2c3734',3,1]),
'Alto':s(8,3,'#dcdad4','#6d7476',3.3,3.1,.6,.78,4.6,['#c9cdcd',2,1]),'Vivo':s(8,3,'#dcdad4','#6d7476',3.3,3.1,.6,.78,4.6,['#c9cdcd',2,1]),
'Vista':s(0,0,'#a89077','#4a3f37',3.2,3.1,.52,.74,5,['#3b3733',2,0]),'Pienna':s(8,3,'#d3d0c8','#6d7476',3.2,3.1,.58,.78,5,['#c4c7c6',3,1]),
'Belcanto':s(0,0,'#c4ae90','#5a4c3f',3.1,3.1,.5,.74,5,['#4a433c',2,0]),
'Cambium':s(0,0,'#443a35','#a58c57',3.1,3.1,.5,.76,4.6,['#2a2726',2,0]),'Cedar':s(0,0,'#443a35','#a58c57',3.1,3.1,.5,.76,4.6,['#2a2726',2,0]),
'Maple':s(0,0,'#57473d','#a58c57',3.1,3.1,.5,.74,4,['#2a2726',2,0]),'Redwood':s(0,0,'#57473d','#a58c57',3.1,3.1,.5,.74,4,['#2a2726',2,0]),'Pearwood':s(0,0,'#57473d','#a58c57',3.1,3.1,.5,.74,4,['#2a2726',2,0]),
'Montana':s(0,0,'#b69d7e','#6b543f',3.2,3.1,.48,.72,4.6,['#6b543f',2,2]),'Dakota':s(0,0,'#b69d7e','#6b543f',3.2,3.1,.48,.72,4.6,['#6b543f',2,2]),
'Cherry House':s(8,3,'#d8d6ce','#5a5f61',3.2,3.1,.56,.78,4.6,['#8f9493',2,1]),'Birch House':s(0,0,'#4b4a4b','#2f3031',3.2,3.1,.52,.74,4.6,['#2a2b2c',2,0]),
'Aspen House':s(8,0,'#6e4338','#2b2523',3.4,3.1,.7,.8,4.4),'Grand Felda House':s(7,3,'#a7a8a6','#5e6265',2.6,2.95,.44,.64,4.4,null,['#b3b4b1','#8d9091','#c6c5c0','#6d7174']),
'Alameda':s(4,0,'#e4e2dc','#2b2928',3.2,3.1,.94,.60,6,['#3c4748',2,1]),'Alameda|high':s(8,1,'#d9ceb9','#57504a',3.0,3.1,.42,.76,6),
'Beton':s(0,0,'#3a3b40','#26272a',3.3,3.2,.5,.72,5.6,['#d6d5d0',2,2]),
'Madison West - Quintain Living':s(1,0,'#2f2926','#cdb99f',3.2,3.1,.66,.82,6.2,['#2a2523',2,1]),'Madison East - Quintain Living':s(1,0,'#38312d','#c0ab90',3.2,3.1,.64,.82,6.2,['#2a2523',2,1]),
'Lexington':s(0,0,'#55504b','#2d2b2a',3.2,3.1,.54,.76,5.4,['#2b2a29',2,0]),'Bowery':s(0,0,'#494645','#2d2b2a',3.2,3.1,.54,.76,5.4,['#2b2a29',2,0]),
'Canada Gardens':s(2,0,'#4c4d4e','#33363a',2.2,4.8,.9,.86,0),'Thomson':s(8,0,'#5a5554','#262729',3.1,3.1,.54,.8,5,['#2b2c2e',3,0]),'Varley':s(0,0,'#8b4f3d','#33302f',3.2,3.1,.52,.74,4.6,['#2f2d2c',2,0]),'Jackson':s(0,0,'#6d625a','#33302f',3.2,3.1,.52,.74,4.6,['#2f2d2c',2,0]),'Seath':s(0,0,'#8b4f3d','#33302f',3.2,3.1,.52,.74,4.6,['#2f2d2c',2,0]),
'Heward':s(0,0,'#4f4b4a','#2a2a2b',3.2,3.1,.54,.76,4.6,['#2b2b2c',2,0]),'Lismer':s(0,0,'#5c5552','#2a2a2b',3.2,3.1,.54,.76,4.6,['#2b2b2c',2,0]),'Collyer':s(0,0,'#4f4b4a','#2a2a2b',3.2,3.1,.54,.76,4.6,['#2b2b2c',2,0]),
'The Robinson East':s(0,0,'#8f7d6b','#34312f',3.2,3.1,.52,.74,5,['#2e2c2b',2,0]),'The Robinson West':s(0,0,'#7a675a','#34312f',3.2,3.1,.52,.74,5,['#2e2c2b',2,0]),
'ARK Wembley':s(4,3,'#ecebe6','#8b7a67',3.0,3.1,.94,.62,4.4,['#e9e8e3',2,1]),'Birch Heights':s(4,3,'#ecebe6','#8b7a67',3.0,3.1,.94,.62,4.4,['#e9e8e3',2,1]),'Elder Heights':s(0,0,'#a48d74','#4a4340',3.1,3.1,.5,.72,4,['#e4e3de',2,1]),'Dawn Heights':s(0,0,'#a48d74','#4a4340',3.1,3.1,.5,.72,4,['#e4e3de',2,1]),'Carrick Heights':s(4,3,'#ecebe6','#8b7a67',3.0,3.1,.94,.62,4.4,['#e9e8e3',2,1]),
'Unite Students - Arch View House':s(7,3,'#9c9da0','#55585c',2.7,3.0,.46,.64,4.6,null,['#a9aaad','#85888c','#c4c4c2','#6a4d63']),
'Brookline Building':s(0,0,'#ad6049','#5a3329',3.1,3.1,.5,.74,5,['#a4553f',2,0]),'Arlington Building':s(0,0,'#ad6049','#5a3329',3.1,3.1,.5,.74,5,['#a4553f',2,0]),'Elmhurst Building':s(0,0,'#8c7f5c','#3f3b2c',3.1,3.1,.5,.74,5,['#6f6a44',2,0]),'Edgewater Building':s(0,0,'#b09a76','#4a4232',3.1,3.1,.5,.74,5,['#6f6a44',2,0]),'Queensbrook Building':s(0,0,'#b09a76','#4a4232',3.1,3.1,.5,.74,5,['#6f6a44',2,0]),
'Ferrum':s(0,0,'#6a4d3d','#2d2826',3.2,3.1,.5,.72,5.4,['#262423',2,0]),'Vantage':s(0,0,'#ab8f62','#37312a',3.2,3.1,.5,.72,5,['#262423',3,0]),
'Brent Civic Centre':s(2,2,'#6b6f70','#9a7a52',1.8,4.3,.93,.84,8.6),'Hilton London Wembley':s(8,2,'#33373c','#1b1d20',3.4,3.3,.62,.74,6),
'Prodigy Living/ Raffles House':s(7,3,'#e2e1dd','#77797a',2.6,2.95,.46,.62,4.6,null,['#e6e5e1','#cfcfcb','#9a9c9c','#e6e5e1']),'York House':s(8,1,'#e3e2dd','#6e7275',2.2,3.2,.62,.62,4.4),'Holiday Inn London Wembley':s(4,3,'#e4e4df','#4d7a70',2.8,3.2,.93,.56,4.4),
'Premier Inn London Wembley Stadium':s(0,3,'#dfdeda','#6c7073',2.8,2.9,.3,.42,4.4),'Ibis':s(0,3,'#e2e1dc','#6c7073',2.8,2.9,.3,.42,4.4),'Premier Inn':s(0,3,'#8a5a44','#3d3533',2.8,2.95,.34,.5,4.2),
'The Hive Building':s(8,2,'#3b3f43','#1f2225',2.9,3.9,.78,.82,5),'London Designer Outlet':s(3,2,'#5d5a57','#d8d6d1',4.5,5.5,.6,.6,5.2),'BOXPARK Wembley':s(3,2,'#17181a','#e9e9e7',4,4.4,.62,.62,4.2),
'Red Parking':s(7,3,'#8f1f28','#15161a',1.1,3.0,0,.5,0,null,['#a82430','#17181b','#dcdbd7','#17181b','#7c1a22','#a82430']),'Pink Parking (Cars & Coaches)':s(6,1,'#4f6b35','#4f6b35',5,3,1,1),
'Forum House':s(4,3,'#e0ded7','#8a8d8e',3.0,3.1,.6,.62,4,['#cfd1d0',2,1]),'Quadrant Court':s(4,3,'#e0ded7','#8a8d8e',3.0,3.1,.6,.62,4,['#cfd1d0',2,1]),
'Costco':s(3,2,'#b4b7ba',0,6,6,0,.5),'The Fountain Studios':s(3,2,'#8b8d90',0,5,5,0,.4),'Stadium Retail Park':s(3,2,'#c4c0b6',0,5,6,0,.4,4),'Mundo Pixar Experience':s(3,2,'#1f2b3d',0,5,6,0,.4),
'Wembley International Hotel':s(4,0,'#a59078','#8a7a66',2.4,3,.84,.5,4),'Michaela Community School':s(4,0,'#b5ab98','#8f8776',2.4,3.4,.86,.5,3.6),'Black Sheep Coffee':s(2,2,'#23262a',0,2.2,2.8,.9,.8),
'Luna':s(8,1,'#cfc7b8','#5d5650',3.1,3.1,.5,.76,5,['#8a8378',2,1]),'Solar':s(8,0,'#8a4a3a','#38312f',3.1,3.1,.52,.76,5,['#6d3a2f',2,0]),
'Pullman House':s(0,0,'#a86a4c','#3d3431',3.1,3.1,.5,.72,4.6,['#3a3431',2,0]),'Pearce House':s(0,0,'#bfa584','#4d443c',3.1,3.1,.5,.72,4,['#3a3431',2,0]),'Wealdstone Court':s(0,0,'#bfa584','#4d443c',3.1,3.1,.5,.72,4,['#3a3431',2,0]),'Achillea House':s(0,0,'#8f6b54','#3d3431',3.1,3.1,.5,.72,4,['#3a3431',2,0]),'Galium House':s(0,0,'#c9b596','#4d443c',3.1,3.1,.5,.72,4,['#3a3431',2,0]),
'Macdonald House':s(0,0,'#a89a86','#54504a',3,3.0,.5,.6,3),'Red Lion':s(0,0,'#a05a44')};
const RES=[s(0,0,'#a88b6c','#4a4037',3.2,3.1,.5,.72,4.6,['#37322e',2,0]),s(0,0,'#8a5442','#3a302c',3.1,3.1,.48,.72,4.6,['#2c2a29',2,0]),s(8,3,'#d6d3cb','#65696b',3.1,3.1,.55,.76,4.6,['#9da1a1',2,1]),s(0,0,'#6e5b4f','#332e2b',3.2,3.1,.5,.72,4.6,['#2c2a29',2,0]),s(0,0,'#b79e80','#544a40',3.0,3.1,.48,.72,4.6,['#4a433c',3,0]),s(0,0,'#93887c','#3f3b37',3.3,3.1,.52,.72,4.6,['#33302e',2,0])];
const HOUSE=[['#9c5f4a',0],['#d9d3c6',3],['#b08066',0],['#e2ddd2',3],['#8c5440',0],['#c9bda9',3],['#a86c54',0]].map(([c,x])=>s(5,x,c,'#e8e6e1',3.1,2.65,.46,.5,0));
const SHED=[['#a3a7a9',2],['#a89f92',0],['#878d92',2],['#96604c',0]].map(([c,x])=>s(x?3:0,x,c,'#565a5d',5,4,x?0:.5,.4,0));
// sub-blocks without their own name in OSM, by contained point
const AT=[[87,337,'Luna'],[130,351,'Luna'],[85,420,'Luna'],[130,405,'Solar'],[128,436,'Solar'],[101,487,'Canvas - Arthur House']];
window.WSTYLES={N,RES,HOUSE,SHED,AT};})();
if(typeof module!=='undefined')module.exports=window.WSTYLES;
