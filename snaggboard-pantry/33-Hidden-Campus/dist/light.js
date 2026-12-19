const $=id=>document.getElementById(id),scene=$('scene'),view=$('view'),fx=$('fx'),c=fx.getContext('2d'),img=document.querySelector('img')
const spots=[
 [.128,.57,'Jazz on the lawn','Bandstand · 7 pm',392],
 [.512,.43,'Midnight study hall','Clock tower · 10 pm',493.88],
 [.887,.60,'Coffee & poetry','Campus café · 8 pm',587.33]
].map(([x,y,title,detail,hz],i)=>{
 let b=document.createElement('button');b.textContent='✦';b.setAttribute('aria-label','Explore location '+(i+1));$('stars').append(b)
 b.onclick=()=>{unlock();aim(x,y)}
 return {x,y,title,detail,hz,b,found:false,start:0}
})
let W,H,w,h,R,x=.5,y=.67,tx=x,ty=y,active=false,sound=true,audio,master,last=0,focus=null,since=0,caption='',entered=0
const clamp=(a,b,d)=>Math.max(b,Math.min(d,a)),reduce=matchMedia('(prefers-reduced-motion: reduce)')
function size(){
 W=view.clientWidth;H=view.clientHeight;let d=Math.min(2,devicePixelRatio)
 fx.width=W*d;fx.height=H*d;c.setTransform(d,0,0,d,0,0)
 const ar=img.naturalWidth/img.naturalHeight||1.5
 h=Math.max(W/ar,H*(W/H<.8?.81:1));w=h*ar;R=Math.min(W*.38,H*.235)
 Object.assign(scene.style,{width:w+'px',height:h+'px'});scene.style.setProperty('--r',R+'px')
}
function unlock(){
 if(!sound||!window.AudioContext)return
 if(!audio){audio=new AudioContext();master=audio.createGain();master.gain.value=.025;master.connect(audio.destination)}
 audio.resume()
}
function chime(s){
 if(!audio||!sound)return
 for(let [lag,pitch,v] of [[0,1,.58],[.12,1.5,.26],[.18,2,.075]]){
 const t=audio.currentTime+lag,o=audio.createOscillator(),g=audio.createGain()
 o.frequency.value=s.hz*pitch;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.034);g.gain.exponentialRampToValueAtTime(.0001,t+.87)
 o.connect(g).connect(master);o.start(t);o.stop(t+.9)
 }
}
$('sound').onclick=()=>{sound=!sound;$('sound').setAttribute('aria-pressed',sound);unlock();if(master)master.gain.setTargetAtTime(sound?.025:0,audio.currentTime,.015)}
function aim(a,b){tx=clamp(a,0,1);ty=clamp(b,0,1);active=true}
function track(e){
 if(!e.isPrimary)return
 const u=e.clientX/W,v=e.clientY/H
 const offset=e.pointerType==='touch'?R*.38:0
 const span=h-Math.max(h-H,0)*.7
 aim(u,.5+((v-.5)*H-offset)/span)
}
view.onpointerdown=e=>{unlock();view.setPointerCapture(e.pointerId);track(e)}
view.onpointermove=e=>{if(e.pointerType==='mouse'||e.buttons)track(e)}
view.onkeydown=e=>{
 let m={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key]
 if(m){e.preventDefault();unlock();aim(tx+m[0]*.04,ty+m[1]*.04)}
}
$('again').onclick=()=>{
 active=false;focus=null;tx=.5;ty=.67
 spots.forEach((s,i)=>{s.found=false;s.b.className='';s.b.setAttribute('aria-label','Explore location '+(i+1))})
}
function star(X,Y,r,a){
 c.save();c.translate(X,Y);c.globalAlpha=a
 const grad=c.createRadialGradient(0,0,0,0,0,r*3.5);grad.addColorStop(0,'#ffbd39b0');grad.addColorStop(1,'#ffad3400')
 c.fillStyle=grad;c.fillRect(-4*r,-4*r,8*r,8*r)
 c.beginPath();c.moveTo(0,-r);for(let i=0;i<4;i++){c.quadraticCurveTo(0,0,r,0);c.rotate(Math.PI/2)}
 c.fillStyle='#fff3b6';c.fill();c.restore()
}
function pad(){return Math.min(W*.27,Math.max(0,w-W)*.19)}
function frame(t){
 const dt=Math.min(t-last,55);last=t
 let k=reduce.matches?1:1-Math.exp(-dt/68)
 x+=(tx-x)*k;y+=(ty-y)*k
 const left=(W-w)*x+pad()*(1-2*x),top=(H-h)/2+Math.max(h-H,0)*(.5-y)*.7
 scene.style.transform='translate3d('+left+'px,'+top+'px,0)'
 scene.style.setProperty('--x',x*w+'px');scene.style.setProperty('--y',y*h+'px')
 c.clearRect(0,0,W,H)
 const now=reduce.matches?0:t*.001
 const near=active&&spots.find(s=>Math.hypot((x-s.x)*w,(y-s.y)*h)<R*.53)
 if(near!==focus){focus=near;since=t}
 if(near&&!near.found&&t-since>110){
 near.found=true;near.start=t;near.b.className='found';near.b.setAttribute('aria-label',near.title);chime(near)
 }
 for(let [i,s] of spots.entries()){
 let X=left+s.x*w,Y=top+s.y*h,life=clamp((t-s.start)/1000,0,1),glint=.5+.5*Math.sin(now*2.7+i*4)
 if(X<-40||X>W+40)continue
 star(X,Y,(s.found?11:6)+glint*4,s.found?1:.48+.43*glint)
 if(s.found&&s===near){
 c.save();c.fillStyle='#ffdf92';c.shadowColor='#1d0e04';c.shadowBlur=5
 for(let j=0;j<3;j++){
 let a=(now*.53+j/3)%1
 c.globalAlpha=.94*Math.sin(Math.PI*a)
 c.font=(18+5*j)+'px Georgia'
 c.fillText([['♪','♫','♪'],['✧','✦','✧'],['❞','❝','❞']][i][j],X+Math.sin(a*4+j*2)*27-8,Y-12-a*R*.65)
 }
 c.restore()
 }
 if(s.found&&!reduce.matches&&life<1)for(let j=0;j<10;j++){
 let a=j*2.4,r=(1-(1-life)**3)*(30+j*4)
 star(X+Math.cos(a)*r,Y+Math.sin(a)*r-life*36,2+j%4,Math.sin(life*Math.PI))
 }
 }
 for(let i=0;i<50;i++){
 let X=(i*.618%1)*w+left+9*Math.sin(i+now),Y=(.43+.46*(i*.3817%1))*h+top+10*Math.cos(i*3+now*.8)
 let q=clamp(1-Math.hypot(X-(x*w+left),Y-(y*h+top))/R,0,1)
 if(q>0)star(X,Y,2.2+Math.sin(i),q*(.58+.4*Math.sin(i*5+now*3)))
 }
 let n=spots.filter(s=>s.found).length
 let text=near?.found?'<b>'+near.detail+'</b>'+near.title:n===3?'All three found · Tap a star to revisit':!n?'Move the light to find three hidden events':n+' of 3 found · Follow the gold sparks'
 if(text!==caption){caption=text;$('note').innerHTML=text}
 requestAnimationFrame(frame)
}
window.addEventListener('resize',size);img.onload=size;size();requestAnimationFrame(frame)
