from PIL import Image,ImageDraw,ImageFont
import math,random
random.seed(24)
im=Image.new('RGB',(1440,1792),'white')
d=ImageDraw.Draw(im)
ink='#10255a';red='#e43c26';blue='#2146b8';cream='#ffffff'
def label(x,y,w,h,txt,style=0,color=ink):
 font=ImageFont.truetype('/usr/share/fonts/truetype/artifacts/'+['bebas-neue/BebasNeue_400Regular.ttf','dm-mono/DMMono_400Regular.ttf','caveat/Caveat_700Bold.ttf'][style],260)
 box=font.getbbox(txt)
 layer=Image.new('L',(box[2]-box[0],box[3]-box[1]))
 ImageDraw.Draw(layer).text((-box[0],-box[1]),txt,font=font,fill=255)
 layer=layer.crop(layer.getbbox()).resize((w,h),Image.Resampling.LANCZOS)
 im.paste(color,(x,y,x+w,y+h),layer)
def star(x,y,r,c,n=8):
 d.polygon([(x+math.cos(i*math.pi/n+.18)*r*(.43 if i%2 else 1),y+math.sin(i*math.pi/n+.18)*r*(.43 if i%2 else 1)) for i in range(n*2)],c)
def circle(x,y,r,c):
 d.ellipse((x-r,y-r,x+r,y+r),fill=c)
label(92,80,393,46,'SNAGGBOARD',1)
label(958,80,388,46,'INVITE  01',1)
star(720,102,44,red)
d.line((90,166,1350,166),ink,6)
label(80,211,1280,285,'THE SECRET SET',0)
label(192,542,1056,51,'LIVE MUSIC  /  JACKSON STATE',1,red)
cass=Image.new('RGBA',im.size);old=im;im=cass;d=ImageDraw.Draw(im)
d.rounded_rectangle((254,664,1186,1198),42,ink)
d.rounded_rectangle((265,675,1175,1187),35,ink,cream,4)
d.rounded_rectangle((312,711,1128,1089),27,cream)
for i in range(3):d.rectangle((312,887+i*49,1128,930+i*49),[red,'#ff8a25','#fac832'][i])
label(436,731,567,121,'After Hours',2,blue)
d.rounded_rectangle((439,866,1001,1050),95,ink,cream,7)
d.rounded_rectangle((646,912,794,1002),14,cream)
circle(624,961,71,ink);circle(823,961,60,ink)
for x in [540,900]:
 circle(x,958,73,cream);circle(x,958,56,ink)
 for j in range(8):
  a=j*math.pi/4;circle(x+52*math.cos(a),958+52*math.sin(a),9,cream)
for x in [291,1149]:
 for y in [701,1161]:
  circle(x,y,13,cream);d.line((x-8,y+5,x+8,y-5),ink,4)
d.line([(430,1192),(475,1110),(965,1110),(1010,1192)],cream,4)
for x in [500,607,833,940]:circle(x,1153,17,cream)
label(341,754,54,76,'A')
label(1027,786,72,40,'60',1)
im=old;d=ImageDraw.Draw(im)
cass=cass.rotate(6,resample=Image.Resampling.BICUBIC,center=(720,930));im.paste(cass,(0,0),cass)
for x,y,r in [(153,887,90),(1254,1090,75),(1290,745,52),(195,1080,40)]:star(x,y,r,red,6)
for i in range(3):
 d.line((382-i*55,650+i*18,360-i*83,608+i*19),blue,12)
d.line((90,1290,1350,1290),ink,6)
label(90,1331,650,115,'FRI, JAN 22',0)
label(875,1331,460,115,'8:00 PM',0,red)
label(94,1494,1252,74,'STUDENT CENTER  /  BALLROOM A',0)
for i in range(92,1340,32):d.line((i,1610,i+17,1610),ink,4)
label(96,1652,455,46,'FREE ENTRY',1,blue)
label(855,1652,483,46,'BRING JSU ID',1,blue)
im.save('source/ink.png')
