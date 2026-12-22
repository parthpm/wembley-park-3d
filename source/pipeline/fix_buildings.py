"""Corrections to the building list B in wembley-data.js for 16 May 2026, from the fact check of 22 December 2026.
Safe to run again: python3 source/pipeline/fix_buildings.py   (touches only "B" and three shops)
  "s" on a building names its facade in wembley-styles.js (WSTYLES.ID)."""
import json,math,os,sys
f=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../wembley-data.js')
s=open(f,encoding='utf8').read()
k=s.index('"B":')+4
B,e=json.JSONDecoder().raw_decode(s[k:])
dump=lambda o:json.dumps(o,separators=(',',':'),ensure_ascii=False)
r1=lambda v:round(v,1)
B=[b for b in B if b.get('m')!='fix26']                       # drop what an earlier run added
by=lambda i:[b for b in B if b['i']==i]
def new(p,b,t,s,n='',i=0,k='yes',**o):
    q=max(range(0,len(p),2),key=lambda j:math.hypot(p[(j+2)%len(p)]-p[j],p[(j+3)%len(p)]-p[j+1]))
    a=math.atan2(p[(q+3)%len(p)]-p[q+1],p[(q+2)%len(p)]-p[q])
    B.append({'p':[r1(v) for v in p],'h':[],'b':b,'t':t,'n':n,'k':k,'a':round(a,3),'r':0,'i':i,'s':s,'m':'fix26',**o})
def row(line,depth,b,eaves,ridge,s,i):
    """a terrace: one pitched roof along a bent street front (the front is on the right of the line)"""
    P=[(line[j],line[j+1]) for j in range(0,len(line),2)]
    def off(d):
        O=[]
        for j,p in enumerate(P):
            N=[]
            for u,v in ((j-1,j),(j,j+1)):
                if 0<=u and v<len(P):
                    dx,dn=P[v][0]-P[u][0],P[v][1]-P[u][1];L=math.hypot(dx,dn);N.append((-dn/L,dx/L))
            nx=sum(n[0] for n in N)/len(N);nn=sum(n[1] for n in N)/len(N);c=nx*N[0][0]+nn*N[0][1]
            O.append((p[0]+nx/c*d,p[1]+nn/c*d))
        return O
    F,R,M=off(0),off(depth),off(depth/2);oF,oR=off(-.35),off(depth+.35)
    for j in range(len(P)-1):
        p=[*F[j],*F[j+1],*R[j+1],*R[j]]
        V=[];[V.extend((r1(q[0]),r1(q[1]),y)) for q,y in ((oF[j],eaves-.12),(oF[j+1],eaves-.12),(M[j+1],ridge),(M[j],ridge),(oR[j+1],eaves-.12),(oR[j],eaves-.12),(F[j],eaves-.1),(R[j],eaves-.1),(F[j+1],eaves-.1),(R[j+1],eaves-.1))]
        T=[0,1,2,0,2,3,3,2,4,3,4,5]
        if j==0:T+=[6,3,7]
        if j==len(P)-2:T+=[8,9,2]
        new(p,b,eaves,s,i=i+j,k='retail',rf={'v':V,'t':T})
    return off
# 11, 22: cleared before the scene date (1-4 Watkin Road; the north-west end of the long row)
B[:]=[b for b in B if b['i']!=329960241]
for b in by(329960191):b['p']=[358,477.8,260.2,540.8,269.2,554.7,367,491.7]
# 6
for b in by(158438296):b['n']='Troubadour Wembley Park Theatre';b['s']='troub' if b['b']<5 else 'troubT'
# 18: two storeys with a shallow roof on top (09f)
for b in by(1229111264):b['t']=12.4
# the triangle east of Arthur House is a planted podium in the picture of August 2025, not a block
for b in by(1314249480):b['t']=4.4
for b in by(329960239):b['t']=6.2      # Punchdrunk Enrichment: eaves measured on photograph p061
# the tyre garage in Fulton Road (street panorama of 2026): white walls, two gables to the yard, roofs added in 09f
for b in by(963034213):b.pop('rf',None);b['s']='garage';b['b']=.2;b['t']=3.9
# 3: Crescent House, still standing behind scaffold in May 2026 (outline from OpenStreetMap way 1389637157)
new([-89.7,660.5,-80.9,649.5,-70.9,656.4,-63.3,658.7,-45.4,658.9,-45.8,674,-62.4,673.8,-70.1,672.5,-75.5,670.8,-80.6,668],.2,23.9,'crescent','College of North West London',1389637157,'college')
# 15: terraces with shops on Wembley Park Drive, in place of one detected outline
B[:]=[b for b in B if not(b['i']==0 and b['p'][:2]==[-165.8,680.7])]
row([-228.8,662.5,-153,672.4,-122.2,687.2,-111.2,693.5],9,1.2,7.6,10.4,'parade',26001)
new([-226.6,672,-172,679.2,-173.4,689.2,-228,682],1.2,4.9,'back',i=26011)
new([-151.2,682.8,-127.3,694.4,-130.6,701.2,-139.6,697.1,-145.4,694.9],1.2,5.4,'back',i=26012)
# 10-16 Empire Way: the same kind of terrace
for b in by(1386646558):b['s']='back';b['t']=5.6
for b in by(1386646558):b['p'][-6:]=[-224.4,595.1,-249.7,564.4,-253.4,567.4]
row([-253.4,567.4,-245.1,560.6,-219.8,591.3][2:],6.6,1.8,7.9,10.3,'parade',26021)
s=s[:k]+dump(B)+s[k+e:]
for a,b in (('[-207.4,82.3,"Slim Chickens"','[-209.6,83.2,"Slim Chickens"'),('[-213.0,87.6,"Slim Chickens"','[-209.6,83.2,"Slim Chickens"'),('[-202.8,89.2,"Greggs"','[-203.0,92.6,"Greggs"'),('[-204.6,90.8,"Greggs"','[-203.0,92.6,"Greggs"')):s=s.replace(a,b)   # both face the north-west end
if '"Currys"' not in s:s=s.replace('[-72.5,575.2,"JD Sports","sports"]','[-72.5,575.2,"JD Sports","sports"],[-52,576,"Currys","electronics"]')
open(f,'w',encoding='utf8').write(s);print(len(B),'buildings')
