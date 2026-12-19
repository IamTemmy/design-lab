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
 type('SNAGGBOARD   ✳   SOUND SERIES',210,34,15,'mono',black,252)
 g.fillStyle=black;g.fillRect(23,48,374,1.4)
 type('Vinyl',162,130,101,'serifPoster',red,244)
 type('Night',198,213,102,'serifPoster',red,278)
 star(358,164,29,black);star(381,126,12,black)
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
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const back=surface(W*3,H*3)
function reverse(){
 g=back.getContext('2d');g.scale(3,3);g.fillStyle='#fff4d9';g.fillRect(0,0,W,H)
 for(let side of [0,1]){
 g.save();if(side){g.translate(W,0);g.scale(-1,1)}
 for(let [x,v,color] of [[7,6,red],[18,11,ink],[35,3,red]]){
 g.fillStyle=color;g.fillRect(x,0,v,H)}
 for(let y of [112,268,400,480,528])star(60,y,12,red)
 g.restore()}
 g=c
}
// Clip the original print into faces using each successive folded position.
const folds=[1,Math.SQRT2-1,.128]
function reflect([x,y],m){
 let q=(x-m*y)/(1+m*m)
 return [x-2*q,y+2*m*q]
}
let faces=[{points:[[0,0],[W/2,0],[W/2,H],[0,H]],bits:[]}]
for(let i=0;i<3;i++){
 const parts=[]
 for(let f of faces){
 const dist=pt=>{
  f.bits.forEach((yes,k)=>{if(yes)pt=reflect(pt,folds[k])})
  return pt[0]-folds[i]*pt[1]
 }
 for(let sign of [-1,1]){
 let pts=[]
 f.points.forEach((a,j)=>{
  let b=f.points[(j+1)%f.points.length],v=sign*dist(a),z=sign*dist(b)
  if(v>=0)pts.push(a)
  if(v*z<0)pts.push(a.map((n,k)=>n+(b[k]-n)*v/(v-z)))
 })
 if(pts.length>=3)parts.push({points:pts,bits:[...f.bits,sign===1]})
 }
 }
 faces=parts
}
function hinge([x,y,z],m,a){
 const k=Math.hypot(1,m),v=(x-m*y)/k,t=v*(Math.cos(a)-1)-z*Math.sin(a)
 return [x+t/k,y-m*t/k,z*Math.cos(a)+v*Math.sin(a)]
}
const ease=t=>.5-.5*Math.cos(PI*clamp(t))
let w,h,d,s,time=0,raf=0,run=null,drag=null,last=0
const foldEnd=2.38,end=3.94
function draw(){
 c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h)
 let t=time,bank=ease((t-1.5)/.93),launch=clamp((t-2.52)/1.25),glide=launch*launch
 let zoom=(1-.31*ease(t/2.43))*(1-.56*glide)
 let X=w/2+s*(-52*bank-35*Math.sin(launch*PI))+(w*.63+s*195)*glide
 let Y=h*.465+s*(35*bank-37*Math.sin(bank*PI)+33*Math.sin(2*PI*launch))-(h*.47+s*100)*glide
 let tilt=-.046+1.01*bank+.24*Math.sin(launch*PI*2)-.19*launch
 let roll=bank*(.98+.16*Math.sin(launch*2*PI)),pitch=-bank*(.41+.08*Math.sin(launch*PI))
 let strips=[]
 if(launch<1){
 for(let side of [-1,1]){
 const a=ease((t-(side===1?.22:.03))/.57)*PI
 const b=ease((t-(side===1?.91:.74))/.65)*PI
 const spine=1.485*ease((t-1.39)/.67)
 const wing=-1.35*ease((t-1.66)/.71)
 for(let {points,bits} of faces){
 const transform=(x,y)=>{
 let q=[x,y,0]
 if(bits[0])q=hinge(q,1,a)
 if(bits[1])q=hinge(q,folds[1],b)
 if(bits[2])q=hinge(q,folds[2],wing)
 q=hinge(q,0,spine)
 let [i,j,k]=q;i*=side;j-=H*.5
 let xx=i*Math.cos(roll)-k*Math.sin(roll),zz=i*Math.sin(roll)+k*Math.cos(roll)
 return [xx,j*Math.cos(pitch)+zz*Math.sin(pitch),zz*Math.cos(pitch)-j*Math.sin(pitch)]
 }
 const o=transform(0,0),dx=transform(1,0).map((n,i)=>n-o[i]),dy=transform(0,1).map((n,i)=>n-o[i])
 let normal=side*(dx[0]*dy[1]-dx[1]*dy[0])
 let poly=points.map(([x,y])=>transform(x,y))
 let outline=new Path2D();for(let [x,y] of poly)outline.lineTo(x,y);outline.closePath()
 const priority=bits[1]&&b>0?3-(+bits[0]):+bits[0]
 let light=side*(dx[1]*dy[2]-dx[2]*dy[1])*(normal<0?-1:1)
 let shade=clamp((bits[2]?0:.15*bank)+.24*(1-Math.abs(normal))+.14*light+.06*Math.sin(b)*(!bits[1])+.06*Math.sin(a)*(!bits[0]),0,.48)
 strips.push({poly,outline,side,o,dx,dy,normal,shade,order:priority+side*.04+(bits[2]&&wing<-.1?5:0)})
 }
 }
 strips.sort((a,b)=>a.order-b.order)
 c.save();c.translate(X,Y);c.scale(s*zoom,s*zoom);c.rotate(tilt)
 // A unified silhouette keeps the shadow continuous across creases.
 let shadow=new Path2D()
 for(let f of strips){
 const pts=f.normal*f.side<0?[...f.poly].reverse():f.poly
 for(let j=0;j<pts.length;j++){
 let [x,y,z]=pts[j];let v=z*.095*ease(t/.3)
 shadow[j?'lineTo':'moveTo'](x+v,y+v*.65)
 }
 shadow.closePath()
 }
 c.save();c.translate(6+bank*31,10+bank*34)
 c.globalAlpha=(.42-.16*bank)*(1-launch);c.filter='blur('+Math.max(2,d*s*(8+bank*13))+'px)'
 c.fillStyle='#031334';c.fill(shadow);c.restore()
 if(t<=.03)c.drawImage(art,-W/2,-H/2,W,H)
 else for(let f of strips){
 const {dx,dy,o,side,outline,normal,shade}=f
 if(Math.abs(normal)<.0001)continue
 c.save()
 const clip=new Path2D(outline)
 for(let i=0;i<f.poly.length;i++){
 const [x,y]=f.poly[i],[a,b]=f.poly[(i+1)%f.poly.length]
 const length=Math.hypot(a-x,b-y)
 if(length<.01)continue
 let k=(normal*side<0?-1:1)*.78/length
 let vx=k*(b-y),vy=k*(x-a)
 clip.moveTo(x,y);clip.lineTo(x+vx,y+vy);clip.lineTo(a+vx,b+vy);clip.lineTo(a,b);clip.closePath()
 }
 c.clip(clip)
 c.save();c.transform(dx[0]*side,dx[1]*side,dy[0],dy[1],o[0],o[1])
 c.drawImage(normal<0?back:art,-W/2,0,W,H);c.restore()
 if(shade>.002){c.fillStyle='rgba(51,27,13,'+shade+')';c.fill(outline)}
 c.restore()
 }
 c.restore()
 }
 c.save();c.textAlign='center';c.fillStyle=cream
 const label=time>=end?'tap to fly again':drag&&time>.03?'release to launch':'swipe up or tap to fly'
 c.globalAlpha=time>=end?1:drag?1:1-ease(time/.24)
 c.font=Math.min(34,w*.066,h*.045)+'px pen'
 c.fillText(label,w/2,time>=end?h*.60:h*.465+s*H/2+Math.min(66,h*.085))
 if(time>=end){
 c.translate(w/2,h*.45);c.scale(Math.min(1,w/450),Math.min(1,w/450))
 path('M-61 -9L60 -48L19 46L-9 16L-28 34L-27 6Z',cream)
 path('M-27 6L60 -48L-9 16L-28 34Z','#ffc247')
 path('M-9 16L60 -48L-20 12Z','#b5702c')
 star(-68,-37,10,cream);star(57,23,7,cream)
 }
 c.restore()
}
function layout(){
 w=innerWidth;h=innerHeight;d=Math.min(devicePixelRatio,2)
 cv.width=w*d;cv.height=h*d;s=Math.min(w*.79/W,h*.707/H,1.14);draw()
}
const beats=[.12,.34,.58,.85,1.06,1.34,1.55,1.8,2.09,2.31,2.69,2.89]
function position(v){
 if(v>time&&performance.now()-last>58&&beats.some(k=>k>time&&k<=v)){
  rustle(0,v>2.54?.17:.29);last=performance.now()
 }
 time=v;draw()
}
function play(now){
 let x=run.from+Math.max(0,now-run.at)/1000
 if(run.back)x=Math.max(0,run.from-(now-run.at)/380)
 if(x>=end||run.back&&x===0){
  position(run.back?0:end);run=null;raf=0
  cv.setAttribute('aria-label',time?'Replay paper airplane':'Preview a paper airplane share')
 }else{position(x);raf=requestAnimationFrame(play)}
}
function launch(backward=false){
 if(run)return
 if(time>=end){time=0;cv.setAttribute("aria-label","Preview a paper airplane share");draw();if(!reduced.matches){run={at:performance.now()+450,from:0,back:false};raf=requestAnimationFrame(play)}return}
 if(reduced.matches){position(end);return}
 run={at:performance.now(),from:time,back:backward};raf=requestAnimationFrame(play)
}
cv.onpointerdown=e=>{
 if(run||drag||e.button!==0)return
 unlock();cv.setPointerCapture(e.pointerId)
 drag={y:e.clientY,id:e.pointerId,move:false}
}
cv.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId||time>=end||reduced.matches)return
 const dist=drag.y-e.clientY
 if(dist>6)drag.move=true
 if(drag.move)position(foldEnd*clamp(dist/Math.min(h*.34,w*.59)))
}
cv.onpointerup=e=>{
 if(!drag||drag.id!==e.pointerId)return
 const cancel=drag.move&&time<.23;drag=null;launch(cancel)
}
cv.onpointercancel=()=>{if(drag){drag=null;if(time<end)launch(true)}}
cv.onkeydown=e=>{if(['Enter',' '].includes(e.key)&&!e.repeat&&!drag){e.preventDefault();unlock();launch()}}
cv.onclick=e=>{if(!e.detail&&!drag&&!run){unlock();launch()}}
cv.style.cursor='pointer'
Promise.all(['mono','block','serifPoster','pen'].map(f=>document.fonts.load('30px '+f))).then(()=>{flyer();reverse();layout();window.onresize=layout})
