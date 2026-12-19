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
const W=396,H=492,N=18,B=W/N,art=surface(W*3,H*3)
const navy='#202339',gold='#ffda73',red='#d93622',rust='#983124',white='#fff6d8'
function box(x,y,w,h,k,r=0,edge,width=3){
 g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=k;g.fill()
 if(edge){g.strokeStyle=edge;g.lineWidth=width;g.stroke()}
}
function flyer(){
 g=art.getContext('2d');g.scale(3,3);g.lineCap=g.lineJoin='round'
 box(0,0,W,H,gold)
 type('SNAGGBOARD   ✳   MARKETPLACE',198,32,16,'mono',navy)
 path('M20 45H376M20 391H376',null,navy,2)
 type('Moving',184,128,99,'serifPoster',navy,332)
 type('Sale',146,213,108,'serifPoster',navy,246)
 star(344,150,14,red);star(364,129,6,red);star(36,248,11,navy)
 // floor lamp
 path('M323 241V366M299 369Q323 348 348 369Z',navy,navy,5)
 path('M297 202H349L368 253H278Z',white,navy,3)
 path('M309 203L301 252M335 203L344 252M323 203V252',null,'#df9f46',2)
 path('M350 254V277',null,navy,2);dot(350,278,4,navy)
 // tufted couch
 for(let x of [75,251])path('M'+x+' 351l3 23h9l6 -23Z',navy)
 box(63,256,212,92,'#f65a31',24,navy)
 path('M170 258V319',null,navy,2)
 for(let x of [96,135,203,242]){dot(x,284,4,rust);dot(x-1,283,2.5,navy)}
 box(51,317,236,42,red,10,navy)
 for(let x of [70,169])box(x,310,99,25,'#ff8551',9,navy)
 for(let x of [45,259])box(x,300,35,58,'#f85a30',13,navy)
 g.save();g.translate(115,288);g.rotate(-.2)
 box(-23,-20,46,42,white,6,navy);star(0,1,15,'#136860');g.restore()
 path('M30 375H363',null,navy,2)
 type('TWO-SEATER SOFA',143,432,31,'block',navy,248)
 type('$65',336,434,41,'block',red,80)
 type('PICKUP ONLY   /   JACKSON STATE',198,469,16,'mono',navy,350)
 g.save();g.translate(301,184);g.rotate(-.245)
 box(-64,-27,128,54,'#ffda73',5,red,4);box(-58,-21,116,42,gold,2,red,1)
 type('S O L D',0,14,32,'block',red,105)
 g.restore()
 const tex=g.getImageData(0,0,art.width,art.height),a=tex.data
 for(let i=0;i<a.length;i+=4){const v=(Math.random()-.5)*29+(Math.random()<.012?32:0);for(let k=0;k<3;k++)a[i+k]+=v}
 g.putImageData(tex,0,0);g=c
}
let w,h,d,s,p=0,drag=null,run=null,frame=0,voice,previous=0
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
function texture(v){
 if(!ac||!noise||!gain)return
 if(!voice){
 const source=ac.createBufferSource(),amp=ac.createGain(),filter=ac.createBiquadFilter()
 source.buffer=noise;source.loop=true;filter.type='lowpass';filter.frequency.value=2900
 amp.gain.value=0;source.connect(filter).connect(amp).connect(gain);source.start()
 voice={source,amp}
 }
 const now=ac.currentTime,a=voice.amp.gain
 a.cancelScheduledValues(now);a.setTargetAtTime(v*(.57+.28*Math.sin(p*PI*124)),now,.009);a.setTargetAtTime(0,now+.044,.024)
 voice.source.playbackRate.setTargetAtTime(.52+.08*Math.sin(92*p),now,.014)
}
function gradient(y,h,...colors){
 const grd=c.createLinearGradient(0,y,0,y+h);colors.forEach((col,i)=>grd.addColorStop(i/(colors.length-1),col));return grd
}
function shadow(blur,y,opacity){
 c.shadowColor='rgba(5,18,51,'+opacity+')';c.shadowBlur=d*s*blur;c.shadowOffsetY=d*s*y;c.shadowOffsetX=d*s*y*.25
}
const smooth=t=>clamp(t)**2*(3-2*clamp(t))
function cutter(feed){
 shadow(15,10,.5);box(-242,-20,484,64,'#807563',17);shadow(0,0,0)
 box(-242,-21,484,61,gradient(-21,61,'#fffde9','#efdfbd','#b7aa91'),16)
 box(-239,-20,478,51,gradient(-20,51,'#fffbed','#f6eed8','#e7dbc1'),14)
 box(-219,32,438,7,'#433f39',3)
 box(-214,34,428,4,'#131729',2)
 for(let j=0;j<=N;j++)box(-199+j*B,33,2.6,5,'#817c70',1)
 for(let j=0;j<7;j++){box(-217+j*7,-4,3.5,21,'#fffdf0',2);box(-217+j*7,-5,3.5,21,'#797769',2)}
 type('S N A G G B O A R D',0,11,14,'mono','#534f47')
 dot(209,5,14,'#fffce9');dot(209,4,14,'#8b8072');dot(209,5,11.7,'#933021');dot(209,3,11.5,'#ea4b2d')
 path('M204 1L209 6L214 1',null,white,2)
 dot(177,5,4.5,'#938a79');dot(177,5,3.2,feed>0&&feed<H?'#79ff9d':'#36403a')
}
function ribbons(feed,fall){
 const length=Math.max(0,feed-58)
 if(!length)return
 for(let i=0;i<N;i++){
 const a=i*5.938+i*i*.621,b=Math.sin(a+3),dir=(i-8.5)/8.5
 const q=clamp((fall-.13*(Math.sin(a)+1))/.74),z=q*q
 const x0=-W/2+(i+.5)*B
 const start=36+z*(h/s*1.5+330)*(1+.16*b)
 if(start>h/s+H)continue
 c.save();c.translate(x0+q*(dir*74+b*46),start);c.rotate(q*.45*b)
 let x=0,y=0,ww=B,step=9
 for(let j=0;j<length;j+=step){
 const dh=Math.min(step,length-j),v=j+dh,t=v/H
 const angle=(dir*.21+.085*b)*smooth(v/155)+.125*Math.sin(v/53+a+q*6)*smooth(v/100)+q*.4*Math.cos(a+v/80)
 const curl=(.5+.37*Math.cos(a+v/42+q*4))*smooth(v/91)
 const nx=x+dh*Math.sin(angle),ny=y+dh*Math.cos(angle)*Math.cos(curl)
 const width=B*(1-.15*smooth(v/42))*(1-.31*Math.sin(a+v/76+q*5)**2*smooth(v/160))
 const sourceY=H-length+j
 c.save();c.translate(x,y);c.transform((ww+width)/(2*B),0,(nx-x)/dh,(ny-y)/dh,0,0)
 c.drawImage(art,i*B*3,sourceY*3,B*3,dh*3,-B/2,0,B,dh+.65)
 box(-B/2,0,B,dh+.45,'rgba(68,30,12,'+(.03+.20*curl+.22*(1-smooth(v/36)))+')')
 box(-B/2,0,1,dh+.5,'#fff9be88');c.restore()
 x=nx;y=ny;ww=width
 }
 c.restore()
 }
}
function paint(){
 c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h)
 const feed=Math.min(H+58,p*(H+58)/.74),fall=clamp((p-.74)/.26)
 const shift=214-431*feed/(H+58)+190*smooth(fall)
 c.save();c.translate(w/2,h/2+s*shift);c.scale(s,s)
 shadow(15,6,.32);box(-234,-39,468,66,'#a0927b',16);shadow(0,0,0)
 box(-232,-40,464,56,gradient(-40,56,'#fff9dc','#d2c8b0'),14)
 box(-214,-32,428,41,'#51483e',9);box(-210,-30,420,37,'#191928',6)
 if(feed<H){
 const n=H-feed
 shadow(13,5,.34);c.drawImage(art,0,0,W*3,n*3,-W/2,-20-n,W,n);shadow(0,0,0)
 const v=Math.min(n,23);box(-W/2,-20-v,W,v,gradient(-20-v,v,'#35231000','#39241348'))
 }
 ribbons(feed,fall);cutter(feed)
 c.restore()
 c.save();c.translate(w/2,h/2);c.scale(s,s)
 let hint=p===0?'pull down or tap to shred':p===1?'tap to put it back together':p<.74?'pull up to undo':''
 if(!run&&hint){
 const fs=Math.max(30,18/s)
 type(hint,0,p===1?92:p===0?318:331,fs,'pen',cream,490)
 }
 c.restore()
}
function layout(){
 w=innerWidth;h=innerHeight;d=Math.min(2.5,devicePixelRatio);s=Math.min(w/555,h/735,1.22)
 cv.width=w*d;cv.height=h*d;paint()
}
function change(x){
 const v=clamp(x)
 if(v!==p&&Math.min(p,v)<.74)texture(v>p?.48:.31)
 p=v;paint()
}
function loop(now){
 const a=run,q=clamp((now-a.t)/a.duration)
 let t=q<.12?q*q/.2112:q>.88?1-(1-q)**2/.2112:(q-.06)/.88
 if(q>=1){run=null;change(a.goal);texture(0);cv.setAttribute('aria-label',p===1?'Restore sample flyer':'Shred sample flyer');return}
 change(a.start+(a.goal-a.start)*t);frame=requestAnimationFrame(loop)
}
function go(goal){
 cancelAnimationFrame(frame)
 if(reduced.matches){run=null;change(goal);return}
 run={goal,start:p,t:performance.now(),duration:Math.max(275,Math.abs(p-goal)*(goal?2920:1840))}
 frame=requestAnimationFrame(loop)
}
cv.onpointerdown=e=>{
 if(drag||e.button!==0)return
 unlock();cv.setPointerCapture(e.pointerId);cancelAnimationFrame(frame);run=null
 drag={id:e.pointerId,y:e.clientY,start:p,move:false};cv.style.cursor='grabbing'
}
cv.onpointermove=e=>{
 if(!drag||e.pointerId!==drag.id)return
 const delta=e.clientY-drag.y
 if(Math.abs(delta)>5)drag.move=true
 if(drag.move)change(drag.start+delta/(398*s))
}
cv.onpointerup=e=>{
 if(!drag||e.pointerId!==drag.id)return
 const a=drag;drag=null;cv.style.cursor='grab';texture(0)
 if(!a.move)go(p>=.99?0:1)
 else if(p>=.74)go(a.start>p?0:1)
 else if(p<.04)go(0)
 else paint()
}
cv.onpointercancel=()=>{if(drag){drag=null;texture(0);go(p>.74?1:0)}}
cv.onkeydown=e=>{
 if(e.repeat||drag)return
 if([' ','Enter','ArrowUp','ArrowDown','Escape'].includes(e.key)){
 e.preventDefault();unlock();go(e.key==='ArrowUp'||e.key==='Escape'||(p===1&&e.key!=='ArrowDown')?0:1)
 }}
cv.onclick=e=>{if(!e.detail&&!run&&!drag){unlock();go(p===1?0:1)}}
cv.style.cursor='grab'
Promise.all(['mono','block','serifPoster','pen'].map(f=>document.fonts.load('30px '+f))).then(()=>{flyer();layout();window.onresize=layout})
