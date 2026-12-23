"""data/sound.js keeps what is heard first (the crowd's roar, the city, talk); the rest goes to data/sound2.js, which comes once the ride has begun. No recording is changed. Run after kit/packsound.py."""
import json,os,gzip
R=os.path.dirname(os.path.abspath(__file__))+'/../../data/';s=open(R+'sound.js').read();K='window.WSND=';i=s.index(K);D=json.loads(s[i+len(K):s.rindex('}')+1]);F=('roar','city','walla');assert len(D)>len(F),'split already'
for n,o in(('sound.js',{k:D[k] for k in F}),('sound2.js',{k:v for k,v in D.items() if k not in F})):
    t=s[:i]+('window.WSND=' if n=='sound.js' else 'window.WSND2=')+json.dumps(o,separators=(',',':'))+';\n';open(R+n,'w').write(t);print(n,list(o),len(gzip.compress(t.encode(),6)))
