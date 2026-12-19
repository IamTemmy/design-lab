const cv=document.querySelector('canvas'),c=cv.getContext('2d'),PI=Math.PI,clamp=(n,a=0,b=1)=>Math.max(a,Math.min(n,b))
const navy='#141f3a',red='#f04626',cream='#fff4d7',gold='#ffbe2b'
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let g=c,w,h,d,s,ac,noise,master,last=-100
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
function unlock(){
 try{
 if(!ac){ac=new AudioContext();master=ac.createGain();master.gain.value=.025;master.connect(ac.destination)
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
const W=384,H=480,front=surface(W*3,H*3),copy=surface(W*3,H*3),ink=surface(W*3,H*3),blue='#173eaa',black='#162c4e',pink='#ffbdbb'
const undo=document.querySelector('#undo'),clearBtn=document.querySelector('#clear'),lift=document.querySelector('#lift'),hint=document.querySelector('p')
const stack=[{sample:true}]
let pos=0,pid=null,mode='',start=0,origin=0,anim=0,ready=false
function use(el){g=el.getContext('2d');g.setTransform(3,0,0,3,0,0);g.lineJoin=g.lineCap='round'}
function prints(el,dup){
 use(el)
 const paper=dup?pink:'#fff6dc',dark=dup?'#76364e':black
 box(0,0,W,H,paper)
 for(let x=13;x<W;x+=21)dot(x,11,3.6,dup?'#2448ac':'#cb877e')
 g.setLineDash([3,3]);path('M0 22H384',null,dark,.65);g.setLineDash([])
 type('SNAGGBOARD   /   CAMPUS PRESS',18,46,12,'mono',dark)
 type('Nº 0017',366,47,17,'mono','#cf392b','right')
 type('CARBON COPY',16,110,56,'block',dark,'left',265)
 // Two offset pages and a shooting star
 g.save();g.translate(324,82);g.rotate(.14)
 box(-21,-19,43,49,dark,3);box(-29,-25,43,48,paper,3,dark)
 star(-9,-2,13,dark);star(4,-14,4,dark);g.restore()
 box(18,124,348,3,dark)
 type('TO',18,154,13,'mono',dark)
 path('M44 158H366',null,dark,1)
 for(let i=0;i<6;i++)box(18,203+i*40,348,1,'#59748b77')
 box(18,423,348,2,dark)
 type(dup?'02  /  CARBON COPY':'01  /  ORIGINAL',18,453,14,'mono',dark)
 if(dup) type('KEEP THIS SHEET',364,453,12,'mono',dark,'right')
 else{
 type('LIFT',314,454,14,'mono',dark,'right')
 path('M320 449Q339 451 343 431M336 437L343 430L347 439',null,dark,1.7)
 }
}
function update(){
 use(ink);g.clearRect(0,0,W,H)
 for(const line of stack){
 if(line.sample){
 type('my favorite person',51,151,29,'pen',blue)
 g.save();g.translate(31,200);g.rotate(-.038)
 type('Meet me on the yard!',0,0,36,'pen',blue)
 path('M161 7Q224 1 265 6L207 11M289 -17C278 -34 266 -12 292 0C317 -23 296 -35 289 -17',null,blue,2.4)
 g.restore()
 }else if(!line.blank){
 let prev=line[0];dot(prev.x,prev.y,prev.r/2,blue)
 for(const pt of line){g.beginPath();g.moveTo(prev.x,prev.y);g.lineTo(pt.x,pt.y);g.strokeStyle=blue;g.lineWidth=pt.r;g.stroke();prev=pt}
 }else g.clearRect(0,0,W,H)
 }
 prints(front,false);g.drawImage(ink,0,0,W,H)
 prints(copy,true);g.save();g.globalAlpha=.22;g.drawImage(ink,1.6,1.4,W,H);g.globalAlpha=.66;g.drawImage(ink,.8,.7,W,H);g.restore()
 // Dry pigment leaves tiny gaps in the duplicate.
 let seed=187
 function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 g.fillStyle='#ffbdbbb0'
 for(let j=0;j<27000;j++)g.fillRect(rand()*384,129+rand()*289,.4+rand()*.95,.64)
 render()
}
function image(el){g.drawImage(el,0,0,W,H)}
function shade(y0,y1,colors){
 let grad=g.createLinearGradient(0,y0,0,y1)
 colors.forEach((col,i)=>grad.addColorStop(i/(colors.length-1),col))
 box(-600,y0,1200,y1-y0,grad)
}
function render(){
 use(cv);g.clearRect(0,0,440,552);g.save();g.translate(24,33);g.rotate(-.025)
 g.save();g.translate(5,6);g.rotate(.02);g.shadowColor='#05163888';g.shadowBlur=39;g.shadowOffsetY=25
 image(copy);g.restore()
 g.save();g.translate(2,3);box(0,0,W,H,'#302f57');g.restore()
 image(copy)
 // Reflect the free edge around the moving crease.
 const a=-.7854*Math.pow(1-pos,8)-.045*Math.sin(pos*PI)
 const fy=H-35-pos*(H-49)
 function crease(){g.translate(W,fy);g.rotate(a)}
 function world(){g.rotate(-a);g.translate(-W,-fy)}
 g.save();crease();g.beginPath();g.rect(-800,-800,1600,800);g.clip();world();g.beginPath();g.rect(0,0,W,H);g.clip();image(front)
 crease();shade(-36,0,['#96723800','#fffdf233','#fffef580']);g.restore()
 g.save();crease();g.shadowColor='#28174066';g.shadowBlur=12+45*Math.sin(pos*PI);g.shadowOffsetY=13;g.scale(1,-1);world()
 g.beginPath();g.rect(0,0,W,H);g.clip()
 g.save();crease();g.beginPath();g.rect(-800,0,1600,800);g.clip();world()
 box(0,0,W,H,'#fff3cf');g.shadowColor='transparent';g.globalAlpha=.085;image(front);g.globalAlpha=1
 crease();shade(0,55,['#997c514d','#fffdf6aa','#fff6dd00']);g.restore();g.restore()
 g.restore()
}
function controls(){
 const open=pos===1
 undo.disabled=!stack.length||open;clearBtn.disabled=!stack.length||open
 hint.textContent=open?'Your carbon copy':'Write or doodle, then lift the corner'
 lift.textContent=open?'Lower sheet ↓':'Lift sheet ↑'
 cv.style.cursor=open?'pointer':'crosshair'
}
function flip(to){
 if(anim||!ready)return
 unlock();rustle(true)
 const from=pos,t0=performance.now(),dur=reduced.matches?1:300+440*Math.abs(to-from)
 let mid=false
 function tick(t){
 let u=clamp((t-t0)/dur)
 pos=from+(to-from)*(.5-.5*Math.cos(u*PI))
 if(u>.43&&!mid){rustle(false);mid=true}
 if(u===1){pos=to;anim=0;controls();rustle(false)}
 else anim=requestAnimationFrame(tick)
 render()
 }
 anim=requestAnimationFrame(tick)
}
function point(e){
 let r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*440/r.width-24,y=(e.clientY-r.top)*552/r.height-33
 return {x:x*Math.cos(.025)-y*Math.sin(.025),y:y*Math.cos(.025)+x*Math.sin(.025),r:e.pointerType==='pen'?1+4*e.pressure:2.65}
}
cv.onpointerdown=e=>{
 if(!ready||anim||pid!==null||e.button!==0)return
 let p=point(e)
 if(p.x<0||p.x>W+6||p.y<0||p.y>H+10)return
 unlock();pid=e.pointerId;cv.setPointerCapture(pid)
 if(pos===1||p.y>421||p.y<25){mode='lift';start=p.y;origin=pos;return}
 mode='draw';stack.push([p]);use(front);dot(p.x,p.y,p.r/2,blue);render();controls()
}
cv.onpointermove=e=>{
 if(pid!==e.pointerId)return
 let p=point(e)
 if(mode==='lift'){
 let prev=pos;pos=clamp(origin+(start-p.y)/388)
 if(Math.abs(pos-prev)>.008)rustle(false)
 render()
 }else{
 let line=stack.at(-1)
 use(front)
 for(const evt of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e]){
 let pt=point(evt),prev=line.at(-1)
 pt.x=clamp(pt.x,1,W-1);pt.y=clamp(pt.y,23,421)
 g.beginPath();g.moveTo(prev.x,prev.y);g.lineTo(pt.x,pt.y);g.lineWidth=pt.r;g.strokeStyle=blue;g.stroke();line.push(pt)
 }
 render()
 }
}
cv.onlostpointercapture=cv.onpointerup=cv.onpointercancel=e=>{
 if(pid!==e.pointerId)return
 pid=null
 if(mode==='lift')flip(e.type==='pointercancel'?origin:Math.abs(pos-origin)<.045?1-origin:pos>.5?1:0)
 else update()
}
lift.onclick=()=>{if(pid===null)flip(1-pos)}
undo.onclick=()=>{if(!anim&&pid===null){stack.pop();update();controls()}}
clearBtn.onclick=()=>{if(!anim&&pid===null){stack.push({blank:true});update();controls();unlock();rustle(false)}}
Promise.all(['block','pen','mono'].map(f=>document.fonts.load('24px '+f))).then(()=>{ready=true;update();controls()})
