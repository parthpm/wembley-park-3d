# check.py <folder of pictures> <first> <last> <sheet.jpg>: looks at every picture before they are encoded. Black edges or a black picture end it with an error; a jump out of line with its
# neighbours (brightness, or how much changes) is only named: look there. The sheet shows 28 pictures in order
import sys,numpy as np
from PIL import Image
from concurrent.futures import ThreadPoolExecutor as T
d,a,b,out=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
def m(i):
    im=Image.open('%s/%04d.png'%(d,i)).convert('RGB');p=np.asarray(im);e=[k for k,v in(('top',p[0]),('bottom',p[-1]),('left',p[:,0]),('right',p[:,-1]))if v.max()<3]
    return i,np.asarray(im.resize((192,108),Image.BOX)).astype(float),e
with T(6) as t:R=list(t.map(m,range(a,b+1)))
bad=[(i,'black' if s.mean()<8 else 'black edge '+' '.join(e)) for i,s,e in R if e or s.mean()<8]
D=[(R[k+1][0],R[k+1][1].mean()-R[k][1].mean(),np.abs(R[k+1][1]-R[k][1]).mean()) for k in range(len(R)-1)]
for k,(i,x,c) in enumerate(D):
    N=[D[j] for j in range(max(0,k-4),min(len(D),k+5)) if j!=k];u,v=np.median([q[1] for q in N]),np.median([q[2] for q in N])
    if abs(x-u)>max(.8,.16*v) or c>1.35*v+.5:print('look at %d: brightness %+.1f (around it %+.1f), change %.1f (around it %.1f)'%(i,x,u,c,v))
L=sorted({round(a+(b-a)*k/27) for k in range(28)});w,h=Image.open('%s/%04d.png'%(d,a)).size;w,h=(360,360*h//w) if w>h else (200,200*h//w);S=Image.new('RGB',(w*7,h*-(-len(L)//7)))
for k,i in enumerate(L):S.paste(Image.open('%s/%04d.png'%(d,i)).convert('RGB').resize((w,h),Image.LANCZOS),(k%7*w,k//7*h))
S.save(out,quality=88);print(len(R),'pictures looked at,',len(bad),'bad',bad[:6]);sys.exit(1 if bad else 0)
