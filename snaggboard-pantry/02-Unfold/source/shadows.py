import json
bounds=[]
from PIL import Image,ImageFilter
for i in range(81):
 path='../dist/%d.webp'%i
 im=Image.open(path).convert('RGBA')
 w=im.width
 result=Image.new('RGBA',im.size)
 for x,y,r,a in [(10,18,16,.40),(2,5,4,.33)]:
  shadow=Image.new('RGBA',im.size,(3,17,54,0))
  shadow.putalpha(im.getchannel('A').filter(ImageFilter.GaussianBlur(w*r/800)).point(lambda p:p*a))
  result.alpha_composite(shadow,(round(x*w/800),round(y*w/800)))
 result.alpha_composite(im)
 box=result.getbbox()
 bounds.append([box[0],box[1],w])
 result=result.crop(box)
 result.save(path,quality=93 if i in (0,80) else 81)

with open('../dist/bounds.js','w') as out:
 out.write('const paperBounds='+json.dumps(bounds)+';')
