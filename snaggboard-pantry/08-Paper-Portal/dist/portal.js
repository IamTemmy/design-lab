const cv=document.querySelector('canvas'),c=cv.getContext('2d'),PI=Math.PI,clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n))
function surface(w,h=w){let el=document.createElement('canvas');el.width=w;el.height=h;return el}
const grain=surface(320),gc=grain.getContext('2d'),pixels=gc.createImageData(320,320)
for(let i=0;i<pixels.data.length;i+=4){pixels.data.fill(Math.random()*255,i,i+3);pixels.data[i+3]=255}
gc.putImageData(pixels,0,0);document.body.style.setProperty('--grain','url('+grain.toDataURL()+')')
const ink='#101931',cream='#fff8de',orange='#f45323' 
let g=c
function type(text,x,y,size,font,color=ink,width=355){
 g.fillStyle=color;g.font=size+'px '+font;g.textAlign='center';g.fillText(text,x,y,width)
}
function path(d,color,line,width=2){
 let p=new Path2D(d);if(color){g.fillStyle=color;g.fill(p)}if(line){g.strokeStyle=line;g.lineWidth=width;g.stroke(p)}
}
function dot(x,y,r,col){g.beginPath();g.arc(x,y,r,0,PI*2);g.fillStyle=col;g.fill()}
function star(x,y,r,col){
 g.save();g.translate(x,y);g.scale(r,r)
 path('M0 -1.18 Q.1 -.12 1 0 Q.09 .13 0 1.18 Q-.1 .13 -1 0 Q-.12 -.13 0 -1.18',col)
 g.restore()
}
let ac,noise,gain
function unlock(){
 try{
 if(!ac){
  ac=new AudioContext();gain=ac.createGain();gain.gain.value=.032;gain.connect(ac.destination)
  noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const a=noise.getChannelData(0)
  let slow=0,fast=0
  for(let i=0;i<a.length;i++){fast+=.4*(Math.random()*2-1-fast);slow+=.055*(fast-slow);a[i]=fast-slow}
 }
 if(ac.state!=='running')ac.resume().catch(()=>{})
 }catch{}
}
function rustle(t,power,pin=false){
 if(!ac||ac.state!=='running'||!noise)return
 let now=ac.currentTime+t
 for(let i=0;i<(pin?1:5);i++){
  let n=ac.createBufferSource(),e=ac.createGain(),start=now+i*.045+Math.random()*.018
  n.buffer=noise;n.playbackRate.value=pin?.94:.4+Math.random()*.5;n.connect(e).connect(gain)
  e.gain.setValueAtTime(0,start);e.gain.linearRampToValueAtTime(pin?.44:power*(.19+Math.random()*.34),start+(pin?.002:.028))
  e.gain.exponentialRampToValueAtTime(.0001,start+(pin?.051:.195))
  n.start(start,Math.random()*.6,.23)
 }
}
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
let w,h,d,u,p=0,open=false,hold,frame=0,pan=0,aim=0,anim=null,heard=0,ready=false
const navy='#101d49',blue='#20356a',gold='#ffdc79',brick='#ce5340',mint='#7ad9d0'
function box(x,y,a,b,color){c.fillStyle=color;c.fillRect(x,y,a,b)}
function line(a,b,x,y,color,width=1){c.beginPath();c.moveTo(a,b);c.lineTo(x,y);c.strokeStyle=color;c.lineWidth=width;c.stroke()}
function shade(q=1){c.shadowColor='rgba(9,13,46,'+(.43*q)+')';c.shadowBlur=u*d*7*q;c.shadowOffsetY=u*d*5*q;c.shadowOffsetX=u*d*2*q}
function layer(z,paint){
 c.save();c.translate(pan*z*(.28+.72*p),0);paint();c.restore()
}
function tree(x,y,s,col){
 c.save();c.translate(x,y);c.scale(s,s)
 path('M-4 0 L-3 -40 Q-32 -39 -22 -65 Q-34 -75 -16 -91 Q-7 -127 11 -103 Q27 -100 22 -78 Q38 -49 5 -40 L5 0Z',col)
 path('M0 -3 L-2 -53 L-14 -69 L-1 -59 L1 -96 L3 -69 L14 -81 L3 -62 L3 0Z',navy)
 c.restore()
}
function building(){
 box(-106,16,212,70,'#9a4040')
 for(let x=-99;x<=98;x+=15)for(let y=26;y<78;y+=22){box(x,y,8,15,navy);if(Math.sin(x*y)>-.2)box(x+1,y+1,6,10,gold)}
 box(-110,11,220,7,'#efaa6d')
 box(-21,-61,42,71,brick);box(10,-61,11,71,'#943846')
 box(-24,-62,48,5,cream);box(-16,-85,32,23,cream)
 for(let x=-12;x<=10;x+=9)box(x,-81,6,16,navy)
 path('M-21 -85 L-9 -94 L0 -117 L9 -94 L21 -85Z',navy)
 line(0,-115,0,-132,navy,1.5);dot(0,-129,2,gold)
 path('M1 -131 Q10 -137 22 -130 L17 -126 L23 -120 Q11 -126 1 -121Z','#ff6134')
 dot(0,-36,15,navy);dot(0,-36,12,cream);line(0,-36,0,-45,navy,2);line(0,-36,7,-33,navy,2)
 box(-51,13,102,75,brick);box(-13,47,26,39,navy);dot(0,47,13,navy);box(-9,49,18,35,gold);line(0,48,0,84,navy,2)
 for(let x of [-46,-30,22,38]){box(x,20,8,63,cream);box(x-2,18,12,6,'#e5b580');box(x-2,79,12,5,'#f8be85')}
 path('M-61 19 L0 -13 L61 19Z',cream);path('M-45 15 L0 -7 L45 15Z',brick);dot(0,7,4,gold)
 box(-54,83,108,5,cream);box(-60,88,120,5,'#fdac75')
}
function scene(){
 const sky=c.createLinearGradient(0,-220,0,38)
 ;['#172564','#5349ac','#d678a3','#ff9669','#ffd183'].forEach((v,i)=>sky.addColorStop(i/4,v))
 box(-330,-320,660,640,sky)
 layer(-5,()=>{
 for(let i=0;i<85;i++){let x=Math.sin(i*97)*202,y=-208+((i*71)%152);if(i%11===0)star(x,y,4,cream);else dot(x,y,.5+(i%4)*.23,cream)}
 dot(-78,-44,49,'#ffe595')
 for(let [x,y,size] of [[-153,-92,1],[112,-52,.8],[61,-106,.52],[-95,-20,.72]]){
 c.save();c.translate(x,y);c.scale(size,size);path('M-51 2Q-46 -7 -28 -6Q-21 -21 -4 -15Q15 -13 16 -5 Q37 -9 45 2Z','#ffc699');c.restore()}
 for(let i=0;i<4;i++){c.save();c.translate(52+i*14,-78-Math.sin(i*1.3)*10);path('M-7 -3 Q-2 -4 0 0 Q5 -5 8 -3 Q3 -2 0 3Q-2 -1 -7 -3',navy);c.restore()}
 })
 layer(7,()=>{
 for(let i=-14;i<15;i++){let y=7-Math.abs(Math.cos(i*4))*33,x=i*17;box(x,y,18,100,'#905076');for(let j=0;j<3;j++)box(x+3+j*5,y+6,2,4,gold)}
 path('M-260 26 Q-157 1 -44 34 Q86 8 260 14V200H-260Z','#664374')
 })
 layer(15,building)
 layer(24,()=>{
 for(let side of [-1,1]){
 tree(side*137,95,1.22,'#235676');tree(side*92,99,.98,'#157279');tree(side*70,103,.71,'#278f84')
 for(let i=0;i<8;i++)dot(side*(66+i*17),102-i*2,17+i%3*5,'#174467')}
 path('M-300 104 Q-83 80 0 97 Q132 81 300 95 V310H-300Z','#1c6573')
 path('M-19 93 L20 93 Q103 123 29 153 Q-3 171 120 227H-34 Q-107 174 -19 142 Q48 119 -19 93Z','#f1a477')
 })
 layer(37,()=>{
 for(let side of [-1,1]){
 c.save();c.scale(side,1)
 path('M41 210 Q106 151 81 64 Q69 22 33 7 Q81 17 97 50 Q104 2 87 -62 L127 -71 Q107 68 130 98 L220 99 V240Z',navy)
 for(let i=0;i<16;i++)dot(159+Math.cos(i*31)*40,-98+i*8,24+i%4*5,navy)
 for(let j=0;j<8;j++)dot(91+j*19,160+12*Math.cos(j*9),29,navy)
 box(61,45,5,98,navy);path('M51 30L63 19L76 30L72 53H55Z',navy);path('M55 32H72L69 48H58Z',gold);dot(63,20,3,navy)
 for(let i=0;i<12;i++){let x=62+Math.sin(i*52)*36,y=131+i*5;line(95,209,x,y,navy,2);c.save();c.translate(x,y);c.rotate(-.98+i*.21);c.beginPath();c.ellipse(0,0,5,15,0,0,2*PI);c.fillStyle=i%2?'#168483':'#24506c';c.fill();c.restore()}
 c.restore()}
 })
}
function rim(n,rx,ry,offset=0){
 const ring=new Path2D()
 for(let i=0;i<660;i++){
 let a=i*2*PI/660,t=a+n*1.98
 let z=3.2*Math.sin(t*3)+2*Math.sin(t*7)+1.5*Math.cos(t*13)+Math.sin(t*31)+.6*Math.sin(t*97)+.96*Math.sin(i*192.812+n)
 ring.lineTo((rx+z+offset)*Math.cos(a),(ry+z+offset)*Math.sin(a))}
 ring.closePath();return ring
}
function draw(){
 c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);c.translate(w/2,h/2);c.scale(u,u)
 c.save();c.translate(0,8)
 let rx=126+70*p,ry=124+83*p,stretch=10*Math.sin(PI*p)
 c.save();c.clip(rim(0,rx,ry))
 c.save();let scale=1.25-.25*p;c.translate(0,62*(1-p));c.scale(scale,scale);scene();c.restore()
 for(let j=3;j>=0;j--){
 const gap=j*(7+5*p)+stretch*(j/3)
 c.save();c.translate(pan*j*1.8,0)
 let cut=rim(j,rx-gap,ry-gap),mask=new Path2D(cut);mask.rect(-400,-400,800,800)
 shade(1.25);c.fillStyle=['#fff5da','#ffa35d','#337f9f','#152e68'][j];c.fill(mask,'evenodd');shade(0)
 c.strokeStyle=['#fff9dc','#ffd39c','#87ced3','#5265a1'][j];c.lineWidth=2;c.stroke(cut);c.restore()
 }
 c.restore()
 c.strokeStyle='#fff5db';c.lineWidth=3.8;c.stroke(rim(0,rx,ry))
 c.strokeStyle='#f8f5d7aa';c.lineWidth=.8;c.stroke(rim(0,rx,ry,2.7))
 c.restore()
 const title=-157-p*68
 type('S N A G G B O A R D    /    J S U',0,title-70,12,'mono',cream)
 type('After Hours',0,title,63,'serifPoster',cream,358)
 for(let sign of [-1,1]){
 star(sign*(162+p*36),-82-p*73,9,gold);star(sign*(178+p*36),-62-p*70,4,cream)
 star(sign*(129+p*39),115+66*p,6,cream)}
 let y=198+p*68
 type(open?'drag to look around · tap to close':'drag or tap to open',0,y,open?24:28,'pen',cream)
 if(!open){for(let side of [-1,1]){c.save();c.translate(0,y-9);c.scale(side,1);path('M126 0 Q144 -3 174 0 L162 -7 M174 0 L162 7',null,cream,2);c.restore()}}
 cv.setAttribute('aria-expanded',String(open))
}
function layout(){
 w=innerWidth;h=innerHeight;d=Math.min(devicePixelRatio,2.5)
 u=Math.min(w/456,h/650,1.38);cv.width=w*d;cv.height=h*d;draw()
}
function move(v){
 p=clamp(v)
 if(Math.abs(p-heard)>.105){heard=p;rustle(0,.23)}
}
function loop(now){
 frame=0
 if(anim){
 let q=clamp((now-anim.t)/anim.ms)
 move(anim.a+(anim.b-anim.a)*(.5-.5*Math.cos(PI*q)))
 if(q>=1){open=!!anim.b;anim=null;heard=p;rustle(0,.28,true);aim=0}
 }
 pan+=(aim-pan)*.145
 draw()
 if(anim||Math.abs(aim-pan)>.003)wake()
}
function wake(){if(!frame)frame=requestAnimationFrame(loop)}
function settle(v){
 anim={a:p,b:+v,t:performance.now(),ms:reduced.matches?1:210+580*Math.abs(+v-p)};wake()
}
cv.onpointerdown=e=>{
 if(hold||e.button!==0)return
 unlock();anim=null;cv.setPointerCapture(e.pointerId)
 hold={id:e.pointerId,x:e.clientX,y:e.clientY,start:p,moved:false}
}
cv.onpointermove=e=>{
 if(!hold){
 if(open&&e.pointerType==='mouse'&&!reduced.matches){aim=clamp((e.clientX-w/2)/(185*u),-1,1);wake()}
 return}
 if(e.pointerId!==hold.id)return
 let dx=(e.clientX-hold.x)/u,dy=(e.clientY-hold.y)/u,r=Math.hypot(dx,dy)
 if(r<6&&!hold.moved)return
 hold.moved=true
 if(open){aim=reduced.matches?0:clamp(dx/119,-1,1)}
 else move(hold.start+r/117)
 wake()
}
cv.onpointerup=e=>{
 if(!hold||e.pointerId!==hold.id)return
 if(hold.moved&&open){aim=0;wake()}
 else settle(hold.moved?p>.44:!open)
 hold=null
}
cv.onpointercancel=()=>{hold=null;aim=0;settle(open)}
cv.onpointerleave=()=>{if(!hold){aim=0;wake()}}
cv.onkeydown=e=>{if(['Enter',' '].includes(e.key)&&!e.repeat){e.preventDefault();unlock();settle(!open)}}
cv.onclick=e=>{if(!e.detail&&!anim){unlock();settle(!open)}}
cv.style.cursor='pointer'
Promise.all(['serifPoster','mono','pen'].map(f=>document.fonts.load('30px '+f))).then(()=>{layout();window.onresize=layout})
