// Puts the source files in build order and, in the part that is built while the ride is already running, adds pause points.
// Called by build.py:  node --expose-internals stage.cjs <src dir>   -> the joined script on stdout
const fs=require('fs'),path=require('path');const R=process.argv[2];
// Everything that can be seen from the start is built before the ride begins: nobody and nothing may pop up in view.
// Only what is out of sight follows: surface relief, the city beyond the site, the match inside the stadium, the acted scenes, reflections.
const LATE=/^(04a|04b|17d|17e|17f|17g|18a|18c_far|18d|22)/;
const all=fs.readdirSync(R).filter(f=>/^\d.*\.js$/.test(f)).sort(),early=all.filter(f=>!LATE.test(f)),late=all.filter(f=>LATE.test(f));
// wanted only by somebody who goes there (SLO.part in 00b_stage.js): the match inside the stadium
const GAME=/^(17d_b_crowd|17d_match_sim|17e_match|17g_match_stage)/;// on phones the full stands come first (17d_b_crowd), the teams only when somebody comes near the gates (SLO.teams)
const read=f=>fs.readFileSync(path.join(R,f),'utf8').replace(/\n+$/,'')+'\n\n';
let parse=null;try{parse=require('internal/deps/acorn/acorn/dist/acorn').parse}catch{process.stderr.write('stage.cjs: no parser in this node, so no pause points\n')}
const map=[];
function pauses(src,no){if(!parse)return src;const ast=parse(src,{ecmaVersion:'latest',sourceType:'module',allowAwaitOutsideFunction:true,allowReturnOutsideFunction:true,locations:true}),ins=[];map.push(no);
 /* such a function may run again when all is built and there is no deadline any more (SLO.end 1e18): then not even the clock is read. In a loop over a picture that was 80 ms */let late=false;
 const P=n=>`if(${late?'SLO.end<9e15&&':''}SLO.end<performance.now())await breathe(${no*1000+n.loc.start.line});`;
 const list=(b,d)=>b.forEach(n=>{if(!/^(Function|Class|Import|Export|Empty)/.test(n.type))ins.push([n.start,P(n)]);into(n,d)});
 // loops: pause between rounds of the outer one only; asking the clock in every inner round would cost more than it saves
 const body=(n,d)=>{if(d>1)return;if(n.type==='BlockStatement'){if(d<2)list(n.body,d)}else{ins.push([n.start,'{'+P(n)]);into(n,d);ins.push([n.end,'}'])}};
 const into=(n,d)=>{if(!n)return;switch(n.type){case'BlockStatement':list(n.body,d);break;case'IfStatement':for(const q of[n.consequent,n.alternate])if(q?.type==='BlockStatement')list(q.body,d);else if(q?.type==='IfStatement')into(q,d);break;case'TryStatement':list(n.block.body,d);break;case'LabeledStatement':into(n.body,d);break;case'ForStatement':case'ForOfStatement':case'ForInStatement':case'WhileStatement':body(n.body,d+1)}};
 // functions marked async in these files pause too, as long as their callers wait for them
 const fns=n=>{if(!n||typeof n!=='object')return;if(Array.isArray(n))return n.forEach(fns);if(/Function/.test(n.type||'')&&n.async&&n.body.type==='BlockStatement'){late=true;list(n.body.body,0);late=false}for(const k in n)if(k!=='loc'&&n[k]&&typeof n[k]==='object')fns(n[k])};fns(ast.body);
 list(ast.body,0);ins.sort((a,b)=>a[0]-b[0]);let o='',at=0;for(const[i,t]of ins){o+=src.slice(at,i)+t;at=i}return o+src.slice(at)}
// in the first part only functions that ask for it: async, and 'in slices' is the first thing they say
function slices(src,no){if(!parse||!src.includes("'in slices'"))return src;const ast=parse(src,{ecmaVersion:'latest',sourceType:'module',allowAwaitOutsideFunction:true,allowReturnOutsideFunction:true,locations:true}),ins=[],P=n=>`if(SLO.end<performance.now())await breathe(${no*1000+n.loc.start.line});`;
 const list=(b,d)=>b.forEach(n=>{if(!/^(Function|Class|Empty)/.test(n.type)&&n.directive===undefined)ins.push([n.start,P(n)]);into(n,d)}),into=(n,d)=>{if(n.type==='BlockStatement')list(n.body,d);else if(/^(For|ForOf|ForIn|While)Statement$/.test(n.type)&&d<1){if(n.body.type==='BlockStatement')list(n.body.body,d+1);else{ins.push([n.body.start,'{'+P(n.body)],[n.body.end,'}'])}}};
 const find=n=>{if(!n||typeof n!=='object')return;if(Array.isArray(n))return n.forEach(find);if(/Function/.test(n.type||'')&&n.async&&n.body.type==='BlockStatement'&&n.body.body[0]?.directive==='in slices')list(n.body.body,0);for(const k in n)if(k!=='loc'&&n[k]&&typeof n[k]==='object')find(n[k])};find(ast.body);
 ins.sort((a,b)=>a[0]-b[0]);let o='',at=0;for(const[i,t]of ins){o+=src.slice(at,i)+t;at=i}return o+src.slice(at)}
const T=process.env.FT?f=>`(window.FT??=[]).push(['${f}',performance.now()]);\n`:()=>'';
/* The page is one module, so everything at the top level is one enormous function. As soon as a loop in it runs hot, the browser compiles that whole function in the background
   (0.3 to 2 s), and every garbage collection has to wait until the compiler reaches a stopping point. So each top-level block and loop becomes a small function of its own. */
const awaits=n=>{if(!n||typeof n!=='object')return false;if(Array.isArray(n))return n.some(awaits);if(/Function/.test(n.type||''))return false;if(n.type==='AwaitExpression'||n.type==='ForOfStatement'&&n.await)return true;for(const k in n)if(k!=='loc'&&awaits(n[k]))return true;return false};
function wrap(src){if(!parse)return src;const ast=parse(src,{ecmaVersion:'latest',sourceType:'module',allowAwaitOutsideFunction:true,allowReturnOutsideFunction:true});let o='',at=0;for(const n of ast.body){if(!/^(Block|For|ForOf|ForIn|While|If|Try)Statement$/.test(n.type))continue;if(n.type==='IfStatement'&&n.end-n.start<200)continue;const a=awaits(n);o+=src.slice(at,n.start)+(a?';await(async()=>{':';(()=>{')+src.slice(n.start,n.end)+'})();';at=n.end}return o+src.slice(at)}
// after these files, what has been made so far goes on show
const SHOW=/^(04b_far|17d_a_bowl|18c_far)/,see=f=>SHOW.test(f)?'poolAll();SLO.show();\n':'';
// what phones do without: the city beyond the site, relief, and the map that wet glass is mirrored from
const FARF=/^(04a|04b|18a|18c_far|18d)/,out=f=>wrap(pauses(read(f),all.indexOf(f)))+see(f)+'SLO.made++;\n'+T(f),last=late.filter(f=>/^22/.test(f)),near=late.filter(f=>!FARF.test(f)&&!/^22/.test(f)&&!GAME.test(f)),far=late.filter(f=>FARF.test(f));
// between two of those files: has somebody asked for the match? Then that comes first (TEAM_.first in 17d_a_bowl.js)
const ASK='await TEAM_.first();\n';
// the first part, while the opening film comes in: a pause wherever more than 50 ms of work have gone by (tick.gap), between the files and, in those that work longest, between their steps
const AIR='if(performance.now()-tick.t>tick.gap)await tick.air();\n',LONG=/^(02c_road_field|02d_c_road_true|02d_wear|03_textures_ground|03a_land|04_facade_shader|06_wembley_stadium|09_road_bridges)/;
const airy=(f,src)=>{if(f<'01'||/^00/.test(f))return src;if(!parse||!LONG.test(f))return src+AIR;const ast=parse(src,{ecmaVersion:'latest',sourceType:'module',allowAwaitOutsideFunction:true,allowReturnOutsideFunction:true});let o='',at=0;for(const n of ast.body){if(/^(Function|Class|Import|Empty)/.test(n.type))continue;o+=src.slice(at,n.start)+AIR;at=n.start}return o+src.slice(at)+AIR};
process.stdout.write(early.map(f=>airy(f,wrap(slices(read(f),all.indexOf(f))))+(f>'01b'?`PRE.go('${f.slice(0,-3)}');\n`:'')+T(f)).join('')+'PRE.end();SLO.sum='+(near.length+last.length)+'+(mobile?0:'+far.length+');SLO.begin();\n\n'+'SLO.game=async()=>{\n'+late.filter(f=>/^17d_b_crowd/.test(f)).map(out).join('')+'SLO.teams=async()=>{\n'+late.filter(f=>GAME.test(f)&&!/^17d_b_crowd/.test(f)).map(out).join('')+'};\nif(!mobile)await SLO.teams()};\n\nif(SLO.on)await ZONE.run();\n'+near.map(out).join('')+ASK+'if(!mobile){\n'+far.filter(f=>/^04a/.test(f)).map(f=>out(f)+ASK).join('')+'await SLO.with(\'data/far.js\',async()=>{\n'+far.filter(f=>!/^04a/.test(f)).map(f=>out(f)+ASK).join('')+'},scene);\n}\nif(SLO.full){await SLO.game();if(!mobile)TEAM_.out()}\n'+last.map(out).join(''));
fs.writeFileSync(path.join(require('os').tmpdir(),'wembley-stage.json'),JSON.stringify(all));
