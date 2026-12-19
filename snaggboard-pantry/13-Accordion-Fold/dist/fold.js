const cv=document.querySelector('canvas'),c=cv.getContext('2d'),PI=Math.PI,clamp=(n,a=0,b=1)=>Math.max(a,Math.min(n,b))
const navy='#141f3a',red='#f04626',cream='#fff4d7',gold='#ffbe2b',W=456,C=194,H=123,gap=10
const events=[
 ['11 AM','THE YARD','Kickoff Jam','#ffb7a0'],
 ['1 PM','TIGER PLAZA','Food Truck Rally','#ffda64'],
 ['4 PM','REC CENTER','3 on 3 Hoops','#93dac2'],
 ['8 PM','BALLROOM A','Disco Night','#c6bafb']]
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let g,arts=[],w,h,d,s,p=0,drag,anim,frame,ac,noise,master,last=-100
function surface(w,h){let el=document.createElement('canvas');el.width=w;el.height=h;return el}
const grain=surface(240,240),gc=grain.getContext('2d'),px=gc.createImageData(240,240)
for(let i=0;i<px.data.length;i+=4){px.data.fill(Math.random()*255,i,i+3);px.data[i+3]=255}
gc.putImageData(px,0,0);document.body.style.setProperty('--grain','url('+grain.toDataURL()+')')
function path(str,fill,edge,size=3){
 let shape=new Path2D(str);if(fill){g.fillStyle=fill;g.fill(shape)}if(edge){g.strokeStyle=edge;g.lineWidth=size;g.stroke(shape)}
}
function box(x,y,a,b,k,r=0,line){g.beginPath();g.roundRect(x,y,a,b,r);g.fillStyle=k;g.fill();if(line){g.strokeStyle=line;g.lineWidth=3;g.stroke()}}
function dot(x,y,r,k){g.beginPath();g.arc(x,y,r,0,PI*2);g.fillStyle=k;g.fill()}
function type(t,x,y,size,font,col=navy,align='left',max=430){g.font=size+'px '+font;g.textAlign=align;g.fillStyle=col;g.fillText(t,x,y,max)}
function star(x,y,r,k){g.save();g.translate(x,y);g.scale(r,r);path('M0 -1.25 Q.1 -.1 1 0 Q.1 .1 0 1.25 Q-.1 .1 -1 0 Q-.1 -.1 0 -1.25',k);g.restore()}
function sun(){
 g.save();g.translate(366,94);g.rotate(.17)
 g.beginPath()
 for(let i=0;i<32;i++){let a=PI*i/16,r=i%2?48:69;g.lineTo(r*Math.cos(a),r*Math.sin(a))}
 g.closePath();g.fillStyle=gold;g.fill();dot(0,0,46,navy);dot(0,0,43,gold)
 path('M-46 -16H46L38 4Q24 19 10 3L5 -9H-5L-10 3Q-24 19 -38 4Z',navy)
 path('M-19 -11L-27 -2M-27 -11L-32 -6M30 -11L22 -2M22 -11L17 -6',null,cream,2)
 path('M-18 17Q0 36 20 14M16 12L23 16',null,navy,3.6);g.restore()
}
function icon(i){
 g.save();g.translate(394,61);g.rotate(i%2?.12:-.12)
 if(i===0){
 path('M-21 -19V-31H21V-19',null,navy,5);box(-38,-22,76,49,cream,5,navy)
 for(let x of [-22,22]){dot(x,7,13,navy);dot(x,7,8,'#4574c4');dot(x,7,4,cream)}
 box(-33,-16,66,7,navy);box(-6,0,12,16,red);star(38,-32,7,navy)
 }else if(i===1){
 box(-33,10,66,19,'#ee8633',10,navy)
 box(-37,0,74,15,'#813821',8,navy)
 path('M-33 -6L-37 1L-23 0L-8 9L1 1L24 3L38 -2L28 -10Z','#63b659',navy)
 path('M-35 -8C-30 -44 31 -44 35 -8Z','#ff9e38',navy)
 for(let x of [-19,-7,6,18])dot(x,-15-6*Math.cos(x/10),2,cream)
 }else if(i===2){
 dot(0,0,36,navy);dot(0,0,33,'#ff672c')
 path('M0 -34V34M-34 0H34M-19 -28Q10 0 -19 28M19 -28Q-10 0 19 28',null,navy,2.7)
 }else{
 dot(0,0,33,navy);dot(0,0,30,cream)
 g.save();g.beginPath();g.arc(0,0,30,0,2*PI);g.clip()
 for(let x=-30;x<30;x+=10)for(let y=-30;y<30;y+=10)box(x,y,9,9,['#8f87df',navy,cream,'#4b79bc'][Math.abs((x/10)*7+y/10*3+Math.round(Math.sin(x*y)*2))%4])
 g.restore();star(-24,-23,13,cream);star(33,16,9,cream);star(24,-31,6,navy)
 }
 g.restore()
}
function artwork(i){
 const el=surface(W*3,(i<0?C:H)*3);g=el.getContext('2d');g.scale(3,3);g.lineJoin=g.lineCap='round'
 if(i<0){
 box(0,0,W,C,cream)
 type('SNAGGBOARD    /    JSU',21,32,16,'mono')
 box(22,44,259,1.6,navy)
 type('Yard Fest',15,126,86,'serifPoster',red,'left',278)
 type('SAT, APR 17   ✳   POCKET GUIDE',23,168,15,'mono',navy,'left',268)
 sun();star(300,38,8,navy);star(417,159,8,red);star(314,146,5,red)
 }else{
 let [t,venue,name,col]=events[i];box(0,0,W,H,col)
 type(t,22,48,23,'block');type(' /  '+venue,95,46,16,'mono')
 type(name,20,101,39,'serifPoster',navy,'left',303)
 icon(i)
 }
 return el
}
function unlock(){
 try{
 if(!ac){ac=new AudioContext();master=ac.createGain();master.gain.value=.029;master.connect(ac.destination)
 noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const a=noise.getChannelData(0);let x=0,y=0
 for(let j=0;j<a.length;j++){x+=.45*(Math.random()*2-1-x);y+=.09*(x-y);a[j]=x-y}}
 if(ac.state!=='running')ac.resume().catch(()=>{})
 }catch{}
}
function rustle(crease){
 if(!ac||!noise||performance.now()-last<38)return
 last=performance.now()
 for(let j=0;j<(crease?3:1);j++){
 let n=ac.createBufferSource(),vol=ac.createGain(),t=ac.currentTime+j*.017
 n.buffer=noise;n.playbackRate.value=.48+Math.random()*.38;n.connect(vol).connect(master)
 vol.gain.setValueAtTime(0,t);vol.gain.linearRampToValueAtTime(crease?.42:.27,t+(crease?.005:.021));vol.gain.exponentialRampToValueAtTime(.0001,t+.116)
 n.start(t,Math.random()*.65,.16)
 }
}
// Two hinged halves per event. In projection the middle hinge recedes
// behind both edges and the two faces catch different amounts of light.
function pleat(i,y,v){
 const span=gap+(H-gap)*v,m=span/2,depth=Math.sqrt(1-(span/H)**2)
 const img=arts[i+1],inset=depth*(8+11*Math.min(1,v*4))
 for(let k=0;k<2;k++){
 const shadow=k? .12:.42
 const strips=v===0?0:Math.ceil(1+depth*32)
 for(let j=0;j<strips;j++){
 let t=j/strips,q=(j+.5)/strips,a=k?1-q:q,dx=inset*a
 let sy=y+(k+t)*m
 c.drawImage(img,0,(k+t)*H*1.5,W*3,H*1.5/strips,dx,sy,W-2*dx,m/strips+.64)
 }
 let grad=c.createLinearGradient(0,y+k*m,0,y+(k+1)*m)
 grad.addColorStop(0,'rgba(35,14,25,'+(depth*(k?.38:.055))+')')
 grad.addColorStop(1,'rgba(35,14,25,'+(depth*shadow)+')')
 const x1=k?inset:0,x2=k?0:inset
 c.beginPath();c.moveTo(x1,y+k*m);c.lineTo(W-x1,y+k*m);c.lineTo(W-x2,y+(k+1)*m);c.lineTo(x2,y+(k+1)*m);c.closePath();if(v<.18){c.save();c.globalAlpha=1-v/.18;c.fillStyle=events[i][3];c.fill();c.restore()}c.fillStyle=grad;c.fill()
 }
 box(inset,y+m,W-inset*2,1,'#3628312b');box(inset,y+m+1,W-inset*2,1,'#fffce84f')
 box(0,y,W,1.4,'#37282c54');box(0,y+1.3,W,1,'#fff8d870')
 return y+span
}
function paint(){
 c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h)
 let len=C+gap*4+p*(H-gap)
 c.save();c.translate(w/2,h/2-s*41);c.scale(s,s);c.rotate(-.035*(1-p/4));c.translate(-W/2,-len/2)
 c.save();c.shadowColor='#07133285';c.shadowOffsetX=d*s*6;c.shadowOffsetY=d*s*12;c.shadowBlur=d*s*19
 box(14,1,W-28,len,navy);c.restore()
 let y=C
 for(let i=0;i<4;i++)y=pleat(i,y,clamp(p-i))
 c.drawImage(arts[0],0,0,W,C)
 box(W/2-49,y-1,98,35,red,[0,0,14,14])
 const sign=p===4?-1:1
 c.save();c.translate(W/2,y+16);c.scale(1,sign)
 path('M-11 -4L0 4L11 -4',null,cream,3.5);c.restore();c.restore()
 c.save();c.translate(w/2,h/2+s*(len/2+39))
 type(p===4?'push up or tap to fold':p===0?'pull down or tap to open':'pull to unfold  ·  push to close',0,0,Math.min(w*.065,h*.037,33),'pen',cream,'center',w*.92)
 c.restore()
 cv.setAttribute('aria-valuenow',String(Math.round(p)));cv.setAttribute('aria-valuetext',events.slice(0,Math.round(p)).map(e=>e.join(' ')).join(', ')||'Closed')
}
function layout(){
 w=innerWidth;h=innerHeight;d=Math.min(devicePixelRatio,2.5);s=Math.min(w*.855/W,h/825,1.27)
 cv.width=w*d;cv.height=h*d;cancelAnimationFrame(frame);frame=0;paint()
}
function change(q){
 let v=clamp(q,0,4)
 if(Math.floor(p*6)!==Math.floor(v*6))rustle(Math.abs(v-Math.round(v))<.12)
 p=v;paint()
}
function settle(goal){
 cancelAnimationFrame(frame)
 goal=clamp(goal,0,4)
 const start=p,dist=Math.abs(goal-p),duration=dist*340+135
 if(reduced.matches||dist<.001){change(goal);return}
 const then=performance.now()
 function step(now){
 const q=clamp((now-then)/duration),x=dist*q
 const progress=dist<1?dist*q*q*(3-2*q):x-.068*Math.sin(PI*2*x)*(1-q**8)
 change(start+Math.sign(goal-start)*progress)
 if(q<1)frame=requestAnimationFrame(step)
 }
 frame=requestAnimationFrame(step)
}
cv.onpointerdown=e=>{
 if(drag||e.button!==0)return
 unlock();cancelAnimationFrame(frame);cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing'
 drag={id:e.pointerId,start:p,y:e.clientY,move:false}
}
cv.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return
 let dy=e.clientY-drag.y
 if(Math.abs(dy)>5)drag.move=true
 if(drag.move)change(drag.start+dy/(s*(H-gap)*.5))
}
cv.onpointerup=e=>{
 if(!drag||drag.id!==e.pointerId)return
 let goal=drag.move?Math.round(p):p>3.96?0:4;drag=null;cv.style.cursor='grab';settle(goal)
}
cv.onpointercancel=()=>{drag=null;cv.style.cursor='grab';settle(Math.round(p))}
cv.onkeydown=e=>{
 let keys={ArrowDown:Math.round(p)+1,ArrowUp:Math.round(p)-1,Home:0,End:4,Enter:p>3.96?0:4,' ':p>3.96?0:4}
 if(Object.hasOwn(keys,e.key)){e.preventDefault();unlock();settle(keys[e.key])}
}
cv.onclick=e=>{if(!e.detail&&!drag){unlock();settle(p>3.96?0:4)}}
Promise.all(['pen','serifPoster','block','mono'].map(f=>document.fonts.load('30px '+f))).then(()=>{
 arts=[-1,0,1,2,3].map(artwork);g=c;layout();window.onresize=layout
})
