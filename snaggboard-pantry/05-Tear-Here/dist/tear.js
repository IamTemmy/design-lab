const canvas=document.querySelector('canvas'),c=canvas.getContext('2d')
const pi=Math.PI,cream='#fff3d6',navy='#121d3b',red='#ff5939',sun='#ffba31',clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n))
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const L=165,H=365,B=92,N=29,step=310/N
let seed=721
function random(){seed=(seed*16807)%2147483647;return seed/2147483647}
function surface(w,h){const el=document.createElement('canvas');el.width=w;el.height=h;return el}
const grain=surface(300,300),gc=grain.getContext('2d'),pixels=gc.createImageData(300,300)
for(let i=0;i<pixels.data.length;i+=4){pixels.data.fill(random()*255,i,i+3);pixels.data[i+3]=255}
gc.putImageData(pixels,0,0);document.body.style.setProperty('--grain','url('+grain.toDataURL()+')')
const base=surface(990,1095),strip=surface(990,276)
let g
function text(t,x,y,size,font,color=navy,align='center',max=320){
 g.fillStyle=color;g.font=size+'px '+font;g.textAlign=align;g.fillText(t,x,y,max)
}
function rect(x,y,w,h,color=navy){g.fillStyle=color;g.fillRect(x,y,w,h)}
function disk(x,y,r,color){g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,2*pi);g.fill()}
function spark(x,y,r,color){g.save();g.translate(x,y);g.scale(r,r);g.fillStyle=color;g.fill(new Path2D('M0 -1.25 Q.09 -.12 1 0 Q.12 .12 0 1.25 Q-.12 .12 -1 0 Q-.1 -.12 0 -1.25'));g.restore()}
function texture(alpha){
 g.save();g.globalAlpha=alpha;g.scale(.32,.32);g.fillStyle=g.createPattern(grain,'repeat');g.fillRect(-600,-1200,1200,1600);g.restore()
}
function art(){
 g=base.getContext('2d');g.setTransform(3,0,0,3,495,1095)
 rect(-165,-365,330,365,cream)
 text('SNAGGBOARD',-145,-334,15,'round',navy,'left')
 text('N°  00247',145,-334,13,'mono',navy,'right')
 rect(-145,-324,290,1.7)
 text('THE SECRET SET',0,-258,60,'block',navy,'center',293)
 text('J A C K S O N   S T A T E   /   L I V E',0,-237,11,'mono',navy,'center',282)
 g.save();g.translate(0,-159)
 for(let i=0;i<4;i++)rect(-166,-24+i*13,166,12,[red,'#ff8825',sun,'#73b6bb'][i])
 disk(0,0,66,navy)
 for(let i=26;i<65;i+=2.75){g.beginPath();g.arc(0,0,i,0,2*pi);g.strokeStyle='#fff6d833';g.lineWidth=.56;g.stroke()}
 for(let angle of [-1.1,2.04]){
  g.beginPath();g.moveTo(0,0);g.arc(0,0,64,angle-.28,angle+.15);g.fillStyle='#fff8e222';g.fill()
 }
 disk(0,0,24,red);disk(0,0,20,sun);disk(0,0,4,cream);disk(0,0,2.6,navy)
 text('SIDE A',0,13,6,'mono')
 spark(105,-14,21,red);spark(132,13,8.5,navy);spark(79,28,9,sun);spark(-108,-46,10,navy);spark(-84,41,7,red)
 g.restore()
 rect(-145,-82,290,1.5);rect(-2,-75,1,33)
 text('FRI, JAN 22',-144,-48,24,'block',navy,'left')
 text('8:00 PM',143,-48,24,'block',navy,'right')
 text('STUDENT CENTER  /  BALLROOM A',0,-17,15,'mono',navy,'center',287)
 texture(.077)
 g=strip.getContext('2d');g.setTransform(3,0,0,3,495,0)
 rect(-165,0,330,B,red)
 text('ADMIT ONE',-144,54,36,'block',navy,'left',141)
 let x=16
 while(x<143){let a=.8+random()**2*3.4;rect(x,21,a,35);x+=a+1+random()*1.9}
 text('GENERAL ENTRY',-143,73,11,'mono',navy,'left')
 text('S B   •   0 0 2 4 7',145,73,10,'mono',navy,'right')
 texture(.093)
}
const cuts=Array.from({length:N},(_,i)=>({x:-155+step*i,thread:Array.from({length:9},()=>random()*3.6-1.8)}))
let spin=0,torn=0,side=-1,open=false,drag=null,auto=null,anim=null,raf=0
let W,D,X,Y,S,theta=0,tx=0,ty=0
const tilt=-.065
function resize(){
 W=innerWidth;D=innerHeight
 const d=Math.min(2.5,devicePixelRatio,Math.sqrt(5000000/(W*D)))
 canvas.width=Math.round(W*d);canvas.height=Math.round(D*d)
 c.setTransform(d,0,0,d,0,0)
 S=Math.min(W/440,D/655,1.32);X=W/2;Y=D/2+S*102
 draw()
}
function shadow(blur,dy,a){
 const scale=c.getTransform().a
 c.shadowBlur=blur*scale;c.shadowOffsetY=dy*scale;c.shadowOffsetX=dy*.27*scale;c.shadowColor='rgba(4,15,50,'+a+')'
}
function part(bottom){
 const sign=bottom?1:-1,ht=bottom?B:H,path=new Path2D()
 path.moveTo(-L,sign*10);path.lineTo(-L,sign*(ht-4));path.quadraticCurveTo(-L,sign*ht,-L+4,sign*ht)
 path.lineTo(L-4,sign*ht);path.quadraticCurveTo(L,sign*ht,L,sign*(ht-4));path.lineTo(L,10*sign)
 path.quadraticCurveTo(155,9*sign,155,0)
 for(let i=N-1;i>=0;i--){
  const {x,thread}=cuts[i],broken=(side<0?i:N-1-i)<torn
  path.lineTo(x+step,0)
  if(broken){
   for(let j=8;j>=0;j--)path.lineTo(x+step*(.21+.58*j/8),thread[j]-.4*sign)
  }
  path.lineTo(x,0)
 }
 path.quadraticCurveTo(-156,sign*9,-L,10*sign);path.closePath()
 c.save()
 shadow(bottom?6+Math.abs(theta)*26:13,bottom?4+Math.abs(theta)*10:8,.33)
 c.fillStyle=bottom?red:cream;c.fill(path);shadow(0,0,0)
 c.clip(path)
 c.drawImage(bottom?strip:base,-L,bottom?0:-H,330,ht)
 if(bottom&&Math.abs(theta)>.001){
  let pivot=side*(-155+step*(N-torn))
  let tint=c.createLinearGradient(pivot,0,pivot+side*200,0)
  tint.addColorStop(0,'#3e1c0012');tint.addColorStop(.42,'#ffe7ba44');tint.addColorStop(1,'#ffedb700')
  c.fillStyle=tint;c.fillRect(-L,0,330,B)
 }
 c.lineCap='round';c.strokeStyle='#392720bb';c.lineWidth=1.8
 for(let i=0;i<N;i++){
  const {x}=cuts[i]
  if((side<0?i:N-i-1)<torn)continue
  c.beginPath();c.moveTo(x+.5,0);c.lineTo(x+step*.47,0);c.stroke()
 }
 c.restore()
}
function draw(){
 c.clearRect(0,0,W,D)
 c.save();c.translate(X,Y);c.scale(S,S);c.rotate(tilt);part(false)
 if(torn<N&&Math.abs(theta)>.0001){
  // The unbroken part stays registered along the seam. The torn portion flexes at the last bridge.
  const pivot=side*(155-step*torn)
  c.save();c.beginPath();c.rect(pivot,-35,-side*400,320);c.clip();part(true);c.restore()
  c.save();c.beginPath();c.rect(pivot-side*.45,-35,side*400,320);c.clip()
  c.translate(pivot,0);c.transform(Math.cos(theta),Math.sin(theta),0,1,0,0);c.translate(-pivot,0)
  part(true);c.restore()
 }else{
  c.save();c.translate(tx,ty);c.transform(Math.cos(theta),Math.sin(theta),-Math.sin(theta)*spin,Math.cos(theta*spin),0,0);part(true);c.restore()
 }
 if(!drag&&!anim&&!auto){
  c.strokeStyle=c.fillStyle=cream;c.lineWidth=2.15;c.lineCap=c.lineJoin='round';c.textAlign='center'
  c.font='30px pen'
  if(open){
   c.rotate(-tilt);c.fillText('↶  new ticket',0,195)
  }else{
   c.translate(0,153)
   c.stroke(new Path2D('M79 -3 Q117 -8 126 -48 M115 -39 L126 -49 L130 -36'))
   c.fillText(torn?'keep pulling':'pull down',-2,3)
  }
 }
 c.restore()
}
// Each broken paper bridge produces one tiny damped burst.
let ac,buf,bus
function unlock(){
 try{
  if(!ac){
   ac=new AudioContext();bus=ac.createGain();bus.gain.value=.082;bus.connect(ac.destination)
   buf=ac.createBuffer(1,Math.floor(ac.sampleRate*.4),ac.sampleRate)
   const a=buf.getChannelData(0);let lo=0,hi=0
   for(let i=0;i<a.length;i++){lo+=(2*Math.random()-1-lo)*.65;hi+=(lo-hi)*.13;a[i]=lo-hi}
  }
  if(ac.state!=='running')ac.resume().catch(()=>{})
 }catch{}
}
function snap(delay,last){
 if(!buf||ac.state!=='running')return
 let time=ac.currentTime+delay
 for(let i=0;i<2;i++){
  const src=ac.createBufferSource(),env=ac.createGain()
  src.buffer=buf;src.playbackRate.value=(i ? .35 : 1)*(last ? .73 : 1)*(.85+Math.random()*.42)
  src.connect(env).connect(bus)
  const t=time+i*.002,d=i ? .054 : .024
  env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime((i ? .38 : .66)*(.7+.3*Math.random()),t+.0015)
  env.gain.exponentialRampToValueAtTime(.0001,t+d)
  src.start(t,.16*Math.random());src.stop(t+d)
 }
}
function status(){
 canvas.setAttribute('aria-label',open?'Ticket separated. Tap for a new ticket.':torn?'Partially torn ticket. Pull again or press Enter to finish.':'The Secret Set. Sample ticket. Pull the red stub down or press Enter to tear.')
}
function queue(){if(!raf)raf=requestAnimationFrame(frame)}
function animate(kind,duration){
 anim={kind,duration:reduced.matches?1:duration,start:performance.now(),x:tx,y:ty,a:theta};queue()
}
function breakTo(n){
 let count=n-torn
 while(torn<n){
  torn++
  snap(.036*(n-torn)/count,torn===N)
 }
 status()
}
function pull(frac){
 const f=clamp(frac),n=Math.floor(f*N)
 breakTo(n)
 const pivot=side*(155-step*torn)
 const stretch=f<1?f*N-n:0
 theta=side*(.034+.155*Math.sin(pi*f)+.088*f+.01*stretch)
 tx=pivot*(1-Math.cos(theta));ty=-pivot*Math.sin(theta)
 if(!torn){theta*=stretch;ty*=stretch;tx*=stretch}
 if(torn===N){
  open=true;canvas.style.cursor='pointer';auto=null;drag=null;status();animate('drop',365)
 }
 draw()
}
function frame(now){
 raf=0
 if(auto){
  const t=clamp((now-auto.start)/auto.ms)
  pull(auto.from+(1-auto.from)*(t*t*(3-2*t)))
  if(auto)queue()
  return
 }
 if(!anim)return
 const a=anim,t=clamp((now-a.start)/a.duration),u=1-(1-t)**3
 if(a.kind==='drop'){
  spin=u
  ty=a.y+(50-a.y)*(t<.68?(t/.68)**2:1-.12*Math.sin((t-.68)/.32*pi))
  tx=a.x+(-side*14-a.x)*u;theta=a.a+(.156*side-a.a)*u
 }else if(a.kind==='settle'){
  theta=a.a+((torn?side*.075:0)-a.a)*u
  const pivot=side*(155-step*torn)
  tx=pivot*(1-Math.cos(theta));ty=-pivot*Math.sin(theta)
 }else{
  tx=a.x*(1-u);ty=a.y*(1-u);theta=a.a*(1-u)
 }
 if(t===1){
  if(a.kind==='reset'){open=false;torn=0;spin=0;status()}
  anim=null
 }else queue()
 draw()
}
function toggle(){
 unlock()
 if(auto||anim?.kind==='reset')return
 if(open){animate('reset',285);return}
 auto={start:performance.now(),from:torn/N,ms:reduced.matches?1:Math.max(140,745*(1-torn/N))}
 queue()
}
function local(e){
 const x=(e.clientX-X)/S,y=(e.clientY-Y)/S
 return [x*Math.cos(tilt)+y*Math.sin(tilt),y*Math.cos(tilt)-x*Math.sin(tilt)]
}
canvas.onpointerdown=e=>{
 if(e.button!==0||drag||auto||anim?.kind==='reset')return
 const [x,y]=local(e)
 if(open){if(y>-35&&y<241&&Math.abs(x)<205)toggle();return}
 if(y< -12||y>185||Math.abs(x)>184)return
 unlock();anim=null;canvas.setPointerCapture(e.pointerId)
 if(!torn)side=x<0?-1:1
 drag={x,y,id:e.pointerId,from:torn/N,moved:false}
 canvas.style.cursor='grabbing';draw()
}
canvas.onpointermove=e=>{
 const [x,y]=local(e)
 if(!drag){canvas.style.cursor=Math.abs(x)<181&&y> -12&&y<(open?235:182)?'pointer':'default';return}
 if(e.pointerId!==drag.id)return
 const dx=x-drag.x,dy=y-drag.y
 if(Math.hypot(dx,dy)>5)drag.moved=true
 if(!drag.moved)return
 let effort=dy+.24*Math.max(0,-dx*side)
 let span=Math.min(125,(D-Y)/S-drag.y-13)
 let f=drag.from+Math.max(0,effort-3)/Math.max(65,span)
 pull(Math.max(torn/N,f))
}
function release(e,cancel){
 if(!drag||e.pointerId!==drag.id)return
 const tap=!drag.moved;drag=null;canvas.style.cursor='pointer'
 if(tap&&!cancel)toggle();else animate('settle',235)
}
canvas.onpointerup=e=>release(e,false)
canvas.onlostpointercapture=canvas.onpointercancel=e=>release(e,true)
canvas.onkeydown=e=>{if(!drag&&!e.repeat&&(e.key==='Enter'||e.key===' ')){e.preventDefault();toggle()}}
window.onresize=resize
art();resize()
Promise.all(['round','mono','pen','block'].map(f=>document.fonts.load('30px '+f))).then(()=>{art();draw()})
