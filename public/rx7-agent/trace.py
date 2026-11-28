import cv2,numpy as np

# Trace at a higher resolution than the source so small details (vents, wing,
# wheel spokes) survive Canny. build.py divides the coordinates back down.
SCALE=1.5

A=cv2.imread('More_RX7.jpg')   # aurora (target frame)
B=cv2.imread('RX7_Black_Seats.png') # clean
ga=cv2.cvtColor(A,cv2.COLOR_BGR2GRAY); gb=cv2.cvtColor(B,cv2.COLOR_BGR2GRAY)
# rough init: scale
s=A.shape[1]/B.shape[1]
orb=cv2.SIFT_create(4000)
ka,da=orb.detectAndCompute(ga,None); kb,db=orb.detectAndCompute(gb,None)
m=cv2.BFMatcher().knnMatch(db,da,k=2)
good=[a for a,b in m if a.distance<0.75*b.distance]
print(len(good))
src=np.float32([kb[g.queryIdx].pt for g in good]); dst=np.float32([ka[g.trainIdx].pt for g in good])
M,inl=cv2.estimateAffinePartial2D(src,dst,ransacReprojThreshold=4)
print(M,inl.sum())
Bw=cv2.warpAffine(B,M,(A.shape[1],A.shape[0]))
cv2.imwrite('warp_check.png',cv2.addWeighted(A,0.5,Bw,0.5,0))
g=cv2.cvtColor(Bw,cv2.COLOR_BGR2GRAY)
# lighter blur keeps thin edges that a stronger bilateral pass erased
g=cv2.bilateralFilter(g,5,45,5)
g=cv2.resize(g,None,fx=SCALE,fy=SCALE,interpolation=cv2.INTER_CUBIC)
# lift local contrast so dark-on-dark detail (tires, wing, vents) is detected
clahe=cv2.createCLAHE(clipLimit=2.0,tileGridSize=(8,8))
g=clahe.apply(g)
e=cv2.Canny(g,26,82)
e[:int(A.shape[0]*SCALE*0.08)]=0
print('edge pixels',int((e>0).sum()))
cv2.imwrite('edges.png',255-e)
