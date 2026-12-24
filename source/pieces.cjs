// Cuts a data file into its entries, so that only the one that is wanted is sent: one recording. Called by site.py:  node pieces.cjs <data folder>  -> {"sound.roar.js":"...", ...} and "whole": the files that are cut up
// The page asks with SLO.file('data/sound2.js','bus') (KEEP.pick in src/keep.js). On the page in one file, which has no pieces, the same call loads the whole.
const fs=require('fs'),vm=require('vm'),path=require('path'),D=process.argv[2];
// file: the name it sets on window
const CUT={sound2:'WSND2'};
const out={whole:[]};
for(const f in CUT){const p=path.join(D,f+'.js');if(!fs.existsSync(p))continue;const src=fs.readFileSync(p,'utf8'),w={},n=CUT[f];vm.runInNewContext(src,{window:w});const v=w[n];if(!v||typeof v!=='object')throw Error(f+'.js does not set window.'+n);
 // who made it, and under which licence, goes with every piece
 const head=(src.match(/^(?:\s*(?:\/\/[^\n]*\n|\/\*[\s\S]*?\*\/\s*\n?))+/)||[''])[0].trim();
 for(const k of Object.keys(v)){if(!/^\w+$/.test(k))throw Error(f+'.js: entry '+k);const one=JSON.stringify(v[k]),back=vm.runInNewContext('('+one+')');if(JSON.stringify(back)!==one||one===undefined)throw Error(f+'.js: entry '+k+' is not plain data');
  out[f+'.'+k+'.js']=(head?head+'\n':'')+`(window.${n}=window.${n}||{})[${JSON.stringify(k)}]=${one};\n`}
 out.whole.push(f+'.js')}
process.stdout.write(JSON.stringify(out));
