const cv=document.querySelector('canvas'),c=cv.getContext('2d'),PI=Math.PI,clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n))
function surface(w,h=w){let el=document.createElement('canvas');el.width=w;el.height=h;return el}
const grain=surface(320),gc=grain.getContext('2d'),pixels=gc.createImageData(320,320)
for(let i=0;i<pixels.data.length;i+=4){pixels.data.fill(Math.random()*255,i,i+3);pixels.data[i+3]=255}
gc.putImageData(pixels,0,0);document.body.style.setProperty('--grain','url('+grain.toDataURL()+')')
const ink='#101931',cream='#fff8de',orange='#f45323' 
let g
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
  ac=new AudioContext();gain=ac.createGain();gain.gain.value=.041;gain.connect(ac.destination)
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
const W=420,H=566,red='#ec4322',buff='#fff2d1',black='#191d2a'
const art=surface(W*3,H*3)
function flyer(){
 g=art.getContext('2d');g.scale(3,3);g.fillStyle=buff;g.fillRect(0,0,W,H)
 type('SNAGGBOARD   ✳   SOUND SERIES',150,34,15,'mono',black,252)
 g.fillStyle=black;g.fillRect(23,48,246,1.4)
 type('Vinyl',139,130,101,'serifPoster',red,244)
 type('Night',168,213,102,'serifPoster',red,278)
 star(338,177,29,black);star(371,149,12,black)
 g.save();g.beginPath();g.rect(21,243,378,230);g.clip()
 for(let i=0;i<5;i++){g.fillStyle=['#fbbe37','#fa8c29',red,'#9a2922',black][i];g.fillRect(21,283+i*31,378,31)}
 g.translate(193,358);dot(0,0,114,black)
 for(let i=49;i<112;i+=2.35){g.beginPath();g.arc(0,0,i,0,2*PI);g.strokeStyle=i%12<2.4?'#fff5d854':'#fff8dc26';g.lineWidth=.75;g.stroke()}
 let shine=g.createConicGradient(.6,0,0)
 for(let j=0;j<2;j++)for(let [p,a] of [[0,0],[.2,0],[.28,.14],[.32,.065],[.36,.13],[.52,0],[1,0]])shine.addColorStop((j+p)/2,'rgba(255,245,227,'+a+')')
 dot(0,0,112,shine);dot(0,0,46,red);dot(0,0,41,'#ffb52a')
 type('SIDE A',0,-16,11,'mono');type('33 ⅓',0,24,10,'mono');dot(0,0,6,black);dot(0,0,3,buff);g.restore()
 dot(368,269,23,black);dot(368,269,14,buff);dot(368,269,8,black)
 for(let [w,col] of [[15,black],[9,buff]])path('M368 268 L354 374 Q352 388 337 394 L298 409',null,col,w)
 g.save();g.translate(298,409);g.rotate(-.39);g.fillStyle=black;g.fillRect(-21,-12,43,24);g.fillStyle=buff;g.fillRect(-17,-8,34,16);g.fillStyle=red;g.fillRect(-17,-8,9,16);g.restore()
 star(48,267,16,red);star(72,253,8,red);star(352,452,16,red)
 g.fillStyle=black;g.fillRect(21,482,378,1.6)
 type('FRI, JAN 29',115,520,34,'block',black,188);type('8:00 PM',328,520,34,'block',red,143)
 type('JSU STUDENT CENTER   /   FREE ENTRY',210,548,17,'mono',black,378)
 let img=g.getImageData(0,0,art.width,art.height),a=img.data
 for(let j=0;j<a.length;j+=4){let v=(Math.random()-.5)*23+(Math.random()<.009?-41:0);for(let k=0;k<3;k++)a[j+k]+=v}
 g.putImageData(img,0,0)
}
let w,h,d,s,cx,cy,angle=-.045,down=null,raf=0,saved=false
const key='snaggboard.dogear.vinyl',reduced=matchMedia('(prefers-reduced-motion: reduce)')
try{saved=localStorage.getItem(key)==='1'}catch{}
let progress=+saved
function layout(){
 w=innerWidth;h=innerHeight;d=Math.min(devicePixelRatio,3)
 cv.width=w*d;cv.height=h*d;s=Math.min(w*.816/W,h*.714/H,1.13);cx=w/2;cy=h*.47
 paint()
}
function shape(points){
 let p=new Path2D();points.forEach(([x,y])=>p.lineTo(x,y));p.closePath();return p
}
function paint(){
 c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h)
 c.save();c.translate(cx,cy);c.rotate(angle);c.scale(s,s);c.translate(-W/2,-H/2)
 const t=progress,bow=Math.sin(PI*t),L=29+102*t,R=Math.min(L*.14,1.1+10*bow+1.4*(1-t))
 // Cross-section of the corner as it wraps around a cylindrical crease.
 const base=shape([[0,0],[W-L,0],[W,L],[W,H],[0,H]])
 c.shadowColor='#08154170';c.shadowBlur=20*s*d;c.shadowOffsetY=12*s*d;c.shadowOffsetX=5*s*d
 c.fillStyle='#c3a97c';c.fill(base);c.shadowColor='transparent';c.save();c.clip(base);c.drawImage(art,0,0,W,H)
 const shade=c.createLinearGradient(0,0,W,H);shade.addColorStop(0,'#fff9e422');shade.addColorStop(.64,'#ffefc500');shade.addColorStop(1,'#995c2720');c.fillStyle=shade;c.fillRect(0,0,W,H);c.restore()
 c.translate(W-L/2,L/2);c.rotate(PI/4)
 const m=L/Math.SQRT2,roll=PI*R,flat=m-roll
 let pts=[]
 for(let i=0;i<=32;i++){let a=i*PI/32;pts.push([m-R*a,-R*Math.sin(a)])}
 const flap=shape([...pts,[0,flat],...pts.slice().reverse().map(([x,y])=>[-x,y])])
 c.save();c.shadowColor='rgba(61,30,7,'+(.39-.1*bow)+')';c.shadowBlur=(3+14*bow)*s*d;c.shadowOffsetY=(2+10*bow)*s*d;c.shadowOffsetX=(1+4*bow)*s*d
 c.fillStyle='#f9ba32';c.fill(flap);c.restore()
 c.save();c.clip(flap)
 let back=c.createLinearGradient(0,-R,0,flat)
 back.addColorStop(0,'#ae6818');back.addColorStop(R/(flat+R)*.65,'#fff0a1');back.addColorStop(Math.min(.87,(R+5)/(flat+R)),'#ffcb45');back.addColorStop(1,'#ffb320')
 c.fillStyle=back;c.fillRect(-m,-R-1,m*2,flat+R+2)
 c.globalAlpha=.085;c.fillStyle=c.createPattern(grain,'repeat');c.fillRect(-m,-R,m*2,flat+R);c.globalAlpha=1
 c.translate(0,flat*.37);c.rotate(-PI/4);c.scale(t,t);c.fillStyle=black
 c.fill(new Path2D('M-11 -15H11V15L0 7L-11 15Z'));c.restore()
 c.strokeStyle='#fff9cacc';c.lineWidth=.9;c.stroke(flap)
 c.restore()
 c.font=Math.min(32,w*.063,h*.045)+'px pen';c.textAlign='center';c.fillStyle='#fff6d9'
 c.fillText(saved?'saved!  unfold to undo':'fold the corner to save',cx,cy+H*s/2+Math.min(66,h*.084))
 cv.setAttribute('aria-pressed',String(saved))
}
function finish(value){
 cancelAnimationFrame(raf)
 const start=progress,delta=+value-start,time=performance.now(),duration=reduced.matches?1:170+270*Math.abs(delta)
 let played=false
 function step(now){
  const q=clamp((now-time)/duration)
  progress=start+delta*(.5-.5*Math.cos(q*PI))
  if(!played&&q>.18){played=true;rustle(0,.62*Math.abs(delta))}
  if(q<1)raf=requestAnimationFrame(step)
  else{
   if(value!==saved){rustle(0,.38,true);saved=value;try{localStorage.setItem(key,String(+saved))}catch{}}
   raf=0
  }
  paint()
 }
 raf=requestAnimationFrame(step)
}
function local(e){
 const x=(e.clientX-cx)/s,y=(e.clientY-cy)/s
 return [W/2-x*Math.cos(angle)-y*Math.sin(angle),H/2+y*Math.cos(angle)-x*Math.sin(angle)]
}
function over([x,y]){return x>=-32&&y>=-32&&x<157&&y<158&&x+y<284}
cv.onpointerdown=e=>{
 if(down||e.button!==0)return
 let [x,y]=local(e)
 if(!over([x,y])&&!(Math.abs(e.clientX-cx)<160&&Math.abs(e.clientY-cy-H*s/2-Math.min(66,h*.084)+10)<28))return
 unlock();cancelAnimationFrame(raf);cv.setPointerCapture(e.pointerId)
 down={id:e.pointerId,x,y,start:progress,last:progress,moved:false}
}
cv.onpointermove=e=>{
 const [x,y]=local(e)
 if(!down){cv.style.cursor=over([x,y])?'grab':'default';return}
 if(down.id!==e.pointerId)return
 let dist=(x-down.x+y-down.y)/2
 if(!down.moved&&Math.abs(dist)<5)return
 down.moved=true;cv.style.cursor='grabbing';progress=clamp(down.start+dist/102)
 if(Math.abs(progress-down.last)>.18){rustle(0,.25);down.last=progress}
 paint()
}
cv.onpointerup=e=>{
 if(!down||down.id!==e.pointerId)return
 let v=down.moved?progress>.5:!saved;down=null;cv.style.cursor='grab';finish(v)
}
cv.onpointercancel=()=>{down=null;finish(saved)}
cv.onkeydown=e=>{if([' ','Enter'].includes(e.key)&&!down&&!e.repeat){e.preventDefault();unlock();finish(!saved)}}
cv.onclick=e=>{if(e.detail===0&&!down&&!raf){unlock();finish(!saved)}}
Promise.all(['mono','block','serifPoster','pen'].map(f=>document.fonts.load('30px '+f))).then(()=>{flyer();layout();window.onresize=layout})
