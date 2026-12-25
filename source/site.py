"""Lays out what is published:  python3 site.py <empty folder>
The page in the repository is one readable file that opens from disk. The published one is the same page as a small shell: its code (app.js) and every file in data/ get a print of their content in the name
(tex.js -> tex.1a2b3c4d5e.js), and src/keep.js keeps them in the browser's store, so nobody loads the same thing twice. Comments and indentation stay here (strip.cjs)."""
import re,os,sys,json,shutil,hashlib,subprocess
from concurrent.futures import ThreadPoolExecutor
R=os.path.dirname(os.path.abspath(__file__));P=os.path.dirname(R)
def node(f,*a,**k):
    r=subprocess.run(['node','--expose-internals',R+'/'+f,*a],capture_output=True,text=True,**k)
    if r.stderr:print(r.stderr.strip()[-1500:],file=sys.stderr)
    if r.returncode:raise SystemExit('site.py: '+f+' failed')
    return r.stdout
def code():return node('stage.cjs',R+'/src')
def page():
    """the page with the loader in it, without the town's code"""
    return open(R+'/src/page.html').read().replace('/*KEEP*/',open(R+'/src/keep.js').read().rstrip('\n'))
def css(s):
    # strings first, so that nothing inside them is touched
    s=re.sub(r'("[^"\n]*"|\'[^\'\n]*\')|/\*.*?\*/',lambda m:m[1] or '',s,flags=re.S);return re.sub(r'\n\s*','\n',s).strip()
def shell(h,prints):
    """the small page: no code of the town, the names with their prints, no preloads of files the loader asks for itself"""
    mods=[];js=code()
    def out(m):mods.append((m[1].strip(),m[2]));return''
    js=re.sub(r"^import (.+?) from '([^']+)';\n",out,js,flags=re.M)
    if re.search(r'^import\b|import\.meta',js,re.M):raise SystemExit('site.py: an import that is not understood')
    # `import * as THREE` becomes an argument, `import {A} from` a constant: a plain script can be kept and run from the store, a module cannot everywhere
    arg=[f'M{i}' for i in range(len(mods))];head=''.join(f'const {n[5:].strip() if n.startswith("* as ") else n.replace(" as ",":")}={a};' for a,(n,_) in zip(arg,mods))
    app='"use strict";window.WPAPP=async('+','.join(arg)+')=>{'+head+'\n'+js+'\n};\n//# sourceURL=app.js\n'
    app='//# sourceURL=app.js\n'.join([node('strip.cjs',input=app.replace('//# sourceURL=app.js\n',''))+'\n',''])
    a=app.encode();prints={'app.js':a,**{f:b for f,b in prints.items() if f.endswith(('.js','.jpg','.webp','.mp4','.woff2'))}};H={f:[hashlib.sha256(b).hexdigest()[:10],len(b)] for f,b in prints.items()}
    boot=''.join(f"import*as M{i} from'{u}';" for i,(_,u) in enumerate(mods))+'await KEEP.app(['+','.join(arg)+'])'
    h=re.sub(r'<script type="module">\n/\*APP\*/</script>',lambda m:'<script type="module">'+boot+'</script>',h);h=re.sub(r'<script src="data/[^"]+" onload="LP\(\)"></script>\n','',h);h=re.sub(r'<link rel="preload" as="script" href="data/[^\n]*\n','',h)
    name=lambda f:re.sub(r'(\.\w+)$',lambda m:'.'+H[f][0]+m[1],f) if f in H else f
    # files the page names itself, before any script
    h=re.sub(r'(?<=["(])data/[\w-]+\.(?:jpg|webp|png|webmanifest)(?=[")])',lambda m:name(m[0]),h)
    h=h.replace('/*PRINTS*/{}',json.dumps(H,separators=(',',':')))
    h=re.sub(r'<style>(.*?)</style>',lambda m:'<style>'+css(m[1])+'</style>',h,flags=re.S)
    I=re.findall(r'<script>(.*?)</script>',h,flags=re.S)
    with ThreadPoolExecutor(4) as E:J=iter(list(E.map(lambda t:node('strip.cjs',input=t),I)))
    h=re.sub(r'<script>.*?</script>',lambda m:'<script>'+next(J)+'</script>',h,flags=re.S)
    return h,app,H,name
def site(o):
    # what the page asks for goes out, and nothing else that lies in data/; one that is missing ends it here (files.cjs)
    L=json.loads(node('files.cjs',P));out=['data/'+f for f in sorted(os.listdir(P+'/data')) if not f.startswith('.') and 'data/'+f not in L]
    if out:print('not asked for by the page, stays here:',*out)
    os.makedirs(o+'/data',exist_ok=True);d={f:open(f'{P}/{f}','rb').read() for f in L}
    # what is wanted by the entry goes out by the entry
    cut=json.loads(subprocess.run(['node',R+'/pieces.cjs',P+'/data'],check=True,capture_output=True,text=True).stdout)
    for f in cut.pop('whole'):del d['data/'+f]
    d.update({'data/'+f:t.encode() for f,t in cut.items()})
    h,app,H,name=shell(page(),d)
    for f,b in {**d,'app.js':app.encode()}.items():open(o+'/'+name(f),'wb').write(b)
    for f in set(re.findall(r'(?<=["(])data/[\w.-]+\.(?:jpg|webp|png|webmanifest)(?=[")])',re.sub(r'const H=\{.*?\]\}','',h))):
        if not os.path.exists(o+'/'+f):raise SystemExit('site.py: the page asks for '+f+', which is not there')
    open(o+'/index.html','w').write(h);os.makedirs(o+'/docs',exist_ok=True)
    for a,b in(('credits.html','credits.html'),('docs/hero.jpg','hero.jpg'),('docs/hero.jpg','docs/hero.jpg'),('docs/start.webp','docs/start.webp')):
        if os.path.islink(P+'/'+a):raise SystemExit('site.py: '+a+' is a link')
        shutil.copy(P+'/'+a,o+'/'+b)
    c=open(o+'/credits.html').read();open(o+'/credits.html','w').write(c.replace('data/cabin.woff2',name('data/cabin.woff2')))
    return h,app
if __name__=='__main__':
    h,app=site(sys.argv[1]);print(f'page {len(h.encode())/1e3:.0f} kB, app {len(app.encode())/1e6:.2f} MB')
