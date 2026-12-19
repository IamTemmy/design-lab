from PIL import Image
import numpy as np
from scipy.ndimage import map_coordinates,gaussian_filter
import sys
for i in map(int,sys.argv[1:]):
 im=Image.open('/tmp/newpaper%02d.png'%i).convert('RGBA')
 print(i,im.getbbox())
 w=im.width
 a=np.asarray(im).astype('f')
 rng=np.random.default_rng(77)
 y,x=np.mgrid[0:w,0:w].astype('f')*800/w
 z=0
 for l in [31,18,9,4]:
  x,y=.73*x+.684*y,.73*y-.684*x
  f=map_coordinates(rng.standard_normal((72,72)).astype('f'),[(x*.86+y*.51)/l,(y*.86-x*.51)/l],mode='wrap',order=1)
  z+=abs(f)*l**1.25
 u,v=np.gradient(z)
 light=np.tanh((u*.7+v*.43)*.25*w/800)*(5+6*i/80)+rng.standard_normal((w,w))*2.9
 a[:,:,:3]=a[:,:,:3]*(1+light[:,:,None]/230)
 im=Image.fromarray(np.clip(a,0,255).astype('uint8'))
 im.save('../dist/%s.webp'%i,quality=92 if i in (0,80) else 79,method=4)
 if i==80:im.crop(im.getbbox()).save('/tmp/finished.png')
