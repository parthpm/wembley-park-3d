"""stay.py <folder> [MB]: whoever still has an older page open, or in some cache, goes on asking for its files. Called by deploy.sh: they are laid beside the new ones.
Kept is every file of every release that was the published one at some time in the last 7 days, and in any case of the last three. A page from before the prints asked for plain names: those stay as long.
The whole site may have 900 MB (GitHub Pages takes 1000): the oldest releases beyond the last three go first; is it still too large, the release stops here"""
import subprocess,sys,re,os,json,time
o=sys.argv[1];MOST=float(sys.argv[2] if len(sys.argv)>2 else 900)*1e6;B='refs/remotes/origin/gh-pages';DAYS,LEAST=7,3;g=lambda *a:subprocess.run(['git',*a],capture_output=True,check=True).stdout
def asks(c):
    """the files the page of this release asks for"""
    tree={l.split('\t')[1]:l.split()[2] for l in g('ls-tree','-r',c).decode().splitlines()}
    if 'index.html' not in tree:return {}
    h=g('show',c+':index.html').decode();m=re.search(r'const H=(\{.*?\]\})',h)
    f=[re.sub(r'(\.\w+)$',lambda e:'.'+p[0]+e[1],f) for f,p in json.loads(m[1]).items()]+re.findall(r'data/[\w.-]+\.(?:jpg|png|webmanifest)',h) if m else [f for f in tree if f.startswith('data/')]
    return {q:tree[q] for q in f if q in tree}
size=sum(os.path.getsize(os.path.join(a,f)) for a,_,F in os.walk(o) for f in F);n=b=k=0;until=time.time()# when a release was replaced: the newest one is, now
for i,l in enumerate(g('log','--first-parent','--format=%H %ct',B).decode().split('\n')[:-1]):
    c,t=l.split()
    if i>=LEAST and until<time.time()-DAYS*86400:break
    new={f:g('cat-file','blob',s) for f,s in asks(c).items() if not os.path.exists(o+'/'+f)};more=sum(map(len,new.values()))
    if i>=LEAST and size+b+more>MOST:print(f'NOTE: no room for releases older than the last {k}: the site would be larger than {MOST/1e6:.0f} MB');break
    until=int(t);k+=1
    for f,d in new.items():
        os.makedirs(os.path.dirname(o+'/'+f) or o,exist_ok=True);open(o+'/'+f,'wb').write(d);n+=1;b+=len(d)
print(f'{n} files of the last {k} releases stay ({b/1e6:.0f} MB)')
if size+b>MOST:raise SystemExit(f'stay.py: STOPPED, the site would be {(size+b)/1e6:.0f} MB, more than {MOST/1e6:.0f}')
