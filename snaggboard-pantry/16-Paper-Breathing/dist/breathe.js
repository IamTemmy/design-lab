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
const W=416,H=542,art=surface(W*3,H*3),orange='#ef5429',dark='#182945',white='#fff3d6',teal='#187868',yellow='#ffbf34'
function poster(){
 g=art.getContext('2d');g.scale(3,3);g.lineJoin=g.lineCap='round'
 box(0,0,W,H,white)
 type('SNAGGBOARD    /    SLOW CLUB',208,33,16,'mono',dark,'center')
 box(22,48,372,1.5,dark)
 type('Slow',208,110,78,'serifPoster',orange,'center')
 type('Sunday',202,188,100,'serifPoster',orange,'center',364)
 star(55,93,16,yellow);star(351,88,10,teal)
 // Window of sunlight
 g.save();g.beginPath();g.rect(0,209,W,214);g.clip()
 dot(214,347,133,yellow)
 for(let j=0;j<8;j++)box(78,274+j*14,270,1+j*.77,white)
 g.restore()
 for(let [x,y,r] of [[66,237,11],[353,232,9],[382,283,12],[35,302,6]])star(x,y,r,teal)
 // Stack of books
 box(35,422,345,4,dark,2)
 box(66,392,265,30,teal,8,dark)
 box(90,397,240,20,white,3)
 path('M110 405H329M199 411H326',null,'#cd9e67',1.2)
 box(84,361,265,30,orange,8,dark)
 box(86,367,235,18,white,3)
 path('M88 373H266M88 379H301',null,'#cd9e67',1.2)
 // Sleeping cat
 path('M74 360Q53 342 72 317Q104 265 168 276Q228 244 278 289Q303 318 286 356Q253 369 214 361Z',dark)
 path('M124 355Q128 318 166 310Q184 305 197 316',null,'#405378',3)
 path('M123 356Q138 325 177 333L213 343Q246 354 234 362H123Z',white,dark,3)
 path('M162 362Q158 350 170 350M181 362Q177 350 189 350',null,dark,2)
 path('M65 338C17 353 31 415 109 389Q134 379 156 390',null,dark,23)
 path('M63 388L67 405M89 385L94 402M115 377L121 394',null,'#435a82',8)
 path('M141 389Q151 388 156 390',null,white,17)
 g.save();g.translate(245,312);g.rotate(.12)
 path('M-55 0L-51 -61L-21 -39Q0 -46 25 -40L56 -63L56 -8Q69 38 14 48Q-53 58 -55 0Z',dark)
 path('M-45 -47L-29 -34L-45 -27ZM48 -49L34 -35L49 -29Z','#ff9775')
 path('M-30 29Q-22 6 0 13Q27 7 32 29Q20 54 -8 47Q-32 42 -30 29Z',white)
 path('M-37 0Q-26 13 -14 0M15 0Q27 12 37 -1',null,white,3.5)
 path('M-6 16L5 16L0 21Z',orange,orange,2)
 path('M0 21Q-3 32 -13 27M0 21Q4 32 12 27',null,dark,2.4)
 path('M-35 17L-69 13M-34 24L-67 29M36 17L70 12M36 23L68 26',null,dark,2.2)
 g.restore()
 // Mug
 path('M366 353C401 339 400 392 365 381',null,dark,12)
 path('M366 353C401 339 400 392 365 381',null,orange,6)
 path('M303 339H370L364 382Q359 399 337 397Q312 396 308 380Z',orange,dark,3)
 star(336,366,13,white)
 path('M325 325C304 307 339 305 321 287M344 327C320 303 362 298 340 277',null,dark,3)
 type('Z',137,261,26,'pen',dark,'center');type('Z',161,243,19,'pen',dark,'center');type('Z',183,231,14,'pen',dark,'center')
 box(22,446,372,1.5,dark)
 type('SILENT READING HOUR',208,490,34,'block',dark,'center',367)
 type('THE YARD   ✳   4 PM   ✳   BYO BOOK',208,521,15,'mono',dark,'center',373)
 g=c
}
let pressure=0,held=false,pointer=null,px0=.5,py0=.5,tx=.5,ty=.5,phase=.06,prev=0,raf=0,ready=false
const angle=-.051,cols=14,rows=20
const light=surface(cols+1,rows+1),lg=light.getContext('2d'),tones=lg.createImageData(cols+1,rows+1)
function field(u,v,cycle){
 const wave=.5-.5*Math.cos(PI*2*cycle-.36*(u-.5)+.52*(v-.5))
 const wave2=.5-.5*Math.cos(PI*2*cycle-.8)
 const across=Math.sin(PI*u),down=Math.sin(PI*v)
 const a=(1-.85*pressure)
 const dx=(u-px0)*W,dy=(v-py0)*H
 const contact=pressure*Math.exp(-(dx*dx+dy*dy)/12200)
 let z=3+a*(wave*(13+21*across+8*down)+wave2*(8*u*v+5*(1-u)*(1-v)))+5*(u-.5)*(v-.5)
 return Math.max(0,z*(1-contact))
}
function mesh(cycle){
 let points=[]
 for(let j=0;j<=rows;j++){
 const v=j/rows
 for(let i=0;i<=cols;i++){
 const u=i/cols,z=field(u,v,cycle)
 const zx=(field(u+.012,v,cycle)-field(u-.012,v,cycle))/(W*.024)
 const zy=(field(u,v+.012,cycle)-field(u,v-.012,cycle))/(H*.024)
 const perspective=1070/(1070-z)
 const x=(u-.5)*W*perspective-z*.053
 const y=(v-.5)*H*perspective-z*.19
 const k=points.length*4,tone=clamp((zx*.56+zy*.38),-.15,.13)
 tones.data[k]=tone>0?255:60;tones.data[k+1]=tone>0?249:34;tones.data[k+2]=tone>0?224:27;tones.data[k+3]=Math.abs(tone)*255
 points.push({x,y,z})
 }}
 lg.putImageData(tones,0,0)
 return points
}
function render(){
 const pts=mesh(reduced.matches?0:phase),at=(i,j)=>pts[j*(cols+1)+i]
 c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h)
 c.save();c.translate(w/2,h*.47);c.rotate(angle);c.scale(s,s)
 let edge=new Path2D(),lift=at(0,rows/2).z
 for(let i=0;i<=cols;i++)edge.lineTo(at(i,0).x,at(i,0).y)
 for(let j=1;j<=rows;j++)edge.lineTo(at(cols,j).x,at(cols,j).y)
 for(let i=cols-1;i>=0;i--)edge.lineTo(at(i,rows).x,at(i,rows).y)
 for(let j=rows-1;j>=0;j--)edge.lineTo(at(0,j).x,at(0,j).y)
 edge.closePath()
 c.save();c.shadowColor='#06153875';c.shadowBlur=d*s*(6+lift*.82);c.shadowOffsetY=d*s*(5+lift*.78);c.shadowOffsetX=d*s*(3+lift*.34)
 c.fillStyle='#c8b792';c.fill(edge);c.restore()
 c.clip(edge)
 const dw=W/cols,dh=H/rows
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
 const a=at(i,j),b=at(i+1,j),e=at(i,j+1),f=at(i+1,j+1)
 const xx=(b.x+f.x-a.x-e.x)/(2*dw),xy=(b.y+f.y-a.y-e.y)/(2*dw)
 const yx=(e.x+f.x-a.x-b.x)/(2*dh),yy=(e.y+f.y-a.y-b.y)/(2*dh)
 c.save();c.transform(xx,xy,yx,yy,(a.x+b.x+e.x+f.x)/4,(a.y+b.y+e.y+f.y)/4)
 const pad=1.4
 c.drawImage(art,(i*dw-pad)*3,(j*dh-pad)*3,(dw+pad*2)*3,(dh+pad*2)*3,-dw/2-pad,-dh/2-pad,dw+2*pad,dh+2*pad)
 c.restore()
 }
 c.drawImage(light,-W*.55,-H*.55,W*1.1,H*1.1)
 c.restore()
 type(held?'release to let it breathe':'press & hold to settle',w/2,h*.47+s*H/2+Math.min(72,h*.088),Math.min(33,w*.068,h*.046),'pen',cream,'center',w*.91)
}
function layout(){
 w=innerWidth;h=innerHeight;d=Math.min(2.5,devicePixelRatio);s=Math.min(w*.782/W,h*.697/H,1.16)
 cv.width=w*d;cv.height=h*d;render()
}
function tick(now){
 raf=0
 const dt=Math.min(65,now-prev);if(dt<31){wake();return}
 prev=now
 pressure+=((held?1:0)-pressure)*(1-Math.exp(-dt/(held?112:305)))
 px0+=(tx-px0)*(1-Math.exp(-dt/62));py0+=(ty-py0)*(1-Math.exp(-dt/62))
 if(!held)phase=(phase+dt/5900)%1
 render()
 if(!reduced.matches||Math.abs(pressure-Number(held))>.001)wake()
}
function wake(){if(!raf)raf=requestAnimationFrame(tick)}
function locationOnPaper(e){
 const x=(e.clientX-w/2)/s,y=(e.clientY-h*.47)/s
 tx=clamp((x*Math.cos(angle)+y*Math.sin(angle))/W+.5);ty=clamp((y*Math.cos(angle)-x*Math.sin(angle))/H+.5)
}
function press(){
 if(!ready||held)return
 unlock();held=true;rustle(true);px0=tx;py0=ty;cv.setAttribute('aria-pressed','true');wake()
}
function release(){
 if(!held)return
 held=false;pointer=null;rustle(false);cv.setAttribute('aria-pressed','false');wake()
}
cv.onpointerdown=e=>{
 if(!ready||held||e.button!==0)return
 locationOnPaper(e);pointer=e.pointerId;cv.setPointerCapture(pointer);press()
}
cv.onpointermove=e=>{if(e.pointerId===pointer){locationOnPaper(e);wake()}}
cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=e=>{if(e.pointerId===pointer)release()}
cv.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat){tx=ty=.5;press()}}}
cv.onkeyup=e=>{if([' ','Enter'].includes(e.key))release()}
window.onblur=release
reduced.onchange=wake
Promise.all(['mono','block','serifPoster','pen'].map(f=>document.fonts.load('30px '+f))).then(()=>{poster();ready=true;layout();window.onresize=layout;wake()})
