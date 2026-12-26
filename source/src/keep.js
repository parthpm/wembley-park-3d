/* ---------- never twice ----------
   Every file of the published page carries a print of its content in its name (H below, written by site.py: name -> print and length). What has been loaded once is kept in the browser's own store under
   that name, so a second visit asks the line for nothing but this small page, and after a release only for what has changed. The page itself is never kept: it always comes from the server and says by itself
   which files belong together, so an old and a new version cannot be mixed. Where the store is missing, full or refused, or the page is opened from disk (H is empty then), files load as they always did. */
window.KEEP=(()=>{const H=/*PRINTS*/{},/* other pages live at the same address: the name says whose store it is, and in which folder */NAME='wembley-park-1 '+new URL('.',location).pathname,on=Object.keys(H).length>0&&/^http/.test(location.protocol),now=()=>performance.now(),wait=ms=>new Promise(r=>setTimeout(r,ms)),got=new Map(),ran=new Map(),
 log=[],K={H,on,log,NAME,ver:(H['app.js']||[document.lastModified])[0],kept:0,sent:0,busy:0,look:0,lean:!!navigator.connection?.saveData,
 url:f=>on&&!H[f]?(lost(f),f):H[f]?f.replace(/(\.\w+)$/,'.'+H[f][0]+'$1'):f,
 /* files that phones have in their own size, written by source/pipeline/phone_pictures.py and people_split.py: <name>-p.js sets the same window.W... as <name>.js. Whoever needs one asks for it by its plain name */
 small:/^data\/(tex|rider|nature|rooms|faces|crowd|match|people1-\d+)\.js$/,
 /* the file that answers for f. part: only this entry of it (one recording, one body), where site.py has cut the file up (source/pieces.cjs); on the page in one file it is the whole */
 pick(f,part){if(K.phone)f=f.replace(K.small,'data/$1-p.js');if(part!==undefined){const p=f.replace(/\.js$/,'.'+part+'.js');if(H[p])return p}return f},
 /* tries of this browser that did not live to the end (00_imports.js counts them), and whether this page is the light one */
 /* a ride that ended without a goodbye was ended by the phone, for want of memory (the mark is left by 20y_in_the_hand.js): for a day this phone gets the lighter form at once */
 fails:(()=>{let frail=0;try{if(matchMedia('(pointer:coarse)').matches){if(sessionStorage.getItem('wpu-riding'))localStorage.setItem('wpu-frail',Date.now());sessionStorage.removeItem('wpu-riding');frail=Date.now()-(+localStorage.getItem('wpu-frail')||0)<864e5?1:0}}catch{}try{const a=JSON.parse(localStorage.getItem('wpu-try')||'null');return Math.max(frail,a&&Date.now()-a.t<9e5?a.n:0)}catch{return frail}})()};
{const q=new URLSearchParams(location.search),touch=matchMedia('(pointer:coarse)').matches;/* A computer that is too weak for the full town used to get it all the same, and the lighter one only after the page had died of it. Now it is asked first: little memory or two cores say so themselves, and the rest
  is told by a fixed piece of arithmetic, the best of five turns (other work only makes it longer). An M4 needs 2.2 ms a turn; from nearly four times that on the full town no longer moves evenly.
  One answer a tab, so that a page that loads itself anew stays what it was. ?lite=0: the full town in any case */
 K.weak=(()=>{if(touch||q.has('lite')||q.has('shot')||q.has('full'))return false;const n=navigator;try{const a=sessionStorage.getItem('wpu-weak');if(a)return a==='1'}catch{}
  let w=n.deviceMemory<=4||n.hardwareConcurrency<=2;if(!w){const A=new Float64Array(4096),turn=()=>{const t=performance.now();let x=.5;for(let i=0;i<4e5;i++){const k=i*7&4095;x=Math.sqrt(x*x+A[k]*.5+1.1)-.7;A[k]=x}K.bench=x;return performance.now()-t};let b=1e9;for(let i=0;i<5;i++)b=Math.min(b,turn());K.turn=b;w=b>8}
  try{sessionStorage.setItem('wpu-weak',w?'1':'0')}catch{}return w})();
 K.phone=q.get('lite')!=='0'&&(q.has('lite')||touch||K.weak||K.fails>0);
 K.plainCars=q.has('lite')?+q.get('lite')>=2:+(touch||K.weak)+K.fails>=2;K.rooms=!K.plainCars&&!q.has('norooms')}
/* how fast is the line? Megabits a second while anything was on its way. far(): how much earlier than on a good line things must be asked for, 1 to 3 */
let moved=0,since=0,took=0;K.rate=()=>{const s=(took+(since?now()-since:0))/1e3;return s>.2&&moved>2e5?moved*8/s/1e6:null};K.far=()=>{const r=K.rate();return r?Math.min(3,Math.max(1,12/r)):1};
/* a store that never answers must not hold up the start: after a while the line is asked instead. The time counts only while the page is free: in steps, because a page that has been busy building for two seconds would
   find its own alarm before the answer that has long been there, and load everything again. A store that has answered once is given four times as long */
/* a name that no file has is a mistake in the code: said aloud, so that every test ends with it, but the ride goes on */
const lost=f=>{log.push([f,'no such file']);setTimeout(()=>{throw Error('KEEP: there is no file '+f)})};
let alive=0;const soon=async(p,n=30)=>{let done=0;const q=Promise.resolve(p).then(v=>{done=1;alive=1;return v},e=>{done=1;log.push(['store',e?.name])});return Promise.race([q,(async()=>{for(let i=0;!done&&i<(alive?4*n:n);i++)await wait(100);if(!done)log.push(['store','no answer'])})()])};
let box=null;const store=()=>box||(box=(async()=>{/* asking for it can throw at once, where the browser allows no storage */try{if(on&&window.caches)return await soon(caches.open(NAME))}catch(e){log.push(['store',e.name])}})());
/* which release this page belongs to: one print of all the prints */
const REL=Object.values(H).reduce((a,h)=>(a*31+parseInt(h[0].slice(0,8),16))%2**45,7).toString(36);
/* is this the file its name speaks of? Its content is compared with the print, off to the side of the page, before anything of it is run or kept. Where a browser cannot (no https), or gives no answer within a second of free time, its length has to do */
let mute=false;const right=async(f,b)=>{if(b.size!==H[f][1])return false;const c=window.crypto?.subtle;if(!c||mute)return true;const t=now();let h,done=0;
 await Promise.race([(async()=>{try{h=new Uint8Array(await c.digest('SHA-256',await b.arrayBuffer()))}catch{}done=1})(),(async()=>{for(let i=0;!done&&!mute&&i<10;i++)await wait(100)})()]);if(!done&&!mute){mute=true;log.push([f,'print','no answer'])}if(!h)return true;K.look+=now()-t;return[...h.slice(0,5)].map(x=>x.toString(16).padStart(2,'0')).join('')===H[f][0]};
/* A page opened in a tab nobody has looked at yet, or made ready by the browser on a guess, loads nothing but itself. Once it has been seen the start goes on whatever happens; what comes during the ride waits while the tab is
   away. A picture drawn counts as seen, too: some apps show pages without saying so */
const eye=()=>!document.hidden?null:new Promise(r=>{const done=()=>{document.removeEventListener('visibilitychange',f);r()},f=()=>{if(!document.hidden)done()};document.addEventListener('visibilitychange',f);requestAnimationFrame(done)});let looked=false;
const seen=async()=>{if(!looked||window.PLAY)await eye();looked=true};
/* one try: read piece by piece, so that a line that has gone quiet is noticed (20 s without a byte) and the speed is known. From the second try on past the browser's ordinary cache, which may be what is wrong */
const fetch_=async(f,high,again)=>{const c=window.AbortController?new AbortController():null;let q=0;const quiet=()=>{clearTimeout(q);q=setTimeout(()=>c?.abort(),20000)};if(!K.busy++)since=now();quiet();try{
 const r=await fetch(K.url(f),{priority:high?'high':'auto',signal:c?.signal,cache:again?'reload':'default'});if(!r.ok)throw Error(r.status);const type=r.headers.get('content-type')||'';let b;
 if(r.body?.getReader){const d=r.body.getReader(),P=[];for(;;){const{done,value}=await d.read();if(done)break;P.push(value);quiet()}b=new Blob(P,{type})}else b=await r.blob();
 {const n=+r.headers.get('content-length')||b.size;K.sent+=n;moved+=n}if(!await right(f,b))throw Error('not what its name says, '+b.size);return b}finally{clearTimeout(q);if(!--K.busy){took+=now()-since;since=0}}};
/* into the store, one after another. One that never ends must not hold up the others: after a while the next has its turn, and after three of that kind this page keeps nothing more */
let row=Promise.resolve(),stuck=0;const put=(f,b)=>{row=row.then(async()=>{const s=stuck<3&&await store();if(!s)return;
 if(!await soon(s.put(K.url(f),new Response(b,{headers:{'content-type':b.type||'application/octet-stream'}})).then(()=>1,e=>{log.push([f,'not kept',e.name]);return 1}),50)){stuck++;log.push([f,'not kept','no end'])}}).catch(e=>log.push([f,'not kept',e.name]))};
const find=async f=>{try{return await find_(f)}catch(e){log.push([f,'store',e.name]);return null}},find_=async f=>{const s=await store(),r=s&&await soon(s.match(K.url(f))),b=r&&await soon(r.blob(),60);if(!b)return null;if(await right(f,b))return b;log.push([f,'store','not what its name says']);s.delete(K.url(f)).catch(()=>{});return null};
/* The server says three times that it has no such file: this page is older than what is published (a tab open for days, a copy out of some cache). Before the ride it loads itself anew, past the caches: once for each
   version of the page, and only if the server really has another one, so it can never go round in circles. Whoever rides is left in peace and does without that part.
   Looked at and loaded under an address of its own (?v=time), because the host's own caches may still hold the old page; the address is put right again at once */
let asks=false;{const u=new URL(location.href);if(/^\d{13}$/.test(u.searchParams.get('v')||''))try{u.searchParams.delete('v');history.replaceState(history.state,'',u)}catch{}}
const heal=async f=>{if(window.RIDE||asks)return;asks=true;try{const k='wpu-heal',m=sessionStorage.getItem(k)||'';if(m.includes(REL))return;const u=new URL(location.href);u.searchParams.set('v',Date.now());const r=await fetch(u,{cache:'reload'}),t=await r.text();
 if(r.ok&&/const H=\{/.test(t)&&!t.includes('"'+f+'":["'+H[f][0]+'"')){/* the ride may have begun meanwhile */if(window.RIDE)return;sessionStorage.setItem(k,m+' '+REL);location.replace(u)}}catch{}finally{asks=false}};
/* the content of a file, asked for once: from the store, else from the line, three tries. null: not to be had now; whoever asks again later gets a new try */
K.get=(f,high)=>{if(!H[f]){lost(f);return Promise.resolve(null)}if(!got.has(f)){const p=(async()=>{const t=now();let b=await find(f);if(b){K.kept+=b.size;log.push([f,'kept',Math.round(t),Math.round(now())]);return b}
 let no=0;for(let i=0;i<3;i++){await seen();try{b=await fetch_(f,high,i);log.push([f,'line',Math.round(t),Math.round(now())]);put(f,b);return b}catch(e){log.push([f,'try '+(i+1),e.message]);if(e.message==='404')no++;if(i<2)await wait(400+1600*i)}}got.delete(f);if(no>2)heal(f);return null})();got.set(f,p)}return got.get(f)};
/* have a file at hand soon, without running it */
K.ahead=(f,part)=>{f=K.pick(f,part);if(on&&!ran.has(f))K.get(f)};
/* run a script file; answers true when it has run, false when it could not be had. It runs out of the page's own memory; where a browser or a rule refuses that, from its address */
const tag=(src,done)=>new Promise(r=>{const s=document.createElement('script');s.src=src;s.onload=()=>{done?.();s.remove();r(true)};s.onerror=()=>{done?.();s.remove();r(false)};document.head.append(s)});
let plain=false;K.run=(f,part)=>{f=K.pick(f,part);if(!ran.has(f)){const p=(async()=>{let ok=false;if(!on)for(let i=0;i<3&&!ok;i++){if(i)await wait(400+1600*i);ok=await tag(K.url(f))}else{const b=await K.get(f);got.delete(f);if(b){if(!plain)try{const u=URL.createObjectURL(b.slice(0,b.size,'text/javascript'));ok=await tag(u,()=>URL.revokeObjectURL(u))}catch(e){log.push([f,'script from memory',e.name])}if(!ok){ok=await tag(K.url(f));if(ok&&!plain){plain=true;log.push([f,'run from its address'])}}}}return ok})().catch(e=>{log.push([f,'script',e.name]);return false}).then(ok=>{if(!ok)ran.delete(f);return ok});ran.set(f,p)}return ran.get(f)};
/* the picture in front of everything is asked for by the page itself, before anything else, and goes into the store out of what the browser has just loaded. The film is not kept: who comes back does without */
K.hold=async(f,o)=>{if(!on)return;try{const s=await store();if(!s||await s.match(K.url(f)))return true;const b=await(await fetch(K.url(f),o)).blob();if(!await right(f,b))return;put(f,b);return true}catch{}};
const tall=matchMedia('(max-aspect-ratio:7/10)').matches,PIC='data/intro-'+(tall?'tall':'wide')+'.jpg',R=document.documentElement.style,mark=v=>{try{return v?localStorage.setItem('wpu-pic',v):localStorage.getItem('wpu-pic')}catch{}};
const front=()=>{const l=document.createElement('link');l.rel='preload';l.as='image';l.href=K.url(PIC);l.fetchPriority='high';document.head.append(l)};
let coverURL;K.dropCover=()=>{K.shown=1;R.removeProperty('--pic');if(coverURL){URL.revokeObjectURL(coverURL);coverURL=null}};
if(on&&mark()===K.url(PIC)){R.setProperty('--pic','none');find(PIC).then(b=>{if(b)K.kept+=b.size;if(K.shown)return;if(b)coverURL=URL.createObjectURL(b);R.setProperty('--pic',`url(${coverURL||K.url(PIC)})`)})}else front();
/* Once this version has started well and lived for some seconds (22_late.js), older ones go; until then whoever has to go back finds everything. A page that is itself the older one, out of a cache or a tab of yesterday, throws
   nothing out: the browser remembers in which order the versions came */
/* Record the order in which pages opened. An older tab may finish its
   start after the new one has already saved its files. */
const releases='wpu-rel',prior=()=>JSON.parse(localStorage.getItem(releases)||'[]');
if(on)try{const a=prior();if(!a.includes(REL))localStorage.setItem(releases,JSON.stringify([...a,REL].slice(-9)))}catch{}
K.sweep=async()=>{if(!on)return;try{const s=await store();if(!s)return;
 const keys=await s.keys();if(prior().at(-1)!==REL)return;
 const L=new Set(Object.keys(H).map(f=>new URL(K.url(f),location).href));for(const q of keys)if(!L.has(q.url))await s.delete(q)}catch{}};
/* the first files, all asked for at once by this page itself: the town and its code before everything else, the rest as soon as those are here */
K.first=['tex','rider','nature','kit','people','cars','car-suv','car-van','car-fiat','wheels','shops'];if(K.rooms)K.first.push('rooms');if(K.plainCars)K.first=K.first.filter(f=>!f.startsWith('car-'));
if(H['app.js']){const A=['app.js','data/data.js','data/styles.js','data/street.js','data/places.js'];if(on)Promise.all(A.map(f=>K.get(f,1))).then(()=>{K.first.forEach(f=>K.ahead('data/'+f+'.js'));/* the picture in front, out of what the browser has just shown */if(mark()!==K.url(PIC))setTimeout(async()=>{if(await K.hold(PIC,{cache:'force-cache'}))mark(K.url(PIC))},3000)});
 K.app=async M=>{const no=()=>{throw Error('The town did not arrive. Is there a connection?')},p=K.run('app.js');await Promise.all(A.slice(1).map(async f=>{await K.run(f)||no();window.LP?.()}));await p||no();const f=window.WPAPP;delete window.WPAPP;return f(...M)}}
return K})();
