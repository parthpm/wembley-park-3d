# python3 -I pack.py <work folder> <data folder>: near.npz, mid.npz, tiny.npz, manl.npz, capl.npz -> statue.js (all) and statue2.js (what is seen from close by, computers only)
# A shape is one block of number lists as src/00a_town.js unpacks them (NUMS), points in the order the triangles meet them:
#  t: how far back from the newest point; r: 0 for a new place, or how many points back the same place stands (where the picture has a seam); then for the new places only
#  p: 11 bits a direction, each the step from the place before, x y z one after the other; n: the way it faces, two numbers round the ball, steps as well; and c, hollow to worn, or for all points u, the place in the picture (12 bits)
import os,re,sys,base64,json,zlib,numpy as np
W,D=sys.argv[1:3]
def order(T):# triangles that share points one after another
    adj={}
    for i,t in enumerate(T):
        for v in t:adj.setdefault(int(v),[]).append(i)
    done=np.zeros(len(T),bool);o=[];st=[]
    for s in range(len(T)):
        if done[s]:continue
        st=[s]
        while st:
            i=st.pop(0)
            if done[i]:continue
            done[i]=True;o.append(i);st[:0]=[j for v in T[i] for j in adj[int(v)] if not done[j]][:6]
    return T[o]
def oct_(n):
    n=n/np.abs(n).sum(1,keepdims=True);x,y=n[:,0].copy(),n[:,1].copy();m=n[:,2]<0;a=(1-np.abs(y))*np.where(x>=0,1,-1);b=(1-np.abs(x))*np.where(y>=0,1,-1);x[m]=a[m];y[m]=b[m];return np.stack([x,y],1)
def nums(L):
    N=[];b=bytearray()
    for a in L:
        a=np.asarray(a,int).ravel();v=np.where(a>=0,a*2,-a*2-1);assert v.max(initial=0)<65536;N.append(len(a));b+=(v&255).astype(np.uint8).tobytes()+(v>>8).astype(np.uint8).tobytes()
    return [N,base64.b64encode(zlib.compress(bytes(b),9)).decode()]
step=lambda q:np.diff(np.vstack([np.zeros((1,q.shape[1]),int),q]),axis=0).T
def pack(f,normals=True,bits=11,pic=None):
    Z=np.load(f'{W}/{f}.npz');P,T,N,c=Z['P'],Z['T'],Z['N'],Z['c'];T=order(T);seen={};new=[]
    for t in T:
        for v in t:
            if int(v) not in seen:seen[int(v)]=len(new);new.append(int(v))
    T=np.vectorize(seen.get)(T);P,N,c=P[new],N[new],c[new];src=Z['src'][new] if pic is not None else np.arange(len(new));at={};r=[];one=[]
    for i,s in enumerate(src):
        if s in at:r.append(i-at[s])
        else:r.append(0);one.append(i)
        at[s]=i
    lo=P.min(0);s=float((P.max(0)-lo).max()/(2**bits-1));q=np.round((P-lo)/s).astype(int)[one];hi=-1;t=[]
    for v in T.ravel():t.append(hi+1-v);hi=max(hi,v)
    L=[t,r,step(q)]
    if normals:L.append(step(np.round(oct_(N[one])*63).astype(int)))
    if pic is not None:L.append(step(Z['U'][new]))
    elif normals:L.append(np.clip(np.round(c*160+30),0,255).astype(int))
    o={'o':[round(float(x),4) for x in lo],'s':round(s,7),'z':nums(L)}
    if pic:o['pic']='data:image/webp;base64,'+base64.b64encode(open(f'{W}/{pic}.webp','rb').read()).decode()
    print(f,len(P),'points',len(one),'places',len(T),'triangles',len(o['z'][1])*3//4,'bytes');return o
H='// The bronze footballer on the stadium\'s terrace: made by source/pipeline/statue (head, hands and boots from a Microsoft Rocketbox body, MIT licence; pose, dress and measures: source/pipeline/statue/notes.md).\n'
code=re.sub(r'/\*.*?\*/|(?<=\s)//[^\n]*','',open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'shape.js')).read(),flags=re.S).strip();code=re.sub(r'\n\s*','\n',code)
open(D+'/statue.js','w').write(H+'window.WSTATUE='+json.dumps({'tiny':pack('tiny',True,9),'mid':pack('mid_b',pic='mid'),'man':pack('manl_b',bits=10,pic='relief'),'cap':pack('capl_b',bits=9,pic='')},separators=(',',':'))[:-1]+',make:'+code+'};\n')
open(D+'/statue2.js','w').write(H+'window.WSTATUE2='+json.dumps(pack('near_b',pic='near'),separators=(',',':'))+';\n')
import gzip
for f in('statue','statue2'):b=open(f'{D}/{f}.js','rb').read();print(f,len(b),'gz',len(gzip.compress(b,9)))
