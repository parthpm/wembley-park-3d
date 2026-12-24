# blender -b -P bake.py -- <work> <shape: near or mid> <size of the picture>: what the few triangles cannot hold (folds, laces, lids, seams) goes into a picture: how hollow or worn a place is, which way the weather went there, and how much more sky it sees than the flat triangle does
import sys,math,numpy as np,bpy
from mathutils.bvhtree import BVHTree
from mathutils import Vector
A=sys.argv[sys.argv.index('--')+1:];W=A[0];S=int(A[2]);Z=np.load(f'{W}/{A[1]}.npz');P=Z['P'].astype(float);T=Z['T'];N=Z['N'];H=np.load(W+'/'+(A[4] if len(A)>4 else 'high.npz'));hp=H['P'].astype(float);ht=H['T']
if (hp[ht[:,0]]*np.cross(hp[ht[:,1]],hp[ht[:,2]])).sum()<0:ht=ht[:,::-1]
fn=np.cross(hp[ht[:,1]]-hp[ht[:,0]],hp[ht[:,2]]-hp[ht[:,0]]);hn=np.zeros_like(hp)
for k in range(3):np.add.at(hn,ht[:,k],fn)
hn/=np.linalg.norm(hn,axis=1,keepdims=True)+1e-12;h1,h2=H['h1'],H['h2']
bpy.ops.wm.read_factory_settings(use_empty=True);me=bpy.data.meshes.new('s');me.from_pydata(P.tolist(),[],T.tolist());o=bpy.data.objects.new('s',me);bpy.context.scene.collection.objects.link(o);bpy.context.view_layer.objects.active=o;o.select_set(True)
# pieces: grown from triangle to triangle as long as they face much the same way, then laid flat, and packed by Blender
fa=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]);ar=np.linalg.norm(fa,axis=1);fu=fa/(ar[:,None]+1e-12);E={};nb=[[] for _ in T]
for f,t in enumerate(T):
    for a,b in((0,1),(1,2),(2,0)):E.setdefault(tuple(sorted((int(t[a]),int(t[b])))),[]).append(f)
for l in E.values():
    if len(l)==2:nb[l[0]].append(l[1]);nb[l[1]].append(l[0])
C=np.full(len(T),-1);AX=[]
import heapq
def grow(lim,ord_):
    for s0 in ord_:
        if C[s0]>=0:continue
        c=len(AX);ax=fu[s0].copy();sm=fa[s0].copy();h=[(0,int(s0))];AX.append(ax)
        while h:
            _,f=heapq.heappop(h)
            if C[f]>=0 or f!=s0 and fu[f]@AX[c]<lim:continue
            C[f]=c;sm+=fa[f];AX[c]=sm/np.linalg.norm(sm) if np.linalg.norm(sm)>1e-9 else np.array([0,0,1.])
            for g in nb[f]:
                if C[g]<0:heapq.heappush(h,(1-fu[g]@AX[c],g))
# seeds: the broad front, the back, the two sides, then whatever is largest
grow(.30,np.argsort(-(ar*(1+2*np.abs(fu[:,2])))))
for _ in range(8):# crumbs go to a neighbour that can see them
    n=np.bincount(C,minlength=len(AX));k=0
    for f in range(len(T)):
        if n[C[f]]<14:
            o_=[(n[C[g]],C[g]) for g in nb[f] if C[g]!=C[f] and fu[f]@AX[C[g]]>.04 and n[C[g]]>=n[C[f]]]
            if o_:C[f]=max(o_)[1];k+=1
    if not k:break
def flat(c):
    m=np.nonzero(C==c)[0];a=AX[c];u=np.cross([0,1,0],a) if abs(a[1])<.95 else np.array([1.,0,0]);u/=np.linalg.norm(u);w=np.cross(a,u);return m,np.stack([P[T[m]]@u,P[T[m]]@w],-1)
# where a piece lies over itself (an arm before the chest) what comes later leaves it and makes a piece of its own
for turn in range(12):
    out=0
    for c in np.unique(C):
        m,q=flat(c);g=max((q.max((0,1))-q.min((0,1))).max()/220,1e-4);q=(q-q.min((0,1)))/g;own={}
        # the nearest to the eye keep their place
        o_=np.argsort(-(P[T[m]].mean(1)@AX[c]))
        for i in o_:
            a_,b_,c_=q[i];x0,y0=np.floor(q[i].min(0)).astype(int);x1,y1=np.ceil(q[i].max(0)).astype(int);X,Y=np.meshgrid(np.arange(x0,x1+1)+.5,np.arange(y0,y1+1)+.5);d=(b_[0]-a_[0])*(c_[1]-a_[1])-(b_[1]-a_[1])*(c_[0]-a_[0])
            if ar[m[i]]<1e-9:continue
            if d<=1e-9:C[m[i]]=-1;out+=1;continue
            w1=((X-a_[0])*(c_[1]-a_[1])-(Y-a_[1])*(c_[0]-a_[0]))/d;w2=((b_[0]-a_[0])*(Y-a_[1])-(b_[1]-a_[1])*(X-a_[0]))/d;k=(w1>.08)&(w2>.08)&(w1+w2<.92);cells=list(zip(X[k].astype(int),Y[k].astype(int)));hit=[own[e] for e in cells if e in own]
            if len(hit)>max(1,.12*len(cells)):C[m[i]]=-1;out+=1;continue
            for e in cells:own[e]=m[i]
    if not out:break
    l=np.nonzero(C<0)[0];grow(.15,l[np.argsort(-ar[l])])
for f in np.nonzero(C<0)[0]:C[f]=len(AX);AX.append(fu[f] if np.linalg.norm(fu[f])>.5 else np.array([0,0,1.]))
print('pieces over themselves after',turn+1,'turns:',out)
uv=np.zeros((len(T),3,2))
for c in np.unique(C):
    m=C==c;a=AX[c];u=np.cross([0,1,0],a) if abs(a[1])<.95 else np.array([1.,0,0]);u/=np.linalg.norm(u);w=np.cross(a,u);uv[m]=np.stack([P[T[m]]@u,P[T[m]]@w],-1)
print('pieces',len(np.unique(C)))
L=me.uv_layers.new(name='u');
# every piece at a place of its own, so that Blender takes it for one island
for k,c in enumerate(np.unique(C)):uv[C==c]+=np.array([k%20,k//20])*3.
L.data.foreach_set('uv',uv.reshape(-1).astype(np.float32));bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.select_all(action='SELECT');bpy.ops.uv.pack_islands(margin=2./S,rotate=True,scale=True);bpy.ops.object.mode_set(mode='OBJECT')
uv=np.zeros(len(me.loops)*2,np.float32);me.uv_layers.active.data.foreach_get('uv',uv);uv=uv.reshape(-1,3,2).astype(float)
q=np.round(uv*4095).astype(int);key={};F=np.zeros_like(T);src=[];U=[]
for i,t in enumerate(T):
    for k in range(3):
        c=(int(t[k]),*q[i,k])
        if c not in key:key[c]=len(src);src.append(c[0]);U.append(c[1:])
        F[i,k]=key[c]
U=np.array(U);tree=BVHTree.FromPolygons([Vector(p) for p in hp],ht.tolist());v=np.zeros((S,S));dy=np.zeros((S,S));pos=np.zeros((S,S,3));got=np.zeros((S,S),bool)
for i,t in enumerate(T):
    a,b,c=uv[i]*S;x0,y0=np.floor(uv[i].min(0)*S).astype(int);x1,y1=np.ceil(uv[i].max(0)*S).astype(int);d=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
    if abs(d)<1e-9:continue
    for y in range(max(0,y0),min(S,y1+1)):
        for x in range(max(0,x0),min(S,x1+1)):
            px,py=x+.5,y+.5;w1=((px-a[0])*(c[1]-a[1])-(py-a[1])*(c[0]-a[0]))/d;w2=((b[0]-a[0])*(py-a[1])-(b[1]-a[1])*(px-a[0]))/d;w0=1-w1-w2
            if min(w0,w1,w2)<-.02 or got[y,x]:continue
            p=P[t[0]]*w0+P[t[1]]*w1+P[t[2]]*w2;n=N[t[0]]*w0+N[t[1]]*w1+N[t[2]]*w2;n/=np.linalg.norm(n)+1e-9;r=tree.find_nearest(Vector(p));f=ht[r[2]];r=np.array(r[0]);e=1/(np.linalg.norm(hp[f]-r,axis=1)+1e-4);e/=e.sum()
            m=(hn[f]*e[:,None]).sum(0);v[y,x]=.5-1.5*((h1[f]*e).sum()-.5)-.8*((h2[f]*e).sum()-.5);dy[y,x]=(m[1]-n[1])*.8+(m[2]-n[2])*.25 if m@n>0 else 0
            if m@n<.25:v[y,x]=.47# the skin of something else lies nearer here: a hand on a sleeve
            pos[y,x]=p;got[y,x]=True
np.savez(f'{W}/{A[1]}_b.npz',src=np.array(src),P=P[src],N=N[src],c=Z['c'][src],T=F,U=U,v=v,dy=dy,pos=pos,got=got);print(A[1],'points with seams',len(src),'of',len(P),'picture filled',round(got.mean(),2))
