import glob,re,os
R=os.path.dirname(os.path.abspath(__file__));js=''.join(open(f).read().rstrip('\n')+'\n\n' for f in sorted(glob.glob(R+'/src/[0-9]*.js')))
h=open(R+'/src/page.html').read();open(R+'/../index.html','w').write(h.replace('/*APP*/',js));print(len(js))
