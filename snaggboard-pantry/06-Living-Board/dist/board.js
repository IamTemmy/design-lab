const cv=document.querySelector('canvas'),c=cv.getContext('2d'),PI=Math.PI,clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n))
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
function surface(w,h=w){let el=document.createElement('canvas');el.width=w;el.height=h;return el}
const grain=surface(320),gc=grain.getContext('2d'),pixels=gc.createImageData(320,320)
for(let i=0;i<pixels.data.length;i+=4){pixels.data.fill(Math.random()*255,i,i+3);pixels.data[i+3]=255}
gc.putImageData(pixels,0,0);document.body.style.setProperty('--grain','url('+grain.toDataURL()+')')
const ink='#101931',cream='#fff8de',orange='#f45323',poster=new Image();poster.src='secret.png'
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
function print(i){
 const el=surface(1000,1250);g=el.getContext('2d');g.scale(2.5,2.5);g.lineCap=g.lineJoin='round'
 g.fillStyle=['#ffd347',cream,'#d1b9fb'][i];g.fillRect(0,0,400,500)
 if(i===1){g.drawImage(poster,0,0,400,500);g.drawImage(poster,0,0,poster.width,poster.height*.013,0,0,400,43);type('SNAGGBOARD  /  001',200,34,17,'mono')}
 if(i===0){
  type('CAMPUS REC   /   JSU',200,56,17,'mono')
  path('M24 70H376',null,ink)
  type('3 ON 3',200,172,112,'block')
  type('B A S K E T B A L L',200,202,22,'round')
  g.save();g.translate(204,305);g.rotate(-.33)
  for(let j=0;j<4;j++)path('M-157 '+(-32+j*22)+'h113',null,ink,6-j*.75)
  dot(0,3,86,ink);dot(0,0,80,orange)
  path('M-81 0H81 M0 -81V81 M-53 -62Q18 -1 -53 62 M53 -62Q-18 -1 53 62',null,ink,5)
  path('M-62 -27Q-54 -46 -40 -55',null,cream,6)
  g.restore()
  star(333,264,20,cream);star(314,340,12,ink);star(78,368,14,ink)
  path('M24 407H376',null,ink)
  type('SAT, JAN 23   •   2 PM',200,448,32,'block')
  type('WALTER PAYTON CENTER',200,478,18,'mono')
 }
 if(i===2){
  type('JACKSON STATE   ✶   CINEMA',200,57,17,'mono')
  type('Film Club',200,151,86,'serifPoster')
  path('M48 166 Q165 151 351 166',null,ink,3)
  // A cat wearing red and blue stereoscopic glasses
  path('M89 343 Q66 313 90 267 L80 188 Q107 189 154 223 Q199 208 245 223 Q289 188 321 188 L312 265 Q346 327 297 363 Q197 413 108 363Z',ink)
  path('M98 209L104 249L133 231Z M302 209L296 248L267 231Z','#fc8ba4')
  path('M82 266Q146 252 198 269Q244 252 318 266L305 323Q239 340 211 320L201 295L188 320Q142 339 94 322Z',cream)
  path('M98 276 Q128 267 185 278 L177 312Q139 321 104 312Z','#ed493e')
  path('M214 278 Q260 268 302 277 L295 312Q256 321 222 312Z','#2e65ed')
  path('M127 280l-13 22M140 280l-14 24M247 280l-14 24 M260 280l-14 23',null,'#fff9',5)
  path('M190 332Q200 328 210 332L200 341Z',cream)
  path('M200 340Q190 356 177 345M200 340Q210 356 223 345M118 340L59 329M119 349L56 358M279 340L345 329M281 350L345 358',null,cream,3)
  star(49,238,20,cream);star(358,218,15,ink);star(348,294,12,cream)
  type('MOVIE NIGHT',200,441,43,'block')
  type('THU, JAN 21   /   7 PM',200,476,18,'mono')
 }
 g.globalAlpha=.103;g.scale(.4,.4);g.fillStyle=g.createPattern(grain,'repeat');g.fillRect(0,0,1000,1250)
 return el
}
const sheets=[0,1,2].map(i=>({i,lean:0,v:0,lift:0,speed:0,waves:[],dir:1,weight:[1.1,.82,1][i]}))
let w,h,d,mobile,loose=0,drag=null,frame=0,last=0,ready=false
function layout(){
 w=innerWidth;h=innerHeight;d=Math.min(2,devicePixelRatio,Math.sqrt(4000000/(w*h)));cv.width=w*d;cv.height=h*d
 mobile=w/h<.91
 const unit=mobile?Math.min(w*.424,h*.292):Math.min(w*.266,h*.47,373)
 const top=(h-(mobile?unit*2.76:unit*1.64))/2
 for(const s of sheets){
  const i=s.i
  s.w=unit*(i===1?1.055:.95);s.h=s.w*1.25
  s.x=w/2+(mobile?[-.555,0,.535]:[-1.14,0,1.12])[i]*unit
  s.y=top+unit*(mobile?[.088,1.31,.045]:[.14,.03,.095])[i]
  s.turn=[-.094,.03,.085][i]
  s.pin=s.w*.337
 }
 draw()
}
let ac,noise,gain
function unlock(){
 try{
 if(!ac){
  ac=new AudioContext();gain=ac.createGain();gain.gain.value=.052;gain.connect(ac.destination)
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
  e.gain.setValueAtTime(0,start);e.gain.linearRampToValueAtTime(pin?.86:power*(.19+Math.random()*.34),start+(pin?.002:.028))
  e.gain.exponentialRampToValueAtTime(.0001,start+(pin?.051:.195))
  n.start(start,Math.random()*.6,.23)
 }
}
const palette={red:['#ff8a66','#f53522','#930c1c'],yellow:['#fff7a0','#ffc42d','#a44b04'],blue:['#99dcff','#1380ee','#113398'],mint:['#a7ffe4','#22c299','#056450']}
function pin(x,y,r,color){
 const [a,b,z]=palette[color]
 c.save();c.translate(x,y);c.scale(r,r)
 c.shadowColor='#20100891';c.shadowBlur=d*r*.6;c.shadowOffsetY=d*r*.54;c.shadowOffsetX=d*r*.36
 c.beginPath();c.ellipse(0,0,.99,.82,0,0,2*PI);c.fillStyle=z;c.fill()
 c.shadowColor='transparent'
 const grad=c.createLinearGradient(-1,0,1,0)
 grad.addColorStop(0,b);grad.addColorStop(.27,a);grad.addColorStop(.48,b);grad.addColorStop(.97,z)
 c.fillStyle=grad;c.fill(new Path2D('M-.97 .02Q-.35 -.52 -1 -1.27 L.57 -1.48 Q.33 -.4 .99 0 Q.23 1.25 -.97 .02'))
 c.beginPath();c.ellipse(-.22,-1.16,.87,.69,-.16,0,2*PI);c.fill()
 const cap=c.createRadialGradient(-.64,-1.77,.04,-.22,-1.4,1)
 cap.addColorStop(0,'white');cap.addColorStop(.17,a);cap.addColorStop(.65,b);cap.addColorStop(1,z)
 c.fillStyle=cap;c.beginPath();c.ellipse(-.22,-1.42,.87,.69,-.16,0,2*PI);c.fill()
 c.restore()
}
function paper(s){
 const W=s.w,H=s.h,anchor=s.i===1?-loose*s.pin:0
 c.save();c.translate(s.x,s.y);c.rotate(s.turn);c.translate(anchor,0);c.rotate(s.lean);c.translate(-anchor,0)
 let a=s.lift,phase=s.phase||0
 // Project an inextensible sheet, integrating its bend down from the pins.
 const K=a<.005?1:32,dy=H/K,rows=[]
 let y=-.06*H
 for(let j=0;j<=K;j++){
  let u=j/K,t=clamp((u-.06)/.94)
  const bend=(.077+1.21*a)*t*t+.19*a*Math.sin(phase-7*t)*t
  const shift=s.dir*W*t*t*a*(.058+.03*Math.sin(phase-5*t))
  const slope=s.dir*t*t*a*(.112+.055*Math.sin(phase-4*t))
  rows.push({x:shift,y,slope,width:W*(1+t*t*a*.038),bend})
  y+=dy*Math.cos(bend)
 }
 const outline=new Path2D()
 for(const sign of [-1,1])for(let j=0;j<=K;j++){
  const r=rows[sign<0?j:K-j]
  outline.lineTo(r.x+sign*r.width*.5,r.y+sign*r.slope*W*.5)
 }
 outline.closePath()
 c.save();c.shadowColor='#0b163967';c.shadowBlur=(5+16*a)*d;c.shadowOffsetX=(3+8*a)*d;c.shadowOffsetY=(5+21*a)*d
 c.fillStyle='#f8ecd7';c.fill(outline);c.restore()
 c.save();c.clip(outline)
 const sw=s.image.width,sh=s.image.height
 for(let j=0;j<K;j++){
  const r=rows[j],next=rows[j+1]
  const count=a>.025?4:1
  for(let k=0;k<count;k++){
   const v=(k+.5)/count-.5
   const height=next.y-r.y+v*W*(next.slope-r.slope)
   c.save();c.translate(r.x+r.width*v,r.y+r.slope*W*v)
   c.transform(1,r.slope*W/r.width,(next.x-r.x+v*(next.width-r.width))/dy,height/dy,0,0)
   c.drawImage(s.image,k*sw/count,j*sh/K,sw/count,sh/K,-r.width/(2*count)-.42,-.33,r.width/count+.84,dy+.83)
   c.restore()
  }
 }
 const shade=c.createLinearGradient(0,0,0,rows[K].y)
 shade.addColorStop(0,'#fff3');shade.addColorStop(.16,'#fff0');shade.addColorStop(.59,'#81602004')
 shade.addColorStop(.79,'rgba(48,25,7,'+(.024+a*.14)+')');shade.addColorStop(.98,'rgba(255,255,246,'+(.045+a*.48)+')')
 c.fillStyle=shade;c.fillRect(-W,-H,W*2,2.3*H)
 c.restore()
 const radius=Math.max(7,W*.043)
 if(s.i===1){
  for(let sign of [-1,1])if(sign!==loose)pin(sign*s.pin,0,radius,sign===1?'blue':'red')
 }else pin(0,0,radius,s.i?'mint':'red')
 c.restore()
 if(s.i===1&&loose){
  c.save();c.translate(s.x,s.y);c.rotate(s.turn)
  c.fillStyle='#0e174f';c.beginPath();c.arc(loose*s.pin,0,2,0,PI*2);c.fill()
  pin(loose*s.pin,-radius*1.5,radius,loose===1?'blue':'red')
  c.restore()
 }
}
function draw(){
 if(!ready)return
 c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h)
 for(let i of [0,2,1])paper(sheets[i])
 let y=sheets[1].y+sheets[1].h*(loose?1.18:.96)+Math.min(h*.082,72)
 y=Math.min(y,h-25)
 c.save();c.translate(w/2,y);c.fillStyle=c.strokeStyle='#fff8df';c.textAlign='center'
 const fs=Math.max(19,Math.min(32,w/16,h/23))
 c.font=fs+'px pen'
 const hint=loose?'tap the loose pin to put it back':'swipe for a breeze'
 c.fillText(hint,0,0)
 if(!loose){
  const edge=c.measureText(hint).width/2+12
  c.lineWidth=1.9;c.lineCap=c.lineJoin='round'
  for(let sign of [-1,1]){
   c.save();c.scale(sign*fs/29,fs/29);c.translate(edge*29/fs,-9)
   c.stroke(new Path2D('M0 1 Q28 -4 56 1 M45 -6L57 1 45 7'))
   c.restore()
  }
 }
 c.restore()
}
function local(s,x,y){
 let dx=x-s.x,dy=y-s.y
 return [dx*Math.cos(s.turn)+dy*Math.sin(s.turn),dy*Math.cos(s.turn)-dx*Math.sin(s.turn)]
}
function hitPin(x,y){
 let s=sheets[1],[u,v]=local(s,x,y)
 for(let sign of [-1,1]){
  const r=Math.max(7,s.w*.043)
  if(Math.hypot(u-sign*s.pin,v+r*(loose===sign?2.35:.86))<Math.max(23,2*r))return sign
 }
 return 0
}
function wake(){if(!frame)frame=requestAnimationFrame(animate)}
function wave(s,dir,amp,delay=0){
 const time=performance.now()
 if(s.waves.length>3)s.waves.shift()
 s.waves.push({at:time+delay,amp,dir})
 if(amp>.3)rustle(delay*.001,amp)
 wake()
}
function breeze(dir,amp=1){
 const order=dir>0?[0,1,2]:[2,1,0]
 for(let i=0;i<3;i++)wave(sheets[order[i]],dir,amp,i*174)
}
function toggle(sign){
 const s=sheets[1]
 loose=loose?0:sign
 s.v=loose?loose*(mobile?.41:.55):0
 rustle(0,1,true);wave(s,sign,.42)
 wake()
}
function animate(now){
 frame=0;let dt=clamp((now-last)/1000,.001,.026);last=now;let moving=false
 for(let s of sheets){
  s.waves=s.waves.filter(q=>now-q.at<1600)
  let drive=0,twist=0
  for(const q of s.waves){
   let u=(now-q.at)/1000
   if(u<0)continue
   let force=q.amp*(1-Math.exp(-u*15))*Math.exp(-u*2.65)*(1+.21*Math.sin(u*17))
   drive+=force;twist+=q.dir*force
   s.phase=u*13
  }
  if(drag?.s===s&&drag.moved){drive+=drag.pressure;twist+=drag.direction*drag.pressure}
  if(Math.abs(twist)>.01)s.dir=twist/Math.max(.01,drive)
  const single=s.i!==1||loose
  const target=(s.i===1?loose*(mobile?.41:.55):0)-(single?twist*(reduced.matches?.025:.199):0)
  const power=clamp(drive*s.weight*(reduced.matches?.075:1),0,.87)
  s.speed+=((power-s.lift)*220-s.speed*17)*dt
  s.lift=clamp(s.lift+s.speed*dt,0,.91)
  s.v+=((target-s.lean)*(single?53:165)-s.v*(single?5.3:24))*dt
  s.lean+=s.v*dt
  if(s.waves.length||Math.abs(s.v)+Math.abs(s.speed)+Math.abs(s.lift-power)+Math.abs(s.lean-target)>.001)moving=true
 }
 draw();if(moving)wake()
}
let prevX=0,prevT=0
function pick(x,y){
 return [sheets[1],sheets[2],sheets[0]].find(s=>{
  let [u,v]=local(s,x,y)
  return Math.abs(u)<s.w*.51&&v>-.08*s.h&&v<s.h*.96
 })
}
cv.onpointerdown=e=>{
 if(drag||e.button!==0)return
 unlock();cv.setPointerCapture(e.pointerId)
 const x=e.clientX,y=e.clientY
 drag={x,y,id:e.pointerId,s:pick(x,y),pin:hitPin(x,y),moved:false,started:performance.now(),direction:1,pressure:0}
}
cv.onpointermove=e=>{
 let x=e.clientX,y=e.clientY,t=performance.now()
 if(!drag){
  cv.style.cursor=hitPin(x,y)?'pointer':pick(x,y)?'grab':'default'
  if(e.pointerType==='mouse'&&!reduced.matches&&t-prevT<100&&Math.abs(x-prevX)>5){
   let s=pick(x,y)
   if(s&&t-(s.hover||0)>520){wave(s,Math.sign(x-prevX),.34);s.hover=t}
  }
  prevT=t;prevX=x;return
 }
 if(e.pointerId!==drag.id)return
 const dx=x-drag.x,dy=y-drag.y,dist=Math.hypot(dx,dy)
 if(dist<5&&!drag.moved)return
 drag.moved=true;cv.style.cursor='grabbing'
 drag.direction=dx>=0?1:-1
 drag.pressure=clamp(dist/(sheets[1].w*.54),0,.78)
 if(!drag.sent&&Math.abs(dx)>sheets[1].w*.17){
  breeze(drag.direction,clamp(Math.abs(dx)/(t-drag.started+1)+.65,.8,1.24));drag.sent=true
 }
 wake()
}
function finish(e,cancel=false){
 if(!drag||e.pointerId!==drag.id)return
 let a=drag;drag=null;cv.style.cursor='default'
 if(!cancel){
  if(!a.moved&&a.pin)toggle(a.pin)
  else if(!a.moved&&a.s)wave(a.s,a.x<a.s.x?1:-1,.92)
  else if(!a.sent&&!a.s)breeze(a.direction)
  else if(a.moved&&!a.sent&&a.s)wave(a.s,a.direction,.36)
 }
 wake()
}
cv.onpointerup=e=>finish(e)
cv.onpointercancel=cv.onlostpointercapture=e=>finish(e,true)
cv.onkeydown=e=>{
 if(e.repeat)return
 if([' ','Enter','p','P','ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();unlock()
  if(e.key.toLowerCase()==='p')toggle(1);else breeze(e.key==='ArrowLeft'?-1:1)
 }
}
window.onresize=layout
Promise.all([poster.decode(),...['round','mono','block','serifPoster','pen'].map(f=>document.fonts.load('30px '+f))]).then(()=>{
 sheets.forEach(s=>s.image=print(s.i));ready=true;layout()
 if(!reduced.matches)setTimeout(()=>{if(!drag&&!loose&&!ac)breeze(1,.64)},420)
})
setInterval(()=>{if(!document.hidden&&!reduced.matches&&!drag&&!loose&&!frame)breeze(Math.random()<.5?-1:1,.29)},11500)
