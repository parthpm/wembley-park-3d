# coarser.py <kit.js> <shape> <steps> [bare]: stores the corners of a shape in data/kit.js in steps of so many twentieths of a millimetre. The normals keep their fineness, so nothing of it is seen. bare: without them, the page works them out from the shape (17a_ridekit.js)
import sys,json,zlib,base64,numpy as np
f,k,st=sys.argv[1],sys.argv[2],int(sys.argv[3]);s=open(f).read();i=s.index('window.WKIT=')+12;h=s[:i];K=json.JSONDecoder().raw_decode(s[i:])[0]
q=K[k];n=q['v'];b=np.frombuffer(zlib.decompress(base64.b64decode(q['z'])),np.uint8);out=[]
for a in range(3):
  z=b[a*2*n:a*2*n+n].astype(int)|b[a*2*n+n:a*2*n+2*n].astype(int)<<8;d=(z>>1)^-(z&1);p=np.cumsum(d);p=((p+32768)&65535)-32768
  p=np.round(p/st).astype(int)*st;d=np.diff(p,prepend=0);z=((d<<1)^(d>>31))&65535;out+=[(z&255).astype(np.uint8),(z>>8).astype(np.uint8)]
r=np.concatenate(out+([np.zeros(3*n,np.uint8),b[9*n:]] if 'bare' in sys.argv else [b[6*n:]])).tobytes();c=zlib.compressobj(9,8,15,9);z=base64.b64encode(min(zlib.compress(r,9),c.compress(r)+c.flush(),key=len)).decode()
print(k,n,'corners',len(q['z']),'->',len(z));q['z']=z;open(f,'w').write(h+json.dumps(K,separators=(',',':'))+';')
