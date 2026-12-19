from scipy.interpolate import LinearNDInterpolator
import numpy as np
Y,X=np.mgrid[:113,:91]
rng=np.random.default_rng(20)
z=0.
for n,h in [(85,.68),(390,.23),(1400,.092)]:
 pts=np.vstack((rng.random((n,2))*[90,112],[[0,0],[90,0],[90,112],[0,112]]))
 z+=LinearNDInterpolator(pts,rng.normal(size=n+4)*h)(X,Y)
z.astype('f').tofile('z.bin')
