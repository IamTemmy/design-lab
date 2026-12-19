const $=id=>document.getElementById(id),stamp=$('stamp'),{sin,cos,PI,exp}=Math
let seed=85,r=()=> (seed=seed*16807%2147483647)/2147483647,g
function layer(w=800,h=800,d=1,c=document.createElement('canvas')){c.width=w*d;c.height=h*d;g=c.getContext('2d');g.scale(d,d);return c}
function fill(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function path(p,c,l,w=1){if(typeof p==='string')p=new Path2D(p);if(c){g.fillStyle=c;g.fill(p)}if(l){g.strokeStyle=l;g.lineWidth=w;g.stroke(p)}}
function oval(x,y,w,h,c,a=0){g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,a,0,PI*2);g.fill()}
function grain(v){
let {width:w,height:h}=g.canvas,m=g.getImageData(0,0,w,h),d=m.data
for(let i=0;i<d.length;i+=4){let b=(r()+r()-1)*v;for(let k=0;k<3;k++)d[i+k]+=b}
g.putImageData(m,0,0)}
function fibers(w,h,n){for(let i=0;i<n;i++){g.save();g.translate(r()*w,r()*h);g.rotate(r()*PI);fill(0,0,1+5*r(),.6,r()>.5?'#fff4dc3a':'#491c1422');g.restore()}}
let desk=layer(500,500);fill(0,0,500,500,'#e3a99f');fibers(500,500,4500);grain(23);document.body.style.backgroundImage='url('+desk.toDataURL()+')'
const ruby='#a22236',leaf='#456756',gold='#d29535',cream='#fff2d4'
layer(800,800,1.5,$('base'))
fill(0,0,800,800,cream);fibers(800,800,11000)
g.globalCompositeOperation='destination-out'
for(let i=0;i<21;i++)for(let k of [0,800]){oval(k,i*40,12,12,'black');oval(i*40,k,12,12,'black')}
g.globalCompositeOperation='source-over'
g.lineWidth=2;g.strokeStyle=ruby;g.strokeRect(36,36,728,728);g.lineWidth=1;g.strokeRect(44,44,712,712)
g.textAlign='center';g.fillStyle=ruby;g.font='bold 20px Georgia';g.fillText('S N A G G B O A R D',400,101)
g.font='italic 32px Georgia';g.fillText('With love',400,715)
for(let k of [-1,1]){
g.save();g.translate(400,400);g.scale(k,1)
path('M13 254 Q283 275 285 18 Q285 -153 136 -225',null,leaf,4)
path('M188 205 Q264 200 297 142M211 -172Q249 -194 286 -176M106 248Q160 245 193 283',null,leaf,3)
for(let x of [65,241])for(let y of [-244,245])oval(x,y,4,4,gold)
g.restore()}
grain(33)
const pieces=[]
function add(x,y,rot,len,kind,color,flip){
let b=layer(144,144,1.5);g.translate(72,72)
if(kind==='leaf'){
path('M-54 0Q-18 -52 54 0Q-12 52 -54 0',color)
path('M-54 0Q-18 -52 54 0Q-4 -8 -54 0','#ffffff32')
path('M-54 0Q-13 -7 43 0',null,'#243f2c88',1.6)
}else if(kind==='flower'){
for(let i=0;i<9;i++){g.rotate(2*PI/9);oval(0,-31,13,26,color);oval(0,-20,2,17,'#9f45333a')}
oval(0,0,19,19,'#ec9a28')
for(let i=0;i<30;i++){let t=r()*2*PI,d=r()*15;oval(cos(t)*d,sin(t)*d,2,2,'#87452988')}
}else if(kind==='star'){path('M0 -60Q4 -6 47 0Q5 6 0 60Q-6 6 -47 0Q-5 -6 0 -60',color)}
else{oval(0,0,43,43,color);oval(-14,-15,12,10,'#ffffff48')}
grain(36);pieces.push({b,x:x*flip,y,a:rot*PI/180,size:len/108,flip,d:Math.hypot(x,y)})}
for(let side of [-1,1]){
let pts=[[162,-207,-119,77],[200,-183,-61,83],[259,-175,9,76],[280,-97,-60,94],[302,-24,-57,76],[266,-44,-124,64],[307,39,-44,86],[264,59,-130,62],[298,107,-58,92],[268,175,-17,90],[210,206,-85,65],[163,241,2,88],[160,265,36,80],[84,247,-32,62],[58,266,32,55]]
pts.forEach(([x,y,t,s],i)=>add(x,y,t,s,'leaf',['#325848','#738b4d','#59784b'][i%3],side))
for(let [x,y,s] of [[234,-144,91],[250,127,87],[118,232,63]])add(x,y,0,s,'flower',y<0?'#f9a193':'#ef6b59',side)
for(let [x,y,s] of [[107,-231,56],[293,-278,45],[280,288,44],[52,-181,29]])add(x,y,0,s,'star',gold,side)
for(let [x,y] of [[286,-180],[302,-164],[301,144],[197,283]])add(x,y,0,20,'berry',ruby,side)
}
const pages=[]
for(let j=0;j<3;j++)for(let k of [-1,1]){
let el=document.createElement('span');el.className='page';let b=layer(232,456,2)
let p=new Path2D('M0 108C44 -14 188 -14 219 103C257 240 119 326 0 448Z')
let grad=g.createLinearGradient(0,0,232,0),colors=[['#6f1029','#af1432','#ce2642'],['#99162f','#e72a38','#f7544e'],['#b91e32','#fa4140','#ff6c50']][j]
grad.addColorStop(0,colors[0]);grad.addColorStop(.27,colors[1]);grad.addColorStop(1,colors[2]);path(p,grad)
g.clip(p);if(k===1)fill(0,0,232,456,'#5e001629')
fibers(232,456,2700);grain(37)
el.append(b);$('heart').append(el);pages.push({j,k,el})
}
const waves=layer(1360,1360,1,$('waves')),bloom=layer(800,800,1.25,$('bloom')),spark=layer(800,800,1.25,$('sparks'))
let ac,enabled=true,liked=false,held=false,timer,raf,started=0,base=0,target=0,current=0,last=-1000,voice,down=false
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),clamp=t=>Math.max(0,Math.min(1,t)),bell=x=>exp(-x*x)
function thump(){
if(!enabled||!window.AudioContext)return
ac??=new AudioContext();ac.resume()
if(voice)voice.gain.setTargetAtTime(0,ac.currentTime,.016)
let mix=voice=ac.createGain();mix.connect(ac.destination)
for(let k of [0,1]){
let t=ac.currentTime+.02+k*.236,v=ac.createGain(),o=ac.createOscillator(),tone=ac.createOscillator(),h=ac.createGain()
o.frequency.setValueAtTime(k?117:105,t);o.frequency.exponentialRampToValueAtTime(k?73:62,t+.14)
tone.frequency.setValueAtTime(k?234:210,t);tone.frequency.exponentialRampToValueAtTime(136,t+.1)
h.gain.value=.22;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(k?.017:.026,t+.035);v.gain.exponentialRampToValueAtTime(.00001,t+.235)
o.connect(v);tone.connect(h).connect(v);v.connect(mix);o.start(t);tone.start(t);o.stop(t+.25);tone.stop(t+.25)
let noise=ac.createBuffer(1,ac.sampleRate*.16,ac.sampleRate),buf=noise.getChannelData(0)
for(let i=0;i<buf.length;i++)buf[i]=(Math.random()*2-1)*sin(PI*i/buf.length)**2
let s=ac.createBufferSource(),f=ac.createBiquadFilter(),vol=ac.createGain();s.buffer=noise;f.type='bandpass';f.frequency.value=980;vol.gain.value=k?.008:.012;s.connect(f).connect(vol).connect(mix);s.start(t)
}}
function pulse(t){return t<0?0:(1-exp(-t*38))*(bell((t-.066)/.074)+.68*bell((t-.303)/.082)-.16*bell((t-.17)/.064)-.12*bell((t-.45)/.09))}
function draw(t){
let quiet=reduced.matches,p=quiet?0:pulse(t)
current=base+(target-base)*(1-(1-clamp(t*2.3))**3)
g=waves.getContext('2d');g.clearRect(0,0,1360,1360)
g.save();g.translate(680,680)
if(!quiet&&t<1.3)for(let lag of [0,.236]){
let u=(t-lag)*705
if(u<=0||u>565)continue
let strength=(lag?.55:1)*clamp(u/110)*clamp((560-u)/190)
g.save();g.rotate(.2);g.scale(1,.96)
let wash=g.createRadialGradient(0,0,Math.max(0,u-105),0,0,u+90)
wash.addColorStop(0,'#81361e00');wash.addColorStop(.31,'rgba(150,57,32,'+.17*strength+')');wash.addColorStop(.57,'rgba(255,255,255,'+.8*strength+')');wash.addColorStop(.75,'rgba(184,91,34,'+.08*strength+')');wash.addColorStop(1,'#fffbdf00')
let extent=u+92
fill(-extent,-extent,2*extent,2*extent,wash);g.restore()}
g.restore()
g=bloom.getContext('2d');g.clearRect(0,0,800,800)
g.save();g.translate(400,400)
for(let o of pieces){
let q=quiet?0:pulse(t-o.d/710),z=o.size*(1+q*.115)
g.save();g.translate(o.x*(1+.029*q),o.y*(1+.029*q)-4*q);g.scale(o.flip*z,z);g.rotate(o.a+q*.22)
g.shadowColor='#61251946';g.shadowBlur=3+q*5;g.shadowOffsetY=3+6*q;g.shadowOffsetX=1.5
g.drawImage(o.b,-72,-72,144,144);g.restore()}
g.restore()
for(let {el,j,k} of pages){
let q=quiet?0:pulse(t-j*.025),angle=[7,27,48][j]+j*6*current+q*[3,10,16][j]
let scale=(1-.045*j)*(1+.098*q+.025*current)
el.style.transform='translateZ('+(j*.8)+'px) scaleX('+k+') rotateY('+(-angle)+'deg) scale('+scale+')'}
$('heart').style.transform='translateY('+(-p*1.25)+'%)'
g=spark.getContext('2d');g.clearRect(0,0,800,800)
if(t>.06&&t<1.12&&!quiet){
for(let j=0;j<12;j++){let u=clamp((t-.06-j%3*.06)/.88),a=j*PI/6+.13,d=154+165*(1-(1-u)**2),s=(j%2?9:15)*sin(PI*u)
g.save();g.translate(400+d*cos(a),390+d*sin(a)-35*u);g.rotate(a+.4*u);g.scale(s,s)
path('M0 -1Q.12 -.12 .77 0Q.12 .12 0 1Q-.12 .12 -.77 0Q-.12 -.12 0 -1',j%3?gold:ruby);g.restore()}}
}
function frame(now){let t=Math.max(0,(now-started)/1000);draw(t);if(t<1.25)raf=requestAnimationFrame(frame)}
function beat(){
cancelAnimationFrame(raf);started=performance.now();last=started;base=current;target=liked?1:0
stamp.setAttribute('aria-pressed',liked);$('hint').textContent=liked?'Liked · Hold to pulse':'Tap to like'
thump();raf=requestAnimationFrame(frame)}
function press(){if(down)return;down=true;let previous=liked;liked=true;held=false;beat()
timer=setTimeout(()=>{held=true;beat();timer=setInterval(beat,960)},760);down={previous}}
function release(cancel=false){
if(!down)return
clearTimeout(timer);clearInterval(timer)
if(cancel||(!held&&down.previous)){
liked=down.previous&&cancel;target=liked?1:0;base=current
stamp.setAttribute('aria-pressed',liked);$('hint').textContent=liked?'Liked · Hold to pulse':'Tap to like'
}
down=false}
for(let el of [stamp,$('hint')]){
el.onpointerdown=e=>{if(e.button||!e.isPrimary)return;el.setPointerCapture(e.pointerId);press()}
el.onpointerup=e=>{if(e.isPrimary)release()};el.onpointercancel=()=>release(true)
el.onclick=e=>{if(!e.detail){press();release()}}
el.oncontextmenu=e=>e.preventDefault()
}
window.onblur=()=>release(true)
$('reset').onclick=beat
$('sound').onclick=()=>{$('sound').setAttribute('aria-pressed',enabled=!enabled);if(!enabled&&voice)voice.gain.setTargetAtTime(0,ac.currentTime,.01)}
draw(2)
