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
  ac=new AudioContext();gain=ac.createGain();gain.gain.value=.031;gain.connect(ac.destination)
  noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const a=noise.getChannelData(0)
  let slow=0,fast=0
  for(let i=0;i<a.length;i++){fast+=.4*(Math.random()*2-1-fast);slow+=.055*(fast-slow);a[i]=fast-slow}
 }
 if(ac.state!=='running')ac.resume().catch(()=>{})
 }catch{}
}
const W=420,H=566,blue='#1644ad',red='#f64b26',green='#91bc43',paper='#fff4d9',gold='#ffbe32'
const original=surface(W*3,H*3),wet=surface(W*2,H*2),patch=surface(W*2,H*2),mask=surface(W,H)
const pc=patch.getContext('2d'),mc=mask.getContext('2d'),field=new Float32Array(W*H),alpha=mc.createImageData(W,H)
const fibre=new Float32Array(W*H),flow=new Float32Array(W*H)
function cloudNoise(scale){
 const n=Math.ceil(W/scale)+2,b=Float32Array.from({length:n*(Math.ceil(H/scale)+2)},()=>Math.random()-.5)
 return (x,y)=>{x/=scale;y/=scale;let i=Math.floor(x)+n*Math.floor(y),u=x%1,v=y%1
 return (b[i]*(1-u)+b[i+1]*u)*(1-v)+(b[i+n]*(1-u)+b[i+n+1]*u)*v}
}
function printArt(){
 g=original.getContext('2d');g.scale(3,3);g.lineCap=g.lineJoin='round';g.fillStyle=paper;g.fillRect(0,0,W,H)
 type('SNAGGBOARD    /    THE YARD    /    JSU',210,32,14,'mono',blue,366)
 path('M22 46H398M22 486H398',null,blue,1.7)
 type('Rain Check',206,134,88,'serifPoster',blue,374)
 type('A   R A I N Y   D A Y   P O P - U P',210,165,13,'mono',blue,330)
 for(let j=0;j<3;j++){
 g.beginPath();g.ellipse(209,447+j*4,154-j*30,18-j*4,0,0,2*PI);g.strokeStyle=blue;g.lineWidth=2;g.stroke()}
 for(let [x,y,r] of [[46,212,10],[102,198,7],[364,218,9],[381,272,7],[40,320,9],[88,349,6],[122,365,8],[318,337,7],[368,372,11],[50,404,6],[332,415,8],[324,196,6],[70,262,6]]){
 g.save();g.translate(x,y);g.scale(r,r);g.rotate(.37);path('M0 -1.5 Q-1.25 .7 0 .83Q1.25 .7 0 -1.5',blue);g.restore()}
 star(76,230,12,gold);star(346,286,14,gold);star(75,380,12,gold)
 // boots, coat, umbrella handle
 for(let s of [-1,1]){
 g.save();g.translate(197,0);g.scale(s,1)
 path('M12 401H39V428Q65 427 60 445H12Z',gold,ink,3)
 path('M11 445H60',null,ink,5);g.restore()}
 path('M172 347Q138 368 138 409 Q185 427 243 411L221 347Z',gold,ink,3)
 path('M195 376V416',null,ink,2);dot(203,388,2,ink);dot(203,402,2,ink)
 path('M161 379Q136 390 124 377L135 361L165 366',gold,ink,3)
 dot(126,365,10,green);path('M121 371L114 368M123 365L117 355M128 364L129 353',null,ink,3)
 path('M226 365Q252 394 268 374',null,ink,26);path('M226 365Q252 394 268 374',null,gold,20)
 path('M205 192L276 389Q283 410 262 407Q253 405 253 396',null,ink,6)
 dot(266,372,11,ink);dot(266,372,8,green)
 // frog
 path('M143 325C135 295 178 286 190 305C211 282 244 299 236 323Q262 356 217 368Q165 382 142 357Q126 344 143 325Z',green,ink,3)
 for(let x of [163,216]){dot(x,318,16,ink);dot(x,318,13,paper);dot(x+3,315,7,ink);dot(x+5,313,2,paper)}
 path('M168 343Q190 361 213 342',null,ink,3)
 dot(151,341,5,'#f59357');dot(229,341,5,'#f59357')
 g.save();g.translate(205,192);g.rotate(-.14)
 path('M0 -15V5',null,ink,6)
 path('M-150 86Q-119 4 0 0Q115 -2 150 86Q118 64 79 86Q40 66 0 86Q-40 66 -79 86Q-118 63 -150 86Z',red,ink,3)
 path('M-79 86Q-70 16 0 0Q68 15 79 86Q40 66 0 86Q-40 66 -79 86Z','#ff7540',ink,2.6)
 path('M0 0V86',null,ink,2.5);path('M-112 49Q-98 31 -72 24',null,paper,4)
 g.restore()
 type('SAT, APR 10     ✳     2–5 PM',210,527,25,'mono',blue,371)
 type('STUDENT CENTER   /   FREE ENTRY',210,551,14,'mono',blue)
 const fine=cloudNoise(3),broad=cloudNoise(16),mid=cloudNoise(7),curl=cloudNoise(11)
 for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++){
 fibre[i]=broad(x,y)*11+mid(x,y)*6+fine(x,y)*4+(Math.random()-.5)*3
 flow[i]=curl(x,y)*9+fine(y%W,x)*3
 }
 const wc=wet.getContext('2d'),soft=surface(W*2,H*2),sc=soft.getContext('2d')
 wc.drawImage(original,0,0,2*W,2*H);sc.filter='blur(6px)';sc.drawImage(wet,0,0)
 const src=wc.getImageData(0,0,W*2,H*2).data,blur=sc.getImageData(0,0,W*2,H*2).data,result=wc.createImageData(2*W,2*H)
 for(let y=0;y<H*2;y++)for(let x=0;x<W*2;x++){
 let i=(y>>1)*W+(x>>1),j=(y*W*2+x)*4
 let dx=Math.round(fibre[i]*.82),dy=Math.round(flow[i]*1.3+2+Math.random()*2)
 let k=4*(clamp(y-dy,0,2*H-1)*2*W+clamp(x-dx,0,2*W-1))
 let grit=(Math.random()-.5)*15
 for(let m=0;m<3;m++){
 const b=blur[k+m],v=src[k+m],a=src[j+m]
 result.data[j+m]=(.23*a+.40*v+.37*b-.65*Math.max(0,v-b))*[.74,.81,.94][m]+grit}
 result.data[j+3]=255}
 wc.putImageData(result,0,0);g=c
}
let previousFrame=-100,drops=[],w,h,d,s,raf=0,lastTone=-500,points=new Map()
const angle=-.044
function sound(){
 let now=performance.now()
 if(!ac||!gain||now-lastTone<115)return
 lastTone=now
 const t=ac.currentTime,osc=ac.createOscillator(),vol=ac.createGain(),freq=410+Math.random()*170
 osc.frequency.setValueAtTime(freq,t);osc.frequency.exponentialRampToValueAtTime(freq*2.1,t+.06)
 vol.gain.setValueAtTime(.0001,t);vol.gain.linearRampToValueAtTime(.17,t+.004);vol.gain.exponentialRampToValueAtTime(.0001,t+.095)
 osc.connect(vol).connect(gain);osc.start(t);osc.stop(t+.11)
 const n=ac.createBufferSource(),a=ac.createGain();n.buffer=noise;a.gain.setValueAtTime(.25,t);a.gain.exponentialRampToValueAtTime(.0001,t+.045);n.connect(a).connect(gain);n.start(t,.2,.06)
}
function bead(x,y,r){
 if(r<.45)return
 c.save();c.translate(x,y);c.scale(r,r*.94)
 c.beginPath();c.arc(0,0,1,0,2*PI);c.shadowBlur=d*s*r*.47;c.shadowOffsetY=d*s*r*.24;c.shadowOffsetX=d*s*r*.13;c.shadowColor='#08193283';c.fillStyle='#23354893';c.fill();c.shadowColor='transparent'
 c.clip()
 c.drawImage(original,-x*1.21,-y*1.21,W*1.21,H*1.21)
 let z=c.createRadialGradient(.22,.31,.03,.04,.04,1.06)
 for(let [f,col] of [[0,'#ffffff39'],[.46,'#d4f7ff45'],[.77,'#6a92af55'],[.95,'#0b264580'],[1,'#ffffffad']])z.addColorStop(f,col)
 dot(0,0,1.04,z)
 c.beginPath();c.ellipse(-.37,-.52,.29,.135,-.57,0,PI*2);c.fillStyle='#ffffffee';c.fill()
 dot(-.68,-.2,.074,'#fff');path('M.17 .8Q.61 .72 .74 .38',null,'#ffffffe1',.09);c.restore()
}
function paint(now){
 if(raf&&now-previousFrame<30){raf=requestAnimationFrame(paint);return}
 previousFrame=now;raf=0;c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h)
 c.save();c.translate(w/2,h*.466);c.rotate(angle);c.scale(s,s);c.translate(-W/2,-H/2)
 c.shadowColor='#0611377a';c.shadowBlur=21*s*d;c.shadowOffsetY=13*s*d;c.shadowOffsetX=5*s*d
 c.drawImage(original,0,0,W,H);c.shadowColor='transparent'
 drops=drops.filter(a=>now-a.t<5850)
 if(drops.length){
 field.fill(0)
 let beads=[]
 for(let a of drops){
 let t=Math.max(0,(now-a.t)/1000),r=a.r
 let grow=1-Math.exp(-1.85*t),radius=r*(.09+.82*grow+.09*clamp(t/4))
 let dry=clamp((5.85-t)/2.8),f=dry*dry*(3-2*dry)
 let size=Math.ceil(radius*1.34+13)
 for(let y=Math.max(0,a.y-size);y<=Math.min(H-1,a.y+size);y++){
 let v=(y-a.y-2*grow)*1.09
 for(let x=Math.max(0,a.x-size),i=y*W+x;x<=Math.min(W-1,a.x+size);x++,i++){
 let q=x-a.x,edge=radius-Math.sqrt(q*q+v*v)-fibre[i]*grow
 if(edge>-5){
 let moist=clamp(.55+edge*.116)*f
 if(moist>field[i])field[i]=moist
 }
 }}
 let beadSize=r*.22*(1-Math.pow(clamp(t/1.22),1.55))*(1-.26*Math.exp(-18*t)*Math.cos(36*t))
 if(beadSize>.55)beads.push([a.x,a.y,beadSize])
 }
 for(let i=0;i<field.length;i++){
 let m=field[i];alpha.data[i*4+3]=m*(198+55*(1-m)*3)}
 mc.putImageData(alpha,0,0)
 pc.globalCompositeOperation='copy';pc.drawImage(wet,0,0);pc.globalCompositeOperation='destination-in';pc.drawImage(mask,0,0,W*2,H*2)
 c.drawImage(patch,0,0,W,H)
 c.save();c.beginPath();c.rect(0,0,W,H);c.clip()
 for(let b of beads)bead(...b)
 c.restore()
 raf=requestAnimationFrame(paint)
 }
 c.restore();c.font=Math.min(34,w*.065,h*.046)+'px pen';c.fillStyle=cream;c.textAlign='center'
 c.fillText('tap or drag to add water',w/2,h*.466+H*s/2+Math.min(69,h*.087))
}
function layout(){
 w=innerWidth;h=innerHeight;d=Math.min(devicePixelRatio,2.5);s=Math.min(w*.815/W,h*.71/H,1.14)
 cv.width=w*d;cv.height=h*d;cancelAnimationFrame(raf);raf=0;paint(performance.now())
}
function add(x,y,r){
 if(x<0||y<0||x>W||y>H)return
 drops.push({x:Math.round(x),y:Math.round(y),r,t:performance.now()})
 if(drops.length>72)drops.shift()
 if(!raf)raf=requestAnimationFrame(paint)
}
function pos(e){
 let x=(e.clientX-w/2)/s,y=(e.clientY-h*.466)/s
 return [W/2+x*Math.cos(angle)+y*Math.sin(angle),H/2+y*Math.cos(angle)-x*Math.sin(angle)]
}
function splash(x,y){
 if(x<0||y<0||x>W||y>H)return
 sound();add(x,y,68+Math.random()*15)
 for(let k=0;k<3;k++){let a=Math.random()*PI*2,r=23+Math.random()*21;add(x+Math.cos(a)*r,y+Math.sin(a)*r,8+Math.random()*10)}
}
cv.onpointerdown=e=>{
 if(e.button!==0)return
 unlock();cv.setPointerCapture(e.pointerId);const q=pos(e);points.set(e.pointerId,q);splash(...q)
}
cv.onpointermove=e=>{
 const [x,y]=pos(e),prev=points.get(e.pointerId)
 if(!prev){cv.style.cursor=x>0&&x<W&&y>0&&y<H?'crosshair':'default';return}
 const [a,b]=prev,n=Math.min(18,Math.floor(Math.hypot(x-a,y-b)/16))
 if(!n)return
 for(let i=1;i<=n;i++)add(a+(x-a)*i/n,b+(y-b)*i/n,30+Math.random()*18)
 if(x>=0&&x<=W&&y>=0&&y<=H)sound()
 points.set(e.pointerId,[x,y])
}
cv.onlostpointercapture=cv.onpointerup=cv.onpointercancel=e=>points.delete(e.pointerId)
cv.onkeydown=e=>{if(['Enter',' '].includes(e.key)&&!e.repeat){e.preventDefault();unlock();splash(65+Math.random()*290,65+Math.random()*430)}}
cv.onclick=e=>{if(!e.detail){unlock();splash(W/2,H/2)}}
Promise.all(['mono','serifPoster','pen'].map(f=>document.fonts.load('30px '+f))).then(()=>{printArt();layout();window.onresize=layout})
