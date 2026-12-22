// Puts the source files in build order and, in the part that is built while the ride is already running, adds pause points.
// Called by build.py:  node --expose-internals stage.cjs <src dir>   -> the joined script on stdout
const fs=require('fs'),path=require('path');const R=process.argv[2];
// what the first picture and the bike need. Everything else follows 21_loop.js, in number order
const EARLY=/^(0[0-3]|04_|05|06|07|08|09|10|11|12|13|14_|17a_ridekit|17b|18_|18b_tiles|18c_nature|19|20|21)/;
const all=fs.readdirSync(R).filter(f=>/^\d.*\.js$/.test(f)).sort(),early=all.filter(f=>EARLY.test(f)),late=all.filter(f=>!EARLY.test(f));
const read=f=>fs.readFileSync(path.join(R,f),'utf8').replace(/\n+$/,'')+'\n\n';
let parse=null;try{parse=require('internal/deps/acorn/acorn/dist/acorn').parse}catch{process.stderr.write('stage.cjs: no parser in this node, so no pause points\n')}
const map=[];
function pauses(src,no){if(!parse)return src;const ast=parse(src,{ecmaVersion:'latest',sourceType:'module',allowAwaitOutsideFunction:true,locations:true}),ins=[];map.push(no);
 const P=n=>`if(SLO.end<performance.now())await breathe(${no*1000+n.loc.start.line});`;
 const list=(b,d)=>b.forEach(n=>{if(!/^(Function|Class|Import|Export|Empty)/.test(n.type))ins.push([n.start,P(n)]);into(n,d)});
 // loops: pause between rounds of the outer one only; asking the clock in every inner round would cost more than it saves
 const body=(n,d)=>{if(d>1)return;if(n.type==='BlockStatement'){if(d<2)list(n.body,d)}else{ins.push([n.start,'{'+P(n)]);into(n,d);ins.push([n.end,'}'])}};
 const into=(n,d)=>{if(!n)return;switch(n.type){case'BlockStatement':list(n.body,d);break;case'IfStatement':for(const q of[n.consequent,n.alternate])if(q?.type==='BlockStatement')list(q.body,d);else if(q?.type==='IfStatement')into(q,d);break;case'TryStatement':list(n.block.body,d);break;case'LabeledStatement':into(n.body,d);break;case'ForStatement':case'ForOfStatement':case'ForInStatement':case'WhileStatement':body(n.body,d+1)}};
 // functions marked async in these files pause too, as long as their callers wait for them
 const fns=n=>{if(!n||typeof n!=='object')return;if(Array.isArray(n))return n.forEach(fns);if(/Function/.test(n.type||'')&&n.async&&n.body.type==='BlockStatement')list(n.body.body,0);for(const k in n)if(k!=='loc'&&n[k]&&typeof n[k]==='object')fns(n[k])};fns(ast.body);
 list(ast.body,0);ins.sort((a,b)=>a[0]-b[0]);let o='',at=0;for(const[i,t]of ins){o+=src.slice(at,i)+t;at=i}return o+src.slice(at)}
const T=process.env.FT?f=>`(window.FT??=[]).push(['${f}',performance.now()]);\n`:()=>'';
// after these files, what has been made so far goes on show
const SHOW=/^(04b_far|14b_places|16c_fleet_draw|16c_shops|17c_life|17e_match|18b_z)/,see=f=>SHOW.test(f)?'poolAll();SLO.show();\n':'';
process.stdout.write(early.map(f=>read(f)+T(f)).join('')+'SLO.begin();\n\n'+late.map(f=>pauses(read(f),all.indexOf(f))+see(f)+T(f)).join(''));
fs.writeFileSync(path.join(require('os').tmpdir(),'wembley-stage.json'),JSON.stringify(all));
