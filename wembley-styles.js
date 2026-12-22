// Facade style sheet, read off site photographs. Shared by the playable scene and the Blender film.
// t: 0 punched, 1 piers (c2) over dark infill, 2 curtain glass, 3 metal, 4 ribbon bands, 5 house, 6 parking deck, 7 random vertical panels, 8 frame grid
// x: surface 0 brick 1 concrete 2 metal 3 smooth panel. bal: balcony [colour, pattern 0 every bay / 2 every other / 3 every third, kind 0 bars 1 glass 2 solid]
(function(){const s=(t,x,c,c2,bw,fh,ww,wh,gf,bal,pal)=>({t,x,c,c2:c2||c,bw,fh,ww,wh,gf:gf||0,bal:bal||null,pal:pal||null});
const N={
'Madison base':s(0,0,'#d2c0a2','#3a3330',3.4,2.9,.36,.80,0),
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
'Costco':s(3,2,'#b4b7ba',0,6,6,0,.5),'Troubadour Wembley Park Theatre':s(3,2,'#8b8d90',0,5,5,0,.4),'Stadium Retail Park':s(3,2,'#c4c0b6',0,5,6,0,.4,4),'Mundo Pixar Experience':s(3,2,'#1f2b3d',0,5,6,0,.4),
'Wembley International Hotel':s(4,0,'#a59078','#8a7a66',2.4,3,.84,.5,4),'Michaela Community School':s(4,0,'#b5ab98','#8f8776',2.4,3.4,.86,.5,3.6),'Black Sheep Coffee':s(2,2,'#23262a',0,2.2,2.8,.9,.8),
'Luna':s(8,1,'#cfc7b8','#5d5650',3.1,3.1,.5,.76,5,['#8a8378',2,1]),'Solar':s(8,0,'#8a4a3a','#38312f',3.1,3.1,.52,.76,5,['#6d3a2f',2,0]),
'Pullman House':s(0,0,'#a86a4c','#3d3431',3.1,3.1,.5,.72,4.6,['#3a3431',2,0]),'Pearce House':s(0,0,'#bfa584','#4d443c',3.1,3.1,.5,.72,4,['#3a3431',2,0]),'Wealdstone Court':s(0,0,'#bfa584','#4d443c',3.1,3.1,.5,.72,4,['#3a3431',2,0]),'Achillea House':s(0,0,'#8f6b54','#3d3431',3.1,3.1,.5,.72,4,['#3a3431',2,0]),'Galium House':s(0,0,'#c9b596','#4d443c',3.1,3.1,.5,.72,4,['#3a3431',2,0]),
'Macdonald House':s(0,0,'#a89a86','#54504a',3,3.0,.5,.6,3),'Red Lion':s(0,0,'#a05a44')};
const RES=[s(0,0,'#a88b6c','#4a4037',3.2,3.1,.5,.72,4.6,['#37322e',2,0]),s(0,0,'#8a5442','#3a302c',3.1,3.1,.48,.72,4.6,['#2c2a29',2,0]),s(8,3,'#d6d3cb','#65696b',3.1,3.1,.55,.76,4.6,['#9da1a1',2,1]),s(0,0,'#6e5b4f','#332e2b',3.2,3.1,.5,.72,4.6,['#2c2a29',2,0]),s(0,0,'#b79e80','#544a40',3.0,3.1,.48,.72,4.6,['#4a433c',3,0]),s(0,0,'#93887c','#3f3b37',3.3,3.1,.52,.72,4.6,['#33302e',2,0])];
const HOUSE=[['#a06d57',0],['#d9d3c6',3],['#ad856d',0],['#e2ddd2',3],['#956452',0],['#c9bda9',3],['#a97660',0]].map(([c,x])=>s(5,x,c,'#e8e6e1',3.1,2.65,.46,.5,0));
const SHED=[['#a3a7a9',2],['#a89f92',0],['#878d92',2],['#96604c',0]].map(([c,x])=>s(x?3:0,x,c,'#565a5d',5,4,x?0:.5,.4,0));
// sub-blocks without their own name in OSM, by contained point
const AT=[[87,337,'Luna'],[130,351,'Luna'],[85,420,'Luna'],[130,405,'Solar'],[128,436,'Solar'],[101,487,'Canvas - Arthur House']];
// second pass, building by building against the photographs.
// wk window kind: 0 one opening light, 1 pair of leaves, 2 small panes, 3 single pane with a top light, 4 casement between splayed metal jambs, 5 white upvc, 6 blades in front of glass
// grp storeys behind one tall opening (spandrels in c2) · bn a pale band every n storeys · fc frame colour 0 dark 1 white 2 bronze 3 grey
const X={
'Alameda':{x:0,ww:.44,wh:.66,wk:1,bal:['#dfe5e3',3,1]},
'Novotel London':{x:3,wk:3,ww:.32,wh:.60,bw:2.2,gf:5,pal:['#c4551f','#b84c1c','#a8431b','#cc6228','#c4551f','#93391a']},
'Unite Students - Olympic Way':{bw:2.3,wk:3,ww:.40,wh:.66,pal:['#dedad0','#b59b55','#3c4145','#dedad0','#8e9291','#d2cdc1']},
'Pinnacle Tower':{t:7,x:3,bw:2.3,ww:.5,wh:.60,wk:3,fc:3,gf:4.6,c:'#2d3f48',pal:['#3f6b7a','#6596a2','#2b4450','#8aa5ab','#1f2b31','#4d7c8a']},
'Pinnacle Tower|low':{t:7,x:3,bw:2.9,ww:.44,wh:.68,wk:4,fc:3,c2:'#5b4b42',lg:3,lb:['#c3ceca',0,1,0,0,'#4a4846'],bal:null,pal:['#a8674a','#9c5c42','#b47355','#a8674a','#55524f','#93543b']},
'The Helix':{t:7,x:3,bw:2.6,ww:.52,wh:.56,wk:1,pal:['#e6e5e0','#dedcd6','#e6e5e0','#d3d3cf','#e6e5e0','#dedcd6']},
'Canvas - Arthur House':{t:8,x:0,c:'#b98b5f',c2:'#38322d',grp:2,wk:3,bw:2.5,ww:.52,wh:.74},
'Canvas Wembley - Barnard Point':{c:'#80593f',c2:'#2c3032',grp:2,wk:0,bw:2.7,ww:.62,wh:.78},
'Scape Student Living':{c:'#e9e7e1',c2:'#5b554e',grp:3,wk:3,bw:2.5,ww:.56,wh:.74},
'Brent Civic Centre':{gf:6.3,wk:6,c:'#5d6163',bw:1.6,fh:4.1,ww:.95,wh:.88},
'Hilton London Wembley':{x:2,c:'#2f343a',c2:'#20242a',bw:3.0,ww:.30,wh:.86,wk:3,fc:3},
'Olympic House':{wk:1,ww:.66},'Fridman House':{ww:.90,wk:0},'Merevale House':{ww:.90,wk:0},
'Wembley Park Gate':{x:0,c:'#b39468',c2:'#77756f',wk:1,bw:3.2,ww:.56,wh:.78,bal:['#d9d5ca',2,1]},
'Landsby East':{x:0,c:'#2e3433',c2:'#b5afa5',wk:0},'Landsby West':{x:0,c:'#2e3433',c2:'#b5afa5',wk:0},
'Alto':{bal:['#cfd6d5',0,1],wk:1,ww:.72},'Vivo':{bal:['#cfd6d5',0,1],wk:1,ww:.72},
'Montana':{c:'#a37a58',c2:'#cdbfa8',wk:0,bal:['#cdbfa6',2,2]},'Dakota':{c:'#a37a58',c2:'#cdbfa8',wk:0,bal:['#cdbfa6',2,2]},
'Cambium':{wk:4,grp:3,c:'#4a3f3c',c2:'#b89c62',ww:.42,wh:.60},'Cedar':{wk:4,grp:3,c:'#4a3f3c',c2:'#b89c62',ww:.42,wh:.60},'Maple':{wk:4,grp:3,c:'#4a3f3c',c2:'#b89c62',ww:.42,wh:.60},'Redwood':{wk:4,c:'#574840',c2:'#b89c62',ww:.42},'Pearwood':{wk:4,grp:3,c:'#574840',c2:'#b89c62',ww:.42},
'Aspen House':{t:8,x:0,c:'#84503f',c2:'#2a2523',bw:3.0,ww:.80,wh:.84,wk:1},'Birch House':{c:'#55524f',wk:0},'Cherry House':{x:0,c:'#c9c4b9',wk:1},
'Madison West - Quintain Living':{c:'#4a3f39',c2:'#d2c0a2',bw:3.6},'Madison East - Quintain Living':{c:'#4a3f39',c2:'#d2c0a2',bw:3.6},
'Lexington':{t:8,x:0,c:'#b9a88d',c2:'#3a3430',wk:0,grp:2,ww:.5,bal:['#242322',2,0]},'Bowery':{c:'#57473f',c2:'#b9a88d',bn:3},
'Thomson':{t:0,x:0,c:'#57483f',c2:'#2a2a2b',bn:3,wk:0},'Heward':{c:'#57483f',bn:3},'Collyer':{c:'#57483f',bn:3},'Lismer':{c:'#5f5148',bn:3},
'The Robinson East':{c:'#93806a',wk:1,bn:2},'The Robinson West':{c:'#93806a',wk:1,bn:2},
'Ferrum':{c:'#7b5c49',c2:'#9a7a70',wk:2,bw:3.0,ww:.52,bal:['#1f1f20',2,0]},'Vantage':{c:'#a38a63',wk:2,bw:3.2,ww:.52,bal:['#232324',3,0]},
'Brookline Building':{c:'#7c4a3b',wk:1,bal:['#c9614a',2,0]},'Arlington Building':{c:'#7c4a3b',wk:1,bal:['#c9614a',2,0]},'Elmhurst Building':{wk:1,c:'#b7a47f',bal:['#8c7c3e',2,0]},'Edgewater Building':{wk:1,c:'#b7a47f',bal:['#8c7c3e',2,0]},'Queensbrook Building':{wk:1,c:'#b7a47f',bal:['#8c7c3e',2,0]},
'ARK Wembley':{x:0,c2:'#d6d3ca'},'Birch Heights':{x:0,c2:'#d6d3ca'},'Carrick Heights':{x:0,c2:'#d6d3ca'},
'Solar':{c:'#875a49',wk:1},'Luna':{wk:1},'Grand Felda House':{wk:3},'Unite Students - Arch View House':{wk:3},'Premier Inn London Wembley Stadium':{wk:3},'Ibis':{wk:3},'Beton':{wk:1},
'Holiday Inn London Wembley':{ww:.94,wh:.58,wk:3},'York House':{wk:1},
'London Designer Outlet':{t:7,x:2,c:'#7d4636',c2:'#3a3d40',bw:1.3,ww:.02,fh:5.5,pal:['#8b8e91','#66696d','#a9acae','#4a4d50','#8b8e91','#73767a']},
'Red Parking':{t:3,x:2,c:'#17181b',c2:'#17181b',bw:4,ww:0,pal:null}};
// third pass: the section of each block. lg: every nth bay is a recessed balcony, lb its balustrade [colour,,kind,,,slab]
// bal: projecting ones [colour, every nth bay, kind 0 round bars 1 glass 2 solid 3 flat slats 4 rails, depth, bays wide, slab colour] · fin: piers [colour, every nth bay, depth, width]
const Y={
'Thomson':{ww:.46,wh:.78,bw:2.9,lg:4,lb:['#3a3532',0,1,0,0,'#2c2927'],bal:null},
'Varley':{c:'#7d4b3b',bw:3.0,ww:.5,wk:1,bal:['#33302f',4,3,1.6,2,'#b9ad9c'],fin:['#7d4b3b',4,.34,.5]},
'Jackson':{c:'#8d7c6b',c2:'#4b423b',t:8,grp:2,bw:2.8,ww:.56,wk:3,lg:3,lb:['#2e2b2a',0,0,0,0,'#3b3734'],bal:null},
'Seath':{c:'#7d4b3b',bw:3.0,ww:.5,wk:1,lg:3,lb:['#7a6a58',0,3,0,0,'#4b423b'],bal:null},
'Heward':{c:'#57483f',c2:'#cdbfa8',bn:3,bw:2.9,ww:.48,wk:0,lg:3,lb:['#cfd6d3',0,1,0,0,'#cdbfa8'],bal:null},
'Lismer':{c:'#a18d76',c2:'#5a4b40',bn:0,t:8,grp:3,bw:2.7,ww:.54,wk:0,bal:['#4a4038',5,4,1.5,2,'#4a4038'],fin:['#a18d76',5,.3,.42]},
'Collyer':{c:'#57483f',bn:2,wk:4,c2:'#b2925c',bw:3.1,ww:.42,wh:.62,bal:['#cdbfa8',3,2,1.4,1]},
'Bowery':{c:'#57473f',c2:'#b9a88d',bn:0,bw:3,ww:.5,wk:1,lg:2,lb:['#2a2928',0,0,0,0,'#2a2928'],bal:null,fin:['#b9a88d',2,.42,.46]},
'Lexington':{lg:4,lb:['#2a2725',0,4,0,0,'#b9a88d'],bal:null,fin:['#b9a88d',4,.4,.5]},
'Madison West - Quintain Living':{t:0,c:'#50443d',c2:'#d2c0a2',bw:3.8,ww:.62,wh:.82,lg:2,lb:['#d4e0dd',0,1,0,0,'#3a332f'],bal:null,fin:['#d2c0a2',1,.75,.62],finG:1},
'Madison East - Quintain Living':{t:0,c:'#50443d',c2:'#d2c0a2',bw:3.8,ww:.62,wh:.82,lg:2,lb:['#d4e0dd',0,1,0,0,'#3a332f'],bal:null,fin:['#d2c0a2',1,.75,.62],finG:1},
'The Robinson East':{c:'#c2b6a1',c2:'#6b4b3e',bn:0,bw:2.9,ww:.4,wh:.76,wk:1,bal:['#1e1e1f',4,2,1.6,1],fin:['#6b4b3e',2,.22,.7]},'The Robinson West':{c:'#a8998a',c2:'#6b4b3e',bn:0,bw:2.9,ww:.4,wh:.76,wk:1,bal:['#1e1e1f',4,2,1.6,1],fin:['#5e5148',2,.22,.7]},
'Vista':{c:'#ae9674',c2:'#4d443c',bw:2.9,ww:.5,wk:1,bal:['#3d3a37',5,1,1.7,3,'#5a534b'],lg:0},
'Pienna':{t:8,x:3,c:'#d8d5cd',c2:'#6d7476',bw:3.1,ww:.7,lg:2,lb:['#d5dedc',0,1,0,0,'#d8d5cd'],bal:null},
'Belcanto':{c:'#bda686',bw:3,ww:.46,wk:0,lg:3,lb:['#4a433c',0,3,0,0,'#6b5d4d'],bal:null},
'Wembley Park Gate':{c:'#b3966c',c2:'#77756f',bw:2.7,ww:.5,wh:.74,wk:1,bal:['#d5dedb',4,1,1.7,3,'#ddd8cb'],fin:['#b3966c',4,.5,.6]},
'Landsby East':{t:0,c:'#b8b2a7',c2:'#3a3e3d',bw:2.8,ww:.36,wh:.9,grp:9,wk:3,lg:4,lb:['#3d4a47',0,1,0,0,'#2c2f2f'],bal:null,fin:['#b8b2a7',4,.55,1.1]},'Landsby West':{t:0,c:'#b8b2a7',c2:'#3a3e3d',bw:2.8,ww:.36,wh:.9,grp:9,wk:3,lg:4,lb:['#c9d2d0',0,1,0,0,'#2c2f2f'],bal:null,fin:['#b8b2a7',4,.55,1.1]},
'Alto':{t:8,x:3,c:'#dedbd3',c2:'#59605f',bw:3.4,ww:.80,wh:.86,wk:1,bal:['#d5dedc',1,1,1.35,1,'#dedbd3'],fin:['#dedbd3',2,1.35,.32]},'Vivo':{t:8,x:3,c:'#dedbd3',c2:'#59605f',bw:3.4,ww:.80,wh:.86,wk:1,bal:['#d5dedc',1,1,1.35,1,'#dedbd3'],fin:['#dedbd3',2,1.35,.32]},
'Brookline Building':{c:'#7c4a3b',bw:2.9,ww:.5,wk:1,bal:['#b8624e',3,3,1.5,1],fin:['#6d4134',3,.25,.55]},'Arlington Building':{c:'#7c4a3b',bw:2.9,ww:.5,wk:1,bal:['#b8624e',4,3,1.5,2],fin:['#6d4134',4,.25,.55]},
'Elmhurst Building':{c:'#b7a47f',grp:0,bw:2.8,ww:.5,wk:1,bal:['#857642',3,3,1.5,1]},'Edgewater Building':{c:'#b7a47f',c2:'#857642',t:8,grp:2,bw:2.8,ww:.52,bal:['#857642',4,3,1.5,2]},'Queensbrook Building':{c:'#a8977a',bw:3,lg:3,lb:['#857642',0,3,0,0,'#857642'],bal:null},
'Ferrum':{bw:2.9,ww:.5,wk:2,bal:['#262627',4,3,1.5,2,'#262627']},'Vantage':{bal:['#232324',4,2,1.5,1]},
'Solar':{c:'#875a49',bw:3,ww:.48,wk:1,bal:['#6d3a2f',3,3,1.5,1],fin:['#75493a',3,.3,.45]},'Luna':{lg:3,lb:['#d5dedc',0,1,0,0,'#cfc7b8'],bal:null,c2:'#5d5650',grp:2},
'Pullman House':{bal:['#3a3431',3,3,1.5,1]},'Pearce House':{lg:3,lb:['#3a3431',0,0,0,0,'#6b5d4d'],bal:null},'Wealdstone Court':{lg:3,lb:['#3a3431',0,0,0,0,'#6b5d4d'],bal:null},'Achillea House':{bal:['#c4a67a',3,2,1.4,1]},'Galium House':{bal:['#d5dedc',4,1,1.5,2,'#c9b596']},
'Cherry House':{lg:3,lb:['#b9c2c0',0,1,0,0,'#a7a298'],bal:null},'Birch House':{bal:['#b9b3a8',3,4,1.5,1,'#8b8781']},
'Alameda':{bal:['#dfe5e3',4,1,1.5,1,'#e4e2dc']},'Quadrant Court':{bal:['#cfd1d0',4,2,1.4,2]},'Forum House':{bal:['#d5dedc',3,1,1.4,2,'#e0ded7']},
'Elder Heights':{lg:3,lb:['#e4e3de',0,1,0,0,'#d6d3ca'],bal:null},'Dawn Heights':{lg:4,lb:['#4a4340',0,3,0,0,'#a48d74'],bal:null},'Birch Heights':{bal:['#e9e8e3',1,2,1.2,1]},'Carrick Heights':{bal:['#e9e8e3',1,2,1.2,1]},'ARK Wembley':{bal:['#e9e8e3',3,2,1.4,2]}};
// fourth pass: how the balconies run. sg: bays the pattern shifts each storey · run [n, m]: every nth storey carries one continuous balcony · cb: corner stacks that wrap the end of the block
const V={
'Alameda':{bal:['#dfe5e3',5,1,1.5,2,'#e4e2dc'],sg:2,cb:['#dfe5e3',0,1,1.5,1,'#e4e2dc']},
'Wembley Park Gate':{cb:['#cfd8d6',0,1,1.6,1,'#ddd8cb']},'Vista':{bal:['#3d3a37',4,1,1.7,2,'#5a534b'],sg:1,cb:['#3d3a37',0,1,1.7,2,'#5a534b']},
'ARK Wembley':{bal:null,cb:['#e2dfd6',0,2,1.5,3,'#d6d3ca']},'Birch Heights':{bal:null,cb:['#e2dfd6',0,2,1.5,2,'#d6d3ca']},'Carrick Heights':{bal:['#e2dfd6',4,2,1.3,2,'#d6d3ca'],cb:['#e2dfd6',0,2,1.5,2,'#d6d3ca']},'Dawn Heights':{cb:['#4a4340',0,3,1.4,1,'#6b5d4d']},
'Lismer':{cb:['#3a332e',0,4,1.5,1,'#3a332e']},'Varley':{cb:['#33302f',0,3,1.5,1,'#33302f'],bal:['#33302f',4,3,1.5,1,'#b9ad9c'],sg:2},'Bowery':{cb:['#2a2928',0,0,1.5,1,'#2a2928']},'Lexington':{cb:['#2a2725',0,4,1.5,1,'#2a2725']},'Seath':{cb:['#7a6a58',0,3,1.4,1,'#4b423b']},
'Montana':{bal:['#cdbfa6',4,2,1.5,1],cb:['#cdbfa6',0,2,1.5,1]},'Dakota':{bal:['#cdbfa6',5,2,1.5,2],cb:['#cdbfa6',0,2,1.5,1]},'Cambium':{bal:['#2a2726',4,0,1.5,2],cb:['#2a2726',0,0,1.5,1]},'Cedar':{bal:['#2a2726',5,0,1.5,2],sg:0},'Maple':{lg:3,lb:['#b89c62',0,3,0,0,'#2a2726'],bal:null},'Pearwood':{bal:['#2a2726',3,3,1.4,1],cb:['#2a2726',0,3,1.4,1]},
'Arlington Building':{cb:['#b8624e',0,3,1.5,1]},'Edgewater Building':{cb:['#857642',0,3,1.5,1]},'Solar':{cb:['#6d3a2f',0,3,1.5,1]},'The Robinson East':{cb:['#1e1e1f',0,2,1.5,1]},'The Robinson West':{cb:['#1e1e1f',0,2,1.5,1]},'Achillea House':{cb:['#c4a67a',0,2,1.4,1]},'Galium House':{run:[4,1],sg:1},'Quadrant Court':{run:[3,1]},'Forum House':{sg:1}};
// sixth pass: relief on the plainest blocks. fin: piers as before · bd: bands that stand out at floor level [colour, every nth storey, depth, height]
const G6={
'Canvas - Arthur House':{fin:['#ab8764',1,.30,.62],bd:['#ab8764',2,.30,.55]},'Canvas Wembley - Barnard Point':{c:'#ab8c68',fin:['#ab8c68',1,.26,.62]},
'Scape Student Living':{fin:['#e6e4de',1,.34,.5],bd:['#e6e4de',3,.34,.6]},'Hilton London Wembley':{fin:['#262b31',2,.42,.16],bd:['#3a4047',4,.30,.35]},
'York House':{fin:['#d8d7d1',1,.38,.42],bd:['#dedcd6',1,.30,.42]},'Olympic House':{bd:['#dfddd5',1,.34,.62],fin:['#d9d7ce',3,.18,.3]},'Fridman House':{bd:['#e4e3de',1,.42,.50]},'Merevale House':{bd:['#e4e3de',1,.42,.50]},
'Holiday Inn London Wembley':{bd:['#dfe0da',1,.40,.55]},'Quadrant Court':{bd:['#dedcd5',1,.22,.35]},'Forum House':{bd:['#dedcd5',1,.22,.35]},'ARK Wembley':{bd:['#dcd9d1',1,.20,.40]},'Birch Heights':{bd:['#dcd9d1',1,.20,.40]},'Carrick Heights':{bd:['#dcd9d1',1,.20,.40]},
'The Helix':{fin:['#e2e1dc',2,.24,.30],bd:['#d6d5d0',3,.2,.3]},'Unite Students - Olympic Way':{bd:['#cfcbc1',4,.16,.22]},'Unite Students - Arch View House':{fin:['#8f9093',2,.22,.26]},'Grand Felda House':{fin:['#9b9c9a',2,.26,.30],bd:['#a7a8a6',3,.26,.35]},
'Prodigy Living/ Raffles House':{fin:['#dcdbd6',2,.2,.28]},'Premier Inn London Wembley Stadium':{fin:['#d6d5d0',2,.16,.34],bd:['#cfcec9',5,.16,.3]},'Ibis':{fin:['#d6d5d0',2,.16,.34]},'Luna':{fin:['#c4bdb0',3,.32,.45],bd:['#c4bdb0',2,.22,.4]},
'Aspen House':{fin:['#7b4b3c',1,.42,.40],bd:['#7b4b3c',1,.42,.38]},'Pienna':{bd:['#d3d0c8',2,.24,.45]},'Thomson':{fin:['#4f423a',4,.28,.55]},'Vista':{fin:['#a0937f',5,.3,.6]},'Belcanto':{fin:['#aea08c',3,.26,.5]},
'Vantage':{fin:['#94866f',4,.24,.45]},'Ferrum':{fin:['#6f5444',4,.24,.45]},'Beton':{bd:['#494a50',2,.2,.35]},'Michaela Community School':{bd:['#bcb3a2',1,.3,.4]},'Wembley International Hotel':{bd:['#b0a184',1,.3,.4]}};
for(const Q of[X,Y,V,G6])for(const k in Q)if(N[k])Object.assign(N[k],Q[k]);
Object.assign(RES[1],{lg:3,lb:['#2c2a29',0,3,0,0,'#5a3a30'],bal:null});Object.assign(RES[2],{bal:['#d5dedc',4,1,1.5,2,'#d6d3cb']});Object.assign(RES[3],{bal:['#8a7d6e',3,3,1.5,1]});Object.assign(RES[4],{lg:3,lb:['#4a433c',0,0,0,0,'#8d7a63'],bal:null});Object.assign(RES[0],{bal:['#37322e',4,0,1.5,2],cb:['#37322e',0,0,1.5,1]});Object.assign(RES[2],{sg:1,cb:['#d5dedc',0,1,1.5,1,'#d6d3cb']});Object.assign(RES[3],{sg:1});Object.assign(RES[5],{cb:['#b8b2a7',0,2,1.4,1],bal:['#b8b2a7',3,2,1.4,1]});
// street numbers and entrances: OpenStreetMap contributors, ODbL, read December 2026. Only numbers that are really mapped are shown.
const NUM={"Premier Inn":151,"Domino's":418,"Thirsty Eddie's":412,"Cerbul Romanesc":414,"Liberty Clothing":346,"Liberty Supplements":344,"Dhoom":332,"Mayer Printers Co.":334,"Triangle Cars":348,"Winstaa Food & Wine":354,"American Charcoal":3,"Chicken Cottage":2,"Triangle Food & Wine":1,"Amey Kamp":310,"Bank of India":293,"Building Management Installations":308,"Clean Zone":304,"D.M. Raja Ltd":316,"Eposdirect.co.uk":314,"Jeen Cash & Carry":306,"Jeen Halal Meat":297,"Sa'ad's Spice 'n' Grill":302,"Papa John's":295,"Pat's Off Licence":322,"Star Tours":312,"The Arch":324,"Wembley Motor Parts":320,"Arena":307,"Gurkha Valley":305,"Hodders Law":311,"Livingstones":309,"Mannions":313,"City Bites":317,"Orbit Cleaners":333,"Rasons Pharmacy":323,"Safe Deposit Centre":335,"Sammy's Kebab":321,"Triangle Superette":315,"Wembley Hill Post Office":325,"Young's Peking Restaurant":329,"Zong Communication":331,"A1 Chicken Hut":379,"Galicja Polish Shop":367,"Hilaac Restaurant":369,"Pizza Hut Delivery":373,"Rasoi Indian Kitchen":381,"SDA Express Limited":371,"St Luke's Hospice":375,"The Doner":377,"McDonald's":4,"Big Yellow Self Storage":9,"Vivo":6,"Pienna":2,"Costco":30,"Wembley Park Gate":33,"Unite Students - Olympic Way":23,"EUROFIN LTD":2,"Belcanto":3,"Landsby West":10,"Landsby East":6,"Heward":2,"Lismer":2,"Collyer":2,"Bowery":3,"Lexington":5,"Madison East - Quintain Living":49,"Madison West - Quintain Living":49,"Premier Inn London Wembley Stadium":1,"Cherry House":1,"Canvas Wembley - Barnard Point":577,"Elder Heights":22,"Dawn Heights":24,"Carrick Heights":26,"Birch Heights":28,"ARK Wembley":30,"Beton":14,"Brent Newsagents & Post Office":6,"The Robinson East":1,"Thomson":2,"Varley":2,"Jackson":2,"Seath":2,"Canvas - Arthur House":1,"Londis":107,"The Welford Centre":113,"Achillea House":46,"Galium House":45,"Pullman House":42,"Wealdstone Court":32,"Pearce House":30,"Fridman House":1,"2 Oasis Way":1,"Marigold Apartments":355,"Zinnia Apartments":353,"Bluebell Apartments":347,"Cosmos Apartment":349,"Poppy Apartments":351,"Luna":4,"Solar":3,"Brookline Building":49,"Elmhurst Building":51,"Edgewater Building":53,"Arlington Building":7,"Queensbrook Building":41,"Vista":2,"Tavener House":44,"Desai House":48,"Ferrum":40,"Vantage":38,"Connemara Court":13,"Alameda":48,"The Hive Building":26,"Olympic House":3,"The Robinson West":1};
const HN=[[34,353,31],[34,311,33],[-670,-251,370],[-439,-347,319],[-458,-333,327],[-560,-324,341],[-53,-372,20],[-47,-374,22],[-59,-412,23],[-56,-417,25],[107,603,575],[-633,-230,25],[-623,-232,24],[-615,-230,23],[-611,-233,22],[-606,-234,21],[-602,-235,20],[-598,-236,19],[-593,-236,18],[-589,-237,17],[-584,-238,16],[-579,-239,15],[-575,-240,14],[-571,-240,13],[-565,-242,12],[-561,-242,11],[-557,-243,10],[-551,-245,9],[-547,-245,8],[-543,-246,7],[-537,-248,6],[-533,-248,5],[-529,-249,4],[-529,-236,3],[-530,-232,2],[-526,-228,1],[247,40,1],[59,839,55]];
const ENT=[[-139.9,635.9],[358,1122.9],[-2.7,150.2],[-103.6,756.4],[-400.1,-31.7],[-278.8,33.7],[-163.6,232],[-28.9,689.3],[215.3,272.7],[294.1,952.1],[-39.7,541.6],[-152.7,301.8],[-86.9,321.3],[-163,362.2],[-144.2,362.8],[107.6,360.4],[106.2,392.3],[-29.1,495.3],[355,408.8],[-54.2,528.1],[26.9,412.4],[29,333.1],[28.8,339.9]];
// fifth pass, December 2026: single buildings by the key "s" in the building list or by their OpenStreetMap number.
// nd: no lobby or store doors are added · pod: a planted deck
const base=(o)=>({...s(8,1,'#aca79e','#4b4a47',4.2,9,.84,.8,5.4),...o}),blank=(x,c,bw,fh)=>({...s(8,x,c,'#3a3b3c',bw,fh,0,.5,0),nd:1});
const ID={
troub:blank(2,'#1d1e20',1.8,2.7),troubT:blank(2,'#26282a',1.8,2.4),                                    // black box, p095 and a street panorama
garage:blank(3,'#dcd9d0',4,3),
crescent:{...s(8,0,'#7e5f4b','#e3e2dc',2.35,3.36,.95,.52,3.6),wk:1,fc:1,nd:1},                          // College of North West London, brown brick and white window bands, p054
43307317:blank(3,'#d3d2cb',3.6,1.4),249344515:{...s(8,2,'#3d4143','#26282a',3.2,2.6,.7,.6,0),nd:1},     // retail park and McDonald's
12935235:blank(2,'#202123',2.4,3.2),329960239:blank(2,'#c2a04e',4,3),                                   // Greggs block p089, Punchdrunk Enrichment p061
1229111264:{...s(0,0,'#8c7a6b','#4d4a46',3.1,3.1,.52,.44,0),wk:1,fc:1,nd:1},                            // Crown House, two storeys of offices
1492437720:base({gf:4.4}),1492437721:base({gf:4.4,c:'#8f8a80'}),1314249480:base({gf:2.9,c:'#8f8a80'}),  // podiums of Repton and Elvin Gardens, and east of Arthur House
963195132:{...s(8,0,'#7a6a5e','#33322f',2.9,3.1,.55,.74,4),wk:1}};
// Only these stand in the aerial picture as real sheds with rows of pitched roofs: [direction of the ridges in degrees, their spacing, rise]. Everything else without a name is modern and flat.
const WORKS={329960191:[57.2,11.4,2.1],163591332:[1,15.6,2.4],329960238:[91,12.4,2.0],329960175:[-1,8.2,1.9]};
const LOW=[{...s(8,0,'#7d7066','#3a3a39',3.4,3.4,.62,.62,3.6),wk:1},{...s(8,3,'#a9a8a3','#4c5052',3.2,3.3,.66,.6,3.6),wk:3},{...s(8,2,'#54585b','#2c2f32',3.0,3.3,.6,.62,3.6),wk:1}];
// Brick here is greyer than the screen made it: street views of September and October 2026 show pale grey-beige where we had yellow. Take the yellow out of every brick and stone colour.
const KEEP=/Novotel|Brookline|Arlington|Outlet|Red Parking|Pink/;
const grey=h=>{if(!h||h[0]!=='#')return h;const v=[1,3,5].map(i=>parseInt(h.substr(i,2),16)),mx=Math.max(...v),mn=Math.min(...v),d=mx-mn;if(d<8||v[0]!==mx||v[2]!==mn)return h;const hue=60*(v[1]-v[2])/d,k=hue>27?.52:hue>18?.68:.86,l=v[0]*.3+v[1]*.59+v[2]*.11;return'#'+v.map(q=>Math.round(l+(q-l)*k).toString(16).padStart(2,'0')).join('')};
for(const[n,q]of[...Object.entries(N),...RES.map((q,i)=>['',q])]){if(KEEP.test(n)||q.x>1)continue;q.c=grey(q.c);if(q.wk!==4)q.c2=grey(q.c2);if(q.fin)q.fin=[grey(q.fin[0]),...q.fin.slice(1)];if(q.bd)q.bd=[grey(q.bd[0]),...q.bd.slice(1)];for(const b of['bal','lb','cb'])if(q[b]&&q[b][5]){q[b]=[...q[b]];q[b][5]=grey(q[b][5])}}
for(const k of['Madison West - Quintain Living','Madison East - Quintain Living'])Object.assign(N[k],{c:'#4b4743',c2:'#c8c1b4',fin:['#c8c1b4',1,.75,.62]});N['Madison base'].c='#c8c1b4';
// eighth pass: Canada Gardens. Thomson, the three east blocks and the lower links between them share one mixed brick (fc 4) with dark metal balconies; Heward, Lismer and Collyer are
// dark brown with a pale band every third storey, the top three storeys pale (tp: [colour, storeys]) and balconies set into two corners. nd 2: no made-up doors, bands kept ·
// j0: balconies from the first storey · bk: [storeys, other balcony lower down] · bf(L, bay): which bays have one. Photographs of the front, of Thomson from below and of the deck.
{const MX='#7f7067',MT='#2b2a2a',mix={x:0,c:MX,c2:'#2a2a2b',fc:4,bn:0,wk:0,grp:0,lg:0,lb:null,cb:null,sg:0,run:null,fin:null},bar=[MT,2,0,1.5,1,MT];
 Object.assign(N['Thomson'],mix,{t:0,bw:2.98,fh:3.05,ww:.46,wh:.80,nd:2,j0:1,bal:['#93a9a6',2,1,1.5,1,MT],bk:[8,bar],bf:(L,k)=>L<20?k%2===0:k===4||k===7||k===10,bd:['#77665f',3,.09,.34]});
 for(const k of['Varley','Jackson','Seath'])Object.assign(N[k],mix,{t:0,bw:3.0,fh:3.0,ww:.46,wh:.76,bal:[MT,3,0,1.5,1,MT],bd:['#a39c92',3,.07,.34]});
 N['Canada link']={...N['Varley'],fh:2.9,bal:[MT,4,0,1.5,1,MT],bd:['#a39c92',3,.07,.34],nd:2};
 for(const k of['Heward','Lismer','Collyer'])Object.assign(N[k],{t:8,x:0,c:'#5d4d44',c2:'#2c2a29',fc:0,bn:0,wk:0,grp:3,bw:2.3,fh:2.95,ww:.46,wh:.80,lg:0,lb:null,cb:null,sg:0,run:null,fin:null,nd:2,tp:['#bdb9b1',3],bal:[MT,4,0,1.4,1,MT],bf:(L,k)=>L>20&&k%4===1,bd:['#cdc8be',3,.07,.40]})}
window.WSTYLES={N,RES,HOUSE,SHED,AT,NUM,HN,ENT,ID,WORKS,LOW};})();
if(typeof module!=='undefined')module.exports=window.WSTYLES;
