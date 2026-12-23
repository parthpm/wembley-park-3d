"""stay.py <folder>: whoever still has the page of the last release open, or in the browser's ten minutes, goes on asking for its files. Called by deploy.sh: they are laid beside the new ones for one more release"""
import subprocess,sys,re,os,json
o=sys.argv[1];B='refs/remotes/origin/gh-pages';g=lambda *a:subprocess.run(['git',*a],capture_output=True,check=True).stdout
m=re.search(r'const H=(\{.*?\]\})',g('show',B+':index.html').decode());tree=set(g('ls-tree','-r','--name-only',B).decode().split('\n'))
# the last page names its files; one from before the prints used the plain names
last=[re.sub(r'(\.\w+)$',lambda e:'.'+h[0]+e[1],f) for f,h in json.loads(m[1]).items()] if m else [f for f in tree if f.startswith('data/')]
n=0
for f in last:
    if f in tree and not os.path.exists(o+"/"+f):os.makedirs(os.path.dirname(o+'/'+f),exist_ok=True);open(o+'/'+f,'wb').write(g('show',B+':'+f));n+=1
print(n,'files of the last release stay for one more')
