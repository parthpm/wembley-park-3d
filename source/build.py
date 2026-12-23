# writes ../index.html: the whole page in one file, to work on and to open from disk. What is published is laid out from the same parts by site.py
import os,sys,importlib.util
R=os.path.dirname(os.path.abspath(__file__));sys.dont_write_bytecode=True;s=importlib.util.spec_from_file_location('wpsite',R+'/site.py');S=importlib.util.module_from_spec(s);s.loader.exec_module(S)
js=S.code();open(R+'/../index.html','w').write(S.page().replace('/*APP*/',js));print(len(js))
