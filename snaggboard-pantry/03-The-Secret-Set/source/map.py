import numpy as np,json,ctypes as C
from scipy.spatial.transform import Rotation
from scipy.ndimage import gaussian_filter
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
lib=C.CDLL('/tmp/ink.so');lib.paint.restype=None
lib.paint.argtypes=[C.c_void_p,C.c_void_p,C.c_int,C.c_int,C.c_void_p]
ink=np.ascontiguousarray(Image.open('source/ink.png').convert('RGB'))
mesh=np.fromfile('/tmp/unfoldsim/note.bin','f').reshape(81,-1,3)
fold=np.fromfile('/tmp/unfoldsim/z.bin','f')
bounds=json.loads(Path('dist/bounds.js').read_text().split('=')[1][:-1])
def render(i):
 x,y,w=bounds[i];t=i/80
 base=Image.open('../paper-unfold/dist/%d.webp'%i).convert('RGBA')
 q=mesh[i].copy()
 q[:,2]+=fold*(1.25*(1-t)**2+.39*t)
 q[:,2]+=np.minimum(1,t*4+.32)*.31*np.random.default_rng(2).normal(size=len(q))
 q=gaussian_filter(q.reshape(113,91,3),(.52,.52,0)).reshape(-1,3)
 q=Rotation.from_euler('xyz',[-.58*t*t,.78*t*t,-.055+.81*t]).apply(q*(1+.43*t**4))
 ss=3 if i in (0,80) else 2
 q[:,:2]=(q[:,:2]*[1,-1]*w/132+w/2-[x,y])*ss
 q=np.ascontiguousarray(q,np.float32)
 col=np.full((base.height*ss,base.width*ss,3),255,'uint8')
 lib.paint(q.ctypes.data,col.ctypes.data,col.shape[1],col.shape[0],ink.ctypes.data)
 tint=np.asarray(Image.fromarray(col).resize(base.size,Image.Resampling.LANCZOS))
 data=np.array(base)
 data[:,:,:3]=np.clip(data[:,:,:3]*(.025+.975*tint.astype('f')/255),0,255)
 Image.fromarray(data).save('dist/%d.webp'%i,quality=96 if i in (0,80) else 82,method=3)
with ThreadPoolExecutor(5) as ex:list(ex.map(render,[0,80,35,55,65]+[i for i in range(1,80) if i not in (35,55,65)]))
