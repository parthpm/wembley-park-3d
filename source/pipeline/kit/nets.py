# nets.py: distance fields to triangles with numpy alone; Blender (already on the machine) thins them out
import numpy as np,subprocess,os,tempfile
np.seterr(all="ignore")
def smin(a,b,k):
  h=np.clip(k-np.abs(a-b),0,None)/k;return np.minimum(a,b)-h*h*k*.25
def seg(P,a,b):
  a,b=np.array(a,float),np.array(b,float);d=b-a;t=np.clip(((P-a)@d)/(d@d),0,1);return t,P-(a+t[...,None]*d)
def cap(P,a,b,r0,r1,sq=None):
  t,o=seg(P,a,b);n=np.linalg.norm(o if sq is None else o*np.array(sq),axis=-1);return n-(r0+(r1-r0)*t),t,o
_r=np.random.default_rng(3);_G=_r.normal(size=(48,48,48)).astype(np.float32)
for _ in range(2):
  for a in range(3):_G=.5*_G+.25*(np.roll(_G,1,a)+np.roll(_G,-1,a))
_G/=_G.std()
def noise(P,f,o=0):
  c=(P*f+o*7.3)%48;i=np.floor(c).astype(int);u=c-i;u=u*u*(3-2*u);s=0
  for k in range(8):
    q=[(k>>a)&1 for a in range(3)];w=np.prod([u[...,a] if q[a] else 1-u[...,a] for a in range(3)],0);s=s+w*_G[(i[...,0]+q[0])%48,(i[...,1]+q[1])%48,(i[...,2]+q[2])%48]
  return s
def nets(f,lo,hi,h,chunk=24):
  lo,hi=np.array(lo,float),np.array(hi,float);n=np.ceil((hi-lo)/h).astype(int)+1;ax=[lo[i]+np.arange(n[i])*h for i in range(3)];V=np.empty(n,np.float32)
  for i in range(0,n[0],chunk):V[i:i+chunk]=f(np.stack(np.meshgrid(ax[0][i:i+chunk],ax[1],ax[2],indexing='ij'),-1))
  S=V<0;c=np.zeros(n-1,np.int8)
  for k in range(8):c+=S[(k&1):n[0]-1+(k&1),(k>>1&1):n[1]-1+(k>>1&1),(k>>2):n[2]-1+(k>>2)]
  A=np.argwhere((c>0)&(c<8));ID=np.full(n-1,-1,np.int32);ID[tuple(A.T)]=np.arange(len(A));s=np.zeros((len(A),3));m=np.zeros(len(A))
  for a in range(3):
    for k in range(4):
      o=np.zeros(3,int);b=[q for q in range(3) if q!=a];o[b[0]]=k&1;o[b[1]]=k>>1;p=A+o;q=p.copy();q[:,a]+=1;v0=V[tuple(p.T)];v1=V[tuple(q.T)];x=(v0<0)!=(v1<0);t=np.where(x,v0/np.where(x,v0-v1,1),0);e=p.astype(float);e[:,a]+=t;s+=e*x[:,None];m+=x
  v=lo+h*s/m[:,None];T=[]
  for a in range(3):
    b,d=(a+1)%3,(a+2)%3;sl=[slice(None)]*3;s2=list(sl);sl[a]=slice(0,-1);s2[a]=slice(1,None);x=S[tuple(sl)]!=S[tuple(s2)];E=np.argwhere(x);E=E[(E[:,b]>0)&(E[:,d]>0)&(E[:,b]<n[b]-1)&(E[:,d]<n[d]-1)];g=[]
    for ob,od in((1,1),(0,1),(0,0),(1,0)):
      q=E.copy();q[:,b]-=ob;q[:,d]-=od;g.append(ID[tuple(q.T)])
    g=np.stack(g,1);ins=S[tuple(E.T)];g=np.where(ins[:,None],g,g[:,::-1]);T+=[g[:,[0,1,2]],g[:,[0,2,3]]]
  return v,np.concatenate(T)
def thin(v,t,target):
  B=os.environ.get('BLENDER','/Applications/Blender.app/Contents/MacOS/Blender');d=tempfile.mkdtemp();np.savez(d+'/a.npz',v=v,t=t)
  code=f"""
import bpy,numpy as np
Z=np.load(r'{d}/a.npz');bpy.ops.wm.read_factory_settings(use_empty=True);m=bpy.data.meshes.new('m');m.from_pydata(Z['v'].tolist(),[],Z['t'].tolist());o=bpy.data.objects.new('o',m);bpy.context.collection.objects.link(o)
q=o.modifiers.new('d','DECIMATE');q.ratio={target}/len(Z['t']);q.use_collapse_triangulate=True;e=o.evaluated_get(bpy.context.evaluated_depsgraph_get());m=e.to_mesh();m.calc_loop_triangles();np.savez(r'{d}/b.npz',v=np.array([x.co[:] for x in m.vertices]),t=np.array([x.vertices[:] for x in m.loop_triangles]))
"""
  open(d+'/s.py','w').write(code);r=subprocess.run([B,'-b','-t','4','--python',d+'/s.py'],capture_output=True,text=True,timeout=150)
  if not os.path.exists(d+'/b.npz'):raise SystemExit(r.stdout[-800:]+r.stderr[-800:])
  Z=np.load(d+'/b.npz');return Z['v'].astype(float),Z['t']
def mesh(f,lo,hi,h,target):
  v,t=nets(f,lo,hi,h);print('raw',len(v),len(t),flush=True);v,t=thin(v,t,target);e=h*.6
  for _ in range(2):
    N=np.stack([f((v+d)[None])[0]-f((v-d)[None])[0] for d in np.eye(3)*e],-1);N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9;v=v-N*np.clip(f(v[None])[0],-h,h)[:,None]
  N=np.stack([f((v+d)[None])[0]-f((v-d)[None])[0] for d in np.eye(3)*e],-1);N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9
  if (np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]])*N[t[:,0]]).sum()<0:t=t[:,::-1]
  k=np.unique(t);j=np.full(len(v),-1);j[k]=np.arange(len(k));return v[k],j[t],N[k]
