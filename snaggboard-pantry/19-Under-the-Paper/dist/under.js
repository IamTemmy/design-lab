const cv=document.querySelector('canvas'),c=cv.getContext('2d'),PI=Math.PI,clamp=(n,a=0,b=1)=>Math.max(a,Math.min(n,b))
const navy='#141f3a',red='#f04626',cream='#fff4d7',gold='#ffbe2b'
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let g=c,w,h,d,s,ac,noise,master,last=-100
function surface(w,h){let el=document.createElement('canvas');el.width=w;el.height=h;return el}
const grain=surface(240,240),gc=grain.getContext('2d'),px=gc.createImageData(240,240)
for(let i=0;i<px.data.length;i+=4){px.data.fill(Math.random()*255,i,i+3);px.data[i+3]=255}
gc.putImageData(px,0,0);document.body.style.setProperty('--grain','url('+grain.toDataURL()+')')
function unlock(){
 try{
 if(!ac){ac=new AudioContext();master=ac.createGain();master.gain.value=.025;master.connect(ac.destination)
 noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const a=noise.getChannelData(0);let x=0,y=0
 for(let j=0;j<a.length;j++){x+=.45*(Math.random()*2-1-x);y+=.09*(x-y);a[j]=x-y}}
 if(ac.state!=='running')ac.resume().catch(()=>{})
 }catch{}
}
const W=cv.width,H=cv.height,N=W*H,img=c.createImageData(W,H)
const field=()=>new Float32Array(N)
const base=field(),z=field(),target=field(),shade=field()
const {sin,cos,hypot,sqrt,exp,abs,min,max}=Math
for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++){
 base[i]=.55*sin(x*.04+y*.017)+.32*cos(y*.056+x*.012)+.19*cos(x*.063-y*.041)+2*exp(-x/10)+2*exp((y-H)/14)
 shade[i]=4-5*x/W-6*y/H+Math.random()*4
}
let audioLevel,src
function sound(){
 unlock()
 if(!ac||src)return
 src=ac.createBufferSource();src.buffer=noise;src.loop=true
 audioLevel=ac.createGain();audioLevel.gain.value=0;src.connect(audioLevel).connect(master);src.start()
}
// A single center of mass travels in short runs with irregular footfalls.
let x=211,y=310,tx=352,ty=182,dir=-.55
let clock=0,lastTime=0,held=false,manual=false,step=null,rest=.22,side=1
let load=0,roll=0,tuck=0,activity=0,settled=0,impulse=0
const random=(lo,hi)=>lo+(hi-lo)*Math.random()
function smooth(t){t=clamp(t);return t*t*(3-2*t)}
function plan(){
 let distance=hypot(tx-x,ty-y)
 if(distance<5){
  if(held||reduced.matches)return
  manual=false
  let turn=random(-1.64,1.64),run=random(95,221)
  tx=clamp(x+run*cos(dir+turn),61,W-61)
  ty=clamp(y+run*sin(dir+turn),61,H-61)
  if(hypot(tx-x,ty-y)<55){tx=random(156,316);ty=random(180,375)}
  distance=hypot(tx-x,ty-y)
  if(distance<5)return
 }
 const bearing=Math.atan2(ty-y,tx-x)
 const delta=Math.atan2(sin(bearing-dir),cos(bearing-dir))
 const pivot=abs(delta)>1.14
 const turn=clamp(delta,-1.6,1.6)
 const range=pivot?min(6,distance*.16):min(distance,random(82,146))
 const steps=max(1,Math.round(range/random(28,39)))
 side*=-1
 step={x,y,dir,turn,time:0,pivot,steps,range,
  span:pivot?.25:random(.92,1.1)*(.21+range/(manual?246:168)),
  curve:random(-1,1)*min(12,range*.115),weight:random(.74,1)}
}
function move(dt){
 clock+=dt;rest-=dt
 if(!step&&rest<=0)plan()
 let level=0,torque=0,press=0
 if(step){
  const p=step,u=min(1,(p.time+=dt)/p.span)
  const angle=p.dir+p.turn
  dir=p.dir+p.turn*smooth(u/(p.pivot?1:.47))
  // The center keeps its momentum through footfalls and brakes only at a stop.
  const travel=smooth(u),arc=sin(PI*u),beat=PI*(u*p.steps+.07*sin(PI*2*u))
  const forward=p.range*travel
  const across=p.curve*arc*arc+side*2.25*sin(beat)*arc
  x=clamp(p.x+forward*cos(angle)-across*sin(angle),27,W-27)
  y=clamp(p.y+forward*sin(angle)+across*cos(angle),27,H-27)
  torque=side*sin(beat+.45)*arc*p.weight
  press=arc*(.35+.65*cos(beat)**2)
  level=arc*(.46+.46*sin(beat+.8)**2)*(p.pivot?.58:1)
  settled=0
  if(u===1){
   step=null
   const near=hypot(tx-x,ty-y)<5
   rest=near?(manual?1.9:random(1.1,2.65)):(manual||p.pivot?0:random(.13,.38))
  }
 }else settled+=dt
 tuck+=(min(1,settled*2.5)-tuck)*(1-exp(-dt*7))
 activity+=(level-activity)*(1-exp(-dt*18))
 roll+=(torque-roll)*(1-exp(-dt*25))
 load+=(press-load)*(1-exp(-dt*23))
 impulse*=exp(-dt*6)
 if(audioLevel){
  audioLevel.gain.setTargetAtTime(document.hidden?0:(activity+.3*impulse)*.19,ac.currentTime,.026)
  src.playbackRate.value=.31+.19*activity
 }
}
function liftPaper(){
 target.fill(0)
 const a=cos(dir),b=sin(dir),cx=x,cy=y
 const breath=tuck*sin(clock*3.2+.25*sin(clock*1.4))
 const high=12.5+1.9*load-tuck*2.1+.75*breath+2*impulse
 // Fixed contact dimensions. Pressure shifts across the width, never down the length.
 for(let j=max(0,Math.floor(y-68));j<min(H,y+68);j++){
  for(let i=max(0,Math.floor(x-68));i<min(W,x+68);i++){
   const u=((i-x)*a+(j-y)*b)/48
   const v=(-(i-x)*b+(j-y)*a)/49
   let k=1-u*u-v*v*(1+.2*u)+.19*u*u*v*v
   if(k<=0)continue
   let weight=1+.15*u+.55*roll*v+.17*u*v
   const push=max(0,1-5*(u-.12)**2-6*(abs(v)-.49)**2)
   target[j*W+i]=high*k*k*weight+4.1*max(0,roll*Math.sign(v))*push*push
  }
 }
 function crease(ox,oy,ax,ay,strength){
  const l=hypot(ax-ox,ay-oy)||1,cs=(ax-ox)/l,sn=(ay-oy)/l
  const reach=min(104,l)
  for(let j=max(0,Math.floor(oy-110));j<min(H,oy+110);j++){
   for(let i=max(0,Math.floor(ox-110));i<min(W,ox+110);i++){
    const u=((i-ox)*cs+(j-oy)*sn)/reach
    if(u<0||u>1)continue
    const v=(-(i-ox)*sn+(j-oy)*cs)/(6+u*6)
    if(abs(v)>2.5)continue
    target[j*W+i]+=strength*16*u*u*(1-u)*(1-u)/(1+v*v*2.8)
   }
  }
 }
 crease(x-12*b,y+12*a,44,2,1.4+max(0,roll)*2.6)
 crease(x+12*b,y-12*a,W,H*.83,1.2+max(0,-roll)*2.9)
 crease(cx,cy,W*.06,H*.88,.8+activity*1.65)
}
function frame(now){
 let dt=lastTime?min(.05,(now-lastTime)/1000):.016;lastTime=now
 move(dt);liftPaper()
 let relax=1-exp(-dt*18),push=1-exp(-dt*33)
 for(let i=0;i<N;i++)z[i]+=(target[i]-z[i])*(target[i]>z[i]?push:relax)
 let data=img.data
 for(let j=0,i=0;j<H;j++)for(let k=0;k<W;k++,i++){
 let left=k?i-1:i,right=k<W-1?i+1:i,up=j?i-W:i,down=j<H-1?i+W:i
 let a=(z[right]-z[left]+base[right]-base[left])*.5,b=(z[down]-z[up]+base[down]-base[up])*.5
 let slope=(.52*a+.68*b+.63)/sqrt(1+a*a+b*b)-.63
 let occlusion=k>9&&j>12?max(0,z[i-W*12-9]-z[i]-1.5):0
 let light=shade[i]+min(23,93*slope)-occlusion*2.1
 data[4*i]=243+light;data[4*i+1]=239+light;data[4*i+2]=225+light*.94;data[4*i+3]=255
 }
 c.putImageData(img,0,0)
 if(!reduced.matches||step||hypot(tx-x,ty-y)>=5||settled<1.5)raf=requestAnimationFrame(frame);else raf=0
}
if(reduced.matches){tx=x;ty=y}
let raf=requestAnimationFrame(frame),pointer=null
function guide(e){
 let r=cv.getBoundingClientRect(),a=.047124,u=e.clientX-r.left-r.width/2,l=e.clientY-r.top-r.height/2
 let scale=W/(cv.offsetWidth||1)
 tx=clamp(W/2+(u*cos(a)-l*sin(a))*scale,31,W-31);ty=clamp(H/2+(l*cos(a)+u*sin(a))*scale,31,H-31)
 if(step&&hypot(tx-x,ty-y)>8){
  const desired=Math.atan2(ty-y,tx-x)
  if(cos(desired-dir)<.35&&step.time>.1)step=null
 }
 manual=true;rest=0;if(!raf)raf=requestAnimationFrame(frame)
}
window.onpointerdown=e=>{if(e.button||pointer!==null)return;pointer=e.pointerId;held=true;impulse=1;sound();guide(e)}
window.onpointermove=e=>{if(e.pointerId===pointer)guide(e)}
window.onpointerup=window.onpointercancel=e=>{if(e.pointerId===pointer){pointer=null;held=false;if(!step&&hypot(tx-x,ty-y)<5)rest=1.6}}
cv.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();sound();guide({clientX:innerWidth/2,clientY:innerHeight/2})}}
document.onvisibilitychange=()=>{if(audioLevel&&document.hidden)audioLevel.gain.setTargetAtTime(0,ac.currentTime,.02)}
