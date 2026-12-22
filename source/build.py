import re,os,subprocess
R=os.path.dirname(os.path.abspath(__file__));js=subprocess.run(['node','--expose-internals',R+'/stage.cjs',R+'/src'],check=True,capture_output=True,text=True).stdout
h=open(R+'/src/page.html').read();open(R+'/../index.html','w').write(h.replace('/*APP*/',js));print(len(js))
