import sys;sys.path.insert(0,sys.argv[1]+'/sound.tools')
from sdf import *
W=sys.argv[1]
# right sleeve, z relative to the grip centre; s runs from the cuff to above the elbow
C=np.array([[.052,1.0735,.0475],[.012,1.0575,.0625],[-.03,1.0415,.078],[-.06,1.030,.090],[-.155,1.000,.128],[-.205,1.040,.150],[-.235,1.14,.150],[-.26,1.27,.13]])
from scipy.interpolate import CubicSpline
d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(C,axis=0),axis=1))];cs=CubicSpline(d,C);nS,nT=74,56;s=np.r_[np.linspace(0,.035,10,endpoint=False),np.linspace(.035,.20,48,endpoint=False),np.linspace(.20,d[-1],16)];th=np.linspace(0,2*np.pi,nT+1)
c=cs(s);T=cs(s,1);T/=np.linalg.norm(T,axis=1,keepdims=True);up=np.array([.15,1,0.]);X=np.cross(T,up);X/=np.linalg.norm(X,axis=1,keepdims=True);Y=np.cross(X,T)
r=np.interp(s,[0,.004,.028,.045,.07,.12,.24,.36,.6],[.0465,.0488,.0490,.0555,.0600,.0620,.066,.070,.074])
S,A=np.meshgrid(s,th,indexing='ij');q=lambda f,g,o:noise(np.stack([S*f,np.cos(A)*g,np.sin(A)*g],-1),1,o)
# cloth: rings bunch up behind the cuff and in the crook of the elbow, long drags between them
w=q(18,.9,0)*.9+q(40,1.6,3)*.35;bun=np.exp(-((S-.070)/.050)**2)*np.clip((S-.032)/.018,0,1)**2*1.35;elb=np.exp(-((S-.17)/.05)**2)
ph=S/.021+w*.9+.7*np.sin(A*2+1.3);rid=lambda p:(1-np.abs(np.sin(p*np.pi)))**1.6
H=.0062*bun*(rid(ph*.55)-.35)+.0075*elb*(rid(S/.034+w*.7+.5*np.sin(A+2))-.35)*(.55+.45*np.cos(A-np.pi))+.0030*q(16,1.2,9)*np.clip((S-.05)/.04,0,1)+.0011*q(60,3,5)*np.clip((S-.04)/.03,0,1)
sag=-.006*np.clip((S-.05)/.1,0,1)*np.cos(A)  # hangs off the underside
R=r[:,None]+H;P=c[:,None]+X[:,None]*(R*np.sin(A)*.98)[...,None]+Y[:,None]*(R*np.cos(A)*.93+np.clip((S-.05)/.1,0,1)*-.007)[...,None]
# roll the cuff edge inwards so that it has thickness
v=P.reshape(-1,3);I=np.arange(nS*(nT+1)).reshape(nS,nT+1);a,b,c_,d_=I[:-1,:-1],I[1:,:-1],I[1:,1:],I[:-1,1:];t=np.r_[np.stack([a,b,c_],-1).reshape(-1,3),np.stack([a,c_,d_],-1).reshape(-1,3)]
dS=np.gradient(P,axis=0);dA=np.gradient(P,axis=1);dA[:,0]=dA[:,-1]=(P[:,1]-P[:,-2])/2;N=np.cross(dS,dA);N/=np.linalg.norm(N,axis=-1,keepdims=True)
if (N[60,0]@Y[60])<0:N=-N;t=t[:,::-1]
inn=P[0]-N[0]*.004-T[0]*(-.012);k=len(v);v=np.r_[v,inn];n=np.r_[N.reshape(-1,3),-N[0]*.2-T[0]];j=np.arange(nT);t=np.r_[t,np.stack([j,k+j,j+1],-1),np.stack([k+j,k+j+1,j+1],-1)]
uv=np.stack([S/d[-1],A/(2*np.pi)],-1).reshape(-1,2);uv=np.r_[uv,uv[:nT+1]];cav=np.clip(H/.012+.5,0,1).reshape(-1);cav=np.r_[cav,cav[:nT+1]*0]
np.savez(W+'/sound.out/sleeve.npz',v=v,t=t,n=n,a=np.c_[uv,cav,cav*0]);print('sleeve',len(v),len(t),'len',d[-1])
