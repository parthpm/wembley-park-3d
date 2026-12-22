# Packs wembley-rooms.js: scanned furniture and food (simplified by rooms_dec.mjs), floor and wall surfaces, and photographed product faces, straightened.
# usage: python rooms.py <folder with dec.json, ph/ (Poly Haven, CC0), hi/ and ph_*.webp (credited photographs)> <out.js>
import json,base64,io,sys,os
import numpy as np
from PIL import Image
S,OUT=sys.argv[1],sys.argv[2];J=lambda *a:os.path.join(S,*a)
D=json.load(open(J('dec.json')))
def b64(a):return base64.b64encode(a.tobytes()).decode()
def webp(im,q):b=io.BytesIO();im.save(b,'WEBP',quality=q,method=6);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
A=Image.new('RGB',(1024,1024),(120,120,120))
# name: (tile x, tile y, w, h) in 128 px units
T={'dining_chair_02':(0,0,2,2),'metal_stool_01':(2,0,2,2),'metal_stool_03':(4,0,2,2),'modern_arm_chair_01':(6,0,2,2),'mid_century_lounge_chair':(0,2,2,2),'painted_wooden_chair_01':(2,2,2,2),'SchoolChair_01':(4,2,2,2),'BarberShopChair_01':(6,2,2,2),
 'hanging_industrial_lamp':(0,4,1,1),'modern_ceiling_lamp_01':(1,4,1,1),'potted_plant_02':(2,4,2,2),'potted_plant_04':(4,4,2,2),'croissant':(0,5,1,1),'carrot_cake':(1,5,1,1),'strawberry_chocolate_cake':(0,6,1,1),'hamburger_buns':(1,6,1,1),'long_life_food':(2,6,2,2),'all_purpose_cleaner':(4,6,1,1),'multi_cleaner_bottle':(5,6,1,1),'wicker_basket_01':(6,6,2,2)}
M={}
for k,(tx,ty,tw,th) in T.items():
    d=D[k];L=d['L'][0];im=[m for m in d['mats']];uniq=[]
    for m in im:
        if m and m not in uniq:uniq.append(m)
    n=len(uniq);cell={}
    for i,m in enumerate(uniq):
        c=(1,1) if n==1 else (2,1) if n==2 else (2,2);cx,cy=i%c[0],i//c[0]
        w,h=tw*128//c[0],th*128//c[1];x,y=tx*128+cx*w,ty*128+cy*h
        a=Image.open(J('ph/m',k,m)).convert('RGB').resize((w,h),Image.LANCZOS);A.paste(a,(x,y));cell[m]=(x,y,w,h)
    P=np.array(L['p']).reshape(-1,3);N=np.array(L['n']).reshape(-1,3);UV=np.array(L['u']).reshape(-1,2)%1.0000001;mt=L['m'];u=np.zeros((len(P),2));fl=np.zeros(len(P),np.uint8)
    for i in range(len(P)):
        m=im[mt[i]] if mt[i] is not None else None
        if m is None:# glass or bulb: a neutral texel, marked so it can glow
            u[i]=(4,4);fl[i]=1;continue
        x,y,w,h=cell[m];u[i]=(x+1+UV[i,0]*(w-2),y+1+UV[i,1]*(h-2))
    lo,hi=P.min(0),P.max(0);sc=np.maximum(hi-lo,1e-6)
    M[k]=dict(p=b64(np.round((P-lo)/sc*65535).astype('<u2')),lo=[round(float(v),4) for v in lo],sc=[round(float(v),4) for v in sc],n=b64(np.clip(np.round(N*127),-127,127).astype('i1')),u=b64(np.round(u/1024*65535).astype('<u2')),i=b64(np.array(L['i'],'<u2')),f=b64(fl) if fl.any() else '')
# surfaces: 512 px, repeat length in metres
SF=[('laminate_floor_02',1.7,0),('herringbone_parquet',3.4,0),('dark_wooden_planks',2.0,0),('marble_01',1.5,1),('dirty_carpet',.6,1),('oak_veneer_01',1.83,0),('black_walnut_veneer_02',1.0,2),('floor_tiles_06',3.0,1),('terrazzo_tiles',2.0,1)]
SI=[]
for nm,rep,g in SF:
    a=np.asarray(Image.open(J('ph/tx',nm+'.jpg')).convert('RGB').resize((512,512),Image.LANCZOS)).astype(float)
    if g==1:# kept as light and dark only, so a shop can choose its colour
        l=a.mean(2,keepdims=True);l=l/l.mean();l=(l-1)*(1.5 if 'terrazzo' in nm or 'marble' in nm else .8 if 'tiles_06' in nm else .7)+1;a=np.repeat(l*186,3,2)
    if g==2:a=a*np.array([.62,.52,.46])
    SI.append([webp(Image.fromarray(np.clip(a,0,255).astype('u1')),68),rep])
# product faces, straightened
import cv2
ph=Image.new('RGB',(1024,512),(60,60,60));R={}
def quad(src,q,w,h):
    H=cv2.getPerspectiveTransform(np.float32(q),np.float32([[0,0],[w,0],[w,h],[0,h]]));return Image.fromarray(cv2.warpPerspective(np.asarray(src),H,(w,h),flags=cv2.INTER_AREA))
pos=[0,0,0]
def put(k,im):
    w,h=im.size
    if pos[0]+w>1024:pos[0]=0;pos[1]+=pos[2];pos[2]=0
    assert pos[1]+h<=512,k
    ph.paste(im,(pos[0],pos[1]));R.setdefault(k,[]).append([pos[0],pos[1],w,h]);pos[0]+=w;pos[2]=max(pos[2],h)
ch=Image.open(J('hi/chiller.jpg')).convert('RGB');cx=lambda X,Y:((X-735)/.709+750,(Y-790)/.709+1000)
for a in[(788,820,855,990),(880,812,945,985),(950,795,1018,965),(1022,805,1085,975),(1093,805,1172,975),(1234,816,1328,988),(1300,830,1398,998),(1366,843,1465,1000),(1434,845,1538,1002)]:
    p,q=cx(a[0],a[1]),cx(a[2],a[3]);put('bottle',ch.crop((int(p[0]),int(p[1]),int(q[0]),int(q[1]))).resize((72,176),Image.LANCZOS))
cv=Image.open(J('ph_convenience.webp')).convert('RGB');f=lambda x,y:((x-776)/1.0156,y/1.0156)
for q in[[(1373,84),(1410,76),(1410,140),(1373,143)],[(1417,65),(1475,51),(1475,133),(1417,139)],[(1479,45),(1530,31),(1530,125),(1479,132)],[(778,62),(803,70),(803,135),(778,130)],[(778,181),(812,186),(812,238),(778,242)],[(816,181),(856,183),(856,228),(816,235)],[(862,186),(905,186),(905,224),(862,228)]]:
    put('carton',quad(cv,[f(*p) for p in q],80,104))
sp=Image.open(J('hi/sports.jpg')).convert('RGB')
def bx(x,y,w,h,W,H):put('shoebox',sp.crop((x,y,x+w,y+h)).resize((W,H),Image.LANCZOS))
g=lambda X,Y:(int((X-1170)/195*430+1130),int((Y-395)/385*850+280))
for a in[(1179,468,1216,482),(1217,468,1253,482)]:p,q=g(a[0],a[1]),g(a[2],a[3]);bx(p[0],p[1],q[0]-p[0],q[1]-p[1],104,52)
g2=lambda X,Y:(int((X-1370)/150*360+1560),int((Y-395)/385*960+480))
for a in[(1429,428,1511,461),(1428,560,1510,590)]:p,q=g2(a[0],a[1]),g2(a[2],a[3]);bx(p[0],p[1],q[0]-p[0],q[1]-p[1],104,52)
h2=lambda X,Y:(int(X/730*1920),int((Y-776)/468*1230+100))
def cr(k,a,W,H):p,q=h2(a[0],a[1]),h2(a[2],a[3]);put(k,ch.crop((*p,*q)).resize((W,H),Image.LANCZOS))
cr('tray',(28,808,146,872),196,104);cr('tray',(330,812,520,872),220,104);cr('tray',(545,812,700,868),200,104);cr('salad',(396,906,478,968),128,96);cr('salad',(492,906,585,968),128,96);cr('tray',(530,1010,700,1086),200,100)
pm=Image.open(J('ph_pharmacy.webp')).convert('RGB')
for a in[(18,48,216,96),(16,99,214,143),(12,146,226,189)]:put('toilet',pm.crop(a).resize((338,72),Image.LANCZOS))
ph.save(J('ph.png'));A.save(J('models.png'))
CR=[['chiller','Food display case at the counter of French Coffee Shop, Dieppe 2026-05-11','Andy Li','CC0','https://commons.wikimedia.org/wiki/File:Food_display_case_at_the_counter_of_French_Coffee_Shop,_Dieppe_2026-05-11.jpg'],['convenience','Hong Kong Supermarket in Chinatown','vauvau','CC BY 2.0','https://www.flickr.com/photos/98193606@N00/3989766534'],['pharmacy','Male Shaving Creams, Beard Balms, and Aftershave Products on Supermarket Shelves','Fresh Materials','CC BY 2.0','https://www.flickr.com/photos/183107169@N08/48750264638'],['shoe boxes','Academy Sports + Outdoors - Sarah Stierch - May 2024 18','Missvain','CC BY 4.0','https://commons.wikimedia.org/wiki/File:Academy_Sports_%2B_Outdoors_-_Sarah_Stierch_-_May_2024_18.jpg']]
o=dict(m=M,a=webp(A,74),s=SI,ph=webp(ph,80),r=R,cr=CR)
hd='// What stands inside the shops. Furniture, lamps, plants, food, bottles and floor and wall surfaces: scans by Poly Haven (polyhaven.com), CC0, simplified.\n// Faces of packets, bottles and shoe boxes, cut out singly and straightened, from:\n'+''.join('// "%s" by %s, %s, %s\n'%tuple(c[1:]) for c in CR)
open(OUT,'w').write(hd+'window.WROOMS='+json.dumps(o,separators=(',',':'))+';\n');print(os.path.getsize(OUT)/1e6,'MB',{k:len(v) for k,v in R.items()},pos)
