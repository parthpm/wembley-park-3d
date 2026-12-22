import bpy,math,random,json,sys,os
import numpy as np
from mathutils import Vector as V
R=os.environ['NAT'].rstrip('/')+'/' # folder with latlas.png, latlas.json and cards/
only=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
p=bpy.context.preferences.addons['cycles'].preferences;p.compute_device_type='METAL';p.get_devices()
sc.render.engine='CYCLES';sc.cycles.device='GPU';sc.cycles.use_denoising=False;sc.render.film_transparent=True;sc.cycles.transparent_max_bounces=24;sc.cycles.max_bounces=5
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(1,1,1,1)
IX=json.load(open(R+'latlas.json'));img=bpy.data.images.load(R+'latlas.png')
m=bpy.data.materials.new('m');m.use_nodes=True;nt=m.node_tree;nt.nodes.clear();N=nt.nodes.new;L=nt.links.new
out=N('ShaderNodeOutputMaterial');tx=N('ShaderNodeTexImage');tx.image=img;tx.extension='EXTEND';vc=N('ShaderNodeVertexColor');vc.layer_name='Col'
mul=N('ShaderNodeMix');mul.data_type='RGBA';mul.blend_type='MULTIPLY';mul.inputs[0].default_value=1;L(tx.outputs[0],mul.inputs[6]);L(vc.outputs[0],mul.inputs[7])
df=N('ShaderNodeBsdfDiffuse');tr=N('ShaderNodeBsdfTranslucent');ms=N('ShaderNodeMixShader');ms.inputs[0].default_value=.4;L(mul.outputs[2],df.inputs[0]);L(mul.outputs[2],tr.inputs[0]);L(df.outputs[0],ms.inputs[1]);L(tr.outputs[0],ms.inputs[2])
geo=N('ShaderNodeNewGeometry');vt=N('ShaderNodeVectorTransform');vt.vector_type='NORMAL';vt.convert_from='WORLD';vt.convert_to='CAMERA';ma=N('ShaderNodeVectorMath');ma.operation='MULTIPLY_ADD';ma.inputs[1].default_value=(.5,.5,-.5);ma.inputs[2].default_value=(.5,.5,.5);L(geo.outputs['Normal'],vt.inputs[0]);L(vt.outputs[0],ma.inputs[0]);em=N('ShaderNodeEmission');L(ma.outputs[0],em.inputs[0])
tp=N('ShaderNodeBsdfTransparent');fin=N('ShaderNodeMixShader');L(tx.outputs[1],fin.inputs[0]);L(tp.outputs[0],fin.inputs[1]);L(ms.outputs[0],fin.inputs[2]);L(fin.outputs[0],out.inputs[0])
cam=bpy.data.objects.new('c',bpy.data.cameras.new('c'));sc.collection.objects.link(cam);sc.camera=cam;cam.data.type='ORTHO'
cam.location=(0,-20,0);cam.rotation_euler=(math.pi/2,0,0);cam.data.clip_end=60
r=random.Random(5);u=r.uniform
class G:
  def __init__(s):s.v=[];s.f=[];s.uv=[];s.c=[]
  def leaf(s,k,p,d,n,l,col=(1,1,1),bend=.25,cup=.12,j=None,wid=1):
    L_=IX[k];x,y,ar=L_[r.randrange(len(L_)) if j is None else j%len(L_)];d=d.normalized();n=(n-d*n.dot(d));n=n.normalized() if n.length>1e-4 else d.orthogonal().normalized();b=d.cross(n);b0=len(s.v);wd=min(l*ar*wid,l*1.3)
    nu,nv=3,5
    for i in range(nv):
      t=i/(nv-1);an=bend*t*1.6;q=p+d*(l*(math.sin(an)/(bend*1.6+1e-6)))+(-n)*(l*(1-math.cos(an))/(bend*1.6+1e-6))
      for a in range(nu):
        e=a/(nu-1)-.5;s.v.append(q+b*(e*wd)+n*(abs(e)*2*cup*wd))
    for i in range(nv-1):
      for a in range(nu-1):
        o=b0+i*nu+a;s.f.append((o,o+1,o+nu+1,o+nu))
        for(ii,aa)in((i,a),(i,a+1),(i+1,a+1),(i+1,a)):s.uv.append(((x+240*aa/(nu-1))/4096,1-(y+240*(1-ii/(nv-1)))/4096));s.c.append((*col,1))
  def tube(s,P,r0,r1,col,k=5):
    b0=len(s.v);M=len(P)
    for i,q in enumerate(P):
      d=(P[min(i+1,M-1)]-P[max(i-1,0)]).normalized();a=d.orthogonal().normalized();b=d.cross(a);rr=r0+(r1-r0)*i/max(1,M-1)
      for j in range(k):t=j/k*6.2832;s.v.append(q+(a*math.cos(t)+b*math.sin(t))*rr)
    for i in range(M-1):
      for j in range(k):
        s.f.append((b0+i*k+j,b0+i*k+(j+1)%k,b0+(i+1)*k+(j+1)%k,b0+(i+1)*k+j))
        for _ in range(4):s.uv.append((128/4096,1-128/4096));s.c.append((*col,1))
  def blade(s,p,h,lean,w,c0,c1,az=None,curl=1.0,seg=7,tipw=.05):
    az=u(0,6.283) if az is None else az;d=V((math.cos(az),math.sin(az),0));sd=V((-math.sin(az),math.cos(az),0));tw=u(-.9,.9);sd=(sd*math.cos(tw)+d*math.sin(tw));b0=len(s.v);q=p.copy();an=u(.02,.12);P=[]
    for i in range(seg+1):
      t=i/seg;ww=w*(1-t**2.2*(1-tipw));s.v+= [q-sd*ww/2,q+sd*ww/2];P.append(q.copy());an+=lean/seg*(1+curl*t*2);q=q+(d*math.sin(an)+V((0,0,1))*math.cos(an))*(h/seg)
    for i in range(seg):
      o=b0+i*2;s.f.append((o,o+1,o+3,o+2));a,b=i/seg,(i+1)/seg;ca=[c0[j]+(c1[j]-c0[j])*a for j in range(3)];cb=[c0[j]+(c1[j]-c0[j])*b for j in range(3)]
      for z in(ca,ca,cb,cb):s.c.append((*z,1));s.uv.append((128/4096,1-128/4096))
    return P
  def flower(s,p,n,R_,k,pc,cc,cup=.2,w=.5):
    n=n.normalized();a=n.orthogonal().normalized();b=n.cross(a)
    for i in range(k):
      t=i/k*6.283+u(-.1,.1);d=(a*math.cos(t)+b*math.sin(t));e=d.cross(n);b0=len(s.v);z=[(.12,.10),(.45,w),(.8,w),(1,w*.45)];cs=[c*u(.85,1.1) for c in pc]
      for q,ww in z:
        c_=p+d*R_*q+n*R_*cup*(q*q);wv=ww*R_*3.1/k*1.1;s.v+=[c_-e*wv,c_+e*wv]
      for i2 in range(3):
        o=b0+i2*2;s.f.append((o,o+1,o+3,o+2))
        for _ in range(4):s.c.append((*cs,1));s.uv.append((128/4096,1-128/4096))
    if cc:s.ball(p+n*R_*.06,R_*.26,cc)
  def ball(s,p,R_,c,sq=1):
    b0=len(s.v);A,B=6,4
    for i in range(B+1):
      f=i/B*math.pi
      for j in range(A):t=j/A*6.283;s.v.append(p+V((math.cos(t)*math.sin(f)*R_,math.sin(t)*math.sin(f)*R_,math.cos(f)*R_*sq)))
    for i in range(B):
      for j in range(A):
        s.f.append((b0+i*A+j,b0+i*A+(j+1)%A,b0+(i+1)*A+(j+1)%A,b0+(i+1)*A+j))
        for _ in range(4):s.c.append((*c,1));s.uv.append((128/4096,1-128/4096))
def lin(h):
  h=h.lstrip('#');return tuple(((int(h[i:i+2],16)/255)**2.2) for i in(0,2,4))
def tint(c,a=.15):k=u(1-a,1+a);return(c[0]*k*u(1-a*.6,1+a*.6),c[1]*k,c[2]*k*u(1-a*.6,1+a*.6))
BR=lin('#5b4a38')
def spray(k,l,n,sidew=.42,droop=.0,tone=(1,1,1),va=.18,ang=.9,depth=.10,levels=9,hang=0,flat=.55,sub=True,wid=1,stem=BR,top=.40,t0=0.,n2=(3,5),in_=.462):
  g=G();ax=[];q=V((0,0,-.5));a=u(-.08,.08)
  for i in range(14):ax.append(q.copy());a+=u(-.09,.09);q=q+V((math.sin(a),u(-.15,.15)*depth*3,math.cos(a)))*((top+.5)/14)
  g.tube(ax,.010,.003,stem);tw=[(ax,.2)]
  for i in range(levels):
    t=t0+(1-t0)*(i+.7)/levels*.93;j=int(t*13);p=ax[j];sd=1 if i%2 else -1;ln=sidew*(math.sin(math.pi*(t*.8+.18))**.7)*u(.8,1.1);aa=sd*(ang*(1.05-t*.55)+u(-.12,.12));P=[p.copy()];c=p.copy();y=u(-1,1)*depth*3
    for z in range(8):c=c+V((math.sin(aa),y,math.cos(aa)))*(ln/8);aa+=sd*(.05+droop)*(1-hang)+hang*(math.copysign(math.pi,aa)-aa)*.22;P.append(c.copy())
    g.tube(P,.005,.0015,stem,4);tw.append((P,.05))
    if sub:
      for e in n2:
        P2=[P[e].copy()];c=P[e].copy();a2=aa+(1 if e%2 else -1)*u(.5,.9)
        for z in range(5):c=c+V((math.sin(a2),u(-1,1)*depth*2,math.cos(a2)))*(ln*.42/5);P2.append(c.copy())
        g.tube(P2,.003,.001,stem,3);tw.append((P2,.0))
  tot=sum(len(P)-1 for P,_ in tw)
  for P,st in tw:
    c=max(2,round(n*(len(P)-1)/tot));
    for i in range(c):
      t=st+(1-st)*(i+.6)/c;f=t*(len(P)-1);z=min(int(f),len(P)-2);p=P[z].lerp(P[z+1],f-z);d=(P[z+1]-P[z]).normalized();s=1 if i%2 else -1;sv=V((d.z,0,-d.x))*s
      if i==c-1:sv=sv*.1
      
      if abs(p.x)>in_ or p.z<-in_ or p.z>in_:continue
      dd=(d*.75+sv*u(.7,1.2)+V((0,u(-.7,.5),-.15-droop*2-hang*1.2)));nn=V((u(-1,1)*flat,-1,u(.0,1)*flat+.25));g.leaf(k if isinstance(k,str) else r.choice(k),p,dd,nn,l*u(.72,1.12),tint(tone,va),bend=u(.1,.6),cup=u(.05,.22),wid=wid)
  return g
def needles(n=26):
  g=G();ax=[];q=V((0,0,-.5));a=0
  for i in range(12):ax.append(q.copy());a+=u(-.08,.08);q=q+V((math.sin(a),0,math.cos(a)))*.068
  g.tube(ax,.013,.005,lin('#7a5a40'));tw=[ax[3:]]
  for i in range(9):
    t=.15+i*.08;p=ax[int(t*11)];sd=1 if i%2 else -1;aa=sd*u(.7,1.0);P=[p.copy()];c=p.copy()
    for z in range(6):c=c+V((math.sin(aa),u(-.3,.3),math.cos(aa)))*(.46*(1-t*.5)/6);aa-=sd*.09;P.append(c.copy())
    g.tube(P,.007,.003,lin('#7a5a40'),4);tw.append(P)
  for P in tw:
    for i in range(1,len(P)):
      d=(P[i]-P[i-1]).normalized()
      for z in range(n):
        p=P[i-1].lerp(P[i],u(0,1));t=u(0,6.28);a=d.orthogonal().normalized();b=d.cross(a);o=(a*math.cos(t)+b*math.sin(t));dd=(d*u(.7,1.5)+o).normalized();c=tint(lin(r.choice(['#5f8a58','#71995c','#557f56','#8daa66'])),.2);e=p+dd*u(.09,.15);g.tube([p,p.lerp(e,.5)+V((0,0,-.004)),e],.0026,.0012,c,3)
  return g
def clump(k,l,N,tone,va=.2,shape='broad',hang=0):
  g=G();puffs=[]
  for i in range(44 if shape!='pine' else 14):
    a=u(0,6.28);d=math.sqrt(u(.04,1))*.355;puffs.append((V((math.cos(a)*d*1.15,u(-.12,.12),math.sin(a)*d*.95)),u(.035,.105)))
  g.tube([V((0,.05,-.5)),V((.02,.05,-.2)),V((-.03,.05,.15))],.012,.005,BR)
  for p,_ in puffs:g.tube([V((0,.05,-.3)).lerp(p,.0),V((0,.06,-.12)).lerp(p,.5),p],.006,.002,BR,4)
  for i in range(N):
    p,R_=puffs[i%len(puffs)];o=V((r.gauss(0,1),r.gauss(0,1),r.gauss(0,1))).normalized();q=p+o*R_*u(.25,1.25);q.z-=hang*u(0,.12);n=(o+V((u(-.8,.8),-.7,.5+u(-.8,.8))));d=V((u(-1,1),u(-.6,.2),u(-1.2,.35)-hang)).normalized()
    if shape=='pine':g.tube([q,q+(o+V((0,0,.6))).normalized()*l],.0035,.002,tint(tone,va),3)
    else:g.leaf(k if isinstance(k,str) else r.choice(k),q,d,n,l*u(.75,1.15),tint(tone,va),bend=u(.1,.5))
  return g
def litter():
  g=G();ks=['008','011','012','021','028','030','027','006','007','021']
  for a in range(4):
    for b in range(4):g.leaf(r.choice(ks),V((-.5+.25*a+.125,0,-.5+.25*b+.02)),V((0,0,1)),V((u(-.4,.4),-1,0)),.205,tint((.9,.85,.8),.15),bend=.2)
  return g
def lily():
  g=G()
  for cx,cz,R_ in((-.22,.22,.2),(.24,.2,.17),(-.2,-.24,.17),(.22,-.2,.21)):
    b0=len(g.v);k=30;ct=V((cx,0,cz));g.v.append(ct);t0=u(0,6.28);c=tint(lin('#5f8a3c'),.12)
    for i in range(k+1):t=t0+.16+i/k*(6.283-.32);g.v.append(ct+V((math.cos(t)*R_,-.012*(1 if i%2 else .3),math.sin(t)*R_)))
    for i in range(k):
      g.f.append((b0,b0+1+i,b0+2+i));e=(.72 if i%5==0 else 1)
      for z in(1.25,.8*e,.8*e):g.c.append((c[0]*z,c[1]*z,c[2]*z,1));g.uv.append((128/4096,1-128/4096))
  g.flower(V((.24,-.05,.2)),V((0,-1,.5)),.085,12,lin('#f6eef0'),lin('#e8c13a'),.6,.6);g.flower(V((.24,-.06,.2)),V((0,-1,.5)),.055,9,lin('#fbe3ea'),None,.9,.6);return g
def base(n,w=.17):return[V((max(-1.1,min(1.1,r.gauss(0,.5)))*w*.85,max(-1.1,min(1.1,r.gauss(0,.5)))*w*.85,-.5)) for _ in range(n)]
Gr=[lin(x) for x in('#6d8a3c','#7f9a48','#5c7a34','#8ba052')];Dk=[lin(x) for x in('#3f5a26','#4a6a2c','#38522a')];St=[lin(x) for x in('#c9b47e','#b9a468','#d6c594')]
def grass(n,h,lean,w,cols=Gr,straw=.12,ww=.17):
  g=G()
  for p in base(n,ww):
    c=r.choice(cols);s=r.random()<straw;c1=tint(r.choice(St) if s else c);c0=tint(r.choice(Dk) if not s else c1);g.blade(p,h*u(.5,1.05),u(.1,lean),w*u(.7,1.3),c0,c1)
  return g
def stems(g,n,h,ww,f,lean=.35,col=None):
  for p in base(n,ww):
    H=h*u(.55,1.02);P=g.blade(p,H,u(.02,lean),.006,tint(r.choice(Dk)),tint(col or r.choice(Gr)),curl=.6,tipw=.7);f(P)
def seed(P,g,k='seed',l=.2,c=(1.05,.95,.75)):d=(P[-1]-P[-2]).normalized();g.leaf(k,P[-2],d,V((u(-.5,.5),-1,0)),l*u(.8,1.2),tint(c),bend=.3,wid=1.15)
def spike(P,g,n,l,cols,R_=.012):
  for i in range(n):
    t=i/n;f=(1-l*(1-t))*(len(P)-1);z=min(int(f),len(P)-2);p=P[z].lerp(P[z+1],f-z);a=i*2.4;g.ball(p+V((math.cos(a),math.sin(a),0))*R_*1.1*(1-t*.5),R_*(1-t*.45),tint(r.choice(cols),.2),1.3)
def lv(P,g,k,l,n,t0=.05,t1=.7,tone=(.7,.8,.6),wid=1):
  for i in range(n):
    f=(t0+(t1-t0)*i/n)*(len(P)-1);z=int(f);p=P[z].lerp(P[z+1],f-z);a=u(0,6.28);g.leaf(k,p,V((math.cos(a),math.sin(a),u(-.1,.9))),V((0,0,1)),l*(1-.5*i/n)*u(.8,1.2),tint(tone),bend=.5,wid=wid)
def plant(i):
  r.seed(100+i);g=G()
  if i==0:g=grass(330,.62,1.5,.0075,straw=.04)
  elif i==1:g=grass(260,.62,1.4,.0070,straw=.07);stems(g,34,.88,.17,lambda P:seed(P,g,l=.13,c=(.80,.86,.62)),.5,lin('#8f9a5a'))
  elif i==2:
    for p in base(34,.2):
      H=u(.6,.86);P=g.blade(p,H,u(.02,.25),.014,tint(Dk[0]),tint(Gr[0]),curl=.5,tipw=.5)
      for z in range(6):q=P[1+z];a=u(0,6.28);g.blade(q.copy(),u(.18,.3),u(.7,1.5),.016,tint(Dk[1]),tint(r.choice(Gr)),az=a)
      if r.random()<.5:seed(P,g,l=.2,c=(.75,.55,.5))
  elif i==3:
    g=grass(380,.7,1.7,.0050,cols=[lin('#86985a'),lin('#93a060'),lin('#6f8648')],straw=.14,ww=.11);stems(g,46,.96,.10,lambda P:seed(P,g,l=.13,c=(.98,.98,.74)),.8,lin('#a3a56c'))
  elif i==4:
    g=grass(150,.36,.9,.009,cols=[lin('#8a9a7c'),lin('#76896a')],straw=.0,ww=.2);stems(g,60,.72,.2,lambda P:spike(P,g,16,.24,[lin('#7a68b8'),lin('#6551a4'),lin('#8f80c8')],.0085),.45,lin('#8a9a7c'))
  elif i==5:
    stems(g,30,.86,.17,lambda P:(lv(P,g,'003',.13,7,.02,.5),spike(P,g,30,.42,[lin('#5a4a94'),lin('#6e5ca8'),lin('#4a3c80')],.0095)),.3)
  elif i==6:
    stems(g,26,.8,.19,lambda P:(lv(P,g,'003',.13,8,.0,.7,(.7,.82,.55)),g.flower(P[-1],V((u(-.7,.7),-.8,u(.5,1.2))),.04 if u(0,1)<.6 else .028,13,lin('#d99a24'),lin('#33201a'),-.15,.5)),.35)
  elif i==7:
    g=grass(230,.52,1.2,.0065,straw=.05);stems(g,30,.76,.21,lambda P:(lv(P,g,'020',.05,4,.05,.6),g.flower(P[-1],V((u(-.7,.7),-u(.2,.9),u(.7,1.5))),u(.011,.0165),18,lin('#e4e2d6'),lin('#d9a420'),u(-.1,.25),.40)),.45)
  elif i==8:
    g=grass(230,.6,1.2,.0065,straw=.07)
    def fl(P):
      c=r.choice(['#b8301f','#4f64b4','#4f64b4','#d8d4c8','#c9a52a','#a9588e','#c9a52a']);g.flower(P[-1],V((u(-.7,.7),-.8,u(.5,1.3))),.0125 if c!='#c8321f' else .021,5 if c=='#c8321f' else 11,lin(c),lin('#2a2420'),.35,.62)
    stems(g,34,.8,.2,fl,.5);stems(g,8,.8,.18,lambda P:seed(P,g),.5)
  elif i==9:
    stems(g,120,.42,.26,lambda P:g.leaf('025',P[-1]-V((0,0,.03)),V((u(-1,1),u(-1,.4),u(-.1,.5))),V((u(-.4,.4),-.5,1)),.10*u(.8,1.2),tint((.62,.78,.55)),bend=.3),.9);stems(g,26,.56,.26,lambda P:g.flower(P[-1],V((u(-.6,.6),-.8,u(.3,1))),.024,5,lin('#8a72c0'),lin('#e8dff0'),.25,.75),.7)
  elif i==10:
    for p in base(17,.05):
      a=u(0,6.28);P=g.blade(p,u(.5,.7),u(.7,1.5),.006,tint(Dk[1]),tint(Gr[0]),az=a,seg=14)
      for z in range(2,14):
        t=z/14;l=.12*math.sin(math.pi*(t*.85+.12))**.8;d=(P[z+1]-P[z]).normalized();sv=d.cross(V((0,0,1))).normalized()
        for s in(-1,1):[g.leaf('013',P[z].lerp(P[z+1],q),sv*s+d*.4,V((0,-.5,1)),l,tint((.62,.95,.55)),bend=.3,j=3,wid=1.3) for q in(0,.5)]
  elif i==11:
    for p in base(44,.15):g.blade(p,u(.5,.82),u(.05,.6),.024,tint(Dk[1]),tint(lin('#6d8e4c')),curl=.4)
    stems(g,9,.84,.14,lambda P:(g.flower(P[-1],V((u(-.4,.4),-1,.4)),.034,3,lin('#dcc23c'),None,-.5,.8),g.flower(P[-1],V((u(-.4,.4),-.6,1)),.03,3,lin('#e6d25a'),None,1.2,.6)),.2)
  elif i==12:
    stems(g,30,.72,.22,lambda P:lv(P,g,r.choice(['014','001','024']),.12,13,.05,1,(.62,.74,.5)),.4)
  elif i==13:
    for p in base(70,.14):a=u(0,6.28);P=g.blade(p,u(.12,.26),u(.4,1.2),.008,tint(Dk[1]),tint(Gr[1]),az=a);g.leaf(r.choice(['018','018','004']),P[-1],(P[-1]-P[-2])+V((0,0,.02)),V((0,-.5,1)),u(.14,.22),tint((.62,.74,.5)),bend=.7,wid=1.25)
  elif i==14:
    stems(g,34,.66,.24,lambda P:lv(P,g,'009',.13,9,.05,.9,(.55,.7,.6)),.4)
    def mop(P):
      for z in range(60):o=V((r.gauss(0,1),r.gauss(0,1),abs(r.gauss(0,1))*.8)).normalized();g.flower(P[-1]+o*.055,o+V((0,-.3,0)),.017,4,lin(r.choice(['#f2f0e2','#e9ecd8','#e6dfe6'])),None,0,.8)
    stems(g,10,.74,.2,mop,.4)
  elif i==15:
    g=grass(150,.26,1.4,.007,straw=.05,ww=.3);stems(g,60,.2,.3,lambda P:g.leaf('020',P[0],V((u(-1,1),u(-1,1),u(.3,1))),V((0,0,1)),.16,tint((.7,.8,.5)),bend=.6),.6);stems(g,16,.34,.28,lambda P:g.flower(P[-1],V((u(-.4,.4),-.8,1)),.018,18,lin('#e3bf2c'),lin('#e0ac10'),.2,.6),.5)
  return g
T={'plane':lambda:spray('010',.118,190,.47,.02,(.56,.70,.40),.24,levels=11,wid=1.1,stem=lin('#6a5d44'),t0=.10,n2=(2,4,6),depth=.14,flat=.75),
'birch':lambda:spray('024',.052,520,.42,.05,(.92,1.02,.60),.24,levels=13,hang=.55,depth=.12,stem=lin('#4b3630'),t0=.10,n2=(2,4,6)),
'hornbeam':lambda:spray(['001','024','014'],.074,330,.46,.02,(.68,.80,.48),.24,levels=12,flat=.6,t0=.10,n2=(2,4,6)),
'maple':lambda:spray('010',.090,240,.46,.02,(.62,.74,.42),.24,levels=11,wid=1.1,t0=.10,n2=(2,4,6),depth=.13,flat=.7),
'cherry':lambda:spray(['003','001'],.080,300,.45,.08,(.74,.84,.50),.24,levels=11,stem=lin('#4a2f2a'),t0=.10,n2=(2,4,6)),
'pine':lambda:needles(),
'willow':lambda:spray('013',.095,420,.42,.0,(.82,.95,.66),.22,levels=13,hang=.95,stem=lin('#8a8444'),t0=.08,n2=(2,4,6)),
'laurel':lambda:spray(['022','018'],.150,120,.42,.0,(.46,.60,.40),.2,levels=10,flat=.8,stem=lin('#66743c'),t0=.08),
'privet':lambda:spray('002',.090,300,.42,.0,(.66,.78,.50),.25,levels=13,flat=.8,ang=.7,t0=.06,n2=(2,4,6)),
'beechred':lambda:spray('015',.082,250,.45,.0,(.52,.46,.46),.24,levels=11,t0=.10,n2=(2,4,6)),
'far_broad':lambda:clump(['010','024'],.044,2100,(.58,.70,.40),va=.26),
'far_fine':lambda:clump(['024','014'],.030,3200,(.82,.94,.54),va=.26,hang=.8),
'far_pine':lambda:clump('x',.05,3000,lin('#5d8455'),shape='pine'),
'litter':litter,'lily':lily,'oak':lambda:spray('016',.095,230,.46,.0,(.52,.64,.36),.24,levels=11,t0=.10,n2=(2,4,6))}
def render(name,g,rx,ry,scale):
  me=bpy.data.meshes.new(name);me.from_pydata([tuple(v) for v in g.v],[],g.f);uv=me.uv_layers.new(name='UV');uv.data.foreach_set('uv',np.array(g.uv,dtype=np.float32).ravel());ca=me.color_attributes.new('Col','FLOAT_COLOR','CORNER');ca.data.foreach_set('color',np.array(g.c,dtype=np.float32).ravel());me.materials.append(m);me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));o=bpy.data.objects.new(name,me);sc.collection.objects.link(o)
  sc.render.resolution_x=rx;sc.render.resolution_y=ry;cam.data.ortho_scale=scale
  for k in(0,1):
    sc.cycles.samples=16 if k else 48;sc.view_settings.view_transform='Raw' if k else 'Standard'
    L((em if k else ms).outputs[0],fin.inputs[2]);sc.render.filepath=R+f'cards/{name}_{"n" if k else "c"}.png';bpy.ops.render.render(write_still=True)
  bpy.data.objects.remove(o);bpy.data.meshes.remove(me);print('DONE',name,len(g.v))
names=list(T)
for i,n in enumerate(names):
  if only and n not in only:continue
  r.seed(i*7+3);render(n,T[n](),1024,1024,1.04 if n not in('litter','lily')else 1.0)
for i in range(16):
  if only and f'p{i}' not in only:continue
  cam.location.z=.15;render(f'p{i}',plant(i),650,1040,1.3)
