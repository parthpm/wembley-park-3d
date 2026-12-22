# diff.py <last frame> <live picture> [out.png] : how far apart, and does one have to be moved to fit the other
import sys,cv2,numpy as np
a=cv2.imread(sys.argv[1]);b=cv2.imread(sys.argv[2]);b=cv2.resize(b,(a.shape[1],a.shape[0]),interpolation=cv2.INTER_AREA);d=np.abs(a.astype(int)-b).max(2)
g=[cv2.cvtColor(q,cv2.COLOR_BGR2GRAY).astype(np.float32) for q in(a,b)];s,r=cv2.phaseCorrelate(g[0],g[1],cv2.createHanningWindow(g[0].shape[::-1],cv2.CV_32F))
print('mean difference %.2f of 255, colour offset %s, changed by more than 25: %.2f%%, shift %.2f %.2f px'%(np.abs(a.astype(int)-b).mean(),(b.astype(float)-a).mean((0,1)).round(2),(d>25).mean()*100,*s))
if len(sys.argv)>3:cv2.imwrite(sys.argv[3],np.vstack([np.hstack([a,b])[:, :],np.hstack([cv2.cvtColor(np.clip(d*4,0,255).astype(np.uint8),cv2.COLOR_GRAY2BGR),b*0])]) if a.shape[1]>a.shape[0] else np.hstack([a,b,cv2.cvtColor(np.clip(d*4,0,255).astype(np.uint8),cv2.COLOR_GRAY2BGR)]))
