import sys,glob,os,numpy as np,cv2;from concurrent.futures import ProcessPoolExecutor
sys.argv=['x'];import post
S=post.S;G={'a':(.31,1.60,1.12,(1,1,1.01)),'b':(.24,1.40,1.20,(1.02,1,.97)),'c':(.23,1.52,1.20,(1.02,1,.97)),'d':(.21,1.52,1.18,(1.02,1,.96)),'e':(.13,1.30,1.14,(1,1,1.01))}
def one(f):
  o=f.replace('.exr','.png');n=os.path.basename(f)
  if os.path.exists(o):return o
  im,z=post.load(f);g=G[n[0]];e=np.load(S+f'bl/film/ev_{n[0]}.npy');r=post.grade(im,z,ev=g[0]/float(e),con=g[1],sat=g[2],tint=g[3],grain=.0,bloom=.035,fog=.00007);cv2.imwrite(o,(r[...,::-1]*255).astype(np.uint8));return o
def main(pat):
  F=sorted(glob.glob(S+'bl/film/'+pat+'*.exr'))
  for k in sorted({os.path.basename(f)[0] for f in F}):
    p=S+f'bl/film/ev_{k}.npy'
    if not os.path.exists(p):im,_=post.load([f for f in F if os.path.basename(f)[0]==k][0]);np.save(p,np.exp(np.log(np.clip(im.mean(2),1e-4,8)).mean()))
  with ProcessPoolExecutor(5) as ex:return list(ex.map(one,F))
if __name__=='__main__':
  import os as _o
  print(len(main(_o.environ.get('PAT',''))))
