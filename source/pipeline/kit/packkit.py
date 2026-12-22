import sys,json,base64,numpy as np
W=sys.argv[1];e=lambda a:base64.b64encode(a.tobytes()).decode();o={}
for k in('glove','sleeve','arm','drone'):
  Z=np.load(f'{W}/sound.out/{k}.npz');v,t,n,a=Z['v'],Z['t'],Z['n'],Z['a'];assert len(v)<65536
  o[k]=dict(p=e((v*20000).round().astype(np.int16)),n=e((n/np.linalg.norm(n,axis=1,keepdims=True)*127).round().astype(np.int8)),a=e((np.clip(a,0,1)*255).round().astype(np.uint8)),i=e(t.astype(np.uint16)))
s='// Gloved hand, jacket sleeve and drone body: original models, sculpted as distance fields (source/pipeline/kit).\nwindow.WKIT='+json.dumps(o)+';';open(W+'/sound/wembley-kit.js','w').write(s);print(len(s)//1024,'KB')
