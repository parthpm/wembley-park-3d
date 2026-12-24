# The bronze footballer on the terrace, modelled as one solid volume.  blender -b -P sculpt.py -- <work folder> [voxel, metres]
# Measures: life scale here (1.83 m), twice that on the plinth; pose, clothes and folds after the openly licensed photographs in notes.md. The face is nobody's: a general head, no likeness.
# In: bodies.json (bodies.mjs, from data/match.js). Out: high.npz, points, triangles, how hollow or worn each point is.
# x to his left, y up, z to the front; the sole of the standing boot is at 0.
import sys,json,math,time
import numpy as np, openvdb as vdb, bpy, bmesh
A=sys.argv[sys.argv.index('--')+1:];WORK=A[0];VX=float(A[1]) if len(A)>1 else .005
LO=np.array([-.44,-.02,-.20]);HI=np.array([.36,1.92,.70]);N=np.ceil((HI-LO)/VX).astype(int)+1
F=np.full(N,.08,np.float32);T0=time.time()
AX=[LO[i]+VX*np.arange(N[i]) for i in range(3)]
nrm=lambda v:v/np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-9)
sst=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def box(lo,hi):
    a=np.clip(np.floor((np.array(lo)-LO)/VX).astype(int),0,N-1);b=np.clip(np.ceil((np.array(hi)-LO)/VX).astype(int)+1,1,N)
    s=tuple(slice(i,j) for i,j in zip(a,b));g=np.stack(np.meshgrid(*[AX[k][s[k]] for k in range(3)],indexing='ij'),-1).astype(np.float32);return s,g
def smin(a,b,k):
    if k<=0:return np.minimum(a,b)
    h=np.clip(.5+.5*(b-a)/k,0,1);return b*(1-h)+a*h-k*h*(1-h)
def curve(P,n):# Catmull-Rom through rows of P, n steps a piece
    P=np.asarray(P,float);Q=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]);o=[]
    for i in range(1,len(Q)-2):
        for t in np.arange(n)/n:
            a,b,c,d=Q[i-1:i+3];o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return np.array(o+[Q[-2]])
class Loft:
    """a limb or a garment: rows x,y,z, half width, half depth to the front, to the back, squareness; front is the way 0 degrees looks"""
    def __init__(s,rows,front,n=7,cap=(1,1)):
        R=curve(rows,n);s.C=R[:,:3];s.R=np.maximum(R[:,3:6],1e-3);s.E=R[:,6] if R.shape[1]>6 else np.full(len(R),2.);s.m=n;s.cap=cap
        D=np.gradient(s.C,axis=0);s.D=nrm(D);fr=np.broadcast_to(np.asarray(front,float),s.D.shape) if np.ndim(front)==1 else curve(front,n)
        s.V=nrm(fr-(fr*s.D).sum(-1,keepdims=True)*s.D);s.U=np.cross(s.D,s.V)*-1
        if np.dot(s.U[0],[1,0,0])<0 and abs(s.U[0][0])>.3:s.U*=-1
    def rad(s,k,th):
        a=np.abs(np.sin(th));c=np.cos(th);I=np.arange(len(s.R));w=np.interp(k,I,s.R[:,0]);f=np.interp(k,I,s.R[:,1]);b=np.interp(k,I,s.R[:,2]);e=np.interp(k,I,s.E)
        q=np.where(c>0,f,b);return (np.power(a/w,e)+np.power(np.abs(c)/q,e)+1e-12)**(-1/e)
    def at(s,t,deg,lift=0):# a point on the skin: t in rows, degrees from the front towards his left
        k=t*s.m;th=np.radians(deg);I=np.arange(len(s.C));p=lambda M:np.array([np.interp(k,I,M[:,j]) for j in range(3)]);r=float(s.rad(np.array(k),np.array(th)))+lift
        return p(s.C)+r*(math.sin(th)*p(s.U)+math.cos(th)*p(s.V))
    def field(s,g):
        sh=g.shape[:-1];p=g.reshape(-1,3);best=np.full(len(p),1e9,np.float32);K=np.zeros(len(p),np.float32)
        for i in range(len(s.C)-1):
            a=s.C[i];d=s.C[i+1]-a;l=d@d;t=np.clip((p-a)@d/l,0,1);q=p-a-t[:,None]*d;e=(q*q).sum(-1);m=e<best;best[m]=e[m];K[m]=(i+t[m])
        i0=np.minimum(K.astype(int),len(s.C)-2);f=(K-i0)[:,None];L=lambda M:M[i0]*(1-f)+M[i0+1]*f
        q=p-L(s.C);D=L(s.D);ax=(q*D).sum(-1);u=(q*L(s.U)).sum(-1);v=(q*L(s.V)).sum(-1);rr=np.hypot(u,v);th=np.arctan2(u,v)
        r=s.rad(K,th);dr=(rr-r)*np.clip(r/np.maximum(s.R[i0].max(-1),1e-3),.55,1)
        a=np.where(K<=0,-ax,np.where(K>=len(s.C)-1.0001,ax,-1.));d=np.where(a>0,np.where(dr>0,np.hypot(dr,a),np.maximum(dr,a)),dr)
        return d.reshape(sh).astype(np.float32),(K/s.m).reshape(sh),th.reshape(sh)
    def bounds(s,m=.05):r=s.R.max()+m;return s.C.min(0)-r,s.C.max(0)+r
def ridge(g,P,amp,w,valley=.55,taper=.25):
    """one fold: a crest along the points P with a hollow on either side, dying away at its ends"""
    P=curve(P,6) if len(P)>2 else np.linspace(P[0],P[1],9);best=np.full(g.shape[:-1],1e9,np.float32);K=np.zeros(g.shape[:-1],np.float32);n=len(P)-1
    lo=P.min(0)-w*4;hi=P.max(0)+w*4;m=((g>lo)&(g<hi)).all(-1);p=g[m];b=np.full(len(p),1e9,np.float32);k=np.zeros(len(p),np.float32)
    if not len(p):return 0
    for i in range(n):
        a=P[i];d=P[i+1]-a;t=np.clip((p-a)@d/(d@d+1e-12),0,1);q=p-a-t[:,None]*d;e=(q*q).sum(-1);c=e<b;b[c]=e[c];k[c]=(i+t[c])/n
    x=np.sqrt(b)/w;h=np.exp(-x*x)*(1+valley)-valley*np.exp(-x*x/4.4);h*=sst(0,taper,k)*sst(0,taper,1-k)
    o=np.zeros(g.shape[:-1],np.float32);o[m]=amp*h;return o
_r=np.random.default_rng(1966)
def noise(g,s,seed=0):# soft lumps of size s
    r=np.random.default_rng(seed);o=0
    for _ in range(9):
        k=nrm(r.normal(size=3))*(2*np.pi/s)*r.uniform(.6,1.4);o=o+np.sin(g@k.astype(np.float32)+r.uniform(0,6.28))
    return o/4.2
def add(part,k,folds=(),grow=0,noise_=None,extra=None,cut=None):
    s,g=box(*part.bounds());d,t,th=part.field(g);d-=grow
    for f in folds:d-=ridge(g,*f)
    if noise_:d-=noise_[0]*noise(g,noise_[1],noise_[2])
    if extra is not None:d=extra(d,g,t,th)
    if cut is not None:d=np.maximum(d,cut(g))
    F[s]=smin(F[s],d,k);return d
def solid(V,T,name):
    """a mesh of the project's body, closed and turned into a volume of its own"""
    me=bpy.data.meshes.new(name);me.from_pydata([tuple(v) for v in V],[],[tuple(t) for t in T]);bm=bmesh.new();bm.from_mesh(me);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=.0006)
    for _ in range(3):
        e=[e for e in bm.edges if len(e.link_faces)==1]
        if not e:break
        bmesh.ops.holes_fill(bm,edges=e,sides=0)
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bmesh.ops.triangulate(bm,faces=bm.faces);bm.to_mesh(me);bm.free()
    P=np.array([v.co[:] for v in me.vertices]);I=np.array([p.vertices[:] for p in me.polygons]);return P,I
def stamp(P,I,k,grow=0,cut=None,soft=0,extra=None):
    s,g=box(P.min(0)-.05,P.max(0)+.05);o=np.array([AX[i][s[i].start] for i in range(3)]);h=9
    vg=vdb.FloatGrid.createLevelSetFromPolygons(((P-o)/VX).astype(np.float32),triangles=I.astype(np.uint32),transform=vdb.createLinearTransform(1.),halfWidth=h);d=np.full(g.shape[:-1],h,np.float32);vg.copyToArray(d,ijk=(0,0,0));d=d*VX
    for _ in range(soft):d=blur(d,1)
    d-=grow
    if extra is not None:d=extra(d,g)
    if cut is not None:d=np.maximum(d,cut(g))
    F[s]=smin(F[s],d,k)
def blur(d,r):
    for a in range(3):
        n=d.shape[a];c=np.cumsum(np.pad(d,[(r+1,r) if i==a else (0,0) for i in range(3)],mode='edge'),axis=a,dtype=np.float64);d=((np.take(c,np.arange(2*r+1,n+2*r+1),a)-np.take(c,np.arange(0,n),a))/(2*r+1)).astype(np.float32)
    return d
def capsule(P,r,k,extra=None):# a cord through points
    P=np.asarray(P,float);C=curve(P,5) if len(P)>2 else P;s,g=box(C.min(0)-r-.03,C.max(0)+r+.03);b=np.full(g.shape[:-1],1e9,np.float32)
    for i in range(len(C)-1):
        a=C[i];d=C[i+1]-a;t=np.clip((g-a)@d/(d@d+1e-12),0,1);q=g-a-t[...,None]*d;b=np.minimum(b,(q*q).sum(-1))
    F[s]=smin(F[s],np.sqrt(b)-r,k)
SMALL=len(A)>2
exec(open(__file__.replace('sculpt.py','figure.py')).read().split('# ---- legs under')[0] if SMALL else open(__file__.replace('sculpt.py','figure.py')).read())
if SMALL:
    exec(open(__file__.replace('sculpt.py','figure.py')).read().split('def ell(')[1].join(['def ell(','']).split('mus=')[0]);exec(open(__file__.replace('sculpt.py','small.py')).read())

