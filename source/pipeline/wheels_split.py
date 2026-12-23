"""python3 wheels_split.py
data/wheels.js, as wheels/packw.py writes it, holds each kerbside model twice: from close up and from further off. The close-up shapes are three quarters of the file and are only seen from 15 to 40 m,
so each goes into a file of its own, data/wheels-<model>.js. Run wheels_outline.mjs afterwards: it puts the outlines of the close-up shapes (what you bump into) into data/wheels.js."""
import json,gzip,os
R=os.path.dirname(os.path.abspath(__file__))+'/../../data/';F=R+'wheels.js';K='window.WWHEEL=';s=open(F).read();i=s.index(K);D=json.loads(s[i+len(K):s.rindex('}')+1])
js=lambda o:json.dumps(o,separators=(',',':'));wire=lambda t:len(gzip.compress(t.encode(),6));by=dict(zip(('wheelie','euro','skip','ebike','digger','derbi','moped'),D['src']));print('before',wire(s))
for k,m in D['m'].items():
    if 'near' not in m:continue
    c=by[k];t=f"// {c['n']} by {c['by']}, CC BY 4.0, {c['url']}\nWWHEEL.m.{k}.near={js(m.pop('near'))};\n";open(R+f'wheels-{k}.js','w').write(t);print(k,wire(t))
t=s[:i]+K+js(D)+';\n';open(F,'w').write(t);print('wheels.js',wire(t))
