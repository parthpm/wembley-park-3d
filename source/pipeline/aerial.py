"""Joins the 36 squares of aerial.mjs into data/air.webp (1.4 points a metre).   python3 source/pipeline/aerial.py <folder of the squares>"""
import os,sys
from PIL import Image
d=sys.argv[1];c=540;W=Image.new('RGB',(6*c,6*c))
for i in range(36):
    q=Image.open('%s/t%02d.png'%(d,i)).convert('RGB');o=(q.size[0]-c)//2;W.paste(q.crop((o,o,o+c,o+c)),((i%6)*c,(i//6)*c))
W.resize((2268,2268),Image.LANCZOS).save(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','data','air.webp'),quality=60,method=6)
